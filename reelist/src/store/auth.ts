import { create } from "zustand"
import type { User } from "@supabase/supabase-js"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"
import type { Profile } from "@/types/user"

type AuthState = {
  user: User | null
  profile: Profile | null
  loading: boolean
  initialized: boolean
  signIn: (email: string, password: string) => Promise<{ error?: string }>
  signUp: (
    email: string,
    password: string,
    username: string
  ) => Promise<{ error?: string }>
  signOut: () => Promise<void>
  init: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  loading: false,
  initialized: false,

  init: async () => {
    if (!isSupabaseConfigured) {
      set({ initialized: true })
      return
    }
    const { data } = await supabase.auth.getSession()
    set({ user: data.session?.user ?? null, initialized: true })

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ user: session?.user ?? null })
    })
  },

  signIn: async (email, password) => {
    if (!isSupabaseConfigured) {
      return { error: "Supabase not configured. Add keys to .env file." }
    }
    set({ loading: true })
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    set({ loading: false, user: data.user ?? get().user })
    return error ? { error: error.message } : {}
  },

  signUp: async (email, password, username) => {
    if (!isSupabaseConfigured) {
      return { error: "Supabase not configured. Add keys to .env file." }
    }
    set({ loading: true })
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username } },
    })
    set({ loading: false, user: data.user ?? get().user })
    return error ? { error: error.message } : {}
  },

  signOut: async () => {
    if (!isSupabaseConfigured) return
    await supabase.auth.signOut()
    set({ user: null, profile: null })
  },
}))
