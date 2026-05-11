import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useAuthStore } from "@/store/auth"
import { isSupabaseConfigured } from "@/lib/supabase"

export function SignIn() {
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn, loading } = useAuthStore()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const from = (location.state as { from?: Location })?.from?.pathname ?? "/"

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const result = await signIn(email, password)
    if (result.error) setError(result.error)
    else navigate(from, { replace: true })
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
            Welcome back
          </p>
          <h1 className="font-display text-4xl md:text-5xl leading-[0.95]">
            Sign in.
          </h1>
        </div>

        {!isSupabaseConfigured && (
          <div className="rounded-xl border border-[var(--color-ember-400)]/30 bg-[var(--color-ember-400)]/5 p-4 text-sm space-y-1">
            <p className="text-[var(--color-ember-300)] font-medium">
              Demo mode
            </p>
            <p className="text-[var(--color-ink-200)] text-xs leading-relaxed">
              Supabase isn't configured. The app works fully via localStorage —
              browse, rate, build lists. Add{" "}
              <code className="font-mono text-[var(--color-ember-300)]">
                VITE_SUPABASE_URL
              </code>{" "}
              and{" "}
              <code className="font-mono text-[var(--color-ember-300)]">
                VITE_SUPABASE_ANON_KEY
              </code>{" "}
              to <code className="font-mono">.env</code> to enable real auth.
            </p>
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono">
              Email
            </label>
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@cinema.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono">
              Password
            </label>
            <Input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p className="text-sm text-[var(--color-ember-300)]">{error}</p>
          )}
          <Button
            type="submit"
            size="lg"
            disabled={loading || !isSupabaseConfigured}
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <p className="text-sm text-[var(--color-ink-300)] text-center">
          New here?{" "}
          <Link to="/signup" className="text-[var(--color-ember-300)] hover:underline">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
