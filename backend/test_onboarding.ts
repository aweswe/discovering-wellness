
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import fetch from "node-fetch"; // Or use global fetch if Node 18+

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_KEY!; // Assuming this is the anon key
const API_URL = "http://localhost:5000";

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY || !SUPABASE_ANON_KEY) {
    console.error("Missing env vars");
    process.exit(1);
}

// Admin client to create confirmed user
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

// Anon client to login
const supabaseAnon = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testOnboarding() {
    const email = `test_${Date.now()}@example.com`;
    const password = "password123";

    console.log(`1. Creating user: ${email}`);
    const { data: user, error: createError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: "Test User" }
    });

    if (createError) {
        console.error("Error creating user:", createError);
        return;
    }
    console.log("   User created:", user.user?.id);

    console.log("2. Logging in...");
    const { data: session, error: loginError } = await supabaseAnon.auth.signInWithPassword({
        email,
        password,
    });

    if (loginError) {
        console.error("Error logging in:", loginError);
        return;
    }
    console.log("   Logged in. Token:", session.session?.access_token.substring(0, 20) + "...");

    console.log("3. Testing POST /members (Onboarding)...");
    const memberData = {
        fullName: "Test User",
        relation: "self",
        age: 30,
        gender: "male",
        hasDisability: false,
        primaryGoal: "fitness",
        preferredBatchTime: "6-7 AM"
    };

    const response = await fetch(`${API_URL}/members`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.session?.access_token}`
        },
        body: JSON.stringify(memberData)
    });

    const status = response.status;
    const body = await response.json();

    console.log(`   Status: ${status}`);
    console.log(`   Response:`, body);

    if (status === 201) {
        console.log("✅ TEST PASSED: Member profile created successfully.");
    } else {
        console.error("❌ TEST FAILED: Could not create member profile.");
    }

    // Cleanup
    console.log("4. Cleaning up (Deleting user)...");
    await supabaseAdmin.auth.admin.deleteUser(user.user!.id);
    console.log("   User deleted.");
}

testOnboarding();
