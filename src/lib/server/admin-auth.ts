import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "hovest_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

/** Returns configured admin PIN (fails closed in production when HOVEST_ADMIN_PIN is unset). */
export function getAdminPin(): string {
  const configured = process.env.HOVEST_ADMIN_PIN?.trim();
  if (configured) return configured;
  return process.env.NODE_ENV === "production" ? "" : "31000";
}

function getSessionSecret(): string | null {
  const explicit = process.env.HOVEST_SESSION_SECRET?.trim();
  if (explicit) return explicit;
  const pin = getAdminPin();
  if (!pin) return null;
  // Derive a server-only signing key so the raw PIN is never stored in browser cookies.
  return createHash("sha256")
    .update(`hovest-session::${pin}`)
    .digest("hex");
}

/** Constant-time string comparison via SHA-256 digests to avoid length/timing leaks. */
export function timingSafeMatch(a: string, b: string): boolean {
  const da = createHash("sha256").update(a).digest();
  const db = createHash("sha256").update(b).digest();
  return timingSafeEqual(da, db);
}

/** Signs an HMAC-SHA256 admin session token with expiration timestamp. */
export function createAdminSessionToken(): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;
  const payload = Buffer.from(
    JSON.stringify({ role: "admin", exp: Date.now() + SESSION_TTL_MS }),
    "utf8"
  ).toString("base64url");
  const sig = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

/** Verifies HMAC signature and session expiration in constant time. */
export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const secret = getSessionSecret();
  if (!secret) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
  if (!timingSafeMatch(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { role?: string; exp?: number };
    return (
      parsed.role === "admin" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

/** Verifies admin privileges strictly via signed HttpOnly HMAC-SHA256 session cookie. */
export async function isAuthorizedAdmin(req?: Request): Promise<boolean> {
  void req;
  if (!getAdminPin()) return false;
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}

/** CSRF origin & Sec-Fetch-Site guard for browser-originating state mutations. */
export function isSameOriginRequest(req: Request): boolean {
  const fetchSite = req.headers.get("sec-fetch-site")?.toLowerCase();
  if (fetchSite === "cross-site") return false;

  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser / server-to-server requests without Origin
  const rawHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const host = rawHost?.split(",")[0]?.trim();
  if (!host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

/** Safely parses JSON request body without leaking parser stack traces. */
export async function parseJsonBody<T>(req: Request): Promise<T | null> {
  try {
    const data = (await req.json()) as T;
    if (!data || typeof data !== "object" || Array.isArray(data)) return null;
    return data;
  } catch {
    return null;
  }
}
