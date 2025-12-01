import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import { supabaseAdmin } from "../supabaseClient";

interface SupabaseJwtPayload {
    sub: string; // user id
    [key: string]: any;
}

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                role: "student" | "tutor" | "admin";
            };
        }
    }
}

export async function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const header = req.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Missing token" });
    }

    const token = header.split(" ")[1];

    try {
        let payload: SupabaseJwtPayload;
        const secret = process.env.SUPABASE_JWT_SECRET!;

        try {
            // Try as simple string first
            payload = jwt.verify(token, secret) as SupabaseJwtPayload;
        } catch (e) {
            // If failed, try as Base64 (common for Supabase)
            try {
                payload = jwt.verify(token, Buffer.from(secret, 'base64')) as SupabaseJwtPayload;
            } catch (e2) {
                throw e; // Throw original error if both fail
            }
        }

        const userId = payload.sub;
        // console.log("Token verified. User ID:", userId);

        const { data: profile, error } = await supabaseAdmin
            .from("profiles")
            .select("id, role")
            .eq("id", userId)
            .single();

        if (error || !profile) {
            console.error("Profile lookup failed:", error || "No profile found");
            return res.status(401).json({ message: "Profile not found. Did you run the SQL trigger?" });
        }

        console.log(`[Auth] User: ${profile.id}, Role: ${profile.role}`);

        req.user = {
            id: profile.id,
            role: profile.role as "student" | "tutor" | "admin",
        };

        next();
    } catch (err) {
        console.error("JWT Verification Error:", err);
        return res.status(401).json({ message: "Invalid token" });
    }
}

export function requireRole(...roles: ("student" | "tutor" | "admin")[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) return res.status(401).json({ message: "Unauthorized" });
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden" });
        }
        next();
    };
}
