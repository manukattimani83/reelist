import { useRef } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { MovieCard } from "./MovieCard"
import { Button } from "@/components/ui/Button"
import type { Movie } from "@/types/movie"

export function MovieRow({
  title,
  subtitle,
  movies,
  href,
}: {
  title: string
  subtitle?: string
  movies: Movie[]
  href?: string
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    const amount = el.clientWidth * 0.8
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" })
  }

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4 px-1">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl md:text-3xl text-[var(--color-ink-50)]">
              {title}
            </h2>
            {href && (
              <Link
                to={href}
                className="text-xs uppercase tracking-[0.18em] text-[var(--color-ember-300)] hover:text-[var(--color-ember-400)] flex items-center gap-1"
              >
                See all <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-[var(--color-ink-300)] mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <div className="hidden md:flex gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scroll-hide pb-2 -mx-4 px-4 scroll-smooth snap-x snap-mandatory"
      >
        {movies.map((m, i) => (
          <div
            key={m.id}
            className="flex-shrink-0 w-[160px] sm:w-[180px] md:w-[200px] snap-start"
          >
            <MovieCard movie={m} index={i} />
          </div>
        ))}
      </div>
    </section>
  )
}
