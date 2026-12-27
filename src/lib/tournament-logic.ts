// Logique pure du tournoi (sans base) : bracket à élimination directe, scores de bots DÉTERMINISTES
// (aucune IA, aucun appel modèle), avancement des tours, suivi d'un joueur, remplacement d'un bot par un élève.
// Testée dans tournament-logic.test.ts ; la couche base (src/server/tournament.ts) s'appuie dessus.
// Le match d'un tournoi a le même format que le duel : TOURNAMENT_MATCH_SIZE questions, score = nombre de bonnes réponses.
import { DUEL_SIZE } from "./duel-logic";

export const TOURNAMENT_SIZE = 8; // joueurs (sièges) par tournoi
export const TOURNAMENT_ROUNDS = 3; // quarts, demi, finale = log2(8)
export const TOURNAMENT_MATCH_SIZE = DUEL_SIZE; // questions par match (comme le duel)
export const TOURNAMENT_QUESTIONS = TOURNAMENT_MATCH_SIZE * TOURNAMENT_ROUNDS; // questions tirées à la création (un lot de 5 par tour)
export const TOURNAMENT_EXPIRY_DAYS = 7; // un tournoi non terminé expire au bout de 7 jours

// Niveau d'un bot = proba de réussite par question, tirée dans cette fourchette (certains faciles, d'autres coriaces).
export const BOT_SKILL_MIN = 0.45;
export const BOT_SKILL_MAX = 0.85;

// Prénoms neutres pour les bots : affichés en « Bot <Nom> ». Aucune donnée personnelle, jamais un vrai élève.
const BOT_NAMES = [
  "Awa", "Jomo", "Lila", "Pato", "Nkem", "Zaza", "Momo", "Fofo",
  "Bibi", "Koko", "Tutu", "Didi", "Nana", "Sisi", "Riri", "Gogo",
];

// Hachage déterministe d'une clé texte vers [0, 1). Base de tout l'aléa reproductible du tournoi.
function hashUnit(key: string): number {
  let h = 2166136261 >>> 0; // FNV-1a
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995) >>> 0;
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

// Niveau d'un bot (stable pour une graine + un siège).
export function botSkill(seed: string, seat: number): number {
  return BOT_SKILL_MIN + hashUnit(`${seed}|skill|${seat}`) * (BOT_SKILL_MAX - BOT_SKILL_MIN);
}

// Score d'un bot pour un tour : chaque question est réussie si le tirage déterministe passe sous son niveau.
export function botScore(seed: string, seat: number, round: number, questions: number = TOURNAMENT_MATCH_SIZE): number {
  const skill = botSkill(seed, seat);
  let score = 0;
  for (let q = 0; q < questions; q++) if (hashUnit(`${seed}|q|${seat}|${round}|${q}`) < skill) score++;
  return score;
}

// Nom d'un bot (« Bot <Nom> » côté affichage) : distinct d'un siège à l'autre pour un même tournoi.
export function botName(seed: string, seat: number): string {
  const base = Math.floor(hashUnit(`${seed}|name`) * BOT_NAMES.length);
  return BOT_NAMES[(base + seat) % BOT_NAMES.length];
}

