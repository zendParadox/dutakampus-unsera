'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import { Newspaper, Bell, Plus, Edit, Trash2, Eye, EyeOff, Send } from 'lucide-react'
import { toast } from 'sonner'

// Sample data
const sampleNews = [
    { id: '1', title: 'Pendaftaran Duta Kampus 2025 Dibuka', excerpt: 'Pendaftaran resmi telah dibuka...', isPublished: true, createdAt: '2024-12-10' },
    { id: '2', title: 'Pengumuman Jadwal Grand Final', excerpt: 'Jadwal Grand Final telah ditetapkan...', isPublished: true, createdAt: '2024-12-08' },
    { id: '3', title: 'Syarat dan Ketentuan Peserta', excerpt: 'Berikut syarat dan ketentuan...', isPublished: false, createdAt: '2024-12-05' },
]

const sampleAnnouncements = [
    { id: '1', title: 'Technical Meeting Besok', message: 'Besok pukul 09:00 di Aula Utama. Pakai baju putih.', priority: 'high', targetRole: null, createdAt: '2024-12-12' },
    { id: '2', title: 'Deadline Upload Foto', message: 'Batas upload foto profil: 15 Desember 2024', priority: 'normal', targetRole: 'PDD', createdAt: '2024-12-11' },
]

export default function NewsPage() {
    const { user } = useAuth()
    const [activeTab, setActiveTab] = useState('news')
    const [isNewsDialogOpen, setIsNewsDialogOpen] = useState(false)
    const [isAnnouncementDialogOpen, setIsAnnouncementDialogOpen] = useState(false)
    const [newNews, setNewNews] = useState({ title: '', content: '', excerpt: '' })
    const [newAnnouncement, setNewAnnouncement] = useState({ title: '', message: '', priority: 'normal', targetRole: '' })

    const isAllowed = ['KETUA', 'WAKIL', 'HUMAS'].includes(user?.role || '')

    const handleCreateNews = () => {
        if (!newNews.title || !newNews.content) {
            toast.error('Judul dan konten wajib diisi')
            return
        }
        toast.success('Berita berhasil dibuat')
        setIsNewsDialogOpen(false)
        setNewNews({ title: '', content: '', excerpt: '' })
    }

    const handleCreateAnnouncement = () => {
        if (!newAnnouncement.title || !newAnnouncement.message) {
            toast.error('Judul dan pesan wajib diisi')
            return
        }
        toast.success('Pengumuman berhasil dibuat')
        setIsAnnouncementDialogOpen(false)
        setNewAnnouncement({ title: '', message: '', priority: 'normal', targetRole: '' })
    }

    if (!isAllowed) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Berita & Pengumuman</h1>
                <Card>
                    <CardContent className="p-8 text-center">
                        <Newspaper className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh Humas, Ketua, atau Wakil.
                        </p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Berita & Pengumuman</h1>
                <p className="text-muted-foreground">
                    Kelola berita landing page dan pengumuman dashboard
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                    <TabsTrigger value="news">
                        <Newspaper className="w-4 h-4 mr-2" />
                        Berita
                    </TabsTrigger>
                    <TabsTrigger value="announcements">
                        <Bell className="w-4 h-4 mr-2" />
                        Pengumuman
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="news" className="space-y-4">
                    <div className="flex justify-end">
                        <Dialog open={isNewsDialogOpen} onOpenChange={setIsNewsDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-[#1a365d] hover:bg-[#2c5282]">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Buat Berita
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                    <DialogTitle>Buat Berita Baru</DialogTitle>
                                    <DialogDescription>Berita akan tampil di landing page</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Judul *</Label>
                                        <Input
                                            placeholder="Judul berita..."
                                            value={newNews.title}
                                            onChange={(e) => setNewNews({ ...newNews, title: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Excerpt</Label>
                                        <Input
                                            placeholder="Ringkasan singkat..."
                                            value={newNews.excerpt}
                                            onChange={(e) => setNewNews({ ...newNews, excerpt: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Konten *</Label>
                                        <Textarea
                                            placeholder="Isi berita..."
                                            rows={8}
                                            value={newNews.content}
                                            onChange={(e) => setNewNews({ ...newNews, content: e.target.value })}
                                        />
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button variant="outline" onClick={() => setIsNewsDialogOpen(false)}>Batal</Button>
                                        <Button onClick={handleCreateNews} className="bg-[#1a365d]">Simpan & Publish</Button>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="grid gap-4">
                        {sampleNews.map((news) => (
                            <Card key={news.id}>
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <h3 className="font-semibold">{news.title}</h3>
                                                <Badge variant={news.isPublished ? 'default' : 'outline'}>
                                                    {news.isPublished ? 'Published' : 'Draft'}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{news.excerpt}</p>
                                            <p className="text-xs text-muted-foreground mt-2">{news.createdAt}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="ghost">
                                                {news.isPublished ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </Button>
                                            <Button size="sm" variant="ghost"><Edit className="w-4 h-4" /></Button>
                                            <Button size="sm" variant="ghost" className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="announcements" className="space-y-4">
                    <div className="flex justify-end">
                        <Dialog open={isAnnouncementDialogOpen} onOpenChange={setIsAnnouncementDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-[#1a365d] hover:bg-[#2c5282]">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Buat Pengumuman
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Buat Pengumuman</DialogTitle>
                                    <DialogDescription>Pengumuman akan tampil di dashboard peserta/panitia</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Judul *</Label>
                                        <Input
                                            placeholder="Judul pengumuman..."
                                            value={newAnnouncement.title}
                                            onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Pesan *</Label>
                                        <Textarea
                                            placeholder="Isi pengumuman..."
                                            value={newAnnouncement.message}
                                            onChange={(e) => setNewAnnouncement({ ...newAnnouncement, message: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Prioritas</Label>
                                            <Select onValueChange={(v) => setNewAnnouncement({ ...newAnnouncement, priority: v })}>
                                                <SelectTrigger><SelectValue placeholder="Normal" /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="low">Low</SelectItem>
                                                    <SelectItem value="normal">Normal</SelectItem>
                                                    <SelectItem value="high">High</SelectItem>
                                                    <SelectItem value="urgent">Urgent</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Target (Opsional)</Label>
                                            <Select onValueChange={(v) => setNewAnnouncement({ ...newAnnouncement, targetRole: v })}>
                                                <SelectTrigger><SelectValue placeholder="Semua" /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="all">Semua</SelectItem>
                                                    <SelectItem value="PANITIA">Panitia</SelectItem>
                                                    <SelectItem value="PDD">PDD</SelectItem>
                                                    <SelectItem value="ACARA">Acara</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-2">
                                        <Button variant="outline" onClick={() => setIsAnnouncementDialogOpen(false)}>Batal</Button>
                                        <Button onClick={handleCreateAnnouncement} className="bg-[#1a365d]">
                                            <Send className="w-4 h-4 mr-2" />
                                            Kirim
                                        </Button>
                                    </div>
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>

                    <div className="grid gap-4">
                        {sampleAnnouncements.map((ann) => (
                            <Card key={ann.id} className={ann.priority === 'high' ? 'border-red-200 bg-red-50/50' : ''}>
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <Bell className={`w-4 h-4 ${ann.priority === 'high' ? 'text-red-500' : 'text-[#D4AF37]'}`} />
                                                <h3 className="font-semibold">{ann.title}</h3>
                                                <Badge variant={ann.priority === 'high' ? 'destructive' : 'outline'}>
                                                    {ann.priority}
                                                </Badge>
                                                {ann.targetRole && <Badge variant="secondary">{ann.targetRole}</Badge>}
                                            </div>
                                            <p className="text-sm">{ann.message}</p>
                                            <p className="text-xs text-muted-foreground mt-2">{ann.createdAt}</p>
                                        </div>
                                        <Button size="sm" variant="ghost" className="text-destructive">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
