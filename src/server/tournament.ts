import type { Exercise, Prisma, Tournament, TournamentStatus } from "@prisma/client";
import { db } from "@/lib/db";
import { maxAnswerLength } from "@/lib/grading";
import { rateLimit } from "@/lib/rate-limit";
import { chooseExercises, makeInviteCode, normalizeInviteCode, scoreAnswers } from "@/lib/duel-logic";
import {
  botName,
  computeBracket,
  humanKey,
  playerProgress,
  TOURNAMENT_EXPIRY_DAYS,
  TOURNAMENT_MATCH_SIZE,
  TOURNAMENT_ROUNDS,
  TOURNAMENT_SIZE,
  type Bracket,
  type HumanScores,
  type MatchView,
  type Seat,
} from "@/lib/tournament-logic";
import { poolWhere } from "./duel";
import { asGradable, toCorrection, toPublic, type Correction, type Locale, type PublicExercise } from "./exercise-view";
import { queueNotification } from "./notify";

// Le tournoi est GRATUIT pour tous (comme le duel) : levier d'engagement, jamais une fonction payante.
// Toute la logique du bracket vit dans src/lib/tournament-logic.ts ; ici, seulement la couche base.

export class TournamentError extends Error {}

// Ligne de siège telle que lue en base (JSON non typé).
interface SeatRow {
  index: number;
  userId: string | null;
  scores: Prisma.JsonValue;
  answers: Prisma.JsonValue;
}

// ── Lecture du JSON des sièges (tolérante : un contenu inattendu est traité comme vide) ──
function asObject(v: Prisma.JsonValue): Record<string, unknown> {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
}
function seatScores(row: SeatRow): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(asObject(row.scores))) if (typeof v === "number") out[k] = v;
  return out;
}
function seatAnswers(row: SeatRow): Record<string, Record<string, string>> {
  const out: Record<string, Record<string, string>> = {};
  for (const [k, v] of Object.entries(asObject(row.answers))) {
    const map: Record<string, string> = {};
    for (const [ek, ev] of Object.entries(asObject(v as Prisma.JsonValue))) if (typeof ev === "string") map[ek] = ev;
    out[k] = map;
  }
  return out;
}

// Sièges pour la logique pure : un siège sans userId est un bot.
function logicSeats(seats: SeatRow[]): Seat[] {
  return seats.map((s) => ({ index: s.index, isBot: s.userId === null }));
}
// Scores humains connus, assemblés depuis tous les sièges (clé `${siège}:${tour}`).
function humanScores(seats: SeatRow[]): HumanScores {
  const out: HumanScores = {};
  for (const s of seats) {
    if (!s.userId) continue;
    for (const [round, val] of Object.entries(seatScores(s))) out[humanKey(s.index, Number(round))] = val;
  }
  return out;
}
// Questions par match = nombre tiré divisé par le nombre de tours (petit vivier → matchs plus courts).
function matchSizeOf(exerciseIds: string[]): number {
  return Math.max(1, Math.floor(exerciseIds.length / TOURNAMENT_ROUNDS));
}

async function uniqueInviteCode(): Promise<string> {
  for (let i = 0; i < 6; i++) {
    const code = makeInviteCode(Math.random);
    if (!(await db.tournament.findUnique({ where: { inviteCode: code }, select: { id: true } }))) return code;
  }
  throw new TournamentError("invite_code_collision");
}

interface Loaded {
  matchSize: number;
  bracket: Bracket;
  scores: HumanScores;
}

// Recalcule le bracket courant depuis les sièges (scores de bots déterministes, scores humains lus en base).
function buildBracket(seed: string, exerciseIds: string[], seats: SeatRow[]): Loaded {
  const matchSize = matchSizeOf(exerciseIds);
  const scores = humanScores(seats);
  const bracket = computeBracket(seed, logicSeats(seats), scores, { questions: matchSize });
  return { matchSize, bracket, scores };
}

// Passe EXPIRED un tournoi non terminé dont le délai est dépassé (affichage cohérent sans cron).
async function expireIfNeeded(t: Tournament, now: Date): Promise<TournamentStatus> {
  if ((t.status === "PENDING" || t.status === "ACTIVE") && t.expiresAt < now) {
    await db.tournament.updateMany({ where: { id: t.id, status: t.status }, data: { status: "EXPIRED" } });
    return "EXPIRED";
  }
  return t.status;
}

