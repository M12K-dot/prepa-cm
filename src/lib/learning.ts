// Logique pédagogique pure (sans base) : correction, maîtrise, plan J-90, classement.

import { gradeFraction, type Gradable } from "./grading";

export { parseNumber, type Choice, type Gradable } from "./grading";

// Réponse entièrement juste (sert à la maîtrise et au plan) ; les points partiels comptent dans la note d'épreuve.
export function gradeAnswer(ex: Gradable, answer: string): boolean {
  return gradeFraction(ex, answer) >= 0.999;
}

// ───── Maîtrise et répétition espacée (SM-2 simplifié) ─────

export interface MasteryState {
  score: number; // 0..1
  reps: number;
  ease: number;
  intervalDays: number;
  dueAt: Date;
}

const DAY_MS = 86_400_000;

export function initialMastery(diagnosticCorrect: boolean, now: Date): MasteryState {
  return { score: diagnosticCorrect ? 0.7 : 0.15, reps: diagnosticCorrect ? 1 : 0, ease: 2.5, intervalDays: 1, dueAt: new Date(now.getTime() + DAY_MS) };
}

export function updateMastery(prev: MasteryState, correct: boolean, now: Date): MasteryState {
  const score = Math.round((0.7 * prev.score + 0.3 * (correct ? 1 : 0)) * 1000) / 1000;
  if (!correct) return { score, reps: 0, ease: Math.max(1.3, prev.ease - 0.2), intervalDays: 1, dueAt: new Date(now.getTime() + DAY_MS) };
  const reps = prev.reps + 1;
  const intervalDays = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(prev.intervalDays * prev.ease);
  return { score, reps, ease: Math.min(3, prev.ease + 0.1), intervalDays, dueAt: new Date(now.getTime() + intervalDays * DAY_MS) };
}

export type Level = "ACQUIRED" | "FRAGILE" | "GAP";

export function classify(score: number): Level {
  return score >= 0.7 ? "ACQUIRED" : score >= 0.4 ? "FRAGILE" : "GAP";
}

// ───── Dates (fuseau de Douala, UTC+1 sans heure d'été) ─────

// Date du jour à Douala, sous forme de minuit UTC (compatible @db.Date).
export function dayInDouala(now: Date): Date {
  const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Douala" }).format(now); // AAAA-MM-JJ
  return new Date(`${ymd}T00:00:00.000Z`);
}

export function addDays(day: Date, n: number): Date {
  return new Date(day.getTime() + n * DAY_MS);
}

export function daysBetween(from: Date, to: Date): number {
  return Math.round((to.getTime() - from.getTime()) / DAY_MS);
}

// ───── Plan J-90 ─────

export interface PlanTopic {
  id: string;
  weight: number;
  score: number;
}

export interface PlanSlot {
  day: Date;
  topicId: string;
}

export const PLAN_MAX_DAYS = 90;

// Ordonnancement « stride » : chaque notion reçoit des créneaux proportionnels à poids × (1,15 − maîtrise).
// Les lacunes reviennent souvent, les acquis restent en révision espacée. Jamais deux fois la même notion le même jour.
export function buildPlan(topics: PlanTopic[], start: Date, examDay: Date, perDay: number): PlanSlot[] {
  if (topics.length === 0) return [];
  const days = Math.max(1, Math.min(PLAN_MAX_DAYS, daysBetween(start, examDay)));
  const pass = new Map(topics.map((t) => [t.id, 0]));
  const stride = new Map(topics.map((t) => [t.id, 1 / (t.weight * (1.15 - Math.min(1, Math.max(0, t.score))))]));
  const slots: PlanSlot[] = [];
  for (let d = 0; d < days; d++) {
    const used = new Set<string>();
    for (let s = 0; s < Math.min(perDay, topics.length); s++) {
      let best: PlanTopic | undefined;
      for (const t of topics) {
        if (used.has(t.id)) continue;
        if (!best || pass.get(t.id)! < pass.get(best.id)! || (pass.get(t.id) === pass.get(best.id) && t.score < best.score)) best = t;
      }
      used.add(best!.id);
      pass.set(best!.id, pass.get(best!.id)! + stride.get(best!.id)!);
      slots.push({ day: addDays(start, d), topicId: best!.id });
    }
  }
  return slots;
}

// ───── Choix de l'exercice du soir ─────

export interface Candidate {
  id: string;
  difficulty: number;
  solved: boolean; // déjà réussi par l'élève
  lastAttemptAt: Date | null;
}

// Difficulté visée selon la maîtrise ; on privilégie les exercices non réussis, puis les moins récents.
export function pickExercise(candidates: Candidate[], score: number): string | null {
  if (candidates.length === 0) return null;
  const target = 1 + Math.round(Math.min(1, Math.max(0, score)) * 3);
  const key = (c: Candidate): [number, number, number] => [c.solved ? 1 : 0, Math.abs(c.difficulty - target), c.lastAttemptAt?.getTime() ?? 0];
  return [...candidates].sort((a, b) => {
    const ka = key(a), kb = key(b);
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2] - kb[2];
  })[0].id;
}

// ───── Examen blanc et classement anonyme ─────

export function mockScore(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 20 * 100) / 100;
}

export interface RankRow {
  userId: string;
  pseudonym: string;
  score: number;
}

export interface Ranked extends RankRow {
  rank: number;
}

// Meilleure note par candidat ; ex aequo = même rang (1, 1, 3…).
export function rankScores(rows: RankRow[]): Ranked[] {
  const best = new Map<string, RankRow>();
  for (const r of rows) if (!best.has(r.userId) || best.get(r.userId)!.score < r.score) best.set(r.userId, r);
  const sorted = [...best.values()].sort((a, b) => b.score - a.score || a.pseudonym.localeCompare(b.pseudonym));
  const ranked: Ranked[] = [];
  sorted.forEach((r, i) => ranked.push({ ...r, rank: i > 0 && sorted[i - 1].score === r.score ? ranked[i - 1].rank : i + 1 }));
  return ranked;
}

// Part des candidats qui font moins bien (0..100).
export function percentile(rank: number, total: number): number {
  return total <= 1 ? 100 : Math.round(((total - rank) / (total - 1)) * 100);
}
