import { z } from "zod";
import { db } from "@/lib/db";
import { monthStartDouala } from "./billing";

const MONTHS_SHOWN = 6;

export interface RevenueStats {
  thisMonth: number; // XAF encaissés (montant renvoyé par SasPay) depuis le 1er du mois, heure de Douala
  lastMonth: number;
  byPlan: { planCode: string; revenue: number; payments: number; activeSubscribers: number }[];
  months: { start: Date; revenue: number }[]; // du plus ancien au mois en cours
  pending: number;
  failed30d: number;
  users: { students: number; parents: number; new30d: number };
  recent: { id: string; reference: string; email: string; planCode: string; amount: number; status: string; createdAt: Date }[];
}

function monthsBack(now: Date, n: number): Date {
  const local = new Date(monthStartDouala(now).getTime() + 3_600_000);
  return monthStartDouala(new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() - n, 15)));
}

export async function revenueStats(now = new Date()): Promise<RevenueStats> {
  const start = monthsBack(now, MONTHS_SHOWN - 1);
  const since30 = new Date(now.getTime() - 30 * 86_400_000);
  const [paid, plans, subs, pending, failed30d, students, parents, new30d, recent] = await Promise.all([
    db.payment.findMany({ where: { status: "SUCCESS", verifiedAt: { gte: start } }, select: { planCode: true, amountPaid: true, verifiedAt: true } }),
    db.plan.findMany({ where: { priceXaf: { gt: 0 } }, orderBy: { sortOrder: "asc" }, select: { code: true } }),
    db.subscription.findMany({ where: { status: "ACTIVE", startsAt: { lte: now }, endsAt: { gt: now } }, select: { userId: true, planCode: true }, distinct: ["userId", "planCode"] }),
    db.payment.count({ where: { status: "PENDING" } }),
    db.payment.count({ where: { status: "FAILED", createdAt: { gte: since30 } } }),
    db.user.count({ where: { role: "STUDENT", deletedAt: null } }),
    db.user.count({ where: { role: "PARENT", deletedAt: null } }),
    db.user.count({ where: { createdAt: { gte: since30 }, deletedAt: null } }),
    db.payment.findMany({ orderBy: { createdAt: "desc" }, take: 20, include: { user: { select: { email: true } } } }),
  ]);
  const months = Array.from({ length: MONTHS_SHOWN }, (_, i) => ({ start: monthsBack(now, MONTHS_SHOWN - 1 - i), revenue: 0 }));
  for (const p of paid) {
    const m = [...months].reverse().find((x) => p.verifiedAt! >= x.start);
    if (m) m.revenue += p.amountPaid ?? 0;
  }
  const thisStart = months[MONTHS_SHOWN - 1].start;
  const thisMonthPaid = paid.filter((p) => p.verifiedAt! >= thisStart);
  return {
    thisMonth: months[MONTHS_SHOWN - 1].revenue,
    lastMonth: months[MONTHS_SHOWN - 2].revenue,
    byPlan: plans.map(({ code }) => {
      const rows = thisMonthPaid.filter((p) => p.planCode === code);
      return { planCode: code, revenue: rows.reduce((s, p) => s + (p.amountPaid ?? 0), 0), payments: rows.length, activeSubscribers: subs.filter((s) => s.planCode === code).length };
    }),
    months,
    pending,
    failed30d,
    users: { students, parents, new30d },
    recent: recent.map((p) => ({ id: p.id, reference: p.reference, email: p.user.email, planCode: p.planCode, amount: p.amountPaid ?? p.amountRequested, status: p.status, createdAt: p.createdAt })),
  };
}

const MAX_EXTRAS = 8;
// Champ vide = illimité.
const cap = z.preprocess((v) => (v === "" || v == null ? null : v), z.coerce.number().int().min(0).max(1000).nullable());
const lines = z.preprocess(
  (v) => (typeof v === "string" ? v.split(/\r?\n/).map((l) => l.trim()).filter(Boolean) : v),
  z.array(z.string().max(80)).max(MAX_EXTRAS),
);
const optText = z.preprocess((v) => (typeof v === "string" && v.trim() ? v.trim() : null), z.string().max(120).nullable());

export const planSchema = z.object({
  code: z.string().min(2).max(32),
  nameFr: z.string().trim().min(2).max(40),
  nameEn: z.string().trim().min(2).max(40),
  pitchFr: optText,
  pitchEn: optText,
  priceXaf: z.coerce.number().int().min(0).max(1_000_000),
  dailyExerciseCap: cap,
  monthlyMockCap: cap,
  offlineEnabled: z.boolean(),
  parentDashboard: z.boolean(),
  recommended: z.boolean(),
  active: z.boolean(),
  extrasFr: lines,
  extrasEn: lines,
});
export type PlanInput = z.infer<typeof planSchema>;

// Tout ce qu'offre une formule est en base : l'admin le règle sans redéploiement.
// Un paiement déjà lancé garde son montant ; la formule gratuite reste gratuite et visible.
export async function updatePlan(adminId: string, input: PlanInput): Promise<void> {
  const plan = await db.plan.findUnique({ where: { code: input.code } });
  if (!plan) throw new Error("plan_not_found");
  const free = plan.priceXaf === 0;
  if (free ? input.priceXaf !== 0 : input.priceXaf < 100) throw new Error("plan_price_invalid");
  const { code, ...data } = input;
  if (free) data.active = true;
  const changed = Object.fromEntries(Object.entries(data).filter(([k, v]) => JSON.stringify(plan[k as keyof typeof plan]) !== JSON.stringify(v)));
  if (Object.keys(changed).length === 0) return;
  await db.$transaction([
    // Un seul badge « Recommandé » à la fois.
    ...(data.recommended ? [db.plan.updateMany({ where: { code: { not: code } }, data: { recommended: false } })] : []),
    db.plan.update({ where: { code }, data }),
    db.auditLog.create({ data: { actorId: adminId, action: "plan_updated", target: code, meta: { changed: Object.keys(changed), priceFrom: plan.priceXaf, priceTo: data.priceXaf } } }),
  ]);
}

// À revoir par un humain : paiements incomplets ou incohérents, tâches de fond abandonnées après tous les essais.
export async function reviewQueue(now = new Date()) {
  const since = new Date(now.getTime() - 30 * 86_400_000);
  const [issues, deadJobs] = await Promise.all([
    db.auditLog.findMany({ where: { action: { in: ["payment_underpaid", "payment_mismatch"] }, createdAt: { gte: since } }, orderBy: { createdAt: "desc" }, take: 20 }),
    db.job.findMany({ where: { status: "DEAD" }, orderBy: { finishedAt: "desc" }, take: 10, select: { id: true, name: true, attempts: true, lastError: true, finishedAt: true } }),
  ]);
  const refs = await db.payment.findMany({ where: { id: { in: issues.map((i) => i.target).filter((x): x is string => !!x) } }, select: { id: true, reference: true } });
  const refOf = new Map(refs.map((r) => [r.id, r.reference]));
  return { issues: issues.map((i) => ({ id: i.id, action: i.action, at: i.createdAt, reference: (i.target && refOf.get(i.target)) ?? "—" })), deadJobs };
}
