import { useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { useAuthStore } from "@/store/auth"
import { useReviewsStore } from "@/store/reviews"
import { useListsStore } from "@/store/lists"
import { getMoviesByIds } from "@/api/movies"
import { ReviewCard } from "@/components/review/ReviewCard"
import { MovieCard } from "@/components/movie/MovieCard"

export function Profile() {
  const { user } = useAuthStore()
  const userId = user?.id ?? "local"
  const username = user?.email?.split("@")[0] ?? "Cinephile"

  const { getByUser } = useReviewsStore()
  const { lists } = useListsStore()
  const reviews = useMemo(() => getByUser(userId), [getByUser, userId])

  const totalWatched =
    lists.find((l) => l.kind === "watched")?.movieIds.length ?? 0
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0

  const recentMovieIds = useMemo(
    () =>
      Array.from(new Set(reviews.slice(0, 6).map((r) => r.movieId))).slice(
        0,
        6
      ),
    [reviews]
  )

  const { data: recentMovies } = useQuery({
    queryKey: ["profile-recent", recentMovieIds],
    queryFn: () => getMoviesByIds(recentMovieIds),
    enabled: recentMovieIds.length > 0,
  })

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end gap-6"
      >
        <Avatar className="h-24 w-24 ring-2 ring-[var(--color-ember-400)]">
          <AvatarFallback className="bg-[var(--color-ember-400)] text-[var(--color-ink-900)] text-3xl font-display">
            {username[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
            Member since 2026
          </p>
          <h1 className="font-display text-5xl md:text-6xl mt-2 leading-[0.95]">
            @{username}
          </h1>
          <p className="text-[var(--color-ink-300)] mt-2 max-w-md">
            Watching the world, one frame at a time.
          </p>
        </div>
      </motion.header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        <Stat label="Reviews" value={reviews.length} />
        <Stat label="Watched" value={totalWatched} />
        <Stat
          label="Avg rating"
          value={avgRating > 0 ? avgRating.toFixed(1) : "—"}
        />
      </div>

      {/* Recent activity */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl">Recently rated</h2>
        {recentMovies && recentMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {recentMovies.map((m, i) => (
              <MovieCard key={m.id} movie={m} index={i} size="sm" />
            ))}
          </div>
        ) : (
          <p className="text-[var(--color-ink-400)]">
            Nothing rated yet —{" "}
            <Link
              to="/search"
              className="text-[var(--color-ember-300)] hover:underline"
            >
              browse the archive
            </Link>{" "}
            to get started.
          </p>
        )}
      </section>

      {/* Reviews list */}
      <section className="space-y-4">
        <h2 className="font-display text-3xl">Your reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-[var(--color-ink-400)]">
            Your written reviews will appear here.
          </p>
        ) : (
          <div className="space-y-3">
            {reviews.map((r, i) => (
              <ReviewCard
                key={r.id}
                review={r}
                authorName="You"
                index={i}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-ink-800)]/40 p-6 text-center">
      <p className="font-display text-4xl md:text-5xl text-[var(--color-ember-400)]">
        {value}
      </p>
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono mt-2">
        {label}
      </p>
    </div>
  )
}
