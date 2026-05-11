import { createClient } from "@supabase/supabase-js"

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// Stub-friendly: app still runs if env vars are missing (Week 2 task).
// Auth/DB calls will fail gracefully and surface an error toast.
export const supabase =
  url && key
    ? createClient(url, key)
    : (null as unknown as ReturnType<typeof createClient>)

export const isSupabaseConfigured = Boolean(url && key)
