import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { MoviePoster } from "./MoviePoster"
import type { Movie } from "@/types/movie"
import { cn } from "@/lib/utils"

export function MovieCard({
  movie,
  size = "md",
  index = 0,
  className,
}: {
  movie: Movie
  size?: "sm" | "md" | "lg"
  index?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.04, 0.6),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className={cn("group block", className)}
    >
      <Link
        to={`/movie/${movie.id}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ember-400)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-background)] rounded-[var(--radius-card)]"
      >
        <div className="relative transition-shadow duration-300 group-hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.7)]">
          <MoviePoster movie={movie} size={size} />
          <div className="absolute inset-0 rounded-[var(--radius-card)] ring-1 ring-inset ring-white/5 pointer-events-none" />
        </div>
        <div className="mt-3 px-1">
          <p className="text-sm font-medium text-[var(--color-ink-100)] truncate">
            {movie.title}
          </p>
          <p className="text-xs text-[var(--color-ink-300)] mt-0.5 truncate">
            {movie.year} · {movie.runtime}m · {movie.genres.slice(0, 2).join(", ")}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
