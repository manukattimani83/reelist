export type Movie = {
  id: string // imdb-style id
  title: string
  year: number
  runtime: number // minutes
  genres: string[]
  director: string
  cast: string[]
  plot: string
  tagline?: string
  poster: string // poster URL (use gradient placeholders for offline)
  backdrop: string // landscape URL or gradient
  posterColors: [string, string] // gradient stops for fallback / blur backdrop
  imdbRating: number // 0-10
  language: string
  collections?: string[] // e.g. ["top-100", "2024-picks", "a24"]
}

export type Collection = {
  id: string
  name: string
  subtitle?: string
  movieIds: string[]
}

export type Genre = {
  id: string
  name: string
}
