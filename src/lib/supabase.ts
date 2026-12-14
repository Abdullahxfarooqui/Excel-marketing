import { createClient } from '@supabase/supabase-js'

// Assumption: Supabase backs the admin pages only, so the public site must
// still load when the variables are missing. createClient() throws on an
// undefined URL, and this module is imported at the app root through
// AuthProvider, so a missing variable would otherwise blank the whole site.
// The .invalid TLD is reserved (RFC 2606) and can never resolve to a real host.
const FALLBACK_SUPABASE_URL = 'https://supabase-not-configured.invalid'
const FALLBACK_SUPABASE_ANON_KEY = 'supabase-not-configured'

const envUrl = import.meta.env.VITE_SUPABASE_URL
const envAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(envUrl && envAnonKey)

if (!isSupabaseConfigured) {
  console.error(
    '[supabase] VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not set. ' +
      'Admin features are disabled until both are configured in the deployment environment.'
  )
}

export const supabase = createClient(
  envUrl || FALLBACK_SUPABASE_URL,
  envAnonKey || FALLBACK_SUPABASE_ANON_KEY
)

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          title: string
          location: string
          type: string
          description: string
          price_range: string
          features: string[]
          images: string[]
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          location: string
          type: string
          description: string
          price_range: string
          features: string[]
          images: string[]
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          location?: string
          type?: string
          description?: string
          price_range?: string
          features?: string[]
          images?: string[]
          is_active?: boolean
          created_at?: string
        }
      }
    }
  }
}
