import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)] disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-ember-400)] text-[var(--color-ink-900)] hover:bg-[var(--color-ember-300)] active:scale-[0.98] shadow-[0_4px_24px_-4px_rgba(255,122,61,0.4)]",
        secondary:
          "bg-[var(--color-ink-700)] text-[var(--color-ink-50)] hover:bg-[var(--color-ink-600)] border border-[var(--color-border-strong)]",
        ghost:
          "text-[var(--color-ink-100)] hover:bg-[var(--color-ink-700)] hover:text-[var(--color-ink-50)]",
        outline:
          "border border-[var(--color-border-strong)] text-[var(--color-ink-100)] hover:bg-[var(--color-ink-700)] hover:border-[var(--color-ink-300)]",
        link:
          "text-[var(--color-ember-300)] underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-md",
        md: "h-10 px-5 text-sm rounded-lg",
        lg: "h-12 px-7 text-base rounded-lg",
        icon: "h-10 w-10 rounded-lg",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
)

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { buttonVariants }
