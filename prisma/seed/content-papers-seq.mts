// Épreuves de séquence de 4e, 2nde et 1ère (progression de docs/sources/programmes.md, S1 = début d'année).
// Même format APC que l'examen, en plus court. Suite (Tle et sujets type de la série A) : content-papers-seq-2.mts.
// Contenus 100 % originaux et bilingues.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { type P, INK, HL, svg, seg, poly, pline, txt, dot, GREEN, DASH, MID, END, SMALL, add, lerp, arrow, triangle, rightMark, angleMark, frame, bars, cone } from "./content-papers-bepc.mts";

type Rubric = [string, string, string, number][];
type Qs = PaperBlock["questions"];

const t = (fr: string, en: string) => ({ fr, en });

const grid = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence de la production", "Relevance of the answer", a],
  ["concepts", "Maîtrise des concepts", "Command of the concepts", b],
  ["coh", "Cohérence et présentation", "Coherence and presentation", c],
];

const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: Qs, figure?: PaperBlock["figure"]): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, ...(figure ? { figure } : {}), questions });

// ─── Figures SVG : coordonnées calculées à partir des données de l'énoncé ───────────────────────────────────────
const WHITE = ` fill="#fff"`;
// Composants de circuit, dessinés par-dessus les fils (fond blanc).
const lamp = (c: P, name: string) => `<circle cx="${c[0]}" cy="${c[1]}" r="11"${WHITE}/>` + seg(add(c, [-7.8, -7.8]), add(c, [7.8, 7.8])) + seg(add(c, [-7.8, 7.8]), add(c, [7.8, -7.8])) + txt(add(c, [15, 5]), name, SMALL);
const meter = (c: P, letter: string, name: string) => `<circle cx="${c[0]}" cy="${c[1]}" r="11"${WHITE}/>` + txt(add(c, [0, 5]), letter, MID) + txt(add(c, [15, 5]), name, SMALL);
const cell = (c: P) => poly([add(c, [-16, -8]), add(c, [16, -8]), add(c, [16, 8]), add(c, [-16, 8])], ` fill="#fff" stroke="none"`)
  + seg(add(c, [-15, -6]), add(c, [15, -6])) + seg(add(c, [-8, 6]), add(c, [8, 6]), ` stroke-width="4"`) + txt(add(c, [20, -2]), "+", SMALL) + txt(add(c, [20, 14]), "G", SMALL);
// Plan incliné de longueur len (unités) et d'angle deg, k px par unité.
const incline = (len: number, deg: number, k: number, lenLabel: string, extra = "") => {
  const a = (deg * Math.PI) / 180;
  const P0: P = [40, 30 + len * k * Math.sin(a)];
  const Q: P = [P0[0] + len * k * Math.cos(a), P0[1]];
  const R: P = [Q[0], P0[1] - len * k * Math.sin(a)];
  return svg(Math.ceil(Q[0] + 70), Math.ceil(P0[1] + 30), seg([20, P0[1]], add(Q, [30, 0])) + seg(P0, R, ` stroke="${HL}" stroke-width="4"`) + seg(Q, R, DASH) + rightMark(Q, P0, R, 8)
    + angleMark(P0, Q, R, 38, "") + txt(add(P0, [44, -6]), `${deg}°`, SMALL) + txt(add(lerp(P0, R, 0.5), [-8, -12]), lenLabel, END + SMALL) + extra);
};
// Graphe : sommets nommés et arêtes.
const graph = (w: number, h: number, nodes: Record<string, P>, edges: string[]) =>
  svg(w, h, edges.map((e) => seg(nodes[e[0]], nodes[e[1]])).join("")
    + Object.entries(nodes).map(([n, p]) => `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#fff" stroke="${HL}" stroke-width="2"/>` + txt(add(p, [0, 5]), n, MID)).join(""));

// 4e, séquence 4 : notes 8 (3), 10 (5), 12 (6), 14 (4), 16 (2).
const FIG_NOTES_4E = bars(["8", "10", "12", "14", "16"], [3, 5, 6, 4, 2], 7, "note / mark", "élèves / pupils");
// 4e, séquence 5 : triangle ABC (AB = 6, AC = 7, BC = 8, seul AC est donné), I milieu de [AB], J milieu de [AC].
const FIG_MILIEUX = (() => {
  const [A, Bp, C] = triangle(8, 7, 6, 24, [40, 190]);
  const [I, J] = [lerp(A, Bp, 0.5), lerp(A, C, 0.5)];
  return svg(260, 215, poly([A, Bp, C]) + seg(I, J, GREEN) + [A, Bp, C, I, J].map(dot).join("") + txt(add(A, [-14, 14]), "A") + txt(add(Bp, [6, 14]), "B")
    + txt(add(C, [-4, -8]), "C") + txt(add(I, [-4, 17]), "I") + txt(add(J, [-16, 0]), "J") + txt(add(lerp(A, C, 0.75), [-36, 0]), "7 cm", SMALL));
})();
// 4e, séquence 5 : mât de 8 m, câble ancré à 6 m du pied (20 px par mètre).
const FIG_MAT = (() => {
  const [H, S, K]: P[] = [[60, 190], [60, 30], [180, 190]];
  return svg(240, 222, seg([20, 190], [220, 190]) + seg(H, S, ` stroke-width="4"`) + seg(S, K, GREEN) + rightMark(H, K, S) + [H, S, K].map(dot).join("")
    + txt(add(lerp(H, S, 0.5), [-8, 4]), "8 m", END + SMALL) + txt(add(lerp(H, K, 0.5), [0, 18]), "6 m", MID + SMALL) + txt(add(lerp(S, K, 0.5), [8, 0]), "câble / cable", SMALL));
})();
// 4e, séquence 6 : A(1 ; 2) et B(4 ; 6).
const FIG_REPERE_4E = (() => {
  const f = frame(-3, 5, -3, 7, 26);
  const [A, Bp] = [f.at(1, 2), f.at(4, 6)];
  return svg(f.w, f.h, f.axes + seg(A, Bp, GREEN) + dot(A) + dot(Bp) + txt(add(A, [8, 6]), "A") + txt(add(Bp, [8, 4]), "B"));
})();
// 4e, séquence 6 : tas de sable conique, rayon 2 m, hauteur 1,5 m.
const FIG_SABLE = cone(2, 1.5, 60, ["r", "h"]);
// 4e physique, séquence 2 : deux lampes en dérivation, ampèremètres dans la branche principale et dans chaque branche.
const FIG_DERIVATION = svg(360, 220, poly([[40, 40], [320, 40], [320, 180], [40, 180]]) + seg([200, 40], [200, 180]) + cell([40, 110])
  + meter([110, 40], "A", "") + meter([200, 80], "A", "A₁") + lamp([200, 135], "L₁") + meter([320, 80], "A", "A₂") + lamp([320, 135], "L₂"));
// 4e physique, séquence 2 : générateur, L₁ et L₂ en série ; voltmètre aux bornes de L₁.
const FIG_SERIE = svg(360, 220, poly([[40, 60], [300, 60], [300, 190], [40, 190]]) + cell([40, 125]) + lamp([140, 60], "") + txt([136, 88], "L₁", SMALL) + lamp([300, 125], "L₂")
  + pline([[110, 60], [110, 20], [129, 20]]) + pline([[151, 20], [170, 20], [170, 60]]) + meter([140, 20], "V", "") + dot([110, 60]) + dot([170, 60]));
// 4e SVT, séquence 1 : tubes A, B et C au bain-marie à 37 °C.
const FIG_TUBES = (() => {
  const tube = (x: number, name: string, l1: string, l2: string) => `<path d="M${x - 14} 90 V150 A14 14 0 0 0 ${x + 14} 150 V90 Z" fill="${HL}" fill-opacity="0.25" stroke="none"/>`
    + `<path d="M${x - 14} 40 V150 A14 14 0 0 0 ${x + 14} 150 V40"/>` + txt([x, 30], name, MID) + txt([x, 208], l1, MID + SMALL) + txt([x, 224], l2, MID + SMALL);
  return svg(400, 236, poly([[20, 110], [380, 110], [380, 180], [20, 180]], ` fill="${INK}" fill-opacity="0.06" stroke-dasharray="5 4"`)
    + tube(80, "A", "amidon", "+ salive") + tube(200, "B", "amidon", "+ salive bouillie") + tube(320, "C", "amidon", "+ eau") + txt([372, 174], "37 °C", END + SMALL));
})();
// 2nde, séquence 4 : histogramme des tailles.
const FIG_TAILLES = bars(["150", "160", "170", "180"], [4, 10, 6], 10, "taille / height (cm)", "élèves / pupils", true);
// 2nde, séquence 5 : villages A(0 ; 0), B(6 ; 0), C(0 ; 6), unité 1 km.
const FIG_VILLAGES = (() => {
  const f = frame(-1, 7, -1, 7, 26);
  const [A, Bp, C] = [f.at(0, 0), f.at(6, 0), f.at(0, 6)];
  return svg(f.w, f.h, f.axes + poly([A, Bp, C], ` stroke="${HL}" stroke-dasharray="5 4"`) + [A, Bp, C].map(dot).join("") + txt(add(A, [6, -6]), "A") + txt(add(Bp, [-4, -8]), "B") + txt(add(C, [8, 4]), "C"));
})();
// 2nde, séquence 6 : cube ABCDEFGH d'arête 4 cm (40 px par cm), diagonale [AC] de la face ABCD.
const FIG_CUBE = (() => {
  const [A, Bp, C, D]: P[] = [[40, 230], [200, 230], [260, 190], [100, 190]];
  const [E, F, G, H] = [A, Bp, C, D].map((p) => add(p, [0, -160]));
  return svg(300, 258, poly([A, Bp, F, E]) + poly([Bp, C, G, F]) + seg(E, H) + seg(H, G) + seg(A, D, DASH) + seg(D, C, DASH) + seg(D, H, DASH) + seg(A, C, GREEN + DASH)
    + [["A", A, [-14, 14]], ["B", Bp, [4, 16]], ["C", C, [6, 6]], ["D", D, [-14, -4]], ["E", E, [-14, 0]], ["F", F, [-4, 18]], ["G", G, [6, 0]], ["H", H, [-6, -6]]]
      .map(([n, p, d]) => txt(add(p as P, d as P), n as string)).join("") + txt([120, 248], "4 cm", MID + SMALL));
})();
// 2nde, séquence 6 : rampe de 4 m inclinée de 30°.
const FIG_RAMPE_30 = incline(4, 30, 70, "4 m");
// 2nde physique, séquence 2 : clé de 25 cm, force perpendiculaire au manche (10 px par cm).
const FIG_CLE = (() => {
  const hex = Array.from({ length: 6 }, (_, i): P => [60 + 18 * Math.cos((i * Math.PI) / 3), 90 + 18 * Math.sin((i * Math.PI) / 3)]);
  return svg(360, 180, poly([[60, 83], [310, 83], [310, 97], [60, 97]], ` fill="${INK}" fill-opacity="0.08"`) + `<circle cx="60" cy="90" r="26"${WHITE}/>` + poly(hex, ` fill="${INK}" fill-opacity="0.25"`)
    + dot([60, 90]) + arrow([310, 30], [310, 82], HL) + txt([318, 50], "F", SMALL) + seg([60, 130], [310, 130], ` stroke-width="1"`) + seg([60, 124], [60, 136]) + seg([310, 124], [310, 136])
    + txt([185, 148], "25 cm", MID + SMALL) + txt([60, 70], "O", MID + SMALL));
})();
// 2nde physique, séquence 3 : air → eau, incidence 30°, réfraction r = arcsin(sin 30° / 1,33) ≈ 22,08°.
const FIG_REFRACTION = (() => {
  const I: P = [160, 110];
  const r = Math.asin(Math.sin(Math.PI / 6) / 1.33);
  const S0: P = [I[0] - 95 * Math.sin(Math.PI / 6), I[1] - 95 * Math.cos(Math.PI / 6)];
  const R: P = [I[0] + 95 * Math.sin(r), I[1] + 95 * Math.cos(r)];
  return svg(320, 215, poly([[20, 110], [300, 110], [300, 205], [20, 205]], ` fill="${HL}" fill-opacity="0.1" stroke="none"`) + seg([20, 110], [300, 110]) + seg([160, 15], [160, 205], DASH)
    + arrow(S0, lerp(S0, I, 0.55)) + seg(S0, I) + arrow(I, R, HL) + angleMark(I, [160, 15], S0, 32, "") + angleMark(I, [160, 205], R, 32, GREEN)
    + txt([147, 60], "30°", END + SMALL) + txt([176, 160], "r", SMALL) + txt([290, 100], "air", END + SMALL) + txt([290, 198], "eau / water", END + SMALL) + txt([166, 106], "I", SMALL));
})();
// 1ère, séquence 1 : graphe G (arêtes AB, AC, BC, BD, CD, DE).
const FIG_GRAPHE_G = graph(420, 220, { A: [50, 110], B: [150, 45], C: [150, 175], D: [260, 110], E: [370, 110] }, ["AB", "AC", "BC", "BD", "CD", "DE"]);
// 1ère, séquence 1 : pistes PQ, PR, QR, QS, RS, RT, ST.
const FIG_PISTES = graph(350, 220, { P: [50, 110], Q: [160, 40], R: [160, 180], S: [300, 40], T: [300, 180] }, ["PQ", "PR", "QR", "QS", "RS", "RT", "ST"]);
// 1ère, séquence 1 : A(0 ; 0), B(4 ; 0), C(2 ; 4).
const FIG_BARY_1ERE = (() => {
  const f = frame(-1, 5, -1, 5, 34);
  const [A, Bp, C] = [f.at(0, 0), f.at(4, 0), f.at(2, 4)];
  return svg(f.w, f.h, f.axes + poly([A, Bp, C], GREEN) + [A, Bp, C].map(dot).join("") + txt(add(A, [6, -6]), "A") + txt(add(Bp, [-4, -8]), "B") + txt(add(C, [8, 0]), "C"));
})();
// 1ère, séquence 2 : parcelle AB = 80 m, AC = 60 m, angle BAC = 60° (3 px par mètre).
const FIG_PARCELLE = (() => {
  const A: P = [40, 200];
  const Bp: P = [40 + 240, 200];
  const C: P = [40 + 180 * Math.cos(Math.PI / 3), 200 - 180 * Math.sin(Math.PI / 3)];
  return svg(320, 225, seg(A, Bp) + seg(A, C) + seg(Bp, C, GREEN) + angleMark(A, Bp, C, 26, "") + [A, Bp, C].map(dot).join("")
    + txt(add(A, [-14, 14]), "A") + txt(add(Bp, [6, 14]), "B") + txt(add(C, [-4, -8]), "C") + txt([160, 218], "80 m", MID + SMALL)
    + txt(add(lerp(A, C, 0.5), [-8, 0]), "60 m", END + SMALL) + txt([72, 192], "60°", SMALL));
})();
// 1ère physique, séquence 1 : rampe de 6 m inclinée de 30°, sac posé dessus (50 px par mètre).
const FIG_PORTEUR = (() => {
  const a = Math.PI / 6;
  const at = (d: number, up: number): P => [40 + d * Math.cos(a) - up * Math.sin(a), 30 + 300 * Math.sin(a) - d * Math.sin(a) - up * Math.cos(a)];
  return incline(6, 30, 50, "6 m", poly([at(210, 0), at(240, 0), at(240, 22), at(210, 22)], ` fill="${INK}" fill-opacity="0.2"`) + txt(add(at(225, 22), [-6, -10]), "50 kg", MID + SMALL));
})();

const partA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie A – Évaluation des ressources (${pts} points)`, titleEn: `Part A – Assessment of resources (${pts} marks)`, blocks });
const partB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie B – Évaluation des compétences (${pts} points)`, titleEn: `Part B – Assessment of competences (${pts} marks)`, blocks });

const CLASSES: Record<string, [string, string]> = { CL_4E: ["4e", "4e"], CL_2NDE: ["2nde", "2nde"], CL_1ERE: ["1ère", "1ère"] };
const SUBJ: Record<string, [string, string]> = {
  MATH: ["Mathématiques", "Mathematics"], PHY: ["Physique", "Physics"], CHI: ["Chimie", "Chemistry"], SVT: ["SVTEEHB", "Biology"],
};

const seq = (cls: string, subject: string, k: number, durationMin: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `seq-${cls.toLowerCase()}-${subject.toLowerCase()}-s${k}`, exam: cls, subject, kind: "SEQUENCE", sequence: k, durationMin,
    titleFr: `${SUBJ[subject][0]} ${CLASSES[cls][0]} – Épreuve de la séquence ${k}`,
    titleEn: `${SUBJ[subject][1]} ${CLASSES[cls][1]} – Sequence ${k} test`,
    parts,
  });

