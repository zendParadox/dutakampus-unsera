
import { createClient } from "@/app/_lib/supabase-server";
import GalleryManager from "./gallery-manager";

export default async function GalleryPage() {
  const supabase = await createClient();
  
  // Fetch Hall of Fame
  const { data: winners } = await supabase
    .from("hall_of_fame")
    .select("*")
    .order("year", { ascending: false });

  // Fetch Gallery Photos
  const { data: photos } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("event_date", { ascending: false });

  return <GalleryManager winners={winners || []} photos={photos || []} />;
}
