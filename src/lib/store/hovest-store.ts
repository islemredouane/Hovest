"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  INITIAL_PRODUCTS,
  INITIAL_PROMOS,
  type GarmentSize,
  type ProductItem,
  type PromoCode,
} from "@/data/catalog";
import { mergeWilayaRates, WILAYA_RATES, type WilayaRate } from "@/data/wilayas";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  colorId: string;
  colorNameEn?: string;
  colorNameFr: string;
  colorNameAr: string;
  colorHex: string;
  size: GarmentSize;
  quantity: number;
  image: string;
}

export type OrderStatus =
  | "pending_confirmation"
  | "confirmed"
  | "packed"
  | "dispatched"
  | "delivered"
  | "cancelled";

export interface CustomerOrder {
  id: string;
  createdAt: string;
  updatedAt?: string;
  customerName: string;
  phone: string;
  wilayaCode: string;
  wilayaName: string;
  commune: string;
  deliveryMode: "domicile" | "stopdesk";
  shippingDzd: number;
  subtotalDzd: number;
  discountDzd?: number;
  promoCode?: string;
  totalDzd: number;
  notes?: string;
  adminNote?: string;
  trackingCode?: string;
  status: OrderStatus;
  items: CartItem[];
}

export type { PromoCode };

export interface SavedCustomerDefaults {
  customerName: string;
  phone: string;
  wilayaCode: string;
  commune: string;
  deliveryMode: "domicile" | "stopdesk";
}

export interface VipLead {
  id: string;
  contact: string;
  type: "vip_drop" | "restock";
  productTitle?: string;
  colorName?: string;
  size?: string;
  createdAt: string;
}

interface HovestState {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  toggleTheme: () => void;

  bagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  conciergeOpen: boolean;
  setConciergeOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;

  cart: CartItem[];
  lastRemovedItem: CartItem | null;
  addToCart: (
    item: Omit<CartItem, "key" | "quantity">,
    qty?: number,
    openDrawer?: boolean
  ) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  restoreLastRemoved: () => void;
  dismissUndo: () => void;
  clearCart: () => void;

  /** Admin-editable catalog & wilaya tables */
  products: ProductItem[];
  addProduct: (product: ProductItem) => void;
  updateProductPrice: (productId: string, priceDzd: number) => void;
  toggleProductStatus: (productId: string) => void;
  toggleColorStock: (productId: string, colorId: string) => void;

  wilayas: WilayaRate[];
  updateWilayaRate: (code: string, domicile: number, stopdesk: number | null) => void;

  ownerWhatsApp: string;
  setOwnerWhatsApp: (phone: string) => void;

  orders: CustomerOrder[];
  setOrders: (orders: CustomerOrder[]) => void;
  addOrder: (order: CustomerOrder) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  updateOrderDetails: (orderId: string, patch: Partial<CustomerOrder>) => void;

  promoCodes: PromoCode[];
  addPromoCode: (promo: Omit<PromoCode, "usageCount">) => void;
  togglePromoCode: (code: string) => void;
  incrementPromoUsage: (code: string) => void;

  vipLeads: VipLead[];
  setVipLeads: (leads: VipLead[]) => void;
  addVipLead: (lead: VipLead) => void;

  pollVotes: Record<string, number>;
  userPollChoice: string | null;
  setPollVotes: (votes: Record<string, number>) => void;
  voteNextColor: (optionId: string) => void;

  savedCustomer: SavedCustomerDefaults | null;
  setSavedCustomer: (customer: SavedCustomerDefaults) => void;

  hydrateConfig: (config: {
    products?: ProductItem[];
    wilayas?: WilayaRate[];
    promoCodes?: PromoCode[];
    ownerWhatsApp?: string;
  }) => void;
}

