import { describe, expect, it } from "vitest";
import {
  buildPlan, classify, dayInDouala, gradeAnswer, initialMastery, mockScore, parseNumber, percentile, pickExercise, rankScores, updateMastery,
} from "./learning";

describe("correction", () => {
  const mcq = { kind: "MCQ" as const, answer: "b", tolerance: null, choices: [] };
  const num = { kind: "NUMERIC" as const, answer: "0.375", tolerance: null, choices: null };
  it("QCM", () => {
    expect(gradeAnswer(mcq, "b")).toBe(true);
    expect(gradeAnswer(mcq, "a")).toBe(false);
  });
  it("numérique : virgule, fraction, tolérance", () => {
    expect(gradeAnswer(num, "0,375")).toBe(true);
    expect(gradeAnswer(num, "3/8")).toBe(true);
    expect(gradeAnswer(num, "0.38")).toBe(false);
    expect(gradeAnswer({ ...num, answer: "2.007", tolerance: 0.02 }, "2")).toBe(true);
    expect(gradeAnswer(num, "abc")).toBe(false);
  });
  it("parseNumber", () => {
    expect(parseNumber(" -1,5 ")).toBe(-1.5);
    expect(parseNumber("1/0")).toBeNull();
    expect(parseNumber("1e-4")).toBe(0.0001);
  });
});

describe("maîtrise", () => {
  const now = new Date("2026-12-05T18:00:00Z");
  it("diagnostic raté = lacune, réussi = acquis", () => {
    expect(classify(initialMastery(false, now).score)).toBe("GAP");
    expect(classify(initialMastery(true, now).score)).toBe("ACQUIRED");
  });
  it("les réussites espacent les révisions, un échec les rapproche", () => {
    let m = initialMastery(false, now);
    m = updateMastery(m, true, now);
    m = updateMastery(m, true, now);
    m = updateMastery(m, true, now);
    expect(m.intervalDays).toBeGreaterThan(3);
    expect(m.score).toBeGreaterThan(0.6);
    const after = updateMastery(m, false, now);
    expect(after.intervalDays).toBe(1);
    expect(after.score).toBeLessThan(m.score);
  });
});

describe("plan J-90", () => {
  const start = new Date("2026-12-05T00:00:00Z");
  const topics = [
    { id: "gap", weight: 3, score: 0.15 },
    { id: "fragile", weight: 2, score: 0.5 },
    { id: "ok1", weight: 2, score: 0.7 },
    { id: "ok2", weight: 1, score: 0.9 },
  ];
  const plan = buildPlan(topics, start, new Date("2027-07-17T00:00:00Z"), 3);
  it("90 jours × 3 exercices, plafonné à J-90", () => expect(plan.length).toBe(270));
  it("pas deux fois la même notion le même jour", () => {
    for (let d = 0; d < 90; d++) expect(new Set(plan.slice(d * 3, d * 3 + 3).map((s) => s.topicId)).size).toBe(3);
  });
  it("les lacunes passent avant les acquis", () => {
    const count = (id: string) => plan.filter((s) => s.topicId === id).length;
    expect(count("gap")).toBeGreaterThan(count("ok1"));
    expect(count("ok1")).toBeGreaterThan(count("ok2"));
    expect(count("ok2")).toBeGreaterThan(0);
  });
  it("examen proche : plan raccourci", () => expect(buildPlan(topics, start, new Date("2026-12-15T00:00:00Z"), 3).length).toBe(30));
});

describe("choix d'exercice", () => {
  it("préfère non réussi et proche du niveau", () => {
    const c = [
      { id: "easy-solved", difficulty: 1, solved: true, lastAttemptAt: null },
      { id: "hard", difficulty: 4, solved: false, lastAttemptAt: null },
      { id: "easy", difficulty: 1, solved: false, lastAttemptAt: null },
    ];
    expect(pickExercise(c, 0.1)).toBe("easy");
    expect(pickExercise(c, 0.95)).toBe("hard");
    expect(pickExercise([], 0.5)).toBeNull();
  });
});

describe("examen blanc et classement", () => {
  it("note sur 20", () => {
    expect(mockScore(7, 10)).toBe(14);
    expect(mockScore(0, 0)).toBe(0);
  });
  it("meilleure note par candidat, ex aequo au même rang", () => {
    const r = rankScores([
      { userId: "a", pseudonym: "A", score: 12 },
      { userId: "a", pseudonym: "A", score: 16 },
      { userId: "b", pseudonym: "B", score: 16 },
      { userId: "c", pseudonym: "C", score: 10 },
    ]);
    expect(r.map((x) => [x.userId, x.rank])).toEqual([["a", 1], ["b", 1], ["c", 3]]);
    expect(percentile(1, 3)).toBe(100);
    expect(percentile(3, 3)).toBe(0);
  });
  it("jour à Douala (UTC+1)", () => {
    expect(dayInDouala(new Date("2026-12-05T23:30:00Z")).toISOString()).toBe("2026-12-06T00:00:00.000Z");
  });
});
