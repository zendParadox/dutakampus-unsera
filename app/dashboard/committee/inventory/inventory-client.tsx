"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2, Save, Package, ClipboardList } from "lucide-react";
import { createItem, updateItem, deleteItem, InventoryData } from "@/app/_lib/inventory-actions";
import { useRouter } from "next/navigation";

// Define locally
type InventoryItem = {
  id: number;
  name: string;
  quantity: number;
  condition: string;
  location: string;
  pic?: string;
  status: string;
  notes?: string;
};

const CONDITIONS = ["Baik", "Perlu Perbaikan", "Rusak"];
const STATUSES = ["Tersedia", "Dipakai", "Hilang"];

export default function InventoryClient({ initialItems }: { initialItems: InventoryItem[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);

  const [formData, setFormData] = useState<InventoryData>({
    name: "",
    quantity: 1,
    condition: "Baik",
    location: "",
    pic: "",
    status: "Tersedia",
    notes: ""
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
        name: "",
        quantity: 1,
        condition: "Baik",
        location: "",
        pic: "",
        status: "Tersedia",
        notes: ""
    });
    setIsOpen(true);
  };

  const handleOpenEdit = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData({ 
        name: item.name, 
        quantity: item.quantity,
        condition: item.condition || "Baik",
        location: item.location || "",
        pic: item.pic || "",
        status: item.status || "Tersedia",
        notes: item.notes || ""
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus barang ini?")) return;
    setIsLoading(true);
    try {
        await deleteItem(id);
        router.refresh(); 
    } catch (e: any) {
        alert(e.message);
    } finally {
        setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
        if (editingItem) {
            await updateItem(editingItem.id, formData);
        } else {
            await createItem(formData);
        }
        setIsOpen(false);
        router.refresh();
    } catch (e: any) {
        alert("Gagal menyimpan: " + e.message);
    } finally {
        setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
      switch (status) {
          case "Tersedia": return "bg-emerald-100 text-emerald-800 border-emerald-200"; // Green
          case "Dipakai": return "bg-blue-100 text-blue-800 border-blue-200"; // Blue
          case "Hilang": return "bg-red-100 text-red-800 border-red-200"; // Red
          default: return "bg-slate-100 text-slate-800 border-slate-200";
      }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">Logistik & Alat</h1>
            <p className="text-slate-500 mt-1">Daftar inventaris dan status peminjaman alat.</p>
         </div>
         <Button onClick={handleOpenAdd} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Barang
         </Button>
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
            <Table className="min-w-[800px]">
                <TableHeader>
                    <TableRow className="bg-slate-50/50">
                        <TableHead className="pl-6 font-medium text-slate-500 w-[50px]">#</TableHead>
                        <TableHead className="font-medium text-slate-500">Nama Barang</TableHead>
                        <TableHead className="font-medium text-slate-500">Jml</TableHead>
                        <TableHead className="font-medium text-slate-500">Kondisi</TableHead>
                        <TableHead className="font-medium text-slate-500">Lokasi / PJ</TableHead>
                        <TableHead className="font-medium text-slate-500">Status</TableHead>
                        <TableHead className="text-right pr-6 font-medium text-slate-500">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {initialItems.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={7} className="text-center py-10 text-slate-500">
                                <div className="flex flex-col items-center gap-2">
                                  <Package className="h-8 w-8 text-slate-300" />
                                  <p>Belum ada data barang.</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : (
                        initialItems.map((item, idx) => (
                            <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                                <TableCell className="pl-6 text-slate-500">{idx + 1}</TableCell>
                                <TableCell className="font-semibold text-slate-900">
                                    {item.name}
                                    {item.notes && <div className="text-xs text-slate-400 font-normal">{item.notes}</div>}
                                </TableCell>
                                <TableCell>{item.quantity}</TableCell>
                                <TableCell>
                                    <span className={`text-xs px-2 py-0.5 rounded-full border ${item.condition === 'Baik' ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-orange-50 border-orange-200 text-orange-700'}`}>
                                        {item.condition}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="text-sm">
                                        <div className="font-medium text-slate-700">{item.location || "-"}</div>
                                        {item.pic && <div className="text-xs text-slate-500">PJ: {item.pic}</div>}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className={getStatusColor(item.status)}>
                                        {item.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right pr-6">
                                    <div className="flex justify-end gap-2">
                                        <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            className="h-8 w-8 p-0"
                                            onClick={() => handleOpenEdit(item)}
                                        >
                                            <Pencil className="h-4 w-4 text-slate-500 hover:text-amber-600" />
                                        </Button>
                                        <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            className="h-8 w-8 p-0"
                                            onClick={() => handleDelete(item.id)}
                                        >
                                            <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

      {/* Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[9999] bg-white gap-4 shadow-xl border p-6 w-full rounded-xl">
            <DialogHeader>
                <DialogTitle className="font-serif text-xl border-b pb-4 mb-4">
                    {editingItem ? "Edit Barang" : "Tambah Barang Baru"}
                </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Nama Barang</Label>
                    <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Contoh: Kabel Roll 10m" 
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="quantity">Jumlah</Label>
                        <Input 
                            id="quantity" 
                            type="number"
                            min="1"
                            value={formData.quantity} 
                            onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
                            required
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="condition">Kondisi</Label>
                        <Select 
                            value={formData.condition} 
                            onValueChange={(val) => setFormData({...formData, condition: val})}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih" />
                            </SelectTrigger>
                            <SelectContent className="bg-white z-[10000]">
                                {CONDITIONS.map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Lokasi Penyimpanan</Label>
                    <Input 
                        id="location" 
                        value={formData.location} 
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        placeholder="Contoh: Gudang B" 
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
                        <Select 
                            value={formData.status} 
                            onValueChange={(val) => setFormData({...formData, status: val})}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih" />
                            </SelectTrigger>
                            <SelectContent className="bg-white z-[10000]">
                                {STATUSES.map(s => (
                                    <SelectItem key={s} value={s}>{s}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="pic">PJ (Jika Dipakai)</Label>
                        <Input 
                            id="pic" 
                            value={formData.pic} 
                            onChange={(e) => setFormData({...formData, pic: e.target.value})}
                            placeholder="Nama Peminjam" 
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="notes">Catatan Tambahan</Label>
                    <Input 
                        id="notes" 
                        value={formData.notes} 
                        onChange={(e) => setFormData({...formData, notes: e.target.value})}
                        placeholder="Keterangan..." 
                    />
                </div>

                <DialogFooter className="pt-4 border-t mt-4">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white mx-4" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                        Simpan
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
