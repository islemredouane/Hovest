import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 text-center leading-snug font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98] cursor-pointer",
  {
    variants: {
      variant: {
        emerald:
          "bg-emerald-brand text-emerald-ink hover:brightness-110 shadow-sm",
        tinted:
          "border border-emerald-brand/35 bg-emerald-brand/12 text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink font-semibold",
        primary:
          "bg-ink text-canvas hover:opacity-90",
        outline:
          "border border-ink/20 bg-surface/55 text-ink hover:border-emerald-brand hover:bg-emerald-brand/10 hover:text-emerald-brand",
        lilac:
          "bg-lilac text-[#111211] hover:brightness-105 font-semibold",
        ghost: "bg-transparent text-ink hover:bg-surface/70",
      },
      size: {
        sm: "min-h-10 px-4 py-2 text-xs sm:text-sm rounded-full",
        md: "min-h-11 px-6 py-2.5 text-sm rounded-full",
        lg: "min-h-13 px-6 sm:px-8 py-3 text-sm sm:text-base rounded-full",
        icon: "h-11 w-11 shrink-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "emerald",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";
