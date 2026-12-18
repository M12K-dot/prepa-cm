// Épreuves de séquence des matières littéraires, de langue et de sciences humaines : français, anglais, histoire,
// géographie, ECM (4e → Tle) et philosophie (Tle S4-S6). Progression de docs/sources/programmes.md (S1 = début d'année).
// Ce fichier contient la 4e, les outils d'écriture et les générateurs de figures SVG réutilisés par les fichiers -2 à -5
// (-2 : 3e, -3 : 2nde, -4 : 1ère, -5 : Tle). Contenus 100 % originaux et bilingues ; les textes support sont écrits pour ces sujets.
// Formats (docs/sources/examens.md) : français compréhension + production 10, langue 10 ; anglais 4 sections de 5 ;
// histoire, géographie, ECM : ressources 9, agir compétent 9 (3 tâches de 3), présentation 2.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";

export type Qn = PaperBlock["questions"][number];
export type Fig = NonNullable<PaperBlock["figure"]>;
type S = string | string[];
type Ch = string | [string, string];
type Rubric = [string, string, string, number][];
const arr = (s: S) => (typeof s === "string" ? [s] : s);

export const grid = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence de la production", "Relevance of the answer", a],
  ["concepts", "Maîtrise des concepts", "Command of the concepts", b],
  ["coh", "Cohérence et présentation", "Coherence and presentation", c],
];

const CLS: Record<string, [string, string]> = { CL_4E: ["4e", "4e"], CL_3E: ["3e", "3e"], CL_2NDE: ["2nde", "2nde"], CL_1ERE: ["1ère", "1ère"], CL_TLE: ["Tle", "Terminale"] };
// [nom FR, nom EN, durée collège, durée lycée] en minutes
const SUBJ: Record<string, [string, string, number, number]> = {
  FR: ["Français", "French", 60, 120], ANG: ["Anglais", "English language", 90, 120], HIST: ["Histoire", "History", 60, 90],
  GEO: ["Géographie", "Geography", 60, 90], ECM: ["Éducation à la citoyenneté", "Citizenship education", 60, 90], PHILO: ["Philosophie", "Philosophy", 120, 120],
};
export const isCollege = (cls: string) => cls === "CL_4E" || cls === "CL_3E";

export const seqL = (cls: string, subject: string, k: number, parts: PaperPart[]): PaperSeed => {
  const [fr, en, dc, dl] = SUBJ[subject];
  return paper({
    id: `seq-${cls.toLowerCase()}-${subject.toLowerCase()}-s${k}`, exam: cls, subject, kind: "SEQUENCE", sequence: k,
    durationMin: isCollege(cls) ? dc : dl,
    titleFr: `${fr} ${CLS[cls][0]} – Épreuve de la séquence ${k}`, titleEn: `${en} ${CLS[cls][1]} – Sequence ${k} test`, parts,
  });
};

export const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: Qn[], figure?: Fig): PaperBlock =>
  (figure ? { topic, titleFr, titleEn, stemFr, stemEn, figure, questions } : { topic, titleFr, titleEn, stemFr, stemEn, questions });
export const part = (titleFr: string, titleEn: string, blocks: PaperBlock[]): PaperPart => ({ titleFr, titleEn, blocks });

// ─── Questions : la bonne réponse d'un QCM est écrite en premier (mélangée à l'affichage) ─────────────────────────
export const M = (n: number, pts: number, fr: string, en: string, c: Ch[], sFr: S, sEn: S): Qn =>
  mcq({ d: 2, points: pts, fr: `${n}° ${fr}`, en: `${n}° ${en}`, c: c.map((x) => (typeof x === "string" ? x : { fr: x[0], en: x[1] })), ok: 0, sFr: arr(sFr), sEn: arr(sEn) });
export const TF = (n: number, pts: number, fr: string, en: string, ok: boolean, sFr: S, sEn: S): Qn =>
  tf({ d: 1, points: pts, fr: `${n}° ${fr}`, en: `${n}° ${en}`, ok, sFr: arr(sFr), sEn: arr(sEn) });
export const N = (n: number, pts: number, fr: string, en: string, ans: number, sFr: S, sEn: S, tol?: number): Qn =>
  num({ d: 2, points: pts, fr: `${n}° ${fr}`, en: `${n}° ${en}`, ans, tol, sFr: arr(sFr), sEn: arr(sEn) });
// Tâche d'agir compétent (3 points, grille pertinence / concepts / cohérence)
export const T = (n: number, fr: string, en: string, sFr: string[], sEn: string[]): Qn =>
  essay({ d: 2, fr: `Tâche ${n} : ${fr}`, en: `Task ${n}: ${en}`, rubric: grid(1, 1, 1), sFr, sEn });

// ─── Histoire, géographie, ECM : ressources 9 (3 + 6), agir compétent 9, présentation 2 ──────────────────────────
export const ex1 = (topic: string, thFr: string, thEn: string, qs: Qn[]) =>
  B(topic, `Exercice 1 – ${thFr} (3 points)`, `Exercise 1 – ${thEn} (3 marks)`, "", "", qs);
export const ex2 = (topic: string, thFr: string, thEn: string, stemFr: string, stemEn: string, qs: Qn[], fig?: Fig) =>
  B(topic, `Exercice 2 – ${thFr} (6 points)`, `Exercise 2 – ${thEn} (6 marks)`, stemFr, stemEn, qs, fig);
export const sit = (topic: string, thFr: string, thEn: string, stemFr: string, stemEn: string, tasks: Qn[], fig?: Fig) =>
  B(topic, `Situation – ${thFr} (9 points)`, `Situation – ${thEn} (9 marks)`, stemFr, stemEn, tasks, fig);

export const presentation = (topic: string): PaperPart => part("Présentation (2 points)", "Presentation (2 marks)", [
  B(topic, "Présentation de la copie (2 points)", "Presentation of the script (2 marks)", "", "", [
    essay({ d: 1,
      fr: "Évalue la présentation de l'ensemble de ta copie : écriture lisible, absence de ratures, marges, orthographe et phrases correctes.",
      en: "Assess the presentation of your whole script: legible handwriting, no crossing-out, margins, correct spelling and sentences.",
      rubric: [["lisib", "Lisibilité et propreté de la copie", "Legibility and neatness of the script", 1], ["langue", "Correction de la langue", "Accuracy of the language", 1]],
      sFr: ["Une copie propre, aérée, avec des réponses numérotées, vaut 1 point.", "Des phrases complètes et une orthographe correcte valent 1 point."],
      sEn: ["A neat, well-spaced script with numbered answers earns 1 mark.", "Complete sentences and correct spelling earn 1 mark."] }),
  ]),
]);

export const hge = (cls: string, subject: string, k: number, a1: PaperBlock, a2: PaperBlock, b: PaperBlock): PaperSeed =>
  seqL(cls, subject, k, [
    part("Partie A – Évaluation des ressources (9 points)", "Part A – Assessment of resources (9 marks)", [a1, a2]),
    part("Partie B – Évaluation des compétences : agir compétent (9 points)", "Part B – Assessment of competences (9 marks)", [b]),
    presentation(b.topic),
  ]);

// ─── Français : compréhension 6 + production 4 ; langue 4 × 2,5 ──────────────────────────────────────────────────
const FR_LANG_COL = [["FL.FR.LEXIQUE", "Vocabulaire", "Vocabulary"], ["FL.FR.PHRASE", "Grammaire", "Grammar"], ["FL.FR.CONJUGAISON", "Conjugaison", "Conjugation"], ["FL.FR.ORTHOGRAPHE", "Orthographe", "Spelling"]];
const FR_LANG_LYC = [["FL.FR.COMMUNICATION", "Communication et énonciation", "Communication and enunciation"], ["FL.FR.MORPHOSYNTAXE", "Morphosyntaxe", "Morphosyntax"], ["FL.FR.LEXIQUE", "Lexicologie et sémantique", "Lexicology and semantics"], ["FL.FR.STYLISTIQUE", "Stylistique et rhétorique", "Stylistics and rhetoric"]];
export type Prod = [fr: string, en: string, sFr: string[], sEn: string[]];

export const frSeq = (cls: string, k: number, text: string, comp: Qn[], prod: Prod, lang: Qn[]): PaperSeed => {
  const compTopic = cls === "CL_2NDE" ? "FX.FR.ETUDE_TEXTE" : "FL.FR.ETUDE_TEXTE";
  const prodTopic = cls === "CL_2NDE" ? "FX.FR.RESUME_ARG" : cls === "CL_TLE" ? "TE.FR.RESUME_DISCUSSION" : "FL.FR.EXPRESSION";
  return seqL(cls, "FR", k, [
    part("Partie 1 – Compréhension et production (10 points)", "Part 1 – Comprehension and writing (10 marks)", [
      B(compTopic, "Questions sur le texte (6 points)", "Questions on the text (6 marks)",
        "Lis attentivement le texte suivant (écrit pour ce sujet), puis réponds aux questions.\n\n" + text,
        "Read the following French text (written for this paper) carefully, then answer the questions.\n\n" + text, comp),
      B(prodTopic, "Production écrite (4 points)", "Writing (4 marks)", "", "", [
        essay({ d: 3, fr: `4° ${prod[0]}`, en: `4° ${prod[1]}`, rubric: grid(1.5, 1.5, 1), sFr: prod[2], sEn: prod[3] }),
      ]),
    ]),
    part("Partie 2 – Langue (10 points)", "Part 2 – Language (10 marks)",
      (isCollege(cls) ? FR_LANG_COL : FR_LANG_LYC).map(([tp, fr, en], i) => B(tp, `${fr} (2,5 points)`, `${en} (2.5 marks)`, "", "", [lang[i]]))),
  ]);
};

// ─── Anglais : grammar, vocabulary, reading, composition (4 × 5) ─────────────────────────────────────────────────
export const gap = (n: number, sentence: string, c: string[], whyFr: string, whyEn: string): Qn =>
  mcq({ d: 2, points: 1, fr: `${n}° Choisis la bonne réponse : ${sentence}`, en: `${n}° Choose the correct answer: ${sentence}`, c, ok: 0, sFr: [whyFr], sEn: [whyEn] });
export const rd = (n: number, fr: string, en: string, c: string[], sFr: string, sEn: string): Qn =>
  mcq({ d: 1, points: 1, fr: `${n}° ${fr}`, en: `${n}° ${en}`, c, ok: 0, sFr: [sFr], sEn: [sEn] });
const sec = (letter: string, nameFr: string, nameEn: string, blocks: PaperBlock[]): PaperPart =>
  part(`Section ${letter} – ${nameFr} (5 points)`, `Section ${letter} – ${nameEn} (5 marks)`, blocks);

export const angSeq = (cls: string, k: number, structTopic: string, tenses: Qn[], structs: Qn[], vocab: Qn[], text: string, reading: Qn[], compo: Prod): PaperSeed =>
  seqL(cls, "ANG", k, [
    sec("A", "Grammaire", "Grammar", [
      B("FL.ANG.TENSES", "Temps verbaux (3 points)", "Verb tenses (3 marks)", "", "", tenses),
      B(structTopic, "Structures (2 points)", "Structures (2 marks)", "", "", structs),
    ]),
    sec("B", "Vocabulaire", "Vocabulary", [B("FL.ANG.VOCABULARY", "Vocabulaire (5 points)", "Vocabulary (5 marks)", "", "", vocab)]),
    sec("C", "Compréhension écrite", "Reading comprehension", [
      B("FL.ANG.READING", "Texte (5 points)", "Text (5 marks)", "Lis le texte (écrit pour ce sujet) puis réponds aux questions.\n\n" + text, "Read the text (written for this paper) and answer the questions.\n\n" + text, reading),
    ]),
    sec("D", "Composition", "Composition", [
      B(cls === "CL_2NDE" ? "FX.ANG.WRITING" : "FL.ANG.COMPOSITION", "Rédaction (5 points)", "Composition (5 marks)", "", "", [
        essay({ d: 3, fr: compo[0], en: compo[1], sFr: compo[2], sEn: compo[3], rubric: [
          ["relev", "Pertinence : le sujet est traité", "Relevance: the topic is addressed", 2],
          ["org", "Organisation des idées", "Organisation of ideas", 1],
          ["lang", "Correction de la langue", "Accurate language", 1],
          ["orig", "Originalité et richesse du vocabulaire", "Originality and range of vocabulary", 1],
        ] }),
      ]),
    ]),
  ]);

// ─── Figures SVG (calculées à partir des données, pour rester justes) ────────────────────────────────────────────
const esc = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const r1 = (v: number) => Math.round(v * 10) / 10;
const fmt = (v: number) => String(v).replace(".", ",");
export const svgDoc = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="12"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
export const tx = (x: number, y: number, s: string, extra = "") => `<text x="${r1(x)}" y="${r1(y)}" fill="#0f172a"${extra}>${esc(s)}</text>`;
export const ln = (x1: number, y1: number, x2: number, y2: number, extra = "") =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="#0f172a"${extra}/>`;
export const MID = ' text-anchor="middle"';
export const END = ' text-anchor="end"';
export const TITLE = ' text-anchor="middle" font-size="13" font-weight="bold"';

// Diagramme ombrothermique : barres = précipitations (axe gauche), courbe = températures (axe droit, 0 à 40 °C).
export function climateFig(nameFr: string, nameEn: string, T: number[], P: number[], pMax: number): Fig {
  const x0 = 60, w = 28, y0 = 240, h = 190, tMax = 40;
  const py = (p: number) => y0 - (p / pMax) * h, ty = (t: number) => y0 - (t / tMax) * h;
  let b = tx(230, 20, `Diagramme climatique : ${nameFr}`, TITLE);
  b += ln(x0, y0, x0 + 12 * w, y0) + ln(x0, y0, x0, y0 - h) + ln(x0 + 12 * w, y0, x0 + 12 * w, y0 - h);
  for (let i = 0; i <= 4; i++) {
    const y = y0 - (h * i) / 4;
    b += ln(x0 - 4, y, x0, y) + tx(x0 - 6, y + 4, String((pMax * i) / 4), END) + ln(x0 + 12 * w, y, x0 + 12 * w + 4, y) + tx(x0 + 12 * w + 6, y + 4, String((tMax * i) / 4));
  }
  P.forEach((p, i) => { b += `<rect x="${x0 + i * w + 4}" y="${r1(py(p))}" width="20" height="${r1(y0 - py(p))}" fill="#047857" fill-opacity="0.8"/>`; });
  b += [..."JFMAMJJASOND"].map((m, i) => tx(x0 + i * w + 14, y0 + 16, m, MID)).join("");
  b += `<polyline points="${T.map((t, i) => `${x0 + i * w + 14},${r1(ty(t))}`).join(" ")}" fill="none" stroke="#0f172a" stroke-width="2"/>`;
  b += T.map((t, i) => `<circle cx="${x0 + i * w + 14}" cy="${r1(ty(t))}" r="2.5" fill="#0f172a"/>`).join("");
  b += tx(x0, y0 - h - 8, "P (mm)", MID) + tx(x0 + 12 * w, y0 - h - 8, "T (°C)", MID);
  b += `<rect x="70" y="262" width="14" height="10" fill="#047857" fill-opacity="0.8"/>` + tx(90, 271, "Précipitations (mm)") + ln(240, 267, 262, 267, ' stroke-width="2"') + tx(268, 271, "Températures (°C)");
  return {
    svg: svgDoc(460, 285, b),
    altFr: `Diagramme climatique de ${nameFr}. Précipitations mensuelles de janvier à décembre, en mm : ${P.join(" ; ")}. Températures moyennes mensuelles, en °C : ${T.map(fmt).join(" ; ")}.`,
    altEn: `Climate graph of ${nameEn}. Monthly rainfall from January to December, in mm: ${P.join("; ")}. Mean monthly temperatures, in °C: ${T.join("; ")}.`,
  };
}

// Pyramide des âges : groupes du plus jeune au plus âgé, valeurs en % de la population totale.
export function pyramidFig(nameFr: string, nameEn: string, groups: string[], men: number[], women: number[], max: number): Fig {
  const n = groups.length, top = 44, rh = 22, cx = 230, g = 30, s = 160 / max;
  let b = tx(230, 18, `Pyramide des âges : ${nameFr}`, TITLE) + tx(cx - 100, 36, "Hommes (%)", MID) + tx(cx + 100, 36, "Femmes (%)", MID);
  groups.forEach((grp, i) => {
    const y = top + (n - 1 - i) * rh;
    b += `<rect x="${r1(cx - g - men[i] * s)}" y="${y}" width="${r1(men[i] * s)}" height="18" fill="#047857"/>`;
    b += `<rect x="${cx + g}" y="${y}" width="${r1(women[i] * s)}" height="18" fill="#0f172a" fill-opacity="0.55"/>`;
    b += tx(cx, y + 13, grp, MID) + tx(cx - g - men[i] * s - 3, y + 13, fmt(men[i]), END) + tx(cx + g + women[i] * s + 3, y + 13, fmt(women[i]));
  });
  const yb = top + n * rh + 4;
  b += ln(cx - g - 160, yb, cx - g, yb) + ln(cx + g, yb, cx + g + 160, yb) + tx(cx - g - 160, yb + 14, fmt(max), MID) + tx(cx + g + 160, yb + 14, fmt(max), MID) + tx(cx, yb + 14, "0", MID);
  return {
    svg: svgDoc(460, yb + 22, b),
    altFr: `Pyramide des âges de ${nameFr}, en % de la population totale. ${groups.map((grp, i) => `${grp} ans : hommes ${fmt(men[i])}, femmes ${fmt(women[i])}`).join(" ; ")}.`,
    altEn: `Age pyramid of ${nameEn}, in % of the total population. ${groups.map((grp, i) => `${grp} years: men ${men[i]}, women ${women[i]}`).join("; ")}.`,
  };
}

// Diagramme en barres verticales : une étiquette peut tenir sur deux lignes avec « | ».
export function barsFig(titleFr: string, titleEn: string, labels: string[], values: number[], unitFr: string, unitEn: string, max: number): Fig {
  const x0 = 56, x1 = 450, y0 = 220, h = 170, slot = (x1 - x0) / labels.length, bw = Math.min(46, slot * 0.6);
  let b = tx(230, 18, titleFr, TITLE) + tx(x0 - 4, 36, unitFr, END.replace("end", "start") + ' font-size="12"');
  b += ln(x0, y0, x1, y0) + ln(x0, y0, x0, y0 - h);
  for (let i = 0; i <= 4; i++) { const y = y0 - (h * i) / 4; b += ln(x0 - 4, y, x0, y) + tx(x0 - 6, y + 4, fmt(r1((max * i) / 4)), END); }
  labels.forEach((lab, i) => {
    const cx = x0 + slot * i + slot / 2, top = y0 - (values[i] / max) * h;
    b += `<rect x="${r1(cx - bw / 2)}" y="${r1(top)}" width="${r1(bw)}" height="${r1(y0 - top)}" fill="#047857"/>` + tx(cx, top - 4, fmt(values[i]), MID);
    lab.split("|").forEach((l, j) => { b += tx(cx, y0 + 16 + j * 14, l, MID); });
  });
  const flat = (l: string) => l.replaceAll("|", " ");
  return {
    svg: svgDoc(460, 258, b),
    altFr: `Diagramme en barres : ${titleFr} (${unitFr}). ${labels.map((l, i) => `${flat(l)} : ${fmt(values[i])}`).join(" ; ")}.`,
    altEn: `Bar chart: ${titleEn} (${unitEn}). ${labels.map((l, i) => `${flat(l)}: ${values[i]}`).join("; ")}.`,
  };
}

// Frise chronologique : étiquettes en français, alternées au-dessus et au-dessous de l'axe.
export function friseFig(titleFr: string, titleEn: string, from: number, to: number, events: [number, string][], eventsEn: string[]): Fig {
  const xa = 20, xb = 440, ya = 82, X = (y: number) => xa + ((y - from) / (to - from)) * (xb - xa);
  const rows = [56, 112, 34, 134];
  let b = tx(230, 16, titleFr, TITLE) + ln(xa, ya, xb, ya, ' stroke-width="2"') + `<polygon points="${xb},${ya - 5} ${xb + 10},${ya} ${xb},${ya + 5}" fill="#0f172a"/>`;
  b += tx(xa, ya + 16, String(from), MID) + tx(xb - 10, ya + 16, String(to), MID);
  events.forEach(([y, lab], i) => {
    const x = X(y), ry = rows[i % 4], half = (String(y).length + 3 + lab.length) * 3.4 + 4, lx = Math.min(Math.max(x, half), 470 - half);
    b += `<circle cx="${r1(x)}" cy="${ya}" r="4" fill="#047857"/>` + ln(x, ya, lx, ry + (ry < ya ? 4 : -12), ' stroke-dasharray="2 2"');
    b += tx(lx, ry, `${y} : ${lab}`, MID);
  });
  return {
    svg: svgDoc(470, 150, b),
    altFr: `Frise chronologique de ${from} à ${to} : ${events.map(([y, l]) => `${y}, ${l}`).join(" ; ")}.`,
    altEn: `Timeline from ${from} to ${to}: ${events.map(([y], i) => `${y}, ${eventsEn[i]}`).join("; ")}.`,
  };
}

// Croquis simplifié du Cameroun (contour approché, longitude 8,5 à 16,2° E, latitude 1,7 à 13,1° N).
const CAM: [number, number][] = [[14.1, 13.1], [14.6, 12.2], [15.1, 11.2], [15.5, 10.1], [14.4, 9.9], [14.0, 9.0], [15.0, 8.0], [15.5, 7.4], [14.6, 5.6], [14.5, 4.3], [15.2, 3.5], [16.1, 2.6], [16.0, 2.0], [13.3, 2.2], [11.3, 2.2], [9.8, 2.3], [9.9, 3.0], [9.7, 3.7], [9.2, 3.9], [8.6, 4.6], [8.8, 5.8], [9.4, 6.4], [10.5, 6.9], [11.1, 6.5], [11.8, 7.0], [12.2, 8.0], [12.8, 8.7], [13.2, 10.0], [13.8, 10.9], [14.0, 11.9]];
export const CITY: Record<string, [number, number]> = {
  Yaoundé: [11.52, 3.87], Douala: [9.7, 4.05], Garoua: [13.4, 9.3], Maroua: [14.32, 10.59], Ngaoundéré: [13.58, 7.32], Bertoua: [13.68, 4.58],
  Bafoussam: [10.42, 5.48], Bamenda: [10.15, 5.96], Ebolowa: [11.15, 2.92], Buea: [9.24, 4.15], Kribi: [9.91, 2.94], Edéa: [10.13, 3.8], Limbe: [9.2, 4.02],
};
const mx = (lon: number) => (lon - 8.3) * 34 + 20, my = (lat: number) => (13.4 - lat) * 34 + 20;

export interface MapOpts {
  marks: [label: string, lon: number, lat: number][]; // points nommés ou numérotés
  bands?: { bounds: number[]; zones: string[] }; // limites en latitude et noms des zones, du sud au nord
  arrows?: [lon1: number, lat1: number, lon2: number, lat2: number, label: string][];
  paths?: [number, number][][]; // routes ou voies ferrées (lon, lat)
  legend?: string[];
}
export function camMap(titleFr: string, o: MapOpts, altFr: string, altEn: string): Fig {
  const pts = CAM.map(([lo, la]) => `${r1(mx(lo))},${r1(my(la))}`).join(" ");
  let b = `<defs><clipPath id="cm"><polygon points="${pts}"/></clipPath><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#047857"/></marker></defs>`;
  b += tx(230, 16, titleFr, TITLE) + `<polygon points="${pts}" fill="none" stroke="#0f172a" stroke-width="1.5"/>`;
  if (o.bands) {
    const { bounds, zones } = o.bands, lim = [1.7, ...bounds, 13.1];
    bounds.forEach((la) => { b += `<line x1="0" y1="${r1(my(la))}" x2="320" y2="${r1(my(la))}" stroke="#047857" stroke-width="2" stroke-dasharray="6 4" clip-path="url(#cm)"/>`; });
    zones.forEach((z, i) => { b += tx(318, r1(my((lim[i] + lim[i + 1]) / 2)), z, ' font-weight="bold"'); });
  }
  for (const path of o.paths ?? []) b += `<polyline points="${path.map(([lo, la]) => `${r1(mx(lo))},${r1(my(la))}`).join(" ")}" fill="none" stroke="#0f172a" stroke-width="3" stroke-dasharray="8 3"/>`;
  for (const [a1, b1, a2, b2, lab] of o.arrows ?? []) {
    b += `<line x1="${r1(mx(a1))}" y1="${r1(my(b1))}" x2="${r1(mx(a2))}" y2="${r1(my(b2))}" stroke="#047857" stroke-width="3" marker-end="url(#ar)"/>`;
    b += tx((mx(a1) + mx(a2)) / 2 + 8, (my(b1) + my(b2)) / 2, lab, ' font-weight="bold"');
  }
  for (const [lab, lo, la] of o.marks) b += `<circle cx="${r1(mx(lo))}" cy="${r1(my(la))}" r="4" fill="#047857"/>` + tx(mx(lo) + 6, my(la) + 4, lab);
  (o.legend ?? []).forEach((l, i) => { b += tx(318, 392 + i * 16, l); });
  b += tx(30, 46, "N", MID) + `<polygon points="30,50 25,66 35,66" fill="#0f172a"/>`;
  const km200 = (200 / 111) * 34;
  b += ln(30, 418, 30 + km200, 418, ' stroke-width="3"') + tx(30, 432, "0", MID) + tx(30 + km200, 432, "200 km", MID);
  return { svg: svgDoc(460, 440, b), altFr, altEn };
}
const P = (name: string, label = name): [string, number, number] => [label, ...CITY[name]];
export { P as cityMark };

