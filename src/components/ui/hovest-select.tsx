"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Search } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface HovestSelectOption {
  value: string;
  label: string;
  /** Optional compact badge shown in monospace (e.g. "31") */
  badge?: string;
  /** Optional trailing metadata (e.g. "600 DA") */
  meta?: string;
  /** Extra keywords matched during inline search */
  keywords?: string;
}

/**
 * Custom architectural HOVEST™ Select dropdown:
 * - Zero native OS popup or default Windows blue highlight.
 * - Theme-aware canvas/elevated surfaces with emerald active selection.
 * - Inline live search for long lists (e.g. 58 Wilayas) + keyboard navigation (↑ ↓ Enter Esc).
 * - Lenis-safe isolated scrolling (data-lenis-prevent + overscroll-contain) and automatic top/bottom flip.
 */
export function HovestSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select...",
  searchPlaceholder = "Rechercher...",
  searchable,
  isRtl = false,
  size = "md",
  ariaLabel,
  className,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: HovestSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  searchable?: boolean;
  isRtl?: boolean;
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}) {
  const generatedId = useId();
  const listboxId = `${id ?? generatedId}-listbox`;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openUpward, setOpenUpward] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const enableSearch = searchable ?? options.length > 8;
  const selectedOption = options.find((o) => o.value === value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(q) ||
        o.value.toLowerCase().includes(q) ||
        (o.badge?.toLowerCase().includes(q) ?? false) ||
        (o.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [options, query]);

  const toggleOpen = () => {
    if (!open && rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 290 && rect.top > spaceBelow);
      const selectedIdx = options.findIndex((o) => o.value === value);
      setHighlightedIdx(selectedIdx >= 0 ? selectedIdx : 0);
      setQuery("");
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onEscape);

    const raf = requestAnimationFrame(() => {
      if (enableSearch) {
        searchInputRef.current?.focus({ preventScroll: true });
      }
      const activeEl = listRef.current?.querySelector<HTMLElement>("[data-selected='true']");
      activeEl?.scrollIntoView({ block: "nearest" });
    });

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onEscape);
      cancelAnimationFrame(raf);
    };
  }, [open, enableSearch]);

  const selectValue = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleOpen();
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((prev) => Math.min(filtered.length - 1, prev + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((prev) => Math.max(0, prev - 1));
    } else if (e.key === "Enter" && filtered[highlightedIdx]) {
      e.preventDefault();
      selectValue(filtered[highlightedIdx].value);
    }
  };

  return (
    <div
      ref={rootRef}
      dir={isRtl ? "rtl" : "ltr"}
      onKeyDown={handleKeyDown}
      className={cn("relative w-full", isRtl && "locale-ar", className)}
    >
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        onClick={toggleOpen}
        className={cn(
          "flex w-full items-center justify-between gap-2.5 rounded-xl border text-start transition-colors cursor-pointer focus:outline-none",
          size === "sm" ? "px-3 py-2 text-xs" : "px-3.5 py-2.5 text-sm",
          open
            ? "border-emerald-brand bg-elevated ring-2 ring-emerald-brand/15"
            : "border-hairline bg-surface/60 hover:border-emerald-brand/60"
        )}
      >
        <span className="flex min-w-0 items-center gap-2">
          {selectedOption?.badge && (
            <span className="inline-flex shrink-0 items-center rounded-md border border-hairline bg-canvas px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-brand">
              {selectedOption.badge}
            </span>
          )}
          <span className="truncate font-medium text-ink">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>

        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open && "rotate-180 text-emerald-brand"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, scale: 0.97, y: openUpward ? 6 : -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: openUpward ? 4 : -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className={cn(
              "absolute inset-x-0 z-50 overflow-hidden rounded-2xl border border-hairline bg-canvas/98 backdrop-blur-xl shadow-2xl",
              openUpward ? "bottom-full mb-2" : "top-full mt-2"
            )}
          >
            {enableSearch && (
              <div className="flex items-center gap-2 border-b border-hairline bg-surface/50 px-3 py-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setHighlightedIdx(0);
                  }}
                  placeholder={searchPlaceholder}
                  className="w-full min-w-0 bg-transparent text-xs text-ink placeholder:text-muted focus:outline-none"
                />
              </div>
            )}

            <div
              ref={listRef}
              data-lenis-prevent="true"
              className="max-h-60 overflow-y-auto overscroll-contain p-1.5 space-y-0.5"
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-muted">
                  {isRtl ? "لا توجد نتائج" : "Aucun résultat"}
                </p>
              ) : (
                filtered.map((opt, idx) => {
                  const selected = opt.value === value;
                  const active = idx === highlightedIdx;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      data-selected={selected}
                      onMouseEnter={() => setHighlightedIdx(idx)}
                      onClick={() => selectValue(opt.value)}
                      className={cn(
                        "flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-start text-xs sm:text-sm transition-colors cursor-pointer",
                        selected
                          ? "bg-emerald-brand text-emerald-ink font-semibold"
                          : active
                          ? "bg-surface text-ink"
                          : "text-ink hover:bg-surface"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {opt.badge && (
                          <span
                            className={cn(
                              "inline-flex w-7 shrink-0 items-center justify-center rounded-md px-1 py-0.5 font-mono text-[10px] font-bold",
                              selected
                                ? "bg-black/20 text-emerald-ink"
                                : "bg-surface text-emerald-brand border border-hairline"
                            )}
                          >
                            {opt.badge}
                          </span>
                        )}
                        <span className="truncate">{opt.label}</span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2">
                        {opt.meta && (
                          <span
                            className={cn(
                              "font-mono text-[10px]",
                              selected ? "text-emerald-ink/85" : "text-muted"
                            )}
                          >
                            {opt.meta}
                          </span>
                        )}
                        {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
