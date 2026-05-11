import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { useAuthStore } from "@/store/auth"
import { isSupabaseConfigured } from "@/lib/supabase"

export function SignUp() {
  const navigate = useNavigate()
  const { signUp, loading } = useAuthStore()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const result = await signUp(email, password, username)
    if (result.error) setError(result.error)
    else {
      setSuccess(true)
      setTimeout(() => navigate("/"), 1500)
    }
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
            Begin your archive
          </p>
          <h1 className="font-display text-4xl md:text-5xl leading-[0.95]">
            Join Reelist.
          </h1>
          <p className="text-[var(--color-ink-300)] mt-2">
            Track every film. Build the lists you'd defend.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="rounded-xl border border-[var(--color-ember-400)]/30 bg-[var(--color-ember-400)]/5 p-4 text-sm space-y-1">
            <p className="text-[var(--color-ember-300)] font-medium">
              Demo mode active
            </p>
            <p className="text-[var(--color-ink-200)] text-xs leading-relaxed">
              You can browse, rate, and build lists without signing up — your
              data lives in this browser.
            </p>
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono">
              Username
            </label>
            <Input
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="cinephile"
            />
          </div>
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
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </div>
          {error && (
            <p className="text-sm text-[var(--color-ember-300)]">{error}</p>
          )}
          {success && (
            <p className="text-sm text-emerald-400">
              Welcome to Reelist. Redirecting...
            </p>
          )}
          <Button
            type="submit"
            size="lg"
            disabled={loading || !isSupabaseConfigured}
            className="w-full"
          >
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="text-sm text-[var(--color-ink-300)] text-center">
          Already a member?{" "}
          <Link to="/signin" className="text-[var(--color-ember-300)] hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
