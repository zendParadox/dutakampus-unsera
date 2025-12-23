
import { createClient } from "@/app/_lib/supabase-server";
import NewsClient from "./news-client";

export default async function NewsPage() {
  const supabase = await createClient();
  
  // Fetch news, latest first
  const { data: news } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", { ascending: false });

  return <NewsClient initialNews={news || []} />;
}
