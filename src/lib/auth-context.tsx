'use client'

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import api, { User, Role } from '@/lib/api'

interface AuthContextType {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    login: (email: string, password: string) => Promise<boolean>
    logout: () => void
    hasRole: (roles: Role[]) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token')
            if (token) {
                const response = await api.getMe()
                if (response.success && response.data) {
                    setUser(response.data as unknown as User)
                } else {
                    api.clearToken()
                }
            }
            setIsLoading(false)
        }
        checkAuth()
    }, [])

    const login = useCallback(async (email: string, password: string) => {
        const response = await api.login(email, password)
        if (response.success && response.data) {
            api.setToken(response.data.token)
            setUser(response.data.user)
            return true
        }
        return false
    }, [])

    const logout = useCallback(() => {
        api.clearToken()
        setUser(null)
    }, [])

    const hasRole = useCallback((roles: Role[]) => {
        if (!user) return false
        if (roles.includes('KETUA') || roles.includes('WAKIL')) {
            return ['KETUA', 'WAKIL'].includes(user.role)
        }
        return roles.includes(user.role)
    }, [user])

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                isAuthenticated: !!user,
                login,
                logout,
                hasRole,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
