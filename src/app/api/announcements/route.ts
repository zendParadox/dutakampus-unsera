import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/announcements - Get all active announcements
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        const now = new Date()

        const announcements = await prisma.announcement.findMany({
            where: {
                isActive: true,
                OR: [
                    { expiresAt: null },
                    { expiresAt: { gt: now } },
                ],
                AND: [
                    {
                        OR: [
                            { targetRole: null },
                            { targetRole: user.role },
                        ],
                    },
                ],
            },
            orderBy: [
                { priority: 'desc' },
                { createdAt: 'desc' },
            ],
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        })

        return successResponse(announcements, 'Announcements retrieved')
    } catch (error) {
        console.error('Get announcements error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/announcements - Create announcement
export async function POST(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'HUMAS'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { title, message, priority, targetRole, expiresAt } = body

        if (!title || !message) {
            return errorResponse('Title and message are required', 400)
        }

        const announcement = await prisma.announcement.create({
            data: {
                title,
                message,
                priority: priority || 'normal',
                targetRole,
                expiresAt: expiresAt ? new Date(expiresAt) : null,
                authorId: user.userId,
            },
        })

        return successResponse(announcement, 'Announcement created', 201)
    } catch (error) {
        console.error('Create announcement error:', error)
        return errorResponse('Internal server error', 500)
    }
}
