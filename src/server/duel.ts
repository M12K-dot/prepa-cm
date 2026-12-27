import type { Duel, DuelMode, Exercise, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { maxAnswerLength } from "@/lib/grading";
import { rateLimit } from "@/lib/rate-limit";
import {
  chooseExercises,
  duelWinner,
  DUEL_EXPIRY_DAYS,
  DUEL_MATCH_TTL_SEC,
  DUEL_SIZE,
  makeInviteCode,
  normalizeInviteCode,
  scoreAnswers,
  type DuelWinner,
} from "@/lib/duel-logic";
import { asGradable, toCorrection, toPublic, type Correction, type Locale, type PublicExercise } from "./exercise-view";
import { queueNotification } from "./notify";

// Le duel est GRATUIT pour tous (aucun quota de formule) : c'est un levier d'engagement, pas une fonction payante.

// Vivier d'une matière pour un examen : banque d'entraînement, hors sujets d'examen et activités de cours (comme le diagnostic).
// Exporté pour être réutilisé à l'identique par le tournoi (src/server/tournament.ts) : même exclusion ESSAY.
export const poolWhere = (examCode: string, subjectCode: string): Prisma.ExerciseWhereInput => ({
  source: { not: "PAPER" },
  lessonId: null,
  kind: { not: "ESSAY" }, // la rédaction n'est pas auto-corrigée (gradeFraction ESSAY = 0) : jamais en duel, sinon score 0/5
  topic: { subjectCode, examCodes: { has: examCode } },
});

export interface DuelSubject {
  code: string;
  name: string;
}

// Matières de l'examen visé qui ont des questions pour un duel.
export async function duelSubjects(examCode: string, locale: Locale): Promise<DuelSubject[]> {
  const subjects = await db.subject.findMany({
    where: { topics: { some: { examCodes: { has: examCode }, exercises: { some: { source: { not: "PAPER" }, lessonId: null, kind: { not: "ESSAY" } } } } } },
    orderBy: { code: "asc" },
  });
  return subjects.map((s) => ({ code: s.code, name: locale === "en" ? s.nameEn : s.nameFr })).sort((a, b) => a.name.localeCompare(b.name, locale));
}

async function uniqueInviteCode(): Promise<string> {
  for (let i = 0; i < 6; i++) {
    const code = makeInviteCode(Math.random);
    if (!(await db.duel.findUnique({ where: { inviteCode: code }, select: { id: true } }))) return code;
  }
  throw new Error("invite_code_collision");
}

export class DuelError extends Error {}

// Crée un défi : le défieur choisit matière et mode ; l'examen vient de son profil (jamais du client).
// Débit limité : 20 invitations par heure et par élève.
export async function createDuel(userId: string, input: { mode: DuelMode; subjectCode: string }, now = new Date()): Promise<Duel> {
  if (!(await rateLimit(`duel:create:${userId}`, 20, 3600)).ok) throw new DuelError("rate_limited");
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  const examCode = profile?.targetExam;
  if (!examCode) throw new DuelError("no_profile");
  const pool = await db.exercise.findMany({ where: poolWhere(examCode, input.subjectCode), select: { id: true, topicId: true } });
  if (pool.length === 0) throw new DuelError("no_content");
  const exerciseIds = chooseExercises(pool, DUEL_SIZE, Math.random);
  const inviteCode = await uniqueInviteCode();
  const expiresAt = new Date(now.getTime() + DUEL_EXPIRY_DAYS * 86_400_000);
  return db.duel.create({ data: { mode: input.mode, examCode, subjectCode: input.subjectCode, challengerId: userId, inviteCode, exerciseIds, expiresAt } });
}

// Matching « comme un jeu vidéo » : on attribue à l'élève un défi ouvert en attente qui correspond
// (même examen, matière, mode ; adversaire en ligne), sinon on crée le sien et il attend un adversaire.
// En ligne (LIVE) = défi ouvert dont le TTL court est prolongé à chaque sondage : un joueur hors ligne
// n'est plus appariable. Aucune donnée perso : on ne connaît que le pseudonyme (public mineur).
export async function findMatch(userId: string, input: { mode: DuelMode; subjectCode: string }, now = new Date()): Promise<Duel> {
  if (!(await rateLimit(`duel:create:${userId}`, 20, 3600)).ok) throw new DuelError("rate_limited");
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  const examCode = profile?.targetExam;
  if (!examCode) throw new DuelError("no_profile");
  const pool = await db.exercise.findMany({ where: poolWhere(examCode, input.subjectCode), select: { id: true, topicId: true } });
  if (pool.length === 0) throw new DuelError("no_content");

  // 1) Un adversaire attend déjà pour ces conditions : on le rejoint (le plus ancien d'abord).
  const waiting = await db.duel.findFirst({
    where: { open: true, status: "PENDING", opponentId: null, mode: input.mode, examCode, subjectCode: input.subjectCode, challengerId: { not: userId }, expiresAt: { gt: now } },
    orderBy: { createdAt: "asc" },
  });
  if (waiting) {
    const { count } = await db.duel.updateMany({ where: { id: waiting.id, opponentId: null, status: "PENDING" }, data: { opponentId: userId, status: "ACTIVE" } });
    if (count === 1) return { ...waiting, opponentId: userId, status: "ACTIVE" };
    // course perdue (un autre l'a pris à l'instant) : on crée le nôtre ci-dessous.
  }

  // 2) Personne en attente : on crée un défi ouvert et on patiente (le salon sonde jusqu'à l'arrivée d'un adversaire).
  const ttlMs = input.mode === "LIVE" ? DUEL_MATCH_TTL_SEC * 1000 : DUEL_EXPIRY_DAYS * 86_400_000;
  const exerciseIds = chooseExercises(pool, DUEL_SIZE, Math.random);
  const inviteCode = await uniqueInviteCode();
  return db.duel.create({ data: { mode: input.mode, examCode, subjectCode: input.subjectCode, challengerId: userId, inviteCode, exerciseIds, expiresAt: new Date(now.getTime() + ttlMs), open: true } });
}

// File d'attente visible : nombre d'adversaires en ligne qui attendent pour ces conditions (soi exclu).
// En ligne = défi ouvert PENDING dont le TTL court n'est pas dépassé (prolongé à chaque sondage du salon).
export async function waitingCount(userId: string, input: { mode: DuelMode; subjectCode: string }, now = new Date()): Promise<number> {
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  const examCode = profile?.targetExam;
  if (!examCode) return 0;
  return db.duel.count({
    where: { open: true, status: "PENDING", opponentId: null, mode: input.mode, examCode, subjectCode: input.subjectCode, challengerId: { not: userId }, expiresAt: { gt: now } },
  });
}

// L'invité rejoint par code (ou lien) : aucun système d'amis. Il devient l'adversaire et le duel passe ACTIVE.
export async function joinDuel(userId: string, rawCode: string, now = new Date()): Promise<Duel> {
  const inviteCode = normalizeInviteCode(rawCode);
  const duel = await db.duel.findUnique({ where: { inviteCode } });
  if (!duel) throw new DuelError("not_found");
  if (duel.challengerId === userId) throw new DuelError("own_duel");
  if (duel.opponentId === userId) return duel; // déjà rejoint : on le laisse reprendre
  if (duel.opponentId) throw new DuelError("taken");
  if (duel.status !== "PENDING") throw new DuelError("unavailable");
  if (duel.expiresAt < now) {
    await db.duel.update({ where: { id: duel.id }, data: { status: "EXPIRED" } });
    throw new DuelError("expired");
  }
  // Garde atomique : un seul invité peut saisir le code en premier.
  const { count } = await db.duel.updateMany({ where: { id: duel.id, opponentId: null, status: "PENDING" }, data: { opponentId: userId, status: "ACTIVE" } });
  if (count === 0) throw new DuelError("taken");
  return { ...duel, opponentId: userId, status: "ACTIVE" };
}

// L'invité refuse le défi.
export async function declineDuel(userId: string, rawCode: string): Promise<void> {
  const inviteCode = normalizeInviteCode(rawCode);
  const duel = await db.duel.findUnique({ where: { inviteCode }, select: { id: true, challengerId: true, status: true } });
  if (!duel || duel.challengerId === userId || duel.status !== "PENDING") return;
  await db.duel.updateMany({ where: { id: duel.id, opponentId: null, status: "PENDING" }, data: { opponentId: userId, status: "DECLINED" } });
}

type Role = "challenger" | "opponent";
function roleOf(duel: { challengerId: string; opponentId: string | null }, userId: string): Role | null {
  if (duel.challengerId === userId) return "challenger";
  if (duel.opponentId === userId) return "opponent";
  return null;
}

async function orderedExercises(ids: string[]): Promise<Exercise[]> {
  const exercises = await db.exercise.findMany({ where: { id: { in: ids } } });
  const order = new Map(ids.map((id, i) => [id, i]));
  return exercises.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
}

// Ne garde que les réponses aux questions du duel, à la longueur permise par leur type.
function cleanAnswers(exercises: Exercise[], answers: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const ex of exercises) {
    const v = answers[ex.id];
    if (typeof v === "string" && v !== "") out[ex.id] = v.slice(0, maxAnswerLength(ex.kind));
  }
  return out;
}

