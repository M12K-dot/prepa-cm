import { z } from "zod";
import { db } from "@/lib/db";
import { log } from "@/lib/log";

// Supervision pour l'espace admin : état UptimeRobot (sonde externe sur /api/health) + santé interne (base, file de tâches).
// shortcut: API v2 d'UptimeRobot (legacy mais servie) ; passer à la v3 (GET /v3/monitors, Bearer) si la v2 est coupée.
const UPTIME_API = "https://api.uptimerobot.com/v2/getMonitors";
const UPTIME_TIMEOUT_MS = 5_000;
const OVERDUE_MS = 30 * 60_000;

const monitorsSchema = z.object({
  stat: z.literal("ok"),
  monitors: z.array(
    z.object({
      friendly_name: z.string(),
      url: z.string(),
      status: z.number(),
      custom_uptime_ratio: z.string().optional(),
      average_response_time: z.coerce.number().optional(),
      logs: z
        .array(z.object({ type: z.number(), datetime: z.number(), duration: z.number(), reason: z.object({ detail: z.string().optional() }).passthrough().optional() }))
        .optional(),
    }),
  ),
});

export type UptimeState = "up" | "down" | "paused" | "pending";
export type UptimeEventKind = "down" | "up" | "started" | "paused";
export interface UptimeMonitor {
  name: string;
  url: string;
  state: UptimeState;
  ratios: { d1: number | null; d7: number | null; d30: number | null }; // % de disponibilité
  avgMs: number | null;
  events: { kind: UptimeEventKind; at: Date; durationS: number; reason: string | null }[];
}
export type UptimeResult = { configured: false } | { configured: true; ok: false } | { configured: true; ok: true; monitors: UptimeMonitor[] };

const STATE: Record<number, UptimeState> = { 0: "paused", 1: "pending", 2: "up", 8: "down", 9: "down" };
const EVENT: Record<number, UptimeEventKind> = { 1: "down", 2: "up", 98: "started", 99: "paused" };

export function parseMonitors(raw: unknown): UptimeMonitor[] {
  const { monitors } = monitorsSchema.parse(raw);
  return monitors.map((m) => {
    const [d1, d7, d30] = (m.custom_uptime_ratio ?? "").split("-").map((x) => (x && Number.isFinite(Number(x)) ? Number(x) : null));
    return {
      name: m.friendly_name,
      url: m.url,
      state: STATE[m.status] ?? "pending",
      ratios: { d1: d1 ?? null, d7: d7 ?? null, d30: d30 ?? null },
      avgMs: m.average_response_time ? Math.round(m.average_response_time) : null,
      events: (m.logs ?? [])
        .filter((l) => EVENT[l.type])
        .map((l) => ({ kind: EVENT[l.type], at: new Date(l.datetime * 1000), durationS: l.duration, reason: l.reason?.detail || null })),
    };
  });
}

// Clé « Read-only » d'UptimeRobot dans UPTIMEROBOT_API_KEY (serveur uniquement). Échec réseau ou réponse inattendue : ok=false, jamais d'exception.
export async function uptimeStatus(fetcher: typeof fetch = fetch): Promise<UptimeResult> {
  const apiKey = process.env.UPTIMEROBOT_API_KEY;
  if (!apiKey) return { configured: false };
  try {
    const res = await fetcher(UPTIME_API, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ api_key: apiKey, format: "json", custom_uptime_ratios: "1-7-30", response_times: "1", response_times_limit: "1", logs: "1", logs_limit: "10" }),
      cache: "no-store",
      signal: AbortSignal.timeout(UPTIME_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`http_${res.status}`);
    return { configured: true, ok: true, monitors: parseMonitors(await res.json()) };
  } catch (e) {
    log.warn("uptimerobot_unavailable", { error: e instanceof Error ? e.message : String(e) });
    return { configured: true, ok: false };
  }
}

export interface SystemHealth {
  dbMs: number;
  queued: number;
  overdue: number; // en file depuis plus de 30 min : le worker ne passe plus
  dead: number;
  lastJobDoneAt: Date | null;
}

export async function systemHealth(now = new Date()): Promise<SystemHealth> {
  const started = Date.now();
  await db.$queryRaw`SELECT 1`;
  const dbMs = Date.now() - started;
  const [queued, overdue, dead, last] = await Promise.all([
    db.job.count({ where: { status: "QUEUED" } }),
    db.job.count({ where: { status: "QUEUED", runAt: { lt: new Date(now.getTime() - OVERDUE_MS) } } }),
    db.job.count({ where: { status: "DEAD" } }),
    db.job.findFirst({ where: { status: "DONE" }, orderBy: { finishedAt: "desc" }, select: { finishedAt: true } }),
  ]);
  return { dbMs, queued, overdue, dead, lastJobDoneAt: last?.finishedAt ?? null };
}

// L'admin relance une tâche abandonnée (ex. après avoir corrigé une clé WhatsApp) : nouveau cycle d'essais, tracé.
export async function retryDeadJob(adminId: string, jobId: string, now = new Date()): Promise<boolean> {
  return db.$transaction(async (tx) => {
    const { count } = await tx.job.updateMany({
      where: { id: jobId, status: "DEAD" },
      data: { status: "QUEUED", attempts: 0, runAt: now, lockedUntil: null, finishedAt: null, lastError: null },
    });
    if (count === 0) return false;
    await tx.auditLog.create({ data: { actorId: adminId, action: "job_retried", target: jobId } });
    return true;
  });
}
