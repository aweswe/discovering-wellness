import { Router } from "express";
import { supabaseAdmin } from "../supabaseClient";
import { requireRole } from "../middleware/auth";

const router = Router();

// POST /passkeys/generate - Generate a passkey (Tutor/Admin only)
router.post("/generate", requireRole("tutor", "admin"), async (req, res) => {
    try {
        const { classId, expiresInMinutes = 90 } = req.body;

        // Generate a complex, secure passkey (12 chars, alphanumeric)
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$";
        let code = "";
        for (let i = 0; i < 12; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        const expiresAt = new Date(Date.now() + expiresInMinutes * 60000).toISOString();

        const { data, error } = await supabaseAdmin
            .from("class_passkeys")
            .insert({
                class_id: classId,
                code,
                expires_at: expiresAt,
            })
            .select()
            .single();

        if (error) throw error;

        res.status(201).json(data);
    } catch (err: any) {
        console.error("Error generating passkey:", err);
        res.status(500).json({ message: err.message });
    }
});

// GET /passkeys/today - Get the active passkey for today's class (Student)
router.get("/today", requireRole("student"), async (req, res) => {
    try {
        // In a real app, we'd check the student's schedule/subscription
        // For this demo, we just return the first active passkey we find
        const { data, error } = await supabaseAdmin
            .from("class_passkeys")
            .select("code, class_id, classes(title, scheduled_start)")
            .eq("is_active", true)
            .gt("expires_at", new Date().toISOString())
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();

        if (error) throw error;

        res.json(data || null);
    } catch (err: any) {
        console.error("Error fetching passkey:", err);
        res.status(500).json({ message: err.message });
    }
});

// POST /passkeys/join - Join a class with a passkey (Student)
router.post("/join", requireRole("student"), async (req, res) => {
    try {
        const { memberId, classId, code } = req.body;

        if (!req.user) return res.status(401).json({ message: "Unauthorized" });

        // 1. Verify member belongs to user and is not blocked
        const { data: member, error: memberError } = await supabaseAdmin
            .from("members")
            .select("owner_id, is_blocked")
            .eq("id", memberId)
            .single();

        if (memberError || !member) return res.status(404).json({ message: "Member not found" });
        if (member.owner_id !== req.user.id) return res.status(403).json({ message: "Unauthorized access to member" });
        if (member.is_blocked) return res.status(403).json({ message: "Member is blocked" });

        // 2. Validate passkey
        console.log(`[Passkey] Validating code: ${code} for class: ${classId}`);
        const { data: passkey, error: passkeyError } = await supabaseAdmin
            .from("class_passkeys")
            .select("*")
            .eq("class_id", classId)
            .eq("code", code)
            .eq("is_active", true)
            .single();

        if (passkeyError || !passkey) {
            console.error("[Passkey] Lookup failed:", passkeyError);
            return res.status(400).json({ message: "Invalid passkey" });
        }

        console.log(`[Passkey] Found:`, passkey);
        if (new Date(passkey.expires_at) < new Date()) return res.status(400).json({ message: "Passkey expired" });
        if (passkey.used_count >= passkey.max_uses) return res.status(400).json({ message: "Passkey usage limit reached" });

        // 3. Mark attendance
        const { error: attendanceError } = await supabaseAdmin
            .from("attendance")
            .upsert({
                member_id: memberId,
                class_id: classId,
                passkey_id: passkey.id,
                status: "present",
                joined_at: new Date().toISOString(),
            });

        if (attendanceError) throw attendanceError;

        // 4. Increment usage count
        await supabaseAdmin
            .from("class_passkeys")
            .update({ used_count: passkey.used_count + 1 })
            .eq("id", passkey.id);

        // 5. Return success and video link (stub)
        res.json({
            message: "Joined successfully",
            videoJoinUrl: `https://meet.jit.si/DiscoveringWellness-${classId}`, // Stub URL
        });
    } catch (err: any) {
        console.error("Error joining class:", err);
        res.status(500).json({ message: err.message });
    }
});

export default router;