// Vrai si la réponse donnée vaut la note maximale (même règle que le score).
function gradedCorrect(ex: Exercise, given: string): boolean {
  return Boolean(given) && scoreAnswers([asGradable(ex)], { x: given }, () => "x") === 1;
}

// Envoie le résultat aux deux joueurs (système de notifications existant : no-op sans numéro vérifié).
async function notifyResult(challengerId: string, opponentId: string, challengerScore: number, opponentScore: number): Promise<void> {
  const profiles = await db.studentProfile.findMany({ where: { userId: { in: [challengerId, opponentId] } }, select: { userId: true, pseudonym: true } });
  const pseudo = (id: string) => profiles.find((p) => p.userId === id)?.pseudonym ?? "—";
  await Promise.all([
    queueNotification(challengerId, "duel_result", { opponent: pseudo(opponentId), score: `${challengerScore}-${opponentScore}` }),
    queueNotification(opponentId, "duel_result", { opponent: pseudo(challengerId), score: `${opponentScore}-${challengerScore}` }),
  ]);
}

export interface DuelOutcome {
  score: number;
  total: number;
  corrections: (Correction & { exerciseId: string; prompt: string })[];
}

// Le joueur envoie ses réponses : on note, on enregistre, et si les deux ont fini le duel est COMPLETED.
export async function submitDuel(userId: string, duelId: string, answers: Record<string, string>, locale: Locale, now = new Date()): Promise<DuelOutcome> {
  const duel = await db.duel.findUnique({ where: { id: duelId } });
  if (!duel) throw new DuelError("not_found");
  const role = roleOf(duel, userId);
  if (!role) throw new DuelError("forbidden");
  if (role === "challenger" ? duel.challengerFinishedAt : duel.opponentFinishedAt) throw new DuelError("already_done");
  if (duel.status === "COMPLETED" || duel.status === "DECLINED" || duel.status === "EXPIRED") throw new DuelError("unavailable");

  const exercises = await orderedExercises(duel.exerciseIds);
  const clean = cleanAnswers(exercises, answers);
  const score = scoreAnswers(exercises.map(asGradable), clean, (_ex, i) => exercises[i].id);

  const mine = role === "challenger"
    ? { challengerAnswers: clean as Prisma.InputJsonValue, challengerScore: score, challengerFinishedAt: now, challengerProgress: exercises.length }
    : { opponentAnswers: clean as Prisma.InputJsonValue, opponentScore: score, opponentFinishedAt: now, opponentProgress: exercises.length };
  const otherDone = role === "challenger" ? Boolean(duel.opponentFinishedAt) : Boolean(duel.challengerFinishedAt);
  const completed = otherDone && Boolean(duel.opponentId);

  // Garde atomique sur « ma copie pas encore rendue » : pas de double envoi.
  const guard = role === "challenger" ? { challengerFinishedAt: null } : { opponentFinishedAt: null };
  const { count } = await db.duel.updateMany({ where: { id: duel.id, ...guard }, data: { ...mine, ...(completed ? { status: "COMPLETED" as const } : {}) } });
  if (count === 0) throw new DuelError("already_done");
  if (completed && duel.opponentId) {
    const challengerScore = role === "challenger" ? score : duel.challengerScore ?? 0;
    const opponentScore = role === "opponent" ? score : duel.opponentScore ?? 0;
    await notifyResult(duel.challengerId, duel.opponentId, challengerScore, opponentScore);
  }

  return {
    score,
    total: exercises.length,
    corrections: exercises.map((ex) => {
      const given = clean[ex.id] ?? "";
      return { exerciseId: ex.id, prompt: locale === "en" ? ex.promptEn : ex.promptFr, ...toCorrection(ex, locale, given, gradedCorrect(ex, given)) };
    }),
  };
}

