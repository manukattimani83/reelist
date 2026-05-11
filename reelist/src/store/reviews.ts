import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Review } from "@/types/review"

type ReviewsState = {
  reviews: Review[]
  addReview: (data: Omit<Review, "id" | "createdAt">) => Review
  updateReview: (id: string, patch: Partial<Review>) => void
  deleteReview: (id: string) => void
  getByMovie: (movieId: string) => Review[]
  getByUser: (userId: string) => Review[]
  myReviewFor: (userId: string, movieId: string) => Review | undefined
}

export const useReviewsStore = create<ReviewsState>()(
  persist(
    (set, get) => ({
      reviews: [],

      addReview: (data) => {
        const review: Review = {
          ...data,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          likeCount: 0,
        }
        set((s) => ({ reviews: [review, ...s.reviews] }))
        return review
      },

      updateReview: (id, patch) =>
        set((s) => ({
          reviews: s.reviews.map((r) =>
            r.id === id
              ? { ...r, ...patch, updatedAt: new Date().toISOString() }
              : r
          ),
        })),

      deleteReview: (id) =>
        set((s) => ({ reviews: s.reviews.filter((r) => r.id !== id) })),

      getByMovie: (movieId) =>
        get().reviews.filter((r) => r.movieId === movieId),

      getByUser: (userId) =>
        get().reviews.filter((r) => r.userId === userId),

      myReviewFor: (userId, movieId) =>
        get().reviews.find(
          (r) => r.userId === userId && r.movieId === movieId
        ),
    }),
    { name: "reelist-reviews-v1" }
  )
)
