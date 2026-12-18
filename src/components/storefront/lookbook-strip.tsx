"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { COMMUNITY_POLL_OPTIONS } from "@/data/catalog";
import { SPRING_FLOATING } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { cn } from "@/lib/utils";
import { MicroBurst } from "@/components/motion/micro-interactions";

const LOOKBOOK_GALLERY = [
  {
    src: "/images/hovest/new-person-lifestyle.jpg",
    captionEn: "NEW PERSON - Oran Street Campaign",
    captionFr: "NEW PERSON - Séance Rue à Oran",
    captionAr: "NEW PERSON - تصوير شوارع وهران",
    tagEn: "FW26/27",
    tagFr: "FW26/27",
    tagAr: "FW26/27",
    href: "new-person",
  },
  {
    src: "/images/hovest/urban-legacy-forest.jpg",
    captionEn: "URBAN LEGACY - Forest Green Flatlay",
    captionFr: "URBAN LEGACY - Vert Forêt en Atelier",
    captionAr: "URBAN LEGACY - أخضر غابوي",
    tagEn: "340 GSM",
    tagFr: "340 GSM",
    tagAr: "340 GSM",
    href: "urban-legacy?color=forest-green",
  },
  {
    src: "/images/hovest/urban-legacy-multi.jpg",
    captionEn: "URBAN LEGACY - Studio Color Stack",
    captionFr: "URBAN LEGACY - Palette Complète",
    captionAr: "URBAN LEGACY - لوحة الألوان",
    tagEn: "15 COLORS",
    tagFr: "15 COLORIS",
    tagAr: "15 لوناً",
    href: "urban-legacy",
  },
  {
    src: "/images/hovest/rack-lineup.jpg",
    captionEn: "HOVEST STUDIO - Studio Garment Rack",
    captionFr: "ATELIER HOVEST - Portant Collection",
    captionAr: "استوديو HOVEST - التشكيلة",
    tagEn: "ORAN 31000",
    tagFr: "ORAN 31000",
    tagAr: "وهران 31000",
    href: "urban-legacy?color=burnt-orange",
  },
];

/**
 * Cult-UI + Skiper-UI inspired expandable editorial lookbook strip + Community Next Drop Poll.
 */
export function LookbookAndPoll({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [activeCard, setActiveCard] = useState(0);

  const pollVotes = useHovestStore((s) => s.pollVotes);
  const userPollChoice = useHovestStore((s) => s.userPollChoice);
  const voteNextColor = useHovestStore((s) => s.voteNextColor);
  const setPollVotes = useHovestStore((s) => s.setPollVotes);

  const totalVotes = Object.values(pollVotes).reduce((a, b) => a + b, 0);

  const handleVote = async (optionId: string) => {
    if (userPollChoice === optionId) return;
    const prev = userPollChoice;
    voteNextColor(optionId);
    const res = await fetch("/api/poll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ optionId, previousOptionId: prev }),
    }).catch(() => null);
    if (res?.ok) {
      const data = await res.json().catch(() => null);
      if (data?.votes && typeof data.votes === "object") {
        setPollVotes(data.votes);
      }
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24 space-y-20">
      {/* Expandable Editorial Lookbook Strip */}
      <div>
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-brand">
              {dict.lookbook.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {dict.lookbook.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">{dict.lookbook.subtitle}</p>
        </div>

        {/* Desktop Expandable Runway Flex Strip / Mobile 2-col Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:h-[440px] lg:gap-4">
          {LOOKBOOK_GALLERY.map((item, idx) => {
            const expanded = activeCard === idx;
            const caption = t3(locale, item.captionEn, item.captionFr, item.captionAr);
            const tag = t3(locale, item.tagEn, item.tagFr, item.tagAr);
            return (
              <motion.div
                key={item.src}
                onHoverStart={() => setActiveCard(idx)}
                onClick={() => setActiveCard(idx)}
                animate={{ flex: expanded ? 2.15 : 0.9 }}
                transition={SPRING_FLOATING}
                className="group relative overflow-hidden rounded-3xl border border-hairline bg-surface aspect-[3/4] lg:aspect-auto cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={caption}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 text-white flex items-end justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-lilac">
                      {tag}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm font-semibold">{caption}</p>
                  </div>

                  <Link
                    href={`/${locale}/product/${item.href}`}
                    onClick={(e) => e.stopPropagation()}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-1.5 rounded-full bg-lilac px-4 py-2 font-sans text-xs font-semibold text-[#111211] transition-opacity shrink-0",
                      expanded ? "opacity-100" : "lg:opacity-0 lg:group-hover:opacity-100"
                    )}
                  >
                    <span>{t3(locale, "View", "Voir", "تصفح")}</span>
                    <ArrowUpRight className={cn("h-3 w-3", locale === "ar" && "-scale-x-100")} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Community Next Drop Poll (Inspired by @hovesst Highlight) */}
      <div className="rounded-3xl border border-hairline bg-elevated p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-brand">
              {dict.lookbook.pollEyebrow}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {dict.lookbook.pollTitle}
            </h3>
            <p className="text-sm text-muted leading-relaxed">{dict.lookbook.pollSubtitle}</p>
            <p className="font-mono text-xs text-muted">
              {totalVotes} {dict.lookbook.votedLabel}
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
            {COMMUNITY_POLL_OPTIONS.map((opt) => {
              const count = pollVotes[opt.id] ?? opt.initialVotes;
              const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 25;
              const selected = userPollChoice === opt.id;

              return (
                <motion.button
                  key={opt.id}
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => void handleVote(opt.id)}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-4 text-start transition-colors cursor-pointer",
                    selected
                      ? "border-emerald-brand ring-1 ring-emerald-brand"
                      : "border-hairline hover:border-emerald-brand/60"
                  )}
                >
                  <motion.div
                    initial={false}
                    animate={{ width: `${pct}%` }}
                    transition={SPRING_FLOATING}
                    className="absolute inset-y-0 start-0 bg-emerald-brand/12"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-4 w-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: opt.hex }}
                      />
                      <span className="text-sm font-semibold">
                        {opt.id}. {t3(locale, opt.labelEn, opt.labelFr, opt.labelAr)}
                      </span>
                    </div>
                    <div className="relative flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-brand">
                      {selected && <MicroBurst triggerKey={opt.id} />}
                      {selected && <CheckCircle2 className="h-3.5 w-3.5" />}
                      <span>{pct}%</span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
