import { db } from "@/lib/db";

// Catalogue public (pages indexables) : uniquement les leçons publiées, sans réponses ni activités.
export async function publicExams() {
  const [exams, lessons] = await Promise.all([
    db.exam.findMany({ orderBy: [{ sortOrder: "asc" }, { code: "asc" }], select: { code: true, nameFr: true, nameEn: true, track: true } }),
    db.lesson.findMany({ where: { status: "PUBLISHED" }, select: { topic: { select: { examCodes: true } } } }),
  ]);
  const count = new Map<string, number>();
  for (const l of lessons) for (const c of l.topic.examCodes) count.set(c, (count.get(c) ?? 0) + 1);
  return exams.map((e) => ({ ...e, lessons: count.get(e.code) ?? 0 })).filter((e) => e.lessons > 0);
}

export async function publicExam(code: string) {
  const exam = await db.exam.findUnique({ where: { code }, select: { code: true, nameFr: true, nameEn: true, track: true } });
  if (!exam) return null;
  const lessons = await db.lesson.findMany({
    where: { status: "PUBLISHED", topic: { examCodes: { has: code } } },
    orderBy: [{ topic: { subjectCode: "asc" } }, { chapter: "asc" }, { order: "asc" }],
    select: { slug: true, title: true, chapter: true, durationMin: true, topic: { select: { nameFr: true, nameEn: true, subject: { select: { code: true, nameFr: true, nameEn: true } } } } },
  });
  return { exam, lessons };
}

export async function publicLesson(slug: string) {
  const lesson = await db.lesson.findUnique({
    where: { slug },
    select: {
      slug: true, title: true, chapter: true, level: true, locale: true, status: true, durationMin: true, objectives: true, competences: true, blocks: true, updatedAt: true, publishedAt: true,
      topic: { select: { nameFr: true, nameEn: true, examCodes: true, subject: { select: { nameFr: true, nameEn: true } } } },
    },
  });
  if (!lesson || lesson.status !== "PUBLISHED") return null;
  const exams = await db.exam.findMany({ where: { code: { in: lesson.topic.examCodes } }, orderBy: { sortOrder: "asc" }, select: { code: true, nameFr: true, nameEn: true } });
  return { ...lesson, exams };
}

export async function sitemapEntries() {
  const [exams, lessons] = await Promise.all([
    publicExams(),
    db.lesson.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
  ]);
  return { exams: exams.map((e) => e.code), lessons };
}

export const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

// Toutes les leçons publiées en une requête (llms.txt) : évite une requête par examen.
export function allPublishedLessons() {
  return db.lesson.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ topic: { subjectCode: "asc" } }, { chapter: "asc" }, { order: "asc" }],
    select: { slug: true, title: true, chapter: true, topic: { select: { examCodes: true, subject: { select: { nameFr: true } } } } },
  });
}
