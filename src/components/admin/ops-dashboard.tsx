"use client";

import { useEffect, useMemo, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Lock,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Tag,
  Users,
} from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import {
  COMMUNITY_POLL_OPTIONS,
  getColorwayLabel,
  type GarmentSize,
  type ProductItem,
} from "@/data/catalog";
import { getWilayaLabel } from "@/data/wilayas";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";
import { useHovestStore, type CustomerOrder, type OrderStatus } from "@/lib/store/hovest-store";
import { buildWhatsAppLink, cn, formatDZD, isValidAlgerianPhone, sanitizeAlgerianPhone } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HovestSelect } from "@/components/ui/hovest-select";
import { QuantityStepper } from "@/components/ui/quantity-stepper";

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

  const products = useHovestStore((s) => s.products);
  const addProduct = useHovestStore((s) => s.addProduct);
  const updateProductPrice = useHovestStore((s) => s.updateProductPrice);
  const toggleProductStatus = useHovestStore((s) => s.toggleProductStatus);
  const toggleColorStock = useHovestStore((s) => s.toggleColorStock);

  const wilayas = useHovestStore((s) => s.wilayas);
  const updateWilayaRate = useHovestStore((s) => s.updateWilayaRate);
  const ownerWhatsApp = useHovestStore((s) => s.ownerWhatsApp);
  const setOwnerWhatsApp = useHovestStore((s) => s.setOwnerWhatsApp);

  const promoCodes = useHovestStore((s) => s.promoCodes);
  const addPromoCode = useHovestStore((s) => s.addPromoCode);
  const togglePromoCode = useHovestStore((s) => s.togglePromoCode);

  const vipLeads = useHovestStore((s) => s.vipLeads);
  const setVipLeads = useHovestStore((s) => s.setVipLeads);
  const pollVotes = useHovestStore((s) => s.pollVotes);
  const setPollVotes = useHovestStore((s) => s.setPollVotes);

  // Auth gate
  const [authChecked, setAuthChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  // Orders filter & inline draft editors
  const [activeAdminTab, setActiveAdminTab] = useState("orders");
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
  const [newSubEn, setNewSubEn] = useState("");
  const [newSubFr, setNewSubFr] = useState("");
  const [newSubAr, setNewSubAr] = useState("");
  const [newPrice, setNewPrice] = useState(3800);
  const newGsm = 340;

  // Promos & Wilaya search
  const [newPromoCode, setNewPromoCode] = useState("");
  const [newPromoType, setNewPromoType] = useState<"fixed" | "percent">("fixed");
  const [newPromoVal, setNewPromoVal] = useState(300);
  const [wilayaSearch, setWilayaSearch] = useState("");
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
        products: st.products,
        wilayas: st.wilayas,
        promoCodes: st.promoCodes,
        ownerWhatsApp: st.ownerWhatsApp,
      }),
    })
      .then((res) => {
        if (res.status === 401) {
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
          flashBanner(
            t3(
              locale,
              "Server error saving store settings.",
              "Erreur serveur lors de l'enregistrement.",
              "تعذر حفظ الإعدادات على الخادم."
            )
          );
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
        fetch("/api/store-config", { cache: "no-store" }),
        fetch("/api/poll", { cache: "no-store" }),
      ]);
      if (ordersRes.status === 401 || vipRes.status === 401) {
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

  const exportCsv = () => {
    const csvCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;
    const header =
      "OrderID,Date,Customer,Phone,WilayaCode,Wilaya,Commune,Mode,TotalQty,ShippingDZD,DiscountDZD,TotalDZD,TrackingZR,Status,Items\n";
    const rows = orders
      .map((o) => {
        const totalQty = o.items.reduce((s, i) => s + i.quantity, 0);
        const itemsStr = o.items
          .map(
            (i) =>
              `${i.quantity}x ${i.title} (${getColorwayLabel({ id: i.colorId, nameEn: i.colorNameEn, nameFr: i.colorNameFr, nameAr: i.colorNameAr }, locale)}/${i.size})`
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

  const pendingCount = orders.filter((o) => o.status === "pending_confirmation").length;
  const nonCancelled = orders.filter((o) => o.status !== "cancelled");
  const confirmedOrBeyond = orders.filter((o) =>
    ["confirmed", "packed", "dispatched", "delivered"].includes(o.status)
  ).length;
  const confirmRate =
    orders.length > 0 ? Math.round((confirmedOrBeyond / orders.length) * 100) : 0;
  const totalRevenue = nonCancelled.reduce((acc, o) => acc + o.totalDzd, 0);
  const totalPollVotes = Object.values(pollVotes).reduce((a, b) => a + b, 0);

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center font-mono text-xs text-muted">
        {t3(locale, "LOADING HOVEST OPS...", "CHARGEMENT ATELIER...", "جاري التحميل...")}
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="mx-auto max-w-md px-5 py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="rounded-3xl border border-hairline bg-elevated p-7 sm:p-8 space-y-6 shadow-xl"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-brand text-emerald-ink">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-brand">
                HOVEST™ ORAN 31000
              </p>
              <h1 className="font-display text-xl font-bold">
                {t3(locale, "HOVEST Studio Admin", "Accès Atelier HOVEST", "دخول إدارة الاستوديو")}
              </h1>
            </div>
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
                placeholder="•••••"
                className="w-full rounded-xl border border-hairline bg-surface/65 px-4 py-3 font-mono text-base tracking-[0.3em] focus:border-emerald-brand focus:outline-none"
              />
            </label>

            {pinError && <p className="text-xs font-medium text-signal">{pinError}</p>}

            <Button type="submit" variant="emerald" size="lg" className="w-full">
              <ShieldCheck className="h-4 w-4" />
              <span>{t3(locale, "Unlock Console", "Déverrouiller l'Atelier", "فتح لوحة التحكم")}</span>
            </Button>
          </form>

          <p className="font-mono text-[10px] text-center text-muted">
            {t3(
              locale,
              "Default dev PIN: 31000 • Configurable via",
              "PIN défaut (dev) : 31000 • Configurable via",
              "الرمز الافتراضي: 31000 • عبر"
            )}{" "}
            <code>HOVEST_ADMIN_PIN</code>
          </p>
        </motion.div>
      </div>
    );
  }

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const slug = newTitle
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const resolvedSubEn = newSubEn.trim() || newSubFr.trim() || "340 GSM Boxy Hoodie";
    const resolvedSubFr = newSubFr.trim() || newSubEn.trim() || "Sweat Boxy 340 GSM";
    const resolvedSubAr = newSubAr.trim() || "هودي بوكسي 340 GSM";
    const created: ProductItem = {
      id: `hovest-${slug}-${Date.now().toString(36)}`,
      slug: slug || `drop-${Date.now().toString(36)}`,
      title: newTitle.trim().toUpperCase(),
      subtitleEn: resolvedSubEn,
      subtitleFr: resolvedSubFr,
      subtitleAr: resolvedSubAr,
      collection: "FW26/27",
      category: "hoodie",
      status: "active",
      priceDzd: Math.max(500, newPrice || 3800),
      gsm: newGsm || 340,
      fabricEn: "100% Combed Cotton - 340 GSM Heavyweight Fleece.",
      fabricFr: "Molleton 340 GSM 100 % coton peigné.",
      fabricAr: "قطن طبيعي 100% بوزن 340 GSM.",
      fitEn: "Unisex Boxy Oversized Fit.",
      fitFr: "Coupe Boxy Ample Unisexe.",
      fitAr: "قصة بوكسي أوفرسايزد مريحة.",
      descriptionEn: newSubEn.trim() || "New piece from HOVEST™ Oran Studio.",
      descriptionFr: newSubFr.trim() || "Nouvelle pièce atelier HOVEST™ Oran.",
      descriptionAr: newSubAr.trim() || "إصدار جديد من أتيليه HOVEST™ وهران.",
      sizes: ["S", "M", "L", "XL"],
      defaultColorId: "forest-green",
      colorways: [
        {
          id: "forest-green",
          nameEn: "Forest Green",
          nameFr: "Vert Forêt",
          nameAr: "أخضر غابوي",
          hex: "#0A5649",
          printHex: "#F4F2ED",
          image: "/images/hovest/urban-legacy-forest.jpg",
          inStock: true,
        },
        {
          id: "lilac",
          nameEn: "Signature Lilac",
          nameFr: "Lilas Signature",
          nameAr: "ليلكي مميز",
          hex: "#C7B8EA",
          printHex: "#0A5649",
          image: "/images/hovest/new-person-lifestyle.jpg",
          inStock: true,
        },
      ],
      gallery: [
        "/images/hovest/urban-legacy-forest.jpg",
        "/images/hovest/new-person-lifestyle.jpg",
      ],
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
              key: `${chosenProd.id}::${chosenColor.id}::${mSize}`,
              productId: chosenProd.id,
              slug: chosenProd.slug,
              title: chosenProd.title,
              colorId: chosenColor.id,
              colorNameEn: chosenColor.nameEn,
              colorNameFr: chosenColor.nameFr,
              colorNameAr: chosenColor.nameAr,
              colorHex: chosenColor.hex,
              size: mSize,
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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 space-y-8 overflow-x-clip">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 border-b border-hairline pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-brand">
            {t3(locale, "HOVEST™ ORAN 31000 • STUDIO CONSOLE", "HOVEST™ ORAN 31000 • CONSOLE ATELIER", "HOVEST™ وهران 31000 • إدارة")}
          </p>
          <h1 className="font-display text-2xl sm:text-4xl font-bold">
            {t3(locale, "Orders & ZR Express Operations", "Gestion Commandes & ZR Express", "إدارة الطلبات والمبيعات")}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="outline" size="sm" onClick={() => void syncFromServer()} disabled={syncing}>
            <RefreshCw className={cn("h-3.5 w-3.5", syncing && "animate-spin")} />
            <span>{t3(locale, "Sync", "Synchroniser", "تحديث")}</span>
          </Button>
          <Button variant="emerald" size="sm" onClick={exportCsv} disabled={orders.length === 0}>
            <Download className="h-3.5 w-3.5" />
            <span>{t3(locale, "Export ZR CSV", "Exporter CSV ZR", "تصدير CSV")}</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={handleLock} title={t3(locale, "Lock console", "Verrouiller", "قفل")}>
            <Lock className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {t3(locale, "Needs Confirmation", "À Confirmer (Urgent)", "بانتظار الاتصال")}
          </p>
          <p className="font-display text-2xl font-bold text-signal tabular-nums">{pendingCount}</p>
        </div>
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
        <div className="rounded-2xl border border-hairline bg-elevated p-4 space-y-1">
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {t3(locale, "VIP / Restock Leads", "Contacts VIP / Réassort", "قائمة VIP والتذكير")}
          </p>
          <p className="font-display text-2xl font-bold tabular-nums">{vipLeads.length}</p>
        </div>
      </div>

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
        <Tabs.List className="flex w-full overflow-x-auto flex-nowrap sm:inline-flex sm:w-auto sm:flex-wrap gap-1 rounded-2xl border border-hairline bg-surface p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { id: "orders", label: t3(locale, `Orders (${orders.length})`, `Commandes (${orders.length})`, `الطلبات (${orders.length})`) },
            { id: "catalog", label: t3(locale, "Catalog & Stock", "Catalogue & Stock", "المنتجات والمخزون") },
            { id: "promos", label: t3(locale, `Promos (${promoCodes.length})`, `Promos (${promoCodes.length})`, `الأكواد (${promoCodes.length})`) },
            { id: "vip", label: t3(locale, "VIP & Poll", "VIP & Sondage", `VIP (${vipLeads.length})`) },
            { id: "zrexpress", label: "ZR Express (69)" },
          ].map((t) => {
            const active = activeAdminTab === t.id;
            return (
              <Tabs.Trigger
                key={t.id}
                value={t.id}
                className={cn(
                  "relative z-10 shrink-0 rounded-xl px-4 py-2 font-mono text-xs uppercase cursor-pointer transition-colors",
                  active ? "text-emerald-ink font-semibold" : "text-muted hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="admin-main-tab"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 -z-10 rounded-xl bg-emerald-brand shadow-xs"
                  />
                )}
                <span>{t.label}</span>
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>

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
                    onChange={setMProductId}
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
                      value={mSize}
                      onChange={(v) => setMSize(v as GarmentSize)}
                      options={["S", "M", "L", "XL"].map((s) => ({ value: s, label: s }))}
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
                    const slipText = `${order.customerName} | ${order.phone} | ${order.wilayaCode} ${order.wilayaName} - ${order.commune} | ${order.deliveryMode.toUpperCase()} | ${formatDZD(order.totalDzd, locale)} | ${order.items.map((i) => `${i.quantity}x ${i.title} (${getColorwayLabel({ id: i.colorId, nameEn: i.colorNameEn, nameFr: i.colorNameFr, nameAr: i.colorNameAr }, locale)} ${i.size})`).join(", ")}`;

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
                            • {it.size})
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

        {/* Tab 2: Drops, Prices & Per-Color Stock */}
        <Tabs.Content value="catalog" className="hovest-tab-content space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted">
              {t3(
                locale,
                "Adjust prices, toggle pieces between in-stock and archive, or mark individual colors sold out.",
                "Modifiez les prix, activez/archivez une pièce ou coupez un coloris en rupture.",
                "تحكم في الأسعار، تفعيل القطع، وتوفر كل لون بضغطة واحدة."
              )}
            </p>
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
                className="rounded-2xl border border-emerald-brand/35 bg-elevated p-5 grid gap-3 sm:grid-cols-6 items-end"
              >
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-mono text-[10px] uppercase text-muted">
                    {t3(locale, "Piece Name", "Nom de la pièce", "اسم القطعة")}
                  </span>
                  <input
                    required
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="ORAN MIDNIGHT ZIP"
                    className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 text-xs"
                  />
                </label>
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
                    {t3(locale, "Price (DZD)", "Prix (DA)", "السعر (دج)")}
                  </span>
                  <input
                    type="number"
                    step={100}
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-hairline bg-surface px-3 py-2 font-mono text-xs"
                  />
                </label>
                <Button type="submit" variant="emerald" size="sm" className="h-9">
                  {t3(locale, "Create Piece", "Créer Pièce", "إنشاء")}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="overflow-x-auto rounded-2xl border border-hairline bg-elevated">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-hairline font-mono text-xs uppercase text-muted">
                  <th className="p-4 text-start">{t3(locale, "Piece", "Pièce", "القطعة")}</th>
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
                {products.map((p) => {
                  const draft = priceDrafts[p.id] ?? p.priceDzd;
                  return (
                    <tr key={p.id} className="border-b border-hairline/60 last:border-0">
                      <td className="p-4">
                        <div className="font-semibold">{p.title}</div>
                        <div className="font-mono text-[10px] text-muted">{p.collection} • {p.gsm} GSM</div>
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
                            "rounded-full px-3 py-1 font-mono text-[11px] uppercase cursor-pointer",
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
                        <div className="flex flex-wrap gap-1.5 max-w-xs">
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
                        </div>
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
                            ? `${t3(locale, "Restock", "Réassort", "تنبيه")}: ${lead.productTitle ?? ""} (${lead.colorName ?? ""} ${lead.size ?? ""})`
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

        {/* Tab 5: Owner WhatsApp + ZR Express 69-Wilaya Table */}
        <Tabs.Content value="zrexpress" className="hovest-tab-content space-y-6">
          <div className="rounded-2xl border border-hairline bg-elevated p-5 flex flex-col sm:flex-row sm:items-end gap-4">
            <label className="w-full sm:flex-1 space-y-1.5">
              <span className="font-mono text-xs uppercase text-muted">
                {t3(
                  locale,
                  "HOVEST™ WhatsApp / Confirmation Phone",
                  "Numéro WhatsApp / Téléphone HOVEST™ (Confirmation)",
                  "رقم واتساب / هاتف HOVEST™ للتأكيد"
                )}
              </span>
              <input
                id="owner-whatsapp"
                type="tel"
                value={ownerWhatsApp}
                onChange={(e) => setOwnerWhatsApp(e.target.value)}
                className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 font-mono text-sm"
              />
            </label>
            <Button
              variant="emerald"
              onClick={() => {
                syncConfigToServer();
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
              {t3(locale, "Save", "Enregistrer", "حفظ")}
            </Button>
          </div>

          <div className="space-y-3">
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

            <div className="overflow-x-auto rounded-2xl border border-hairline bg-elevated max-h-[540px]">
              <table className="w-full text-start text-xs">
                <thead className="sticky top-0 bg-surface border-b border-hairline font-mono uppercase text-muted">
                  <tr>
                    <th className="p-3 text-start">Wilaya</th>
                    <th className="p-3 text-start">{t3(locale, "Home (DZD)", "Domicile (DA)", "للمنزل")}</th>
                    <th className="p-3 text-start">{t3(locale, "Stopdesk (DZD)", "Bureau ZR (DA)", "المكتب")}</th>
                    <th className="p-3 text-start">{t3(locale, "Tier", "Tarif", "المصدر")}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWilayas.map((w) => (
                    <tr key={w.code} className="border-b border-hairline/50">
                      <td className="p-3 font-medium">
                        {w.code} - {getWilayaLabel(w, locale)}
                      </td>
                      <td className="p-3">
                        <input
                          id={`dom-${w.code}`}
                          aria-label={`Domicile ${w.nameFr}`}
                          type="number"
                          step={50}
                          value={w.domicile}
                          onChange={(e) => {
                            updateWilayaRate(w.code, Number(e.target.value), w.stopdesk);
                            syncConfigToServer();
                          }}
                          className="w-24 rounded-lg border border-hairline bg-surface px-2 py-1 font-mono"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          id={`desk-${w.code}`}
                          aria-label={`Stopdesk ${w.nameFr}`}
                          type="number"
                          step={50}
                          value={w.stopdesk ?? ""}
                          placeholder="—"
                          onChange={(e) => {
                            updateWilayaRate(
                              w.code,
                              w.domicile,
                              e.target.value === "" ? null : Number(e.target.value)
                            );
                            syncConfigToServer();
                          }}
                          className="w-24 rounded-lg border border-hairline bg-surface px-2 py-1 font-mono"
                        />
                      </td>
                      <td className="p-3 font-mono text-[10px] text-muted">
                        {w.fromHighlight
                          ? t3(locale, "Official", "Officiel", "رسمي")
                          : t3(locale, "Regional", "Régional", "جهوي")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