// ═══ 4e ══════════════════════════════════════════════════════════════════════════════════════════════════════════
// ─── Français 4e ──────────────────────────────────────────────────────────────────────────────────────────────────
const FR_4E: PaperSeed[] = [
  frSeq("CL_4E", 1, "« Ce samedi-là, mon oncle Ateba me réveilla avant le jour. « Aujourd'hui, tu deviens pêcheur », dit-il en riant. Nous marchâmes jusqu'au bord de la Sanaga, où dormait sa pirogue. L'eau était lisse comme un miroir et une brume légère flottait au-dessus du fleuve. Mon oncle me montra comment lancer le filet : il fallait tourner le corps, puis ouvrir la main au bon moment. Mon premier lancer fut ridicule ; le filet tomba en boule à mes pieds. Au cinquième essai pourtant, il s'ouvrit comme une fleur et s'enfonça sans bruit. Quand nous le remontâmes, trois poissons argentés se débattaient dans les mailles. Je criai si fort qu'un héron s'envola de la rive. Ce soir-là, ma mère cuisina mes poissons et toute la famille me félicita. »", [
    M(1, 2, "Qui est le narrateur de ce récit ?", "Who is the narrator of this story?", [["un garçon qui apprend à pêcher avec son oncle", "a boy learning to fish with his uncle"], ["l'oncle Ateba", "Uncle Ateba"], ["la mère du garçon", "the boy's mother"], ["un pêcheur inconnu", "an unknown fisherman"]],
      "Le récit est à la 1re personne (« me », « je ») : c'est le neveu qui raconte sa première pêche.", "The story is in the first person: the nephew tells of his first fishing trip."),
    TF(2, 2, "Le garçon réussit son filet dès le premier lancer.", "The boy succeeds with his net on the first throw.", false,
      "Le premier lancer est « ridicule » ; il réussit « au cinquième essai » : faux.", "The first throw is 'ridiculous'; he succeeds 'on the fifth try': false."),
    M(3, 2, "Dans « il s'ouvrit comme une fleur », l'auteur emploie :", "In « il s'ouvrit comme une fleur », the author uses:", [["une comparaison", "a simile"], ["une métaphore", "a metaphor"], ["une personnification", "a personification"], ["une énumération", "a list"]],
      "L'outil « comme » relie le filet à la fleur : c'est une comparaison.", "The word « comme » (like) links the net to a flower: it is a simile."),
  ], ["Raconte en une dizaine de lignes un jour où tu as appris à faire quelque chose de nouveau (cuisiner, nager, cultiver…). Emploie le passé simple et l'imparfait.", "In about ten lines, tell of a day when you learnt something new (cooking, swimming, farming…). Use the passé simple and the imperfect.",
    ["Situer le récit (moment, lieu, personnages) à l'imparfait, puis enchaîner les actions au passé simple.", "Montrer une difficulté, puis la réussite et les sentiments du narrateur ; phrases correctes et ponctuées."],
    ["Set the scene (time, place, characters) in the imperfect, then the actions in the passé simple.", "Show a difficulty, then success and the narrator's feelings; correct, punctuated sentences."]], [
    M(1, 2.5, "Dans le texte, « lisse » signifie :", "In the text, « lisse » means:", [["sans plis ni vagues, uni", "smooth, without ripples"], ["très profond", "very deep"], ["boueux", "muddy"], ["glacé", "icy"]],
      "L'eau « lisse comme un miroir » est calme et unie.", "Water « smooth as a mirror » is calm and even."),
    M(2, 2.5, "Dans « Mon oncle me montra comment lancer le filet », le mot « me » est :", "In « Mon oncle me montra comment lancer le filet », the word « me » is:", [["complément d'objet indirect", "indirect object"], ["sujet", "subject"], ["complément d'objet direct", "direct object"], ["attribut du sujet", "subject complement"]],
      "On montre quelque chose À quelqu'un : « me » = à moi, COI.", "One shows something TO someone: « me » = to me, indirect object."),
    M(3, 2.5, "« Nous marchâmes » est conjugué au :", "« Nous marchâmes » is in the:", [["passé simple", "passé simple"], ["imparfait", "imperfect"], ["présent", "present"], ["passé composé", "perfect"]],
      "Terminaison -âmes à la 1re personne du pluriel des verbes en -er : passé simple.", "Ending -âmes in the 1st person plural of -er verbs: passé simple."),
    M(4, 2.5, "Complète : « Trois poissons … se débattaient dans les mailles. »", "Complete: « Trois poissons … se débattaient dans les mailles. »", ["argentés", "argenté", "argentées", "argentée"],
      "L'adjectif s'accorde avec « poissons », masculin pluriel : argentés.", "The adjective agrees with « poissons », masculine plural: argentés."),
  ]),
  frSeq("CL_4E", 2, "« Ma grand-mère Mbarga était potière à Pouma. Elle était petite et maigre, mais ses bras restaient forts comme des branches de manguier. Ses cheveux blancs, toujours noués dans un foulard bleu, encadraient un visage ridé où brillaient deux yeux vifs et malicieux. Assise sur un tabouret bas, devant sa case, elle pétrissait l'argile rouge pendant des heures. Ses doigts agiles faisaient naître des jarres rondes, des marmites et de petits bols qu'elle décorait de lignes fines. Elle parlait peu, mais chacune de ses paroles était une leçon. « Une jarre se fait lentement, disait-elle, comme un enfant bien élevé. » Les voisins venaient de loin acheter ses poteries, car on disait qu'elles gardaient l'eau plus fraîche que les autres. »", [
    M(1, 2, "Ce texte est surtout :", "This text is mainly:", [["un portrait", "a portrait"], ["un dialogue", "a dialogue"], ["une lettre", "a letter"], ["un texte argumentatif", "an argumentative text"]],
      "Il décrit l'aspect physique, les gestes et le caractère d'une personne : c'est un portrait.", "It describes a person's appearance, gestures and character: a portrait."),
    TF(2, 2, "Les poteries de la grand-mère avaient une bonne réputation.", "The grandmother's pottery had a good reputation.", true,
      "Les voisins « venaient de loin » car ses poteries gardaient l'eau plus fraîche : vrai.", "Neighbours 'came from far away' because her pots kept water cooler: true."),
    M(3, 2, "Le trait de caractère de la grand-mère qui ressort du texte est :", "The grandmother's character trait that stands out is:", [["la sagesse et la patience", "wisdom and patience"], ["la colère", "anger"], ["la paresse", "laziness"], ["la timidité maladive", "painful shyness"]],
      "Elle travaille des heures et chacune de ses paroles est « une leçon » : sagesse et patience.", "She works for hours and each word is 'a lesson': wisdom and patience."),
  ], ["Fais en une dizaine de lignes le portrait d'une personne âgée que tu admires : son physique, ses gestes et son caractère.", "In about ten lines, write a portrait of an elderly person you admire: appearance, gestures and character.",
    ["Organiser le portrait du physique au moral, avec des adjectifs précis.", "Ajouter une comparaison et une parole ou un geste typique ; conclure sur ce que l'on admire."],
    ["Organise the portrait from appearance to character, with precise adjectives.", "Add a simile and a typical saying or gesture; end with what you admire."]], [
    M(1, 2.5, "Le mot « agiles » peut être remplacé par :", "The word « agiles » can be replaced by:", ["habiles", "lents", "lourds", "maladroits"],
      "Des doigts agiles se déplacent avec aisance et adresse : habiles.", "Nimble fingers move with ease and skill: habiles."),
    M(2, 2.5, "Dans « Elle était petite et maigre », les adjectifs « petite » et « maigre » sont :", "In « Elle était petite et maigre », the adjectives « petite » and « maigre » are:", [["attributs du sujet", "subject complements"], ["épithètes", "attributive adjectives"], ["compléments d'objet", "objects"], ["appositions", "appositives"]],
      "Ils sont reliés au sujet par le verbe d'état « être » : attributs du sujet.", "They are linked to the subject by the linking verb « être »: subject complements."),
    M(3, 2.5, "« Elle pétrissait » est conjugué à l'imparfait. Ce temps exprime ici :", "« Elle pétrissait » is in the imperfect. Here this tense expresses:", [["une action habituelle qui dure", "a habitual, lasting action"], ["une action brève et unique", "a short, single action"], ["une action future", "a future action"], ["un ordre", "an order"]],
      "Dans un portrait, l'imparfait décrit des habitudes et des actions qui durent.", "In a portrait, the imperfect describes habits and lasting actions."),
    M(4, 2.5, "Complète : « Elle travaillait … l'ombre de sa case. »", "Complete: « Elle travaillait … l'ombre de sa case. »", ["à", "a", "as", "ah"],
      "On ne peut pas dire « avait » : c'est la préposition « à ».", "It cannot be replaced by « avait »: it is the preposition « à »."),
  ]),
  frSeq("CL_4E", 3, "« Il y a longtemps, en pleine saison sèche, tous les animaux de la savane mouraient de soif. Seul le grand puits du roi Éléphant contenait encore de l'eau. « Personne n'y boira sans me payer dix noix de kola ! » déclara le roi. Les animaux, trop pauvres, baissèrent la tête. Alors Lièvre, le plus petit de tous, s'avança. « Majesté, dit-il, j'ai entendu dire que l'eau de votre puits rend sages ceux qui la boivent. Un roi aussi sage que vous devrait la partager, sinon on croira qu'elle ne marche pas. » Éléphant réfléchit longtemps, car il tenait beaucoup à sa réputation. Le lendemain, il ouvrit son puits à tous. Depuis ce jour, dit-on, les animaux de la savane respectent l'intelligence plus que la force. »", [
    M(1, 2, "Ce texte est :", "This text is:", [["un conte", "a folk tale"], ["un article de journal", "a newspaper article"], ["un poème", "a poem"], ["une recette", "a recipe"]],
      "Formule « Il y a longtemps », animaux qui parlent, morale finale : c'est un conte.", "Opening formula 'long ago', talking animals, final moral: a folk tale."),
    M(2, 2, "Comment Lièvre obtient-il l'eau pour tous ?", "How does Hare get water for everyone?", [["il flatte l'orgueil du roi par la ruse", "he cleverly flatters the king's pride"], ["il paie dix noix de kola", "he pays ten kola nuts"], ["il attaque le roi", "he attacks the king"], ["il creuse un autre puits", "he digs another well"]],
      "Lièvre fait croire au roi que refuser le partage nuirait à sa réputation de sagesse.", "Hare makes the king believe refusing to share would harm his reputation for wisdom."),
    TF(3, 2, "La morale du conte est que la force vaut mieux que l'intelligence.", "The moral of the tale is that strength is better than intelligence.", false,
      "Le conte dit l'inverse : on respecte « l'intelligence plus que la force ».", "The tale says the opposite: intelligence is respected 'more than strength'."),
  ], ["Invente un court conte (une dizaine de lignes) où un petit animal triomphe d'un plus fort grâce à son intelligence.", "Invent a short tale (about ten lines) in which a small animal defeats a stronger one through cleverness.",
    ["Respecter la structure : situation initiale, problème, ruse, dénouement, morale.", "Employer le passé simple, un dialogue bien ponctué et une formule d'ouverture."],
    ["Follow the structure: opening, problem, trick, ending, moral.", "Use the passé simple, a well-punctuated dialogue and an opening formula."]], [
    M(1, 2.5, "Le mot « réputation » appartient à la même famille que :", "The word « réputation » belongs to the same family as:", ["réputé", "répéter", "repas", "reptile"],
      "Réputation et réputé ont le même radical et le même sens (opinion qu'on a de quelqu'un).", "Réputation and réputé share the same root and meaning."),
    M(2, 2.5, "Au discours indirect, « Personne n'y boira sans me payer », déclara le roi, devient :", "In reported speech, « Personne n'y boira sans me payer », déclara le roi, becomes:", [["Le roi déclara que personne n'y boirait sans le payer.", "Le roi déclara que personne n'y boirait sans le payer."], ["Le roi déclara que personne n'y boira sans me payer.", "Le roi déclara que personne n'y boira sans me payer."], ["Le roi déclara : personne n'y boirait.", "Le roi déclara : personne n'y boirait."], ["Le roi déclare que personne ne boit.", "Le roi déclare que personne ne boit."]],
      "Verbe introducteur au passé : le futur devient conditionnel ; « me » devient « le ».", "Reporting verb in the past: future becomes conditional; « me » becomes « le »."),
    M(3, 2.5, "Mets « Personne n'y boira » à la 2e personne du pluriel du futur simple, à la forme affirmative : « Vous y … ».", "Put « boire » in the simple future, 2nd person plural: « Vous y … ».", ["boirez", "buvez", "boiriez", "buviez"],
      "Futur simple de boire : je boirai, vous boirez.", "Simple future of boire: je boirai, vous boirez."),
    M(4, 2.5, "Complète : « Lièvre aimait … amis ; il voulait sauver … animaux. »", "Complete: « Lièvre aimait … amis ; il voulait sauver … animaux. »", ["ses / ces", "ces / ses", "ses / ses", "c'est / ces"],
      "« ses » = les siens (ses amis) ; « ces » = ceux-là, démonstratif (ces animaux).", "« ses » = his (his friends); « ces » = those, demonstrative (those animals)."),
  ]),
  frSeq("CL_4E", 4, "« LE PÈRE, posant son journal. — Ngo, viens ici. Depuis combien de temps ce téléphone est-il dans ta main ?\nNGO, sans lever les yeux. — Juste cinq minutes, papa.\nLE PÈRE. — Cinq minutes ? Le soleil était encore haut quand tu as commencé. Regarde : il fait nuit !\nNGO. — Mais je révise ! Mes camarades envoient les cours sur le groupe de la classe.\nLE PÈRE, s'approchant. — Montre-moi ce cours. (Il regarde l'écran.) Des vidéos de danse… C'est un nouveau chapitre de géographie, peut-être ?\nNGO, gênée. — Bon… j'ai regardé deux ou trois vidéos.\nLE PÈRE, doucement. — Écoute, ma fille. Je ne t'interdis pas le téléphone. Mais à partir de ce soir, il dort au salon après vingt heures. D'accord ?\nNGO, après un silence. — D'accord, papa. »", [
    M(1, 2, "Ce texte est un extrait :", "This text is an extract from:", [["de pièce de théâtre", "a play"], ["de roman", "a novel"], ["de poème", "a poem"], ["de lettre", "a letter"]],
      "Noms des personnages en majuscules, répliques et didascalies : c'est du théâtre.", "Characters' names in capitals, lines and stage directions: it is a play."),
    TF(2, 2, "Ngo révisait vraiment sa leçon de géographie.", "Ngo was really revising her geography lesson.", false,
      "Le père découvre des vidéos de danse et Ngo avoue, « gênée » : faux.", "The father finds dance videos and Ngo admits it, 'embarrassed': false."),
    M(3, 2, "« C'est un nouveau chapitre de géographie, peut-être ? » : le père s'exprime avec :", "« C'est un nouveau chapitre de géographie, peut-être ? »: the father speaks with:", [["ironie", "irony"], ["colère violente", "violent anger"], ["tristesse", "sadness"], ["admiration", "admiration"]],
      "Il dit le contraire de ce qu'il pense pour se moquer gentiment : c'est de l'ironie.", "He says the opposite of what he thinks to tease her gently: irony."),
  ], ["Écris la suite de la scène (8 à 10 répliques) : le lendemain, Ngo propose à son père un emploi du temps pour concilier téléphone et études.", "Write the rest of the scene (8 to 10 lines): the next day, Ngo suggests to her father a timetable combining phone and studies.",
    ["Respecter la présentation théâtrale : noms des personnages, tirets, didascalies entre parenthèses.", "Des répliques vivantes qui font avancer la discussion jusqu'à un accord."],
    ["Follow play layout: characters' names, dashes, stage directions in brackets.", "Lively lines that move the discussion towards an agreement."]], [
    M(1, 2.5, "Dans le texte, le mot « gênée » signifie :", "In the text, « gênée » means:", [["embarrassée", "embarrassed"], ["joyeuse", "joyful"], ["fatiguée", "tired"], ["furieuse", "furious"]],
      "Prise en faute, Ngo est mal à l'aise : embarrassée.", "Caught out, Ngo feels uneasy: embarrassed."),
    M(2, 2.5, "« Montre-moi ce cours. » est une phrase :", "« Montre-moi ce cours. » is a sentence that is:", [["injonctive (impérative)", "imperative"], ["interrogative", "interrogative"], ["exclamative", "exclamatory"], ["négative", "negative"]],
      "Le verbe à l'impératif exprime un ordre : phrase injonctive.", "The verb in the imperative gives an order: imperative sentence."),
    M(3, 2.5, "À l'impératif présent, 2e personne du singulier, le verbe « écouter » s'écrit :", "In the present imperative, 2nd person singular, « écouter » is written:", ["écoute", "écoutes", "écouter", "écoutez"],
      "Les verbes en -er ne prennent pas de -s à la 2e personne du singulier de l'impératif.", "-er verbs take no -s in the 2nd person singular imperative."),
    M(4, 2.5, "Complète : « Les élèves … envoyé les cours ; … les lira ce soir. »", "Complete: « Les élèves … envoyé les cours ; … les lira ce soir. »", ["ont / on", "on / ont", "ont / ont", "on / on"],
      "« ont » = avaient (verbe avoir) ; « on » = il, pronom sujet.", "« ont » = avaient (verb avoir); « on » = il, subject pronoun."),
  ]),
  frSeq("CL_4E", 5, "« Garoua, le 28 décembre\nCher Thomas,\nJ'espère que tu vas bien et que l'harmattan ne te gêne pas trop à Yaoundé. Ici, les matinées sont fraîches et un fin voile de poussière couvre le ciel. Je t'écris pour te raconter nos fêtes. Le 25, toute la famille s'est réunie chez mon grand-père. Mes tantes sont arrivées de Maroua avec des sacs remplis d'arachides et de mil. Nous avons préparé un grand repas que nous avons partagé avec les voisins, chrétiens et musulmans, car chez nous la fête appartient à tout le monde. Le soir, mes cousins ont joué de la musique et les plus vieux ont raconté des histoires de leur jeunesse. Et toi, comment se sont passées tes vacances ? Écris-moi vite.\nTon ami Aminou »", [
    M(1, 2, "Qui écrit cette lettre, et à qui ?", "Who writes this letter, and to whom?", [["Aminou écrit à son ami Thomas", "Aminou writes to his friend Thomas"], ["Thomas écrit à Aminou", "Thomas writes to Aminou"], ["Aminou écrit à son grand-père", "Aminou writes to his grandfather"], ["Les tantes écrivent à Aminou", "The aunts write to Aminou"]],
      "La formule d'appel « Cher Thomas » et la signature « Ton ami Aminou » le montrent.", "The greeting 'Cher Thomas' and the signature 'Ton ami Aminou' show it."),
    TF(2, 2, "Dans la famille d'Aminou, la fête est partagée avec des voisins de religions différentes.", "In Aminou's family, the feast is shared with neighbours of different religions.", true,
      "« avec les voisins, chrétiens et musulmans » : vrai.", "'with the neighbours, Christians and Muslims': true."),
    M(3, 2, "La lettre se termine par une question pour :", "The letter ends with a question in order to:", [["inviter Thomas à répondre", "invite Thomas to reply"], ["critiquer Thomas", "criticise Thomas"], ["donner un ordre aux voisins", "give the neighbours an order"], ["décrire Garoua", "describe Garoua"]],
      "« Et toi… ? Écris-moi vite » : la question relance l'échange de lettres.", "'And you…? Write soon': the question keeps the exchange of letters going."),
  ], ["Réponds à Aminou par une lettre d'une dizaine de lignes : raconte-lui comment tu as passé tes vacances de Noël.", "Reply to Aminou in a letter of about ten lines: tell him how you spent your Christmas holidays.",
    ["Respecter la forme : lieu et date, formule d'appel, corps de la lettre, formule finale, signature.", "Raconter au passé composé avec des détails concrets et poser une question à son ami."],
    ["Respect the layout: place and date, greeting, body, closing formula, signature.", "Narrate in the perfect tense with concrete details and ask your friend a question."]], [
    M(1, 2.5, "« L'harmattan » est :", "« L'harmattan » is:", [["un vent sec et poussiéreux de saison sèche", "a dry, dusty wind of the dry season"], ["une fête traditionnelle", "a traditional feast"], ["une plante", "a plant"], ["un instrument de musique", "a musical instrument"]],
      "Le texte l'associe à la poussière et aux matinées fraîches : c'est un vent sec venu du Sahara.", "The text links it to dust and cool mornings: it is a dry wind from the Sahara."),
    M(2, 2.5, "Dans « un grand repas que nous avons partagé », « que nous avons partagé » est une proposition subordonnée :", "In « un grand repas que nous avons partagé », « que nous avons partagé » is a subordinate clause that is:", [["relative", "relative"], ["circonstancielle de cause", "adverbial of cause"], ["complétive", "a noun clause"], ["indépendante", "independent"]],
      "Elle est introduite par le pronom relatif « que » et complète le nom « repas ».", "It is introduced by the relative pronoun « que » and completes the noun « repas »."),
    M(3, 2.5, "« Mes tantes sont arrivées » : le participe passé s'accorde car :", "« Mes tantes sont arrivées »: the past participle agrees because:", [["il est employé avec être et s'accorde avec le sujet", "it is used with être and agrees with the subject"], ["il est employé avec avoir", "it is used with avoir"], ["il précède le nom", "it comes before the noun"], ["il ne s'accorde jamais", "it never agrees"]],
      "Avec l'auxiliaire être, le participe s'accorde avec le sujet « mes tantes » (féminin pluriel).", "With être, the participle agrees with the subject « mes tantes » (feminine plural)."),
    M(4, 2.5, "Complète : « Mes cousins … arrivés avec … tambour. »", "Complete: « Mes cousins … arrivés avec … tambour. »", ["sont / son", "son / sont", "sont / sont", "son / son"],
      "« sont » = étaient (verbe être) ; « son » = le sien (déterminant possessif).", "« sont » = étaient (verb être); « son » = his (possessive)."),
  ]),
  frSeq("CL_4E", 6, "« Faut-il donner plus de place au sport à l'école ? Certains parents pensent que les heures d'éducation physique font perdre du temps aux élèves. Pourtant, le sport présente de nombreux avantages. D'abord, il entretient la santé : courir, sauter ou jouer au handball renforce le cœur et évite l'excès de poids. Ensuite, il apprend à vivre ensemble. Sur un terrain, on respecte des règles, on encourage ses coéquipiers et on accepte la défaite. Enfin, le sport aide à mieux travailler en classe, car un corps reposé et détendu favorise la concentration. Bien sûr, il ne doit pas remplacer les autres matières. Mais une école qui oublie le corps ne forme qu'une moitié de l'élève. »", [
    M(1, 2, "La thèse défendue par l'auteur est :", "The thesis defended by the author is:", [["le sport est utile à l'école et mérite sa place", "sport is useful at school and deserves its place"], ["le sport fait perdre du temps", "sport wastes time"], ["le sport doit remplacer les autres matières", "sport should replace other subjects"], ["seuls les champions doivent faire du sport", "only champions should do sport"]],
      "Après l'opinion des parents, « Pourtant » introduit la thèse : le sport présente de nombreux avantages.", "After the parents' view, « Pourtant » introduces the thesis: sport has many advantages."),
    M(2, 2, "Combien d'arguments l'auteur donne-t-il en faveur du sport ?", "How many arguments does the author give in favour of sport?", ["trois", "deux", "quatre", "un"],
      "« D'abord » (santé), « Ensuite » (vivre ensemble), « Enfin » (concentration) : trois.", "« D'abord » (health), « Ensuite » (living together), « Enfin » (concentration): three."),
    TF(3, 2, "La dernière phrase résume l'idée que l'école doit former le corps et l'esprit.", "The last sentence sums up the idea that school should train both body and mind.", true,
      "« une école qui oublie le corps ne forme qu'une moitié de l'élève » : vrai.", "'a school that forgets the body trains only half of the pupil': true."),
  ], ["Faut-il organiser des activités culturelles (théâtre, chant, danse) dans ton établissement ? Donne ton avis en une dizaine de lignes, avec deux arguments et un exemple.", "Should your school organise cultural activities (drama, singing, dance)? Give your opinion in about ten lines, with two arguments and an example.",
    ["Annoncer clairement sa position dès la première phrase.", "Deux arguments reliés par des connecteurs (d'abord, ensuite, enfin), un exemple et une conclusion."],
    ["State one's position clearly in the first sentence.", "Two arguments linked by connectives (first, then, finally), an example and a conclusion."]], [
    M(1, 2.5, "Le contraire de « défaite » est :", "The opposite of « défaite » is:", ["victoire", "échec", "perte", "chute"],
      "La défaite s'oppose à la victoire.", "Defeat is the opposite of victory."),
    M(2, 2.5, "Dans le texte, le connecteur « Pourtant » exprime :", "In the text, the connective « Pourtant » expresses:", [["l'opposition", "contrast"], ["la cause", "cause"], ["la conséquence", "consequence"], ["le temps", "time"]],
      "« Pourtant » oppose la thèse de l'auteur à l'opinion des parents.", "« Pourtant » sets the author's thesis against the parents' opinion."),
    M(3, 2.5, "Complète au conditionnel présent : « Si l'école donnait plus d'heures de sport, les élèves … plus concentrés. »", "Complete with the present conditional: « Si l'école donnait plus d'heures de sport, les élèves … plus concentrés. »", ["seraient", "seront", "sont", "étaient"],
      "Si + imparfait entraîne le conditionnel présent dans la principale : seraient.", "If + imperfect requires the present conditional in the main clause: seraient."),
    M(4, 2.5, "Complète : « Les règles que les joueurs ont … ont été respectées. »", "Complete: « Les règles que les joueurs ont … ont été respectées. »", ["apprises", "appris", "apprise", "apprendre"],
      "Avec avoir, le participe s'accorde avec le COD placé avant : « que » = les règles, féminin pluriel.", "With avoir, the participle agrees with the preceding object: « que » = les règles, feminine plural."),
  ]),
];

