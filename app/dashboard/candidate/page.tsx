import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, AlertCircle, ArrowRight } from "lucide-react";
import { createClient } from "@/app/_lib/supabase-server";
import Link from "next/link";
import { SubmitButton } from "./submit-button";

export default async function CandidateDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null; // Should be handled by middleware

  // Parallel fetch: User details (for name) and Candidate details (for status)
  const [userProfileReq, candidateReq] = await Promise.all([
    supabase.from("users").select("full_name").eq("id", user.id).single() as any,
    supabase.from("candidates").select("*").eq("user_id", user.id).single() as any
  ]);

  const userName = userProfileReq.data?.full_name || "Calon Duta";
  const candidate = candidateReq.data;
  
  // Determine status
  const isEliminated = candidate?.is_eliminated;
  const currentStage = candidate?.current_stage || "Belum Mendaftar";
  const isProfileComplete = candidate?.nim && candidate?.major; // Simple check

  let statusLabel = currentStage;
  let statusBadge = candidate ? "Dalam Proses" : "Belum Ada Data";
  let statusTheme = "amber"; // amber, red, green

  if (isEliminated) {
      statusLabel = "Tidak Lolos Seleksi";
      statusBadge = "Ditolak";
      statusTheme = "red";
  } else if (currentStage === "Audisi" || currentStage === "Karantina" || currentStage === "GrandFinal") { 
       statusTheme = "green";
  }

  const getThemeClasses = (theme: string) => {
      switch(theme) {
          case "red": return "bg-red-100 text-red-700 border-red-200 hover:bg-red-200";
          case "green": return "bg-green-100 text-green-700 border-green-200 hover:bg-green-200";
          default: return "bg-amber-100 text-amber-700 hover:bg-amber-200 border-amber-200";
      }
  };

  const getIconTheme = (theme: string) => {
      switch(theme) {
          case "red": return "bg-red-100 text-red-600";
          case "green": return "bg-green-100 text-green-600";
          default: return "bg-amber-100 text-amber-600";
      }
  }

  return (
    <div className="space-y-8">
      <div className="relative">
        <h1 className="font-serif text-4xl font-bold text-slate-900 tracking-tight">Halo, {userName}</h1>
        <p className="text-slate-500 mt-2 text-lg">Perjalanan Anda menuju Duta Kampus dimulai di sini.</p>
        <div className="h-1 w-20 bg-amber-500 mt-4 rounded-full" />
      </div>

      {/* Status Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 -mt-4 -mr-4 h-32 w-32 bg-amber-50 rounded-full blur-3xl opacity-50" />
         
        <div className="relative z-10 flex items-center gap-6">
          <div className={`h-16 w-16 rounded-2xl flex items-center justify-center shadow-sm ${getIconTheme(statusTheme)}`}>
            {isEliminated ? <AlertCircle className="h-8 w-8" /> : <Clock className="h-8 w-8" />}
          </div>
          <div>
            <h3 className={`text-xl font-serif font-bold ${isEliminated ? "text-red-700" : "text-slate-900"}`}>
                {statusLabel}
            </h3>
            <p className="text-slate-500 mt-1 max-w-lg">
                {isEliminated ? "Jangan menyerah, masih ada kesempatan lain di masa depan." : "Pastikan seluruh data dan berkas Anda valid sebelum tanggal penutupan."}
            </p>
          </div>
        </div>
        <div className="relative z-10">
            <Badge className={`${getThemeClasses(statusTheme)} px-6 py-2 text-base font-medium rounded-full shadow-sm`}>
            {statusBadge}
            </Badge>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Step 1 */}
        <Card className={`border-slate-200 shadow-sm transition-all hover:shadow-md ${isProfileComplete ? "bg-white border-green-200" : "bg-white border-amber-200"}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-serif font-bold text-slate-900">01. Biodata & Berkas</CardTitle>
            {isProfileComplete ? (
                 <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                 </div>
            ) : (
                 <div className="h-8 w-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                    <AlertCircle className="h-5 w-5" />
                 </div>
            )}
           
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">Lengkapi data diri, fisik, kontak darurat, serta upload CV dan KTM sebagai syarat administrasi.</p>
            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20" asChild>
                <Link href="/dashboard/candidate/profile">
                    {isProfileComplete ? "Update Data" : "Lengkapi Sekarang"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Step 2 */}
        <Card className={`border-slate-200 shadow-sm ${!isProfileComplete && !candidate?.current_stage ? "opacity-60 grayscale" : "bg-white"}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-serif font-bold text-slate-900">02. Submit & Verifikasi</CardTitle>
            {candidate?.current_stage ? (
                 <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <Clock className="h-5 w-5" />
                 </div>
            ) : (
                 <div className="h-8 w-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <div className="h-2.5 w-2.5 bg-slate-400 rounded-full" />
                 </div>
            )}
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">Kirim pendaftaran Anda untuk diverifikasi oleh panitia seleksi. Hasil akan diumumkan di dashboard.</p>
            <SubmitButton 
                isProfileComplete={!!isProfileComplete} 
                hasSubmitted={!!candidate?.current_stage} 
            />
          </CardContent>
        </Card>

         {/* Step 3 */}
         <Card className={`border-slate-200 shadow-sm ${currentStage === "Audisi" || currentStage === "Karantina" || currentStage === "GrandFinal" ? "bg-white" : "opacity-60 grayscale"}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-serif font-bold text-slate-900">03. Wawancara</CardTitle>
              {currentStage === "Audisi" ? (
                  <div className="h-8 w-8 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                    <Clock className="h-5 w-5" />
                 </div>
            ) : (currentStage === "Karantina" || currentStage === "GrandFinal" ? (
                 <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle2 className="h-5 w-5" />
                 </div>
            ) : (
                 <div className="h-8 w-8 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <div className="h-2.5 w-2.5 bg-slate-400 rounded-full" />
                 </div>
            ))}
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">Tahap wawancara mendalam dan audisi bakat secara offline bagi yang lolos administrasi.</p>
             {currentStage === "Audisi" ? (
                 <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-600/20" asChild>
                    <Link href="#">
                        Lihat Jadwal
                    </Link>
                </Button>
            ) : (
                 <Button variant="outline" className="w-full border-slate-200 text-slate-400" disabled>
                  {currentStage === "Karantina" || currentStage === "GrandFinal" ? "Selesai" : "Menunggu..."}
                </Button>
            )}
           
          </CardContent>
        </Card>
      </div>

       {/* Announcements */}
        <div className="mt-8">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">Pengumuman Terbaru</h2>
            <Card className="border-l-4 border-l-amber-500 border-y border-r border-slate-200 shadow-sm bg-white">
                <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                        <div>
                            <h4 className="font-serif text-lg font-bold text-slate-900">Selamat Bergabung!</h4>
                            <p className="text-slate-600 mt-2 leading-relaxed">
                                Selamat datang di sistem seleksi Duta Kampus UNSERA. Harap membaca panduan pendaftaran dengan saksama.
                                Pastikan Anda melengkapi profil sebelum tenggat waktu.
                            </p>
                            <span className="text-xs font-medium text-slate-400 mt-4 block flex items-center gap-1">
                                <Clock className="h-3 w-3" /> 10 Desember 2024
                            </span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
