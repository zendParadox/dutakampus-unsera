"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Loader2, Save, Image as ImageIcon, Calendar } from "lucide-react";
import { createPhoto, deletePhoto, GalleryPhotoData } from "@/app/_lib/gallery-actions";
import { useRouter } from "next/navigation";

// Local type matching DB
type Photo = {
  id: number;
  title: string;
  description: string;
  photo_url: string;
  event_date: string;
};

export default function GalleryListClient({ initialPhotos }: { initialPhotos: Photo[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState<GalleryPhotoData>({
    title: "",
    description: "",
    photo_url: "",
    event_date: new Date().toISOString().split('T')[0]
  });

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus foto ini permanen?")) return;
    setIsLoading(true);
    try {
        await deletePhoto(id);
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
        await createPhoto(formData);
        setIsOpen(false);
        setFormData({     
            title: "",
            description: "",
            photo_url: "",
            event_date: new Date().toISOString().split('T')[0]
        });
        router.refresh();
    } catch (e: any) {
        alert("Gagal upload: " + e.message);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end">
         <Button onClick={() => setIsOpen(true)} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Upload Foto
         </Button>
      </div>

      {initialPhotos.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
             <ImageIcon className="h-10 w-10 text-slate-300 mx-auto mb-2" />
             <p className="text-slate-500">Belum ada foto dokumentasi.</p>
          </div>
      ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {initialPhotos.map((photo) => (
                  <Card key={photo.id} className="group overflow-hidden border-slate-200 hover:shadow-md transition-all">
                      <div className="aspect-square bg-slate-100 relative overflow-hidden">
                          {photo.photo_url ? (
                              <img src={photo.photo_url} alt={photo.title} className="w-full h-full object-cover" />
                          ) : (
                              <div className="flex items-center justify-center h-full text-slate-300">
                                  <ImageIcon className="h-8 w-8" />
                              </div>
                          )}
                          
                          {/* Overlay Actions */}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                              <Button 
                                variant="destructive" 
                                size="sm" 
                                onClick={() => handleDelete(photo.id)}
                                className="h-8 bg-red-600 hover:bg-red-700"
                              >
                                  <Trash2 className="h-4 w-4 mr-1" /> Hapus
                              </Button>
                          </div>
                      </div>
                      <div className="p-3">
                          <h3 className="font-semibold text-slate-900 truncate" title={photo.title}>{photo.title}</h3>
                          <div className="flex items-center text-xs text-slate-500 mt-1">
                              <Calendar className="h-3 w-3 mr-1" />
                              {new Date(photo.event_date).toLocaleDateString('id-ID')}
                          </div>
                      </div>
                  </Card>
              ))}
          </div>
      )}

      {/* Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[9999] bg-white gap-4 shadow-xl border p-6 w-full rounded-xl">
            <DialogHeader>
                <DialogTitle className="font-serif text-xl border-b pb-4 mb-4">
                    Upload Dokumentasi
                </DialogTitle>
                <DialogDescription>
                   Masukkan link foto atau upload ke storage (CDN) dan paste link di sini.
                </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="title">Judul Foto</Label>
                    <Input 
                        id="title" 
                        value={formData.title} 
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        placeholder="Kegiatan Hari 1..." 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="url">URL Foto</Label>
                    <Input 
                        id="url" 
                        value={formData.photo_url} 
                        onChange={(e) => setFormData({...formData, photo_url: e.target.value})}
                        placeholder="https://..." 
                        required
                        className="focus-visible:ring-amber-500"
                    />
                    <p className="text-xs text-slate-500">Gunakan link langsung ke gambar (JPG/PNG).</p>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="date">Tanggal Kegiatan</Label>
                    <Input 
                        id="date" 
                        type="date"
                        value={formData.event_date} 
                        onChange={(e) => setFormData({...formData, event_date: e.target.value})}
                        required
                        className="focus-visible:ring-amber-500"
                    />
                </div>

                <DialogFooter className="pt-4 border-t mt-4">
                    <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Batal</Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white mx-4" disabled={isLoading}>
                        {isLoading ? <Loader2 className="animate-spin h-4 w-4 mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                        Upload
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
