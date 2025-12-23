"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { submitScore } from "@/app/_lib/committee-actions";
import { Loader2, CheckCircle2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Criterion = {
  id: number;
  name: string;
  max_score: number;
};

type Props = {
  candidateId: number;
  criteria: Criterion[];
};

export function ScoringForm({ candidateId, criteria }: Props) {
  const [scores, setScores] = useState<{ [key: number]: number }>({});
  const [notes, setNotes] = useState<{ [key: number]: string }>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleScoreChange = (id: number, val: string) => {
    // Clamp value between 0 and max_score ?? Or just trust input min/max
    setScores(prev => ({ ...prev, [id]: Number(val) }));
  };

  const handleNoteChange = (id: number, val: string) => {
      setNotes(prev => ({ ...prev, [id]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (criteria.some(c => scores[c.id] === undefined || scores[c.id] === null)) {
        alert("Mohon isi semua nilai kriteria.");
        return;
    }

    setLoading(true);
    try {
        const payload = criteria.map(c => ({
            criteriaId: c.id,
            scoreValue: scores[c.id],
            notes: notes[c.id] || ""
        }));
        
        await submitScore(candidateId, payload);
        setSubmitted(true);
    } catch (err: any) {
        alert(err.message);
    } finally {
        setLoading(false);
    }
  };

  if (submitted) {
      return (
          <Card className="bg-emerald-50 border-emerald-200 shadow-sm animate-in fade-in zoom-in-95 duration-300">
              <CardContent className="py-8 text-center text-emerald-800 flex flex-col items-center gap-3">
                  <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-serif font-bold text-xl">Penilaian Tersimpan!</p>
                    <p className="text-emerald-600 text-sm mt-1">Terima kasih atas penilaian Anda.</p>
                  </div>
              </CardContent>
          </Card>
      )
  }

  return (
    <div className="space-y-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {criteria.map((criterion) => (
            <div key={criterion.id} className="grid md:grid-cols-12 gap-4 border-b border-slate-100 pb-6 last:border-0 items-start">
               <div className="md:col-span-4">
                   <label className="font-serif font-bold text-slate-900 block mb-1 text-base">
                       {criterion.name}
                   </label>
                   <Badge variant="outline" className="bg-slate-50 text-slate-500 border-slate-200 font-normal text-xs">
                      Maksimal: {criterion.max_score} Poin
                   </Badge>
               </div>
               <div className="md:col-span-8 flex flex-col gap-3">
                   <div className="relative">
                       <Input 
                            type="number" 
                            min={0} 
                            max={criterion.max_score} 
                            placeholder="0"
                            className="pl-10 h-10 border-slate-200 focus-visible:ring-amber-500 font-medium text-lg"
                            onChange={(e) => handleScoreChange(criterion.id, e.target.value)}
                            required
                       />
                       <Star className="absolute left-3 top-2.5 h-5 w-5 text-amber-400 opacity-50" />
                   </div>
                   <Textarea 
                        placeholder="Tambahkan catatan (opsional)..." 
                        rows={2}
                        className="resize-none text-sm border-slate-200 focus-visible:ring-amber-500 min-h-[60px]"
                        onChange={(e) => handleNoteChange(criterion.id, e.target.value)}
                   />
               </div>
            </div>
          ))}
          <Button 
            type="submit" 
            className="w-full bg-slate-900 hover:bg-slate-800 text-white h-11 shadow-lg shadow-slate-900/10 transition-all hover:scale-[1.01]" 
            disabled={loading}
          >
            {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : "Simpan Penilaian"}
          </Button>
        </form>
    </div>
  );
}
