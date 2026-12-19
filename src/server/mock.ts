import { randomUUID } from "node:crypto";
import { Prisma, type Exercise } from "@prisma/client";
import { z } from "zod";
import { db } from "@/lib/db";
import { assertMockQuota, lockQuota } from "./billing";
import { addTopicsToPlan } from "./plan";
import { gradeFraction, maxAnswerLength, rubricPoints, scoreOn20 } from "@/lib/grading";
import { percentile, rankScores, updateMastery, type Ranked } from "@/lib/learning";
import { asGradable, hideIfUnanswered, toCorrection, toFigure, toPublic, type Correction, type Figure, type FigureSeed, type Locale, type PublicExercise } from "./exercise-view";

const GRACE_SEC = 120; // marge pour une connexion lente au moment de l'envoi
const round2 = (x: number) => Math.round(x * 100) / 100;

export interface Draft {
  answers: Record<string, string>;
  flags: string[]; // questions marquées « à revoir »
  savedAt?: string; // ISO, ajouté à chaque sauvegarde
}

interface Details {
  points: Record<string, number>; // points obtenus par question
  essays: Record<string, string[]>; // critères cochés par l'élève, par rédaction
}

// Classe de l'année d'examen : ses épreuves de séquence sont proposées quand l'élève n'a pas choisi de classe.
export function classesFor(examCode: string): string[] {
  if (examCode === "BEPC") return ["CL_3E"];
  if (examCode.startsWith("PROBATOIRE_") && examCode !== "PROBATOIRE_TECH") return ["CL_1ERE"];
  if (examCode.startsWith("BAC_") && examCode !== "BAC_TECH") return ["CL_TLE"];
  if (examCode === "GCE_O") return ["FORM_5"];
  if (examCode === "GCE_A") return ["LOWER_6"];
  return examCode.startsWith("CL_") || examCode.startsWith("FORM_") || examCode === "LOWER_6" ? [examCode] : [];
}

// Classe saisie librement par l'élève (« Tle C », « 3ème », « Form 4 »…) → code de classe du catalogue.
const CLASS_PATTERNS: [RegExp, string][] = [
  [/\b(4e|4eme|quatrieme)\b/, "CL_4E"], [/\b(3e|3eme|troisieme)\b/, "CL_3E"], [/\b(2nde|2nd|seconde)\b/, "CL_2NDE"],
  [/\b(1ere|1re|premiere)\b/, "CL_1ERE"], [/\b(tle|terminale)\b/, "CL_TLE"], [/\bform\s*([345])\b/, "FORM_$1"], [/\blower\s*(6|sixth)\b/, "LOWER_6"],
];
export function classFromText(text: string | null | undefined): string[] {
  const s = (text ?? "").toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  for (const [re, code] of CLASS_PATTERNS) {
    const m = s.match(re);
    if (m) return [code.replace("$1", m[1] ?? "")];
  }
  return [];
}

// Classe dont l'élève voit les épreuves de séquence : sa classe déclarée seulement, sinon celle de l'année d'examen.
// Un candidat à un concours sans classe déclarée voit celles de Terminale.
export function sequenceClasses(examCode: string, className: string | null | undefined, track: string | null | undefined): string[] {
  const declared = classFromText(className);
  const classes = declared.length ? declared : classesFor(examCode);
  return classes.length || track !== "CONCOURS" ? classes : ["CL_TLE"];
}

// Épreuves de l'examen visé, et épreuves de séquence des classes qui y préparent.
export async function listMocks(examCode: string, classCodes: string[] = []) {
  return db.mockExam.findMany({ where: { examCode: { in: [examCode, ...classCodes] } }, orderBy: [{ subjectCode: "asc" }, { sequence: "asc" }, { id: "asc" }] });
}

// « Refaire » un sujet figé (hors SUBJECT, qui tire déjà des questions neuves à chaque tentative) renvoie vers
// un autre sujet du même examen + matière + type : jamais fait d'abord, sinon le moins récemment fait, puis par id ;
// seul de son groupe, on refait le même. Fonction pure (données passées par la page) pour qu'elle soit testable.
export interface RedoCandidate {
  id: string;
  examCode: string;
  subjectCode: string | null;
  kind: string;
  lastDoneAt: number | null; // ms du dernier passage rendu, null si jamais fait
}

