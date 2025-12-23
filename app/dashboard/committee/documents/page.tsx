
import { createClient } from "@/app/_lib/supabase-server";
import DocumentsClient from "./documents-client";

export default async function DocumentsPage() {
  const supabase = await createClient();
  const { data: docs } = await supabase
    .from("committee_documents")
    .select("*")
    .order("created_at", { ascending: false });

  return <DocumentsClient initialDocs={docs || []} />;
}
