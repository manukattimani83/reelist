import { useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Film, Star as StarIcon, BookmarkPlus } from "lucide-react"
import { useReviewsStore } from "@/store/reviews"
import { useListsStore } from "@/store/lists"
import { getMoviesByIds } from "@/api/movies"
import { StarRating } from "@/components/review/StarRating"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { timeAgo } from "@/lib/utils"

type Activity =
  | { kind: "review"; id: string; movieId: string; rating: number; content: string; createdAt: string }
  | { kind: "list-add"; id: string; movieId: string; listName: string; createdAt: string }

export function Feed() {
  const { reviews } = useReviewsStore()
  const { lists } = useListsStore()

  const activities: Activity[] = useMemo(() => {
    const reviewActs: Activity[] = reviews.map((r) => ({
      kind: "review",
      id: r.id,
      movieId: r.movieId,
      rating: r.rating,
      content: r.content,
      createdAt: r.createdAt,
    }))
    return reviewActs.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }, [reviews, lists])

  const movieIds = useMemo(
    () => Array.from(new Set(activities.map((a) => a.movieId))),
    [activities]
  )

  const { data: movies } = useQuery({
    queryKey: ["feed-movies", movieIds],
    queryFn: () => getMoviesByIds(movieIds),
    enabled: movieIds.length > 0,
  })

  const movieMap = useMemo(
    () => new Map(movies?.map((m) => [m.id, m]) ?? []),
    [movies]
  )

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
          Your reel
        </p>
        <h1 className="font-display text-5xl md:text-6xl leading-[0.95]">
          What you've been watching.
        </h1>
        <p className="text-[var(--color-ink-200)]">
          A running record of your ratings and reviews. Eventually this is
          where the films your follows watch will surface too.
        </p>
      </header>

      {activities.length === 0 ? (
        <div className="text-center py-20 space-y-3 rounded-2xl border border-dashed border-[var(--color-border-strong)]">
          <Film className="w-12 h-12 text-[var(--color-ink-500)] mx-auto" />
          <p className="font-display text-2xl text-[var(--color-ink-200)]">
            Nothing here yet.
          </p>
          <p className="text-sm text-[var(--color-ink-400)]">
            Rate a film to start your timeline.
          </p>
          <Link
            to="/"
            className="inline-block mt-3 text-sm text-[var(--color-ember-300)] hover:underline"
          >
            Browse films →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((a, i) => {
            const movie = movieMap.get(a.movieId)
            if (!movie) return null
            return (
              <motion.article
                key={a.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="flex gap-4 p-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-ink-800)]/40"
              >
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarFallback className="bg-[var(--color-ember-400)] text-[var(--color-ink-900)] font-medium">
                    Y
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-[var(--color-ink-100)] font-medium">
                      You
                    </span>
                    {a.kind === "review" ? (
                      <>
                        <StarIcon className="w-3 h-3 text-[var(--color-ember-400)]" />
                        <span className="text-[var(--color-ink-300)]">
                          rated
                        </span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-3 h-3 text-[var(--color-ember-400)]" />
                        <span className="text-[var(--color-ink-300)]">
                          added to {a.kind === "list-add" ? a.listName : ""}
                        </span>
                      </>
                    )}
                    <Link
                      to={`/movie/${movie.id}`}
                      className="text-[var(--color-ink-50)] font-medium hover:text-[var(--color-ember-300)]"
                    >
                      {movie.title}
                    </Link>
                    <span className="text-[var(--color-ink-400)] text-xs font-mono ml-auto">
                      {timeAgo(a.createdAt)}
                    </span>
                  </div>

                  {a.kind === "review" && (
                    <>
                      <StarRating value={a.rating} readonly size="sm" />
                      {a.content && (
                        <p className="text-[15px] text-[var(--color-ink-200)] leading-relaxed text-balance">
                          {a.content}
                        </p>
                      )}
                    </>
                  )}
                </div>

                <Link to={`/movie/${movie.id}`} className="flex-shrink-0">
                  <div
                    className="w-14 h-20 rounded-md grain"
                    style={{
                      background: `linear-gradient(155deg, ${movie.posterColors[0]}, ${movie.posterColors[1]})`,
                    }}
                  />
                </Link>
              </motion.article>
            )
          })}
        </div>
      )}
    </div>
  )
}
