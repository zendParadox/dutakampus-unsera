
import { createClient } from "@/app/_lib/supabase-server";
import InventoryClient from "./inventory-client";

export default async function InventoryPage() {
  const supabase = await createClient();
  const { data: items } = await supabase
    .from("inventory_items")
    .select("*")
    .order("name", { ascending: true });

  return <InventoryClient initialItems={items || []} />;
}
