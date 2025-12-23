"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogOut, LayoutDashboard, Menu, X } from "lucide-react";

type Props = {
  user: any;
  dashboardLink: string;
};

export default function NavbarClient({ user, dashboardLink }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLinks = ({ mobile = false }) => (
    <>
      <Link
        href="/"
        className={`text-sm font-medium transition-colors hover:text-amber-600 ${mobile ? 'text-lg py-2 border-b border-slate-100' : 'text-slate-600'}`}
        onClick={() => mobile && setIsMobileMenuOpen(false)}
      >
        Beranda
      </Link>
      <Link
        href="/hall-of-fame"
        className={`text-sm font-medium transition-colors hover:text-amber-600 ${mobile ? 'text-lg py-2 border-b border-slate-100' : 'text-slate-600'}`}
        onClick={() => mobile && setIsMobileMenuOpen(false)}
      >
        Hall of Fame
      </Link>
      <Link
        href="/announcements"
        className={`text-sm font-medium transition-colors hover:text-amber-600 ${mobile ? 'text-lg py-2 border-b border-slate-100' : 'text-slate-600'}`}
        onClick={() => mobile && setIsMobileMenuOpen(false)}
      >
        Pengumuman
      </Link>
      <Link
        href="/gallery"
        className={`text-sm font-medium transition-colors hover:text-amber-600 ${mobile ? 'text-lg py-2 border-b border-slate-100' : 'text-slate-600'}`}
        onClick={() => mobile && setIsMobileMenuOpen(false)}
      >
        Galeri
      </Link>
    </>
  );

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-xl font-bold tracking-tight text-slate-900">
            Duta Kampus UNSERA
          </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden items-center gap-6 md:flex">
          <NavLinks />
        </div>

        {/* Auth Buttons (Desktop & Mobile trigger) */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4">
               {user ? (
                <div className="flex items-center gap-3">
                   <Link href={dashboardLink}>
                       <Button className="bg-amber-600 text-white hover:bg-amber-700 shadow-sm shadow-amber-200">
                          <LayoutDashboard className="h-4 w-4 mr-2" />
                          Dashboard
                       </Button>
                   </Link>
                    <form action="/auth/signout" method="post">
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 hover:bg-red-50" title="Keluar">
                            <LogOut className="h-5 w-5" />
                        </Button>
                    </form>
                </div>
              ) : (
                 <>
                    <Link href="/login">
                        <Button variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-50">
                        Masuk
                        </Button>
                    </Link>
                    <Link href="/register">
                        <Button className="bg-amber-600 text-white hover:bg-amber-700">
                        Daftar Sekarang
                        </Button>
                    </Link>
                 </>
              )}
          </div>

          {/* Mobile Menu Trigger */}
          <Button variant="ghost" size="icon" className="md:hidden text-slate-700" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full left-0 px-4 py-6 flex flex-col gap-4 shadow-xl h-[calc(100vh-64px)] overflow-y-auto">
              <NavLinks mobile />
              
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
                 {user ? (
                    <>
                       <Link href={dashboardLink} onClick={() => setIsMobileMenuOpen(false)}>
                           <Button className="w-full bg-amber-600 text-white hover:bg-amber-700">
                              <LayoutDashboard className="h-4 w-4 mr-2" />
                              Dashboard
                           </Button>
                       </Link>
                        <form action="/auth/signout" method="post" className="w-full">
                            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300">
                                <LogOut className="h-4 w-4 mr-2" />
                                Keluar
                            </Button>
                        </form>
                    </>
                  ) : (
                     <>
                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button variant="outline" className="w-full border-amber-600 text-amber-600 hover:bg-amber-50">
                            Masuk
                            </Button>
                        </Link>
                        <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                            <Button className="w-full bg-amber-600 text-white hover:bg-amber-700">
                            Daftar Sekarang
                            </Button>
                        </Link>
                     </>
                  )}
              </div>
          </div>
      )}
    </nav>
  );
}
