"use server";

import { createClient } from "@/app/_lib/supabase-server";
import { revalidatePath } from "next/cache";

export type InventoryData = {
  name: string;
  quantity: number;
  condition: string;
  location: string;
  pic?: string;
  status: string;
  notes?: string;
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

export async function createItem(data: InventoryData) {
  const supabase = await verifyPermission();
  
  const { error } = await supabase
    .from("inventory_items")
    .insert(data);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/inventory");
}

export async function updateItem(id: number, data: Partial<InventoryData>) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("inventory_items")
    .update(data)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/inventory");
}

export async function deleteItem(id: number) {
  const supabase = await verifyPermission();

  const { error } = await supabase
    .from("inventory_items")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/dashboard/committee/inventory");
}
