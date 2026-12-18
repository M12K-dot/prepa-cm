import type { Exercise } from "@prisma/client";
import { parseList, parseMap, splitIds, type Choice, type ExerciseData, type ExerciseKindName, type Gradable, type Item } from "@/lib/grading";

export type Locale = "fr" | "en";

export interface Option {
  id: string;
  label: string;
}

export interface Figure {
  src: string; // data URI SVG, affiché dans <img> : aucun script de la figure ne s'exécute
  alt: string;
}

export interface RubricLine {
  id: string;
  label: string;
  points: number;
}

// Ce que voit l'élève avant de répondre : jamais la réponse ni les explications.
export interface PublicExercise {
  id: string;
  kind: ExerciseKindName;
  difficulty: number;
  points: number;
  prompt: string;
  choices: Option[]; // MCQ, MULTI
  items: Option[]; // ORDER (ordre mélangé), MATCH (colonne de gauche)
  targets: Option[]; // MATCH (colonne de droite)
  blanks: number; // CLOZE : nombre de trous [1], [2]…
  rubric: RubricLine[]; // ESSAY : grille annoncée avant d'écrire
  figure: Figure | null;
}

export interface Correction {
  isCorrect: boolean;
  given: string;
  correctLabel: string;
  whyWrong: string | null; // explication de l'erreur commise (QCM)
  steps: string[]; // corrigé pas à pas, ou corrigé type d'une rédaction
  points?: number; // points obtenus (épreuve)
  maxPoints?: number;
  rubric?: RubricLine[]; // rédaction : grille à cocher après lecture du corrigé type
  unanswered?: boolean; // épreuve : question non traitée, corrigé non montré
}

// Épreuve : une question laissée vide ne livre pas son corrigé (l'élève pourra la retenter plus tard).
export function hideIfUnanswered(c: Correction): Correction {
  return c.given ? c : { isCorrect: false, given: "", correctLabel: "", whyWrong: null, steps: [], points: c.points, maxPoints: c.maxPoints, unanswered: true };
}

export interface FigureSeed {
  svg: string;
  altFr: string;
  altEn: string;
}

const choicesOf = (ex: Exercise): Choice[] => (ex.choices as Choice[] | null) ?? [];
const dataOf = (ex: Exercise): ExerciseData => (ex.data as ExerciseData | null) ?? {};
const label = (x: Item | Choice, locale: Locale) => (locale === "en" && x.labelEn) || x.label;
const options = (xs: (Item | Choice)[] | undefined, locale: Locale): Option[] => (xs ?? []).map((x) => ({ id: x.id, label: label(x, locale) }));

export function rubricOf(ex: Exercise, locale: Locale): RubricLine[] {
  return (dataOf(ex).rubric ?? []).map((c) => ({ id: c.id, label: locale === "en" ? c.en : c.fr, points: c.points }));
}

export function asGradable(ex: Exercise): Gradable {
  return { kind: ex.kind, answer: ex.answer, tolerance: ex.tolerance, choices: choicesOf(ex), data: dataOf(ex) };
}

function figureOf(ex: Exercise, locale: Locale): Figure | null {
  return toFigure(ex.figure as FigureSeed | null, locale);
}

export function toFigure(f: FigureSeed | null | undefined, locale: Locale): Figure | null {
  if (!f?.svg) return null;
  return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(f.svg)}`, alt: locale === "en" ? f.altEn : f.altFr };
}

export function toPublic(ex: Exercise, locale: Locale): PublicExercise {
  const data = dataOf(ex);
  return {
    id: ex.id,
    kind: ex.kind,
    difficulty: ex.difficulty,
    points: ex.points,
    prompt: locale === "en" ? ex.promptEn : ex.promptFr,
    choices: options(choicesOf(ex), locale),
    items: options(ex.kind === "MATCH" ? data.left : data.items, locale),
    targets: options(data.right, locale),
    blanks: data.blanks?.length ?? 0,
    rubric: rubricOf(ex, locale),
    figure: figureOf(ex, locale),
  };
}

const TRUE_FALSE = { fr: { true: "Vrai", false: "Faux" }, en: { true: "True", false: "False" } } as const;

// Réponse (de l'élève ou attendue) rendue lisible, selon le type.
export function formatAnswer(ex: Exercise, locale: Locale, raw: string): string {
  const data = dataOf(ex);
  const byId = (xs: (Item | Choice)[] | undefined) => (id: string) => {
    const x = (xs ?? []).find((y) => y.id === id);
    return x ? label(x, locale) : id;
  };
  switch (ex.kind) {
    case "MCQ":
      return byId(choicesOf(ex))(raw);
    case "NUMERIC":
      return locale === "fr" ? raw.replace(".", ",") : raw;
    case "TRUE_FALSE":
      return raw === "true" || raw === "false" ? TRUE_FALSE[locale][raw] : raw;
    case "MULTI":
      return splitIds(raw).map(byId(choicesOf(ex))).join(" ; ");
    case "CLOZE":
      return (parseList(raw) ?? []).map((v, i) => `[${i + 1}] ${v || "—"}`).join("   ");
    case "MATCH": {
      const left = byId(data.left), right = byId(data.right);
      return Object.entries(parseMap(raw) ?? {}).map(([l, r]) => `${left(l)} → ${right(r)}`).join(" ; ");
    }
    case "ORDER":
      return splitIds(raw).map(byId(data.items)).join(" → ");
    case "ESSAY":
      return raw;
  }
}

function expectedRaw(ex: Exercise): string {
  // Texte à trous : la première réponse acceptée de chaque trou.
  if (ex.kind === "CLOZE") return JSON.stringify((dataOf(ex).blanks ?? []).map((b) => b.accept[0] ?? ""));
  return ex.answer;
}

export function toCorrection(ex: Exercise, locale: Locale, given: string, isCorrect: boolean, points?: number): Correction {
  const chosen = ex.kind === "MCQ" ? choicesOf(ex).find((c) => c.id === given) : undefined;
  const whyWrong = isCorrect || !chosen ? null : (locale === "en" ? chosen.whyWrongEn : chosen.whyWrongFr) ?? null;
  return {
    isCorrect,
    given: formatAnswer(ex, locale, given),
    correctLabel: ex.kind === "ESSAY" ? "" : formatAnswer(ex, locale, expectedRaw(ex)),
    whyWrong,
    steps: (locale === "en" ? ex.stepsEn : ex.stepsFr) as string[],
    ...(points === undefined ? {} : { points, maxPoints: ex.points }),
    ...(ex.kind === "ESSAY" ? { rubric: rubricOf(ex, locale) } : {}),
  };
}
