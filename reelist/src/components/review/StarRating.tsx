import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Props = {
  value: number // 0 - 5 in 0.5 steps
  onChange?: (value: number) => void
  size?: "sm" | "md" | "lg"
  readonly?: boolean
  className?: string
}

const sizeMap = {
  sm: { star: 14, gap: 2 },
  md: { star: 22, gap: 4 },
  lg: { star: 32, gap: 6 },
}

export function StarRating({
  value,
  onChange,
  size = "md",
  readonly = false,
  className,
}: Props) {
  const [hover, setHover] = useState<number | null>(null)
  const display = hover ?? value
  const { star: starSize, gap } = sizeMap[size]

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>, i: number) => {
    if (readonly || !onChange) return
    const rect = e.currentTarget.getBoundingClientRect()
    const half = (e.clientX - rect.left) < rect.width / 2
    const newVal = i + (half ? 0.5 : 1)
    onChange(newVal)
  }

  const handleHover = (
    e: React.MouseEvent<HTMLButtonElement>,
    i: number
  ) => {
    if (readonly) return
    const rect = e.currentTarget.getBoundingClientRect()
    const half = (e.clientX - rect.left) < rect.width / 2
    setHover(i + (half ? 0.5 : 1))
  }

  return (
    <div
      className={cn("flex items-center", className)}
      style={{ gap }}
      onMouseLeave={() => setHover(null)}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = display - i
        return (
          <button
            key={i}
            type="button"
            disabled={readonly}
            onClick={(e) => handleClick(e, i)}
            onMouseMove={(e) => handleHover(e, i)}
            className={cn(
              "relative inline-block",
              !readonly && "cursor-pointer"
            )}
            style={{ width: starSize, height: starSize }}
            aria-label={`Rate ${i + 1} stars`}
          >
            {/* Empty star */}
            <Star
              size={starSize}
              className="text-[var(--color-ink-500)]"
              fill="currentColor"
            />
            {/* Filled star clipped */}
            <motion.div
              className="absolute inset-0 overflow-hidden"
              animate={{
                width:
                  filled >= 1
                    ? "100%"
                    : filled > 0
                      ? `${filled * 100}%`
                      : "0%",
              }}
              transition={{ duration: 0.15 }}
            >
              <Star
                size={starSize}
                className="text-[var(--color-ember-400)]"
                fill="currentColor"
              />
            </motion.div>
          </button>
        )
      })}
    </div>
  )
}

function Star({
  size,
  className,
  fill,
}: {
  size: number
  className?: string
  fill?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2 14.928 8.572 22 9.516 16.844 14.34 18.236 21.4 12 17.832 5.764 21.4 7.156 14.34 2 9.516 9.072 8.572z" />
    </svg>
  )
}
