"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_PROMOS,
  isValidCategoryId,
  mergeCategories,
  type CategoryItem,
  type CategorySizingMode,
  type ColorwayOption,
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

  /** Admin-editable categories, catalog & wilaya tables */
  categories: CategoryItem[];
  addCategory: (cat: {
    id: string;
    nameEn: string;
    nameFr: string;
    nameAr: string;
    sizingMode: CategorySizingMode;
  }) => boolean;
  updateCategory: (
    id: string,
    patch: Partial<Pick<CategoryItem, "nameEn" | "nameFr" | "nameAr" | "sizingMode" | "order">>
  ) => void;
  removeCategory: (id: string) => boolean;

  products: ProductItem[];
  addProduct: (product: ProductItem) => void;
  removeProduct: (productId: string) => boolean;
  updateProductPrice: (productId: string, priceDzd: number) => void;
  updateProductCategory: (productId: string, categoryId: string) => void;
  toggleProductStatus: (productId: string) => void;
  toggleColorStock: (productId: string, colorId: string) => void;
  addProductColorway: (productId: string, colorway: ColorwayOption) => boolean;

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
  clearPrivateData: () => void;

  pollVotes: Record<string, number>;
  userPollChoice: string | null;
  setPollVotes: (votes: Record<string, number>) => void;
  voteNextColor: (optionId: string) => void;

  savedCustomer: SavedCustomerDefaults | null;
  setSavedCustomer: (customer: SavedCustomerDefaults) => void;

  hydrateConfig: (config: {
    categories?: CategoryItem[];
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

      categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
      addCategory: (cat) => {
        let added = false;
        set((state) => {
          const cleanId = cat.id.trim().toLowerCase();
          if (
            !isValidCategoryId(cleanId) ||
            state.categories.some((c) => c.id === cleanId) ||
            state.categories.length >= 40
          ) {
            return state;
          }
          const nameEn = cat.nameEn.trim().slice(0, 40);
          const nameFr = cat.nameFr.trim().slice(0, 40);
          const nameAr = cat.nameAr.trim().slice(0, 40);
          const fallback = nameEn || nameFr || nameAr;
          if (!fallback) return state;
          added = true;
          const nextOrder =
            state.categories.reduce((max, c) => Math.max(max, c.order), -1) + 1;
          return {
            categories: [
              ...state.categories,
              {
                id: cleanId,
                nameEn: nameEn || fallback,
                nameFr: nameFr || fallback,
                nameAr: nameAr || fallback,
                sizingMode: cat.sizingMode,
                order: nextOrder,
              },
            ],
          };
        });
        return added;
      },
      updateCategory: (id, patch) =>
        set((state) => ({
          categories: state.categories.map((c) => {
            if (c.id !== id) return c;
            const nextEn = patch.nameEn !== undefined ? patch.nameEn.trim().slice(0, 40) : c.nameEn;
            const nextFr = patch.nameFr !== undefined ? patch.nameFr.trim().slice(0, 40) : c.nameFr;
            const nextAr = patch.nameAr !== undefined ? patch.nameAr.trim().slice(0, 40) : c.nameAr;
            const fallback = nextEn || nextFr || nextAr || c.nameEn;
            return {
              ...c,
              nameEn: nextEn || fallback,
              nameFr: nextFr || fallback,
              nameAr: nextAr || fallback,
              sizingMode: patch.sizingMode ?? c.sizingMode,
              order: patch.order ?? c.order,
            };
          }),
        })),
      removeCategory: (id) => {
        let removed = false;
        set((state) => {
          if (state.categories.length <= 1) return state;
          if (state.products.some((p) => p.category === id)) return state;
          if (!state.categories.some((c) => c.id === id)) return state;
          removed = true;
          return {
            categories: state.categories
              .filter((c) => c.id !== id)
              .map((c, idx) => ({ ...c, order: idx })),
          };
        });
        return removed;
      },

      products: INITIAL_PRODUCTS,
      addProduct: (product) =>
        set((state) => ({
          products: [product, ...state.products],
        })),
      removeProduct: (productId) => {
        let removed = false;
        set((state) => {
          if (state.products.length <= 1) return state;
          if (!state.products.some((p) => p.id === productId)) return state;
          removed = true;
          return {
            products: state.products.filter((p) => p.id !== productId),
          };
        });
        return removed;
      },
      updateProductPrice: (productId, priceDzd) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, priceDzd: Math.max(500, priceDzd) } : p
          ),
        })),
      updateProductCategory: (productId, categoryId) =>
        set((state) => {
          if (!isValidCategoryId(categoryId)) return state;
          const targetCat = state.categories.find((c) => c.id === categoryId);
          if (!targetCat) return state;
          const isOneSizeMode = targetCat.sizingMode !== "apparel";
          return {
            products: state.products.map((p) => {
              if (p.id !== productId) return p;
              const nextSizes: GarmentSize[] = isOneSizeMode
                ? ["ONE_SIZE"]
                : p.sizes.length === 1 && p.sizes[0] === "ONE_SIZE"
                  ? ["S", "M", "L", "XL"]
                  : p.sizes;
              return { ...p, category: categoryId, sizes: nextSizes };
            }),
          };
        }),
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
      addProductColorway: (productId, colorway) => {
        let added = false;
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id !== productId) return p;
            if (
              p.colorways.length >= 30 ||
              p.colorways.some((c) => c.id === colorway.id)
            ) {
              return p;
            }
            added = true;
            const nextGallery = p.gallery.includes(colorway.image)
              ? p.gallery
              : [...p.gallery, colorway.image];
            return {
              ...p,
              colorways: [...p.colorways, colorway],
              gallery: nextGallery,
            };
          }),
        }));
        return added;
      },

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
      clearPrivateData: () => set({ orders: [], vipLeads: [] }),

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
          ...(Array.isArray(config.categories) && config.categories.length > 0
            ? { categories: mergeCategories(config.categories) }
            : {}),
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
          ...(!config.categories &&
          !config.products &&
          !config.wilayas &&
          !config.promoCodes &&
          !config.ownerWhatsApp
            ? state
            : {}),
        })),
    }),
    {
      name: "hovest-store-v1",
      skipHydration: true,
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<HovestState>;
        const migratedProducts = Array.isArray(persisted.products)
          ? persisted.products.map((p) => {
              // Smoothly migrate legacy archive tote/cap persisted as sizes: ["M"] to ["ONE_SIZE"]
              if (
                (p.id === "hov-arc-chasing-sunsets" || p.id === "hov-arc-keep-climbing") &&
                Array.isArray(p.sizes) &&
                p.sizes.length === 1 &&
                p.sizes[0] === "M"
              ) {
                return { ...p, sizes: ["ONE_SIZE" as GarmentSize] };
              }
              return p;
            })
          : currentState.products;
        return {
          ...currentState,
          ...persisted,
          // Never rehydrate privileged admin datasets from localStorage
          orders: [],
          vipLeads: [],
          categories: mergeCategories(persisted.categories),
          products: migratedProducts,
          wilayas: mergeWilayaRates(persisted.wilayas),
        };
      },
      partialize: (state) => ({
        theme: state.theme,
        cart: state.cart,
        categories: state.categories,
        products: state.products,
        wilayas: state.wilayas,
        ownerWhatsApp: state.ownerWhatsApp,
        pollVotes: state.pollVotes,
        userPollChoice: state.userPollChoice,
        savedCustomer: state.savedCustomer,
      }),
    }
  )
);
