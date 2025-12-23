import { createClient } from "@/app/_lib/supabase-server";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { ReviewButtons } from "./review-buttons";
import { ScoringForm } from "./scoring-form";

export default async function CandidateDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const supabase = await createClient();

  // Fetch Full Candidate Data
  const { data: userProfile } = await supabase
    .from("users")
    .select(`
      id,
      full_name,
      email,
      role,
      candidates!inner (
        *
      )
    `)
    .eq("id", params.id)
    .single() as any;

  if (!userProfile) {
    notFound();
  }
  
  const candidate = Array.isArray(userProfile.candidates) 
    ? userProfile.candidates[0] 
    : userProfile.candidates;

  let criteria: any[] = [];
  if (candidate?.current_stage && !candidate?.is_eliminated) {
      const { data: phase } = await supabase.from("assessment_phases").select("id").eq("name", candidate.current_stage).single();
      if (phase) {
          const { data: c } = await supabase.from("scoring_criteria").select("*").eq("phase_id", phase.id);
          criteria = c || [];
      }
  }

  if (!candidate) return notFound();

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild className="h-10 w-10 border-slate-200 hover:bg-slate-50 text-slate-500">
                <Link href="/dashboard/committee/candidates">
                    <ArrowLeft className="h-4 w-4" />
                </Link>
            </Button>
            <div>
                 <div className="flex items-center gap-3 mb-1">
                    <h1 className="font-serif text-3xl font-bold text-slate-900">{userProfile.full_name}</h1>
                    <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-200 border-amber-200 uppercase tracking-wide text-xs">
                        {candidate.current_stage || "Registered"}
                    </Badge>
                 </div>
                <p className="text-slate-500 font-medium flex items-center gap-2">
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-sm font-mono tracking-tight">{candidate.nim}</span> 
                    <span className="text-slate-300">•</span>
                    <span>{candidate.major}</span>
                </p>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Photo & General Info */}
        <div className="lg:col-span-4 space-y-6">
             <Card className="border-slate-200 shadow-sm overflow-hidden bg-white">
                <div className="aspect-[3/4] bg-slate-100 relative group border-b border-slate-100">
                     {/* Pas Foto Preview if available */}
                     {candidate.pas_photo_url ? (
                        <img src={candidate.pas_photo_url} alt="Pas Foto" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                     ) : (
                        <div className="flex items-center justify-center h-full text-slate-400 text-sm flex-col gap-2">
                            <span className="h-12 w-12 rounded-full bg-slate-200 mx-auto opacity-50" />
                            No Photo
                        </div>
                     )}
                </div>
                 <CardContent className="p-6">
                    <h3 className="font-serif font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                        Informasi Fisik
                    </h3>
                    <div className="space-y-4">
                         <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="text-slate-500 text-sm">Tinggi Badan</span>
                            <span className="font-bold text-slate-900">{candidate.height_tb} cm</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                            <span className="text-slate-500 text-sm">Berat Badan</span>
                            <span className="font-bold text-slate-900">{candidate.weight_bb} kg</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Right Column: Detailed Info & Files */}
        <div className="lg:col-span-8 space-y-8">
             {/* Scoring Form if applicable - Highlighted Area */}
             {criteria.length > 0 && !candidate.is_eliminated && (
                <Card className="border-amber-200 bg-amber-50/20 shadow-sm">
                    <CardHeader className="border-b border-amber-100 pb-4">
                        <CardTitle className="text-xl font-serif font-bold text-amber-900 flex items-center gap-2">
                            <CheckCircle2 className="h-5 w-5" />
                            Penilaian: {candidate.current_stage}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <ScoringForm candidateId={candidate.id} criteria={criteria} />
                    </CardContent>
                </Card>
             )}

             {/* Review Actions */}
             <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -mr-16 -mt-16 blur-xl" />
                 <div className="relative z-10">
                     <h3 className="font-serif font-bold text-xl text-white mb-4">Keputusan Tahap Ini</h3>
                     <p className="text-slate-400 mb-6 max-w-lg">
                        Tentukan nasib kandidat untuk tahap seleksi saat ini. Keputusan tidak dapat diubah setelah disimpan.
                     </p>
                     <ReviewButtons candidateId={candidate.id} currentStage={candidate.current_stage} />
                 </div>
             </div>

             {/* Info Files */}
            <Card className="border-slate-200 shadow-sm bg-white">
                <CardHeader className="border-b border-slate-100">
                    <CardTitle className="text-lg font-serif text-slate-900">Berkas Pendaftaran</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4 pt-6">
                     {/* CV */}
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors bg-white group hover:border-amber-200">
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-slate-900">Curriculum Vitae</span>
                            <span className="text-xs text-slate-500 bg-slate-100 group-hover:bg-amber-50 px-2 py-0.5 rounded w-fit transition-colors">PDF Document</span>
                        </div>
                        {candidate.cv_url ? (
                            <Button variant="outline" size="sm" asChild className="h-9 border-slate-200 group-hover:border-amber-200 group-hover:text-amber-700">
                                <a href={candidate.cv_url} target="_blank" rel="noopener noreferrer">View</a>
                            </Button>
                        ) : <span className="text-sm text-red-500 font-medium bg-red-50 px-2 py-1 rounded">Missing</span>}
                    </div>

                    {/* KTM */}
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors bg-white group hover:border-amber-200">
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-slate-900">Kartu Tanda Mahasiswa</span>
                            <span className="text-xs text-slate-500 bg-slate-100 group-hover:bg-amber-50 px-2 py-0.5 rounded w-fit transition-colors">Scan File</span>
                        </div>
                        {candidate.ktm_url ? (
                            <Button variant="outline" size="sm" asChild className="h-9 border-slate-200 group-hover:border-amber-200 group-hover:text-amber-700">
                                <a href={candidate.ktm_url} target="_blank" rel="noopener noreferrer">View</a>
                            </Button>
                        ) : <span className="text-sm text-red-500 font-medium bg-red-50 px-2 py-1 rounded">Missing</span>}
                    </div>

                     {/* Full Body Photo */}
                    <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors bg-white group hover:border-amber-200 md:col-span-2">
                        <div className="flex flex-col gap-1">
                            <span className="font-medium text-slate-900">Foto Full Body</span>
                            <span className="text-xs text-slate-500 bg-slate-100 group-hover:bg-amber-50 px-2 py-0.5 rounded w-fit transition-colors">JPG/PNG</span>
                        </div>
                        {candidate.photo_url ? (
                            <Button variant="outline" size="sm" asChild className="h-9 border-slate-200 group-hover:border-amber-200 group-hover:text-amber-700">
                                <a href={candidate.photo_url} target="_blank" rel="noopener noreferrer">View</a>
                            </Button>
                        ) : <span className="text-sm text-red-500 font-medium bg-red-50 px-2 py-1 rounded">Missing</span>}
                    </div>
                </CardContent>
            </Card>

             {/* Hobbies & Achievements */}
             <Card className="border-slate-200 shadow-sm bg-white">
                <CardHeader className="border-b border-slate-100">
                    <CardTitle className="text-lg font-serif text-slate-900">Minat & Bakat</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                    <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Hobi</h4>
                        <p className="text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed min-h-[60px]">{candidate.hobbies || "-"}</p>
                    </div>
                     <Separator className="bg-slate-100" />
                    <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Prestasi</h4>
                        <p className="text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-100 leading-relaxed whitespace-pre-line min-h-[60px]">{candidate.achievements || "-"}</p>
                    </div>
                </CardContent>
             </Card>
        </div>
      </div>
    </div>
  );
}

