"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  Lock,
  Menu,
  MessageCircle,
  Moon,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sun,
  Tag,
  Trash2,
  Truck,
  Undo2,
  Users,
  X,
} from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import {
  COMMUNITY_POLL_OPTIONS,
  MAX_CATEGORIES,
  URBAN_LEGACY_COLORWAYS,
  formatSizeLabel,
  getCategoryLabel,
  getCategorySizingMode,
  getColorwayLabel,
  slugifyCategoryId,
  type CategoryItem,
  type CategorySizingMode,
  type CollectionDrop,
  type ColorwayOption,
  type GarmentSize,
  type ProductItem,
} from "@/data/catalog";
import { getWilayaLabel } from "@/data/wilayas";
import { getDesksByWilaya, ZR_DESKS, ZR_SERVICE_RULES } from "@/data/zr-desks";
import { EASE_OUT_EXPO, SPRING_TACTILE, switchThemeSmooth } from "@/lib/motion";
import { useHovestStore, type CustomerOrder, type OrderStatus } from "@/lib/store/hovest-store";
import { buildWhatsAppLink, cn, formatDZD, isValidAlgerianPhone, sanitizeAlgerianPhone } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HovestSelect } from "@/components/ui/hovest-select";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { HovestEmblem } from "@/components/storefront/hovest-logo";
import { LanguageSwitcher } from "@/components/storefront/language-switcher";

const STATUS_COLUMNS: { id: OrderStatus; labelEn: string; labelFr: string; labelAr: string }[] = [
  { id: "pending_confirmation", labelEn: "To Confirm", labelFr: "À Confirmer", labelAr: "بانتظار التأكيد" },
  { id: "confirmed", labelEn: "Confirmed", labelFr: "Confirmée", labelAr: "مؤكد" },
  { id: "packed", labelEn: "Packed", labelFr: "Préparée", labelAr: "مجهز" },
  { id: "dispatched", labelEn: "ZR Express", labelFr: "ZR Express", labelAr: "في الشحن" },
  { id: "delivered", labelEn: "Delivered", labelFr: "Livrée", labelAr: "تم التسليم" },
];

const NEXT_STEP_CONFIG: Partial<
  Record<OrderStatus, { next: OrderStatus; labelEn: string; labelFr: string; labelAr: string }>
> = {
  pending_confirmation: {
    next: "confirmed",
    labelEn: "Confirm (Call / WhatsApp OK)",
    labelFr: "Confirmer (Appel / WhatsApp OK)",
    labelAr: "تأكيد الطلب (تم الاتصال)",
  },
  confirmed: {
    next: "dispatched",
    labelEn: "Mark Handed Over to ZR Express",
    labelFr: "Marquer remise à ZR Express",
    labelAr: "تم التسليم لـ ZR Express",
  },
};

function formatAdminDate(iso: string, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-GB",
      {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }
    ).format(new Date(iso));
  } catch {
    return "";
  }
}

