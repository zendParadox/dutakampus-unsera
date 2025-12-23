"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";
import { UserRole, UserStatus } from "@/types/database.types";

export type UpdateUserParams = {
  userId: string;
  role: UserRole;
  status: UserStatus;
};

export async function updateUserRole(params: UpdateUserParams) {
  const supabase = await createClient();
  
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const { data: requesterProfile } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as { data: { role: UserRole } | null, error: any };

  if (!requesterProfile || requesterProfile.role !== "SuperAdmin") {
    throw new Error("You do not have permission to perform this action.");
  }

  const { error } = await (supabase.from("users") as any)
    .update({ 
      role: params.role, 
      status: params.status 
    })
    .eq("id", params.userId);

  if (error) {
    throw new Error(`Failed to update user: ${error.message}`);
  }

  revalidatePath("/dashboard/superadmin");
  return { success: true };
}

export async function updateCandidateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const userId = formData.get("userId") as string;
  if (user.id !== userId) {
    return { success: false, error: "Forbidden" };
  }

  const full_name = formData.get("full_name") as string;
  const nim = formData.get("nim") as string;

  // Update user's full name if provided
  // Ensure user exists in public.users to prevent FK error
  const { data: existingUsers } = await supabase.from("users").select("id").eq("id", userId);
  const userExists = existingUsers && existingUsers.length > 0;

  if (!userExists) {
      console.log("User not found in public table, creating...");
      const { error: insertError } = await (supabase.from("users") as any).insert({
          id: userId,
          email: user.email,
          full_name: full_name || "New Candidate",
          role: "Candidate",
          status: "Active"
      });
      if (insertError) {
           console.error("Error creating public user:", insertError);
           return { success: false, error: "Gagal inisialisasi user data." };
      }
  } else if (full_name) {
      const { error: userError } = await (supabase.from("users") as any)
          .update({ full_name })
          .eq("id", userId);
      
      if (userError) {
          console.error("Error updating full name:", userError);
      }
  }
  const major = formData.get("major") as string;
  const height_tb = Number(formData.get("height_tb"));
  const weight_bb = Number(formData.get("weight_bb"));
  const hobbies = formData.get("hobbies") as string;
  const achievements = formData.get("achievements") as string;

  // File handling
  const photo = formData.get("photo") as File | null;
  const pas_photo = formData.get("pas_photo") as File | null;
  const cv = formData.get("cv") as File | null;
  const ktm = formData.get("ktm") as File | null;
  
  let updates: any = {
    nim,
    major,
    height_tb,
    weight_bb,
    hobbies,
    achievements,
    // Provide defaults for creation if they don't exist? 
    // Ideally we assume the record exists or we upsert.
    user_id: userId, 
  };

  // Helper to upload file
  const uploadFile = async (file: File, path: string) => {
    const { data, error } = await supabase.storage
      .from('candidates')
      .upload(path, file, { upsert: true });
    
    if (error) throw error;
    
    // Get public URL
    const { data: publicData } = supabase.storage
      .from('candidates')
      .getPublicUrl(path);
      
    return publicData.publicUrl;
  };

  try {
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

    if ((photo?.size || 0) > MAX_FILE_SIZE) throw new Error("Ukuran Foto Full Body melebihi 5MB");
    if ((pas_photo?.size || 0) > MAX_FILE_SIZE) throw new Error("Ukuran Pas Foto melebihi 5MB");
    if ((cv?.size || 0) > MAX_FILE_SIZE) throw new Error("Ukuran CV melebihi 5MB");
    if ((ktm?.size || 0) > MAX_FILE_SIZE) throw new Error("Ukuran KTM melebihi 5MB");

    if (photo && photo.size > 0) {
      const path = `${userId}/photo-${Date.now()}-${photo.name}`;
      updates.photo_url = await uploadFile(photo, path);
    }
    if (pas_photo && pas_photo.size > 0) {
      const path = `${userId}/pas_photo-${Date.now()}-${pas_photo.name}`;
      updates.pas_photo_url = await uploadFile(pas_photo, path);
    }
    if (cv && cv.size > 0) {
      const path = `${userId}/cv-${Date.now()}-${cv.name}`;
      updates.cv_url = await uploadFile(cv, path);
    }
    if (ktm && ktm.size > 0) {
      const path = `${userId}/ktm-${Date.now()}-${ktm.name}`;
      updates.ktm_url = await uploadFile(ktm, path);
    }

    // Upsert the profile
    // Determine update or insert based on user_id uniqueness in candidates table
    // The table schema has id pk, user_id nullable but effectively 1:1.
    // We should check if profile exists first? upsert is better.
    // 'candidates' table has no unique constraint on user_id explicitly in provided Types but logical.
    // Let's assume user_id is unique enough or we find by user_id.

    const { data: existing } = await supabase.from('candidates').select('id').eq('user_id', userId).single();

    if (existing) {
        const { error } = await (supabase.from('candidates') as any).update(updates).eq('user_id', userId);
        if (error) throw error;
    } else {
        const { error } = await (supabase.from('candidates') as any).insert(updates);
        if (error) throw error;
    }

    revalidatePath("/dashboard/candidate/profile");
    return { success: true };

  } catch (error: any) {
    console.error("Update profile error:", error);
    return { success: false, error: error.message };
  }
}

export async function submitApplication() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Check if candidate profile exists
  const { data: candidate } = await supabase
    .from("candidates")
    .select("id, current_stage")
    .eq("user_id", user.id)
    .single() as any;

  if (!candidate) {
    throw new Error("Profile not found. Please complete your profile first.");
  }

  if (candidate.current_stage) {
     // Already submitted or in a stage
     return { success: true, message: "Already submitted" };
  }

  // Update status
  const { error } = await (supabase.from("candidates") as any)
    .update({ 
        current_stage: "Administrasi",
        is_eliminated: false 
    })
    .eq("user_id", user.id);

  if (error) {
    console.error("Submit Application Error:", error);
    throw new Error("Failed to submit application.");
  }

  revalidatePath("/dashboard/candidate");
  return { success: true };
}
