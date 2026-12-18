// Copie interactive : brouillon, barème avec points partiels, rédaction auto-évaluée.
// Prérequis : base migrée et seed chargé (npm run db:seed) — épreuve « mock-demo-ensp ».
import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { saveDraft, selfAssessEssay, startMock, submitMock } from "@/server/mock";

describe.skipIf(!process.env.DATABASE_URL)("copie interactive multi-types", () => {
  let userId = "";

  beforeAll(async () => {
    const user = await db.user.create({ data: { email: `copie-${randomUUID()}@prepa.test`, name: "Copie", consentAt: new Date() } });
    userId = user.id;
  });
  afterAll(async () => {
    await db.user.delete({ where: { id: userId } }).catch(() => undefined);
  });

  it("note chaque type, compte les points partiels puis la grille de la rédaction", async () => {
    const started = await startMock(userId, "mock-demo-ensp", "fr");
    expect(new Set(started.exercises.map((e) => e.kind))).toEqual(new Set(["NUMERIC", "TRUE_FALSE", "MULTI", "CLOZE", "MATCH", "ORDER", "ESSAY"]));
    expect(JSON.stringify(started.exercises)).not.toMatch(/"(answer|steps|accept)":/); // clés, pas les mots des énoncés
    // Questions tirées pour cette copie : mêmes notions et mêmes types que le sujet, ordre des choix mélangé.
    const figure = started.exercises.find((e) => e.figure)?.figure?.src;
    if (figure) expect(figure).toMatch(/^data:image\/svg\+xml/);

    // Brouillon gardé pendant l'épreuve, refusé une fois le temps (et la marge) écoulés.
    const first = started.exercises[0].id;
    expect(await saveDraft(userId, started.attemptId, { answers: { [first]: "1", intrus: "x" }, flags: [first, "intrus"] })).toBe(true);
    const resumed = (await startMock(userId, "mock-demo-ensp", "fr")).draft;
    expect(resumed.flags).toEqual([first]); // identifiants hors épreuve écartés
    expect(resumed.answers).toEqual({ [first]: "1" });
    expect(await saveDraft(userId, started.attemptId, { answers: {}, flags: [] }, new Date(started.deadline.getTime() + 10 * 60_000))).toBe(false);

    const full = await db.exercise.findMany({ where: { id: { in: started.exercises.map((e) => e.id) } } });
    const answers: Record<string, string> = {};
    // Texte à trous : la bonne réponse est dans les trous (premier mot accepté de chacun), pas dans ex.answer.
    const blanksOf = (data: unknown) => ((data as { blanks?: { accept: string[] }[] } | null)?.blanks ?? []).map((b) => b.accept[0]);
    for (const ex of full) answers[ex.id] = ex.kind === "ESSAY" ? "Ma rédaction, argumentée et structurée." : ex.kind === "CLOZE" ? JSON.stringify(blanksOf(ex.data)) : ex.answer;
    const max = full.reduce((s, e) => s + e.points, 0);
    const essay = full.find((e) => e.kind === "ESSAY")!;
    const expected = max - essay.points;

    const out = await submitMock(userId, started.attemptId, answers, "fr", new Date(started.startedAt.getTime() + 20 * 60_000));
    expect(out.maxPoints).toBe(max);
    expect(out.points).toBeCloseTo(expected, 2);
    expect(out.pendingEssays).toBe(1);
    const rubric = out.corrections.find((c) => c.exerciseId === essay.id)?.rubric ?? [];
    expect(rubric.length).toBeGreaterThan(1);

    // Auto-évaluation : 2 critères cochés (+ un identifiant inconnu ignoré), une seule fois.
    const two = rubric.slice(0, 2);
    const self = await selfAssessEssay(userId, started.attemptId, essay.id, [...two.map((r) => r.id), "inconnu"]);
    expect(self.points).toBeCloseTo(expected + Math.min(essay.points, two.reduce((s, r) => s + r.points, 0)), 2);
    expect(self.score).toBe(Math.round((self.points / max) * 2000) / 100);
    await expect(selfAssessEssay(userId, started.attemptId, essay.id, [two[0].id])).rejects.toThrow();
  });
});
