import { describe, it, expect } from "vitest";
import { chooseExercises, duelWinner, makeInviteCode, normalizeInviteCode, scoreAnswers } from "./duel-logic";
import type { Gradable } from "./grading";

// Générateur pseudo-aléatoire déterministe pour des tests reproductibles.
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const mcq = (): Gradable => ({ kind: "MCQ", answer: "a", tolerance: null, choices: [{ id: "a", label: "A" }, { id: "b", label: "B" }] });

describe("chooseExercises", () => {
  const pool = [
    { id: "t1a", topicId: "t1" }, { id: "t1b", topicId: "t1" }, { id: "t1c", topicId: "t1" },
    { id: "t2a", topicId: "t2" }, { id: "t2b", topicId: "t2" },
    { id: "t3a", topicId: "t3" },
  ];

  it("tire exactement n questions distinctes du vivier", () => {
    const picked = chooseExercises(pool, 5, seeded(1));
    expect(picked).toHaveLength(5);
    expect(new Set(picked).size).toBe(5);
    expect(picked.every((id) => pool.some((e) => e.id === id))).toBe(true);
  });

  it("est reproductible pour un même rng : mêmes questions, même ordre pour les deux joueurs", () => {
    expect(chooseExercises(pool, 5, seeded(42))).toEqual(chooseExercises(pool, 5, seeded(42)));
  });

  it("répartit sur les notions avant d'en reprendre une", () => {
    const topics = chooseExercises(pool, 3, seeded(7)).map((id) => pool.find((e) => e.id === id)!.topicId);
    expect(new Set(topics).size).toBe(3);
  });

  it("ne dépasse pas la taille du vivier", () => {
    expect(chooseExercises(pool, 20, seeded(3))).toHaveLength(pool.length);
  });

  it("renvoie un tableau vide pour un vivier vide", () => {
    expect(chooseExercises([], 5, seeded(1))).toEqual([]);
  });
});

describe("scoreAnswers", () => {
  const exercises = [mcq(), mcq(), mcq()];
  const idOf = (_ex: Gradable, i: number) => `q${i + 1}`;

  it("compte les bonnes réponses", () => {
    expect(scoreAnswers(exercises, { q1: "a", q2: "b", q3: "a" }, idOf)).toBe(2);
  });

  it("compte 0 pour les réponses manquantes", () => {
    expect(scoreAnswers(exercises, { q1: "a" }, idOf)).toBe(1);
  });

  it("donne le score plein quand tout est juste", () => {
    expect(scoreAnswers(exercises, { q1: "a", q2: "a", q3: "a" }, idOf)).toBe(3);
  });

  it("donne 0 sans aucune réponse", () => {
    expect(scoreAnswers(exercises, {}, idOf)).toBe(0);
  });
});

describe("duelWinner", () => {
  it("désigne le défieur quand son score est plus haut", () => {
    expect(duelWinner(4, 2)).toBe("challenger");
  });
  it("désigne l'invité quand son score est plus haut", () => {
    expect(duelWinner(1, 3)).toBe("opponent");
  });
  it("annonce une égalité à score égal", () => {
    expect(duelWinner(3, 3)).toBe("draw");
  });
});

describe("makeInviteCode / normalizeInviteCode", () => {
  it("produit un code de la longueur demandée, sans caractères ambigus", () => {
    const code = makeInviteCode(seeded(5), 6);
    expect(code).toHaveLength(6);
    expect(code).toMatch(/^[A-Z0-9]+$/);
    expect(code).not.toMatch(/[01OIL]/);
  });

  it("normalise un code saisi avec espaces, tirets et minuscules", () => {
    expect(normalizeInviteCode(" ab-c2 d3 ")).toBe("ABC2D3");
  });
});