export const useHovestStore = create<HovestState>()(
  persist(
    (set) => ({
      theme: "light",
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),

      bagOpen: false,
      setBagOpen: (bagOpen) => set({ bagOpen }),
      conciergeOpen: false,
      setConciergeOpen: (conciergeOpen) => set({ conciergeOpen }),
      searchOpen: false,
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      menuOpen: false,
      setMenuOpen: (menuOpen) => set({ menuOpen }),

      cart: [],
      lastRemovedItem: null,
      addToCart: (item, qty = 1, openDrawer = true) =>
        set((state) => {
          const safeQty = Math.min(20, Math.max(1, Math.floor(Number(qty) || 1)));
          const key = `${item.productId}::${item.colorId}::${item.size}`;
          const existing = state.cart.find((c) => c.key === key);
          if (existing) {
            return {
              cart: state.cart.map((c) =>
                c.key === key
                  ? { ...c, quantity: Math.min(20, c.quantity + safeQty) }
                  : c
              ),
              bagOpen: openDrawer ? true : state.bagOpen,
            };
          }
          return {
            cart: [...state.cart, { ...item, key, quantity: safeQty }],
            bagOpen: openDrawer ? true : state.bagOpen,
          };
        }),
      updateQty: (key, qty) =>
        set((state) => {
          if (qty <= 0) {
            const removed = state.cart.find((c) => c.key === key) ?? null;
            return {
              cart: state.cart.filter((c) => c.key !== key),
              lastRemovedItem: removed ?? state.lastRemovedItem,
            };
          }
          return {
            cart: state.cart.map((c) =>
              c.key === key ? { ...c, quantity: Math.min(20, Math.floor(qty)) } : c
            ),
          };
        }),
      removeFromCart: (key) =>
        set((state) => {
          const removed = state.cart.find((c) => c.key === key) ?? null;
          return {
            cart: state.cart.filter((c) => c.key !== key),
            lastRemovedItem: removed ?? state.lastRemovedItem,
          };
        }),
      restoreLastRemoved: () =>
        set((state) => {
          if (!state.lastRemovedItem) return state;
          const item = state.lastRemovedItem;
          const exists = state.cart.some((c) => c.key === item.key);
          return {
            cart: exists
              ? state.cart.map((c) =>
                  c.key === item.key
                    ? { ...c, quantity: Math.min(20, c.quantity + item.quantity) }
                    : c
                )
              : [item, ...state.cart],
            lastRemovedItem: null,
          };
        }),
      dismissUndo: () => set({ lastRemovedItem: null }),
      clearCart: () => set({ cart: [], lastRemovedItem: null }),

      products: INITIAL_PRODUCTS,
      addProduct: (product) =>
        set((state) => ({
          products: [product, ...state.products],
        })),
      updateProductPrice: (productId, priceDzd) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, priceDzd: Math.max(500, priceDzd) } : p
          ),
        })),
      toggleProductStatus: (productId) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? { ...p, status: p.status === "active" ? "archive" : "active" }
              : p
          ),
        })),
      toggleColorStock: (productId, colorId) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  colorways: p.colorways.map((c) =>
                    c.id === colorId ? { ...c, inStock: !c.inStock } : c
                  ),
                }
              : p
          ),
        })),

      wilayas: WILAYA_RATES,
      updateWilayaRate: (code, domicile, stopdesk) =>
        set((state) => ({
          wilayas: state.wilayas.map((w) =>
            w.code === code ? { ...w, domicile, stopdesk } : w
          ),
        })),

      ownerWhatsApp: "0550000000",
      setOwnerWhatsApp: (ownerWhatsApp) => set({ ownerWhatsApp }),

      orders: [],
      setOrders: (serverOrders) =>
        set((state) => {
          const map = new Map<string, CustomerOrder>();
          for (const o of state.orders) map.set(o.id, o);
          for (const o of serverOrders) map.set(o.id, { ...map.get(o.id), ...o });
          return {
            orders: Array.from(map.values()).sort(
              (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            ),
          };
        }),
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        })),
      updateOrderDetails: (orderId, patch) =>
        set((state) => ({
          orders: state.orders.map((o) => (o.id === orderId ? { ...o, ...patch } : o)),
        })),

      promoCodes: INITIAL_PROMOS,
      addPromoCode: (promo) =>
        set((state) => ({
          promoCodes: [
            { ...promo, code: promo.code.trim().toUpperCase(), usageCount: 0 },
            ...state.promoCodes.filter((p) => p.code !== promo.code.trim().toUpperCase()),
          ],
        })),
      togglePromoCode: (code) =>
        set((state) => ({
          promoCodes: state.promoCodes.map((p) =>
            p.code === code ? { ...p, active: !p.active } : p
          ),
        })),
      incrementPromoUsage: (code) =>
        set((state) => ({
          promoCodes: state.promoCodes.map((p) =>
            p.code === code ? { ...p, usageCount: p.usageCount + 1 } : p
          ),
        })),

      vipLeads: [],
      setVipLeads: (vipLeads) => set({ vipLeads }),
      addVipLead: (lead) =>
        set((state) => ({
          vipLeads: [
            lead,
            ...state.vipLeads.filter(
              (l) =>
                !(
                  l.contact.toLowerCase() === lead.contact.toLowerCase() &&
                  l.type === lead.type &&
                  l.productTitle === lead.productTitle
                )
            ),
          ],
        })),

      pollVotes: { A: 37, B: 14, C: 19, D: 45 },
      userPollChoice: null,
      setPollVotes: (pollVotes) => set({ pollVotes }),
      voteNextColor: (optionId) =>
        set((state) => {
          if (state.userPollChoice === optionId) return state;
          const next = { ...state.pollVotes };
          if (state.userPollChoice) {
            next[state.userPollChoice] = Math.max(0, (next[state.userPollChoice] ?? 0) - 1);
          }
          next[optionId] = (next[optionId] ?? 0) + 1;
          return { pollVotes: next, userPollChoice: optionId };
        }),

      savedCustomer: null,
      setSavedCustomer: (savedCustomer) => set({ savedCustomer }),

      hydrateConfig: (config) =>
        set((state) => ({
          ...(Array.isArray(config.products) && config.products.length > 0
            ? { products: config.products }
            : {}),
          ...(Array.isArray(config.wilayas) && config.wilayas.length > 0
            ? { wilayas: mergeWilayaRates(config.wilayas) }
            : {}),
          ...(Array.isArray(config.promoCodes) && config.promoCodes.length > 0
            ? { promoCodes: config.promoCodes }
            : {}),
          ...(typeof config.ownerWhatsApp === "string" && config.ownerWhatsApp.trim()
            ? { ownerWhatsApp: config.ownerWhatsApp.trim() }
            : {}),
          ...(!config.products && !config.wilayas && !config.promoCodes && !config.ownerWhatsApp
            ? state
            : {}),
        })),
    }),
    {
      name: "hovest-store-v1",
      skipHydration: true,
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<HovestState>;
        return {
          ...currentState,
          ...persisted,
          wilayas: mergeWilayaRates(persisted.wilayas),
        };
      },
      partialize: (state) => ({
        theme: state.theme,
        cart: state.cart,
        products: state.products,
        wilayas: state.wilayas,
        ownerWhatsApp: state.ownerWhatsApp,
        orders: state.orders,
        promoCodes: state.promoCodes,
        vipLeads: state.vipLeads,
        pollVotes: state.pollVotes,
        userPollChoice: state.userPollChoice,
        savedCustomer: state.savedCustomer,
      }),
    }
  )
);
