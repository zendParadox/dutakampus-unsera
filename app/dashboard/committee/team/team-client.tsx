"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TeamMember, updateMemberDivision, resetMemberPassword } from "@/app/_lib/team-actions";
import { Loader2, ShieldCheck, KeyRound, UserCog } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DIVISIONS = ["Acara", "Humas", "PDD", "Logistik", "Sekretaris"];

type Props = {
  members: TeamMember[];
  currentUserRole: string;
};

export default function TeamClient({ members, currentUserRole }: Props) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [targetUser, setTargetUser] = useState<TeamMember | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [isResetting, setIsResetting] = useState(false);

  const isLeader = currentUserRole === "Leader" || currentUserRole === "SuperAdmin";

  const handleDivisionChange = async (userId: string, newDivision: string) => {
    setLoadingId(userId);
    try {
        await updateMemberDivision(userId, newDivision);
        router.refresh(); 
    } catch (e: any) {
        alert("Gagal update divisi: " + e.message);
    } finally {
        setLoadingId(null);
    }
  };

  const getInitials = (name: string) => {
      return name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
  };

  const handleOpenReset = (member: TeamMember) => {
      setTargetUser(member);
      setNewPassword("");
      setResetModalOpen(true);
  };

  const submitResetPassword = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!targetUser || newPassword.length < 6) {
          alert("Password minimal 6 karakter");
          return;
      }

      setIsResetting(true);
      try {
          await resetMemberPassword(targetUser.id, newPassword);
          alert(`Sukses! Password untuk ${targetUser.full_name} telah diubah.`);
          setResetModalOpen(false);
      } catch (e: any) {
          alert("Error: " + e.message);
      } finally {
          setIsResetting(false);
      }
  };

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
         <div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">Manajemen Tim</h1>
            <p className="text-slate-500 mt-1">Daftar anggota panitia dan pembagian divisi.</p>
         </div>
         {isLeader && (
             <div className="bg-amber-50 text-amber-800 px-4 py-2 rounded-lg text-sm border border-amber-200 flex items-center shadow-sm">
                 <ShieldCheck className="h-4 w-4 mr-2" />
                 Mode Leader Aktif
             </div>
         )}
      </div>

      <Card className="border-slate-200 shadow-sm overflow-hidden">
        <CardContent className="p-0 overflow-x-auto">
            <Table className="min-w-[700px]">
                <TableHeader>
                    <TableRow className="bg-slate-50/50">
                        <TableHead className="pl-6 w-[60px]"></TableHead>
                        <TableHead className="font-medium text-slate-500">Nama Anggota</TableHead>
                        <TableHead className="font-medium text-slate-500">Email</TableHead>
                        <TableHead className="font-medium text-slate-500">Role</TableHead>
                        <TableHead className="font-medium text-slate-500 w-[200px]">Divisi</TableHead>
                        {isLeader && <TableHead className="font-medium text-slate-500 w-[50px]">Aksi</TableHead>}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {members.map((member) => (
                        <TableRow key={member.id} className="hover:bg-slate-50 transition-colors">
                            <TableCell className="pl-6">
                                <Avatar className="h-9 w-9 border border-slate-200">
                                    <AvatarImage src={member.avatar_url} />
                                    <AvatarFallback className="bg-slate-100 text-slate-600 font-medium text-xs">
                                        {getInitials(member.full_name)}
                                    </AvatarFallback>
                                </Avatar>
                            </TableCell>
                            <TableCell className="font-semibold text-slate-900">
                                {member.full_name}
                            </TableCell>
                            <TableCell className="text-slate-500">
                                {member.email}
                            </TableCell>
                            <TableCell>
                                <Badge variant="outline" className={
                                    member.role === 'Leader' 
                                    ? "bg-purple-50 text-purple-700 border-purple-200" 
                                    : "bg-slate-100 text-slate-600 border-slate-200"
                                }>
                                    {member.role}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                {isLeader && member.role !== 'Leader' && member.role !== 'SuperAdmin' ? (
                                    <div className="flex items-center gap-2">
                                        <Select 
                                            value={member.division || ""} 
                                            onValueChange={(val) => handleDivisionChange(member.id, val)}
                                            disabled={loadingId === member.id}
                                        >
                                            <SelectTrigger className="h-8 text-xs bg-white border-slate-300 focus:ring-amber-500">
                                                <SelectValue placeholder="Pilih Divisi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {DIVISIONS.map(div => (
                                                    <SelectItem key={div} value={div}>{div}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {loadingId === member.id && <Loader2 className="h-3 w-3 animate-spin text-slate-400" />}
                                    </div>
                                ) : (
                                    <Badge variant="secondary" className="font-normal bg-slate-50 text-slate-700 border border-slate-200">
                                        {member.division || "-"}
                                    </Badge>
                                )}
                            </TableCell>
                            {isLeader && (
                                <TableCell>
                                    <Button 
                                        variant="ghost" 
                                        size="icon" 
                                        className="h-8 w-8 text-slate-400 hover:text-amber-600"
                                        title="Reset Password"
                                        onClick={() => handleOpenReset(member)}
                                    >
                                        <KeyRound className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            )}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
      </Card>

      {/* Reset Password Dialog */}
      <Dialog open={resetModalOpen} onOpenChange={setResetModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-white gap-0 p-0 overflow-hidden rounded-2xl border-slate-200 shadow-2xl">
            <div className="bg-slate-50 border-b border-slate-100 p-6 flex flex-col items-center justify-center text-center space-y-2">
                <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center mb-2">
                    <KeyRound className="h-6 w-6 text-amber-600" />
                </div>
                <DialogTitle className="font-serif text-xl text-slate-900">Reset Password Anggota</DialogTitle>
                <DialogDescription className="text-slate-500 max-w-xs mx-auto">
                    Anda akan mengubah password akses untuk akun <strong>{targetUser?.full_name}</strong>.
                </DialogDescription>
            </div>
            
            <form onSubmit={submitResetPassword} className="p-6 space-y-4">
                <div className="bg-amber-50 text-amber-800 text-xs p-3 rounded-lg border border-amber-200 flex gap-2 items-start">
                    <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                    <p>Password baru akan langsung aktif. Pastikan Anda memberitahukan password ini kepada anggota terkait secara aman.</p>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="newpass" className="text-slate-700 font-medium">Password Baru</Label>
                    <Input 
                        id="newpass" 
                        type="text"
                        className="bg-slate-50 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                        placeholder="Contoh: Panitia2025!"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        minLength={6}
                    />
                    <p className="text-[11px] text-slate-400 text-right">Minimal 6 karakter, disarankan kombinasi angka.</p>
                </div>

                <DialogFooter className="pt-2 gap-2 sm:gap-0">
                    <Button type="button" variant="ghost" className="text-slate-500 hover:text-slate-700" onClick={() => setResetModalOpen(false)}>Batal</Button>
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/10" disabled={isResetting}>
                        {isResetting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Simpan Password Baru"}
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
