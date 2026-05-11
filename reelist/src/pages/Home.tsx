import { useQuery } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { getAllCollections, getAllMovies, getCollection } from "@/api/movies"
import { MovieRow } from "@/components/movie/MovieRow"
import { Skeleton } from "@/components/ui/Skeleton"
import { Button } from "@/components/ui/Button"
import { MoviePoster } from "@/components/movie/MoviePoster"

export function Home() {
  const { data: collections, isLoading: loadingCollections } = useQuery({
    queryKey: ["collections"],
    queryFn: getAllCollections,
  })

  const { data: allMovies } = useQuery({
    queryKey: ["movies", "all"],
    queryFn: getAllMovies,
  })

  // Featured movie for hero — highest-rated 2023+ film
  const featured =
    allMovies
      ?.filter((m) => m.year >= 2022)
      .sort((a, b) => b.imdbRating - a.imdbRating)[0] ?? allMovies?.[0]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-20">
      {/* Hero — editorial */}
      <section className="pt-12 md:pt-20 pb-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end">
          <div className="lg:col-span-7 space-y-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs uppercase tracking-[0.32em] text-[var(--color-ember-300)] font-mono"
            >
              Vol. I — Issue 01
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl lg:text-7xl text-[var(--color-ink-50)] leading-[0.95] tracking-tight text-balance"
            >
              Cinema, kept like <em className="text-[var(--color-ember-400)]">a notebook</em>.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[var(--color-ink-200)] max-w-xl leading-relaxed"
            >
              Track what you've watched. Rate what stayed with you. Build the
              lists that say something about you — and find people who watch
              the way you do.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <Button size="lg" asChild>
                <Link to="/signup">
                  Start your reel <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/search">Browse the archive</Link>
              </Button>
            </motion.div>
          </div>

          {featured && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <Link to={`/movie/${featured.id}`} className="block group">
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-ember-300)] font-mono mb-3">
                    Featured this week
                  </p>
                  <div className="transition-transform group-hover:-translate-y-1 duration-500">
                    <MoviePoster movie={featured} size="lg" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* Collections */}
      {loadingCollections ? (
        <RowSkeletons />
      ) : (
        collections?.map((c) => (
          <CollectionRow key={c.id} collectionId={c.id} />
        ))
      )}
    </div>
  )
}

function CollectionRow({ collectionId }: { collectionId: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ["collection", collectionId],
    queryFn: () => getCollection(collectionId),
  })

  if (isLoading || !data) return <RowSkeleton />

  return (
    <MovieRow
      title={data.collection.name}
      subtitle={data.collection.subtitle}
      movies={data.movies}
      href={`/collection/${data.collection.id}`}
    />
  )
}

function RowSkeletons() {
  return (
    <div className="space-y-20">
      <RowSkeleton />
      <RowSkeleton />
      <RowSkeleton />
    </div>
  )
}

function RowSkeleton() {
  return (
    <section className="space-y-4">
      <Skeleton className="h-8 w-64" />
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton
            key={i}
            className="flex-shrink-0 w-[180px] aspect-[2/3] rounded-[var(--radius-card)]"
          />
        ))}
      </div>
    </section>
  )
}
