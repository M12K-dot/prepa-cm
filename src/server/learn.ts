// Salle de classe adaptative : parcours personnalisé, cours interactif, réponses aux activités, fin de leçon.
// Tout est déterministe (src/lib/adaptive.ts) et repose sur la maîtrise existante (diagnostic, plan) : aucun nouveau diagnostic.
import type { Exercise, Prisma } from "@prisma/client";
import { z } from "zod";
import { ADAPTIVE_RULES, afterQuiz, buildPath, skillState, targetDifficulty, type PathStep, type Remedy, type SkillMastery, type SkillState } from "@/lib/adaptive";
import { db } from "@/lib/db";
import { daysBetween, gradeAnswer, updateMastery } from "@/lib/learning";
import { assertExerciseQuota, lockQuota } from "./billing";
import { asGradable, toCorrection, toPublic, type Correction, type Locale, type PublicExercise } from "./exercise-view";

const HOUR_MS = 3_600_000;
const QUIZ_MASTERY_GAP_MS = 20 * HOUR_MS; // une même question d'évaluation ne compte qu'une fois par jour pour la maîtrise
const ANGLOPHONE = /^(GCE_|FORM_|LOWER_6|HND)/;

// Langue du programme suivi (sous-système), distincte de la langue de l'interface.
export const programmeLocale = (examCode: string): Locale => (ANGLOPHONE.test(examCode) ? "en" : "fr");

async function studentContext(userId: string) {
  const profile = await db.studentProfile.findUnique({ where: { userId } });
  if (!profile?.targetExam) return null;
  return { examCode: profile.targetExam, examDate: profile.examDate, locale: programmeLocale(profile.targetExam) };
}

const publishedLessons = (examCode: string, locale: Locale): Prisma.LessonWhereInput => ({ status: "PUBLISHED", locale, topic: { examCodes: { has: examCode } } });

export interface PathStepView extends PathStep {
  topicName: string;
  forTopicName?: string;
  lesson: { slug: string; title: string; durationMin: number } | null;
}
export interface SkillView {
  code: string;
  name: string;
  subjectCode: string;
  subjectName: string;
  state: SkillState;
  score: number | null;
  hasLessons: boolean;
}
export interface LearningPath {
  examCode: string;
  daysToExam: number | null;
  steps: PathStepView[];
  skills: SkillView[];
  lessonsAvailable: number;
}

export async function learningPath(userId: string, uiLocale: Locale, now = new Date()): Promise<LearningPath | null> {
  const ctx = await studentContext(userId);
  if (!ctx) return null;
  const [topics, masteries, progress] = await Promise.all([
    db.topic.findMany({
      where: { examCodes: { has: ctx.examCode } },
      select: { id: true, code: true, subjectCode: true, nameFr: true, nameEn: true, weight: true, prereqCodes: true, subject: { select: { nameFr: true, nameEn: true } },
        lessons: { where: publishedLessons(ctx.examCode, ctx.locale), select: { id: true, slug: true, title: true, order: true, durationMin: true }, orderBy: { order: "asc" } } },
    }),
    db.mastery.findMany({ where: { userId }, include: { topic: { select: { code: true } } } }),
    db.lessonProgress.findMany({ where: { userId, completedAt: { not: null } }, select: { lessonId: true } }),
  ]);
  const done = new Set(progress.map((p) => p.lessonId));
  const mastery = new Map<string, SkillMastery>(masteries.map((m) => [m.topic.code, m]));
  const daysToExam = ctx.examDate ? Math.max(0, daysBetween(now, ctx.examDate)) : null;
  const steps = buildPath(
    topics.map((t) => ({ code: t.code, weight: t.weight, prereqCodes: t.prereqCodes, lessons: t.lessons.map((l) => ({ id: l.id, order: l.order, completed: done.has(l.id) })) })),
    mastery, now, daysToExam,
  );
  const byCode = new Map(topics.map((t) => [t.code, t]));
  const name = (code: string) => { const t = byCode.get(code); return t ? (uiLocale === "en" ? t.nameEn : t.nameFr) : code; };
  const lessonById = new Map(topics.flatMap((t) => t.lessons.map((l) => [l.id, l] as const)));
  return {
    examCode: ctx.examCode,
    daysToExam,
    lessonsAvailable: lessonById.size,
    steps: steps.map((s) => {
      const l = s.lessonId ? lessonById.get(s.lessonId) : undefined;
      return { ...s, topicName: name(s.topicCode), ...(s.forTopic ? { forTopicName: name(s.forTopic) } : {}), lesson: l ? { slug: l.slug, title: l.title, durationMin: l.durationMin } : null };
    }),
    skills: topics
      .map((t) => ({ code: t.code, name: name(t.code), subjectCode: t.subjectCode, subjectName: uiLocale === "en" ? t.subject.nameEn : t.subject.nameFr, state: skillState(mastery.get(t.code), now), score: mastery.get(t.code)?.score ?? null, hasLessons: t.lessons.length > 0 }))
      .sort((a, b) => a.subjectCode.localeCompare(b.subjectCode) || a.name.localeCompare(b.name)),
  };
}

