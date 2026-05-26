import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Type definitions for our tables
export type Guide = {
  id: number
  title: string
  slug: string
  category: string
  platform: string | null
  difficulty_max: number
  description: string | null
  cover_image_url: string | null
  youtube_url: string | null
  tags: string[] | null
  published: boolean
  featured: boolean
  view_count: number
  created_at: string
}

export type QuoteRequest = {
  id?: number
  name: string
  email: string
  phone?: string
  cabinet_type?: string
  budget_range?: string
  project_details?: string
  financing_interest?: boolean
  status?: string
  source?: string
}

export type ChatSession = {
  id?: number
  session_id: string
  site: string
  visitor_name?: string
  visitor_email?: string
  interest_level?: string
  status?: string
}

export type ChatMessage = {
  id?: number
  session_id: string
  role: 'user' | 'assistant' | 'owner'
  content: string
  created_at?: string
}

export type CommunityLink = {
  id: number
  name: string
  url: string
  description: string | null
  category: string
  subcategory: string | null
  logo_url: string | null
  featured: boolean
  sort_order: number
}
