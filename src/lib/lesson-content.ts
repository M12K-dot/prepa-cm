// Format des cours préparés en amont (fichiers content/**). Aucune IA en production : tout est écrit, sourcé et validé avant publication.
import { z } from "zod";
import { evalExpr, exprVars, parseExpr } from "./expr.ts";
import { gradeFraction, type Gradable } from "./grading.ts";

const text = (max = 4000) => z.string().trim().min(1).max(max);
const md = text(12000); // Markdown léger : paragraphes, **gras**, *italique*, listes « - » et « 1. »

// Garde-fou XSS : le SVG des leçons (rédigé par des sessions LLM) est inliné dans le DOM côté élève (dangerouslySetInnerHTML),
// donc on rejette tout contenu actif. Seule exception href : nos images /dc-assets/… ou une ancre interne #.
const svgUnsafe = (svg: string): string | null => {
  if (/<script/i.test(svg)) return "<script> interdit";
  if (/<foreignObject/i.test(svg)) return "<foreignObject> interdit";
  if (/<iframe/i.test(svg)) return "<iframe> interdit";
  if (/\son[a-z]+\s*=/i.test(svg)) return "attribut on… (gestionnaire d'événement) interdit";
  for (const m of svg.matchAll(/(?:xlink:)?href\s*=\s*["']([^"']*)["']/gi)) {
    const v = m[1].trim();
    if (!(v.startsWith("/dc-assets/") || v.startsWith("#"))) return `href externe interdit : ${v.slice(0, 60)}`;
  }
  return null;
};
const svgField = (max: number) =>
  z.string().startsWith("<svg").max(max).superRefine((v, ctx) => {
    const bad = svgUnsafe(v);
    if (bad) ctx.addIssue({ code: z.ZodIssueCode.custom, message: `svg: ${bad}` });
  });

export const CONTENT_STATUSES = ["DRAFT", "TO_CHECK", "IN_REVIEW", "VALIDATED", "PUBLISHED", "NEEDS_UPDATE"] as const;
export const SOURCE_TYPES = ["programme_officiel", "institutionnel", "manuel", "ressource", "scientifique"] as const;

export const sourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9][a-z0-9-]{2,80}$/),
  title: text(300),
  author: text(200), // auteur ou organisme
  url: z.string().url().max(500),
  subject: text(40),
  level: text(80),
  chapter: text(200).optional(),
  type: z.enum(SOURCE_TYPES),
  consultedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  reliability: z.enum(["haute", "moyenne", "faible"]),
  terms: text(400), // conditions d'utilisation connues
});
export type Source = z.infer<typeof sourceSchema>;

const choice = z.object({ id: z.string().regex(/^[a-z]$/), label: text(600), whyWrong: text(800).optional() });
const item = z.object({ id: z.string().regex(/^[a-z0-9]{1,4}$/), label: text(300) });

// Activité interactive : même modèle que la banque d'exercices (corrigée par src/lib/grading.ts).
export const activitySchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,30}$/),
  kind: z.enum(["MCQ", "NUMERIC", "TRUE_FALSE", "MULTI", "CLOZE", "MATCH", "ORDER"]),
  difficulty: z.number().int().min(1).max(5),
  prompt: text(3000),
  choices: z.array(choice).min(2).max(6).optional(),
  answer: text(1000),
  tolerance: z.number().min(0).max(0.5).optional(),
  data: z.object({
    blanks: z.array(z.object({ accept: z.array(text(120)).min(1), numeric: z.boolean().optional(), tolerance: z.number().optional() })).optional(),
    left: z.array(item).optional(),
    right: z.array(item).optional(),
    items: z.array(item).optional(),
  }).optional(),
  hint: text(800), // indice préparé, montré à la demande
  steps: z.array(text(1500)).min(1).max(12), // correction détaillée
});
export type Activity = z.infer<typeof activitySchema>;

