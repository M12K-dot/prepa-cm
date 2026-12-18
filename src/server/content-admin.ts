// Circuit éditorial des cours (admin) : liste filtrée, édition, validation pédagogique, publication, couverture du programme.
import type { ContentStatus } from "@prisma/client";
import { z } from "zod";
import { db } from "@/lib/db";
import { CONTENT_STATUSES, lessonProblems, lessonSchema } from "@/lib/lesson-content";
import { ADMIN_HASH_PREFIX, lessonHash, readFullLesson, writeLesson } from "@/lib/lesson-store";

// Transitions permises : rien n'est publié sans être passé par la validation pédagogique.
export const TRANSITIONS: Record<ContentStatus, ContentStatus[]> = {
  DRAFT: ["TO_CHECK"],
  TO_CHECK: ["IN_REVIEW", "DRAFT"],
  IN_REVIEW: ["VALIDATED", "TO_CHECK"],
  VALIDATED: ["PUBLISHED", "IN_REVIEW"],
  PUBLISHED: ["NEEDS_UPDATE"],
  NEEDS_UPDATE: ["TO_CHECK", "PUBLISHED"],
};

export const lessonFilterSchema = z.object({
  status: z.enum(CONTENT_STATUSES).optional(),
  exam: z.string().regex(/^[A-Z0-9_]{2,30}$/).optional(),
  subject: z.string().regex(/^[A-Z0-9_]{2,20}$/).optional(),
});

