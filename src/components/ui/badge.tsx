import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "emerald" | "lilac" | "concrete" | "signal" | "outline";
}

export function Badge({
  className,
  variant = "concrete",
  ...props
}: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    emerald: "bg-emerald-brand text-emerald-ink",
    lilac: "bg-lilac/90 text-[#111211]",
    concrete: "bg-surface text-ink border border-hairline",
    signal: "bg-signal text-white",
    outline: "border border-hairline text-muted bg-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
