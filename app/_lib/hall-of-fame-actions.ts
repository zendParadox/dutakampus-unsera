"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type WinnerData = {
  name: string;
  title: string;
  year: number;
  major: string;
  quote?: string;
  photo_url?: string;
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

  if (userRole?.role !== "Committee" && userRole?.role !== "SuperAdmin" && userRole?.role !== "Leader") {
    throw new Error("Forbidden: Access denied");
  }
  return supabase;
}

export async function createWinner(data: WinnerData) {
  const supabase = await verifyPermission();
  
  const { error } = await supabase
    .from("hall_of_fame")
    .insert(data);

  if (error) throw new Error(error.message);
  revalidatePath("/hall-of-fame");
  revalidatePath("/dashboard/committee/gallery");
}

export async function updateWinner(id: number, data: Partial<WinnerData>) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("hall_of_fame")
    .update(data)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/hall-of-fame");
  revalidatePath("/dashboard/committee/gallery");
}

export async function deleteWinner(id: number) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("hall_of_fame")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/hall-of-fame");
  revalidatePath("/dashboard/committee/gallery");
}