export const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("intro"), md }), // introduction contextualisée (Cameroun)
  z.object({ type: z.literal("explain"), title: text(200), md, simpler: md.optional(), more: md.optional() }), // simpler = reformulation (Feynman), more = explication complémentaire
  z.object({ type: z.literal("definition"), term: text(200), md }),
  z.object({ type: z.literal("rule"), kind: z.enum(["propriete", "theoreme", "regle", "loi"]), title: text(200), md }),
  z.object({ type: z.literal("formula"), label: text(200), expr: text(400), md: md.optional() }),
  z.object({ type: z.literal("method"), title: text(200), steps: z.array(text(800)).min(2).max(12) }),
  z.object({ type: z.literal("proof"), title: text(200), md }),
  z.object({ type: z.literal("example"), title: text(200), statement: md, steps: z.array(text(1500)).min(1).max(15), result: text(800), extra: z.boolean().optional() }), // extra = exemple supplémentaire, montré à la demande
  z.object({ type: z.literal("figure"), svg: svgField(30000), alt: text(400), caption: text(300).optional() }),
  // Graphique manipulable / simulation : curseurs (paramètres) → courbes et valeurs calculées (src/lib/expr.ts, x = abscisse).
  z.object({
    type: z.literal("lab"), title: text(200), md: md.optional(), caption: text(300).optional(),
    params: z.array(z.object({
      name: z.string().regex(/^[a-wyzA-Z][a-zA-Z0-9_]{0,11}$/), label: text(80), unit: text(20).optional(),
      min: z.number(), max: z.number(), step: z.number().positive(), value: z.number(),
    })).min(1).max(5),
    plot: z.object({
      xMin: z.number(), xMax: z.number(), yMin: z.number(), yMax: z.number(), xLabel: text(40).optional(), yLabel: text(40).optional(),
      curves: z.array(z.object({ expr: text(300), label: text(80).optional() })).min(1).max(3),
    }).optional(),
    outputs: z.array(z.object({ label: text(120), expr: text(300), unit: text(20).optional(), digits: z.number().int().min(0).max(6).optional() })).max(6).optional(),
  }),
  // Schéma ou carte interactifs : repères cliquables (x, y en % de l'image), exploration puis test « où est… ? ».
  z.object({
    type: z.literal("hotspots"), title: text(200), svg: svgField(40000), alt: text(400),
    points: z.array(z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100), label: text(80), md: text(800) })).min(2).max(15),
  }),
  // Appariement : l'élève relie chaque élément de gauche au bon élément de droite (rappel actif, associations).
  z.object({ type: z.literal("match"), title: text(200), md: md.optional(), pairs: z.array(z.object({ left: text(200), right: text(200) })).min(2).max(8) }),
  // Traceur de fonction : f(x) éditable par l'élève, courbe redessinée en direct, zéros et asymptotes verticales repérés (src/lib/expr.ts, x = abscisse).
  z.object({
    type: z.literal("grapher"), title: text(200), md: md.optional(), fx: text(300),
    xMin: z.number(), xMax: z.number(), yMin: z.number(), yMax: z.number(),
    showZeros: z.boolean().optional(), showAsymptotes: z.boolean().optional(),
  }),
  // Feynman : l'élève explique avec ses mots, puis compare à une explication modèle et coche la grille.
  z.object({ type: z.literal("teachback"), prompt: text(400), model: md, checklist: z.array(text(200)).min(2).max(8) }),
  // Situation-problème APC (style "situation") ou sujet type examen (style "exam") : consignes graduées, indice et corrigé à la demande, auto-évaluation.
  z.object({
    type: z.literal("problem"), style: z.enum(["situation", "exam"]), title: text(200), source: text(120).optional(), situation: md,
    svg: svgField(30000).optional(), alt: text(400).optional(),
    tasks: z.array(z.object({ prompt: md, points: z.number().positive().max(20).optional(), hint: text(800).optional(), answer: md })).min(1).max(8),
  }),
  z.object({ type: z.literal("timeline"), title: text(200), events: z.array(z.object({ when: text(60), label: text(300) })).min(2).max(30) }),
  z.object({ type: z.literal("activity"), role: z.enum(["apply", "practice", "check"]), activity: activitySchema }),
  z.object({ type: z.literal("mistake"), wrong: text(600), why: text(1200), right: text(600) }),
  z.object({ type: z.literal("summary"), points: z.array(text(400)).min(3).max(15) }),
  z.object({ type: z.literal("flashcards"), cards: z.array(z.object({ front: text(300), back: text(600) })).min(4).max(20) }),
  z.object({ type: z.literal("quiz"), activities: z.array(activitySchema).min(5).max(15) }), // évaluation de fin de leçon : compte pour la maîtrise
]);
export type Block = z.infer<typeof blockSchema>;

