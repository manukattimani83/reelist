import { cn } from "@/lib/utils"
import type { Movie } from "@/types/movie"

type Size = "sm" | "md" | "lg"

const sizeClasses: Record<Size, string> = {
  sm: "p-4",
  md: "p-5",
  lg: "p-7",
}
const titleSizeClasses: Record<Size, string> = {
  sm: "text-lg leading-[1.05]",
  md: "text-2xl leading-[1.02]",
  lg: "text-4xl leading-[1.02]",
}
const metaSizeClasses: Record<Size, string> = {
  sm: "text-[10px]",
  md: "text-[11px]",
  lg: "text-xs",
}

export function MoviePoster({
  movie,
  size = "md",
  showMeta = true,
  className,
}: {
  movie: Movie
  size?: Size
  showMeta?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "relative w-full aspect-[2/3] overflow-hidden rounded-[var(--radius-card)] grain isolate",
        className
      )}
      style={{
        background: `linear-gradient(155deg, ${movie.posterColors[0]} 0%, ${movie.posterColors[1]} 100%)`,
      }}
    >
      {/* edge vignette */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)",
        }}
      />
      {/* film-burn accent */}
      <div
        className="absolute -top-1/3 -right-1/4 w-2/3 h-2/3 rounded-full blur-3xl z-0 opacity-30"
        style={{ background: movie.posterColors[0] }}
      />

      <div
        className={cn(
          "absolute inset-0 z-10 flex flex-col justify-between",
          sizeClasses[size]
        )}
      >
        <div className={cn("flex items-start justify-between gap-2")}>
          <div
            className={cn(
              "uppercase tracking-[0.2em] text-[var(--color-ink-50)]/60 font-mono",
              metaSizeClasses[size]
            )}
          >
            {movie.year}
          </div>
          <div
            className={cn(
              "flex items-center gap-1 text-[var(--color-ink-50)]/70 font-mono",
              metaSizeClasses[size]
            )}
          >
            <span className="text-[var(--color-ember-300)]">★</span>
            {movie.imdbRating.toFixed(1)}
          </div>
        </div>

        <div>
          <h3
            className={cn(
              "font-display font-medium text-[var(--color-ink-50)] text-balance tracking-tight",
              titleSizeClasses[size]
            )}
          >
            {movie.title}
          </h3>
          {showMeta && (
            <p
              className={cn(
                "mt-2 uppercase tracking-[0.18em] text-[var(--color-ink-50)]/50 font-mono",
                metaSizeClasses[size]
              )}
            >
              {movie.director}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
