// Moteur adaptatif déterministe (aucune IA) : état de chaque compétence, parcours personnalisé, suite après une évaluation.
// Il part de la maîtrise déjà calculée (diagnostic, plan, exercices) : le diagnostic n'est jamais refait.

// Règles de progression, réglables ici.
export const ADAPTIVE_RULES = {
  masteredScore: 0.8, // score minimal pour « maîtrisée »…
  masteredReps: 3, // …avec au moins 3 réussites espacées d'affilée : jamais sur une seule bonne réponse
  consolidationScore: 0.6, // « en consolidation » à partir de ce score
  inProgressScore: 0.3, // en dessous, et sans réussite : « non maîtrisée »
  prereqReadyScore: 0.6, // un prérequis sous ce score passe avant la notion qui en dépend
  quizPass: 0.7, // réussite de l'évaluation de fin de leçon
  quizSolid: 0.9, // réussite nette : exercices plus difficiles
  pathLength: 8, // étapes proposées à la fois
  urgentDays: 30, // à moins d'un mois de l'examen, les notions lourdes passent devant
} as const;

export const SKILL_STATES = ["NOT_EVALUATED", "NOT_MASTERED", "IN_PROGRESS", "CONSOLIDATING", "MASTERED", "TO_REVIEW"] as const;
export type SkillState = (typeof SKILL_STATES)[number];

export interface SkillMastery {
  score: number;
  reps: number;
  dueAt: Date;
}

export function skillState(m: SkillMastery | null | undefined, now: Date, rules = ADAPTIVE_RULES): SkillState {
  if (!m) return "NOT_EVALUATED";
  if (m.score >= rules.masteredScore && m.reps >= rules.masteredReps) return m.dueAt <= now ? "TO_REVIEW" : "MASTERED";
  if (m.score >= rules.consolidationScore) return "CONSOLIDATING";
  if (m.score >= rules.inProgressScore || m.reps > 0) return "IN_PROGRESS";
  return "NOT_MASTERED";
}

const READY: SkillState[] = ["CONSOLIDATING", "MASTERED", "TO_REVIEW"];

export interface PathTopic {
  code: string;
  weight: number; // importance à l'examen
  prereqCodes: string[];
  lessons: { id: string; order: number; completed: boolean }[]; // cours publiés, dans l'ordre
}

export type StepReason = "PREREQUISITE" | "GAP" | "REVIEW" | "CONTINUE" | "DISCOVER";

export interface PathStep {
  topicCode: string;
  state: SkillState;
  reason: StepReason;
  forTopic?: string; // prérequis de quelle notion
  lessonId: string | null; // cours à ouvrir (le prochain non terminé, ou le premier pour une révision)
}

// Priorité d'une notion : lacune × poids ; révisions dues et notions entamées passent devant ; urgence à l'approche de l'examen.
function priority(t: PathTopic, state: SkillState, score: number, daysToExam: number | null, rules: typeof ADAPTIVE_RULES): number {
  const gap = state === "NOT_EVALUATED" ? 0.5 : 1 - score;
  const urgent = daysToExam !== null && daysToExam <= rules.urgentDays;
  const weight = urgent ? t.weight * t.weight : t.weight;
  const bonus = state === "TO_REVIEW" ? 1.5 : state === "IN_PROGRESS" || state === "CONSOLIDATING" ? 1.2 : 1;
  return gap * weight * bonus;
}

const reasonOf = (state: SkillState): StepReason =>
  state === "TO_REVIEW" ? "REVIEW" : state === "NOT_EVALUATED" ? "DISCOVER" : state === "IN_PROGRESS" || state === "CONSOLIDATING" ? "CONTINUE" : "GAP";

function nextLesson(t: PathTopic, state: SkillState): string | null {
  if (t.lessons.length === 0) return null;
  if (state === "TO_REVIEW") return t.lessons[0].id;
  return (t.lessons.find((l) => !l.completed) ?? t.lessons[t.lessons.length - 1]).id;
}

