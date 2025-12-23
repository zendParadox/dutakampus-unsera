
import { createClient } from "@/app/_lib/supabase-server";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Megaphone, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Pengumuman | Duta Kampus",
  description: "Berita dan informasi terbaru seputar pemilihan Duta Kampus.",
};

export default async function AnnouncementsPage() {
  const supabase = await createClient();

  const { data: news } = await supabase
    .from("announcements")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-4">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-slate-900">
                Pengumuman & Berita
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
                Informasi terbaru mengenai jadwal seleksi, hasil penilaian, dan kegiatan Duta Kampus.
            </p>
        </div>

        {(!news || news.length === 0) ? (
             <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
                <Megaphone className="h-16 w-16 text-slate-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-400">Belum ada pengumuman.</h3>
                <p className="text-slate-400">Pantau terus halaman ini untuk informasi terbaru.</p>
             </div>
        ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {news.map((item) => (
                    <Card key={item.id} className="hover:shadow-lg transition-all duration-300 border-slate-200 group flex flex-col h-full overflow-hidden">
                        {/* News Thumbnail */}
                        <div className="aspect-video w-full bg-slate-100 relative overflow-hidden">
                             {item.image_url ? (
                                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                             ) : (
                                <div className="flex items-center justify-center w-full h-full text-slate-300 bg-slate-50">
                                     <Megaphone className="h-10 w-10 opacity-20" />
                                </div>
                             )}
                             <Badge variant="secondary" className="absolute top-4 left-4 bg-white/90 backdrop-blur text-slate-900 hover:bg-white shadow-sm">
                                Info
                             </Badge>
                        </div>
                        
                        <CardHeader className="pb-3">
                            <div className="flex items-center text-xs text-slate-400 mb-2">
                                <CalendarDays className="h-3 w-3 mr-1" />
                                {new Date(item.created_at).toLocaleDateString("id-ID", {
                                    day: 'numeric', month: 'long', year: 'numeric'
                                })}
                            </div>
                            <CardTitle className="font-serif text-xl line-clamp-2 text-slate-900 group-hover:text-amber-600 transition-colors">
                                {item.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 pb-4">
                            <p className="text-slate-600 line-clamp-3 text-sm leading-relaxed">
                                {item.content}
                            </p>
                        </CardContent>
                        <CardFooter className="pt-0 pb-6">
                            <Button variant="link" className="p-0 text-amber-600 font-semibold hover:text-amber-700 h-auto" asChild>
                                <Link href={`/announcements/${item.id}`}>
                                    Baca Selengkapnya →
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}
