// Scénario d'acceptation : élève de Tle C à Douala visant l'ENSP.
// diagnostic → lacunes → plan J-90 → 3 exercices le soir → classement anonyme.
// Prérequis : base migrée et seed chargé (npm run db:seed).
import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { PLAN_MAX_DAYS } from "@/lib/learning";
import { diagnosticSubjects, masteryMap, pickDiagnosticExercises, startDiagnostic, submitDiagnostic } from "@/server/diagnostic";
import { examRanking, startMock, submitMock } from "@/server/mock";
import { answerTask, generatePlan, getTonight, planOverview, PER_DAY } from "@/server/plan";
import { saveProfile } from "@/server/profile";

const NOW = new Date("2026-12-05T18:00:00Z"); // 19 h à Douala

// Bonne réponse saisie par l'élève : pour un texte à trous, le premier mot accepté de chaque trou.
const rightAnswer = (ex: { kind: string; answer: string; data: unknown }) =>
  ex.kind === "CLOZE" ? JSON.stringify(((ex.data as { blanks?: { accept: string[] }[] } | null)?.blanks ?? []).map((b) => b.accept[0])) : ex.answer;

describe.skipIf(!process.env.DATABASE_URL)("scénario Tle C Douala → ENSP", () => {
  let userId = "";

  beforeAll(async () => {
    const user = await db.user.create({ data: { email: `scenario-${randomUUID()}@prepa.test`, name: "Scénario", consentAt: NOW } });
    userId = user.id;
  });
  afterAll(async () => {
    await db.user.delete({ where: { id: userId } }).catch(() => undefined);
  });

  it("déroule le parcours complet", async () => {
    // 1. Profil
    const profile = await saveProfile(userId, { targetExam: "ENSP", className: "Tle", city: "Douala" });
    expect(profile.track).toBe("CONCOURS");
    expect(profile.pseudonym).toMatch(/^[A-Za-z]+-[A-Z2-9]{4}$/);

    // 2. Diagnostic de maths en 10 questions, sans réponse exposée
    expect((await diagnosticSubjects(userId, "ENSP", "fr")).find((s) => s.code === "MATH")).toMatchObject({ status: "TODO", topics: 10 });
    const diag = await startDiagnostic(userId, "fr", "MATH");
    expect(diag.exercises).toHaveLength(10);
    expect(JSON.stringify(diag.exercises)).not.toMatch(/"answer"|whyWrong|steps/);

    // L'élève réussit les 5 premières questions et rate les 5 autres.
    const full = await db.exercise.findMany({ where: { id: { in: diag.exercises.map((e) => e.id) } } });
    const answers = Object.fromEntries(diag.exercises.map((e, i) => {
      const ex = full.find((f) => f.id === e.id)!;
      return [e.id, i < 5 ? ex.answer : "__faux__"];
    }));
    const outcome = await submitDiagnostic(userId, diag.sessionId, answers, 600, "fr", NOW);
    // Rédactions corrigées mais hors note : seules les questions notées automatiquement comptent.
    const isEssay = (id: string) => full.find((f) => f.id === id)!.kind === "ESSAY";
    const scored = diag.exercises.filter((e) => !isEssay(e.id)).length;
    const right = diag.exercises.filter((e, i) => i < 5 && !isEssay(e.id)).length;
    expect(outcome).toMatchObject({ correct: right, total: scored });
    expect((await diagnosticSubjects(userId, "ENSP", "fr")).find((s) => s.code === "MATH")).toMatchObject({ status: "DONE", correct: right, total: scored });
    expect(outcome.corrections.every((c) => c.steps.length > 0)).toBe(true);
    // Une matière faite peut se refaire, avec des questions jamais vues.
    const redo = await startDiagnostic(userId, "fr", "MATH");
    const firstIds = new Set(diag.exercises.map((e) => e.id));
    expect(redo.exercises.filter((e) => firstIds.has(e.id)).length).toBeLessThan(diag.exercises.length);
    await db.diagnosticSession.delete({ where: { id: redo.sessionId } });

    // 3. Lacunes
    const map = await masteryMap(userId, "fr");
    expect(map.filter((m) => m.level === "GAP")).toHaveLength(scored - right);
    expect(map.filter((m) => m.level === "ACQUIRED")).toHaveLength(right);

    // 4. Plan J-90 : plafonné à 90 jours, 3 notions par jour, plus de séances sur les lacunes
    await generatePlan(userId, NOW);
    const overview = await planOverview(userId, "fr", NOW);
    expect(overview!.total).toBe(PLAN_MAX_DAYS * PER_DAY);
    const gapIds = new Set(map.filter((m) => m.level === "GAP").map((m) => m.topicId));
    const tasks = await db.planTask.findMany({ where: { plan: { userId, active: true } } });
    const onGaps = tasks.filter((t) => gapIds.has(t.topicId)).length;
    expect(onGaps).toBeGreaterThan(tasks.length / 2);

    // 5. Ce soir : 3 exercices, corrigés pas à pas ; rejouer la même réponse ne compte qu'une fois
    const tonight = await getTonight(userId, "fr", NOW);
    expect(tonight).toHaveLength(PER_DAY);
    expect(new Set(tonight.map((t) => t.topicName)).size).toBe(PER_DAY);
    for (const t of tonight) {
      const ex = await db.exercise.findUniqueOrThrow({ where: { id: t.exercise!.id } });
      const clientId = randomUUID();
      const c = await answerTask(userId, { taskId: t.taskId, answer: rightAnswer(ex), timeSpentSec: 240, clientId }, "fr", NOW);
      expect(c.isCorrect).toBe(true);
      await answerTask(userId, { taskId: t.taskId, answer: rightAnswer(ex), timeSpentSec: 240, clientId }, "fr", NOW);
    }
    expect(await db.attempt.count({ where: { userId, context: "PLAN" } })).toBe(PER_DAY);
    expect((await getTonight(userId, "fr", NOW)).every((t) => t.status === "DONE")).toBe(true);

    // 6. Épreuve blanche puis classement anonyme
    const mock = await db.mockExam.findUniqueOrThrow({ where: { id: "mock-ensp-1" } });
    const started = await startMock(userId, mock.id, "fr");
    // Copie tirée pour cet élève : on répond aux questions effectivement servies.
    const mockFull = await db.exercise.findMany({ where: { id: { in: started.exercises.map((e) => e.id) } } });
    const result = await submitMock(userId, started.attemptId, Object.fromEntries(mockFull.map((e) => [e.id, e.answer])), "fr", new Date(started.startedAt.getTime() + 30 * 60_000));
    expect(result.score).toBe(20);

    const ranking = await examRanking("ENSP", userId);
    expect(ranking.me).toMatchObject({ rank: 1, pseudonym: profile.pseudonym });
    expect(ranking.total).toBeGreaterThan(1);
    // Aucun identifiant d'un autre candidat ne sort.
    expect(ranking.top.filter((r) => r.userId !== "me").every((r) => r.userId === "")).toBe(true);
  });

  it("ne repropose pas une question déjà vue et varie d'un élève à l'autre", async () => {
    const topics = await db.topic.findMany({ where: { examCodes: { has: "ENSP" }, subjectCode: "MATH", exercises: { some: { isDiagnostic: true } } }, orderBy: [{ weight: "desc" }, { code: "asc" }], take: 10, select: { id: true } });
    const ids = topics.map((t) => t.id);
    const seen = new Set((await db.attempt.findMany({ where: { userId }, select: { exerciseId: true } })).map((a) => a.exerciseId));
    const again = await pickDiagnosticExercises(userId, ids);
    expect(again).toHaveLength(ids.length);
    expect(again.filter((id) => seen.has(id)).length).toBeLessThan(ids.length); // les notions qui ont d'autres questions en donnent une neuve
    const draws = await Promise.all(Array.from({ length: 6 }, () => pickDiagnosticExercises(`nobody-${randomUUID()}`, ids)));
    expect(new Set(draws.map((d) => d.join())).size).toBeGreaterThan(1);
  });

  it("refuse de répondre à la tâche d'un autre élève", async () => {
    const other = await db.planTask.findFirst({ where: { plan: { userId: { not: userId } } } });
    if (!other) return;
    await expect(answerTask(userId, { taskId: other.id, answer: "1", timeSpentSec: 1, clientId: randomUUID() }, "fr", NOW)).rejects.toThrow("task_not_found");
  });
});
