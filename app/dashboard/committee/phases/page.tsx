
import { createClient } from "@/app/_lib/supabase-server";
import PhasesClient from "./phases-client";

export default async function PhasesPage() {
  const supabase = await createClient();
  const { data: phases } = await supabase
    .from("assessment_phases")
    .select("*")
    .order("id", { ascending: true });

  return <PhasesClient initialPhases={phases || []} />;
}
