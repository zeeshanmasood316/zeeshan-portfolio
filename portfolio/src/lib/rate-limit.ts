// Fixed-window, in-memory rate limiter keyed by client IP. Intentionally not
// backed by an external store (Redis/Upstash) — this is a portfolio contact
// form, not a high-traffic API, and pulling in hosted infrastructure for it
// would be disproportionate. The tradeoff: on Vercel this state lives per
// serverless instance, so it resets on cold start and isn't shared across
// concurrently warm instances/regions. It still stops the common case (a
// script hammering the endpoint from one connection) and works in tandem
// with the honeypot field and Resend's own account-level sending limits.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;

const hits = new Map<string, { count: number; windowStart: number }>();

// Bound the map so a distributed spray of one-off IPs can't grow it forever
// between cold starts.
const MAX_TRACKED_KEYS = 5000;

export function checkRateLimit(key: string): { allowed: boolean; retryAfterMs: number } {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    if (hits.size >= MAX_TRACKED_KEYS) hits.clear();
    hits.set(key, { count: 1, windowStart: now });
    return { allowed: true, retryAfterMs: 0 };
  }

  if (entry.count >= MAX_REQUESTS) {
    return { allowed: false, retryAfterMs: WINDOW_MS - (now - entry.windowStart) };
  }

  entry.count += 1;
  return { allowed: true, retryAfterMs: 0 };
}
