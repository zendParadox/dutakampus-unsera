
import { createClient } from "@/app/_lib/supabase-server";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarDays, ArrowLeft, Share2 } from "lucide-react";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: news } = await supabase.from("announcements").select("title").eq("id", id).single();
  return {
    title: news?.title || "Pengumuman",
  };
}

export default async function AnnouncementDetailPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  
  const { data: news } = await supabase
    .from("announcements")
    .select("*, users(full_name)")
    .eq("id", id)
    .single() as any; 

  if (!news || !news.is_published) {
      notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
            <Button variant="ghost" asChild className="pl-0 text-slate-500 hover:text-slate-900 group">
                <Link href="/announcements">
                    <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                    Kembali ke Daftar
                </Link>
            </Button>
        </div>

        <article className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Cover Image */}
            {news.image_url && (
                <div className="w-full aspect-video md:aspect-[21/9] bg-slate-100 relative">
                     <img 
                        src={news.image_url} 
                        alt={news.title} 
                        className="w-full h-full object-cover" 
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>
            )}

            <div className="p-8 md:p-12 space-y-6">
                <div className="flex flex-wrap gap-4 items-center text-sm text-slate-500 border-b border-slate-100 pb-6 mb-6">
                    <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100 px-3 py-1">
                        Info
                    </Badge>
                    <div className="flex items-center">
                        <CalendarDays className="h-4 w-4 mr-2" />
                        {new Date(news.created_at).toLocaleDateString("id-ID", {
                            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                        })}
                    </div>
                </div>

                <h1 className="font-serif text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
                    {news.title}
                </h1>

                {/* Content with robust formatting */}
                <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap break-words">
                    {news.content}
                </div>
            </div>
            
            <div className="bg-slate-50 p-6 md:p-8 border-t border-slate-100 flex justify-between items-center">
                <div className="text-sm text-slate-500">
                     Diposting oleh: <span className="font-semibold">{news.users?.full_name || "Admin"}</span>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                    <Share2 className="h-4 w-4" />
                    Bagikan
                </Button>
            </div>
        </article>
      </div>
    </div>
  );
}