// ─── Anglais 4e ───────────────────────────────────────────────────────────────────────────────────────────────────
const ST = "FL.ANG.STRUCTURES";
const ANG_4E: PaperSeed[] = [
  angSeq("CL_4E", 1, ST, [
    gap(1, "Every morning, Abena ___ to school on foot.", ["walks", "walk", "is walk", "walking"], "Habitude : présent simple, -s à la 3e personne du singulier.", "Habit: simple present, -s in the third person singular."),
    gap(2, "Look! The children ___ in the yard.", ["are playing", "play", "plays", "played"], "« Look! » : action en cours, présent progressif.", "'Look!': action in progress, present continuous."),
    gap(3, "My father ___ not like noise.", ["does", "do", "is", "has"], "Négation au présent simple, 3e personne : does not.", "Simple present negative, third person: does not."),
  ], [
    gap(4, "___ is your name? – My name is Abena.", ["What", "Who", "Where", "When"], "On demande le nom avec « What ».", "We ask for a name with 'What'."),
    gap(5, "There ___ thirty pupils in my class.", ["are", "is", "am", "be"], "« There are » + nom pluriel.", "'There are' + plural noun."),
  ], [
    gap(1, "We write on the ___ with chalk.", ["blackboard", "ceiling", "window", "floor"], "On écrit à la craie au tableau.", "Chalk is used on the blackboard."),
    gap(2, "The person who runs a school is the ___.", ["principal", "pupil", "driver", "nurse"], "Le chef d'établissement : principal.", "The head of a school: principal."),
    gap(3, "The opposite of “early” is ___.", ["late", "soon", "fast", "first"], "Early s'oppose à late.", "Early is the opposite of late."),
    gap(4, "We eat lunch at ___.", ["noon", "midnight", "dawn", "sunrise"], "Le déjeuner se prend à midi.", "Lunch is eaten at noon."),
    gap(5, "A book that gives the meaning of words is a ___.", ["dictionary", "novel", "map", "diary"], "Le dictionnaire donne le sens des mots.", "A dictionary gives word meanings."),
  ], "Abena is twelve years old and she lives in Bafoussam. She is in Form Two. Every day, she wakes up at half past five, sweeps the compound and takes a bath. Then she eats bread and tea with her little brother. School starts at half past seven. Abena's favourite subject is English, but she finds mathematics difficult. At break, she buys puff-puff and plays with her friends. After school, she helps her mother at the shop before doing her homework.", [
    rd(1, "Où habite Abena ?", "Where does Abena live?", ["In Bafoussam", "In Douala", "In Garoua", "In Limbe"], "« she lives in Bafoussam ».", "'she lives in Bafoussam'."),
    rd(2, "À quelle heure se réveille-t-elle ?", "What time does she wake up?", ["At half past five", "At seven o'clock", "At half past seven", "At six o'clock"], "« she wakes up at half past five ».", "'she wakes up at half past five'."),
    rd(3, "Quelle est sa matière préférée ?", "What is her favourite subject?", ["English", "Mathematics", "History", "Sport"], "« Abena's favourite subject is English ».", "'Abena's favourite subject is English'."),
    rd(4, "Que fait-elle à la récréation ?", "What does she do at break?", ["She buys puff-puff and plays", "She sleeps", "She goes home", "She reads a novel"], "« she buys puff-puff and plays with her friends ».", "'she buys puff-puff and plays with her friends'."),
    rd(5, "Qui aide-t-elle après l'école ?", "Who does she help after school?", ["Her mother", "Her teacher", "Her brother", "Her friend"], "« she helps her mother at the shop ».", "'she helps her mother at the shop'."),
  ], ["Rédige en anglais un paragraphe d'environ 80 mots décrivant ta journée d'école.", "Write a paragraph of about 80 words describing your school day.",
    ["Présenter les étapes de la journée dans l'ordre, au présent simple.", "Utiliser des heures et des mots de liaison (first, then, after that, finally)."],
    ["Present the steps of the day in order, in the simple present.", "Use times and linking words (first, then, after that, finally)."]]),

  angSeq("CL_4E", 2, ST, [
    gap(1, "Last holidays, we ___ to Kribi.", ["travelled", "travel", "travels", "are travelling"], "« Last holidays » : prétérit.", "'Last holidays': simple past."),
    gap(2, "She ___ a beautiful shell on the beach yesterday.", ["found", "find", "finds", "founded"], "Prétérit irrégulier : find → found.", "Irregular past: find → found."),
    gap(3, "___ you swim in the sea? – Yes, I did.", ["Did", "Do", "Were", "Have"], "Question au prétérit : Did + base verbale.", "Past simple question: Did + base form."),
  ], [
    gap(4, "These are ___ shoes; they belong to me.", ["my", "me", "mine", "I"], "Devant un nom : adjectif possessif « my ».", "Before a noun: possessive adjective 'my'."),
    gap(5, "Those shoes are not yours; they are ___.", ["mine", "my", "me", "I"], "Sans nom après : pronom possessif « mine ».", "With no noun after it: possessive pronoun 'mine'."),
  ], [
    gap(1, "The sand on the beach is ___ and yellow.", ["soft", "loud", "sour", "tall"], "Le sable est doux (soft).", "Sand is soft."),
    gap(2, "People who catch fish are ___.", ["fishermen", "farmers", "tailors", "drivers"], "Pêcheurs : fishermen.", "People who catch fish: fishermen."),
    gap(3, "A small boat made from a tree trunk is a ___.", ["canoe", "train", "lorry", "plane"], "Une pirogue : canoe.", "A dugout boat: canoe."),
    gap(4, "The sun rises in the ___.", ["east", "west", "north", "south"], "Le soleil se lève à l'est.", "The sun rises in the east."),
    gap(5, "We took many ___ with my father's phone.", ["photos", "letters", "meals", "songs"], "On prend des photos avec un téléphone.", "Photos are taken with a phone."),
  ], "During the long holidays, Mbappe's family travelled from Yaoundé to Kribi by bus. The journey lasted four hours. In Kribi, they visited the Lobé Falls, where the river falls directly into the sea. Mbappe's little sister was afraid of the waves, but she enjoyed building sand castles. In the evening, they ate grilled fish and plantains near the beach. On the last day, Mbappe bought a small wooden canoe for his grandfather. He promised himself to come back the next year.", [
    rd(1, "Comment la famille est-elle allée à Kribi ?", "How did the family travel to Kribi?", ["By bus", "By train", "By plane", "By boat"], "« by bus ».", "'by bus'."),
    rd(2, "Combien de temps a duré le voyage ?", "How long did the journey last?", ["Four hours", "Two hours", "One day", "Six hours"], "« The journey lasted four hours ».", "'The journey lasted four hours'."),
    rd(3, "Qu'ont-ils visité ?", "What did they visit?", ["The Lobé Falls", "A museum", "A zoo", "A school"], "« they visited the Lobé Falls ».", "'they visited the Lobé Falls'."),
    rd(4, "De quoi la petite sœur avait-elle peur ?", "What was the little sister afraid of?", ["The waves", "The fish", "The bus", "The sand"], "« afraid of the waves ».", "'afraid of the waves'."),
    rd(5, "Qu'a acheté Mbappe pour son grand-père ?", "What did Mbappe buy for his grandfather?", ["A small wooden canoe", "A fish", "A hat", "A shirt"], "« a small wooden canoe for his grandfather ».", "'a small wooden canoe for his grandfather'."),
  ], ["Rédige en anglais un récit d'environ 80 mots sur une visite que tu as faite pendant les vacances.", "Write a story of about 80 words about a visit you made during the holidays.",
    ["Raconter au prétérit (verbes réguliers et irréguliers) en situant le lieu et les personnes.", "Dire ce qu'on a vu, fait et ressenti, puis conclure."],
    ["Narrate in the simple past (regular and irregular verbs), stating place and people.", "Say what you saw, did and felt, then conclude."]]),

  angSeq("CL_4E", 3, ST, [
    gap(1, "Look at those dark clouds! It ___ rain.", ["is going to", "goes to", "went to", "has"], "Prévision fondée sur un indice visible : be going to.", "Prediction based on visible evidence: be going to."),
    gap(2, "I think farmers ___ plant maize next week.", ["will", "did", "are", "were"], "Futur simple pour une prévision : will + base verbale.", "Simple future for a prediction: will + base form."),
    gap(3, "The rainy season usually ___ in March in the South.", ["starts", "start", "started", "is start"], "Fait général : présent simple.", "General fact: simple present."),
  ], [
    gap(4, "Take ___ umbrella; it is raining.", ["an", "a", "two", "these"], "« an » devant un son voyelle : an umbrella.", "'an' before a vowel sound: an umbrella."),
    gap(5, "How ___ rain falls in Debundscha every year?", ["much", "many", "long", "often"], "Rain est indénombrable : how much.", "Rain is uncountable: how much."),
  ], [
    gap(1, "When it rains a lot, rivers can ___.", ["flood", "freeze", "burn", "dry"], "Beaucoup de pluie : inondation (flood).", "Heavy rain: flood."),
    gap(2, "A long period without rain is a ___.", ["drought", "storm", "flood", "rainbow"], "Une longue sécheresse : drought.", "A long dry period: drought."),
    gap(3, "Thunder and lightning come with a ___.", ["storm", "breeze", "harvest", "garden"], "Tonnerre et éclairs : orage (storm).", "Thunder and lightning: storm."),
    gap(4, "Farmers ___ their crops at the end of the season.", ["harvest", "plant", "sow", "water"], "En fin de saison, on récolte (harvest).", "At the end of the season, crops are harvested."),
    gap(5, "The colours in the sky after the rain form a ___.", ["rainbow", "cloud", "fog", "wind"], "Arc-en-ciel : rainbow.", "Rainbow."),
  ], "In the South of Cameroon, there are two rainy seasons and two dry seasons every year. The first rains usually come in March. Farmers are happy because they can plant groundnuts and maize. Children like the rain, but they don't like the mud on the roads to school. Sometimes, heavy storms destroy roofs and bring down trees. This year, the weather service says the rains will be very strong in September. Families living near rivers are going to move to safer places.", [
    rd(1, "Combien de saisons des pluies y a-t-il au Sud ?", "How many rainy seasons are there in the South?", ["Two", "One", "Three", "Four"], "« two rainy seasons ».", "'two rainy seasons'."),
    rd(2, "Quand arrivent les premières pluies ?", "When do the first rains come?", ["In March", "In January", "In September", "In December"], "« The first rains usually come in March ».", "'The first rains usually come in March'."),
    rd(3, "Que plantent les agriculteurs ?", "What do farmers plant?", ["Groundnuts and maize", "Cocoa and coffee", "Rice and cotton", "Bananas"], "« groundnuts and maize ».", "'groundnuts and maize'."),
    rd(4, "Qu'est-ce que les enfants n'aiment pas ?", "What don't the children like?", ["The mud on the roads", "The rain", "The farms", "The trees"], "« they don't like the mud ».", "'they don't like the mud'."),
    rd(5, "Que vont faire les familles qui vivent près des rivières ?", "What are the families living near rivers going to do?", ["Move to safer places", "Plant maize", "Build new roofs", "Go fishing"], "« are going to move to safer places ».", "'are going to move to safer places'."),
  ], ["Rédige en anglais un paragraphe d'environ 80 mots sur tes projets pour les prochaines vacances.", "Write a paragraph of about 80 words about your plans for the next holidays.",
    ["Employer be going to et will pour parler de ses projets.", "Préciser où, avec qui et pourquoi ; conclure par un souhait."],
    ["Use be going to and will to talk about plans.", "Say where, with whom and why; end with a wish."]]),

  angSeq("CL_4E", 4, ST, [
    gap(1, "You look tired. You ___ go to bed early.", ["should", "mustn't", "can't", "didn't"], "Conseil : should + base verbale.", "Advice: should + base form."),
    gap(2, "Pupils ___ wash their hands before eating.", ["must", "mustn't", "don't", "aren't"], "Obligation : must.", "Obligation: must."),
    gap(3, "You ___ drink dirty water; it is dangerous.", ["mustn't", "must", "should", "can"], "Interdiction : mustn't.", "Prohibition: mustn't."),
  ], [
    gap(4, "My brother is ill. He has got ___ fever.", ["a", "an", "two", "these"], "« a » devant un son consonne : a fever.", "'a' before a consonant sound: a fever."),
    gap(5, "___ you help me, please? – Yes, of course.", ["Can", "Must", "Do", "Are"], "Demande polie : Can you…?", "Polite request: Can you…?"),
  ], [
    gap(1, "A doctor works in a ___.", ["hospital", "garage", "bakery", "market"], "Le médecin travaille à l'hôpital.", "A doctor works in a hospital."),
    gap(2, "We clean our teeth with a ___.", ["toothbrush", "comb", "spoon", "towel"], "On se brosse les dents avec une brosse à dents.", "Teeth are cleaned with a toothbrush."),
    gap(3, "A sick person treated in hospital is a ___.", ["patient", "teacher", "visitor", "pilot"], "Un malade hospitalisé : patient.", "A sick person in hospital: patient."),
    gap(4, "Fruit and vegetables are good for your ___.", ["health", "money", "shoes", "car"], "Ils sont bons pour la santé.", "They are good for your health."),
    gap(5, "Tiny living things that cause disease are ___.", ["germs", "seeds", "stones", "leaves"], "Microbes : germs.", "Microbes: germs."),
  ], "Many diseases are spread by dirty hands. When we touch money, door handles or animals, germs stay on our fingers. If we eat without washing our hands, these germs enter our body. That is why doctors say that we must wash our hands with soap and clean water, for at least twenty seconds. We should do it before eating, after using the toilet and after playing outside. In many schools in Cameroon, pupils now have buckets with taps in the yard. Washing hands is cheap, but it saves many lives.", [
    rd(1, "Comment beaucoup de maladies se propagent-elles ?", "How are many diseases spread?", ["By dirty hands", "By the sun", "By books", "By music"], "« spread by dirty hands ».", "'spread by dirty hands'."),
    rd(2, "Avec quoi faut-il se laver les mains ?", "What must we wash our hands with?", ["Soap and clean water", "Only water", "Sand", "Oil"], "« with soap and clean water ».", "'with soap and clean water'."),
    rd(3, "Combien de temps au moins ?", "For how long at least?", ["Twenty seconds", "Two seconds", "Five minutes", "One hour"], "« for at least twenty seconds ».", "'for at least twenty seconds'."),
    rd(4, "Qu'ont maintenant beaucoup d'écoles ?", "What do many schools now have?", ["Buckets with taps", "Swimming pools", "Hospitals", "Computers"], "« buckets with taps in the yard ».", "'buckets with taps in the yard'."),
    rd(5, "Selon le texte, se laver les mains est :", "According to the text, washing hands is:", ["Cheap and it saves lives", "Expensive", "Useless", "Dangerous"], "« cheap, but it saves many lives ».", "'cheap, but it saves many lives'."),
  ], ["Ton ami a le paludisme. Écris-lui en anglais une courte lettre (environ 80 mots) pour lui donner des conseils.", "Your friend has malaria. Write him a short letter (about 80 words) giving him advice.",
    ["Respecter la forme de la lettre amicale (adresse, date, Dear…, signature).", "Donner trois conseils avec should / must et souhaiter un prompt rétablissement."],
    ["Respect the friendly letter layout (address, date, Dear…, signature).", "Give three pieces of advice with should / must and wish a quick recovery."]]),

  angSeq("CL_4E", 5, ST, [
    gap(1, "Yaoundé ___ more hills than Douala.", ["has", "have", "having", "is having"], "Sujet singulier, présent simple : has.", "Singular subject, simple present: has."),
    gap(2, "While I ___ in Douala, it rained every day.", ["was staying", "am staying", "stay", "stays"], "Action en cours dans le passé : was + -ing.", "Action in progress in the past: was + -ing."),
    gap(3, "My cousin ___ in Douala since 2020.", ["has lived", "lives", "lived", "is living"], "« since » + action qui dure jusqu'à maintenant : present perfect.", "'since' + action lasting until now: present perfect."),
  ], [
    gap(4, "Douala is ___ than Yaoundé.", ["hotter", "more hot", "hottest", "the hotter"], "Adjectif court : -er + than ; hot → hotter.", "Short adjective: -er + than; hot → hotter."),
    gap(5, "Mount Cameroon is the ___ mountain in West Africa.", ["highest", "higher", "most high", "high"], "Superlatif d'un adjectif court : the + -est.", "Superlative of a short adjective: the + -est."),
  ], [
    gap(1, "A place where ships stop is a ___.", ["port", "farm", "forest", "desert"], "Les navires accostent dans un port.", "Ships stop at a port."),
    gap(2, "Too many cars in the street cause traffic ___.", ["jams", "lights", "rules", "signs"], "Embouteillages : traffic jams.", "Traffic jams."),
    gap(3, "The opposite of “crowded” is ___.", ["empty", "busy", "noisy", "full"], "Crowded (bondé) s'oppose à empty.", "Crowded is the opposite of empty."),
    gap(4, "The main city of a country, where the government sits, is its ___.", ["capital", "village", "market", "border"], "La capitale : capital.", "The capital."),
    gap(5, "The people who live in a town are its ___.", ["inhabitants", "visitors", "tourists", "strangers"], "Les habitants : inhabitants.", "Inhabitants."),
  ], "Ngozi was born in a small village near Mamfe, but she now lives in Douala with her aunt. Life in the city is very different. In the village, the air is fresh and everybody knows everybody. In Douala, the streets are more crowded and the traffic is heavier, especially in the morning. However, there are more schools, hospitals and jobs. Ngozi thinks the village is quieter and more peaceful, but the city is more exciting. During the holidays, she always goes back to her village to see her grandparents.", [
    rd(1, "Où est née Ngozi ?", "Where was Ngozi born?", ["In a village near Mamfe", "In Douala", "In Yaoundé", "In Buea"], "« born in a small village near Mamfe ».", "'born in a small village near Mamfe'."),
    rd(2, "Avec qui vit-elle à Douala ?", "Who does she live with in Douala?", ["Her aunt", "Her parents", "Her grandparents", "Her friend"], "« with her aunt ».", "'with her aunt'."),
    rd(3, "Quand la circulation est-elle la plus dense ?", "When is the traffic heaviest?", ["In the morning", "At night", "On Sundays", "At noon"], "« especially in the morning ».", "'especially in the morning'."),
    rd(4, "Quel avantage la ville a-t-elle ?", "What advantage does the city have?", ["More schools, hospitals and jobs", "Fresh air", "Fewer cars", "Bigger farms"], "« more schools, hospitals and jobs ».", "'more schools, hospitals and jobs'."),
    rd(5, "Selon Ngozi, le village est :", "According to Ngozi, the village is:", ["Quieter and more peaceful", "More exciting", "More crowded", "Noisier"], "« the village is quieter and more peaceful ».", "'the village is quieter and more peaceful'."),
  ], ["Rédige en anglais un paragraphe d'environ 80 mots comparant la ville et le village. Lequel préfères-tu ?", "Write a paragraph of about 80 words comparing town and village life. Which do you prefer?",
    ["Employer des comparatifs (bigger, more expensive, quieter…) et des connecteurs (but, however).", "Donner sa préférence avec au moins deux raisons."],
    ["Use comparatives (bigger, more expensive, quieter…) and connectives (but, however).", "Give one's preference with at least two reasons."]]),

  angSeq("CL_4E", 6, ST, [
    gap(1, "I ___ never seen snow.", ["have", "has", "did", "am"], "Present perfect avec never : have + participe passé.", "Present perfect with never: have + past participle."),
    gap(2, "We ___ our exams last week.", ["wrote", "have written", "write", "writes"], "« last week » : moment passé précis, prétérit.", "'last week': definite past time, simple past."),
    gap(3, "She has just ___ your letter.", ["received", "receive", "receives", "receiving"], "have/has just + participe passé.", "have/has just + past participle."),
  ], [
    gap(4, "Thank you ___ your letter.", ["for", "to", "at", "with"], "Thank you for + nom.", "Thank you for + noun."),
    gap(5, "I am looking forward to ___ from you.", ["hearing", "hear", "heard", "hears"], "look forward to + -ing.", "look forward to + -ing."),
  ], [
    gap(1, "A friend you write to in another country is a ___.", ["pen friend", "neighbour", "classmate", "stranger"], "Correspondant : pen friend.", "A pen friend."),
    gap(2, "You put a letter in an ___.", ["envelope", "oven", "bottle", "basket"], "La lettre va dans une enveloppe.", "A letter goes in an envelope."),
    gap(3, "Christmas is celebrated on the 25th of ___.", ["December", "January", "May", "October"], "Noël : 25 décembre.", "Christmas: 25 December."),
    gap(4, "Cameroon's National Day is on the 20th of ___.", ["May", "January", "October", "February"], "La fête nationale est le 20 mai.", "Cameroon's National Day is 20 May."),
    gap(5, "You write your name at the end of a letter: this is your ___.", ["signature", "title", "stamp", "address"], "On signe en bas de la lettre : signature.", "The signature."),
  ], "P.O. Box 12, Ebolowa\n15th May\nDear Kofi,\nThank you for your last letter. I have read it three times! I am happy that your family is well. Here in Ebolowa, we are preparing for the National Day on the 20th of May. Our school is going to march in front of the authorities, and I have been chosen to carry the flag. We have practised every afternoon for two weeks. After the march, my mother will cook ndolé for our visitors. Have you ever eaten ndolé? Please write soon and send me a photo of your school.\nYour friend,\nEssama", [
    rd(1, "Où habite Essama ?", "Where does Essama live?", ["In Ebolowa", "In Accra", "In Kumba", "In Garoua"], "« P.O. Box 12, Ebolowa ».", "'P.O. Box 12, Ebolowa'."),
    rd(2, "Pour quelle fête l'école se prépare-t-elle ?", "Which celebration is the school preparing for?", ["The National Day", "Christmas", "Youth Day", "New Year"], "« preparing for the National Day ».", "'preparing for the National Day'."),
    rd(3, "Quel rôle Essama a-t-il dans le défilé ?", "What is Essama's role in the march?", ["He will carry the flag", "He will sing", "He will cook", "He will drive"], "« I have been chosen to carry the flag ».", "'I have been chosen to carry the flag'."),
    rd(4, "Depuis combien de temps s'entraînent-ils ?", "How long have they practised?", ["For two weeks", "For two days", "For a month", "For a year"], "« every afternoon for two weeks ».", "'every afternoon for two weeks'."),
    rd(5, "Que demande Essama à Kofi ?", "What does Essama ask Kofi for?", ["A photo of his school", "Some money", "A flag", "Some ndolé"], "« send me a photo of your school ».", "'send me a photo of your school'."),
  ], ["Réponds en anglais à Essama (environ 80 mots) : présente ton école et une fête que l'on y célèbre.", "Reply to Essama (about 80 words): present your school and a celebration held there.",
    ["Forme de la lettre amicale : adresse, date, Dear Essama, formule finale, signature.", "Présenter l'école et la fête, employer le present perfect au moins une fois et poser une question."],
    ["Friendly letter layout: address, date, Dear Essama, closing, signature.", "Present the school and the celebration, use the present perfect at least once and ask a question."]]),
];