export function redoTargets(mocks: RedoCandidate[]): Map<string, string> {
  const groups = new Map<string, RedoCandidate[]>();
  for (const m of mocks) {
    if (m.kind === "SUBJECT") continue; // tirage déjà varié à chaque tentative
    const key = `${m.examCode}\u0000${m.subjectCode ?? ""}\u0000${m.kind}`;
    const group = groups.get(key) ?? [];
    group.push(m);
    groups.set(key, group);
  }
  // Jamais fait avant tout le reste, puis le plus ancien passage, puis id stable.
  const rank = (a: RedoCandidate, b: RedoCandidate) =>
    (a.lastDoneAt === null ? 0 : 1) - (b.lastDoneAt === null ? 0 : 1) || (a.lastDoneAt ?? 0) - (b.lastDoneAt ?? 0) || a.id.localeCompare(b.id);
  const out = new Map<string, string>();
  for (const group of groups.values()) {
    const sorted = [...group].sort(rank);
    for (const m of group) out.set(m.id, sorted.find((c) => c.id !== m.id)?.id ?? m.id);
  }
  return out;
}

async function orderedExercises(ids: string[]): Promise<Exercise[]> {
  const exercises = await db.exercise.findMany({ where: { id: { in: ids } } });
  const order = new Map(ids.map((id, i) => [id, i]));
  return exercises.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
}

// Pause : le chrono s'arrête et le sujet est masqué. Plafond cumulé pour qu'une pause ne devienne pas une révision.
export const MAX_PAUSE_SEC = 20 * 60;
type Clocked = { startedAt: Date; pausedAt: Date | null; pausedSec: number };
const pauseSecOf = (a: Clocked, now: Date) => Math.min(MAX_PAUSE_SEC, a.pausedSec + (a.pausedAt ? Math.max(0, (now.getTime() - a.pausedAt.getTime()) / 1000) : 0));
const deadlineOf = (a: Clocked, durationMin: number, now = new Date()) => new Date(a.startedAt.getTime() + (durationMin * 60 + pauseSecOf(a, now)) * 1000);
// Questions de la copie : tirées au départ pour les épreuves par matière, sinon celles du sujet.
const idsOf = (attempt: { exerciseIds: string[] }, mock: { exerciseIds: string[] }) => (attempt.exerciseIds.length ? attempt.exerciseIds : mock.exerciseIds);

