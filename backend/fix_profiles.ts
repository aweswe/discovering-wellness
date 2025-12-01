
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error("Missing env vars");
    process.exit(1);
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

async function fixProfiles() {
    console.log("🔍 Checking for users without profiles...");

    // 1. Get all users
    const { data: { users }, error: usersError } = await supabaseAdmin.auth.admin.listUsers();
    if (usersError) {
        console.error("Error fetching users:", usersError);
        return;
    }

    // 2. Get all profiles
    const { data: profiles, error: profilesError } = await supabaseAdmin
        .from("profiles")
        .select("id");

    if (profilesError) {
        console.error("Error fetching profiles:", profilesError);
        return;
    }

    const profileIds = new Set(profiles?.map(p => p.id));
    const missingProfiles = users.filter(u => !profileIds.has(u.id));

    console.log(`Found ${users.length} users and ${profiles?.length} profiles.`);
    console.log(`Found ${missingProfiles.length} users missing profiles.`);

    // 3. Create missing profiles
    for (const user of missingProfiles) {
        console.log(`🛠 Fixing profile for user: ${user.email} (${user.id})`);

        const { error } = await supabaseAdmin
            .from("profiles")
            .insert({
                id: user.id,
                full_name: user.user_metadata?.full_name || "Unknown User",
                role: "student" // Default role
            });

        if (error) {
            console.error(`   ❌ Failed to create profile: ${error.message}`);
        } else {
            console.log(`   ✅ Profile created!`);
        }
    }

    console.log("\n✨ Done! All users should now have profiles.");
}

fixProfiles();
