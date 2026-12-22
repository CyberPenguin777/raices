import 'server-only'
import { createClient } from '@supabase/supabase-js'

const url = process.env.SUPABASE_URL?.trim().replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '')
const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim()

export const supabase = url && key
  ? createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
  : null
export const isSupabaseConfigured = supabase !== null

export interface ReservacionPayload {
  code: string
  start_date: string | null
  end_date: string | null
  people: number
  zone: string | null
  lodging: string | null
  budget: string | null
  transport_enabled: boolean
  package_id: string | null
  package_transport: boolean
  items: Array<{
    experienceId: string
    day: number
    startHour: number
    pickup?: 'recoger' | 'envio'
  }>
  total_experiences: number
  total_transport: number
  total_package: number
  total: number
  customer_name?: string
  customer_email?: string
  customer_phone?: string
  status?: string
}
