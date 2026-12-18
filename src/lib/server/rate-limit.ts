interface BucketEntry {
  timestamps: number[];
}

const globalForRate = globalThis as unknown as {
  __hovestRateBuckets?: Map<string, BucketEntry>;
};

if (!globalForRate.__hovestRateBuckets) {
  globalForRate.__hovestRateBuckets = new Map<string, BucketEntry>();
}

const buckets = globalForRate.__hovestRateBuckets;

/** Extracts client IP cleanly from proxy headers for rate limiting. */
export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "local";
}

/**
 * Sliding-window in-memory rate limiter with periodic map cap to prevent memory growth.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (buckets.size > 4000) {
    for (const [k, entry] of buckets.entries()) {
      if (entry.timestamps.every((ts) => ts <= cutoff)) {
        buckets.delete(k);
      }
    }
  }

  const entry = buckets.get(key) ?? { timestamps: [] };
  const recent = entry.timestamps.filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    buckets.set(key, { timestamps: recent });
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  buckets.set(key, { timestamps: recent });
  return { allowed: true, retryAfterSec: 0 };
}

/** Resets a rate-limit bucket (e.g., on successful PIN unlock). */
export function resetRateLimit(key: string): void {
  buckets.delete(key);
}
