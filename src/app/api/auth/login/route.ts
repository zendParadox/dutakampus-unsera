import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { verifyPassword, generateToken, successResponse, errorResponse } from '@/lib/auth'

// POST /api/auth/login
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { email, password } = body

        // Validate required fields
        if (!email || !password) {
            return errorResponse('Email and password are required', 400)
        }

        // Find user by email
        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user) {
            return errorResponse('Invalid email or password', 401)
        }

        // Verify password
        const isValidPassword = await verifyPassword(password, user.password)
        if (!isValidPassword) {
            return errorResponse('Invalid email or password', 401)
        }

        // Generate token
        const token = generateToken({
            userId: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        })

        // Return user data without password
        const userData = {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            createdAt: user.createdAt,
        }

        return successResponse({ user: userData, token }, 'Login successful')
    } catch (error) {
        console.error('Login error:', error)
        return errorResponse('Internal server error', 500)
    }
}
