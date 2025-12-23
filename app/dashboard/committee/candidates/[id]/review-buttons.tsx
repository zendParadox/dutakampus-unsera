"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { submitAdminReview } from "@/app/_lib/committee-actions";
import { useRouter } from "next/navigation";

export function ReviewButtons({ candidateId, currentStage }: { candidateId: number, currentStage?: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const getApproveLabel = () => {
      switch(currentStage) {
          case "Administrasi": return "Lolos ke Audisi";
          case "Audisi": return "Lolos ke Karantina";
          case "Karantina": return "Lolos ke Grand Final";
          case "GrandFinal": return "Pilih Sebagai Pemenang";
          default: return "Lolos Seleksi";
      }
  };

  const handleReview = async (action: "approve" | "reject") => {
    const confirmMsg = action === "approve" 
        ? `Konfirmasi: ${getApproveLabel()}?` 
        : "Konfirmasi: Tolak kandidat ini?";
    
    if (!confirm(confirmMsg)) return;
    
    setLoading(true);
    try {
      await submitAdminReview(candidateId, action);
      router.refresh(); 
      router.push("/dashboard/committee"); 
    } catch (error) {
      alert("Gagal memproses review.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-4 pt-4">
      <Button 
        onClick={() => handleReview("approve")}
        disabled={loading}
        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20 transition-all hover:scale-[1.02] h-11 text-base font-medium"
      >
        {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <CheckCircle2 className="mr-2 h-5 w-5" />}
        {getApproveLabel()}
      </Button>
      
      <Button 
        onClick={() => handleReview("reject")}
        disabled={loading}
        variant="destructive" 
        className="flex-1 shadow-lg shadow-red-600/20 transition-all hover:scale-[1.02] h-11 text-base font-medium bg-red-600 hover:bg-red-700"
      >
        {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <XCircle className="mr-2 h-5 w-5" />}
        Tolak Kandidat
      </Button>
    </div>
  );
}
