"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { formatSizeLabel, getColorwayLabel, getProductCopy } from "@/data/catalog";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_OUT_EXPO, EASE_SHEET, SPRING_FLOATING } from "@/lib/motion";
import { formatDZD } from "@/lib/utils";
import { useHovestStore } from "@/lib/store/hovest-store";
import { Button, buttonVariants } from "@/components/ui/button";
import { AnimatedPrice } from "@/components/motion/micro-interactions";

/**
 * Native-feeling iOS side drawer for HOVEST™ Bag ("Panier"):
 * - Emil Kowalski Vaul physics (cubic-bezier(0.32, 0.72, 0, 1)) on open & close.
 * - RTL-aware slide direction (slides from left in Arabic RTL, right in French LTR).
 * - AnimatePresence mode="popLayout" + LayoutGroup so removing or adding items glides siblings seamlessly.
 */
export function BagDrawer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const isRtl = locale === "ar";
  const reducedMotion = useReducedMotion();
  const bagOpen = useHovestStore((s) => s.bagOpen);
  const setBagOpen = useHovestStore((s) => s.setBagOpen);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);
  const cart = useHovestStore((s) => s.cart);
  const products = useHovestStore((s) => s.products);
  const activeDrops = products.filter((p) => p.status === "active").slice(0, 2);
  const updateQty = useHovestStore((s) => s.updateQty);
  const removeFromCart = useHovestStore((s) => s.removeFromCart);
  const lastRemovedItem = useHovestStore((s) => s.lastRemovedItem);
  const restoreLastRemoved = useHovestStore((s) => s.restoreLastRemoved);
  const dismissUndo = useHovestStore((s) => s.dismissUndo);

  const getLivePrice = (productId: string) =>
    products.find((p) => p.id === productId)?.priceDzd ?? 3800;

  const subtotal = cart.reduce(
    (sum, item) => sum + getLivePrice(item.productId) * item.quantity,
    0
  );
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  const bundleDiscount = totalQty >= 2 ? 400 : 0;
  const netSubtotal = Math.max(0, subtotal - bundleDiscount);

  return (
    <Dialog.Root open={bagOpen} onOpenChange={setBagOpen}>
      <AnimatePresence>
        {bagOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                dir={isRtl ? "rtl" : "ltr"}
                initial={{ x: isRtl ? "-100%" : "100%" }}
                animate={{ x: 0 }}
                exit={{ x: isRtl ? "-100%" : "100%" }}
                transition={{ duration: 0.42, ease: EASE_SHEET }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={isRtl ? { left: 0.35, right: 0 } : { left: 0, right: 0.35 }}
                onDragEnd={(_, info) => {
                  const swipedOut = isRtl ? info.offset.x < -85 : info.offset.x > 85;
                  if (swipedOut) setBagOpen(false);
                }}
                className={`fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col border-s border-hairline bg-canvas text-ink shadow-2xl focus:outline-none ${
                  isRtl ? "locale-ar" : ""
                }`}
              >
                <div className="flex items-center justify-between border-b border-hairline px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-4 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="h-4 w-4 text-emerald-brand" />
                    <Dialog.Title className="font-display text-base font-bold uppercase tracking-wider">
                      {dict.bag.title}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-emerald-brand active:scale-95 transition-colors cursor-pointer"
                      aria-label={t3(locale, "Close bag", "Fermer le panier", "إغلاق الحقيبة")}
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <div
                  data-lenis-prevent="true"
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4"
                >
                  {/* Animated Undo Toast on Item Removal */}
                  <AnimatePresence>
                    {lastRemovedItem && (
                      <motion.div
                        key={`undo-${lastRemovedItem.key}`}
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="mb-3 flex items-center justify-between gap-2 rounded-2xl border border-emerald-brand/35 bg-elevated px-3.5 py-2.5 text-xs shadow-sm"
                      >
                        <span className="truncate text-muted">
                          {lastRemovedItem.title} ({formatSizeLabel(lastRemovedItem.size, locale)}){" "}
                          {t3(locale, "removed", "retiré", "حُذفت")}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={restoreLastRemoved}
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-brand px-3 py-1 font-mono text-[11px] font-semibold text-emerald-ink hover:brightness-110 cursor-pointer"
                          >
                            <RotateCcw className="h-3 w-3" />
                            <span>{t3(locale, "Undo", "Annuler", "تراجع")}</span>
                          </button>
                          <button
                            type="button"
                            onClick={dismissUndo}
                            className="p-1 text-muted hover:text-ink cursor-pointer"
                            aria-label="Dismiss undo"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <AnimatePresence mode="wait" initial={false}>
                    {cart.length === 0 ? (
                      <motion.div
                        key="bag-empty"
                        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: 6 }}
                        transition={{ duration: reducedMotion ? 0 : 0.22, ease: EASE_OUT_EXPO }}
                        className="flex min-h-full flex-col justify-between gap-6 py-4"
                      >
                        {/* Empty State Hero & Action Cluster */}
                        <div className="flex flex-col items-center text-center pt-4">
                          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-lilac/60 bg-lilac/30 text-emerald-brand shadow-xs">
                            <ShoppingBag className="h-7 w-7" />
                          </div>
                          <h3 className="font-display text-base font-bold text-ink">
                            {dict.bag.emptyTitle}
                          </h3>
                          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted">
                            {dict.bag.emptyDesc}
                          </p>

                          <div className="mt-5 flex w-full flex-col gap-2.5">
                            <Link
                              href={`/${locale}/drops`}
                              onClick={() => setBagOpen(false)}
                              className={buttonVariants({
                                variant: "emerald",
                                size: "lg",
                                className: "w-full justify-between px-6",
                              })}
                            >
                              <span className="inline-flex items-center gap-2">
                                <ShoppingBag className="h-4 w-4 shrink-0" />
                                <span>{dict.hero.ctaPrimary}</span>
                              </span>
                              <ArrowUpRight
                                className={`h-4 w-4 shrink-0 ${isRtl ? "-scale-x-100" : ""}`}
                              />
                            </Link>

                            <div className="grid grid-cols-2 gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="w-full"
                                onClick={() => {
                                  setBagOpen(false);
                                  setConciergeOpen(true);
                                }}
                              >
                                <Ruler className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                                <span>{t3(locale, "Size Guide", "Guide Tailles", "دليل المقاس")}</span>
                              </Button>

                              <Link
                                href={`/${locale}/archive`}
                                onClick={() => setBagOpen(false)}
                                className={buttonVariants({
                                  variant: "outline",
                                  size: "sm",
                                  className: "w-full",
                                })}
                              >
                                <span>{dict.nav.archive}</span>
                                <ArrowUpRight
                                  className={`h-3.5 w-3.5 shrink-0 ${isRtl ? "-scale-x-100" : ""}`}
                                />
                              </Link>
                            </div>
                          </div>
                        </div>

                        {/* Curated Ready-to-Ship Quick Picks */}
                        {activeDrops.length > 0 && (
                          <div className="space-y-2.5 border-t border-hairline pt-4">
                            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                              <span>
                                {t3(
                                  locale,
                                  "Ready to Dispatch • 24–72h",
                                  "Prêt à expédier • 24–72h",
                                  "جاهز للشحن • 24–72 ساعة"
                                )}
                              </span>
                              <span dir="ltr" className="text-emerald-brand font-semibold">
                                -{formatDZD(400, locale)} / 2+
                              </span>
                            </div>

                            <div className="space-y-2">
                              {activeDrops.map((prod) => {
                                const defaultColor =
                                  prod.colorways.find((c) => c.id === prod.defaultColorId) ??
                                  prod.colorways[0];
                                const prodCopy = getProductCopy(prod, locale);
                                return (
                                  <Link
                                    key={prod.id}
                                    href={`/${locale}/product/${prod.slug}`}
                                    onClick={() => setBagOpen(false)}
                                    className="group flex items-center gap-3 rounded-2xl border border-hairline bg-elevated p-2.5 transition-colors hover:border-emerald-brand/50"
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={defaultColor?.image ?? prod.gallery[0]}
                                      alt={prod.title}
                                      className="h-16 w-14 shrink-0 rounded-xl border border-hairline object-cover"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate font-display text-xs font-bold text-ink group-hover:text-emerald-brand transition-colors">
                                        {prod.title}
                                      </p>
                                      <p className="mt-0.5 truncate text-[11px] text-muted">
                                        {prodCopy.subtitle}
                                      </p>
                                      <p className="mt-1 font-mono text-xs font-semibold text-emerald-brand tabular-nums">
                                        {formatDZD(prod.priceDzd, locale)}
                                      </p>
                                    </div>
                                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-ink group-hover:border-emerald-brand group-hover:bg-emerald-brand group-hover:text-emerald-ink transition-colors">
                                      <ArrowUpRight
                                        className={`h-3.5 w-3.5 ${isRtl ? "-scale-x-100" : ""}`}
                                      />
                                    </span>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <LayoutGroup id="bag-items-group">
                        <motion.div
                          key="bag-list"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="space-y-3"
                        >
                          <AnimatePresence mode="popLayout" initial={false}>
                            {cart.map((item) => {
                              const unitPrice = getLivePrice(item.productId);
                              return (
                                <motion.div
                                  key={item.key}
                                  layout="position"
                                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{
                                    opacity: 0,
                                    scale: 0.94,
                                    x: isRtl ? -20 : 20,
                                  }}
                                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                                  className="flex gap-3.5 rounded-2xl border border-hairline bg-elevated p-3"
                                >
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-22 w-18 rounded-xl object-cover border border-hairline shrink-0"
                                  />
                                  <div className="flex flex-1 flex-col justify-between min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <h4 className="font-display text-sm font-bold truncate">
                                          {item.title}
                                        </h4>
                                        <div className="mt-1 flex items-center gap-2 text-xs text-muted">
                                          <span
                                            className="inline-block h-2.5 w-2.5 rounded-full border border-black/15 shrink-0"
                                            style={{ backgroundColor: item.colorHex }}
                                          />
                                          <span className="truncate">
                                            {getColorwayLabel(
                                              {
                                                id: item.colorId,
                                                nameEn: item.colorNameEn,
                                                nameFr: item.colorNameFr,
                                                nameAr: item.colorNameAr,
                                              },
                                              locale
                                            )}
                                          </span>
                                          <span className="font-mono shrink-0">• {formatSizeLabel(item.size, locale)}</span>
                                        </div>
                                      </div>
                                      <motion.button
                                        type="button"
                                        whileTap={{ scale: 0.88 }}
                                        onClick={() => removeFromCart(item.key)}
                                        className="rounded-full p-1 text-muted hover:text-signal hover:bg-signal/10 transition-colors cursor-pointer shrink-0"
                                        aria-label={dict.bag.remove}
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </motion.button>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between">
                                      <div className="inline-flex items-center rounded-full border border-hairline bg-surface">
                                        <motion.button
                                          type="button"
                                          whileTap={{ scale: 0.86 }}
                                          onClick={() => updateQty(item.key, item.quantity - 1)}
                                          className="p-1.5 hover:text-emerald-brand transition-colors cursor-pointer"
                                          aria-label="Decrease quantity"
                                        >
                                          <Minus className="h-3 w-3" />
                                        </motion.button>
                                        <div className="relative flex w-6 justify-center overflow-hidden font-mono text-xs tabular-nums">
                                          <AnimatePresence mode="popLayout" initial={false}>
                                            <motion.span
                                              key={item.quantity}
                                              initial={{ y: 8, opacity: 0 }}
                                              animate={{ y: 0, opacity: 1 }}
                                              exit={{ y: -8, opacity: 0 }}
                                              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                                            >
                                              {item.quantity}
                                            </motion.span>
                                          </AnimatePresence>
                                        </div>
                                        <motion.button
                                          type="button"
                                          whileTap={{ scale: 0.86 }}
                                          onClick={() => updateQty(item.key, item.quantity + 1)}
                                          className="p-1.5 hover:text-emerald-brand transition-colors cursor-pointer"
                                          aria-label="Increase quantity"
                                        >
                                          <Plus className="h-3 w-3" />
                                        </motion.button>
                                      </div>
                                      <span className="font-mono text-sm font-semibold text-emerald-brand tabular-nums">
                                        {formatDZD(unitPrice * item.quantity, locale)}
                                      </span>
                                    </div>
                                  </div>
                                </motion.div>
                              );
                            })}
                          </AnimatePresence>
                        </motion.div>
                      </LayoutGroup>
                    )}
                  </AnimatePresence>
                </div>

                <div className="border-t border-hairline bg-surface/60 px-5 py-4 space-y-3 shrink-0">
                  {cart.length > 0 && (
                    <div className="rounded-xl border border-hairline bg-elevated/80 px-3 py-2 space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-emerald-brand font-semibold">
                          {totalQty >= 2
                            ? t3(
                                locale,
                                `✓ Bundle -${formatDZD(400, locale)} unlocked`,
                                `✓ Offre Duo -${formatDZD(400, locale)} débloquée`,
                                "✓ تم تفعيل خصم الباك -400 دج"
                              )
                            : t3(
                                locale,
                                `Add 1 more piece for -${formatDZD(400, locale)}`,
                                `Plus qu'1 pièce pour -${formatDZD(400, locale)}`,
                                "أضف قطعة أخرى لخصم 400 دج"
                              )}
                        </span>
                        <span className="text-muted">{Math.min(2, totalQty)}/2</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                        <motion.div
                          initial={false}
                          animate={{ width: `${Math.min(100, (totalQty / 2) * 100)}%` }}
                          transition={SPRING_FLOATING}
                          className="h-full rounded-full bg-emerald-brand"
                        />
                      </div>
                    </div>
                  )}

                  <div className="rounded-xl border border-lilac/60 bg-lilac/25 px-3 py-2 text-[11px] text-ink">
                    {dict.bag.packagingNote}
                  </div>

                  <AnimatePresence initial={false}>
                    {cart.length > 0 && (
                      <motion.div
                        key="bag-footer-checkout"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="space-y-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted">
                              {dict.bag.subtotal} ({totalQty})
                            </span>
                            <span className="font-mono font-semibold tabular-nums">
                              {formatDZD(subtotal, locale)}
                            </span>
                          </div>
                          {bundleDiscount > 0 && (
                            <div className="flex items-center justify-between text-xs font-semibold text-emerald-brand">
                              <span>{dict.checkout.bundleBadge}</span>
                              <span className="font-mono tabular-nums">
                                -{formatDZD(bundleDiscount, locale)}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center justify-between text-sm pt-1 border-t border-hairline/70">
                            <span className="font-semibold text-ink">
                              {t3(locale, "Net subtotal", "Sous-total net", "المجموع الصافي")}
                            </span>
                            <span className="font-mono text-base font-bold text-emerald-brand">
                              <AnimatedPrice amountDzd={netSubtotal} locale={locale} />
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-muted">{dict.bag.deliveryNote}</p>
                        <Link
                          href={`/${locale}/checkout`}
                          onClick={() => setBagOpen(false)}
                          className="block"
                        >
                          <Button variant="emerald" size="lg" className="w-full">
                            {dict.bag.proceedCheckout}
                          </Button>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
