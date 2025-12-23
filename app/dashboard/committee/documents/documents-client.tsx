"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Loader2, Save, FileText, Download, File as FileIcon, UploadCloud } from "lucide-react";
import { createDocumentMetadata, deleteDocument, DocumentData } from "@/app/_lib/documents-actions";
import { createClient } from "@/app/_lib/supabase";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

type DocItem = {
  id: number;
  title: string;
  category: string;
  file_url: string;
  file_type: string;
  created_at: string;
};

const CATEGORIES = ["Surat", "Proposal", "Laporan", "Formulir", "Media", "Lainnya"];

export default function DocumentsClient({ initialDocs }: { initialDocs: DocItem[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [formData, setFormData] = useState<DocumentData>({
    title: "",
    category: "Surat",
    file_url: "",
    file_type: ""
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || e.target.files.length === 0) return;
      
      const file = e.target.files[0];
      
      // Limit size to 100MB
      if (file.size > 100 * 1024 * 1024) {
          alert("Ukuran file terlalu besar (Maksimal 100MB)");
          return;
      }

      const fileExt = file.name.split('.').pop()?.toLowerCase() || 'unknown';
      const fileName = `${Date.now()}_${file.name.replace(/\s/g, '_')}`; // Sanitize name
      const filePath = `${fileName}`;

      setIsUploading(true);
      const supabase = createClient();

      try {
          // 1. Upload
          const { error: uploadError } = await supabase.storage
            .from('committee-documents')
            .upload(filePath, file);

          if (uploadError) throw uploadError;

          // 2. Get Public URL
          const { data } = supabase.storage
            .from('committee-documents')
            .getPublicUrl(filePath);
            
          setFormData(prev => ({ 
              ...prev, 
              file_url: data.publicUrl,
              file_type: fileExt,
              title: prev.title || file.name // Auto fill title if empty
          }));

      } catch (error: any) {
          alert("Gagal upload file: " + error.message);
      } finally {
          setIsUploading(false);
      }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus dokumen ini?")) return;
    setIsLoading(true);
    try {
        await deleteDocument(id);
        router.refresh(); 
    } catch (e: any) {
        alert(e.message);
    } finally {
        setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.file_url) {
        alert("Mohon upload file terlebih dahulu.");
        return;
    }

    setIsLoading(true);
    try {
        await createDocumentMetadata(formData);
        setIsOpen(false);
        setFormData({     
            title: "",
            category: "Surat",
            file_url: "",
            file_type: ""
        });
        router.refresh();
    } catch (e: any) {
        alert("Gagal menyimpan: " + e.message);
    } finally {
        setIsLoading(false);
    }
  };

  const getFileIcon = (type: string) => {
      if (['pdf'].includes(type)) return <FileText className="h-5 w-5 text-red-500" />;
      if (['doc', 'docx'].includes(type)) return <FileText className="h-5 w-5 text-blue-500" />;
      if (['xls', 'xlsx'].includes(type)) return <FileText className="h-5 w-5 text-green-500" />;
      return <FileIcon className="h-5 w-5 text-slate-400" />;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">Dokumen & Arsip</h1>
            <p className="text-slate-500 mt-1">Repository surat, proposal, dan dokumen panitia.</p>
         </div>
         <Button onClick={() => setIsOpen(true)} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Upload Dokumen
         </Button>
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
            <Table className="min-w-[700px]">
                <TableHeader>
                    <TableRow className="bg-slate-50/50">
                        <TableHead className="pl-6 w-[50px]"></TableHead>
                        <TableHead className="font-medium text-slate-500">Judul Dokumen</TableHead>
                        <TableHead className="font-medium text-slate-500">Kategori</TableHead>
                        <TableHead className="font-medium text-slate-500">Tanggal Upload</TableHead>
                        <TableHead className="text-right pr-6 font-medium text-slate-500">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {initialDocs.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center py-10 text-slate-500">
                                <div className="flex flex-col items-center gap-2">
                                  <FileText className="h-8 w-8 text-slate-300" />
                                  <p>Belum ada dokumen diarsipkan.</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : (
                        initialDocs.map((doc) => (
                            <TableRow key={doc.id} className="hover:bg-slate-50 transition-colors">
                                <TableCell className="pl-6">
                                    {getFileIcon(doc.file_type)}
                                </TableCell>
                                <TableCell className="font-semibold text-slate-900">
                                    <a href={doc.file_url} target="_blank" rel="noreferrer" className="hover:underline hover:text-amber-600">
                                        {doc.title}
                                    </a>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="bg-slate-100 text-slate-600 border-slate-200">
                                        {doc.category}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-slate-500 text-sm">
                                    {new Date(doc.created_at).toLocaleDateString('id-ID', {
                                        day: 'numeric', month: 'short', year: 'numeric',
                                        hour: '2-digit', minute: '2-digit'
                                    })}
                                </TableCell>
                                <TableCell className="text-right pr-6">
                                    <div className="flex justify-end gap-2">
                                        <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            className="h-8 w-8 p-0"
                                            asChild
                                        >
                                            <a href={doc.file_url} target="_blank" rel="noreferrer" download>
                                                 <Download className="h-4 w-4 text-slate-500 hover:text-blue-600" />
                                            </a>
                                        </Button>
                                        <Button 
                                            size="sm" 
                                            variant="ghost" 
                                            className="h-8 w-8 p-0"
                                            onClick={() => handleDelete(doc.id)}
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
                    Upload Dokumen Baru
                </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                 <div className="space-y-2">
                    <Label className="text-slate-900 font-medium">File Dokumen</Label>
                    <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-slate-400 bg-slate-50 hover:bg-slate-100 transition-colors relative cursor-pointer">
                        <input 
                            type="file" 
                            className="absolute inset-0 opacity-0 cursor-pointer" 
                            onChange={handleFileUpload}
                            disabled={isUploading || !!formData.file_url} // Disable if already uploaded (simple limit for now)
                        />
                        {isUploading ? (
                            <div className="flex flex-col items-center">
                                <Loader2 className="h-6 w-6 animate-spin text-amber-600 mb-2" />
                                <span className="text-sm">Uploading...</span>
                            </div>
                        ) : formData.file_url ? (
                            <div className="flex flex-col items-center text-emerald-600">
                                <FileIcon className="h-8 w-8 mb-2" />
                                <span className="text-sm font-medium">File Terupload!</span>
                                <span className="text-xs text-slate-400 mt-1 cursor-pointer hover:text-red-500" onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setFormData({...formData, file_url: "", file_type: ""});
                                }}>(Ganti File)</span>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <UploadCloud className="h-8 w-8 mb-2" />
                                <span className="text-sm font-medium">Klik untuk pilih file</span>
                                <span className="text-xs mt-1">PDF, DOCX, XLSX (Max 100MB)</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="title">Judul Dokumen</Label>
                    <Input 
                        id="title" 
                        value={formData.title} 
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        placeholder="Contoh: Proposal Sponsorship 2025" 
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="category">Kategori</Label>
                    <Select 
                        value={formData.category} 
                        onValueChange={(val) => setFormData({...formData, category: val})}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih" />
                        </SelectTrigger>
                        <SelectContent className="bg-white z-[10000]">
                            {CATEGORIES.map(c => (
                                <SelectItem key={c} value={c}>{c}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <DialogFooter className="pt-4 border-t mt-4">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white mx-4" disabled={isLoading || isUploading || !formData.file_url}>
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
