// Les 10 scénarios de la classe adaptative, de bout en bout sur la vraie base :
// diagnostic existant → parcours → cours → exercices → progression → suite adaptée → révisions, sans aucun service externe.
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Exercise, PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { gradeFraction } from "@/lib/grading";
import { lessonSchema } from "@/lib/lesson-content";
import { writeLesson } from "@/lib/lesson-store";
import { asGradable } from "@/server/exercise-view";
import { answerLessonActivity, extraExercises, finishLesson, learningPath, lessonView, saveLessonProgress } from "@/server/learn";
import { reviewFlashcard, revisionSpace } from "@/server/revision";

const HOUR = 3_600_000;
const t0 = new Date("2027-01-10T08:00:00Z");
const t1 = new Date(t0.getTime() + 21 * HOUR); // au-delà de l'écart minimal entre deux évaluations qui comptent

// Bonne réponse brute d'une activité (même règle que le corrigé affiché).
function expected(ex: Exercise): string {
  if (ex.kind !== "CLOZE") return ex.answer;
  const blanks = (ex.data as { blanks?: { accept: string[] }[] } | null)?.blanks ?? [];
  return JSON.stringify(blanks.map((b) => b.accept[0] ?? ""));
}

describe.skipIf(!process.env.DATABASE_URL)("classe adaptative : les 10 scénarios", () => {
  const slug = `test-learn-${randomUUID().slice(0, 8)}`;
  const source = lessonSchema.parse(JSON.parse(readFileSync(join(process.cwd(), "content/lessons/bepc-math/bepc-math-theoreme-pythagore.json"), "utf8")));
  const lesson = { ...source, slug };
  let userId = "";
  let lessonId = "";
  let topicId = "";
  let masteredCode = "";
  let quiz: Exercise[] = [];
  const fetchSpy = vi.spyOn(globalThis, "fetch");

  beforeAll(async () => {
    const topic = await db.topic.findUniqueOrThrow({ where: { code: lesson.topicCode } });
    topicId = topic.id;
    lessonId = (await writeLesson(db as unknown as PrismaClient, lesson, topic.id, "PUBLISHED", "test", { publishedAt: t0 })).id;
    quiz = await db.exercise.findMany({ where: { lessonId, lessonRole: "quiz" }, orderBy: { id: "asc" } });

    const user = await db.user.create({ data: { email: `${slug}@prepa.test`, consentAt: t0 } });
    userId = user.id;
    await db.studentProfile.create({ data: { userId, track: "BEPC", className: "3e", targetExam: "BEPC", examDate: new Date("2027-05-31T00:00:00Z"), pseudonym: slug, parentCode: slug } });

    // 1. Résultats de diagnostic déjà présents : notion du cours fragile, prérequis solides, une autre notion maîtrisée.
    const prereqs = await db.topic.findMany({ where: { code: { in: [...topic.prereqCodes, ...lesson.prerequisites] } } });
    const mastered = await db.topic.findFirstOrThrow({ where: { examCodes: { has: "BEPC" }, code: { notIn: [topic.code, ...prereqs.map((p) => p.code)] } } });
    masteredCode = mastered.code;
    const future = new Date(t0.getTime() + 30 * 24 * HOUR);
    await db.diagnosticSession.create({ data: { userId, status: "COMPLETED", examCode: "BEPC", subjectCode: topic.subjectCode, completedAt: t0 } });
    await db.mastery.createMany({
      data: [
        { userId, topicId: topic.id, score: 0.2, reps: 0, dueAt: t0 },
        ...prereqs.map((p) => ({ userId, topicId: p.id, score: 0.8, reps: 2, dueAt: future })),
        { userId, topicId: mastered.id, score: 0.95, reps: 4, dueAt: future },
      ],
    });
  });

  afterAll(async () => {
    if (userId) await db.user.delete({ where: { id: userId } });
    if (lessonId) {
      await db.exercise.deleteMany({ where: { lessonId } });
      await db.lesson.delete({ where: { id: lessonId } });
    }
    fetchSpy.mockRestore();
  });

  it("1-4. reprend le diagnostic sans le refaire, cible les lacunes et choisit le cours adapté", async () => {
    const sessionsBefore = await db.diagnosticSession.count({ where: { userId } });
    const path = await learningPath(userId, "fr", t0);
    expect(path).not.toBeNull();
    expect(await db.diagnosticSession.count({ where: { userId } })).toBe(sessionsBefore);

    const skill = path!.skills.find((s) => s.code === lesson.topicCode);
    expect(skill?.state).toBe("NOT_MASTERED");
    expect(path!.steps.map((s) => s.topicCode)).not.toContain(masteredCode);
    const step = path!.steps.find((s) => s.topicCode === lesson.topicCode);
    expect(step?.lesson).not.toBeNull();
  });

  it("5. ouvre le cours interactif sans exposer les réponses et garde la reprise", async () => {
    const view = await lessonView(userId, slug, "fr", {}, t0);
    expect(view?.blocks.length).toBeGreaterThan(5);
    expect(JSON.stringify(view!.blocks)).not.toMatch(/"answer"/);
    await saveLessonProgress(userId, lessonId, { lastBlock: 6 });
    await saveLessonProgress(userId, lessonId, { lastBlock: 2 });
    expect((await lessonView(userId, slug, "fr", {}, t0))!.progress.lastBlock).toBe(6);
  });

  it("6-8. corrige les exercices, met à jour la progression et adapte la suite", async () => {
    expect(quiz.length).toBeGreaterThan(0);
    await expect(finishLesson(userId, lessonId, "fr", t0)).rejects.toThrow("quiz_incomplete");

    // Échec : remédiation (exercices plus simples), cours non terminé.
    for (const ex of quiz) await answerLessonActivity(userId, { exerciseId: ex.id, answer: "zzz", clientId: randomUUID(), timeSpentSec: 20 }, t0);
    const failed = await finishLesson(userId, lessonId, "fr", t0);
    expect(failed.passed).toBe(false);
    expect(failed.remedies).toContain("EASIER_EXERCISES");
    expect(failed.difficulty).toBeLessThanOrEqual(2);
    const afterFail = await db.mastery.findUniqueOrThrow({ where: { userId_topicId: { userId, topicId } } });

    // Réussite le lendemain : maîtrise en hausse, cours terminé, exercices plus difficiles.
    for (const ex of quiz) {
      expect(gradeFraction(asGradable(ex), expected(ex))).toBe(1);
      const c = await answerLessonActivity(userId, { exerciseId: ex.id, answer: expected(ex), clientId: randomUUID(), timeSpentSec: 30 }, t1);
      expect(c.isCorrect).toBe(true);
    }
    const passed = await finishLesson(userId, lessonId, "fr", t1);
    expect(passed.score).toBe(1);
    expect(passed.passed).toBe(true);
    expect(passed.remedies).toContain("HARDER_EXERCISES");
    expect(passed.difficulty).toBe(4);

    const afterPass = await db.mastery.findUniqueOrThrow({ where: { userId_topicId: { userId, topicId } } });
    expect(afterPass.score).toBeGreaterThan(afterFail.score);
    expect((await db.lessonProgress.findUniqueOrThrow({ where: { userId_lessonId: { userId, lessonId } } })).completedAt).not.toBeNull();

    const extra = await extraExercises(userId, lesson.topicCode, passed.difficulty, "fr");
    expect(extra.every((e) => !e.id.startsWith("L:"))).toBe(true);
  });

  it("9. programme les révisions (notion et cartes mémoire)", async () => {
    const m = await db.mastery.findUniqueOrThrow({ where: { userId_topicId: { userId, topicId } } });
    expect(m.dueAt.getTime()).toBeGreaterThan(t1.getTime());

    const space = await revisionSpace(userId, "fr", t1);
    expect(space.dueCards.length).toBeGreaterThan(0);
    const card = space.dueCards[0];
    await reviewFlashcard(userId, card.cardKey, true, t1);
    const after = await revisionSpace(userId, "fr", t1);
    expect(after.dueCards.map((c) => c.cardKey)).not.toContain(card.cardKey);
  });

  it("10. tout fonctionne sans appel à un service externe (aucune IA)", () => {
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
