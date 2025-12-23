
import { createClient } from "@/app/_lib/supabase-server";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trophy } from "lucide-react";
import Link from "next/link";

export default async function RecapPage() {
  const supabase = await createClient();

  // Fetch candidates and their scores
  // We join users to get the name
  const { data: candidates } = await supabase
    .from("candidates")
    .select(`
      id,
      major,
      current_stage,
      user_id,
      scores (
        score_value
      )
    `)
    .eq("is_eliminated", false);

  const { data: users } = await supabase.from("users").select("id, full_name, role");
  
  // Map Data
  const leaderboard = (candidates?.map((c: any) => {
    const user = users?.find((u: any) => u.id === c.user_id) as any;
    
    // Filter: Only show users with role 'Candidate'
    if (!user || user.role !== 'Candidate') return null;

    const totalScore = c.scores?.reduce((acc: number, curr: any) => acc + (curr.score_value || 0), 0) || 0;
    
    return {
      id: c.id,
      userId: c.user_id, // Fix: Use user_id for navigation link
      full_name: user?.full_name || "Unknown",
      major: c.major,
      stage: c.current_stage,
      score: totalScore
    };
  })
  .filter((item) => item !== null) as any[])
  .sort((a, b) => b.score - a.score) || [];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-10">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard/committee">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="font-serif text-3xl font-bold text-slate-900">Rekap Nilai & Leaderboard</h1>
          <p className="text-slate-500">Peringkat sementara berdasarkan total skor akumulatif.</p>
        </div>
      </div>

      <Card className="border-border shadow-sm">
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                Top Candidates
           </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">Rank</TableHead>
                <TableHead>Nama Kandidat</TableHead>
                <TableHead>Jurusan</TableHead>
                <TableHead>Tahapan</TableHead>
                <TableHead className="text-right">Total Skor</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboard.map((item, index) => (
                <TableRow key={item.id} className={index < 3 ? "bg-amber-50/30" : ""}>
                  <TableCell className="font-medium">
                    {index + 1}
                  </TableCell>
                  <TableCell className="font-semibold">{item.full_name}</TableCell>
                  <TableCell>{item.major}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{item.stage}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-bold text-lg text-slate-900">
                    {item.score}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                        <Link href={`/dashboard/committee/candidates/${item.userId}`}>
                            Review
                        </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {leaderboard.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-slate-500">
                        Belum ada data nilai.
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