export const lessonSchema = z.object({
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]{2,90}$/),
  locale: z.enum(["fr", "en"]), // francophone ou anglophone : programmes distincts
  topicCode: z.string().min(3).max(60), // notion du référentiel (grain du moteur adaptatif)
  title: text(200),
  subject: text(20),
  exams: z.array(z.string().min(2).max(30)).min(1),
  level: text(60), // « Terminale », « 3e », « Form 5 »…
  series: z.array(text(20)).default([]),
  chapter: text(200),
  order: z.number().int().min(1).max(99), // rang de la leçon dans la notion
  status: z.enum(CONTENT_STATUSES),
  durationMin: z.number().int().min(10).max(120),
  objectives: z.array(text(300)).min(2).max(8),
  competences: z.array(text(300)).min(1).max(8),
  prerequisites: z.array(z.string().min(3).max(60)).max(8), // codes de notions à maîtriser avant
  syllabusRefs: z.array(z.string().min(3).max(80)).min(1), // codes des éléments du programme officiel couverts
  sources: z.array(z.string()).max(20), // références consultées (ids de content/sources)
  blocks: z.array(blockSchema).min(8).max(80),
});
export type Lesson = z.infer<typeof lessonSchema>;

export const syllabusSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{3,60}$/),
  locale: z.enum(["fr", "en"]),
  exams: z.array(z.string()).min(1),
  subject: text(20),
  level: text(60),
  sourceIds: z.array(z.string()).min(1), // programme officiel d'où viennent les éléments ; jamais inventé
  official: z.boolean(), // false : programme reconstitué faute de texte officiel trouvé (à vérifier)
  chapters: z.array(z.object({
    title: text(200),
    items: z.array(z.object({ code: z.string().regex(/^[A-Z0-9_.-]{3,80}$/), text: text(500), topicCodes: z.array(z.string()).min(1) })).min(1),
  })).min(1),
});
export type Syllabus = z.infer<typeof syllabusSchema>;

export const newTopicSchema = z.object({
  code: z.string().regex(/^[A-Z][A-Z0-9_]*\.[A-Z0-9_]+$/),
  subjectCode: z.string().min(2).max(20),
  nameFr: text(200),
  nameEn: text(200),
  examCodes: z.array(z.string()).min(1),
  weight: z.number().int().min(1).max(5),
});
export type NewTopic = z.infer<typeof newTopicSchema>;

export const activityGradable = (a: Activity): Gradable => ({
  kind: a.kind,
  answer: a.answer,
  tolerance: a.tolerance ?? null,
  choices: a.choices?.map((c) => ({ id: c.id, label: c.label })) ?? null,
  data: a.data ?? null,
});

export function activitiesOf(lesson: Lesson): { activity: Activity; role: "apply" | "practice" | "check" | "quiz" }[] {
  return lesson.blocks.flatMap((b): { activity: Activity; role: "apply" | "practice" | "check" | "quiz" }[] =>
    b.type === "activity" ? [{ activity: b.activity, role: b.role }] : b.type === "quiz" ? b.activities.map((activity) => ({ activity, role: "quiz" as const })) : [],
  );
}

// Graphique / simulation : expressions lisibles, variables connues, valeurs finies aux réglages par défaut.
function labProblems(b: Extract<Block, { type: "lab" }>): string[] {
  const out: string[] = [];
  const names = new Set(b.params.map((p) => p.name));
  const defaults = Object.fromEntries(b.params.map((p) => [p.name, p.value]));
  for (const p of b.params) if (!(p.min < p.max) || p.value < p.min || p.value > p.max) out.push(`lab « ${b.title} » : curseur ${p.name} mal réglé`);
  if (!b.plot && !b.outputs?.length) out.push(`lab « ${b.title} » : ni courbe ni valeur calculée`);
  if (b.plot && !(b.plot.xMin < b.plot.xMax && b.plot.yMin < b.plot.yMax)) out.push(`lab « ${b.title} » : cadre du graphique invalide`);
  const check = (src: string, allowX: boolean) => {
    try {
      const e = parseExpr(src);
      for (const v of exprVars(e)) if (!names.has(v) && !(allowX && v === "x")) out.push(`lab « ${b.title} » : variable inconnue ${v} dans « ${src} »`);
      if (!allowX && !Number.isFinite(evalExpr(e, defaults))) out.push(`lab « ${b.title} » : « ${src} » n'a pas de valeur aux réglages par défaut`);
    } catch (err) {
      out.push(`lab « ${b.title} » : ${(err as Error).message}`);
    }
  };
  for (const c of b.plot?.curves ?? []) check(c.expr, true);
  for (const o of b.outputs ?? []) check(o.expr, false);
  return out;
}

