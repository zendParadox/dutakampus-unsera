
import { createClient } from "@/app/_lib/supabase-server";
import DashboardLayoutClient from "./layout-client";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let userRole = null;
  let userDivision = null;

  if (user) {
      const { data } = await supabase.from('users').select('role, division').eq('id', user.id).single() as any;
      userRole = data?.role;
      userDivision = data?.division;
  }

  return (
    <DashboardLayoutClient 
        user={user} 
        userRole={userRole} 
        userDivision={userDivision}
    >
        {children}
    </DashboardLayoutClient>
  );
}
