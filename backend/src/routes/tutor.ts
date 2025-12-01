import { Router } from "express";
import { supabaseAdmin } from "../supabaseClient";

const router = Router();

// GET /tutor/members - List all students
router.get("/members", async (req, res) => {
    try {
        const { data, error } = await supabaseAdmin
            .from("members")
            .select("*, subscriptions(*), attendance(*)");

        if (error) throw error;

        res.json(data);
    } catch (err: any) {
        console.error("Error fetching all members:", err);
        res.status(500).json({ message: err.message });
    }
});

// POST /tutor/members/:id/block - Block a student
router.post("/members/:id/block", async (req, res) => {
    try {
        const { id } = req.params;
        const { reason } = req.body;

        const { error } = await supabaseAdmin
            .from("members")
            .update({ is_blocked: true, blocked_reason: reason })
            .eq("id", id);

        if (error) throw error;

        res.json({ message: "Member blocked successfully" });
    } catch (err: any) {
        console.error("Error blocking member:", err);
        res.status(500).json({ message: err.message });
    }
});

// POST /tutor/members/:id/unblock - Unblock a student
router.post("/members/:id/unblock", async (req, res) => {
    try {
        const { id } = req.params;

        const { error } = await supabaseAdmin
            .from("members")
            .update({ is_blocked: false, blocked_reason: null })
            .eq("id", id);

        if (error) throw error;

        res.json({ message: "Member unblocked successfully" });
    } catch (err: any) {
        console.error("Error unblocking member:", err);
        res.status(500).json({ message: err.message });
    }
});

export default router;
