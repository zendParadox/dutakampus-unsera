'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Crown, ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { login } = useAuth()
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!email || !password) {
            toast.error('Email dan password harus diisi')
            return
        }

        setIsLoading(true)
        try {
            const success = await login(email, password)
            if (success) {
                toast.success('Login berhasil!')
                router.push('/dashboard')
            } else {
                toast.error('Email atau password salah')
            }
        } catch {
            toast.error('Terjadi kesalahan. Silakan coba lagi.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen gradient-hero flex items-center justify-center p-4 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-[#D4AF37]/20 animate-float" style={{ animationDelay: '0s' }} />
                <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-[#D4AF37]/10 animate-float" style={{ animationDelay: '1s' }} />
                <div className="absolute bottom-40 left-1/4 w-16 h-16 rounded-full bg-[#D4AF37]/15 animate-float" style={{ animationDelay: '2s' }} />
                <div className="absolute bottom-20 right-1/3 w-24 h-24 rounded-full bg-[#D4AF37]/20 animate-float" style={{ animationDelay: '0.5s' }} />
            </div>

            {/* Back button */}
            <Link
                href="/"
                className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors z-10"
            >
                <ArrowLeft className="w-5 h-5" />
                <span>Kembali</span>
            </Link>

            <Card className="w-full max-w-md relative z-10 shadow-2xl border-none">
                <CardHeader className="text-center pb-6">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-full gradient-gold flex items-center justify-center animate-pulse-gold">
                            <Crown className="w-8 h-8 text-[#1a365d]" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl">Login Panitia</CardTitle>
                    <CardDescription>
                        Masuk ke dashboard panitia Duta Kampus
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="email@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                        <Button
                            type="submit"
                            className="w-full bg-[#1a365d] hover:bg-[#2c5282]"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Memproses...
                                </>
                            ) : (
                                'Login'
                            )}
                        </Button>
                    </form>

                    {/* Demo credentials info */}
                    <div className="mt-6 p-4 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground text-center">
                            <strong>Demo Mode:</strong><br />
                            Gunakan kredensial yang telah didaftarkan oleh ketua panitia.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