// Tâche chiffrée de l'agir compétent (3 points)
export const TN = (n: number, fr: string, en: string, ans: number, sFr: string[], sEn: string[], tol?: number): Qn =>
  num({ d: 2, points: 3, fr: `Tâche ${n} : ${fr}`, en: `Task ${n}: ${en}`, ans, tol, sFr, sEn });

// ─── Histoire 4e : le monde du XVIe au XIXe siècle ──────────────────────────────────────────────────────────────
const TRIANGLE: Fig = {
  svg: svgDoc(460, 250, `<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#047857"/></marker></defs>`
    + tx(230, 18, "Le commerce triangulaire (XVIe-XIXe siècle)", TITLE)
    + `<rect x="300" y="30" width="120" height="30" fill="none" stroke="#0f172a"/><rect x="290" y="200" width="120" height="30" fill="none" stroke="#0f172a"/><rect x="20" y="115" width="130" height="30" fill="none" stroke="#0f172a"/>`
    + tx(360, 50, "EUROPE", MID) + tx(350, 220, "AFRIQUE", MID) + tx(85, 135, "AMÉRIQUES", MID)
    + `<line x1="365" y1="62" x2="355" y2="196" stroke="#047857" stroke-width="2.5" marker-end="url(#a)"/><line x1="288" y1="215" x2="122" y2="148" stroke="#047857" stroke-width="2.5" marker-end="url(#a)"/><line x1="120" y1="113" x2="296" y2="48" stroke="#047857" stroke-width="2.5" marker-end="url(#a)"/>`
    + tx(352, 118, "① tissus, armes, alcool", END) + tx(200, 207, "② captifs africains", MID) + tx(150, 64, "③ sucre, coton, café", MID) + tx(215, 140, "Océan Atlantique", MID + ' font-style="italic"')),
  altFr: "Schéma du commerce triangulaire : ① des navires partent d'Europe vers l'Afrique avec des tissus, des armes et de l'alcool ; ② ils transportent des captifs africains d'Afrique vers les Amériques à travers l'océan Atlantique ; ③ ils reviennent des Amériques vers l'Europe chargés de sucre, de coton et de café.",
  altEn: "Diagram of the triangular trade: ① ships leave Europe for Africa with cloth, weapons and alcohol; ② they carry African captives from Africa to the Americas across the Atlantic Ocean; ③ they return from the Americas to Europe loaded with sugar, cotton and coffee.",
};

