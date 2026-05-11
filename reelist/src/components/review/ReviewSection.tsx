import { useState } from "react"
import { ReviewForm } from "./ReviewForm"
import { ReviewCard } from "./ReviewCard"
import { useReviewsStore } from "@/store/reviews"
import { useAuthStore } from "@/store/auth"
import { Button } from "@/components/ui/Button"
import { Pencil } from "lucide-react"

export function ReviewSection({ movieId }: { movieId: string }) {
  const { user } = useAuthStore()
  const userId = user?.id ?? "local"
  const { getByMovie, myReviewFor } = useReviewsStore()
  const reviews = getByMovie(movieId)
  const mine = myReviewFor(userId, movieId)

  const [editing, setEditing] = useState(false)
  const showForm = editing || !mine

  return (
    <section>
      <div className="flex items-end justify-between gap-4 mb-6">
        <h2 className="font-display text-3xl">
          {reviews.length === 0
            ? "Be the first to review"
            : `${reviews.length} review${reviews.length === 1 ? "" : "s"}`}
        </h2>
        {mine && !editing && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditing(true)}
          >
            <Pencil className="w-3.5 h-3.5" /> Edit yours
          </Button>
        )}
      </div>

      {showForm && (
        <div className="mb-6">
          <ReviewForm
            movieId={movieId}
            existing={editing ? mine : undefined}
            onDone={editing ? () => setEditing(false) : undefined}
          />
        </div>
      )}

      <div className="space-y-3">
        {reviews.map((r, i) => (
          <ReviewCard
            key={r.id}
            review={r}
            authorName={r.userId === "local" ? "You" : "Anonymous"}
            index={i}
          />
        ))}
      </div>
    </section>
  )
}
