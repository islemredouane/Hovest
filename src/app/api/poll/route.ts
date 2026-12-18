import { NextResponse } from "next/server";
import { COMMUNITY_POLL_OPTIONS } from "@/data/catalog";
import { isSameOriginRequest, parseJsonBody } from "@/lib/server/admin-auth";
import { getPollVotesFromDb, recordPollVoteInDb } from "@/lib/server/hovest-db";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";

const VALID_OPTIONS = new Set(COMMUNITY_POLL_OPTIONS.map((o) => o.id));
const POLL_MAX_VOTES = 15;
const POLL_WINDOW_MS = 10 * 60 * 1000;

export async function GET() {
  const votes = await getPollVotesFromDb();
  return NextResponse.json(
    { ok: true, votes },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }

  const rate = checkRateLimit(
    `poll:${getClientIp(req)}`,
    POLL_MAX_VOTES,
    POLL_WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de votes envoyés." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const body = await parseJsonBody<{
    optionId?: unknown;
    previousOptionId?: unknown;
  }>(req);
  if (!body) {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  const optionId =
    typeof body.optionId === "string" ? body.optionId.trim().toUpperCase() : "";
  if (!VALID_OPTIONS.has(optionId)) {
    return NextResponse.json({ error: "Option de vote invalide." }, { status: 400 });
  }

  const previousRaw =
    typeof body.previousOptionId === "string"
      ? body.previousOptionId.trim().toUpperCase()
      : "";
  const previousOptionId = VALID_OPTIONS.has(previousRaw) ? previousRaw : null;

  const votes = await recordPollVoteInDb(optionId, previousOptionId);
  return NextResponse.json({ ok: true, votes });
}
