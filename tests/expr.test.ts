// Évaluateur des graphiques et simulations de cours : priorités, fonctions, refus des entrées invalides.
import { describe, expect, it } from "vitest";
import { evalExpr, exprVars, parseExpr } from "@/lib/expr";
import { lessonProblems, lessonSchema } from "@/lib/lesson-content";
import { exactForm, toExpr } from "@/lib/calc";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ev = (s: string, v: Record<string, number> = {}) => evalExpr(parseExpr(s), v);

describe("expressions", () => {
  it("respecte les priorités", () => {
    expect(ev("2+3*4")).toBe(14);
    expect(ev("-x^2", { x: 3 })).toBe(-9);
    expect(ev("2^3^2")).toBe(512);
    expect(ev("(1+2)*3")).toBe(9);
    expect(ev("a*x^2+b*x+c", { a: 1, b: -3, c: 2, x: 1 })).toBe(0);
  });
  it("connaît fonctions et constantes", () => {
    expect(ev("sin(pi/2)")).toBeCloseTo(1);
    expect(ev("ln(e)")).toBeCloseTo(1);
    expect(ev("sqrt(16)+abs(-2)")).toBe(6);
    expect(ev("2,5*2")).toBe(5);
  });
  it("calcule en degrés pour la calculatrice", () => {
    expect(evalExpr(parseExpr("sin(30)"), {}, true)).toBeCloseTo(0.5);
    expect(evalExpr(parseExpr("acos(0,5)"), {}, true)).toBeCloseTo(60);
    expect(evalExpr(parseExpr("ans*2"), { ans: 21 })).toBe(42);
    expect(() => parseExpr("constructor(1)")).toThrow();
  });
  it("lit l'écriture de la calculatrice élève", () => {
    const calc = (s: string, deg = true) => evalExpr(parseExpr(toExpr(s)), { ans: 0 }, deg);
    expect(calc("√(16)+2²")).toBe(8);
    expect(calc("2π")).toBeCloseTo(2 * Math.PI);
    expect(calc("3√(4)")).toBe(6);
    expect(calc("sin⁻¹(0,5)")).toBeCloseTo(30);
    expect(calc("8÷2×3−1")).toBe(11);
    expect(calc("2⁻¹")).toBe(0.5);
    expect(calc("cos(π)", false)).toBeCloseTo(-1);
  });
  it("affiche la forme exacte : fraction, racine, π", () => {
    expect(exactForm(0.1 + 0.2)).toBe("3/10");
    expect(exactForm(1 / 3)).toBe("1/3");
    expect(exactForm(-6 / 4)).toBe("−3/2");
    expect(exactForm(Math.sqrt(2))).toBe("√2");
    expect(exactForm(Math.sqrt(8))).toBe("2√2");
    expect(exactForm(Math.sqrt(3) / 2)).toBe("√3/2");
    expect(exactForm(1 / Math.sqrt(2))).toBe("√2/2");
    expect(exactForm(2 * Math.PI / 3)).toBe("2π/3");
    expect(exactForm(Math.sin(Math.PI / 6))).toBe("1/2");
    expect(exactForm(12)).toBe("12");
    expect(exactForm(Math.E)).toBeNull();
  });
  it("liste les variables et refuse le reste", () => {
    expect([...exprVars(parseExpr("k*x+b"))].sort()).toEqual(["b", "k", "x"]);
    expect(() => parseExpr("2+")).toThrow();
    expect(() => parseExpr("alert(1)")).toThrow();
    expect(() => parseExpr("x;y")).toThrow();
  });
});

describe("bloc lab", () => {
  const base = lessonSchema.parse(JSON.parse(readFileSync(join(process.cwd(), "content/lessons/bepc-math/bepc-math-theoreme-pythagore.json"), "utf8")));
  const withLab = (lab: unknown) => lessonSchema.parse({ ...base, blocks: [lab, ...base.blocks] });
  const lab = { type: "lab", title: "Droite", params: [{ name: "a", label: "pente", min: -3, max: 3, step: 0.5, value: 1 }], plot: { xMin: -5, xMax: 5, yMin: -5, yMax: 5, curves: [{ expr: "a*x" }] }, outputs: [{ label: "f(2)", expr: "2*a" }] };
  it("accepte un lab valide", () => expect(lessonProblems(withLab(lab)).filter((p) => p.startsWith("lab"))).toEqual([]));
  it("signale une variable inconnue", () => {
    expect(lessonProblems(withLab({ ...lab, outputs: [{ label: "?", expr: "2*z" }] })).some((p) => p.includes("variable inconnue z"))).toBe(true);
  });
});
