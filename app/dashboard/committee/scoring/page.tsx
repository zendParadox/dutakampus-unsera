
import { createClient } from "@/app/_lib/supabase-server";
import ScoringConfigClient from "./scoring-config-client";

export default async function ScoringPage() {
  const supabase = await createClient();
  
  const { data: phases } = await supabase
    .from("assessment_phases")
    .select("id, name")
    .order("id", { ascending: true });

  const { data: criteria } = await supabase
    .from("scoring_criteria")
    .select("*")
    .order("id", { ascending: true });

  return (
    <ScoringConfigClient 
        phases={phases || []} 
        initialCriteria={criteria || []} 
    />
  );
}
