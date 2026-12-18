import { Prisma } from "@prisma/client";
import { z } from "zod";
import { db } from "@/lib/db";

// Incidents relevés pendant une épreuve, pour que l'admin repère une copie suspecte.
// Le navigateur ne peut pas empêcher une capture d'écran ni un second appareil : on bloque le collage
// et la copie, et on note les sorties de l'onglet et les touches « Impr. écran ».

export const INTEGRITY_KINDS = ["paste", "copy", "away", "printScreen", "micOff"] as const; // micOff : micro refusé ou coupé pendant l'épreuve
export type IntegrityKind = (typeof INTEGRITY_KINDS)[number];
export type Integrity = Partial<Record<IntegrityKind, number>> & { last?: string };

export const integrityKind = z.enum(INTEGRITY_KINDS);
const MAX_COUNT = 10_000;

export const integrityTotal = (i: Integrity | null | undefined) => INTEGRITY_KINDS.reduce((n, k) => n + (i?.[k] ?? 0), 0);

// Copie en cours de l'élève seulement ; une copie rendue n'est plus modifiée.
export async function recordIntegrity(userId: string, attemptId: string, kind: IntegrityKind, now = new Date()): Promise<boolean> {
  const attempt = await db.mockAttempt.findFirst({ where: { id: attemptId, userId, submittedAt: null }, select: { integrity: true } });
  if (!attempt) return false;
  const prev = (attempt.integrity ?? {}) as Integrity;
  const next: Integrity = { ...prev, [kind]: Math.min(MAX_COUNT, (prev[kind] ?? 0) + 1), last: now.toISOString() };
  const { count } = await db.mockAttempt.updateMany({ where: { id: attemptId, submittedAt: null }, data: { integrity: next as Prisma.InputJsonValue } });
  return count === 1;
}

// Copies avec au moins un incident, les plus récentes d'abord.
export async function integrityReport(limit = 100) {
  const rows = await db.mockAttempt.findMany({
    where: { NOT: { integrity: { equals: Prisma.DbNull } } },
    orderBy: { startedAt: "desc" },
    take: limit,
    select: { id: true, startedAt: true, submittedAt: true, score: true, integrity: true, user: { select: { email: true, name: true } }, mockExam: { select: { titleFr: true } } },
  });
  return rows.map((r) => ({ ...r, integrity: (r.integrity ?? {}) as Integrity })).filter((r) => integrityTotal(r.integrity) > 0);
}