// ─── 4e : mathématiques (20 points, 1 h 30) ─────────────────────────────────────────────────────────────────────
const MATH_4E: PaperSeed[] = [
  seq("CL_4E", "MATH", 1, 90, [
    partA(14, [
      B("PF.MATH.RELATIFS_4E", "Exercice 1 – Nombres relatifs et rationnels (5 points)", "Exercise 1 – Signed and rational numbers (5 marks)",
        "On donne A = −7 + 3 × (−4) − (−9) et B = 3/4 − 5/6 × 3/10.", "Let A = −7 + 3 × (−4) − (−9) and B = 3/4 − 5/6 × 3/10.", [
        num({ d: 1, points: 2, fr: "1° Calcule A.", en: "1° Calculate A.", ans: -10,
          sFr: ["La multiplication d'abord : 3 × (−4) = −12.", "A = −7 − 12 + 9 = −10."], sEn: ["Multiplication first: 3 × (−4) = −12.", "A = −7 − 12 + 9 = −10."] }),
        num({ d: 2, points: 2, fr: "2° Calcule B (réponse décimale).", en: "2° Calculate B (decimal answer).", ans: 0.5,
          sFr: ["5/6 × 3/10 = 15/60 = 1/4.", "B = 3/4 − 1/4 = 2/4 = 0,5."], sEn: ["5/6 × 3/10 = 15/60 = 1/4.", "B = 3/4 − 1/4 = 2/4 = 0.5."] }),
        mcq({ d: 1, points: 1, fr: "3° L'inverse de −2/5 est :", en: "3° The reciprocal of −2/5 is:", c: ["−5/2", "5/2", "2/5", "−2/5"], ok: 0,
          sFr: ["L'inverse de a/b est b/a, avec le même signe : (−2/5) × (−5/2) = 1."], sEn: ["The reciprocal of a/b is b/a, same sign: (−2/5) × (−5/2) = 1."] }),
      ]),
      B("FM.RADICAUX", "Exercice 2 – Puissances et écriture scientifique (5 points)", "Exercise 2 – Powers and scientific notation (5 marks)",
        "La distance moyenne de la Terre au Soleil est d'environ 150 000 000 km ; la lumière parcourt environ 300 000 km par seconde.",
        "The average Earth–Sun distance is about 150,000,000 km; light travels about 300,000 km per second.", [
        num({ d: 1, points: 1, fr: "1° Calcule C = 10⁵ × 10⁻² / 10⁴ (réponse décimale).", en: "1° Calculate C = 10⁵ × 10⁻² / 10⁴ (decimal answer).", ans: 0.1,
          sFr: ["10⁵ × 10⁻² = 10³.", "10³ / 10⁴ = 10⁻¹ = 0,1."], sEn: ["10⁵ × 10⁻² = 10³.", "10³ / 10⁴ = 10⁻¹ = 0.1."] }),
        mcq({ d: 1, points: 2, fr: "2° L'écriture scientifique de 150 000 000 est :", en: "2° The scientific notation of 150,000,000 is:", c: ["1,5 × 10⁸", "15 × 10⁷", "1,5 × 10⁷", "0,15 × 10⁹"], ok: 0,
          sFr: ["On écrit a × 10ⁿ avec 1 ≤ a < 10 : la virgule se déplace de 8 rangs, d'où 1,5 × 10⁸."], sEn: ["Write a × 10ⁿ with 1 ≤ a < 10: the point moves 8 places, so 1.5 × 10⁸."] }),
        num({ d: 2, points: 2, fr: "3° En combien de secondes la lumière du Soleil atteint-elle la Terre ?", en: "3° In how many seconds does sunlight reach the Earth?", ans: 500,
          sFr: ["Durée = distance / vitesse = 1,5 × 10⁸ / (3 × 10⁵).", "= 0,5 × 10³ = 500 s."], sEn: ["Time = distance / speed = 1.5 × 10⁸ / (3 × 10⁵).", "= 0.5 × 10³ = 500 s."] }),
      ]),
      B("PF.MATH.ARRONDI_4E", "Exercice 3 – Troncature, arrondi et ordre de grandeur (4 points)", "Exercise 3 – Truncation, rounding and estimation (4 marks)",
        "On donne x = 22/7 ≈ 3,142857…", "Let x = 22/7 ≈ 3.142857…", [
        num({ d: 1, points: 1, fr: "1° Donne l'arrondi de x au centième.", en: "1° Round x to the nearest hundredth.", ans: 3.14,
          sFr: ["Le chiffre des millièmes est 2 < 5 : on garde 3,14."], sEn: ["The thousandths digit is 2 < 5: keep 3.14."] }),
        num({ d: 1, points: 1, fr: "2° Donne la troncature de x au millième.", en: "2° Truncate x to the thousandth.", ans: 3.142,
          sFr: ["Tronquer, c'est couper sans arrondir : 3,142."], sEn: ["Truncating means cutting without rounding: 3.142."] }),
        mcq({ d: 2, points: 2, fr: "3° Un ordre de grandeur de 398 × 51 est :", en: "3° An estimate of 398 × 51 is:", c: ["20 000", "2 000", "200 000", "15 000"], ok: 0,
          sFr: ["398 ≈ 400 et 51 ≈ 50.", "400 × 50 = 20 000."], sEn: ["398 ≈ 400 and 51 ≈ 50.", "400 × 50 = 20,000."] }),
      ]),
    ]),
    partB(6, [
      B("FM.SITUATION_BEPC", "Situation – Le compte de Paul (6 points)", "Situation – Paul's account (6 marks)",
        "Paul, élève à Bafoussam, a un compte de mobile money à découvert de 2 300 FCFA (solde −2 300). Dans le mois : dépôt de 15 000 FCFA, retrait de 8 500 FCFA, frais de 1 200 FCFA, puis dépôt de 6 000 FCFA.",
        "Paul, a pupil in Bafoussam, has a mobile-money account overdrawn by 2,300 FCFA (balance −2,300). During the month: deposit of 15,000 FCFA, withdrawal of 8,500 FCFA, fees of 1,200 FCFA, then a deposit of 6,000 FCFA.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule le solde du compte à la fin du mois, en FCFA.", en: "Task 1: calculate the balance at the end of the month, in FCFA.", ans: 9000,
          sFr: ["Solde = −2 300 + 15 000 − 8 500 − 1 200 + 6 000.", "= 9 000 FCFA."], sEn: ["Balance = −2,300 + 15,000 − 8,500 − 1,200 + 6,000.", "= 9,000 FCFA."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : avec un solde de 9 000 FCFA, Paul dépense 2/5 du solde en fournitures, puis 1/4 du reste en transport. Combien lui reste-t-il, en FCFA ?",
          en: "Task 2: with a balance of 9,000 FCFA, Paul spends 2/5 of it on school supplies, then 1/4 of the rest on transport. How much is left, in FCFA?", ans: 4050,
          sFr: ["Fournitures : 2/5 × 9 000 = 3 600 ; reste 5 400.", "Transport : 1/4 × 5 400 = 1 350 ; il reste 5 400 − 1 350 = 4 050 FCFA."],
          sEn: ["Supplies: 2/5 × 9,000 = 3,600; 5,400 left.", "Transport: 1/4 × 5,400 = 1,350; 5,400 − 1,350 = 4,050 FCFA left."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "MATH", 2, 90, [
    partA(14, [
      B("MATH.CALC_LITT", "Exercice 1 – Développer et factoriser (5 points)", "Exercise 1 – Expanding and factorising (5 marks)",
        "On donne E = (2x − 3)² − (x + 1)(2x − 3).", "Let E = (2x − 3)² − (x + 1)(2x − 3).", [
        mcq({ d: 1, points: 2, fr: "1° Le développement de (2x − 3)² est :", en: "1° The expansion of (2x − 3)² is:", c: ["4x² − 12x + 9", "4x² − 9", "4x² + 12x + 9", "2x² − 12x + 9"], ok: 0,
          sFr: ["(a − b)² = a² − 2ab + b² avec a = 2x et b = 3.", "4x² − 12x + 9."], sEn: ["(a − b)² = a² − 2ab + b² with a = 2x and b = 3.", "4x² − 12x + 9."] }),
        num({ d: 2, points: 2, fr: "2° Calcule E pour x = 2.", en: "2° Calculate E for x = 2.", ans: -2,
          sFr: ["2x − 3 = 1 et x + 1 = 3.", "E = 1² − 3 × 1 = −2."], sEn: ["2x − 3 = 1 and x + 1 = 3.", "E = 1² − 3 × 1 = −2."] }),
        mcq({ d: 2, points: 1, fr: "3° Une factorisation de E est :", en: "3° A factorisation of E is:", c: ["(2x − 3)(x − 4)", "(2x − 3)(x + 4)", "(2x − 3)(3x − 2)", "(x − 4)²"], ok: 0,
          sFr: ["Facteur commun (2x − 3) : E = (2x − 3)[(2x − 3) − (x + 1)].", "= (2x − 3)(x − 4)."], sEn: ["Common factor (2x − 3): E = (2x − 3)[(2x − 3) − (x + 1)].", "= (2x − 3)(x − 4)."] }),
      ]),
      B("MATH.CALC_LITT", "Exercice 2 – Identités remarquables (5 points)", "Exercise 2 – Special products (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Calcule 101² en utilisant (a + b)².", en: "1° Calculate 101² using (a + b)².", ans: 10201,
          sFr: ["101² = (100 + 1)² = 10 000 + 200 + 1.", "= 10 201."], sEn: ["101² = (100 + 1)² = 10,000 + 200 + 1.", "= 10,201."] }),
        num({ d: 2, points: 2, fr: "2° Calcule 49 × 51 en utilisant (a − b)(a + b).", en: "2° Calculate 49 × 51 using (a − b)(a + b).", ans: 2499,
          sFr: ["49 × 51 = (50 − 1)(50 + 1) = 50² − 1².", "= 2 500 − 1 = 2 499."], sEn: ["49 × 51 = (50 − 1)(50 + 1) = 50² − 1².", "= 2,500 − 1 = 2,499."] }),
        tf({ d: 1, points: 1, fr: "3° Pour tous nombres a et b, (a − b)² = a² − b².", en: "3° For all numbers a and b, (a − b)² = a² − b².", ok: false,
          sFr: ["Faux : (a − b)² = a² − 2ab + b² ; contre-exemple a = 3, b = 1 : 4 ≠ 8."], sEn: ["False: (a − b)² = a² − 2ab + b²; counter-example a = 3, b = 1: 4 ≠ 8."] }),
      ]),
      B("MATH.CALC_LITT", "Exercice 3 – Expressions numériques (4 points)", "Exercise 3 – Evaluating expressions (4 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Calcule 3x² − 5x + 2 pour x = −1.", en: "1° Calculate 3x² − 5x + 2 for x = −1.", ans: 10,
          sFr: ["3 × (−1)² = 3 et −5 × (−1) = 5.", "3 + 5 + 2 = 10."], sEn: ["3 × (−1)² = 3 and −5 × (−1) = 5.", "3 + 5 + 2 = 10."] }),
        mcq({ d: 2, points: 2, fr: "2° Une factorisation de 9x² − 16 est :", en: "2° A factorisation of 9x² − 16 is:", c: ["(3x − 4)(3x + 4)", "(3x − 4)²", "(9x − 4)(x + 4)", "(3x − 16)(3x + 1)"], ok: 0,
          sFr: ["9x² − 16 = (3x)² − 4², forme a² − b².", "= (3x − 4)(3x + 4)."], sEn: ["9x² − 16 = (3x)² − 4², form a² − b².", "= (3x − 4)(3x + 4)."] }),
      ]),
    ]),
    partB(6, [
      B("MATH.CALC_LITT", "Situation – Deux champs à Mbalmayo (6 points)", "Situation – Two fields in Mbalmayo (6 marks)",
        "Un cultivateur possède un champ rectangulaire de longueur x + 5 et de largeur x + 2, et un champ carré de côté x + 3 (en mètres).",
        "A farmer owns a rectangular field of length x + 5 and width x + 2, and a square field of side x + 3 (in metres).", [
        num({ d: 1, points: 3, fr: "Tâche 1 : pour x = 10, calcule l'aire du champ rectangulaire, en m².", en: "Task 1: for x = 10, calculate the area of the rectangular field, in m².", ans: 180,
          sFr: ["Longueur 15 m, largeur 12 m.", "Aire = 15 × 12 = 180 m²."], sEn: ["Length 15 m, width 12 m.", "Area = 15 × 12 = 180 m²."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : pour x = 10, de combien de m² l'aire du rectangle dépasse-t-elle celle du carré ?", en: "Task 2: for x = 10, by how many m² does the rectangle's area exceed the square's?", ans: 11,
          sFr: ["(x + 5)(x + 2) − (x + 3)² = x² + 7x + 10 − (x² + 6x + 9) = x + 1.", "Pour x = 10 : 11 m²."], sEn: ["(x + 5)(x + 2) − (x + 3)² = x² + 7x + 10 − (x² + 6x + 9) = x + 1.", "For x = 10: 11 m²."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "MATH", 3, 90, [
    partA(14, [
      B("MATH.EQUATIONS", "Exercice 1 – Équations et inéquations (5 points)", "Exercise 1 – Equations and inequalities (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Résous 3x − 7 = 2x + 5.", en: "1° Solve 3x − 7 = 2x + 5.", ans: 12,
          sFr: ["3x − 2x = 5 + 7.", "x = 12."], sEn: ["3x − 2x = 5 + 7.", "x = 12."] }),
        num({ d: 2, points: 2, fr: "2° Résous 5(x − 2) = 3x + 4.", en: "2° Solve 5(x − 2) = 3x + 4.", ans: 7,
          sFr: ["5x − 10 = 3x + 4, donc 2x = 14.", "x = 7."], sEn: ["5x − 10 = 3x + 4, so 2x = 14.", "x = 7."] }),
        mcq({ d: 1, points: 1, fr: "3° Les solutions de 2x + 1 > 7 sont :", en: "3° The solutions of 2x + 1 > 7 are:", c: ["x > 3", "x < 3", "x > 4", "x ≥ 3"], ok: 0,
          sFr: ["2x > 6, puis on divise par 2 > 0 : x > 3."], sEn: ["2x > 6, then divide by 2 > 0: x > 3."] }),
      ]),
      B("FM.A_POURCENT", "Exercice 2 – Proportionnalité (4 points)", "Exercise 2 – Proportionality (4 marks)",
        "Au marché, 3 kg de riz coûtent 1 950 FCFA ; le prix est proportionnel à la masse.", "At the market, 3 kg of rice cost 1,950 FCFA; the price is proportional to the mass.", [
        num({ d: 1, points: 2, fr: "1° Quel est le prix de 5 kg de riz, en FCFA ?", en: "1° What is the price of 5 kg of rice, in FCFA?", ans: 3250,
          sFr: ["Prix d'un kilogramme : 1 950 / 3 = 650 FCFA.", "5 × 650 = 3 250 FCFA."], sEn: ["Price per kilogram: 1,950 / 3 = 650 FCFA.", "5 × 650 = 3,250 FCFA."] }),
        tf({ d: 1, points: 2, fr: "2° Au même tarif, 8 kg coûtent 5 200 FCFA.", en: "2° At the same rate, 8 kg cost 5,200 FCFA.", ok: true,
          sFr: ["8 × 650 = 5 200 FCFA : c'est vrai."], sEn: ["8 × 650 = 5,200 FCFA: true."] }),
      ]),
      B("FM.A_POURCENT", "Exercice 3 – Pourcentages (5 points)", "Exercise 3 – Percentages (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Une chemise coûte 8 000 FCFA. Quel est son prix après une remise de 15 %, en FCFA ?", en: "1° A shirt costs 8,000 FCFA. What is its price after a 15% discount, in FCFA?", ans: 6800,
          sFr: ["Remise : 8 000 × 0,15 = 1 200.", "8 000 − 1 200 = 6 800 FCFA."], sEn: ["Discount: 8,000 × 0.15 = 1,200.", "8,000 − 1,200 = 6,800 FCFA."] }),
        num({ d: 2, points: 2, fr: "2° Un ticket passe de 2 500 à 3 000 FCFA. Quel est le pourcentage de hausse (en %) ?", en: "2° A ticket goes from 2,500 to 3,000 FCFA. What is the percentage increase (in %)?", ans: 20,
          sFr: ["Hausse : 500 FCFA.", "500 / 2 500 = 0,20, soit 20 %."], sEn: ["Increase: 500 FCFA.", "500 / 2,500 = 0.20, i.e. 20%."] }),
        mcq({ d: 2, points: 1, fr: "3° Une hausse de 10 % suivie d'une baisse de 10 % donne :", en: "3° A 10% rise followed by a 10% fall gives:", c: [t("une baisse de 1 %", "a 1% fall"), t("aucun changement", "no change"), t("une hausse de 1 %", "a 1% rise"), t("une baisse de 10 %", "a 10% fall")], ok: 0,
          sFr: ["Coefficient global : 1,10 × 0,90 = 0,99.", "0,99 correspond à une baisse de 1 %."], sEn: ["Overall multiplier: 1.10 × 0.90 = 0.99.", "0.99 means a 1% fall."] }),
      ]),
    ]),
    partB(6, [
      B("MATH.EQUATIONS", "Situation – Le moto-taxi d'Ana (6 points)", "Situation – Ana's motorbike taxi (6 marks)",
        "Pour aller au lycée, Ana peut payer 250 FCFA par course ou prendre un forfait mensuel de 12 000 FCFA.",
        "To go to school, Ana can pay 250 FCFA per ride or take a monthly package of 12,000 FCFA.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : pour combien de courses dans le mois les deux formules coûtent-elles le même prix ?", en: "Task 1: for how many rides in the month do both options cost the same?", ans: 48,
          sFr: ["On résout 250n = 12 000.", "n = 48 courses."], sEn: ["Solve 250n = 12,000.", "n = 48 rides."] }),
        essay({ d: 2, fr: "Tâche 2 : Ana fait 2 courses par jour de classe et le mois compte 22 jours de classe. Quelle formule lui conseilles-tu ? Justifie par des calculs.",
          en: "Task 2: Ana takes 2 rides per school day and the month has 22 school days. Which option do you advise? Justify with calculations.", rubric: grid(1, 1, 1),
          sFr: ["Nombre de courses : 2 × 22 = 44.", "Prix à la course : 44 × 250 = 11 000 FCFA < 12 000 FCFA : la formule à la course est plus avantageuse (1 000 FCFA d'économie)."],
          sEn: ["Number of rides: 2 × 22 = 44.", "Per-ride price: 44 × 250 = 11,000 FCFA < 12,000 FCFA: paying per ride is cheaper (1,000 FCFA saved)."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "MATH", 4, 90, [
    partA(14, [
      B("MATH.STATS", "Exercice 1 – Statistiques (6 points)", "Exercise 1 – Statistics (6 marks)",
        "Notes d'une interrogation de 20 élèves : 8 (3 élèves), 10 (5), 12 (6), 14 (4), 16 (2). Le diagramme en bâtons ci-dessous représente cette série.",
        "Test marks of 20 pupils: 8 (3 pupils), 10 (5), 12 (6), 14 (4), 16 (2). The bar chart below shows this series.", [
        num({ d: 2, points: 2, fr: "1° Calcule la moyenne de la classe.", en: "1° Calculate the class mean.", ans: 11.7,
          sFr: ["Somme : 24 + 50 + 72 + 56 + 32 = 234.", "Moyenne = 234 / 20 = 11,7."], sEn: ["Sum: 24 + 50 + 72 + 56 + 32 = 234.", "Mean = 234 / 20 = 11.7."] }),
        mcq({ d: 1, points: 1, fr: "2° Le mode de la série est :", en: "2° The mode of the series is:", c: ["12", "10", "16", "11,7"], ok: 0,
          sFr: ["La note la plus fréquente est 12 (6 élèves)."], sEn: ["The most frequent mark is 12 (6 pupils)."] }),
        num({ d: 1, points: 2, fr: "3° Quel pourcentage d'élèves a au moins 12 (en %) ?", en: "3° What percentage of pupils scored at least 12 (in %)?", ans: 60,
          sFr: ["6 + 4 + 2 = 12 élèves.", "12 / 20 = 0,60, soit 60 %."], sEn: ["6 + 4 + 2 = 12 pupils.", "12 / 20 = 0.60, i.e. 60%."] }),
        num({ d: 2, points: 1, fr: "4° Donne la médiane de la série.", en: "4° Give the median of the series.", ans: 12,
          sFr: ["Effectifs cumulés : 3, 8, 14 ; les 10e et 11e notes valent 12.", "Médiane = 12."], sEn: ["Cumulative frequencies: 3, 8, 14; the 10th and 11th marks are 12.", "Median = 12."] }),
      ], { svg: FIG_NOTES_4E, altFr: "Diagramme en bâtons des notes : 8 pour 3 élèves, 10 pour 5, 12 pour 6, 14 pour 4 et 16 pour 2.", altEn: "Bar chart of the marks: 8 for 3 pupils, 10 for 5, 12 for 6, 14 for 4 and 16 for 2." }),
      B("FM.ARITH_PGCD", "Exercice 2 – Arithmétique (5 points)", "Exercise 2 – Number theory (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La décomposition de 360 en facteurs premiers est :", en: "1° The prime factorisation of 360 is:", c: ["2³ × 3² × 5", "2² × 3² × 10", "2³ × 45", "6² × 10"], ok: 0,
          sFr: ["360 = 8 × 45 = 2³ × 3² × 5 ; seuls des nombres premiers apparaissent."], sEn: ["360 = 8 × 45 = 2³ × 3² × 5; only primes appear."] }),
        num({ d: 2, points: 2, fr: "2° Calcule PGCD(84 ; 126).", en: "2° Calculate GCD(84, 126).", ans: 42,
          sFr: ["84 = 2² × 3 × 7 et 126 = 2 × 3² × 7.", "PGCD = 2 × 3 × 7 = 42."], sEn: ["84 = 2² × 3 × 7 and 126 = 2 × 3² × 7.", "GCD = 2 × 3 × 7 = 42."] }),
        num({ d: 2, points: 2, fr: "3° Calcule PPCM(12 ; 18).", en: "3° Calculate LCM(12, 18).", ans: 36,
          sFr: ["12 = 2² × 3 et 18 = 2 × 3².", "PPCM = 2² × 3² = 36."], sEn: ["12 = 2² × 3 and 18 = 2 × 3².", "LCM = 2² × 3² = 36."] }),
      ]),
      B("MATH.EQUATIONS", "Exercice 3 – Équations (3 points)", "Exercise 3 – Equations (3 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Résous 4(x + 1) = 2x + 10.", en: "1° Solve 4(x + 1) = 2x + 10.", ans: 3,
          sFr: ["4x + 4 = 2x + 10, donc 2x = 6.", "x = 3."], sEn: ["4x + 4 = 2x + 10, so 2x = 6.", "x = 3."] }),
        tf({ d: 1, points: 1, fr: "2° −3 est une solution de x² = 9.", en: "2° −3 is a solution of x² = 9.", ok: true,
          sFr: ["(−3)² = 9 : vrai."], sEn: ["(−3)² = 9: true."] }),
      ]),
    ]),
    partB(6, [
      B("FM.ARITH_PGCD", "Situation – Les paniers de fruits (6 points)", "Situation – Fruit baskets (6 marks)",
        "Une commerçante de Bafoussam a 90 mangues et 120 avocats. Elle veut faire le plus grand nombre de paniers identiques en utilisant tous les fruits.",
        "A trader in Bafoussam has 90 mangoes and 120 avocados. She wants to make as many identical baskets as possible using all the fruit.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : combien de paniers peut-elle faire au maximum ?", en: "Task 1: what is the largest number of baskets she can make?", ans: 30,
          sFr: ["Le nombre de paniers divise 90 et 120 : on cherche PGCD(90 ; 120).", "90 = 2 × 3² × 5, 120 = 2³ × 3 × 5 : PGCD = 30."], sEn: ["The number of baskets divides 90 and 120: find GCD(90, 120).", "90 = 2 × 3² × 5, 120 = 2³ × 3 × 5: GCD = 30."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : avec 30 paniers vendus 700 FCFA chacun, quelle est la recette, en FCFA ?", en: "Task 2: with 30 baskets sold at 700 FCFA each, what is the income, in FCFA?", ans: 21000,
          sFr: ["Chaque panier contient 3 mangues et 4 avocats.", "Recette : 30 × 700 = 21 000 FCFA."], sEn: ["Each basket holds 3 mangoes and 4 avocados.", "Income: 30 × 700 = 21,000 FCFA."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "MATH", 5, 90, [
    partA(14, [
      B("MATH.PYTHAGORE", "Exercice 1 – Théorème de Pythagore (6 points)", "Exercise 1 – Pythagoras' theorem (6 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° ABC est rectangle en A avec AB = 6 cm et AC = 8 cm. Calcule BC, en cm.", en: "1° ABC is right-angled at A with AB = 6 cm and AC = 8 cm. Calculate BC, in cm.", ans: 10,
          sFr: ["BC² = AB² + AC² = 36 + 64 = 100.", "BC = 10 cm."], sEn: ["BC² = AB² + AC² = 36 + 64 = 100.", "BC = 10 cm."] }),
        tf({ d: 2, points: 2, fr: "2° Le triangle DEF avec DE = 5 cm, DF = 12 cm et EF = 13 cm est rectangle en D.", en: "2° Triangle DEF with DE = 5 cm, DF = 12 cm and EF = 13 cm is right-angled at D.", ok: true,
          sFr: ["Le plus grand côté est EF : EF² = 169 et DE² + DF² = 25 + 144 = 169.", "D'après la réciproque de Pythagore, DEF est rectangle en D."], sEn: ["The longest side is EF: EF² = 169 and DE² + DF² = 25 + 144 = 169.", "By the converse of Pythagoras, DEF is right-angled at D."] }),
        num({ d: 2, points: 2, fr: "3° Une échelle de 5 m est posée contre un mur vertical, son pied à 1,4 m du mur. À quelle hauteur touche-t-elle le mur, en m ?",
          en: "3° A 5 m ladder leans against a vertical wall, its foot 1.4 m from the wall. At what height does it touch the wall, in m?", ans: 4.8,
          sFr: ["h² = 5² − 1,4² = 25 − 1,96 = 23,04.", "h = 4,8 m."], sEn: ["h² = 5² − 1.4² = 25 − 1.96 = 23.04.", "h = 4.8 m."] }),
      ]),
      B("FM.TRIANGLE_4E", "Exercice 2 – Droites remarquables (5 points)", "Exercise 2 – Special lines of a triangle (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Le point de concours des médiatrices d'un triangle est :", en: "1° The meeting point of the perpendicular bisectors of a triangle is:",
          c: [t("le centre du cercle circonscrit", "the centre of the circumscribed circle"), t("l'orthocentre", "the orthocentre"), t("le centre de gravité", "the centroid"), t("le centre du cercle inscrit", "the centre of the inscribed circle")], ok: 0,
          sFr: ["Il est équidistant des trois sommets : c'est le centre du cercle circonscrit."], sEn: ["It is equidistant from the three vertices: the circumcentre."] }),
        mcq({ d: 1, points: 1, fr: "2° Le point de concours des hauteurs d'un triangle s'appelle :", en: "2° The meeting point of the altitudes of a triangle is called:",
          c: [t("l'orthocentre", "the orthocentre"), t("le centre de gravité", "the centroid"), t("le milieu", "the midpoint"), t("le centre du cercle inscrit", "the incentre")], ok: 0,
          sFr: ["Par définition, les hauteurs se coupent en l'orthocentre."], sEn: ["By definition the altitudes meet at the orthocentre."] }),
        tf({ d: 2, points: 1, fr: "3° Le centre de gravité est situé aux 2/3 de chaque médiane à partir du sommet.", en: "3° The centroid lies 2/3 of the way along each median from the vertex.", ok: true,
          sFr: ["Propriété du cours : vrai."], sEn: ["Course property: true."] }),
        num({ d: 1, points: 2, fr: "4° Dans le triangle MNP, I et J sont les milieux de [MN] et [MP], et NP = 9 cm. Calcule IJ, en cm.", en: "4° In triangle MNP, I and J are the midpoints of [MN] and [MP], and NP = 9 cm. Calculate IJ, in cm.", ans: 4.5,
          sFr: ["Théorème de la droite des milieux : IJ = NP / 2.", "IJ = 4,5 cm."], sEn: ["Midpoint theorem: IJ = NP / 2.", "IJ = 4.5 cm."] }),
      ]),
      B("FM.TRIANGLE_4E", "Exercice 3 – Droite des milieux (3 points)", "Exercise 3 – Midpoint theorem (3 marks)",
        "Dans le triangle ABC, I est le milieu de [AB] ; la parallèle à (BC) passant par I coupe [AC] en J. On donne AC = 7 cm (voir la figure ci-dessous).",
        "In triangle ABC, I is the midpoint of [AB]; the line through I parallel to (BC) meets [AC] at J. AC = 7 cm (see the figure below).", [
        num({ d: 1, points: 2, fr: "1° Calcule AJ, en cm.", en: "1° Calculate AJ, in cm.", ans: 3.5,
          sFr: ["La droite passant par le milieu d'un côté, parallèle à un 2e côté, coupe le 3e en son milieu : J est le milieu de [AC].", "AJ = 7 / 2 = 3,5 cm."],
          sEn: ["The line through the midpoint of one side parallel to a second side cuts the third at its midpoint: J is the midpoint of [AC].", "AJ = 7 / 2 = 3.5 cm."] }),
        tf({ d: 1, points: 1, fr: "2° IJ = BC / 2.", en: "2° IJ = BC / 2.", ok: true,
          sFr: ["I et J sont les milieux de [AB] et [AC] : IJ = BC / 2."], sEn: ["I and J are midpoints of [AB] and [AC]: IJ = BC / 2."] }),
      ], { svg: FIG_MILIEUX, altFr: "Triangle ABC avec AC = 7 cm ; I est le milieu de [AB], J le point de [AC] tel que (IJ), en vert, soit parallèle à (BC).", altEn: "Triangle ABC with AC = 7 cm; I is the midpoint of [AB], J the point of [AC] such that (IJ), in green, is parallel to (BC)." }),
    ]),
    partB(6, [
      B("MATH.PYTHAGORE", "Situation – Le mât d'antenne (6 points)", "Situation – The antenna mast (6 marks)",
        "À Garoua, une famille fixe un mât vertical de 8 m avec 3 câbles tendus du sommet du mât jusqu'au sol, chacun ancré à 6 m du pied du mât. Le câble coûte 450 FCFA le mètre. Le schéma ci-dessous montre le mât et l'un des câbles.",
        "In Garoua, a family fixes an 8 m vertical mast with 3 cables stretched from the top of the mast to the ground, each anchored 6 m from its foot. The cable costs 450 FCFA per metre. The diagram below shows the mast and one of the cables.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule la longueur d'un câble, en m.", en: "Task 1: calculate the length of one cable, in m.", ans: 10,
          sFr: ["Le mât, le sol et le câble forment un triangle rectangle au pied du mât.", "L² = 8² + 6² = 100, L = 10 m."], sEn: ["Mast, ground and cable form a right triangle at the foot of the mast.", "L² = 8² + 6² = 100, L = 10 m."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : les câbles mesurant 10 m chacun, quel est le coût des 3 câbles, en FCFA ?", en: "Task 2: each cable being 10 m long, what do the 3 cables cost, in FCFA?", ans: 13500,
          sFr: ["Longueur totale : 3 × 10 = 30 m.", "Coût : 30 × 450 = 13 500 FCFA."], sEn: ["Total length: 3 × 10 = 30 m.", "Cost: 30 × 450 = 13,500 FCFA."] }),
      ], { svg: FIG_MAT, altFr: "Mât vertical de 8 m perpendiculaire au sol ; un câble, en vert, va du sommet du mât à un point du sol situé à 6 m de son pied.", altEn: "Vertical 8 m mast perpendicular to the ground; a cable, in green, runs from the top of the mast to a point on the ground 6 m from its foot." }),
    ]),
  ]),
  seq("CL_4E", "MATH", 6, 90, [
    partA(14, [
      B("PF.MATH.REPERAGE_4E", "Exercice 1 – Repérage et distances (5 points)", "Exercise 1 – Coordinates and distances (5 marks)",
        "Dans un repère orthonormé, on donne A(1 ; 2) et B(4 ; 6), placés sur la figure ci-dessous.", "In an orthonormal frame, A(1, 2) and B(4, 6), plotted in the figure below.", [
        num({ d: 1, points: 2, fr: "1° Calcule la distance AB.", en: "1° Calculate the distance AB.", ans: 5,
          sFr: ["AB² = (4 − 1)² + (6 − 2)² = 9 + 16 = 25.", "AB = 5."], sEn: ["AB² = (4 − 1)² + (6 − 2)² = 9 + 16 = 25.", "AB = 5."] }),
        num({ d: 1, points: 1, fr: "2° Donne l'abscisse du milieu I de [AB].", en: "2° Give the x-coordinate of the midpoint I of [AB].", ans: 2.5,
          sFr: ["x_I = (1 + 4) / 2 = 2,5."], sEn: ["x_I = (1 + 4) / 2 = 2.5."] }),
        tf({ d: 2, points: 2, fr: "3° Le point C(−2 ; −2) est sur le cercle de centre A et de rayon 5.", en: "3° The point C(−2, −2) lies on the circle with centre A and radius 5.", ok: true,
          sFr: ["AC² = (−3)² + (−4)² = 25, donc AC = 5 : vrai."], sEn: ["AC² = (−3)² + (−4)² = 25, so AC = 5: true."] }),
      ], { svg: FIG_REPERE_4E, altFr: "Repère orthonormé gradué de −3 à 5 en abscisse et de −3 à 7 en ordonnée, avec les points A(1 ; 2) et B(4 ; 6) reliés par un segment vert.", altEn: "Orthonormal axes from −3 to 5 on the x-axis and −3 to 7 on the y-axis, with points A(1; 2) and B(4; 6) joined by a green segment." }),
      B("PF.MATH.TRANSLATION_4E", "Exercice 2 – Translations et vecteurs (4 points)", "Exercise 2 – Translations and vectors (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° D'après la relation de Chasles, AB→ + BC→ =", en: "1° By Chasles' relation, AB→ + BC→ =", c: ["AC→", "CA→", "BA→", "0→"], ok: 0,
          sFr: ["On enchaîne les vecteurs : AB→ + BC→ = AC→."], sEn: ["Chain the vectors: AB→ + BC→ = AC→."] }),
        num({ d: 2, points: 2, fr: "2° M(2 ; −1) a pour image M' par la translation de vecteur u→(3 ; 4). Donne l'ordonnée de M'.", en: "2° M(2, −1) is mapped to M' by the translation of vector u→(3, 4). Give the y-coordinate of M'.", ans: 3,
          sFr: ["M' = (2 + 3 ; −1 + 4).", "L'ordonnée est 3."], sEn: ["M' = (2 + 3, −1 + 4).", "The y-coordinate is 3."] }),
        tf({ d: 1, points: 1, fr: "3° Une translation conserve les longueurs.", en: "3° A translation preserves lengths.", ok: true,
          sFr: ["Une translation fait glisser la figure sans la déformer : vrai."], sEn: ["A translation slides the figure without distorting it: true."] }),
      ]),
      B("FM.PYRAMIDE_CONE", "Exercice 3 – Pyramide et cône (5 points)", "Exercise 3 – Pyramid and cone (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Une pyramide a une base carrée de 6 cm de côté et une hauteur de 5 cm. Calcule son volume, en cm³.", en: "1° A pyramid has a square base of side 6 cm and height 5 cm. Calculate its volume, in cm³.", ans: 60,
          sFr: ["V = aire de la base × hauteur / 3.", "V = 36 × 5 / 3 = 60 cm³."], sEn: ["V = base area × height / 3.", "V = 36 × 5 / 3 = 60 cm³."] }),
        num({ d: 1, points: 1, fr: "2° Un cône a un rayon de base de 3 cm et une hauteur de 4 cm. Calcule sa génératrice, en cm.", en: "2° A cone has base radius 3 cm and height 4 cm. Calculate its slant height, in cm.", ans: 5,
          sFr: ["g² = 3² + 4² = 25.", "g = 5 cm."], sEn: ["g² = 3² + 4² = 25.", "g = 5 cm."] }),
        num({ d: 2, points: 2, fr: "3° Calcule le volume de ce cône, en cm³, arrondi au centième.", en: "3° Calculate the volume of this cone, in cm³, to the nearest hundredth.", ans: 37.7, tol: 0.002,
          sFr: ["V = π × r² × h / 3 = π × 9 × 4 / 3 = 12π.", "V ≈ 37,70 cm³."], sEn: ["V = π × r² × h / 3 = π × 9 × 4 / 3 = 12π.", "V ≈ 37.70 cm³."] }),
      ]),
    ]),
    partB(6, [
      B("FM.PYRAMIDE_CONE", "Situation – Le tas de sable (6 points)", "Situation – The heap of sand (6 marks)",
        "Sur un chantier à Ngaoundéré, un tas de sable a la forme d'un cône de rayon 2 m et de hauteur 1,5 m. Un camion transporte 3 m³ par voyage. Sur la figure ci-dessous, r est le rayon et h la hauteur du tas.",
        "On a building site in Ngaoundéré, a heap of sand is a cone of radius 2 m and height 1.5 m. A lorry carries 3 m³ per trip. In the figure below, r is the radius and h the height of the heap.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule le volume du tas, en m³, arrondi au centième.", en: "Task 1: calculate the volume of the heap, in m³, to the nearest hundredth.", ans: 6.28, tol: 0.002,
          sFr: ["V = π × 2² × 1,5 / 3 = 2π.", "V ≈ 6,28 m³."], sEn: ["V = π × 2² × 1.5 / 3 = 2π.", "V ≈ 6.28 m³."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : le volume étant d'environ 6,28 m³, combien de voyages faut-il au minimum pour tout transporter ?", en: "Task 2: the volume being about 6.28 m³, what is the minimum number of trips to carry it all?", ans: 3,
          sFr: ["6,28 / 3 ≈ 2,09 : deux voyages ne suffisent pas.", "Il faut 3 voyages."], sEn: ["6.28 / 3 ≈ 2.09: two trips are not enough.", "3 trips are needed."] }),
      ], { svg: FIG_SABLE, altFr: "Tas de sable en forme de cône de sommet S ; le rayon de la base est r = 2 m et la hauteur h = 1,5 m.", altEn: "Heap of sand shaped like a cone with apex S; the base radius is r = 2 m and the height h = 1.5 m." }),
    ]),
  ]),
];

