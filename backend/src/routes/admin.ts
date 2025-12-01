import { Router } from "express";
import { supabaseAdmin } from "../supabaseClient";

const router = Router();

// GET /admin/users - List all users (profiles)
// GET /admin/users - List all users (profiles + auth data)
router.get("/users", async (req, res) => {
    try {
        // 1. Fetch all profiles with their members data
        const { data: profiles, error: profileError } = await supabaseAdmin
            .from("profiles")
            .select("*, members(*)");

        if (profileError) throw profileError;

        // 2. Fetch all auth users (emails)
        const { data: { users: authUsers }, error: authError } = await supabaseAdmin.auth.admin.listUsers();

        if (authError) throw authError;

        // 3. Merge data
        const combinedUsers = profiles.map((profile: any) => {
            const authUser = authUsers.find(u => u.id === profile.id);
            // Get the primary member (usually the first one or one with relation='self')
            const primaryMember = profile.members?.[0] || {};

            return {
                ...profile,
                email: authUser?.email || "No Email",
                // Map member details to top-level for easier frontend consumption
                full_name: profile.full_name || primaryMember.full_name,
                health_conditions: primaryMember.medical_conditions,
                primary_goal: primaryMember.primary_goal,
                experience_level: primaryMember.experience_level,
                phone_number: profile.phone || primaryMember.guardian_phone || "N/A"
            };
        });

        res.json(combinedUsers);
    } catch (err: any) {
        console.error("Error fetching users:", err);
        res.status(500).json({ message: err.message });
    }
});

// PATCH /admin/users/:id/role - Update user role
router.patch("/users/:id/role", async (req, res) => {
    try {
        const { id } = req.params;
        const { role } = req.body;

        if (!["student", "tutor", "admin"].includes(role)) {
            return res.status(400).json({ message: "Invalid role" });
        }

        const { error } = await supabaseAdmin
            .from("profiles")
            .update({ role })
            .eq("id", id);

        if (error) throw error;

        res.json({ message: "User role updated successfully" });
    } catch (err: any) {
        console.error("Error updating role:", err);
        res.status(500).json({ message: err.message });
    }
});

// DELETE /admin/users/:id - Delete a user
router.delete("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;

        // Delete from auth.users (this cascades to profiles usually, but we use admin client)
        const { error } = await supabaseAdmin.auth.admin.deleteUser(id);

        if (error) throw error;

        res.json({ message: "User deleted successfully" });
    } catch (err: any) {
        console.error("Error deleting user:", err);
        res.status(500).json({ message: err.message });
    }
});

export default router;
