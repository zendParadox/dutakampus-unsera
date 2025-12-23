"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type DocumentData = {
  title: string;
  category: string;
  file_url: string;
  file_type: string;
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

export async function createDocumentMetadata(data: DocumentData) {
  const { supabase, user } = await verifyPermission();
  
  const { error } = await supabase
    .from("committee_documents")
    .insert({
        ...data,
        uploaded_by: user.id
    });

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/documents");
}

export async function deleteDocument(id: number) {
  // Note: This only deletes metadata. For full cleanup, we should also delete file from storage.
  // But usually client handles file delete or we do it here if we know the path.
  // For now let's just delete metadata to keep it simple, or user deletes manually.
  const { supabase } = await verifyPermission();

  const { error } = await supabase
    .from("committee_documents")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/documents");
}
