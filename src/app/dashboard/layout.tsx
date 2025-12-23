'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import {
    SidebarProvider,
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarTrigger,
    SidebarInset,
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    Crown,
    LayoutDashboard,
    Trophy,
    FileText,
    BarChart3,
    Newspaper,
    Image,
    Calendar,
    Package,
    LogOut,
    ChevronUp,
    Bell,
} from 'lucide-react'
import Link from 'next/link'
import { Role } from '@/lib/api'

// Menu items based on role
const getMenuItems = (role: Role) => {
    const baseItems = [
        { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['all'] },
    ]

    const roleSpecificItems = [
        { title: 'Scoring', href: '/dashboard/scoring', icon: Trophy, roles: ['KETUA', 'WAKIL', 'JURI', 'SEKRETARIS'] },
        { title: 'Leaderboard', href: '/dashboard/leaderboard', icon: Trophy, roles: ['all'] },
        { title: 'Dokumen', href: '/dashboard/documents', icon: FileText, roles: ['KETUA', 'WAKIL', 'SEKRETARIS', 'PANITIA'] },
        { title: 'Monitoring', href: '/dashboard/monitoring', icon: BarChart3, roles: ['KETUA', 'WAKIL', 'SEKRETARIS'] },
        { title: 'Berita', href: '/dashboard/news', icon: Newspaper, roles: ['KETUA', 'WAKIL', 'HUMAS'] },
        { title: 'Galeri', href: '/dashboard/gallery', icon: Image, roles: ['KETUA', 'WAKIL', 'PDD'] },
        { title: 'Jadwal', href: '/dashboard/schedule', icon: Calendar, roles: ['KETUA', 'WAKIL', 'ACARA'] },
        { title: 'Inventaris', href: '/dashboard/inventory', icon: Package, roles: ['KETUA', 'WAKIL', 'ALAT'] },
    ]

    const filtered = [...baseItems, ...roleSpecificItems].filter(item => {
        if (item.roles.includes('all')) return true
        if (['KETUA', 'WAKIL'].includes(role)) return true
        return item.roles.includes(role)
    })

    return filtered
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, isLoading, isAuthenticated, logout } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login')
        }
    }, [isLoading, isAuthenticated, router])

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center gradient-hero">
                <div className="text-center">
                    <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center mx-auto mb-4 animate-pulse-gold">
                        <Crown className="w-8 h-8 text-[#1a365d]" />
                    </div>
                    <p className="text-white">Memuat...</p>
                </div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return null
    }

    const menuItems = getMenuItems(user?.role || 'PANITIA')

    const handleLogout = () => {
        logout()
        router.push('/')
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
                <Sidebar>
                    <SidebarHeader className="border-b">
                        <div className="flex items-center gap-2 px-2 py-4">
                            <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
                                <Crown className="w-6 h-6 text-[#1a365d]" />
                            </div>
                            <div>
                                <h2 className="font-semibold">Duta Kampus</h2>
                                <p className="text-xs text-muted-foreground">Dashboard Panitia</p>
                            </div>
                        </div>
                    </SidebarHeader>

                    <SidebarContent>
                        <SidebarGroup>
                            <SidebarGroupLabel>Menu</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {menuItems.map((item) => (
                                        <SidebarMenuItem key={item.href}>
                                            <SidebarMenuButton asChild>
                                                <Link href={item.href}>
                                                    <item.icon className="w-4 h-4" />
                                                    <span>{item.title}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>

                    <SidebarFooter className="border-t">
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <SidebarMenuButton>
                                            <Avatar className="w-6 h-6">
                                                <AvatarFallback className="bg-[#1a365d] text-white text-xs">
                                                    {user?.name?.charAt(0).toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 text-left">
                                                <p className="text-sm font-medium truncate">{user?.name}</p>
                                                <p className="text-xs text-muted-foreground">{user?.role}</p>
                                            </div>
                                            <ChevronUp className="w-4 h-4" />
                                        </SidebarMenuButton>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent side="top" className="w-56">
                                        <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem onClick={handleLogout}>
                                            <LogOut className="w-4 h-4 mr-2" />
                                            Logout
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>

                <SidebarInset>
                    {/* Top header */}
                    <header className="flex h-14 items-center gap-4 border-b bg-background px-6">
                        <SidebarTrigger />
                        <Separator orientation="vertical" className="h-6" />
                        <div className="flex-1" />
                        <Button variant="ghost" size="icon">
                            <Bell className="w-5 h-5" />
                        </Button>
                    </header>

                    {/* Main content */}
                    <main className="flex-1 p-6 bg-muted/30">
                        {children}
                    </main>
                </SidebarInset>
            </div>
        </SidebarProvider>
    )
}
