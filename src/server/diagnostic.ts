import { randomUUID } from "node:crypto";
import { db } from "@/lib/db";
import { classify, gradeAnswer, initialMastery, type Level } from "@/lib/learning";
import { asGradable, toCorrection, toPublic, type Correction, type Locale, type PublicExercise } from "./exercise-view";

export const DIAGNOSTIC_SIZE = 10;

// Questions de diagnostic de l'examen (sessions d'avant le diagnostic par matière, sans examCode).
async function examDiagnosticIds(examCode: string): Promise<string[]> {
  const rows = await db.exercise.findMany({ where: { isDiagnostic: true, topic: { examCodes: { has: examCode } } }, select: { id: true } });
  return rows.map((r) => r.id);
}

const diagnosticTopics = (examCode: string, subjectCode?: string) => ({
  examCodes: { has: examCode },
  exercises: { some: { isDiagnostic: true } },
  ...(subjectCode ? { subjectCode } : {}),
});

export interface DiagnosticSubject {
  code: string;
  name: string;
  topics: number;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  correct?: number;
  total?: number;
}

// Matières de l'examen qui ont un diagnostic, avec l'état du dernier diagnostic de l'élève dans chacune.
export async function diagnosticSubjects(userId: string, examCode: string, locale: Locale): Promise<DiagnosticSubject[]> {
  const [subjects, sessions] = await Promise.all([
    db.subject.findMany({
      where: { topics: { some: diagnosticTopics(examCode) } },
      include: { _count: { select: { topics: { where: diagnosticTopics(examCode) } } } },
      orderBy: { code: "asc" },
    }),
    db.diagnosticSession.findMany({ where: { userId, examCode }, orderBy: { startedAt: "desc" } }),
  ]);
  return subjects
    .map((s) => {
      const last = sessions.find((d) => d.subjectCode === s.code);
      const base = { code: s.code, name: locale === "en" ? s.nameEn : s.nameFr, topics: Math.min(s._count.topics, DIAGNOSTIC_SIZE) };
      if (!last) return { ...base, status: "TODO" as const };
      if (last.status === "IN_PROGRESS") return { ...base, status: "IN_PROGRESS" as const };
      const marks = Object.values((last.result ?? {}) as Record<string, boolean>);
      return { ...base, status: "DONE" as const, correct: marks.filter(Boolean).length, total: marks.length };
    })
    .sort((a, b) => a.name.localeCompare(b.name, locale));
}

// Questions jouables en diagnostic : toute la banque hors sujets d'examen, rédactions et questions dures comprises
// (l'élève doit s'y frotter pour progresser). Les rédactions sont corrigées mais ne comptent pas dans la note.
const diagnosticPool = { source: { not: "PAPER" as const }, lessonId: null }; // ni sujets d'examen ni activités de cours

// Une question par notion, jamais vue par l'élève si possible, la moins servie aux autres élèves (hasard entre ex aequo) :
// deux élèves, ou deux examens du même élève, ont rarement le même diagnostic.
export async function pickDiagnosticExercises(userId: string, topicIds: string[]): Promise<string[]> {
  const [pool, seen] = await Promise.all([
    db.exercise.findMany({ where: { topicId: { in: topicIds }, OR: [diagnosticPool, { isDiagnostic: true }] }, select: { id: true, topicId: true } }),
    db.attempt.findMany({ where: { userId, exercise: { topicId: { in: topicIds } } }, select: { exerciseId: true }, distinct: ["exerciseId"] }),
  ]);
  const served = await db.attempt.groupBy({ by: ["exerciseId"], where: { context: "DIAGNOSTIC", exerciseId: { in: pool.map((e) => e.id) } }, _count: { _all: true } });
  const seenIds = new Set(seen.map((s) => s.exerciseId));
  const uses = new Map(served.map((s) => [s.exerciseId, s._count._all]));
  return topicIds.flatMap((topicId) => {
    const all = pool.filter((e) => e.topicId === topicId);
    const fresh = all.filter((e) => !seenIds.has(e.id));
    const candidates = (fresh.length ? fresh : all).map((e) => ({ id: e.id, uses: uses.get(e.id) ?? 0, tie: Math.random() }));
    candidates.sort((a, b) => a.uses - b.uses || a.tie - b.tie);
    return candidates.length ? [candidates[0].id] : [];
  });
}

