
import { createClient } from "@/app/_lib/supabase-server";
import { getTeamMembers } from "@/app/_lib/team-actions";
import TeamClient from "./team-client";

export default async function TeamPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;

  // Get Current User Role
  const { data: currentUser } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single();

  const members = await getTeamMembers();

  return <TeamClient members={members} currentUserRole={currentUser?.role || ""} />;
}
