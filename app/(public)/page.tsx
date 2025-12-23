import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Trophy, Users, Star, ArrowRight, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 selection:bg-amber-500 selection:text-white">
      {/* Hero Section - Midnight & Gold Theme */}
      <section className="relative overflow-hidden bg-slate-950 pt-24 pb-32 lg:pt-40 lg:pb-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black opacity-80" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-amber-600/20 blur-3xl" />
        <div className="absolute top-1/2 -left-24 h-64 w-64 rounded-full bg-blue-900/20 blur-3xl" />
        
        <div className="container relative px-4 md:px-6 z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <div className="space-y-6">
                <Badge variant="outline" className="text-amber-400 border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm uppercase tracking-wider backdrop-blur-sm">
                  <Sparkles className="w-3 h-3 mr-2 inline-block" />
                  Official Selection 2025
                </Badge>
                <h1 className="font-serif text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl leading-tight">
                  Wujudkan Potensi, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                    Jadilah Inspirasi
                  </span>
                </h1>
                <p className="max-w-[600px] text-lg text-slate-300 font-light leading-relaxed tracking-wide">
                  Bergabunglah dengan ajang pemilihan Duta Kampus Universitas Serang Raya. 
                  Tunjukkan bakat dan integritasmu untuk menjadi wajah kebanggaan universitas.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/register">
                  <Button size="lg" className="rounded-full bg-amber-600 text-white hover:bg-amber-700 min-w-[180px] h-14 text-lg font-medium shadow-lg shadow-amber-900/20 transition-all hover:scale-105">
                    Daftar Sekarang
                  </Button>
                </Link>
                <Link href="#about">
                  <Button variant="outline" size="lg" className="rounded-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white min-w-[180px] h-14 text-lg bg-transparent transition-all">
                    Pelajari Detail
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-4 text-sm text-slate-400 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-xs font-medium text-white shadow-sm">
                        {/* Placeholder avatars if needed, or simple circles */}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                    <span className="font-semibold text-white">120+ Pendaftar</span>
                    <span className="text-slate-500">Telah bergabung bulan ini</span>
                </div>
              </div>
            </div>

            <div className="relative mx-auto lg:mx-0 w-full max-w-[500px] lg:max-w-none animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-slate-800 shadow-2xl relative border border-slate-700/50 group">
                <Image
                  src="/images/hero.png"
                  alt="Duta Kampus UNSERA"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                    <p className="text-white font-serif italic">"Kesempatan untuk bersinar dan berkontribusi."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Values Section */}
      <section id="about" className="py-24 bg-white relative z-20 -mt-8 rounded-t-[3rem] shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)]">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16 space-y-4">
             <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-5xl">Nilai Utama</h2>
             <p className="text-slate-500 max-w-2xl mx-auto text-lg">Tiga pilar yang menjadi fondasi seorang Duta Kampus.</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Trophy,
                title: "Prestasi",
                description: "Wadah untuk mengukir pencapaian gemilang di tingkat regional hingga nasional.",
                color: "text-amber-600",
                bg: "bg-amber-50"
              },
              {
                icon: Users,
                title: "Kepemimpinan",
                description: "Mengasah kemampuan memimpin dan berbicara di depan publik sebagai representasi kampus.",
                color: "text-blue-600",
                bg: "bg-blue-50"
              },
              {
                icon: Star,
                title: "Karakter",
                description: "Membentuk pribadi berintegritas dan memiliki kepedulian sosial yang tinggi.",
                color: "text-purple-600",
                bg: "bg-purple-50"
              }
            ].map((item, index) => (
              <Card key={index} className="group border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="pt-8 p-8">
                  <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 font-serif text-2xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-lg">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent opacity-50" />
        <div className="container px-4 md:px-6">
          <div className="mb-16 text-center">
            <Badge variant="outline" className="mb-4 border-slate-300 bg-white text-slate-600 px-3 py-1">Timeline 2025</Badge>
            <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-5xl">Tahapan Seleksi</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-lg">
              Persiapkan dirimu untuk rangkaian seleksi yang kompetitif dan membangun.
            </p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-[20px] md:left-1/2 h-full w-0.5 -translate-x-1/2 bg-slate-200" />
            
            <div className="space-y-12">
              {[
                {
                  phase: "Administrasi",
                  date: "1 - 20 Januari",
                  desc: "Pendaftaran online dan upload berkas.",
                  status: "current"
                },
                {
                  phase: "Audisi Tahap I",
                  date: "25 Januari",
                  desc: "Tes tertulis, TB/BB, dan wawancara.",
                  status: "upcoming"
                },
                {
                  phase: "Audisi Tahap II & Bakat",
                  date: "26 Januari",
                  desc: "Deep interview dan unjuk bakat.",
                  status: "upcoming"
                },
                {
                  phase: "Karantina",
                  date: "1 - 3 Februari",
                  desc: "Pembekalan intensif dan grooming.",
                  status: "upcoming"
                },
                {
                  phase: "Grand Final",
                  date: "10 Februari",
                  desc: "Malam penganugerahan Duta Kampus.",
                  status: "upcoming"
                }
              ].map((item, index) => (
                <div key={index} className={`relative flex flex-row md:gap-8 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Text Content */}
                  <div className={`flex-1 w-full pl-12 md:pl-0 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                     <h3 className={`font-serif text-xl font-bold ${index === 0 ? 'text-amber-600' : 'text-slate-900'}`}>{item.phase}</h3>
                     <p className="text-slate-500 mb-1">{item.desc}</p>
                  </div>

                  {/* Dot/Marker */}
                  <div className={`absolute left-0 top-1 md:relative md:top-auto md:left-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-slate-50 shadow-lg z-10 ${index === 0 ? 'bg-amber-600 text-white' : 'bg-white text-slate-400'}`}>
                    <span className="text-xs font-bold">{index + 1}</span>
                  </div>

                  {/* Date Content */}
                  <div className={`flex-1 w-full pl-12 md:pl-0 hidden md:block ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <Badge variant="secondary" className="bg-slate-200 text-slate-700 hover:bg-slate-300">
                          <CalendarDays className="h-3 w-3 mr-2" />
                          {item.date}
                      </Badge>
                  </div>
                   {/* Mobile Date */}
                   <div className="md:hidden absolute left-12 top-14">
                      <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">{item.date}</span>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed bg-center opacity-20 transform scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
        
        <div className="container relative px-4 md:px-6 text-center max-w-3xl mx-auto">
          <h2 className="mb-8 font-serif text-4xl font-bold md:text-6xl tracking-tight">Siap Menjadi Inspirasi?</h2>
          <p className="mb-10 text-slate-300 text-xl leading-relaxed">
            Bergabunglah dengan komunitas mahasiswa berprestasi. Jangan lewatkan kesempatan emas ini.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Link href="/register">
              <Button size="lg" className="rounded-full bg-amber-600 text-white hover:bg-amber-700 h-16 px-10 text-lg font-bold shadow-2xl shadow-amber-900/50 hover:scale-105 transition-transform">
                Daftar Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
