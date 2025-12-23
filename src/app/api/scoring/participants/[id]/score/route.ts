import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

type RouteParams = { params: Promise<{ id: string }> }

// POST /api/scoring/participants/[id]/score - Submit jury score
export async function POST(request: NextRequest, { params }: RouteParams) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['JURI', 'KETUA', 'WAKIL'])) {
            return errorResponse('Forbidden: Only Juri can submit scores', 403)
        }

        const { id } = await params
        const body = await request.json()
        const { category, score, notes, stage } = body

        // Validate inputs
        if (!category || typeof score !== 'number' || !stage) {
            return errorResponse('Category, score, and stage are required', 400)
        }

        if (score < 0 || score > 100) {
            return errorResponse('Score must be between 0 and 100', 400)
        }

        if (!['PEMBEKALAN', 'GRAND_FINAL'].includes(stage)) {
            return errorResponse('Stage must be PEMBEKALAN or GRAND_FINAL', 400)
        }

        // Check if participant exists
        const participant = await prisma.participant.findUnique({
            where: { id },
        })

        if (!participant) {
            return errorResponse('Participant not found', 404)
        }

        // Upsert jury score
        const juryScore = await prisma.juryScore.upsert({
            where: {
                participantId_juryId_category_stage: {
                    participantId: id,
                    juryId: user.userId,
                    category,
                    stage,
                },
            },
            update: {
                score,
                notes,
            },
            create: {
                participantId: id,
                juryId: user.userId,
                category,
                score,
                notes,
                stage,
            },
        })

        // Recalculate participant scores
        await recalculateParticipantScore(id)

        return successResponse(juryScore, 'Score submitted successfully')
    } catch (error) {
        console.error('Submit score error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// GET /api/scoring/participants/[id]/score - Get participant scores
export async function GET(request: NextRequest, { params }: RouteParams) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        const { id } = await params

        const participant = await prisma.participant.findUnique({
            where: { id },
            include: {
                juryScores: {
                    include: {
                        jury: {
                            select: {
                                id: true,
                                name: true,
                            },
                        },
                    },
                },
            },
        })

        if (!participant) {
            return errorResponse('Participant not found', 404)
        }

        return successResponse(participant, 'Participant scores retrieved')
    } catch (error) {
        console.error('Get participant scores error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// Helper function to recalculate participant scores
async function recalculateParticipantScore(participantId: string) {
    // Get active scoring config
    const config = await prisma.scoringConfig.findFirst({
        where: { isActive: true },
    })

    const pembekalanPct = config?.pembekalanPct ?? 40
    const grandFinalPct = config?.grandFinalPct ?? 60

    // Get all scores for this participant
    const scores = await prisma.juryScore.findMany({
        where: { participantId },
    })

    // Calculate averages by stage
    const pembekalanScores = scores.filter(s => s.stage === 'PEMBEKALAN')
    const grandFinalScores = scores.filter(s => s.stage === 'GRAND_FINAL')

    const pembekalanAvg = pembekalanScores.length > 0
        ? pembekalanScores.reduce((sum, s) => sum + s.score, 0) / pembekalanScores.length
        : null

    const grandFinalAvg = grandFinalScores.length > 0
        ? grandFinalScores.reduce((sum, s) => sum + s.score, 0) / grandFinalScores.length
        : null

    // Calculate final score
    let finalScore: number | null = null
    if (pembekalanAvg !== null && grandFinalAvg !== null) {
        finalScore = (pembekalanAvg * pembekalanPct / 100) + (grandFinalAvg * grandFinalPct / 100)
    }

    // Update participant
    await prisma.participant.update({
        where: { id: participantId },
        data: {
            pembekalanScore: pembekalanAvg,
            grandFinalScore: grandFinalAvg,
            finalScore,
        },
    })

    // Recalculate all rankings
    await recalculateRankings()
}

// Helper function to recalculate all rankings
async function recalculateRankings() {
    const participants = await prisma.participant.findMany({
        where: { finalScore: { not: null } },
        orderBy: { finalScore: 'desc' },
    })

    for (let i = 0; i < participants.length; i++) {
        await prisma.participant.update({
            where: { id: participants[i].id },
            data: { rank: i + 1 },
        })
    }
}
