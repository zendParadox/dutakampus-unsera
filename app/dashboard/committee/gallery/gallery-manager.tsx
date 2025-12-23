"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import HofClient from "./hof-client";
import GalleryListClient from "./gallery-list-client";
import { Image as ImageIcon, Crown } from "lucide-react";

export default function GalleryManager({ winners, photos }: { winners: any[], photos: any[] }) {
  const [activeTab, setActiveTab] = useState<"hof" | "gallery">("hof");

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
           <div>
               <h1 className="font-serif text-3xl font-bold text-slate-900">Media & Gallery Manager</h1>
               <p className="text-slate-500 mt-1">Kelola data Hall of Fame dan dokumentasi kegiatan.</p>
           </div>
           
           <div className="bg-slate-100 p-1 rounded-lg inline-flex">
               <button
                  onClick={() => setActiveTab("hof")}
                  className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                      activeTab === "hof" 
                        ? "bg-white text-slate-900 shadow-sm" 
                        : "text-slate-500 hover:text-slate-900"
                  )}
               >
                   <Crown className="h-4 w-4" />
                   Hall of Fame
               </button>
               <button
                  onClick={() => setActiveTab("gallery")}
                  className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                      activeTab === "gallery" 
                        ? "bg-white text-slate-900 shadow-sm" 
                        : "text-slate-500 hover:text-slate-900"
                  )}
               >
                   <ImageIcon className="h-4 w-4" />
                   Dokumentasi
               </button>
           </div>
       </div>

       {activeTab === "hof" ? (
           <HofClient initialWinners={winners} />
       ) : (
           <GalleryListClient initialPhotos={photos} />
       )}
    </div>
  )
}
