import { cn } from "@/lib/utils"

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outline" | "ember"
}) {
  const styles = {
    default:
      "bg-[var(--color-ink-700)] text-[var(--color-ink-100)] border border-[var(--color-border-strong)]",
    outline:
      "border border-[var(--color-border-strong)] text-[var(--color-ink-200)]",
    ember:
      "bg-[var(--color-ember-400)]/15 text-[var(--color-ember-300)] border border-[var(--color-ember-400)]/30",
  }
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide uppercase",
        styles[variant],
        className
      )}
      {...props}
    />
  )
}
