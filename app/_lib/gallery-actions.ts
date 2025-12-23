"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type GalleryPhotoData = {
  title: string;
  description: string;
  photo_url: string;
  event_date: string;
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

export async function createPhoto(data: GalleryPhotoData) {
  const supabase = await verifyPermission();
  
  const { error } = await supabase
    .from("gallery_photos")
    .insert(data as any);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/gallery");
  revalidatePath("/gallery"); // Assuming public gallery page
}

export async function deletePhoto(id: number) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("gallery_photos")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/gallery");
  revalidatePath("/gallery");
}
