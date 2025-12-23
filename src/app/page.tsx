'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Crown,
  Calendar,
  Trophy,
  Users,
  ArrowRight,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react'

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Sample gallery images
  const galleryImages = [
    { url: '/api/placeholder/800/500', caption: 'Grand Final Duta Kampus 2024' },
    { url: '/api/placeholder/800/500', caption: 'Sesi Talent Show' },
    { url: '/api/placeholder/800/500', caption: 'Pembekalan Peserta' },
    { url: '/api/placeholder/800/500', caption: 'Technical Meeting' },
  ]

  // Sample news
  const newsItems = [
    {
      id: 1,
      title: 'Pendaftaran Duta Kampus 2025 Dibuka',
      excerpt: 'Pendaftaran resmi Duta Kampus 2025 telah dibuka. Daftarkan dirimu sekarang!',
      date: '10 Des 2024',
      image: '/api/placeholder/400/250'
    },
    {
      id: 2,
      title: 'Grand Final Akan Diselenggarakan Bulan Depan',
      excerpt: 'Grand Final pemilihan Duta Kampus akan diselenggarakan pada bulan Januari 2025.',
      date: '8 Des 2024',
      image: '/api/placeholder/400/250'
    },
    {
      id: 3,
      title: 'Technical Meeting Sukses Digelar',
      excerpt: 'Technical meeting telah sukses digelar dengan dihadiri seluruh peserta terpilih.',
      date: '5 Des 2024',
      image: '/api/placeholder/400/250'
    },
  ]

  // Sample timeline
  const timelineEvents = [
    { date: '1-15 Des', title: 'Pendaftaran', status: 'completed' },
    { date: '20 Des', title: 'Technical Meeting', status: 'completed' },
    { date: '5-10 Jan', title: 'Karantina', status: 'upcoming' },
    { date: '15 Jan', title: 'Grand Final', status: 'upcoming' },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [galleryImages.length])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-dark">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
                <Crown className="w-6 h-6 text-[#1a365d]" />
              </div>
              <span className="font-bold text-xl text-white">Duta Kampus</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="#about" className="text-white/80 hover:text-white transition-colors">Tentang</Link>
              <Link href="#gallery" className="text-white/80 hover:text-white transition-colors">Galeri</Link>
              <Link href="#timeline" className="text-white/80 hover:text-white transition-colors">Timeline</Link>
              <Link href="#news" className="text-white/80 hover:text-white transition-colors">Berita</Link>
              <Link href="/login">
                <Button className="bg-[#D4AF37] hover:bg-[#C9A227] text-[#1a365d] font-semibold">
                  Login Panitia
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-white/10">
              <div className="flex flex-col gap-4">
                <Link href="#about" className="text-white/80 hover:text-white transition-colors">Tentang</Link>
                <Link href="#gallery" className="text-white/80 hover:text-white transition-colors">Galeri</Link>
                <Link href="#timeline" className="text-white/80 hover:text-white transition-colors">Timeline</Link>
                <Link href="#news" className="text-white/80 hover:text-white transition-colors">Berita</Link>
                <Link href="/login">
                  <Button className="w-full bg-[#D4AF37] hover:bg-[#C9A227] text-[#1a365d] font-semibold">
                    Login Panitia
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen gradient-hero flex items-center justify-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-[#D4AF37]/20 animate-float" style={{ animationDelay: '0s' }} />
          <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-[#D4AF37]/10 animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-40 left-1/4 w-16 h-16 rounded-full bg-[#D4AF37]/15 animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-20 right-1/3 w-24 h-24 rounded-full bg-[#D4AF37]/20 animate-float" style={{ animationDelay: '0.5s' }} />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Crown Icon */}
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full gradient-gold mb-8 animate-pulse-gold">
              <Crown className="w-12 h-12 text-[#1a365d]" />
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              <span className="text-gradient-gold">Duta Kampus</span>
              <br />
              <span className="text-3xl md:text-4xl font-normal">2025</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
              Mencari Putra Putri Terbaik yang akan menjadi representasi dan kebanggaan kampus
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#D4AF37] hover:bg-[#C9A227] text-[#1a365d] font-semibold text-lg px-8">
                <Star className="w-5 h-5 mr-2" />
                Daftar Sekarang
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8">
                Pelajari Lebih Lanjut
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#D4AF37]">100+</div>
                <div className="text-white/60 text-sm">Peserta</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#D4AF37]">20</div>
                <div className="text-white/60 text-sm">Jurusan</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#D4AF37]">5</div>
                <div className="text-white/60 text-sm">Tahun</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-[#D4AF37] text-[#D4AF37]">
              Tentang Kami
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Apa itu Duta Kampus?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Duta Kampus adalah ajang pemilihan mahasiswa & mahasiswi terbaik yang akan menjadi
              representasi kampus dalam berbagai kegiatan dan acara.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Trophy className="w-8 h-8 text-[#1a365d]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Prestasi</h3>
                <p className="text-muted-foreground">
                  Kesempatan untuk mengembangkan bakat dan meraih prestasi di tingkat regional maupun nasional.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-[#1a365d]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Networking</h3>
                <p className="text-muted-foreground">
                  Membangun jaringan dengan sesama mahasiswa berprestasi dari berbagai jurusan.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow group">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Crown className="w-8 h-8 text-[#1a365d]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Representasi</h3>
                <p className="text-muted-foreground">
                  Menjadi wajah dan representasi kampus dalam berbagai acara resmi dan kegiatan.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-[#D4AF37] text-[#D4AF37]">
              Galeri
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Dokumentasi Kegiatan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Momen-momen berharga dari rangkaian kegiatan Duta Kampus
            </p>
          </div>

          {/* Gallery Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-muted relative">
              {galleryImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                  <div className="w-full h-full bg-gradient-to-br from-[#1a365d] to-[#2c5282] flex items-center justify-center">
                    <div className="text-center text-white">
                      <Crown className="w-16 h-16 mx-auto mb-4 text-[#D4AF37]" />
                      <p className="text-lg">{img.caption}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Navigation */}
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % galleryImages.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {galleryImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${index === currentSlide ? 'bg-[#D4AF37]' : 'bg-white/50'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-[#D4AF37] text-[#D4AF37]">
              Timeline
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Jadwal Kegiatan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Rangkaian kegiatan pemilihan Duta Kampus 2025
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#D4AF37] to-[#1a365d]" />

              {timelineEvents.map((event, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-1/2 px-8">
                    <Card className={`border-none shadow-lg ${event.status === 'completed' ? 'bg-[#1a365d] text-white' : ''}`}>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className={`w-4 h-4 ${event.status === 'completed' ? 'text-[#D4AF37]' : 'text-muted-foreground'}`} />
                          <span className={`text-sm ${event.status === 'completed' ? 'text-white/70' : 'text-muted-foreground'}`}>
                            {event.date}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold">{event.title}</h3>
                        <Badge
                          variant={event.status === 'completed' ? 'default' : 'outline'}
                          className={event.status === 'completed' ? 'bg-[#D4AF37] text-[#1a365d] mt-2' : 'mt-2'}
                        >
                          {event.status === 'completed' ? 'Selesai' : 'Akan Datang'}
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full gradient-gold flex items-center justify-center">
                    <div className={`w-3 h-3 rounded-full ${event.status === 'completed' ? 'bg-[#1a365d]' : 'bg-white'}`} />
                  </div>

                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-[#D4AF37] text-[#D4AF37]">
              Berita
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Berita Terbaru</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Update terbaru seputar kegiatan Duta Kampus
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {newsItems.map((news) => (
              <Card key={news.id} className="border-none shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-video bg-gradient-to-br from-[#1a365d] to-[#2c5282] flex items-center justify-center">
                  <Crown className="w-12 h-12 text-[#D4AF37]" />
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-2">{news.date}</p>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#D4AF37] transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{news.excerpt}</p>
                  <Button variant="ghost" className="p-0 h-auto text-[#D4AF37] hover:text-[#C9A227]">
                    Baca Selengkapnya
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Siap Menjadi Duta Kampus?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Jangan lewatkan kesempatan untuk mengembangkan diri dan menjadi representasi terbaik kampus!
          </p>
          <Button size="lg" className="bg-[#D4AF37] hover:bg-[#C9A227] text-[#1a365d] font-semibold text-lg px-12">
            Daftar Sekarang
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#1a365d] text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
                  <Crown className="w-6 h-6 text-[#1a365d]" />
                </div>
                <span className="font-bold text-xl">Duta Kampus</span>
              </div>
              <p className="text-white/60 text-sm">
                Pemilihan Putra Putri Terbaik Kampus
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><Link href="#about" className="hover:text-white transition-colors">Tentang</Link></li>
                <li><Link href="#gallery" className="hover:text-white transition-colors">Galeri</Link></li>
                <li><Link href="#timeline" className="hover:text-white transition-colors">Timeline</Link></li>
                <li><Link href="#news" className="hover:text-white transition-colors">Berita</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li>Email: dutakampus@university.ac.id</li>
                <li>Instagram: @dutakampus</li>
                <li>Website: dutakampus.university.ac.id</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Panitia</h4>
              <Link href="/login">
                <Button variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1a365d]">
                  Login Dashboard
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center text-white/40 text-sm">
            © 2024 Duta Kampus. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