// Traceur de fonction : f(x) lisible, variable x seule, cadre valide, au moins une valeur finie sur l'intervalle.
function grapherProblems(b: Extract<Block, { type: "grapher" }>): string[] {
  const out: string[] = [];
  if (!(b.xMin < b.xMax && b.yMin < b.yMax)) out.push(`grapher « ${b.title} » : cadre invalide`);
  try {
    const e = parseExpr(b.fx);
    for (const v of exprVars(e)) if (v !== "x") out.push(`grapher « ${b.title} » : variable inconnue ${v} dans « ${b.fx} »`);
    let anyFinite = false;
    for (let i = 0; i <= 40 && !anyFinite; i++) if (Number.isFinite(evalExpr(e, { x: b.xMin + ((b.xMax - b.xMin) * i) / 40 }))) anyFinite = true;
    if (!anyFinite) out.push(`grapher « ${b.title} » : « ${b.fx} » n'a aucune valeur finie sur l'intervalle`);
  } catch (err) {
    out.push(`grapher « ${b.title} » : ${(err as Error).message}`);
  }
  return out;
}

// Appariement : relier sans ambiguïté suppose des éléments distincts de part et d'autre.
function matchProblems(b: Extract<Block, { type: "match" }>): string[] {
  const out: string[] = [];
  if (new Set(b.pairs.map((p) => p.left)).size !== b.pairs.length) out.push(`match « ${b.title} » : éléments de gauche en double`);
  if (new Set(b.pairs.map((p) => p.right)).size !== b.pairs.length) out.push(`match « ${b.title} » : éléments de droite en double`);
  return out;
}

// Règles pédagogiques au-delà du schéma : une leçon complète, des activités dont la bonne réponse est bien acceptée.
export function lessonProblems(lesson: Lesson): string[] {
  const out: string[] = [];
  const count = (t: Block["type"]) => lesson.blocks.filter((b) => b.type === t).length;
  if (count("intro") !== 1) out.push("une seule introduction attendue");
  if (count("explain") < 2) out.push("au moins 2 explications détaillées");
  if (count("example") < 2) out.push("au moins 2 exemples résolus");
  if (count("mistake") < 1) out.push("au moins 1 erreur fréquente");
  if (count("summary") !== 1) out.push("un résumé attendu");
  if (count("flashcards") !== 1) out.push("un jeu de flashcards attendu");
  if (count("quiz") !== 1) out.push("une évaluation de fin de leçon attendue");
  if (lesson.blocks.at(-1)?.type !== "quiz") out.push("l'évaluation doit être le dernier bloc");
  const acts = activitiesOf(lesson);
  if (acts.filter((a) => a.role === "check").length < 2) out.push("au moins 2 questions de compréhension");
  if (acts.filter((a) => a.role === "apply" || a.role === "practice").length < 3) out.push("au moins 3 exercices d'application ou d'entraînement");
  if (new Set(acts.map((a) => a.activity.difficulty)).size < 3) out.push("difficultés progressives : au moins 3 niveaux différents");
  for (const b of lesson.blocks) {
    if (b.type === "lab") out.push(...labProblems(b));
    else if (b.type === "grapher") out.push(...grapherProblems(b));
    else if (b.type === "match") out.push(...matchProblems(b));
  }
  const ids = new Set<string>();
  for (const { activity: a } of acts) {
    if (ids.has(a.id)) out.push(`activité ${a.id} : id en double`);
    ids.add(a.id);
    if ((a.kind === "MCQ" || a.kind === "MULTI") && !a.choices) out.push(`activité ${a.id} : choix manquants`);
    if (a.kind === "CLOZE" && !a.data?.blanks?.length) out.push(`activité ${a.id} : trous manquants`);
    if (a.kind === "MATCH" && !(a.data?.left?.length && a.data?.right?.length)) out.push(`activité ${a.id} : colonnes manquantes`);
    if (a.kind === "ORDER" && !a.data?.items?.length) out.push(`activité ${a.id} : éléments manquants`);
    try {
      if (gradeFraction(activityGradable(a), a.answer) < 0.999) out.push(`activité ${a.id} : la réponse attendue n'est pas acceptée par le correcteur`);
    } catch {
      out.push(`activité ${a.id} : réponse illisible pour le correcteur`);
    }
  }
  return out;
}
