// Espace de révision personnel : flashcards dues, erreurs passées, notions à revoir, fiches de formules, notes, historique.
// Tout vient des cours déjà ouverts et des réponses de l'élève ; la planification suit la répétition espacée (src/lib/adaptive.ts).
import { reviewCard, skillState, type SkillState } from "@/lib/adaptive";
import { db } from "@/lib/db";
import { toPublic, type Locale, type PublicExercise } from "./exercise-view";

const DAY_MS = 86_400_000;
const MAX_DUE_CARDS = 20;
const MAX_ERRORS = 10;
const ERROR_WINDOW_DAYS = 60;
const HISTORY_WEEKS = 8;
const MAX_MEMO = 40;

type StoredBlock = { type: string; [k: string]: unknown };
type Card = { front: string; back: string };

// Les cartes d'une leçon, numérotées dans l'ordre de leurs blocs : la clé reste stable tant que le cours ne change pas.
export function lessonCards(blocks: StoredBlock[]): Card[] {
  return blocks.flatMap((b) => (b.type === "flashcards" ? (b.cards as Card[]) : []));
}

export interface DueCard {
  cardKey: string;
  lessonSlug: string;
  lessonTitle: string;
  front: string;
  back: string;
  isNew: boolean;
}
export interface PastError {
  attemptAt: Date;
  topicName: string;
  lessonSlug: string | null;
  exercise: PublicExercise;
}
export interface SkillToWork {
  code: string;
  name: string;
  state: SkillState;
  score: number;
  dueAt: Date;
}
export interface MemoItem {
  lessonSlug: string;
  lessonTitle: string;
  kind: "formula" | "definition";
  title: string;
  body: string;
  md: string | null;
}
export interface RevisionSpace {
  dueCards: DueCard[];
  cardsTotal: number;
  errors: PastError[];
  toReview: SkillToWork[];
  toConsolidate: SkillToWork[];
  recentLessons: { slug: string; title: string; completed: boolean; quizScore: number | null; updatedAt: Date }[];
  favorites: { slug: string; title: string }[];
  notes: { slug: string; title: string; notes: string }[];
  memo: MemoItem[];
  history: { weekStart: Date; answered: number; correct: number }[];
}

export async function revisionSpace(userId: string, uiLocale: Locale, now = new Date()): Promise<RevisionSpace> {
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  // Révision de l'examen (ou classe) visé seulement : cartes, erreurs et notions des classes précédentes restent en base, masquées jusqu'au retour.
  const examTopic = profile?.targetExam ? { topic: { examCodes: { has: profile.targetExam } } } : {};
  const progress = await db.lessonProgress.findMany({
    where: { userId, lesson: { status: "PUBLISHED", ...examTopic } },
    include: { lesson: { select: { id: true, slug: true, title: true, blocks: true } } },
    orderBy: { updatedAt: "desc" },
  });
  const [reviews, errors, masteries, history] = await Promise.all([
    db.cardReview.findMany({ where: { userId, lessonId: { in: progress.map((p) => p.lessonId) } } }),
    pastErrors(userId, uiLocale, now, profile?.targetExam ?? null),
    db.mastery.findMany({ where: { userId, ...examTopic }, include: { topic: { select: { code: true, nameFr: true, nameEn: true } } } }),
    weeklyHistory(userId, now),
  ]);

  const reviewByKey = new Map(reviews.map((r) => [r.cardKey, r]));
  const allCards = progress.flatMap((p) =>
    lessonCards(p.lesson.blocks as StoredBlock[]).map((c, i) => ({ p, c, key: `${p.lessonId}:${i}`, review: reviewByKey.get(`${p.lessonId}:${i}`) })),
  );
  const due = allCards
    .filter((x) => !x.review || x.review.dueAt <= now)
    .sort((a, b) => (a.review?.dueAt.getTime() ?? Infinity) - (b.review?.dueAt.getTime() ?? Infinity)) // révisions en retard d'abord, nouvelles ensuite
    .slice(0, MAX_DUE_CARDS)
    .map((x) => ({ cardKey: x.key, lessonSlug: x.p.lesson.slug, lessonTitle: x.p.lesson.title, front: x.c.front, back: x.c.back, isNew: !x.review }));

  const skills = masteries.map((m) => ({
    code: m.topic.code, name: uiLocale === "en" ? m.topic.nameEn : m.topic.nameFr, state: skillState(m, now), score: m.score, dueAt: m.dueAt,
  }));
  const memo = progress.flatMap((p) =>
    (p.lesson.blocks as StoredBlock[]).flatMap((b): MemoItem[] => {
      const base = { lessonSlug: p.lesson.slug, lessonTitle: p.lesson.title };
      if (b.type === "formula") return [{ ...base, kind: "formula", title: b.label as string, body: b.expr as string, md: (b.md as string | undefined) ?? null }];
      if (b.type === "definition") return [{ ...base, kind: "definition", title: b.term as string, body: b.md as string, md: null }];
      return [];
    }),
  ).slice(0, MAX_MEMO);

  return {
    dueCards: due,
    cardsTotal: allCards.length,
    errors,
    toReview: skills.filter((s) => s.state === "TO_REVIEW").sort((a, b) => a.dueAt.getTime() - b.dueAt.getTime()),
    toConsolidate: skills.filter((s) => s.state === "IN_PROGRESS" || s.state === "CONSOLIDATING" || s.state === "NOT_MASTERED").sort((a, b) => a.score - b.score).slice(0, 12),
    recentLessons: progress.slice(0, 6).map((p) => ({ slug: p.lesson.slug, title: p.lesson.title, completed: !!p.completedAt, quizScore: p.quizScore, updatedAt: p.updatedAt })),
    favorites: progress.filter((p) => p.favorite).map((p) => ({ slug: p.lesson.slug, title: p.lesson.title })),
    notes: progress.filter((p) => p.notes.trim()).map((p) => ({ slug: p.lesson.slug, title: p.lesson.title, notes: p.notes })),
    memo,
    history,
  };
}