// ───── Cours ─────

type StoredBlock = { type: string; [k: string]: unknown };
export type QuizItem = PublicExercise & { hint: string | null };
export type ViewBlock =
  | StoredBlock
  | { type: "activity"; role: string; hint: string; exercise: PublicExercise }
  | { type: "quiz"; exercises: QuizItem[] };

export interface LessonView {
  id: string;
  slug: string;
  title: string;
  chapter: string;
  level: string;
  status: string;
  durationMin: number;
  topicCode: string;
  topicName: string;
  objectives: string[];
  competences: string[];
  prerequisites: { code: string; name: string; state: SkillState }[];
  blocks: ViewBlock[];
  sources: { title: string; author: string; type: string }[];
  syllabus: { code: string; text: string; official: boolean }[];
  progress: { lastBlock: number; completed: boolean; quizScore: number | null; favorite: boolean; notes: string; highlights: { block: number; text: string }[] };
}

export async function lessonView(userId: string, slug: string, uiLocale: Locale, opts: { preview?: boolean } = {}, now = new Date()): Promise<LessonView | null> {
  const lesson = await db.lesson.findUnique({ where: { slug }, include: { topic: true, activities: true } });
  if (!lesson || (!opts.preview && lesson.status !== "PUBLISHED")) return null;
  const exById = new Map(lesson.activities.map((e) => [e.id, e]));
  const lang = lesson.locale as Locale;
  const pub = (id: string) => { const e = exById.get(id); return e ? toPublic(e, lang) : null; };
  const blocks = (lesson.blocks as StoredBlock[]).flatMap((b): ViewBlock[] => {
    if (b.type === "activity") { const exercise = pub(b.exerciseId as string); return exercise ? [{ type: "activity", role: b.role as string, hint: b.hint as string, exercise }] : []; }
    if (b.type === "quiz") return [{ type: "quiz", exercises: (b.exerciseIds as string[]).flatMap((id) => { const e = pub(id); return e ? [{ ...e, hint: exById.get(id)?.hint ?? null }] : []; }) }];
    return [b];
  });
  const [progress, prereqTopics, masteries, sources, syllabus] = await Promise.all([
    db.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId: lesson.id } } }),
    db.topic.findMany({ where: { code: { in: lesson.prerequisites } }, select: { code: true, nameFr: true, nameEn: true } }),
    db.mastery.findMany({ where: { userId, topic: { code: { in: lesson.prerequisites } } }, include: { topic: { select: { code: true } } } }),
    db.source.findMany({ where: { id: { in: lesson.sourceIds } }, select: { title: true, author: true, type: true } }),
    db.syllabusItem.findMany({ where: { code: { in: lesson.syllabusRefs } }, select: { code: true, text: true, official: true } }),
  ]);
  const mByCode = new Map(masteries.map((m) => [m.topic.code, m]));
  return {
    id: lesson.id, slug: lesson.slug, title: lesson.title, chapter: lesson.chapter, level: lesson.level, status: lesson.status, durationMin: lesson.durationMin,
    topicCode: lesson.topic.code, topicName: uiLocale === "en" ? lesson.topic.nameEn : lesson.topic.nameFr,
    objectives: lesson.objectives as string[], competences: lesson.competences as string[],
    prerequisites: prereqTopics.map((t) => ({ code: t.code, name: uiLocale === "en" ? t.nameEn : t.nameFr, state: skillState(mByCode.get(t.code), now) })),
    blocks, sources, syllabus,
    progress: {
      lastBlock: progress?.lastBlock ?? 0, completed: !!progress?.completedAt, quizScore: progress?.quizScore ?? null,
      favorite: progress?.favorite ?? false, notes: progress?.notes ?? "", highlights: (progress?.highlights as { block: number; text: string }[] | undefined) ?? [],
    },
  };
}

// ───── Réponses ─────

export const answerSchema = z.object({
  exerciseId: z.string().min(1).max(200),
  answer: z.string().max(500),
  clientId: z.string().uuid(),
  timeSpentSec: z.coerce.number().min(0).max(7200).default(0),
});
export type LessonAnswer = z.infer<typeof answerSchema>;

