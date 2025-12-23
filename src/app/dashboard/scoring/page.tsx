'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Trophy, Settings, Save, Users, Star, ChevronRight } from 'lucide-react'
import { toast } from 'sonner'

// Sample data
const sampleParticipants = [
    { id: '1', name: 'Ahmad Fauzi', nim: '21001', jurusan: 'Teknik Informatika', pembekalanScore: 85, grandFinalScore: null },
    { id: '2', name: 'Siti Nurhaliza', nim: '21002', jurusan: 'Manajemen', pembekalanScore: 90, grandFinalScore: null },
    { id: '3', name: 'Budi Santoso', nim: '21003', jurusan: 'Akuntansi', pembekalanScore: 78, grandFinalScore: null },
    { id: '4', name: 'Dewi Lestari', nim: '21004', jurusan: 'Hukum', pembekalanScore: 88, grandFinalScore: null },
    { id: '5', name: 'Rudi Hermawan', nim: '21005', jurusan: 'Psikologi', pembekalanScore: 82, grandFinalScore: null },
]

const scoreCategories = [
    'Wawancara',
    'Talent',
    'Penampilan',
    'Public Speaking',
    'Kepribadian',
]

export default function ScoringPage() {
    const { user } = useAuth()
    const [pembekalanPct, setPembekalanPct] = useState(40)
    const [grandFinalPct, setGrandFinalPct] = useState(60)
    const [selectedParticipant, setSelectedParticipant] = useState<typeof sampleParticipants[0] | null>(null)
    const [scoreDialogOpen, setScoreDialogOpen] = useState(false)
    const [currentStage, setCurrentStage] = useState<'PEMBEKALAN' | 'GRAND_FINAL'>('GRAND_FINAL')
    const [scores, setScores] = useState<Record<string, number>>({})
    const [notes, setNotes] = useState('')

    const isKetuaWakil = user?.role === 'KETUA' || user?.role === 'WAKIL'
    const isJuri = user?.role === 'JURI' || isKetuaWakil

    const handleSaveConfig = () => {
        if (pembekalanPct + grandFinalPct !== 100) {
            toast.error('Total persentase harus 100%')
            return
        }
        toast.success('Konfigurasi scoring berhasil disimpan')
    }

    const handleOpenScoreDialog = (participant: typeof sampleParticipants[0]) => {
        setSelectedParticipant(participant)
        setScores({})
        setNotes('')
        setScoreDialogOpen(true)
    }

    const handleSubmitScore = () => {
        const hasAllScores = scoreCategories.every(cat => scores[cat] !== undefined)
        if (!hasAllScores) {
            toast.error('Lengkapi semua kategori penilaian')
            return
        }

        const avg = Object.values(scores).reduce((a, b) => a + b, 0) / scoreCategories.length
        toast.success(`Nilai berhasil disimpan. Rata-rata: ${avg.toFixed(1)}`)
        setScoreDialogOpen(false)
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Penilaian Grand Final</h1>
                <p className="text-muted-foreground">
                    Input nilai peserta pada tahap Grand Final
                </p>
            </div>

            {/* Scoring Config - Only for Ketua/Wakil */}
            {isKetuaWakil && (
                <Card className="border-[#D4AF37]/30">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Settings className="w-5 h-5 text-[#D4AF37]" />
                            Konfigurasi Persentase Scoring
                        </CardTitle>
                        <CardDescription>
                            Atur bobot persentase untuk masing-masing tahap penilaian
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="pembekalan">Nilai Pembekalan (%)</Label>
                                <Input
                                    id="pembekalan"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={pembekalanPct}
                                    onChange={(e) => setPembekalanPct(Number(e.target.value))}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="grandfinal">Nilai Grand Final (%)</Label>
                                <Input
                                    id="grandfinal"
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={grandFinalPct}
                                    onChange={(e) => setGrandFinalPct(Number(e.target.value))}
                                />
                            </div>
                            <div className="flex items-end">
                                <Button onClick={handleSaveConfig} className="bg-[#1a365d] hover:bg-[#2c5282]">
                                    <Save className="w-4 h-4 mr-2" />
                                    Simpan Konfigurasi
                                </Button>
                            </div>
                        </div>
                        <div className="mt-4 p-4 bg-muted rounded-lg">
                            <p className="text-sm">
                                <strong>Formula:</strong> Total = (Pembekalan × {pembekalanPct}%) + (Grand Final × {grandFinalPct}%)
                            </p>
                            {pembekalanPct + grandFinalPct !== 100 && (
                                <p className="text-sm text-destructive mt-1">
                                    ⚠️ Total persentase harus 100% (saat ini: {pembekalanPct + grandFinalPct}%)
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Scoring Interface */}
            {isJuri && (
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Trophy className="w-5 h-5 text-[#D4AF37]" />
                            Input Nilai Peserta
                        </CardTitle>
                        <CardDescription>
                            Pilih peserta untuk memberikan penilaian
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="GRAND_FINAL" onValueChange={(v) => setCurrentStage(v as 'PEMBEKALAN' | 'GRAND_FINAL')}>
                            <TabsList className="mb-4">
                                <TabsTrigger value="PEMBEKALAN">Pembekalan</TabsTrigger>
                                <TabsTrigger value="GRAND_FINAL">Grand Final</TabsTrigger>
                            </TabsList>

                            <TabsContent value="PEMBEKALAN">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Nama</TableHead>
                                            <TableHead>NIM</TableHead>
                                            <TableHead>Jurusan</TableHead>
                                            <TableHead>Nilai</TableHead>
                                            <TableHead>Aksi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sampleParticipants.map((p) => (
                                            <TableRow key={p.id}>
                                                <TableCell className="font-medium">{p.name}</TableCell>
                                                <TableCell>{p.nim}</TableCell>
                                                <TableCell>{p.jurusan}</TableCell>
                                                <TableCell>
                                                    {p.pembekalanScore ? (
                                                        <Badge className="bg-green-500">{p.pembekalanScore}</Badge>
                                                    ) : (
                                                        <Badge variant="outline">Belum dinilai</Badge>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Button size="sm" variant="outline" onClick={() => handleOpenScoreDialog(p)}>
                                                        Nilai
                                                        <ChevronRight className="w-4 h-4 ml-1" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TabsContent>

                            <TabsContent value="GRAND_FINAL">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Nama</TableHead>
                                            <TableHead>NIM</TableHead>
                                            <TableHead>Jurusan</TableHead>
                                            <TableHead>Nilai</TableHead>
                                            <TableHead>Aksi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {sampleParticipants.map((p) => (
                                            <TableRow key={p.id}>
                                                <TableCell className="font-medium">{p.name}</TableCell>
                                                <TableCell>{p.nim}</TableCell>
                                                <TableCell>{p.jurusan}</TableCell>
                                                <TableCell>
                                                    {p.grandFinalScore ? (
                                                        <Badge className="bg-green-500">{p.grandFinalScore}</Badge>
                                                    ) : (
                                                        <Badge variant="outline">Belum dinilai</Badge>
                                                    )}
                                                </TableCell>
                                                <TableCell>
                                                    <Button size="sm" variant="outline" onClick={() => handleOpenScoreDialog(p)}>
                                                        Nilai
                                                        <ChevronRight className="w-4 h-4 ml-1" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            )}

            {/* Score Input Dialog */}
            <Dialog open={scoreDialogOpen} onOpenChange={setScoreDialogOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-[#D4AF37]" />
                            Penilaian {currentStage === 'PEMBEKALAN' ? 'Pembekalan' : 'Grand Final'}
                        </DialogTitle>
                        <DialogDescription>
                            {selectedParticipant?.name} - {selectedParticipant?.nim}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        {scoreCategories.map((category) => (
                            <div key={category} className="grid grid-cols-3 items-center gap-4">
                                <Label>{category}</Label>
                                <Input
                                    type="number"
                                    min="0"
                                    max="100"
                                    placeholder="0-100"
                                    value={scores[category] || ''}
                                    onChange={(e) => setScores({ ...scores, [category]: Number(e.target.value) })}
                                    className="col-span-2"
                                />
                            </div>
                        ))}

                        <div className="space-y-2">
                            <Label>Catatan (Opsional)</Label>
                            <Textarea
                                placeholder="Catatan tambahan untuk peserta..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </div>

                        {Object.keys(scores).length === scoreCategories.length && (
                            <div className="p-4 bg-muted rounded-lg">
                                <p className="text-sm font-medium">
                                    Rata-rata: {(Object.values(scores).reduce((a, b) => a + b, 0) / scoreCategories.length).toFixed(1)}
                                </p>
                            </div>
                        )}

                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setScoreDialogOpen(false)}>
                                Batal
                            </Button>
                            <Button onClick={handleSubmitScore} className="bg-[#1a365d] hover:bg-[#2c5282]">
                                Simpan Nilai
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Notes for non-juri */}
            {!isJuri && (
                <Card>
                    <CardContent className="p-8 text-center">
                        <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">Akses Terbatas</h3>
                        <p className="text-muted-foreground">
                            Halaman ini hanya dapat diakses oleh Juri, Ketua, atau Wakil.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