// Hasard reproductible par copie : l'ordre des choix ne bouge pas quand l'élève recharge la page.
function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
function shuffled<T>(items: T[], rnd: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Épreuve par matière : chaque question est remplacée par une question de la même notion et du même type,
// jamais vue par l'élève si possible, la moins servie aux autres en premier. Deux copies sont rarement identiques.
async function drawSubjectExercises(userId: string, base: Exercise[]): Promise<string[]> {
  const topicIds = [...new Set(base.map((e) => e.topicId))];
  const [pool, seen] = await Promise.all([
    db.exercise.findMany({ where: { topicId: { in: topicIds }, source: { not: "PAPER" }, lessonId: null }, select: { id: true, topicId: true, kind: true } }),
    db.attempt.findMany({ where: { userId, exercise: { topicId: { in: topicIds } } }, select: { exerciseId: true }, distinct: ["exerciseId"] }),
  ]);
  const served = await db.attempt.groupBy({ by: ["exerciseId"], where: { context: "MOCK", exerciseId: { in: pool.map((e) => e.id) } }, _count: { _all: true } });
  const seenIds = new Set(seen.map((s) => s.exerciseId));
  const uses = new Map(served.map((s) => [s.exerciseId, s._count._all]));
  const taken = new Set<string>();
  return base.map((orig) => {
    const same = pool.filter((e) => e.topicId === orig.topicId && e.kind === orig.kind && !taken.has(e.id));
    const fresh = same.filter((e) => !seenIds.has(e.id));
    const pick = (fresh.length ? fresh : same)
      .map((e) => ({ id: e.id, uses: uses.get(e.id) ?? 0, tie: Math.random() }))
      .sort((a, b) => a.uses - b.uses || a.tie - b.tie)[0]?.id ?? orig.id;
    taken.add(pick);
    return pick;
  });
}

// Mise en page d'un sujet structuré (sujet type examen, séquence) : partie, puis exercice avec énoncé commun.
export interface MockHeading {
  part?: string;
  block?: { title: string; stem: string; figure: Figure | null };
}
interface SectionSeed {
  titleFr: string;
  titleEn: string;
  blocks: { titleFr: string; titleEn: string; stemFr: string; stemEn: string; figure: FigureSeed | null; exerciseIds: string[] }[];
}

// En-têtes à afficher avant certaines questions, indexés par id de la première question concernée.
export function mockHeadings(sections: unknown, locale: Locale): Record<string, MockHeading> {
  const out: Record<string, MockHeading> = {};
  const en = locale === "en";
  for (const sec of (sections as SectionSeed[] | null) ?? []) {
    sec.blocks.forEach((b, i) => {
      const first = b.exerciseIds[0];
      if (!first) return;
      out[first] = {
        part: i === 0 ? (en ? sec.titleEn : sec.titleFr) : undefined,
        block: { title: en ? b.titleEn : b.titleFr, stem: en ? b.stemEn : b.stemFr, figure: toFigure(b.figure, locale) },
      };
    });
  }
  return out;
}

export interface StartedMock {
  attemptId: string;
  durationMin: number;
  startedAt: Date;
  deadline: Date;
  exercises: PublicExercise[];
  headings: Record<string, MockHeading>;
  draft: Draft;
  paused: boolean;
  pauseLeftSec: number; // pause encore permise
}

export async function startMock(userId: string, mockExamId: string, locale: Locale, now = new Date()): Promise<StartedMock> {
  const mock = await db.mockExam.findUnique({ where: { id: mockExamId } });
  if (!mock) throw new Error("mock_not_found");
  const open = await db.mockAttempt.findFirst({ where: { userId, mockExamId, submittedAt: null }, orderBy: { startedAt: "desc" } });
  const reuse = open && now.getTime() < deadlineOf(open, mock.durationMin, now).getTime() + GRACE_SEC * 1000;
  let attempt = reuse ? open : null;
  if (!attempt) {
    const drawn = mock.kind === "SUBJECT" ? await drawSubjectExercises(userId, await orderedExercises(mock.exerciseIds)) : [];
    attempt = await db.$transaction(async (tx) => {
      await lockQuota(tx, userId);
      await assertMockQuota(userId, now, tx);
      return tx.mockAttempt.create({ data: { userId, mockExamId, exerciseIds: drawn } });
    });
  }
  const rnd = seededRandom(attempt.id);
  const exercises = (await orderedExercises(idsOf(attempt, mock))).map((e) => {
    const pub = toPublic(e, locale);
    return { ...pub, choices: shuffled(pub.choices, rnd), targets: shuffled(pub.targets, rnd) };
  });
  const draft = (attempt.draft as Draft | null) ?? { answers: {}, flags: [] };
  return {
    attemptId: attempt.id, durationMin: mock.durationMin, startedAt: attempt.startedAt, deadline: deadlineOf(attempt, mock.durationMin, now),
    exercises, headings: mockHeadings(mock.sections, locale), draft,
    paused: Boolean(attempt.pausedAt), pauseLeftSec: Math.round(MAX_PAUSE_SEC - pauseSecOf(attempt, now)),
  };
}

// Met en pause ou reprend la copie. Renvoie la nouvelle heure de fin (le temps de pause est rendu, dans la limite du plafond).
export async function setMockPause(userId: string, attemptId: string, pause: boolean, now = new Date()): Promise<{ deadline: Date; paused: boolean; pauseLeftSec: number }> {
  const attempt = await db.mockAttempt.findFirst({ where: { id: attemptId, userId, submittedAt: null }, include: { mockExam: true } });
  if (!attempt) throw new Error("attempt_not_found");
  if (now.getTime() > deadlineOf(attempt, attempt.mockExam.durationMin, now).getTime()) throw new Error("time_over");
  let data: { pausedAt: Date | null; pausedSec?: number } | null = null;
  if (pause && !attempt.pausedAt && attempt.pausedSec < MAX_PAUSE_SEC) data = { pausedAt: now };
  if (!pause && attempt.pausedAt) data = { pausedAt: null, pausedSec: Math.round(pauseSecOf(attempt, now)) };
  const next = data ? await db.mockAttempt.update({ where: { id: attempt.id }, data }) : attempt;
  return { deadline: deadlineOf(next, attempt.mockExam.durationMin, now), paused: Boolean(next.pausedAt), pauseLeftSec: Math.round(MAX_PAUSE_SEC - pauseSecOf(next, now)) };
}

// Garde seulement les réponses aux questions de l'épreuve, à la longueur permise par leur type.
function cleanAnswers(exercises: Exercise[], answers: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const ex of exercises) {
    const v = answers[ex.id];
    if (typeof v === "string" && v !== "") out[ex.id] = v.slice(0, maxAnswerLength(ex.kind));
  }
  return out;
}

export const draftSchema = z.object({
  answers: z.record(z.string().max(64), z.string().max(6000)),
  flags: z.array(z.string().max(64)).max(200),
});

