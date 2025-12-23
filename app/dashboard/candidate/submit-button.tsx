"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Send } from "lucide-react";
import { submitApplication } from "@/app/_lib/actions";
import { useRouter } from "next/navigation";

interface SubmitButtonProps {
  isProfileComplete: boolean;
  hasSubmitted: boolean;
}

export function SubmitButton({ isProfileComplete, hasSubmitted }: SubmitButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    if (!confirm("Apakah Anda yakin ingin mengirim pendaftaran? Data tidak akan bisa diubah setelah ini (dalam implementasi nyata).")) return;
    
    setLoading(true);
    try {
      await submitApplication();
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Gagal mengirim pendaftaran.");
    } finally {
      setLoading(false);
    }
  };

  if (hasSubmitted) {
      return (
        <Button variant="outline" className="w-full bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200" disabled>
          Sedang Diverifikasi
        </Button>
      )
  }

  if (!isProfileComplete) {
      return (
        <Button variant="outline" className="w-full" disabled>
          Lengkapi Profil Terlebih Dahulu
        </Button>
      )
  }

  return (
    <Button 
        className="w-full bg-blue-600 hover:bg-blue-700 text-white" 
        onClick={handleSubmit} 
        disabled={loading}
    >
      {loading ? (
        <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Mengirim...
        </>
      ) : (
        <>
            <Send className="mr-2 h-4 w-4" />
            Submit Pendaftaran
        </>
      )}
    </Button>
  );
}
