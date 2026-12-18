import { db } from "@/lib/db";
import { assertExerciseQuota, currentPlan, lockQuota } from "./billing";
import { addDays, buildPlan, dayInDouala, daysBetween, gradeAnswer, pickExercise, updateMastery } from "@/lib/learning";
import { asGradable, toCorrection, toPublic, type Correction, type Locale, type PublicExercise } from "./exercise-view";

export const PER_DAY = 3;

// Plan J-90 : remplace le plan actif. Les notions viennent de la carte de maîtrise (diagnostic).
export async function generatePlan(userId: string, now = new Date()) {
  const profile = await db.studentProfile.findUnique({ where: { userId } });
  if (!profile?.examDate || !profile.targetExam) throw new Error("no_exam_date");
  const masteries = await db.mastery.findMany({ where: { userId, topic: { examCodes: { has: profile.targetExam } } }, include: { topic: true } });
  if (masteries.length === 0) throw new Error("no_diagnostic");

  const start = dayInDouala(now);
  const examDay = dayInDouala(profile.examDate);
  const slots = buildPlan(masteries.map((m) => ({ id: m.topicId, weight: m.topic.weight, score: m.score })), start, examDay, PER_DAY);

  return db.$transaction(async (tx) => {
    await tx.studyPlan.updateMany({ where: { userId, active: true }, data: { active: false } });
    const plan = await tx.studyPlan.create({ data: { userId, startDate: start, examDate: examDay, perDay: PER_DAY } });
    await tx.planTask.createMany({ data: slots.map((s) => ({ planId: plan.id, day: s.day, topicId: s.topicId })) });
    return plan;
  });
}

const EXTRA_PER_DAY = 2;
const RECENT_DAYS = 7;

// Notions ratées dans une épreuve : ajoutées au plan actif dès demain (2 de plus par jour au plus),
// sauf celles déjà prévues dans la semaine. Renvoie le nombre de notions ajoutées (0 sans plan actif).
export async function addTopicsToPlan(userId: string, topicIds: string[], now = new Date()): Promise<number> {
  const plan = await db.studyPlan.findFirst({ where: { userId, active: true } });
  if (!plan || topicIds.length === 0) return 0;
  const tomorrow = addDays(dayInDouala(now), 1);
  const planned = await db.planTask.findMany({ where: { planId: plan.id, topicId: { in: topicIds }, status: "TODO", day: { gte: tomorrow, lte: addDays(tomorrow, RECENT_DAYS) } }, select: { topicId: true } });
  const skip = new Set(planned.map((p) => p.topicId));
  const fresh = [...new Set(topicIds)].filter((id) => !skip.has(id));
  const days = fresh.map((topicId, i) => ({ planId: plan.id, topicId, day: addDays(tomorrow, Math.floor(i / EXTRA_PER_DAY)) })).filter((t) => t.day <= plan.examDate);
  if (days.length) await db.planTask.createMany({ data: days });
  return days.length;
}

// Formule sans plafond d'exercices (Premium) : l'élève demande d'autres exercices ce soir, sur ses notions les plus faibles
// pas encore prévues aujourd'hui. Renvoie le nombre ajouté (0 si la formule a un plafond ou s'il ne reste rien).
export async function addTonightTasks(userId: string, now = new Date()): Promise<number> {
  const [{ plan: sub }, plan, profile] = await Promise.all([
    currentPlan(userId, now),
    db.studyPlan.findFirst({ where: { userId, active: true } }),
    db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } }),
  ]);
  if (sub.dailyExerciseCap != null || !plan || !profile?.targetExam) return 0;
  const today = dayInDouala(now);
  const planned = await db.planTask.findMany({ where: { planId: plan.id, day: today }, select: { topicId: true } });
  const weakest = await db.mastery.findMany({
    where: { userId, topicId: { notIn: planned.map((p) => p.topicId) }, topic: { examCodes: { has: profile.targetExam } } },
    orderBy: { score: "asc" }, take: PER_DAY, select: { topicId: true },
  });
  if (weakest.length) await db.planTask.createMany({ data: weakest.map((m) => ({ planId: plan.id, topicId: m.topicId, day: today })) });
  return weakest.length;
}