// Sauvegarde automatique de la copie. Refusée après la fin de l'épreuve (+ marge) : la copie est figée.
export async function saveDraft(userId: string, attemptId: string, draft: Draft, now = new Date()): Promise<boolean> {
  const attempt = await db.mockAttempt.findFirst({ where: { id: attemptId, userId, submittedAt: null }, include: { mockExam: true } });
  if (!attempt) return false;
  if (now.getTime() > deadlineOf(attempt, attempt.mockExam.durationMin, now).getTime() + GRACE_SEC * 1000) return false;
  const exercises = await db.exercise.findMany({ where: { id: { in: idsOf(attempt, attempt.mockExam) } } });
  const ids = new Set(exercises.map((e) => e.id));
  const clean = { answers: cleanAnswers(exercises, draft.answers), flags: draft.flags.filter((f) => ids.has(f)), savedAt: now.toISOString() };
  // Garde atomique : pas d'écriture si la copie vient d'être rendue.
  const { count } = await db.mockAttempt.updateMany({ where: { id: attempt.id, submittedAt: null }, data: { draft: clean as Prisma.InputJsonValue } });
  return count === 1;
}

export interface MockOutcome {
  attemptId: string;
  score: number; // sur 20
  points: number;
  maxPoints: number;
  late: boolean;
  weakTopics: { id: string; name: string }[]; // notions ratées, à retravailler
  addedToPlan: number; // notions ajoutées au plan actif
  pendingEssays: number; // rédactions à auto-évaluer
  corrections: (Correction & { exerciseId: string; prompt: string })[];
}

export async function submitMock(userId: string, attemptId: string, answers: Record<string, string>, locale: Locale, now = new Date()): Promise<MockOutcome> {
  const attempt = await db.mockAttempt.findFirst({ where: { id: attemptId, userId, submittedAt: null }, include: { mockExam: true } });
  if (!attempt) throw new Error("attempt_not_found");
  const exercises = await orderedExercises(idsOf(attempt, attempt.mockExam));
  const elapsed = (now.getTime() - attempt.startedAt.getTime()) / 1000 - pauseSecOf(attempt, now);
  const late = now.getTime() > deadlineOf(attempt, attempt.mockExam.durationMin, now).getTime() + GRACE_SEC * 1000;
  // Copie rendue hors délai : on corrige la dernière sauvegarde faite pendant l'épreuve, pas l'envoi tardif.
  const given = cleanAnswers(exercises, late ? ((attempt.draft as Draft | null)?.answers ?? {}) : answers);
  const graded = exercises.map((ex) => {
    const answer = given[ex.id] ?? "";
    const fraction = gradeFraction(asGradable(ex), answer);
    return { ex, answer, fraction, points: round2(fraction * ex.points), isCorrect: fraction >= 0.999 };
  });
  const maxPoints = round2(exercises.reduce((s, e) => s + e.points, 0));
  const points = round2(graded.reduce((s, g) => s + g.points, 0));
  const score = scoreOn20(points, maxPoints);
  const details: Details = { points: Object.fromEntries(graded.map((g) => [g.ex.id, g.points])), essays: {} };
  const perQuestion = Math.round(Math.min(elapsed, attempt.mockExam.durationMin * 60) / Math.max(1, exercises.length));

  // Les rédactions ne bougent pas la maîtrise : elles ne sont pas corrigées automatiquement.
  const auto = graded.filter((g) => g.ex.kind !== "ESSAY");
  const masteries = await db.mastery.findMany({ where: { userId, topicId: { in: auto.map((g) => g.ex.topicId) } } });
  const current = new Map(masteries.map((m) => [m.topicId, m]));
  for (const g of auto) {
    const prev = current.get(g.ex.topicId) ?? { score: 0.15, reps: 0, ease: 2.5, intervalDays: 1, dueAt: now };
    current.set(g.ex.topicId, { ...prev, ...updateMastery(prev, g.isCorrect, now) } as (typeof masteries)[number]);
  }

  await db.$transaction([
    db.mockAttempt.update({ where: { id: attempt.id }, data: { score, submittedAt: now, details: details as unknown as Prisma.InputJsonValue } }),
    ...graded.map((g) => db.attempt.create({ data: { clientId: randomUUID(), userId, exerciseId: g.ex.id, context: "MOCK", answer: g.answer, isCorrect: g.isCorrect, points: g.points, timeSpentSec: perQuestion, answeredAt: now } })),
    ...[...current.entries()].map(([topicId, m]) => {
      const data = { score: m.score, reps: m.reps, ease: m.ease, intervalDays: m.intervalDays, dueAt: m.dueAt };
      return db.mastery.upsert({ where: { userId_topicId: { userId, topicId } }, update: data, create: { userId, topicId, ...data } });
    }),
  ]);

  // Notions ratées (question auto-corrigée à moins de la moitié des points) : proposées en apprentissage.
  const weakIds = [...new Set(auto.filter((g) => g.fraction < 0.5).map((g) => g.ex.topicId))];
  const [weakTopics, addedToPlan] = await Promise.all([
    db.topic.findMany({ where: { id: { in: weakIds } }, select: { id: true, nameFr: true, nameEn: true } }),
    addTopicsToPlan(userId, weakIds, now),
  ]);

  return {
    attemptId: attempt.id,
    score,
    points,
    maxPoints,
    late,
    weakTopics: weakTopics.map((t) => ({ id: t.id, name: locale === "en" ? t.nameEn : t.nameFr })),
    addedToPlan,
    pendingEssays: graded.filter((g) => g.ex.kind === "ESSAY").length,
    corrections: graded.map((g) => {
      const c = toCorrection(g.ex, locale, g.answer, g.isCorrect, g.points);
      return { exerciseId: g.ex.id, prompt: locale === "en" ? g.ex.promptEn : g.ex.promptFr, ...(g.answer ? c : hideIfUnanswered({ ...c, given: "" })) };
    }),
  };
}

