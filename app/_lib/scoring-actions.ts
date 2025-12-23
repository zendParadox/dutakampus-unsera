"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type CriteriaData = {
  phase_id: number;
  name: string;
  max_score: number;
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

export async function createCriteria(data: CriteriaData) {
  const supabase = await verifyPermission();
  
  const { error } = await supabase
    .from("scoring_criteria")
    .insert(data);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/scoring");
}

export async function updateCriteria(id: number, data: Partial<CriteriaData>) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("scoring_criteria")
    .update(data)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/scoring");
}

export async function deleteCriteria(id: number) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("scoring_criteria")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/scoring");
}