// ─── 4e : physique-chimie-technologie (20 points, 1 h) ──────────────────────────────────────────────────────────
const PHY_4E: PaperSeed[] = [
  seq("CL_4E", "PHY", 1, 60, [
    partA(12, [
      B("FX.CHI.ETATS_4E", "Exercice 1 – Propriétés caractéristiques de la matière (6 points)", "Exercise 1 – Characteristic properties of matter (6 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Sous la pression atmosphérique normale, la glace pure fond à :", en: "1° At normal atmospheric pressure, pure ice melts at:", c: ["0 °C", "100 °C", "−10 °C", "4 °C"], ok: 0,
          sFr: ["La température de fusion de l'eau pure est 0 °C : c'est une propriété caractéristique."], sEn: ["The melting point of pure water is 0 °C: a characteristic property."] }),
        tf({ d: 1, points: 1, fr: "2° Le cuivre est un bon conducteur du courant électrique.", en: "2° Copper is a good conductor of electric current.", ok: true,
          sFr: ["Le cuivre sert à fabriquer les fils électriques : vrai."], sEn: ["Copper is used to make electric wires: true."] }),
        num({ d: 2, points: 2, fr: "3° Un bloc de 54 g occupe 20 cm³. Calcule sa masse volumique, en g/cm³.", en: "3° A 54 g block occupies 20 cm³. Calculate its density, in g/cm³.", ans: 2.7,
          sFr: ["ρ = m / V = 54 / 20.", "ρ = 2,7 g/cm³ (c'est la valeur de l'aluminium)."], sEn: ["ρ = m / V = 54 / 20.", "ρ = 2.7 g/cm³ (the value for aluminium)."] }),
        mcq({ d: 1, points: 2, fr: "4° Lequel de ces métaux est attiré par un aimant ?", en: "4° Which of these metals is attracted by a magnet?", c: [t("le fer", "iron"), t("le cuivre", "copper"), t("l'aluminium", "aluminium"), t("l'or", "gold")], ok: 0,
          sFr: ["Le fer (avec le nickel et le cobalt) est attiré par un aimant ; le cuivre, l'aluminium et l'or ne le sont pas."], sEn: ["Iron (with nickel and cobalt) is attracted by a magnet; copper, aluminium and gold are not."] }),
      ]),
      B("PF.PHY.AIMANTS_4E", "Exercice 2 – Aimants et champ magnétique (6 points)", "Exercise 2 – Magnets and magnetic field (6 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° On approche le pôle nord d'un aimant du pôle nord d'un autre aimant. Les aimants :", en: "1° The north pole of one magnet is brought near the north pole of another. The magnets:",
          c: [t("se repoussent", "repel"), t("s'attirent", "attract"), t("restent sans action", "do not interact"), t("se démagnétisent", "lose their magnetism")], ok: 0,
          sFr: ["Deux pôles de même nom se repoussent."], sEn: ["Like poles repel."] }),
        mcq({ d: 1, points: 2, fr: "2° Le pôle nord de l'aiguille d'une boussole indique :", en: "2° The north pole of a compass needle points to:",
          c: [t("le nord géographique (à peu près)", "geographic north (approximately)"), t("le sud géographique", "geographic south"), t("l'est", "the east"), t("le Soleil", "the Sun")], ok: 0,
          sFr: ["L'aiguille s'oriente dans le champ magnétique terrestre ; son pôle nord se dirige vers le nord géographique, à la déclinaison près."], sEn: ["The needle aligns with the Earth's magnetic field; its north pole points to geographic north, up to the declination."] }),
        tf({ d: 2, points: 2, fr: "3° Un électroaimant à noyau de fer doux perd l'essentiel de son aimantation quand on coupe le courant.", en: "3° An electromagnet with a soft-iron core loses most of its magnetism when the current is switched off.", ok: true,
          sFr: ["L'aimantation est créée par le courant ; le fer doux ne la garde pas : vrai."], sEn: ["The magnetism is created by the current; soft iron does not keep it: true."] }),
      ]),
    ]),
    partB(8, [
      B("PF.PHY.AIMANTS_4E", "Situation – Le tri des métaux de récupération (8 points)", "Situation – Sorting scrap metal (8 marks)",
        "Un récupérateur du marché Mokolo à Yaoundé reçoit un mélange de déchets de fer, d'aluminium et de cuivre. Il veut les trier pour les revendre séparément.",
        "A scrap collector at Mokolo market in Yaoundé receives a mixture of iron, aluminium and copper waste. He wants to sort them to sell them separately.", [
        essay({ d: 2, fr: "Tâche 1 : propose-lui une méthode pour séparer le fer des autres métaux. Explique sur quelle propriété elle repose.",
          en: "Task 1: suggest a method to separate the iron from the other metals. Explain which property it relies on.", rubric: grid(2, 1, 1),
          sFr: ["Passer un aimant puissant (ou un électroaimant) au-dessus du mélange : seuls les morceaux de fer sont attirés.", "La méthode repose sur le magnétisme, propriété caractéristique du fer que n'ont ni l'aluminium ni le cuivre."],
          sEn: ["Pass a strong magnet (or an electromagnet) over the mixture: only the iron pieces are attracted.", "The method relies on magnetism, a property of iron that aluminium and copper lack."] }),
        num({ d: 2, points: 4, fr: "Tâche 2 : un morceau non magnétique a une masse de 81 g et un volume de 30 cm³. Calcule sa masse volumique, en g/cm³ (aluminium : 2,7 ; cuivre : 8,9).",
          en: "Task 2: a non-magnetic piece has a mass of 81 g and a volume of 30 cm³. Calculate its density, in g/cm³ (aluminium: 2.7; copper: 8.9).", ans: 2.7,
          sFr: ["ρ = 81 / 30 = 2,7 g/cm³.", "La valeur correspond à l'aluminium."], sEn: ["ρ = 81 / 30 = 2.7 g/cm³.", "The value matches aluminium."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "PHY", 2, 60, [
    partA(12, [
      B("FX.PHY.CIRCUITS_4E", "Exercice 1 – Intensité du courant (6 points)", "Exercise 1 – Electric current (6 marks)", "", "", [
        tf({ d: 1, points: 2, fr: "1° Dans un circuit en série, l'intensité du courant est la même en tout point.", en: "1° In a series circuit, the current is the same at every point.", ok: true,
          sFr: ["Loi d'unicité de l'intensité en série : vrai."], sEn: ["Law of uniform current in series: true."] }),
        { ...num({ d: 1, points: 2, fr: "2° Deux lampes sont en dérivation (voir le schéma ci-contre). L'intensité dans la branche principale vaut 0,8 A et dans la lampe L1, 0,3 A. Calcule l'intensité dans L2, en A.",
          en: "2° Two lamps are in parallel (see the diagram). The main current is 0.8 A and the current in lamp L1 is 0.3 A. Calculate the current in L2, in A.", ans: 0.5,
          sFr: ["Loi des nœuds : I = I1 + I2.", "I2 = 0,8 − 0,3 = 0,5 A."], sEn: ["Junction law: I = I1 + I2.", "I2 = 0.8 − 0.3 = 0.5 A."] }), figure: { svg: FIG_DERIVATION, altFr: "Circuit : un générateur G et un ampèremètre A dans la branche principale ; deux branches en dérivation, l'une avec l'ampèremètre A₁ et la lampe L₁, l'autre avec l'ampèremètre A₂ et la lampe L₂.", altEn: "Circuit: a cell G and an ammeter A in the main branch; two parallel branches, one with ammeter A₁ and lamp L₁, the other with ammeter A₂ and lamp L₂." } },
        mcq({ d: 1, points: 2, fr: "3° Un ampèremètre se branche :", en: "3° An ammeter is connected:", c: [t("en série", "in series"), t("en dérivation", "in parallel"), t("aux bornes du générateur seulement", "across the cell only"), t("n'importe comment", "in any way")], ok: 0,
          sFr: ["Le courant mesuré doit traverser l'appareil : branchement en série."], sEn: ["The current must flow through the meter: series connection."] }),
      ]),
      B("FX.PHY.CIRCUITS_4E", "Exercice 2 – Tension électrique (6 points)", "Exercise 2 – Voltage (6 marks)", "", "", [
        { ...num({ d: 1, points: 2, fr: "1° Dans le circuit série du schéma ci-contre, la tension aux bornes du générateur vaut 12 V et celle aux bornes de L1, 7,5 V. Calcule la tension aux bornes de L2, en V.",
          en: "1° In the series circuit of the diagram, the voltage across the cell is 12 V and across L1 is 7.5 V. Calculate the voltage across L2, in V.", ans: 4.5,
          sFr: ["Loi d'additivité des tensions : U = U1 + U2.", "U2 = 12 − 7,5 = 4,5 V."], sEn: ["Law of addition of voltages: U = U1 + U2.", "U2 = 12 − 7.5 = 4.5 V."] }), figure: { svg: FIG_SERIE, altFr: "Circuit série : un générateur G et deux lampes L₁ et L₂ ; un voltmètre V est branché aux bornes de L₁.", altEn: "Series circuit: a cell G and two lamps L₁ and L₂; a voltmeter V is connected across L₁." } },
        num({ d: 1, points: 2, fr: "2° Deux lampes sont en dérivation aux bornes d'une pile de 6 V. Quelle est la tension aux bornes de chaque lampe, en V ?",
          en: "2° Two lamps are in parallel across a 6 V battery. What is the voltage across each lamp, in V?", ans: 6,
          sFr: ["En dérivation, toutes les branches ont la même tension.", "U = 6 V."], sEn: ["In parallel, all branches have the same voltage.", "U = 6 V."] }),
        mcq({ d: 1, points: 2, fr: "3° Un voltmètre se branche :", en: "3° A voltmeter is connected:", c: [t("en dérivation", "in parallel"), t("en série", "in series"), t("à la place d'un fil", "instead of a wire"), t("sans fil", "without wires")], ok: 0,
          sFr: ["On mesure une tension entre deux points : branchement en dérivation."], sEn: ["A voltage is measured between two points: parallel connection."] }),
      ]),
    ]),
    partB(8, [
      B("FX.PHY.CIRCUITS_4E", "Situation – L'éclairage de la case (8 points)", "Situation – Lighting the house (8 marks)",
        "M. Abena, à Sangmélima, veut installer trois ampoules dans trois pièces de sa maison. Chaque ampoule doit pouvoir s'allumer ou s'éteindre sans agir sur les autres.",
        "Mr Abena, in Sangmélima, wants to install three bulbs in three rooms of his house. Each bulb must be switched on or off without affecting the others.", [
        essay({ d: 2, fr: "Tâche 1 : quel montage lui conseilles-tu (série ou dérivation) ? Justifie ta réponse.", en: "Task 1: which circuit do you advise (series or parallel)? Justify.", rubric: grid(2, 1, 1),
          sFr: ["Il faut un montage en dérivation, chaque ampoule ayant son interrupteur dans sa branche.", "En série, une ampoule éteinte ou grillée ouvrirait tout le circuit ; en dérivation, les branches sont indépendantes et chaque ampoule reçoit la tension du secteur."],
          sEn: ["A parallel circuit is needed, each bulb with its own switch in its branch.", "In series, one bulb switched off or blown would open the whole circuit; in parallel, branches are independent and each bulb gets the mains voltage."] }),
        num({ d: 1, points: 4, fr: "Tâche 2 : chaque ampoule est traversée par 0,25 A. Quelle est l'intensité dans la ligne principale quand les trois sont allumées, en A ?",
          en: "Task 2: each bulb carries 0.25 A. What is the current in the main line when all three are on, in A?", ans: 0.75,
          sFr: ["Loi des nœuds : I = I1 + I2 + I3.", "I = 3 × 0,25 = 0,75 A."], sEn: ["Junction law: I = I1 + I2 + I3.", "I = 3 × 0.25 = 0.75 A."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "PHY", 3, 60, [
    partA(12, [
      B("PHY.ELEC_BASE", "Exercice 1 – Résistance et loi d'Ohm (6 points)", "Exercise 1 – Resistance and Ohm's law (6 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Un résistor de 220 Ω est traversé par 0,05 A. Calcule la tension à ses bornes, en V.", en: "1° A 220 Ω resistor carries 0.05 A. Calculate the voltage across it, in V.", ans: 11,
          sFr: ["Loi d'Ohm : U = R × I.", "U = 220 × 0,05 = 11 V."], sEn: ["Ohm's law: U = R × I.", "U = 220 × 0.05 = 11 V."] }),
        num({ d: 1, points: 2, fr: "2° Un résistor soumis à 9 V est traversé par 0,3 A. Calcule sa résistance, en Ω.", en: "2° A resistor under 9 V carries 0.3 A. Calculate its resistance, in Ω.", ans: 30,
          sFr: ["R = U / I.", "R = 9 / 0,3 = 30 Ω."], sEn: ["R = U / I.", "R = 9 / 0.3 = 30 Ω."] }),
        tf({ d: 1, points: 2, fr: "3° La résistance électrique s'exprime en ohms (Ω).", en: "3° Electrical resistance is measured in ohms (Ω).", ok: true,
          sFr: ["Unité du Système international : l'ohm. Vrai."], sEn: ["SI unit: the ohm. True."] }),
      ]),
      B("FX.PHY.POIDS_4E", "Exercice 2 – Poids et masse (6 points)", "Exercise 2 – Weight and mass (6 marks)", "On prend g = 10 N/kg sur la Terre et g = 1,6 N/kg sur la Lune.", "Take g = 10 N/kg on Earth and g = 1.6 N/kg on the Moon.", [
        num({ d: 1, points: 2, fr: "1° Calcule le poids d'un sac de riz de 25 kg sur la Terre, en N.", en: "1° Calculate the weight of a 25 kg bag of rice on Earth, in N.", ans: 250,
          sFr: ["P = m × g.", "P = 25 × 10 = 250 N."], sEn: ["P = m × g.", "P = 25 × 10 = 250 N."] }),
        num({ d: 1, points: 2, fr: "2° Calcule le poids d'un astronaute de 80 kg sur la Lune, en N.", en: "2° Calculate the weight of an 80 kg astronaut on the Moon, in N.", ans: 128,
          sFr: ["P = m × g(Lune).", "P = 80 × 1,6 = 128 N."], sEn: ["P = m × g(Moon).", "P = 80 × 1.6 = 128 N."] }),
        mcq({ d: 1, points: 2, fr: "3° La masse de cet astronaute sur la Lune est :", en: "3° The mass of this astronaut on the Moon is:", c: ["80 kg", "128 kg", "12,8 kg", "800 kg"], ok: 0,
          sFr: ["La masse est la quantité de matière : elle ne dépend pas du lieu. Elle reste 80 kg."], sEn: ["Mass is the quantity of matter: it does not depend on the place. It stays 80 kg."] }),
      ]),
    ]),
    partB(8, [
      B("FX.PHY.POIDS_4E", "Situation – Le porte-bagages du vélo (8 points)", "Situation – The bicycle rack (8 marks)",
        "À Kumba, un livreur à vélo transporte des sacs. Le porte-bagages supporte au maximum un poids de 300 N. On prend g = 10 N/kg.",
        "In Kumba, a bicycle courier carries bags. The rack can bear a weight of at most 300 N. Take g = 10 N/kg.", [
        num({ d: 1, points: 4, fr: "Tâche 1 : il charge un sac de 12 kg et un sac de 15 kg. Calcule le poids total, en N.", en: "Task 1: he loads a 12 kg bag and a 15 kg bag. Calculate the total weight, in N.", ans: 270,
          sFr: ["Masse totale : 27 kg.", "P = 27 × 10 = 270 N."], sEn: ["Total mass: 27 kg.", "P = 27 × 10 = 270 N."] }),
        essay({ d: 2, fr: "Tâche 2 : peut-il ajouter un sac de 5 kg sans dépasser la limite ? Justifie par un calcul et donne un conseil.", en: "Task 2: can he add a 5 kg bag without exceeding the limit? Justify with a calculation and give advice.", rubric: grid(2, 1, 1),
          sFr: ["Nouveau poids : 270 + 5 × 10 = 320 N > 300 N.", "Non : la limite serait dépassée ; il doit faire deux voyages ou porter le sac autrement."],
          sEn: ["New weight: 270 + 5 × 10 = 320 N > 300 N.", "No: the limit would be exceeded; he should make two trips or carry the bag another way."] }),
      ]),
    ]),
  ]),
];

// ─── 4e : SVTEEHB (20 points, 1 h) ──────────────────────────────────────────────────────────────────────────────
const SVT_4E: PaperSeed[] = [
  seq("CL_4E", "SVT", 1, 60, [
    partA(10, [
      B("SVT.NUTRITION", "Exercice 1 – Savoirs : la digestion (5 points)", "Exercise 1 – Knowledge: digestion (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'absorption des nutriments se fait surtout dans :", en: "1° Nutrients are mainly absorbed in:", c: [t("l'intestin grêle", "the small intestine"), t("l'estomac", "the stomach"), t("l'œsophage", "the oesophagus"), t("le gros intestin", "the large intestine")], ok: 0,
          sFr: ["Les villosités de l'intestin grêle offrent une grande surface d'échange avec le sang."], sEn: ["The villi of the small intestine give a large exchange surface with the blood."] }),
        mcq({ d: 1, points: 1, fr: "2° L'amylase salivaire transforme l'amidon en :", en: "2° Salivary amylase turns starch into:", c: [t("maltose", "maltose"), t("acides aminés", "amino acids"), t("acides gras", "fatty acids"), t("glycérol", "glycerol")], ok: 0,
          sFr: ["L'amylase coupe l'amidon en maltose, un sucre à deux unités de glucose."], sEn: ["Amylase cuts starch into maltose, a two-glucose sugar."] }),
        tf({ d: 1, points: 1, fr: "3° Les vitamines sont la principale source d'énergie de l'organisme.", en: "3° Vitamins are the body's main source of energy.", ok: false,
          sFr: ["Faux : l'énergie vient surtout des glucides et des lipides ; les vitamines agissent à faible dose sans fournir d'énergie."], sEn: ["False: energy comes mainly from carbohydrates and fats; vitamins act in small amounts without supplying energy."] }),
        mcq({ d: 1, points: 2, fr: "4° Lequel de ces aliments est le plus riche en protides ?", en: "4° Which of these foods is richest in proteins?", c: [t("le haricot", "beans"), t("le manioc", "cassava"), t("l'huile de palme", "palm oil"), t("la canne à sucre", "sugar cane")], ok: 0,
          sFr: ["Les légumineuses (haricot, arachide, soja) sont riches en protides ; le manioc est surtout glucidique, l'huile lipidique."], sEn: ["Legumes (beans, groundnuts, soya) are rich in proteins; cassava is mostly carbohydrate, oil is fat."] }),
      ]),
      B("SVT.NUTRITION", "Exercice 2 – Savoir-faire : une expérience (5 points)", "Exercise 2 – Skills: an experiment (5 marks)",
        "Tube A : empois d'amidon + salive à 37 °C. Tube B : empois d'amidon + salive bouillie, à 37 °C. Tube C : empois d'amidon + eau, à 37 °C. Après 15 min, on ajoute de l'eau iodée : A ne bleuit pas, B et C bleuissent. Le schéma ci-dessous représente le montage.",
        "Tube A: starch paste + saliva at 37 °C. Tube B: starch paste + boiled saliva, at 37 °C. Tube C: starch paste + water, at 37 °C. After 15 min, iodine is added: A does not turn blue, B and C turn blue. The diagram below shows the set-up.", [
        mcq({ d: 1, points: 2, fr: "1° Dans quel tube l'amidon a-t-il été digéré ?", en: "1° In which tube was the starch digested?", c: ["A", "B", "C", t("aucun", "none")], ok: 0,
          sFr: ["L'eau iodée bleuit en présence d'amidon.", "Seul A ne bleuit pas : l'amidon y a disparu."], sEn: ["Iodine turns blue with starch.", "Only A stays unblue: the starch has gone."] }),
        tf({ d: 2, points: 1, fr: "2° La salive bouillie a perdu son action sur l'amidon.", en: "2° Boiled saliva has lost its action on starch.", ok: true,
          sFr: ["Le tube B bleuit : l'enzyme a été détruite par la chaleur. Vrai."], sEn: ["Tube B turns blue: the enzyme was destroyed by heat. True."] }),
        mcq({ d: 1, points: 2, fr: "3° Le tube C sert de :", en: "3° Tube C serves as:", c: [t("témoin", "control"), t("source d'enzyme", "enzyme source"), t("colorant", "dye"), t("réchauffeur", "heater")], ok: 0,
          sFr: ["Sans salive, C montre que l'amidon ne disparaît pas tout seul : c'est le témoin."], sEn: ["Without saliva, C shows that starch does not vanish by itself: it is the control."] }),
      ], { svg: FIG_TUBES, altFr: "Trois tubes à essais dans un bain-marie à 37 °C : tube A, empois d'amidon et salive ; tube B, empois d'amidon et salive bouillie ; tube C, empois d'amidon et eau.", altEn: "Three test tubes in a water bath at 37 °C: tube A, starch paste and saliva; tube B, starch paste and boiled saliva; tube C, starch paste and water." }),
    ]),
    partB(10, [
      B("SVT.NUTRITION", "Situation – L'enfant au ventre gonflé (10 points)", "Situation – The child with a swollen belly (10 marks)",
        "Dans un village de l'Adamaoua, un enfant de 3 ans, sevré récemment, ne mange presque que de la bouillie de manioc. Il a le ventre gonflé, les jambes enflées et des cheveux devenus roux.",
        "In a village in Adamawa, a recently weaned 3-year-old eats almost only cassava porridge. He has a swollen belly, swollen legs and hair that has turned reddish.", [
        essay({ d: 2, fr: "Tâche 1 : nomme la maladie probable et explique sa cause.", en: "Task 1: name the likely disease and explain its cause.", rubric: grid(2, 2, 1),
          sFr: ["Il s'agit probablement du kwashiorkor.", "Cause : une carence en protides, car la bouillie de manioc apporte surtout des glucides et très peu de protéines."],
          sEn: ["It is probably kwashiorkor.", "Cause: a protein deficiency, since cassava porridge provides mostly carbohydrates and very little protein."] }),
        essay({ d: 2, fr: "Tâche 2 : propose à la mère un repas équilibré avec des aliments locaux.", en: "Task 2: propose a balanced meal for the mother using local foods.", rubric: grid(2, 2, 1),
          sFr: ["Associer un aliment énergétique (manioc, maïs, plantain) à un aliment riche en protides (haricot, arachide, œuf, poisson, lait).", "Ajouter fruits et légumes (feuilles, mangue, papaye) pour les vitamines et sels minéraux, et de l'eau potable."],
          sEn: ["Combine an energy food (cassava, maize, plantain) with a protein-rich food (beans, groundnuts, egg, fish, milk).", "Add fruit and vegetables (leaves, mango, pawpaw) for vitamins and minerals, plus safe water."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "SVT", 2, 60, [
    partA(10, [
      B("FS.SVT.CIRCULATION", "Exercice 1 – Savoirs : respiration et circulation (5 points)", "Exercise 1 – Knowledge: breathing and circulation (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Les échanges gazeux pulmonaires se font au niveau :", en: "1° Gas exchange in the lungs takes place in:", c: [t("des alvéoles", "the alveoli"), t("de la trachée", "the trachea"), t("des bronches", "the bronchi"), t("du larynx", "the larynx")], ok: 0,
          sFr: ["Les alvéoles, à paroi très fine et entourées de capillaires, assurent les échanges."], sEn: ["The alveoli, with very thin walls surrounded by capillaries, carry out the exchange."] }),
        mcq({ d: 1, points: 1, fr: "2° Le ventricule gauche envoie le sang dans :", en: "2° The left ventricle pumps blood into:", c: [t("l'aorte", "the aorta"), t("l'artère pulmonaire", "the pulmonary artery"), t("la veine cave", "the vena cava"), t("l'oreillette droite", "the right atrium")], ok: 0,
          sFr: ["Le ventricule gauche alimente la grande circulation par l'aorte."], sEn: ["The left ventricle supplies the systemic circulation through the aorta."] }),
        tf({ d: 1, points: 1, fr: "3° Les veines ramènent le sang vers le cœur.", en: "3° Veins bring blood back to the heart.", ok: true,
          sFr: ["Par définition, les veines conduisent le sang vers le cœur : vrai."], sEn: ["By definition veins carry blood towards the heart: true."] }),
        mcq({ d: 1, points: 2, fr: "4° Dans le sang, le dioxygène est surtout transporté par :", en: "4° In blood, oxygen is mainly carried by:", c: [t("l'hémoglobine des globules rouges", "the haemoglobin of red cells"), t("les globules blancs", "white cells"), t("les plaquettes", "platelets"), t("le plasma seul", "plasma alone")], ok: 0,
          sFr: ["L'hémoglobine des hématies fixe le dioxygène dans les poumons et le libère dans les organes."], sEn: ["Red-cell haemoglobin binds oxygen in the lungs and releases it in the organs."] }),
      ]),
      B("FS.SVT.CIRCULATION", "Exercice 2 – Savoir-faire : effort et rythme cardiaque (5 points)", "Exercise 2 – Skills: exercise and heart rate (5 marks)",
        "Au repos, le cœur d'un élève bat 70 fois par minute et éjecte 70 mL de sang à chaque battement. Après une course, sa fréquence passe à 140 battements par minute.",
        "At rest, a pupil's heart beats 70 times per minute and pumps 70 mL of blood per beat. After a run, the rate rises to 140 beats per minute.", [
        num({ d: 1, points: 2, fr: "1° De quel pourcentage la fréquence cardiaque a-t-elle augmenté (en %) ?", en: "1° By what percentage did the heart rate rise (in %)?", ans: 100,
          sFr: ["Hausse : 140 − 70 = 70.", "70 / 70 = 1, soit 100 %."], sEn: ["Rise: 140 − 70 = 70.", "70 / 70 = 1, i.e. 100%."] }),
        num({ d: 2, points: 2, fr: "2° Calcule le débit cardiaque au repos, en L/min.", en: "2° Calculate the resting cardiac output, in L/min.", ans: 4.9,
          sFr: ["Débit = fréquence × volume = 70 × 70 = 4 900 mL/min.", "Soit 4,9 L/min."], sEn: ["Output = rate × volume = 70 × 70 = 4,900 mL/min.", "That is 4.9 L/min."] }),
        tf({ d: 1, points: 1, fr: "3° Pendant l'effort, les muscles consomment plus de dioxygène.", en: "3° During exercise, the muscles use more oxygen.", ok: true,
          sFr: ["Les muscles produisent plus d'énergie par respiration : le cœur accélère pour les approvisionner. Vrai."], sEn: ["Muscles release more energy by respiration: the heart speeds up to supply them. True."] }),
      ]),
    ]),
    partB(10, [
      B("SVT.NUTRITION", "Situation – Le camarade fumeur (10 points)", "Situation – The classmate who smokes (10 marks)",
        "Dans un lycée de Douala, ton camarade de 15 ans a commencé à fumer. Il tousse le matin et s'essouffle vite au sport.",
        "In a school in Douala, your 15-year-old classmate has started smoking. He coughs in the morning and gets breathless quickly in sport.", [
        essay({ d: 2, fr: "Tâche 1 : explique les effets du tabac sur l'appareil respiratoire et la circulation.", en: "Task 1: explain the effects of tobacco on the respiratory system and circulation.", rubric: grid(2, 2, 1),
          sFr: ["Les goudrons encrassent les bronches et les alvéoles (toux, bronchite, risque de cancer du poumon).", "Le monoxyde de carbone se fixe sur l'hémoglobine et réduit le transport du dioxygène : essoufflement ; la nicotine crée la dépendance et accélère le cœur."],
          sEn: ["Tars clog the bronchi and alveoli (cough, bronchitis, risk of lung cancer).", "Carbon monoxide binds to haemoglobin and reduces oxygen transport: breathlessness; nicotine causes addiction and speeds up the heart."] }),
        essay({ d: 1, fr: "Tâche 2 : rédige un court message (4 à 5 lignes) pour convaincre ton camarade d'arrêter.", en: "Task 2: write a short message (4 to 5 lines) to convince your classmate to stop.", rubric: grid(2, 1, 2),
          sFr: ["Le message s'adresse à lui avec respect, rappelle 2 ou 3 effets précis du tabac et un bénéfice de l'arrêt (souffle, argent, santé).", "Il propose une aide concrète (en parler à un adulte, à l'infirmerie, faire du sport ensemble)."],
          sEn: ["The message addresses him respectfully, recalls 2 or 3 precise effects of tobacco and a benefit of stopping (breath, money, health).", "It offers concrete help (talk to an adult or the school nurse, do sport together)."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "SVT", 3, 60, [
    partA(10, [
      B("FX.SVT.PUBERTE_4E", "Exercice 1 – Savoirs : puberté et reproduction (5 points)", "Exercise 1 – Knowledge: puberty and reproduction (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Les spermatozoïdes sont produits dans :", en: "1° Sperm cells are produced in:", c: [t("les testicules", "the testes"), t("la prostate", "the prostate"), t("l'urètre", "the urethra"), t("la vessie", "the bladder")], ok: 0,
          sFr: ["Les testicules sont les gonades mâles : ils produisent les spermatozoïdes."], sEn: ["The testes are the male gonads: they produce sperm."] }),
        mcq({ d: 1, points: 1, fr: "2° Chez la femme, la fécondation a lieu normalement dans :", en: "2° In women, fertilisation normally takes place in:", c: [t("la trompe (oviducte)", "the oviduct"), t("l'utérus", "the uterus"), t("le vagin", "the vagina"), t("l'ovaire", "the ovary")], ok: 0,
          sFr: ["L'ovule rencontre le spermatozoïde dans le tiers supérieur de la trompe."], sEn: ["The egg meets the sperm in the upper third of the oviduct."] }),
        tf({ d: 1, points: 1, fr: "3° Le cycle menstruel dure en moyenne 28 jours.", en: "3° The menstrual cycle lasts 28 days on average.", ok: true,
          sFr: ["Vrai, avec des variations d'une femme à l'autre."], sEn: ["True, with variations from one woman to another."] }),
        mcq({ d: 1, points: 2, fr: "4° L'hormone responsable des caractères sexuels secondaires masculins est :", en: "4° The hormone responsible for male secondary sexual characteristics is:", c: [t("la testostérone", "testosterone"), t("l'œstrogène", "oestrogen"), t("l'insuline", "insulin"), t("l'adrénaline", "adrenaline")], ok: 0,
          sFr: ["La testostérone, sécrétée par les testicules, déclenche la mue de la voix, la pilosité, la musculature."], sEn: ["Testosterone, secreted by the testes, triggers voice breaking, body hair and muscle growth."] }),
      ]),
      B("FX.SVT.PUBERTE_4E", "Exercice 2 – Savoir-faire : le calendrier du cycle (5 points)", "Exercise 2 – Skills: the cycle calendar (5 marks)",
        "Une jeune femme a des cycles réguliers de 28 jours. Ses règles ont commencé le 1er mars (jour 1 du cycle). L'ovulation a lieu vers le 14e jour.",
        "A young woman has regular 28-day cycles. Her period began on 1 March (day 1 of the cycle). Ovulation occurs around day 14.", [
        num({ d: 1, points: 2, fr: "1° À quelle date de mars l'ovulation a-t-elle probablement lieu ? Donne le numéro du jour.", en: "1° On what date in March does ovulation probably occur? Give the day number.", ans: 14,
          sFr: ["Le jour 1 du cycle est le 1er mars.", "Le 14e jour du cycle est le 14 mars."], sEn: ["Day 1 of the cycle is 1 March.", "Day 14 of the cycle is 14 March."] }),
        num({ d: 2, points: 2, fr: "2° À quelle date de mars les prochaines règles sont-elles attendues ? Donne le numéro du jour.", en: "2° On what date in March is the next period expected? Give the day number.", ans: 29,
          sFr: ["Le cycle suivant commence au jour 29.", "Soit le 29 mars."], sEn: ["The next cycle starts on day 29.", "That is 29 March."] }),
        tf({ d: 1, points: 1, fr: "3° Une jeune fille peut tomber enceinte dès son premier rapport sexuel.", en: "3° A girl can become pregnant from her very first sexual intercourse.", ok: true,
          sFr: ["Dès qu'il y a ovulation, une fécondation est possible : vrai."], sEn: ["Once ovulation occurs, fertilisation is possible: true."] }),
      ]),
    ]),
    partB(10, [
      B("FX.SVT.IST_4E", "Situation – La causerie éducative (10 points)", "Situation – The awareness talk (10 marks)",
        "Le club santé d'un collège d'Ebolowa prépare une causerie sur les infections sexuellement transmissibles (IST) pour les élèves de 4e.",
        "The health club of a school in Ebolowa is preparing a talk on sexually transmitted infections (STIs) for 4e pupils.", [
        essay({ d: 2, fr: "Tâche 1 : cite deux IST et leurs modes de transmission.", en: "Task 1: name two STIs and how they are transmitted.", rubric: grid(2, 2, 1),
          sFr: ["Exemples : VIH/sida, gonococcie (blennorragie), syphilis, hépatite B.", "Transmission : rapports sexuels non protégés, sang contaminé (objets tranchants partagés, transfusion non contrôlée), de la mère à l'enfant pour le VIH."],
          sEn: ["Examples: HIV/AIDS, gonorrhoea, syphilis, hepatitis B.", "Transmission: unprotected sex, infected blood (shared sharp objects, unscreened transfusion), mother to child for HIV."] }),
        essay({ d: 2, fr: "Tâche 2 : propose quatre mesures de prévention à présenter aux élèves.", en: "Task 2: propose four prevention measures to present to the pupils.", rubric: grid(2, 2, 1),
          sFr: ["Abstinence ou fidélité ; usage correct du préservatif.", "Ne pas partager lames ou aiguilles ; se faire dépister et soigner tôt ; vaccination contre l'hépatite B."],
          sEn: ["Abstinence or faithfulness; correct use of condoms.", "Do not share blades or needles; get tested and treated early; hepatitis B vaccination."] }),
      ]),
    ]),
  ]),
];

// ─── 2nde : mathématiques (20 points, 2 h) ──────────────────────────────────────────────────────────────────────
const MATH_2NDE: PaperSeed[] = [
  seq("CL_2NDE", "MATH", 1, 120, [
    partA(14, [
      B("FM.LOGIQUE_ENS", "Exercice 1 – Logique (4 points)", "Exercise 1 – Logic (4 marks)", "", "", [
        tf({ d: 1, points: 1, fr: "1° La négation de « tous les élèves sont présents » est « aucun élève n'est présent ».", en: "1° The negation of “all pupils are present” is “no pupil is present”.", ok: false,
          sFr: ["Faux : la négation est « au moins un élève est absent »."], sEn: ["False: the negation is “at least one pupil is absent”."] }),
        mcq({ d: 1, points: 1, fr: "2° La contraposée de « si x = 2 alors x² = 4 » est :", en: "2° The contrapositive of “if x = 2 then x² = 4” is:",
          c: [t("si x² ≠ 4 alors x ≠ 2", "if x² ≠ 4 then x ≠ 2"), t("si x² = 4 alors x = 2", "if x² = 4 then x = 2"), t("si x ≠ 2 alors x² ≠ 4", "if x ≠ 2 then x² ≠ 4"), t("x = 2 et x² ≠ 4", "x = 2 and x² ≠ 4")], ok: 0,
          sFr: ["La contraposée de « P ⇒ Q » est « non Q ⇒ non P »."], sEn: ["The contrapositive of “P ⇒ Q” is “not Q ⇒ not P”."] }),
        tf({ d: 2, points: 2, fr: "3° L'implication « x² = 4 ⇒ x = 2 » est vraie pour tout réel x.", en: "3° The implication “x² = 4 ⇒ x = 2” is true for every real x.", ok: false,
          sFr: ["Contre-exemple : x = −2 vérifie x² = 4 mais x ≠ 2.", "L'implication est donc fausse."], sEn: ["Counter-example: x = −2 gives x² = 4 but x ≠ 2.", "So the implication is false."] }),
      ]),
      B("FM.LOGIQUE_ENS", "Exercice 2 – Ensembles et intervalles (5 points)", "Exercise 2 – Sets and intervals (5 marks)", "On donne A = [−2 ; 5[ et B = ]1 ; 8].", "Let A = [−2, 5[ and B = ]1, 8].", [
        mcq({ d: 1, points: 2, fr: "1° A ∩ B =", en: "1° A ∩ B =", c: ["]1 ; 5[", "[−2 ; 8]", "]1 ; 5]", "[1 ; 5["], ok: 0,
          sFr: ["Les réels communs sont strictement plus grands que 1 et strictement plus petits que 5."], sEn: ["Common reals are greater than 1 and less than 5, both strictly."] }),
        mcq({ d: 1, points: 1, fr: "2° A ∪ B =", en: "2° A ∪ B =", c: ["[−2 ; 8]", "]1 ; 5[", "[−2 ; 8[", "]−2 ; 8]"], ok: 0,
          sFr: ["On réunit de −2 (inclus) à 8 (inclus)."], sEn: ["Join from −2 (included) to 8 (included)."] }),
        num({ d: 1, points: 2, fr: "3° Combien de nombres entiers appartiennent à A ?", en: "3° How many integers belong to A?", ans: 7,
          sFr: ["Les entiers de A sont −2, −1, 0, 1, 2, 3, 4 (5 est exclu).", "Il y en a 7."], sEn: ["The integers in A are −2, −1, 0, 1, 2, 3, 4 (5 is excluded).", "There are 7."] }),
      ]),
      B("FM.LOGIQUE_ENS", "Exercice 3 – Valeur absolue (5 points)", "Exercise 3 – Absolute value (5 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Calcule |−7 + 3|.", en: "1° Calculate |−7 + 3|.", ans: 4,
          sFr: ["−7 + 3 = −4.", "|−4| = 4."], sEn: ["−7 + 3 = −4.", "|−4| = 4."] }),
        num({ d: 2, points: 2, fr: "2° L'équation |x − 3| = 5 a deux solutions. Donne la plus grande.", en: "2° The equation |x − 3| = 5 has two solutions. Give the larger one.", ans: 8,
          sFr: ["x − 3 = 5 ou x − 3 = −5.", "x = 8 ou x = −2 : la plus grande est 8."], sEn: ["x − 3 = 5 or x − 3 = −5.", "x = 8 or x = −2: the larger is 8."] }),
        mcq({ d: 2, points: 2, fr: "3° |x − 1| ≤ 2 équivaut à :", en: "3° |x − 1| ≤ 2 is equivalent to:", c: ["x ∈ [−1 ; 3]", "x ∈ [1 ; 3]", "x ∈ ]−1 ; 3[", "x ∈ [−3 ; 1]"], ok: 0,
          sFr: ["|x − 1| ≤ 2 ⇔ −2 ≤ x − 1 ≤ 2.", "⇔ −1 ≤ x ≤ 3."], sEn: ["|x − 1| ≤ 2 ⇔ −2 ≤ x − 1 ≤ 2.", "⇔ −1 ≤ x ≤ 3."] }),
      ]),
    ]),
    partB(6, [
      B("FM.LOGIQUE_ENS", "Situation – La chambre froide de la coopérative (6 points)", "Situation – The cooperative's cold room (6 marks)",
        "Une coopérative de Foumban conserve ses légumes dans une chambre froide dont la température T (en °C) doit vérifier |T − 10| ≤ 4.",
        "A cooperative in Foumban stores vegetables in a cold room whose temperature T (in °C) must satisfy |T − 10| ≤ 4.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : quelle est la température maximale acceptable, en °C ?", en: "Task 1: what is the highest acceptable temperature, in °C?", ans: 14,
          sFr: ["|T − 10| ≤ 4 ⇔ 6 ≤ T ≤ 14.", "Maximum : 14 °C."], sEn: ["|T − 10| ≤ 4 ⇔ 6 ≤ T ≤ 14.", "Maximum: 14 °C."] }),
        essay({ d: 2, fr: "Tâche 2 : le gardien relève 5 °C, 9 °C, 13 °C et 15 °C dans la journée. Quelles mesures sont acceptables ? Justifie.", en: "Task 2: the keeper records 5 °C, 9 °C, 13 °C and 15 °C during the day. Which readings are acceptable? Justify.", rubric: grid(1, 1, 1),
          sFr: ["L'intervalle acceptable est [6 ; 14].", "9 °C et 13 °C conviennent ; 5 °C (trop froid) et 15 °C (trop chaud) ne conviennent pas."],
          sEn: ["The acceptable interval is [6, 14].", "9 °C and 13 °C are fine; 5 °C (too cold) and 15 °C (too warm) are not."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "MATH", 2, 120, [
    partA(14, [
      B("FM.POLYNOMES", "Exercice 1 – Polynômes (6 points)", "Exercise 1 – Polynomials (6 marks)", "On donne P(x) = x³ − 2x² − 5x + 6.", "Let P(x) = x³ − 2x² − 5x + 6.", [
        num({ d: 1, points: 1, fr: "1° Calcule P(1).", en: "1° Calculate P(1).", ans: 0,
          sFr: ["P(1) = 1 − 2 − 5 + 6.", "P(1) = 0 : 1 est une racine."], sEn: ["P(1) = 1 − 2 − 5 + 6.", "P(1) = 0: 1 is a root."] }),
        mcq({ d: 2, points: 2, fr: "2° Sachant que P(1) = 0, P(x) s'écrit :", en: "2° Given P(1) = 0, P(x) can be written:", c: ["(x − 1)(x² − x − 6)", "(x + 1)(x² − 3x + 6)", "(x − 1)(x² + x − 6)", "(x − 1)(x² − 2x − 5)"], ok: 0,
          sFr: ["On divise P(x) par (x − 1).", "Vérification : (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6."], sEn: ["Divide P(x) by (x − 1).", "Check: (x − 1)(x² − x − 6) = x³ − 2x² − 5x + 6."] }),
        num({ d: 2, points: 2, fr: "3° On admet que P(x) = (x − 1)(x² − x − 6). Calcule la somme des trois racines de P.", en: "3° Assume P(x) = (x − 1)(x² − x − 6). Calculate the sum of the three roots of P.", ans: 2,
          sFr: ["x² − x − 6 = (x − 3)(x + 2) : racines 1, 3 et −2.", "Somme : 1 + 3 − 2 = 2."], sEn: ["x² − x − 6 = (x − 3)(x + 2): roots 1, 3 and −2.", "Sum: 1 + 3 − 2 = 2."] }),
        tf({ d: 1, points: 1, fr: "4° P(4) > 0.", en: "4° P(4) > 0.", ok: true,
          sFr: ["P(4) = 64 − 32 − 20 + 6 = 18 > 0 : vrai."], sEn: ["P(4) = 64 − 32 − 20 + 6 = 18 > 0: true."] }),
      ]),
      B("FM.FRAC_RAT", "Exercice 2 – Fractions rationnelles (5 points)", "Exercise 2 – Rational fractions (5 marks)", "On donne F(x) = (x² − 9) / (x² + 3x).", "Let F(x) = (x² − 9) / (x² + 3x).", [
        mcq({ d: 1, points: 2, fr: "1° F est définie sur :", en: "1° F is defined on:", c: ["ℝ \\ {−3 ; 0}", "ℝ \\ {3}", "ℝ \\ {−3 ; 3}", "ℝ"], ok: 0,
          sFr: ["x² + 3x = x(x + 3) s'annule en 0 et −3.", "Domaine : ℝ \\ {−3 ; 0}."], sEn: ["x² + 3x = x(x + 3) is zero at 0 and −3.", "Domain: ℝ \\ {−3, 0}."] }),
        mcq({ d: 2, points: 2, fr: "2° Pour x du domaine, F(x) se simplifie en :", en: "2° For x in the domain, F(x) simplifies to:", c: ["(x − 3) / x", "(x + 3) / x", "x − 3", "−3 / x"], ok: 0,
          sFr: ["F(x) = (x − 3)(x + 3) / [x(x + 3)].", "On simplifie par (x + 3) ≠ 0 : (x − 3) / x."], sEn: ["F(x) = (x − 3)(x + 3) / [x(x + 3)].", "Cancel (x + 3) ≠ 0: (x − 3) / x."] }),
        num({ d: 1, points: 1, fr: "3° Calcule F(6).", en: "3° Calculate F(6).", ans: 0.5,
          sFr: ["F(6) = (6 − 3) / 6.", "= 0,5."], sEn: ["F(6) = (6 − 3) / 6.", "= 0.5."] }),
      ]),
      B("FM.LOGIQUE_ENS", "Exercice 3 – Révision : intervalles (3 points)", "Exercise 3 – Revision: intervals (3 marks)", "", "", [
        mcq({ d: 2, points: 2, fr: "1° |2x − 1| < 3 équivaut à :", en: "1° |2x − 1| < 3 is equivalent to:", c: ["−1 < x < 2", "−2 < x < 1", "x < 2", "−1 ≤ x ≤ 2"], ok: 0,
          sFr: ["−3 < 2x − 1 < 3 ⇔ −2 < 2x < 4.", "⇔ −1 < x < 2."], sEn: ["−3 < 2x − 1 < 3 ⇔ −2 < 2x < 4.", "⇔ −1 < x < 2."] }),
        tf({ d: 1, points: 1, fr: "2° [0 ; 1] ⊂ ]−1 ; 2[.", en: "2° [0, 1] ⊂ ]−1, 2[.", ok: true,
          sFr: ["Tout réel entre 0 et 1 est entre −1 et 2 : vrai."], sEn: ["Every real between 0 and 1 lies between −1 and 2: true."] }),
      ]),
    ]),
    partB(6, [
      B("FM.POLYNOMES", "Situation – Les boîtes de la coopérative (6 points)", "Situation – The cooperative's boxes (6 marks)",
        "Une coopérative artisanale de Bamenda fabrique des boîtes ouvertes. Pour une découpe de x dm, le volume est V(x) = x(10 − 2x)(8 − 2x), en dm³.",
        "A craft cooperative in Bamenda makes open boxes. For a cut of x dm, the volume is V(x) = x(10 − 2x)(8 − 2x), in dm³.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule V(1), en dm³.", en: "Task 1: calculate V(1), in dm³.", ans: 48,
          sFr: ["V(1) = 1 × 8 × 6.", "= 48 dm³."], sEn: ["V(1) = 1 × 8 × 6.", "= 48 dm³."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : V(2) vaut aussi 48 dm³. Calcule V(1,5) pour voir si cette découpe est meilleure, en dm³.", en: "Task 2: V(2) is also 48 dm³. Calculate V(1.5) to see whether this cut is better, in dm³.", ans: 52.5,
          sFr: ["V(1,5) = 1,5 × 7 × 5.", "= 52,5 dm³ > 48 : la découpe de 1,5 dm est meilleure."], sEn: ["V(1.5) = 1.5 × 7 × 5.", "= 52.5 dm³ > 48: the 1.5 dm cut is better."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "MATH", 3, 120, [
    partA(14, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Équation du second degré (6 points)", "Exercise 1 – Quadratic equation (6 marks)", "On considère P(x) = 2x² − 3x − 2.", "Consider P(x) = 2x² − 3x − 2.", [
        num({ d: 1, points: 2, fr: "1° Calcule le discriminant Δ.", en: "1° Calculate the discriminant Δ.", ans: 25,
          sFr: ["Δ = b² − 4ac = 9 − 4 × 2 × (−2).", "Δ = 9 + 16 = 25."], sEn: ["Δ = b² − 4ac = 9 − 4 × 2 × (−2).", "Δ = 9 + 16 = 25."] }),
        num({ d: 2, points: 2, fr: "2° On admet Δ = 25. Donne la plus grande racine de P.", en: "2° Assume Δ = 25. Give the larger root of P.", ans: 2,
          sFr: ["x = (3 ± 5) / 4.", "Racines 2 et −0,5 ; la plus grande est 2."], sEn: ["x = (3 ± 5) / 4.", "Roots 2 and −0.5; the larger is 2."] }),
        mcq({ d: 2, points: 2, fr: "3° Les racines étant −1/2 et 2, sur ]−1/2 ; 2[, P(x) est :", en: "3° The roots being −1/2 and 2, on ]−1/2, 2[, P(x) is:", c: [t("strictement négatif", "strictly negative"), t("strictement positif", "strictly positive"), t("nul", "zero"), t("de signe variable", "of varying sign")], ok: 0,
          sFr: ["Un trinôme est du signe de a à l'extérieur des racines, du signe contraire entre elles.", "a = 2 > 0 : P(x) < 0 entre les racines."], sEn: ["A quadratic has the sign of a outside the roots and the opposite sign between them.", "a = 2 > 0: P(x) < 0 between the roots."] }),
      ]),
      B("FM.SYSTEMES_PL", "Exercice 2 – Système (5 points)", "Exercise 2 – Simultaneous equations (5 marks)", "On considère le système : 2x + 3y = 13 et x − y = −1.", "Consider the system: 2x + 3y = 13 and x − y = −1.", [
        num({ d: 2, points: 2, fr: "1° Donne la valeur de x.", en: "1° Give the value of x.", ans: 2,
          sFr: ["x = y − 1, donc 2(y − 1) + 3y = 13, 5y = 15, y = 3.", "x = 3 − 1 = 2."], sEn: ["x = y − 1, so 2(y − 1) + 3y = 13, 5y = 15, y = 3.", "x = 3 − 1 = 2."] }),
        num({ d: 2, points: 2, fr: "2° Donne la valeur de y.", en: "2° Give the value of y.", ans: 3,
          sFr: ["Par substitution, 5y = 15.", "y = 3."], sEn: ["By substitution, 5y = 15.", "y = 3."] }),
        tf({ d: 1, points: 1, fr: "3° Le couple (1 ; 2) est solution du système.", en: "3° The pair (1, 2) is a solution of the system.", ok: false,
          sFr: ["2 × 1 + 3 × 2 = 8 ≠ 13 : faux."], sEn: ["2 × 1 + 3 × 2 = 8 ≠ 13: false."] }),
      ]),
      B("MATH.SECOND_DEGRE", "Exercice 3 – Inéquations (3 points)", "Exercise 3 – Inequalities (3 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° −3x + 6 ≥ 0 équivaut à :", en: "1° −3x + 6 ≥ 0 is equivalent to:", c: ["x ≤ 2", "x ≥ 2", "x ≤ −2", "x ≥ −2"], ok: 0,
          sFr: ["−3x ≥ −6 ; on divise par −3 < 0 en changeant le sens : x ≤ 2."], sEn: ["−3x ≥ −6; dividing by −3 < 0 reverses the sign: x ≤ 2."] }),
        mcq({ d: 2, points: 2, fr: "2° Les solutions de x² − 4 < 0 sont :", en: "2° The solutions of x² − 4 < 0 are:", c: ["]−2 ; 2[", "]−∞ ; −2[ ∪ ]2 ; +∞[", "]−4 ; 4[", "]2 ; +∞["], ok: 0,
          sFr: ["x² − 4 = (x − 2)(x + 2), négatif entre les racines.", "Solutions : ]−2 ; 2[."], sEn: ["x² − 4 = (x − 2)(x + 2), negative between the roots.", "Solutions: ]−2, 2[."] }),
      ]),
    ]),
    partB(6, [
      B("FM.SYSTEMES_PL", "Situation – Au marché Mfoundi (6 points)", "Situation – At Mfoundi market (6 marks)",
        "Une ménagère paie 2 600 FCFA pour 3 kg de tomates et 2 kg d'oignons ; sa voisine paie 3 200 FCFA pour 2 kg de tomates et 5 kg d'oignons, aux mêmes prix.",
        "A housewife pays 2,600 FCFA for 3 kg of tomatoes and 2 kg of onions; her neighbour pays 3,200 FCFA for 2 kg of tomatoes and 5 kg of onions, at the same prices.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : quel est le prix d'un kilogramme de tomates, en FCFA ?", en: "Task 1: what is the price of one kilogram of tomatoes, in FCFA?", ans: 600,
          sFr: ["3t + 2o = 2 600 et 2t + 5o = 3 200. On multiplie : 15t + 10o = 13 000 et 4t + 10o = 6 400.", "11t = 6 600, t = 600 FCFA (et o = 400 FCFA)."],
          sEn: ["3t + 2o = 2,600 and 2t + 5o = 3,200. Multiply: 15t + 10o = 13,000 and 4t + 10o = 6,400.", "11t = 6,600, t = 600 FCFA (and o = 400 FCFA)."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : avec 600 FCFA le kg de tomates et 400 FCFA le kg d'oignons, combien coûtent 4 kg de tomates et 3 kg d'oignons, en FCFA ?", en: "Task 2: at 600 FCFA per kg of tomatoes and 400 FCFA per kg of onions, how much do 4 kg of tomatoes and 3 kg of onions cost, in FCFA?", ans: 3600,
          sFr: ["4 × 600 = 2 400 et 3 × 400 = 1 200.", "Total : 3 600 FCFA."], sEn: ["4 × 600 = 2,400 and 3 × 400 = 1,200.", "Total: 3,600 FCFA."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "MATH", 4, 120, [
    partA(14, [
      B("FM.FONCTIONS_REF", "Exercice 1 – Fonctions (6 points)", "Exercise 1 – Functions (6 marks)", "On considère f(x) = x² − 4x + 1 sur ℝ.", "Consider f(x) = x² − 4x + 1 on ℝ.", [
        num({ d: 1, points: 1, fr: "1° Calcule f(−1).", en: "1° Calculate f(−1).", ans: 6,
          sFr: ["f(−1) = 1 + 4 + 1.", "= 6."], sEn: ["f(−1) = 1 + 4 + 1.", "= 6."] }),
        num({ d: 2, points: 2, fr: "2° En écrivant f(x) = (x − 2)² + k, donne le minimum de f.", en: "2° Writing f(x) = (x − 2)² + k, give the minimum of f.", ans: -3,
          sFr: ["(x − 2)² = x² − 4x + 4, donc f(x) = (x − 2)² − 3.", "Le minimum est −3, atteint en x = 2."], sEn: ["(x − 2)² = x² − 4x + 4, so f(x) = (x − 2)² − 3.", "The minimum is −3, reached at x = 2."] }),
        mcq({ d: 2, points: 2, fr: "3° f est décroissante sur :", en: "3° f is decreasing on:", c: ["]−∞ ; 2]", "[2 ; +∞[", "ℝ", "[−3 ; +∞["], ok: 0,
          sFr: ["Parabole tournée vers le haut, de sommet d'abscisse 2.", "f décroît sur ]−∞ ; 2] puis croît."], sEn: ["Upward parabola with vertex at x = 2.", "f decreases on ]−∞, 2] then increases."] }),
        tf({ d: 1, points: 1, fr: "4° La fonction inverse x ↦ 1/x est impaire.", en: "4° The reciprocal function x ↦ 1/x is odd.", ok: true,
          sFr: ["Domaine symétrique et 1/(−x) = −1/x : vrai."], sEn: ["Symmetric domain and 1/(−x) = −1/x: true."] }),
      ]),
      B("MATH.STATS", "Exercice 2 – Statistiques (5 points)", "Exercise 2 – Statistics (5 marks)",
        "Tailles (en cm) de 20 élèves : [150 ; 160[ : 4 ; [160 ; 170[ : 10 ; [170 ; 180[ : 6 (voir l'histogramme ci-dessous).", "Heights (in cm) of 20 pupils: [150, 160[: 4; [160, 170[: 10; [170, 180[: 6 (see the histogram below).", [
        num({ d: 2, points: 2, fr: "1° Calcule la taille moyenne en utilisant les centres des classes, en cm.", en: "1° Calculate the mean height using class midpoints, in cm.", ans: 166,
          sFr: ["Centres : 155, 165, 175.", "(155 × 4 + 165 × 10 + 175 × 6) / 20 = 3 320 / 20 = 166 cm."], sEn: ["Midpoints: 155, 165, 175.", "(155 × 4 + 165 × 10 + 175 × 6) / 20 = 3,320 / 20 = 166 cm."] }),
        mcq({ d: 1, points: 1, fr: "2° La classe modale est :", en: "2° The modal class is:", c: ["[160 ; 170[", "[150 ; 160[", "[170 ; 180[", "[155 ; 175["], ok: 0,
          sFr: ["Effectif le plus grand : 10, classe [160 ; 170[."], sEn: ["Largest frequency: 10, class [160, 170[."] }),
        num({ d: 1, points: 2, fr: "3° Quelle est la fréquence de la classe [170 ; 180[, en % ?", en: "3° What is the relative frequency of class [170, 180[, in %?", ans: 30,
          sFr: ["6 / 20 = 0,30.", "Soit 30 %."], sEn: ["6 / 20 = 0.30.", "That is 30%."] }),
      ], { svg: FIG_TAILLES, altFr: "Histogramme des tailles : 4 élèves entre 150 et 160 cm, 10 élèves entre 160 et 170 cm, 6 élèves entre 170 et 180 cm.", altEn: "Histogram of heights: 4 pupils between 150 and 160 cm, 10 between 160 and 170 cm, 6 between 170 and 180 cm." }),
      B("MATH.SECOND_DEGRE", "Exercice 3 – Révision : second degré (3 points)", "Exercise 3 – Revision: quadratics (3 marks)", "On considère x² − 5x + 6 = 0.", "Consider x² − 5x + 6 = 0.", [
        num({ d: 1, points: 1, fr: "1° Donne la somme des racines.", en: "1° Give the sum of the roots.", ans: 5,
          sFr: ["Somme des racines = −b/a = 5."], sEn: ["Sum of roots = −b/a = 5."] }),
        mcq({ d: 1, points: 2, fr: "2° Les racines sont :", en: "2° The roots are:", c: ["2 et 3", "−2 et −3", "1 et 6", "−1 et 6"], ok: 0,
          sFr: ["Somme 5 et produit 6 : 2 et 3.", "Vérification : 4 − 10 + 6 = 0 et 9 − 15 + 6 = 0."], sEn: ["Sum 5 and product 6: 2 and 3.", "Check: 4 − 10 + 6 = 0 and 9 − 15 + 6 = 0."] }),
      ]),
    ]),
    partB(6, [
      B("FM.FONCTIONS_REF", "Situation – Le vendeur de jus de Kribi (6 points)", "Situation – The juice seller in Kribi (6 marks)",
        "Un vendeur de jus de fruits à Kribi estime son bénéfice journalier par B(x) = −x² + 40x − 300 (en centaines de FCFA), où x est le nombre de dizaines de bouteilles vendues.",
        "A fruit-juice seller in Kribi estimates his daily profit by B(x) = −x² + 40x − 300 (in hundreds of FCFA), where x is the number of tens of bottles sold.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : pour quelle valeur de x le bénéfice est-il maximal ?", en: "Task 1: for which value of x is the profit greatest?", ans: 20,
          sFr: ["B(x) = −(x − 20)² + 100.", "Le maximum est atteint pour x = 20 (200 bouteilles)."], sEn: ["B(x) = −(x − 20)² + 100.", "The maximum is reached at x = 20 (200 bottles)."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : calcule ce bénéfice maximal B(20), en centaines de FCFA.", en: "Task 2: calculate this maximum profit B(20), in hundreds of FCFA.", ans: 100,
          sFr: ["B(20) = −400 + 800 − 300.", "= 100, soit 10 000 FCFA."], sEn: ["B(20) = −400 + 800 − 300.", "= 100, i.e. 10,000 FCFA."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "MATH", 5, 120, [
    partA(14, [
      B("MATH.DENOMBR", "Exercice 1 – Dénombrement (4 points)", "Exercise 1 – Counting (4 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Combien de codes de 3 chiffres peut-on former avec les chiffres 1 à 5, les répétitions étant permises ?", en: "1° How many 3-digit codes can be formed with digits 1 to 5, repetition allowed?", ans: 125,
          sFr: ["5 choix pour chaque chiffre.", "5³ = 125."], sEn: ["5 choices for each digit.", "5³ = 125."] }),
        num({ d: 2, points: 2, fr: "2° Dans un groupe de 10 élèves, de combien de façons peut-on choisir un délégué et un adjoint (deux personnes différentes) ?", en: "2° In a group of 10 pupils, in how many ways can a delegate and a deputy (two different people) be chosen?", ans: 90,
          sFr: ["10 choix pour le délégué, puis 9 pour l'adjoint.", "10 × 9 = 90."], sEn: ["10 choices for the delegate, then 9 for the deputy.", "10 × 9 = 90."] }),
      ]),
      B("MATH.VECT_BARY", "Exercice 2 – Barycentre (5 points)", "Exercise 2 – Barycentre (5 marks)", "G est le barycentre des points pondérés (A ; 2) et (B ; 1).", "G is the barycentre of the weighted points (A, 2) and (B, 1).", [
        num({ d: 2, points: 2, fr: "1° Si AB = 6 cm, calcule AG, en cm.", en: "1° If AB = 6 cm, calculate AG, in cm.", ans: 2,
          sFr: ["AG→ = (1/3) AB→.", "AG = 6 / 3 = 2 cm."], sEn: ["AG→ = (1/3) AB→.", "AG = 6 / 3 = 2 cm."] }),
        mcq({ d: 1, points: 1, fr: "2° G vérifie :", en: "2° G satisfies:", c: ["2GA→ + GB→ = 0→", "GA→ + 2GB→ = 0→", "2GA→ − GB→ = 0→", "GA→ = GB→"], ok: 0,
          sFr: ["Par définition, 2GA→ + 1·GB→ = 0→."], sEn: ["By definition, 2GA→ + 1·GB→ = 0→."] }),
        num({ d: 2, points: 2, fr: "3° Avec A(1 ; 4) et B(7 ; 1), donne l'abscisse de G.", en: "3° With A(1, 4) and B(7, 1), give the x-coordinate of G.", ans: 3,
          sFr: ["x_G = (2 × 1 + 1 × 7) / 3.", "= 9 / 3 = 3."], sEn: ["x_G = (2 × 1 + 1 × 7) / 3.", "= 9 / 3 = 3."] }),
      ]),
      B("FM.REPERE_DROITES", "Exercice 3 – Droites du plan (5 points)", "Exercise 3 – Lines in the plane (5 marks)", "On donne A(1 ; 2) et B(3 ; 6).", "Let A(1, 2) and B(3, 6).", [
        num({ d: 1, points: 1, fr: "1° Calcule le coefficient directeur de (AB).", en: "1° Calculate the gradient of (AB).", ans: 2,
          sFr: ["m = (6 − 2) / (3 − 1).", "= 2."], sEn: ["m = (6 − 2) / (3 − 1).", "= 2."] }),
        mcq({ d: 2, points: 2, fr: "2° Une équation de (AB) est :", en: "2° An equation of (AB) is:", c: ["y = 2x", "y = 2x + 2", "y = x + 1", "y = 2x − 1"], ok: 0,
          sFr: ["y = 2x + p ; A donne 2 = 2 + p, donc p = 0.", "(AB) : y = 2x."], sEn: ["y = 2x + p; A gives 2 = 2 + p, so p = 0.", "(AB): y = 2x."] }),
        tf({ d: 2, points: 2, fr: "3° La droite d'équation y = −0,5x + 4 est perpendiculaire à (AB).", en: "3° The line y = −0.5x + 4 is perpendicular to (AB).", ok: true,
          sFr: ["Produit des coefficients directeurs : 2 × (−0,5) = −1.", "Les droites sont perpendiculaires : vrai."], sEn: ["Product of gradients: 2 × (−0.5) = −1.", "The lines are perpendicular: true."] }),
      ]),
    ]),
    partB(6, [
      B("MATH.VECT_BARY", "Situation – Le forage commun (6 points)", "Situation – The shared borehole (6 marks)",
        "Trois villages sont repérés en kilomètres par A(0 ; 0), B(6 ; 0) et C(0 ; 6). On veut creuser un forage au barycentre G de (A ; 1), (B ; 1), (C ; 1). La conduite coûte 15 000 FCFA par km. Les villages sont placés sur la figure ci-dessous.",
        "Three villages are located in kilometres at A(0, 0), B(6, 0) and C(0, 6). A borehole will be dug at the barycentre G of (A, 1), (B, 1), (C, 1). Piping costs 15,000 FCFA per km. The villages are plotted in the figure below.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule la distance AG, en km, arrondie au centième.", en: "Task 1: calculate the distance AG, in km, to the nearest hundredth.", ans: 2.83, tol: 0.002,
          sFr: ["G = ((0 + 6 + 0)/3 ; (0 + 0 + 6)/3) = (2 ; 2).", "AG = √(4 + 4) = √8 ≈ 2,83 km."], sEn: ["G = ((0 + 6 + 0)/3, (0 + 0 + 6)/3) = (2, 2).", "AG = √(4 + 4) = √8 ≈ 2.83 km."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : avec AG = √8 km, quel est le coût de la conduite de G à A, en FCFA, arrondi à l'unité ?", en: "Task 2: with AG = √8 km, what does the pipe from G to A cost, in FCFA, to the nearest unit?", ans: 42426, tol: 0.001,
          sFr: ["Coût = 15 000 × √8.", "≈ 42 426 FCFA."], sEn: ["Cost = 15,000 × √8.", "≈ 42,426 FCFA."] }),
      ], { svg: FIG_VILLAGES, altFr: "Repère gradué en kilomètres avec les villages A(0 ; 0), B(6 ; 0) et C(0 ; 6), qui forment un triangle rectangle en A.", altEn: "Axes graduated in kilometres with the villages A(0; 0), B(6; 0) and C(0; 6), forming a triangle right-angled at A." }),
    ]),
  ]),
  seq("CL_2NDE", "MATH", 6, 120, [
    partA(14, [
      B("MATH.TRIGO", "Exercice 1 – Cercle trigonométrique (5 points)", "Exercise 1 – Unit circle (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° 150° en radians vaut :", en: "1° 150° in radians is:", c: ["5π/6", "2π/3", "3π/4", "5π/3"], ok: 0,
          sFr: ["150 × π / 180 = 5π/6."], sEn: ["150 × π / 180 = 5π/6."] }),
        num({ d: 1, points: 1, fr: "2° Donne cos(π/3).", en: "2° Give cos(π/3).", ans: 0.5,
          sFr: ["Valeur remarquable : cos(π/3) = 1/2."], sEn: ["Standard value: cos(π/3) = 1/2."] }),
        num({ d: 2, points: 2, fr: "3° x ∈ [0 ; π/2] et sin x = 0,6. Calcule cos x.", en: "3° x ∈ [0, π/2] and sin x = 0.6. Calculate cos x.", ans: 0.8,
          sFr: ["cos² x = 1 − 0,36 = 0,64.", "cos x ≥ 0 sur cet intervalle, donc cos x = 0,8."], sEn: ["cos² x = 1 − 0.36 = 0.64.", "cos x ≥ 0 on this interval, so cos x = 0.8."] }),
        tf({ d: 1, points: 1, fr: "4° Pour tout réel x, cos(−x) = cos x.", en: "4° For every real x, cos(−x) = cos x.", ok: true,
          sFr: ["Les points de x et −x sont symétriques par rapport à l'axe des abscisses : vrai."], sEn: ["The points for x and −x are symmetric about the x-axis: true."] }),
      ]),
      B("FM.HOMOTHETIE", "Exercice 2 – Homothétie et rotation (5 points)", "Exercise 2 – Enlargement and rotation (5 marks)", "h est l'homothétie de centre O et de rapport −2.", "h is the enlargement with centre O and scale factor −2.", [
        num({ d: 1, points: 2, fr: "1° A' est l'image de A par h et OA = 3 cm. Calcule OA', en cm.", en: "1° A' is the image of A under h and OA = 3 cm. Calculate OA', in cm.", ans: 6,
          sFr: ["OA' = |k| × OA.", "= 2 × 3 = 6 cm."], sEn: ["OA' = |k| × OA.", "= 2 × 3 = 6 cm."] }),
        mcq({ d: 2, points: 2, fr: "2° Par h, les aires sont multipliées par :", en: "2° Under h, areas are multiplied by:", c: ["4", "−2", "2", "−4"], ok: 0,
          sFr: ["Les aires sont multipliées par k² = (−2)² = 4."], sEn: ["Areas are multiplied by k² = (−2)² = 4."] }),
        tf({ d: 1, points: 1, fr: "3° Une rotation conserve les distances.", en: "3° A rotation preserves distances.", ok: true,
          sFr: ["Une rotation est une isométrie : vrai."], sEn: ["A rotation is an isometry: true."] }),
      ]),
      B("FM.GEO_ESPACE", "Exercice 3 – Géométrie dans l'espace (4 points)", "Exercise 3 – Solid geometry (4 marks)",
        "ABCDEFGH est un cube d'arête 4 cm (ABCD est une face, et [AE] une arête perpendiculaire à cette face), représenté sur la figure ci-dessous.", "ABCDEFGH is a cube with edge 4 cm (ABCD is a face and [AE] an edge perpendicular to it), shown in the figure below.", [
        num({ d: 1, points: 2, fr: "1° Calcule la longueur AC de la diagonale d'une face, en cm, arrondie au centième.", en: "1° Calculate the length AC of a face diagonal, in cm, to the nearest hundredth.", ans: 5.66, tol: 0.002,
          sFr: ["AC² = 4² + 4² = 32.", "AC = 4√2 ≈ 5,66 cm."], sEn: ["AC² = 4² + 4² = 32.", "AC = 4√2 ≈ 5.66 cm."] }),
        tf({ d: 2, points: 2, fr: "2° La droite (AE) est orthogonale au plan (ABC).", en: "2° The line (AE) is perpendicular to the plane (ABC).", ok: true,
          sFr: ["(AE) est perpendiculaire à (AB) et à (AD), deux droites sécantes du plan (ABC).", "Elle est donc orthogonale à ce plan : vrai."], sEn: ["(AE) is perpendicular to (AB) and (AD), two intersecting lines of plane (ABC).", "So it is perpendicular to the plane: true."] }),
      ], { svg: FIG_CUBE, altFr: "Cube ABCDEFGH d'arête 4 cm, en perspective : ABCD est la face du bas, E, F, G, H sont au-dessus de A, B, C, D ; la diagonale [AC] est en vert, les arêtes cachées en pointillés.", altEn: "Cube ABCDEFGH with edge 4 cm, in perspective: ABCD is the bottom face, E, F, G, H are above A, B, C, D; the diagonal [AC] is in green, hidden edges dashed." }),
    ]),
    partB(6, [
      B("MATH.TRIGO", "Situation – Agrandissement et rampe (6 points)", "Situation – Enlargement and ramp (6 marks)",
        "Un architecte de Yaoundé agrandit un plan rectangulaire de 12 cm sur 8 cm par une homothétie de rapport 1,5. Il dessine aussi une rampe d'accès de 4 m inclinée de 30° sur l'horizontale (voir le schéma ci-dessous).",
        "An architect in Yaoundé enlarges a 12 cm by 8 cm rectangular plan by a scale factor of 1.5. He also draws an access ramp 4 m long inclined at 30° to the horizontal (see the diagram below).", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule l'aire du plan agrandi, en cm².", en: "Task 1: calculate the area of the enlarged plan, in cm².", ans: 216,
          sFr: ["Aire initiale : 12 × 8 = 96 cm².", "Aire agrandie : 96 × 1,5² = 96 × 2,25 = 216 cm²."], sEn: ["Initial area: 12 × 8 = 96 cm².", "Enlarged area: 96 × 1.5² = 96 × 2.25 = 216 cm²."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : quelle hauteur la rampe permet-elle de franchir, en m ?", en: "Task 2: what height does the ramp rise, in m?", ans: 2,
          sFr: ["h = 4 × sin 30°.", "= 4 × 0,5 = 2 m."], sEn: ["h = 4 × sin 30°.", "= 4 × 0.5 = 2 m."] }),
      ], { svg: FIG_RAMPE_30, altFr: "Rampe rectiligne de 4 m (en vert) inclinée de 30° sur l'horizontale ; la hauteur franchie est le côté vertical en pointillés.", altEn: "Straight 4 m ramp (in green) inclined at 30° to the horizontal; the height climbed is the dashed vertical side." }),
    ]),
  ]),
];

// ─── 2nde : physique (40 points, 1 h 30) ────────────────────────────────────────────────────────────────────────
const PHY_2NDE: PaperSeed[] = [
  seq("CL_2NDE", "PHY", 1, 90, [
    partA(24, [
      B("PF.PHY.MESURES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° L'unité SI de la vitesse est :", en: "1° The SI unit of speed is:", c: ["m/s", "km/h", "m/s²", "N"], ok: 0,
          sFr: ["Vitesse = distance (m) / durée (s) : m/s."], sEn: ["Speed = distance (m) / time (s): m/s."] }),
        tf({ d: 1, points: 2, fr: "2° Le mouvement d'un objet dépend du référentiel choisi.", en: "2° The motion of an object depends on the chosen frame of reference.", ok: true,
          sFr: ["Un passager est immobile par rapport au car, en mouvement par rapport à la route : vrai."], sEn: ["A passenger is at rest relative to the bus but moving relative to the road: true."] }),
        mcq({ d: 1, points: 2, fr: "3° La trajectoire d'un point est :", en: "3° The path of a point is:", c: [t("l'ensemble de ses positions successives", "the set of its successive positions"), t("sa vitesse moyenne", "its average speed"), t("sa position initiale", "its initial position"), t("la durée du mouvement", "the duration of the motion")], ok: 0,
          sFr: ["Définition : la trajectoire est la courbe formée par les positions successives."], sEn: ["Definition: the path is the curve formed by the successive positions."] }),
        mcq({ d: 1, points: 2, fr: "4° Pour une mesure L ± ΔL, l'incertitude relative est :", en: "4° For a measurement L ± ΔL, the relative uncertainty is:", c: ["ΔL / L", "L / ΔL", "L − ΔL", "L × ΔL"], ok: 0,
          sFr: ["Incertitude relative = ΔL / L, souvent exprimée en %."], sEn: ["Relative uncertainty = ΔL / L, often given in %."] }),
      ]),
      B("PF.PHY.MESURES", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° Une longueur vaut L = 25,0 ± 0,5 cm. Calcule l'incertitude relative, en %.", en: "1° A length is L = 25.0 ± 0.5 cm. Calculate the relative uncertainty, in %.", ans: 2,
          sFr: ["ΔL / L = 0,5 / 25,0 = 0,02.", "Soit 2 %."], sEn: ["ΔL / L = 0.5 / 25.0 = 0.02.", "That is 2%."] }),
        num({ d: 1, points: 4, fr: "2° Convertis 72 km/h en m/s.", en: "2° Convert 72 km/h to m/s.", ans: 20,
          sFr: ["72 km/h = 72 000 m / 3 600 s.", "= 20 m/s."], sEn: ["72 km/h = 72,000 m / 3,600 s.", "= 20 m/s."] }),
      ]),
      B("FX.PHY.MOUVEMENT", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Une voiture en mouvement rectiligne uniforme est à l'abscisse x = 5 m à t = 0 et à x = 45 m à t = 4 s.", "A car in uniform straight-line motion is at x = 5 m at t = 0 and at x = 45 m at t = 4 s.", [
        num({ d: 1, points: 4, fr: "1° Calcule sa vitesse, en m/s.", en: "1° Calculate its speed, in m/s.", ans: 10,
          sFr: ["v = Δx / Δt = (45 − 5) / 4.", "v = 10 m/s."], sEn: ["v = Δx / Δt = (45 − 5) / 4.", "v = 10 m/s."] }),
        num({ d: 2, points: 4, fr: "2° Avec v = 10 m/s, donne son abscisse à t = 10 s, en m.", en: "2° With v = 10 m/s, give its position at t = 10 s, in m.", ans: 105,
          sFr: ["Équation horaire : x = 10t + 5.", "x(10) = 105 m."], sEn: ["Equation of motion: x = 10t + 5.", "x(10) = 105 m."] }),
      ]),
    ]),
    partB(16, [
      B("FX.PHY.MOUVEMENT", "Situation – Le car Yaoundé–Douala (16 points)", "Situation – The Yaoundé–Douala coach (16 marks)",
        "Un car parcourt les 240 km entre Yaoundé et Douala. Il roule à la vitesse moyenne de 60 km/h et fait une pause de 30 min en route.",
        "A coach covers the 240 km between Yaoundé and Douala. It travels at an average speed of 60 km/h and stops for 30 min on the way.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la durée totale du voyage, en heures.", en: "Task 1: calculate the total journey time, in hours.", ans: 4.5,
          sFr: ["Durée de conduite : 240 / 60 = 4 h.", "Avec la pause : 4 + 0,5 = 4,5 h."], sEn: ["Driving time: 240 / 60 = 4 h.", "With the stop: 4 + 0.5 = 4.5 h."] }),
        num({ d: 3, points: 8, fr: "Tâche 2 : pour faire tout le voyage (pause comprise) en 4 h, quelle vitesse moyenne de conduite faut-il, en km/h, arrondie au centième ?", en: "Task 2: to make the whole trip (stop included) in 4 h, what average driving speed is needed, in km/h, to the nearest hundredth?", ans: 68.57, tol: 0.001,
          sFr: ["Temps de conduite disponible : 4 − 0,5 = 3,5 h.", "v = 240 / 3,5 ≈ 68,57 km/h."], sEn: ["Driving time available: 4 − 0.5 = 3.5 h.", "v = 240 / 3.5 ≈ 68.57 km/h."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "PHY", 2, 90, [
    partA(24, [
      B("FX.PHY.FORCES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Un solide soumis à deux forces est en équilibre si ces forces :", en: "1° A solid acted on by two forces is in equilibrium if the forces:",
          c: [t("ont même droite d'action, sens opposés et même intensité", "share the same line of action, opposite directions and equal magnitude"), t("sont perpendiculaires", "are perpendicular"), t("ont même sens", "point the same way"), t("ont des intensités différentes", "have different magnitudes")], ok: 0,
          sFr: ["Condition d'équilibre : F1→ + F2→ = 0→ avec même droite d'action."], sEn: ["Equilibrium condition: F1→ + F2→ = 0→ with the same line of action."] }),
        tf({ d: 1, points: 2, fr: "2° Trois forces non parallèles qui se font équilibre sont coplanaires et concourantes.", en: "2° Three non-parallel forces in equilibrium are coplanar and concurrent.", ok: true,
          sFr: ["Propriété du cours : vrai."], sEn: ["Course property: true."] }),
        mcq({ d: 1, points: 2, fr: "3° L'unité du moment d'une force est :", en: "3° The unit of the moment of a force is:", c: ["N·m", "N", "N/m", "J/s"], ok: 0,
          sFr: ["M = F × d : newton × mètre."], sEn: ["M = F × d: newton × metre."] }),
        mcq({ d: 1, points: 2, fr: "4° Le moment d'une force dont la droite d'action passe par l'axe de rotation est :", en: "4° The moment of a force whose line of action passes through the axis is:", c: [t("nul", "zero"), t("maximal", "maximum"), t("négatif", "negative"), t("égal à F", "equal to F")], ok: 0,
          sFr: ["Le bras de levier d est nul, donc M = F × 0 = 0."], sEn: ["The lever arm d is zero, so M = F × 0 = 0."] }),
      ]),
      B("PF.PHY.MOMENT", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "On prend g = 10 N/kg.", "Take g = 10 N/kg.", [
        num({ d: 1, points: 4, fr: "1° Une masse de 2 kg est suspendue à un fil, en équilibre. Calcule la tension du fil, en N.", en: "1° A 2 kg mass hangs from a string, in equilibrium. Calculate the tension, in N.", ans: 20,
          sFr: ["Équilibre : T = P.", "T = 2 × 10 = 20 N."], sEn: ["Equilibrium: T = P.", "T = 2 × 10 = 20 N."] }),
        num({ d: 1, points: 4, fr: "2° Une force de 30 N agit avec un bras de levier de 0,4 m. Calcule son moment, en N·m.", en: "2° A 30 N force acts with a lever arm of 0.4 m. Calculate its moment, in N·m.", ans: 12,
          sFr: ["M = F × d.", "= 30 × 0,4 = 12 N·m."], sEn: ["M = F × d.", "= 30 × 0.4 = 12 N·m."] }),
      ]),
      B("PF.PHY.MOMENT", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Un levier est en équilibre : F1 = 200 N agit à 0,3 m de l'axe. Quelle force F2, à 1,2 m de l'axe de l'autre côté, l'équilibre ? (en N)", en: "1° A lever is in equilibrium: F1 = 200 N acts 0.3 m from the pivot. What force F2, 1.2 m from the pivot on the other side, balances it? (in N)", ans: 50,
          sFr: ["Théorème des moments : F1 × d1 = F2 × d2.", "F2 = 200 × 0,3 / 1,2 = 50 N."], sEn: ["Principle of moments: F1 × d1 = F2 × d2.", "F2 = 200 × 0.3 / 1.2 = 50 N."] }),
        num({ d: 1, points: 4, fr: "2° Un ressort de raideur 50 N/m est allongé de 0,1 m. Calcule la tension du ressort, en N.", en: "2° A spring of stiffness 50 N/m is stretched by 0.1 m. Calculate its tension, in N.", ans: 5,
          sFr: ["T = k × Δl.", "= 50 × 0,1 = 5 N."], sEn: ["T = k × Δl.", "= 50 × 0.1 = 5 N."] }),
      ]),
    ]),
    partB(16, [
      B("PF.PHY.MOMENT", "Situation – Le garage de Bamenda (16 points)", "Situation – The Bamenda garage (16 marks)",
        "Un mécanicien de Bamenda doit desserrer un boulon qui exige un moment de 60 N·m. Il applique la force perpendiculairement au manche de sa clé, comme sur le schéma ci-dessous (O est l'axe du boulon).",
        "A mechanic in Bamenda must loosen a bolt that needs a moment of 60 N·m. He applies the force perpendicular to the spanner handle, as in the diagram below (O is the axis of the bolt).", [
        num({ d: 2, points: 8, fr: "Tâche 1 : avec une clé de 25 cm, quelle force doit-il exercer, en N ?", en: "Task 1: with a 25 cm spanner, what force must he apply, in N?", ans: 240,
          sFr: ["F = M / d.", "F = 60 / 0,25 = 240 N."], sEn: ["F = M / d.", "F = 60 / 0.25 = 240 N."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : il prolonge la clé avec un tube ; le bras de levier devient 60 cm. Quelle force suffit alors, en N ?", en: "Task 2: he extends the spanner with a pipe; the lever arm becomes 60 cm. What force is then enough, in N?", ans: 100,
          sFr: ["F = 60 / 0,60.", "F = 100 N : un bras de levier plus long réduit l'effort."], sEn: ["F = 60 / 0.60.", "F = 100 N: a longer lever arm reduces the effort."] }),
      ], { svg: FIG_CLE, altFr: "Clé posée sur un boulon d'axe O ; la force F, en vert, s'exerce à l'extrémité du manche, perpendiculairement à celui-ci, à 25 cm de O.", altEn: "Spanner on a bolt with axis O; force F, in green, acts at the end of the handle, perpendicular to it, 25 cm from O." }),
    ]),
  ]),
  seq("CL_2NDE", "PHY", 3, 90, [
    partA(24, [
      B("PF.PHY.QDM_CHOCS", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La quantité de mouvement d'un solide de masse m et de vitesse v→ est :", en: "1° The momentum of a body of mass m and velocity v→ is:", c: ["p→ = m v→", "p = ½ m v²", "p = m g", "p = m / v"], ok: 0,
          sFr: ["Définition : p→ = m v→, en kg·m/s."], sEn: ["Definition: p→ = m v→, in kg·m/s."] }),
        tf({ d: 1, points: 2, fr: "2° Pour un système isolé, la quantité de mouvement totale se conserve.", en: "2° For an isolated system, total momentum is conserved.", ok: true,
          sFr: ["Principe de conservation de la quantité de mouvement : vrai."], sEn: ["Principle of conservation of momentum: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Dans un milieu transparent et homogène, la lumière se propage :", en: "3° In a transparent, uniform medium, light travels:", c: [t("en ligne droite", "in straight lines"), t("en zigzag", "in zigzags"), t("en cercle", "in circles"), t("seulement vers le bas", "only downwards")], ok: 0,
          sFr: ["Principe de propagation rectiligne de la lumière."], sEn: ["Principle of rectilinear propagation of light."] }),
        mcq({ d: 1, points: 2, fr: "4° Lors d'une réflexion sur un miroir plan :", en: "4° In reflection on a plane mirror:", c: [t("l'angle de réflexion égale l'angle d'incidence", "the angle of reflection equals the angle of incidence"), t("l'angle de réflexion est double", "the angle of reflection is double"), t("le rayon réfléchi est perpendiculaire au miroir", "the reflected ray is perpendicular to the mirror"), t("il n'y a pas de loi", "there is no law")], ok: 0,
          sFr: ["Loi de Descartes de la réflexion : i = r."], sEn: ["Law of reflection: i = r."] }),
      ]),
      B("PHY.OPTIQUE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° Calcule la quantité de mouvement d'une voiture de 1 200 kg roulant à 15 m/s, en kg·m/s.", en: "1° Calculate the momentum of a 1,200 kg car moving at 15 m/s, in kg·m/s.", ans: 18000,
          sFr: ["p = m × v.", "= 1 200 × 15 = 18 000 kg·m/s."], sEn: ["p = m × v.", "= 1,200 × 15 = 18,000 kg·m/s."] }),
        { ...num({ d: 2, points: 4, fr: "2° Un rayon passe de l'air (n = 1) dans l'eau (n = 1,33) avec un angle d'incidence de 30° (voir le schéma ci-contre). Calcule l'angle de réfraction, en degrés, au centième.", en: "2° A ray passes from air (n = 1) into water (n = 1.33) at an angle of incidence of 30° (see the diagram). Calculate the angle of refraction, in degrees, to the hundredth.", ans: 22.08, tol: 0.002,
          sFr: ["sin r = 1 × sin 30° / 1,33 = 0,5 / 1,33 ≈ 0,3759.", "r ≈ 22,08°."], sEn: ["sin r = 1 × sin 30° / 1.33 = 0.5 / 1.33 ≈ 0.3759.", "r ≈ 22.08°."] }), figure: { svg: FIG_REFRACTION, altFr: "Surface de séparation horizontale entre l'air (en haut) et l'eau (en bas), normale en pointillés au point I ; le rayon incident fait 30° avec la normale, le rayon réfracté, en vert, fait l'angle r avec elle.", altEn: "Horizontal boundary between air (top) and water (bottom), normal dashed at point I; the incident ray makes 30° with the normal, the refracted ray, in green, makes angle r with it." } },
      ]),
      B("PF.PHY.QDM_CHOCS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Deux patineurs immobiles (50 kg et 75 kg) se repoussent. Le premier part à 3 m/s. Quelle est la vitesse du second, en m/s ?", en: "1° Two skaters at rest (50 kg and 75 kg) push each other apart. The first moves off at 3 m/s. What is the speed of the second, in m/s?", ans: 2,
          sFr: ["Conservation : 0 = 50 × 3 − 75 × v2.", "v2 = 150 / 75 = 2 m/s, en sens opposé."], sEn: ["Conservation: 0 = 50 × 3 − 75 × v2.", "v2 = 150 / 75 = 2 m/s, in the opposite direction."] }),
        num({ d: 1, points: 4, fr: "2° La lumière (3 × 10⁸ m/s) parcourt 1,5 × 10¹¹ m du Soleil à la Terre. Combien de secondes met-elle ?", en: "2° Light (3 × 10⁸ m/s) travels 1.5 × 10¹¹ m from the Sun to the Earth. How many seconds does it take?", ans: 500,
          sFr: ["t = d / c = 1,5 × 10¹¹ / 3 × 10⁸.", "t = 500 s."], sEn: ["t = d / c = 1.5 × 10¹¹ / 3 × 10⁸.", "t = 500 s."] }),
      ]),
    ]),
    partB(16, [
      B("PF.PHY.QDM_CHOCS", "Situation – Accident au carrefour (16 points)", "Situation – Crossroads accident (16 marks)",
        "À un carrefour de Yaoundé, une voiture de 1 000 kg roulant à 10 m/s heurte une moto à l'arrêt (moto et conducteur : 250 kg). Après le choc, ils restent accrochés.",
        "At a crossroads in Yaoundé, a 1,000 kg car moving at 10 m/s hits a stationary motorbike (bike and rider: 250 kg). After the collision, they stay locked together.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : en supposant le système isolé pendant le choc, calcule la vitesse de l'ensemble juste après, en m/s.", en: "Task 1: assuming the system is isolated during the collision, calculate the speed of the wreck just after, in m/s.", ans: 8,
          sFr: ["Avant : p = 1 000 × 10 = 10 000 kg·m/s.", "Après : v = 10 000 / 1 250 = 8 m/s."], sEn: ["Before: p = 1,000 × 10 = 10,000 kg·m/s.", "After: v = 10,000 / 1,250 = 8 m/s."] }),
        essay({ d: 2, fr: "Tâche 2 : explique au conducteur de moto pourquoi le casque et une vitesse modérée réduisent la gravité des blessures.", en: "Task 2: explain to the motorbike rider why a helmet and moderate speed reduce the severity of injuries.", rubric: grid(3, 3, 2),
          sFr: ["Lors du choc, la tête passe brutalement de sa vitesse à zéro : le casque allonge la durée de l'arrêt et répartit la force, ce qui réduit les lésions.", "Une vitesse plus faible donne une quantité de mouvement et une énergie plus petites, donc des forces de choc moins grandes."],
          sEn: ["In a crash the head goes suddenly from its speed to zero: the helmet lengthens the stopping time and spreads the force, reducing injuries.", "A lower speed means smaller momentum and energy, so smaller impact forces."] }),
      ]),
    ]),
  ]),
];

// ─── 2nde : chimie (40 points, 1 h 30) ──────────────────────────────────────────────────────────────────────────
const CHI_2NDE: PaperSeed[] = [
  seq("CL_2NDE", "CHI", 1, 90, [
    partA(24, [
      B("FX.CHI.NOYAU", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le noyau d'un atome contient :", en: "1° The nucleus of an atom contains:", c: [t("des protons et des neutrons", "protons and neutrons"), t("des électrons seulement", "electrons only"), t("des protons et des électrons", "protons and electrons"), t("des ions", "ions")], ok: 0,
          sFr: ["Les nucléons (protons et neutrons) forment le noyau ; les électrons sont autour."], sEn: ["Nucleons (protons and neutrons) form the nucleus; electrons surround it."] }),
        tf({ d: 1, points: 2, fr: "2° Deux isotopes ont le même nombre de protons mais un nombre de neutrons différent.", en: "2° Two isotopes have the same number of protons but different numbers of neutrons.", ok: true,
          sFr: ["Même Z, A différent : vrai."], sEn: ["Same Z, different A: true."] }),
        mcq({ d: 1, points: 2, fr: "3° L'expérience de Rutherford montre que l'atome :", en: "3° Rutherford's experiment shows that the atom:", c: [t("est essentiellement vide", "is mostly empty space"), t("est une sphère pleine", "is a solid sphere"), t("n'a pas de noyau", "has no nucleus"), t("est chargé positivement", "is positively charged")], ok: 0,
          sFr: ["La plupart des particules α traversent la feuille d'or sans déviation : l'atome est surtout vide, avec un petit noyau dense."], sEn: ["Most α particles pass through the gold foil undeflected: the atom is mostly empty, with a small dense nucleus."] }),
        mcq({ d: 1, points: 2, fr: "4° La charge d'un électron vaut :", en: "4° The charge of an electron is:", c: ["−1,6 × 10⁻¹⁹ C", "+1,6 × 10⁻¹⁹ C", "−9,1 × 10⁻³¹ C", "0 C"], ok: 0,
          sFr: ["q = −e = −1,6 × 10⁻¹⁹ C (9,1 × 10⁻³¹ kg est sa masse)."], sEn: ["q = −e = −1.6 × 10⁻¹⁹ C (9.1 × 10⁻³¹ kg is its mass)."] }),
      ]),
      B("FX.CHI.NOYAU", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "Le sodium a pour symbole ²³₁₁Na. Masse d'un nucléon : 1,67 × 10⁻²⁷ kg.", "Sodium has the symbol ²³₁₁Na. Mass of a nucleon: 1.67 × 10⁻²⁷ kg.", [
        num({ d: 1, points: 4, fr: "1° Combien de neutrons contient le noyau de sodium ?", en: "1° How many neutrons does the sodium nucleus contain?", ans: 12,
          sFr: ["N = A − Z.", "N = 23 − 11 = 12."], sEn: ["N = A − Z.", "N = 23 − 11 = 12."] }),
        num({ d: 2, points: 4, fr: "2° Calcule une valeur approchée de la masse d'un atome de sodium, en kg.", en: "2° Calculate an approximate mass of a sodium atom, in kg.", ans: 3.841e-26, tol: 0.005,
          sFr: ["La masse des électrons est négligeable : m ≈ A × m(nucléon).", "m ≈ 23 × 1,67 × 10⁻²⁷ ≈ 3,84 × 10⁻²⁶ kg."], sEn: ["Electron mass is negligible: m ≈ A × m(nucleon).", "m ≈ 23 × 1.67 × 10⁻²⁷ ≈ 3.84 × 10⁻²⁶ kg."] }),
      ]),
      B("FX.CHI.NOYAU", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Le chlore naturel contient 75 % de chlore 35 et 25 % de chlore 37. Calcule sa masse atomique moyenne.", en: "1° Natural chlorine contains 75% chlorine-35 and 25% chlorine-37. Calculate its average atomic mass.", ans: 35.5,
          sFr: ["Moyenne pondérée : 0,75 × 35 + 0,25 × 37.", "= 26,25 + 9,25 = 35,5."], sEn: ["Weighted mean: 0.75 × 35 + 0.25 × 37.", "= 26.25 + 9.25 = 35.5."] }),
        num({ d: 1, points: 4, fr: "2° Combien d'électrons possède l'ion Mg²⁺ (Z = 12) ?", en: "2° How many electrons does the Mg²⁺ ion (Z = 12) have?", ans: 10,
          sFr: ["L'atome a 12 électrons ; l'ion Mg²⁺ en a perdu 2.", "12 − 2 = 10 électrons."], sEn: ["The atom has 12 electrons; Mg²⁺ has lost 2.", "12 − 2 = 10 electrons."] }),
      ]),
    ]),
    partB(16, [
      B("FX.CHI.NOYAU", "Situation – Le cuivre des câbles (16 points)", "Situation – Copper in cables (16 marks)",
        "Un technicien d'une usine de câbles à Douala lit que le cuivre naturel contient 69 % de cuivre 63 et 31 % de cuivre 65.",
        "A technician in a cable factory in Douala reads that natural copper contains 69% copper-63 and 31% copper-65.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la masse atomique moyenne du cuivre naturel.", en: "Task 1: calculate the average atomic mass of natural copper.", ans: 63.62,
          sFr: ["0,69 × 63 + 0,31 × 65.", "= 43,47 + 20,15 = 63,62."], sEn: ["0.69 × 63 + 0.31 × 65.", "= 43.47 + 20.15 = 63.62."] }),
        essay({ d: 2, fr: "Tâche 2 : le technicien se demande si les deux isotopes conduisent l'électricité de la même façon. Explique pourquoi deux isotopes ont les mêmes propriétés chimiques.",
          en: "Task 2: the technician wonders whether the two isotopes conduct electricity the same way. Explain why two isotopes have the same chemical properties.", rubric: grid(3, 3, 2),
          sFr: ["Deux isotopes ont le même nombre de protons, donc le même nombre d'électrons et la même structure électronique.", "Les propriétés chimiques (et la conduction, liée aux électrons) dépendent des électrons, pas des neutrons : elles sont identiques."],
          sEn: ["Two isotopes have the same number of protons, hence the same number of electrons and the same electron configuration.", "Chemical properties (and conduction, which involves electrons) depend on electrons, not neutrons: they are identical."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "CHI", 2, 90, [
    partA(24, [
      B("FS.CHI.STRUCTURE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La structure électronique du chlore (Z = 17) est :", en: "1° The electron configuration of chlorine (Z = 17) is:", c: ["(K)²(L)⁸(M)⁷", "(K)²(L)⁸(M)⁸", "(K)²(L)⁷(M)⁸", "(K)⁸(L)⁸(M)¹"], ok: 0,
          sFr: ["On remplit K (2), L (8) puis M avec les 7 restants."], sEn: ["Fill K (2), L (8) then M with the remaining 7."] }),
        tf({ d: 1, points: 2, fr: "2° Les éléments d'une même colonne ont le même nombre d'électrons sur leur couche externe.", en: "2° Elements in the same column have the same number of outer-shell electrons.", ok: true,
          sFr: ["C'est ce qui explique leurs propriétés chimiques voisines : vrai."], sEn: ["This explains their similar chemical properties: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Les gaz nobles occupent la colonne :", en: "3° The noble gases occupy column:", c: ["18", "1", "17", "2"], ok: 0,
          sFr: ["Les gaz nobles (He, Ne, Ar…) sont dans la dernière colonne, la 18e."], sEn: ["The noble gases (He, Ne, Ar…) are in the last column, the 18th."] }),
        mcq({ d: 1, points: 2, fr: "4° La règle de l'octet indique qu'un atome tend à :", en: "4° The octet rule says an atom tends to:", c: [t("avoir 8 électrons sur sa couche externe", "have 8 electrons in its outer shell"), t("avoir 8 protons", "have 8 protons"), t("perdre 8 électrons", "lose 8 electrons"), t("former 8 liaisons", "form 8 bonds")], ok: 0,
          sFr: ["Les atomes tendent vers la structure du gaz noble le plus proche, souvent 8 électrons externes (2 pour H et Li)."], sEn: ["Atoms tend towards the configuration of the nearest noble gas, often 8 outer electrons (2 for H and Li)."] }),
      ]),
      B("PF.CHI.LEWIS", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° Combien d'électrons de valence possède l'oxygène (Z = 8) ?", en: "1° How many valence electrons does oxygen (Z = 8) have?", ans: 6,
          sFr: ["(K)²(L)⁶.", "6 électrons sur la couche externe."], sEn: ["(K)²(L)⁶.", "6 electrons in the outer shell."] }),
        num({ d: 2, points: 4, fr: "2° Dans la représentation de Lewis de H₂O, combien de doublets non liants porte l'atome d'oxygène ?", en: "2° In the Lewis structure of H₂O, how many lone pairs does the oxygen atom carry?", ans: 2,
          sFr: ["O a 6 électrons externes ; 2 servent aux deux liaisons O–H.", "Il reste 4 électrons, soit 2 doublets non liants."], sEn: ["O has 6 outer electrons; 2 are used in the two O–H bonds.", "4 electrons remain, i.e. 2 lone pairs."] }),
      ]),
      B("FS.CHI.STRUCTURE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "Un atome a pour structure électronique (K)²(L)⁸(M)².", "An atom has the electron configuration (K)²(L)⁸(M)².", [
        num({ d: 1, points: 4, fr: "1° Dans quelle période (ligne) du tableau se trouve cet élément ?", en: "1° In which period (row) of the table is this element?", ans: 3,
          sFr: ["Le nombre de couches occupées donne la période.", "3 couches (K, L, M) : 3e période."], sEn: ["The number of occupied shells gives the period.", "3 shells (K, L, M): period 3."] }),
        num({ d: 1, points: 4, fr: "2° Dans quelle colonne se trouve-t-il ?", en: "2° In which column is it?", ans: 2,
          sFr: ["2 électrons externes : colonne 2.", "C'est le magnésium (Z = 12)."], sEn: ["2 outer electrons: column 2.", "It is magnesium (Z = 12)."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.STRUCTURE", "Situation – L'élément mystère des canettes (16 points)", "Situation – The mystery element in cans (16 marks)",
        "Une élève de Limbé apprend que les canettes de boisson contiennent un métal X qui forme l'ion X³⁺ possédant 10 électrons.",
        "A pupil in Limbe learns that drink cans contain a metal X that forms the ion X³⁺ with 10 electrons.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : détermine le numéro atomique Z de X.", en: "Task 1: find the atomic number Z of X.", ans: 13,
          sFr: ["L'ion X³⁺ a perdu 3 électrons : l'atome en a 10 + 3 = 13.", "Z = 13."], sEn: ["X³⁺ has lost 3 electrons: the atom has 10 + 3 = 13.", "Z = 13."] }),
        essay({ d: 2, fr: "Tâche 2 : donne la structure électronique de X, sa place dans le tableau périodique et son nom. Justifie.", en: "Task 2: give the electron configuration of X, its place in the periodic table and its name. Justify.", rubric: grid(3, 3, 2),
          sFr: ["Z = 13 : (K)²(L)⁸(M)³.", "3 couches : 3e période ; 3 électrons externes : colonne 13. C'est l'aluminium, métal léger utilisé pour les canettes ; il perd 3 électrons pour atteindre la structure du néon."],
          sEn: ["Z = 13: (K)²(L)⁸(M)³.", "3 shells: period 3; 3 outer electrons: column 13. It is aluminium, a light metal used for cans; it loses 3 electrons to reach the neon configuration."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "CHI", 3, 90, [
    partA(24, [
      B("PF.CHI.VOLUME_MOLAIRE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Une liaison covalente est :", en: "1° A covalent bond is:", c: [t("la mise en commun d'un doublet d'électrons", "a shared pair of electrons"), t("le transfert d'un proton", "a transfer of a proton"), t("l'attraction entre deux ions", "the attraction between two ions"), t("un neutron partagé", "a shared neutron")], ok: 0,
          sFr: ["Deux atomes mettent en commun deux électrons, un de chaque."], sEn: ["Two atoms share two electrons, one from each."] }),
        mcq({ d: 1, points: 2, fr: "2° La formule statistique de l'oxyde d'aluminium (ions Al³⁺ et O²⁻) est :", en: "2° The formula of aluminium oxide (ions Al³⁺ and O²⁻) is:", c: ["Al₂O₃", "AlO", "Al₃O₂", "AlO₂"], ok: 0,
          sFr: ["Neutralité : 2 × (+3) + 3 × (−2) = 0.", "Al₂O₃."], sEn: ["Neutrality: 2 × (+3) + 3 × (−2) = 0.", "Al₂O₃."] }),
        tf({ d: 1, points: 2, fr: "3° Dans les conditions normales (0 °C, 1 atm), le volume molaire d'un gaz vaut 22,4 L/mol.", en: "3° Under standard conditions (0 °C, 1 atm), the molar volume of a gas is 22.4 L/mol.", ok: true,
          sFr: ["Valeur du cours : vrai."], sEn: ["Course value: true."] }),
        mcq({ d: 1, points: 2, fr: "4° D'après la loi d'Avogadro-Ampère, des volumes égaux de gaz différents, dans les mêmes conditions, contiennent :", en: "4° By Avogadro's law, equal volumes of different gases under the same conditions contain:", c: [t("le même nombre de molécules", "the same number of molecules"), t("la même masse", "the same mass"), t("le même nombre d'atomes", "the same number of atoms"), t("la même masse volumique", "the same density")], ok: 0,
          sFr: ["Énoncé de la loi : même nombre de molécules, donc même quantité de matière."], sEn: ["Statement of the law: same number of molecules, so same amount of substance."] }),
      ]),
      B("PF.CHI.VOLUME_MOLAIRE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° Quelle quantité de matière contient 11,2 L de gaz dans les conditions normales, en mol ?", en: "1° What amount of substance is contained in 11.2 L of gas under standard conditions, in mol?", ans: 0.5,
          sFr: ["n = V / Vm.", "= 11,2 / 22,4 = 0,5 mol."], sEn: ["n = V / Vm.", "= 11.2 / 22.4 = 0.5 mol."] }),
        num({ d: 1, points: 4, fr: "2° Quel volume occupent 2 mol de gaz si Vm = 24 L/mol, en L ?", en: "2° What volume do 2 mol of gas occupy if Vm = 24 L/mol, in L?", ans: 48,
          sFr: ["V = n × Vm.", "= 2 × 24 = 48 L."], sEn: ["V = n × Vm.", "= 2 × 24 = 48 L."] }),
      ]),
      B("PF.CHI.VOLUME_MOLAIRE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "On donne R = 8,314 J·mol⁻¹·K⁻¹ ; M(C) = 12 g/mol ; M(O) = 16 g/mol.", "Given R = 8.314 J·mol⁻¹·K⁻¹; M(C) = 12 g/mol; M(O) = 16 g/mol.", [
        num({ d: 2, points: 4, fr: "1° 1 mol de gaz parfait occupe 25 L à 300 K. Calcule sa pression, en Pa.", en: "1° 1 mol of ideal gas occupies 25 L at 300 K. Calculate its pressure, in Pa.", ans: 99768, tol: 0.002,
          sFr: ["P = nRT / V avec V = 0,025 m³.", "P = 1 × 8,314 × 300 / 0,025 ≈ 99 768 Pa."], sEn: ["P = nRT / V with V = 0.025 m³.", "P = 1 × 8.314 × 300 / 0.025 ≈ 99,768 Pa."] }),
        num({ d: 2, points: 4, fr: "2° Calcule la masse de 5,6 L de CO₂ dans les conditions normales, en g.", en: "2° Calculate the mass of 5.6 L of CO₂ under standard conditions, in g.", ans: 11,
          sFr: ["n = 5,6 / 22,4 = 0,25 mol ; M(CO₂) = 44 g/mol.", "m = 0,25 × 44 = 11 g."], sEn: ["n = 5.6 / 22.4 = 0.25 mol; M(CO₂) = 44 g/mol.", "m = 0.25 × 44 = 11 g."] }),
      ]),
    ]),
    partB(16, [
      B("PF.CHI.VOLUME_MOLAIRE", "Situation – La bouteille de gaz domestique (16 points)", "Situation – The household gas cylinder (16 marks)",
        "Une famille de Bertoua achète une bouteille contenant 12,5 kg de butane C₄H₁₀ (M = 58 g/mol). À la température ambiante, on prend Vm = 24 L/mol.",
        "A family in Bertoua buys a cylinder holding 12.5 kg of butane C₄H₁₀ (M = 58 g/mol). At room temperature, take Vm = 24 L/mol.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la quantité de butane, en mol, arrondie au dixième.", en: "Task 1: calculate the amount of butane, in mol, to the nearest tenth.", ans: 215.5, tol: 0.002,
          sFr: ["n = m / M = 12 500 / 58.", "n ≈ 215,5 mol."], sEn: ["n = m / M = 12,500 / 58.", "n ≈ 215.5 mol."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : avec n ≈ 215,5 mol, quel volume ce butane occuperait-il à l'état gazeux à température ambiante, en L ?", en: "Task 2: with n ≈ 215.5 mol, what volume would this butane occupy as a gas at room temperature, in L?", ans: 5172, tol: 0.003,
          sFr: ["V = n × Vm = 215,5 × 24.", "V ≈ 5 172 L, soit plus de 5 m³ : c'est pourquoi on le stocke liquéfié."], sEn: ["V = n × Vm = 215.5 × 24.", "V ≈ 5,172 L, over 5 m³: that is why it is stored liquefied."] }),
      ]),
    ]),
  ]),
];

