import { useParams, Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState } from "react"
import { Plus, Check, Star as StarIcon, Pencil } from "lucide-react"
import { getMovieById, getSimilarMovies } from "@/api/movies"
import { MovieRow } from "@/components/movie/MovieRow"
import { MoviePoster } from "@/components/movie/MoviePoster"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Skeleton } from "@/components/ui/Skeleton"
import { StarRating } from "@/components/review/StarRating"
import { formatRuntime } from "@/lib/utils"
import { useListsStore } from "@/store/lists"
import { useReviewsStore } from "@/store/reviews"
import { useAuthStore } from "@/store/auth"
import { ReviewSection } from "@/components/review/ReviewSection"

export function Movie() {
  const { id } = useParams<{ id: string }>()
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 600], [0, 180])
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.3])

  const { data: movie, isLoading } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieById(id!),
    enabled: !!id,
  })

  const { data: similar } = useQuery({
    queryKey: ["similar", id],
    queryFn: () => getSimilarMovies(id!),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        <Skeleton className="h-[60vh] w-full rounded-2xl" />
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="font-display text-3xl">Film not found.</p>
        <Link to="/" className="text-[var(--color-ember-300)] mt-4 inline-block">
          ← Back home
        </Link>
      </div>
    )
  }

  return (
    <div className="pb-20">
      {/* Parallax hero */}
      <div
        ref={heroRef}
        className="relative h-[80vh] overflow-hidden grain"
        style={{
          background: `linear-gradient(165deg, ${movie.posterColors[0]} 0%, ${movie.posterColors[1]} 60%, var(--color-ink-900) 100%)`,
        }}
      >
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0"
        >
          <div
            className="absolute top-[20%] right-[-20%] w-[80%] h-[80%] rounded-full blur-3xl opacity-40"
            style={{ background: movie.posterColors[0] }}
          />
          <div
            className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-3xl opacity-30"
            style={{ background: movie.posterColors[1] }}
          />
        </motion.div>

        {/* Gradient mask at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[var(--color-ink-900)] via-[var(--color-ink-900)]/70 to-transparent" />

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex items-end pb-12">
          <div className="grid md:grid-cols-12 gap-8 w-full items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-3 hidden md:block"
            >
              <MoviePoster movie={movie} size="md" />
            </motion.div>

            <div className="md:col-span-9 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
                  {movie.year} · directed by {movie.director}
                </p>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display text-5xl md:text-6xl lg:text-7xl text-[var(--color-ink-50)] leading-[0.95] tracking-tight text-balance"
              >
                {movie.title}
              </motion.h1>
              {movie.tagline && (
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="font-display italic text-xl text-[var(--color-ink-200)]"
                >
                  "{movie.tagline}"
                </motion.p>
              )}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <div className="flex items-center gap-1.5 text-[var(--color-ember-300)]">
                  <StarIcon className="w-5 h-5 fill-current" />
                  <span className="font-mono text-lg">
                    {movie.imdbRating.toFixed(1)}
                  </span>
                </div>
                <span className="text-[var(--color-ink-300)]">·</span>
                <span className="text-sm text-[var(--color-ink-200)] font-mono">
                  {formatRuntime(movie.runtime)}
                </span>
                <span className="text-[var(--color-ink-300)]">·</span>
                <span className="text-sm text-[var(--color-ink-200)]">
                  {movie.language}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-2 pt-2"
              >
                {movie.genres.map((g) => (
                  <Badge key={g} variant="outline">
                    {g}
                  </Badge>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-10">
          <section>
            <h2 className="font-display text-3xl mb-4">Synopsis</h2>
            <p className="text-lg text-[var(--color-ink-200)] leading-relaxed text-balance max-w-2xl">
              {movie.plot}
            </p>
          </section>

          <section>
            <h2 className="font-display text-3xl mb-4">Cast</h2>
            <div className="flex flex-wrap gap-2">
              {movie.cast.map((c) => (
                <Badge key={c}>{c}</Badge>
              ))}
            </div>
          </section>

          <ReviewSection movieId={movie.id} />
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <MovieActions movieId={movie.id} />
        </aside>
      </div>

      {/* Similar movies */}
      {similar && similar.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-20">
          <MovieRow
            title="If you liked this"
            subtitle={`More from ${movie.director} and similar territory`}
            movies={similar}
          />
        </div>
      )}
    </div>
  )
}

function MovieActions({ movieId }: { movieId: string }) {
  const { lists, ensureDefaults, addToList, removeFromList } = useListsStore()
  const { user } = useAuthStore()
  const { myReviewFor } = useReviewsStore()
  const [showAdd, setShowAdd] = useState(false)

  // Ensure defaults exist
  if (lists.length === 0) ensureDefaults()

  const myReview = myReviewFor(user?.id ?? "local", movieId)

  return (
    <div className="sticky top-24 space-y-3 p-5 rounded-2xl bg-[var(--color-ink-800)]/60 backdrop-blur border border-[var(--color-border-strong)]">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono">
        Your library
      </p>

      {lists
        .filter((l) => l.isDefault)
        .map((l) => {
          const inList = l.movieIds.includes(movieId)
          return (
            <Button
              key={l.id}
              variant={inList ? "primary" : "secondary"}
              className="w-full justify-start"
              onClick={() =>
                inList
                  ? removeFromList(l.id, movieId)
                  : addToList(l.id, movieId)
              }
            >
              {inList ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {inList ? `In ${l.name}` : `Add to ${l.name}`}
            </Button>
          )
        })}

      <div className="h-px bg-[var(--color-border)] my-2" />

      {myReview ? (
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono">
            Your rating
          </p>
          <StarRating value={myReview.rating} readonly />
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => setShowAdd(true)}
          >
            <Pencil className="w-4 h-4" /> Edit review
          </Button>
        </div>
      ) : (
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            const el = document.getElementById("review-form")
            el?.scrollIntoView({ behavior: "smooth", block: "center" })
          }}
        >
          <Pencil className="w-4 h-4" /> Write a review
        </Button>
      )}

      {showAdd && (
        <p className="text-xs text-[var(--color-ink-300)]">
          Scroll to the review section below to edit.
        </p>
      )}
    </div>
  )
}
