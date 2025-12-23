
import { createClient } from "@/app/_lib/supabase-server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Image as ImageIcon, Calendar } from "lucide-react";

export const metadata = {
  title: "Galeri | Duta Kampus",
  description: "Dokumentasi kegiatan dan momen berharga Duta Kampus.",
};

export default async function GalleryPage() {
  const supabase = await createClient();

  // Fetch photos
  const { data: photos } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("event_date", { ascending: false });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="text-center space-y-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900">
                Galeri Kegiatan
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
                Momen-momen berharga dalam perjalanan pemilihan Duta Kampus.
            </p>
        </div>

        {(!photos || photos.length === 0) ? (
             <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
                <ImageIcon className="h-16 w-16 text-slate-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-400">Belum ada foto dokumentasi.</h3>
                <p className="text-slate-400">Kunjungi halaman ini lagi nanti.</p>
             </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-max">
                {photos.map((photo) => (
                    <Card key={photo.id} className="group break-inside-avoid overflow-hidden border-slate-200 hover:shadow-xl transition-all duration-300">
                        <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                            {photo.photo_url ? (
                                <img 
                                    src={photo.photo_url} 
                                    alt={photo.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                    loading="lazy"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-slate-300">
                                    <ImageIcon className="h-10 w-10" />
                                </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <p className="text-white font-semibold line-clamp-2">{photo.title}</p>
                                <div className="flex items-center text-xs text-slate-300 mt-1">
                                    <Calendar className="h-3 w-3 mr-1" />
                                    {new Date(photo.event_date).toLocaleDateString("id-ID", {
                                        day: 'numeric', month: 'long', year: 'numeric'
                                    })}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}
