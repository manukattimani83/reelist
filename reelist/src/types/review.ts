export type Review = {
  id: string
  userId: string
  movieId: string
  rating: number // 0.5 - 5 in 0.5 steps
  content: string
  createdAt: string
  updatedAt?: string
  likeCount?: number
  isLikedByMe?: boolean
}

export type ReviewWithAuthor = Review & {
  author: {
    id: string
    username: string
    avatarUrl: string | null
  }
}
