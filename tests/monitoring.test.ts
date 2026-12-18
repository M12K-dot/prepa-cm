import { randomUUID } from "node:crypto";
import { afterAll, afterEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { parseMonitors, retryDeadJob, uptimeStatus } from "@/server/monitoring";

const SAMPLE = {
  stat: "ok",
  monitors: [
    {
      id: 1,
      friendly_name: "Prépa CM",
      url: "https://prepa-cm.vercel.app/api/health",
      status: 9,
      custom_uptime_ratio: "99.512-99.930-100.000",
      average_response_time: "231.45",
      logs: [
        { type: 1, datetime: 1_765_000_000, duration: 420, reason: { code: "503", detail: "Service Unavailable" } },
        { type: 2, datetime: 1_764_990_000, duration: 9_000 },
        { type: 42, datetime: 1_764_980_000, duration: 0 },
      ],
    },
  ],
};

describe("supervision UptimeRobot", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("traduit l'état, les taux et les événements", () => {
    const [m] = parseMonitors(SAMPLE);
    expect(m).toMatchObject({ name: "Prépa CM", state: "down", ratios: { d1: 99.512, d7: 99.93, d30: 100 }, avgMs: 231 });
    expect(m.events).toEqual([
      { kind: "down", at: new Date(1_765_000_000_000), durationS: 420, reason: "Service Unavailable" },
      { kind: "up", at: new Date(1_764_990_000_000), durationS: 9_000, reason: null },
    ]); // type inconnu (42) ignoré
  });

  it("sans clé : non configuré, aucun appel réseau", async () => {
    vi.stubEnv("UPTIMEROBOT_API_KEY", "");
    const fetcher = vi.fn();
    expect(await uptimeStatus(fetcher as unknown as typeof fetch)).toEqual({ configured: false });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("envoie la clé dans le corps et lit la réponse", async () => {
    vi.stubEnv("UPTIMEROBOT_API_KEY", "ur-test-key");
    const fetcher = vi.fn<typeof fetch>(async () => new Response(JSON.stringify(SAMPLE), { status: 200 }));
    expect(await uptimeStatus(fetcher)).toMatchObject({ configured: true, ok: true });
    expect((fetcher.mock.calls[0][1]?.body as URLSearchParams).get("api_key")).toBe("ur-test-key");
  });

  it("erreur HTTP ou réponse inattendue : ok=false sans exception", async () => {
    vi.stubEnv("UPTIMEROBOT_API_KEY", "ur-test-key");
    expect(await uptimeStatus((async () => new Response("", { status: 429 })) as unknown as typeof fetch)).toEqual({ configured: true, ok: false });
    expect(await uptimeStatus((async () => new Response(JSON.stringify({ stat: "fail" }))) as unknown as typeof fetch)).toEqual({ configured: true, ok: false });
  });
});

describe.skipIf(!process.env.DATABASE_URL)("relance des tâches abandonnées", () => {
  // Relance datée de 2999 : jamais due, donc jamais prise par la file des autres tests (qui tournent en parallèle).
  const PAST = new Date("2000-01-01T00:00:00Z");
  const FUTURE = new Date("2999-01-01T00:00:00Z");
  const names: string[] = [];
  const userIds: string[] = [];
  afterAll(async () => {
    await db.auditLog.deleteMany({ where: { actorId: { in: userIds } } });
    await db.job.deleteMany({ where: { name: { in: names } } });
    await db.user.deleteMany({ where: { id: { in: userIds } } });
  });

  it("repasse une tâche DEAD en file une seule fois et trace l'action", async () => {
    const admin = await db.user.create({ data: { email: `mon-${randomUUID()}@prepa.test`, name: "Admin Test", role: "ADMIN", consentAt: new Date() } });
    userIds.push(admin.id);
    const name = `test.${randomUUID()}`;
    names.push(name);
    const job = await db.job.create({ data: { name, payload: {}, status: "DEAD", attempts: 3, runAt: PAST, finishedAt: PAST, lastError: "boom" } });

    expect(await retryDeadJob(admin.id, job.id, FUTURE)).toBe(true);
    expect(await db.job.findUniqueOrThrow({ where: { id: job.id } })).toMatchObject({ status: "QUEUED", attempts: 0, lastError: null, finishedAt: null, runAt: FUTURE });
    expect(await retryDeadJob(admin.id, job.id, FUTURE)).toBe(false); // plus DEAD : rien à faire
    expect(await db.auditLog.count({ where: { actorId: admin.id, action: "job_retried", target: job.id } })).toBe(1);
  });
});
