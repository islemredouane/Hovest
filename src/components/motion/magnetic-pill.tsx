"use client";

import { motion } from "motion/react";
import { SPRING_TACTILE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Full-pill segmented liquid switcher aligned with HOVEST™ tab controls
 * using shared Framer Motion layoutId and tactile spring physics.
 */
export function LiquidToggle<T extends string>({
  options,
  value,
  onChange,
  layoutGroupId,
  className,
}: {
  options: { id: T; label: string; sub?: string; disabled?: boolean }[];
  value: T;
  onChange: (val: T) => void;
  layoutGroupId: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid gap-1 rounded-full border border-hairline bg-surface p-1.5",
        options.length === 2 ? "grid-cols-2" : "grid-cols-3",
        className
      )}
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={opt.disabled}
            onClick={() => onChange(opt.id)}
            className={cn(
              "relative z-10 flex min-h-12 min-w-0 flex-col items-center justify-center rounded-full px-3 sm:px-4 py-2 text-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
              active ? "text-emerald-ink" : "text-muted hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutGroupId}
                transition={SPRING_TACTILE}
                className="absolute inset-0 -z-10 rounded-full bg-emerald-brand shadow-xs"
              />
            )}
            <span className="truncate max-w-full font-sans text-xs sm:text-sm font-semibold leading-tight">
              {opt.label}
            </span>
            {opt.sub && (
              <span
                dir="ltr"
                className={cn(
                  "mt-0.5 font-mono text-[11px] leading-tight",
                  active ? "text-emerald-ink/85" : "text-muted"
                )}
              >
                {opt.sub}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
