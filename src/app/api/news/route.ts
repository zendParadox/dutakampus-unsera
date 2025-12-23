import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/news - Get all news (public for landing page)
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const publishedOnly = searchParams.get('published') === 'true'

        const where = publishedOnly ? { isPublished: true } : {}

        const news = await prisma.news.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        })

        return successResponse(news, 'News retrieved')
    } catch (error) {
        console.error('Get news error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/news - Create news article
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
        const { title, content, excerpt, coverImage, isPublished } = body

        if (!title || !content) {
            return errorResponse('Title and content are required', 400)
        }

        // Generate slug from title
        const slug = title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') + '-' + Date.now()

        const news = await prisma.news.create({
            data: {
                title,
                slug,
                content,
                excerpt,
                coverImage,
                isPublished: isPublished || false,
                publishedAt: isPublished ? new Date() : null,
                authorId: user.userId,
            },
        })

        return successResponse(news, 'News created', 201)
    } catch (error) {
        console.error('Create news error:', error)
        return errorResponse('Internal server error', 500)
    }
}
