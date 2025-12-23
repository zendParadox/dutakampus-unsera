export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'Candidate' | 'Committee' | 'Alumni' | 'Leader' | 'SuperAdmin'
export type DivisionType = 'Humas' | 'PDD' | 'Acara' | 'Perlengkapan' | 'Sekretaris' | 'Ketua' | 'None'
export type UserStatus = 'Pending' | 'Active' | 'Rejected'
export type SelectionStage = 'Administrasi' | 'Audisi' | 'Karantina' | 'GrandFinal'

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          role: UserRole
          division: DivisionType | null
          status: UserStatus | null
          batch_year: number | null
          created_at: string | null
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          role?: UserRole
          division?: DivisionType | null
          status?: UserStatus | null
          batch_year?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          email?: string | null
          full_name?: string | null
          role?: UserRole
          division?: DivisionType | null
          status?: UserStatus | null
          batch_year?: number | null
          created_at?: string | null
        }
        Relationships: []
      }
      candidates: {
        Row: {
          id: number
          user_id: string | null
          nim: string | null
          major: string | null
          height_tb: number | null
          weight_bb: number | null
          hobbies: string | null
          achievements: string | null
          photo_url: string | null
          cv_url: string | null
          ktm_url: string | null
          current_stage: SelectionStage | null
          is_eliminated: boolean | null
        }
        Insert: {
          id?: number
          user_id?: string | null
          nim?: string | null
          major?: string | null
          height_tb?: number | null
          weight_bb?: number | null
          hobbies?: string | null
          achievements?: string | null
          photo_url?: string | null
          cv_url?: string | null
          ktm_url?: string | null
          current_stage?: SelectionStage | null
          is_eliminated?: boolean | null
        }
        Update: {
          id?: number
          user_id?: string | null
          nim?: string | null
          major?: string | null
          height_tb?: number | null
          weight_bb?: number | null
          hobbies?: string | null
          achievements?: string | null
          photo_url?: string | null
          cv_url?: string | null
          ktm_url?: string | null
          current_stage?: SelectionStage | null
          is_eliminated?: boolean | null
        }
        Relationships: []
      }
      assessment_phases: {
        Row: {
          id: number
          name: string | null
          weight_percent: number | null
          is_active: boolean | null
        }
        Insert: {
          id?: number
          name?: string | null
          weight_percent?: number | null
          is_active?: boolean | null
        }
        Update: {
          id?: number
          name?: string | null
          weight_percent?: number | null
          is_active?: boolean | null
        }
        Relationships: []
      }
      scoring_criteria: {
        Row: {
          id: number
          phase_id: number | null
          name: string | null
          max_score: number | null
        }
        Insert: {
          id?: number
          phase_id?: number | null
          name?: string | null
          max_score?: number | null
        }
        Update: {
          id?: number
          phase_id?: number | null
          name?: string | null
          max_score?: number | null
        }
        Relationships: []
      }
      scores: {
        Row: {
          id: number
          candidate_id: number | null
          judge_id: string | null
          criteria_id: number | null
          score_value: number | null
          notes: string | null
          created_at: string | null
        }
        Insert: {
          id?: number
          candidate_id?: number | null
          judge_id?: string | null
          criteria_id?: number | null
          score_value?: number | null
          notes?: string | null
          created_at?: string | null
        }
        Update: {
          id?: number
          candidate_id?: number | null
          judge_id?: string | null
          criteria_id?: number | null
          score_value?: number | null
          notes?: string | null
          created_at?: string | null
        }
        Relationships: []
      }
      inventories: {
        Row: {
          id: number
          item_name: string | null
          status: string | null
          pic_name: string | null
        }
        Insert: {
          id?: number
          item_name?: string | null
          status?: string | null
          pic_name?: string | null
        }
        Update: {
          id?: number
          item_name?: string | null
          status?: string | null
          pic_name?: string | null
        }
        Relationships: []
      }
      announcements: {
        Row: {
          id: number
          title: string | null
          content: string | null
          author_id: string | null
          created_at: string | null
        }
        Insert: {
          id?: number
          title?: string | null
          content?: string | null
          author_id?: string | null
          created_at?: string | null
        }
        Update: {
          id?: number
          title?: string | null
          content?: string | null
          author_id?: string | null
          created_at?: string | null
        }
        Relationships: []
      }
    }
  }
}
