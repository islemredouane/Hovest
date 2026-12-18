"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_EDITORIAL, SPRING_TACTILE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { KineticHeading } from "@/components/motion/kinetic-text";
import { MagneticWrapper } from "@/components/motion/micro-interactions";
import { buttonVariants } from "@/components/ui/button";

interface CampaignLook {
  id: string;
  code: string;
  collectionEn: string;
  collectionFr: string;
  collectionAr: string;
  captionEn: string;
  captionFr: string;
  captionAr: string;
  image: string;
  href: string;
}

const CAMPAIGN_LOOKS: CampaignLook[] = [
  {
    id: "urban-legacy",
    code: "01",
    collectionEn: "FW26/27 - URBAN LEGACY",
    collectionFr: "FW26/27 - URBAN LEGACY",
    collectionAr: "FW26/27 - التشكيلة الشتوية",
    captionEn: "Heavyweight 340 GSM fleece • 15 structured colorways",
    captionFr: "Molleton lourd 340 GSM • 15 coloris structurés",
    captionAr: "قطن ثقيل 340 GSM • 15 لوناً متماسكاً",
    image: "/images/hovest/urban-legacy-forest.jpg",
    href: "drops",
  },
  {
    id: "new-person",
    code: "02",
    collectionEn: "LIMITED - NEW PERSON",
    collectionFr: "ÉDITION - NEW PERSON",
    collectionAr: "إصدار خاص - NEW PERSON",
    captionEn: "Oran campaign • Unisex boxy oversized fit",
    captionFr: "Tournage Oran • Coupe boxy ample unisexe",
    captionAr: "تصوير وهران • قصة بوكسي أوفرسايزد للجنسين",
    image: "/images/hovest/new-person-lifestyle.jpg",
    href: "product/new-person",
  },
  {
    id: "color-spectrum",
    code: "03",
    collectionEn: "STUDIO - ORAN PALETTE",
    collectionFr: "ATELIER - PALETTE ORAN",
    collectionAr: "الاستوديو - لوحة الألوان",
    captionEn: "Limited production crafted to last",
    captionFr: "Série limitée confectionnée pour durer",
    captionAr: "إصدارات محدودة مصممة لتدوم",
    image: "/images/hovest/urban-legacy-multi.jpg",
    href: "lookbook",
  },
];

/**
 * Editorial Streetwear Flagship Hero:
 * Full-bleed campaign photography sized to fill the initial viewport above the MarqueeTicker,
 * with a multi-stop vertical & directional contrast shadow scrim protecting mobile and desktop
 * typography over bright garment prints without muting upper photography.
 */
