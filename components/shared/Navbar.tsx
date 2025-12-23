
import { createClient } from "@/app/_lib/supabase-server";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let dashboardLink = "/dashboard/candidate";
  if (user) {
      const { data } = await supabase.from('users').select('role').eq('id', user.id).single();
      if (data?.role === 'Committee' || data?.role === 'SuperAdmin' || data?.role === 'Leader') {
          dashboardLink = "/dashboard/committee";
      }
  }

  return <NavbarClient user={user} dashboardLink={dashboardLink} />;
}