// Auto-évaluation d'une rédaction avec la grille, après lecture du corrigé type. Une seule fois par rédaction.
export async function selfAssessEssay(userId: string, attemptId: string, exerciseId: string, checked: string[]): Promise<{ score: number; points: number }> {
  const attempt = await db.mockAttempt.findFirst({ where: { id: attemptId, userId, submittedAt: { not: null } }, include: { mockExam: true } });
  const ids = attempt ? idsOf(attempt, attempt.mockExam) : [];
  if (!attempt?.submittedAt || !ids.includes(exerciseId)) throw new Error("attempt_not_found");
  const details = (attempt.details as Details | null) ?? { points: {}, essays: {} };
  if (details.essays[exerciseId]) throw new Error("already_assessed");
  const exercises = await db.exercise.findMany({ where: { id: { in: ids } } });
  const ex = exercises.find((e) => e.id === exerciseId);
  if (ex?.kind !== "ESSAY") throw new Error("not_an_essay");

  const rubric = asGradable(ex).data?.rubric ?? [];
  const got = round2(Math.min(ex.points, rubricPoints(rubric, checked)));
  const next: Details = { points: { ...details.points, [ex.id]: got }, essays: { ...details.essays, [ex.id]: checked.filter((id) => rubric.some((c) => c.id === id)) } };
  const maxPoints = exercises.reduce((s, e) => s + e.points, 0);
  const points = round2(Object.values(next.points).reduce((s, p) => s + p, 0));
  const score = scoreOn20(points, maxPoints);
  // Garde atomique sur l'état lu : deux auto-évaluations simultanées ne s'additionnent pas.
  await db.$transaction(async (tx) => {
    const { count } = await tx.mockAttempt.updateMany({ where: { id: attempt.id, details: { equals: attempt.details ?? Prisma.DbNull } }, data: { score, details: next as unknown as Prisma.InputJsonValue } });
    if (count === 0) throw new Error("already_assessed");
    await tx.attempt.updateMany({ where: { userId, exerciseId: ex.id, context: "MOCK", answeredAt: attempt.submittedAt! }, data: { points: got } });
  });
  return { score, points };
}

export interface Ranking {
  total: number;
  top: Ranked[];
  me: (Ranked & { percentile: number }) | null;
}

// Classement anonyme par examen : pseudonymes uniquement, meilleure note de chaque candidat.
export async function examRanking(examCode: string, userId: string | null, topN = 20): Promise<Ranking> {
  const rows = await db.mockAttempt.findMany({
    where: { mockExam: { examCode }, submittedAt: { not: null }, score: { not: null }, user: { profile: { isNot: null } } },
    select: { userId: true, score: true, user: { select: { profile: { select: { pseudonym: true } } } } },
  });
  const ranked = rankScores(rows.map((r) => ({ userId: r.userId, pseudonym: r.user.profile!.pseudonym, score: r.score! })));
  const mine = userId ? ranked.find((r) => r.userId === userId) : undefined;
  // userId ne sort jamais vers le client : on le retire des lignes publiques.
  const strip = (r: Ranked): Ranked => ({ ...r, userId: r.userId === userId ? "me" : "" });
  return { total: ranked.length, top: ranked.slice(0, topN).map(strip), me: mine ? { ...strip(mine), percentile: percentile(mine.rank, ranked.length) } : null };
}
