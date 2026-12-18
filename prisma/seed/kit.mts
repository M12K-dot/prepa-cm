// Raccourcis d'écriture des exercices (même forme que ExerciseSeed) : contenus originaux, bilingues.
import type { ChoiceSeed, ExerciseSeed, TopicSeed } from "./content.mts";

// Choix : texte neutre (formule, nombre) ou { fr, en, whyFr, whyEn } pour un libellé traduit ou une explication d'erreur.
export type C = string | { fr: string; en?: string; whyFr?: string; whyEn?: string };

interface Base {
  d: number; // difficulté 1 à 3
  diag?: boolean;
  fr: string;
  en: string;
  sFr: string[];
  sEn: string[];
  points?: number;
}

const IDS = "abcdefgh";

// Ordre d'affichage des choix d'un QCM : la bonne réponse est souvent écrite en premier, donc on fait tourner
// les choix selon l'id de l'exercice (stable d'un seed à l'autre). Les ids ne changent pas : réponse et tentatives restent valides.
// QCM à plusieurs réponses exclus : la réponse y suit l'ordre des choix.
export function displayOrder<T>(kind: string, choices: T[], exerciseId: string): T[] {
  if (kind !== "MCQ" || choices.length < 2) return choices;
  const shift = [...exerciseId].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % choices.length;
  return [...choices.slice(shift), ...choices.slice(0, shift)];
}

export function mcq(o: Base & { c: C[]; ok: number }): ExerciseSeed {
  const choices: ChoiceSeed[] = o.c.map((c, i) => {
    if (typeof c === "string") return { id: IDS[i], label: c };
    return { id: IDS[i], label: c.fr, labelEn: c.en, whyWrongFr: c.whyFr, whyWrongEn: c.whyEn };
  });
  return { kind: "MCQ", isDiagnostic: o.diag, difficulty: o.d, points: o.points, promptFr: o.fr, promptEn: o.en, choices, answer: IDS[o.ok], stepsFr: o.sFr, stepsEn: o.sEn };
}

export function num(o: Base & { ans: number | string; tol?: number }): ExerciseSeed {
  return { kind: "NUMERIC", isDiagnostic: o.diag, difficulty: o.d, points: o.points, promptFr: o.fr, promptEn: o.en, answer: String(o.ans), tolerance: o.tol, stepsFr: o.sFr, stepsEn: o.sEn };
}

// Vrai / faux (réponse "true" ou "false"), hors diagnostic comme les autres nouveaux types.
export function tf(o: Omit<Base, "diag"> & { ok: boolean }): ExerciseSeed {
  return { kind: "TRUE_FALSE", difficulty: o.d, points: o.points, promptFr: o.fr, promptEn: o.en, answer: String(o.ok), stepsFr: o.sFr, stepsEn: o.sEn };
}

// Rédaction notée par l'élève avec la grille (auto-évaluation), jamais en diagnostic.
export function essay(o: Base & { rubric: [id: string, fr: string, en: string, points: number][] }): ExerciseSeed {
  const rubric = o.rubric.map(([id, fr, en, points]) => ({ id, fr, en, points }));
  return { kind: "ESSAY", difficulty: o.d, points: o.points ?? rubric.reduce((s, r) => s + r.points, 0), promptFr: o.fr, promptEn: o.en, data: { rubric }, answer: "", stepsFr: o.sFr, stepsEn: o.sEn };
}

export const topic = (code: string, subject: string, nameFr: string, nameEn: string, weight: number, examCodes: string[], exercises: ExerciseSeed[]): TopicSeed =>
  ({ code, subject, nameFr, nameEn, weight, examCodes, exercises });
