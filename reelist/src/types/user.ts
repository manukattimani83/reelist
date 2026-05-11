export type Profile = {
  id: string
  username: string
  bio: string | null
  avatarUrl: string | null
  createdAt: string
}

export type MovieList = {
  id: string
  userId: string
  name: string
  description?: string
  isDefault: boolean // watching/watched/wishlist
  kind?: "watching" | "watched" | "wishlist" | "custom"
  movieIds: string[]
  createdAt: string
}
