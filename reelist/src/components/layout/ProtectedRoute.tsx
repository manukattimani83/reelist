import { Navigate, useLocation } from "react-router-dom"
import { useAuthStore } from "@/store/auth"
import { isSupabaseConfigured } from "@/lib/supabase"

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, initialized } = useAuthStore()
  const location = useLocation()

  // In demo mode (no Supabase keys), allow access — fall back to localStorage state
  if (!isSupabaseConfigured) return <>{children}</>

  if (!initialized) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[var(--color-ember-400)] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/signin" state={{ from: location }} replace />
  }

  return <>{children}</>
}