export function OpsDashboard({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  const orders = useHovestStore((s) => s.orders);
  const setOrders = useHovestStore((s) => s.setOrders);
  const addOrder = useHovestStore((s) => s.addOrder);
  const updateOrderStatus = useHovestStore((s) => s.updateOrderStatus);
  const updateOrderDetails = useHovestStore((s) => s.updateOrderDetails);
  const hydrateConfig = useHovestStore((s) => s.hydrateConfig);

  const categories = useHovestStore((s) => s.categories);
  const addCategory = useHovestStore((s) => s.addCategory);
  const updateCategory = useHovestStore((s) => s.updateCategory);
  const removeCategory = useHovestStore((s) => s.removeCategory);

  const products = useHovestStore((s) => s.products);
  const addProduct = useHovestStore((s) => s.addProduct);
  const removeProduct = useHovestStore((s) => s.removeProduct);
  const updateProductPrice = useHovestStore((s) => s.updateProductPrice);
  const updateProductCategory = useHovestStore((s) => s.updateProductCategory);
  const toggleProductStatus = useHovestStore((s) => s.toggleProductStatus);
  const toggleColorStock = useHovestStore((s) => s.toggleColorStock);
  const addProductColorway = useHovestStore((s) => s.addProductColorway);

  const theme = useHovestStore((s) => s.theme);
  const toggleTheme = useHovestStore((s) => s.toggleTheme);

  const wilayas = useHovestStore((s) => s.wilayas);
  const updateWilayaRate = useHovestStore((s) => s.updateWilayaRate);
  const ownerWhatsApp = useHovestStore((s) => s.ownerWhatsApp);
  const setOwnerWhatsApp = useHovestStore((s) => s.setOwnerWhatsApp);

  const promoCodes = useHovestStore((s) => s.promoCodes);
  const addPromoCode = useHovestStore((s) => s.addPromoCode);
  const togglePromoCode = useHovestStore((s) => s.togglePromoCode);

  const vipLeads = useHovestStore((s) => s.vipLeads);
  const setVipLeads = useHovestStore((s) => s.setVipLeads);
  const clearPrivateData = useHovestStore((s) => s.clearPrivateData);
  const pollVotes = useHovestStore((s) => s.pollVotes);
  const setPollVotes = useHovestStore((s) => s.setPollVotes);

  // Auth gate
  const [authChecked, setAuthChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  // Shell navigation & layout state
  const [activeAdminTab, setActiveAdminTab] = useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogCatFilter, setCatalogCatFilter] = useState("all");
  const [confirmDeleteProdId, setConfirmDeleteProdId] = useState<string | null>(null);
  const [zrSubTab, setZrSubTab] = useState<"tariffs" | "desks">("tariffs");
  const tariffsSnapshotRef = useRef<typeof wilayas | null>(null);

  // Orders filter & inline draft editors
  const [orderSearch, setOrderSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | OrderStatus>("all");
  const [trackingDrafts, setTrackingDrafts] = useState<Record<string, string>>({});
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Manual Instagram/Phone Order Form
  const [showManualOrder, setShowManualOrder] = useState(false);
  const [mName, setMName] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mWilaya, setMWilaya] = useState("31");
  const [mCommune, setMCommune] = useState("");
  const [mMode, setMMode] = useState<"domicile" | "stopdesk">("domicile");
  const [mProductId, setMProductId] = useState(products[0]?.id ?? "");
  const [mSize, setMSize] = useState<GarmentSize>("L");
  const [mQty, setMQty] = useState(1);
  const [mSubmitting, setMSubmitting] = useState(false);

  // Catalog drafts + new product form
  const [priceDrafts, setPriceDrafts] = useState<Record<string, number>>({});
  const [showNewProduct, setShowNewProduct] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategoryId, setNewCategoryId] = useState<string>(categories[0]?.id ?? "hoodie");
  const [newCollection, setNewCollection] = useState<CollectionDrop>("FW26/27");
  const [newSubEn, setNewSubEn] = useState("");
  const [newSubFr, setNewSubFr] = useState("");
  const [newSubAr, setNewSubAr] = useState("");
  const [newPrice, setNewPrice] = useState(3800);
  const [newGsm, setNewGsm] = useState(340);
  const [draftColors, setDraftColors] = useState<ColorwayOption[]>([
    { ...URBAN_LEGACY_COLORWAYS[0] },
  ]);
  const [defaultDraftColorId, setDefaultDraftColorId] = useState<string>(
    URBAN_LEGACY_COLORWAYS[0].id
  );
  const [customColorEn, setCustomColorEn] = useState("");
  const [customColorFr, setCustomColorFr] = useState("");
  const [customColorAr, setCustomColorAr] = useState("");
  const [customColorHex, setCustomColorHex] = useState("#0E4A3D");
  const [customColorImage, setCustomColorImage] = useState("");

  // Quick "+ Color" editor for existing catalog rows
  const [addingColorForId, setAddingColorForId] = useState<string | null>(null);
  const [rowColorName, setRowColorName] = useState("");
  const [rowColorAr, setRowColorAr] = useState("");
  const [rowColorHex, setRowColorHex] = useState("#111211");
  const [rowColorImage, setRowColorImage] = useState("");

  // Category manager state
  const [catNameEn, setCatNameEn] = useState("");
  const [catNameFr, setCatNameFr] = useState("");
  const [catNameAr, setCatNameAr] = useState("");
  const [catSizingMode, setCatSizingMode] = useState<CategorySizingMode>("apparel");
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editCatEn, setEditCatEn] = useState("");
  const [editCatFr, setEditCatFr] = useState("");
  const [editCatAr, setEditCatAr] = useState("");
  const [editCatSizing, setEditCatSizing] = useState<CategorySizingMode>("apparel");

  // Promos & Wilaya search
  const [newPromoCode, setNewPromoCode] = useState("");
  const [newPromoType, setNewPromoType] = useState<"fixed" | "percent">("fixed");
  const [newPromoVal, setNewPromoVal] = useState(300);
  const [wilayaSearch, setWilayaSearch] = useState("");
  const [deskSearch, setDeskSearch] = useState("");
  const [tariffsDirty, setTariffsDirty] = useState(false);
  const [ownerWaDirty, setOwnerWaDirty] = useState(false);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const flashBanner = (msg: string) => {
    setSavedBanner(msg);
    setTimeout(() => setSavedBanner(null), 2600);
  };

  const syncConfigToServer = () => {
    const st = useHovestStore.getState();
    void fetch("/api/store-config", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categories: st.categories,
        products: st.products,
        wilayas: st.wilayas,
        promoCodes: st.promoCodes,
        ownerWhatsApp: st.ownerWhatsApp,
      }),
    })
      .then((res) => {
        if (res.status === 401) {
          clearPrivateData();
          setAuthed(false);
          setPinError(
            t3(
              locale,
              "Session expired - please unlock again.",
              "Session expirée - déverrouillez à nouveau.",
              "انتهت الجلسة - أدخل الرمز مجدداً."
            )
          );
          return;
        }
        if (!res.ok) {
          void res
            .json()
            .then((d: { error?: string } | null) => {
              flashBanner(
                d?.error ??
                  t3(
                    locale,
                    "Server error saving store settings.",
                    "Erreur serveur lors de l'enregistrement.",
                    "تعذر حفظ الإعدادات على الخادم."
                  )
              );
            })
            .catch(() => {
              flashBanner(
                t3(
                  locale,
                  "Server error saving store settings.",
                  "Erreur serveur lors de l'enregistrement.",
                  "تعذر حفظ الإعدادات على الخادم."
                )
              );
            });
        }
      })
      .catch(() => {
        flashBanner(
          t3(
            locale,
            "Network error saving settings.",
            "Erreur réseau lors de l'enregistrement.",
            "خطأ في الشبكة أثناء الحفظ."
          )
        );
      });
  };

  const syncFromServer = async () => {
    setSyncing(true);
    try {
      const [ordersRes, vipRes, cfgRes, pollRes] = await Promise.all([
        fetch("/api/orders", { cache: "no-store" }),
        fetch("/api/vip", { cache: "no-store" }),
        fetch("/api/store-config?scope=admin", { cache: "no-store" }),
        fetch("/api/poll", { cache: "no-store" }),
      ]);
      if (ordersRes.status === 401 || vipRes.status === 401 || cfgRes.status === 401) {
        clearPrivateData();
        setAuthed(false);
        setPinError(
          t3(
            locale,
            "Session expired - please unlock again.",
            "Session expirée - déverrouillez à nouveau.",
            "انتهت الجلسة - أدخل الرمز مجدداً."
          )
        );
        return;
      }
      if (ordersRes.ok) {
        const oData = await ordersRes.json();
        if (Array.isArray(oData.orders)) setOrders(oData.orders);
      }
      if (vipRes.ok) {
        const vData = await vipRes.json();
        if (Array.isArray(vData.leads)) setVipLeads(vData.leads);
      }
      if (cfgRes.ok) {
        const cData = await cfgRes.json();
        if (cData?.config) hydrateConfig(cData.config);
      }
      if (pollRes.ok) {
        const pData = await pollRes.json();
        if (pData?.votes && typeof pData.votes === "object") setPollVotes(pData.votes);
      }
      setLastSyncedAt(
        new Intl.DateTimeFormat(locale === "ar" ? "ar-DZ" : "en-GB", {
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date())
      );
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        setAuthed(Boolean(d.authed));
        setAuthChecked(true);
        if (d.authed) void syncFromServer();
      })
      .catch(() => setAuthChecked(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: pinInput }),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => null);
      setPinError(
        errData?.error ?? t3(locale, "Incorrect PIN code.", "Code PIN incorrect.", "رمز غير صحيح")
      );
      return;
    }
    setAuthed(true);
    setPinInput("");
    void syncFromServer();
  };

  const handleLock = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    clearPrivateData();
    setAuthed(false);
  };

  const handleOrderPatch = async (
    orderId: string,
    patch: Partial<
      Pick<
        CustomerOrder,
        | "status"
        | "trackingCode"
        | "adminNote"
        | "items"
        | "subtotalDzd"
        | "discountDzd"
        | "totalDzd"
      >
    >
  ) => {
    const cleanPatch = {
      ...patch,
      ...(patch.trackingCode !== undefined ? { trackingCode: patch.trackingCode.trim() } : {}),
      ...(patch.adminNote !== undefined ? { adminNote: patch.adminNote.trim() } : {}),
      updatedAt: new Date().toISOString(),
    };
    if (cleanPatch.status) updateOrderStatus(orderId, cleanPatch.status);
    updateOrderDetails(orderId, cleanPatch);
    const patchRes = await fetch("/api/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, ...cleanPatch }),
    }).catch(() => null);
    if (patchRes?.status === 401) {
      clearPrivateData();
      setAuthed(false);
      setPinError(
        t3(
          locale,
          "Session expired - please unlock again.",
          "Session expirée - déverrouillez à nouveau.",
          "انتهت الجلسة - أدخل الرمز مجدداً."
        )
      );
      return;
    }
    if (patchRes && !patchRes.ok) {
      flashBanner(
        t3(
          locale,
          `Server error saving update (${orderId})`,
          `Erreur serveur lors de la mise à jour (${orderId})`,
          `تعذر حفظ التحديث على الخادم (${orderId})`
        )
      );
      return;
    }
    flashBanner(t3(locale, `Updated ${orderId}`, `${orderId} mis à jour`, `تم تحديث ${orderId}`));
  };

  const handleOrderItemQtyChange = (order: CustomerOrder, itemIndex: number, nextQty: number) => {
    const safeQty = Math.min(20, Math.max(1, nextQty));
    const oldUnits = Math.max(
      1,
      order.items.reduce((s, item) => s + item.quantity, 0)
    );
    const fallbackUnit = Math.round((order.subtotalDzd || 3800) / oldUnits);

    const nextItems = order.items.map((item, idx) =>
      idx === itemIndex ? { ...item, quantity: safeQty } : item
    );
    const nextSubtotal = nextItems.reduce((sum, item) => {
      const cat = products.find((p) => p.id === item.productId || p.slug === item.slug);
      return sum + (cat?.priceDzd ?? fallbackUnit) * item.quantity;
    }, 0);

    const nextUnits = nextItems.reduce((sum, item) => sum + item.quantity, 0);
    const bundleDiscount = nextUnits >= 2 ? 400 : 0;
    const promo = order.promoCode
      ? promoCodes.find((p) => p.code === order.promoCode && p.active)
      : undefined;
    const promoDiscount = promo
      ? promo.discountType === "percent"
        ? Math.round((nextSubtotal * promo.value) / 100)
        : promo.value
      : 0;
    const nextDiscount = Math.min(nextSubtotal, bundleDiscount + promoDiscount);
    const nextTotal = Math.max(0, nextSubtotal - nextDiscount) + order.shippingDzd;

    void handleOrderPatch(order.id, {
      items: nextItems,
      subtotalDzd: nextSubtotal,
      discountDzd: nextDiscount,
      totalDzd: nextTotal,
    });
  };

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== "all" && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.includes(q) ||
        o.wilayaName.toLowerCase().includes(q) ||
        o.wilayaCode.includes(q)
      );
    });
  }, [orders, orderSearch, statusFilter]);

  const filteredWilayas = useMemo(() => {
    const q = wilayaSearch.trim().toLowerCase();
    if (!q) return wilayas;
    return wilayas.filter(
      (w) =>
        w.code.includes(q) ||
        w.nameFr.toLowerCase().includes(q) ||
        getWilayaLabel(w, "en").toLowerCase().includes(q) ||
        w.nameAr.includes(q)
    );
  }, [wilayas, wilayaSearch]);

  const filteredDesks = useMemo(() => {
    const q = deskSearch.trim().toLowerCase();
    if (!q) return ZR_DESKS;
    return ZR_DESKS.filter(
      (d) =>
        d.wilayaCode.includes(q) ||
        d.name.toLowerCase().includes(q) ||
        d.nameAr.includes(q) ||
        d.commune.toLowerCase().includes(q) ||
        (d.phone?.includes(q) ?? false)
    );
  }, [deskSearch]);

  const exportCsv = () => {
    // Neutralize Excel/Sheets formula injection (=, +, -, @, tab, CR) before RFC-4180 quoting
    const csvCell = (val: string | number) => {
      const str = String(val);
      const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
      return `"${safe.replace(/"/g, '""')}"`;
    };
    const header =
      "OrderID,Date,Customer,Phone,WilayaCode,Wilaya,Commune,Mode,TotalQty,ShippingDZD,DiscountDZD,TotalDZD,TrackingZR,Status,Items\n";
    const rows = orders
      .map((o) => {
        const totalQty = o.items.reduce((s, i) => s + i.quantity, 0);
        const itemsStr = o.items
          .map(
            (i) =>
              `${i.quantity}x ${i.title} (${getColorwayLabel({ id: i.colorId, nameEn: i.colorNameEn, nameFr: i.colorNameFr, nameAr: i.colorNameAr }, locale)}/${formatSizeLabel(i.size, locale)})`
          )
          .join(" | ");
        return [
          csvCell(o.id),
          csvCell(o.createdAt),
          csvCell(o.customerName),
          csvCell(o.phone),
          csvCell(o.wilayaCode),
          csvCell(o.wilayaName),
          csvCell(o.commune),
          csvCell(o.deliveryMode),
          totalQty,
          o.shippingDzd,
          o.discountDzd ?? 0,
          o.totalDzd,
          csvCell(o.trackingCode ?? ""),
          csvCell(o.status),
          csvCell(itemsStr),
        ].join(",");
      })
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hovest-zr-express-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === "pending_confirmation"),
    [orders]
  );
  const pendingCount = pendingOrders.length;
  const nonCancelled = orders.filter((o) => o.status !== "cancelled");
  const confirmedOrBeyond = orders.filter((o) =>
    ["confirmed", "packed", "dispatched", "delivered"].includes(o.status)
  ).length;
  const confirmRate =
    orders.length > 0 ? Math.round((confirmedOrBeyond / orders.length) * 100) : 0;
  const totalRevenue = nonCancelled.reduce((acc, o) => acc + o.totalDzd, 0);
  const totalPollVotes = Object.values(pollVotes).reduce((a, b) => a + b, 0);
  const soldOutColorCount = useMemo(
    () =>
      products.reduce(
        (sum, p) => sum + p.colorways.filter((c) => !c.inStock).length,
        0
      ),
    [products]
  );
  const topWilayas = useMemo(() => {
    const map = new Map<string, { code: string; name: string; count: number; rev: number }>();
    for (const o of orders) {
      if (o.status === "cancelled") continue;
      const prev = map.get(o.wilayaCode);
      if (prev) {
        prev.count += 1;
        prev.rev += o.totalDzd;
      } else {
        map.set(o.wilayaCode, { code: o.wilayaCode, name: o.wilayaName, count: 1, rev: o.totalDzd });
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count || b.rev - a.rev)
      .slice(0, 5);
  }, [orders]);

  const filteredCatalog = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (catalogCatFilter !== "all" && p.category !== catalogCatFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        getCategoryLabel(p.category, categories, locale).toLowerCase().includes(q)
      );
    });
  }, [products, categories, locale, catalogSearch, catalogCatFilter]);

  if (!authChecked) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-canvas px-5 font-mono text-xs text-muted">
        {t3(locale, "LOADING HOVEST OPS...", "CHARGEMENT ATELIER...", "جاري التحميل...")}
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-canvas px-5 py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="w-full max-w-md rounded-3xl border border-hairline bg-elevated p-7 sm:p-8 space-y-6 shadow-xl"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <HovestEmblem className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-brand">
                  HOVEST™ STUDIO
                </p>
                <h1 className="font-display text-lg font-bold">
                  {t3(locale, "Admin Console", "Console Atelier", "لوحة الإدارة")}
                </h1>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => switchThemeSmooth(toggleTheme, e)}
              aria-label="Toggle theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-emerald-brand transition-colors cursor-pointer"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="font-mono text-[11px] uppercase text-muted">
                {t3(locale, "Owner PIN Code", "Code PIN Propriétaire", "رمز الدخول (PIN)")}
              </span>
              <input
                type="password"
                inputMode="numeric"
                autoFocus
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••••"
                className="w-full rounded-xl border border-hairline bg-surface/65 px-4 py-3 font-mono text-base tracking-[0.3em] focus:border-emerald-brand focus:outline-none"
              />
            </label>

            {pinError && <p className="text-xs font-medium text-signal">{pinError}</p>}

            <Button type="submit" variant="emerald" size="lg" className="w-full">
              <ShieldCheck className="h-4 w-4" />
              <span>{t3(locale, "Unlock Console", "Déverrouiller l'Atelier", "فتح لوحة التحكم")}</span>
            </Button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline/70 pt-4">
            <LanguageSwitcher locale={locale} variant="pills" />
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted hover:text-emerald-brand transition-colors"
            >
              <span>{t3(locale, "Back to store", "Retour boutique", "العودة للمتجر")}</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const sizingModeLabel = (mode: CategorySizingMode) => {
    if (mode === "one-size") return t3(locale, "One Size", "Taille unique", "مقاس موحد");
    if (mode === "dimensions") return t3(locale, "Dimensions", "Dimensions", "أبعاد");
    return t3(locale, "Apparel (S-XL)", "Vêtement (S-XL)", "ملابس (S-XL)");
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const rawEn = catNameEn.trim();
    const rawFr = catNameFr.trim();
    const rawAr = catNameAr.trim();
    const baseName = rawEn || rawFr || rawAr;
    if (!baseName) return;

    const generatedId = slugifyCategoryId(rawEn || rawFr || `cat-${Date.now().toString(36)}`);
    if (!generatedId || categories.some((c) => c.id === generatedId)) {
      flashBanner(
        t3(
          locale,
          "Category already exists or invalid name.",
          "Catégorie déjà existante ou nom invalide.",
          "هذا التصنيف موجود مسبقاً أو الاسم غير صالح."
        )
      );
      return;
    }
    if (categories.length >= MAX_CATEGORIES) {
      flashBanner(
        t3(locale, "Maximum category limit reached.", "Limite maximale atteinte.", "تم الوصول للحد الأقصى.")
      );
      return;
    }
    const ok = addCategory({
      id: generatedId,
      nameEn: rawEn || baseName,
      nameFr: rawFr || baseName,
      nameAr: rawAr || baseName,
      sizingMode: catSizingMode,
    });
    if (!ok) {
      flashBanner(
        t3(locale, "Could not add category.", "Impossible d'ajouter.", "تعذر إضافة التصنيف.")
      );
      return;
    }
    syncConfigToServer();
    setCatNameEn("");
    setCatNameFr("");
    setCatNameAr("");
    setCatSizingMode("apparel");
    setNewCategoryId(generatedId);
    flashBanner(
      t3(
        locale,
        `Category "${rawEn || baseName}" created`,
        `Catégorie "${rawFr || baseName}" créée`,
        `تم إنشاء تصنيف "${rawAr || baseName}"`
      )
    );
  };

  const startEditCategory = (cat: CategoryItem) => {
    setEditingCatId(cat.id);
    setEditCatEn(cat.nameEn);
    setEditCatFr(cat.nameFr);
    setEditCatAr(cat.nameAr);
    setEditCatSizing(cat.sizingMode);
  };

  const handleSaveCategoryEdit = (catId: string) => {
    const base = editCatEn.trim() || editCatFr.trim() || editCatAr.trim();
    if (!base) return;
    updateCategory(catId, {
      nameEn: editCatEn.trim() || base,
      nameFr: editCatFr.trim() || base,
      nameAr: editCatAr.trim() || base,
      sizingMode: editCatSizing,
    });
    syncConfigToServer();
    setEditingCatId(null);
    flashBanner(
      t3(locale, "Category updated", "Catégorie mise à jour", "تم تحديث التصنيف")
    );
  };

  const handleDeleteCategory = (cat: CategoryItem) => {
    const usedCount = products.filter((p) => p.category === cat.id).length;
    if (usedCount > 0) {
      flashBanner(
        t3(
          locale,
          `Reassign ${usedCount} piece(s) first before deleting.`,
          `Déplacez d'abord les ${usedCount} pièce(s) avant suppression.`,
          `انقل ${usedCount} قطعة إلى تصنيف آخر قبل الحذف.`
        )
      );
      return;
    }
    if (categories.length <= 1) {
      flashBanner(
        t3(locale, "At least 1 category is required.", "Au moins 1 catégorie requise.", "يجب بقاء تصنيف واحد على الأقل.")
      );
      return;
    }
    const ok = removeCategory(cat.id);
    if (ok) {
      syncConfigToServer();
      if (newCategoryId === cat.id) {
        const nextFirst = categories.find((c) => c.id !== cat.id);
        if (nextFirst) setNewCategoryId(nextFirst.id);
      }
      flashBanner(
        t3(locale, "Category removed", "Catégorie supprimée", "تم حذف التصنيف")
      );
    }
  };

  const isSafeClientImage = (raw: string): boolean => {
    const trimmed = raw.trim();
    return (
      !trimmed ||
      (trimmed.startsWith("/") && !trimmed.startsWith("//")) ||
      trimmed.startsWith("https://")
    );
  };

  const togglePresetDraftColor = (preset: ColorwayOption) => {
    setDraftColors((prev) => {
      const exists = prev.some((c) => c.id === preset.id);
      if (exists) {
        if (prev.length <= 1) return prev;
        const next = prev.filter((c) => c.id !== preset.id);
        if (defaultDraftColorId === preset.id) {
          setDefaultDraftColorId(next[0].id);
        }
        return next;
      }
      if (prev.length >= 30) return prev;
      return [...prev, { ...preset, inStock: true }];
    });
  };

  const handleAddCustomDraftColor = () => {
    const rawEn = customColorEn.trim();
    const rawFr = customColorFr.trim();
    const rawAr = customColorAr.trim();
    const base = rawEn || rawFr || rawAr;
    if (!base) {
      flashBanner(
        t3(locale, "Enter a color name first.", "Saisissez un nom de coloris.", "أدخل اسم اللون أولاً.")
      );
      return;
    }
    if (!isSafeClientImage(customColorImage)) {
      flashBanner(
        t3(locale, "Image URL must start with / or https://", "URL image invalide (/ ou https://).", "رابط الصورة يجب أن يبدأ بـ / أو https://")
      );
      return;
    }
    const hex = /^#[0-9a-fA-F]{3,8}$/.test(customColorHex.trim())
      ? customColorHex.trim().toUpperCase()
      : "#111211";
    const idBase = slugifyCategoryId(rawEn || rawFr || `color-${hex.slice(1)}`) || `color-${Date.now().toString(36)}`;
    if (draftColors.some((c) => c.id === idBase)) {
      flashBanner(
        t3(locale, "Color already added.", "Coloris déjà ajouté.", "هذا اللون مضاف بالفعل.")
      );
      return;
    }
    const nextColor: ColorwayOption = {
      id: idBase,
      nameEn: rawEn || base,
      nameFr: rawFr || base,
      nameAr: rawAr || base,
      hex,
      printHex: "#F4F2ED",
      image: customColorImage.trim() || "/images/hovest/urban-legacy-forest.jpg",
      inStock: true,
    };
    setDraftColors((prev) => (prev.length >= 30 ? prev : [...prev, nextColor]));
    setCustomColorEn("");
    setCustomColorFr("");
    setCustomColorAr("");
    setCustomColorImage("");
  };

  const handleAddRowColor = (product: ProductItem) => {
    const name = rowColorName.trim();
    if (!name) return;
    if (!isSafeClientImage(rowColorImage)) {
      flashBanner(
        t3(locale, "Image URL must start with / or https://", "URL image invalide (/ ou https://).", "رابط الصورة يجب أن يبدأ بـ / أو https://")
      );
      return;
    }
    const id = slugifyCategoryId(name) || `color-${Date.now().toString(36)}`;
    const hex = /^#[0-9a-fA-F]{3,8}$/.test(rowColorHex.trim()) ? rowColorHex.trim().toUpperCase() : "#111211";
    const ok = addProductColorway(product.id, {
      id,
      nameEn: name,
      nameFr: name,
      nameAr: rowColorAr.trim() || name,
      hex,
      printHex: "#F4F2ED",
      image: rowColorImage.trim() || product.gallery[0] || "/images/hovest/urban-legacy-forest.jpg",
      inStock: true,
    });
    if (!ok) {
      flashBanner(
        t3(locale, "Color already exists or max reached.", "Coloris déjà présent ou limite atteinte.", "اللون موجود مسبقاً أو وصلت للحد الأقصى.")
      );
      return;
    }
    syncConfigToServer();
    setAddingColorForId(null);
    setRowColorName("");
    setRowColorAr("");
    setRowColorImage("");
    flashBanner(t3(locale, `Added ${name} to ${product.title}`, `${name} ajouté à ${product.title}`, `تمت إضافة ${name}`));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    if (draftColors.length === 0) {
      flashBanner(
        t3(locale, "Add at least one colorway.", "Ajoutez au moins un coloris.", "أضف لوناً واحداً على الأقل.")
      );
      return;
    }
    const slug = newTitle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const selectedCategory =
      categories.find((c) => c.id === newCategoryId) ?? categories[0];
    const resolvedCategoryId = selectedCategory?.id ?? "hoodie";
    const resolvedSizingMode = selectedCategory?.sizingMode ?? "apparel";
    const isOneSizeCategory = resolvedSizingMode !== "apparel";

    const resolvedSubEn =
      newSubEn.trim() ||
      newSubFr.trim() ||
      (isOneSizeCategory
        ? `${getCategoryLabel(resolvedCategoryId, categories, "en")} • HOVEST™`
        : `${newGsm || 340} GSM Boxy Hoodie`);
    const resolvedSubFr =
      newSubFr.trim() ||
      newSubEn.trim() ||
      (isOneSizeCategory
        ? `${getCategoryLabel(resolvedCategoryId, categories, "fr")} • HOVEST™`
        : `Sweat Boxy ${newGsm || 340} GSM`);
    const resolvedSubAr =
      newSubAr.trim() ||
      (isOneSizeCategory
        ? `${getCategoryLabel(resolvedCategoryId, categories, "ar")} • HOVEST™`
        : `هودي بوكسي ${newGsm || 340} GSM`);

    const resolvedDefaultColor = draftColors.some((c) => c.id === defaultDraftColorId)
      ? defaultDraftColorId
      : draftColors[0].id;
    const resolvedGallery = Array.from(new Set(draftColors.map((c) => c.image)));
    const safeGsm = Math.min(800, Math.max(80, Math.round(Number(newGsm) || 340)));

    const created: ProductItem = {
      id: `hovest-${slug}-${Date.now().toString(36)}`,
      slug: slug || `drop-${Date.now().toString(36)}`,
      title: newTitle.trim().toUpperCase(),
      subtitleEn: resolvedSubEn,
      subtitleFr: resolvedSubFr,
      subtitleAr: resolvedSubAr,
      collection: newCollection,
      category: resolvedCategoryId,
      status: "active",
      priceDzd: Math.max(500, Math.min(500_000, newPrice || 3800)),
      gsm: safeGsm,
      fabricEn: isOneSizeCategory
        ? `Premium Heavyweight Cotton - ${safeGsm} GSM.`
        : `100% Combed Cotton - ${safeGsm} GSM Heavyweight Fleece.`,
      fabricFr: isOneSizeCategory
        ? `Coton épais premium - ${safeGsm} GSM.`
        : `Molleton ${safeGsm} GSM 100 % coton peigné.`,
      fabricAr: isOneSizeCategory
        ? `قطن فاخر متين - ${safeGsm} GSM.`
        : `قطن طبيعي 100% بوزن ${safeGsm} GSM.`,
      fitEn:
        resolvedSizingMode === "dimensions"
          ? "Everyday Carry Format."
          : resolvedSizingMode === "one-size"
            ? "One Size Adjustable."
            : "Unisex Boxy Oversized Fit.",
      fitFr:
        resolvedSizingMode === "dimensions"
          ? "Format Quotidien."
          : resolvedSizingMode === "one-size"
            ? "Taille Unique Réglable."
            : "Coupe Boxy Ample Unisexe.",
      fitAr:
        resolvedSizingMode === "dimensions"
          ? "حجم يومي عملي."
          : resolvedSizingMode === "one-size"
            ? "مقاس موحد قابل للتعديل."
            : "قصة بوكسي أوفرسايزد مريحة.",
      descriptionEn: newSubEn.trim() || "New piece from HOVEST™ Oran Studio.",
      descriptionFr: newSubFr.trim() || "Nouvelle pièce atelier HOVEST™ Oran.",
      descriptionAr: newSubAr.trim() || "إصدار جديد من أتيليه HOVEST™ وهران.",
      sizes: isOneSizeCategory ? ["ONE_SIZE"] : ["S", "M", "L", "XL"],
      defaultColorId: resolvedDefaultColor,
      colorways: draftColors.map((c) => ({ ...c })),
      gallery: resolvedGallery,
      badgeEn: "NEW RELEASE",
      badgeFr: "NOUVEAUTÉ",
      badgeAr: "إصدار جديد",
    };
    addProduct(created);
    syncConfigToServer();
    setNewTitle("");
    setNewSubEn("");
    setNewSubFr("");
    setNewSubAr("");
    setNewGsm(340);
    setDraftColors([{ ...URBAN_LEGACY_COLORWAYS[0] }]);
    setDefaultDraftColorId(URBAN_LEGACY_COLORWAYS[0].id);
    setShowNewProduct(false);
    flashBanner(t3(locale, `${created.title} added to catalog`, `${created.title} ajouté au catalogue`, `تمت إضافة ${created.title}`));
  };

  const handleCreateManualOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mName.trim() || !isValidAlgerianPhone(mPhone) || !mCommune.trim()) {
      flashBanner(
        t3(
          locale,
          "Check name, phone (05/06/07), and city",
          "Vérifiez nom, téléphone (05/06/07) et commune",
          "تأكد من الاسم والهاتف والبلدية"
        )
      );
      return;
    }
    const chosenProd = products.find((p) => p.id === mProductId) ?? products[0];
    const chosenColor = chosenProd.colorways[0];
    const effectiveManualSize: GarmentSize =
      chosenProd.sizes.includes(mSize) ? mSize : chosenProd.sizes[0] ?? "M";
    const chosenWilaya = wilayas.find((w) => w.code === mWilaya) ?? wilayas[30];
    const effMode = mMode === "stopdesk" && chosenWilaya.stopdesk === null ? "domicile" : mMode;
    const ship = effMode === "stopdesk" && chosenWilaya.stopdesk !== null ? chosenWilaya.stopdesk : chosenWilaya.domicile;
    const sub = chosenProd.priceDzd * mQty;
    const disc = mQty >= 2 ? 400 : 0;
    const tot = Math.max(0, sub - disc) + ship;

    setMSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: mName.trim(),
          phone: sanitizeAlgerianPhone(mPhone),
          wilayaCode: chosenWilaya.code,
          wilayaName: getWilayaLabel(chosenWilaya, locale),
          commune: mCommune.trim(),
          deliveryMode: effMode,
          shippingDzd: ship,
          subtotalDzd: sub,
          discountDzd: disc || undefined,
          promoCode: disc > 0 ? "PACK2" : undefined,
          totalDzd: tot,
          notes: t3(
            locale,
            "Manual order (Instagram DM / Phone)",
            "Commande manuelle (DM Instagram / Appel)",
            "طلب يدوي (إنستغرام / هاتف)"
          ),
          items: [
            {
              key: `${chosenProd.id}::${chosenColor.id}::${effectiveManualSize}`,
              productId: chosenProd.id,
              slug: chosenProd.slug,
              title: chosenProd.title,
              colorId: chosenColor.id,
              colorNameEn: chosenColor.nameEn,
              colorNameFr: chosenColor.nameFr,
              colorNameAr: chosenColor.nameAr,
              colorHex: chosenColor.hex,
              size: effectiveManualSize,
              quantity: mQty,
              image: chosenColor.image,
            },
          ],
        }),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        addOrder(data.order);
        setMName("");
        setMPhone("");
        setMCommune("");
        setMQty(1);
        setShowManualOrder(false);
        flashBanner(
          t3(
            locale,
            `Manual order ${data.orderId} saved`,
            `Commande manuelle ${data.orderId} enregistrée`,
            `تم تسجيل الطلب اليدوي ${data.orderId}`
          )
        );
      }
    } finally {
      setMSubmitting(false);
    }
  };

  const navItems: {
    id: string;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
    urgent?: boolean;
  }[] = [
    { id: "overview", label: t3(locale, "Overview", "Aperçu", "نظرة عامة"), icon: LayoutDashboard },
    {
      id: "orders",
      label: t3(locale, "Orders", "Commandes", "الطلبات"),
      icon: Clock,
      badge: pendingCount > 0 ? pendingCount : orders.length > 0 ? orders.length : undefined,
      urgent: pendingCount > 0,
    },
    { id: "catalog", label: t3(locale, "Catalog", "Catalogue", "المنتجات"), icon: Package, badge: products.length },
    { id: "categories", label: t3(locale, "Categories", "Catégories", "التصنيفات"), icon: FolderKanban, badge: categories.length },
    { id: "promos", label: t3(locale, "Promos", "Promos", "الأكواد"), icon: Tag, badge: promoCodes.length },
    { id: "vip", label: t3(locale, "VIP & Poll", "VIP & Sondage", "VIP والاستطلاع"), icon: Users, badge: vipLeads.length > 0 ? vipLeads.length : undefined },
    { id: "zrexpress", label: t3(locale, "ZR Express", "ZR Express", "ZR Express"), icon: Truck },
    { id: "settings", label: t3(locale, "Settings", "Paramètres", "الإعدادات"), icon: Settings },
  ];

  const activeNavMeta = navItems.find((n) => n.id === activeAdminTab) ?? navItems[0];

  const handleSelectNav = (id: string) => {
    setActiveAdminTab(id);
    setMobileNavOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  const handleDeleteProduct = (prod: ProductItem) => {
    if (products.length <= 1) {
      flashBanner(t3(locale, "At least 1 piece is required.", "Au moins 1 pièce requise.", "يجب بقاء قطعة واحدة على الأقل."));
      return;
    }
    const ok = removeProduct(prod.id);
    if (ok) {
      syncConfigToServer();
      setConfirmDeleteProdId(null);
      flashBanner(t3(locale, `${prod.title} deleted`, `${prod.title} supprimé`, `تم حذف ${prod.title}`));
    }
  };

  const renderSidebarLinks = (compact: boolean) => (
    <nav className="flex-1 space-y-1 px-2.5 py-3 overflow-y-auto" aria-label="Admin navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activeAdminTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            title={compact ? item.label : undefined}
            onClick={() => handleSelectNav(item.id)}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand/35",
              compact && "justify-center px-0",
              active
                ? "bg-emerald-brand text-emerald-ink font-semibold"
                : "text-muted hover:bg-surface hover:text-ink"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!compact && <span className="flex-1 truncate">{item.label}</span>}
            {!compact && item.badge !== undefined && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums",
                  active
                    ? "bg-black/20 text-emerald-ink"
                    : item.urgent
                      ? "bg-signal/15 text-signal"
                      : "bg-surface text-muted"
                )}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-dvh w-full bg-canvas text-ink">
      {/* Desktop Sticky Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex lg:sticky lg:top-0 lg:h-dvh shrink-0 flex-col border-e border-hairline bg-elevated transition-[width] duration-200",
          sidebarCollapsed ? "w-[72px]" : "w-60"
        )}
      >
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-hairline px-3",
            sidebarCollapsed ? "justify-center" : "justify-between gap-2"
          )}
        >
          <button
            type="button"
            onClick={() => handleSelectNav("overview")}
            className="flex min-w-0 items-center gap-2.5 text-start cursor-pointer"
          >
            <HovestEmblem className="h-8 w-8 shrink-0" />
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="font-display text-xs font-bold tracking-wider truncate">HOVEST™</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-brand truncate">
                  {t3(locale, "Studio Console", "Console Atelier", "لوحة الإدارة")}
                </p>
              </div>
            )}
          </button>
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              aria-label="Collapse sidebar"
              className="rounded-lg p-1.5 text-muted hover:bg-surface hover:text-ink transition-colors cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        {renderSidebarLinks(sidebarCollapsed)}

        <div className="shrink-0 border-t border-hairline p-2.5 space-y-2">
          {sidebarCollapsed ? (
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                aria-label="Expand sidebar"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted hover:bg-surface hover:text-ink cursor-pointer"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                aria-label="Toggle theme"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted hover:bg-surface hover:text-ink cursor-pointer"
              >
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={handleLock}
                title={t3(locale, "Lock console", "Verrouiller", "قفل")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted hover:bg-signal/10 hover:text-signal cursor-pointer"
              >
                <Lock className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2 px-1">
                <LanguageSwitcher locale={locale} variant="pills" />
                <button
                  type="button"
                  onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                  aria-label="Toggle theme"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface/75 text-ink hover:border-emerald-brand transition-colors cursor-pointer"
                >
                  {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 px-1">
                <Link
                  href={`/${locale}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted hover:text-emerald-brand transition-colors"
                >
                  <span>{t3(locale, "Live Store", "Boutique", "المتجر")}</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
                <button
                  type="button"
                  onClick={handleLock}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-mono text-[11px] text-muted hover:bg-signal/10 hover:text-signal transition-colors cursor-pointer"
                >
                  <Lock className="h-3 w-3" />
                  <span>{t3(locale, "Lock", "Quitter", "قفل")}</span>
                </button>
              </div>
              <p className="px-1 font-mono text-[10px] text-muted/80">
                {lastSyncedAt
                  ? t3(locale, `Synced • ${lastSyncedAt}`, `Synchro • ${lastSyncedAt}`, `محدث • ${lastSyncedAt}`)
                  : t3(locale, "Oran 31000 • Live", "Oran 31000 • En ligne", "وهران 31000 • متصل")}
              </p>
            </>
          )}
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar Drawer */}
      <AnimatePresence>
        {mobileNavOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileNavOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: isAr ? 280 : -280 }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? 280 : -280 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="absolute inset-y-0 start-0 flex w-72 max-w-[85vw] flex-col border-e border-hairline bg-elevated shadow-2xl"
            >
              <div className="flex h-14 items-center justify-between border-b border-hairline px-4">
                <div className="flex items-center gap-2.5">
                  <HovestEmblem className="h-7 w-7 shrink-0" />
                  <span className="font-display text-xs font-bold tracking-wider">HOVEST™ STUDIO</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Close navigation"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderSidebarLinks(false)}
              <div className="border-t border-hairline p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <LanguageSwitcher locale={locale} variant="pills" onSelect={() => setMobileNavOpen(false)} />
                  <button
                    type="button"
                    onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                    aria-label="Toggle theme"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink cursor-pointer"
                  >
                    {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <div className="flex items-center justify-between px-1">
                  <Link href={`/${locale}`} className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-brand">
                    <span>{t3(locale, "Live Store", "Boutique", "المتجر")}</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                  <button type="button" onClick={handleLock} className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-signal cursor-pointer">
                    <Lock className="h-3 w-3" />
                    <span>{t3(locale, "Lock", "Quitter", "قفل")}</span>
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Contextual Admin Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-hairline bg-canvas/95 backdrop-blur-md px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-hairline bg-elevated text-ink lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-xl font-bold truncate">
                {activeNavMeta.label}
              </h1>
              <p className="hidden sm:block font-mono text-[10px] uppercase tracking-wider text-muted">
                {t3(
                  locale,
                  `${pendingCount} pending call${pendingCount === 1 ? "" : "s"} • ${products.length} pieces • ${categories.length} categories`,
                  `${pendingCount} à confirmer • ${products.length} pièces • ${categories.length} catégories`,
                  `${pendingCount} بانتظار التأكيد • ${products.length} قطع • ${categories.length} تصنيفات`
                )}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => void syncFromServer()} disabled={syncing}>
              <RefreshCw className={cn("h-3.5 w-3.5", syncing && "animate-spin")} />
              <span className="hidden sm:inline">{t3(locale, "Sync", "Synchro", "تحديث")}</span>
            </Button>
            <Button variant="emerald" size="sm" onClick={exportCsv} disabled={orders.length === 0}>
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t3(locale, "Export CSV", "Export CSV", "تصدير CSV")}</span>
            </Button>
          </div>
        </header>

        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 space-y-6 pb-24">
          <AnimatePresence>
            {savedBanner && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-xl border border-emerald-brand/40 bg-emerald-brand/10 px-4 py-2.5 font-mono text-xs text-emerald-brand"
              >
                ✓ {savedBanner}
              </motion.div>
            )}
          </AnimatePresence>

          <Tabs.Root value={activeAdminTab} onValueChange={setActiveAdminTab} className="space-y-6">
            {/* Overview Home View */}
            <Tabs.Content value="overview" className="hovest-tab-content space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter("pending_confirmation");
                    handleSelectNav("orders");
                  }}
                  className="rounded-2xl border border-hairline bg-elevated p-4 text-start space-y-1 hover:border-signal/50 transition-colors cursor-pointer"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {t3(locale, "Needs Confirmation", "À Confirmer", "بانتظار التأكيد")}
                  </p>
                  <p className="font-display text-2xl font-bold text-signal tabular-nums">{pendingCount}</p>
                </button>
                <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {t3(locale, "Confirmation Rate", "Taux Confirmation", "نسبة التأكيد")}
                  </p>
                  <p className="font-display text-2xl font-bold text-emerald-brand tabular-nums">
                    {confirmRate}%
                  </p>
                </div>
                <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {t3(locale, "Active COD Revenue", "CA COD Actif", "إجمالي المداخيل")}
                  </p>
                  <p className="font-display text-2xl font-bold tabular-nums">
                    {formatDZD(totalRevenue, locale)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectNav("catalog")}
                  className="rounded-2xl border border-hairline bg-elevated p-4 text-start space-y-1 hover:border-emerald-brand/50 transition-colors cursor-pointer"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {t3(locale, "Sold-Out Colors", "Coloris Épuisés", "ألوان نفدت")}
                  </p>
                  <p className="font-display text-2xl font-bold tabular-nums">{soldOutColorCount}</p>
                </button>
              </div>

              {/* Quick Actions Strip */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  variant="emerald"
                  size="sm"
                  onClick={() => {
                    setShowManualOrder(true);
                    handleSelectNav("orders");
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t3(locale, "New Manual Order", "Commande Instagram / Tél", "طلب يدوي جديد")}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowNewProduct(true);
                    handleSelectNav("catalog");
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t3(locale, "New Piece", "Nouvelle Pièce", "قطعة جديدة")}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectNav("categories")}
                >
                  <FolderKanban className="h-3.5 w-3.5" />
                  <span>{t3(locale, "Manage Categories", "Gérer Catégories", "إدارة التصنيفات")}</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setZrSubTab("desks");
                    handleSelectNav("zrexpress");
                  }}
                >
                  <Truck className="h-3.5 w-3.5" />
                  <span>{t3(locale, "ZR Desks (80)", "Bureaux ZR (80)", "مكاتب ZR (80)")}</span>
                </Button>
              </div>

              <div className="grid gap-5 lg:grid-cols-12">
                {/* Urgent Call Queue */}
                <div className="lg:col-span-7 rounded-2xl border border-hairline bg-elevated p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-sm sm:text-base font-bold">
                      {t3(locale, "Urgent Call Queue", "Appels Prioritaires", "طلبات تنتظر الاتصال")}
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleSelectNav("orders")}
                      className="font-mono text-[11px] font-semibold text-emerald-brand hover:underline cursor-pointer"
                    >
                      {t3(locale, "All orders →", "Voir tout →", "كل الطلبات")}
                    </button>
                  </div>

                  {pendingOrders.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-hairline bg-surface/40 px-4 py-8 text-center space-y-2">
                      <p className="font-semibold text-sm text-ink">
                        {t3(locale, "Queue is clear", "Aucune commande en attente", "لا توجد طلبات معلقة")}
                      </p>
                      <p className="text-xs text-muted">
                        {t3(
                          locale,
                          "New COD checkouts will appear here for phone confirmation.",
                          "Les nouvelles commandes apparaîtront ici pour confirmation téléphonique.",
                          "ستظهر الطلبات الجديدة هنا لتأكيدها عبر الهاتف."
                        )}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {pendingOrders.slice(0, 5).map((o) => (
                        <div
                          key={o.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-hairline/70 bg-surface/50 px-3.5 py-3 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-ink truncate">
                              {o.customerName}{" "}
                              <span className="font-mono text-[11px] text-emerald-brand">
                                • {o.wilayaCode} {o.wilayaName}
                              </span>
                            </p>
                            <p className="font-mono text-[11px] text-muted">
                              {o.id} • {formatDZD(o.totalDzd, locale)} • {o.deliveryMode.toUpperCase()}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <a
                              href={`tel:${o.phone}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-elevated text-ink hover:border-emerald-brand"
                              aria-label={`Call ${o.customerName}`}
                            >
                              <Phone className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={buildWhatsAppLink(
                                o.phone,
                                `Salam ${o.customerName}, HOVEST™ ici pour confirmer votre commande ${o.id} (${formatDZD(o.totalDzd, locale)}).`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-brand text-emerald-ink"
                              aria-label={`WhatsApp ${o.customerName}`}
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Top Wilayas Breakdown */}
                <div className="lg:col-span-5 rounded-2xl border border-hairline bg-elevated p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-sm sm:text-base font-bold">
                      {t3(locale, "Top Wilayas", "Top Wilayas", "أكثر الولايات طلباً")}
                    </h2>
                    <Badge variant="emerald">{ZR_SERVICE_RULES.coveredWilayas} hubs</Badge>
                  </div>

                  {topWilayas.length === 0 ? (
                    <p className="py-8 text-center text-xs text-muted">
                      {t3(locale, "No orders yet to rank wilayas.", "Pas encore de commandes.", "لا توجد بيانات بعد.")}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {topWilayas.map((tw) => {
                        const maxCount = topWilayas[0]?.count || 1;
                        const pct = Math.round((tw.count / maxCount) * 100);
                        return (
                          <div key={tw.code} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium truncate">
                                {tw.code} • {tw.name}
                              </span>
                              <span className="font-mono text-muted shrink-0">
                                {tw.count} • {formatDZD(tw.rev, locale)}
                              </span>
                            </div>
                            <div className="h-1.5 overflow-hidden rounded-full bg-surface">
                              <div className="h-full rounded-full bg-emerald-brand" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </Tabs.Content>

        {/* Tab 1: Orders Pipeline */}
        <Tabs.Content value="orders" className="hovest-tab-content space-y-5">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center justify-between">
            <div className="flex flex-wrap items-center gap-2.5 flex-1">
              <div className="relative w-full sm:flex-1 max-w-md">
                <Search className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder={t3(
                    locale,
                    "Search customer, 05/06/07, wilaya, HV-...",
                    "Rechercher client, 05/06/07, wilaya, HV-...",
                    "بحث بالاسم، الهاتف، الولاية أو الرمز..."
                  )}
                  className="w-full rounded-xl border border-hairline bg-elevated ps-10 pe-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
                />
              </div>
              <Button
                type="button"
                variant={showManualOrder ? "lilac" : "outline"}
                size="sm"
                onClick={() => setShowManualOrder((v) => !v)}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t3(locale, "Add Manual Order", "Commande Instagram / Tél", "إضافة طلب يدوي")}</span>
              </Button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(["all", ...STATUS_COLUMNS.map((s) => s.id), "cancelled"] as const).map((st) => {
                const active = statusFilter === st;
                const stCol = STATUS_COLUMNS.find((c) => c.id === st);
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      "relative z-10 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors border",
                      active
                        ? "border-transparent text-emerald-ink font-semibold"
                        : "border-hairline bg-elevated text-muted hover:text-ink"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-status-filter"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 -z-10 rounded-full bg-emerald-brand shadow-xs"
                      />
                    )}
                    <span>
                      {st === "all"
                        ? t3(locale, "All", "Toutes", "الكل")
                        : st === "cancelled"
                        ? t3(locale, "Cancelled", "Annulées", "ملغاة")
                        : stCol
                        ? t3(locale, stCol.labelEn, stCol.labelFr, stCol.labelAr)
                        : st}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence>
            {showManualOrder && (
              <motion.form
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                onSubmit={handleCreateManualOrder}
                className="rounded-3xl border border-emerald-brand/35 bg-elevated p-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 items-end"
              >
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "Customer *", "Client *", "الزبون *")}
                  </span>
                  <input
                    required
                    type="text"
                    value={mName}
                    onChange={(e) => setMName(e.target.value)}
                    placeholder={t3(locale, "Full name", "Nom client", "الاسم الكامل")}
                    className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "Phone (05/06/07) *", "Téléphone (05/06/07) *", "الهاتف (05/06/07) *")}
                  </span>
                  <input
                    required
                    type="tel"
                    value={mPhone}
                    onChange={(e) => setMPhone(sanitizeAlgerianPhone(e.target.value))}
                    placeholder="0550..."
                    className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs"
                  />
                </label>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">Wilaya</span>
                  <HovestSelect
                    size="sm"
                    value={mWilaya}
                    onChange={setMWilaya}
                    isRtl={isAr}
                    options={wilayas.map((w) => ({
                      value: w.code,
                      badge: w.code,
                      label: getWilayaLabel(w, locale),
                    }))}
                  />
                </div>
                <label className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "City / Commune *", "Commune *", "البلدية *")}
                  </span>
                  <input
                    required
                    type="text"
                    value={mCommune}
                    onChange={(e) => setMCommune(e.target.value)}
                    placeholder="Bir El Djir"
                    className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                  />
                </label>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "Piece", "Pièce", "القطعة")}
                  </span>
                  <HovestSelect
                    size="sm"
                    searchable={false}
                    value={mProductId}
                    onChange={(nextId) => {
                      setMProductId(nextId);
                      const targetProd = products.find((p) => p.id === nextId);
                      if (targetProd && !targetProd.sizes.includes(mSize)) {
                        setMSize(targetProd.sizes[0] ?? "M");
                      }
                    }}
                    options={products.map((p) => ({ value: p.id, label: p.title }))}
                  />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "Mode & Size", "Mode & Taille", "التوصيل والمقاس")}
                  </span>
                  <div className="flex gap-2">
                    <HovestSelect
                      size="sm"
                      searchable={false}
                      value={mMode}
                      onChange={(v) => setMMode(v as "domicile" | "stopdesk")}
                      options={[
                        { value: "domicile", label: t3(locale, "Home", "Domicile", "للمنزل") },
                        { value: "stopdesk", label: "Stopdesk" },
                      ]}
                    />
                    <HovestSelect
                      size="sm"
                      searchable={false}
                      value={
                        (products.find((p) => p.id === mProductId)?.sizes ?? ["S", "M", "L", "XL"]).includes(mSize)
                          ? mSize
                          : (products.find((p) => p.id === mProductId)?.sizes[0] ?? "M")
                      }
                      onChange={(v) => setMSize(v as GarmentSize)}
                      options={(products.find((p) => p.id === mProductId)?.sizes ?? ["S", "M", "L", "XL"]).map((s) => ({
                        value: s,
                        label: formatSizeLabel(s, locale),
                      }))}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "Quantity", "Quantité", "الكمية")}
                  </span>
                  <QuantityStepper size="sm" value={mQty} onChange={setMQty} />
                </div>
                <Button type="submit" variant="emerald" size="sm" className="h-10" disabled={mSubmitting}>
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t3(locale, "Create HV- Order", "Créer Commande HV-", "تسجيل الطلب")}</span>
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {filteredOrders.length === 0 ? (
            <div className="rounded-3xl border border-hairline bg-elevated p-10 text-center space-y-2">
              <p className="font-display text-lg font-bold">
                {t3(locale, "No matching orders", "Aucune commande correspondante", "لا توجد طلبات مطابقة")}
              </p>
              <p className="text-xs text-muted">
                {t3(
                  locale,
                  "New customer orders submitted at /checkout appear here automatically.",
                  "Les nouvelles commandes passées depuis /checkout apparaissent ici automatiquement.",
                  "الطلبات الجديدة تظهر هنا تلقائياً عند تسجيلها من صفحة الدفع."
                )}
              </p>
            </div>
          ) : (
            <LayoutGroup id="admin-orders-grid">
              <div className="grid gap-4 md:grid-cols-2">
                <AnimatePresence mode="popLayout" initial={false}>
                  {filteredOrders.map((order) => {
                    const trackVal = trackingDrafts[order.id] ?? order.trackingCode ?? "";
                    const noteVal = noteDrafts[order.id] ?? order.adminNote ?? "";
                    const hasUnsavedDraft =
                      trackVal.trim() !== (order.trackingCode ?? "").trim() ||
                      noteVal.trim() !== (order.adminNote ?? "").trim();
                    const nextStep = NEXT_STEP_CONFIG[order.status];
                    const totalUnits = order.items.reduce((s, it) => s + it.quantity, 0);
                    const canAdjustQty = order.status !== "delivered" && order.status !== "cancelled";
                    const trackPath = `/${locale}/track?code=${encodeURIComponent(order.id)}&phone=${encodeURIComponent(order.phone)}`;
                    const fullTrackUrl =
                      typeof window !== "undefined" ? `${window.location.origin}${trackPath}` : trackPath;
                    const slipText = `${order.customerName} | ${order.phone} | ${order.wilayaCode} ${order.wilayaName} - ${order.commune} | ${order.deliveryMode.toUpperCase()} | ${formatDZD(order.totalDzd, locale)} | ${order.items.map((i) => `${i.quantity}x ${i.title} (${getColorwayLabel({ id: i.colorId, nameEn: i.colorNameEn, nameFr: i.colorNameFr, nameAr: i.colorNameAr }, locale)} ${formatSizeLabel(i.size, locale)})`).join(", ")}`;

                    return (
                      <motion.div
                        key={order.id}
                        layout="position"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="min-w-0 rounded-3xl border border-hairline bg-elevated p-4 sm:p-5 space-y-4"
                      >
                    <div className="flex items-start justify-between gap-2 border-b border-hairline pb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-emerald-brand">
                            {order.id}
                          </span>
                          <Badge variant="emerald">
                            {totalUnits}{" "}
                            {t3(
                              locale,
                              totalUnits > 1 ? "pcs" : "pc",
                              totalUnits > 1 ? "pcs" : "pc",
                              totalUnits > 1 ? "قطع" : "قطعة"
                            )}
                          </Badge>
                          <Badge variant="lilac">{order.deliveryMode.toUpperCase()}</Badge>
                          {order.promoCode && <Badge variant="outline">{order.promoCode}</Badge>}
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                            <Clock className="h-3 w-3" />
                            {formatAdminDate(order.createdAt, locale)}
                          </span>
                        </div>
                        <p className="mt-1 font-semibold">{order.customerName}</p>
                        <p className="font-mono text-xs text-muted">
                          {order.wilayaCode} {order.wilayaName} - {order.commune}
                        </p>
                      </div>
                      <div className="text-end shrink-0">
                        <span className="font-mono text-lg font-bold text-emerald-brand">
                          {formatDZD(order.totalDzd, locale)}
                        </span>
                        <p className="font-mono text-[10px] text-muted">
                          +{formatDZD(order.shippingDzd, locale)} {t3(locale, "ship", "liv.", "توصيل")}
                          {order.discountDzd ? ` • -${order.discountDzd}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      {order.items.map((it, idx) => (
                        <div
                          key={idx}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface/55 px-3 py-2"
                        >
                          <span className="font-medium text-ink">
                            <strong className="font-mono text-emerald-brand">{it.quantity}×</strong>{" "}
                            {it.title} (
                            {getColorwayLabel(
                              {
                                id: it.colorId,
                                nameEn: it.colorNameEn,
                                nameFr: it.colorNameFr,
                                nameAr: it.colorNameAr,
                              },
                              locale
                            )}{" "}
                            • {formatSizeLabel(it.size, locale)})
                          </span>
                          {canAdjustQty && (
                            <QuantityStepper
                              size="sm"
                              value={it.quantity}
                              onChange={(q) => handleOrderItemQtyChange(order, idx, q)}
                              ariaLabelDecrease={t3(locale, "Decrease quantity", "Réduire quantité article", "تقليل الكمية")}
                              ariaLabelIncrease={t3(locale, "Increase quantity", "Augmenter quantité article", "زيادة الكمية")}
                            />
                          )}
                        </div>
                      ))}
                      {order.notes && (
                        <p className="pt-1 text-muted italic">
                          {t3(locale, "Customer:", "Client :", "ملاحظة الزبون:")} &quot;{order.notes}&quot;
                        </p>
                      )}
                    </div>

                    {/* Tracking code & internal owner note */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      <label className="space-y-1">
                        <span className="font-mono text-[10px] uppercase text-muted">
                          {t3(locale, "ZR Express Waybill #", "N° Bordereau ZR Express", "رقم التتبع ZR Express")}
                        </span>
                        <input
                          type="text"
                          value={trackVal}
                          onChange={(e) =>
                            setTrackingDrafts((p) => ({ ...p, [order.id]: e.target.value }))
                          }
                          placeholder="ZR-849210..."
                          className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs focus:border-emerald-brand focus:outline-none"
                        />
                      </label>
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] uppercase text-muted">
                          {t3(locale, "Internal Studio Note", "Note interne atelier", "ملاحظة خاصة")}
                        </span>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={noteVal}
                            onChange={(e) =>
                              setNoteDrafts((p) => ({ ...p, [order.id]: e.target.value }))
                            }
                            placeholder={t3(locale, "e.g. Confirmed call at 3 PM...", "Ex : Appel OK à 15h...", "ملاحظة...")}
                            className="flex-1 min-w-0 rounded-xl border border-hairline bg-surface px-3 py-2 text-xs focus:border-emerald-brand focus:outline-none"
                          />
                          <Button
                            type="button"
                            variant={hasUnsavedDraft ? "emerald" : "outline"}
                            size="sm"
                            onClick={() =>
                              void handleOrderPatch(order.id, {
                                trackingCode: trackVal,
                                adminNote: noteVal,
                              })
                            }
                            title={t3(locale, "Save waybill & note", "Enregistrer suivi & note", "حفظ التتبع والملاحظة")}
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">
                              {t3(locale, "Save", "Enreg.", "حفظ")}
                            </span>
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-2 border-t border-hairline">
                      {/* 1-Click Next Pipeline Step + Tracking Preview */}
                      <div className="flex flex-wrap items-center gap-2">
                        {nextStep && (
                          <Button
                            type="button"
                            variant="emerald"
                            size="sm"
                            className="flex-1 min-w-[200px]"
                            onClick={() =>
                              void handleOrderPatch(order.id, {
                                status: nextStep.next,
                                trackingCode: trackVal,
                                adminNote: noteVal,
                              })
                            }
                          >
                            <span>{t3(locale, nextStep.labelEn, nextStep.labelFr, nextStep.labelAr)}</span>
                            <ArrowRight className={cn("h-3.5 w-3.5", isAr && "rotate-180")} />
                          </Button>
                        )}
                        <a
                          href={trackPath}
                          target="_blank"
                          rel="noreferrer"
                          title={t3(locale, "Open customer receipt", "Aperçu reçu client", "عرض إيصال الزبون")}
                        >
                          <Button type="button" variant="outline" size="sm">
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{t3(locale, "Customer Receipt", "Reçu Client", "إيصال الزبون")}</span>
                          </Button>
                        </a>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        <a href={`tel:${order.phone}`}>
                          <Button variant="outline" size="sm" className="w-full">
                            <Phone className="h-3.5 w-3.5" />
                            <span>{order.phone}</span>
                          </Button>
                        </a>
                        <a
                          href={buildWhatsAppLink(
                            order.phone,
                            trackVal.trim()
                              ? t3(
                                  locale,
                                  `Salam ${order.customerName}, your HOVEST™ order (${order.id}) has been handed to ZR Express.\nWaybill #: ${trackVal.trim()}\nReceipt: ${fullTrackUrl}`,
                                  `Salam ${order.customerName}, votre commande HOVEST™ (${order.id}) est remise à ZR Express.\nN° Bordereau : ${trackVal.trim()}\nReçu : ${fullTrackUrl}`,
                                  `سلام ${order.customerName}، تم تسليم طلبك من HOVEST™ (${order.id}) لشركة ZR Express.\nرقم التتبع: ${trackVal.trim()}\nالإيصال: ${fullTrackUrl}`
                                )
                              : order.status === "confirmed" || order.status === "packed" || order.status === "dispatched"
                                ? t3(
                                    locale,
                                    `Salam ${order.customerName}, your HOVEST™ order (${order.id}) is confirmed.\nReceipt: ${fullTrackUrl}`,
                                    `Salam ${order.customerName}, votre commande HOVEST™ (${order.id}) est confirmée.\nVotre reçu : ${fullTrackUrl}`,
                                    `سلام ${order.customerName}، تم تأكيد طلبك من HOVEST™ (${order.id}).\nالإيصال: ${fullTrackUrl}`
                                  )
                                : t3(
                                    locale,
                                    `Salam ${order.customerName}, HOVEST™ Oran reaching out to confirm order ${order.id} (${formatDZD(order.totalDzd, locale)}) to ${order.wilayaName}.\nReceipt: ${fullTrackUrl}`,
                                    `Salam ${order.customerName}, HOVEST™ Oran pour confirmer votre commande ${order.id} (${formatDZD(order.totalDzd, locale)}) à ${order.wilayaName}.\nVotre reçu : ${fullTrackUrl}`,
                                    `سلام ${order.customerName}، فريق HOVEST™ وهران لتأكيد طلبك ${order.id} (${formatDZD(order.totalDzd, locale)}) إلى ${order.wilayaName}.\nالإيصال: ${fullTrackUrl}`
                                  )
                          )}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Button variant="tinted" size="sm" className="w-full">
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>
                              {trackVal.trim()
                                ? t3(locale, "WhatsApp Waybill", "WhatsApp Suivi", "واتساب التتبع")
                                : "WhatsApp"}
                            </span>
                          </Button>
                        </a>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="col-span-2 sm:col-span-1"
                          onClick={() => {
                            void navigator.clipboard.writeText(slipText);
                            setCopiedId(order.id);
                            setTimeout(() => setCopiedId(null), 1500);
                          }}
                        >
                          {copiedId === order.id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-brand" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {copiedId === order.id
                              ? t3(locale, "Copied", "Copié", "تم النسخ")
                              : t3(locale, "Parcel Slip", "Fiche Colis", "بيانات الطرد")}
                          </span>
                        </Button>
                      </div>

                      <HovestSelect
                        id={`order-status-${order.id}`}
                        ariaLabel={t3(locale, "Order status", "Statut de commande", "حالة الطلب")}
                        size="sm"
                        searchable={false}
                        isRtl={isAr}
                        value={order.status}
                        onChange={(val) =>
                          void handleOrderPatch(order.id, {
                            status: val as OrderStatus,
                            trackingCode: trackVal,
                            adminNote: noteVal,
                          })
                        }
                        options={[
                          ...STATUS_COLUMNS.map((s) => ({
                            value: s.id,
                            label: t3(locale, s.labelEn, s.labelFr, s.labelAr),
                          })),
                          {
                            value: "cancelled",
                            label: t3(locale, "Cancelled", "Annulée", "ملغاة"),
                          },
                        ]}
                      />
                    </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </LayoutGroup>
          )}
        </Tabs.Content>

        {/* Dedicated Categories View */}
        <Tabs.Content value="categories" className="hovest-tab-content space-y-5">
          {/* Dynamic Product Categories Manager */}
          <div className="rounded-2xl border border-hairline bg-elevated p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                  {t3(locale, "Product Categories", "Catégories Produits", "تصنيفات المنتجات")}
                </h3>
                <p className="text-xs text-muted">
                  {t3(
                    locale,
                    "Add caps, bags, crewnecks, or any line. Filters and sizing update live across the store.",
                    "Ajoutez casquettes, sacs ou nouvelles lignes. Filtres et tailles se mettent à jour en direct.",
                    "أضف القبعات أو الحقائب أو أي تصنيف جديد. تتحدث الفلاتر والمقاسات تلقائياً في المتجر."
                  )}
                </p>
              </div>
              <Badge variant="emerald">
                {categories.length}/{MAX_CATEGORIES}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const usedCount = products.filter((p) => p.category === cat.id).length;
                const canDelete = usedCount === 0 && categories.length > 1;
                const isEditing = editingCatId === cat.id;

                if (isEditing) {
                  return (
                    <div
                      key={cat.id}
                      className="flex flex-wrap items-center gap-2 rounded-2xl border border-emerald-brand/50 bg-surface p-2.5 w-full"
                    >
                      <span className="font-mono text-[10px] uppercase text-muted px-1">
                        {cat.id}
                      </span>
                      <input
                        type="text"
                        value={editCatEn}
                        onChange={(e) => setEditCatEn(e.target.value)}
                        placeholder="EN"
                        aria-label={`${cat.id} EN`}
                        className="w-28 rounded-lg border border-hairline bg-elevated px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        value={editCatFr}
                        onChange={(e) => setEditCatFr(e.target.value)}
                        placeholder="FR"
                        aria-label={`${cat.id} FR`}
                        className="w-28 rounded-lg border border-hairline bg-elevated px-2.5 py-1.5 text-xs"
                      />
                      <input
                        type="text"
                        dir="rtl"
                        value={editCatAr}
                        onChange={(e) => setEditCatAr(e.target.value)}
                        placeholder="AR"
                        aria-label={`${cat.id} AR`}
                        className="w-28 rounded-lg border border-hairline bg-elevated px-2.5 py-1.5 text-xs"
                      />
                      <div className="w-36">
                        <HovestSelect
                          size="sm"
                          searchable={false}
                          value={editCatSizing}
                          onChange={(v) => setEditCatSizing(v as CategorySizingMode)}
                          options={[
                            { value: "apparel", label: sizingModeLabel("apparel") },
                            { value: "one-size", label: sizingModeLabel("one-size") },
                            { value: "dimensions", label: sizingModeLabel("dimensions") },
                          ]}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="emerald"
                        size="sm"
                        onClick={() => handleSaveCategoryEdit(cat.id)}
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{t3(locale, "Save", "Enreg.", "حفظ")}</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingCatId(null)}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  );
                }

                return (
                  <div
                    key={cat.id}
                    className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1.5 text-xs"
                  >
                    <span className="font-semibold text-ink">
                      {getCategoryLabel(cat.id, categories, locale)}
                    </span>
                    <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted border border-hairline/70">
                      {sizingModeLabel(cat.sizingMode)}
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-emerald-brand tabular-nums">
                      {usedCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => startEditCategory(cat)}
                      aria-label={`${t3(locale, "Edit", "Modifier", "تعديل")} ${cat.id}`}
                      className="rounded-full p-1 text-muted hover:text-ink hover:bg-elevated transition-colors cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      disabled={!canDelete}
                      title={
                        canDelete
                          ? t3(locale, "Delete category", "Supprimer la catégorie", "حذف التصنيف")
                          : t3(
                              locale,
                              usedCount > 0
                                ? `Used by ${usedCount} piece(s)`
                                : "Last category",
                              usedCount > 0
                                ? `Utilisée par ${usedCount} pièce(s)`
                                : "Dernière catégorie",
                              usedCount > 0
                                ? `مرتبط بـ ${usedCount} قطعة`
                                : "آخر تصنيف"
                            )
                      }
                      aria-label={`${t3(locale, "Delete", "Supprimer", "حذف")} ${cat.id}`}
                      className={cn(
                        "rounded-full p-1 transition-colors",
                        canDelete
                          ? "text-muted hover:text-signal hover:bg-signal/10 cursor-pointer"
                          : "text-muted/35 cursor-not-allowed"
                      )}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleCreateCategory}
              className="grid gap-2.5 sm:grid-cols-5 items-end border-t border-hairline/70 pt-3.5"
            >
              <label className="space-y-1">
                <span className="font-mono text-[10px] uppercase text-muted">
                  {t3(locale, "Name (EN)", "Nom (EN)", "الاسم (EN)")}
                </span>
                <input
                  type="text"
                  maxLength={40}
                  value={catNameEn}
                  onChange={(e) => setCatNameEn(e.target.value)}
                  placeholder="Crewnecks"
                  className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                />
              </label>
              <label className="space-y-1">
                <span className="font-mono text-[10px] uppercase text-muted">
                  {t3(locale, "Name (FR)", "Nom (FR)", "الاسم (FR)")}
                </span>
                <input
                  type="text"
                  maxLength={40}
                  value={catNameFr}
                  onChange={(e) => setCatNameFr(e.target.value)}
                  placeholder="Sweats col rond"
                  className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                />
              </label>
              <label className="space-y-1">
                <span className="font-mono text-[10px] uppercase text-muted">
                  {t3(locale, "Name (AR)", "Nom (AR)", "الاسم (AR)")}
                </span>
                <input
                  type="text"
                  dir="rtl"
                  maxLength={40}
                  value={catNameAr}
                  onChange={(e) => setCatNameAr(e.target.value)}
                  placeholder="سويت شيرت"
                  className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                />
              </label>
              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase text-muted">
                  {t3(locale, "Sizing Mode", "Type de Taille", "نوع المقاس")}
                </span>
                <HovestSelect
                  size="sm"
                  searchable={false}
                  value={catSizingMode}
                  onChange={(v) => setCatSizingMode(v as CategorySizingMode)}
                  options={[
                    { value: "apparel", label: sizingModeLabel("apparel") },
                    { value: "one-size", label: sizingModeLabel("one-size") },
                    { value: "dimensions", label: sizingModeLabel("dimensions") },
                  ]}
                />
              </div>
              <Button type="submit" variant="outline" size="sm" className="h-9">
                <Plus className="h-3.5 w-3.5" />
                <span>{t3(locale, "Add Category", "Ajouter Catégorie", "إضافة تصنيف")}</span>
              </Button>
            </form>
          </div>
        </Tabs.Content>

        {/* Dedicated Catalog & Inventory View */}
        <Tabs.Content value="catalog" className="hovest-tab-content space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1">
              <div className="relative flex-1 min-w-48 max-w-xs">
                <Search className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
                <input
                  type="text"
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  placeholder={t3(locale, "Search pieces...", "Rechercher une pièce...", "بحث في المنتجات...")}
                  className="w-full rounded-xl border border-hairline bg-elevated ps-9 pe-3 py-2 text-xs focus:border-emerald-brand focus:outline-none"
                />
              </div>
              <div className="w-40">
                <HovestSelect
                  size="sm"
                  searchable={false}
                  value={catalogCatFilter}
                  onChange={setCatalogCatFilter}
                  options={[
                    { value: "all", label: t3(locale, "All categories", "Toutes", "كل التصنيفات") },
                    ...categories.map((c) => ({
                      value: c.id,
                      label: getCategoryLabel(c.id, categories, locale),
                    })),
                  ]}
                />
              </div>
            </div>
            <Button variant="emerald" size="sm" onClick={() => setShowNewProduct((v) => !v)}>
              <Plus className="h-3.5 w-3.5" />
              <span>{t3(locale, "New Piece", "Nouvelle Pièce", "إضافة قطعة جديدة")}</span>
            </Button>
          </div>

          <AnimatePresence>
            {showNewProduct && (
              <motion.form
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                onSubmit={handleCreateProduct}
                className="rounded-2xl border border-emerald-brand/35 bg-elevated p-5 space-y-4"
              >
                <div className="grid gap-3 sm:grid-cols-6 items-end">
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Piece Name", "Nom de la pièce", "اسم القطعة")}
                    </span>
                    <input
                      required
                      type="text"
                      maxLength={120}
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="ORAN MIDNIGHT ZIP"
                      className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                    />
                  </label>
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Category", "Catégorie", "التصنيف")}
                    </span>
                    <HovestSelect
                      size="sm"
                      searchable={false}
                      value={
                        categories.some((c) => c.id === newCategoryId)
                          ? newCategoryId
                          : categories[0]?.id ?? "hoodie"
                      }
                      onChange={setNewCategoryId}
                      options={categories.map((c) => ({
                        value: c.id,
                        label: getCategoryLabel(c.id, categories, locale),
                      }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Collection", "Collection", "المجموعة")}
                    </span>
                    <HovestSelect
                      size="sm"
                      searchable={false}
                      value={newCollection}
                      onChange={(v) => setNewCollection(v as CollectionDrop)}
                      options={[
                        { value: "FW26/27", label: "FW26/27" },
                        { value: "SS26", label: "SS26" },
                        { value: "ARCHIVE-2025", label: "ARCHIVE-2025" },
                      ]}
                    />
                  </div>
                  <label className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "GSM", "GSM", "الوزن GSM")}
                    </span>
                    <input
                      type="number"
                      min={80}
                      max={800}
                      step={10}
                      value={newGsm}
                      onChange={(e) => setNewGsm(Number(e.target.value))}
                      className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Price (DZD)", "Prix (DA)", "السعر (دج)")}
                    </span>
                    <input
                      type="number"
                      min={500}
                      max={500000}
                      step={100}
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs"
                    />
                  </label>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <label className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Subtitle (EN)", "Sous-titre (EN)", "الوصف (EN)")}
                    </span>
                    <input
                      type="text"
                      value={newSubEn}
                      onChange={(e) => setNewSubEn(e.target.value)}
                      placeholder="340 GSM Boxy Hoodie"
                      className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Subtitle (FR)", "Sous-titre (FR)", "الوصف (FR)")}
                    </span>
                    <input
                      type="text"
                      value={newSubFr}
                      onChange={(e) => setNewSubFr(e.target.value)}
                      placeholder="Sweat Boxy 340 GSM"
                      className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Subtitle (AR)", "Sous-titre (AR)", "الوصف (AR)")}
                    </span>
                    <input
                      type="text"
                      dir="rtl"
                      value={newSubAr}
                      onChange={(e) => setNewSubAr(e.target.value)}
                      placeholder="هودي بوكسي 340 GSM"
                      className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                    />
                  </label>
                </div>

                {/* Colorways Builder */}
                <div className="space-y-3 rounded-2xl border border-hairline bg-surface/55 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(
                        locale,
                        `Colorways (${draftColors.length}) - click swatch to set default`,
                        `Coloris (${draftColors.length}) - clic pour définir par défaut`,
                        `الألوان (${draftColors.length}) - اضغط لاختيار الافتراضي`
                      )}
                    </span>
                    <span className="font-mono text-[10px] text-emerald-brand">
                      {getCategorySizingMode(newCategoryId, categories) !== "apparel"
                        ? t3(locale, "One Size", "Taille unique", "مقاس موحد")
                        : "S / M / L / XL"}
                    </span>
                  </div>

                  {/* Selected draft colorways */}
                  <div className="flex flex-wrap gap-2">
                    {draftColors.map((c) => {
                      const isDefault = c.id === defaultDraftColorId;
                      return (
                        <div
                          key={c.id}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border bg-elevated px-2.5 py-1 text-xs",
                            isDefault ? "border-emerald-brand" : "border-hairline"
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => setDefaultDraftColorId(c.id)}
                            className="inline-flex items-center gap-1.5 cursor-pointer"
                            title={t3(locale, "Set default color", "Définir par défaut", "تعيين كافتراضي")}
                          >
                            <span
                              className="h-4 w-4 rounded-full border border-black/20 shrink-0"
                              style={{ backgroundColor: c.hex }}
                            />
                            <span className="font-medium text-ink">
                              {getColorwayLabel(c, locale)}
                            </span>
                            {isDefault && (
                              <span className="rounded-full bg-emerald-brand/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-brand">
                                {t3(locale, "DEFAULT", "DÉFAUT", "افتراضي")}
                              </span>
                            )}
                          </button>
                          {draftColors.length > 1 && (
                            <button
                              type="button"
                              onClick={() => togglePresetDraftColor(c)}
                              aria-label={`Remove ${c.id}`}
                              className="rounded-full p-0.5 text-muted hover:text-signal cursor-pointer"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Quick Studio Presets */}
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase text-muted">
                      {t3(locale, "Studio Presets", "Palette Studio", "ألوان جاهزة")}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {URBAN_LEGACY_COLORWAYS.map((preset) => {
                        const selected = draftColors.some((c) => c.id === preset.id);
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => togglePresetDraftColor(preset)}
                            title={getColorwayLabel(preset, locale)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[11px] transition-colors cursor-pointer",
                              selected
                                ? "border-emerald-brand bg-emerald-brand/12 text-ink font-semibold"
                                : "border-hairline bg-elevated text-muted hover:border-ink/40"
                            )}
                          >
                            <span
                              className="h-3.5 w-3.5 rounded-full border border-black/15 shrink-0"
                              style={{ backgroundColor: preset.hex }}
                            />
                            <span>{getColorwayLabel(preset, locale)}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Add Custom Colorway */}
                  <div className="grid gap-2 sm:grid-cols-6 items-end border-t border-hairline/70 pt-3">
                    <label className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-muted">
                        {t3(locale, "Color (EN)", "Couleur (EN)", "اللون (EN)")}
                      </span>
                      <input
                        type="text"
                        maxLength={40}
                        value={customColorEn}
                        onChange={(e) => setCustomColorEn(e.target.value)}
                        placeholder="Olive Drab"
                        className="w-full rounded-xl border border-hairline bg-elevated px-2.5 py-1.5 text-xs"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-muted">
                        {t3(locale, "Color (FR)", "Couleur (FR)", "اللون (FR)")}
                      </span>
                      <input
                        type="text"
                        maxLength={40}
                        value={customColorFr}
                        onChange={(e) => setCustomColorFr(e.target.value)}
                        placeholder="Olive"
                        className="w-full rounded-xl border border-hairline bg-elevated px-2.5 py-1.5 text-xs"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-muted">
                        {t3(locale, "Color (AR)", "Couleur (AR)", "اللون (AR)")}
                      </span>
                      <input
                        type="text"
                        dir="rtl"
                        maxLength={40}
                        value={customColorAr}
                        onChange={(e) => setCustomColorAr(e.target.value)}
                        placeholder="زيتوني"
                        className="w-full rounded-xl border border-hairline bg-elevated px-2.5 py-1.5 text-xs"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-muted">
                        {t3(locale, "Hex Swatch", "Nuance Hex", "درجة اللون")}
                      </span>
                      <div className="flex items-center gap-1.5 rounded-xl border border-hairline bg-elevated px-2 py-1">
                        <input
                          type="color"
                          value={customColorHex}
                          onChange={(e) => setCustomColorHex(e.target.value)}
                          className="h-6 w-7 cursor-pointer border-0 bg-transparent p-0"
                        />
                        <span dir="ltr" className="font-mono text-[10px] text-ink uppercase">
                          {customColorHex}
                        </span>
                      </div>
                    </label>
                    <label className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-muted">
                        {t3(locale, "Image URL (opt.)", "Image (opt.)", "رابط صورة (اختياري)")}
                      </span>
                      <input
                        type="text"
                        dir="ltr"
                        value={customColorImage}
                        onChange={(e) => setCustomColorImage(e.target.value)}
                        placeholder="/images/hovest/..."
                        className="w-full rounded-xl border border-hairline bg-elevated px-2.5 py-1.5 font-mono text-[11px]"
                      />
                    </label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="h-8"
                      onClick={handleAddCustomDraftColor}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{t3(locale, "Add Color", "Ajouter", "إضافة لون")}</span>
                    </Button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[11px] text-muted">
                    {getCategorySizingMode(newCategoryId, categories) !== "apparel"
                      ? t3(
                          locale,
                          "Auto-assigned as One Size / non-apparel (boxy hoodie chart hidden on storefront).",
                          "Configuré en Taille unique (guide hoodie masqué sur la boutique).",
                          "سيتم ضبطها كمقاس موحد وإخفاء جدول مقاسات الهودي تلقائياً."
                        )
                      : t3(
                          locale,
                          "Auto-assigned with S / M / L / XL sizing and Fit Finder.",
                          "Configuré avec les tailles S / M / L / XL et le guide.",
                          "سيتم ضبطها بمقاسات S / M / L / XL وحاسبة المقاس."
                        )}
                  </p>
                  <Button type="submit" variant="emerald" size="sm" className="h-9 px-5">
                    {t3(locale, "Create Piece", "Créer Pièce", "إنشاء القطعة")}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="overflow-x-auto rounded-2xl border border-hairline bg-elevated">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-hairline font-mono text-xs uppercase text-muted">
                  <th className="p-4 text-start">{t3(locale, "Piece", "Pièce", "القطعة")}</th>
                  <th className="p-4 text-start">{t3(locale, "Category", "Catégorie", "التصنيف")}</th>
                  <th className="p-4 text-start">{t3(locale, "Status", "Statut", "الحالة")}</th>
                  <th className="p-4 text-start">
                    {t3(
                      locale,
                      "Color Stock (click to toggle)",
                      "Stock Coloris (clic = épuisé/dispo)",
                      "توفر الألوان (اضغط للتبديل)"
                    )}
                  </th>
                  <th className="p-4 text-start">{t3(locale, "Price", "Prix (DA)", "السعر")}</th>
                  <th className="p-4 text-start">{t3(locale, "Action", "Action", "حفظ")}</th>
                </tr>
              </thead>
              <tbody>
                {filteredCatalog.map((p) => {
                  const draft = priceDrafts[p.id] ?? p.priceDzd;
                  return (
                    <tr key={p.id} className="border-b border-hairline/60 last:border-0">
                      <td className="p-4">
                        <div className="font-semibold">{p.title}</div>
                        <div className="font-mono text-[10px] text-muted">{p.collection} • {p.gsm} GSM</div>
                      </td>
                      <td className="p-4 min-w-36">
                        <HovestSelect
                          size="sm"
                          searchable={false}
                          value={p.category}
                          onChange={(nextCatId) => {
                            if (nextCatId === p.category) return;
                            updateProductCategory(p.id, nextCatId);
                            syncConfigToServer();
                            flashBanner(
                              `${p.title} → ${getCategoryLabel(nextCatId, categories, locale)}`
                            );
                          }}
                          options={categories.map((c) => ({
                            value: c.id,
                            label: getCategoryLabel(c.id, categories, locale),
                          }))}
                        />
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => {
                            const nextStatus = p.status === "active" ? "archive" : "active";
                            toggleProductStatus(p.id);
                            syncConfigToServer();
                            flashBanner(
                              `${p.title} → ${
                                nextStatus === "active"
                                  ? t3(locale, "In Stock", "En Stock", "متوفر")
                                  : t3(locale, "Archive", "Archive", "الأرشيف")
                              }`
                            );
                          }}
                          className={cn(
                            "rounded-full px-3 py-1 font-mono text-[11px] uppercase whitespace-nowrap cursor-pointer",
                            p.status === "active"
                              ? "bg-emerald-brand text-emerald-ink"
                              : "bg-surface text-muted"
                          )}
                        >
                          {p.status === "active"
                            ? t3(locale, "In Stock", "En Stock", "متوفر")
                            : t3(locale, "Archive", "Archive", "الأرشيف")}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap items-center gap-1.5 max-w-xs">
                          {p.colorways.map((c) => {
                            const cLabel = getColorwayLabel(c, locale);
                            return (
                              <button
                                key={c.id}
                                type="button"
                                onClick={() => {
                                  toggleColorStock(p.id, c.id);
                                  syncConfigToServer();
                                  flashBanner(
                                    `${p.title} (${cLabel}) → ${
                                      c.inStock
                                        ? t3(locale, "Sold out", "Épuisé", "غير متوفر")
                                        : t3(locale, "In stock", "En stock", "متوفر")
                                    }`
                                  );
                                }}
                                title={`${cLabel}: ${
                                  c.inStock
                                    ? t3(locale, "In stock", "En stock", "متوفر")
                                    : t3(locale, "Sold out", "Épuisé", "غير متوفر")
                                }`}
                                className={cn(
                                  "relative h-6 w-6 rounded-full border cursor-pointer transition-opacity",
                                  c.inStock ? "border-emerald-brand/50" : "opacity-35"
                                )}
                                style={{ backgroundColor: c.hex }}
                              >
                                {!c.inStock && (
                                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                    <span className="h-[1.5px] w-4 rotate-45 bg-ink" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                          <button
                            type="button"
                            onClick={() =>
                              setAddingColorForId((prev) => (prev === p.id ? null : p.id))
                            }
                            title={t3(locale, "Add colorway", "Ajouter un coloris", "إضافة لون")}
                            aria-label={`${t3(locale, "Add color", "Ajouter coloris", "إضافة لون")} ${p.title}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-dashed border-emerald-brand/60 text-emerald-brand hover:bg-emerald-brand/10 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        {addingColorForId === p.id && (
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 rounded-xl border border-emerald-brand/35 bg-surface p-2">
                            <input
                              type="color"
                              value={rowColorHex}
                              onChange={(e) => setRowColorHex(e.target.value)}
                              className="h-6 w-6 cursor-pointer border-0 bg-transparent p-0"
                            />
                            <input
                              type="text"
                              value={rowColorName}
                              onChange={(e) => setRowColorName(e.target.value)}
                              placeholder={t3(locale, "Color name", "Nom", "اسم اللون")}
                              className="w-24 rounded-lg border border-hairline bg-elevated px-2 py-1 text-[11px]"
                            />
                            <input
                              type="text"
                              dir="rtl"
                              value={rowColorAr}
                              onChange={(e) => setRowColorAr(e.target.value)}
                              placeholder="عربي"
                              className="w-20 rounded-lg border border-hairline bg-elevated px-2 py-1 text-[11px]"
                            />
                            <input
                              type="text"
                              dir="ltr"
                              value={rowColorImage}
                              onChange={(e) => setRowColorImage(e.target.value)}
                              placeholder="/images/..."
                              className="w-24 rounded-lg border border-hairline bg-elevated px-2 py-1 font-mono text-[10px]"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddRowColor(p)}
                              className="rounded-full bg-emerald-brand px-2.5 py-1 text-[10px] font-semibold text-emerald-ink cursor-pointer"
                            >
                              {t3(locale, "Add", "OK", "إضافة")}
                            </button>
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <input
                          id={`price-${p.id}`}
                          aria-label={`${t3(locale, "Price", "Prix", "سعر")} ${p.title}`}
                          type="number"
                          step={100}
                          value={draft}
                          onChange={(e) =>
                            setPriceDrafts((prev) => ({
                              ...prev,
                              [p.id]: Number(e.target.value),
                            }))
                          }
                          className="w-24 rounded-lg border border-hairline bg-surface px-2.5 py-1.5 font-mono text-xs"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1.5">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              updateProductPrice(p.id, draft);
                              syncConfigToServer();
                              flashBanner(`${p.title} → ${formatDZD(draft, locale)}`);
                            }}
                          >
                            <Save className="h-3.5 w-3.5" />
                            <span>{t3(locale, "Save", "Enreg.", "حفظ")}</span>
                          </Button>
                          {confirmDeleteProdId === p.id ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(p)}
                              className="rounded-full bg-signal px-2.5 py-1.5 font-mono text-[10px] font-bold text-white cursor-pointer"
                            >
                              {t3(locale, "Confirm", "Confirmer", "تأكيد")}
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteProdId(p.id)}
                              disabled={products.length <= 1}
                              aria-label={`${t3(locale, "Delete", "Supprimer", "حذف")} ${p.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-signal/10 hover:text-signal disabled:opacity-30 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Tabs.Content>

        {/* Tab 3: Promos & Bundle Rules */}
        <Tabs.Content value="promos" className="hovest-tab-content space-y-5">
          <div className="rounded-2xl border border-emerald-brand/35 bg-emerald-brand/10 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Tag className="h-4 w-4 text-emerald-brand shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                {t3(
                  locale,
                  "Bundle Rule Active: -400 DZD applied automatically on 2+ pieces at checkout.",
                  "Règle Offre Duo active : -400 DA appliqués automatiquement dès 2 pièces au panier.",
                  "قاعدة الباك مفعلة: خصم 400 دج تلقائياً عند طلب قطعتين فأكثر."
                )}
              </p>
            </div>
            <Badge variant="emerald">{t3(locale, "ACTIVE", "ACTIF", "نشط")}</Badge>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newPromoCode.trim()) return;
              addPromoCode({
                code: newPromoCode,
                discountType: newPromoType,
                value: newPromoVal,
                active: true,
              });
              syncConfigToServer();
              flashBanner(
                t3(
                  locale,
                  `Promo code ${newPromoCode.toUpperCase()} created`,
                  `Code ${newPromoCode.toUpperCase()} créé`,
                  `تم إنشاء الكود ${newPromoCode.toUpperCase()}`
                )
              );
              setNewPromoCode("");
            }}
            className="rounded-2xl border border-hairline bg-elevated p-5 grid gap-3 sm:grid-cols-4 items-end"
          >
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-muted">
                {t3(locale, "Promo Code", "Code Promo", "كود الخصم")}
              </span>
              <input
                type="text"
                value={newPromoCode}
                onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())}
                placeholder="DZ500"
                className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs uppercase"
              />
            </label>
            <div className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-muted">Type</span>
              <HovestSelect
                size="sm"
                searchable={false}
                value={newPromoType}
                onChange={(v) => setNewPromoType(v as "fixed" | "percent")}
                options={[
                  { value: "fixed", label: t3(locale, "Fixed amount (DZD)", "Montant fixe (DA)", "مبلغ ثابت") },
                  { value: "percent", label: t3(locale, "Percentage (%)", "Pourcentage (%)", "نسبة مئوية (%)") },
                ]}
              />
            </div>
            <label className="space-y-1">
              <span className="font-mono text-[10px] uppercase text-muted">
                {t3(locale, "Value", "Valeur", "القيمة")}
              </span>
              <input
                type="number"
                value={newPromoVal}
                onChange={(e) => setNewPromoVal(Number(e.target.value))}
                className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs"
              />
            </label>
            <Button type="submit" variant="emerald" size="sm" className="h-9">
              {t3(locale, "+ Add Code", "+ Ajouter Code", "+ إضافة كود")}
            </Button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {promoCodes.map((p) => (
              <div
                key={p.code}
                className="rounded-2xl border border-hairline bg-elevated p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="font-mono text-sm font-bold text-emerald-brand">{p.code}</p>
                  <p className="text-xs text-muted">
                    {p.discountType === "percent" ? `-${p.value}%` : `-${formatDZD(p.value, locale)}`} •{" "}
                    {p.usageCount} {t3(locale, "uses", "utilisations", "استعمال")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    togglePromoCode(p.code);
                    syncConfigToServer();
                  }}
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-[10px] uppercase cursor-pointer",
                    p.active ? "bg-emerald-brand text-emerald-ink" : "bg-surface text-muted"
                  )}
                >
                  {p.active ? t3(locale, "Active", "Actif", "نشط") : t3(locale, "Paused", "Pausé", "متوقف")}
                </button>
              </div>
            ))}
          </div>
        </Tabs.Content>

        {/* Tab 4: VIP Waitlist & Poll Analytics */}
        <Tabs.Content value="vip" className="hovest-tab-content space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-2xl border border-hairline bg-elevated p-5 space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-brand">
                {t3(
                  locale,
                  `Next Colorway Poll (${totalPollVotes} votes)`,
                  `Sondage Prochain Coloris (${totalPollVotes} votes)`,
                  `تصويت اللون القادم (${totalPollVotes} صوت)`
                )}
              </p>
              <div className="space-y-3">
                {COMMUNITY_POLL_OPTIONS.map((opt) => {
                  const count = pollVotes[opt.id] ?? 0;
                  const pct = totalPollVotes > 0 ? Math.round((count / totalPollVotes) * 100) : 0;
                  return (
                    <div key={opt.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium flex items-center gap-2">
                          <span
                            className="h-3 w-3 rounded-full border border-hairline"
                            style={{ backgroundColor: opt.hex }}
                          />
                          {t3(locale, opt.labelEn, opt.labelFr, opt.labelAr)}
                        </span>
                        <span className="font-mono text-muted">{pct}% ({count})</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-surface">
                        <div
                          className="h-full rounded-full bg-emerald-brand transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-hairline bg-elevated p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-brand">
                  <Users className="h-4 w-4" />
                  <span>
                    {t3(
                      locale,
                      `VIP & Restock List (${vipLeads.length})`,
                      `Liste Privée & Réassort (${vipLeads.length})`,
                      `قائمة VIP والتذكير (${vipLeads.length})`
                    )}
                  </span>
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={vipLeads.length === 0}
                  onClick={() => {
                    void navigator.clipboard.writeText(vipLeads.map((v) => v.contact).join("\n"));
                    flashBanner(
                      t3(
                        locale,
                        "Contacts copied to clipboard",
                        "Contacts copiés dans le presse-papier",
                        "تم نسخ جهات الاتصال"
                      )
                    );
                  }}
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t3(locale, "Copy Contacts", "Copier Contacts", "نسخ القائمة")}</span>
                </Button>
              </div>

              {vipLeads.length === 0 ? (
                <p className="py-6 text-center text-xs text-muted">
                  {t3(
                    locale,
                    "No VIP signups or restock alerts yet.",
                    "Aucun inscrit VIP ou alerte réassort pour le moment.",
                    "لا توجد اشتراكات حالياً."
                  )}
                </p>
              ) : (
                <div className="max-h-72 overflow-y-auto space-y-2">
                  {vipLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-hairline/70 bg-surface/40 px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-mono font-semibold">{lead.contact}</p>
                        <p className="text-[11px] text-muted">
                          {lead.type === "restock"
                            ? `${t3(locale, "Restock", "Réassort", "تنبيه")}: ${lead.productTitle ?? ""} (${lead.colorName ?? ""} ${formatSizeLabel(lead.size ?? "", locale)})`
                            : t3(locale, "Priority Access Footer", "Accès Prioritaire Pied de Page", "قائمة الأولوية")}
                        </p>
                      </div>
                      <Badge variant={lead.type === "restock" ? "lilac" : "emerald"}>
                        {lead.type === "restock" ? "RESTOCK" : "VIP"}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Tabs.Content>

        {/* Tab 5: ZR Express 69-Wilaya Tariffs & 80 Official Desks */}
        <Tabs.Content value="zrexpress" className="hovest-tab-content space-y-5">
          {/* Official ZR Express Network Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-0.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t3(locale, "Official Desks", "Bureaux Officiels", "المكاتب الرسمية")}
              </p>
              <p className="font-display text-xl font-bold text-emerald-brand tabular-nums">
                {ZR_SERVICE_RULES.totalOffices}
              </p>
              <p className="text-[11px] text-muted">
                {t3(
                  locale,
                  `${ZR_SERVICE_RULES.pickupOffices} pickup • ${ZR_SERVICE_RULES.coveredWilayas} wilayas`,
                  `${ZR_SERVICE_RULES.pickupOffices} retrait • ${ZR_SERVICE_RULES.coveredWilayas} wilayas`,
                  `${ZR_SERVICE_RULES.pickupOffices} استلام • ${ZR_SERVICE_RULES.coveredWilayas} ولاية`
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-0.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t3(locale, "Included Weight", "Poids Inclus", "الوزن المشمول")}
              </p>
              <p className="font-display text-xl font-bold tabular-nums">
                {ZR_SERVICE_RULES.baseWeightKg} kg
              </p>
              <p className="text-[11px] text-muted">
                {t3(
                  locale,
                  `Max ${ZR_SERVICE_RULES.maxWeightKg} kg`,
                  `Max ${ZR_SERVICE_RULES.maxWeightKg} kg`,
                  `الحد ${ZR_SERVICE_RULES.maxWeightKg} كغ`
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-0.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t3(locale, "COD Limit", "Plafond COD", "سقف الدفع")}
              </p>
              <p className="font-display text-xl font-bold tabular-nums">
                {formatDZD(ZR_SERVICE_RULES.codMaxDzd, locale)}
              </p>
              <p className="text-[11px] text-muted">
                {t3(locale, "0% COD fee", "0% commission COD", "0% عمولة")}
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-0.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {t3(locale, "Stop Desk Hours", "Horaires Bureaux", "أوقات المكاتب")}
              </p>
              <p className="font-display text-base font-bold tabular-nums">
                {ZR_SERVICE_RULES.stopDeskHours}
              </p>
              <p className="text-[11px] text-muted">
                {t3(
                  locale,
                  `${ZR_SERVICE_RULES.stopDeskRetentionDays}-day free hold`,
                  `Garde gratuite ${ZR_SERVICE_RULES.stopDeskRetentionDays}j`,
                  `حفظ مجاني ${ZR_SERVICE_RULES.stopDeskRetentionDays} أيام`
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Pill Switcher matching LanguageSwitcher */}
            <div
              role="tablist"
              aria-label="ZR Express sections"
              className="inline-flex max-w-full items-center rounded-full border border-hairline bg-surface/75 p-1 gap-0.5"
            >
              {(
                [
                  { id: "tariffs" as const, label: t3(locale, "Tariffs (69)", "Tarifs (69)", "الأسعار (69)") },
                  { id: "desks" as const, label: t3(locale, `Desks (${ZR_DESKS.length})`, `Bureaux (${ZR_DESKS.length})`, `المكاتب (${ZR_DESKS.length})`) },
                ] as const
              ).map((sub) => {
                const active = zrSubTab === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setZrSubTab(sub.id)}
                    className={cn(
                      "inline-flex min-h-9 items-center justify-center rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand/35",
                      active ? "bg-emerald-brand text-emerald-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>

            <a
              href="https://app.zrexpress.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-elevated px-3.5 py-2 font-mono text-[11px] font-semibold text-emerald-brand hover:border-emerald-brand transition-colors"
            >
              <span>app.zrexpress.app</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {zrSubTab === "tariffs" ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  value={wilayaSearch}
                  onChange={(e) => setWilayaSearch(e.target.value)}
                  placeholder={t3(
                    locale,
                    "Filter 69 wilayas (e.g. 31, Oran, Algiers, وهران)...",
                    "Filtrer les 69 wilayas (ex : 31, Oran, Alger, وهران)...",
                    "بحث في 69 ولاية (مثال: 31، وهران، الجزائر)..."
                  )}
                  className="w-full max-w-sm rounded-xl border border-hairline bg-elevated px-4 py-2.5 text-xs focus:border-emerald-brand focus:outline-none"
                />
                <p className="text-[11px] text-muted">
                  {t3(
                    locale,
                    "Edit rates directly, then use the bottom bar to save or discard.",
                    "Modifiez les tarifs puis validez via la barre en bas.",
                    "عدّل الأسعار مباشرة ثم احفظها أو تراجع من الشريط السفلي."
                  )}
                </p>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-hairline bg-elevated max-h-[560px]">
                <table className="w-full text-start text-xs">
                  <thead className="sticky top-0 bg-surface border-b border-hairline font-mono uppercase text-muted z-10">
                    <tr>
                      <th className="p-3 text-start">Wilaya</th>
                      <th className="p-3 text-start">{t3(locale, "Home (DZD)", "Domicile (DA)", "للمنزل")}</th>
                      <th className="p-3 text-start">{t3(locale, "Stopdesk (DZD)", "Bureau ZR (DA)", "المكتب")}</th>
                      <th className="p-3 text-start">{t3(locale, "Desks", "Bureaux", "المكاتب")}</th>
                      <th className="p-3 text-start">{t3(locale, "ETA", "Délai", "المدة")}</th>
                      <th className="p-3 text-start">{t3(locale, "Tier", "Tarif", "المصدر")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredWilayas.map((w) => {
                      const desks = getDesksByWilaya(w.code);
                      const pickupCount = desks.filter((d) => d.pickup).length;
                      return (
                        <tr key={w.code} className="border-b border-hairline/50">
                          <td className="p-3 font-medium whitespace-nowrap">
                            {w.code} - {getWilayaLabel(w, locale)}
                          </td>
                          <td className="p-3">
                            <input
                              id={`dom-${w.code}`}
                              aria-label={`Domicile ${w.nameFr}`}
                              type="number"
                              min={0}
                              max={20000}
                              step={50}
                              value={w.domicile}
                              onChange={(e) => {
                                if (!tariffsSnapshotRef.current) {
                                  tariffsSnapshotRef.current = wilayas.map((item) => ({ ...item }));
                                }
                                updateWilayaRate(w.code, Math.max(0, Number(e.target.value) || 0), w.stopdesk);
                                setTariffsDirty(true);
                              }}
                              className="w-24 rounded-lg border border-hairline bg-surface px-2 py-1 font-mono"
                            />
                          </td>
                          <td className="p-3">
                            <input
                              id={`desk-${w.code}`}
                              aria-label={`Stopdesk ${w.nameFr}`}
                              type="number"
                              min={0}
                              max={20000}
                              step={50}
                              value={w.stopdesk ?? ""}
                              placeholder="-"
                              onChange={(e) => {
                                if (!tariffsSnapshotRef.current) {
                                  tariffsSnapshotRef.current = wilayas.map((item) => ({ ...item }));
                                }
                                updateWilayaRate(
                                  w.code,
                                  w.domicile,
                                  e.target.value === "" ? null : Math.max(0, Number(e.target.value) || 0)
                                );
                                setTariffsDirty(true);
                              }}
                              className="w-24 rounded-lg border border-hairline bg-surface px-2 py-1 font-mono"
                            />
                          </td>
                          <td className="p-3 whitespace-nowrap">
                            {desks.length > 0 ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setDeskSearch(w.code);
                                  setZrSubTab("desks");
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-brand hover:bg-emerald-brand/20 cursor-pointer"
                              >
                                {pickupCount > 0
                                  ? `${pickupCount} ${t3(locale, "desk" + (pickupCount > 1 ? "s" : ""), "bureau" + (pickupCount > 1 ? "x" : ""), "مكتب")}`
                                  : t3(locale, "Hub only", "Hub seul", "مركز فقط")}
                              </button>
                            ) : (
                              <span className="font-mono text-[10px] text-muted">
                                {t3(locale, "Home only", "Domicile", "منزل فقط")}
                              </span>
                            )}
                          </td>
                          <td className="p-3 font-mono text-[11px] text-muted whitespace-nowrap">
                            {w.etaDays.endsWith("h") ? w.etaDays : `${w.etaDays}d`}
                          </td>
                          <td className="p-3 font-mono text-[10px] text-muted whitespace-nowrap">
                            {w.fromHighlight
                              ? t3(locale, "Official", "Officiel", "رسمي")
                              : t3(locale, "Regional", "Régional", "جهوي")}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-hairline bg-elevated p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                    {t3(
                      locale,
                      `Official ZR Express Desks (${filteredDesks.length}/${ZR_DESKS.length})`,
                      `Bureaux Officiels ZR Express (${filteredDesks.length}/${ZR_DESKS.length})`,
                      `مكاتب ZR Express الرسمية (${filteredDesks.length}/${ZR_DESKS.length})`
                    )}
                  </h3>
                  <p className="text-[11px] text-muted">
                    {t3(
                      locale,
                      `Support: ${ZR_SERVICE_RULES.supportPhone} • 40 sorting centers & 40 pickup offices`,
                      `Support : ${ZR_SERVICE_RULES.supportPhone} • 40 centres de tri & 40 bureaux`,
                      `الدعم: ${ZR_SERVICE_RULES.supportPhone} • 40 مركز فرز و40 مكتب`
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    value={deskSearch}
                    onChange={(e) => setDeskSearch(e.target.value)}
                    placeholder={t3(locale, "Search hub, wilaya, phone...", "Chercher bureau, wilaya, tél...", "بحث باسم المكتب أو الولاية...")}
                    className="flex-1 sm:w-64 rounded-xl border border-hairline bg-surface px-3 py-2 text-xs focus:border-emerald-brand focus:outline-none"
                  />
                  {deskSearch && (
                    <Button type="button" variant="outline" size="sm" onClick={() => setDeskSearch("")}>
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 max-h-[520px] overflow-y-auto pe-1">
                {filteredDesks.map((d) => (
                  <div
                    key={d.id}
                    className="rounded-xl border border-hairline bg-surface/60 p-3 space-y-1.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-ink truncate">
                          {locale === "ar" ? d.nameAr : d.name}
                        </p>
                        <p className="font-mono text-[10px] text-muted">
                          {d.wilayaCode} • {d.commune}
                        </p>
                      </div>
                      <Badge variant={d.pickup ? "emerald" : "outline"}>
                        {d.type === "centre_de_tri"
                          ? t3(locale, "HUB", "TRI", "فرز")
                          : d.pickup
                            ? t3(locale, "DESK", "BUREAU", "مكتب")
                            : t3(locale, "NO PICKUP", "SANS RETRAIT", "بدون استلام")}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                      {d.phone ? (
                        <span dir="ltr" className="inline-flex items-center gap-1 font-mono text-muted">
                          <Phone className="h-3 w-3 text-emerald-brand shrink-0" />
                          {d.phone}
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] text-muted">-</span>
                      )}
                      {d.mapsUrl && (
                        <a
                          href={d.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-brand hover:underline"
                        >
                          <span>{t3(locale, "Map", "Carte", "خريطة")}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Tabs.Content>

        {/* Tab 6: Dedicated Studio Settings */}
        <Tabs.Content value="settings" className="hovest-tab-content space-y-5">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-hairline bg-elevated p-5 space-y-4">
              <div>
                <h2 className="font-display text-sm sm:text-base font-bold">
                  {t3(locale, "Order Confirmation Contact", "Contact Confirmation", "رقم تأكيد الطلبات")}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {t3(
                    locale,
                    "Used for customer WhatsApp links and COD order alerts.",
                    "Utilisé pour les liens WhatsApp clients et notifications COD.",
                    "يُستخدم في روابط واتساب الزبائن وتنبيهات الطلبات."
                  )}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="owner-whatsapp"
                  type="tel"
                  value={ownerWhatsApp}
                  onChange={(e) => {
                    setOwnerWhatsApp(e.target.value);
                    setOwnerWaDirty(true);
                  }}
                  className="flex-1 rounded-xl border border-hairline bg-surface px-3.5 py-2.5 font-mono text-sm focus:border-emerald-brand focus:outline-none"
                />
                <Button
                  variant="emerald"
                  onClick={() => {
                    syncConfigToServer();
                    setOwnerWaDirty(false);
                    flashBanner(
                      t3(
                        locale,
                        `WhatsApp updated: ${ownerWhatsApp}`,
                        `WhatsApp mis à jour : ${ownerWhatsApp}`,
                        `تم تحديث رقم واتساب: ${ownerWhatsApp}`
                      )
                    );
                  }}
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{t3(locale, "Save", "Enregistrer", "حفظ")}</span>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-hairline bg-elevated p-5 space-y-4">
              <div>
                <h2 className="font-display text-sm sm:text-base font-bold">
                  {t3(locale, "Console Preferences", "Préférences Console", "تفضيلات لوحة التحكم")}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {t3(
                    locale,
                    "Switch language, appearance, or lock your session.",
                    "Changez la langue, le thème ou verrouillez la session.",
                    "بدّل اللغة أو المظهر أو اقفل الجلسة الحالية."
                  )}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <LanguageSwitcher locale={locale} variant="pills" />
                <button
                  type="button"
                  onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-hairline bg-surface/75 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink hover:border-emerald-brand transition-colors cursor-pointer"
                >
                  {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                  <span>{theme === "light" ? t3(locale, "Dark", "Sombre", "داكن") : t3(locale, "Light", "Clair", "فاتح")}</span>
                </button>
                <Button type="button" variant="outline" size="sm" onClick={handleLock}>
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t3(locale, "Lock Console", "Verrouiller", "قفل الجلسة")}</span>
                </Button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-elevated p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-sm sm:text-base font-bold">
                {t3(locale, "Store Rules & Security", "Règles Boutique & Sécurité", "قواعد المتجر والأمان")}
              </h2>
              <p className="text-xs text-muted">
                {t3(
                  locale,
                  "Bundle discount PACK2 (-400 DZD on 2+ pieces) is enforced server-side. Admin sessions use signed HttpOnly cookies.",
                  "La remise PACK2 (-400 DA dès 2 pièces) est vérifiée côté serveur. Session admin protégée par cookie HttpOnly signé.",
                  "خصم PACK2 (-400 دج لقطعتين+) محمي على الخادم، وجلسة الإدارة مشفرة بكوكي HttpOnly."
                )}
              </p>
            </div>
            <Badge variant="emerald">{t3(locale, "SECURED", "SÉCURISÉ", "محمي")}</Badge>
          </div>
        </Tabs.Content>
      </Tabs.Root>
        </div>

        {/* Sticky Unsaved Changes Action Bar (Shopify Polaris Pattern) */}
        <AnimatePresence>
          {(tariffsDirty || ownerWaDirty) && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="fixed bottom-4 inset-x-4 lg:inset-x-auto lg:end-8 z-40 flex flex-wrap items-center justify-between gap-3 rounded-full border border-emerald-brand/40 bg-canvas/95 backdrop-blur-xl px-4 py-2.5 shadow-2xl"
            >
              <span className="font-mono text-[11px] font-semibold text-ink px-1">
                {t3(locale, "Unsaved changes", "Modifications non enregistrées", "تغييرات غير محفوظة")}
              </span>
              <div className="flex items-center gap-2">
                {tariffsDirty && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (tariffsSnapshotRef.current) {
                        hydrateConfig({ wilayas: tariffsSnapshotRef.current });
                        tariffsSnapshotRef.current = null;
                      }
                      setTariffsDirty(false);
                      flashBanner(t3(locale, "Changes discarded", "Modifications annulées", "تم التراجع عن التغييرات"));
                    }}
                  >
                    <Undo2 className="h-3.5 w-3.5" />
                    <span>{t3(locale, "Discard", "Annuler", "تراجع")}</span>
                  </Button>
                )}
                <Button
                  type="button"
                  variant="emerald"
                  size="sm"
                  onClick={() => {
                    syncConfigToServer();
                    tariffsSnapshotRef.current = null;
                    setTariffsDirty(false);
                    setOwnerWaDirty(false);
                    flashBanner(t3(locale, "All changes saved", "Toutes les modifications enregistrées", "تم حفظ جميع التغييرات"));
                  }}
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>{t3(locale, "Save Changes", "Enregistrer", "حفظ التغييرات")}</span>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
