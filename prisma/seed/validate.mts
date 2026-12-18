// Contrôle des contenus du seed, partagé par tests/content.test.ts et la ligne de commande :
//   node prisma/seed/validate.mts prisma/seed/content-gce-o.mts [autres fichiers…]
// (vérifie chaque tableau de notions exporté par les fichiers donnés, puis l'unicité des codes avec le catalogue).
import { gradeFraction, parseNumber } from "../../src/lib/grading.ts";
import type { ExerciseSeed, TopicSeed } from "./content.mts";
import { paperPoints, type PaperSeed } from "./paper-kit.mts";

const DIAG_KINDS = new Set(["MCQ", "NUMERIC"]);

export function topicErrors(topics: TopicSeed[], examCodes: Set<string>, subjects: Set<string>): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const t of topics) {
    const at = (msg: string) => errors.push(`${t.code} : ${msg}`);
    if (seen.has(t.code)) at("code de notion en double");
    seen.add(t.code);
    if (!subjects.has(t.subject)) at(`matière inconnue ${t.subject}`);
    if (t.examCodes.length === 0) at("aucun examen");
    for (const c of t.examCodes.filter((c) => !examCodes.has(c))) at(`examen inconnu ${c}`);
    const diags = t.exercises.filter((e) => e.isDiagnostic);
    if (diags.length !== 1) at(`${diags.length} questions de diagnostic (il en faut 1)`);
    if (diags[0] && !DIAG_KINDS.has(diags[0].kind)) at("diagnostic hors QCM / numérique");
    t.exercises.forEach((ex, i) => errors.push(...exerciseErrors(ex).map((m) => `${t.code} : exercice ${i} : ${m}`)));
  }
  return errors;
}

function exerciseErrors(ex: ExerciseSeed): string[] {
  const errors: string[] = [];
  if (!ex.promptFr?.trim() || !ex.promptEn?.trim()) errors.push("énoncé manquant en français ou en anglais");
  if (!ex.stepsFr?.length) errors.push("corrigé vide");
  if (ex.stepsEn?.length !== ex.stepsFr?.length) errors.push("corrigé FR et EN de longueurs différentes");
  if (ex.kind === "ESSAY") {
    if (!ex.data?.rubric?.length) errors.push("rédaction sans grille");
    return errors;
  }
  if (ex.kind === "MCQ" && !ex.choices?.some((c) => c.id === ex.answer)) errors.push("bonne réponse absente des choix");
  if (ex.kind === "NUMERIC" && parseNumber(ex.answer) === null) errors.push(`réponse numérique illisible « ${ex.answer} »`);
  const gradable = { kind: ex.kind, answer: ex.answer, tolerance: ex.tolerance ?? null, data: ex.data ?? null };
  const reply = ex.kind === "CLOZE" ? JSON.stringify(ex.data?.blanks?.map((b) => b.accept[0])) : ex.answer;
  if (gradeFraction(gradable as Parameters<typeof gradeFraction>[0], reply) !== 1) errors.push("la bonne réponse ne rapporte pas tous les points");
  return errors;
}

// Sujets type examen et séquences : examen, matière et notions connus, au moins 2 parties ou exercices, questions
// valides et hors diagnostic, énoncés bilingues, durée plausible, identifiants uniques.
// Un texte qui montre un document visuel doit l'avoir : « la figure », « le schéma ci-contre », « le graphique ci-dessous »…
export const FIGURE_REF = /\b(la figure(?! de style)|figure ci|sur la figure|le schéma|schéma ci|le graphique|graphique ci|la courbe ci|le circuit ci|la carte ci|le croquis ci|document ci-)/i;

