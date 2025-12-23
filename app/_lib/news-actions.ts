"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type NewsData = {
  title: string;
  content: string;
  image_url?: string;
  is_published: boolean;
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
  return { supabase, user };
}

export async function createNews(data: NewsData) {
  const { supabase, user } = await verifyPermission();
  
  const { error } = await supabase
    .from("announcements")
    .insert({
        ...data,
        author_id: user.id
    });

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/news");
  revalidatePath("/announcements"); // Public page
}

export async function updateNews(id: number, data: Partial<NewsData>) {
  const { supabase } = await verifyPermission();

  const { error } = await supabase
    .from("announcements")
    .update(data)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/news");
  revalidatePath("/announcements");
}

export async function deleteNews(id: number) {
  const { supabase } = await verifyPermission();

  const { error } = await supabase
    .from("announcements")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/news");
  revalidatePath("/announcements");
}
