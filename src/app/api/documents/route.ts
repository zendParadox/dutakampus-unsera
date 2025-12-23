import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/documents - Get all documents
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        const { searchParams } = new URL(request.url)
        const category = searchParams.get('category')
        const year = searchParams.get('year')

        const where: Record<string, string> = {}
        if (category) where.category = category
        if (year) where.year = year

        const documents = await prisma.document.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        })

        return successResponse(documents, 'Documents retrieved')
    } catch (error) {
        console.error('Get documents error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/documents - Upload new document
export async function POST(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'SEKRETARIS', 'PANITIA'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { name, description, category, year, fileUrl, fileName, fileSize } = body

        if (!name || !category || !year || !fileUrl || !fileName) {
            return errorResponse('Name, category, year, fileUrl, and fileName are required', 400)
        }

        const document = await prisma.document.create({
            data: {
                name,
                description,
                category,
                year,
                fileUrl,
                fileName,
                fileSize: fileSize || 0,
                uploadedBy: user.userId,
            },
        })

        return successResponse(document, 'Document uploaded', 201)
    } catch (error) {
        console.error('Upload document error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// DELETE /api/documents - Delete document by ID (in query param)
export async function DELETE(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'SEKRETARIS'])) {
            return errorResponse('Forbidden', 403)
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return errorResponse('Document ID is required', 400)
        }

        await prisma.document.delete({
            where: { id },
        })

        return successResponse(null, 'Document deleted')
    } catch (error) {
        console.error('Delete document error:', error)
        return errorResponse('Internal server error', 500)
    }
}
