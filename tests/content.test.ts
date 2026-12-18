import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkContent, loadReferential } from "@/lib/content-check";
import { activitiesOf, lessonProblems, lessonSchema } from "@/lib/lesson-content";

const root = join(process.cwd(), "content");

describe("format des cours", () => {
  it("la leçon modèle respecte le format et toutes ses réponses sont acceptées par le correcteur", () => {
    const lesson = lessonSchema.parse(JSON.parse(readFileSync(join(root, "_modele", "derivation-nombre-derive.json"), "utf8")));
    expect(lessonProblems(lesson)).toEqual([]);
    expect(activitiesOf(lesson).length).toBeGreaterThanOrEqual(10);
  });

  it("repère une réponse attendue que le correcteur refuserait", () => {
    const lesson = lessonSchema.parse(JSON.parse(readFileSync(join(root, "_modele", "derivation-nombre-derive.json"), "utf8")));
    const broken = { ...lesson, blocks: lesson.blocks.map((b) => (b.type === "quiz" ? { ...b, activities: b.activities.map((a) => (a.id === "q4" ? { ...a, answer: "pas du json" } : a)) } : b)) };
    expect(lessonProblems(broken).some((p) => p.includes("q4"))).toBe(true);
  });

  it("tous les fichiers de content/ sont valides et leurs renvois résolus", () => {
    const { errors } = checkContent(root, loadReferential(root));
    expect(errors).toEqual([]);
  });
});

describe("blocs grapher et match", () => {
  const model = () => lessonSchema.parse(JSON.parse(readFileSync(join(root, "_modele", "derivation-nombre-derive.json"), "utf8")));
  // Insère un bloc avant l'évaluation finale (le quiz doit rester le dernier bloc).
  const withBlock = (block: unknown) => {
    const lesson = model();
    const blocks = [...lesson.blocks];
    blocks.splice(blocks.length - 1, 0, block as (typeof blocks)[number]); // bloc volontairement non typé : le schéma le valide ou le rejette
    return lessonSchema.parse({ ...lesson, blocks });
  };

  it("accepte un grapher f(x) valide", () => {
    const lesson = withBlock({ type: "grapher", title: "Logarithme", fx: "ln(x)", xMin: 0.1, xMax: 5, yMin: -3, yMax: 3 });
    expect(lessonProblems(lesson)).toEqual([]);
  });

  it("repère un grapher avec une variable inconnue", () => {
    const lesson = withBlock({ type: "grapher", title: "Mauvais", fx: "a*x", xMin: -5, xMax: 5, yMin: -5, yMax: 5 });
    expect(lessonProblems(lesson).some((p) => p.includes("grapher") && p.includes("a"))).toBe(true);
  });

  it("accepte un appariement aux éléments distincts", () => {
    const lesson = withBlock({ type: "match", title: "Relie", pairs: [{ left: "2+2", right: "4" }, { left: "3×3", right: "9" }] });
    expect(lessonProblems(lesson)).toEqual([]);
  });

  it("repère un appariement aux cibles en double", () => {
    const lesson = withBlock({ type: "match", title: "Ambigu", pairs: [{ left: "a", right: "x" }, { left: "b", right: "x" }] });
    expect(lessonProblems(lesson).some((p) => p.includes("match") && p.includes("droite"))).toBe(true);
  });

  it("accepte un SVG qui référence une image /dc-assets", () => {
    expect(() => withBlock({ type: "figure", svg: '<svg><image href="/dc-assets/svt/neurone.svg"/></svg>', alt: "Neurone" })).not.toThrow();
  });

  it("rejette un SVG actif ou à href externe (garde-fou XSS)", () => {
    expect(() => withBlock({ type: "figure", svg: '<svg onload="alert(1)"></svg>', alt: "x" })).toThrow();
    expect(() => withBlock({ type: "figure", svg: '<svg><script>alert(1)</script></svg>', alt: "x" })).toThrow();
    expect(() => withBlock({ type: "figure", svg: '<svg><image href="https://evil.example/x.svg"/></svg>', alt: "x" })).toThrow();
  });
});