// Diagnostic d'une matière : une question par notion de l'examen visé, notions les plus lourdes d'abord.
// Refaisable : chaque nouveau diagnostic tire des questions que l'élève n'a pas encore vues.
export async function startDiagnostic(userId: string, locale: Locale, subjectCode: string): Promise<{ sessionId: string; exercises: PublicExercise[] }> {
  const profile = await db.studentProfile.findUnique({ where: { userId } });
  const examCode = profile?.targetExam;
  if (!examCode) throw new Error("no_profile");
  // Sessions en cours d'un autre examen (l'élève a changé d'objectif) : abandonnées.
  await db.diagnosticSession.deleteMany({ where: { userId, status: "IN_PROGRESS", OR: [{ examCode: null }, { examCode: { not: examCode } }] } });
  let session = await db.diagnosticSession.findFirst({ where: { userId, status: "IN_PROGRESS", examCode, subjectCode }, orderBy: { startedAt: "desc" } });
  if (!session) {
    const topics = await db.topic.findMany({
      where: diagnosticTopics(examCode, subjectCode),
      orderBy: [{ weight: "desc" }, { code: "asc" }],
      take: DIAGNOSTIC_SIZE,
      select: { id: true },
    });
    const exerciseIds = await pickDiagnosticExercises(userId, topics.map((t) => t.id));
    if (exerciseIds.length === 0) throw new Error("no_diagnostic_content");
    session = await db.diagnosticSession.create({ data: { userId, examCode, subjectCode, exerciseIds } });
  }
  const exercises = await db.exercise.findMany({ where: { id: { in: session.exerciseIds } } });
  const order = new Map(session.exerciseIds.map((id, i) => [id, i]));
  exercises.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
  return { sessionId: session.id, exercises: exercises.map((e) => toPublic(e, locale)) };
}

export interface DiagnosticOutcome {
  correct: number;
  total: number;
  corrections: (Correction & { exerciseId: string; prompt: string })[];
}

export async function submitDiagnostic(userId: string, sessionId: string, answers: Record<string, string>, timeSpentSec: number, locale: Locale, now = new Date()): Promise<DiagnosticOutcome> {
  const session = await db.diagnosticSession.findFirst({ where: { id: sessionId, userId, status: "IN_PROGRESS" } });
  if (!session) throw new Error("session_not_found");
  const exercises = await db.exercise.findMany({ where: { id: { in: session.exerciseIds } } });
  const perQuestion = Math.max(1, Math.round(timeSpentSec / Math.max(1, exercises.length)));
  const graded = exercises.map((ex) => {
    const given = (answers[ex.id] ?? "").slice(0, 500);
    return { ex, given, isCorrect: gradeAnswer(asGradable(ex), given) };
  });
  // Rédactions : pas de correction automatique, donc hors note et hors carte de maîtrise.
  const scored = graded.filter((g) => g.ex.kind !== "ESSAY");

  await db.$transaction([
    ...graded.map(({ ex, given, isCorrect }) =>
      db.attempt.create({ data: { clientId: randomUUID(), userId, exerciseId: ex.id, context: "DIAGNOSTIC", answer: given, isCorrect, timeSpentSec: perQuestion, answeredAt: now } }),
    ),
    ...scored.map(({ ex, isCorrect }) => {
      const m = initialMastery(isCorrect, now);
      return db.mastery.upsert({ where: { userId_topicId: { userId, topicId: ex.topicId } }, update: m, create: { userId, topicId: ex.topicId, ...m } });
    }),
    db.diagnosticSession.update({
      where: { id: session.id },
      data: { status: "COMPLETED", completedAt: now, result: Object.fromEntries(scored.map((g) => [g.ex.topicId, g.isCorrect])) },
    }),
  ]);

  return {
    correct: scored.filter((g) => g.isCorrect).length,
    total: scored.length,
    corrections: graded.map(({ ex, given, isCorrect }) => ({ exerciseId: ex.id, prompt: locale === "en" ? ex.promptEn : ex.promptFr, ...toCorrection(ex, locale, given, isCorrect) })),
  };
}

export interface TopicStatus {
  topicId: string;
  name: string;
  subject: string;
  score: number;
  level: Level;
  dueAt: Date;
}

// Carte des notions de l'élève, des lacunes aux acquis.
export async function masteryMap(userId: string, locale: Locale): Promise<TopicStatus[]> {
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  // Notions de l'examen (ou classe) visé seulement : les acquis des classes précédentes restent en base, masqués jusqu'au retour.
  const rows = await db.mastery.findMany({
    where: { userId, ...(profile?.targetExam ? { topic: { examCodes: { has: profile.targetExam } } } : {}) },
    include: { topic: true },
  });
  return rows
    .map((m) => ({ topicId: m.topicId, name: locale === "en" ? m.topic.nameEn : m.topic.nameFr, subject: m.topic.subjectCode, score: m.score, level: classify(m.score), dueAt: m.dueAt }))
    .sort((a, b) => a.score - b.score);
}

// Au moins une matière diagnostiquée pour l'examen visé actuel (un changement d'examen en demande un nouveau).
export async function hasCompletedDiagnostic(userId: string): Promise<boolean> {
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  const examCode = profile?.targetExam;
  if (!examCode) return false;
  const legacy = { examCode: null, exerciseIds: { hasSome: await examDiagnosticIds(examCode) } };
  return (await db.diagnosticSession.count({ where: { userId, status: "COMPLETED", OR: [{ examCode }, legacy] } })) > 0;
}