const MIXED_COUNT = 4;

// Entraînement mélangé (pratique entrelacée) : une notion faible par matière, matières alternées,
// pour apprendre à reconnaître le type d'exercice. Toutes formules ; le quota d'exercices s'applique à la réponse.
export function interleave<T extends { subject: string }>(items: T[], n: number): T[] {
  const bySubject = new Map<string, T[]>();
  for (const it of items) bySubject.set(it.subject, [...(bySubject.get(it.subject) ?? []), it]);
  const queues = [...bySubject.values()];
  const out: T[] = [];
  for (let round = 0; out.length < n && queues.some((q) => q.length > round); round++) {
    for (const q of queues) if (q[round] && out.length < n) out.push(q[round]);
  }
  return out;
}

export async function addMixedTasks(userId: string, now = new Date()): Promise<number> {
  const [plan, profile] = await Promise.all([
    db.studyPlan.findFirst({ where: { userId, active: true } }),
    db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } }),
  ]);
  if (!plan || !profile?.targetExam) return 0;
  const today = dayInDouala(now);
  const planned = await db.planTask.findMany({ where: { planId: plan.id, day: today }, select: { topicId: true } });
  const weak = await db.mastery.findMany({
    where: { userId, topicId: { notIn: planned.map((p) => p.topicId) }, topic: { examCodes: { has: profile.targetExam } } },
    orderBy: { score: "asc" }, select: { topicId: true, topic: { select: { subjectCode: true } } },
  });
  const picked = interleave(weak.map((m) => ({ topicId: m.topicId, subject: m.topic.subjectCode })), MIXED_COUNT);
  if (picked.length) await db.planTask.createMany({ data: picked.map((m) => ({ planId: plan.id, topicId: m.topicId, day: today })) });
  return picked.length;
}

export interface TonightTask {
  taskId: string;
  topicName: string;
  status: "TODO" | "DONE" | "SKIPPED";
  exercise: PublicExercise | null;
}

// Les 3 exercices du soir. L'exercice précis est choisi au moment où on l'ouvre, selon la maîtrise du jour.
export async function getTonight(userId: string, locale: Locale, now = new Date()): Promise<TonightTask[]> {
  const plan = await db.studyPlan.findFirst({ where: { userId, active: true } });
  if (!plan) return [];
  const tasks = await db.planTask.findMany({ where: { planId: plan.id, day: dayInDouala(now) }, include: { topic: true, exercise: true }, orderBy: { id: "asc" } });
  const out: TonightTask[] = [];
  for (const t of tasks) {
    let exercise = t.exercise;
    if (!exercise) {
      const id = await chooseExercise(userId, t.topicId);
      if (id) exercise = (await db.planTask.update({ where: { id: t.id }, data: { exerciseId: id }, include: { exercise: true } })).exercise;
    }
    out.push({ taskId: t.id, topicName: locale === "en" ? t.topic.nameEn : t.topic.nameFr, status: t.status, exercise: exercise ? toPublic(exercise, locale) : null });
  }
  return out;
}

async function chooseExercise(userId: string, topicId: string): Promise<string | null> {
  const [exercises, mastery, attempts] = await Promise.all([
    db.exercise.findMany({ where: { topicId, isDiagnostic: false, kind: { not: "ESSAY" }, source: { not: "PAPER" }, lessonId: null }, select: { id: true, difficulty: true } }),
    db.mastery.findUnique({ where: { userId_topicId: { userId, topicId } } }),
    db.attempt.findMany({ where: { userId, exercise: { topicId } }, select: { exerciseId: true, isCorrect: true, answeredAt: true } }),
  ]);
  return pickExercise(
    exercises.map((e) => {
      const mine = attempts.filter((a) => a.exerciseId === e.id);
      return { id: e.id, difficulty: e.difficulty, solved: mine.some((a) => a.isCorrect), lastAttemptAt: mine.length ? new Date(Math.max(...mine.map((a) => a.answeredAt.getTime()))) : null };
    }),
    mastery?.score ?? 0.15,
  );
}

