"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { createAdminClient } from "@/app/_lib/supabase-admin";
import { revalidatePath } from "next/cache";

export type TeamMember = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  division: string | null;
  avatar_url?: string;
};

// Fetch all committee members (Leader, Committee, SuperAdmin)
export async function getTeamMembers() {
  const supabase = await createClient();
  
  const { data: members, error } = await supabase
    .from("users")
    .select("id, full_name, email, role, division")
    .in("role", ["Committee", "Leader"])
    .order("full_name", { ascending: true });

  if (error) {
    console.error("Error fetching team:", error);
    return [];
  }
  
  return members as TeamMember[];
}

// Update member's division
export async function updateMemberDivision(userId: string, division: string) {
  const supabase = await createClient();
  
  // 1. Verify Requestor is Leader/SuperAdmin
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: requestor } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single();

  if (requestor?.role !== "Leader" && requestor?.role !== "SuperAdmin") {
    throw new Error("Hanya Leader yang dapat mengubah divisi.");
  }

  // 2. Update Target User
  const { error } = await supabase
    .from("users")
    .update({ division: division })
    .eq("id", userId);

  if (error) throw new Error(error.message);
  
  revalidatePath("/dashboard/committee/team");
}

// Reset Member Password (Leader/SuperAdmin only)
export async function resetMemberPassword(userId: string, newPassword: string) {
  // 1. Verify Requestor using normal client
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: requestor } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as any;

  if (requestor?.role !== "Leader" && requestor?.role !== "SuperAdmin") {
    throw new Error("Hanya Leader/SuperAdmin yang dapat mereset password.");
  }

  // 2. Perform Update using Admin Client (Bypass RLS for Auth updates)
  const supabaseAdmin = createAdminClient();
  
  const { error } = await supabaseAdmin.auth.admin.updateUserById(
    userId,
    { password: newPassword }
  );

  if (error) throw new Error("Gagal reset password: " + error.message);
}
