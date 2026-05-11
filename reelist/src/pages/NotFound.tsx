import { Link } from "react-router-dom"
import { Button } from "@/components/ui/Button"

export function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-32 text-center space-y-6">
      <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
        404 · Frame missing
      </p>
      <h1 className="font-display text-6xl md:text-7xl leading-[0.95]">
        Cut to black.
      </h1>
      <p className="text-[var(--color-ink-200)]">
        The film you were looking for isn't in our archive.
      </p>
      <Button asChild>
        <Link to="/">Back to discovery</Link>
      </Button>
    </div>
  )
}