export interface AnswerInput {
  taskId: string;
  answer: string;
  timeSpentSec: number;
  clientId: string; // UUID du client : rejouer la même réponse (hors ligne) ne compte qu'une fois
  answeredAt?: Date;
}

export async function answerTask(userId: string, input: AnswerInput, locale: Locale, now = new Date()): Promise<Correction> {
  const task = await db.planTask.findFirst({ where: { id: input.taskId, plan: { userId } }, include: { exercise: true } });
  if (!task?.exercise) throw new Error("task_not_found");
  const ex = task.exercise;

  const existing = await db.attempt.findUnique({ where: { clientId: input.clientId } });
  if (existing) {
    if (existing.userId !== userId) throw new Error("task_not_found");
    return toCorrection(ex, locale, existing.answer, existing.isCorrect);
  }
  // Tâche déjà faite : une nouvelle réponse permettrait de deviner la solution par essais successifs.
  if (task.status === "DONE") throw new Error("task_done");

  const answer = input.answer.slice(0, 500);
  const isCorrect = gradeAnswer(asGradable(ex), answer);

  await db.$transaction(async (tx) => {
    await lockQuota(tx, userId);
    await assertExerciseQuota(userId, now, tx);
    // Garde atomique : deux envois simultanés de la même tâche ne passent pas tous les deux.
    const claimed = await tx.planTask.updateMany({ where: { id: task.id, status: { not: "DONE" } }, data: { status: "DONE" } });
    if (claimed.count === 0) throw new Error("task_done");
    const prev = await tx.mastery.findUnique({ where: { userId_topicId: { userId, topicId: ex.topicId } } });
    const next = updateMastery(prev ?? { score: 0.15, reps: 0, ease: 2.5, intervalDays: 1, dueAt: now }, isCorrect, now);
    await tx.attempt.create({
      data: { clientId: input.clientId, userId, exerciseId: ex.id, context: "PLAN", answer, isCorrect, timeSpentSec: Math.min(Math.max(0, Math.round(input.timeSpentSec)), 7200), answeredAt: input.answeredAt ?? now },
    });
    await tx.mastery.upsert({ where: { userId_topicId: { userId, topicId: ex.topicId } }, update: next, create: { userId, topicId: ex.topicId, ...next } });
  });
  return toCorrection(ex, locale, answer, isCorrect);
}

export interface PlanOverview {
  daysLeft: number;
  done: number;
  total: number;
  upcoming: { day: Date; topics: string[] }[];
}

export async function planOverview(userId: string, locale: Locale, now = new Date()): Promise<PlanOverview | null> {
  const plan = await db.studyPlan.findFirst({ where: { userId, active: true } });
  if (!plan) return null;
  const today = dayInDouala(now);
  const [done, total, next] = await Promise.all([
    db.planTask.count({ where: { planId: plan.id, status: "DONE" } }),
    db.planTask.count({ where: { planId: plan.id } }),
    db.planTask.findMany({ where: { planId: plan.id, day: { gt: today, lte: addDays(today, 7) } }, include: { topic: true }, orderBy: { day: "asc" } }),
  ]);
  const byDay = new Map<string, { day: Date; topics: string[] }>();
  for (const t of next) {
    const k = t.day.toISOString();
    if (!byDay.has(k)) byDay.set(k, { day: t.day, topics: [] });
    byDay.get(k)!.topics.push(locale === "en" ? t.topic.nameEn : t.topic.nameFr);
  }
  return { daysLeft: Math.max(0, daysBetween(today, plan.examDate)), done, total, upcoming: [...byDay.values()] };
}