export type DuelPhase = "lobby" | "play" | "wait" | "result" | "closed";

export interface DuelPlayerView {
  name: string | null; // pseudonyme, jamais l'e-mail
  score: number | null;
  finished: boolean;
  progress: number;
}

export interface DuelView {
  id: string;
  mode: DuelMode;
  status: Duel["status"];
  role: Role;
  phase: DuelPhase;
  subjectName: string;
  total: number;
  inviteCode: string | null; // partagé par le défieur tant que c'est en attente
  me: DuelPlayerView;
  opponent: DuelPlayerView;
  winner: DuelWinner | null; // seulement quand les deux ont fini
  exercises: PublicExercise[]; // questions à jouer (vide si on ne joue pas maintenant)
}

// Marque EXPIRED un duel non terminé dont le délai est dépassé.
async function expireIfNeeded(duel: Duel, now: Date): Promise<Duel> {
  if ((duel.status === "PENDING" || duel.status === "ACTIVE") && duel.expiresAt < now) {
    await db.duel.update({ where: { id: duel.id }, data: { status: "EXPIRED" } });
    return { ...duel, status: "EXPIRED" };
  }
  return duel;
}

function phaseOf(duel: Duel, role: Role, meFinished: boolean, otherFinished: boolean): DuelPhase {
  if (duel.status === "DECLINED" || duel.status === "EXPIRED") return "closed";
  if (meFinished && otherFinished) return "result";
  if (meFinished) return "wait";
  if (role === "challenger" && duel.mode === "LIVE" && duel.status === "PENDING") return "lobby";
  return "play";
}

