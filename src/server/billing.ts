import type { Plan, Prisma } from "@prisma/client";
import { db } from "@/lib/db";

// Le Cameroun est en UTC+1 toute l'année (pas d'heure d'été) : la journée commence à minuit à Douala.
const DOUALA_OFFSET_MS = 3_600_000;
const DAY_MS = 86_400_000;

export function dayStartDouala(now: Date): Date {
  const local = now.getTime() + DOUALA_OFFSET_MS;
  return new Date(local - (local % DAY_MS) - DOUALA_OFFSET_MS);
}

export function monthStartDouala(now: Date): Date {
  const local = new Date(now.getTime() + DOUALA_OFFSET_MS);
  return new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), 1) - DOUALA_OFFSET_MS);
}

export class QuotaError extends Error {
  constructor(public kind: "exercise" | "mock" | "formation") {
    super(`quota_${kind}`);
  }
}

export function listPlans(): Promise<Plan[]> {
  return db.plan.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
}

// Formule en cours : l'abonnement actif le plus haut de gamme, sinon la formule gratuite.
export async function currentPlan(userId: string, now = new Date(), client: Client = db): Promise<{ plan: Plan; endsAt: Date | null }> {
  const sub = await client.subscription.findFirst({
    where: { userId, status: "ACTIVE", startsAt: { lte: now }, endsAt: { gt: now } },
    include: { plan: true },
    orderBy: [{ plan: { sortOrder: "desc" } }, { endsAt: "desc" }],
  });
  if (sub) return { plan: sub.plan, endsAt: sub.endsAt };
  return { plan: await client.plan.findUniqueOrThrow({ where: { code: "FREE" } }), endsAt: null };
}

export interface Usage {
  exercisesToday: number;
  mocksThisMonth: number;
}

export async function usage(userId: string, now = new Date(), client: Client = db): Promise<Usage> {
  const [exercisesToday, mocksThisMonth] = await Promise.all([
    client.attempt.count({ where: { userId, context: { in: ["PLAN", "PRACTICE"] }, createdAt: { gte: dayStartDouala(now) } } }),
    client.mockAttempt.count({ where: { userId, startedAt: { gte: monthStartDouala(now) } } }),
  ]);
  return { exercisesToday, mocksThisMonth };
}

type Client = Prisma.TransactionClient | typeof db;

// Sérialise les écritures soumises au quota d'un élève : à appeler en premier dans la transaction qui écrit.
// Verrou consultatif Postgres, libéré à la fin de la transaction ; deux requêtes simultanées ne dépassent plus le plafond.
export async function lockQuota(tx: Prisma.TransactionClient, userId: string): Promise<void> {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`quota:${userId}`}))`;
}

export async function assertExerciseQuota(userId: string, now = new Date(), client: Client = db): Promise<void> {
  const { plan } = await currentPlan(userId, now, client);
  if (plan.dailyExerciseCap == null) return;
  if ((await usage(userId, now, client)).exercisesToday >= plan.dailyExerciseCap) throw new QuotaError("exercise");
}

export async function assertMockQuota(userId: string, now = new Date(), client: Client = db): Promise<void> {
  const { plan } = await currentPlan(userId, now, client);
  if (plan.monthlyMockCap == null) return;
  if ((await usage(userId, now, client)).mocksThisMonth >= plan.monthlyMockCap) throw new QuotaError("mock");
}

// Formation sur épreuve : réservée aux formules payantes (non-FREE). Plafond mensuel optionnel (null = illimité).
export async function assertFormationQuota(userId: string, now = new Date(), client: Client = db): Promise<void> {
  const { plan } = await currentPlan(userId, now, client);
  if (plan.code === "FREE") throw new QuotaError("formation");
  if (plan.monthlyFormationCap == null) return;
  const count = await client.formationJob.count({ where: { userId, createdAt: { gte: monthStartDouala(now) } } });
  if (count >= plan.monthlyFormationCap) throw new QuotaError("formation");
}