export function HeroFlagship({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [lookIdx, setLookIdx] = useState(0);
  const reducedMotion = useReducedMotion();
  const isRtl = locale === "ar";

  const activeLook = CAMPAIGN_LOOKS[lookIdx];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={containerRef}
      className="bg-canvas flex flex-1 flex-col px-4 pt-1 pb-3 sm:px-6 sm:py-5 lg:px-10 lg:py-6"
    >
      <div className="relative mx-auto flex w-full flex-1 max-w-7xl flex-col justify-between overflow-hidden rounded-3xl border border-hairline bg-[#111211] shadow-2xl">
        {/* Full-Bleed Campaign Photography with Subtle Scroll Parallax */}
        <motion.div
          style={reducedMotion ? undefined : { y: imageY }}
          className="pointer-events-none absolute -inset-4 overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeLook.image}
              src={activeLook.image}
              alt={t3(
                locale,
                activeLook.collectionEn,
                activeLook.collectionFr,
                activeLook.collectionAr
              )}
              fetchPriority="high"
              decoding="sync"
              initial={reducedMotion ? { opacity: 0.7 } : { opacity: 0.35, scale: 1.04 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0.5 } : { opacity: 0.35 }}
              transition={{ duration: reducedMotion ? 0.2 : 0.6, ease: EASE_EDITORIAL }}
              className="h-full w-full object-cover object-center"
            />
          </AnimatePresence>
        </motion.div>

        {/* Layer 1: Multi-stop vertical contrast scrim (lets top hood breathe, anchors text zone cleanly) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,12,11,0.56) 0%, rgba(10,12,11,0.14) 26%, rgba(10,12,11,0.44) 44%, rgba(10,12,11,0.82) 66%, rgba(10,12,11,0.95) 100%)",
          }}
        />

        {/* Layer 2: RTL-aware directional radial/horizontal shadow behind copy & CTAs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isRtl
              ? "linear-gradient(270deg, rgba(10,12,11,0.68) 0%, rgba(10,12,11,0.28) 55%, rgba(10,12,11,0.04) 100%)"
              : "linear-gradient(90deg, rgba(10,12,11,0.68) 0%, rgba(10,12,11,0.28) 55%, rgba(10,12,11,0.04) 100%)",
          }}
        />

        {/* Top Row: Minimal Atelier Metadata */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-10 sm:pt-8">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#0A5649] px-3 py-1 sm:px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F4F2ED] shadow-sm">
              {dict.hero.eyebrow}
            </span>
          </div>

          <span
            dir="ltr"
            className="hidden sm:inline-flex font-mono text-[11px] uppercase tracking-[0.16em] text-white/85 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]"
          >
            340 GSM • 69 WILAYAS COD
          </span>
        </div>

        {/* Bottom Editorial Brand Presentation + Manual Look Switcher */}
        <div className="relative z-10 grid gap-4 sm:gap-8 px-4 pb-4 pt-8 sm:px-10 sm:pb-9 sm:pt-16 lg:pt-20 lg:grid-cols-12 lg:items-end">
          {/* Brand Statement & CTAs */}
          <div className="lg:col-span-8 space-y-2.5 sm:space-y-4">
            <Link
              href={`/${locale}/${activeLook.href}`}
              className="group inline-flex items-center gap-2 rounded-full bg-black/35 px-3 py-1 backdrop-blur-xs font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#DDD2FA] hover:bg-black/55 hover:text-white transition-colors"
            >
              <span>
                {t3(
                  locale,
                  activeLook.collectionEn,
                  activeLook.collectionFr,
                  activeLook.collectionAr
                )}
              </span>
              <ArrowUpRight
                className={cn(
                  "h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5",
                  isRtl ? "-scale-x-100 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
                )}
              />
            </Link>

            <h1
              dir="ltr"
              className="font-latin-display text-[1.5rem] min-[400px]:text-3xl sm:text-5xl lg:text-[3.5rem] font-bold uppercase leading-[1.06] text-[#F4F2ED] max-w-3xl drop-shadow-[0_3px_18px_rgba(0,0,0,0.75)]"
            >
              <KineticHeading text="WEAR YOUR" />
              <br />
              <KineticHeading text="NARRATIVE." delay={0.14} />
            </h1>

            <p className="max-w-xl text-[13px] sm:text-base text-white/90 leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              {dict.hero.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-5 pt-1">
              <MagneticWrapper>
                <Link
                  href={`/${locale}/drops`}
                  className={buttonVariants({
                    size: "lg",
                    className:
                      "group h-11 sm:h-12 px-5 sm:px-7 bg-[#F4F2ED] text-[#111211] hover:bg-lilac hover:text-[#111211] font-semibold shadow-lg whitespace-nowrap active:scale-[0.97] transition-transform",
                  })}
                >
                  <span>{dict.hero.ctaPrimary}</span>
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 transition-transform group-hover:-translate-y-0.5",
                      isRtl
                        ? "-scale-x-100 group-hover:-translate-x-0.5"
                        : "group-hover:translate-x-0.5"
                    )}
                  />
                </Link>
              </MagneticWrapper>

              <Link
                href={`/${locale}/archive`}
                className="group inline-flex h-11 sm:h-12 items-center gap-2 rounded-full border border-white/40 bg-black/35 backdrop-blur-sm px-4 sm:px-5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white hover:bg-lilac hover:text-[#111211] hover:border-lilac transition-colors whitespace-nowrap"
              >
                <span>{dict.nav.archive} 2025–SS26</span>
                <ArrowUpRight
                  className={cn(
                    "h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5",
                    isRtl
                      ? "-scale-x-100 group-hover:-translate-x-0.5"
                      : "group-hover:translate-x-0.5"
                  )}
                />
              </Link>
            </div>
          </div>

          {/* Bottom-End Manual Campaign Look Switcher */}
          <div className="lg:col-span-4 flex flex-col lg:items-end gap-2 sm:gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 drop-shadow-[0_1px_6px_rgba(0,0,0,0.7)]">
              {t3(
                locale,
                activeLook.captionEn,
                activeLook.captionFr,
                activeLook.captionAr
              )}
            </p>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {CAMPAIGN_LOOKS.map((look, idx) => {
                const active = idx === lookIdx;
                const lookLabel = t3(
                  locale,
                  look.collectionEn,
                  look.collectionFr,
                  look.collectionAr
                );
                return (
                  <motion.button
                    key={look.id}
                    type="button"
                    onClick={() => setLookIdx(idx)}
                    whileTap={{ scale: 0.95 }}
                    transition={SPRING_TACTILE}
                    aria-pressed={active}
                    className={cn(
                      "group relative h-12 w-12 sm:h-17 sm:w-17 overflow-hidden rounded-2xl border transition-all cursor-pointer",
                      active
                        ? "border-lilac ring-2 ring-lilac/40 opacity-100"
                        : "border-white/30 opacity-65 hover:opacity-95"
                    )}
                    aria-label={lookLabel}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={look.image}
                      alt={lookLabel}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-1 start-1.5 font-mono text-[9px] font-bold text-white drop-shadow">
                      {look.code}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