export function paperErrors(papers: PaperSeed[], examCodes: Set<string>, subjects: Set<string>, topics: Set<string>): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const p of papers) {
    const at = (msg: string) => errors.push(`${p.id} : ${msg}`);
    if (seen.has(p.id)) at("identifiant en double");
    seen.add(p.id);
    if (!/^(paper|seq)-[a-z0-9_-]+$/.test(p.id)) at("identifiant attendu : paper-… ou seq-… en minuscules");
    if (!examCodes.has(p.exam)) at(`examen inconnu ${p.exam}`);
    if (!subjects.has(p.subject)) at(`matière inconnue ${p.subject}`);
    if (p.kind === "SEQUENCE" && !(p.sequence && p.sequence >= 1 && p.sequence <= 6)) at("séquence hors 1 à 6");
    if (!(p.durationMin >= 30 && p.durationMin <= 300)) at(`durée ${p.durationMin} min hors 30 à 300`);
    if (!p.titleFr?.trim() || !p.titleEn?.trim()) at("titre manquant");
    const blocks = p.parts.flatMap((part) => part.blocks);
    if (blocks.length < 2) at("moins de 2 exercices");
    if (paperPoints(p) <= 0) at("aucun point");
    p.parts.forEach((part, pi) => {
      if (!part.titleFr?.trim() || !part.titleEn?.trim()) at(`partie ${pi + 1} sans titre`);
      part.blocks.forEach((b, bi) => {
        const where = `partie ${pi + 1}, exercice ${bi + 1}`;
        if (!topics.has(b.topic)) at(`${where} : notion inconnue ${b.topic}`);
        if (!b.titleFr?.trim() || !b.titleEn?.trim()) at(`${where} : titre manquant`);
        if (Boolean(b.stemFr?.trim()) !== Boolean(b.stemEn?.trim())) at(`${where} : énoncé commun dans une seule langue`);
        if (b.questions.length === 0) at(`${where} : aucune question`);
        if (b.figure && !/^<svg[\s>]/.test(b.figure.svg.trim())) at(`${where} : figure qui n'est pas un SVG`);
        if (b.figure && (!b.figure.altFr?.trim() || !b.figure.altEn?.trim())) at(`${where} : figure sans texte alternatif`);
        const blockFigure = Boolean(b.figure);
        if (!blockFigure && FIGURE_REF.test(b.stemFr ?? "")) at(`${where} : l'énoncé renvoie à une figure absente`);
        b.questions.forEach((q, qi) => {
          if (!blockFigure && !q.figure && FIGURE_REF.test(q.promptFr)) at(`${where}, question ${qi + 1} : renvoie à une figure absente`);
          if (q.isDiagnostic) at(`${where}, question ${qi + 1} : pas de diagnostic dans un sujet`);
          for (const m of exerciseErrors(q)) at(`${where}, question ${qi + 1} : ${m}`);
        });
      });
    });
  }
  return errors;
}

if (process.argv[1]?.endsWith("validate.mts")) {
  const { EXAMS, SUBJECTS, TOPICS } = await import("./content.mts");
  const examCodes = new Set(EXAMS.map((e) => e.code));
  const subjects = new Set(SUBJECTS.map((s) => s.code));
  const known = new Set(TOPICS.map((t) => t.code));
  let failed = false;
  for (const file of process.argv.slice(2)) {
    const mod: Record<string, unknown> = await import(new URL(file, `file:///${process.cwd().replaceAll("\\", "/")}/`).href);
    const all = Object.values(mod).filter(Array.isArray).flat() as (TopicSeed | PaperSeed)[];
    const papers = all.filter((x): x is PaperSeed => "parts" in x);
    if (papers.length) {
      const errors = paperErrors(papers, examCodes, subjects, known);
      const q = papers.reduce((s, p) => s + p.parts.flatMap((x) => x.blocks).reduce((t, b) => t + b.questions.length, 0), 0);
      console.log(`${file} : ${papers.length} sujets, ${q} questions, ${errors.length} erreur(s)`);
      for (const e of errors) console.log(`  - ${e}`);
      failed ||= errors.length > 0;
      continue;
    }
    const topics = all as TopicSeed[];
    const wired = topics.every((t) => known.has(t.code));
    const errors = topicErrors(topics, examCodes, subjects);
    // Fichier pas encore branché dans TOPICS : ses codes ne doivent pas déjà exister ailleurs.
    if (!wired) for (const t of topics.filter((t) => known.has(t.code))) errors.push(`${t.code} : code déjà utilisé dans le catalogue`);
    const n = topics.reduce((s, t) => s + t.exercises.length, 0);
    console.log(`${file} : ${topics.length} notions, ${n} exercices, ${errors.length} erreur(s)`);
    for (const e of errors) console.log(`  - ${e}`);
    failed ||= errors.length > 0;
  }
  process.exit(failed ? 1 : 0);
}
