import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'
import { authenticateRequest, hasRole, successResponse, errorResponse } from '@/lib/auth'

// GET /api/scoring/config - Get active scoring config
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        const config = await prisma.scoringConfig.findFirst({
            where: { isActive: true },
            orderBy: { updatedAt: 'desc' },
        })

        if (!config) {
            // Return default if no config exists
            return successResponse({
                pembekalanPct: 40,
                grandFinalPct: 60,
                isActive: true,
            }, 'Default scoring config')
        }

        return successResponse(config, 'Scoring config retrieved')
    } catch (error) {
        console.error('Get scoring config error:', error)
        return errorResponse('Internal server error', 500)
    }
}

// POST /api/scoring/config - Create or update scoring config (Ketua/Wakil only)
export async function POST(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)
        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        // Only Ketua and Wakil can modify scoring config
        if (!hasRole(user, ['KETUA', 'WAKIL'])) {
            return errorResponse('Forbidden: Only Ketua/Wakil can modify scoring config', 403)
        }

        const body = await request.json()
        const { pembekalanPct, grandFinalPct } = body

        // Validate percentages
        if (typeof pembekalanPct !== 'number' || typeof grandFinalPct !== 'number') {
            return errorResponse('pembekalanPct and grandFinalPct must be numbers', 400)
        }

        if (pembekalanPct + grandFinalPct !== 100) {
            return errorResponse('pembekalanPct + grandFinalPct must equal 100', 400)
        }

        if (pembekalanPct < 0 || pembekalanPct > 100 || grandFinalPct < 0 || grandFinalPct > 100) {
            return errorResponse('Percentages must be between 0 and 100', 400)
        }

        // Deactivate all existing configs
        await prisma.scoringConfig.updateMany({
            where: { isActive: true },
            data: { isActive: false },
        })

        // Create new config
        const config = await prisma.scoringConfig.create({
            data: {
                pembekalanPct,
                grandFinalPct,
                isActive: true,
                updatedBy: user.userId,
            },
        })

        return successResponse(config, 'Scoring config updated successfully', 201)
    } catch (error) {
        console.error('Update scoring config error:', error)
        return errorResponse('Internal server error', 500)
    }
}
