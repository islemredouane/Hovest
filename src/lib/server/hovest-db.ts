import { promises as fs } from "node:fs";
import path from "node:path";
export { getAdminPin } from "@/lib/server/admin-auth";

export interface StoredOrderItem {
  productId?: string;
  slug?: string;
  title: string;
  colorId?: string;
  colorNameEn?: string;
  colorNameFr: string;
  colorNameAr?: string;
  colorHex?: string;
  size: string;
  quantity: number;
  image?: string;
}

export interface StoredOrder {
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
  status:
    | "pending_confirmation"
    | "confirmed"
    | "packed"
    | "dispatched"
    | "delivered"
    | "cancelled";
  items: StoredOrderItem[];
}

export interface StoredVipLead {
  id: string;
  contact: string;
  type: "vip_drop" | "restock";
  productTitle?: string;
  colorName?: string;
  size?: string;
  createdAt: string;
}

export interface StoredStoreConfig {
  categories?: unknown[];
  products?: unknown[];
  wilayas?: unknown[];
  promoCodes?: unknown[];
  ownerWhatsApp?: string;
  updatedAt?: string;
}

interface DbShape {
  orders: StoredOrder[];
  vipLeads: StoredVipLead[];
  config?: StoredStoreConfig;
  pollVotes?: Record<string, number>;
}

const DEFAULT_POLL_VOTES: Record<string, number> = {
  A: 37,
  B: 14,
  C: 19,
  D: 45,
};

const DATA_DIR = path.join(process.cwd(), ".hovest-data");
const DB_FILE = path.join(DATA_DIR, "store.json");

/** In-memory fallback when deployed on read-only serverless filesystems without Supabase. */
const globalForDb = globalThis as unknown as {
  __hovestDb?: DbShape;
  __hovestWriteLock?: Promise<void>;
};
if (!globalForDb.__hovestDb) {
  globalForDb.__hovestDb = { orders: [], vipLeads: [] };
}

async function withWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const previous = globalForDb.__hovestWriteLock ?? Promise.resolve();
  let release!: () => void;
  globalForDb.__hovestWriteLock = new Promise<void>((resolve) => {
    release = resolve;
  });
  await previous.catch(() => undefined);
  try {
    return await fn();
  } finally {
    release();
  }
}

async function readDb(): Promise<DbShape> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DbShape>;
    return {
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      vipLeads: Array.isArray(parsed.vipLeads) ? parsed.vipLeads : [],
      config: parsed.config && typeof parsed.config === "object" ? parsed.config : undefined,
      pollVotes:
        parsed.pollVotes && typeof parsed.pollVotes === "object"
          ? { ...DEFAULT_POLL_VOTES, ...parsed.pollVotes }
          : { ...DEFAULT_POLL_VOTES },
    };
  } catch {
    return globalForDb.__hovestDb ?? { orders: [], vipLeads: [], pollVotes: { ...DEFAULT_POLL_VOTES } };
  }
}

async function writeDb(data: DbShape): Promise<void> {
  globalForDb.__hovestDb = data;
  const tmpFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(tmpFile, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tmpFile, DB_FILE);
  } catch {
    await fs.unlink(tmpFile).catch(() => undefined);
    // Graceful no-op on read-only hosts (e.g., Vercel without Supabase env vars)
  }
}

export async function saveOrderToDb(order: StoredOrder): Promise<void> {
  return withWriteLock(async () => {
    const db = await readDb();
    const next = {
      ...db,
      orders: [order, ...db.orders.filter((o) => o.id !== order.id)],
    };
    await writeDb(next);
  });
}

export async function listOrdersFromDb(): Promise<StoredOrder[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const res = await fetch(
        `${supabaseUrl}/rest/v1/hovest_orders?select=*&order=created_at.desc`,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Record<string, unknown>[];
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map((r) => ({
            id: String(r.order_code ?? r.id ?? ""),
            createdAt: String(r.created_at ?? new Date().toISOString()),
            customerName: String(r.customer_name ?? ""),
            phone: String(r.phone ?? ""),
            wilayaCode: String(r.wilaya_code ?? "31"),
            wilayaName: String(r.wilaya_name ?? ""),
            commune: String(r.commune ?? ""),
            deliveryMode: r.delivery_mode === "stopdesk" ? "stopdesk" : "domicile",
            shippingDzd: Number(r.shipping_dzd ?? 0),
            subtotalDzd: Number(r.subtotal_dzd ?? 0),
            discountDzd: Number(r.discount_dzd ?? 0),
            promoCode: r.promo_code ? String(r.promo_code) : undefined,
            totalDzd: Number(r.total_dzd ?? 0),
            notes: r.notes ? String(r.notes) : undefined,
            adminNote: r.admin_note ? String(r.admin_note) : undefined,
            trackingCode: r.tracking_code ? String(r.tracking_code) : undefined,
            status: (r.status as StoredOrder["status"]) ?? "pending_confirmation",
            items: Array.isArray(r.items) ? (r.items as StoredOrderItem[]) : [],
          }));
        }
      }
    } catch {
      // Fallback to local JSON store below
    }
  }

  const db = await readDb();
  return db.orders;
}

