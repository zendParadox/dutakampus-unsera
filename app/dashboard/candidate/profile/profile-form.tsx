"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { updateCandidateProfile } from "@/app/_lib/actions";
import { useRouter } from "next/navigation";
import { Loader2, Upload } from "lucide-react";

// Schema for validation
const profileSchema = z.object({
  full_name: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  nim: z.string().min(5, "NIM minimal 5 karakter"),
  major: z.string().min(3, "Jurusan minimal 3 karakter"),
  height_tb: z.coerce.number().min(100, "Tinggi badan tidak valid"),
  weight_bb: z.coerce.number().min(30, "Berat badan tidak valid"),
  hobbies: z.string().min(3, "Hobi wajib diisi"),
  achievements: z.string().optional(),
  // Files are handled separately in the action, but validated here if needed
  // We'll keep them optional in schema and handle required logic in UI/Action
});

type ProfileFormValues = z.infer<typeof profileSchema>;

type Props = {
  initialData: any; // Using any for simplicity with Supabase join types, but strictly typed in usage
  userId: string;
};

export function ProfileForm({ initialData, userId }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema) as any,
    defaultValues: {
      full_name: initialData?.full_name || "",
      nim: initialData?.nim || "",
      major: initialData?.major || "",
      height_tb: Number(initialData?.height_tb) || 0,
      weight_bb: Number(initialData?.weight_bb) || 0,
      hobbies: initialData?.hobbies || "",
      achievements: initialData?.achievements || "",
    },
  });

  async function onSubmit(data: ProfileFormValues) {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("userId", userId);
      formData.append("full_name", data.full_name);
      formData.append("nim", data.nim);
      formData.append("major", data.major);
      formData.append("height_tb", data.height_tb.toString());
      formData.append("weight_bb", data.weight_bb.toString());
      formData.append("hobbies", data.hobbies);
      formData.append("achievements", data.achievements || "");
      
      // Handle file inputs manually since react-hook-form is tricky with file lists
      const photoInput = document.querySelector('input[name="photo"]') as HTMLInputElement;
      const pasPhotoInput = document.querySelector('input[name="pas_photo"]') as HTMLInputElement;
      const cvInput = document.querySelector('input[name="cv"]') as HTMLInputElement;
      const ktmInput = document.querySelector('input[name="ktm"]') as HTMLInputElement;

      if (photoInput?.files?.[0]) formData.append("photo", photoInput.files[0]);
      if (pasPhotoInput?.files?.[0]) formData.append("pas_photo", pasPhotoInput.files[0]);
      if (cvInput?.files?.[0]) formData.append("cv", cvInput.files[0]);
      if (ktmInput?.files?.[0]) formData.append("ktm", ktmInput.files[0]);

      const result = await updateCandidateProfile(formData);
      
      if (result.success) {
        alert("Profil berhasil disimpan!");
        router.refresh();
      } else {
        alert(result.error || "Gagal menyimpan profil.");
      }
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-4xl">
        
        {/* Personal Info Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="h-8 w-1.5 bg-amber-500 rounded-r-md" />
             <h2 className="text-xl font-serif font-bold text-slate-900">Informasi Pribadi</h2>
          </div>
          
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4">
              <p className="text-sm text-slate-500">Lengkapi data diri sesuai dengan Kartu Tanda Mahasiswa (KTM).</p>
            </div>
            <CardContent className="p-6 md:p-8 grid gap-6 md:grid-cols-2">
              <div className="col-span-2">
                <FormField
                  control={form.control}
                  name="full_name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input className="h-11 border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" placeholder="Nama Lengkap Anda" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="nim"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700">NIM</FormLabel>
                    <FormControl>
                      <Input className="h-11 border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" placeholder="Nomor Induk Mahasiswa" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="major"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700">Jurusan</FormLabel>
                    <FormControl>
                      <Input className="h-11 border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" placeholder="Sistem Informasi..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="height_tb"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700">Tinggi Badan (cm)</FormLabel>
                    <FormControl>
                      <Input type="number" className="h-11 border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="weight_bb"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700">Berat Badan (kg)</FormLabel>
                    <FormControl>
                      <Input type="number" className="h-11 border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="col-span-2">
                <FormField
                  control={form.control}
                  name="hobbies"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Hobi & Minat</FormLabel>
                      <FormControl>
                        <Textarea className="min-h-[100px] border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" placeholder="Menyanyi, menari, membaca..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="col-span-2">
                <FormField
                  control={form.control}
                  name="achievements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Prestasi (Opsional)</FormLabel>
                      <FormControl>
                        <Textarea className="min-h-[100px] border-slate-200 focus-visible:ring-amber-500/20 focus-visible:border-amber-500" placeholder="Juara 1 Lomba..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Files Section */}
        <div className="space-y-4">
           <div className="flex items-center gap-3">
             <div className="h-8 w-1.5 bg-amber-500 rounded-r-md" />
             <h2 className="text-xl font-serif font-bold text-slate-900">Berkas Pendukung</h2>
          </div>
          
          <Card className="border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 px-6 py-4">
               <p className="text-sm text-slate-500">Maksimum ukuran file 5MB per dokumen.</p>
            </div>
            <CardContent className="p-6 md:p-8 grid gap-6">
              <div className="p-5 border border-slate-200 rounded-xl bg-slate-50/30 hover:bg-slate-50 transition-colors group">
                <div className="flex flex-col space-y-3">
                    <div className="flex items-center justify-between">
                         <label className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            Pas Foto (3:4)
                            <span className="text-xs font-normal text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">Wajib</span>
                         </label>
                         {initialData?.pas_photo_url && (
                          <Button type="button" variant="outline" size="sm" className="h-8 text-xs border-amber-200 text-amber-700 hover:bg-amber-50" asChild>
                            <a href={initialData.pas_photo_url} target="_blank" rel="noreferrer">Lihat File</a>
                          </Button>
                        )}
                    </div>
                  <Input type="file" name="pas_photo" accept="image/*" className="cursor-pointer file:bg-slate-900 file:text-white file:border-0 file:mr-4 file:px-4 file:py-2 file:rounded-md file:text-sm file:font-medium hover:file:bg-slate-800 transition-all border-slate-200" />
                  <p className="text-xs text-slate-500 flex items-center gap-1"><Upload className="h-3 w-3" /> Format JPG/PNG, background merah/biru.</p>
                </div>
              </div>

               <div className="p-5 border border-slate-200 rounded-xl bg-slate-50/30 hover:bg-slate-50 transition-colors group">
                <div className="flex flex-col space-y-3">
                     <div className="flex items-center justify-between">
                         <label className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            Foto Full Body
                            <span className="text-xs font-normal text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">Wajib</span>
                         </label>
                         {initialData?.photo_url && (
                          <Button type="button" variant="outline" size="sm" className="h-8 text-xs border-amber-200 text-amber-700 hover:bg-amber-50" asChild>
                            <a href={initialData.photo_url} target="_blank" rel="noreferrer">Lihat File</a>
                          </Button>
                        )}
                    </div>
                  <Input type="file" name="photo" accept="image/*" className="cursor-pointer file:bg-slate-900 file:text-white file:border-0 file:mr-4 file:px-4 file:py-2 file:rounded-md file:text-sm file:font-medium hover:file:bg-slate-800 transition-all border-slate-200" />
                  <p className="text-xs text-slate-500 flex items-center gap-1"><Upload className="h-3 w-3" /> Format JPG/PNG, background polos, pakaian rapi.</p>
                </div>
              </div>

                <div className="p-5 border border-slate-200 rounded-xl bg-slate-50/30 hover:bg-slate-50 transition-colors group">
                <div className="flex flex-col space-y-3">
                     <div className="flex items-center justify-between">
                         <label className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            CV / Daftar Riwayat Hidup
                            <span className="text-xs font-normal text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">Wajib (PDF)</span>
                         </label>
                         {initialData?.cv_url && (
                          <Button type="button" variant="outline" size="sm" className="h-8 text-xs border-amber-200 text-amber-700 hover:bg-amber-50" asChild>
                            <a href={initialData.cv_url} target="_blank" rel="noreferrer">Lihat File</a>
                          </Button>
                        )}
                    </div>
                  <Input type="file" name="cv" accept=".pdf" className="cursor-pointer file:bg-slate-900 file:text-white file:border-0 file:mr-4 file:px-4 file:py-2 file:rounded-md file:text-sm file:font-medium hover:file:bg-slate-800 transition-all border-slate-200" />
                  <p className="text-xs text-slate-500 flex items-center gap-1"><Upload className="h-3 w-3" /> Format PDF.</p>
                </div>
              </div>

                <div className="p-5 border border-slate-200 rounded-xl bg-slate-50/30 hover:bg-slate-50 transition-colors group">
                <div className="flex flex-col space-y-3">
                     <div className="flex items-center justify-between">
                         <label className="text-base font-semibold text-slate-900 flex items-center gap-2">
                            Scan KTM
                            <span className="text-xs font-normal text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">Wajib</span>
                         </label>
                         {initialData?.ktm_url && (
                          <Button type="button" variant="outline" size="sm" className="h-8 text-xs border-amber-200 text-amber-700 hover:bg-amber-50" asChild>
                            <a href={initialData.ktm_url} target="_blank" rel="noreferrer">Lihat File</a>
                          </Button>
                        )}
                    </div>
                  <Input type="file" name="ktm" accept="image/*,.pdf" className="cursor-pointer file:bg-slate-900 file:text-white file:border-0 file:mr-4 file:px-4 file:py-2 file:rounded-md file:text-sm file:font-medium hover:file:bg-slate-800 transition-all border-slate-200" />
                  <p className="text-xs text-slate-500 flex items-center gap-1"><Upload className="h-3 w-3" /> Format JPG/PNG/PDF.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit" size="lg" className="bg-slate-900 hover:bg-slate-800 text-white min-w-[200px] h-12 text-base shadow-lg shadow-slate-900/10 transition-transform hover:scale-[1.02]" disabled={loading}>
            {loading ? (
                <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Menyimpan...
                </>
            ) : "Simpan Biodata"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
