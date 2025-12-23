"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Pencil, Trash2, Loader2, Save, Calendar, Clock, MapPin, User as UserIcon } from "lucide-react";
import { createEvent, updateEvent, deleteEvent, ScheduleData } from "@/app/_lib/schedule-actions";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

type EventSchedule = {
  id: number;
  title: string;
  start_time: string;
  end_time?: string;
  location?: string;
  description?: string;
  activity_type: string;
  coordinator?: string;
};

const ACTIVITY_TYPES = [
  "General",
  "Technical Meeting",
  "Quarantine",
  "Rehearsal", 
  "Photoshoot",
  "Interview",
  "Grand Final",
  "Ceremony"
];

export default function ScheduleClient({ initialEvents }: { initialEvents: EventSchedule[] }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingItem, setEditingItem] = useState<EventSchedule | null>(null);

  // Default start time: Now, rounded to nearest hour
  const now = new Date();
  now.setMinutes(0, 0, 0);
  const defaultStart = now.toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm

  const [formData, setFormData] = useState<ScheduleData>({
    title: "",
    start_time: defaultStart, 
    end_time: "",
    location: "",
    description: "",
    activity_type: "General",
    coordinator: ""
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
        title: "",
        start_time: defaultStart, 
        end_time: "",
        location: "",
        description: "",
        activity_type: "General",
        coordinator: ""
    });
    setIsOpen(true);
  };

  const handleOpenEdit = (item: EventSchedule) => {
    setEditingItem(item);
    setFormData({ 
        title: item.title, 
        start_time: item.start_time ? new Date(item.start_time).toISOString().slice(0, 16) : "",
        end_time: item.end_time ? new Date(item.end_time).toISOString().slice(0, 16) : "",
        location: item.location || "",
        description: item.description || "",
        activity_type: item.activity_type || "General",
        coordinator: item.coordinator || ""
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus jadwal ini?")) return;
    setIsLoading(true);
    try {
        await deleteEvent(id);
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
        // Convert local datetime-local string to ISO with timezone if necessary
        // For simplicity, we send the string as is, backend/Supabase handles ISO strings well usually.
        // Or explicit constructor: new Date(formData.start_time).toISOString()
        const payload = {
            ...formData,
            start_time: new Date(formData.start_time).toISOString(),
            end_time: formData.end_time ? new Date(formData.end_time).toISOString() : undefined
        };

        if (editingItem) {
            await updateEvent(editingItem.id, payload);
        } else {
            await createEvent(payload);
        }
        setIsOpen(false);
        router.refresh();
    } catch (e: any) {
        alert("Gagal menyimpan: " + e.message);
    } finally {
        setIsLoading(false);
    }
  };

  // Group events by Date
  const groupedEvents = (initialEvents || []).reduce((acc: any, event) => {
      const dateKey = new Date(event.start_time).toDateString();
      if (!acc[dateKey]) acc[dateKey] = [];
      acc[dateKey].push(event);
      return acc;
  }, {});

  // Sort dates
  const sortedDates = Object.keys(groupedEvents).sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
         <div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">Jadwal & Rundown</h1>
            <p className="text-slate-500 mt-1">Timeline kegiatan Duta Kampus.</p>
         </div>
         <Button onClick={handleOpenAdd} className="bg-slate-900 hover:bg-slate-800 text-white">
            <Plus className="mr-2 h-4 w-4" />
            Tambah Jadwal
         </Button>
      </div>

      {initialEvents.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50">
             <Calendar className="h-10 w-10 text-slate-300 mx-auto mb-2" />
             <p className="text-slate-500">Belum ada jadwal kegiatan.</p>
          </div>
      ) : (
          <div className="space-y-10">
              {sortedDates.map((dateStr) => {
                  const dateObj = new Date(dateStr);
                  return (
                      <div key={dateStr} className="relative">
                          {/* Date Header */}
                          <div className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur py-3 border-b border-slate-200 mb-6 flex items-center gap-3">
                              <div className="bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded text-sm uppercase tracking-wider border border-amber-200">
                                  {dateObj.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })}
                              </div>
                              <h3 className="font-serif text-xl font-bold text-slate-800">
                                  {dateObj.toLocaleDateString('id-ID', { weekday: 'long' })}
                              </h3>
                          </div>

                          {/* Timeline Items */}
                          <div className="pl-4 md:pl-8 space-y-6 border-l-2 border-slate-200 ml-3 md:ml-4 pb-4">
                              {groupedEvents[dateStr]
                                .sort((a: any, b: any) => new Date(a.start_time).getTime() - new Date(b.start_time).getTime())
                                .map((event: EventSchedule) => (
                                  <div key={event.id} className="relative pl-6 md:pl-8 group">
                                      {/* Timeline Dot */}
                                      <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-white border-4 border-amber-500 group-hover:scale-125 transition-transform shadow-sm" />
                                      
                                      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-4 justify-between">
                                          <div className="space-y-2 flex-1">
                                              <div className="flex items-center gap-2 mb-1">
                                                  <Badge variant="outline" className="text-xs bg-slate-50 text-slate-600 font-normal">
                                                      {event.activity_type}
                                                  </Badge>
                                                  {event.coordinator && (
                                                      <span className="text-xs text-slate-400 flex items-center">
                                                          <UserIcon className="h-3 w-3 mr-1" />
                                                          PJ: {event.coordinator}
                                                      </span>
                                                  )}
                                              </div>
                                              <h4 className="font-bold text-lg text-slate-900 leading-tight">
                                                  {event.title}
                                              </h4>
                                              {event.description && (
                                                  <p className="text-slate-600 text-sm">{event.description}</p>
                                              )}
                                              {event.location && (
                                                  <div className="flex items-center text-sm text-slate-500 pt-1">
                                                      <MapPin className="h-3.5 w-3.5 mr-1.5 text-slate-400" />
                                                      {event.location}
                                                  </div>
                                              )}
                                          </div>
                                          
                                          <div className="flex md:flex-col items-center md:items-end md:justify-center gap-2 md:gap-1 text-right min-w-[120px] border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-4 mt-2 md:mt-0">
                                              <div className="text-amber-600 font-bold font-mono text-lg flex items-center">
                                                  <Clock className="h-4 w-4 mr-2 md:hidden" />
                                                  {new Date(event.start_time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                              </div>
                                              {event.end_time && (
                                                  <div className="text-slate-400 text-xs font-mono">
                                                      - {new Date(event.end_time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                                  </div>
                                              )}
                                              
                                              {/* Actions - Visible on hover or always on mobile */}
                                              <div className="flex gap-1 mt-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-amber-600" onClick={() => handleOpenEdit(event)}>
                                                      <Pencil className="h-4 w-4" />
                                                  </Button>
                                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-red-600" onClick={() => handleDelete(event.id)}>
                                                      <Trash2 className="h-4 w-4" />
                                                  </Button>
                                              </div>
                                          </div>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>
                  )
              })}
          </div>
      )}

      {/* Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-lg fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[9999] bg-white gap-4 shadow-xl border p-6 w-full rounded-xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
                <DialogTitle className="font-serif text-xl border-b pb-4 mb-4">
                    {editingItem ? "Edit Jadwal" : "Tambah Jadwal Baru"}
                </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="start_time">Waktu Mulai</Label>
                        <Input 
                            id="start_time" 
                            type="datetime-local"
                            value={formData.start_time} 
                            onChange={(e) => setFormData({...formData, start_time: e.target.value})}
                            required
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="end_time">Waktu Selesai (Opsional)</Label>
                        <Input 
                            id="end_time" 
                            type="datetime-local"
                            value={formData.end_time} 
                            onChange={(e) => setFormData({...formData, end_time: e.target.value})}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="title">Nama Kegiatan</Label>
                    <Input 
                        id="title" 
                        value={formData.title} 
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        placeholder="Contoh: Briefing Peserta" 
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="type">Jenis Kegiatan</Label>
                    <Select 
                        value={formData.activity_type} 
                        onValueChange={(val) => setFormData({...formData, activity_type: val})}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Pilih jenis" />
                        </SelectTrigger>
                        <SelectContent className="bg-white z-[10000]">
                            {ACTIVITY_TYPES.map(t => (
                                <SelectItem key={t} value={t}>{t}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Lokasi</Label>
                    <Input 
                        id="location" 
                        value={formData.location} 
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        placeholder="Contoh: Auditorium Lt. 6" 
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="coordinator">Penanggung Jawab (PJ)</Label>
                    <Input 
                        id="coordinator" 
                        value={formData.coordinator} 
                        onChange={(e) => setFormData({...formData, coordinator: e.target.value})}
                        placeholder="Nama PJ" 
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Detail / Keterangan</Label>
                    <Textarea 
                        id="description" 
                        value={formData.description} 
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        placeholder="Catatan tambahan..." 
                        rows={3}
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
