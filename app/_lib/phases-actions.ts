"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type PhaseData = {
  name: string;
  weight_percent: number;
  is_active: boolean;
};

async function verifyPermission() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: userRole } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as any;

  if (userRole?.role !== "Committee" && userRole?.role !== "SuperAdmin") {
    throw new Error("Forbidden: Access denied");
  }
  return supabase;
}

export async function createPhase(data: PhaseData) {
  const supabase = await verifyPermission();
  
  const { error } = await supabase
    .from("assessment_phases")
    .insert(data);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/phases");
}

export async function updatePhase(id: number, data: Partial<PhaseData>) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("assessment_phases")
    .update(data)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/phases");
}

export async function deletePhase(id: number) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("assessment_phases")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/phases");
}