const HIST_4E: PaperSeed[] = [
  hge("CL_4E", "HIST", 1,
    ex1("FH.HIST.TRAITE", "La traite négrière : notions", "The slave trade: key notions", [
      M(1, 1, "La traite négrière atlantique désigne :", "The Atlantic slave trade means:", [["le commerce des captifs africains vers les Amériques", "the trade in African captives to the Americas"], ["le commerce de l'or entre l'Afrique et l'Asie", "the gold trade between Africa and Asia"], ["l'exploration de l'intérieur de l'Afrique", "the exploration of inland Africa"], ["la vente de produits agricoles en Europe", "the sale of farm products in Europe"]],
        "La traite est l'achat et le transport forcé de captifs africains, vendus comme esclaves en Amérique.", "The trade is the buying and forced transport of African captives, sold as slaves in America."),
      M(2, 1, "Les Européens recherchaient des captifs surtout pour :", "Europeans wanted captives mainly for:", [["les plantations et les mines d'Amérique", "the plantations and mines of America"], ["leurs armées en Europe", "their armies in Europe"], ["peupler l'Asie", "populating Asia"], ["les écoles d'Afrique", "schools in Africa"]],
        "La mise en valeur des colonies d'Amérique (canne à sucre, coton, mines) demandait une main-d'œuvre nombreuse.", "Developing the American colonies (sugar cane, cotton, mines) required a large workforce."),
      TF(3, 1, "La traite atlantique a duré du XVIe au XIXe siècle.", "The Atlantic slave trade lasted from the 16th to the 19th century.", true,
        "Elle se développe au XVIe siècle et disparaît au XIXe siècle avec les abolitions : vrai.", "It grew in the 16th century and ended in the 19th with the abolitions: true."),
    ]),
    ex2("FH.HIST.TRAITE", "Le commerce triangulaire", "The triangular trade",
      "Observe le schéma ci-dessous, qui résume un voyage de navire négrier, puis réponds aux questions.", "Study the diagram below, which sums up a slave ship's voyage, then answer the questions.", [
      M(1, 2, "Quelle étape du schéma correspond à la traversée des captifs ?", "Which stage of the diagram is the crossing of the captives?", [["l'étape ②, de l'Afrique vers les Amériques", "stage ②, from Africa to the Americas"], ["l'étape ①, de l'Europe vers l'Afrique", "stage ①, from Europe to Africa"], ["l'étape ③, des Amériques vers l'Europe", "stage ③, from the Americas to Europe"], ["aucune étape", "no stage"]],
        "La flèche ② part de l'Afrique vers les Amériques et porte « captifs africains ».", "Arrow ② goes from Africa to the Americas and is labelled 'African captives'."),
      M(2, 2, "Les produits rapportés en Europe sont :", "The goods brought back to Europe are:", [["sucre, coton et café", "sugar, cotton and coffee"], ["tissus et armes", "cloth and weapons"], ["captifs africains", "African captives"], ["or et ivoire seulement", "gold and ivory only"]],
        "La flèche ③ (Amériques → Europe) indique sucre, coton, café.", "Arrow ③ (Americas → Europe) shows sugar, cotton, coffee."),
      TF(3, 2, "D'après le schéma, le commerce relie trois continents autour de l'océan Atlantique.", "According to the diagram, the trade links three continents around the Atlantic Ocean.", true,
        "Europe, Afrique et Amériques forment les trois sommets du triangle : vrai.", "Europe, Africa and the Americas are the three corners of the triangle: true."),
    ], TRIANGLE),
    sit("FH.HIST.TRAITE", "Une exposition sur la mémoire de la traite", "An exhibition on the memory of the slave trade",
      "Ton établissement prépare une exposition pour les élèves de 6e sur la traite négrière. Certains petits disent : « Les captifs partaient de leur plein gré pour travailler en Amérique. » Le club d'histoire te charge de préparer trois panneaux.",
      "Your school is preparing an exhibition on the slave trade for the youngest pupils. Some say: “The captives left of their own free will to work in America.” The history club asks you to prepare three panels.", [
      T(1, "rédige le texte du premier panneau expliquant pourquoi les Européens ont organisé la traite.", "write the text of the first panel explaining why Europeans organised the trade.",
        ["Besoin de main-d'œuvre pour les plantations (sucre, coton, café) et les mines des colonies d'Amérique.", "Recherche du profit par les négociants européens ; complicité de certains chefs africains qui vendaient des captifs contre des marchandises."],
        ["Need for labour in the plantations (sugar, cotton, coffee) and mines of the American colonies.", "Profit sought by European merchants; complicity of some African chiefs who sold captives for goods."]),
      T(2, "rédige le deuxième panneau qui corrige l'idée fausse des élèves en décrivant les conditions de capture et de transport.", "write the second panel correcting the pupils' false idea by describing capture and transport conditions.",
        ["Les captifs étaient pris par la force (guerres, razzias, enlèvements), enchaînés et vendus.", "Traversée de plusieurs semaines dans les cales, entassement, maladies, forte mortalité : il n'y avait aucun choix libre."],
        ["Captives were taken by force (wars, raids, kidnapping), chained and sold.", "A crossing of several weeks in the holds, overcrowding, disease, high death rate: there was no free choice."]),
      T(3, "propose pour le troisième panneau un message de trois phrases contre les formes actuelles d'esclavage (trafic d'enfants, travail forcé).", "suggest for the third panel a three-sentence message against modern forms of slavery (child trafficking, forced labour).",
        ["Rappeler que la dignité humaine est inviolable et que l'esclavage est un crime.", "Dénoncer le trafic d'enfants et le travail forcé, et inviter à signaler les abus aux autorités."],
        ["Recall that human dignity is inviolable and slavery is a crime.", "Denounce child trafficking and forced labour, and urge people to report abuse to the authorities."]),
    ])),

  hge("CL_4E", "HIST", 2,
    ex1("FH.HIST.TRAITE", "Abolitions : notions", "Abolitions: key notions", [
      M(1, 1, "Un abolitionniste est une personne qui :", "An abolitionist is a person who:", [["lutte pour la suppression de l'esclavage", "fights for the abolition of slavery"], ["organise des expéditions de traite", "organises slave-trade voyages"], ["possède une plantation", "owns a plantation"], ["fabrique des navires", "builds ships"]],
        "Abolir = supprimer ; l'abolitionniste combat l'esclavage.", "To abolish = to end; the abolitionist fights slavery."),
      M(2, 1, "Une conséquence démographique de la traite pour l'Afrique est :", "A demographic consequence of the trade for Africa is:", [["la perte de millions de jeunes adultes", "the loss of millions of young adults"], ["l'explosion de la natalité", "a birth-rate boom"], ["l'arrivée massive d'Européens", "a mass arrival of Europeans"], ["la fin des guerres", "the end of wars"]],
        "La traite a enlevé surtout des hommes et des femmes jeunes et en bonne santé, affaiblissant les sociétés africaines.", "The trade took mostly young, healthy men and women, weakening African societies."),
      TF(3, 1, "En France, Victor Schœlcher a joué un rôle important dans l'abolition de l'esclavage en 1848.", "In France, Victor Schœlcher played an important role in the abolition of slavery in 1848.", true,
        "Il prépare le décret d'abolition du 27 avril 1848 : vrai.", "He prepared the abolition decree of 27 April 1848: true."),
    ]),
    ex2("FH.HIST.TRAITE", "Les étapes des abolitions", "The stages of abolition",
      "La frise chronologique ci-dessous présente quelques dates des abolitions.", "The timeline below shows some dates of the abolitions.", [
      N(1, 2, "Combien d'années séparent la première abolition de l'esclavage par la France (1794) de l'abolition définitive (1848) ?", "How many years separate France's first abolition of slavery (1794) from the final abolition (1848)?", 54,
        "1848 − 1794 = 54 ans.", "1848 − 1794 = 54 years."),
      M(2, 2, "Qui rétablit l'esclavage dans les colonies françaises en 1802 ?", "Who restored slavery in the French colonies in 1802?", [["Napoléon Bonaparte", "Napoleon Bonaparte"], ["Victor Schœlcher", "Victor Schœlcher"], ["Louis XIV", "Louis XIV"], ["Toussaint Louverture", "Toussaint Louverture"]],
        "Premier consul, Bonaparte rétablit l'esclavage en 1802 ; il ne sera aboli définitivement qu'en 1848.", "As First Consul, Bonaparte restored slavery in 1802; it was only finally abolished in 1848."),
      TF(3, 2, "D'après la frise, le Royaume-Uni a interdit la traite avant d'abolir l'esclavage dans ses colonies.", "According to the timeline, the United Kingdom banned the trade before abolishing slavery in its colonies.", true,
        "Traite interdite en 1807, esclavage aboli en 1833 : vrai.", "Trade banned in 1807, slavery abolished in 1833: true."),
    ], friseFig("Les abolitions de la traite et de l'esclavage", "Abolitions of the slave trade and slavery", 1780, 1860,
      [[1794, "1re abolition (France)"], [1802, "Rétablissement"], [1807, "Fin de la traite (R.-U.)"], [1833, "Abolition (R.-U.)"], [1848, "Abolition (France)"]],
      ["first abolition (France)", "slavery restored", "end of the trade (UK)", "abolition (UK)", "abolition (France)"])),
    sit("FH.HIST.TRAITE", "Un débat en classe", "A class debate",
      "Pendant un débat, ton camarade affirme : « La traite négrière, c'est du passé ; elle n'a rien changé pour l'Afrique. » Le professeur te demande de lui répondre de manière argumentée.",
      "During a debate, your classmate claims: “The slave trade is in the past; it changed nothing for Africa.” The teacher asks you to answer him with arguments.", [
      T(1, "présente deux conséquences démographiques de la traite pour l'Afrique.", "present two demographic consequences of the trade for Africa.",
        ["Départ forcé de millions de personnes, surtout des jeunes en âge de travailler et de procréer.", "Dépeuplement de certaines régions et morts nombreuses lors des razzias et des guerres de capture."],
        ["Forced departure of millions of people, mostly young people of working and child-bearing age.", "Depopulation of some regions and many deaths during raids and capture wars."]),
      T(2, "présente deux conséquences économiques ou sociales.", "present two economic or social consequences.",
        ["Abandon de l'agriculture et de l'artisanat au profit du commerce des captifs ; insécurité permanente.", "Multiplication des guerres entre peuples et renforcement de chefs esclavagistes armés par les Européens."],
        ["Farming and crafts abandoned for the captive trade; permanent insecurity.", "More wars between peoples and stronger slave-trading chiefs armed by Europeans."]),
      T(3, "conclus en montrant pourquoi il est utile aujourd'hui de garder la mémoire de la traite.", "conclude by showing why it is useful today to remember the slave trade.",
        ["Comprendre une partie des retards et des blessures de l'Afrique.", "Honorer les victimes et combattre le racisme et les formes actuelles d'esclavage."],
        ["Understand part of Africa's delays and wounds.", "Honour the victims and fight racism and modern forms of slavery."]),
    ])),

  hge("CL_4E", "HIST", 3,
    ex1("FX.HIST.MIGRATIONS_4E", "Les migrations : notions", "Migrations: key notions", [
      M(1, 1, "Une migration est :", "A migration is:", [["le déplacement d'une population d'une région vers une autre", "the movement of a population from one region to another"], ["la naissance d'un royaume", "the birth of a kingdom"], ["une guerre entre deux villages", "a war between two villages"], ["une fête traditionnelle", "a traditional festival"]],
        "Migrer, c'est quitter son lieu de vie pour s'installer ailleurs.", "To migrate is to leave one's home to settle elsewhere."),
      TF(2, 1, "Les Peuls (Foulbé) sont traditionnellement des éleveurs.", "The Fulani (Fulbe) are traditionally herders.", true,
        "Les Peuls élèvent surtout des bovins et se déplacent à la recherche de pâturages : vrai.", "The Fulani mainly raise cattle and move in search of pasture: true."),
      M(3, 1, "Une cause fréquente des migrations africaines entre le XVIe et le XIXe siècle est :", "A frequent cause of African migrations between the 16th and 19th centuries is:", [["la recherche de terres fertiles et de pâturages", "the search for fertile land and pasture"], ["la construction des chemins de fer", "the building of railways"], ["les études à l'étranger", "studying abroad"], ["le tourisme", "tourism"]],
        "Les peuples se déplacent pour trouver des terres, des pâturages, ou pour fuir les guerres et la traite.", "Peoples moved to find land and pasture, or to flee wars and the slave trade."),
    ]),
    ex2("FX.HIST.MIGRATIONS_4E", "Deux grandes migrations au Cameroun", "Two major migrations in Cameroon",
      "La carte ci-dessous est un croquis simplifié de deux migrations. Au XIXe siècle, des Peuls venus de l'ouest et du nord s'installent dans l'Adamaoua ; aux XVIIIe et XIXe siècles, des groupes Fang-Beti descendent vers le sud et franchissent la Sanaga.",
      "The map below is a simplified sketch of two migrations. In the 19th century, Fulani coming from the west and north settled in the Adamawa; in the 18th and 19th centuries, Fang-Beti groups moved south and crossed the Sanaga.", [
      M(1, 2, "D'après la carte, les Peuls se sont dirigés vers :", "According to the map, the Fulani moved towards:", [["le plateau de l'Adamaoua, vers Ngaoundéré", "the Adamawa plateau, towards Ngaoundéré"], ["la côte, vers Douala", "the coast, towards Douala"], ["le lac Tchad", "Lake Chad"], ["la forêt du Sud", "the southern forest"]],
        "La flèche « Peuls » se termine près de Ngaoundéré, au centre-nord.", "The 'Fulani' arrow ends near Ngaoundéré, in the centre-north."),
      M(2, 2, "Quel fleuve les Fang-Beti ont-ils franchi au cours de leur migration ?", "Which river did the Fang-Beti cross during their migration?", [["la Sanaga", "the Sanaga"], ["le Logone", "the Logone"], ["la Bénoué", "the Benue"], ["le Wouri", "the Wouri"]],
        "Le texte précise qu'ils « franchissent la Sanaga » en descendant vers le sud.", "The text says they 'crossed the Sanaga' moving south."),
      TF(3, 2, "Sur la carte, les deux migrations vont globalement du nord vers le sud.", "On the map, both migrations go broadly from north to south.", true,
        "Les deux flèches pointent vers le sud : vrai.", "Both arrows point south: true."),
    ], camMap("Deux migrations au Cameroun (croquis simplifié)", { marks: [P("Ngaoundéré"), P("Yaoundé")], arrows: [[12.6, 11.6, 13.3, 7.7, "Peuls"], [13.9, 6.4, 11.8, 3.2, "Fang-Beti"]], legend: ["→ migration"] },
      "Croquis du Cameroun : une flèche « Peuls » descend du nord-ouest vers Ngaoundéré (Adamaoua) ; une flèche « Fang-Beti » descend du centre-est vers Yaoundé, au sud de la Sanaga. Échelle : 200 km.",
      "Sketch map of Cameroon: a 'Fulani' arrow goes down from the north-west to Ngaoundéré (Adamawa); a 'Fang-Beti' arrow goes down from the centre-east to Yaoundé, south of the Sanaga. Scale: 200 km.")),
    sit("FX.HIST.MIGRATIONS_4E", "L'origine de mon village", "The origin of my village",
      "Lors d'une veillée, le grand-père de Mvondo raconte que ses ancêtres sont venus « de très loin, de l'autre côté d'un grand fleuve ». Mvondo doit présenter à sa classe l'histoire des migrations qui ont peuplé le Cameroun.",
      "At an evening gathering, Mvondo's grandfather says his ancestors came “from very far away, from the other side of a great river”. Mvondo must present to his class the history of the migrations that peopled Cameroon.", [
      T(1, "explique trois causes possibles du départ des ancêtres de Mvondo.", "explain three possible causes of the departure of Mvondo's ancestors.",
        ["Recherche de terres fertiles ou de pâturages ; pression démographique.", "Fuite devant les guerres, le jihad peul ou les razzias de la traite."],
        ["Search for fertile land or pasture; population pressure.", "Flight from wars, the Fulani jihad or slave-trade raids."]),
      T(2, "montre deux conséquences de ces migrations sur le peuplement du Cameroun.", "show two consequences of these migrations for the peopling of Cameroon.",
        ["Mise en place de la carte actuelle des peuples (Peuls au nord, Fang-Beti au centre-sud…).", "Brassage des cultures et des langues, mais aussi conflits pour la terre."],
        ["Formation of today's map of peoples (Fulani in the north, Fang-Beti in the centre-south…).", "Mixing of cultures and languages, but also conflicts over land."]),
      T(3, "rédige une phrase de conclusion montrant ce que ces migrations nous apprennent sur l'unité nationale.", "write a concluding sentence showing what these migrations teach us about national unity.",
        ["Presque tous les peuples du Cameroun sont venus d'ailleurs et se sont mêlés.", "Cette histoire commune invite au respect mutuel et à l'unité dans la diversité."],
        ["Almost all the peoples of Cameroon came from elsewhere and mixed.", "This shared history calls for mutual respect and unity in diversity."]),
    ])),

  hge("CL_4E", "HIST", 4,
    ex1("FX.HIST.ROYAUMES_4E", "Les regroupements politiques africains", "African political groupings", [
      M(1, 1, "Un lamidat est :", "A lamidate is:", [["une entité politique peule dirigée par un lamido", "a Fulani political unit ruled by a lamido"], ["une chefferie de la forêt", "a forest chiefdom"], ["un comptoir européen", "a European trading post"], ["une mission chrétienne", "a Christian mission"]],
        "Le lamido est le chef d'un lamidat, unité politique issue du jihad peul.", "The lamido is the head of a lamidate, a political unit born of the Fulani jihad."),
      M(2, 1, "Modibo Adama a fondé :", "Modibo Adama founded:", [["l'émirat de l'Adamaoua", "the Adamawa emirate"], ["le royaume bamoun", "the Bamum kingdom"], ["l'empire zoulou", "the Zulu empire"], ["le royaume duala", "the Duala kingdom"]],
        "Investi par Ousmane dan Fodio au début du XIXe siècle, il conquiert la région qui porte son nom.", "Invested by Usman dan Fodio in the early 19th century, he conquered the region that bears his name."),
      TF(3, 1, "Le roi Njoya a fait créer une écriture pour le peuple bamoun.", "King Njoya had a script created for the Bamum people.", true,
        "Njoya, roi des Bamoun à Foumban, fit mettre au point une écriture propre : vrai.", "Njoya, king of the Bamum in Foumban, had a script of their own devised: true."),
    ]),
    ex2("FX.HIST.ROYAUMES_4E", "Des États africains au XIXe siècle", "African states in the 19th century",
      "La frise chronologique ci-dessous situe quelques événements de l'histoire des États africains au XIXe siècle.", "The timeline below places some events in the history of African states in the 19th century.", [
      N(1, 2, "Chaka devient roi des Zoulous en 1816 et meurt en 1828. Combien d'années a duré son règne ?", "Shaka became king of the Zulu in 1816 and died in 1828. How many years did his reign last?", 12,
        "1828 − 1816 = 12 ans.", "1828 − 1816 = 12 years."),
      M(2, 2, "Le jihad lancé par Ousmane dan Fodio en 1804 a donné naissance :", "The jihad launched by Usman dan Fodio in 1804 gave birth to:", [["au califat de Sokoto", "the Sokoto caliphate"], ["à l'empire du Ghana", "the Ghana empire"], ["au royaume du Kongo", "the Kongo kingdom"], ["à l'empire zoulou", "the Zulu empire"]],
        "Le califat de Sokoto, fondé en 1809, regroupe les émirats peuls, dont l'Adamaoua.", "The Sokoto caliphate, founded in 1809, united the Fulani emirates, including Adamawa."),
      TF(3, 2, "D'après la frise, Samory Touré a été capturé à la fin du XIXe siècle.", "According to the timeline, Samory Touré was captured at the end of the 19th century.", true,
        "La frise place sa capture en 1898 : vrai.", "The timeline places his capture in 1898: true."),
    ], friseFig("Quelques États africains au XIXe siècle", "Some African states in the 19th century", 1800, 1900,
      [[1804, "Jihad d'Ousmane dan Fodio"], [1809, "Fondation de Sokoto"], [1816, "Chaka roi zoulou"], [1828, "Mort de Chaka"], [1898, "Capture de Samory"]],
      ["Usman dan Fodio's jihad", "founding of Sokoto", "Shaka becomes Zulu king", "death of Shaka", "capture of Samory"])),
    sit("FX.HIST.ROYAUMES_4E", "Guide au palais", "Guide at the palace",
      "Pendant les vacances, tu accompagnes des touristes au palais des rois bamoun à Foumban. Ils pensent qu'avant l'arrivée des Européens, l'Afrique n'avait « ni États ni organisation ».",
      "During the holidays, you take tourists round the palace of the Bamum kings in Foumban. They think that before Europeans came, Africa had “neither states nor organisation”.", [
      T(1, "cite deux États africains du XIXe siècle et leur fondateur ou leur chef.", "name two 19th-century African states and their founder or ruler.",
        ["Le lamidat de l'Adamaoua (Modibo Adama), le califat de Sokoto (Ousmane dan Fodio).", "Le royaume bamoun (Njoya), l'empire zoulou (Chaka) ou l'empire de Samory Touré."],
        ["The Adamawa lamidate (Modibo Adama), the Sokoto caliphate (Usman dan Fodio).", "The Bamum kingdom (Njoya), the Zulu empire (Shaka) or Samory Touré's empire."]),
      T(2, "décris l'organisation de l'un de ces États (chef, administration, armée, économie).", "describe the organisation of one of these states (ruler, administration, army, economy).",
        ["Exemple bamoun : un roi entouré de conseillers et de notables, un palais centre du pouvoir.", "Une armée, des artisans réputés, une écriture et des archives : un véritable État organisé."],
        ["Bamum example: a king surrounded by counsellors and notables, a palace as centre of power.", "An army, famous craftsmen, a script and archives: a truly organised state."]),
      T(3, "rédige deux phrases pour convaincre les touristes que leur idée est fausse.", "write two sentences to convince the tourists that their idea is wrong.",
        ["Avant la colonisation, l'Afrique comptait des royaumes et empires puissants et organisés.", "Leurs institutions, leurs écritures et leurs œuvres d'art en sont la preuve."],
        ["Before colonisation, Africa had powerful, organised kingdoms and empires.", "Their institutions, scripts and works of art prove it."]),
    ])),

  hge("CL_4E", "HIST", 5,
    ex1("FX.HIST.EUROPE_4E", "La Révolution française : notions", "The French Revolution: key notions", [
      M(1, 1, "Sous l'Ancien Régime, la société française est divisée en trois ordres :", "Under the Ancien Régime, French society was divided into three orders:", [["le clergé, la noblesse et le tiers état", "the clergy, the nobility and the third estate"], ["les riches, les pauvres et les esclaves", "the rich, the poor and the slaves"], ["les paysans, les ouvriers et les marchands", "peasants, workers and merchants"], ["le roi, les ministres et les juges", "the king, ministers and judges"]],
        "Les trois ordres sont le clergé, la noblesse (privilégiés) et le tiers état.", "The three orders were the clergy, the nobility (the privileged) and the third estate."),
      M(2, 1, "La Déclaration des droits de l'homme et du citoyen est adoptée en :", "The Declaration of the Rights of Man and of the Citizen was adopted in:", ["1789", "1799", "1848", "1815"],
        "Elle est votée le 26 août 1789.", "It was voted on 26 August 1789."),
      TF(3, 1, "Le tiers état payait l'essentiel des impôts.", "The third estate paid most of the taxes.", true,
        "Clergé et noblesse étaient en grande partie exemptés : vrai.", "The clergy and nobility were largely exempt: true."),
    ]),
    ex2("FX.HIST.EUROPE_4E", "Les grandes étapes de la Révolution", "The main stages of the Revolution",
      "La frise chronologique ci-dessous présente des événements de la Révolution française et de ses suites.", "The timeline below shows events of the French Revolution and what followed.", [
      N(1, 2, "Combien d'années séparent la prise de la Bastille (1789) du coup d'État de Bonaparte (1799) ?", "How many years separate the storming of the Bastille (1789) from Bonaparte's coup (1799)?", 10,
        "1799 − 1789 = 10 ans.", "1799 − 1789 = 10 years."),
      M(2, 2, "Quel roi est exécuté en 1793 ?", "Which king was executed in 1793?", ["Louis XVI", "Louis XIV", "Napoléon Ier", "Charles X"],
        "Louis XVI est guillotiné le 21 janvier 1793.", "Louis XVI was guillotined on 21 January 1793."),
      TF(3, 2, "D'après la frise, la République est proclamée avant la prise de la Bastille.", "According to the timeline, the Republic was proclaimed before the storming of the Bastille.", false,
        "Bastille en 1789, République en 1792 : faux.", "Bastille in 1789, Republic in 1792: false."),
    ], friseFig("De la Révolution à l'Empire", "From Revolution to Empire", 1785, 1810,
      [[1789, "Prise de la Bastille"], [1792, "République"], [1793, "Exécution de Louis XVI"], [1799, "Coup d'État de Bonaparte"], [1804, "Napoléon empereur"]],
      ["storming of the Bastille", "Republic proclaimed", "execution of Louis XVI", "Bonaparte's coup", "Napoleon emperor"])),
    sit("FX.HIST.EUROPE_4E", "Les droits de l'homme hier et aujourd'hui", "Human rights then and now",
      "Le conseil des élèves prépare une causerie sur le thème « D'où viennent nos droits ? ». Ta classe doit présenter la Révolution française et ses héritages.",
      "The student council is preparing a talk on “Where do our rights come from?”. Your class must present the French Revolution and its legacy.", [
      T(1, "présente deux causes de la Révolution française.", "present two causes of the French Revolution.",
        ["Inégalités entre les ordres : le tiers état paie les impôts sans avoir les privilèges.", "Crise financière de l'État et diffusion des idées des philosophes des Lumières (liberté, égalité)."],
        ["Inequality between orders: the third estate paid taxes without privileges.", "The state's financial crisis and the spread of Enlightenment ideas (liberty, equality)."]),
      T(2, "explique deux grands principes de la Déclaration de 1789.", "explain two major principles of the 1789 Declaration.",
        ["Les hommes naissent libres et égaux en droits : fin des privilèges.", "La souveraineté appartient à la nation ; la loi est la même pour tous."],
        ["Men are born free and equal in rights: end of privileges.", "Sovereignty belongs to the nation; the law is the same for all."]),
      T(3, "montre en deux phrases que ces principes sont encore présents dans le monde actuel, par exemple au Cameroun.", "show in two sentences that these principles are still present today, for example in Cameroon.",
        ["La Déclaration universelle des droits de l'homme (1948) reprend ces idées.", "Le préambule de la Constitution du Cameroun affirme l'égalité des citoyens et les libertés fondamentales."],
        ["The Universal Declaration of Human Rights (1948) takes up these ideas.", "The preamble of Cameroon's Constitution affirms the equality of citizens and fundamental freedoms."]),
    ])),

  hge("CL_4E", "HIST", 6,
    ex1("FX.HIST.EUROPE_4E", "La révolution industrielle : notions", "The industrial revolution: key notions", [
      M(1, 1, "La machine à vapeur a été perfectionnée au XVIIIe siècle par :", "The steam engine was improved in the 18th century by:", ["James Watt", "Christophe Colomb", "Napoléon", "Gutenberg"],
        "James Watt améliore la machine à vapeur dans les années 1760-1780.", "James Watt improved the steam engine in the 1760s-1780s."),
      M(2, 1, "Le prolétariat désigne :", "The proletariat means:", [["les ouvriers qui vivent de leur seul salaire", "workers who live on their wages alone"], ["les propriétaires d'usines", "factory owners"], ["les nobles", "nobles"], ["les paysans propriétaires", "landowning peasants"]],
        "Le prolétaire ne possède que sa force de travail, vendue contre un salaire.", "The proletarian owns only his labour, sold for a wage."),
      TF(3, 1, "La révolution industrielle a commencé en Angleterre.", "The industrial revolution began in England.", true,
        "Elle débute en Grande-Bretagne à la fin du XVIIIe siècle : vrai.", "It began in Great Britain at the end of the 18th century: true."),
    ]),
    ex2("FX.HIST.EUROPE_4E", "Le charbon, énergie de l'industrie", "Coal, the energy of industry",
      "Le graphique ci-dessous montre la production de charbon du Royaume-Uni au XIXe siècle (données arrondies).", "The graph below shows the United Kingdom's coal output in the 19th century (rounded figures).", [
      N(1, 2, "Par combien la production a-t-elle été multipliée entre 1850 et 1900 ?", "By how much was output multiplied between 1850 and 1900?", 4.5,
        "225 ÷ 50 = 4,5.", "225 ÷ 50 = 4.5."),
      M(2, 2, "Le charbon servait surtout à :", "Coal was mainly used to:", [["faire fonctionner les machines à vapeur et la sidérurgie", "run steam engines and the iron and steel industry"], ["fabriquer des tissus", "make cloth"], ["nourrir le bétail", "feed cattle"], ["éclairer les rues à l'électricité", "light streets with electricity"]],
        "Le charbon alimente les machines à vapeur, les locomotives et les hauts fourneaux.", "Coal powered steam engines, locomotives and blast furnaces."),
      TF(3, 2, "D'après le graphique, la production a plus que doublé entre 1800 et 1850.", "According to the graph, output more than doubled between 1800 and 1850.", true,
        "Elle passe de 10 à 50 millions de tonnes : elle est multipliée par 5 : vrai.", "It rose from 10 to 50 million tonnes: multiplied by 5: true."),
    ], barsFig("Production de charbon du Royaume-Uni", "United Kingdom coal output", ["1800", "1850", "1900"], [10, 50, 225], "millions de tonnes", "million tonnes", 240)),
    sit("FX.HIST.EUROPE_4E", "Usines d'hier et d'aujourd'hui", "Factories then and now",
      "Ton oncle travaille dans une usine de transformation du bois à Douala. Il se plaint de longues journées et d'un salaire faible. Ton professeur te demande de comparer sa situation à celle des ouvriers européens du XIXe siècle.",
      "Your uncle works in a timber-processing factory in Douala. He complains of long days and low pay. Your teacher asks you to compare his situation with that of 19th-century European workers.", [
      T(1, "décris deux transformations du travail apportées par la révolution industrielle.", "describe two changes in work brought by the industrial revolution.",
        ["Passage de l'atelier artisanal à l'usine mécanisée, travail à la chaîne et cadences imposées.", "Concentration des ouvriers dans les villes industrielles (exode rural)."],
        ["Shift from craft workshop to mechanised factory, imposed pace of work.", "Workers concentrated in industrial towns (rural exodus)."]),
      T(2, "présente deux difficultés des ouvriers au XIXe siècle.", "present two hardships of 19th-century workers.",
        ["Journées de 12 à 15 heures, salaires bas, travail des enfants.", "Logements insalubres, absence de protection en cas d'accident ou de maladie."],
        ["Days of 12 to 15 hours, low wages, child labour.", "Unhealthy housing, no protection in case of accident or illness."]),
      T(3, "indique deux moyens dont disposent aujourd'hui les travailleurs pour défendre leurs droits.", "state two means workers have today to defend their rights.",
        ["Les syndicats et le dialogue avec l'employeur.", "Le Code du travail, l'inspection du travail et la sécurité sociale (CNPS au Cameroun)."],
        ["Trade unions and dialogue with the employer.", "The Labour Code, labour inspection and social security (CNPS in Cameroon)."]),
    ])),
];

