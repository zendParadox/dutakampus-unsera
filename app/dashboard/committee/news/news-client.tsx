"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Pencil, Trash2, Loader2, Save, FileText, Image as ImageIcon, UploadCloud } from "lucide-react";
import { createNews, updateNews, deleteNews, NewsData } from "@/app/_lib/news-actions";
import { createClient } from "@/app/_lib/supabase";
import { useRouter } from "next/navigation";

type Announcement = {
  id: number;
  title: string;
  content: string;
  image_url?: string;
  is_published: boolean;
  published_at: string;
  author_id?: string;
};

export default function NewsClient({ initialNews }: { initialNews: Announcement[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [editingItem, setEditingItem] = useState<Announcement | null>(null);

  const [formData, setFormData] = useState<NewsData>({
    title: "",
    content: "",
    image_url: "",
    is_published: false
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({ title: "", content: "", image_url: "", is_published: true });
    setIsOpen(true);
  };

  const handleOpenEdit = (item: Announcement) => {
    setEditingItem(item);
    setFormData({ 
        title: item.title, 
        content: item.content, 
        image_url: item.image_url || "",
        is_published: item.is_published 
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus berita ini permanen?")) return;
    setIsLoading(true);
    try {
        await deleteNews(id);
        router.refresh(); 
    } catch (e: any) {
        alert(e.message);
    } finally {
        setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files || e.target.files.length === 0) return;
      
      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      setIsUploading(true);
      const supabase = createClient();

      try {
          // 1. Upload
          const { error: uploadError } = await supabase.storage
            .from('announcement-images')
            .upload(filePath, file);

          if (uploadError) throw uploadError;

          // 2. Get Public URL
          const { data } = supabase.storage
            .from('announcement-images')
            .getPublicUrl(filePath);
            
          setFormData(prev => ({ ...prev, image_url: data.publicUrl }));

      } catch (error: any) {
          alert("Gagal upload gambar: " + error.message);
      } finally {
          setIsUploading(false);
      }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
        if (editingItem) {
            await updateNews(editingItem.id, formData);
        } else {
            await createNews(formData);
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
            <h1 className="font-serif text-3xl font-bold text-slate-900">News & Announcement</h1>
            <p className="text-slate-500 mt-1">Kelola berita untuk halaman publik dan dashboard.</p>
         </div>
         <Button onClick={handleOpenAdd} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Buat Berita
         </Button>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardContent className="p-0">
            <Table>
                <TableHeader>
                    <TableRow className="bg-slate-50/50">
                        <TableHead className="pl-6 w-[80px]">Cover</TableHead>
                        <TableHead className="font-medium text-slate-500">Judul</TableHead>
                        <TableHead className="font-medium text-slate-500 w-[40%]">Cuplikan Konten</TableHead>
                        <TableHead className="font-medium text-slate-500">Status</TableHead>
                        <TableHead className="font-medium text-slate-500">Tanggal</TableHead>
                        <TableHead className="text-right pr-6 font-medium text-slate-500">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {initialNews.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center py-10 text-slate-500">
                                <div className="flex flex-col items-center gap-2">
                                  <FileText className="h-8 w-8 text-slate-300" />
                                  <p>Belum ada berita yang dibuat.</p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : (
                        initialNews.map((item) => (
                            <TableRow key={item.id} className="hover:bg-slate-50 transition-colors">
                                <TableCell className="pl-6">
                                    {item.image_url ? (
                                        <div className="h-12 w-16 rounded bg-slate-100 overflow-hidden border border-slate-200">
                                            <img src={item.image_url} alt="" className="h-full w-full object-cover" />
                                        </div>
                                    ) : (
                                        <div className="h-12 w-16 rounded bg-slate-100 flex items-center justify-center text-slate-300 border border-slate-200">
                                            <ImageIcon className="h-5 w-5" />
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell className="font-semibold text-slate-900 align-middle">{item.title}</TableCell>
                                <TableCell className="text-slate-600 truncate max-w-[200px] align-middle">
                                    {item.content.substring(0, 60)}...
                                </TableCell>
                                <TableCell className="align-middle">
                                    <Badge 
                                        variant="outline" 
                                        className={item.is_published 
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                                            : "bg-slate-100 text-slate-500 border-slate-200"}
                                    >
                                        {item.is_published ? "Published" : "Draft"}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-sm text-slate-500 align-middle">
                                    {item.published_at ? new Date(item.published_at).toLocaleDateString('id-ID') : '-'}
                                </TableCell>
                                <TableCell className="text-right pr-6 align-middle">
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
        <DialogContent className="sm:max-w-lg fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[9999] bg-white gap-4 shadow-xl border p-6 w-full rounded-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
                <DialogTitle className="font-serif text-xl border-b pb-4 mb-4">
                    {editingItem ? "Edit Berita" : "Buat Berita Baru"}
                </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                    <Label htmlFor="title" className="text-slate-900 font-medium">Judul Berita</Label>
                    <Input 
                        id="title" 
                        value={formData.title} 
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        placeholder="Judul Berita..." 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>

                <div className="space-y-2">
                    <Label className="text-slate-900 font-medium">Foto Sampul</Label>
                    
                    {formData.image_url ? (
                        <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-200 mb-2 group">
                             <img src={formData.image_url} alt="Cover" className="h-full w-full object-cover" />
                             <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                 <Button 
                                    type="button" 
                                    variant="destructive" 
                                    size="sm" 
                                    onClick={() => setFormData({...formData, image_url: ""})}
                                 >
                                     <Trash2 className="h-4 w-4 mr-2" /> Hapus Foto
                                 </Button>
                             </div>
                        </div>
                    ) : (
                        <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center text-slate-400 bg-slate-50 hover:bg-slate-100 transition-colors relative cursor-pointer">
                            <input 
                                type="file" 
                                className="absolute inset-0 opacity-0 cursor-pointer" 
                                accept="image/*"
                                onChange={handleImageUpload}
                                disabled={isUploading}
                            />
                            {isUploading ? (
                                <div className="flex flex-col items-center">
                                    <Loader2 className="h-8 w-8 animate-spin text-amber-600 mb-2" />
                                    <span className="text-sm">Mengupload...</span>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center">
                                    <UploadCloud className="h-8 w-8 mb-2" />
                                    <span className="text-sm font-medium">Klik untuk upload foto sampul</span>
                                    <span className="text-xs mt-1">Format: JPG, PNG (Max 2MB)</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                
                <div className="space-y-2">
                    <Label htmlFor="content" className="text-slate-900 font-medium">Isi Berita</Label>
                    <Textarea 
                        id="content" 
                        rows={6}
                        value={formData.content} 
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                        placeholder="Tulis detail berita di sini..."
                        required
                        className="focus-visible:ring-amber-500 resize-none whitespace-pre-wrap"
                    />
                </div>

                <div className="flex items-center space-x-2 pt-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                   <input 
                        type="checkbox" 
                        id="is_published" 
                        checked={formData.is_published}
                        onChange={(e) => setFormData({...formData, is_published: e.target.checked})}
                        className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                   />
                   <div className="grid gap-1.5 leading-none">
                        <Label htmlFor="is_published" className="cursor-pointer font-medium text-slate-900">
                            Publikasikan Langsung
                        </Label>
                        <p className="text-xs text-slate-500">
                            Berita akan langsung muncul di halaman publik.
                        </p>
                   </div>
                </div>

                <DialogFooter className="pt-4 border-t mt-4">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white mx-4" disabled={isLoading || isUploading}>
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
