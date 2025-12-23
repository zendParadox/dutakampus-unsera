import { createClient } from "@/app/_lib/supabase-server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, UserPlus, Settings } from "lucide-react";
import { UsersTable } from "./users-table";

export default async function SuperAdminDashboard() {
  const supabase = await createClient();

  // Fetch all users stats
  const { count: totalUsers } = await supabase
    .from("users")
    .select("*", { count: "exact", head: true });

  const { count: committeeCount } = await supabase
    .from("users")
    .select("*", { count: "exact", head: true })
    .eq("role", "Committee");
    
    // Fetch users list
  const { data: users } = await supabase
    .from("users")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-slate-900">Super Admin Console</h1>
        <p className="text-slate-500 mt-2">Manajemen pengguna dan konfigurasi sistem.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Total Pengguna</CardTitle>
            <Users className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-serif font-bold text-slate-900">{totalUsers || 0}</div>
            <p className="text-xs text-slate-500 mt-1">Akun terdaftar</p>
          </CardContent>
        </Card>
        
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Total Panitia</CardTitle>
            <Shield className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-serif font-bold text-slate-900">{committeeCount || 0}</div>
            <p className="text-xs text-slate-500 mt-1">Anggota aktif</p>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50/30 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-green-800">System Status</CardTitle>
            <Settings className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-serif font-bold text-green-900">Operational</div>
            <p className="text-xs text-green-700 font-medium mt-1">All systems normal</p>
          </CardContent>
        </Card>
      </div>

      {/* Users Management Table */}
      <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
        <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 py-4">
          <CardTitle className="font-serif text-xl font-bold text-slate-900">Manajemen Pengguna</CardTitle>
          <Button size="sm" className="bg-slate-900 text-white hover:bg-slate-800 shadow-sm">
            <UserPlus className="mr-2 h-4 w-4" />
            Tambah User
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <UsersTable initialUsers={users as any[] || []} />
        </CardContent>
      </Card>
    </div>
  );
}
