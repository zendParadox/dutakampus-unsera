"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  LayoutDashboard, User, LogOut, Settings, Users, ClipboardList, 
  Trophy, Shield, FolderOpen, Megaphone, Image as ImageIcon, 
  CalendarClock, PackageSearch, Menu, X
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  children: React.ReactNode;
  user: any;
  userRole: string | null;
  userDivision: string | null;
};

export default function DashboardLayoutClient({ children, user, userRole, userDivision }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isSuperAdmin = userRole === 'SuperAdmin';
  // Leader sees everything, SuperAdmin sees everything
  const isLeader = userRole === 'Leader' || isSuperAdmin; 
  const isCommittee = userRole === 'Committee' || isLeader;

  // Helper to check division access
  const hasAccess = (allowedDivisions: string[]) => {
      if (isLeader) return true; // Leader access all
      if (!userDivision) return false; // No division assigned yet
      return allowedDivisions.includes(userDivision);
  };

  const NavContent = () => (
    <>
       <div className="h-16 flex items-center px-6 border-b border-slate-800 shrink-0">
          <Link href="/" className="font-serif text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span className="text-amber-500">✨</span>
            Duta Kampus
          </Link>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
          {/* Super Admin Menu */}
          {isSuperAdmin && (
             <div className="mb-6">
                <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Super Admin
                </p>
                <Link href="/dashboard/superadmin" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-red-400 hover:bg-slate-800/50">
                    <Shield className="mr-3 h-5 w-5" />
                    Console
                  </Button>
                </Link>
             </div>
          )}

          {/* Candidate Menu - Hide if Committee or SuperAdmin */}
          {!isCommittee && (
            <>
              <Link href="/dashboard/candidate" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <LayoutDashboard className="mr-3 h-5 w-5" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/dashboard/candidate/profile" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <User className="mr-3 h-5 w-5" />
                  Biodata & Berkas
                </Button>
              </Link>
            </>
          )}

          {/* Committee Menu */}
          {isCommittee && (
             <>
              <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-4">Core Management</p>
              <Link href="/dashboard/committee" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <LayoutDashboard className="mr-3 h-5 w-5" />
                  Dashboard
                </Button>
              </Link>
              <Link href="/dashboard/committee/candidates" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <Users className="mr-3 h-5 w-5" />
                  Data Kandidat
                </Button>
              </Link>
              <Link href="/dashboard/committee/recap" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <Trophy className="mr-3 h-5 w-5" />
                  Leaderboard
                </Button>
              </Link>
              <Link href="/dashboard/committee/phases" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <Trophy className="mr-3 h-5 w-5" />
                  Tahapan Seleksi
                </Button>
              </Link>
               <Link href="/dashboard/committee/scoring" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <ClipboardList className="mr-3 h-5 w-5" />
                  Penilaian
                </Button>
              </Link>
              {/* Team Management */}
              <Link href="/dashboard/committee/team" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                  <Users className="mr-3 h-5 w-5" />
                  Manajemen Tim
                </Button>
              </Link>

              {/* Division Modules */}
              <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">Modul Divisi</p>
              
              {hasAccess(['Sekretaris']) && (
                  <Link href="/dashboard/committee/documents" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                      <FolderOpen className="mr-3 h-5 w-5" />
                      Repo Dokumen
                    </Button>
                  </Link>
              )}

              {hasAccess(['Humas']) && (
                  <Link href="/dashboard/committee/news" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                      <Megaphone className="mr-3 h-5 w-5" />
                      News & Info
                    </Button>
                  </Link>
              )}

              {hasAccess(['PDD']) && (
                  <Link href="/dashboard/committee/gallery" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                      <ImageIcon className="mr-3 h-5 w-5" />
                      Gallery
                    </Button>
                  </Link>
              )}

              {hasAccess(['Acara']) && (
                  <Link href="/dashboard/committee/schedule" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                      <CalendarClock className="mr-3 h-5 w-5" />
                      Jadwal & Rundown
                    </Button>
                  </Link>
              )}

              {hasAccess(['Logistik', 'Perlengkapan']) && (
                  <Link href="/dashboard/committee/inventory" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
                      <PackageSearch className="mr-3 h-5 w-5" />
                      Logistik & Alat
                    </Button>
                  </Link>
              )}
            </>
          )}

          <div className="my-4 border-t border-slate-800 pt-4">
             <Button variant="ghost" className="w-full justify-start text-slate-400 hover:text-white hover:bg-slate-800">
               <Settings className="mr-3 h-5 w-5" />
               Pengaturan
             </Button>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 bg-slate-900 shrink-0">
          <div className="mb-4 px-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Login Sebagai</p>
              <p className="text-sm font-medium text-white truncate">{userRole || 'Guest'}</p>
          </div>
          <form action="/auth/signout" method="post">
            <Button variant="outline" className="w-full justify-start border-slate-700 bg-transparent text-slate-400 hover:bg-red-950/30 hover:text-red-400 hover:border-red-900 transition-colors">
              <LogOut className="mr-3 h-5 w-5" />
              Keluar
            </Button>
          </form>
        </div>
    </>
  );

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col shadow-xl overflow-y-auto">
        <NavContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
              <aside className="absolute inset-y-0 left-0 w-64 bg-slate-900 border-r border-slate-800 flex flex-col shadow-2xl animate-in slide-in-from-left duration-300">
                  <div className="absolute top-4 right-4 md:hidden">
                       <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white" onClick={() => setIsMobileMenuOpen(false)}>
                           <X className="h-6 w-6" />
                       </Button>
                  </div>
                  <NavContent />
              </aside>
          </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col">
        <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-4 md:px-10 sticky top-0 z-40">
           <div className="flex items-center gap-3">
               <Button variant="ghost" size="icon" className="md:hidden text-slate-700 -ml-2" onClick={() => setIsMobileMenuOpen(true)}>
                   <Menu className="h-6 w-6" />
               </Button>
               <span className="md:hidden font-serif font-bold text-slate-900 text-lg">Duta Kampus</span>
           </div>

           <div className="flex items-center gap-4 ml-auto">
             <div className="h-9 w-9 rounded-full bg-slate-950 flex items-center justify-center text-amber-500 font-bold border border-slate-800 shadow-sm">
               {user?.email?.charAt(0).toUpperCase() || 'U'}
             </div>
           </div>
        </header>

        <div className="p-4 md:p-10 max-w-6xl mx-auto w-full overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
