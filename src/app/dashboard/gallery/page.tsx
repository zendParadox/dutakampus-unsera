'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { ImageIcon, Plus, Trash2, Upload, FolderOpen, Calendar } from 'lucide-react'
import { toast } from 'sonner'

// Sample gallery data
const sampleGallery = [
    { id: '1', caption: 'Pembukaan Acara', albumName: 'Hari 1 - Pembukaan', eventDate: '2024-12-01' },
    { id: '2', caption: 'Sesi Wawancara', albumName: 'Hari 1 - Pembukaan', eventDate: '2024-12-01' },
    { id: '3', caption: 'Talent Show', albumName: 'Hari 2 - Talent', eventDate: '2024-12-02' },
    { id: '4', caption: 'Penampilan Peserta', albumName: 'Hari 2 - Talent', eventDate: '2024-12-02' },
    { id: '5', caption: 'Technical Meeting', albumName: 'Technical Meeting', eventDate: '2024-11-28' },
    { id: '6', caption: 'Foto Bersama', albumName: 'Hari 2 - Talent', eventDate: '2024-12-02' },
]

const albums = ['Semua', 'Hari 1 - Pembukaan', 'Hari 2 - Talent', 'Technical Meeting']

export default function GalleryPage() {
    const { user } = useAuth()
    const [selectedAlbum, setSelectedAlbum] = useState('Semua')
    const [isUploadOpen, setIsUploadOpen] = useState(false)
    const [newItem, setNewItem] = useState({ caption: '', albumName: '', eventDate: '' })

    const isAllowed = ['KETUA', 'WAKIL', 'PDD'].includes(user?.role || '')

    const filteredGallery = selectedAlbum === 'Semua'
        ? sampleGallery
        : sampleGallery.filter(item => item.albumName === selectedAlbum)

    const handleUpload = () => {
        if (!newItem.albumName || !newItem.eventDate) {
            toast.error('Album dan tanggal wajib diisi')
            return
        }
        toast.success('Foto berhasil diupload')
        setIsUploadOpen(false)
        setNewItem({ caption: '', albumName: '', eventDate: '' })
    }

    if (!isAllowed) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Gallery Manager</h1>
                <Card>
                    <CardContent className="p-8 text-center">
                        <ImageIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh PDD, Ketua, atau Wakil.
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
                    <h1 className="text-3xl font-bold">Gallery Manager</h1>
                    <p className="text-muted-foreground">
                        Upload dan kelola foto kegiatan
                    </p>
                </div>
                <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#1a365d] hover:bg-[#2c5282]">
                            <Plus className="w-4 h-4 mr-2" />
                            Upload Foto
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Upload Foto Baru</DialogTitle>
                            <DialogDescription>Upload foto kegiatan untuk ditampilkan di galeri</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-[#D4AF37] transition-colors">
                                <Upload className="w-12 h-12 mx-auto mb-2 text-muted-foreground" />
                                <p className="text-sm text-muted-foreground">
                                    Klik atau drag foto untuk upload
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    PNG, JPG hingga 5MB
                                </p>
                            </div>
                            <div className="space-y-2">
                                <Label>Caption</Label>
                                <Input
                                    placeholder="Deskripsi foto..."
                                    value={newItem.caption}
                                    onChange={(e) => setNewItem({ ...newItem, caption: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Album *</Label>
                                    <Select onValueChange={(v) => setNewItem({ ...newItem, albumName: v })}>
                                        <SelectTrigger><SelectValue placeholder="Pilih album" /></SelectTrigger>
                                        <SelectContent>
                                            {albums.filter(a => a !== 'Semua').map(album => (
                                                <SelectItem key={album} value={album}>{album}</SelectItem>
                                            ))}
                                            <SelectItem value="new">+ Album Baru</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Tanggal Event *</Label>
                                    <Input
                                        type="date"
                                        value={newItem.eventDate}
                                        onChange={(e) => setNewItem({ ...newItem, eventDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Batal</Button>
                                <Button onClick={handleUpload} className="bg-[#1a365d]">Upload</Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Album Filter */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                        <FolderOpen className="w-5 h-5 text-[#D4AF37]" />
                        <span className="font-medium">Album:</span>
                        <div className="flex gap-2">
                            {albums.map(album => (
                                <Badge
                                    key={album}
                                    variant={selectedAlbum === album ? 'default' : 'outline'}
                                    className={`cursor-pointer ${selectedAlbum === album ? 'bg-[#1a365d]' : ''}`}
                                    onClick={() => setSelectedAlbum(album)}
                                >
                                    {album}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Gallery Grid */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-[#D4AF37]" />
                        Galeri Foto
                    </CardTitle>
                    <CardDescription>
                        {filteredGallery.length} foto{selectedAlbum !== 'Semua' && ` di album "${selectedAlbum}"`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredGallery.map((item) => (
                            <div key={item.id} className="group relative aspect-square bg-gradient-to-br from-[#1a365d] to-[#2c5282] rounded-lg overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <ImageIcon className="w-12 h-12 text-[#D4AF37]/50" />
                                </div>
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                                        <p className="text-sm font-medium truncate">{item.caption}</p>
                                        <div className="flex items-center gap-1 text-xs text-white/70">
                                            <Calendar className="w-3 h-3" />
                                            {item.eventDate}
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="destructive"
                                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100"
                                        onClick={() => toast.success('Foto dihapus')}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