// Tout ce dont la page d'un duel a besoin pour l'afficher au joueur courant. null si ce n'est pas son duel.
export async function duelView(userId: string, duelId: string, locale: Locale, now = new Date()): Promise<DuelView | null> {
  const found = await db.duel.findUnique({ where: { id: duelId } });
  if (!found) return null;
  const role = roleOf(found, userId);
  if (!role) return null;
  const duel = await expireIfNeeded(found, now);

  const meFinished = Boolean(role === "challenger" ? duel.challengerFinishedAt : duel.opponentFinishedAt);
  const otherFinished = Boolean(role === "challenger" ? duel.opponentFinishedAt : duel.challengerFinishedAt);
  const phase = phaseOf(duel, role, meFinished, otherFinished);

  const [subject, profiles, exerciseRows] = await Promise.all([
    db.subject.findUnique({ where: { code: duel.subjectCode }, select: { nameFr: true, nameEn: true } }),
    db.studentProfile.findMany({ where: { userId: { in: [duel.challengerId, ...(duel.opponentId ? [duel.opponentId] : [])] } }, select: { userId: true, pseudonym: true } }),
    phase === "play" ? orderedExercises(duel.exerciseIds) : Promise.resolve([] as Exercise[]),
  ]);
  const pseudo = (id: string | null) => (id ? profiles.find((p) => p.userId === id)?.pseudonym ?? null : null);
  const myId = role === "challenger" ? duel.challengerId : duel.opponentId;
  const otherId = role === "challenger" ? duel.opponentId : duel.challengerId;

  const me: DuelPlayerView = {
    name: pseudo(myId),
    score: role === "challenger" ? duel.challengerScore : duel.opponentScore,
    finished: meFinished,
    progress: role === "challenger" ? duel.challengerProgress : duel.opponentProgress,
  };
  const opponent: DuelPlayerView = {
    name: pseudo(otherId),
    score: role === "challenger" ? duel.opponentScore : duel.challengerScore,
    finished: otherFinished,
    progress: role === "challenger" ? duel.opponentProgress : duel.challengerProgress,
  };
  const winner = duel.status === "COMPLETED" ? duelWinner(duel.challengerScore ?? 0, duel.opponentScore ?? 0) : null;

  return {
    id: duel.id,
    mode: duel.mode,
    status: duel.status,
    role,
    phase,
    subjectName: subject ? (locale === "en" ? subject.nameEn : subject.nameFr) : duel.subjectCode,
    total: duel.exerciseIds.length,
    inviteCode: role === "challenger" && duel.status === "PENDING" ? duel.inviteCode : null,
    me,
    opponent,
    winner,
    exercises: exerciseRows.map((e) => toPublic(e, locale)),
  };
}

