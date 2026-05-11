import { motion } from "framer-motion"
import { Heart, Trash2 } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/Avatar"
import { StarRating } from "./StarRating"
import { Button } from "@/components/ui/Button"
import { timeAgo } from "@/lib/utils"
import { useReviewsStore } from "@/store/reviews"
import { useAuthStore } from "@/store/auth"
import type { Review } from "@/types/review"

export function ReviewCard({
  review,
  authorName,
  index = 0,
}: {
  review: Review
  authorName?: string
  index?: number
}) {
  const { user } = useAuthStore()
  const { deleteReview, updateReview } = useReviewsStore()
  const isMine = (user?.id ?? "local") === review.userId

  const toggleLike = () => {
    updateReview(review.id, {
      likeCount: (review.likeCount ?? 0) + (review.isLikedByMe ? -1 : 1),
      isLikedByMe: !review.isLikedByMe,
    })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-ink-800)]/40 p-5 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-[var(--color-ember-400)] text-[var(--color-ink-900)] font-medium">
              {(authorName ?? "You").slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-[var(--color-ink-50)]">
              {authorName ?? "You"}{" "}
              {isMine && (
                <span className="text-xs text-[var(--color-ink-400)] font-normal">
                  · your review
                </span>
              )}
            </p>
            <p className="text-xs text-[var(--color-ink-400)] font-mono">
              {timeAgo(review.createdAt)}
            </p>
          </div>
        </div>
        <StarRating value={review.rating} readonly size="sm" />
      </div>

      {review.content && (
        <p className="text-[15px] text-[var(--color-ink-200)] leading-relaxed text-balance">
          {review.content}
        </p>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-[var(--color-border)]">
        <button
          onClick={toggleLike}
          className="flex items-center gap-1.5 text-xs text-[var(--color-ink-300)] hover:text-[var(--color-ember-300)] transition-colors"
        >
          <Heart
            className={`w-4 h-4 ${review.isLikedByMe ? "fill-[var(--color-ember-400)] text-[var(--color-ember-400)]" : ""}`}
          />
          <span>{review.likeCount ?? 0}</span>
        </button>
        {isMine && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => deleteReview(review.id)}
            className="text-[var(--color-ink-400)] hover:text-[var(--color-ember-400)]"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </motion.article>
  )
}
