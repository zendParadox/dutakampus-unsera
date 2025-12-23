import { NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-do-not-use-in-production'

export interface JWTPayload {
    userId: string
    email: string
    role: string
    name: string
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12)
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword)
}

// Generate JWT token
export function generateToken(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

// Verify JWT token
export function verifyToken(token: string): JWTPayload | null {
    try {
        return jwt.verify(token, JWT_SECRET) as JWTPayload
    } catch {
        return null
    }
}

// API Response helpers
export function successResponse<T>(data: T, message?: string, status = 200) {
    return NextResponse.json(
        {
            success: true,
            message: message || 'Success',
            data,
        },
        { status }
    )
}

export function errorResponse(message: string, status = 400) {
    return NextResponse.json(
        {
            success: false,
            message,
            data: null,
        },
        { status }
    )
}

// Extract token from Authorization header
export function getTokenFromHeader(request: Request): string | null {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null
    }
    return authHeader.substring(7)
}

// Auth middleware helper
export async function authenticateRequest(request: Request): Promise<JWTPayload | null> {
    const token = getTokenFromHeader(request)
    if (!token) return null
    return verifyToken(token)
}

// Role check helper
export function hasRole(user: JWTPayload, allowedRoles: string[]): boolean {
    return allowedRoles.includes(user.role)
}
