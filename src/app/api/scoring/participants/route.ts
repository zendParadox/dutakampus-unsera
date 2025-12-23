import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/scoring/participants - Get all participants with scores
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        const participants = await prisma.participant.findMany({
            include: {
                juryScores: {
                    select: {
                        id: true,
                        category: true,
                        score: true,
                        stage: true,
                        jury: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                },
            },
            orderBy: [
                { rank: 'asc' },
                { finalScore: 'desc' },
                { name: 'asc' },
            ],
        })

        return successResponse(participants, 'Participants retrieved')
    } catch (error) {
        console.error('Get participants error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/scoring/participants - Create new participant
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
        const { name, nim, jurusan, fakultas, photo } = body

        if (!name || !nim || !jurusan) {
            return errorResponse('Name, NIM, and Jurusan are required', 400)
        }

        // Check if NIM already exists
        const existing = await prisma.participant.findUnique({
            where: { nim },
        })

        if (existing) {
            return errorResponse('Participant with this NIM already exists', 409)
        }

        const participant = await prisma.participant.create({
            data: {
                name,
                nim,
                jurusan,
                fakultas,
                photo,
            },
        })

        return successResponse(participant, 'Participant created', 201)
    } catch (error) {
        console.error('Create participant error:', error)
        return errorResponse('Internal server error', 500)
    }
}
