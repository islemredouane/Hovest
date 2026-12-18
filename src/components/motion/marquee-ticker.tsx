"use client";

import { cn } from "@/lib/utils";

/**
 * Continuous architectural spec ticker with hover pause (Animata + Fancy style).
 */
export function MarqueeTicker({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden border-y border-hairline bg-emerald-brand text-emerald-ink py-3 select-none",
        className
      )}
    >
      <div className="animate-hovest-marquee items-center gap-8 group-hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 font-mono text-xs font-medium uppercase tracking-[0.18em] whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-lilac" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