// Passe COMPLETED dès que la finale est résolue (un bot peut terminer le bracket sans action humaine).
// Notifie une seule fois chaque joueur humain (no-op sans numéro vérifié).
async function completeIfNeeded(t: Tournament, bracket: Bracket, seats: SeatRow[], now: Date): Promise<TournamentStatus> {
  if (t.status !== "ACTIVE" || bracket.championSeat === null) return t.status;
  const { count } = await db.tournament.updateMany({ where: { id: t.id, status: "ACTIVE" }, data: { status: "COMPLETED" } });
  if (count === 1) {
    const subject = await db.subject.findUnique({ where: { code: t.subjectCode }, select: { nameFr: true } });
    await Promise.all(
      seats.filter((s) => s.userId).map((s) => queueNotification(s.userId!, "tournament_result", { subject: subject?.nameFr ?? t.subjectCode })),
    );
  }
  return "COMPLETED";
}

// ── Création : le créateur choisit la matière ; l'examen vient de son profil (jamais du client). ──
// Sièges : place 0 = créateur, les autres = bots. 20 créations/heure/élève.
export async function createTournament(userId: string, input: { subjectCode: string }, now = new Date()): Promise<Tournament> {
  if (!(await rateLimit(`tournament:create:${userId}`, 20, 3600)).ok) throw new TournamentError("rate_limited");
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  const examCode = profile?.targetExam;
  if (!examCode) throw new TournamentError("no_profile");
  const pool = await db.exercise.findMany({ where: poolWhere(examCode, input.subjectCode), select: { id: true, topicId: true } });
  if (pool.length === 0) throw new TournamentError("no_content");

  const per = Math.min(TOURNAMENT_MATCH_SIZE, pool.length); // questions par tour (vivier petit → matchs plus courts)
  const exerciseIds = Array.from({ length: TOURNAMENT_ROUNDS }, () => chooseExercises(pool, per, Math.random)).flat();
  const inviteCode = await uniqueInviteCode();
  const seed = makeInviteCode(Math.random, 16); // graine opaque : bots, ordre du bracket, départages
  const expiresAt = new Date(now.getTime() + TOURNAMENT_EXPIRY_DAYS * 86_400_000);
  return db.tournament.create({
    data: {
      examCode,
      subjectCode: input.subjectCode,
      inviteCode,
      seed,
      size: TOURNAMENT_SIZE,
      exerciseIds,
      expiresAt,
      creatorId: userId,
      seats: { create: Array.from({ length: TOURNAMENT_SIZE }, (_, i) => ({ index: i, userId: i === 0 ? userId : null })) },
    },
  });
}

// ── L'élève rejoint par code/lien : il prend la place du premier bot libre (aucune place en plus). ──
export async function joinTournament(userId: string, rawCode: string, now = new Date()): Promise<Tournament> {
  const inviteCode = normalizeInviteCode(rawCode);
  const t = await db.tournament.findUnique({ where: { inviteCode }, include: { seats: { select: { index: true, userId: true } } } });
  if (!t) throw new TournamentError("not_found");
  if (t.seats.some((s) => s.userId === userId)) return t; // déjà inscrit : on le laisse reprendre
  if (t.status !== "PENDING") throw new TournamentError("unavailable");
  if (t.expiresAt < now) {
    await db.tournament.updateMany({ where: { id: t.id, status: "PENDING" }, data: { status: "EXPIRED" } });
    throw new TournamentError("expired");
  }
  // Prend le premier siège de bot libre ; garde atomique contre deux arrivants simultanés (on essaie le suivant).
  const botSeats = t.seats.filter((s) => s.userId === null).sort((a, b) => a.index - b.index);
  if (botSeats.length === 0) throw new TournamentError("full");
  for (const seat of botSeats) {
    const { count } = await db.tournamentSeat.updateMany({ where: { tournamentId: t.id, index: seat.index, userId: null }, data: { userId } });
    if (count === 1) return t;
  }
  throw new TournamentError("full"); // tous les bots viennent d'être pris
}

// ── Le créateur lance le tournoi : plus de remplacement de bot, le bracket démarre. ──
export async function startTournament(userId: string, tournamentId: string): Promise<void> {
  const t = await db.tournament.findUnique({ where: { id: tournamentId }, select: { creatorId: true, status: true } });
  if (!t) throw new TournamentError("not_found");
  if (t.creatorId !== userId) throw new TournamentError("forbidden");
  if (t.status !== "PENDING") return; // déjà lancé (ou terminé) : rien à faire
  await db.tournament.updateMany({ where: { id: tournamentId, status: "PENDING" }, data: { status: "ACTIVE", open: false } });
}

