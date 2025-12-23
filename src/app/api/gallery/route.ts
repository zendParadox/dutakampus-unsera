import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/gallery - Get all gallery items (public for landing page)
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const album = searchParams.get('album')

        const where = album ? { albumName: album } : {}

        const items = await prisma.galleryItem.findMany({
            where,
            orderBy: { eventDate: 'desc' },
        })

        // Get unique album names for filtering
        const albums = await prisma.galleryItem.findMany({
            select: { albumName: true },
            distinct: ['albumName'],
            where: { albumName: { not: null } },
        })

        return successResponse({
            items,
            albums: albums.map(a => a.albumName).filter(Boolean),
        }, 'Gallery retrieved')
    } catch (error) {
        console.error('Get gallery error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/gallery - Upload gallery item
export async function POST(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'PDD'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { imageUrl, thumbnailUrl, caption, albumName, eventDate } = body

        if (!imageUrl || !eventDate) {
            return errorResponse('imageUrl and eventDate are required', 400)
        }

        const item = await prisma.galleryItem.create({
            data: {
                imageUrl,
                thumbnailUrl,
                caption,
                albumName,
                eventDate: new Date(eventDate),
                uploadedBy: user.userId,
            },
        })

        return successResponse(item, 'Gallery item uploaded', 201)
    } catch (error) {
        console.error('Upload gallery error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// DELETE /api/gallery - Delete gallery item
export async function DELETE(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'PDD'])) {
            return errorResponse('Forbidden', 403)
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return errorResponse('Gallery item ID is required', 400)
        }

        await prisma.galleryItem.delete({
            where: { id },
        })

        return successResponse(null, 'Gallery item deleted')
    } catch (error) {
        console.error('Delete gallery error:', error)
        return errorResponse('Internal server error', 500)
    }
}
