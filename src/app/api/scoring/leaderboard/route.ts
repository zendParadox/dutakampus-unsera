import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, successResponse, errorResponse } from '@/lib/auth'

// GET /api/scoring/leaderboard - Get ranked participants
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        // Get scoring config
        const config = await prisma.scoringConfig.findFirst({
            where: { isActive: true },
        })

        // Get participants with final scores, ordered by rank
        const participants = await prisma.participant.findMany({
            where: { finalScore: { not: null } },
            orderBy: [
                { rank: 'asc' },
                { finalScore: 'desc' },
            ],
            select: {
                id: true,
                name: true,
                nim: true,
                jurusan: true,
                fakultas: true,
                photo: true,
                pembekalanScore: true,
                grandFinalScore: true,
                finalScore: true,
                rank: true,
            },
        })

        return successResponse({
            config: config || { pembekalanPct: 40, grandFinalPct: 60 },
            participants,
            leader: participants.length > 0 ? participants[0] : null,
        }, 'Leaderboard retrieved')
    } catch (error) {
        console.error('Get leaderboard error:', error)
        return errorResponse('Internal server error', 500)
    }
}
