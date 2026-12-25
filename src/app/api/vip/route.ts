import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  isAuthorizedAdmin,
  isSameOriginRequest,
  parseJsonBody,
} from "@/lib/server/admin-auth";
import {
  listVipLeadsFromDb,
  saveVipLeadToDb,
  type StoredVipLead,
} from "@/lib/server/hovest-db";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";
import { isValidAlgerianPhone, sanitizeAlgerianPhone } from "@/lib/utils";

const VIP_MAX_REQUESTS = 10;
const VIP_WINDOW_MS = 10 * 60 * 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanOptionalText(val: unknown, maxLen: number): string | undefined {
  if (typeof val !== "string") return undefined;
  const cleaned = val.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
  return cleaned || undefined;
}

export async function GET(req: Request) {
  if (!(await isAuthorizedAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const leads = await listVipLeadsFromDb();
  return NextResponse.json(
    { ok: true, leads },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }

  const rate = checkRateLimit(
    `vip:${getClientIp(req)}`,
    VIP_MAX_REQUESTS,
    VIP_WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de requêtes. Réessayez plus tard." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const body = await parseJsonBody<Record<string, unknown>>(req);
  if (!body) {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  const rawContact = cleanOptionalText(body.contact, 120) ?? "";
  const isPhone = isValidAlgerianPhone(rawContact);
  const isEmail = EMAIL_REGEX.test(rawContact);
  if (!isPhone && !isEmail) {
    return NextResponse.json(
      { error: "Numéro algérien ou adresse email valide requis." },
      { status: 400 }
    );
  }

  const contact = isPhone ? sanitizeAlgerianPhone(rawContact) : rawContact.toLowerCase();
  const lead: StoredVipLead = {
    id: `VIP-${crypto.randomBytes(4).toString("hex").toUpperCase()}`,
    contact,
    type: body.type === "restock" ? "restock" : "vip_drop",
    productTitle: cleanOptionalText(body.productTitle, 100),
    colorName: cleanOptionalText(body.colorName, 60),
    size: cleanOptionalText(body.size, 10),
    createdAt: new Date().toISOString(),
  };

  await saveVipLeadToDb(lead);
  return NextResponse.json(
    { ok: true, lead },
    { headers: { "Cache-Control": "no-store" } }
  );
}
