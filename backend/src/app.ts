import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import { authenticate, requireRole } from "./middleware/auth";
import memberRouter from "./routes/members";
import tutorRouter from "./routes/tutor";
import adminRouter from "./routes/admin";
import passkeyRouter from "./routes/passkeys";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
    res.json({ ok: true });
});

// Protected routes
app.use("/members", authenticate, requireRole("student"), memberRouter);
app.use("/tutor", authenticate, requireRole("tutor", "admin"), tutorRouter);
app.use("/admin", authenticate, requireRole("admin"), adminRouter);
app.use("/passkeys", authenticate, passkeyRouter); // role-based inside

export default app;
