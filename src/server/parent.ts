import { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { SKILL_STATES, skillState, type SkillState } from "@/lib/adaptive";
import { daysBetween, dayInDouala } from "@/lib/learning";
import { enforceRateLimit } from "@/lib/rate-limit";
import { currentPlan } from "./billing";
import { masteryMap, type TopicStatus } from "./diagnostic";
import type { Locale } from "./exercise-view";
import { planOverview, type PlanOverview } from "./plan";
import { randomCode } from "./profile";

const WEEK_MS = 7 * 86_400_000;
const ONLINE_MS = 5 * 60_000; // « en ligne » = vu il y a moins de 5 minutes

export const isOnline = (d: Date | null | undefined, now = new Date()): boolean => !!d && now.getTime() - d.getTime() < ONLINE_MS;

export class InvalidParentCode extends Error {
  constructor() {
    super("invalid_code");
  }
}

// Le parent saisit le code affiché dans « Mon compte » de l'élève. Limité contre le balayage de codes.
export async function linkChild(parentId: string, rawCode: string): Promise<{ childId: string }> {
  await enforceRateLimit(`parent:link:${parentId}`, 10, 3600);
  const code = rawCode.trim().toUpperCase();
  const profile = /^[A-Z0-9]{6,12}$/.test(code) ? await db.studentProfile.findUnique({ where: { parentCode: code }, select: { userId: true } }) : null;
  if (!profile || profile.userId === parentId) throw new InvalidParentCode();
  try {
    await db.parentLink.create({ data: { parentId, childId: profile.userId } });
    await db.auditLog.create({ data: { actorId: parentId, action: "parent_linked", target: profile.userId } });
  } catch (e) {
    if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e; // déjà lié
  }
  return { childId: profile.userId };
}

// Côté élève : qui me suit, retrait d'un parent, nouveau code (l'ancien cesse de marcher, les liens existants restent).
export function parentsOf(childId: string) {
  return db.parentLink.findMany({
    where: { childId, parent: { deletedAt: null } },
    select: { createdAt: true, parent: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: "asc" },
  });
}

export async function unlinkParent(childId: string, parentId: string): Promise<boolean> {
  const { count } = await db.parentLink.deleteMany({ where: { childId, parentId } });
  if (count) await db.auditLog.create({ data: { actorId: childId, action: "parent_unlinked", target: parentId } });
  return count > 0;
}

export async function regenerateParentCode(childId: string): Promise<string> {
  for (let i = 0; i < 5; i++) {
    const parentCode = randomCode(8);
    try {
      await db.studentProfile.update({ where: { userId: childId }, data: { parentCode } });
      await db.auditLog.create({ data: { actorId: childId, action: "parent_code_regenerated" } });
      return parentCode;
    } catch (e) {
      if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e; // collision : nouveau tirage
    }
  }
  throw new Error("code_exhausted");
}

export function childrenOf(parentId: string) {
  return db.parentLink.findMany({
    where: { parentId, child: { deletedAt: null } },
    select: { child: { select: { id: true, name: true, lastSeenAt: true, profile: { select: { targetExam: true, className: true, city: true } } } } },
    orderBy: { createdAt: "asc" },
  });
}

export type ParentAdvice =
  | { key: "inactive"; days: number }
  | { key: "neverActive" }
  | { key: "lowAccuracy"; pct: number }
  | { key: "lateReviews"; n: number }
  | { key: "noPlan" }
  | { key: "examSoon"; days: number }
  | { key: "fewLessons" }
  | { key: "steady" };

export interface ChildReport {
  name: string;
  targetExam: string | null;
  daysToExam: number | null;
  lastActiveAt: Date | null;
  onlineAt: Date | null; // dernière présence en ligne (navigation), pour le voyant « en ligne »
  inactiveDays: number | null; // jours sans aucune réponse (null : jamais actif)
  week: { answered: number; correct: number; activeDays: number; minutes: number };
  trend: { weekStart: Date; answered: number; correct: number; minutes: number }[]; // 8 semaines, de la plus ancienne à la plus récente
  plan: PlanOverview | null;
  detailed: boolean; // formule de l'élève avec tableau de bord parent (Premium)
  topics: TopicStatus[];
  mocks: { title: string; score: number; at: Date }[];
  skills: Record<SkillState, number>;
  mastered: string[];
  lateReviews: number; // notions dont la révision programmée est dépassée
  dueCards: number;
  lessons: { completed: number; inProgress: number; recent: { title: string; completedAt: Date | null; quizScore: number | null; updatedAt: Date }[] };
  advice: ParentAdvice[];
}

const TREND_WEEKS = 8;
const INACTIVE_ALERT_DAYS = 3;
const LOW_ACCURACY = 0.5;

// Conseils au parent, calculés à partir des chiffres (aucune IA) : du plus urgent au plus général.
export function parentAdvice(r: Pick<ChildReport, "inactiveDays" | "week" | "lateReviews" | "plan" | "daysToExam" | "lessons">): ParentAdvice[] {
  const out: ParentAdvice[] = [];
  if (r.inactiveDays === null) out.push({ key: "neverActive" });
  else if (r.inactiveDays >= INACTIVE_ALERT_DAYS) out.push({ key: "inactive", days: r.inactiveDays });
  if (r.week.answered >= 10 && r.week.correct / r.week.answered < LOW_ACCURACY) out.push({ key: "lowAccuracy", pct: Math.round((r.week.correct / r.week.answered) * 100) });
  if (r.lateReviews > 0) out.push({ key: "lateReviews", n: r.lateReviews });
  if (!r.plan) out.push({ key: "noPlan" });
  if (r.daysToExam !== null && r.daysToExam <= 30) out.push({ key: "examSoon", days: r.daysToExam });
  if (r.lessons.completed === 0 && r.lessons.inProgress === 0) out.push({ key: "fewLessons" });
  if (out.length === 0) out.push({ key: "steady" });
  return out;
}

// null si l'enfant n'est pas lié à ce parent : on ne révèle pas l'existence du compte.
export async function childReport(parentId: string, childId: string, locale: Locale, now = new Date()): Promise<ChildReport | null> {
  const link = await db.parentLink.findUnique({
    where: { parentId_childId: { parentId, childId } },
    select: { child: { select: { name: true, deletedAt: true, lastSeenAt: true, profile: { select: { targetExam: true, examDate: true } } } } },
  });
  if (!link || link.child.deletedAt) return null;
  const since = new Date(now.getTime() - WEEK_MS);
  const trendStart = new Date(now.getTime() - TREND_WEEKS * WEEK_MS);
  const [attempts, last, plan, { plan: sub }, masteries, progress, dueCards] = await Promise.all([
    db.attempt.findMany({ where: { userId: childId, answeredAt: { gte: trendStart, lte: now } }, select: { isCorrect: true, timeSpentSec: true, answeredAt: true } }),
    db.attempt.findFirst({ where: { userId: childId }, orderBy: { answeredAt: "desc" }, select: { answeredAt: true } }),
    planOverview(childId, locale, now),
    currentPlan(childId, now),
    db.mastery.findMany({ where: { userId: childId }, select: { score: true, reps: true, dueAt: true, topic: { select: { nameFr: true, nameEn: true } } } }),
    db.lessonProgress.findMany({ where: { userId: childId }, select: { completedAt: true, quizScore: true, updatedAt: true, lesson: { select: { title: true } } }, orderBy: { updatedAt: "desc" } }),
    db.cardReview.count({ where: { userId: childId, dueAt: { lte: now } } }),
  ]);
  const detailed = sub.parentDashboard;
  const [topics, mocks] = detailed
    ? await Promise.all([
        masteryMap(childId, locale),
        db.mockAttempt.findMany({ where: { userId: childId, score: { not: null } }, include: { mockExam: true }, orderBy: { submittedAt: "desc" }, take: 5 }),
      ])
    : [[], []];
  const examDate = link.child.profile?.examDate;
  const week = attempts.filter((a) => a.answeredAt >= since);
  const trend = Array.from({ length: TREND_WEEKS }, (_, i) => ({ weekStart: new Date(trendStart.getTime() + i * WEEK_MS), answered: 0, correct: 0, minutes: 0 }));
  for (const a of attempts) {
    const w = trend[Math.min(TREND_WEEKS - 1, Math.floor((a.answeredAt.getTime() - trendStart.getTime()) / WEEK_MS))];
    w.answered++;
    if (a.isCorrect) w.correct++;
    w.minutes += a.timeSpentSec / 60;
  }
  const states = masteries.map((m) => ({ m, s: skillState(m, now) }));
  const skills = Object.fromEntries(SKILL_STATES.map((s) => [s, states.filter((x) => x.s === s).length])) as Record<SkillState, number>;
  // Notions de l'examen visé jamais travaillées : « non évaluées », comme sur la page Apprendre de l'élève.
  const targetExam = link.child.profile?.targetExam;
  if (targetExam) {
    const [examTopics, evaluated] = await Promise.all([
      db.topic.count({ where: { examCodes: { has: targetExam } } }),
      db.mastery.count({ where: { userId: childId, topic: { examCodes: { has: targetExam } } } }),
    ]);
    skills.NOT_EVALUATED += Math.max(0, examTopics - evaluated);
  }
  const lastActiveAt = last?.answeredAt ?? null;
  const base = {
    name: link.child.name ?? "",
    targetExam: link.child.profile?.targetExam ?? null,
    daysToExam: examDate ? Math.max(0, daysBetween(dayInDouala(now), examDate)) : null,
    lastActiveAt,
    onlineAt: link.child.lastSeenAt,
    inactiveDays: lastActiveAt ? Math.max(0, daysBetween(dayInDouala(lastActiveAt), dayInDouala(now))) : null,
    week: {
      answered: week.length,
      correct: week.filter((a) => a.isCorrect).length,
      activeDays: new Set(week.map((a) => dayInDouala(a.answeredAt).toISOString())).size,
      minutes: Math.round(week.reduce((s, a) => s + a.timeSpentSec, 0) / 60),
    },
    trend: trend.map((w) => ({ ...w, minutes: Math.round(w.minutes) })),
    plan,
    detailed,
    topics,
    mocks: mocks.map((m) => ({ title: locale === "en" ? m.mockExam.titleEn : m.mockExam.titleFr, score: m.score ?? 0, at: m.submittedAt ?? m.startedAt })),
    skills,
    mastered: states.filter((x) => x.s === "MASTERED" || x.s === "TO_REVIEW").map((x) => (locale === "en" ? x.m.topic.nameEn : x.m.topic.nameFr)).sort(),
    lateReviews: skills.TO_REVIEW,
    dueCards,
    lessons: {
      completed: progress.filter((p) => p.completedAt).length,
      inProgress: progress.filter((p) => !p.completedAt).length,
      recent: progress.slice(0, 6).map((p) => ({ title: p.lesson.title, completedAt: p.completedAt, quizScore: p.quizScore, updatedAt: p.updatedAt })),
    },
  };
  return { ...base, advice: parentAdvice(base) };
}