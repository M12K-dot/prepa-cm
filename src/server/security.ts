import { db } from "@/lib/db";
import { log } from "@/lib/log";
import { brandOf, browserOf, osOf } from "./devices";

// Journal des tentatives d'intrusion, pour l'onglet « Intrusions » de l'admin.
// Pas de photo : la personne n'a pas donné son accord. IP + heure + appareil suffisent pour une plainte
// (l'opérateur relie l'IP à un abonné sur réquisition).

export type SecurityKind = "LOGIN_FAILED" | "LOGIN_RATE_LIMITED" | "SUSPENDED_LOGIN" | "ADMIN_DENIED";

export const ALERT_ATTEMPTS = 5; // tentatives…
export const ALERT_WINDOW_MS = 15 * 60_000; // …en 15 minutes depuis une même IP ou sur un même compte
const OVERVIEW_DAYS = 7;

const decode = (v: string | null) => {
  if (!v) return null;
  try {
    return decodeURIComponent(v).slice(0, 80);
  } catch {
    return null;
  }
};

export function deviceLabel(ua: string): string | null {
  const parts = [brandOf(undefined, ua), osOf({ ua }), browserOf(ua)].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}

// N'échoue jamais : un journal en panne ne doit pas bloquer la connexion.
export async function recordSecurityEvent(kind: SecurityKind, h: Headers, target: { email?: string; userId?: string } = {}, now = new Date()): Promise<void> {
  const ua = (h.get("user-agent") ?? "").slice(0, 400);
  try {
    await db.securityEvent.create({
      data: {
        kind,
        createdAt: now,
        email: target.email?.slice(0, 254) ?? null,
        userId: target.userId ?? null,
        ip: h.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 64) ?? null,
        country: decode(h.get("x-vercel-ip-country")),
        region: decode(h.get("x-vercel-ip-country-region")),
        city: decode(h.get("x-vercel-ip-city")),
        userAgent: ua || null,
        device: ua ? deviceLabel(ua) : null,
      },
    });
  } catch (e) {
    log.warn("security_event_failed", { kind, error: String(e) });
  }
}

export interface IntrusionAlert {
  by: "ip" | "email";
  value: string;
  attempts: number;
  last: Date;
  city: string | null;
  device: string | null;
}

type AlertInput = { createdAt: Date; ip: string | null; email: string | null; city: string | null; device: string | null };

// Alertes : IP ou compte avec au moins ALERT_ATTEMPTS tentatives dans une même fenêtre de 15 minutes.
export function alertsOf(events: AlertInput[]): IntrusionAlert[] {
  const out: IntrusionAlert[] = [];
  for (const by of ["ip", "email"] as const) {
    const groups = new Map<string, AlertInput[]>();
    for (const e of events) {
      const v = e[by];
      if (!v) continue;
      if (!groups.has(v)) groups.set(v, []);
      groups.get(v)!.push(e);
    }
    for (const [value, list] of groups) {
      const times = list.map((e) => e.createdAt.getTime()).sort((a, b) => a - b);
      let peak = 0;
      for (let i = 0, j = 0; j < times.length; j++) {
        while (times[j] - times[i] > ALERT_WINDOW_MS) i++;
        peak = Math.max(peak, j - i + 1);
      }
      if (peak < ALERT_ATTEMPTS) continue;
      const last = list.reduce((a, b) => (a.createdAt > b.createdAt ? a : b));
      out.push({ by, value, attempts: list.length, last: last.createdAt, city: last.city, device: last.device });
    }
  }
  return out.sort((a, b) => b.last.getTime() - a.last.getTime());
}

export async function intrusionOverview(now = new Date()) {
  const since = new Date(now.getTime() - OVERVIEW_DAYS * 24 * 3600_000);
  const events = await db.securityEvent.findMany({ where: { createdAt: { gte: since } }, orderBy: { createdAt: "desc" }, take: 2000 });
  const shown = events.slice(0, 200);
  // Compte connu : on montre son e-mail plutôt que son identifiant interne.
  const ids = [...new Set(shown.filter((e) => !e.email && e.userId).map((e) => e.userId!))];
  const emails = new Map((await db.user.findMany({ where: { id: { in: ids } }, select: { id: true, email: true } })).map((u) => [u.id, u.email]));
  return { events: shown.map((e) => ({ ...e, email: e.email ?? (e.userId ? emails.get(e.userId) ?? null : null) })), alerts: alertsOf(events), total: events.length };
}
