import { describe, expect, it } from "vitest";
import { afterQuiz, buildPath, reviewCard, skillState, targetDifficulty, type PathTopic, type SkillMastery } from "@/lib/adaptive";
import { initialMastery, updateMastery } from "@/lib/learning";

const now = new Date("2027-03-01T12:00:00Z");
const later = new Date("2027-03-10T12:00:00Z");
const earlier = new Date("2027-02-20T12:00:00Z");
const m = (score: number, reps: number, dueAt = later): SkillMastery => ({ score, reps, dueAt });
const lesson = (id: string, completed = false) => ({ id, order: 1, completed });

const TOPICS: PathTopic[] = [
  { code: "MATH.FONCTIONS", weight: 2, prereqCodes: ["MATH.EQUATIONS"], lessons: [lesson("l-fonc")] },
  { code: "MATH.EQUATIONS", weight: 2, prereqCodes: [], lessons: [lesson("l-eq")] },
  { code: "MATH.DERIVATION", weight: 3, prereqCodes: ["MATH.FONCTIONS", "MATH.LIMITES"], lessons: [lesson("l-der1", true), lesson("l-der2")] },
  { code: "MATH.LIMITES", weight: 2, prereqCodes: [], lessons: [] },
  { code: "MATH.PROBA", weight: 1, prereqCodes: [], lessons: [lesson("l-proba")] },
];

describe("état d'une compétence", () => {
  it("distingue les six états", () => {
    expect(skillState(null, now)).toBe("NOT_EVALUATED");
    expect(skillState(m(0.1, 0), now)).toBe("NOT_MASTERED");
    expect(skillState(m(0.4, 0), now)).toBe("IN_PROGRESS");
    expect(skillState(m(0.7, 1), now)).toBe("CONSOLIDATING");
    expect(skillState(m(0.9, 3), now)).toBe("MASTERED");
    expect(skillState(m(0.9, 3, earlier), now)).toBe("TO_REVIEW");
  });

  it("ne déclare jamais maîtrisée une notion sur une seule bonne réponse", () => {
    const afterDiagnostic = initialMastery(true, now);
    expect(skillState(afterDiagnostic, now)).not.toBe("MASTERED");
    let s = afterDiagnostic;
    for (let i = 0; i < 6; i++) s = updateMastery(s, true, now);
    expect(skillState({ ...s, dueAt: later }, now)).toBe("MASTERED");
  });
});

describe("parcours personnalisé", () => {
  it("élève A : solide sur les bases, faible en dérivation → parcours centré sur la dérivation", () => {
    const mastery = new Map([
      ["MATH.EQUATIONS", m(0.9, 4)],
      ["MATH.FONCTIONS", m(0.85, 3)],
      ["MATH.LIMITES", m(0.75, 2)],
      ["MATH.DERIVATION", m(0.15, 0)],
      ["MATH.PROBA", m(0.9, 3)],
    ]);
    const path = buildPath(TOPICS, mastery, now, 90);
    expect(path[0]).toMatchObject({ topicCode: "MATH.DERIVATION", reason: "GAP", lessonId: "l-der2" });
    expect(path.map((s) => s.topicCode)).not.toContain("MATH.EQUATIONS"); // maîtrisée : pas de temps perdu
    expect(path.map((s) => s.topicCode)).not.toContain("MATH.PROBA");
  });

  it("élève B : équations et fonctions fragiles → les consolide avant la dérivation", () => {
    const mastery = new Map([
      ["MATH.EQUATIONS", m(0.2, 0)],
      ["MATH.FONCTIONS", m(0.3, 0)],
      ["MATH.LIMITES", m(0.75, 2)],
      ["MATH.DERIVATION", m(0.15, 0)],
    ]);
    const order = buildPath(TOPICS, mastery, now, 90).map((s) => s.topicCode);
    expect(order.indexOf("MATH.EQUATIONS")).toBeLessThan(order.indexOf("MATH.FONCTIONS"));
    expect(order.indexOf("MATH.FONCTIONS")).toBeLessThan(order.indexOf("MATH.DERIVATION"));
    const prereq = buildPath(TOPICS, mastery, now, 90).find((s) => s.topicCode === "MATH.FONCTIONS");
    expect(prereq?.reason).toBe("PREREQUISITE");
  });

  it("programme la révision d'une notion maîtrisée dont l'échéance est passée", () => {
    const mastery = new Map([["MATH.PROBA", m(0.95, 4, earlier)]]);
    const step = buildPath(TOPICS, mastery, now, 90).find((s) => s.topicCode === "MATH.PROBA");
    expect(step).toMatchObject({ reason: "REVIEW", lessonId: "l-proba" });
  });

  it("supporte un cycle de prérequis sans boucler", () => {
    const cyclic: PathTopic[] = [
      { code: "A.X", weight: 1, prereqCodes: ["A.Y"], lessons: [lesson("x")] },
      { code: "A.Y", weight: 1, prereqCodes: ["A.X"], lessons: [lesson("y")] },
    ];
    expect(buildPath(cyclic, new Map(), now, null)).toHaveLength(2);
  });
});

describe("après l'évaluation", () => {
  it("échec : prérequis, explication plus simple, exemple, exercices plus faciles, révision", () => {
    const r = afterQuiz(0.4, ["MATH.FONCTIONS"]);
    expect(r.passed).toBe(false);
    expect(r.remedies).toEqual(["PREREQUISITE", "SIMPLER_EXPLANATION", "WORKED_EXAMPLE", "EASIER_EXERCISES", "SCHEDULED_REVIEW"]);
    expect(targetDifficulty(0.4)).toBe(2);
  });

  it("réussite nette : exercices plus difficiles, applications, notion suivante", () => {
    const r = afterQuiz(1, []);
    expect(r.passed).toBe(true);
    expect(r.remedies).toContain("HARDER_EXERCISES");
    expect(r.remedies).toContain("NEXT_SKILL");
    expect(targetDifficulty(1)).toBe(4);
  });
});

describe("flashcards", () => {
  it("espace les révisions et repart à 1 jour en cas d'oubli", () => {
    let c = reviewCard(null, true, now);
    expect(c.intervalDays).toBe(1);
    c = reviewCard(c, true, now);
    expect(c.intervalDays).toBe(3);
    c = reviewCard(c, true, now);
    expect(c.intervalDays).toBeGreaterThanOrEqual(4);
    c = reviewCard(c, false, now);
    expect(c).toMatchObject({ reps: 0, intervalDays: 1 });
  });
});