// ─── 1ère : mathématiques (20 points, 2 h) ──────────────────────────────────────────────────────────────────────
const MATH_1ERE: PaperSeed[] = [
  seq("CL_1ERE", "MATH", 1, 120, [
    partA(15, [
      B("FM.GRAPHES", "Exercice 1 – Graphes (5 points)", "Exercise 1 – Graphs (5 marks)",
        "Un graphe G a 5 sommets A, B, C, D, E et 6 arêtes : AB, AC, BC, BD, CD, DE (voir la figure ci-dessous).", "A graph G has 5 vertices A, B, C, D, E and 6 edges: AB, AC, BC, BD, CD, DE (see the figure below).", [
        num({ d: 1, points: 1, fr: "1° Calcule la somme des degrés des sommets.", en: "1° Calculate the sum of the degrees of the vertices.", ans: 12,
          sFr: ["La somme des degrés est le double du nombre d'arêtes.", "2 × 6 = 12."], sEn: ["The sum of degrees is twice the number of edges.", "2 × 6 = 12."] }),
        num({ d: 1, points: 1, fr: "2° Quel est le degré du sommet D ?", en: "2° What is the degree of vertex D?", ans: 3,
          sFr: ["D est relié à B, C et E.", "deg(D) = 3."], sEn: ["D is joined to B, C and E.", "deg(D) = 3."] }),
        tf({ d: 2, points: 2, fr: "3° Le graphe G admet une chaîne eulérienne.", en: "3° The graph G has an Eulerian trail.", ok: false,
          sFr: ["Degrés : A 2, B 3, C 3, D 3, E 1 : quatre sommets de degré impair.", "Il en faudrait 0 ou 2 : faux."], sEn: ["Degrees: A 2, B 3, C 3, D 3, E 1: four odd vertices.", "There must be 0 or 2: false."] }),
        num({ d: 1, points: 1, fr: "4° Quelle est la distance (nombre minimal d'arêtes) entre A et E ?", en: "4° What is the distance (minimum number of edges) between A and E?", ans: 3,
          sFr: ["A–B–D–E utilise 3 arêtes ; aucun chemin plus court n'existe, E n'étant relié qu'à D.", "Distance 3."], sEn: ["A–B–D–E uses 3 edges; no shorter path exists, as E is joined only to D.", "Distance 3."] }),
      ], { svg: FIG_GRAPHE_G, altFr: "Graphe G à 5 sommets A, B, C, D, E et 6 arêtes : AB, AC, BC, BD, CD et DE.", altEn: "Graph G with 5 vertices A, B, C, D, E and 6 edges: AB, AC, BC, BD, CD and DE." }),
      B("MATH.VECT_BARY", "Exercice 2 – Barycentre (5 points)", "Exercise 2 – Barycentre (5 marks)",
        "On donne A(0 ; 0), B(4 ; 0), C(2 ; 4) et G le barycentre de (A ; 1), (B ; 1), (C ; 2). Les points A, B et C sont placés sur la figure ci-dessous.", "Let A(0, 0), B(4, 0), C(2, 4) and G the barycentre of (A, 1), (B, 1), (C, 2). Points A, B and C are plotted in the figure below.", [
        num({ d: 1, points: 2, fr: "1° Calcule l'abscisse de G.", en: "1° Calculate the x-coordinate of G.", ans: 2,
          sFr: ["x_G = (0 + 4 + 2 × 2) / 4.", "= 8 / 4 = 2."], sEn: ["x_G = (0 + 4 + 2 × 2) / 4.", "= 8 / 4 = 2."] }),
        num({ d: 1, points: 1, fr: "2° Calcule l'ordonnée de G.", en: "2° Calculate the y-coordinate of G.", ans: 2,
          sFr: ["y_G = (0 + 0 + 2 × 4) / 4.", "= 2."], sEn: ["y_G = (0 + 0 + 2 × 4) / 4.", "= 2."] }),
        mcq({ d: 1, points: 2, fr: "3° G vérifie :", en: "3° G satisfies:", c: ["GA→ + GB→ + 2GC→ = 0→", "2GA→ + GB→ + GC→ = 0→", "GA→ + GB→ = 2GC→", "GA→ + GB→ + GC→ = 0→"], ok: 0,
          sFr: ["Définition du barycentre avec les coefficients 1, 1 et 2."], sEn: ["Definition of the barycentre with weights 1, 1 and 2."] }),
      ], { svg: FIG_BARY_1ERE, altFr: "Repère orthonormé avec le triangle ABC : A(0 ; 0), B(4 ; 0) et C(2 ; 4).", altEn: "Orthonormal axes with triangle ABC: A(0; 0), B(4; 0) and C(2; 4)." }),
      B("FM.LIGNES_NIVEAU", "Exercice 3 – Lignes de niveau (5 points)", "Exercise 3 – Loci (5 marks)", "A et B sont deux points tels que AB = 4 ; I est le milieu de [AB].", "A and B are two points with AB = 4; I is the midpoint of [AB].", [
        num({ d: 2, points: 3, fr: "1° L'ensemble des points M tels que MA² + MB² = 26 est un cercle de centre I. Calcule son rayon.", en: "1° The set of points M with MA² + MB² = 26 is a circle with centre I. Calculate its radius.", ans: 3,
          sFr: ["MA² + MB² = 2MI² + AB²/2 = 2MI² + 8.", "2MI² + 8 = 26 ⇔ MI² = 9 ⇔ MI = 3."], sEn: ["MA² + MB² = 2MI² + AB²/2 = 2MI² + 8.", "2MI² + 8 = 26 ⇔ MI² = 9 ⇔ MI = 3."] }),
        mcq({ d: 1, points: 2, fr: "2° L'ensemble des points M tels que MA = MB est :", en: "2° The set of points M with MA = MB is:", c: [t("la médiatrice de [AB]", "the perpendicular bisector of [AB]"), t("le cercle de diamètre [AB]", "the circle with diameter [AB]"), t("la droite (AB)", "the line (AB)"), t("le point I seul", "the point I alone")], ok: 0,
          sFr: ["Les points équidistants de A et B forment la médiatrice de [AB]."], sEn: ["Points equidistant from A and B form the perpendicular bisector of [AB]."] }),
      ]),
    ]),
    partB(5, [
      B("FM.GRAPHES", "Situation – L'entretien des pistes rurales (5 points)", "Situation – Maintaining rural roads (5 marks)",
        "Cinq villages P, Q, R, S, T sont reliés par 7 pistes : PQ, PR, QR, QS, RS, RT, ST. Un agent de la commune veut parcourir chaque piste une seule fois pour l'inspecter. Le graphe ci-dessous représente ce réseau.",
        "Five villages P, Q, R, S, T are linked by 7 roads: PQ, PR, QR, QS, RS, RT, ST. A council officer wants to travel along each road exactly once to inspect it. The graph below shows this network.", [
        essay({ d: 3, fr: "Tâche : est-ce possible ? Si oui, indique les villages de départ et d'arrivée et propose un itinéraire. Justifie avec les degrés.", en: "Task: is it possible? If so, give the start and end villages and propose a route. Justify using degrees.", rubric: grid(2, 2, 1),
          sFr: ["Degrés : P 2, Q 3, R 4, S 3, T 2 : exactement deux sommets impairs (Q et S), et le graphe est connexe.", "Une chaîne eulérienne existe de Q à S, par exemple Q–P–R–Q–S–R–T–S, qui emprunte les 7 pistes une seule fois."],
          sEn: ["Degrees: P 2, Q 3, R 4, S 3, T 2: exactly two odd vertices (Q and S), and the graph is connected.", "An Eulerian trail exists from Q to S, e.g. Q–P–R–Q–S–R–T–S, using all 7 roads exactly once."] }),
      ], { svg: FIG_PISTES, altFr: "Graphe des pistes : les villages P, Q, R, S, T sont reliés par les pistes PQ, PR, QR, QS, RS, RT et ST.", altEn: "Graph of the roads: villages P, Q, R, S, T are linked by roads PQ, PR, QR, QS, RS, RT and ST." }),
    ]),
  ]),
  seq("CL_1ERE", "MATH", 2, 120, [
    partA(15, [
      B("MATH.PROD_SCAL", "Exercice 1 – Produit scalaire (6 points)", "Exercise 1 – Dot product (6 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Calcule u→ · v→ pour u→(3 ; −1) et v→(2 ; 4).", en: "1° Calculate u→ · v→ for u→(3, −1) and v→(2, 4).", ans: 2,
          sFr: ["u→ · v→ = xx' + yy'.", "= 6 − 4 = 2."], sEn: ["u→ · v→ = xx' + yy'.", "= 6 − 4 = 2."] }),
        num({ d: 1, points: 1, fr: "2° Calcule ‖u→‖² pour u→(3 ; −1).", en: "2° Calculate ‖u→‖² for u→(3, −1).", ans: 10,
          sFr: ["‖u→‖² = 3² + (−1)².", "= 10."], sEn: ["‖u→‖² = 3² + (−1)².", "= 10."] }),
        num({ d: 2, points: 2, fr: "3° Dans un triangle ABC, AB = 5, AC = 4 et l'angle BAC mesure 60°. Calcule AB→ · AC→.", en: "3° In triangle ABC, AB = 5, AC = 4 and angle BAC is 60°. Calculate AB→ · AC→.", ans: 10,
          sFr: ["AB→ · AC→ = AB × AC × cos 60°.", "= 5 × 4 × 0,5 = 10."], sEn: ["AB→ · AC→ = AB × AC × cos 60°.", "= 5 × 4 × 0.5 = 10."] }),
        num({ d: 2, points: 1, fr: "4° Avec AB→ · AC→ = 10, calcule BC².", en: "4° With AB→ · AC→ = 10, calculate BC².", ans: 21,
          sFr: ["BC² = AB² + AC² − 2 AB→ · AC→ (Al-Kashi).", "= 25 + 16 − 20 = 21."], sEn: ["BC² = AB² + AC² − 2 AB→ · AC→ (cosine rule).", "= 25 + 16 − 20 = 21."] }),
      ]),
      B("FM.ROTATIONS", "Exercice 2 – Angles orientés et rotations (5 points)", "Exercise 2 – Directed angles and rotations (5 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La mesure principale de 17π/6 est :", en: "1° The principal measure of 17π/6 is:", c: ["5π/6", "−π/6", "π/6", "−5π/6"], ok: 0,
          sFr: ["17π/6 − 2π = 5π/6.", "5π/6 ∈ ]−π ; π]."], sEn: ["17π/6 − 2π = 5π/6.", "5π/6 ∈ ]−π, π]."] }),
        num({ d: 2, points: 2, fr: "2° La rotation de centre O et d'angle π/2 transforme A(3 ; 1) en A'. Donne l'abscisse de A'.", en: "2° The rotation with centre O and angle π/2 maps A(3, 1) to A'. Give the x-coordinate of A'.", ans: -1,
          sFr: ["Rotation d'angle π/2 : (x ; y) ↦ (−y ; x).", "A'(−1 ; 3)."], sEn: ["Rotation by π/2: (x, y) ↦ (−y, x).", "A'(−1, 3)."] }),
        tf({ d: 1, points: 1, fr: "3° Une rotation conserve les angles orientés.", en: "3° A rotation preserves directed angles.", ok: true,
          sFr: ["Une rotation est un déplacement : vrai."], sEn: ["A rotation is a direct isometry: true."] }),
      ]),
      B("FM.GRAPHES", "Exercice 3 – Révision (4 points)", "Exercise 3 – Revision (4 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Combien d'arêtes possède le graphe complet à 5 sommets ?", en: "1° How many edges does the complete graph on 5 vertices have?", ans: 10,
          sFr: ["n(n − 1)/2 avec n = 5.", "5 × 4 / 2 = 10."], sEn: ["n(n − 1)/2 with n = 5.", "5 × 4 / 2 = 10."] }),
        tf({ d: 1, points: 2, fr: "2° Le barycentre de (A ; 1) et (B ; 1) est le milieu de [AB].", en: "2° The barycentre of (A, 1) and (B, 1) is the midpoint of [AB].", ok: true,
          sFr: ["Coefficients égaux : isobarycentre, donc milieu. Vrai."], sEn: ["Equal weights: the midpoint. True."] }),
      ]),
    ]),
    partB(5, [
      B("MATH.PROD_SCAL", "Situation – La parcelle d'Ebolowa (5 points)", "Situation – The Ebolowa plot (5 marks)",
        "Un géomètre mesure une parcelle triangulaire ABC : AB = 80 m, AC = 60 m et l'angle BAC mesure 60° (voir la figure ci-dessous).", "A surveyor measures a triangular plot ABC: AB = 80 m, AC = 60 m and angle BAC is 60° (see the figure below).", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule la longueur de la clôture BC, en m, arrondie au centième.", en: "Task 1: calculate the length of fence BC, in m, to the nearest hundredth.", ans: 72.11, tol: 0.001,
          sFr: ["BC² = 80² + 60² − 2 × 80 × 60 × cos 60° = 6 400 + 3 600 − 4 800 = 5 200.", "BC = √5 200 ≈ 72,11 m."], sEn: ["BC² = 80² + 60² − 2 × 80 × 60 × cos 60° = 6,400 + 3,600 − 4,800 = 5,200.", "BC = √5,200 ≈ 72.11 m."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : calcule l'aire de la parcelle, en m², arrondie au centième.", en: "Task 2: calculate the area of the plot, in m², to the nearest hundredth.", ans: 2078.46, tol: 0.001,
          sFr: ["Aire = ½ × AB × AC × sin 60°.", "= 2 400 × 0,8660 ≈ 2 078,46 m²."], sEn: ["Area = ½ × AB × AC × sin 60°.", "= 2,400 × 0.8660 ≈ 2,078.46 m²."] }),
      ], { svg: FIG_PARCELLE, altFr: "Parcelle triangulaire ABC avec AB = 80 m, AC = 60 m et l'angle BAC de 60° ; la clôture [BC] est en vert.", altEn: "Triangular plot ABC with AB = 80 m, AC = 60 m and angle BAC of 60°; the fence [BC] is in green." }),
    ]),
  ]),
  seq("CL_1ERE", "MATH", 3, 120, [
    partA(15, [
      B("MATH.TRIGO", "Exercice 1 – Formules d'addition (5 points)", "Exercise 1 – Addition formulae (5 marks)", "", "", [
        mcq({ d: 2, points: 2, fr: "1° En écrivant π/12 = π/3 − π/4, cos(π/12) vaut :", en: "1° Writing π/12 = π/3 − π/4, cos(π/12) equals:", c: ["(√6 + √2)/4", "(√6 − √2)/4", "√3/2", "(√2 + 1)/2"], ok: 0,
          sFr: ["cos(a − b) = cos a cos b + sin a sin b = ½ × √2/2 + √3/2 × √2/2.", "= (√2 + √6)/4 ≈ 0,966."], sEn: ["cos(a − b) = cos a cos b + sin a sin b = ½ × √2/2 + √3/2 × √2/2.", "= (√2 + √6)/4 ≈ 0.966."] }),
        num({ d: 1, points: 2, fr: "2° sin x = 0,6 et cos x = 0,8. Calcule sin 2x.", en: "2° sin x = 0.6 and cos x = 0.8. Calculate sin 2x.", ans: 0.96,
          sFr: ["sin 2x = 2 sin x cos x.", "= 2 × 0,6 × 0,8 = 0,96."], sEn: ["sin 2x = 2 sin x cos x.", "= 2 × 0.6 × 0.8 = 0.96."] }),
        tf({ d: 1, points: 1, fr: "3° Pour tout réel x, cos 2x = 1 − 2 sin² x.", en: "3° For every real x, cos 2x = 1 − 2 sin² x.", ok: true,
          sFr: ["cos 2x = cos² x − sin² x = 1 − 2 sin² x : vrai."], sEn: ["cos 2x = cos² x − sin² x = 1 − 2 sin² x: true."] }),
      ]),
      B("FM.EQ_TRIGO", "Exercice 2 – Équations trigonométriques (6 points)", "Exercise 2 – Trigonometric equations (6 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Les solutions de cos x = 1/2 dans [0 ; 2π[ sont :", en: "1° The solutions of cos x = 1/2 in [0, 2π[ are:", c: ["π/3 et 5π/3", "π/6 et 5π/6", "π/3 et 2π/3", "π/3 seulement"], ok: 0,
          sFr: ["cos x = cos(π/3) ⇔ x = ±π/3 + 2kπ.", "Dans [0 ; 2π[ : π/3 et 5π/3."], sEn: ["cos x = cos(π/3) ⇔ x = ±π/3 + 2kπ.", "In [0, 2π[: π/3 and 5π/3."] }),
        num({ d: 2, points: 2, fr: "2° Combien de solutions l'équation sin 2x = 0 a-t-elle dans [0 ; 2π[ ?", en: "2° How many solutions does sin 2x = 0 have in [0, 2π[?", ans: 4,
          sFr: ["2x = kπ ⇔ x = kπ/2.", "x ∈ {0 ; π/2 ; π ; 3π/2} : 4 solutions."], sEn: ["2x = kπ ⇔ x = kπ/2.", "x ∈ {0, π/2, π, 3π/2}: 4 solutions."] }),
        mcq({ d: 2, points: 2, fr: "3° √3 cos x + sin x s'écrit :", en: "3° √3 cos x + sin x can be written:", c: ["2 cos(x − π/6)", "2 cos(x + π/6)", "2 sin(x − π/3)", "√3 cos(x − π/6)"], ok: 0,
          sFr: ["√(3 + 1) = 2 ; √3 cos x + sin x = 2(cos π/6 cos x + sin π/6 sin x).", "= 2 cos(x − π/6)."], sEn: ["√(3 + 1) = 2; √3 cos x + sin x = 2(cos π/6 cos x + sin π/6 sin x).", "= 2 cos(x − π/6)."] }),
      ]),
      B("MATH.PROD_SCAL", "Exercice 3 – Révision (4 points)", "Exercise 3 – Revision (4 marks)", "", "", [
        tf({ d: 1, points: 2, fr: "1° Les vecteurs u→(1 ; 2) et v→(−2 ; 1) sont orthogonaux.", en: "1° The vectors u→(1, 2) and v→(−2, 1) are orthogonal.", ok: true,
          sFr: ["u→ · v→ = −2 + 2 = 0 : vrai."], sEn: ["u→ · v→ = −2 + 2 = 0: true."] }),
        num({ d: 1, points: 2, fr: "2° La rotation de centre O et d'angle π transforme (2 ; −3) en M'. Donne l'abscisse de M'.", en: "2° The rotation with centre O and angle π maps (2, −3) to M'. Give the x-coordinate of M'.", ans: -2,
          sFr: ["La rotation d'angle π est la symétrie centrale de centre O : (x ; y) ↦ (−x ; −y).", "M'(−2 ; 3)."], sEn: ["Rotation by π is the point reflection in O: (x, y) ↦ (−x, −y).", "M'(−2, 3)."] }),
      ]),
    ]),
    partB(5, [
      B("FM.EQ_TRIGO", "Situation – La tension du secteur (5 points)", "Situation – Mains voltage (5 marks)",
        "La tension délivrée par le réseau électrique est modélisée par u(t) = 220√2 sin(100πt), t en secondes, u en volts.", "The mains voltage is modelled by u(t) = 220√2 sin(100πt), t in seconds, u in volts.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule u(1/600), en V, arrondi au centième.", en: "Task 1: calculate u(1/600), in V, to the nearest hundredth.", ans: 155.56, tol: 0.001,
          sFr: ["100π × 1/600 = π/6 et sin(π/6) = 0,5.", "u = 220√2 × 0,5 = 110√2 ≈ 155,56 V."], sEn: ["100π × 1/600 = π/6 and sin(π/6) = 0.5.", "u = 220√2 × 0.5 = 110√2 ≈ 155.56 V."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : à quel premier instant t > 0 la tension s'annule-t-elle, en s ?", en: "Task 2: at what first instant t > 0 is the voltage zero, in s?", ans: 0.01,
          sFr: ["sin(100πt) = 0 ⇔ 100πt = kπ.", "Premier t > 0 : t = 1/100 = 0,01 s."], sEn: ["sin(100πt) = 0 ⇔ 100πt = kπ.", "First t > 0: t = 1/100 = 0.01 s."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "MATH", 4, 120, [
    partA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (5 points)", "Exercise 1 – Quadratics (5 marks)", "On considère f(x) = −2x² + 8x − 6.", "Consider f(x) = −2x² + 8x − 6.", [
        num({ d: 1, points: 1, fr: "1° Calcule le discriminant de f(x).", en: "1° Calculate the discriminant of f(x).", ans: 16,
          sFr: ["Δ = 64 − 4 × (−2) × (−6).", "= 64 − 48 = 16."], sEn: ["Δ = 64 − 4 × (−2) × (−6).", "= 64 − 48 = 16."] }),
        mcq({ d: 1, points: 2, fr: "2° Les racines de f sont :", en: "2° The roots of f are:", c: ["1 et 3", "−1 et −3", "2 et 4", "−1 et 3"], ok: 0,
          sFr: ["x = (−8 ± 4) / (−4).", "x = 1 ou x = 3."], sEn: ["x = (−8 ± 4) / (−4).", "x = 1 or x = 3."] }),
        num({ d: 2, points: 2, fr: "3° Calcule le maximum de f.", en: "3° Calculate the maximum of f.", ans: 2,
          sFr: ["Sommet en x = −b/(2a) = 2.", "f(2) = −8 + 16 − 6 = 2."], sEn: ["Vertex at x = −b/(2a) = 2.", "f(2) = −8 + 16 − 6 = 2."] }),
      ]),
      B("PF.MATH.LIMITES_1", "Exercice 2 – Limites et continuité (6 points)", "Exercise 2 – Limits and continuity (6 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Calcule la limite en +∞ de (3x² − x) / (x² + 1).", en: "1° Calculate the limit at +∞ of (3x² − x) / (x² + 1).", ans: 3,
          sFr: ["En +∞, on garde les termes de plus haut degré : 3x² / x².", "Limite 3."], sEn: ["At +∞, keep the highest-degree terms: 3x² / x².", "Limit 3."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la limite en 2 de (x² − 4) / (x − 2).", en: "2° Calculate the limit at 2 of (x² − 4) / (x − 2).", ans: 4,
          sFr: ["(x² − 4)/(x − 2) = x + 2 pour x ≠ 2.", "Limite 2 + 2 = 4."], sEn: ["(x² − 4)/(x − 2) = x + 2 for x ≠ 2.", "Limit 2 + 2 = 4."] }),
        mcq({ d: 1, points: 1, fr: "3° La limite de 1/x quand x tend vers 0 par valeurs positives est :", en: "3° The limit of 1/x as x tends to 0 from above is:", c: ["+∞", "0", "−∞", "1"], ok: 0,
          sFr: ["1/x devient arbitrairement grand pour x > 0 proche de 0."], sEn: ["1/x becomes arbitrarily large for x > 0 near 0."] }),
        tf({ d: 1, points: 1, fr: "4° La fonction valeur absolue est continue en 0.", en: "4° The absolute-value function is continuous at 0.", ok: true,
          sFr: ["|x| tend vers 0 = |0| quand x tend vers 0 : vrai (même si elle n'y est pas dérivable)."], sEn: ["|x| tends to 0 = |0| as x tends to 0: true (though it is not differentiable there)."] }),
      ]),
      B("MATH.TRIGO", "Exercice 3 – Révision : trigonométrie (4 points)", "Exercise 3 – Revision: trigonometry (4 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° Calcule cos²(π/8) − sin²(π/8), arrondi au dix-millième.", en: "1° Calculate cos²(π/8) − sin²(π/8), to 4 decimal places.", ans: 0.7071, tol: 0.001,
          sFr: ["cos² a − sin² a = cos 2a.", "= cos(π/4) = √2/2 ≈ 0,7071."], sEn: ["cos² a − sin² a = cos 2a.", "= cos(π/4) = √2/2 ≈ 0.7071."] }),
        tf({ d: 1, points: 2, fr: "2° Pour tout réel x, sin(π − x) = sin x.", en: "2° For every real x, sin(π − x) = sin x.", ok: true,
          sFr: ["Angles supplémentaires : même sinus. Vrai."], sEn: ["Supplementary angles have the same sine. True."] }),
      ]),
    ]),
    partB(5, [
      B("MATH.SECOND_DEGRE", "Situation – La briqueterie de Garoua (5 points)", "Situation – The Garoua brickworks (5 marks)",
        "Le bénéfice d'une briqueterie est B(x) = −2x² + 80x − 600 (en milliers de FCFA), où x est le nombre de centaines de briques produites par jour.",
        "A brickworks' profit is B(x) = −2x² + 80x − 600 (in thousands of FCFA), where x is the number of hundreds of bricks made per day.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule le bénéfice maximal, en milliers de FCFA.", en: "Task 1: calculate the maximum profit, in thousands of FCFA.", ans: 200,
          sFr: ["Le maximum est atteint en x = −80/(−4) = 20.", "B(20) = −800 + 1 600 − 600 = 200."], sEn: ["The maximum is at x = −80/(−4) = 20.", "B(20) = −800 + 1,600 − 600 = 200."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : quelle production minimale x rend le bénéfice positif ou nul ?", en: "Task 2: what minimum production x makes the profit zero or positive?", ans: 10,
          sFr: ["B(x) ≥ 0 ⇔ x² − 40x + 300 ≤ 0, de racines 10 et 30.", "B(x) ≥ 0 sur [10 ; 30] : production minimale x = 10."], sEn: ["B(x) ≥ 0 ⇔ x² − 40x + 300 ≤ 0, with roots 10 and 30.", "B(x) ≥ 0 on [10, 30]: minimum production x = 10."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "MATH", 5, 120, [
    partA(15, [
      B("MATH.DERIV1", "Exercice 1 – Dérivation (6 points)", "Exercise 1 – Differentiation (6 marks)", "On considère f(x) = x³ − 3x + 1.", "Consider f(x) = x³ − 3x + 1.", [
        num({ d: 1, points: 2, fr: "1° Calcule f'(2).", en: "1° Calculate f'(2).", ans: 9,
          sFr: ["f'(x) = 3x² − 3.", "f'(2) = 12 − 3 = 9."], sEn: ["f'(x) = 3x² − 3.", "f'(2) = 12 − 3 = 9."] }),
        mcq({ d: 2, points: 2, fr: "2° La tangente à la courbe de f au point d'abscisse 1 a pour équation :", en: "2° The tangent to the curve of f at x = 1 has equation:", c: ["y = −1", "y = 1", "y = −x", "y = 3x − 4"], ok: 0,
          sFr: ["f(1) = −1 et f'(1) = 0.", "y = f'(1)(x − 1) + f(1) = −1."], sEn: ["f(1) = −1 and f'(1) = 0.", "y = f'(1)(x − 1) + f(1) = −1."] }),
        mcq({ d: 2, points: 2, fr: "3° f est décroissante sur :", en: "3° f is decreasing on:", c: ["[−1 ; 1]", "[1 ; +∞[", "]−∞ ; −1]", "ℝ"], ok: 0,
          sFr: ["f'(x) = 3(x − 1)(x + 1) ≤ 0 entre les racines.", "f décroît sur [−1 ; 1]."], sEn: ["f'(x) = 3(x − 1)(x + 1) ≤ 0 between the roots.", "f decreases on [−1, 1]."] }),
      ]),
      B("FM.FONC_RAT", "Exercice 2 – Fonction rationnelle (5 points)", "Exercise 2 – Rational function (5 marks)", "On considère g(x) = (2x + 1) / (x − 1).", "Consider g(x) = (2x + 1) / (x − 1).", [
        mcq({ d: 1, points: 1, fr: "1° La courbe de g a pour asymptote verticale :", en: "1° The curve of g has vertical asymptote:", c: ["x = 1", "x = −1", "y = 2", "x = 2"], ok: 0,
          sFr: ["Le dénominateur s'annule en 1, pas le numérateur."], sEn: ["The denominator is zero at 1, the numerator is not."] }),
        num({ d: 1, points: 2, fr: "2° La courbe a une asymptote horizontale y = b. Donne b.", en: "2° The curve has a horizontal asymptote y = b. Give b.", ans: 2,
          sFr: ["En ±∞, g(x) se comporte comme 2x / x.", "b = 2."], sEn: ["At ±∞, g(x) behaves like 2x / x.", "b = 2."] }),
        num({ d: 2, points: 2, fr: "3° Calcule g'(2).", en: "3° Calculate g'(2).", ans: -3,
          sFr: ["g'(x) = [2(x − 1) − (2x + 1)] / (x − 1)² = −3 / (x − 1)².", "g'(2) = −3."], sEn: ["g'(x) = [2(x − 1) − (2x + 1)] / (x − 1)² = −3 / (x − 1)².", "g'(2) = −3."] }),
      ]),
      B("MATH.DERIV1", "Exercice 3 – Variations (4 points)", "Exercise 3 – Variations (4 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° h(x) = x + 1/x sur ]0 ; +∞[. Donne le minimum de h.", en: "1° h(x) = x + 1/x on ]0, +∞[. Give the minimum of h.", ans: 2,
          sFr: ["h'(x) = 1 − 1/x² s'annule en x = 1 et change de signe (− puis +).", "Minimum h(1) = 2."], sEn: ["h'(x) = 1 − 1/x² is zero at x = 1 and changes sign (− then +).", "Minimum h(1) = 2."] }),
        tf({ d: 2, points: 2, fr: "2° Le point Ω(1 ; 2) est centre de symétrie de la courbe de g(x) = (2x + 1) / (x − 1).", en: "2° The point Ω(1, 2) is a centre of symmetry of the curve of g(x) = (2x + 1) / (x − 1).", ok: true,
          sFr: ["g(x) = 2 + 3/(x − 1) : courbe de 3/x translatée.", "Le centre est l'intersection des asymptotes, Ω(1 ; 2) : vrai."], sEn: ["g(x) = 2 + 3/(x − 1): the curve of 3/x translated.", "The centre is where the asymptotes meet, Ω(1, 2): true."] }),
      ]),
    ]),
    partB(5, [
      B("MATH.DERIV1", "Situation – La boîte en carton (5 points)", "Situation – The cardboard box (5 marks)",
        "Une imprimerie de Douala fabrique des boîtes sans couvercle à partir de feuilles carrées de 12 cm de côté : on découpe un carré de côté x à chaque coin. Le volume est V(x) = x(12 − 2x)², pour 0 < x < 6.",
        "A printer in Douala makes open boxes from square 12 cm sheets: a square of side x is cut from each corner. The volume is V(x) = x(12 − 2x)², for 0 < x < 6.", [
        num({ d: 2, points: 2, fr: "Tâche 1 : pour quelle valeur de x le volume est-il maximal, en cm ?", en: "Task 1: for which value of x is the volume greatest, in cm?", ans: 2,
          sFr: ["V'(x) = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x).", "Sur ]0 ; 6[, V' s'annule en x = 2 et passe de + à − : maximum en x = 2."], sEn: ["V'(x) = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x).", "On ]0, 6[, V' is zero at x = 2 and goes from + to −: maximum at x = 2."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : calcule ce volume maximal V(2), en cm³.", en: "Task 2: calculate this maximum volume V(2), in cm³.", ans: 128,
          sFr: ["V(2) = 2 × (12 − 4)².", "= 2 × 64 = 128 cm³."], sEn: ["V(2) = 2 × (12 − 4)².", "= 2 × 64 = 128 cm³."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "MATH", 6, 120, [
    partA(15, [
      B("MATH.SUITES1", "Exercice 1 – Suites (6 points)", "Exercise 1 – Sequences (6 marks)", "(uₙ) est arithmétique de premier terme u₀ = 5 et de raison 3 ; (vₙ) est géométrique de premier terme v₀ = 2 et de raison 3.",
        "(uₙ) is arithmetic with first term u₀ = 5 and common difference 3; (vₙ) is geometric with first term v₀ = 2 and ratio 3.", [
        num({ d: 1, points: 2, fr: "1° Calcule u₁₀.", en: "1° Calculate u₁₀.", ans: 35,
          sFr: ["uₙ = u₀ + n r.", "u₁₀ = 5 + 30 = 35."], sEn: ["uₙ = u₀ + n r.", "u₁₀ = 5 + 30 = 35."] }),
        num({ d: 2, points: 2, fr: "2° Calcule S = u₀ + u₁ + … + u₁₀ (on admet u₁₀ = 35).", en: "2° Calculate S = u₀ + u₁ + … + u₁₀ (given u₁₀ = 35).", ans: 220,
          sFr: ["11 termes : S = 11 × (u₀ + u₁₀) / 2.", "S = 11 × 40 / 2 = 220."], sEn: ["11 terms: S = 11 × (u₀ + u₁₀) / 2.", "S = 11 × 40 / 2 = 220."] }),
        num({ d: 1, points: 2, fr: "3° Calcule v₄.", en: "3° Calculate v₄.", ans: 162,
          sFr: ["vₙ = v₀ × qⁿ.", "v₄ = 2 × 81 = 162."], sEn: ["vₙ = v₀ × qⁿ.", "v₄ = 2 × 81 = 162."] }),
      ]),
      B("MATH.DENOMBR", "Exercice 2 – Dénombrement (5 points)", "Exercise 2 – Counting (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° De combien de façons peut-on choisir 3 élèves parmi 8 pour une équipe (sans ordre) ?", en: "1° In how many ways can 3 pupils be chosen from 8 for a team (order not important)?", ans: 56,
          sFr: ["C(8 ; 3) = 8 × 7 × 6 / (3 × 2 × 1).", "= 56."], sEn: ["C(8, 3) = 8 × 7 × 6 / (3 × 2 × 1).", "= 56."] }),
        num({ d: 1, points: 2, fr: "2° Six coureurs disputent une course. Combien de podiums (1er, 2e) différents sont possibles ?", en: "2° Six runners race. How many different (1st, 2nd) placings are possible?", ans: 30,
          sFr: ["Arrangements : A(6 ; 2) = 6 × 5.", "= 30."], sEn: ["Arrangements: A(6, 2) = 6 × 5.", "= 30."] }),
        tf({ d: 1, points: 1, fr: "3° 0! = 1.", en: "3° 0! = 1.", ok: true,
          sFr: ["Convention : 0! = 1. Vrai."], sEn: ["Convention: 0! = 1. True."] }),
      ]),
      B("PF.MATH.ESPACE_SPHERE", "Exercice 3 – Géométrie de l'espace (4 points)", "Exercise 3 – 3D geometry (4 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° Calcule le rayon de la sphère d'équation x² + y² + z² − 2x + 4y − 4 = 0.", en: "1° Calculate the radius of the sphere x² + y² + z² − 2x + 4y − 4 = 0.", ans: 3,
          sFr: ["(x − 1)² + (y + 2)² + z² = 4 + 1 + 4 = 9.", "Rayon 3."], sEn: ["(x − 1)² + (y + 2)² + z² = 4 + 1 + 4 = 9.", "Radius 3."] }),
        num({ d: 1, points: 2, fr: "2° Calcule la distance entre A(1 ; 2 ; 3) et B(3 ; 3 ; 5).", en: "2° Calculate the distance between A(1, 2, 3) and B(3, 3, 5).", ans: 3,
          sFr: ["AB² = 4 + 1 + 4 = 9.", "AB = 3."], sEn: ["AB² = 4 + 1 + 4 = 9.", "AB = 3."] }),
      ]),
    ]),
    partB(5, [
      B("MATH.SUITES1", "Situation – L'épargne de Mireille (5 points)", "Situation – Mireille's savings (5 marks)",
        "À Bertoua, Mireille épargne 500 FCFA la 1re semaine, puis 100 FCFA de plus chaque semaine que la précédente.", "In Bertoua, Mireille saves 500 FCFA in week 1, then 100 FCFA more each week than the week before.", [
        num({ d: 1, points: 2, fr: "Tâche 1 : combien épargne-t-elle la 10e semaine, en FCFA ?", en: "Task 1: how much does she save in week 10, in FCFA?", ans: 1400,
          sFr: ["Suite arithmétique : uₙ = 500 + (n − 1) × 100.", "u₁₀ = 500 + 900 = 1 400 FCFA."], sEn: ["Arithmetic sequence: uₙ = 500 + (n − 1) × 100.", "u₁₀ = 500 + 900 = 1,400 FCFA."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : quel est le total épargné après 20 semaines, en FCFA ?", en: "Task 2: what is the total saved after 20 weeks, in FCFA?", ans: 29000,
          sFr: ["u₂₀ = 500 + 19 × 100 = 2 400.", "S = 20 × (500 + 2 400) / 2 = 29 000 FCFA."], sEn: ["u₂₀ = 500 + 19 × 100 = 2,400.", "S = 20 × (500 + 2,400) / 2 = 29,000 FCFA."] }),
      ]),
    ]),
  ]),
];

// ─── 1ère : physique (40 points, 2 h) ───────────────────────────────────────────────────────────────────────────
const PHY_1ERE: PaperSeed[] = [
  seq("CL_1ERE", "PHY", 1, 120, [
    partA(24, [
      B("PHY.ENERGIE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le travail d'une force constante F→ sur un déplacement AB→ est :", en: "1° The work of a constant force F→ over a displacement AB→ is:", c: ["W = F × AB × cos α", "W = F × AB × sin α", "W = F / AB", "W = ½ F AB²"], ok: 0,
          sFr: ["W = F→ · AB→ = F × AB × cos α, α étant l'angle entre F→ et AB→."], sEn: ["W = F→ · AB→ = F × AB × cos α, α being the angle between F→ and AB→."] }),
        tf({ d: 1, points: 2, fr: "2° Le travail du poids ne dépend pas du chemin suivi.", en: "2° The work done by weight does not depend on the path taken.", ok: true,
          sFr: ["W = m g (z_A − z_B) : seule la dénivellation compte. Vrai."], sEn: ["W = m g (z_A − z_B): only the height difference matters. True."] }),
        mcq({ d: 1, points: 2, fr: "3° L'unité de la puissance est :", en: "3° The unit of power is:", c: [t("le watt", "the watt"), t("le joule", "the joule"), t("le newton", "the newton"), t("le pascal", "the pascal")], ok: 0,
          sFr: ["P = W / t : J/s = W (watt)."], sEn: ["P = W / t: J/s = W (watt)."] }),
        mcq({ d: 1, points: 2, fr: "4° Le travail d'une force perpendiculaire au déplacement est :", en: "4° The work of a force perpendicular to the displacement is:", c: [t("nul", "zero"), t("maximal", "maximum"), t("moteur", "positive"), t("égal à F × AB", "equal to F × AB")], ok: 0,
          sFr: ["cos 90° = 0, donc W = 0."], sEn: ["cos 90° = 0, so W = 0."] }),
      ]),
      B("PHY.ENERGIE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "On prend g = 10 N/kg.", "Take g = 10 N/kg.", [
        num({ d: 1, points: 4, fr: "1° Un objet de 5 kg tombe de 3 m. Calcule le travail de son poids, en J.", en: "1° A 5 kg object falls 3 m. Calculate the work done by its weight, in J.", ans: 150,
          sFr: ["W = m g h.", "= 5 × 10 × 3 = 150 J (travail moteur)."], sEn: ["W = m g h.", "= 5 × 10 × 3 = 150 J (positive work)."] }),
        num({ d: 1, points: 4, fr: "2° Une force de 50 N fait un angle de 60° avec un déplacement de 10 m. Calcule son travail, en J.", en: "2° A 50 N force makes a 60° angle with a 10 m displacement. Calculate its work, in J.", ans: 250,
          sFr: ["W = F × d × cos 60°.", "= 50 × 10 × 0,5 = 250 J."], sEn: ["W = F × d × cos 60°.", "= 50 × 10 × 0.5 = 250 J."] }),
      ]),
      B("PHY.ENERGIE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "On prend g = 10 N/kg.", "Take g = 10 N/kg.", [
        num({ d: 2, points: 4, fr: "1° Un moteur soulève une charge de 200 kg de 15 m en 30 s à vitesse constante. Calcule sa puissance utile, en W.", en: "1° A motor lifts a 200 kg load by 15 m in 30 s at constant speed. Calculate its useful power, in W.", ans: 1000,
          sFr: ["W = m g h = 200 × 10 × 15 = 30 000 J.", "P = 30 000 / 30 = 1 000 W."], sEn: ["W = m g h = 200 × 10 × 15 = 30,000 J.", "P = 30,000 / 30 = 1,000 W."] }),
        num({ d: 2, points: 4, fr: "2° Un couple de moment 20 N·m fait tourner un arbre de 10 tours. Calcule son travail, en J, arrondi au dixième.", en: "2° A torque of 20 N·m turns a shaft through 10 turns. Calculate its work, in J, to the nearest tenth.", ans: 1256.6, tol: 0.001,
          sFr: ["W = M × θ avec θ = 10 × 2π rad.", "W = 20 × 20π ≈ 1 256,6 J."], sEn: ["W = M × θ with θ = 10 × 2π rad.", "W = 20 × 20π ≈ 1,256.6 J."] }),
      ]),
    ]),
    partB(16, [
      B("PHY.ENERGIE", "Situation – Les porteurs du port de Douala (16 points)", "Situation – The Douala port porters (16 marks)",
        "Au port de Douala, un porteur monte des sacs de 50 kg sur une rampe de 6 m inclinée de 30° sur l'horizontale. Il monte 40 sacs en 1 h. On prend g = 10 N/kg. Le schéma ci-dessous représente la rampe.",
        "At Douala port, a porter carries 50 kg bags up a 6 m ramp inclined at 30° to the horizontal. He carries 40 bags in 1 h. Take g = 10 N/kg. The diagram below shows the ramp.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule le travail du poids d'un sac lors de la montée, en J.", en: "Task 1: calculate the work done by the weight of one bag during the climb, in J.", ans: -1500,
          sFr: ["Hauteur gagnée : h = 6 × sin 30° = 3 m.", "W = −m g h = −50 × 10 × 3 = −1 500 J (travail résistant)."], sEn: ["Height gained: h = 6 × sin 30° = 3 m.", "W = −m g h = −50 × 10 × 3 = −1,500 J (resistive work)."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : il doit fournir au moins 1 500 J par sac. Calcule la puissance moyenne minimale qu'il développe, en W, arrondie au centième.", en: "Task 2: he must supply at least 1,500 J per bag. Calculate the minimum average power he develops, in W, to the nearest hundredth.", ans: 16.67, tol: 0.001,
          sFr: ["Énergie : 40 × 1 500 = 60 000 J en 3 600 s.", "P = 60 000 / 3 600 ≈ 16,67 W."], sEn: ["Energy: 40 × 1,500 = 60,000 J in 3,600 s.", "P = 60,000 / 3,600 ≈ 16.67 W."] }),
      ], { svg: FIG_PORTEUR, altFr: "Rampe de 6 m (en vert) inclinée de 30° sur l'horizontale, avec un sac de 50 kg posé dessus.", altEn: "6 m ramp (in green) inclined at 30° to the horizontal, with a 50 kg bag on it." }),
    ]),
  ]),
  seq("CL_1ERE", "PHY", 2, 120, [
    partA(24, [
      B("PHY.ENERGIE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° L'énergie cinétique d'un solide en translation est :", en: "1° The kinetic energy of a body in translation is:", c: ["½ m v²", "m g z", "m v", "½ k x²"], ok: 0,
          sFr: ["Ec = ½ m v², en joules."], sEn: ["Ek = ½ m v², in joules."] }),
        tf({ d: 1, points: 2, fr: "2° La variation d'énergie cinétique d'un solide est égale à la somme des travaux des forces qui s'exercent sur lui.", en: "2° The change in kinetic energy of a body equals the sum of the work done by the forces on it.", ok: true,
          sFr: ["Énoncé du théorème de l'énergie cinétique : vrai."], sEn: ["Statement of the work–energy theorem: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Lors d'un choc élastique :", en: "3° In an elastic collision:", c: [t("l'énergie cinétique totale se conserve", "total kinetic energy is conserved"), t("les solides restent accrochés", "the bodies stick together"), t("la quantité de mouvement disparaît", "momentum disappears"), t("toute l'énergie devient chaleur", "all energy becomes heat")], ok: 0,
          sFr: ["Définition : un choc élastique conserve l'énergie cinétique (et la quantité de mouvement)."], sEn: ["Definition: an elastic collision conserves kinetic energy (and momentum)."] }),
        mcq({ d: 1, points: 2, fr: "4° Lors de tout choc d'un système isolé, se conserve toujours :", en: "4° In any collision of an isolated system, what is always conserved is:", c: [t("la quantité de mouvement", "momentum"), t("l'énergie cinétique", "kinetic energy"), t("la vitesse de chaque solide", "each body's speed"), t("la forme des solides", "the bodies' shape")], ok: 0,
          sFr: ["La quantité de mouvement totale se conserve ; l'énergie cinétique seulement si le choc est élastique."], sEn: ["Total momentum is conserved; kinetic energy only if the collision is elastic."] }),
      ]),
      B("PHY.ENERGIE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "On prend g = 10 N/kg.", "Take g = 10 N/kg.", [
        num({ d: 1, points: 4, fr: "1° Calcule l'énergie cinétique d'une voiture de 1 000 kg roulant à 20 m/s, en J.", en: "1° Calculate the kinetic energy of a 1,000 kg car moving at 20 m/s, in J.", ans: 200000,
          sFr: ["Ec = ½ × 1 000 × 20².", "= 200 000 J."], sEn: ["Ek = ½ × 1,000 × 20².", "= 200,000 J."] }),
        num({ d: 2, points: 4, fr: "2° Une balle lâchée sans vitesse tombe de 5 m (frottements négligés). Calcule sa vitesse à l'arrivée au sol, en m/s.", en: "2° A ball released from rest falls 5 m (no friction). Calculate its speed on reaching the ground, in m/s.", ans: 10,
          sFr: ["Théorème de l'énergie cinétique : ½ m v² = m g h.", "v = √(2 × 10 × 5) = 10 m/s."], sEn: ["Work–energy theorem: ½ m v² = m g h.", "v = √(2 × 10 × 5) = 10 m/s."] }),
      ]),
      B("PF.PHY.QDM_CHOCS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Un chariot A de 2 kg roulant à 6 m/s heurte un chariot B de 1 kg immobile ; ils restent accrochés.", "Trolley A (2 kg) moving at 6 m/s hits trolley B (1 kg) at rest; they stick together.", [
        num({ d: 2, points: 4, fr: "1° Calcule la vitesse de l'ensemble après le choc, en m/s.", en: "1° Calculate the speed of the pair after the collision, in m/s.", ans: 4,
          sFr: ["Conservation : 2 × 6 = 3 × v.", "v = 4 m/s."], sEn: ["Conservation: 2 × 6 = 3 × v.", "v = 4 m/s."] }),
        num({ d: 2, points: 4, fr: "2° Avec v = 4 m/s après le choc, calcule l'énergie cinétique perdue, en J.", en: "2° With v = 4 m/s after the collision, calculate the kinetic energy lost, in J.", ans: 12,
          sFr: ["Avant : ½ × 2 × 36 = 36 J ; après : ½ × 3 × 16 = 24 J.", "Perte : 12 J (choc mou)."], sEn: ["Before: ½ × 2 × 36 = 36 J; after: ½ × 3 × 16 = 24 J.", "Loss: 12 J (inelastic collision)."] }),
      ]),
    ]),
    partB(16, [
      B("PHY.ENERGIE", "Situation – Freinage sur la route d'Édéa (16 points)", "Situation – Braking on the Edea road (16 marks)",
        "Sur la route Douala–Édéa, un car de 10 000 kg roule à 72 km/h. En cas d'urgence, ses freins exercent une force résistante constante de 50 000 N.",
        "On the Douala–Edea road, a 10,000 kg coach travels at 72 km/h. In an emergency, its brakes exert a constant resistive force of 50,000 N.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la distance de freinage, en m.", en: "Task 1: calculate the braking distance, in m.", ans: 40,
          sFr: ["v = 20 m/s, Ec = ½ × 10 000 × 400 = 2 000 000 J.", "0 − Ec = −F × d, donc d = 2 000 000 / 50 000 = 40 m."], sEn: ["v = 20 m/s, Ek = ½ × 10,000 × 400 = 2,000,000 J.", "0 − Ek = −F × d, so d = 2,000,000 / 50,000 = 40 m."] }),
        essay({ d: 2, fr: "Tâche 2 : le chauffeur veut rouler à 144 km/h « pour gagner du temps ». Explique, avec le théorème de l'énergie cinétique, pourquoi c'est dangereux.", en: "Task 2: the driver wants to drive at 144 km/h “to save time”. Explain with the work–energy theorem why this is dangerous.", rubric: grid(3, 3, 2),
          sFr: ["La distance de freinage d = Ec / F est proportionnelle à v².", "En doublant la vitesse (20 → 40 m/s), Ec et la distance sont multipliées par 4 : 160 m au lieu de 40 m, ce qui rend l'arrêt impossible face à un obstacle proche."],
          sEn: ["The braking distance d = Ek / F is proportional to v².", "Doubling the speed (20 → 40 m/s) multiplies Ek and the distance by 4: 160 m instead of 40 m, making it impossible to stop before a nearby obstacle."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "PHY", 3, 120, [
    partA(24, [
      B("FS.PHY.CALORIMETRIE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° L'énergie potentielle de pesanteur d'un solide à l'altitude z (origine au sol) est :", en: "1° The gravitational potential energy of a body at height z (origin at ground) is:", c: ["m g z", "½ m v²", "m z / g", "g z"], ok: 0,
          sFr: ["Epp = m g z."], sEn: ["Ep = m g z."] }),
        tf({ d: 1, points: 2, fr: "2° En l'absence de frottements, l'énergie mécanique d'un solide se conserve.", en: "2° Without friction, the mechanical energy of a body is conserved.", ok: true,
          sFr: ["Seul le poids travaille : Em = Ec + Epp constante. Vrai."], sEn: ["Only weight does work: Em = Ek + Ep is constant. True."] }),
        mcq({ d: 1, points: 2, fr: "3° La chaleur reçue par un corps de masse m dont la température varie de Δθ est :", en: "3° The heat received by a body of mass m whose temperature changes by Δθ is:", c: ["Q = m c Δθ", "Q = m L", "Q = c Δθ / m", "Q = m g Δθ"], ok: 0,
          sFr: ["Sans changement d'état, Q = m c Δθ, c étant la capacité thermique massique."], sEn: ["Without change of state, Q = m c Δθ, c being the specific heat capacity."] }),
        mcq({ d: 1, points: 2, fr: "4° La chaleur latente de fusion est l'énergie nécessaire pour :", en: "4° The specific latent heat of fusion is the energy needed to:", c: [t("fondre 1 kg du corps à température constante", "melt 1 kg of the substance at constant temperature"), t("élever 1 kg de 1 °C", "raise 1 kg by 1 °C"), t("vaporiser 1 kg", "vaporise 1 kg"), t("refroidir 1 kg", "cool 1 kg")], ok: 0,
          sFr: ["Définition : Lf = Q / m pour la fusion, à température constante."], sEn: ["Definition: Lf = Q / m for melting, at constant temperature."] }),
      ]),
      B("FS.PHY.CALORIMETRIE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "On prend g = 10 N/kg et c(eau) = 4 180 J·kg⁻¹·°C⁻¹.", "Take g = 10 N/kg and c(water) = 4,180 J·kg⁻¹·°C⁻¹.", [
        num({ d: 1, points: 4, fr: "1° Calcule l'énergie potentielle de pesanteur d'un objet de 2 kg à 15 m du sol, en J.", en: "1° Calculate the gravitational potential energy of a 2 kg object 15 m above the ground, in J.", ans: 300,
          sFr: ["Epp = m g z.", "= 2 × 10 × 15 = 300 J."], sEn: ["Ep = m g z.", "= 2 × 10 × 15 = 300 J."] }),
        num({ d: 1, points: 4, fr: "2° Quelle chaleur faut-il pour chauffer 2 kg d'eau de 20 °C à 70 °C, en J ?", en: "2° How much heat is needed to warm 2 kg of water from 20 °C to 70 °C, in J?", ans: 418000,
          sFr: ["Q = m c Δθ.", "= 2 × 4 180 × 50 = 418 000 J."], sEn: ["Q = m c Δθ.", "= 2 × 4,180 × 50 = 418,000 J."] }),
      ]),
      B("FS.PHY.CALORIMETRIE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "On prend g = 10 N/kg.", "Take g = 10 N/kg.", [
        num({ d: 2, points: 4, fr: "1° On mélange 200 g d'eau à 80 °C et 300 g d'eau à 20 °C dans un calorimètre de capacité négligeable. Calcule la température d'équilibre, en °C.", en: "1° 200 g of water at 80 °C are mixed with 300 g at 20 °C in a calorimeter of negligible capacity. Calculate the final temperature, in °C.", ans: 44,
          sFr: ["Échanges : 0,2 c (θ − 80) + 0,3 c (θ − 20) = 0.", "θ = (0,2 × 80 + 0,3 × 20) / 0,5 = 44 °C."], sEn: ["Exchanges: 0.2 c (θ − 80) + 0.3 c (θ − 20) = 0.", "θ = (0.2 × 80 + 0.3 × 20) / 0.5 = 44 °C."] }),
        num({ d: 2, points: 4, fr: "2° Un enfant glisse sans frottement depuis le haut d'un toboggan de 20 m de dénivelé, sans vitesse initiale. Calcule sa vitesse en bas, en m/s.", en: "2° A child slides without friction from the top of a slide 20 m high, starting at rest. Calculate the speed at the bottom, in m/s.", ans: 20,
          sFr: ["Conservation de Em : m g h = ½ m v².", "v = √(2 × 10 × 20) = 20 m/s."], sEn: ["Conservation of Em: m g h = ½ m v².", "v = √(2 × 10 × 20) = 20 m/s."] }),
      ]),
    ]),
    partB(16, [
      B("FS.PHY.CALORIMETRIE", "Situation – Le réchaud électrique de Maroua (16 points)", "Situation – The electric hotplate in Maroua (16 marks)",
        "À Maroua, une ménagère porte 3 L d'eau (3 kg) de 25 °C à 100 °C sur un réchaud électrique de 1 500 W, de rendement 80 %. c(eau) = 4 180 J·kg⁻¹·°C⁻¹.",
        "In Maroua, a housewife heats 3 L of water (3 kg) from 25 °C to 100 °C on a 1,500 W electric hotplate of 80% efficiency. c(water) = 4,180 J·kg⁻¹·°C⁻¹.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la chaleur reçue par l'eau, en J.", en: "Task 1: calculate the heat received by the water, in J.", ans: 940500,
          sFr: ["Q = m c Δθ = 3 × 4 180 × 75.", "Q = 940 500 J."], sEn: ["Q = m c Δθ = 3 × 4,180 × 75.", "Q = 940,500 J."] }),
        num({ d: 3, points: 8, fr: "Tâche 2 : l'eau devant recevoir 940 500 J, combien de temps faut-il chauffer, en s, arrondi au centième ?", en: "Task 2: the water needing 940,500 J, how long must it be heated, in s, to the nearest hundredth?", ans: 783.75, tol: 0.001,
          sFr: ["Puissance utile : 0,80 × 1 500 = 1 200 W.", "t = 940 500 / 1 200 = 783,75 s (environ 13 min)."], sEn: ["Useful power: 0.80 × 1,500 = 1,200 W.", "t = 940,500 / 1,200 = 783.75 s (about 13 min)."] }),
      ]),
    ]),
  ]),
];

export const PAPERS_SEQ: PaperSeed[] = [...MATH_4E, ...PHY_4E, ...SVT_4E, ...MATH_2NDE, ...PHY_2NDE, ...CHI_2NDE, ...MATH_1ERE, ...PHY_1ERE];