export interface DuelPollState {
  status: Duel["status"];
  meFinished: boolean;
  opponentFinished: boolean;
  opponentProgress: number;
  total: number;
}

// Sondage de l'état live : met à jour MA progression, renvoie celle de l'adversaire et le statut. Lu ~2 s en mode LIVE.
export async function pollDuel(userId: string, duelId: string, progress: number, now = new Date()): Promise<DuelPollState | null> {
  const found = await db.duel.findUnique({ where: { id: duelId } });
  if (!found) return null;
  const role = roleOf(found, userId);
  if (!role) return null;
  const duel = await expireIfNeeded(found, now);

  const meFinished = Boolean(role === "challenger" ? duel.challengerFinishedAt : duel.opponentFinishedAt);
  const clamped = Math.max(0, Math.min(progress | 0, duel.exerciseIds.length));
  const myProgress = role === "challenger" ? duel.challengerProgress : duel.opponentProgress;
  if (!meFinished && clamped > myProgress) {
    await db.duel.update({ where: { id: duel.id }, data: role === "challenger" ? { challengerProgress: clamped } : { opponentProgress: clamped } });
  }
  // Keepalive matching : tant que le joueur sonde son défi ouvert en attente, on prolonge son TTL (il reste « en ligne »).
  if (duel.open && duel.status === "PENDING") {
    await db.duel.update({ where: { id: duel.id }, data: { expiresAt: new Date(now.getTime() + DUEL_MATCH_TTL_SEC * 1000) } });
  }
  return {
    status: duel.status,
    meFinished,
    opponentFinished: Boolean(role === "challenger" ? duel.opponentFinishedAt : duel.challengerFinishedAt),
    opponentProgress: role === "challenger" ? duel.opponentProgress : duel.challengerProgress,
    total: duel.exerciseIds.length,
  };
}

export interface DuelSummary {
  id: string;
  mode: DuelMode;
  status: Duel["status"];
  role: Role;
  subjectName: string;
  opponentName: string | null;
  meScore: number | null;
  opponentScore: number | null;
  total: number;
  createdAt: Date;
}

// Liste des duels de l'élève (défis lancés et reçus), les plus récents d'abord.
export async function listDuels(userId: string, locale: Locale, now = new Date()): Promise<DuelSummary[]> {
  const duels = await db.duel.findMany({
    where: { OR: [{ challengerId: userId }, { opponentId: userId }] },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { challenger: { select: { profile: { select: { pseudonym: true } } } }, opponent: { select: { profile: { select: { pseudonym: true } } } } },
  });
  // Expire les défis périmés en une passe (affichage cohérent sans cron).
  const stale = duels.filter((d) => (d.status === "PENDING" || d.status === "ACTIVE") && d.expiresAt < now);
  if (stale.length) await db.duel.updateMany({ where: { id: { in: stale.map((d) => d.id) } }, data: { status: "EXPIRED" } });
  const staleIds = new Set(stale.map((d) => d.id));

  const subjects = await db.subject.findMany({ where: { code: { in: [...new Set(duels.map((d) => d.subjectCode))] } }, select: { code: true, nameFr: true, nameEn: true } });
  const subjectName = new Map(subjects.map((s) => [s.code, locale === "en" ? s.nameEn : s.nameFr]));

  return duels.map((d) => {
    const role: Role = d.challengerId === userId ? "challenger" : "opponent";
    return {
      id: d.id,
      mode: d.mode,
      status: staleIds.has(d.id) ? "EXPIRED" : d.status,
      role,
      subjectName: subjectName.get(d.subjectCode) ?? d.subjectCode,
      opponentName: (role === "challenger" ? d.opponent?.profile?.pseudonym : d.challenger.profile?.pseudonym) ?? null,
      meScore: role === "challenger" ? d.challengerScore : d.opponentScore,
      opponentScore: role === "challenger" ? d.opponentScore : d.challengerScore,
      total: d.exerciseIds.length,
      createdAt: d.createdAt,
    };
  });
}
