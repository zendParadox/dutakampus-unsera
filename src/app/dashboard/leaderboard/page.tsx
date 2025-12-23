'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Trophy, Crown, Medal, Award, TrendingUp } from 'lucide-react'

// Sample leaderboard data
const leaderboardData = [
    { rank: 1, name: 'Siti Nurhaliza', nim: '21002', jurusan: 'Manajemen', pembekalan: 90, grandFinal: 92, final: 91.2 },
    { rank: 2, name: 'Dewi Lestari', nim: '21004', jurusan: 'Hukum', pembekalan: 88, grandFinal: 89, final: 88.6 },
    { rank: 3, name: 'Ahmad Fauzi', nim: '21001', jurusan: 'Teknik Informatika', pembekalan: 85, grandFinal: 87, final: 86.2 },
    { rank: 4, name: 'Rudi Hermawan', nim: '21005', jurusan: 'Psikologi', pembekalan: 82, grandFinal: 85, final: 83.8 },
    { rank: 5, name: 'Budi Santoso', nim: '21003', jurusan: 'Akuntansi', pembekalan: 78, grandFinal: 82, final: 80.4 },
]

const scoringConfig = { pembekalanPct: 40, grandFinalPct: 60 }

const getRankIcon = (rank: number) => {
    switch (rank) {
        case 1:
            return <Crown className="w-6 h-6 text-yellow-500" />
        case 2:
            return <Medal className="w-6 h-6 text-gray-400" />
        case 3:
            return <Award className="w-6 h-6 text-amber-600" />
        default:
            return <span className="w-6 h-6 flex items-center justify-center font-bold text-muted-foreground">{rank}</span>
    }
}

const getRankBadge = (rank: number) => {
    switch (rank) {
        case 1:
            return 'bg-yellow-500 hover:bg-yellow-600'
        case 2:
            return 'bg-gray-400 hover:bg-gray-500'
        case 3:
            return 'bg-amber-600 hover:bg-amber-700'
        default:
            return ''
    }
}

export default function LeaderboardPage() {
    const leader = leaderboardData[0]

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Leaderboard</h1>
                <p className="text-muted-foreground">
                    Peringkat peserta Duta Kampus 2025
                </p>
            </div>

            {/* Scoring Formula Info */}
            <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                    <span className="font-semibold">Formula Penilaian</span>
                </div>
                <p className="text-sm text-muted-foreground">
                    Total = (Pembekalan × {scoringConfig.pembekalanPct}%) + (Grand Final × {scoringConfig.grandFinalPct}%)
                </p>
            </div>

            {/* Leader Card */}
            <Card className="border-2 border-[#D4AF37] bg-gradient-to-r from-[#1a365d]/10 via-[#D4AF37]/10 to-[#1a365d]/10">
                <CardHeader className="text-center pb-2">
                    <div className="flex justify-center mb-2">
                        <div className="w-20 h-20 rounded-full gradient-gold flex items-center justify-center animate-pulse-gold">
                            <Crown className="w-10 h-10 text-[#1a365d]" />
                        </div>
                    </div>
                    <Badge className="mx-auto mb-2 bg-[#D4AF37] text-[#1a365d]">
                        🎉 Leader Duta Kampus 2025
                    </Badge>
                    <CardTitle className="text-2xl">{leader.name}</CardTitle>
                    <CardDescription>
                        {leader.nim} • {leader.jurusan}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <p className="text-sm text-muted-foreground">Pembekalan</p>
                            <p className="text-2xl font-bold text-[#1a365d]">{leader.pembekalan}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Grand Final</p>
                            <p className="text-2xl font-bold text-[#1a365d]">{leader.grandFinal}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Final</p>
                            <p className="text-2xl font-bold text-[#D4AF37]">{leader.final}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Top 3 Podium */}
            <div className="grid md:grid-cols-3 gap-4">
                {leaderboardData.slice(0, 3).map((p, i) => (
                    <Card
                        key={p.rank}
                        className={`${i === 0 ? 'md:order-2 md:scale-105' : i === 1 ? 'md:order-1' : 'md:order-3'}`}
                    >
                        <CardContent className="pt-6 text-center">
                            <div className="flex justify-center mb-4">
                                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${i === 0 ? 'bg-yellow-100' : i === 1 ? 'bg-gray-100' : 'bg-amber-100'
                                    }`}>
                                    {getRankIcon(p.rank)}
                                </div>
                            </div>
                            <Badge className={`mb-2 ${getRankBadge(p.rank)}`}>
                                Peringkat {p.rank}
                            </Badge>
                            <h3 className="font-semibold">{p.name}</h3>
                            <p className="text-sm text-muted-foreground">{p.jurusan}</p>
                            <p className="text-2xl font-bold text-[#D4AF37] mt-2">{p.final}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Full Leaderboard Table */}
            <Card>
                <CardHeader className="pb-2 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                        <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                        Peringkat Lengkap
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                        Urutan berdasarkan nilai total akhir
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-2 sm:p-6">
                    <div className="space-y-2 sm:space-y-4">
                        {leaderboardData.map((p) => (
                            <div
                                key={p.rank}
                                className={`flex items-center gap-2 sm:gap-4 p-2 sm:p-4 rounded-lg transition-colors ${p.rank === 1
                                    ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200'
                                    : 'bg-muted/50 hover:bg-muted'
                                    }`}
                            >
                                {/* Rank Icon */}
                                <div className="w-8 sm:w-10 flex justify-center flex-shrink-0">
                                    {getRankIcon(p.rank)}
                                </div>

                                {/* Avatar - hidden on very small screens */}
                                <Avatar className="w-10 h-10 sm:w-12 sm:h-12 hidden xs:flex">
                                    <AvatarFallback className="bg-[#1a365d] text-white text-xs sm:text-sm">
                                        {p.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>

                                {/* Name and Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                                        <h4 className="font-semibold text-sm sm:text-base truncate">{p.name}</h4>
                                        {p.rank === 1 && (
                                            <Badge className="bg-[#D4AF37] text-[#1a365d] text-[10px] sm:text-xs px-1 sm:px-2">Leader</Badge>
                                        )}
                                    </div>
                                    <p className="text-xs sm:text-sm text-muted-foreground truncate">{p.nim} • {p.jurusan}</p>
                                </div>

                                {/* Scores - Full on desktop, compact on mobile */}
                                <div className="hidden sm:grid grid-cols-3 gap-4 sm:gap-6 text-center">
                                    <div>
                                        <p className="text-xs text-muted-foreground">Pembekalan</p>
                                        <p className="font-semibold">{p.pembekalan}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground">Grand Final</p>
                                        <p className="font-semibold">{p.grandFinal}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground">Final</p>
                                        <p className="font-bold text-[#D4AF37]">{p.final}</p>
                                    </div>
                                </div>

                                {/* Mobile: Only show final score */}
                                <div className="sm:hidden text-center flex-shrink-0">
                                    <p className="text-[10px] text-muted-foreground">Final</p>
                                    <p className="font-bold text-[#D4AF37] text-lg">{p.final}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
