import { createClient } from "@/app/_lib/supabase-server";
import { ProfileForm } from "./profile-form";
import { redirect } from "next/navigation";

export default async function CandidateProfilePage() {
    const supabase = await createClient();
    
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/auth/login");
    }

    // Fetch existing details
    const { data: candidateProfile } = await supabase
        .from("candidates")
        .select("*")
        .eq("user_id", user.id)
        .single();
    
    const { data: userProfile } = await supabase
        .from("users")
        .select("full_name")
        .eq("id", user.id)
        .single();

    const mergedData = {
        ...(candidateProfile || {}),
        full_name: (userProfile as any)?.full_name || ""
    };

    return (
        <div className="max-w-4xl mx-auto">
             <div className="mb-8">
                <h1 className="font-serif text-3xl font-bold text-slate-900">Biodata & Berkas</h1>
                <p className="text-slate-500 mt-2">Lengkapi data diri dan berkas untuk keperluan seleksi.</p>
            </div>

            <ProfileForm initialData={mergedData} userId={user.id} />
        </div>
    )
}
