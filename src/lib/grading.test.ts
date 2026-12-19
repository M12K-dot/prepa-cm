import { describe, expect, it } from "vitest";
import { gradeFraction, normalizeText, rubricPoints, scoreOn20, type Gradable } from "./grading";

const base = { tolerance: null, choices: null, data: null };

describe("correction multi-types", () => {
  it("vrai/faux : tout ou rien", () => {
    const ex: Gradable = { ...base, kind: "TRUE_FALSE", answer: "false" };
    expect(gradeFraction(ex, "false")).toBe(1);
    expect(gradeFraction(ex, "true")).toBe(0);
  });

  it("choix multiples : points partiels, une mauvaise case retire un point, jamais négatif", () => {
    const ex: Gradable = { ...base, kind: "MULTI", answer: "a,c" };
    expect(gradeFraction(ex, "c,a")).toBe(1);
    expect(gradeFraction(ex, "a")).toBe(0.5);
    expect(gradeFraction(ex, "a,b")).toBe(0);
    expect(gradeFraction(ex, "a,b,c")).toBe(0.5);
    expect(gradeFraction(ex, "b,d")).toBe(0);
  });

  it("texte à trous : casse et accents ignorés, nombres comparés, trou par trou", () => {
    const ex: Gradable = { ...base, kind: "CLOZE", answer: "", data: { blanks: [{ accept: ["dérivée"] }, { accept: ["0.5"], numeric: true }] } };
    expect(gradeFraction(ex, JSON.stringify(["Derivee", "1/2"]))).toBe(1);
    expect(gradeFraction(ex, JSON.stringify(["dérivée", "2"]))).toBe(0.5);
    expect(gradeFraction(ex, "pas du json")).toBe(0);
  });

  it("appariement : une paire juste = une part", () => {
    const ex: Gradable = { ...base, kind: "MATCH", answer: JSON.stringify({ A: "1", B: "2", C: "3", D: "4" }) };
    expect(gradeFraction(ex, JSON.stringify({ A: "1", B: "2", C: "3", D: "4" }))).toBe(1);
    expect(gradeFraction(ex, JSON.stringify({ A: "1", B: "3", C: "2", D: "4" }))).toBe(0.5);
    expect(gradeFraction(ex, "[]")).toBe(0);
  });

  it("remise en ordre : un seul élément déplacé ne coûte qu'un élément", () => {
    const ex: Gradable = { ...base, kind: "ORDER", answer: "a,b,c,d" };
    expect(gradeFraction(ex, "a,b,c,d")).toBe(1);
    expect(gradeFraction(ex, "d,a,b,c")).toBe(0.75);
    expect(gradeFraction(ex, "")).toBe(0);
  });

  it("rédaction : 0 automatique, puis points de la grille cochée", () => {
    const rubric = [{ id: "r1", fr: "", en: "", points: 2 }, { id: "r2", fr: "", en: "", points: 3 }];
    expect(gradeFraction({ ...base, kind: "ESSAY", answer: "", data: { rubric } }, "texte")).toBe(0);
    expect(rubricPoints(rubric, ["r2", "inconnu"])).toBe(3);
  });

  it("QCM et numérique inchangés", () => {
    expect(gradeFraction({ ...base, kind: "MCQ", answer: "b" }, "b")).toBe(1);
    expect(gradeFraction({ ...base, kind: "NUMERIC", answer: "0.375" }, "3/8")).toBe(1);
  });

  it("numérique : réponse attendue en fraction acceptée (5/6 = 0,8333)", () => {
    expect(gradeFraction({ ...base, kind: "NUMERIC", answer: "5/6" }, "5/6")).toBe(1);
    expect(gradeFraction({ ...base, kind: "NUMERIC", answer: "5/6", tolerance: 0.01 }, "0.8333")).toBe(1);
    expect(gradeFraction({ ...base, kind: "NUMERIC", answer: "5/6" }, "0.5")).toBe(0);
  });

  it("note sur 20 et normalisation", () => {
    expect(scoreOn20(7.5, 10)).toBe(15);
    expect(scoreOn20(1, 0)).toBe(0);
    expect(normalizeText("  Énergie   cinétique. ")).toBe("energie cinetique");
  });
});