// Exercices dont la dernière réponse est fausse : à refaire. Une bonne réponse plus récente les retire de la liste.
async function pastErrors(userId: string, uiLocale: Locale, now: Date, targetExam: string | null): Promise<PastError[]> {
  const attempts = await db.attempt.findMany({
    where: { userId, answeredAt: { gte: new Date(now.getTime() - ERROR_WINDOW_DAYS * DAY_MS) }, exercise: { kind: { not: "ESSAY" }, source: { not: "PAPER" }, ...(targetExam ? { topic: { examCodes: { has: targetExam } } } : {}) } },
    orderBy: { answeredAt: "desc" },
    take: 500,
    select: { exerciseId: true, isCorrect: true, answeredAt: true },
  });
  const latest = new Map<string, { isCorrect: boolean; answeredAt: Date }>();
  for (const a of attempts) if (!latest.has(a.exerciseId)) latest.set(a.exerciseId, a);
  const wrong = [...latest.entries()].filter(([, a]) => !a.isCorrect).slice(0, MAX_ERRORS);
  const rows = await db.exercise.findMany({
    where: { id: { in: wrong.map(([id]) => id) } },
    include: { topic: { select: { nameFr: true, nameEn: true } }, lesson: { select: { slug: true, locale: true, status: true } } },
  });
  const byId = new Map(rows.map((r) => [r.id, r]));
  return wrong.flatMap(([id, a]) => {
    const ex = byId.get(id);
    if (!ex || (ex.lesson && ex.lesson.status !== "PUBLISHED")) return [];
    const lang = (ex.lesson?.locale as Locale | undefined) ?? uiLocale;
    return [{ attemptAt: a.answeredAt, topicName: uiLocale === "en" ? ex.topic.nameEn : ex.topic.nameFr, lessonSlug: ex.lesson?.slug ?? null, exercise: toPublic(ex, lang) }];
  });
}

// Semaines glissantes de 7 jours se terminant aujourd'hui, de la plus ancienne à la plus récente.
async function weeklyHistory(userId: string, now: Date) {
  const start = new Date(now.getTime() - HISTORY_WEEKS * 7 * DAY_MS);
  const attempts = await db.attempt.findMany({ where: { userId, answeredAt: { gte: start, lte: now } }, select: { answeredAt: true, isCorrect: true } });
  const weeks = Array.from({ length: HISTORY_WEEKS }, (_, i) => ({ weekStart: new Date(start.getTime() + i * 7 * DAY_MS), answered: 0, correct: 0 }));
  for (const a of attempts) {
    const w = weeks[Math.min(HISTORY_WEEKS - 1, Math.floor((a.answeredAt.getTime() - start.getTime()) / (7 * DAY_MS)))];
    w.answered++;
    if (a.isCorrect) w.correct++;
  }
  return weeks;
}

const CARD_KEY = /^([A-Za-z0-9_-]{1,64}):(\d{1,3})$/;

// L'élève dit s'il connaissait la réponse : la carte revient plus tard (connue) ou demain (oubliée).
export async function reviewFlashcard(userId: string, cardKey: string, knew: boolean, now = new Date()) {
  const m = CARD_KEY.exec(cardKey);
  if (!m) throw new Error("card_not_found");
  const [, lessonId, n] = m;
  const lesson = await db.lesson.findUnique({ where: { id: lessonId }, select: { status: true, blocks: true } });
  if (!lesson || lesson.status !== "PUBLISHED" || Number(n) >= lessonCards(lesson.blocks as StoredBlock[]).length) throw new Error("card_not_found");
  const prev = await db.cardReview.findUnique({ where: { userId_cardKey: { userId, cardKey } } });
  const next = reviewCard(prev, knew, now);
  await db.cardReview.upsert({ where: { userId_cardKey: { userId, cardKey } }, update: next, create: { userId, cardKey, lessonId, ...next } });
  return next;
}
