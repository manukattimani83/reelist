import { useMemo, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Search as SearchIcon, X, SlidersHorizontal } from "lucide-react"
import { searchMovies, getAllGenres } from "@/api/movies"
import { Input } from "@/components/ui/Input"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { Skeleton } from "@/components/ui/Skeleton"
import { MovieCard } from "@/components/movie/MovieCard"
import { useDebounce } from "@/hooks/useDebounce"
import type { SearchFilters } from "@/api/movies"

export function Search() {
  const [query, setQuery] = useState("")
  const [selectedGenres, setSelectedGenres] = useState<string[]>([])
  const [minRating, setMinRating] = useState<number>(0)
  const [sort, setSort] = useState<SearchFilters["sort"]>("rating")
  const [showFilters, setShowFilters] = useState(false)

  const debouncedQuery = useDebounce(query, 280)
  const genres = useMemo(() => getAllGenres(), [])

  const { data: results, isFetching } = useQuery({
    queryKey: ["search", debouncedQuery, selectedGenres, minRating, sort],
    queryFn: () =>
      searchMovies({
        query: debouncedQuery,
        genres: selectedGenres.length ? selectedGenres : undefined,
        minRating: minRating > 0 ? minRating : undefined,
        sort,
      }),
  })

  const toggleGenre = (g: string) =>
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    )

  const clearAll = () => {
    setQuery("")
    setSelectedGenres([])
    setMinRating(0)
    setSort("rating")
  }

  const hasFilters =
    query || selectedGenres.length > 0 || minRating > 0 || sort !== "rating"

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
          The archive
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-[var(--color-ink-50)] leading-[0.95] tracking-tight">
          Find your next film.
        </h1>
      </header>

      <div className="space-y-4">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-ink-300)]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, director, actor, or genre..."
            className="pl-12 pr-12 h-14 text-base"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-ink-300)] hover:text-[var(--color-ink-50)]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowFilters((s) => !s)}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
            {(selectedGenres.length > 0 || minRating > 0) && (
              <Badge variant="ember" className="ml-1">
                {selectedGenres.length + (minRating > 0 ? 1 : 0)}
              </Badge>
            )}
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--color-ink-300)] uppercase tracking-wider">
              Sort by
            </span>
            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as SearchFilters["sort"])
              }
              className="bg-[var(--color-ink-800)] border border-[var(--color-border-strong)] rounded-md px-3 py-1.5 text-sm text-[var(--color-ink-100)] focus:outline-none focus:border-[var(--color-ember-400)]"
            >
              <option value="rating">Rating</option>
              <option value="year">Year</option>
              <option value="title">Title</option>
            </select>
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearAll}>
                Clear
              </Button>
            )}
          </div>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-ink-800)]/40 p-5 space-y-5 overflow-hidden"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono mb-3">
                Genres
              </p>
              <div className="flex flex-wrap gap-2">
                {genres.map((g) => {
                  const active = selectedGenres.includes(g)
                  return (
                    <button
                      key={g}
                      onClick={() => toggleGenre(g)}
                      className={
                        "px-3 py-1 rounded-full text-xs uppercase tracking-wide transition-all " +
                        (active
                          ? "bg-[var(--color-ember-400)] text-[var(--color-ink-900)] font-medium"
                          : "bg-[var(--color-ink-700)] text-[var(--color-ink-200)] hover:bg-[var(--color-ink-600)] border border-[var(--color-border-strong)]")
                      }
                    >
                      {g}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ink-300)] font-mono mb-3">
                Minimum rating: {minRating > 0 ? minRating.toFixed(1) : "Any"}
              </p>
              <input
                type="range"
                min={0}
                max={9.5}
                step={0.5}
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="w-full accent-[var(--color-ember-400)]"
              />
            </div>
          </motion.div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-[var(--color-ink-300)]">
        <p>
          {isFetching
            ? "Searching..."
            : `${results?.length ?? 0} ${results?.length === 1 ? "film" : "films"} found`}
        </p>
      </div>

      {isFetching ? (
        <ResultsSkeleton />
      ) : results && results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
          {results.map((m, i) => (
            <MovieCard key={m.id} movie={m} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 space-y-3">
          <p className="font-display text-3xl text-[var(--color-ink-200)]">
            No films match those filters.
          </p>
          <p className="text-sm text-[var(--color-ink-400)]">
            Try a broader search, or clear the filters above.
          </p>
        </div>
      )}
    </div>
  )
}

function ResultsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="aspect-[2/3] rounded-[var(--radius-card)]" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  )
}
