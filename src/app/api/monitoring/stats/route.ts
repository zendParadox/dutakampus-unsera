import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/monitoring/stats - Get dashboard statistics (Sekretaris)
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        if (!hasRole(user, ['KETUA', 'WAKIL', 'SEKRETARIS'])) {
            return errorResponse('Forbidden', 403)
        }

        // Get participant stats
        const totalParticipants = await prisma.participant.count()
        const participantsByJurusan = await prisma.participant.groupBy({
            by: ['jurusan'],
            _count: true,
        })
        const participantsByFakultas = await prisma.participant.groupBy({
            by: ['fakultas'],
            _count: true,
        })

        // Get scoring progress
        const scoredParticipants = await prisma.participant.count({
            where: { finalScore: { not: null } },
        })

        // Get user/panitia stats
        const usersByRole = await prisma.user.groupBy({
            by: ['role'],
            _count: true,
        })

        // Get activity counts
        const documentsCount = await prisma.document.count()
        const newsCount = await prisma.news.count()
        const eventsCount = await prisma.event.count()
        const galleryCount = await prisma.galleryItem.count()

        return successResponse({
            participants: {
                total: totalParticipants,
                scored: scoredParticipants,
                byJurusan: participantsByJurusan.map(p => ({
                    jurusan: p.jurusan,
                    count: p._count,
                })),
                byFakultas: participantsByFakultas
                    .filter(p => p.fakultas)
                    .map(p => ({
                        fakultas: p.fakultas,
                        count: p._count,
                    })),
            },
            users: {
                byRole: usersByRole.map(u => ({
                    role: u.role,
                    count: u._count,
                })),
            },
            activity: {
                documents: documentsCount,
                news: newsCount,
                events: eventsCount,
                gallery: galleryCount,
            },
        }, 'Statistics retrieved')
    } catch (error) {
        console.error('Get stats error:', error)
        return errorResponse('Internal server error', 500)
    }
}
