import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminPin,
  isAuthorizedAdmin,
  isSameOriginRequest,
  parseJsonBody,
  timingSafeMatch,
} from "@/lib/server/admin-auth";
import { checkRateLimit, getClientIp, resetRateLimit } from "@/lib/server/rate-limit";

const AUTH_MAX_ATTEMPTS = 5;
const AUTH_WINDOW_MS = 15 * 60 * 1000;

export async function GET(req: Request) {
  const authed = await isAuthorizedAdmin(req);
  return NextResponse.json(
    { authed },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Origine non autorisée." }, { status: 403 });
  }

  const rateKey = `admin-auth:${getClientIp(req)}`;
  const rate = checkRateLimit(rateKey, AUTH_MAX_ATTEMPTS, AUTH_WINDOW_MS);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez plus tard." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  const body = await parseJsonBody<{ pin?: unknown }>(req);
  if (!body) {
    return NextResponse.json({ ok: false, error: "Requête JSON invalide." }, { status: 400 });
  }

  const pin = typeof body.pin === "string" ? body.pin.trim() : "";
  const expected = getAdminPin();
  if (!expected) {
    return NextResponse.json(
      { ok: false, error: "Console non configurée." },
      { status: 503 }
    );
  }
  if (!pin || !timingSafeMatch(pin, expected)) {
    return NextResponse.json({ ok: false, error: "Code PIN incorrect." }, { status: 401 });
  }

  const token = createAdminSessionToken();
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Console non configurée." },
      { status: 503 }
    );
  }

  resetRateLimit(rateKey);

  const isHttps =
    req.url.startsWith("https://") ||
    req.headers.get("x-forwarded-proto") === "https" ||
    process.env.VERCEL === "1";

  const res = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  res.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function DELETE(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ ok: false, error: "Origine non autorisée." }, { status: 403 });
  }
  const res = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
