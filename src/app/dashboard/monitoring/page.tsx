'use client'

import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BarChart3, Users, FileText, Newspaper, Image, Calendar, TrendingUp, PieChart } from 'lucide-react'
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart as RechartsPie, Pie, Cell } from 'recharts'

// Sample monitoring data
const participantsByJurusan = [
    { name: 'Teknik Informatika', shortName: 'TI', count: 15 },
    { name: 'Manajemen', shortName: 'Mnj', count: 12 },
    { name: 'Akuntansi', shortName: 'Akun', count: 10 },
    { name: 'Hukum', shortName: 'Hkm', count: 8 },
    { name: 'Psikologi', shortName: 'Psi', count: 5 },
]

const participantsByFakultas = [
    { name: 'FTIK', value: 20, color: '#1a365d' },
    { name: 'FEB', value: 22, color: '#D4AF37' },
    { name: 'FH', value: 8, color: '#2c5282' },
    { name: 'FPSB', value: 5, color: '#4299e1' },
]

const activityStats = [
    { label: 'Total Peserta', value: '55', icon: Users, color: 'bg-blue-500', trend: '+12%' },
    { label: 'Sudah Dinilai', value: '32', icon: TrendingUp, color: 'bg-green-500', trend: '58%' },
    { label: 'Dokumen', value: '24', icon: FileText, color: 'bg-purple-500', trend: '+5' },
    { label: 'Berita', value: '12', icon: Newspaper, color: 'bg-orange-500', trend: '+2' },
    { label: 'Foto Galeri', value: '156', icon: Image, color: 'bg-pink-500', trend: '+45' },
    { label: 'Jadwal Acara', value: '8', icon: Calendar, color: 'bg-cyan-500', trend: '3 upcoming' },
]

const usersByRole = [
    { role: 'KETUA', count: 1 },
    { role: 'WAKIL', count: 1 },
    { role: 'SEKRETARIS', count: 2 },
    { role: 'HUMAS', count: 3 },
    { role: 'PDD', count: 4 },
    { role: 'ACARA', count: 5 },
    { role: 'ALAT', count: 3 },
    { role: 'PANITIA', count: 15 },
    { role: 'JURI', count: 5 },
]

export default function MonitoringPage() {
    const { user } = useAuth()
    const isAllowed = ['KETUA', 'WAKIL', 'SEKRETARIS'].includes(user?.role || '')

    if (!isAllowed) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Monitoring Dashboard</h1>
                <Card>
                    <CardContent className="p-8 text-center">
                        <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh Sekretaris, Ketua, atau Wakil.
                        </p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-4 sm:space-y-6">
            <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Monitoring Dashboard</h1>
                <p className="text-sm sm:text-base text-muted-foreground">
                    Statistik dan progress kegiatan Duta Kampus
                </p>
            </div>

            {/* Activity Stats Grid */}
            <div className="grid gap-3 sm:gap-4 grid-cols-2 md:grid-cols-3">
                {activityStats.map((stat) => (
                    <Card key={stat.label}>
                        <CardContent className="p-4 sm:p-6">
                            <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0 flex-1">
                                    <p className="text-xs sm:text-sm text-muted-foreground truncate">{stat.label}</p>
                                    <p className="text-xl sm:text-3xl font-bold">{stat.value}</p>
                                    <p className="text-xs text-green-500 mt-1">{stat.trend}</p>
                                </div>
                                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${stat.color} flex items-center justify-center flex-shrink-0`}>
                                    <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
                {/* Participants by Jurusan */}
                <Card>
                    <CardHeader className="pb-2 sm:pb-4">
                        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                            <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                            Sebaran Peserta per Jurusan
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm">
                            Distribusi peserta berdasarkan jurusan
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-2 sm:p-6 overflow-hidden">
                        <ChartContainer config={{}} className="h-[220px] sm:h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={participantsByJurusan}
                                    layout="vertical"
                                    margin={{ left: 0, right: 10, top: 5, bottom: 5 }}
                                >
                                    <XAxis type="number" tick={{ fontSize: 10 }} hide />
                                    <YAxis
                                        dataKey="shortName"
                                        type="category"
                                        width={45}
                                        tick={{ fontSize: 11 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <ChartTooltip
                                        content={<ChartTooltipContent />}
                                        formatter={(value, name, props) => [value, props.payload.name]}
                                    />
                                    <Bar dataKey="count" fill="#1a365d" radius={[0, 4, 4, 0]} barSize={20}>
                                        {participantsByJurusan.map((entry, index) => (
                                            <Cell key={`cell-${index}`} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>

                {/* Participants by Fakultas */}
                <Card>
                    <CardHeader className="pb-2 sm:pb-4">
                        <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                            <PieChart className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                            Sebaran Peserta per Fakultas
                        </CardTitle>
                        <CardDescription className="text-xs sm:text-sm">
                            Persentase peserta berdasarkan fakultas
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-2 sm:p-6 overflow-hidden">
                        <ChartContainer config={{}} className="h-[180px] sm:h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RechartsPie>
                                    <Pie
                                        data={participantsByFakultas}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius="70%"
                                        innerRadius="30%"
                                        paddingAngle={2}
                                        label={false}
                                    >
                                        {participantsByFakultas.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <ChartTooltip content={<ChartTooltipContent />} />
                                </RechartsPie>
                            </ResponsiveContainer>
                        </ChartContainer>
                        {/* Legend */}
                        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mt-2">
                            {participantsByFakultas.map((item) => (
                                <div key={item.name} className="flex items-center gap-1 sm:gap-2">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <span className="text-xs sm:text-sm">{item.name}: {item.value}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Users by Role */}
            <Card>
                <CardHeader className="pb-2 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                        <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                        Panitia per Divisi
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                        Jumlah panitia berdasarkan role
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-3 sm:p-6">
                    <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 sm:gap-4">
                        {usersByRole.map((item) => (
                            <div key={item.role} className="text-center p-2 sm:p-4 bg-muted/50 rounded-lg">
                                <p className="text-lg sm:text-2xl font-bold text-[#1a365d]">{item.count}</p>
                                <Badge variant="outline" className="mt-1 sm:mt-2 text-[10px] sm:text-xs px-1 sm:px-2">
                                    {item.role}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Scoring Progress */}
            <Card>
                <CardHeader className="pb-2 sm:pb-4">
                    <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
                        Progress Penilaian
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-3 sm:p-6">
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-xs sm:text-sm">Pembekalan</span>
                                <span className="text-xs sm:text-sm font-medium">40/55 (73%)</span>
                            </div>
                            <div className="h-2 sm:h-3 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-[#1a365d] rounded-full" style={{ width: '73%' }} />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-xs sm:text-sm">Grand Final</span>
                                <span className="text-xs sm:text-sm font-medium">32/55 (58%)</span>
                            </div>
                            <div className="h-2 sm:h-3 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-[#D4AF37] rounded-full" style={{ width: '58%' }} />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
