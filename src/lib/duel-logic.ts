// Logique pure du duel (sans base) : tirage des questions, note, gagnant, code d'invitation.
// Testée dans duel-logic.test.ts ; la couche base (src/server/duel.ts) s'appuie dessus.
import { gradeFraction, type Gradable } from "./grading";

export const DUEL_SIZE = 5; // nombre de questions par duel
export const DUEL_EXPIRY_DAYS = 7; // un défi non terminé expire au bout de 7 jours
export const DUEL_MATCH_TTL_SEC = 120; // matching LIVE : un défi ouvert en attente expire en 2 min, prolongé à chaque sondage (seul un joueur en ligne reste appariable)

export type DuelWinner = "challenger" | "opponent" | "draw";

// Tirage équitable de n questions dans un vivier, mélangé de façon reproductible (rng fourni pour le test).
// Répartit sur les notions quand c'est possible : un tour par notion avant d'en reprendre une.
export function chooseExercises(pool: { id: string; topicId: string }[], n: number, rng: () => number): string[] {
  const byTopic = new Map<string, string[]>();
  for (const e of shuffle(pool, rng)) {
    const list = byTopic.get(e.topicId) ?? [];
    list.push(e.id);
    byTopic.set(e.topicId, list);
  }
  const topics = shuffle([...byTopic.values()], rng);
  const out: string[] = [];
  for (let round = 0; out.length < n; round++) {
    let progressed = false;
    for (const list of topics) {
      if (round < list.length && out.length < n) {
        out.push(list[round]);
        progressed = true;
      }
    }
    if (!progressed) break; // vivier épuisé
  }
  return out;
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Nombre de bonnes réponses (une question est juste si la note vaut 1). Les réponses manquantes comptent 0.
export function scoreAnswers(exercises: Gradable[], answers: Record<string, string>, idOf: (ex: Gradable, i: number) => string): number {
  return exercises.filter((ex, i) => gradeFraction(ex, answers[idOf(ex, i)] ?? "") >= 0.999).length;
}

// Gagnant par comparaison des scores (nombre de bonnes réponses).
export function duelWinner(challengerScore: number, opponentScore: number): DuelWinner {
  if (challengerScore > opponentScore) return "challenger";
  if (opponentScore > challengerScore) return "opponent";
  return "draw";
}

// Code d'invitation court, lisible, sans caractères ambigus (0/O, 1/I/L).
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function makeInviteCode(rng: () => number, length = 6): string {
  let out = "";
  for (let i = 0; i < length; i++) out += CODE_ALPHABET[Math.floor(rng() * CODE_ALPHABET.length)];
  return out;
}

// Normalise un code saisi par l'élève (lien ou saisie) : majuscules, sans espaces ni tirets.
export function normalizeInviteCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
}