// Ordre des sièges dans le bracket (mélange déterministe) : évite que le créateur et le premier arrivant tombent toujours face à face.
export function bracketOrder(seed: string, size: number = TOURNAMENT_SIZE): number[] {
  const out = Array.from({ length: size }, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(hashUnit(`${seed}|order|${i}`) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export interface Seat {
  index: number;
  isBot: boolean;
}

// Scores humains : clé `${siège}:${tour}` → nombre de bonnes réponses du joueur à ce tour.
export type HumanScores = Record<string, number>;
export const humanKey = (seat: number, round: number): string => `${seat}:${round}`;

// Vainqueur d'un match ; à égalité, départage déterministe neutre (ni le siège bas ni l'humain favorisé).
function matchWinner(seed: string, round: number, slot: number, aSeat: number, aScore: number, bSeat: number, bScore: number): number {
  if (aScore !== bScore) return aScore > bScore ? aSeat : bSeat;
  return hashUnit(`${seed}|tie|${round}|${slot}`) < 0.5 ? aSeat : bSeat;
}

export interface SideView {
  seat: number | null; // null tant que le gagnant du match précédent n'est pas connu
  isBot: boolean;
  score: number | null; // null si un humain n'a pas encore joué ce tour
}

export interface MatchView {
  round: number;
  slot: number;
  a: SideView;
  b: SideView;
  winnerSeat: number | null; // null tant que le match n'est pas résolu
}

export interface Bracket {
  matches: MatchView[];
  championSeat: number | null; // null tant que la finale n'est pas résolue
}

export interface BracketOptions {
  size?: number;
  rounds?: number;
  questions?: number;
}

// Recalcule tout le bracket depuis les sièges et les scores humains connus. Les scores de bots sont déterministes :
// un match se résout dès que ses deux sièges sont connus et notés (un bot l'est toujours ; un humain, une fois qu'il a joué).
export function computeBracket(seed: string, seats: Seat[], scores: HumanScores, opts: BracketOptions = {}): Bracket {
  const size = opts.size ?? TOURNAMENT_SIZE;
  const rounds = opts.rounds ?? TOURNAMENT_ROUNDS;
  const questions = opts.questions ?? TOURNAMENT_MATCH_SIZE;
  const isBot = (seat: number): boolean => seats.find((s) => s.index === seat)?.isBot ?? true;
  const scoreOf = (seat: number, round: number): number | null =>
    isBot(seat) ? botScore(seed, seat, round, questions) : scores[humanKey(seat, round)] ?? null;

  const matches: MatchView[] = [];
  let advancers: (number | null)[] = bracketOrder(seed, size); // sièges dans l'ordre du bracket

  for (let r = 0; r < rounds; r++) {
    const next: (number | null)[] = [];
    const count = advancers.length / 2;
    for (let slot = 0; slot < count; slot++) {
      const aSeat = advancers[2 * slot];
      const bSeat = advancers[2 * slot + 1];
      const aScore = aSeat === null ? null : scoreOf(aSeat, r);
      const bScore = bSeat === null ? null : scoreOf(bSeat, r);
      const resolved = aSeat !== null && bSeat !== null && aScore !== null && bScore !== null;
      const winnerSeat = resolved ? matchWinner(seed, r, slot, aSeat, aScore, bSeat, bScore) : null;
      matches.push({
        round: r,
        slot,
        a: { seat: aSeat, isBot: aSeat !== null && isBot(aSeat), score: aScore },
        b: { seat: bSeat, isBot: bSeat !== null && isBot(bSeat), score: bScore },
        winnerSeat,
      });
      next.push(winnerSeat);
    }
    advancers = next;
  }
  return { matches, championSeat: advancers.length === 1 ? advancers[0] : null };
}

export interface PlayerProgress {
  seat: number;
  playRound: number | null; // tour que le joueur doit jouer maintenant (questions à répondre), sinon null
  waiting: boolean; // a joué son match courant, attend qu'un adversaire humain joue le sien
  eliminated: boolean;
  champion: boolean;
  currentMatch: MatchView | null; // match courant ou dernier match joué
}

// État d'un joueur dans le bracket : que doit-il faire ? (jouer un tour, attendre, éliminé, champion)
export function playerProgress(bracket: Bracket, seat: number, scores: HumanScores): PlayerProgress {
  const out: PlayerProgress = { seat, playRound: null, waiting: false, eliminated: false, champion: bracket.championSeat === seat, currentMatch: null };
  for (const m of bracket.matches) {
    if (m.a.seat !== seat && m.b.seat !== seat) continue;
    out.currentMatch = m;
    if (m.winnerSeat === null) {
      // Match courant non résolu : soit le joueur doit encore jouer, soit il attend son adversaire.
      if (scores[humanKey(seat, m.round)] !== undefined) out.waiting = true;
      else out.playRound = m.round;
      return out;
    }
    if (m.winnerSeat !== seat) {
      out.eliminated = true;
      return out;
    }
    // Gagné : on poursuit vers le tour suivant.
  }
  return out;
}
