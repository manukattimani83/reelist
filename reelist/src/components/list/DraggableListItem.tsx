import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Link } from "react-router-dom"
import { GripVertical, X, Star } from "lucide-react"
import type { Movie } from "@/types/movie"
import { formatRuntime, cn } from "@/lib/utils"

export function DraggableListItem({
  movie,
  position,
  onRemove,
}: {
  movie: Movie
  position: number
  onRemove: () => void
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: movie.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group flex items-center gap-4 p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-ink-800)]/50 transition-all",
        isDragging
          ? "shadow-2xl ring-2 ring-[var(--color-ember-400)] z-50 opacity-90 scale-[1.02]"
          : "hover:border-[var(--color-border-strong)] hover:bg-[var(--color-ink-800)]"
      )}
    >
      <button
        {...attributes}
        {...listeners}
        className="touch-none cursor-grab active:cursor-grabbing text-[var(--color-ink-400)] hover:text-[var(--color-ink-100)] transition-colors p-1"
        aria-label="Reorder"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      <div
        className="w-12 h-16 rounded-md flex-shrink-0 grain"
        style={{
          background: `linear-gradient(155deg, ${movie.posterColors[0]}, ${movie.posterColors[1]})`,
        }}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[var(--color-ember-300)]">
            #{position}
          </span>
          <Link
            to={`/movie/${movie.id}`}
            className="font-display text-lg text-[var(--color-ink-50)] hover:text-[var(--color-ember-300)] transition-colors truncate"
          >
            {movie.title}
          </Link>
        </div>
        <p className="text-xs text-[var(--color-ink-300)] mt-1 truncate">
          {movie.year} · {movie.director} · {formatRuntime(movie.runtime)}
        </p>
      </div>

      <div className="flex items-center gap-1.5 text-sm text-[var(--color-ember-300)] flex-shrink-0">
        <Star className="w-3.5 h-3.5 fill-current" />
        <span className="font-mono">{movie.imdbRating.toFixed(1)}</span>
      </div>

      <button
        onClick={onRemove}
        className="text-[var(--color-ink-400)] hover:text-[var(--color-ember-400)] opacity-0 group-hover:opacity-100 transition-opacity p-1"
        aria-label="Remove"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
