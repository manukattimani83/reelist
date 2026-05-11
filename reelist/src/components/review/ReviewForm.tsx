import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { StarRating } from "./StarRating"
import { useReviewsStore } from "@/store/reviews"
import { useAuthStore } from "@/store/auth"
import type { Review } from "@/types/review"

export function ReviewForm({
  movieId,
  existing,
  onDone,
}: {
  movieId: string
  existing?: Review
  onDone?: () => void
}) {
  const { user } = useAuthStore()
  const userId = user?.id ?? "local"
  const { addReview, updateReview } = useReviewsStore()

  const [rating, setRating] = useState(existing?.rating ?? 0)
  const [content, setContent] = useState(existing?.content ?? "")
  const [error, setError] = useState<string | null>(null)

  const submit = () => {
    if (rating === 0) {
      setError("Pick a rating before posting.")
      return
    }
    setError(null)
    if (existing) {
      updateReview(existing.id, { rating, content })
    } else {
      addReview({ userId, movieId, rating, content })
    }
    onDone?.()
  }

  return (
    <motion.div
      id="review-form"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-ink-800)]/50 p-6 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl">
          {existing ? "Update your review" : "Write a review"}
        </h3>
        <StarRating value={rating} onChange={setRating} size="md" />
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What did you think? No spoilers — or warn us first."
        rows={5}
        className="w-full rounded-lg bg-[var(--color-ink-900)] border border-[var(--color-border-strong)] p-4 text-[var(--color-ink-100)] placeholder:text-[var(--color-ink-400)] focus:outline-none focus:border-[var(--color-ember-400)] resize-none"
      />
      {error && (
        <p className="text-sm text-[var(--color-ember-300)]">{error}</p>
      )}
      <div className="flex justify-end gap-2">
        {onDone && (
          <Button variant="ghost" onClick={onDone}>
            Cancel
          </Button>
        )}
        <Button onClick={submit}>
          {existing ? "Save changes" : "Post review"}
        </Button>
      </div>
    </motion.div>
  )
}