// ─── Géographie 4e : le Cameroun (cartes, relief, climats, végétation, population) ─────────────────────────────────
const AGES = ["0-14", "15-29", "30-44", "45-59", "60-74", "75 et +"];
const GEO_4E: PaperSeed[] = [
  hge("CL_4E", "GEO", 1,
    ex1("FH.GEO.CARTO", "Lire une carte", "Reading a map", [
      M(1, 1, "L'échelle d'une carte indique :", "The scale of a map shows:", [["le rapport entre une distance sur la carte et la distance réelle", "the ratio between a distance on the map and the real distance"], ["l'altitude des lieux", "the altitude of places"], ["la direction du nord", "the direction of north"], ["le nombre d'habitants", "the number of inhabitants"]],
        "1/1 000 000 signifie que 1 cm sur la carte représente 1 000 000 cm (10 km) sur le terrain.", "1/1,000,000 means 1 cm on the map stands for 1,000,000 cm (10 km) on the ground."),
      M(2, 1, "L'élément d'une carte qui explique les signes et les couleurs utilisés est :", "The part of a map that explains the signs and colours used is:", [["la légende", "the key (legend)"], ["le titre", "the title"], ["l'échelle", "the scale"], ["l'orientation", "the orientation"]],
        "La légende donne la signification des symboles.", "The key gives the meaning of the symbols."),
      TF(3, 1, "Le soleil se lève à l'est et se couche à l'ouest.", "The sun rises in the east and sets in the west.", true,
        "C'est un repère simple pour s'orienter : vrai.", "It is a simple way to find directions: true."),
    ]),
    ex2("FH.GEO.CARTO", "Le Cameroun sur une carte", "Cameroon on a map",
      "Sur la carte ci-dessous, cinq villes sont numérotées de 1 à 5 : 1 = Yaoundé, 2 = Douala, 3 = Garoua, 4 = Bertoua, 5 = Bamenda.", "On the map below, five towns are numbered 1 to 5: 1 = Yaoundé, 2 = Douala, 3 = Garoua, 4 = Bertoua, 5 = Bamenda.", [
      M(1, 2, "Par rapport à Yaoundé (1), Garoua (3) se trouve au :", "Compared with Yaoundé (1), Garoua (3) lies to the:", [["nord", "north"], ["sud", "south"], ["ouest", "west"], ["sud-ouest", "south-west"]],
        "Sur la carte orientée (flèche N en haut), le point 3 est nettement au-dessus du point 1 : nord.", "On the map (N arrow pointing up), point 3 is well above point 1: north."),
      M(2, 2, "La ville portuaire, au bord de l'océan, est la ville numéro :", "The port town, on the ocean, is town number:", ["2", "1", "3", "4"],
        "Douala (2) est située près de la côte, au fond de l'estuaire du Wouri.", "Douala (2) lies near the coast, at the head of the Wouri estuary."),
      N(3, 2, "Sur une carte au 1/1 000 000, deux villes sont séparées de 23 cm. Quelle est la distance réelle, en km ?", "On a 1/1,000,000 map, two towns are 23 cm apart. What is the real distance, in km?", 230,
        ["1 cm représente 1 000 000 cm = 10 km.", "23 × 10 = 230 km."], ["1 cm stands for 1,000,000 cm = 10 km.", "23 × 10 = 230 km."]),
    ], camMap("Quelques villes du Cameroun", { marks: [P("Yaoundé", "1"), P("Douala", "2"), P("Garoua", "3"), P("Bertoua", "4"), P("Bamenda", "5")] },
      "Croquis du Cameroun orienté vers le nord, avec une échelle de 200 km. Point 1 au centre-sud (Yaoundé), point 2 près de la côte (Douala), point 3 au nord (Garoua), point 4 à l'est (Bertoua), point 5 à l'ouest (Bamenda).",
      "Sketch map of Cameroon facing north, with a 200 km scale. Point 1 in the centre-south (Yaoundé), point 2 near the coast (Douala), point 3 in the north (Garoua), point 4 in the east (Bertoua), point 5 in the west (Bamenda).")),
    sit("FH.GEO.CARTO", "Préparer un voyage", "Preparing a journey",
      "Ta famille quitte Douala pour Garoua. Ton père possède une carte routière au 1/4 000 000 sur laquelle le trajet mesure 22 cm, mais il ne sait pas l'utiliser.",
      "Your family is travelling from Douala to Garoua. Your father has a 1/4,000,000 road map on which the route measures 22 cm, but he does not know how to use it.", [
      TN(1, "calcule la longueur réelle du trajet, en km.", "calculate the real length of the route, in km.", 880,
        ["1 cm représente 4 000 000 cm = 40 km.", "22 × 40 = 880 km."], ["1 cm stands for 4,000,000 cm = 40 km.", "22 × 40 = 880 km."]),
      T(2, "indique dans quelle direction la famille va voyager et cite deux villes traversées possibles.", "state in which direction the family will travel and name two towns it may pass through.",
        ["Direction générale : du sud-ouest vers le nord (nord-est).", "Villes possibles : Yaoundé ou Edéa, puis Ngaoundéré avant Garoua."],
        ["General direction: from south-west to north (north-east).", "Possible towns: Yaoundé or Edéa, then Ngaoundéré before Garoua."]),
      T(3, "explique à ton père les quatre éléments indispensables d'une carte et leur utilité.", "explain to your father the four essential elements of a map and their use.",
        ["Le titre dit ce que montre la carte ; la légende explique les symboles.", "L'échelle permet de calculer les distances ; l'orientation (flèche du nord) permet de se repérer."],
        ["The title says what the map shows; the key explains the symbols.", "The scale gives distances; the orientation (north arrow) lets you find your way."]),
    ])),

  hge("CL_4E", "GEO", 2,
    ex1("FH.GEO.CAM_RELIEF", "Relief et hydrographie : notions", "Relief and rivers: key notions", [
      M(1, 1, "Un plateau est :", "A plateau is:", [["une surface plane ou peu accidentée située en altitude", "a flat or gently rolling surface at altitude"], ["une vallée profonde", "a deep valley"], ["une plaine au bord de la mer", "a plain by the sea"], ["un volcan actif", "an active volcano"]],
        "Exemple : le plateau de l'Adamaoua, vers 1 000 à 1 500 m d'altitude.", "Example: the Adamawa plateau, at about 1,000 to 1,500 m."),
      M(2, 1, "Le plus long fleuve du Cameroun est :", "The longest river in Cameroon is:", [["la Sanaga", "the Sanaga"], ["le Wouri", "the Wouri"], ["le Nyong", "the Nyong"], ["le Ntem", "the Ntem"]],
        "La Sanaga, longue d'environ 900 km, se jette dans l'Atlantique.", "The Sanaga, about 900 km long, flows into the Atlantic."),
      TF(3, 1, "Le lac Tchad est situé dans la région de l'Extrême-Nord.", "Lake Chad is in the Far North region.", true,
        "Il occupe l'extrémité nord du pays : vrai.", "It lies at the northern tip of the country: true."),
    ]),
    ex2("FH.GEO.CAM_RELIEF", "Les hauts sommets du Cameroun", "Cameroon's high peaks",
      "Le graphique ci-dessous donne l'altitude de quatre sommets du Cameroun.", "The graph below gives the altitude of four peaks in Cameroon.", [
      N(1, 2, "Quelle est la différence d'altitude entre le mont Cameroun et le mont Oku, en m ?", "What is the difference in altitude between Mount Cameroon and Mount Oku, in m?", 1084,
        "4 095 − 3 011 = 1 084 m.", "4,095 − 3,011 = 1,084 m."),
      M(2, 2, "Le mont Cameroun, plus haut sommet du pays, est :", "Mount Cameroon, the country's highest peak, is:", [["un volcan actif de la région du Sud-Ouest", "an active volcano in the South-West region"], ["un plateau du Nord", "a plateau in the North"], ["une colline de l'Est", "a hill in the East"], ["un volcan éteint de l'Adamaoua", "an extinct volcano in Adamawa"]],
        "Le mont Cameroun, près de Buea, a connu plusieurs éruptions (dont 1999 et 2000).", "Mount Cameroon, near Buea, has erupted several times (including 1999 and 2000)."),
      TF(3, 2, "D'après le graphique, les quatre sommets dépassent 2 000 m.", "According to the graph, all four peaks are above 2,000 m.", true,
        "Le plus bas, le mont Manengouba, atteint 2 411 m : vrai.", "The lowest, Mount Manengouba, reaches 2,411 m: true."),
    ], barsFig("Altitude de quelques sommets", "Altitude of some peaks", ["Mont|Cameroun", "Mont Oku", "Tchabal|Mbabo", "Mont|Manengouba"], [4095, 3011, 2460, 2411], "mètres", "metres", 4800)),
    sit("FH.GEO.CAM_RELIEF", "Vivre au pied du mont Cameroun", "Living at the foot of Mount Cameroon",
      "Une famille veut construire sa maison sur une pente du mont Cameroun, au-dessus de Buea. Le sol est fertile, mais le chef de quartier les met en garde.",
      "A family wants to build its house on a slope of Mount Cameroon, above Buea. The soil is fertile, but the neighbourhood head warns them.", [
      T(1, "décris le relief de la région de Buea.", "describe the relief of the Buea area.",
        ["Région montagneuse dominée par le mont Cameroun (4 095 m), volcan actif.", "Pentes fortes, vallées et plaine côtière vers Limbe."],
        ["Mountainous area dominated by Mount Cameroon (4,095 m), an active volcano.", "Steep slopes, valleys and a coastal plain towards Limbe."]),
      T(2, "explique deux risques naturels liés à ce relief.", "explain two natural hazards linked to this relief.",
        ["Éruptions volcaniques et coulées de lave.", "Glissements de terrain sur les pentes fortes pendant les fortes pluies."],
        ["Volcanic eruptions and lava flows.", "Landslides on steep slopes during heavy rain."]),
      T(3, "propose trois conseils à cette famille.", "suggest three pieces of advice to this family.",
        ["Éviter les pentes trop fortes et les couloirs de coulées ; demander un permis de bâtir.", "Planter des arbres pour retenir le sol et suivre les alertes des autorités."],
        ["Avoid very steep slopes and lava paths; apply for a building permit.", "Plant trees to hold the soil and follow the authorities' warnings."]),
    ])),

  hge("CL_4E", "GEO", 3,
    ex1("FH.GEO.CAM_CLIMAT", "Les climats : notions", "Climates: key notions", [
      M(1, 1, "Le climat est :", "Climate is:", [["l'ensemble des conditions atmosphériques moyennes d'une région sur une longue période", "the average weather conditions of a region over a long period"], ["le temps qu'il fait aujourd'hui", "today's weather"], ["la quantité de pluie d'un seul jour", "the rainfall of a single day"], ["la végétation d'une région", "a region's vegetation"]],
        "Le climat se définit sur au moins 30 ans, contrairement au temps qu'il fait.", "Climate is defined over at least 30 years, unlike the weather."),
      M(2, 1, "Dans l'Extrême-Nord du Cameroun, le climat est :", "In Cameroon's Far North, the climate is:", [["tropical sec (soudano-sahélien)", "dry tropical (Sudano-Sahelian)"], ["équatorial", "equatorial"], ["tempéré", "temperate"], ["polaire", "polar"]],
        "Une longue saison sèche et une courte saison des pluies caractérisent le Nord.", "A long dry season and a short rainy season mark the North."),
      TF(3, 1, "Dans un diagramme climatique, les précipitations sont souvent représentées par des barres.", "In a climate graph, rainfall is often shown with bars.", true,
        "Barres pour les pluies, courbe pour les températures : vrai.", "Bars for rainfall, a line for temperatures: true."),
    ]),
    ex2("FH.GEO.CAM_CLIMAT", "Un diagramme climatique", "A climate graph",
      "Le diagramme ci-dessous représente le climat d'une station de la région du Centre (données simplifiées).", "The graph below shows the climate of a station in the Centre region (simplified data).", [
      N(1, 2, "Calcule le total annuel des précipitations, en mm.", "Calculate the total annual rainfall, in mm.", 1610,
        ["50 + 70 + 150 + 180 + 200 + 150 + 60 + 80 + 230 + 280 + 120 + 40.", "Total = 1 610 mm."], ["50 + 70 + 150 + 180 + 200 + 150 + 60 + 80 + 230 + 280 + 120 + 40.", "Total = 1,610 mm."]),
      N(2, 2, "Calcule l'amplitude thermique annuelle (température la plus haute − la plus basse), en °C.", "Calculate the annual temperature range (highest − lowest), in °C.", 2.5,
        ["Maximum 25 °C (février), minimum 22,5 °C (juillet-août).", "25 − 22,5 = 2,5 °C."], ["Maximum 25 °C (February), minimum 22.5 °C (July-August).", "25 − 22.5 = 2.5 °C."]),
      M(3, 2, "Ce climat chaud, humide, à deux saisons des pluies et deux saisons sèches est :", "This hot, wet climate with two rainy and two dry seasons is:", [["équatorial de type guinéen", "equatorial (Guinean type)"], ["tropical sec", "dry tropical"], ["désertique", "desert"], ["de montagne froid", "cold mountain"]],
        "Températures élevées et stables, pluies abondantes, quatre saisons : climat équatorial guinéen.", "High, steady temperatures, heavy rain, four seasons: Guinean equatorial climate."),
    ], climateFig("une station du Centre", "a station in the Centre region", [24.5, 25, 24.5, 24, 24, 23, 22.5, 22.5, 23, 23, 23.5, 24], [50, 70, 150, 180, 200, 150, 60, 80, 230, 280, 120, 40], 400)),
    sit("FH.GEO.CAM_CLIMAT", "Le calendrier d'un cultivateur", "A farmer's calendar",
      "Ondoua, cultivateur près de Mbalmayo, a perdu ses semis l'an dernier : il avait planté en juillet. Il te demande de l'aider à choisir les bonnes périodes à partir du diagramme de l'exercice 2.",
      "Ondoua, a farmer near Mbalmayo, lost his seedlings last year: he had planted in July. He asks you to help him choose the right periods using the graph in exercise 2.", [
      T(1, "identifie les deux saisons des pluies et les deux saisons sèches de cette station.", "identify the station's two rainy seasons and two dry seasons.",
        ["Grande saison sèche : décembre-février ; petite saison des pluies : mars-juin.", "Petite saison sèche : juillet-août ; grande saison des pluies : septembre-novembre."],
        ["Long dry season: December-February; short rainy season: March-June.", "Short dry season: July-August; long rainy season: September-November."]),
      T(2, "explique pourquoi ses semis de juillet ont échoué.", "explain why his July seedlings failed.",
        ["Juillet est en petite saison sèche : seulement 60 mm de pluie.", "Les jeunes plants manquent d'eau et sèchent."],
        ["July is in the short dry season: only 60 mm of rain.", "Young plants lack water and dry out."]),
      T(3, "propose-lui deux périodes de semis et justifie.", "suggest two sowing periods and justify them.",
        ["Mars, au début de la petite saison des pluies.", "Fin août-début septembre, avant la grande saison des pluies (230 à 280 mm)."],
        ["March, at the start of the short rainy season.", "Late August-early September, before the long rainy season (230 to 280 mm)."]),
    ])),

  hge("CL_4E", "GEO", 4,
    ex1("FH.GEO.CAM_CLIMAT", "La végétation : notions", "Vegetation: key notions", [
      M(1, 1, "Une forêt dense est :", "A dense forest is:", [["une formation végétale fermée de grands arbres serrés", "a closed plant cover of tall, close-set trees"], ["une étendue d'herbes sans arbres", "a stretch of grass without trees"], ["un désert de sable", "a sand desert"], ["un champ cultivé", "a cultivated field"]],
        "La forêt dense humide couvre le sud du Cameroun.", "Dense rainforest covers southern Cameroon."),
      M(2, 1, "La savane est :", "Savanna is:", [["une formation herbeuse parsemée d'arbres et d'arbustes", "grassland dotted with trees and shrubs"], ["une forêt de montagne", "a mountain forest"], ["une plantation de cacao", "a cocoa plantation"], ["une zone marécageuse côtière", "a coastal swamp"]],
        "Herbes hautes et arbres dispersés : c'est la savane du centre et du nord.", "Tall grass and scattered trees: the savanna of the centre and north."),
      TF(3, 1, "La mangrove pousse sur certaines côtes, dans l'eau salée.", "Mangrove grows on some coasts, in salt water.", true,
        "Exemple : l'estuaire du Wouri près de Douala : vrai.", "Example: the Wouri estuary near Douala: true."),
    ]),
    ex2("FH.GEO.CAM_CLIMAT", "Les grandes zones de végétation", "The main vegetation zones",
      "La carte ci-dessous est un croquis simplifié des grandes zones de végétation du Cameroun.", "The map below is a simplified sketch of Cameroon's main vegetation zones.", [
      M(1, 2, "D'après la carte, Ebolowa est située dans la zone :", "According to the map, Ebolowa is in the zone of:", [["de forêt dense", "dense forest"], ["de savane", "savanna"], ["de steppe", "steppe"], ["de désert", "desert"]],
        "Ebolowa est tout au sud, sous la première limite : forêt dense.", "Ebolowa is in the far south, below the first boundary: dense forest."),
      M(2, 2, "Maroua est située dans la zone :", "Maroua is in the zone of:", [["de steppe", "steppe"], ["de forêt dense", "dense forest"], ["de mangrove", "mangrove"], ["de forêt de montagne", "mountain forest"]],
        "Maroua est au nord de la seconde limite : steppe.", "Maroua is north of the second boundary: steppe."),
      TF(3, 2, "La végétation s'éclaircit du sud vers le nord parce que les pluies diminuent.", "Vegetation thins out from south to north because rainfall decreases.", true,
        "Moins de pluie et une saison sèche plus longue : forêt, puis savane, puis steppe : vrai.", "Less rain and a longer dry season: forest, then savanna, then steppe: true."),
    ], camMap("Les zones de végétation (croquis simplifié)", { marks: [P("Ebolowa"), P("Ngaoundéré"), P("Maroua")], bands: { bounds: [5.2, 10.2], zones: ["Forêt dense", "Savanes", "Steppe"] }, legend: ["- - limite de zone"] },
      "Croquis du Cameroun divisé par deux limites en pointillés : au sud (jusqu'à 5° N environ) la forêt dense, avec Ebolowa ; au centre les savanes, avec Ngaoundéré ; au nord (au-delà de 10° N environ) la steppe, avec Maroua.",
      "Sketch map of Cameroon divided by two dashed boundaries: in the south (up to about 5° N) dense forest, with Ebolowa; in the centre savannas, with Ngaoundéré; in the north (beyond about 10° N) steppe, with Maroua.")),
    sit("FH.GEO.CAM_CLIMAT", "La forêt recule", "The forest is shrinking",
      "Près du village de Nkolbisson, la forêt recule chaque année : on coupe du bois de chauffe, on brûle pour cultiver et des scieries abattent les grands arbres. Le chef réunit les jeunes.",
      "Near the village of Nkolbisson, the forest shrinks every year: firewood is cut, land is burnt for farming and sawmills fell the big trees. The chief gathers the young people.", [
      T(1, "cite trois causes de la destruction de la forêt dans ce village.", "name three causes of forest destruction in this village.",
        ["Coupe de bois de chauffe ; agriculture sur brûlis.", "Exploitation forestière par les scieries."],
        ["Cutting firewood; slash-and-burn farming.", "Logging by sawmills."]),
      T(2, "explique trois conséquences de ce recul de la forêt.", "explain three consequences of this forest loss.",
        ["Disparition d'animaux et de plantes médicinales ; appauvrissement des sols.", "Baisse des pluies locales et réchauffement ; perte de revenus futurs."],
        ["Loss of animals and medicinal plants; poorer soils.", "Less local rain and warming; loss of future income."]),
      T(3, "propose trois actions que les jeunes peuvent mener.", "suggest three actions the young people can take.",
        ["Reboiser chaque année avec des espèces locales et fruitières.", "Sensibiliser contre les feux, utiliser des foyers améliorés, signaler les coupes illégales."],
        ["Replant every year with local and fruit trees.", "Campaign against fires, use improved stoves, report illegal logging."]),
    ])),

  hge("CL_4E", "GEO", 5,
    ex1("FH.GEO.POPULATION", "La population : notions", "Population: key notions", [
      M(1, 1, "La densité de population est :", "Population density is:", [["le nombre moyen d'habitants par km²", "the average number of inhabitants per km²"], ["le nombre de naissances par an", "the number of births per year"], ["le nombre total d'habitants", "the total number of inhabitants"], ["la part des citadins", "the share of town dwellers"]],
        "Densité = population ÷ superficie, en habitants par km².", "Density = population ÷ area, in inhabitants per km²."),
      M(2, 1, "Le taux de natalité mesure :", "The birth rate measures:", [["le nombre de naissances pour 1 000 habitants en un an", "the number of births per 1,000 inhabitants in a year"], ["le nombre de décès par an", "the number of deaths per year"], ["l'âge moyen de la population", "the average age of the population"], ["le nombre d'écoles", "the number of schools"]],
        "Il s'exprime en ‰ (pour mille).", "It is expressed per thousand (‰)."),
      TF(3, 1, "Une population jeune compte une forte proportion d'enfants et de jeunes.", "A young population has a high proportion of children and young people.", true,
        "C'est la définition d'une population jeune : vrai.", "That is the definition of a young population: true."),
    ]),
    ex2("FH.GEO.POPULATION", "La pyramide des âges du Cameroun", "Cameroon's age pyramid",
      "La pyramide ci-dessous représente la population du Cameroun par groupe d'âge (données simplifiées, en % de la population totale).", "The pyramid below shows Cameroon's population by age group (simplified data, in % of the total population).", [
      N(1, 2, "Quel pourcentage de la population a moins de 15 ans ?", "What percentage of the population is under 15?", 41.6,
        "Hommes 21 % + femmes 20,6 % = 41,6 %.", "Men 21% + women 20.6% = 41.6%."),
      M(2, 2, "La forme de cette pyramide (base large, sommet étroit) montre une population :", "The shape of this pyramid (wide base, narrow top) shows a population that is:", [["jeune, à forte natalité", "young, with a high birth rate"], ["vieillissante", "ageing"], ["en diminution rapide", "falling fast"], ["composée surtout de personnes âgées", "mostly elderly"]],
        "Base large = nombreux enfants ; sommet étroit = peu de personnes âgées.", "Wide base = many children; narrow top = few elderly people."),
      TF(3, 2, "D'après la pyramide, les 60 ans et plus représentent plus de 10 % de la population.", "According to the pyramid, people aged 60 and over make up more than 10% of the population.", false,
        ["60-74 ans : 2 + 2,3 = 4,3 % ; 75 ans et + : 0,6 + 0,7 = 1,3 %.", "Total 5,6 % < 10 % : faux."], ["60-74: 2 + 2.3 = 4.3%; 75+: 0.6 + 0.7 = 1.3%.", "Total 5.6% < 10%: false."]),
    ], pyramidFig("Cameroun (données simplifiées)", "Cameroon (simplified data)", AGES, [21, 14, 8, 4, 2, 0.6], [20.6, 14.2, 8.3, 4.3, 2.3, 0.7], 25)),
    sit("FH.GEO.POPULATION", "Le maire et la jeunesse", "The mayor and young people",
      "Le maire d'une commune de l'Ouest constate que les écoles sont surchargées et que beaucoup de jeunes sont sans emploi. Il demande au conseil municipal des jeunes un rapport à partir de la pyramide de l'exercice 2.",
      "The mayor of a council in the West notes that schools are overcrowded and many young people are jobless. He asks the youth council for a report based on the pyramid in exercise 2.", [
      T(1, "décris la structure par âge de la population camerounaise.", "describe the age structure of Cameroon's population.",
        ["Plus de 40 % de moins de 15 ans : population très jeune.", "Peu de personnes âgées (environ 5,6 % de 60 ans et plus)."],
        ["Over 40% under 15: a very young population.", "Few elderly people (about 5.6% aged 60 and over)."]),
      T(2, "explique deux problèmes que pose cette jeunesse à la commune.", "explain two problems this youthfulness poses to the council.",
        ["Besoins importants en écoles, enseignants et centres de santé.", "Difficulté à créer assez d'emplois : chômage et exode des jeunes."],
        ["Large needs for schools, teachers and health centres.", "Difficulty creating enough jobs: unemployment and youth leaving."]),
      T(3, "propose trois mesures au maire.", "suggest three measures to the mayor.",
        ["Construire des salles de classe et des centres de formation professionnelle.", "Soutenir l'agriculture et les petites entreprises des jeunes ; promouvoir la planification familiale."],
        ["Build classrooms and vocational training centres.", "Support youth farming and small businesses; promote family planning."]),
    ])),

  hge("CL_4E", "GEO", 6,
    ex1("FH.GEO.POPULATION", "Répartition de la population", "Population distribution", [
      M(1, 1, "L'exode rural est :", "The rural exodus is:", [["le départ massif des habitants des campagnes vers les villes", "the mass movement of country people to towns"], ["le retour des citadins au village", "town dwellers returning to the village"], ["l'arrivée d'étrangers", "the arrival of foreigners"], ["la création de villages", "the creation of villages"]],
        "Exode rural : migration des campagnes vers les villes.", "Rural exodus: migration from countryside to towns."),
      TF(2, 1, "La région de l'Est est l'une des moins densément peuplées du Cameroun.", "The East region is one of the least densely populated in Cameroon.", true,
        "Grande région forestière peu peuplée : vrai.", "A large, sparsely populated forest region: true."),
      M(3, 1, "Une région très densément peuplée du Cameroun est :", "A very densely populated region of Cameroon is:", [["l'Ouest", "the West"], ["l'Est", "the East"], ["le Sud", "the South"], ["l'Adamaoua", "Adamawa"]],
        "Les hautes terres de l'Ouest, fertiles, ont de fortes densités.", "The fertile Western highlands have high densities."),
    ]),
    ex2("FH.GEO.POPULATION", "La croissance de la population", "Population growth",
      "Le graphique ci-dessous présente l'évolution de la population du Cameroun (recensements de 1976, 1987 et 2005, estimation pour 2023 ; données arrondies). La superficie du pays est d'environ 475 000 km².", "The graph below shows the growth of Cameroon's population (1976, 1987 and 2005 censuses, 2023 estimate; rounded figures). The country covers about 475,000 km².", [
      N(1, 2, "De combien de millions d'habitants la population a-t-elle augmenté entre 1976 et 2005 ?", "By how many million did the population grow between 1976 and 2005?", 9.8,
        "17,5 − 7,7 = 9,8 millions.", "17.5 − 7.7 = 9.8 million."),
      N(2, 2, "Calcule la densité moyenne en 2023, en habitants par km², arrondie à l'unité.", "Calculate the average density in 2023, in inhabitants per km², to the nearest unit.", 59,
        ["28 000 000 ÷ 475 000 ≈ 58,9.", "Densité ≈ 59 habitants/km²."], ["28,000,000 ÷ 475,000 ≈ 58.9.", "Density ≈ 59 inhabitants/km²."], 1),
      TF(3, 2, "La population a plus que triplé entre 1976 et 2023.", "The population more than tripled between 1976 and 2023.", true,
        "28 ÷ 7,7 ≈ 3,6 > 3 : vrai.", "28 ÷ 7.7 ≈ 3.6 > 3: true."),
    ], barsFig("Population du Cameroun", "Population of Cameroon", ["1976", "1987", "2005", "2023|(estim.)"], [7.7, 10.5, 17.5, 28], "millions d'habitants", "million inhabitants", 32)),
    sit("FH.GEO.POPULATION", "Un village qui se vide", "An emptying village",
      "Dans un village du Sud, il ne reste presque que des personnes âgées : les jeunes partent à Yaoundé et Douala. Les plantations de cacao sont abandonnées.",
      "In a village in the South, almost only old people remain: the young leave for Yaoundé and Douala. The cocoa farms are abandoned.", [
      T(1, "explique trois raisons du départ des jeunes.", "explain three reasons why the young leave.",
        ["Recherche d'emploi et de revenus plus réguliers en ville.", "Poursuite des études, attrait des équipements urbains (électricité, loisirs)."],
        ["Looking for jobs and steadier income in town.", "Further studies, the pull of urban amenities (electricity, leisure)."]),
      T(2, "présente deux conséquences pour le village et deux pour la ville.", "present two consequences for the village and two for the town.",
        ["Village : vieillissement, abandon des cultures.", "Ville : chômage, quartiers spontanés et embouteillages."],
        ["Village: ageing, abandoned farms.", "Town: unemployment, informal settlements and traffic jams."]),
      T(3, "propose trois solutions pour retenir les jeunes au village.", "suggest three solutions to keep the young in the village.",
        ["Électrifier et désenclaver le village ; créer des écoles et des centres de santé.", "Aider les jeunes à moderniser l'agriculture et à transformer les produits."],
        ["Bring electricity and roads; build schools and health centres.", "Help the young modernise farming and process products."]),
    ])),
];