async function orderedExercises(ids: string[]): Promise<Exercise[]> {
  const exercises = await db.exercise.findMany({ where: { id: { in: ids } } });
  const order = new Map(ids.map((id, i) => [id, i]));
  return exercises.sort((a, b) => order.get(a.id)! - order.get(b.id)!);
}

// Ne garde que les réponses aux questions du tour, à la longueur permise par leur type.
function cleanAnswers(exercises: Exercise[], answers: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const ex of exercises) {
    const v = answers[ex.id];
    if (typeof v === "string" && v !== "") out[ex.id] = v.slice(0, maxAnswerLength(ex.kind));
  }
  return out;
}
function gradedCorrect(ex: Exercise, given: string): boolean {
  return Boolean(given) && scoreAnswers([asGradable(ex)], { x: given }, () => "x") === 1;
}

export interface TournamentOutcome {
  round: number;
  score: number;
  total: number;
  corrections: (Correction & { exerciseId: string; prompt: string })[];
}

// ── Le joueur envoie ses réponses d'un tour : on note, on écrit SUR SON SIÈGE (seul rédacteur), on avance le bracket. ──
export async function submitTournamentRound(
  userId: string,
  tournamentId: string,
  round: number,
  answers: Record<string, string>,
  locale: Locale,
  now = new Date(),
): Promise<TournamentOutcome> {
  const t = await db.tournament.findUnique({ where: { id: tournamentId }, include: { seats: true } });
  if (!t) throw new TournamentError("not_found");
  if (t.status !== "ACTIVE") throw new TournamentError("unavailable"); // salon non lancé, terminé ou expiré
  if (t.expiresAt < now) {
    await db.tournament.updateMany({ where: { id: t.id, status: "ACTIVE" }, data: { status: "EXPIRED" } });
    throw new TournamentError("expired");
  }
  const mySeat = t.seats.find((s) => s.userId === userId);
  if (!mySeat) throw new TournamentError("forbidden");

  const { bracket, scores, matchSize } = buildBracket(t.seed, t.exerciseIds, t.seats);
  const prog = playerProgress(bracket, mySeat.index, scores);
  if (prog.playRound !== round) throw new TournamentError("not_your_turn"); // pas ce tour (déjà joué, éliminé, ou tour futur)
  if (seatScores(mySeat)[String(round)] !== undefined) throw new TournamentError("already_done");

  const roundIds = t.exerciseIds.slice(round * matchSize, round * matchSize + matchSize);
  const exercises = await orderedExercises(roundIds);
  const clean = cleanAnswers(exercises, answers);
  const score = scoreAnswers(exercises.map(asGradable), clean, (_ex, i) => exercises[i].id);

  // Écriture sur mon propre siège uniquement : garde atomique sur « ce tour pas encore rendu ».
  const nextScores = { ...seatScores(mySeat), [round]: score };
  const nextAnswers = { ...seatAnswers(mySeat), [round]: clean };
  const { count } = await db.tournamentSeat.updateMany({
    where: { tournamentId: t.id, index: mySeat.index, userId },
    data: { scores: nextScores as Prisma.InputJsonValue, answers: nextAnswers as Prisma.InputJsonValue },
  });
  if (count === 0) throw new TournamentError("already_done");

  // Recalcule avec mon score tout juste écrit : si la finale tombe, on clôt et on notifie.
  const scores2 = { ...scores, [humanKey(mySeat.index, round)]: score };
  const seats2 = t.seats.map((s) => (s.index === mySeat.index ? { ...s, scores: nextScores as Prisma.JsonValue } : s));
  const bracket2 = computeBracket(t.seed, logicSeats(seats2), scores2, { questions: matchSize });
  await completeIfNeeded(t, bracket2, t.seats, now);

  return {
    round,
    score,
    total: exercises.length,
    corrections: exercises.map((ex) => {
      const given = clean[ex.id] ?? "";
      return { exerciseId: ex.id, prompt: locale === "en" ? ex.promptEn : ex.promptFr, ...toCorrection(ex, locale, given, gradedCorrect(ex, given)) };
    }),
  };
}

