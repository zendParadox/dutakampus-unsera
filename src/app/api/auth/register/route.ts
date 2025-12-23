import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { hashPassword, generateToken, successResponse, errorResponse } from '@/lib/auth'

// POST /api/auth/register
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { email, password, name, role } = body

        // Validate required fields
        if (!email || !password || !name || !role) {
            return errorResponse('Email, password, name, and role are required', 400)
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return errorResponse('User with this email already exists', 409)
        }

        // Validate role
        const validRoles = ['KETUA', 'WAKIL', 'SEKRETARIS', 'HUMAS', 'PDD', 'ACARA', 'ALAT', 'PANITIA', 'JURI']
        if (!validRoles.includes(role)) {
            return errorResponse('Invalid role', 400)
        }

        // Hash password and create user
        const hashedPassword = await hashPassword(password)
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role,
            },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                createdAt: true,
            },
        })

        // Generate token
        const token = generateToken({
            userId: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        })

        return successResponse({ user, token }, 'User registered successfully', 201)
    } catch (error) {
        console.error('Registration error:', error)
        return errorResponse('Internal server error', 500)
    }
}
