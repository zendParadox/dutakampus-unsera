"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, Loader2, Save } from "lucide-react";
import { createPhase, updatePhase, deletePhase, PhaseData } from "@/app/_lib/phases-actions";
import { useRouter } from "next/navigation";

// Removed Checkbox import to avoid module not found if component is missing.
// Using standard input type="checkbox".

type Phase = {
  id: number;
  name: string;
  weight_percent: number;
  is_active: boolean;
};

export default function PhasesClient({ initialPhases }: { initialPhases: Phase[] }) {
  const [phases, setPhases] = useState<Phase[]>(initialPhases);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingPhase, setEditingPhase] = useState<Phase | null>(null);
  const router = useRouter();

  // Form State
  const [formData, setFormData] = useState<PhaseData>({
    name: "",
    weight_percent: 0,
    is_active: true
  });

  const handleOpenAdd = () => {
    setEditingPhase(null);
    setFormData({ name: "", weight_percent: 0, is_active: true });
    setIsOpen(true);
  };

  const handleOpenEdit = (phase: Phase) => {
    setEditingPhase(phase);
    setFormData({ 
        name: phase.name, 
        weight_percent: phase.weight_percent, 
        is_active: phase.is_active 
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus tahapan ini? Data terkait mungkin akan error.")) return;
    setIsLoading(true);
    try {
        await deletePhase(id);
        setPhases(prev => prev.filter(p => p.id !== id));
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
        if (editingPhase) {
            await updatePhase(editingPhase.id, formData);
        } else {
            await createPhase(formData);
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
      <div className="flex items-center justify-between">
         <div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">Tahapan Seleksi</h1>
            <p className="text-slate-500 mt-1">Atur tahapan dan bobot penilaian.</p>
         </div>
         <Button onClick={handleOpenAdd} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Tahapan
         </Button>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow className="bg-slate-50/50 hover:bg-slate-50/50">
                        <TableHead className="pl-6 text-slate-500 font-medium">Nama Tahapan</TableHead>
                        <TableHead className="text-slate-500 font-medium">Bobot (%)</TableHead>
                        <TableHead className="text-slate-500 font-medium">Status</TableHead>
                        <TableHead className="text-right pr-6 text-slate-500 font-medium">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {phases.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                                Belum ada tahapan.
                            </TableCell>
                        </TableRow>
                    ) : (
                        initialPhases.map((phase) => (
                            <TableRow key={phase.id} className="hover:bg-slate-50 transition-colors">
                                <TableCell className="pl-6 font-medium text-slate-900">{phase.name}</TableCell>
                                <TableCell>{phase.weight_percent}%</TableCell>
                                <TableCell>
                                    <Badge 
                                        variant="outline" 
                                        className={phase.is_active 
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                                            : "bg-slate-100 text-slate-500 border-slate-200"}
                                    >
                                        {phase.is_active ? "Aktif" : "Nonaktif"}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right pr-6">
                                    <div className="flex justify-end gap-2">
                                        <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            className="h-8 w-8 p-0"
                                            onClick={() => handleOpenEdit(phase)}
                                        >
                                            <Pencil className="h-4 w-4 text-slate-500 hover:text-amber-600" />
                                        </Button>
                                        <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            className="h-8 w-8 p-0"
                                            onClick={() => handleDelete(phase.id)}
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

      {/* Dialog for Add/Edit */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[9999] bg-white gap-4 shadow-xl border p-6 w-full max-w-lg rounded-xl">
            <DialogHeader>
                <DialogTitle className="font-serif text-xl">
                    {editingPhase ? "Edit Tahapan" : "Tambah Tahapan Baru"}
                </DialogTitle>
                <DialogDescription>
                    {editingPhase ? "Ubah detail tahapan seleksi ini." : "Buat tahapan baru untuk proses seleksi."}
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Nama Tahapan</Label>
                    <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Contoh: Audisi" 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="weight">Bobot Penilaian (%)</Label>
                    <Input 
                        id="weight" 
                        type="number"
                        min="0"
                        max="100"
                        value={formData.weight_percent} 
                        onChange={(e) => setFormData({...formData, weight_percent: Number(e.target.value)})}
                        required
                        className="focus-visible:ring-amber-500"
                    />
                    <p className="text-xs text-slate-500">Total bobot seluruh tahapan sebaiknya 100%.</p>
                </div>
                <div className="flex items-center space-x-2 pt-2">
                    {/* Fallback to simple checkbox input */}
                   <input 
                        type="checkbox" 
                        id="active" 
                        checked={formData.is_active}
                        onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                        className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                   />
                   <Label htmlFor="active" className="cursor-pointer">Status Aktif</Label>
                </div>
                <DialogFooter className="pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white" disabled={isLoading}>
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