// Parcours : notions non maîtrisées triées par priorité, chaque prérequis fragile inséré juste avant la notion qui en dépend.
// Les notions maîtrisées sont sautées ; une notion sans cours publié n'apparaît que comme prérequis à travailler en exercices.
export function buildPath(
  topics: PathTopic[],
  mastery: Map<string, SkillMastery>,
  now: Date,
  daysToExam: number | null,
  rules = ADAPTIVE_RULES,
): PathStep[] {
  const byCode = new Map(topics.map((t) => [t.code, t]));
  const stateOf = (code: string) => skillState(mastery.get(code), now, rules);
  const scoreOf = (code: string) => mastery.get(code)?.score ?? 0;
  const ranked = topics
    .filter((t) => t.lessons.length > 0 && stateOf(t.code) !== "MASTERED")
    .map((t) => ({ t, p: priority(t, stateOf(t.code), scoreOf(t.code), daysToExam, rules) }))
    .sort((a, b) => b.p - a.p || b.t.weight - a.t.weight || a.t.code.localeCompare(b.t.code));

  const steps: PathStep[] = [];
  const placed = new Set<string>();
  const place = (t: PathTopic, trail: Set<string>, forTopic?: string) => {
    if (placed.has(t.code) || trail.has(t.code) || steps.length >= rules.pathLength) return;
    trail.add(t.code);
    for (const p of t.prereqCodes) {
      const pt = byCode.get(p);
      const ps = stateOf(p);
      // Prérequis connu, pas encore solide : il passe d'abord (s'il n'a pas été évalué, on ne bloque que s'il a des cours).
      if (pt && !READY.includes(ps) && (ps !== "NOT_EVALUATED" || pt.lessons.length > 0) && scoreOf(p) < rules.prereqReadyScore) place(pt, trail, t.code);
    }
    if (steps.length >= rules.pathLength || placed.has(t.code)) return;
    const state = stateOf(t.code);
    placed.add(t.code);
    steps.push({ topicCode: t.code, state, reason: forTopic ? "PREREQUISITE" : reasonOf(state), ...(forTopic ? { forTopic } : {}), lessonId: nextLesson(t, state) });
  };
  for (const { t } of ranked) place(t, new Set());
  return steps;
}

// Suite à donner après l'évaluation de fin de leçon.
export type Remedy =
  | "EASIER_EXERCISES" // exercices plus simples sur la même notion
  | "PREREQUISITE" // revoir d'abord un prérequis fragile
  | "SIMPLER_EXPLANATION" // relire les reformulations du cours
  | "WORKED_EXAMPLE" // exemples résolus supplémentaires
  | "MORE_PRACTICE" // exercices supplémentaires de même niveau
  | "SCHEDULED_REVIEW" // révision programmée
  | "HARDER_EXERCISES" // exercices plus difficiles
  | "APPLICATIONS" // situations variées
  | "NEXT_SKILL"; // notion suivante du parcours

export function afterQuiz(score: number, weakPrereqs: string[], rules = ADAPTIVE_RULES): { passed: boolean; remedies: Remedy[] } {
  if (score >= rules.quizSolid) return { passed: true, remedies: ["HARDER_EXERCISES", "APPLICATIONS", "NEXT_SKILL", "SCHEDULED_REVIEW"] };
  if (score >= rules.quizPass) return { passed: true, remedies: ["MORE_PRACTICE", "APPLICATIONS", "SCHEDULED_REVIEW", "NEXT_SKILL"] };
  return {
    passed: false,
    remedies: [...(weakPrereqs.length ? (["PREREQUISITE"] as Remedy[]) : []), "SIMPLER_EXPLANATION", "WORKED_EXAMPLE", "EASIER_EXERCISES", "SCHEDULED_REVIEW"],
  };
}

// Difficulté visée pour les exercices proposés après l'évaluation (1..5).
export function targetDifficulty(score: number, rules = ADAPTIVE_RULES): number {
  return score >= rules.quizSolid ? 4 : score >= rules.quizPass ? 3 : score >= 0.4 ? 2 : 1;
}

// Révision espacée des flashcards (même logique que la maîtrise : jamais acquise sur une seule réussite).
export interface CardState {
  reps: number;
  ease: number;
  intervalDays: number;
  dueAt: Date;
}
const DAY_MS = 86_400_000;
export function reviewCard(prev: CardState | null, knew: boolean, now: Date): CardState {
  const p = prev ?? { reps: 0, ease: 2.5, intervalDays: 0, dueAt: now };
  if (!knew) return { reps: 0, ease: Math.max(1.3, p.ease - 0.2), intervalDays: 1, dueAt: new Date(now.getTime() + DAY_MS) };
  const reps = p.reps + 1;
  const intervalDays = reps === 1 ? 1 : reps === 2 ? 3 : Math.max(4, Math.round(p.intervalDays * p.ease));
  return { reps, ease: Math.min(3, p.ease + 0.1), intervalDays, dueAt: new Date(now.getTime() + intervalDays * DAY_MS) };
}