export type TournamentPhase = "lobby" | "play" | "wait" | "result" | "closed";

export interface SeatView {
  index: number;
  name: string; // pseudonyme (élève) ou « Bot <Nom> »
  isBot: boolean;
  isMe: boolean;
}
export interface MatchSideView {
  name: string | null; // null tant que le gagnant du match précédent n'est pas connu
  isBot: boolean;
  score: number | null;
  isMe: boolean;
  won: boolean;
}
export interface BracketMatchView {
  round: number;
  slot: number;
  a: MatchSideView;
  b: MatchSideView;
}
export interface TournamentView {
  id: string;
  status: TournamentStatus;
  subjectName: string;
  size: number;
  isCreator: boolean;
  mySeat: number;
  phase: TournamentPhase;
  playRound: number | null;
  roundTotal: number; // questions du tour courant
  roundIndex: number; // numéro de tour affiché (1..rounds)
  rounds: number;
  eliminated: boolean;
  champion: boolean;
  championName: string | null;
  inviteCode: string | null; // partagé par le créateur tant que c'est en salon
  seats: SeatView[]; // affichage du salon
  bracket: BracketMatchView[];
  exercises: PublicExercise[]; // questions à jouer (vide hors phase « play »)
}

// Tout ce dont la page d'un tournoi a besoin pour le joueur courant. null si ce n'est pas son tournoi.
export async function tournamentView(userId: string, tournamentId: string, locale: Locale, now = new Date()): Promise<TournamentView | null> {
  const t = await db.tournament.findUnique({ where: { id: tournamentId }, include: { seats: true } });
  if (!t) return null;
  const mySeat = t.seats.find((s) => s.userId === userId);
  if (!mySeat) return null;

  let status = await expireIfNeeded(t, now);
  const { bracket, scores, matchSize } = buildBracket(t.seed, t.exerciseIds, t.seats);
  if (status === "ACTIVE") status = await completeIfNeeded(t, bracket, t.seats, now);

  const humanIds = t.seats.filter((s) => s.userId).map((s) => s.userId!);
  const [subject, profiles] = await Promise.all([
    db.subject.findUnique({ where: { code: t.subjectCode }, select: { nameFr: true, nameEn: true } }),
    db.studentProfile.findMany({ where: { userId: { in: humanIds } }, select: { userId: true, pseudonym: true } }),
  ]);
  const pseudo = new Map(profiles.map((p) => [p.userId, p.pseudonym]));
  const seatRow = (i: number) => t.seats.find((s) => s.index === i);
  const nameOf = (seat: number | null): string | null => {
    if (seat === null) return null;
    const row = seatRow(seat);
    if (!row) return null;
    return row.userId ? pseudo.get(row.userId) ?? "—" : `Bot ${botName(t.seed, seat)}`;
  };
  const isBotSeat = (seat: number) => seatRow(seat)?.userId == null;

  const prog = playerProgress(bracket, mySeat.index, scores);
  const phase: TournamentPhase =
    status === "EXPIRED" ? "closed"
    : status === "PENDING" ? "lobby"
    : prog.playRound !== null ? "play"
    : prog.waiting ? "wait"
    : prog.champion || prog.eliminated ? "result"
    : "wait";

  const roundIds = prog.playRound !== null ? t.exerciseIds.slice(prog.playRound * matchSize, prog.playRound * matchSize + matchSize) : [];
  const exercises = roundIds.length ? await orderedExercises(roundIds) : [];

  const side = (s: MatchView["a"]): MatchSideView => ({
    name: nameOf(s.seat),
    isBot: s.seat !== null && isBotSeat(s.seat),
    score: s.score,
    isMe: s.seat === mySeat.index,
    won: false,
  });
  const bracketView: BracketMatchView[] = bracket.matches.map((m) => {
    const a = side(m.a);
    const b = side(m.b);
    if (m.winnerSeat !== null) {
      a.won = m.a.seat === m.winnerSeat;
      b.won = m.b.seat === m.winnerSeat;
    }
    return { round: m.round, slot: m.slot, a, b };
  });

  return {
    id: t.id,
    status,
    subjectName: subject ? (locale === "en" ? subject.nameEn : subject.nameFr) : t.subjectCode,
    size: t.size,
    isCreator: t.creatorId === userId,
    mySeat: mySeat.index,
    phase,
    playRound: prog.playRound,
    roundTotal: matchSize,
    roundIndex: (prog.playRound ?? prog.currentMatch?.round ?? 0) + 1,
    rounds: TOURNAMENT_ROUNDS,
    eliminated: prog.eliminated,
    champion: prog.champion,
    championName: nameOf(bracket.championSeat),
    inviteCode: t.creatorId === userId && status === "PENDING" ? t.inviteCode : null,
    seats: t.seats
      .slice()
      .sort((a, b) => a.index - b.index)
      .map((s) => ({ index: s.index, name: nameOf(s.index) ?? "—", isBot: s.userId == null, isMe: s.userId === userId })),
    bracket: bracketView,
    exercises: exercises.map((e) => toPublic(e, locale)),
  };
}