// ─── ECM 4e : symboles, civisme, droits et devoirs, environnement ──────────────────────────────────────────────────
const ECM_4E: PaperSeed[] = [
  hge("CL_4E", "ECM", 1,
    ex1("FH.ECM.CIVISME", "Les symboles de l'État", "State symbols", [
      M(1, 1, "La devise du Cameroun est :", "Cameroon's motto is:", [["Paix – Travail – Patrie", "Peace – Work – Fatherland"], ["Liberté – Égalité – Fraternité", "Liberty – Equality – Fraternity"], ["Unité – Travail – Progrès", "Unity – Work – Progress"], ["Justice – Paix – Travail", "Justice – Peace – Work"]],
        "La devise est inscrite dans la Constitution : Paix – Travail – Patrie.", "The motto is written in the Constitution: Peace – Work – Fatherland."),
      M(2, 1, "La fête nationale du Cameroun est célébrée le :", "Cameroon's National Day is celebrated on:", [["20 mai", "20 May"], ["1er janvier", "1 January"], ["11 février", "11 February"], ["1er octobre", "1 October"]],
        "Le 20 mai rappelle le référendum de 1972 qui crée l'État unitaire.", "20 May recalls the 1972 referendum that created the unitary state."),
      TF(3, 1, "Les langues officielles du Cameroun sont le français et l'anglais.", "Cameroon's official languages are French and English.", true,
        "La Constitution fait de l'anglais et du français deux langues officielles d'égale valeur : vrai.", "The Constitution makes English and French official languages of equal value: true."),
    ]),
    ex2("FH.ECM.CIVISME", "Le drapeau et l'hymne", "The flag and the anthem",
      "Document (texte écrit pour ce sujet) : « Le drapeau du Cameroun comporte trois bandes verticales de même largeur : vert, rouge et jaune. Une étoile jaune à cinq branches est placée au centre de la bande rouge. Lors de la levée des couleurs, chaque élève se tient immobile et chante l'hymne national. »",
      "Document (text written for this paper): “Cameroon's flag has three vertical stripes of equal width: green, red and yellow. A five-pointed yellow star sits in the centre of the red stripe. When the flag is raised, every pupil stands still and sings the national anthem.”", [
      M(1, 2, "Où se trouve l'étoile sur le drapeau ?", "Where is the star on the flag?", [["au centre de la bande rouge", "in the centre of the red stripe"], ["sur la bande verte", "on the green stripe"], ["sur la bande jaune", "on the yellow stripe"], ["dans un coin", "in a corner"]],
        "Le document le précise : au centre de la bande rouge.", "The document says so: in the centre of the red stripe."),
      M(2, 2, "Pendant la levée des couleurs, l'attitude civique attendue est :", "During the flag raising, the expected civic attitude is:", [["se tenir immobile et chanter l'hymne", "stand still and sing the anthem"], ["continuer à jouer", "keep playing"], ["s'asseoir", "sit down"], ["bavarder discrètement", "chat quietly"]],
        "Le respect des symboles impose l'immobilité et le chant de l'hymne.", "Respect for the symbols requires standing still and singing the anthem."),
      TF(3, 2, "L'hymne national commence par « Ô Cameroun, berceau de nos ancêtres ».", "The national anthem begins with “O Cameroon, cradle of our forefathers”.", true,
        "Ce sont bien les premiers mots de l'hymne en français : vrai.", "These are indeed the opening words of the anthem: true."),
    ]),
    sit("FH.ECM.CIVISME", "Pendant la levée des couleurs", "During the flag raising",
      "Lundi matin, pendant la levée des couleurs, des élèves de ta classe rient et continuent de marcher. Le surveillant général te demande, en tant que délégué, de sensibiliser tes camarades.",
      "On Monday morning, during the flag raising, some classmates laugh and keep walking. The senior discipline master asks you, as class prefect, to make your classmates aware.", [
      T(1, "cite trois symboles de l'État camerounais et dis ce qu'ils représentent.", "name three symbols of the Cameroonian state and say what they stand for.",
        ["Le drapeau, l'hymne national, la devise (et les armoiries, le sceau).", "Ils représentent l'unité de la nation et la souveraineté du pays."],
        ["The flag, the national anthem, the motto (and the coat of arms, the seal).", "They stand for national unity and the country's sovereignty."]),
      T(2, "explique pourquoi le comportement de tes camarades est un manque de civisme.", "explain why your classmates' behaviour shows a lack of civic spirit.",
        ["Les symboles appartiennent à tous les Camerounais : leur manquer de respect, c'est manquer de respect à la nation.", "Le règlement et la loi demandent une attitude de respect."],
        ["The symbols belong to all Cameroonians: disrespecting them is disrespecting the nation.", "School rules and the law require a respectful attitude."]),
      T(3, "rédige trois règles de conduite à afficher dans la classe.", "write three rules of conduct to post in the classroom.",
        ["S'arrêter et se mettre au garde-à-vous dès le début de la levée des couleurs.", "Chanter l'hymne avec respect ; ne jamais abîmer le drapeau."],
        ["Stop and stand to attention as soon as the flag raising begins.", "Sing the anthem respectfully; never damage the flag."]),
    ])),

  hge("CL_4E", "ECM", 2,
    ex1("FH.ECM.CIVISME", "Le civisme : notions", "Civic spirit: key notions", [
      M(1, 1, "Le civisme est :", "Civic spirit is:", [["le respect des règles de la vie en société et le souci de l'intérêt général", "respect for the rules of social life and concern for the common good"], ["la recherche de son seul intérêt", "seeking only one's own interest"], ["le refus de payer l'impôt", "refusing to pay taxes"], ["l'obéissance à un seul chef", "obedience to a single leader"]],
        "Le citoyen civique respecte les lois et les biens de tous.", "The civic-minded citizen respects the law and common property."),
      M(2, 1, "Un bien public est :", "A public good is:", [["un bien qui appartient à tous, comme une table-banc ou une route", "property that belongs to all, such as a school desk or a road"], ["le téléphone d'un élève", "a pupil's phone"], ["la maison d'un voisin", "a neighbour's house"], ["un champ privé", "a private field"]],
        "Les biens publics sont financés par la collectivité et servent à tous.", "Public goods are paid for by the community and serve everyone."),
      TF(3, 1, "Écrire sur les murs de l'école est un acte d'incivisme.", "Writing on the school walls is an act of incivility.", true,
        "C'est une dégradation d'un bien public : vrai.", "It damages public property: true."),
    ]),
    ex2("FH.ECM.CIVISME", "Le règlement intérieur", "The school rules",
      "Document (extrait d'un règlement intérieur imaginé pour ce sujet) : « Article 3 : tout élève arrivé après la fermeture du portail se présente au surveillant général avant d'entrer en classe. Article 7 : l'élève qui détériore le matériel de l'établissement le remplace ou le répare, sans préjudice des sanctions. Article 9 : la tenue réglementaire est obligatoire tous les jours de classe. »",
      "Document (extract from school rules invented for this paper): “Article 3: any pupil arriving after the gate is closed reports to the senior discipline master before going to class. Article 7: a pupil who damages school equipment replaces or repairs it, in addition to any sanction. Article 9: school uniform is compulsory on every school day.”", [
      M(1, 2, "Selon l'article 3, un élève en retard doit d'abord :", "According to article 3, a late pupil must first:", [["se présenter au surveillant général", "report to the senior discipline master"], ["entrer directement en classe", "go straight to class"], ["rentrer chez lui", "go home"], ["attendre la récréation", "wait for break"]],
        "Le texte est clair : il se présente au surveillant général.", "The text is clear: he reports to the senior discipline master."),
      TF(2, 2, "D'après l'article 7, un élève qui casse une table-banc peut être sanctionné et devoir la réparer.", "According to article 7, a pupil who breaks a desk can be punished and have to repair it.", true,
        "Il « le remplace ou le répare, sans préjudice des sanctions » : vrai.", "He 'replaces or repairs it, in addition to any sanction': true."),
      M(3, 2, "Le règlement intérieur sert surtout à :", "School rules mainly serve to:", [["organiser la vie commune et protéger les droits de chacun", "organise community life and protect everyone's rights"], ["punir les élèves sans raison", "punish pupils for no reason"], ["remplacer les cours", "replace lessons"], ["fixer les notes", "set the marks"]],
        "Comme la loi dans la société, il fixe des droits et des devoirs pour vivre ensemble.", "Like the law in society, it sets rights and duties for living together."),
    ]),
    sit("FH.ECM.CIVISME", "Une salle de classe abîmée", "A damaged classroom",
      "Au retour des congés, ta salle de classe est sale : tables-bancs cassées, murs couverts de graffitis, fenêtres brisées. Le chef d'établissement menace de punir toute la classe.",
      "After the holidays, your classroom is dirty: broken desks, walls covered in graffiti, smashed windows. The principal threatens to punish the whole class.", [
      T(1, "identifie trois actes d'incivisme dans cette situation.", "identify three acts of incivility in this situation.",
        ["Casser les tables-bancs et les vitres.", "Écrire sur les murs, laisser la salle sale."],
        ["Breaking desks and windows.", "Writing on walls, leaving the room dirty."]),
      T(2, "explique pourquoi ces actes nuisent à tous les élèves.", "explain why these acts harm all pupils.",
        ["Le matériel public sert à tous ; sa réparation coûte de l'argent pris sur d'autres besoins.", "Un cadre dégradé gêne le travail et la santé."],
        ["Public equipment serves everyone; repairs cost money taken from other needs.", "A damaged setting hinders work and health."]),
      T(3, "propose un plan d'action en trois points à présenter au chef d'établissement.", "propose a three-point action plan to present to the principal.",
        ["Organiser une journée d'investissement humain pour nettoyer et repeindre.", "Désigner des responsables du matériel et afficher les règles de respect des biens publics."],
        ["Organise a community work day to clean and repaint.", "Appoint pupils in charge of equipment and post rules on respecting public property."]),
    ])),

  hge("CL_4E", "ECM", 3,
    ex1("FH.ECM.DROITS", "Les droits de l'enfant", "Children's rights", [
      M(1, 1, "Selon la Convention relative aux droits de l'enfant, un enfant est toute personne âgée de moins de :", "According to the Convention on the Rights of the Child, a child is anyone under the age of:", ["18 ans", "15 ans", "21 ans", "12 ans"],
        "La Convention fixe la limite à 18 ans.", "The Convention sets the limit at 18."),
      M(2, 1, "La Convention relative aux droits de l'enfant a été adoptée par l'ONU en :", "The Convention on the Rights of the Child was adopted by the UN in:", ["1989", "1948", "1960", "2000"],
        "Elle est adoptée le 20 novembre 1989.", "It was adopted on 20 November 1989."),
      TF(3, 1, "Le droit à l'éducation fait partie des droits de l'enfant.", "The right to education is one of children's rights.", true,
        "La Convention reconnaît le droit à l'éducation : vrai.", "The Convention recognises the right to education: true."),
    ]),
    ex2("FH.ECM.DROITS", "Le cas de Mariama", "Mariama's case",
      "Document (récit écrit pour ce sujet) : « Mariama, 11 ans, ne va plus à l'école depuis deux ans. Chaque jour, elle vend des beignets au carrefour de 6 h à 20 h pour le compte d'une voisine, qui la nourrit mais ne la paie pas. Quand elle tombe malade, personne ne la conduit au centre de santé. »",
      "Document (story written for this paper): “Mariama, 11, has not been to school for two years. Every day she sells doughnuts at the crossroads from 6 a.m. to 8 p.m. for a neighbour, who feeds her but does not pay her. When she falls ill, nobody takes her to the health centre.”", [
      M(1, 2, "Quel droit de Mariama est violé en premier lieu ?", "Which of Mariama's rights is violated first?", [["le droit à l'éducation", "the right to education"], ["le droit de vote", "the right to vote"], ["le droit de propriété", "the right to property"], ["la liberté de la presse", "freedom of the press"]],
        "Elle ne va plus à l'école depuis deux ans.", "She has not been to school for two years."),
      TF(2, 2, "La situation de Mariama est une forme d'exploitation économique de l'enfant.", "Mariama's situation is a form of economic exploitation of a child.", true,
        "Elle travaille 14 heures par jour sans salaire : vrai.", "She works 14 hours a day without pay: true."),
      M(3, 2, "Qui a d'abord le devoir de protéger les droits de Mariama ?", "Who first has the duty to protect Mariama's rights?", [["ses parents et l'État", "her parents and the state"], ["ses clients", "her customers"], ["ses camarades seulement", "only her friends"], ["personne", "nobody"]],
        "Les parents ont la responsabilité de l'enfant ; l'État doit faire respecter la loi.", "Parents are responsible for the child; the state must enforce the law."),
    ]),
    sit("FH.ECM.DROITS", "Des enfants au travail", "Children at work",
      "Dans ton quartier, plusieurs enfants de 9 à 13 ans portent des charges au marché au lieu d'aller à l'école. Le club des droits de l'homme de ton collège veut agir.",
      "In your neighbourhood, several children aged 9 to 13 carry loads at the market instead of going to school. Your school's human-rights club wants to act.", [
      T(1, "cite trois droits de l'enfant non respectés dans cette situation.", "name three children's rights not respected in this situation.",
        ["Droit à l'éducation, droit à la santé.", "Droit d'être protégé contre l'exploitation économique, droit aux loisirs."],
        ["Right to education, right to health.", "Right to protection from economic exploitation, right to leisure."]),
      T(2, "explique deux conséquences de ce travail sur l'avenir de ces enfants.", "explain two consequences of this work on these children's future.",
        ["Échec scolaire et absence de qualification, donc pauvreté future.", "Problèmes de santé (blessures, fatigue) et exposition à la violence."],
        ["School failure and no qualifications, hence future poverty.", "Health problems (injuries, fatigue) and exposure to violence."]),
      T(3, "propose trois actions du club pour aider ces enfants.", "suggest three actions the club can take to help these children.",
        ["Sensibiliser les parents par une causerie ; collecter des fournitures scolaires.", "Signaler les cas aux services sociaux ou au chef de quartier."],
        ["Raise parents' awareness through a talk; collect school supplies.", "Report cases to social services or the neighbourhood head."]),
    ])),

  hge("CL_4E", "ECM", 4,
    ex1("FH.ECM.DROITS", "Les devoirs du citoyen", "The citizen's duties", [
      M(1, 1, "Un devoir est :", "A duty is:", [["une obligation morale ou légale envers les autres ou l'État", "a moral or legal obligation towards others or the state"], ["un avantage reconnu à une personne", "an advantage granted to a person"], ["une récompense", "a reward"], ["un loisir", "a leisure activity"]],
        "Le devoir est la contrepartie des droits.", "Duties are the counterpart of rights."),
      M(2, 1, "L'impôt sert d'abord à :", "Taxes are first used to:", [["financer les services publics (écoles, routes, hôpitaux)", "fund public services (schools, roads, hospitals)"], ["enrichir les commerçants", "make traders rich"], ["punir les citoyens", "punish citizens"], ["payer les dettes privées", "pay private debts"]],
        "Les recettes fiscales financent le budget de l'État et des communes.", "Tax revenue funds the budget of the state and councils."),
      TF(3, 1, "Respecter les lois est un devoir de tout citoyen.", "Obeying the law is a duty of every citizen.", true,
        "Nul n'est au-dessus de la loi : vrai.", "Nobody is above the law: true."),
    ]),
    ex2("FH.ECM.DROITS", "Droits et devoirs dans le quartier", "Rights and duties in the neighbourhood",
      "Document (texte écrit pour ce sujet) : « Au quartier Tsinga, M. Abena exige que la commune répare la route. Pourtant, il jette ses ordures dans le caniveau, refuse de payer sa taxe communale et ne participe jamais aux travaux d'intérêt collectif. »",
      "Document (text written for this paper): “In the Tsinga neighbourhood, Mr Abena demands that the council repair the road. Yet he throws his rubbish into the gutter, refuses to pay his council tax and never takes part in community work.”", [
      M(1, 2, "Quel droit M. Abena réclame-t-il ?", "Which right does Mr Abena claim?", [["le droit à des services publics de qualité", "the right to good public services"], ["le droit de vote", "the right to vote"], ["le droit à l'éducation", "the right to education"], ["le droit de grève", "the right to strike"]],
        "Il exige la réparation de la route, un service public.", "He demands the repair of the road, a public service."),
      TF(2, 2, "M. Abena respecte ses devoirs de citoyen.", "Mr Abena fulfils his duties as a citizen.", false,
        "Il pollue, ne paie pas sa taxe et ne participe pas aux travaux collectifs : faux.", "He pollutes, does not pay his tax and skips community work: false."),
      M(3, 2, "La leçon de ce document est que :", "The lesson of this document is that:", [["les droits vont avec des devoirs", "rights go with duties"], ["seule la commune a des devoirs", "only the council has duties"], ["les citoyens n'ont que des droits", "citizens have only rights"], ["les routes ne servent à rien", "roads are useless"]],
        "Pour réclamer des services, le citoyen doit aussi contribuer à leur financement et à leur entretien.", "To demand services, citizens must also help fund and maintain them."),
    ]),
    sit("FH.ECM.DROITS", "Une journée d'investissement humain", "A community work day",
      "Le chef de ton quartier organise samedi une journée de curage des caniveaux. Beaucoup d'habitants disent : « C'est le travail de la mairie, pas le nôtre. »",
      "Your neighbourhood head is organising a gutter-cleaning day on Saturday. Many residents say: “That's the council's job, not ours.”", [
      T(1, "cite trois devoirs du citoyen camerounais.", "name three duties of a Cameroonian citizen.",
        ["Respecter les lois et les symboles de l'État ; payer ses impôts.", "Participer à la défense de la patrie et aux travaux d'intérêt général ; voter."],
        ["Obey the law and state symbols; pay taxes.", "Help defend the nation and take part in community work; vote."]),
      T(2, "explique aux habitants pourquoi leur participation est utile.", "explain to the residents why their participation is useful.",
        ["Des caniveaux propres évitent les inondations et les maladies (paludisme, choléra).", "La mairie a des moyens limités : l'effort collectif profite à tous."],
        ["Clean gutters prevent floods and diseases (malaria, cholera).", "The council's resources are limited: collective effort benefits everyone."]),
      T(3, "rédige un court message (trois phrases) pour inviter les habitants à participer.", "write a short message (three sentences) inviting residents to take part.",
        ["Annoncer le lieu, la date et l'heure.", "Rappeler l'intérêt pour la santé de tous et appeler à la solidarité."],
        ["Announce the place, date and time.", "Recall the benefit for everyone's health and call for solidarity."]),
    ])),

  hge("CL_4E", "ECM", 5,
    ex1("FH.ECM.ENVIRONNEMENT", "Les déchets : notions", "Waste: key notions", [
      M(1, 1, "Un déchet biodégradable est un déchet qui :", "A biodegradable waste is one that:", [["se décompose naturellement", "breaks down naturally"], ["ne se décompose jamais", "never breaks down"], ["est toujours toxique", "is always toxic"], ["est fabriqué en plastique", "is made of plastic"]],
        "Épluchures et feuilles se décomposent : elles sont biodégradables.", "Peelings and leaves decompose: they are biodegradable."),
      M(2, 1, "Recycler, c'est :", "To recycle is to:", [["transformer un déchet pour fabriquer un nouveau produit", "turn waste into a new product"], ["brûler les déchets", "burn waste"], ["enterrer les déchets", "bury waste"], ["jeter les déchets dans la rivière", "throw waste into the river"]],
        "Exemple : des bouteilles plastiques transformées en pavés.", "Example: plastic bottles turned into paving stones."),
      TF(3, 1, "Brûler les plastiques à l'air libre est sans danger pour la santé.", "Burning plastics in the open air is harmless to health.", false,
        "La combustion dégage des fumées toxiques : faux.", "Burning releases toxic fumes: false."),
    ]),
    ex2("FH.ECM.ENVIRONNEMENT", "Que contiennent nos poubelles ?", "What is in our dustbins?",
      "Le graphique ci-dessous donne la composition des ordures ménagères d'une ville camerounaise (données simplifiées).", "The graph below gives the composition of household waste in a Cameroonian town (simplified data).", [
      N(1, 2, "Quel pourcentage des ordures n'est pas constitué de matières organiques ?", "What percentage of the waste is not organic matter?", 40,
        "100 − 60 = 40 %.", "100 − 60 = 40%."),
      M(2, 2, "Le déchet le plus abondant peut être valorisé surtout par :", "The most abundant waste can best be used by:", [["le compostage, pour fertiliser les champs", "composting, to fertilise fields"], ["l'incinération à l'air libre", "open-air burning"], ["le rejet dans les caniveaux", "dumping in gutters"], ["l'enfouissement dans le jardin de l'école", "burying it in the school garden"]],
        "Les matières organiques (60 %) donnent un compost utile à l'agriculture.", "Organic matter (60%) makes compost useful for farming."),
      TF(3, 2, "D'après le graphique, les plastiques représentent plus d'un quart des ordures.", "According to the graph, plastics make up more than a quarter of the waste.", false,
        "Les plastiques font 15 %, moins de 25 % : faux.", "Plastics are 15%, less than 25%: false."),
    ], barsFig("Composition des ordures ménagères", "Composition of household waste", ["Matières|organiques", "Plastiques", "Papiers|cartons", "Métaux|verre", "Autres"], [60, 15, 8, 5, 12], "% du poids total", "% of total weight", 80)),
    sit("FH.ECM.ENVIRONNEMENT", "Le dépotoir près de l'école", "The dump near the school",
      "Un dépotoir sauvage s'est formé derrière ton collège. Il dégage de mauvaises odeurs, attire les mouches et bouche le caniveau. Plusieurs élèves ont eu la diarrhée.",
      "An illegal dump has formed behind your school. It smells, attracts flies and blocks the gutter. Several pupils have had diarrhoea.", [
      T(1, "explique trois dangers de ce dépotoir pour la santé et l'environnement.", "explain three dangers of this dump for health and the environment.",
        ["Prolifération de mouches, de rats et de moustiques : maladies (diarrhées, paludisme).", "Caniveaux bouchés et inondations ; pollution du sol et de l'eau."],
        ["Flies, rats and mosquitoes multiply: diseases (diarrhoea, malaria).", "Blocked gutters and floods; soil and water pollution."]),
      T(2, "propose une organisation du tri des déchets dans ton collège.", "propose a way of sorting waste in your school.",
        ["Installer des poubelles distinctes : organiques, plastiques, papiers.", "Composter les déchets organiques et confier les plastiques à des recycleurs."],
        ["Set up separate bins: organic, plastic, paper.", "Compost organic waste and give plastics to recyclers."]),
      T(3, "rédige une lettre de trois phrases au maire pour demander son aide.", "write a three-sentence letter to the mayor asking for help.",
        ["Présenter le problème et ses conséquences pour les élèves.", "Demander l'enlèvement du dépotoir et l'installation de bacs ; s'engager à participer."],
        ["Present the problem and its effects on pupils.", "Ask for the dump to be removed and bins installed; offer to take part."]),
    ])),

  hge("CL_4E", "ECM", 6,
    ex1("FH.ECM.ENVIRONNEMENT", "Forêt et climat", "Forest and climate", [
      M(1, 1, "La déforestation est :", "Deforestation is:", [["la destruction des forêts par l'homme", "the destruction of forests by people"], ["la plantation d'arbres", "tree planting"], ["la protection des animaux", "animal protection"], ["la culture du maïs", "maize farming"]],
        "Déforester : supprimer la forêt (coupe, brûlis).", "To deforest: remove the forest (cutting, burning)."),
      M(2, 1, "Le principal gaz responsable du réchauffement climatique est :", "The main gas responsible for global warming is:", [["le dioxyde de carbone", "carbon dioxide"], ["l'oxygène", "oxygen"], ["l'azote", "nitrogen"], ["la vapeur d'eau des cascades", "spray from waterfalls"]],
        "Le CO₂ issu des combustions est le principal gaz à effet de serre d'origine humaine.", "CO₂ from burning is the main human-made greenhouse gas."),
      TF(3, 1, "Les arbres absorbent du dioxyde de carbone.", "Trees absorb carbon dioxide.", true,
        "Par la photosynthèse, ils fixent le CO₂ de l'air : vrai.", "Through photosynthesis they absorb CO₂ from the air: true."),
    ]),
    ex2("FH.ECM.ENVIRONNEMENT", "Une commune reboise", "A council replants",
      "Document (texte écrit pour ce sujet) : « Pendant cinq ans, une commune de l'Adamaoua a planté 2 000 arbres par an avec les élèves. Grâce à l'arrosage et à la protection contre les feux, 80 % des arbres plantés ont survécu. »",
      "Document (text written for this paper): “For five years, a council in Adamawa planted 2,000 trees a year with pupils. Thanks to watering and fire protection, 80% of the trees planted survived.”", [
      N(1, 2, "Combien d'arbres sont encore vivants au bout de cinq ans ?", "How many trees are still alive after five years?", 8000,
        ["Arbres plantés : 5 × 2 000 = 10 000.", "Survivants : 80 % de 10 000 = 8 000."], ["Trees planted: 5 × 2,000 = 10,000.", "Survivors: 80% of 10,000 = 8,000."]),
      M(2, 2, "Le plus grand danger pour les jeunes arbres dans cette région de savane est :", "The greatest danger to young trees in this savanna region is:", [["les feux de brousse en saison sèche", "bush fires in the dry season"], ["la neige", "snow"], ["les marées", "tides"], ["les tremblements de terre fréquents", "frequent earthquakes"]],
        "En saison sèche, les feux de brousse détruisent les jeunes plants.", "In the dry season, bush fires destroy young plants."),
      TF(3, 2, "Ce projet contribue à lutter contre le réchauffement climatique.", "This project helps fight global warming.", true,
        "Les arbres fixent le CO₂ et protègent les sols : vrai.", "Trees absorb CO₂ and protect the soil: true."),
    ]),
    sit("FH.ECM.ENVIRONNEMENT", "Les feux de brousse", "Bush fires",
      "Chaque saison sèche, autour de ton village du Mbam, des feux de brousse sont allumés pour chasser ou préparer les champs. Cette année, le feu a détruit une école et des greniers.",
      "Every dry season, around your village in the Mbam, bush fires are lit for hunting or clearing fields. This year, a fire destroyed a school and some granaries.", [
      T(1, "explique deux raisons pour lesquelles les habitants allument ces feux.", "explain two reasons why residents light these fires.",
        ["Chasser le gibier et préparer rapidement les champs.", "Renouveler les pâturages pour le bétail."],
        ["Hunting game and quickly clearing fields.", "Renewing pasture for cattle."]),
      T(2, "présente trois conséquences de ces feux.", "present three consequences of these fires.",
        ["Destruction de biens (école, greniers) et mise en danger des personnes.", "Destruction de la végétation et des animaux, sols appauvris, pollution de l'air."],
        ["Destruction of property (school, granaries) and danger to people.", "Destruction of vegetation and wildlife, poorer soils, air pollution."]),
      T(3, "propose trois mesures pour prévenir ces feux.", "suggest three measures to prevent these fires.",
        ["Sensibiliser et faire respecter les interdictions ; créer des pare-feux.", "Encourager le compostage et des techniques agricoles sans brûlis ; organiser des comités de vigilance."],
        ["Raise awareness and enforce bans; create firebreaks.", "Encourage composting and farming without burning; set up vigilance committees."]),
    ])),
];

export const PAPERS_SEQ_LIT: PaperSeed[] = [...FR_4E, ...ANG_4E, ...HIST_4E, ...GEO_4E, ...ECM_4E];