async function masteryAfter(tx: Prisma.TransactionClient, userId: string, topicId: string, isCorrect: boolean, now: Date) {
  const prev = await tx.mastery.findUnique({ where: { userId_topicId: { userId, topicId } } });
  const next = updateMastery(prev ?? { score: 0.15, reps: 0, ease: 2.5, intervalDays: 1, dueAt: now }, isCorrect, now);
  await tx.mastery.upsert({ where: { userId_topicId: { userId, topicId } }, update: next, create: { userId, topicId, ...next } });
}

const clampTime = (s: number) => Math.min(Math.max(0, Math.round(s)), 7200);

// Activité d'un cours publié. L'évaluation finale (rôle quiz) fait évoluer la maîtrise ; les autres activités servent à apprendre.
export async function answerLessonActivity(userId: string, input: LessonAnswer, now = new Date()): Promise<Correction> {
  const ex = await db.exercise.findUnique({ where: { id: input.exerciseId }, include: { lesson: { select: { status: true, locale: true } } } });
  if (!ex?.lesson || ex.lesson.status !== "PUBLISHED") throw new Error("exercise_not_found");
  const lang = ex.lesson.locale as Locale;
  const existing = await db.attempt.findUnique({ where: { clientId: input.clientId } });
  if (existing) {
    if (existing.userId !== userId || existing.exerciseId !== ex.id) throw new Error("exercise_not_found");
    return toCorrection(ex, lang, existing.answer, existing.isCorrect);
  }
  const isCorrect = gradeAnswer(asGradable(ex), input.answer);
  await db.$transaction(async (tx) => {
    const recent = ex.lessonRole === "quiz"
      ? await tx.attempt.count({ where: { userId, exerciseId: ex.id, context: "LESSON", answeredAt: { gte: new Date(now.getTime() - QUIZ_MASTERY_GAP_MS) } } })
      : 1;
    await tx.attempt.create({ data: { clientId: input.clientId, userId, exerciseId: ex.id, context: "LESSON", answer: input.answer, isCorrect, timeSpentSec: clampTime(input.timeSpentSec), answeredAt: now } });
    if (recent === 0) await masteryAfter(tx, userId, ex.topicId, isCorrect, now);
  });
  return toCorrection(ex, lang, input.answer, isCorrect);
}

export interface LessonOutcome {
  score: number;
  passed: boolean;
  remedies: Remedy[];
  difficulty: number;
  topicCode: string;
  prerequisites: { code: string; name: string; lessonSlug: string | null }[];
  next: PathStepView | null;
}

// Fin de leçon : note de l'évaluation (dernière réponse à chaque question), suite adaptée.
export async function finishLesson(userId: string, lessonId: string, uiLocale: Locale, now = new Date()): Promise<LessonOutcome> {
  const lesson = await db.lesson.findUnique({ where: { id: lessonId }, include: { topic: true, activities: { where: { lessonRole: "quiz" }, select: { id: true } } } });
  if (!lesson || lesson.status !== "PUBLISHED") throw new Error("lesson_not_found");
  const ids = lesson.activities.map((a) => a.id);
  const attempts = await db.attempt.findMany({ where: { userId, exerciseId: { in: ids }, context: "LESSON" }, orderBy: { answeredAt: "desc" }, select: { exerciseId: true, isCorrect: true } });
  const last = new Map<string, boolean>();
  for (const a of attempts) if (!last.has(a.exerciseId)) last.set(a.exerciseId, a.isCorrect);
  if (ids.length === 0 || ids.some((id) => !last.has(id))) throw new Error("quiz_incomplete");
  const score = [...last.values()].filter(Boolean).length / ids.length;

  const prereqCodes = lesson.topic.prereqCodes.length ? lesson.topic.prereqCodes : lesson.prerequisites;
  const masteries = await db.mastery.findMany({ where: { userId, topic: { code: { in: prereqCodes } } }, include: { topic: { select: { code: true } } } });
  const scoreOf = new Map(masteries.map((m) => [m.topic.code, m.score]));
  const weak = prereqCodes.filter((c) => (scoreOf.get(c) ?? 0) < ADAPTIVE_RULES.prereqReadyScore);
  const outcome = afterQuiz(score, weak);

  const prev = await db.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId } } });
  const best = Math.max(prev?.quizScore ?? 0, score);
  const completedAt = prev?.completedAt ?? (outcome.passed ? now : null);
  await db.lessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId } },
    update: { quizScore: best, completedAt },
    create: { userId, lessonId, quizScore: best, completedAt },
  });

  const weakTopics = await db.topic.findMany({
    where: { code: { in: weak } },
    select: { code: true, nameFr: true, nameEn: true, lessons: { where: { status: "PUBLISHED", locale: lesson.locale }, select: { slug: true }, orderBy: { order: "asc" }, take: 1 } },
  });
  const path = await learningPath(userId, uiLocale, now);
  return {
    score, ...outcome, difficulty: targetDifficulty(score), topicCode: lesson.topic.code,
    prerequisites: weakTopics.map((t) => ({ code: t.code, name: uiLocale === "en" ? t.nameEn : t.nameFr, lessonSlug: t.lessons[0]?.slug ?? null })),
    next: path?.steps.find((s) => s.lessonId && s.lessonId !== lessonId) ?? null,
  };
}

