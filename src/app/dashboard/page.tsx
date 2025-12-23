'use client'

import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
    Crown,
    Users,
    Trophy,
    FileText,
    Newspaper,
    Image,
    Calendar,
    Package,
    Bell,
} from 'lucide-react'

export default function DashboardPage() {
    const { user } = useAuth()

    // Quick stats (would be fetched from API in production)
    const stats = [
        { label: 'Peserta', value: '50', icon: Users, color: 'bg-blue-500' },
        { label: 'Dinilai', value: '32', icon: Trophy, color: 'bg-green-500' },
        { label: 'Dokumen', value: '12', icon: FileText, color: 'bg-purple-500' },
        { label: 'Berita', value: '8', icon: Newspaper, color: 'bg-orange-500' },
    ]

    // Sample announcements
    const announcements = [
        { id: 1, title: 'Technical Meeting besok pukul 09:00', priority: 'high', time: '2 jam lalu' },
        { id: 2, title: 'Deadline upload dokumen diperpanjang', priority: 'normal', time: '5 jam lalu' },
        { id: 3, title: 'Jadwal karantina sudah dirilis', priority: 'normal', time: '1 hari lalu' },
    ]

    // Quick actions based on role
    const getQuickActions = () => {
        const actions = [
            { label: 'Lihat Leaderboard', href: '/dashboard/leaderboard', icon: Trophy },
            { label: 'Jadwal Kegiatan', href: '/dashboard/schedule', icon: Calendar },
        ]

        if (['KETUA', 'WAKIL', 'JURI'].includes(user?.role || '')) {
            actions.unshift({ label: 'Input Nilai', href: '/dashboard/scoring', icon: Trophy })
        }
        if (['KETUA', 'WAKIL', 'HUMAS'].includes(user?.role || '')) {
            actions.push({ label: 'Buat Berita', href: '/dashboard/news', icon: Newspaper })
        }
        if (['KETUA', 'WAKIL', 'PDD'].includes(user?.role || '')) {
            actions.push({ label: 'Upload Foto', href: '/dashboard/gallery', icon: Image })
        }
        if (['KETUA', 'WAKIL', 'ALAT'].includes(user?.role || '')) {
            actions.push({ label: 'Cek Inventaris', href: '/dashboard/inventory', icon: Package })
        }

        return actions.slice(0, 4)
    }

    return (
        <div className="space-y-6">
            {/* Welcome Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Selamat Datang, {user?.name}!</h1>
                    <p className="text-muted-foreground">
                        Dashboard Panitia Duta Kampus 2025
                    </p>
                </div>
                <Badge variant="outline" className="text-lg px-4 py-2 border-[#D4AF37] text-[#D4AF37]">
                    <Crown className="w-4 h-4 mr-2" />
                    {user?.role}
                </Badge>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                                    <p className="text-3xl font-bold">{stat.value}</p>
                                </div>
                                <div className={`w-12 h-12 rounded-full ${stat.color} flex items-center justify-center`}>
                                    <stat.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Announcements */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="w-5 h-5 text-[#D4AF37]" />
                            Pengumuman Terbaru
                        </CardTitle>
                        <CardDescription>
                            Informasi penting untuk panitia
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {announcements.map((announcement) => (
                                <div
                                    key={announcement.id}
                                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                                >
                                    <div className={`w-2 h-2 rounded-full mt-2 ${announcement.priority === 'high' ? 'bg-red-500' : 'bg-blue-500'
                                        }`} />
                                    <div className="flex-1">
                                        <p className="font-medium">{announcement.title}</p>
                                        <p className="text-sm text-muted-foreground">{announcement.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Crown className="w-5 h-5 text-[#D4AF37]" />
                            Aksi Cepat
                        </CardTitle>
                        <CardDescription>
                            Fitur yang sering digunakan
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            {getQuickActions().map((action) => (
                                <a
                                    key={action.href}
                                    href={action.href}
                                    className="flex flex-col items-center justify-center p-6 rounded-lg bg-muted/50 hover:bg-[#1a365d] hover:text-white transition-all group"
                                >
                                    <action.icon className="w-8 h-8 mb-2 text-[#D4AF37] group-hover:text-[#D4AF37]" />
                                    <span className="text-sm font-medium text-center">{action.label}</span>
                                </a>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Role-based feature hint */}
            <Card className="border-[#D4AF37]/30 bg-gradient-to-r from-[#1a365d]/5 to-transparent">
                <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full gradient-gold flex items-center justify-center">
                            <Crown className="w-6 h-6 text-[#1a365d]" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Fitur Berdasarkan Role</h3>
                            <p className="text-sm text-muted-foreground">
                                {user?.role === 'KETUA' || user?.role === 'WAKIL'
                                    ? 'Anda memiliki akses penuh ke semua fitur dashboard.'
                                    : `Sebagai ${user?.role}, Anda memiliki akses ke fitur yang sesuai dengan tugas Anda.`
                                }
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
