"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type ScheduleData = {
  title: string;
  start_time: string; // ISO string
  end_time?: string; // ISO string
  location?: string;
  description?: string;
  activity_type: string;
  coordinator?: string;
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

export async function createEvent(data: ScheduleData) {
  const supabase = await verifyPermission();
  
  const { error } = await supabase
    .from("event_schedules")
    .insert(data);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/schedule");
}

export async function updateEvent(id: number, data: Partial<ScheduleData>) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("event_schedules")
    .update(data)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/schedule");
}

export async function deleteEvent(id: number) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("event_schedules")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/schedule");
}
