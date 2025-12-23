// Role types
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

// Inventory status types
export type InventoryStatus = 'TERSEDIA' | 'DIPINJAM' | 'RUSAK' | 'DIKEMBALIKAN'

// User types
export interface User {
    id: string
    email: string
    name: string
    role: Role
    createdAt: Date
    updatedAt: Date
}

// Scoring config types
export interface ScoringConfig {
    id: string
    pembekalanPct: number
    grandFinalPct: number
    isActive: boolean
    updatedBy: string
    updatedAt: Date
    createdAt: Date
}

// Participant types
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
    createdAt: Date
    updatedAt: Date
}

// Jury score types
export interface JuryScore {
    id: string
    participantId: string
    juryId: string
    category: string
    score: number
    notes?: string
    stage: 'PEMBEKALAN' | 'GRAND_FINAL'
    createdAt: Date
    updatedAt: Date
}

// Document types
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
    createdAt: Date
    updatedAt: Date
}

// News types
export interface News {
    id: string
    title: string
    slug: string
    content: string
    excerpt?: string
    coverImage?: string
    isPublished: boolean
    publishedAt?: Date
    authorId: string
    createdAt: Date
    updatedAt: Date
}

// Announcement types
export interface Announcement {
    id: string
    title: string
    message: string
    priority: 'low' | 'normal' | 'high' | 'urgent'
    targetRole?: string
    isActive: boolean
    expiresAt?: Date
    authorId: string
    createdAt: Date
    updatedAt: Date
}

// Gallery item types
export interface GalleryItem {
    id: string
    imageUrl: string
    thumbnailUrl?: string
    caption?: string
    albumName?: string
    eventDate: Date
    uploadedBy: string
    createdAt: Date
    updatedAt: Date
}

// Event types
export interface Event {
    id: string
    title: string
    description?: string
    date: Date
    endDate?: Date
    location?: string
    category: string
    color: string
    isPublic: boolean
    createdBy: string
    createdAt: Date
    updatedAt: Date
}

// Inventory item types
export interface InventoryItem {
    id: string
    name: string
    description?: string
    quantity: number
    status: InventoryStatus
    pic: string
    location?: string
    notes?: string
    borrowedBy?: string
    borrowedAt?: Date
    returnedAt?: Date
    createdBy: string
    createdAt: Date
    updatedAt: Date
}

// API Response types
export interface ApiResponse<T> {
    success: boolean
    message: string
    data: T | null
}

// Pagination types
export interface PaginatedResponse<T> {
    items: T[]
    total: number
    page: number
    limit: number
    totalPages: number
}

// Role permissions mapping
export const ROLE_PERMISSIONS: Record<Role, string[]> = {
    KETUA: ['all'],
    WAKIL: ['all'],
    SEKRETARIS: ['monitoring', 'documents', 'participants'],
    HUMAS: ['news', 'announcements'],
    PDD: ['gallery'],
    ACARA: ['events', 'schedule'],
    ALAT: ['inventory'],
    PANITIA: ['documents'],
    JURI: ['scoring'],
}
