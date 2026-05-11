import { useParams, Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { getCollection } from "@/api/movies"
import { MovieCard } from "@/components/movie/MovieCard"
import { Skeleton } from "@/components/ui/Skeleton"

export function CollectionPage() {
  const { id } = useParams<{ id: string }>()
  const { data, isLoading } = useQuery({
    queryKey: ["collection", id],
    queryFn: () => getCollection(id!),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-6">
        <Skeleton className="h-16 w-1/2" />
        <Skeleton className="h-6 w-1/3" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton
              key={i}
              className="aspect-[2/3] rounded-[var(--radius-card)]"
            />
          ))}
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="font-display text-3xl">Collection not found.</p>
        <Link to="/" className="text-[var(--color-ember-300)] mt-4 inline-block">
          ← Back home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-ember-300)] font-mono">
          Collection · {data.movies.length} films
        </p>
        <h1 className="font-display text-5xl md:text-7xl leading-[0.92] tracking-tight text-balance">
          {data.collection.name}
        </h1>
        {data.collection.subtitle && (
          <p className="font-display italic text-2xl text-[var(--color-ink-200)] max-w-2xl">
            {data.collection.subtitle}
          </p>
        )}
      </motion.header>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-8">
        {data.movies.map((m, i) => (
          <MovieCard key={m.id} movie={m} index={i} />
        ))}
      </div>
    </div>
  )
}
