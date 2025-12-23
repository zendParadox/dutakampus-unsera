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
import { Package, Plus, Edit, Trash2, Search, Filter, CheckCircle, AlertCircle, Clock, XCircle } from 'lucide-react'
import { toast } from 'sonner'

// Sample inventory data
const sampleInventory = [
    { id: '1', name: 'Backdrop 3x4m', quantity: 2, status: 'TERSEDIA', pic: 'Andi', location: 'Gudang A', notes: 'Kondisi baik' },
    { id: '2', name: 'Sound System', quantity: 1, status: 'DIPINJAM', pic: 'Budi', location: 'Aula', notes: 'Dipinjam untuk acara fakultas', borrowedBy: 'FEB' },
    { id: '3', name: 'Kamera DSLR', quantity: 3, status: 'TERSEDIA', pic: 'Citra', location: 'Sekretariat' },
    { id: '4', name: 'Tripod', quantity: 5, status: 'TERSEDIA', pic: 'Citra', location: 'Sekretariat' },
    { id: '5', name: 'Proyektor', quantity: 2, status: 'RUSAK', pic: 'Dodi', location: 'Gudang B', notes: 'Lampu mati' },
    { id: '6', name: 'Meja Registrasi', quantity: 4, status: 'DIPINJAM', pic: 'Eka', borrowedBy: 'Panitia Ospek' },
]

const statusConfig: Record<string, { icon: React.ComponentType<{ className?: string }>, color: string, bg: string }> = {
    TERSEDIA: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100' },
    DIPINJAM: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100' },
    RUSAK: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100' },
    DIKEMBALIKAN: { icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-100' },
}

export default function InventoryPage() {
    const { user } = useAuth()
    const [searchQuery, setSearchQuery] = useState('')
    const [filterStatus, setFilterStatus] = useState<string>('')
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [newItem, setNewItem] = useState({ name: '', quantity: 1, status: 'TERSEDIA', pic: '', location: '', notes: '' })

    const isAllowed = ['KETUA', 'WAKIL', 'ALAT'].includes(user?.role || '')

    const filteredInventory = sampleInventory.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = !filterStatus || item.status === filterStatus
        return matchesSearch && matchesStatus
    })

    const stats = {
        tersedia: sampleInventory.filter(i => i.status === 'TERSEDIA').length,
        dipinjam: sampleInventory.filter(i => i.status === 'DIPINJAM').length,
        rusak: sampleInventory.filter(i => i.status === 'RUSAK').length,
    }

    const handleAddItem = () => {
        if (!newItem.name || !newItem.pic) {
            toast.error('Nama barang dan PIC wajib diisi')
            return
        }
        toast.success('Barang berhasil ditambahkan')
        setIsAddOpen(false)
        setNewItem({ name: '', quantity: 1, status: 'TERSEDIA', pic: '', location: '', notes: '' })
    }

    if (!isAllowed) {
        return (
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">Inventory Checklist</h1>
                <Card>
                    <CardContent className="p-8 text-center">
                        <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh Seksi Alat, Ketua, atau Wakil.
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
                    <h1 className="text-3xl font-bold">Inventory Checklist</h1>
                    <p className="text-muted-foreground">
                        Kelola inventaris dan peminjaman barang
                    </p>
                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-[#1a365d] hover:bg-[#2c5282]">
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Barang
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Tambah Barang Baru</DialogTitle>
                            <DialogDescription>Input data barang inventaris</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Nama Barang *</Label>
                                <Input
                                    placeholder="Contoh: Backdrop 3x4m"
                                    value={newItem.name}
                                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Jumlah</Label>
                                    <Input
                                        type="number"
                                        min="1"
                                        value={newItem.quantity}
                                        onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Status</Label>
                                    <Select onValueChange={(v) => setNewItem({ ...newItem, status: v })}>
                                        <SelectTrigger><SelectValue placeholder="Tersedia" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="TERSEDIA">Tersedia</SelectItem>
                                            <SelectItem value="DIPINJAM">Dipinjam</SelectItem>
                                            <SelectItem value="RUSAK">Rusak</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Penanggung Jawab *</Label>
                                    <Input
                                        placeholder="Nama PIC"
                                        value={newItem.pic}
                                        onChange={(e) => setNewItem({ ...newItem, pic: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Lokasi</Label>
                                    <Input
                                        placeholder="Contoh: Gudang A"
                                        value={newItem.location}
                                        onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Catatan</Label>
                                <Textarea
                                    placeholder="Keterangan tambahan..."
                                    value={newItem.notes}
                                    onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setIsAddOpen(false)}>Batal</Button>
                                <Button onClick={handleAddItem} className="bg-[#1a365d]">Simpan</Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Tersedia</p>
                            <p className="text-2xl font-bold text-green-600">{stats.tersedia}</p>
                        </div>
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Dipinjam</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.dipinjam}</p>
                        </div>
                        <Clock className="w-8 h-8 text-yellow-600" />
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Rusak</p>
                            <p className="text-2xl font-bold text-red-600">{stats.rusak}</p>
                        </div>
                        <AlertCircle className="w-8 h-8 text-red-600" />
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Cari barang..."
                                className="pl-10"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Select value={filterStatus} onValueChange={setFilterStatus}>
                            <SelectTrigger className="w-[180px]">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua Status</SelectItem>
                                <SelectItem value="TERSEDIA">Tersedia</SelectItem>
                                <SelectItem value="DIPINJAM">Dipinjam</SelectItem>
                                <SelectItem value="RUSAK">Rusak</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Inventory Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-[#D4AF37]" />
                        Daftar Inventaris
                    </CardTitle>
                    <CardDescription>
                        {filteredInventory.length} barang
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama Barang</TableHead>
                                <TableHead>Qty</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>PIC</TableHead>
                                <TableHead>Lokasi</TableHead>
                                <TableHead>Catatan</TableHead>
                                <TableHead>Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredInventory.map((item) => {
                                const StatusIcon = statusConfig[item.status]?.icon || CheckCircle
                                return (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell>{item.quantity}</TableCell>
                                        <TableCell>
                                            <Badge className={`${statusConfig[item.status]?.bg} ${statusConfig[item.status]?.color} border-0`}>
                                                <StatusIcon className="w-3 h-3 mr-1" />
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>{item.pic}</TableCell>
                                        <TableCell>{item.location || '-'}</TableCell>
                                        <TableCell className="max-w-[200px] truncate">
                                            {item.notes || '-'}
                                            {item.borrowedBy && <span className="text-yellow-600"> (oleh: {item.borrowedBy})</span>}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex gap-1">
                                                <Button size="sm" variant="ghost"><Edit className="w-4 h-4" /></Button>
                                                <Button size="sm" variant="ghost" className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
