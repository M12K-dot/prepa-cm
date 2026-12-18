// Sujets type examen et épreuves de séquence : épreuves complètes au format officiel, distinctes de la banque
// d'exercices par notion. Un sujet = parties (A ressources, B compétences…) → exercices (énoncé commun) → questions.
// Les questions s'écrivent avec les raccourcis de kit.mts (mcq, num, tf, essay), jamais en diagnostic.
import type { ExerciseSeed } from "./content.mts";

export interface PaperBlock {
  topic: string; // code de la notion évaluée (maîtrise et correction), doit exister dans TOPICS
  titleFr: string; // « Exercice 1 – Fonctions (4 points) »
  titleEn: string;
  stemFr: string; // énoncé commun (contexte, données, document) ; vide si aucun
  stemEn: string;
  figure?: { svg: string; altFr: string; altEn: string };
  questions: ExerciseSeed[];
}

export interface PaperPart {
  titleFr: string; // « Partie A – Évaluation des ressources (15 points) »
  titleEn: string;
  blocks: PaperBlock[];
}

export interface PaperSeed {
  id: string; // « paper-bepc-math-1 », « seq-cl_3e-math-s2 »
  exam: string; // code EXAMS (examen visé, ou classe pour une séquence)
  subject: string; // code SUBJECTS
  kind: "PAPER" | "SEQUENCE";
  sequence?: number; // 1 à 6, séquences seulement
  titleFr: string;
  titleEn: string;
  durationMin: number; // durée officielle de l'épreuve
  parts: PaperPart[];
}

export function paper(p: PaperSeed): PaperSeed {
  return p;
}

export const paperQuestionId = (paperId: string, part: number, block: number, q: number) => `${paperId}#${part + 1}.${block + 1}.${q + 1}`;

export const paperPoints = (p: PaperSeed) =>
  p.parts.flatMap((part) => part.blocks.flatMap((b) => b.questions)).reduce((s, q) => s + (q.points ?? 1), 0);
