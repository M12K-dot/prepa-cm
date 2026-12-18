// Titres des sujets au format des épreuves APC actuelles (2022 →), relevé sur des sujets réels :
// docs/formats-epreuves-actuelles.md. Ne touche ni aux questions ni aux points : seulement aux intitulés.
import type { PaperBlock, PaperPart, PaperSeed } from "./paper-kit.mts";

// Histoire, géographie, ECM et philosophie : la partie B s'appelle « évaluation de l'agir compétent ».
const AGIR = new Set(["HIST", "GEO", "ECM", "PHILO"]);
// Physique-chimie : trois exercices de ressources nommés par niveau taxonomique ; SVT : savoirs puis savoir-faire.
const PCT_LEVELS: [string, string][] = [["Vérification des savoirs", "Checking knowledge"], ["Application des savoirs", "Applying knowledge"], ["Utilisation des savoirs", "Using knowledge"]];
const SVT_LEVELS: [string, string][] = [["Évaluation des savoirs", "Assessment of knowledge"], ["Évaluation des savoir-faire", "Assessment of skills"]];

const pointsOf = (blocks: PaperBlock[]) => blocks.flatMap((b) => b.questions).reduce((s, q) => s + (q.points ?? 1), 0);
const fmt = (n: number) => String(n).replace(".", ",");

// « Exercice 2 – Nombres complexes (4 points) » → « Exercice 2 : Application des savoirs – Nombres complexes (4 points) ».
function levelTitle(b: PaperBlock, [fr, en]: [string, string]): PaperBlock {
  if (/savoir/i.test(b.titleFr)) return b;
  const m = b.titleFr.match(/^Exercice (\d+) – (.+)$/);
  const e = b.titleEn.match(/^Exercise (\d+) – (.+)$/);
  if (!m || !e) return b;
  return { ...b, titleFr: `Exercice ${m[1]} : ${fr} – ${m[2]}`, titleEn: `Exercise ${e[1]}: ${en} – ${e[2]}` };
}

// « Situation – Le compte de Paul (6 points) » → « Situation problème : Le compte de Paul (6 points) ».
function situationTitle(b: PaperBlock): PaperBlock {
  return {
    ...b,
    titleFr: b.titleFr.replace(/^Situation(?: (\d+))? – /, (_, n) => `Situation problème${n ? ` ${n}` : ""} : `),
    titleEn: b.titleEn.replace(/^Situation(?: (\d+))? – /, (_, n) => `Problem situation${n ? ` ${n}` : ""}: `),
  };
}

function levelsFor(subject: string, blocks: number): [string, string][] | null {
  if ((subject === "PHY" || subject === "CHI") && blocks === 3) return PCT_LEVELS;
  if (subject === "SVT" && blocks === 2) return SVT_LEVELS;
  return null;
}

function formatPart(part: PaperPart, subject: string): PaperPart {
  const pts = fmt(pointsOf(part.blocks));
  if (/^Partie A\b/.test(part.titleFr)) {
    const levels = levelsFor(subject, part.blocks.length);
    return {
      titleFr: `PARTIE A : ÉVALUATION DES RESSOURCES (${pts} points)`,
      titleEn: `PART A: ASSESSMENT OF RESOURCES (${pts} marks)`,
      blocks: levels ? part.blocks.map((b, i) => levelTitle(b, levels[i])) : part.blocks,
    };
  }
  if (/^Partie B\b/.test(part.titleFr)) {
    const agir = AGIR.has(subject);
    return {
      titleFr: `PARTIE B : ÉVALUATION ${agir ? "DE L'AGIR COMPÉTENT" : "DES COMPÉTENCES"} (${pts} points)`,
      titleEn: `PART B: ASSESSMENT OF ${agir ? "COMPETENT ACTION" : "COMPETENCES"} (${pts} marks)`,
      blocks: part.blocks.map(situationTitle),
    };
  }
  return part; // français, littérature, anglais, GCE, concours : leurs rubriques propres sont gardées
}

export function currentFormat(p: PaperSeed): PaperSeed {
  return { ...p, parts: p.parts.map((part) => formatPart(part, p.subject)) };
}
