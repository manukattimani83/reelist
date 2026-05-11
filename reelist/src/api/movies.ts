import type { Collection, Movie } from "@/types/movie"
import moviesData from "@/data/movies.json"
import collectionsData from "@/data/collections.json"

const movies: Movie[] = moviesData as Movie[]
const collections: Collection[] = collectionsData as Collection[]

// Simulate network latency so loading states are visible.
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms))

export async function getAllMovies(): Promise<Movie[]> {
  await wait(150)
  return movies
}

export async function getMovieById(id: string): Promise<Movie | null> {
  await wait(180)
  return movies.find((m) => m.id === id) ?? null
}

export async function getMoviesByIds(ids: string[]): Promise<Movie[]> {
  await wait(150)
  const map = new Map(movies.map((m) => [m.id, m]))
  return ids.map((id) => map.get(id)).filter((m): m is Movie => !!m)
}

export async function getCollection(id: string): Promise<{
  collection: Collection
  movies: Movie[]
} | null> {
  await wait(200)
  const c = collections.find((c) => c.id === id)
  if (!c) return null
  const ms = await getMoviesByIds(c.movieIds)
  return { collection: c, movies: ms }
}

export async function getAllCollections(): Promise<Collection[]> {
  await wait(120)
  return collections
}

export type SearchFilters = {
  query?: string
  genres?: string[]
  yearFrom?: number
  yearTo?: number
  minRating?: number
  sort?: "rating" | "year" | "title"
}

export async function searchMovies(filters: SearchFilters): Promise<Movie[]> {
  await wait(220)
  const q = filters.query?.trim().toLowerCase()
  let result = movies.slice()

  if (q) {
    result = result.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.director.toLowerCase().includes(q) ||
        m.cast.some((c) => c.toLowerCase().includes(q)) ||
        m.genres.some((g) => g.toLowerCase().includes(q))
    )
  }
  if (filters.genres && filters.genres.length > 0) {
    result = result.filter((m) =>
      filters.genres!.some((g) => m.genres.includes(g))
    )
  }
  if (filters.yearFrom !== undefined) {
    result = result.filter((m) => m.year >= filters.yearFrom!)
  }
  if (filters.yearTo !== undefined) {
    result = result.filter((m) => m.year <= filters.yearTo!)
  }
  if (filters.minRating !== undefined) {
    result = result.filter((m) => m.imdbRating >= filters.minRating!)
  }

  switch (filters.sort) {
    case "rating":
      result.sort((a, b) => b.imdbRating - a.imdbRating)
      break
    case "year":
      result.sort((a, b) => b.year - a.year)
      break
    case "title":
      result.sort((a, b) => a.title.localeCompare(b.title))
      break
  }

  return result
}

export async function getSimilarMovies(movieId: string): Promise<Movie[]> {
  await wait(180)
  const movie = movies.find((m) => m.id === movieId)
  if (!movie) return []
  return movies
    .filter((m) => m.id !== movieId)
    .map((m) => ({
      m,
      score:
        m.genres.filter((g) => movie.genres.includes(g)).length * 2 +
        (m.director === movie.director ? 3 : 0) +
        (Math.abs(m.year - movie.year) < 10 ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((x) => x.m)
}

export function getAllGenres(): string[] {
  const set = new Set<string>()
  movies.forEach((m) => m.genres.forEach((g) => set.add(g)))
  return Array.from(set).sort()
}
