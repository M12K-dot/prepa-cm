// Écriture d'une leçon en base, partagée par le chargement des fichiers (prisma/seed/lessons.mts) et l'éditeur admin.
// Les blocs gardés en base n'ont pas les réponses : chaque activité devient une ligne Exercise (même correcteur que la banque).
import { createHash } from "node:crypto";
import { Prisma, type ContentStatus, type PrismaClient } from "@prisma/client";
import { activitiesOf, type Activity, type Block, type Lesson } from "./lesson-content.ts";

export const lessonExerciseId = (slug: string, activityId: string) => `L:${slug}:${activityId}`;
export const lessonHash = (lesson: Lesson) => createHash("sha256").update(JSON.stringify(lesson)).digest("hex");
// Leçon modifiée dans l'éditeur admin : le chargement des fichiers ne l'écrase plus.
export const ADMIN_HASH_PREFIX = "admin:";

function exerciseRow(lesson: Lesson, lessonId: string, topicId: string, a: Activity, role: string) {
  const isTf = a.kind === "TRUE_FALSE";
  const answer = isTf ? (a.answer === "v" ? "true" : "false") : a.answer;
  const choices = isTf || !a.choices ? null : a.choices.map((c) => ({ id: c.id, label: c.label, ...(c.whyWrong ? { whyWrongFr: c.whyWrong, whyWrongEn: c.whyWrong } : {}) }));
  return {
    id: lessonExerciseId(lesson.slug, a.id),
    topicId, lessonId, lessonRole: role,
    kind: a.kind, source: "ORIGINAL" as const, difficulty: a.difficulty,
    promptFr: a.prompt, promptEn: a.prompt,
    choices: choices ?? Prisma.DbNull,
    answer, tolerance: a.tolerance ?? null,
    data: a.data ? (a.data as Prisma.InputJsonValue) : Prisma.DbNull,
    stepsFr: a.steps, stepsEn: a.steps, hint: a.hint,
  };
}

function storedBlocks(lesson: Lesson): unknown[] {
  return lesson.blocks.map((b: Block) => {
    if (b.type === "activity") return { type: "activity", role: b.role, exerciseId: lessonExerciseId(lesson.slug, b.activity.id), hint: b.activity.hint };
    if (b.type === "quiz") return { type: "quiz", exerciseIds: b.activities.map((a) => lessonExerciseId(lesson.slug, a.id)) };
    return b;
  });
}

export async function writeLesson(db: PrismaClient, lesson: Lesson, topicId: string, status: ContentStatus, contentHash: string, extra: { publishedAt?: Date | null } = {}) {
  const data = {
    topicId, locale: lesson.locale, title: lesson.title, chapter: lesson.chapter, order: lesson.order, level: lesson.level,
    series: lesson.series, examCodes: lesson.exams, status, durationMin: lesson.durationMin,
    objectives: lesson.objectives, competences: lesson.competences, prerequisites: lesson.prerequisites,
    syllabusRefs: lesson.syllabusRefs, sourceIds: lesson.sources, blocks: storedBlocks(lesson) as Prisma.InputJsonValue, contentHash, ...extra,
  };
  const row = await db.lesson.upsert({ where: { slug: lesson.slug }, update: data, create: { slug: lesson.slug, ...data } });
  const acts = activitiesOf(lesson).map(({ activity, role }) => exerciseRow(lesson, row.id, topicId, activity, role));
  await db.$transaction([
    db.exercise.deleteMany({ where: { lessonId: row.id, id: { notIn: acts.map((a) => a.id) } } }),
    ...acts.map((a) => db.exercise.upsert({ where: { id: a.id }, update: a, create: a })),
  ]);
  return row;
}

type ChoiceRow = { id: string; label: string; whyWrongFr?: string };

// Leçon complète (réponses comprises) reconstruite depuis la base, pour l'éditeur admin.
export async function readFullLesson(db: PrismaClient, lessonId: string): Promise<Lesson | null> {
  const l = await db.lesson.findUnique({ where: { id: lessonId }, include: { topic: { select: { code: true, subjectCode: true } }, activities: true } });
  if (!l) return null;
  const byId = new Map(l.activities.map((e) => [e.id, e]));
  const activity = (id: string): Activity | null => {
    const e = byId.get(id);
    if (!e) return null;
    const isTf = e.kind === "TRUE_FALSE";
    return {
      id: id.slice(id.lastIndexOf(":") + 1), kind: e.kind as Activity["kind"], difficulty: e.difficulty, prompt: e.promptFr,
      ...(e.choices ? { choices: (e.choices as ChoiceRow[]).map((c) => ({ id: c.id, label: c.label, ...(c.whyWrongFr ? { whyWrong: c.whyWrongFr } : {}) })) } : {}),
      answer: isTf ? (e.answer === "true" ? "v" : "f") : e.answer,
      ...(e.tolerance !== null ? { tolerance: e.tolerance } : {}),
      ...(e.data ? { data: e.data as Activity["data"] } : {}),
      hint: e.hint ?? "", steps: e.stepsFr,
    } as Activity;
  };
  const blocks = (l.blocks as { type: string; [k: string]: unknown }[]).flatMap((b) => {
    if (b.type === "activity") { const a = activity(b.exerciseId as string); return a ? [{ type: "activity", role: b.role, activity: a }] : []; }
    if (b.type === "quiz") return [{ type: "quiz", activities: (b.exerciseIds as string[]).flatMap((id) => { const a = activity(id); return a ? [a] : []; }) }];
    return [b];
  });
  return {
    slug: l.slug, locale: l.locale, topicCode: l.topic.code, title: l.title, subject: l.topic.subjectCode, exams: l.examCodes, level: l.level, series: l.series,
    chapter: l.chapter, order: l.order, status: l.status, durationMin: l.durationMin, objectives: l.objectives, competences: l.competences,
    prerequisites: l.prerequisites, syllabusRefs: l.syllabusRefs, sources: l.sourceIds, blocks,
  } as unknown as Lesson;
}
