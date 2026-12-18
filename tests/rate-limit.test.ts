import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { enforceRateLimit, rateLimit, RateLimitError } from "@/lib/rate-limit";

// Test d'intégration : nécessite la base (npm run db:dev) et DATABASE_URL.
describe.skipIf(!process.env.DATABASE_URL)("limite de débit en base", () => {
  const key = `test:${randomUUID()}`;
  afterAll(async () => {
    await db.rateLimit.deleteMany({ where: { key: { startsWith: "test:" } } });
    await db.$disconnect();
  });

  it("autorise jusqu'au maximum puis bloque", async () => {
    for (let i = 0; i < 3; i++) expect((await rateLimit(key, 3, 60)).ok).toBe(true);
    const blocked = await rateLimit(key, 3, 60);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
    await expect(enforceRateLimit(key, 3, 60)).rejects.toBeInstanceOf(RateLimitError);
  });

  it("repart à zéro après la fenêtre", async () => {
    const k = `test:${randomUUID()}`;
    await rateLimit(k, 1, 60);
    await db.rateLimit.update({ where: { key: k }, data: { resetAt: new Date(Date.now() - 1000) } });
    expect((await rateLimit(k, 1, 60)).ok).toBe(true);
  });
});
