"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signup } from "../actions";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button 
      className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium h-11 transition-all hover:scale-[1.02]" 
      disabled={pending}
    >
      {pending ? "Memproses..." : "Daftar"}
    </Button>
  );
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(signup, null);

  return (
    <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-xl text-slate-100 shadow-2xl">
      <CardHeader className="space-y-1 text-center pb-8">
        <Link href="/" className="text-amber-500 font-serif font-bold text-xl mb-6 block hover:text-amber-400 transition-colors">
            Duta Kampus 2025
        </Link>
        <CardTitle className="text-3xl font-serif font-bold text-white tracking-tight">Daftar Akun</CardTitle>
        <CardDescription className="text-slate-400 text-base">
           Mulailah perjalananmu menuju prestasi
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullname" className="text-slate-300">Nama Lengkap</Label>
            <Input 
                id="fullname" 
                name="fullname" 
                placeholder="Contoh: Budi Santoso" 
                className="bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-600 focus:ring-amber-600/20 h-11"
                required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-300">Email</Label>
            <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="nama@email.com" 
                className="bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-600 focus:ring-amber-600/20 h-11"
                required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-300">Password</Label>
            <Input 
                id="password" 
                name="password" 
                type="password" 
                className="bg-slate-950/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-600 focus:ring-amber-600/20 h-11"
                required 
            />
          </div>
          
          {state?.error && (
            <div className="text-sm text-red-400 font-medium text-center bg-red-950/30 p-2 rounded border border-red-900/50">
              {state.error}
            </div>
          )}

          <SubmitButton />
        </form>
        
        <div className="text-center text-sm text-slate-500 pt-2">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-amber-500 hover:text-amber-400 hover:underline font-medium transition-colors">
            Masuk disini
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
