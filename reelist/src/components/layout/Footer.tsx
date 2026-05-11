import { Link } from "react-router-dom"

export function Footer() {
  return (
    <footer className="mt-32 border-t border-[var(--color-border)] py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <p className="font-display text-3xl text-[var(--color-ink-50)] max-w-md text-balance leading-[1.05]">
            Cinema is a matter of <em className="text-[var(--color-ember-400)]">what's in the frame</em> and what's out.
          </p>
          <p className="text-xs text-[var(--color-ink-400)] font-mono uppercase tracking-[0.18em]">
            — Martin Scorsese
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[var(--color-ink-300)]">
          <Link to="/" className="hover:text-[var(--color-ink-50)]">Discover</Link>
          <Link to="/search" className="hover:text-[var(--color-ink-50)]">Browse</Link>
          <Link to="/lists" className="hover:text-[var(--color-ink-50)]">My Lists</Link>
          <Link to="/feed" className="hover:text-[var(--color-ink-50)]">Feed</Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between gap-2 text-xs text-[var(--color-ink-400)]">
        <p>© Reelist · A portfolio project</p>
        <p className="font-mono">Built with React · TS · Supabase</p>
      </div>
    </footer>
  )
}
