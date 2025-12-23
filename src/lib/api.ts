// API Client for Frontend
const API_BASE_URL = '/api'

interface ApiResponse<T> {
    success: boolean
    message: string
    data: T | null
}

class ApiClient {
    private token: string | null = null

    constructor() {
        if (typeof window !== 'undefined') {
            this.token = localStorage.getItem('token')
        }
    }

    setToken(token: string) {
        this.token = token
        if (typeof window !== 'undefined') {
            localStorage.setItem('token', token)
        }
    }

    clearToken() {
        this.token = null
        if (typeof window !== 'undefined') {
            localStorage.removeItem('token')
        }
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<ApiResponse<T>> {
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        }

        if (this.token) {
            (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`
        }

        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                ...options,
                headers,
            })

            const data = await response.json()
            return data
        } catch (error) {
            console.error('API Error:', error)
            return {
                success: false,
                message: 'Network error',
                data: null,
            }
        }
    }

    // Auth endpoints
    async login(email: string, password: string) {
        return this.request<{ user: User; token: string }>('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        })
    }

    async register(data: RegisterData) {
        return this.request<{ user: User; token: string }>('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async getMe() {
        return this.request<User>('/auth/me')
    }

    // Scoring endpoints
    async getScoringConfig() {
        return this.request<ScoringConfig>('/scoring/config')
    }

    async updateScoringConfig(pembekalanPct: number, grandFinalPct: number) {
        return this.request<ScoringConfig>('/scoring/config', {
            method: 'POST',
            body: JSON.stringify({ pembekalanPct, grandFinalPct }),
        })
    }

    async getParticipants() {
        return this.request<Participant[]>('/scoring/participants')
    }

    async createParticipant(data: CreateParticipantData) {
        return this.request<Participant>('/scoring/participants', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async submitScore(participantId: string, data: SubmitScoreData) {
        return this.request<JuryScore>(`/scoring/participants/${participantId}/score`, {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async getLeaderboard() {
        return this.request<LeaderboardData>('/scoring/leaderboard')
    }

    // Documents
    async getDocuments(category?: string, year?: string) {
        const params = new URLSearchParams()
        if (category) params.set('category', category)
        if (year) params.set('year', year)
        const query = params.toString() ? `?${params}` : ''
        return this.request<Document[]>(`/documents${query}`)
    }

    async uploadDocument(data: UploadDocumentData) {
        return this.request<Document>('/documents', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async deleteDocument(id: string) {
        return this.request<null>(`/documents?id=${id}`, { method: 'DELETE' })
    }

    // News
    async getNews(publishedOnly = false) {
        const query = publishedOnly ? '?published=true' : ''
        return this.request<News[]>(`/news${query}`)
    }

    async createNews(data: CreateNewsData) {
        return this.request<News>('/news', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    // Announcements
    async getAnnouncements() {
        return this.request<Announcement[]>('/announcements')
    }

    async createAnnouncement(data: CreateAnnouncementData) {
        return this.request<Announcement>('/announcements', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    // Gallery
    async getGallery(album?: string) {
        const query = album ? `?album=${album}` : ''
        return this.request<GalleryData>(`/gallery${query}`)
    }

    async uploadGalleryItem(data: UploadGalleryData) {
        return this.request<GalleryItem>('/gallery', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async deleteGalleryItem(id: string) {
        return this.request<null>(`/gallery?id=${id}`, { method: 'DELETE' })
    }

    // Events
    async getEvents(options?: { category?: string; month?: string; publicOnly?: boolean }) {
        const params = new URLSearchParams()
        if (options?.category) params.set('category', options.category)
        if (options?.month) params.set('month', options.month)
        if (options?.publicOnly) params.set('public', 'true')
        const query = params.toString() ? `?${params}` : ''
        return this.request<EventsData>(`/events${query}`)
    }

    async createEvent(data: CreateEventData) {
        return this.request<Event>('/events', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async updateEvent(data: UpdateEventData) {
        return this.request<Event>('/events', {
            method: 'PUT',
            body: JSON.stringify(data),
        })
    }

    async deleteEvent(id: string) {
        return this.request<null>(`/events?id=${id}`, { method: 'DELETE' })
    }

    // Inventory
    async getInventory(status?: string) {
        const query = status ? `?status=${status}` : ''
        return this.request<InventoryData>(`/inventory${query}`)
    }

    async createInventoryItem(data: CreateInventoryData) {
        return this.request<InventoryItem>('/inventory', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async updateInventoryItem(data: UpdateInventoryData) {
        return this.request<InventoryItem>('/inventory', {
            method: 'PUT',
            body: JSON.stringify(data),
        })
    }

    async deleteInventoryItem(id: string) {
        return this.request<null>(`/inventory?id=${id}`, { method: 'DELETE' })
    }

    // Monitoring
    async getStats() {
        return this.request<MonitoringStats>('/monitoring/stats')
    }
}

export const api = new ApiClient()
export default api

// Types
export type Role =
    | 'KETUA'
    | 'WAKIL'
    | 'SEKRETARIS'
    | 'HUMAS'
    | 'PDD'
    | 'ACARA'
    | 'ALAT'
    | 'PANITIA'
    | 'JURI'

export interface User {
    id: string
    email: string
    name: string
    role: Role
    createdAt: string
}

export interface RegisterData {
    email: string
    password: string
    name: string
    role: Role
}

export interface ScoringConfig {
    id?: string
    pembekalanPct: number
    grandFinalPct: number
    isActive: boolean
}

export interface Participant {
    id: string
    name: string
    nim: string
    jurusan: string
    fakultas?: string
    photo?: string
    pembekalanScore?: number
    grandFinalScore?: number
    finalScore?: number
    rank?: number
}

export interface CreateParticipantData {
    name: string
    nim: string
    jurusan: string
    fakultas?: string
    photo?: string
}

export interface JuryScore {
    id: string
    participantId: string
    juryId: string
    category: string
    score: number
    notes?: string
    stage: 'PEMBEKALAN' | 'GRAND_FINAL'
}

export interface SubmitScoreData {
    category: string
    score: number
    notes?: string
    stage: 'PEMBEKALAN' | 'GRAND_FINAL'
}

export interface LeaderboardData {
    config: ScoringConfig
    participants: Participant[]
    leader: Participant | null
}

export interface Document {
    id: string
    name: string
    description?: string
    category: string
    year: string
    fileUrl: string
    fileName: string
    fileSize: number
    uploadedBy: string
    createdAt: string
}

export interface UploadDocumentData {
    name: string
    description?: string
    category: string
    year: string
    fileUrl: string
    fileName: string
    fileSize?: number
}

export interface News {
    id: string
    title: string
    slug: string
    content: string
    excerpt?: string
    coverImage?: string
    isPublished: boolean
    publishedAt?: string
    authorId: string
    createdAt: string
}

export interface CreateNewsData {
    title: string
    content: string
    excerpt?: string
    coverImage?: string
    isPublished?: boolean
}

export interface Announcement {
    id: string
    title: string
    message: string
    priority: 'low' | 'normal' | 'high' | 'urgent'
    targetRole?: string
    isActive: boolean
    expiresAt?: string
    createdAt: string
}

export interface CreateAnnouncementData {
    title: string
    message: string
    priority?: string
    targetRole?: string
    expiresAt?: string
}

export interface GalleryItem {
    id: string
    imageUrl: string
    thumbnailUrl?: string
    caption?: string
    albumName?: string
    eventDate: string
    createdAt: string
}

export interface GalleryData {
    items: GalleryItem[]
    albums: string[]
}

export interface UploadGalleryData {
    imageUrl: string
    thumbnailUrl?: string
    caption?: string
    albumName?: string
    eventDate: string
}

export interface Event {
    id: string
    title: string
    description?: string
    date: string
    endDate?: string
    location?: string
    category: string
    color: string
    isPublic: boolean
    createdAt: string
}

export interface EventsData {
    events: Event[]
    categories: string[]
}

export interface CreateEventData {
    title: string
    description?: string
    date: string
    endDate?: string
    location?: string
    category: string
    color?: string
    isPublic?: boolean
}

export interface UpdateEventData extends Partial<CreateEventData> {
    id: string
}

export interface InventoryItem {
    id: string
    name: string
    description?: string
    quantity: number
    status: 'TERSEDIA' | 'DIPINJAM' | 'RUSAK' | 'DIKEMBALIKAN'
    pic: string
    location?: string
    notes?: string
    borrowedBy?: string
    borrowedAt?: string
    returnedAt?: string
    createdAt: string
}

export interface InventoryData {
    items: InventoryItem[]
    stats: Record<string, number>
}

export interface CreateInventoryData {
    name: string
    description?: string
    quantity?: number
    status?: string
    pic: string
    location?: string
    notes?: string
}

export interface UpdateInventoryData extends Partial<CreateInventoryData> {
    id: string
    borrowedBy?: string
}

export interface MonitoringStats {
    participants: {
        total: number
        scored: number
        byJurusan: { jurusan: string; count: number }[]
        byFakultas: { fakultas: string; count: number }[]
    }
    users: {
        byRole: { role: string; count: number }[]
    }
    activity: {
        documents: number
        news: number
        events: number
        gallery: number
    }
}
