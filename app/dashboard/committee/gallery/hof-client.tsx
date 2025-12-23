"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Loader2, Save, Crown, Image as ImageIcon } from "lucide-react";
import { createWinner, updateWinner, deleteWinner, WinnerData } from "@/app/_lib/hall-of-fame-actions";
import { useRouter } from "next/navigation";

type Winner = {
  id: number;
  name: string;
  title: string;
  year: number;
  major: string;
  photo_url?: string;
  quote?: string;
};

export default function HofClient({ initialWinners }: { initialWinners: Winner[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingItem, setEditingItem] = useState<Winner | null>(null);

  const [formData, setFormData] = useState<WinnerData>({
    name: "",
    title: "",
    year: new Date().getFullYear(),
    major: "",
    quote: ""
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({ name: "", title: "", year: new Date().getFullYear(), major: "", quote: "" });
    setIsOpen(true);
  };

  const handleOpenEdit = (item: Winner) => {
    setEditingItem(item);
    setFormData({ 
        name: item.name, 
        title: item.title, 
        year: item.year,
        major: item.major,
        quote: item.quote || ""
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus data pemenang ini?")) return;
    setIsLoading(true);
    try {
        await deleteWinner(id);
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
            await updateWinner(editingItem.id, formData);
        } else {
            await createWinner(formData);
        }
        setIsOpen(false);
        router.refresh();
    } catch (e: any) {
        alert("Gagal menyimpan: " + e.message);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end">
         <Button onClick={handleOpenAdd} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Pemenang
         </Button>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow className="bg-slate-50/50">
                        <TableHead className="pl-6 font-medium text-slate-500">Tahun</TableHead>
                        <TableHead className="font-medium text-slate-500">Nama</TableHead>
                        <TableHead className="font-medium text-slate-500">Gelar</TableHead>
                        <TableHead className="font-medium text-slate-500">Jurusan</TableHead>
                        <TableHead className="text-right pr-6 font-medium text-slate-500">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {initialWinners.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center py-10 text-slate-500">
                                <div className="flex flex-col items-center gap-2">
                                  <Crown className="h-8 w-8 text-slate-300" />
                                  <p>Belum ada data Hall of Fame.</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : (
                        initialWinners.map((item) => (
                            <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                                <TableCell className="pl-6 font-bold text-slate-700">{item.year}</TableCell>
                                <TableCell className="font-semibold text-slate-900">{item.name}</TableCell>
                                <TableCell className="text-amber-600">{item.title}</TableCell>
                                <TableCell className="text-slate-500">{item.major}</TableCell>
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
                    {editingItem ? "Edit Data Pemenang" : "Tambah Pemenang"}
                </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="year">Tahun Angkatan</Label>
                        <Input 
                            id="year" 
                            type="number"
                            value={formData.year} 
                            onChange={(e) => setFormData({...formData, year: Number(e.target.value)})}
                            required
                            className="focus-visible:ring-amber-500"
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="title">Gelar (Title)</Label>
                        <Input 
                            id="title" 
                            value={formData.title} 
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            placeholder="e.g. Winner Putra" 
                            required
                            className="focus-visible:ring-amber-500"
                        />
                    </div>
                </div>
                
                <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Nama Pemenang" 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="major">Jurusan</Label>
                    <Input 
                        id="major" 
                        value={formData.major} 
                        onChange={(e) => setFormData({...formData, major: e.target.value})}
                        placeholder="Asal Jurusan" 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="quote">Kutipan / Pesan (Opsional)</Label>
                    <Input 
                        id="quote" 
                        value={formData.quote} 
                        onChange={(e) => setFormData({...formData, quote: e.target.value})}
                        placeholder="Pesan inspiratif..." 
                        className="focus-visible:ring-amber-500"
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
