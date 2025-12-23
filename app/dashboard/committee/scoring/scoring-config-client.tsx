"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Loader2, Save, FileText } from "lucide-react";
import { createCriteria, updateCriteria, deleteCriteria, CriteriaData } from "@/app/_lib/scoring-actions";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type Phase = {
  id: number;
  name: string;
};

type Criteria = {
  id: number;
  phase_id: number;
  name: string;
  max_score: number;
};

export default function ScoringConfigClient({ phases, initialCriteria }: { phases: Phase[], initialCriteria: Criteria[] }) {
  const router = useRouter();
  const [activePhaseId, setActivePhaseId] = useState<number>(phases[0]?.id || 0);
  
  const activeCriteria = initialCriteria.filter(c => c.phase_id === activePhaseId);

  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Criteria | null>(null);
  
  const [formData, setFormData] = useState<CriteriaData>({
    phase_id: 0,
    name: "",
    max_score: 100
  });

  const handleOpenAdd = () => {
    if (!activePhaseId) {
        alert("Pilih tahapan terlebih dahulu atau buat tahapan baru di menu Tahapan.");
        return;
    }
    setEditingItem(null);
    setFormData({ phase_id: activePhaseId, name: "", max_score: 100 });
    setIsOpen(true);
  };

  const handleOpenEdit = (item: Criteria) => {
    setEditingItem(item);
    setFormData({ 
        phase_id: item.phase_id, 
        name: item.name, 
        max_score: item.max_score 
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus kriteria penilaian ini?")) return;
    setIsLoading(true);
    try {
        await deleteCriteria(id);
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
            await updateCriteria(editingItem.id, formData);
        } else {
            await createCriteria({ ...formData, phase_id: activePhaseId });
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
            <h1 className="font-serif text-3xl font-bold text-slate-900">Manajemen Penilaian</h1>
            <p className="text-slate-500 mt-1">Konfigurasi kriteria penilaian untuk setiap tahapan.</p>
         </div>
         <Button onClick={handleOpenAdd} className="bg-slate-900 hover:bg-slate-800 text-white" disabled={phases.length === 0}>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Kriteria
         </Button>
      </div>

      {phases.length === 0 ? (
          <Card className="border-dashed border-2 border-slate-300 bg-slate-50">
              <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                  <FileText className="h-10 w-10 text-slate-400 mb-2" />
                  <p className="text-slate-500">Belum ada tahapan seleksi.</p>
                  <Button variant="link" onClick={() => router.push("/dashboard/committee/phases")}>
                      Buat Tahapan Dulu
                  </Button>
              </CardContent>
          </Card>
      ) : (
          <div className="space-y-6">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-1">
                  {phases.map(phase => (
                      <button
                        key={phase.id}
                        onClick={() => setActivePhaseId(phase.id)}
                        className={cn(
                            "px-4 py-2 text-sm font-medium rounded-t-lg transition-colors relative top-[1px]",
                            activePhaseId === phase.id
                                ? "bg-white text-amber-600 border border-slate-200 border-b-white z-10"
                                : "bg-slate-50 text-slate-500 hover:text-slate-700 border border-transparent hover:border-slate-200"
                        )}
                      >
                          {phase.name}
                      </button>
                  ))}
              </div>

              <Card className="border-slate-200 shadow-sm border-t-0 rounded-tl-none mt-0">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-slate-50/50">
                                <TableHead className="pl-6 w-[50px]">No</TableHead>
                                <TableHead className="font-medium text-slate-500">Nama Kriteria</TableHead>
                                <TableHead className="font-medium text-slate-500">Skor Maksimal</TableHead>
                                <TableHead className="text-right pr-6 font-medium text-slate-500">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activeCriteria.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                                        Belum ada kriteria untuk tahapan ini.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                activeCriteria.map((item, idx) => (
                                    <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                                        <TableCell className="pl-6 font-medium text-slate-500">{idx + 1}</TableCell>
                                        <TableCell className="font-medium text-slate-900">{item.name}</TableCell>
                                        <TableCell>
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                                                {item.max_score} Poin
                                            </span>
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
          </div>
      )}

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[9999] bg-white gap-4 shadow-xl border p-6 w-full max-w-lg rounded-xl">
            <DialogHeader>
                <DialogTitle className="font-serif text-xl">
                    {editingItem ? "Edit Kriteria" : "Tambah Kriteria Baru"}
                </DialogTitle>
                <DialogDescription>
                    Kriteria ini akan muncul di form penilaian juri.
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Nama Kriteria</Label>
                    <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Contoh: Public Speaking" 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="max_score">Skor Maksimal</Label>
                    <Input 
                        id="max_score" 
                        type="number"
                        min="1"
                        max="1000"
                        value={formData.max_score} 
                        onChange={(e) => setFormData({...formData, max_score: Number(e.target.value)})}
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>
                <DialogFooter className="pt-4">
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