export async function listLessons(filter: z.infer<typeof lessonFilterSchema>) {
  const [lessons, byStatus] = await Promise.all([
    db.lesson.findMany({
      where: { status: filter.status, ...(filter.exam ? { examCodes: { has: filter.exam } } : {}), ...(filter.subject ? { topic: { subjectCode: filter.subject } } : {}) },
      select: { id: true, slug: true, title: true, status: true, level: true, locale: true, examCodes: true, updatedAt: true, reviewNote: true, contentHash: true, topic: { select: { code: true, subjectCode: true, nameFr: true } }, _count: { select: { activities: true } } },
      orderBy: [{ updatedAt: "desc" }],
      take: 300,
    }),
    db.lesson.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  return { lessons, byStatus: Object.fromEntries(byStatus.map((g) => [g.status, g._count._all])) as Partial<Record<ContentStatus, number>> };
}

export const transitionSchema = z.object({ lessonId: z.string().min(1).max(64), to: z.enum(CONTENT_STATUSES), note: z.string().trim().max(1000).optional() });

export async function transitionLesson(adminId: string, input: z.infer<typeof transitionSchema>) {
  const l = await db.lesson.findUnique({ where: { id: input.lessonId }, select: { status: true } });
  if (!l) throw new Error("lesson_not_found");
  if (!TRANSITIONS[l.status].includes(input.to)) throw new Error("transition_refused");
  await db.$transaction([
    db.lesson.update({
      where: { id: input.lessonId },
      data: { status: input.to, reviewNote: input.note || null, ...(input.to === "PUBLISHED" ? { publishedAt: new Date() } : {}) },
    }),
    db.auditLog.create({ data: { actorId: adminId, action: "lesson_status", target: input.lessonId, meta: { from: l.status, to: input.to, ...(input.note ? { note: input.note } : {}) } } }),
  ]);
}

// Publication en masse des leçons du filtre, après relecture par l'admin (une trace par leçon). Renvoie le nombre publié.
const BULK_FROM: ContentStatus[] = ["TO_CHECK", "IN_REVIEW", "VALIDATED", "NEEDS_UPDATE"];
export async function publishFiltered(adminId: string, filter: z.infer<typeof lessonFilterSchema>, now = new Date()): Promise<number> {
  const lessons = await db.lesson.findMany({
    where: { status: filter.status && BULK_FROM.includes(filter.status) ? filter.status : { in: BULK_FROM }, ...(filter.exam ? { examCodes: { has: filter.exam } } : {}), ...(filter.subject ? { topic: { subjectCode: filter.subject } } : {}) },
    select: { id: true, status: true },
  });
  if (!lessons.length) return 0;
  await db.$transaction([
    db.lesson.updateMany({ where: { id: { in: lessons.map((l) => l.id) } }, data: { status: "PUBLISHED", publishedAt: now, reviewNote: null } }),
    db.auditLog.createMany({ data: lessons.map((l) => ({ actorId: adminId, action: "lesson_status", target: l.id, meta: { from: l.status, to: "PUBLISHED", bulk: true } })) }),
  ]);
  return lessons.length;
}

export const editorLesson =(lessonId: string) => readFullLesson(db, lessonId);

// Enregistrement depuis l'éditeur : mêmes contrôles que pour les fichiers ; la leçon repasse « à vérifier ».
export async function saveEditedLesson(adminId: string, lessonId: string, json: string): Promise<{ errors: string[] }> {
  let raw: unknown;
  try { raw = JSON.parse(json); } catch { return { errors: ["JSON invalide"] }; }
  const parsed = lessonSchema.safeParse(raw);
  if (!parsed.success) return { errors: parsed.error.issues.slice(0, 20).map((i) => `${i.path.join(".")} : ${i.message}`) };
  const lesson = parsed.data;
  const problems = lessonProblems(lesson);
  if (problems.length) return { errors: problems };
  const current = await db.lesson.findUnique({ where: { id: lessonId }, select: { slug: true } });
  if (!current) return { errors: ["Leçon introuvable"] };
  if (current.slug !== lesson.slug) return { errors: ["Le slug ne peut pas changer"] };
  const [topic, sources, syllabus] = await Promise.all([
    db.topic.findUnique({ where: { code: lesson.topicCode }, select: { id: true } }),
    db.source.count({ where: { id: { in: lesson.sources } } }),
    db.syllabusItem.count({ where: { code: { in: lesson.syllabusRefs } } }),
  ]);
  const errors = [
    ...(!topic ? [`Notion inconnue : ${lesson.topicCode}`] : []),
    ...(sources !== new Set(lesson.sources).size ? ["Une source citée n'existe pas"] : []),
    ...(syllabus !== new Set(lesson.syllabusRefs).size ? ["Un élément de programme cité n'existe pas"] : []),
  ];
  if (errors.length || !topic) return { errors };
  await writeLesson(db, lesson, topic.id, "TO_CHECK", `${ADMIN_HASH_PREFIX}${lessonHash(lesson)}`, { publishedAt: null });
  await db.auditLog.create({ data: { actorId: adminId, action: "lesson_edited", target: lessonId } });
  return { errors: [] };
}

export interface CoverageRow {
  exam: string;
  subject: string;
  items: number;
  published: number;
  inPipeline: number; // couverts par un cours non encore publié
  needsUpdate: number;
  missing: { code: string; text: string }[];
}

// Couverture : chaque élément du programme est-il traité par un cours publié ?
export async function coverage(): Promise<CoverageRow[]> {
  const [items, lessons] = await Promise.all([
    db.syllabusItem.findMany({ select: { code: true, text: true, examCodes: true, subjectCode: true }, orderBy: { code: "asc" } }),
    db.lesson.findMany({ select: { status: true, syllabusRefs: true } }),
  ]);
  const best = new Map<string, ContentStatus[]>();
  for (const l of lessons) for (const ref of l.syllabusRefs) best.set(ref, [...(best.get(ref) ?? []), l.status]);
  const rows = new Map<string, CoverageRow>();
  for (const it of items) for (const exam of it.examCodes) {
    const key = `${exam}|${it.subjectCode}`;
    const row = rows.get(key) ?? { exam, subject: it.subjectCode, items: 0, published: 0, inPipeline: 0, needsUpdate: 0, missing: [] };
    const st = best.get(it.code) ?? [];
    row.items++;
    if (st.includes("PUBLISHED")) row.published++;
    else if (st.includes("NEEDS_UPDATE")) row.needsUpdate++;
    else if (st.length) row.inPipeline++;
    else row.missing.push({ code: it.code, text: it.text });
    rows.set(key, row);
  }
  return [...rows.values()].sort((a, b) => a.exam.localeCompare(b.exam) || a.subject.localeCompare(b.subject));
}

// Couverture du référentiel : notions de chaque examen qui ont au moins un cours publié.
export async function topicCoverage(): Promise<{ exam: string; topics: number; withLesson: number }[]> {
  const topics = await db.topic.findMany({ select: { examCodes: true, lessons: { where: { status: "PUBLISHED" }, select: { id: true }, take: 1 } } });
  const rows = new Map<string, { exam: string; topics: number; withLesson: number }>();
  for (const t of topics) for (const exam of t.examCodes) {
    const row = rows.get(exam) ?? { exam, topics: 0, withLesson: 0 };
    row.topics++;
    if (t.lessons.length) row.withLesson++;
    rows.set(exam, row);
  }
  return [...rows.values()].sort((a, b) => a.exam.localeCompare(b.exam));
}