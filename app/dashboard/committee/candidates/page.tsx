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
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { ArrowLeft, User } from "lucide-react";

export default async function CandidatesListPage() {
  const supabase = await createClient();

  // Fetch all candidates
  const { data: candidates } = await supabase
    .from("users")
    .select(`
      id,
      full_name,
      email,
      created_at,
      candidates!inner (
        id,
        major,
        current_stage,
        is_eliminated
      )
    `)
    .eq("role", "Candidate")
    .not("candidates.current_stage", "is", null)
    .order("created_at", { ascending: false }) as any;

  return (
    <div className="space-y-8">
       {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <Button variant="outline" size="icon" asChild className="h-10 w-10 border-slate-200">
            <Link href="/dashboard/committee">
                <ArrowLeft className="h-4 w-4" />
            </Link>
        </Button>
        <div>
           <h1 className="font-serif text-3xl font-bold text-slate-900">Data Kandidat</h1>
           <p className="text-slate-500 mt-1">Manajemen seluruh peserta seleksi Duta Kampus.</p>
        </div>
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-slate-100 bg-slate-50/50">
                <TableHead className="pl-6 h-12 text-slate-500 font-medium w-[300px]">Nama Lengkap</TableHead>
                <TableHead className="text-slate-500 font-medium">Jurusan</TableHead>
                <TableHead className="text-slate-500 font-medium">Tahapan</TableHead>
                <TableHead className="text-slate-500 font-medium">Status</TableHead>
                <TableHead className="text-right pr-6 text-slate-500 font-medium">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {candidates?.map((candidate: any) => {
                 const candData = Array.isArray(candidate.candidates) 
                    ? candidate.candidates[0] 
                    : candidate.candidates;
                 
                 return (
                    <TableRow key={candidate.id} className="hover:bg-slate-50/80 border-slate-100 group transition-colors">
                      <TableCell className="pl-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                              <User className="h-4 w-4" />
                           </div>
                           <div>
                               <div className="font-medium text-slate-900">{candidate.full_name}</div>
                               <div className="text-xs text-slate-500">{candidate.email}</div>
                           </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {candData?.major || "-"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-white border-slate-200 text-slate-700 font-normal shadow-sm">
                           {candData?.current_stage || "Registered"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {candData?.is_eliminated ? (
                             <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-red-200 shadow-none font-medium">
                                Eliminated
                             </Badge>
                        ) : (
                             <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200 shadow-none font-medium">
                                Active
                             </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" asChild className="text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors">
                          <Link href={`/dashboard/committee/candidates/${candidate.id}`}>
                            Review
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                 );
              })}
               {(!candidates || candidates.length === 0) && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-slate-500">
                    Tidak ada data kandidat ditemukan.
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
