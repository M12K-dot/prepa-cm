import { db } from "./db";

// Fenêtre fixe stockée en Postgres (une ligne par clé). Atomique via upsert SQL.
export async function rateLimit(key: string, max: number, windowSec: number): Promise<{ ok: boolean; retryAfterSec: number }> {
  const rows = await db.$queryRaw<{ count: number; resetAt: Date }[]>`
    INSERT INTO "RateLimit" ("key", "count", "resetAt")
    VALUES (${key}, 1, now() + make_interval(secs => ${windowSec}))
    ON CONFLICT ("key") DO UPDATE SET
      "count"   = CASE WHEN "RateLimit"."resetAt" < now() THEN 1 ELSE "RateLimit"."count" + 1 END,
      "resetAt" = CASE WHEN "RateLimit"."resetAt" < now() THEN now() + make_interval(secs => ${windowSec}) ELSE "RateLimit"."resetAt" END
    RETURNING "count", "resetAt"`;
  const { count, resetAt } = rows[0];
  return { ok: count <= max, retryAfterSec: Math.max(0, Math.ceil((resetAt.getTime() - Date.now()) / 1000)) };
}

export class RateLimitError extends Error {
  constructor(public retryAfterSec: number) {
    super("rate_limited");
  }
}

export async function enforceRateLimit(key: string, max: number, windowSec: number): Promise<void> {
  const r = await rateLimit(key, max, windowSec);
  if (!r.ok) throw new RateLimitError(r.retryAfterSec);
}
