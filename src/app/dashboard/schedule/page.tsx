'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Calendar, Plus, Clock, MapPin, Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'

// Sample events data
const sampleEvents = [
    { id: '1', title: 'Pendaftaran', date: '2024-12-01', endDate: '2024-12-15', category: 'Registrasi', color: '#3B82F6', location: 'Online' },
    { id: '2', title: 'Technical Meeting', date: '2024-12-20', category: 'Meeting', color: '#10B981', location: 'Aula Utama' },
    { id: '3', title: 'Karantina Hari 1', date: '2025-01-05', category: 'Karantina', color: '#D4AF37', location: 'Wisma Kampus' },
    { id: '4', title: 'Karantina Hari 2', date: '2025-01-06', category: 'Karantina', color: '#D4AF37', location: 'Wisma Kampus' },
    { id: '5', title: 'Grand Final', date: '2025-01-15', category: 'Event', color: '#EF4444', location: 'Auditorium' },
]

const categories = ['Registrasi', 'Meeting', 'Karantina', 'Event', 'Lainnya']
const categoryColors: Record<string, string> = {
    'Registrasi': '#3B82F6',
    'Meeting': '#10B981',
    'Karantina': '#D4AF37',
    'Event': '#EF4444',
    'Lainnya': '#8B5CF6',
}

export default function SchedulePage() {
    const { user } = useAuth()
    const [currentMonth, setCurrentMonth] = useState(new Date())
    const [isEventOpen, setIsEventOpen] = useState(false)
    const [newEvent, setNewEvent] = useState({ title: '', date: '', endDate: '', category: '', location: '', description: '' })

    const isAllowed = ['KETUA', 'WAKIL', 'ACARA'].includes(user?.role || '')

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear()
        const month = date.getMonth()
        const firstDay = new Date(year, month, 1)
        const lastDay = new Date(year, month + 1, 0)
        const daysInMonth = lastDay.getDate()
        const startingDay = firstDay.getDay()

        const days = []
        for (let i = 0; i < startingDay; i++) {
            days.push(null)
        }
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i)
        }
        return days
    }

    const getEventsForDay = (day: number | null) => {
        if (!day) return []
        const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
        return sampleEvents.filter(e => e.date === dateStr)
    }

    const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

    const handleCreateEvent = () => {
        if (!newEvent.title || !newEvent.date || !newEvent.category) {
            toast.error('Lengkapi semua field yang wajib')
            return
        }
        toast.success('Jadwal berhasil ditambahkan')
        setIsEventOpen(false)
        setNewEvent({ title: '', date: '', endDate: '', category: '', location: '', description: '' })
    }

    if (!isAllowed) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Jadwal & Rundown</h1>
                <Card>
                    <CardContent className="p-8 text-center">
                        <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh Seksi Acara, Ketua, atau Wakil.
                        </p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Jadwal & Rundown</h1>
                    <p className="text-muted-foreground">
                        Kelola jadwal kegiatan Duta Kampus
                    </p>
                </div>
                <Dialog open={isEventOpen} onOpenChange={setIsEventOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#1a365d] hover:bg-[#2c5282]">
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Jadwal
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Jadwal Baru</DialogTitle>
                            <DialogDescription>Jadwal akan muncul di kalender</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Nama Kegiatan *</Label>
                                <Input
                                    placeholder="Contoh: Technical Meeting"
                                    value={newEvent.title}
                                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Tanggal Mulai *</Label>
                                    <Input
                                        type="date"
                                        value={newEvent.date}
                                        onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Tanggal Selesai</Label>
                                    <Input
                                        type="date"
                                        value={newEvent.endDate}
                                        onChange={(e) => setNewEvent({ ...newEvent, endDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Kategori *</Label>
                                    <Select onValueChange={(v) => setNewEvent({ ...newEvent, category: v })}>
                                        <SelectTrigger><SelectValue placeholder="Pilih kategori" /></SelectTrigger>
                                        <SelectContent>
                                            {categories.map(cat => (
                                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Lokasi</Label>
                                    <Input
                                        placeholder="Contoh: Aula Utama"
                                        value={newEvent.location}
                                        onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Deskripsi</Label>
                                <Textarea
                                    placeholder="Keterangan tambahan..."
                                    value={newEvent.description}
                                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setIsEventOpen(false)}>Batal</Button>
                                <Button onClick={handleCreateEvent} className="bg-[#1a365d]">Simpan</Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Calendar */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-[#D4AF37]" />
                                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                            </CardTitle>
                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-7 gap-1">
                            {dayNames.map(day => (
                                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                                    {day}
                                </div>
                            ))}
                            {getDaysInMonth(currentMonth).map((day, index) => {
                                const events = getEventsForDay(day)
                                const isToday = day === new Date().getDate() &&
                                    currentMonth.getMonth() === new Date().getMonth() &&
                                    currentMonth.getFullYear() === new Date().getFullYear()

                                return (
                                    <div
                                        key={index}
                                        className={`min-h-[80px] p-1 border rounded-lg ${day ? 'bg-background hover:bg-muted/50' : 'bg-muted/20'
                                            } ${isToday ? 'border-[#D4AF37] border-2' : ''}`}
                                    >
                                        {day && (
                                            <>
                                                <div className={`text-sm ${isToday ? 'font-bold text-[#D4AF37]' : ''}`}>
                                                    {day}
                                                </div>
                                                <div className="space-y-1 mt-1">
                                                    {events.slice(0, 2).map(event => (
                                                        <div
                                                            key={event.id}
                                                            className="text-xs px-1 py-0.5 rounded truncate text-white"
                                                            style={{ backgroundColor: event.color }}
                                                        >
                                                            {event.title}
                                                        </div>
                                                    ))}
                                                    {events.length > 2 && (
                                                        <div className="text-xs text-muted-foreground">
                                                            +{events.length - 2} lagi
                                                        </div>
                                                    )}
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-[#D4AF37]" />
                            Jadwal Mendatang
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {sampleEvents.map((event) => (
                                <div key={event.id} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                                    <div
                                        className="w-3 h-3 rounded-full mt-1"
                                        style={{ backgroundColor: event.color }}
                                    />
                                    <div className="flex-1">
                                        <p className="font-medium">{event.title}</p>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                            <Calendar className="w-3 h-3" />
                                            {event.date}
                                        </div>
                                        {event.location && (
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <MapPin className="w-3 h-3" />
                                                {event.location}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex gap-1">
                                        <Button size="sm" variant="ghost"><Edit className="w-3 h-3" /></Button>
                                        <Button size="sm" variant="ghost" className="text-destructive"><Trash2 className="w-3 h-3" /></Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Category Legend */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-center gap-6 flex-wrap">
                        <span className="text-sm font-medium">Kategori:</span>
                        {categories.map(cat => (
                            <div key={cat} className="flex items-center gap-2">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: categoryColors[cat] }}
                                />
                                <span className="text-sm">{cat}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
