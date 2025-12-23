import { createClient } from "@/app/_lib/supabase-server";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, Star, Trophy } from "lucide-react";
import Link from "next/link";

export default async function CommitteeDashboard() {
  const supabase = await createClient();

  // Fetch candidates stats
  // Fetch candidates stats (consistent with table view)
  // Fetch candidates stats (consistent with table view)
  const { count: totalCandidates } = await supabase
    .from("users")
    .select("candidates!inner(id)", { count: "exact", head: true })
    .eq("role", "Candidate")
    .not("candidates.current_stage", "is", null);

  const { count: activeCandidates } = await supabase
    .from("users")
    .select("candidates!inner(id)", { count: "exact", head: true })
    .eq("role", "Candidate")
    .eq("candidates.current_stage", "Administrasi")
    .eq("candidates.is_eliminated", false);

  const reviewedCandidates = (totalCandidates || 0) - (activeCandidates || 0);

  const { count: finalCandidates } = await supabase
    .from("users")
    .select("candidates!inner(id)", { count: "exact", head: true })
    .eq("role", "Candidate")
    .eq("candidates.current_stage", "GrandFinal")
    .eq("candidates.is_eliminated", false);

  // Fetch recent candidates
  const { data: candidates } = await supabase
    .from("users")
    .select(`
      id,
      full_name,
      email,
      candidates!inner (
        major,
        current_stage,
        is_eliminated
      )
    `)
    .eq("role", "Candidate")
    .not("candidates.current_stage", "is", null)
    .order("created_at", { ascending: false })
    .limit(5) as any;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-slate-900">Dashboard Panitia</h1>
          <p className="text-slate-500 mt-2">Overview seleksi dan manajemen kandidat Duta Kampus.</p>
        </div>
        <Button asChild className="bg-slate-900 text-white hover:bg-slate-800 shadow-md transition-all hover:scale-105">
           <Link href="/dashboard/committee/recap">
              <Trophy className="mr-2 h-4 w-4 text-amber-500" />
              Lihat Leaderboard
           </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Total Pendaftar</CardTitle>
            <Users className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-serif font-bold text-slate-900">{totalCandidates || 0}</div>
            <p className="text-xs text-slate-500 mt-1">Mahasiswa terdaftar</p>
          </CardContent>
        </Card>
        
        <Card className="border-amber-200 bg-amber-50/30 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
           <div className="absolute top-0 right-0 w-16 h-16 bg-amber-100 rounded-bl-full -mr-8 -mt-8 opacity-50" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0 relative z-10">
            <CardTitle className="text-sm font-bold text-amber-800">Tahap Administrasi</CardTitle>
            <UserCheck className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-2xl font-serif font-bold text-amber-900">{activeCandidates || 0}</div>
            <p className="text-xs text-amber-700 font-medium mt-1 uppercase tracking-wide">Menunggu Review</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Sudah Dinilai</CardTitle>
            <Star className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-serif font-bold text-slate-900">{reviewedCandidates || 0}</div>
            <p className="text-xs text-slate-500 mt-1">{(totalCandidates && totalCandidates > 0) ? Math.round(((reviewedCandidates || 0) / totalCandidates) * 100) : 0}% progress</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-600">Lolos Final</CardTitle>
            <Trophy className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-serif font-bold text-slate-900">{finalCandidates || 0}</div>
            <p className="text-xs text-slate-500 mt-1">Kandidat Terpilih</p>
          </CardContent>
        </Card>
      </div>

      {/* Candidates Table */}
      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardHeader className="border-b border-slate-100 bg-slate-50/50 py-4">
           <div className="flex items-center justify-between">
             <CardTitle className="font-serif text-xl font-bold text-slate-900">Pendaftar Terbaru</CardTitle>
             <Button variant="outline" size="sm" asChild className="border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-200 hover:bg-amber-50">
                <Link href="/dashboard/committee/candidates">Lihat Semua</Link>
             </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100">
                <TableHead className="pl-6 h-12 text-slate-500 font-medium">Nama Lengkap</TableHead>
                <TableHead className="text-slate-500 font-medium">Jurusan</TableHead>
                <TableHead className="text-slate-500 font-medium">Tahapan</TableHead>
                <TableHead className="text-slate-500 font-medium">Status</TableHead>
                <TableHead className="text-right pr-6 text-slate-500 font-medium">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates?.map((candidate: any) => (
                <TableRow key={candidate.id} className="hover:bg-slate-50/80 border-slate-100 group transition-colors">
                  <TableCell className="font-medium pl-6 text-slate-900 py-3">{candidate.full_name}</TableCell>
                  {/* Access the array element since it returns array for inner join */}
                  <TableCell className="text-slate-600">
                    {Array.isArray(candidate.candidates) 
                        ? candidate.candidates[0]?.major || "-"
                        : (candidate.candidates as any)?.major || "-"}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-white border-slate-200 text-slate-700 font-normal">
                       {Array.isArray(candidate.candidates) 
                        ? candidate.candidates[0]?.current_stage
                        : (candidate.candidates as any)?.current_stage}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200 shadow-none font-medium">
                      Active
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <Button variant="ghost" size="sm" asChild className="text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors">
                      <Link href={`/dashboard/committee/candidates/${candidate.id}`}>
                        Review
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
               {(!candidates || candidates.length === 0) && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-slate-500">
                    Belum ada data pendaftar.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
