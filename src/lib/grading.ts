// Correction automatique de tous les types de questions, sans base : renvoie une fraction de 0 à 1 (points partiels).

export type ExerciseKindName = "MCQ" | "NUMERIC" | "TRUE_FALSE" | "MULTI" | "CLOZE" | "MATCH" | "ORDER" | "ESSAY";

export interface Choice {
  id: string;
  label: string;
  labelEn?: string;
  whyWrongFr?: string;
  whyWrongEn?: string;
}

export interface Item {
  id: string;
  label: string;
  labelEn?: string;
}

export interface Blank {
  accept: string[]; // réponses acceptées (casse, accents et espaces ignorés)
  numeric?: boolean; // compare des nombres (« 0,5 » = « 1/2 »)
  tolerance?: number; // écart relatif accepté si numeric
}

export interface Criterion {
  id: string;
  fr: string;
  en: string;
  points: number;
}

// Données propres à chaque type, stockées dans Exercise.data.
export interface ExerciseData {
  blanks?: Blank[]; // CLOZE : les trous sont notés [1], [2]… dans l'énoncé
  left?: Item[]; // MATCH
  right?: Item[]; // MATCH
  items?: Item[]; // ORDER : éléments dans l'ordre d'affichage (mélangé)
  rubric?: Criterion[]; // ESSAY : grille d'auto-évaluation
}

export interface Gradable {
  kind: ExerciseKindName;
  answer: string;
  tolerance: number | null;
  choices: Choice[] | null;
  data?: ExerciseData | null;
}

// Longueur maximale d'une réponse envoyée, selon le type.
export const MAX_ANSWER = 6000;
export const maxAnswerLength = (kind: ExerciseKindName) => (kind === "ESSAY" ? MAX_ANSWER : 500);

// Accepte « 0,5 », « 0.5 », « 1/2 », « -3 ». null si illisible.
export function parseNumber(input: string): number | null {
  const s = input.trim().replace(/\s/g, "").replace(",", ".");
  const frac = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s);
  if (frac) return Number(frac[2]) === 0 ? null : Number(frac[1]) / Number(frac[2]);
  return /^-?\d+(?:\.\d+)?(?:e-?\d+)?$/i.test(s) ? Number(s) : null;
}

function closeEnough(given: number, expected: number, tol: number): boolean {
  return Math.abs(given - expected) <= Math.max(Math.abs(expected) * tol, 1e-9);
}

// Texte comparé sans casse, accents, ponctuation finale ni espaces multiples.
export function normalizeText(s: string): string {
  return s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/\s+/g, " ").trim().replace(/\s*[.;!?]+$/, "");
}

function parseJson<T>(raw: string, ok: (v: unknown) => v is T): T | null {
  try {
    const v: unknown = JSON.parse(raw);
    return ok(v) ? v : null;
  } catch {
    return null;
  }
}
const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === "string");
const isStringMap = (v: unknown): v is Record<string, string> =>
  typeof v === "object" && v !== null && !Array.isArray(v) && Object.values(v).every((x) => typeof x === "string");

export const splitIds = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
export const parseList = (raw: string) => parseJson(raw, isStringArray);
export const parseMap = (raw: string) => parseJson(raw, isStringMap);

// Plus longue sous-suite commune : un seul élément mal placé ne coûte qu'un élément.
function lcs(a: string[], b: string[]): number {
  const row = new Array<number>(b.length + 1).fill(0);
  for (const x of a) {
    let prev = 0;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = x === b[j - 1] ? prev + 1 : Math.max(row[j], row[j - 1]);
      prev = tmp;
    }
  }
  return row[b.length];
}

function blankOk(blank: Blank, given: string): boolean {
  if (blank.numeric) {
    const n = parseNumber(given);
    return n !== null && blank.accept.some((a) => {
      const e = parseNumber(a);
      return e !== null && closeEnough(n, e, blank.tolerance ?? 0.001);
    });
  }
  const g = normalizeText(given);
  return g !== "" && blank.accept.some((a) => normalizeText(a) === g);
}

export function gradeFraction(ex: Gradable, answer: string): number {
  switch (ex.kind) {
    case "MCQ":
    case "TRUE_FALSE":
      return answer === ex.answer ? 1 : 0;
    case "NUMERIC": {
      const given = parseNumber(answer);
      const expected = parseNumber(ex.answer);
      return given !== null && expected !== null && closeEnough(given, expected, ex.tolerance ?? 0.001) ? 1 : 0;
    }
    case "MULTI": {
      // Bonne case cochée : +1/k ; mauvaise case cochée : −1/k ; jamais en dessous de 0.
      const expected = new Set(splitIds(ex.answer));
      const given = new Set(splitIds(answer));
      let net = 0;
      for (const id of given) net += expected.has(id) ? 1 : -1;
      return expected.size ? Math.max(0, net) / expected.size : 0;
    }
    case "CLOZE": {
      const blanks = ex.data?.blanks ?? [];
      const given = parseList(answer) ?? [];
      return blanks.length ? blanks.filter((b, i) => blankOk(b, given[i] ?? "")).length / blanks.length : 0;
    }
    case "MATCH": {
      const expected = parseMap(ex.answer) ?? {};
      const given = parseMap(answer) ?? {};
      const keys = Object.keys(expected);
      return keys.length ? keys.filter((k) => given[k] === expected[k]).length / keys.length : 0;
    }
    case "ORDER": {
      const expected = splitIds(ex.answer);
      return expected.length ? lcs(expected, splitIds(answer)) / expected.length : 0;
    }
    case "ESSAY":
      return 0; // notée par l'élève avec la grille, après l'envoi
  }
}

// Points d'une rédaction à partir des critères cochés par l'élève (identifiants inconnus ignorés).
export function rubricPoints(rubric: Criterion[], checked: string[]): number {
  const ids = new Set(checked);
  return rubric.filter((c) => ids.has(c.id)).reduce((s, c) => s + c.points, 0);
}

// Note sur 20, arrondie au centième.
export function scoreOn20(points: number, total: number): number {
  return total > 0 ? Math.round((points / total) * 2000) / 100 : 0;
}