export async function updateOrderInDb(
  orderId: string,
  patch: Partial<
    Pick<
      StoredOrder,
      | "status"
      | "trackingCode"
      | "adminNote"
      | "commune"
      | "deliveryMode"
      | "items"
      | "subtotalDzd"
      | "discountDzd"
      | "totalDzd"
    >
  >
): Promise<StoredOrder | null> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    await fetch(`${supabaseUrl}/rest/v1/hovest_orders?order_code=eq.${encodeURIComponent(orderId)}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.trackingCode !== undefined ? { tracking_code: patch.trackingCode } : {}),
        ...(patch.adminNote !== undefined ? { admin_note: patch.adminNote } : {}),
        ...(patch.commune !== undefined ? { commune: patch.commune } : {}),
        ...(patch.deliveryMode ? { delivery_mode: patch.deliveryMode } : {}),
        ...(patch.items ? { items: patch.items } : {}),
        ...(patch.subtotalDzd !== undefined ? { subtotal_dzd: patch.subtotalDzd } : {}),
        ...(patch.discountDzd !== undefined ? { discount_dzd: patch.discountDzd } : {}),
        ...(patch.totalDzd !== undefined ? { total_dzd: patch.totalDzd } : {}),
      }),
    }).catch(() => undefined);
  }

  return withWriteLock(async () => {
    const db = await readDb();
    let updated: StoredOrder | null = null;
    const nowIso = new Date().toISOString();
    const orders = db.orders.map((o) => {
      if (o.id === orderId) {
        updated = { ...o, ...patch, updatedAt: nowIso };
        return updated;
      }
      return o;
    });
    if (updated) {
      await writeDb({ ...db, orders });
    }
    return updated;
  });
}

export async function saveVipLeadToDb(lead: StoredVipLead): Promise<void> {
  return withWriteLock(async () => {
    const db = await readDb();
    const exists = db.vipLeads.some(
      (l) =>
        l.contact.toLowerCase() === lead.contact.toLowerCase() &&
        l.type === lead.type &&
        l.productTitle === lead.productTitle
    );
    if (exists) return;
    await writeDb({ ...db, vipLeads: [lead, ...db.vipLeads] });
  });
}

export async function listVipLeadsFromDb(): Promise<StoredVipLead[]> {
  const db = await readDb();
  return db.vipLeads;
}

export async function getStoreConfigFromDb(): Promise<StoredStoreConfig | null> {
  const db = await readDb();
  return db.config ?? null;
}

export async function saveStoreConfigToDb(
  patch: Omit<StoredStoreConfig, "updatedAt">
): Promise<StoredStoreConfig> {
  return withWriteLock(async () => {
    const db = await readDb();
    const nextConfig: StoredStoreConfig = {
      ...(db.config ?? {}),
      ...(Array.isArray(patch.categories) ? { categories: patch.categories } : {}),
      ...(Array.isArray(patch.products) ? { products: patch.products } : {}),
      ...(Array.isArray(patch.wilayas) ? { wilayas: patch.wilayas } : {}),
      ...(Array.isArray(patch.promoCodes) ? { promoCodes: patch.promoCodes } : {}),
      ...(typeof patch.ownerWhatsApp === "string" && patch.ownerWhatsApp.trim()
        ? { ownerWhatsApp: patch.ownerWhatsApp.trim() }
        : {}),
      updatedAt: new Date().toISOString(),
    };
    await writeDb({ ...db, config: nextConfig });
    return nextConfig;
  });
}

export async function getPollVotesFromDb(): Promise<Record<string, number>> {
  const db = await readDb();
  return { ...DEFAULT_POLL_VOTES, ...(db.pollVotes ?? {}) };
}

export async function recordPollVoteInDb(
  optionId: string,
  previousOptionId?: string | null
): Promise<Record<string, number>> {
  return withWriteLock(async () => {
    const db = await readDb();
    const votes: Record<string, number> = { ...DEFAULT_POLL_VOTES, ...(db.pollVotes ?? {}) };
    if (previousOptionId && previousOptionId !== optionId && previousOptionId in votes) {
      votes[previousOptionId] = Math.max(0, (votes[previousOptionId] ?? 0) - 1);
    }
    votes[optionId] = (votes[optionId] ?? 0) + 1;
    await writeDb({ ...db, pollVotes: votes });
    return votes;
  });
}
