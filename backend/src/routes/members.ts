import { Router } from "express";
import { supabaseAdmin } from "../supabaseClient";

const router = Router();

// POST /members - Create a Member profile (onboarding)
router.post("/", async (req, res) => {
    try {
        const {
            fullName,
            relation,
            age,
            gender,
            hasDisability,
            disabilityDetails,
            medicalConditions,
            currentDiet,
            allergies,
            activityLevel,
            experienceLevel,
            primaryGoal,
            guardianName,
            guardianPhone,
            emergencyContact,
            preferredBatchTime,
            notesForTutor,
        } = req.body;

        if (!req.user) return res.status(401).json({ message: "Unauthorized" });

        const { data, error } = await supabaseAdmin
            .from("members")
            .insert({
                owner_id: req.user.id,
                full_name: fullName,
                relation,
                age,
                gender,
                has_disability: hasDisability,
                disability_details: disabilityDetails,
                medical_conditions: medicalConditions,
                current_diet: currentDiet,
                allergies,
                activity_level: activityLevel,
                experience_level: experienceLevel,
                primary_goal: primaryGoal,
                guardian_name: guardianName,
                guardian_phone: guardianPhone,
                emergency_contact_phone: emergencyContact,
                preferred_batch_time: preferredBatchTime,
                notes_for_tutor: notesForTutor,
            })
            .select()
            .single();

        if (error) throw error;

        res.status(201).json(data);
    } catch (err: any) {
        console.error("Error creating member:", err);
        res.status(500).json({ message: err.message });
    }
});

// GET /members - Get all members for the logged-in user
router.get("/", async (req, res) => {
    try {
        if (!req.user) return res.status(401).json({ message: "Unauthorized" });

        const { data, error } = await supabaseAdmin
            .from("members")
            .select("*, subscriptions(*), attendance(*)")
            .eq("owner_id", req.user.id);

        if (error) throw error;

        res.json(data);
    } catch (err: any) {
        console.error("Error fetching members:", err);
        res.status(500).json({ message: err.message });
    }
});

export default router;