// ───── Suivi : reprise, notes, surlignages, favori ─────

export const progressSchema = z.object({
  lastBlock: z.number().int().min(0).max(200).optional(),
  favorite: z.boolean().optional(),
  notes: z.string().max(5000).optional(),
  highlights: z.array(z.object({ block: z.number().int().min(0).max(200), text: z.string().trim().min(1).max(300) })).max(50).optional(),
});
export type ProgressPatch = z.infer<typeof progressSchema>;

export async function saveLessonProgress(userId: string, lessonId: string, patch: ProgressPatch): Promise<void> {
  const lesson = await db.lesson.findUnique({ where: { id: lessonId }, select: { status: true } });
  if (!lesson || lesson.status !== "PUBLISHED") throw new Error("lesson_not_found");
  const prev = await db.lessonProgress.findUnique({ where: { userId_lessonId: { userId, lessonId } }, select: { lastBlock: true } });
  // La reprise ne recule jamais : relire un passage plus haut ne fait pas perdre sa place.
  const lastBlock = patch.lastBlock !== undefined && prev && patch.lastBlock < prev.lastBlock ? undefined : patch.lastBlock;
  const data = { ...patch, lastBlock };
  await db.lessonProgress.upsert({ where: { userId_lessonId: { userId, lessonId } }, update: data, create: { userId, lessonId, ...data } });
}

// ───── Exercices complémentaires (banque) : plus simples après un échec, plus difficiles après une réussite ─────

export async function extraExercises(userId: string, topicCode: string, difficulty: number, uiLocale: Locale, take = 3): Promise<PublicExercise[]> {
  const pool = await db.exercise.findMany({
    where: { topic: { code: topicCode }, lessonId: null, source: { not: "PAPER" }, kind: { not: "ESSAY" }, isDiagnostic: false },
    select: { id: true, difficulty: true },
  });
  const solved = new Set((await db.attempt.findMany({ where: { userId, isCorrect: true, exerciseId: { in: pool.map((p) => p.id) } }, select: { exerciseId: true } })).map((a) => a.exerciseId));
  const ids = pool
    .sort((a, b) => Number(solved.has(a.id)) - Number(solved.has(b.id)) || Math.abs(a.difficulty - difficulty) - Math.abs(b.difficulty - difficulty) || a.id.localeCompare(b.id))
    .slice(0, take).map((p) => p.id);
  const rows = await db.exercise.findMany({ where: { id: { in: ids } } });
  const byId = new Map(rows.map((r) => [r.id, r]));
  return ids.flatMap((id) => { const r = byId.get(id); return r ? [toPublic(r, uiLocale)] : []; });
}

// Réponse à un exercice de la banque (entraînement libre) : compte dans le quota et fait évoluer la maîtrise.
export async function answerPractice(userId: string, input: LessonAnswer, uiLocale: Locale, now = new Date()): Promise<Correction> {
  const ex: Exercise | null = await db.exercise.findUnique({ where: { id: input.exerciseId } });
  if (!ex || ex.lessonId || ex.source === "PAPER" || ex.kind === "ESSAY") throw new Error("exercise_not_found");
  const existing = await db.attempt.findUnique({ where: { clientId: input.clientId } });
  if (existing) {
    if (existing.userId !== userId || existing.exerciseId !== ex.id) throw new Error("exercise_not_found");
    return toCorrection(ex, uiLocale, existing.answer, existing.isCorrect);
  }
  const isCorrect = gradeAnswer(asGradable(ex), input.answer);
  await db.$transaction(async (tx) => {
    await lockQuota(tx, userId);
    await assertExerciseQuota(userId, now, tx);
    await tx.attempt.create({ data: { clientId: input.clientId, userId, exerciseId: ex.id, context: "PRACTICE", answer: input.answer, isCorrect, timeSpentSec: clampTime(input.timeSpentSec), answeredAt: now } });
    await masteryAfter(tx, userId, ex.topicId, isCorrect, now);
  });
  return toCorrection(ex, uiLocale, input.answer, isCorrect);
}
