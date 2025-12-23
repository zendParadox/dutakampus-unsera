import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/events - Get all events (public for landing page calendar)
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const category = searchParams.get('category')
        const month = searchParams.get('month') // format: YYYY-MM
        const publicOnly = searchParams.get('public') === 'true'

        const where: Record<string, unknown> = {}
        if (category) where.category = category
        if (publicOnly) where.isPublic = true

        if (month) {
            const [year, monthNum] = month.split('-').map(Number)
            const startDate = new Date(year, monthNum - 1, 1)
            const endDate = new Date(year, monthNum, 0, 23, 59, 59)
            where.date = {
                gte: startDate,
                lte: endDate,
            }
        }

        const events = await prisma.event.findMany({
            where,
            orderBy: { date: 'asc' },
        })

        // Get unique categories
        const categories = await prisma.event.findMany({
            select: { category: true },
            distinct: ['category'],
        })

        return successResponse({
            events,
            categories: categories.map(c => c.category),
        }, 'Events retrieved')
    } catch (error) {
        console.error('Get events error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/events - Create event
export async function POST(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'ACARA'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { title, description, date, endDate, location, category, color, isPublic } = body

        if (!title || !date || !category) {
            return errorResponse('Title, date, and category are required', 400)
        }

        const event = await prisma.event.create({
            data: {
                title,
                description,
                date: new Date(date),
                endDate: endDate ? new Date(endDate) : null,
                location,
                category,
                color: color || '#3B82F6',
                isPublic: isPublic !== false,
                createdBy: user.userId,
            },
        })

        return successResponse(event, 'Event created', 201)
    } catch (error) {
        console.error('Create event error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// PUT /api/events - Update event
export async function PUT(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'ACARA'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { id, title, description, date, endDate, location, category, color, isPublic } = body

        if (!id) {
            return errorResponse('Event ID is required', 400)
        }

        const event = await prisma.event.update({
            where: { id },
            data: {
                title,
                description,
                date: date ? new Date(date) : undefined,
                endDate: endDate ? new Date(endDate) : null,
                location,
                category,
                color,
                isPublic,
            },
        })

        return successResponse(event, 'Event updated')
    } catch (error) {
        console.error('Update event error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// DELETE /api/events - Delete event
export async function DELETE(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'ACARA'])) {
            return errorResponse('Forbidden', 403)
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return errorResponse('Event ID is required', 400)
        }

        await prisma.event.delete({
            where: { id },
        })

        return successResponse(null, 'Event deleted')
    } catch (error) {
        console.error('Delete event error:', error)
        return errorResponse('Internal server error', 500)
    }
}