export interface TournamentPollState {
  status: TournamentStatus;
  playRound: number | null;
  waiting: boolean;
  eliminated: boolean;
  champion: boolean;
  filled: number; // nombre de sièges tenus par de vrais élèves (salon)
}

// Sondage léger (salon et attente d'un adversaire humain) : le client recharge quand l'état change.
export async function pollTournament(userId: string, tournamentId: string, now = new Date()): Promise<TournamentPollState | null> {
  const t = await db.tournament.findUnique({ where: { id: tournamentId }, include: { seats: true } });
  if (!t) return null;
  const mySeat = t.seats.find((s) => s.userId === userId);
  if (!mySeat) return null;

  let status = await expireIfNeeded(t, now);
  const { bracket, scores } = buildBracket(t.seed, t.exerciseIds, t.seats);
  if (status === "ACTIVE") status = await completeIfNeeded(t, bracket, t.seats, now);
  const prog = playerProgress(bracket, mySeat.index, scores);
  return {
    status,
    playRound: prog.playRound,
    waiting: prog.waiting,
    eliminated: prog.eliminated,
    champion: prog.champion,
    filled: t.seats.filter((s) => s.userId).length,
  };
}

export interface TournamentSummary {
  id: string;
  status: TournamentStatus;
  subjectName: string;
  size: number;
  isCreator: boolean;
  outcome: "champion" | "eliminated" | "playing" | "lobby"; // état du joueur
  createdAt: Date;
}

// Liste des tournois de l'élève (créés ou rejoints), les plus récents d'abord.
export async function listTournaments(userId: string, locale: Locale, now = new Date()): Promise<TournamentSummary[]> {
  const rows = await db.tournamentSeat.findMany({
    where: { userId },
    select: { index: true, tournament: { include: { seats: true } } },
    orderBy: { tournament: { createdAt: "desc" } },
    take: 50,
  });

  // Expire en une passe les tournois périmés (affichage cohérent sans cron).
  const stale = rows.map((r) => r.tournament).filter((t) => (t.status === "PENDING" || t.status === "ACTIVE") && t.expiresAt < now);
  if (stale.length) await db.tournament.updateMany({ where: { id: { in: stale.map((t) => t.id) } }, data: { status: "EXPIRED" } });
  const staleIds = new Set(stale.map((t) => t.id));

  const codes = [...new Set(rows.map((r) => r.tournament.subjectCode))];
  const subjects = await db.subject.findMany({ where: { code: { in: codes } }, select: { code: true, nameFr: true, nameEn: true } });
  const subjectName = new Map(subjects.map((s) => [s.code, locale === "en" ? s.nameEn : s.nameFr]));

  return rows.map((r) => {
    const t = r.tournament;
    const status: TournamentStatus = staleIds.has(t.id) ? "EXPIRED" : t.status;
    const { bracket, scores } = buildBracket(t.seed, t.exerciseIds, t.seats);
    const prog = playerProgress(bracket, r.index, scores);
    const outcome: TournamentSummary["outcome"] =
      prog.champion ? "champion" : prog.eliminated ? "eliminated" : status === "PENDING" ? "lobby" : "playing";
    return {
      id: t.id,
      status,
      subjectName: subjectName.get(t.subjectCode) ?? t.subjectCode,
      size: t.size,
      isCreator: t.creatorId === userId,
      outcome,
      createdAt: t.createdAt,
    };
  });
}

// Matières de l'examen visé qui ont des questions pour un tournoi (même vivier que le duel).
export { duelSubjects as tournamentSubjects, type DuelSubject as TournamentSubject } from "./duel";
