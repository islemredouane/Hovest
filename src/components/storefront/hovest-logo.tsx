"use client";

import { cn } from "@/lib/utils";
import { useHovestStore } from "@/lib/store/hovest-store";

/**
 * Official HOVEST™ PNG wordmark extracted directly from Hovest.png,
 * automatically switching ink contrast between light limestone and dark studio modes.
 */
export function HovestWordmark({
  className,
  showTagline = false,
  forceWhite = false,
}: {
  className?: string;
  showTagline?: boolean;
  forceWhite?: boolean;
}) {
  const theme = useHovestStore((s) => s.theme);
  const useWhite = forceWhite || theme === "dark";

  return (
    <div className={cn("inline-flex items-center select-none", className)}>
      <img
        src={
          useWhite
            ? "/images/hovest/hovest-wordmark-white.png"
            : "/images/hovest/hovest-wordmark-dark.png"
        }
        alt="HOVEST™ — Wear Your Narrative"
        decoding="async"
        className={cn(
          "w-auto object-contain transition-opacity",
          showTagline ? "h-8 sm:h-10" : "h-6 sm:h-7"
        )}
      />
    </div>
  );
}

/**
 * Official HOVEST™ circular Emerald-Teal badge from Hovest.png.
 */
export function HovestEmblem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full ring-1 ring-hairline shadow-sm shrink-0",
        className
      )}
    >
      <img
        src="/images/hovest/hovest-badge.png"
        alt="HOVEST™ Emblem"
        width={44}
        height={44}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
