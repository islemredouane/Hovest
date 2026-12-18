"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import type { Locale } from "@/lib/i18n/config";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";
import { cn, formatDZD } from "@/lib/utils";

/**
 * Mouse-following subtle editorial spotlight card for desktop fine-pointer devices.
 * Preserves exact layout & geometry while adding tactile surface depth.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={cn("relative", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-300 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(10, 86, 73, 0.11), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Rolling numeric DZD currency readout with smooth popLayout vertical slide.
 */
export function AnimatedPrice({
  amountDzd,
  locale,
  className,
}: {
  amountDzd: number;
  locale: Locale;
  className?: string;
}) {
  const formatted = formatDZD(amountDzd, locale);

  return (
    <span dir="ltr" className={cn("relative inline-flex overflow-hidden tabular-nums", className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={formatted}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className="inline-block"
        >
          {formatted}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Subtle desktop-only magnetic wrapper (+/- 4px spring pull) for primary CTAs.
 */
export function MagneticWrapper({
  children,
  className,
  strength = 4,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING_TACTILE);
  const sy = useSpring(y, SPRING_TACTILE);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * strength;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * strength;
    x.set(dx);
    y.set(dy);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Tasteful 6-dot emerald/lilac radial micro-burst for confirmation & poll votes.
 */
export function MicroBurst({ triggerKey }: { triggerKey: string | number | null }) {
  if (!triggerKey) return null;

  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <span
      key={triggerKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {angles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const tx = Math.cos(rad) * 26;
        const ty = Math.sin(rad) * 26;
        return (
          <motion.span
            key={deg}
            initial={{ x: 0, y: 0, scale: 0.9, opacity: 0.95 }}
            animate={{ x: tx, y: ty, scale: 0, opacity: 0 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className={cn(
              "absolute h-1.5 w-1.5 rounded-full",
              idx % 2 === 0 ? "bg-emerald-brand" : "bg-lilac"
            )}
          />
        );
      })}
    </span>
  );
}

/**
 * Shimmer skeleton matching AtelierTicket proportions during server order lookup.
 */
export function ReceiptSkeleton() {
  return (
    <div className="rounded-3xl border border-hairline bg-elevated p-5 sm:p-8 space-y-6">
      <div className="flex items-center justify-between gap-4 border-b border-dashed border-hairline pb-5">
        <div className="space-y-2">
          <div className="hovest-skeleton h-3 w-28 rounded-full" />
          <div className="hovest-skeleton h-7 w-40 rounded-xl" />
        </div>
        <div className="hovest-skeleton h-7 w-32 rounded-full" />
      </div>
      <div className="hovest-skeleton h-16 w-full rounded-2xl" />
      <div className="space-y-2.5 border-b border-dashed border-hairline pb-5">
        <div className="hovest-skeleton h-4 w-3/4 rounded-lg" />
        <div className="hovest-skeleton h-4 w-1/2 rounded-lg" />
      </div>
      <div className="flex flex-col items-center gap-2 pt-2">
        <div className="hovest-skeleton h-8 w-44 rounded-lg" />
        <div className="hovest-skeleton h-9 w-48 rounded-full mt-2" />
      </div>
    </div>
  );
}
