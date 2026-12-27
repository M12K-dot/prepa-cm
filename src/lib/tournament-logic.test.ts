import { describe, it, expect } from "vitest";
import {
  BOT_SKILL_MAX,
  BOT_SKILL_MIN,
  botName,
  botScore,
  botSkill,
  bracketOrder,
  computeBracket,
  humanKey,
  playerProgress,
  TOURNAMENT_MATCH_SIZE,
  TOURNAMENT_QUESTIONS,
  TOURNAMENT_ROUNDS,
  TOURNAMENT_SIZE,
  type HumanScores,
  type Seat,
} from "./tournament-logic";

const SEED = "seed-abc";

// Tous bots (aucun humain) : un tournoi se résout entièrement et de façon déterministe.
const allBots = (size: number): Seat[] => Array.from({ length: size }, (_, i) => ({ index: i, isBot: true }));

describe("constantes", () => {
  it("8 joueurs, 3 tours, 5 questions par match, 15 questions tirées", () => {
    expect(TOURNAMENT_SIZE).toBe(8);
    expect(TOURNAMENT_ROUNDS).toBe(3);
    expect(TOURNAMENT_MATCH_SIZE).toBe(5);
    expect(TOURNAMENT_QUESTIONS).toBe(15);
  });
});

describe("botSkill", () => {
  it("reste dans la fourchette et est stable", () => {
    for (let s = 0; s < 8; s++) {
      const k = botSkill(SEED, s);
      expect(k).toBeGreaterThanOrEqual(BOT_SKILL_MIN);
      expect(k).toBeLessThanOrEqual(BOT_SKILL_MAX);
    }
    expect(botSkill(SEED, 3)).toBe(botSkill(SEED, 3));
  });
});

describe("botScore", () => {
  it("donne un entier dans [0, questions], déterministe", () => {
    for (let s = 0; s < 8; s++) {
      const sc = botScore(SEED, s, 0);
      expect(Number.isInteger(sc)).toBe(true);
      expect(sc).toBeGreaterThanOrEqual(0);
      expect(sc).toBeLessThanOrEqual(TOURNAMENT_MATCH_SIZE);
    }
    expect(botScore(SEED, 2, 1)).toBe(botScore(SEED, 2, 1));
  });

  it("varie d'un tour à l'autre (pas le même score figé)", () => {
    const perRound = [0, 1, 2].map((r) => botScore(SEED, 0, r));
    expect(new Set(perRound).size).toBeGreaterThan(1);
  });

  it("dépend de la graine", () => {
    expect(botScore(SEED, 0, 0)).toBe(botScore(SEED, 0, 0));
    // Au moins un siège marque un score différent sous une autre graine.
    const differs = Array.from({ length: 8 }, (_, s) => botScore("autre-graine", s, 0) !== botScore(SEED, s, 0));
    expect(differs.some(Boolean)).toBe(true);
  });
});

describe("botName", () => {
  it("donne un nom stable et distinct par siège", () => {
    const names = Array.from({ length: TOURNAMENT_SIZE }, (_, s) => botName(SEED, s));
    expect(new Set(names).size).toBe(TOURNAMENT_SIZE);
    expect(botName(SEED, 4)).toBe(botName(SEED, 4));
  });
});

describe("bracketOrder", () => {
  it("est une permutation déterministe de 0..size-1", () => {
    const order = bracketOrder(SEED, 8);
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(bracketOrder(SEED, 8)).toEqual(bracketOrder(SEED, 8));
  });
});

describe("computeBracket — tout bots", () => {
  it("résout tous les matchs et désigne un champion, de façon déterministe", () => {
    const b1 = computeBracket(SEED, allBots(8), {});
    expect(b1.matches).toHaveLength(7); // 4 + 2 + 1
    expect(b1.matches.every((m) => m.winnerSeat !== null)).toBe(true);
    expect(b1.championSeat).not.toBeNull();
    const b2 = computeBracket(SEED, allBots(8), {});
    expect(b2.championSeat).toBe(b1.championSeat);
  });

  it("le champion est un des 8 sièges", () => {
    const b = computeBracket(SEED, allBots(8), {});
    expect(b.championSeat).toBeGreaterThanOrEqual(0);
    expect(b.championSeat).toBeLessThan(8);
  });
});

