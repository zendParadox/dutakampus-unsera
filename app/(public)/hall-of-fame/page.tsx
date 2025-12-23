
import { createClient } from "@/app/_lib/supabase-server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Crown, Star, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Hall of Fame | Duta Kampus",
  description: "Daftar pemenang Duta Kampus dari tahun ke tahun.",
};

export default async function HallOfFamePage() {
  const supabase = await createClient();
  const { data: winners } = await supabase
    .from("hall_of_fame")
    .select("*")
    .order("year", { ascending: false });

  // Group winners by year
  const winnersByYear = (winners || []).reduce((acc: any, winner: any) => {
      const year = winner.year;
      if (!acc[year]) {
          acc[year] = [];
      }
      acc[year].push(winner);
      return acc;
  }, {});

  // Sort years descending
  const years = Object.keys(winnersByYear).sort((a, b) => Number(b) - Number(a));

  return (
    <div className="min-h-screen bg-slate-950 text-white py-12 px-6 relative overflow-hidden">
       {/* Background Elements */}
       <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-amber-900/20 to-transparent pointer-events-none" />
       
       <div className="max-w-6xl mx-auto relative z-10 space-y-16">
          <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 text-amber-400 mb-4">
                  <Crown className="h-4 w-4" />
                  <span className="text-sm font-semibold tracking-wider uppercase">Wall of Greatness</span>
              </div>
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent pb-2">
                  Hall of Fame
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                  Mengenang inspirasi dan dedikasi para Duta Kampus terpilih yang telah mengharumkan nama almamater.
              </p>
          </div>

          {(years.length === 0) ? (
              <div className="text-center py-20 border border-slate-800 rounded-2xl bg-slate-900/50">
                  <Trophy className="h-16 w-16 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">Belum ada data Hall of Fame.</p>
              </div>
          ) : (
            <div className="space-y-20">
                {years.map((year: any) => (
                    <div key={year} className="relative">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-slate-700" />
                            <h2 className="font-serif text-3xl font-bold text-amber-500 border border-amber-500/30 px-6 py-2 rounded-full bg-amber-500/10">
                                Angkatan {year}
                            </h2>
                            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-slate-700" />
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center max-w-5xl mx-auto">
                            {winnersByYear[year].map((winner: any) => (
                                <Card key={winner.id} className="bg-slate-900 border-slate-800 overflow-hidden group hover:border-amber-500/50 transition-colors duration-500">
                                    <div className="aspect-[4/5] bg-slate-800 relative flex items-center justify-center overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                                        {winner.photo_url ? (
                                             // Use standard img tag if external URL or next/image if configured
                                            <img src={winner.photo_url} alt={winner.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                        ) : (
                                            <User className="h-32 w-32 text-slate-700 group-hover:text-amber-500/20 transition-all duration-500" />
                                        )}
                                        <div className="absolute bottom-4 left-4 z-20">
                                            <Badge className="bg-amber-500 text-slate-900 hover:bg-amber-400 mb-2 border-0">
                                                {winner.title}
                                            </Badge>
                                        </div>
                                    </div>
                                    <CardContent className="p-6 relative">
                                        <div className="absolute -top-6 right-6 h-12 w-12 bg-slate-950 rounded-full border border-slate-700 flex items-center justify-center p-2 z-20 group-hover:border-amber-500/50 transition-colors">
                                            <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
                                        </div>
                                        <h3 className="font-serif text-2xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors">
                                            {winner.name}
                                        </h3>
                                        <p className="text-slate-400 text-sm mb-3">
                                            Jurusan {winner.major}
                                        </p>
                                        {winner.quote && (
                                            <p className="text-slate-500 text-sm italic border-l-2 border-slate-700 pl-3">
                                                "{winner.quote}"
                                            </p>
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
          )}

          <div className="text-center py-10 mt-10 border-t border-slate-800">
              <p className="text-slate-500">
                  Ingin menjadi bagian dari sejarah? <Link href="/register" className="text-amber-500 hover:text-amber-400 underline decoration-amber-500/30 font-medium">Daftar Sekarang</Link>
              </p>
          </div>
       </div>
    </div>
  );
}
