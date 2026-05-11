import * as React from "react"
import { cn } from "@/lib/utils"

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-11 w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-ink-800)] px-4 py-2 text-sm text-[var(--color-ink-50)] placeholder:text-[var(--color-ink-300)] focus-visible:outline-none focus-visible:border-[var(--color-ember-400)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember-400)]/30 transition-all disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
))
Input.displayName = "Input"
