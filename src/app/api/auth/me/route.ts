import { NextRequest } from 'next/server'
import { authenticateRequest, successResponse, errorResponse } from '@/lib/auth'

// GET /api/auth/me
export async function GET(request: NextRequest) {
    try {
        const user = await authenticateRequest(request)

        if (!user) {
            return errorResponse('Unauthorized', 401)
        }

        return successResponse(user, 'User authenticated')
    } catch (error) {
        console.error('Auth check error:', error)
        return errorResponse('Internal server error', 500)
    }
}
