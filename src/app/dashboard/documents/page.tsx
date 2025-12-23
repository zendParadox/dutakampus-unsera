'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { FileText, Upload, Download, Trash2, Search, Filter, Plus, FolderOpen } from 'lucide-react'
import { toast } from 'sonner'

// Sample documents data
const sampleDocuments = [
    { id: '1', name: 'Template Proposal Kegiatan', category: 'Template', year: '2024/2025', fileName: 'template_proposal.docx', fileSize: 245000, createdAt: '2024-12-01' },
    { id: '2', name: 'LPJ Duta Kampus 2024', category: 'LPJ', year: '2023/2024', fileName: 'lpj_dk_2024.pdf', fileSize: 1500000, createdAt: '2024-11-15' },
    { id: '3', name: 'Surat Undangan Grand Final', category: 'Surat', year: '2024/2025', fileName: 'undangan_gf.pdf', fileSize: 125000, createdAt: '2024-12-10' },
    { id: '4', name: 'Template Sertifikat Peserta', category: 'Template', year: '2024/2025', fileName: 'template_sertifikat.pptx', fileSize: 850000, createdAt: '2024-12-05' },
]

const categories = ['Surat', 'Proposal', 'LPJ', 'Template']
const years = ['2024/2025', '2023/2024', '2022/2023']

const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

export default function DocumentsPage() {
    const { user } = useAuth()
    const [searchQuery, setSearchQuery] = useState('')
    const [filterCategory, setFilterCategory] = useState<string>('')
    const [filterYear, setFilterYear] = useState<string>('')
    const [isUploadOpen, setIsUploadOpen] = useState(false)
    const [newDoc, setNewDoc] = useState({ name: '', description: '', category: '', year: '' })

    const isAllowed = ['KETUA', 'WAKIL', 'SEKRETARIS', 'PANITIA'].includes(user?.role || '')

    const filteredDocuments = sampleDocuments.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = !filterCategory || doc.category === filterCategory
        const matchesYear = !filterYear || doc.year === filterYear
        return matchesSearch && matchesCategory && matchesYear
    })

    const handleUpload = () => {
        if (!newDoc.name || !newDoc.category || !newDoc.year) {
            toast.error('Lengkapi semua field yang wajib')
            return
        }
        toast.success('Dokumen berhasil diupload')
        setIsUploadOpen(false)
        setNewDoc({ name: '', description: '', category: '', year: '' })
    }

    const handleDownload = (doc: typeof sampleDocuments[0]) => {
        toast.info(`Mengunduh ${doc.fileName}...`)
    }

    const handleDelete = (doc: typeof sampleDocuments[0]) => {
        toast.success(`Dokumen ${doc.name} dihapus`)
    }

    if (!isAllowed) {
        return (
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold">Repository Dokumen</h1>
                    <p className="text-muted-foreground">Akses tidak diizinkan</p>
                </div>
                <Card>
                    <CardContent className="p-8 text-center">
                        <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh Panitia, Sekretaris, Ketua, atau Wakil.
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
                    <h1 className="text-3xl font-bold">Repository Dokumen</h1>
                    <p className="text-muted-foreground">
                        Upload dan download dokumen panitia
                    </p>
                </div>
                <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#1a365d] hover:bg-[#2c5282]">
                            <Plus className="w-4 h-4 mr-2" />
                            Upload Dokumen
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Upload Dokumen Baru</DialogTitle>
                            <DialogDescription>
                                Upload template, surat, proposal, atau LPJ
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Nama Dokumen *</Label>
                                <Input
                                    placeholder="Contoh: Template Proposal Kegiatan"
                                    value={newDoc.name}
                                    onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Deskripsi</Label>
                                <Textarea
                                    placeholder="Deskripsi dokumen..."
                                    value={newDoc.description}
                                    onChange={(e) => setNewDoc({ ...newDoc, description: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Kategori *</Label>
                                    <Select onValueChange={(v) => setNewDoc({ ...newDoc, category: v })}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih kategori" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map(cat => (
                                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Tahun Ajaran *</Label>
                                    <Select onValueChange={(v) => setNewDoc({ ...newDoc, year: v })}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih tahun" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {years.map(yr => (
                                                <SelectItem key={yr} value={yr}>{yr}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>File</Label>
                                <div className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-[#D4AF37] transition-colors">
                                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                                    <p className="text-sm text-muted-foreground">
                                        Klik atau drag file untuk upload
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
                                    Batal
                                </Button>
                                <Button onClick={handleUpload} className="bg-[#1a365d] hover:bg-[#2c5282]">
                                    Upload
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari dokumen..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Select value={filterCategory} onValueChange={setFilterCategory}>
                            <SelectTrigger className="w-[180px]">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Kategori" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua Kategori</SelectItem>
                                {categories.map(cat => (
                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={filterYear} onValueChange={setFilterYear}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Tahun Ajaran" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua Tahun</SelectItem>
                                {years.map(yr => (
                                    <SelectItem key={yr} value={yr}>{yr}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Documents Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FolderOpen className="w-5 h-5 text-[#D4AF37]" />
                        Daftar Dokumen
                    </CardTitle>
                    <CardDescription>
                        {filteredDocuments.length} dokumen ditemukan
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama Dokumen</TableHead>
                                <TableHead>Kategori</TableHead>
                                <TableHead>Tahun</TableHead>
                                <TableHead>Ukuran</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredDocuments.map((doc) => (
                                <TableRow key={doc.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <FileText className="w-8 h-8 text-[#D4AF37]" />
                                            <div>
                                                <p className="font-medium">{doc.name}</p>
                                                <p className="text-sm text-muted-foreground">{doc.fileName}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{doc.category}</Badge>
                                    </TableCell>
                                    <TableCell>{doc.year}</TableCell>
                                    <TableCell>{formatFileSize(doc.fileSize)}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" onClick={() => handleDownload(doc)}>
                                                <Download className="w-4 h-4" />
                                            </Button>
                                            <Button size="sm" variant="outline" className="text-destructive" onClick={() => handleDelete(doc)}>
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
