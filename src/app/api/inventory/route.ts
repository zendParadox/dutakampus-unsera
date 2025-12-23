import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/inventory - Get all inventory items
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        const { searchParams } = new URL(request.url)
        const status = searchParams.get('status')

        const where = status ? { status: status as 'TERSEDIA' | 'DIPINJAM' | 'RUSAK' | 'DIKEMBALIKAN' } : {}

        const items = await prisma.inventoryItem.findMany({
            where,
            orderBy: { createdAt: 'desc' },
        })

        // Get summary stats
        const stats = await prisma.inventoryItem.groupBy({
            by: ['status'],
            _count: true,
        })

        return successResponse({
            items,
            stats: stats.reduce((acc, s) => ({ ...acc, [s.status]: s._count }), {}),
        }, 'Inventory retrieved')
    } catch (error) {
        console.error('Get inventory error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/inventory - Create inventory item
export async function POST(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'ALAT'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { name, description, quantity, status, pic, location, notes } = body

        if (!name || !pic) {
            return errorResponse('Name and PIC are required', 400)
        }

        const item = await prisma.inventoryItem.create({
            data: {
                name,
                description,
                quantity: quantity || 1,
                status: status || 'TERSEDIA',
                pic,
                location,
                notes,
                createdBy: user.userId,
            },
        })

        return successResponse(item, 'Inventory item created', 201)
    } catch (error) {
        console.error('Create inventory error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// PUT /api/inventory - Update inventory item
export async function PUT(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'ALAT'])) {
            return errorResponse('Forbidden', 403)
        }

        const body = await request.json()
        const { id, name, description, quantity, status, pic, location, notes, borrowedBy } = body

        if (!id) {
            return errorResponse('Item ID is required', 400)
        }

        const updateData: Record<string, unknown> = {
            name,
            description,
            quantity,
            status,
            pic,
            location,
            notes,
        }

        // Handle borrow/return
        if (status === 'DIPINJAM' && borrowedBy) {
            updateData.borrowedBy = borrowedBy
            updateData.borrowedAt = new Date()
            updateData.returnedAt = null
        } else if (status === 'DIKEMBALIKAN') {
            updateData.returnedAt = new Date()
        }

        const item = await prisma.inventoryItem.update({
            where: { id },
            data: updateData,
        })

        return successResponse(item, 'Inventory item updated')
    } catch (error) {
        console.error('Update inventory error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// DELETE /api/inventory - Delete inventory item
export async function DELETE(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'ALAT'])) {
            return errorResponse('Forbidden', 403)
        }

        const { searchParams } = new URL(request.url)
        const id = searchParams.get('id')

        if (!id) {
            return errorResponse('Item ID is required', 400)
        }

        await prisma.inventoryItem.delete({
            where: { id },
        })

        return successResponse(null, 'Inventory item deleted')
    } catch (error) {
        console.error('Delete inventory error:', error)
        return errorResponse('Internal server error', 500)
    }
}
