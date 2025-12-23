"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

type AdminReviewAction = "approve" | "reject";

export async function submitAdminReview(candidateId: number, action: AdminReviewAction) {
  const supabase = await createClient();

  // 1. Verify Committee Role
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: userRole } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as any;

  if (userRole?.role !== "Committee" && userRole?.role !== "SuperAdmin") {
    throw new Error("Forbidden: Committee access required.");
  }

  // 2. Determine updates
  const { data: candidateData } = await (supabase.from("candidates") as any)
    .select("current_stage")
    .eq("id", candidateId)
    .single();

  let updates: any = {};
  if (action === "approve") {
      let nextStage = "Audisi"; 
      const current = candidateData?.current_stage;
      
      if (current === "Administrasi") nextStage = "Audisi";
      else if (current === "Audisi") nextStage = "Karantina";
      else if (current === "Karantina") nextStage = "GrandFinal";
      else if (current === "GrandFinal") nextStage = "GrandFinal";

      updates = { 
        is_eliminated: false,
        current_stage: nextStage
      };
  } else {
      // Reject
      updates = { 
        is_eliminated: true
      };
  }

  // 3. Update Candidate
  const { error } = await (supabase.from("candidates") as any)
    .update(updates)
    .eq("id", candidateId);

  if (error) {
    console.error("Review Error:", error);
    throw new Error(error.message || "Failed to submit review.");
  }
  
  revalidatePath("/dashboard/committee");
  revalidatePath(`/dashboard/committee/candidates/${candidateId}`);
  
  return { success: true };
}

export async function submitScore(candidateId: number, scores: { criteriaId: number; scoreValue: number; notes: string }[]) {
  const supabase = await createClient();
  
  // 1. Verify Auth
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  // 2. Verify Role
  const { data: userRole } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as any;

  if (userRole?.role !== "Committee" && userRole?.role !== "SuperAdmin") {
    throw new Error("Forbidden");
  }

  // 3. Prepare inserts
  const rows = scores.map(s => ({
    candidate_id: candidateId,
    judge_id: user.id,
    criteria_id: s.criteriaId,
    score_value: s.scoreValue,
    notes: s.notes
  }));

  // 4. Insert
  const { error } = await supabase
    .from("scores")
    .insert(rows as any); 

  if (error) {
    console.error("Scoring Error:", error);
    throw new Error(error.message || "Failed to submit scores");
  }

  revalidatePath(`/dashboard/committee/candidates/${candidateId}`);
  return { success: true };
}