describe("computeBracket — un humain, le reste bots (le joueur seul n'attend jamais)", () => {
  const seats: Seat[] = [{ index: 0, isBot: false }, ...Array.from({ length: 7 }, (_, i) => ({ index: i + 1, isBot: true }))];

  it("le match du tour 0 de l'humain reste en attente tant qu'il n'a pas joué", () => {
    const b = computeBracket(SEED, seats, {});
    const mine = b.matches.find((m) => m.round === 0 && (m.a.seat === 0 || m.b.seat === 0))!;
    expect(mine.winnerSeat).toBeNull();
  });

  it("dès que l'humain joue son tour, son match du tour se résout (adversaire bot connu) : jamais d'attente", () => {
    const scores: HumanScores = { [humanKey(0, 0)]: 5 };
    const b = computeBracket(SEED, seats, scores);
    const round0 = b.matches.find((m) => m.round === 0 && (m.a.seat === 0 || m.b.seat === 0))!;
    expect(round0.winnerSeat).not.toBeNull(); // adversaire bot → résolu tout de suite
    const prog = playerProgress(b, 0, scores);
    expect(prog.waiting).toBe(false); // face à des bots, on n'attend jamais
    // S'il reste un match courant non résolu, c'est que c'est à LUI de jouer (jamais bloqué par un bot).
    if (prog.currentMatch && prog.currentMatch.winnerSeat === null) expect(prog.playRound).not.toBeNull();
  });
});

describe("playerProgress", () => {
  it("demande de jouer le tour 0 avant toute réponse", () => {
    const seats: Seat[] = [{ index: 0, isBot: false }, { index: 1, isBot: true }];
    const b = computeBracket(SEED, seats, {}, { size: 2, rounds: 1 });
    const prog = playerProgress(b, 0, {});
    expect(prog.playRound).toBe(0);
    expect(prog.eliminated).toBe(false);
    expect(prog.champion).toBe(false);
  });

  it("duel à 2 contre un bot : résolu tout de suite, jamais en attente", () => {
    const seats: Seat[] = [{ index: 0, isBot: false }, { index: 1, isBot: true }];
    const scores: HumanScores = { [humanKey(0, 0)]: 5 };
    const b = computeBracket(SEED, seats, scores, { size: 2, rounds: 1 });
    const prog = playerProgress(b, 0, scores);
    expect(prog.waiting).toBe(false);
    expect(prog.champion || prog.eliminated).toBe(true);
    if (b.championSeat === 0) expect(prog.champion).toBe(true);
  });

  it("deux humains face à face : celui qui a joué attend l'autre", () => {
    const seats: Seat[] = [{ index: 0, isBot: false }, { index: 1, isBot: false }];
    const scores: HumanScores = { [humanKey(0, 0)]: 4 }; // seul le siège 0 a joué
    const b = computeBracket(SEED, seats, scores, { size: 2, rounds: 1 });
    expect(b.matches[0].winnerSeat).toBeNull(); // match non résolu : siège 1 pas encore joué
    expect(playerProgress(b, 0, scores).waiting).toBe(true);
    expect(playerProgress(b, 0, scores).playRound).toBeNull();
    expect(playerProgress(b, 1, scores).playRound).toBe(0); // l'autre doit jouer
  });

  it("deux humains : une fois les deux joués, le match se résout", () => {
    const seats: Seat[] = [{ index: 0, isBot: false }, { index: 1, isBot: false }];
    const scores: HumanScores = { [humanKey(0, 0)]: 4, [humanKey(1, 0)]: 2 };
    const b = computeBracket(SEED, seats, scores, { size: 2, rounds: 1 });
    expect(b.matches[0].winnerSeat).toBe(0); // 4 > 2
    expect(b.championSeat).toBe(0);
    expect(playerProgress(b, 0, scores).champion).toBe(true);
    expect(playerProgress(b, 1, scores).eliminated).toBe(true);
  });
});
