// Épreuves de séquence de 3e (CL_3E) : maths S1-S6, PCT S1-S6, SVTEEHB S1-S3, français S1-S3, anglais S1-S3.
// Même format que le BEPC, en plus court, limité aux chapitres vus à la séquence (progression de docs/sources/programmes.md).
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { type P, svg, seg, poly, txt, dot, GREEN, DASH, MID, END, SMALL, HL, add, lerp, arrow, triangle, rightMark, angleMark, frame, pyramid, cone } from "./content-papers-bepc.mts";

type Rubric = [string, string, string, number][];

const grid = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence de la production", "Relevance of the answer", a],
  ["concepts", "Maîtrise des concepts", "Command of the concepts", b],
  ["coh", "Cohérence et présentation", "Coherence and presentation", c],
];

const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: PaperBlock["questions"], figure?: PaperBlock["figure"]): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, ...(figure ? { figure } : {}), questions });

// ─── Figures SVG : coordonnées calculées à partir des données de l'énoncé ───────────────────────────────────────
// Thalès, séquence 1 : OA = 10, OB = 7,5, AB = 15 ; OC = 4 sur [OA], OD = 3 sur [OB].
const FIG_THALES_S1 = (() => {
  const [O, A, Bp] = triangle(15, 7.5, 10, 24, [113, 190]);
  const [C, D] = [lerp(O, A, 0.4), lerp(O, Bp, 0.4)];
  return svg(380, 215, poly([O, A, Bp]) + seg(C, D, GREEN) + [O, A, Bp, C, D].map(dot).join("")
    + txt(add(O, [-4, 17]), "O") + txt(add(A, [6, 14]), "A") + txt(add(Bp, [-6, -8]), "B") + txt(add(C, [-4, 17]), "C") + txt(add(D, [-14, -4]), "D"));
})();
// Manguier : bâton de 1,5 m (ombre 2 m), ombre du manguier 12 m, maison à 10 m du pied (14 px par mètre).
const FIG_MANGUIER = (() => {
  const [g0, k, foot, stick] = [200, 14, 180, 384];
  const top: P = [foot, g0 - 9 * k];
  let g = seg([5, g0], [435, g0]) + poly([[40, g0], [40, g0 - 3 * k], [10, g0 - 3 * k], [10, g0]]) + poly([[4, g0 - 3 * k], [25, g0 - 4.5 * k], [46, g0 - 3 * k]]);
  g += seg([foot, g0], top, ` stroke-width="4"`) + `<ellipse cx="${foot}" cy="${top[1] + 24}" rx="26" ry="24"/>` + seg(top, [foot + 12 * k, g0], DASH);
  g += seg([stick, g0], [stick, g0 - 1.5 * k], GREEN) + seg([stick, g0 - 1.5 * k], [stick + 2 * k, g0], DASH);
  g += seg([foot, g0 + 12], [foot + 12 * k, g0 + 12], ` stroke-width="1"`) + txt([foot + 6 * k, g0 + 26], "12 m", MID + SMALL);
  g += seg([40, g0 + 12], [foot, g0 + 12], ` stroke-width="1"`) + txt([110, g0 + 26], "10 m", MID + SMALL);
  g += txt([stick + k, g0 + 16], "2 m", MID + SMALL) + txt([stick - 4, g0 - 1.5 * k - 6], "150 cm", END + SMALL);
  return svg(440, 232, g);
})();
// Trigonométrie, séquence 2 : ABC rectangle en A, AB = 8, BC = 10 (donc AC = 6).
const FIG_TRIGO_S2 = (() => {
  const [A, Bp, C]: P[] = [[40, 170], [40 + 22 * 8, 170], [40, 170 - 22 * 6]];
  return svg(260, 200, poly([A, Bp, C]) + rightMark(A, Bp, C) + angleMark(C, A, Bp, 18) + txt(add(A, [-14, 14]), "A") + txt(add(Bp, [6, 14]), "B")
    + txt(add(C, [-4, -8]), "C") + txt(add(lerp(A, Bp, 0.5), [0, 18]), "8 cm", MID + SMALL) + txt(add(lerp(C, Bp, 0.5), [8, -6]), "10 cm", SMALL));
})();
// Rampe : longueur 5 m, dénivelé 0,6 m (70 px par mètre).
const FIG_RAMPE = (() => {
  const P0: P = [40, 120];
  const Q: P = [40 + 70 * Math.sqrt(25 - 0.36), 120];
  const R: P = [Q[0], 120 - 70 * 0.6];
  return svg(440, 150, seg([20, 120], [430, 120]) + seg(P0, R, ` stroke="${HL}" stroke-width="4"`) + seg(Q, R) + rightMark(Q, P0, R, 8) + angleMark(P0, Q, R, 40, "")
    + txt(add(lerp(P0, R, 0.5), [0, -12]), "5 m", MID + SMALL) + txt(add(lerp(Q, R, 0.5), [8, 4]), "60 cm", SMALL) + txt([86, 116], "α", SMALL));
})();
// Angles inscrits, séquence 3 : AMB = 35°, donc arc AB de 70° ; M et N du même côté de (AB).
const FIG_CERCLE_S3 = (() => {
  const O: P = [150, 125];
  const on = (deg: number): P => [O[0] + 95 * Math.cos((deg * Math.PI) / 180), O[1] - 95 * Math.sin((deg * Math.PI) / 180)];
  const [A, Bp, M, N] = [on(235), on(305), on(130), on(60)];
  return svg(300, 250, `<circle cx="150" cy="125" r="95"/>` + seg(M, A, GREEN) + seg(M, Bp, GREEN) + seg(N, A) + seg(N, Bp) + seg(A, Bp, DASH)
    + angleMark(M, A, Bp, 22) + [O, A, Bp, M, N].map(dot).join("") + txt(add(M, [10, 26]), "35°", SMALL)
    + txt(add(O, [6, -6]), "O") + txt(add(A, [-16, 12]), "A") + txt(add(Bp, [6, 12]), "B") + txt(add(M, [-14, -6]), "M") + txt(add(N, [4, -8]), "N"));
})();
// Repère, séquence 4 : A(1 ; 2), B(3 ; 6).
const FIG_REPERE_S4 = (() => {
  const f = frame(-1, 5, -1, 7, 30);
  const [A, Bp] = [f.at(1, 2), f.at(3, 6)];
  return svg(f.w, f.h, f.axes + seg(A, Bp, GREEN) + dot(A) + dot(Bp) + txt(add(A, [8, 4]), "A") + txt(add(Bp, [8, 4]), "B"));
})();
const FIG_CONE_S6 = cone(3, 4, 30, ["3 cm", "4 cm"]);
// Tente : pyramide régulière à base carrée de 4 m, hauteur 3 m.
const FIG_TENTE = pyramid(4, 3, 40, 0, ["4 m", "3 m", ""]);
// Garage : (a) poulie fixe, (b) palan à 6 brins, charge de 120 kg.
const FIG_GARAGE = (() => {
  const load = (x: number, y: number) => poly([[x - 15, y], [x + 15, y], [x + 15, y + 22], [x - 15, y + 22]], ` fill="${HL}" fill-opacity="0.35" stroke="${HL}"`) + txt([x, y + 36], "120 kg", MID + SMALL);
  let g = seg([20, 14], [150, 14], ` stroke-width="3"`) + seg([85, 14], [85, 40]) + `<circle cx="85" cy="52" r="12"/>` + dot([85, 52]);
  g += seg([73, 52], [73, 150], GREEN) + load(73, 150) + arrow([97, 52], [97, 140], HL) + txt([103, 110], "F", SMALL) + txt([85, 222], "(a)", MID);
  g += seg([220, 14], [420, 14], ` stroke-width="3"`) + seg([310, 14], [310, 30]) + poly([[240, 30], [380, 30], [380, 46], [240, 46]]);
  for (const x of [260, 310, 360]) g += `<circle cx="${x}" cy="46" r="8"/><circle cx="${x}" cy="140" r="8"/>` + seg([x - 8, 46], [x - 8, 140], GREEN) + seg([x + 8, 46], [x + 8, 140], GREEN);
  g += poly([[240, 140], [380, 140], [380, 154], [240, 154]]) + seg([310, 154], [310, 166]) + load(310, 166);
  g += seg([380, 38], [400, 38]) + arrow([400, 38], [400, 130], HL) + txt([406, 100], "F", SMALL) + txt([310, 222], "(b)", MID);
  return svg(440, 230, g);
})();
const partA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie A – Évaluation des ressources (${pts} points)`, titleEn: `Part A – Assessment of resources (${pts} marks)`, blocks });
const partB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie B – Évaluation des compétences (${pts} points)`, titleEn: `Part B – Assessment of competences (${pts} marks)`, blocks });

const SUBJ: Record<string, [string, string, string, number]> = {
  MATH: ["math", "Mathématiques", "Mathematics", 120],
  PHY: ["phy", "Physique, chimie et technologie", "Physics, chemistry and technology", 120],
  SVT: ["svt", "SVTEEHB", "Biology and earth sciences", 90],
  FR: ["fr", "Français", "French", 60],
  ANG: ["ang", "Anglais", "English language", 90],
};

const seq = (subject: string, k: number, parts: PaperPart[]): PaperSeed => {
  const [slug, nameFr, nameEn, durationMin] = SUBJ[subject];
  return paper({
    id: `seq-cl_3e-${slug}-s${k}`, exam: "CL_3E", subject, kind: "SEQUENCE", sequence: k, durationMin,
    titleFr: `3ᵉ – ${nameFr}, épreuve de la séquence ${k}`, titleEn: `Form 3ᵉ – ${nameEn}, sequence ${k} test`, parts,
  });
};

// ─── Mathématiques (A 14 + B 6) ────────────────────────────────────────────────────────────────────────────────
const MATH: PaperSeed[] = [
  seq("MATH", 1, [
    partA(14, [
      B("FM.RADICAUX", "Exercice 1 – Racines carrées (5 points)", "Exercise 1 – Square roots (5 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Calcule √12 × √3.", en: "1° Calculate √12 × √3.", ans: 6,
          sFr: ["√12 × √3 = √36.", "= 6."], sEn: ["√12 × √3 = √36.", "= 6."] }),
        mcq({ d: 2, points: 1.5, fr: "2° Réduis 3√20 − √45.", en: "2° Simplify 3√20 − √45.", c: ["3√5", "2√5", "√25", "9√5"], ok: 0,
          sFr: ["√20 = 2√5 et √45 = 3√5.", "3 × 2√5 − 3√5 = 6√5 − 3√5 = 3√5."], sEn: ["√20 = 2√5 and √45 = 3√5.", "3 × 2√5 − 3√5 = 6√5 − 3√5 = 3√5."] }),
        num({ d: 2, points: 1.5, fr: "3° Calcule (√5 − 1)(√5 + 1).", en: "3° Calculate (√5 − 1)(√5 + 1).", ans: 4,
          sFr: ["Identité (a − b)(a + b) = a² − b².", "(√5)² − 1² = 5 − 1 = 4."], sEn: ["Identity (a − b)(a + b) = a² − b².", "(√5)² − 1² = 5 − 1 = 4."] }),
        num({ d: 1, points: 1, fr: "4° On écrit √72 = a√2 avec a entier. Donne a.", en: "4° Write √72 = a√2 with a a whole number. Give a.", ans: 6,
          sFr: ["72 = 36 × 2.", "√72 = 6√2, donc a = 6."], sEn: ["72 = 36 × 2.", "√72 = 6√2, so a = 6."] }),
      ]),
      B("MATH.CALC_LITT", "Exercice 2 – Calcul littéral (4 points)", "Exercise 2 – Algebraic expressions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Développe (x + 3)².", en: "1° Expand (x + 3)².", c: ["x² + 6x + 9", "x² + 9", "x² + 3x + 9", "2x + 6"], ok: 0,
          sFr: ["(a + b)² = a² + 2ab + b².", "x² + 2 × 3 × x + 9 = x² + 6x + 9."], sEn: ["(a + b)² = a² + 2ab + b².", "x² + 2 × 3 × x + 9 = x² + 6x + 9."] }),
        mcq({ d: 2, points: 1.5, fr: "2° Factorise 9x² − 25.", en: "2° Factorise 9x² − 25.", c: ["(3x − 5)(3x + 5)", "(9x − 5)(x + 5)", "(3x − 5)²", "(3x − 25)(3x + 1)"], ok: 0,
          sFr: ["9x² − 25 = (3x)² − 5².", "a² − b² = (a − b)(a + b) : (3x − 5)(3x + 5)."], sEn: ["9x² − 25 = (3x)² − 5².", "a² − b² = (a − b)(a + b): (3x − 5)(3x + 5)."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Factorise x² − 6x + 9.", en: "3° Factorise x² − 6x + 9.", c: ["(x − 3)²", "(x + 3)²", "(x − 9)(x + 1)", "(x − 3)(x + 3)"], ok: 0,
          sFr: ["On reconnaît a² − 2ab + b² avec a = x et b = 3.", "x² − 6x + 9 = (x − 3)²."], sEn: ["This is a² − 2ab + b² with a = x and b = 3.", "x² − 6x + 9 = (x − 3)²."] }),
      ]),
      B("MATH.THALES_TRIGO", "Exercice 3 – Théorème de Thalès (5 points)", "Exercise 3 – Thales' theorem (5 marks)",
        "OAB est un triangle. C est un point de [OA] et D un point de [OB] tels que (CD) // (AB). On donne OC = 4 cm, OA = 10 cm, AB = 15 cm et OD = 3 cm (voir la figure ci-dessous).",
        "OAB is a triangle. C is a point of [OA] and D a point of [OB] such that (CD) // (AB). OC = 4 cm, OA = 10 cm, AB = 15 cm and OD = 3 cm (see the figure below).", [
        num({ d: 2, points: 2, fr: "1° Calcule CD en cm.", en: "1° Calculate CD in cm.", ans: 6,
          sFr: ["D'après Thalès, CD/AB = OC/OA = 4/10.", "CD = 0,4 × 15 = 6 cm."], sEn: ["By Thales, CD/AB = OC/OA = 4/10.", "CD = 0.4 × 15 = 6 cm."] }),
        num({ d: 2, points: 1.5, fr: "2° Calcule OB en cm.", en: "2° Calculate OB in cm.", ans: 7.5,
          sFr: ["OD/OB = OC/OA = 0,4.", "OB = 3 / 0,4 = 7,5 cm."], sEn: ["OD/OB = OC/OA = 0.4.", "OB = 3 / 0.4 = 7.5 cm."] }),
        tf({ d: 2, points: 1.5, fr: "3° E est sur [OA] avec OE = 4 cm et F sur [OB] avec OF = 3 cm ; on admet OB = 7,5 cm. Alors (EF) // (AB).", en: "3° E is on [OA] with OE = 4 cm and F on [OB] with OF = 3 cm; assume OB = 7.5 cm. Then (EF) // (AB).", ok: true,
          sFr: ["OE/OA = 4/10 = 0,4 et OF/OB = 3/7,5 = 0,4.", "Rapports égaux, points dans le même ordre : (EF) // (AB) par la réciproque de Thalès."], sEn: ["OE/OA = 4/10 = 0.4 and OF/OB = 3/7.5 = 0.4.", "Equal ratios, points in the same order: (EF) // (AB) by the converse of Thales."] }),
      ], { svg: FIG_THALES_S1, altFr: "Triangle OAB ; C est sur [OA] et D sur [OB], le segment [CD] (en vert) est parallèle à (AB).", altEn: "Triangle OAB; C lies on [OA] and D on [OB], segment [CD] (in green) is parallel to (AB)." }),
    ]),
    partB(6, [
      B("MATH.THALES_TRIGO", "Situation – Le manguier de la cour (6 points)", "Situation – The mango tree in the yard (6 marks)",
        "Pour savoir si un vieux manguier peut tomber sur la maison en cas d'abattage, Ali plante verticalement un bâton de 1,5 m : son ombre mesure 2 m. Au même moment, l'ombre du manguier mesure 12 m. Le pied du manguier est à 10 m de la maison. Le schéma ci-dessous représente la situation (les rayons du soleil sont en pointillés).",
        "To know whether an old mango tree could fall on the house if felled, Ali plants a 1.5 m stick vertically: its shadow is 2 m long. At the same moment, the mango tree's shadow is 12 m long. The foot of the tree is 10 m from the house. The diagram below shows the situation (the sun's rays are dashed).", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule la hauteur du manguier en m.", en: "Task 1: calculate the height of the mango tree in m.", ans: 9,
          sFr: ["Les rayons du soleil sont parallèles : hauteur/ombre est le même rapport (Thalès).", "h = 12 × 1,5 / 2 = 9 m."], sEn: ["Sun rays are parallel: height/shadow is the same ratio (Thales).", "h = 12 × 1.5 / 2 = 9 m."] }),
        essay({ d: 2, fr: "Tâche 2 : on admet que le manguier mesure 9 m. Dis si l'arbre risque de toucher la maison en tombant vers elle, et donne un conseil de sécurité.", en: "Task 2: assume the tree is 9 m tall. Say whether the tree could hit the house if it fell towards it, and give a safety tip.",
          rubric: grid(1, 1, 1),
          sFr: ["9 m < 10 m : en tombant droit, l'arbre ne devrait pas atteindre la maison, mais la marge n'est que de 1 m.", "Conseil : faire abattre l'arbre par un professionnel, orienter la chute à l'opposé de la maison, éloigner les personnes."],
          sEn: ["9 m < 10 m: falling straight, the tree should not reach the house, but the margin is only 1 m.", "Tip: have a professional fell the tree, direct the fall away from the house, keep people away."] }),
      ], { svg: FIG_MANGUIER, altFr: "De gauche à droite : la maison, à 10 m du pied du manguier ; le manguier et son ombre de 12 m ; un bâton vertical de 1,5 m et son ombre de 2 m. Les rayons du soleil, en pointillés, sont parallèles.", altEn: "From left to right: the house, 10 m from the foot of the mango tree; the tree and its 12 m shadow; a vertical 1.5 m stick and its 2 m shadow. The sun's rays, dashed, are parallel." }),
    ]),
  ]),
  seq("MATH", 2, [
    partA(14, [
      B("PF.MATH.INTERVALLES_3E", "Exercice 1 – Intervalles et encadrement (4 points)", "Exercise 1 – Intervals and bounds (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'ensemble des réels x tels que x ≤ 3 est :", en: "1° The set of real numbers x such that x ≤ 3 is:", c: ["]−∞ ; 3]", "]−∞ ; 3[", "[3 ; +∞[", "]3 ; +∞["], ok: 0,
          sFr: ["Tous les réels inférieurs ou égaux à 3.", "3 est inclus : ]−∞ ; 3]."], sEn: ["All real numbers less than or equal to 3.", "3 is included: ]−∞; 3]."] }),
        mcq({ d: 1, points: 1, fr: "2° La réunion [−1 ; 2] ∪ [1 ; 5] est :", en: "2° The union [−1; 2] ∪ [1; 5] is:", c: ["[−1 ; 5]", "[1 ; 2]", "[−1 ; 1]", "[2 ; 5]"], ok: 0,
          sFr: ["On prend les réels qui sont dans l'un ou l'autre intervalle.", "Ils vont de −1 à 5 : [−1 ; 5]."], sEn: ["Take the numbers in one interval or the other.", "They go from −1 to 5: [−1; 5]."] }),
        num({ d: 2, points: 1, fr: "3° Sachant que 2,236 < √5 < 2,237, on obtient a < √5 + 1 < b. Calcule l'amplitude b − a.", en: "3° Given that 2.236 < √5 < 2.237, we get a < √5 + 1 < b. Calculate the width b − a.", ans: 0.001, tol: 0.001,
          sFr: ["En ajoutant 1 : 3,236 < √5 + 1 < 3,237.", "Amplitude : 0,001 (ajouter un nombre ne change pas l'amplitude)."], sEn: ["Adding 1: 3.236 < √5 + 1 < 3.237.", "Width: 0.001 (adding a number does not change the width)."] }),
        tf({ d: 1, points: 1, fr: "4° Le nombre 2,5 appartient à l'intervalle [−1 ; 2,5[.", en: "4° The number 2.5 belongs to the interval [−1; 2.5[.", ok: false,
          sFr: ["Le crochet est ouvert en 2,5 : la borne est exclue.", "L'affirmation est fausse."], sEn: ["The bracket is open at 2.5: the endpoint is excluded.", "The statement is false."] }),
      ]),
      B("FM.FRAC_RAT", "Exercice 2 – Fractions rationnelles (5 points)", "Exercise 2 – Rational fractions (5 marks)",
        "On considère F = (x − 2) / (x² − 4) et G = (2x + 6) / (x + 3).", "Consider F = (x − 2) / (x² − 4) and G = (2x + 6) / (x + 3).", [
        num({ d: 1, points: 1.5, fr: "1° F n'existe pas pour deux valeurs de x. Donne la valeur positive.", en: "1° F is undefined for two values of x. Give the positive one.", ans: 2,
          sFr: ["x² − 4 = (x − 2)(x + 2) = 0 pour x = 2 ou x = −2.", "La valeur positive est 2."], sEn: ["x² − 4 = (x − 2)(x + 2) = 0 for x = 2 or x = −2.", "The positive value is 2."] }),
        num({ d: 2, points: 1.5, fr: "2° Pour x ≠ 2 et x ≠ −2, on admet que F = 1/(x + 2). Calcule F(3) en écriture décimale.", en: "2° For x ≠ 2 and x ≠ −2, assume F = 1/(x + 2). Calculate F(3) as a decimal.", ans: 0.2,
          sFr: ["F(3) = 1/(3 + 2) = 1/5.", "= 0,2."], sEn: ["F(3) = 1/(3 + 2) = 1/5.", "= 0.2."] }),
        num({ d: 2, points: 2, fr: "3° Simplifie G pour x ≠ −3, puis calcule G(10).", en: "3° Simplify G for x ≠ −3, then calculate G(10).", ans: 2,
          sFr: ["2x + 6 = 2(x + 3), donc G = 2(x + 3)/(x + 3) = 2 pour x ≠ −3.", "G(10) = 2."], sEn: ["2x + 6 = 2(x + 3), so G = 2(x + 3)/(x + 3) = 2 for x ≠ −3.", "G(10) = 2."] }),
      ]),
      B("MATH.THALES_TRIGO", "Exercice 3 – Trigonométrie (5 points)", "Exercise 3 – Trigonometry (5 marks)",
        "ABC est un triangle rectangle en A tel que AB = 8 cm et BC = 10 cm (voir la figure ci-dessous).", "ABC is a triangle right-angled at A with AB = 8 cm and BC = 10 cm (see the figure below).", [
        num({ d: 1, points: 1.5, fr: "1° Calcule sin(ACB).", en: "1° Calculate sin(ACB).", ans: 0.8,
          sFr: ["sin(ACB) = côté opposé / hypoténuse = AB/BC.", "= 8/10 = 0,8."], sEn: ["sin(ACB) = opposite / hypotenuse = AB/BC.", "= 8/10 = 0.8."] }),
        num({ d: 1, points: 1.5, fr: "2° Calcule AC en cm.", en: "2° Calculate AC in cm.", ans: 6,
          sFr: ["Pythagore : AC² = BC² − AB² = 100 − 64 = 36.", "AC = 6 cm."], sEn: ["Pythagoras: AC² = BC² − AB² = 100 − 64 = 36.", "AC = 6 cm."] }),
        num({ d: 2, points: 2, fr: "3° On admet AC = 6 cm. Calcule tan(ABC).", en: "3° Assume AC = 6 cm. Calculate tan(ABC).", ans: 0.75,
          sFr: ["tan(ABC) = côté opposé / côté adjacent = AC/AB.", "= 6/8 = 0,75."], sEn: ["tan(ABC) = opposite / adjacent = AC/AB.", "= 6/8 = 0.75."] }),
      ], { svg: FIG_TRIGO_S2, altFr: "Triangle ABC rectangle en A, avec AB = 8 cm et BC = 10 cm ; l'angle ACB est marqué en vert.", altEn: "Triangle ABC right-angled at A, with AB = 8 cm and BC = 10 cm; angle ACB is marked in green." }),
    ]),
    partB(6, [
      B("MATH.THALES_TRIGO", "Situation – La rampe du centre de santé (6 points)", "Situation – The health centre ramp (6 marks)",
        "Pour les personnes en fauteuil roulant, un centre de santé construit une rampe rectiligne de 5 m de long qui monte de 0,6 m. La commune exige que la rampe fasse avec le sol un angle d'au plus 6°. Sur le schéma ci-dessous, α est l'angle de la rampe avec le sol.",
        "For wheelchair users, a health centre builds a straight ramp 5 m long rising 0.6 m. The council requires the ramp to make an angle of at most 6° with the ground. In the diagram below, α is the angle between the ramp and the ground.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule l'angle de la rampe avec le sol, arrondi au degré.", en: "Task 1: calculate the angle of the ramp with the ground, rounded to the nearest degree.", ans: 7, tol: 0.01,
          sFr: ["La rampe est l'hypoténuse : sin(α) = 0,6 / 5 = 0,12.", "α = arcsin(0,12) ≈ 6,9°, soit 7° à l'unité près."], sEn: ["The ramp is the hypotenuse: sin(α) = 0.6 / 5 = 0.12.", "α = arcsin(0.12) ≈ 6.9°, that is 7° to the nearest degree."] }),
        essay({ d: 3, fr: "Tâche 2 : on admet que l'angle vaut environ 6,9°. Dis si la rampe respecte la règle de la commune et propose une longueur de rampe convenable (sin 6° ≈ 0,1045).", en: "Task 2: assume the angle is about 6.9°. Say whether the ramp meets the council's rule and propose a suitable ramp length (sin 6° ≈ 0.1045).",
          rubric: grid(1, 1, 1),
          sFr: ["6,9° > 6° : la rampe ne respecte pas la règle, elle est trop raide.", "Il faut L ≥ 0,6 / 0,1045 ≈ 5,74 m : une rampe de 6 m convient."],
          sEn: ["6.9° > 6°: the ramp breaks the rule, it is too steep.", "We need L ≥ 0.6 / 0.1045 ≈ 5.74 m: a 6 m ramp is suitable."] }),
      ], { svg: FIG_RAMPE, altFr: "Rampe rectiligne de 5 m (en vert) qui s'élève de 60 cm au-dessus du sol horizontal ; α est l'angle entre la rampe et le sol.", altEn: "Straight 5 m ramp (in green) rising 60 cm above the horizontal ground; α is the angle between the ramp and the ground." }),
    ]),
  ]),
  seq("MATH", 3, [
    partA(14, [
      B("MATH.EQUATIONS", "Exercice 1 – Équations et inéquations (5 points)", "Exercise 1 – Equations and inequalities (5 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Résous 5x + 2 = 3x − 6. Donne x.", en: "1° Solve 5x + 2 = 3x − 6. Give x.", ans: -4,
          sFr: ["5x − 3x = −6 − 2, soit 2x = −8.", "x = −4."], sEn: ["5x − 3x = −6 − 2, so 2x = −8.", "x = −4."] }),
        num({ d: 2, points: 1.5, fr: "2° L'équation (x − 1)(2x + 8) = 0 a deux solutions. Donne la plus petite.", en: "2° The equation (x − 1)(2x + 8) = 0 has two solutions. Give the smaller one.", ans: -4,
          sFr: ["x − 1 = 0 ou 2x + 8 = 0.", "x = 1 ou x = −4 : la plus petite est −4."], sEn: ["x − 1 = 0 or 2x + 8 = 0.", "x = 1 or x = −4: the smaller is −4."] }),
        mcq({ d: 1, points: 1, fr: "3° Les solutions de 3x − 1 > 8 sont :", en: "3° The solutions of 3x − 1 > 8 are:", c: ["x > 3", "x < 3", "x > 7/3", "x ≥ 3"], ok: 0,
          sFr: ["3x > 9.", "x > 3."], sEn: ["3x > 9.", "x > 3."] }),
        num({ d: 2, points: 1.5, fr: "4° Donne la solution positive de x² = 49.", en: "4° Give the positive solution of x² = 49.", ans: 7,
          sFr: ["x² = 49 donne x = 7 ou x = −7.", "La solution positive est 7."], sEn: ["x² = 49 gives x = 7 or x = −7.", "The positive solution is 7."] }),
      ]),
      B("FM.ARITH_PGCD", "Exercice 2 – Arithmétique (4 points)", "Exercise 2 – Arithmetic (4 marks)", "", "", [
        num({ d: 2, points: 1.5, fr: "1° Calcule PGCD(84 ; 126).", en: "1° Calculate GCD(84; 126).", ans: 42,
          sFr: ["84 = 2² × 3 × 7 et 126 = 2 × 3² × 7.", "PGCD = 2 × 3 × 7 = 42."], sEn: ["84 = 2² × 3 × 7 and 126 = 2 × 3² × 7.", "GCD = 2 × 3 × 7 = 42."] }),
        num({ d: 1, points: 1.5, fr: "2° Calcule PPCM(6 ; 8).", en: "2° Calculate LCM(6; 8).", ans: 24,
          sFr: ["6 = 2 × 3 et 8 = 2³.", "PPCM = 2³ × 3 = 24."], sEn: ["6 = 2 × 3 and 8 = 2³.", "LCM = 2³ × 3 = 24."] }),
        tf({ d: 1, points: 1, fr: "3° 97 est un nombre premier.", en: "3° 97 is a prime number.", ok: true,
          sFr: ["97 n'est divisible ni par 2, ni par 3, ni par 5, ni par 7 (et 11² = 121 > 97).", "97 est premier."], sEn: ["97 is not divisible by 2, 3, 5 or 7 (and 11² = 121 > 97).", "97 is prime."] }),
      ]),
      B("FM.ANGLES_INSCRITS", "Exercice 3 – Angles inscrits et polygones (5 points)", "Exercise 3 – Inscribed angles and polygons (5 marks)",
        "A, B, M et N sont quatre points d'un cercle de centre O. M et N sont du même côté de (AB) et l'angle AMB mesure 35° (voir la figure ci-dessous).",
        "A, B, M and N are four points on a circle with centre O. M and N are on the same side of (AB) and angle AMB measures 35° (see the figure below).", [
        num({ d: 1, points: 1.5, fr: "1° Donne la mesure de l'angle ANB, en degrés.", en: "1° Give the measure of angle ANB, in degrees.", ans: 35,
          sFr: ["Deux angles inscrits qui interceptent le même arc sont égaux.", "ANB = AMB = 35°."], sEn: ["Two inscribed angles intercepting the same arc are equal.", "ANB = AMB = 35°."] }),
        num({ d: 2, points: 1.5, fr: "2° Si [AB] était un diamètre, quelle serait la mesure de l'angle AMB, en degrés ?", en: "2° If [AB] were a diameter, what would angle AMB measure, in degrees?", ans: 90,
          sFr: ["Un angle inscrit dans un demi-cercle est droit.", "AMB = 90°."], sEn: ["An angle inscribed in a semicircle is a right angle.", "AMB = 90°."] }),
        num({ d: 2, points: 2, fr: "3° Donne la mesure de l'angle au centre d'un pentagone régulier, en degrés.", en: "3° Give the central angle of a regular pentagon, in degrees.", ans: 72,
          sFr: ["Angle au centre = 360° / nombre de côtés.", "360° / 5 = 72°."], sEn: ["Central angle = 360° / number of sides.", "360° / 5 = 72°."] }),
      ], { svg: FIG_CERCLE_S3, altFr: "Cercle de centre O avec A et B en bas ; M et N sont sur l'arc du haut ; l'angle inscrit AMB, en vert, mesure 35° ; les cordes [NA] et [NB] sont tracées.", altEn: "Circle with centre O, A and B at the bottom; M and N lie on the upper arc; the inscribed angle AMB, in green, measures 35°; chords [NA] and [NB] are drawn." }),
    ]),
    partB(6, [
      B("FM.ARITH_PGCD", "Situation – Les kits scolaires (6 points)", "Situation – The school kits (6 marks)",
        "Une association de Bertoua a reçu 84 cahiers et 126 stylos. Elle veut faire le plus grand nombre possible de kits identiques, en utilisant tous les cahiers et tous les stylos.",
        "An association in Bertoua received 84 exercise books and 126 pens. It wants to make as many identical kits as possible, using all the books and all the pens.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule le nombre maximal de kits.", en: "Task 1: calculate the greatest number of kits.", ans: 42,
          sFr: ["Le nombre de kits doit diviser 84 et 126 ; on cherche le plus grand.", "PGCD(84 ; 126) = 42 kits."], sEn: ["The number of kits must divide 84 and 126; we want the largest.", "GCD(84; 126) = 42 kits."] }),
        num({ d: 1, points: 1.5, fr: "Tâche 2 : on admet qu'il y a 42 kits. Combien de cahiers contient chaque kit ?", en: "Task 2: assume there are 42 kits. How many books are in each kit?", ans: 2,
          sFr: ["84 / 42.", "= 2 cahiers."], sEn: ["84 / 42.", "= 2 books."] }),
        num({ d: 1, points: 1.5, fr: "Tâche 3 : combien de stylos contient chaque kit ?", en: "Task 3: how many pens are in each kit?", ans: 3,
          sFr: ["126 / 42.", "= 3 stylos."], sEn: ["126 / 42.", "= 3 pens."] }),
      ]),
    ]),
  ]),
  seq("MATH", 4, [
    partA(14, [
      B("MATH.FONCTIONS_AFF", "Exercice 1 – Applications affines (5 points)", "Exercise 1 – Affine functions (5 marks)",
        "f est l'application affine définie par f(x) = 2x − 3.", "f is the affine function defined by f(x) = 2x − 3.", [
        num({ d: 1, points: 1, fr: "1° Calcule f(4).", en: "1° Calculate f(4).", ans: 5,
          sFr: ["f(4) = 2 × 4 − 3.", "= 5."], sEn: ["f(4) = 2 × 4 − 3.", "= 5."] }),
        num({ d: 2, points: 1.5, fr: "2° Calcule l'antécédent de 7 par f.", en: "2° Find the pre-image of 7 under f.", ans: 5,
          sFr: ["2x − 3 = 7, soit 2x = 10.", "x = 5."], sEn: ["2x − 3 = 7, so 2x = 10.", "x = 5."] }),
        num({ d: 2, points: 1.5, fr: "3° g est une application linéaire telle que g(3) = 12. Donne son coefficient.", en: "3° g is a linear function with g(3) = 12. Give its coefficient.", ans: 4,
          sFr: ["g(x) = ax, donc 3a = 12.", "a = 4."], sEn: ["g(x) = ax, so 3a = 12.", "a = 4."] }),
        tf({ d: 1, points: 1, fr: "4° L'application f est croissante.", en: "4° The function f is increasing.", ok: true,
          sFr: ["Le coefficient de x vaut 2 > 0.", "f est croissante."], sEn: ["The coefficient of x is 2 > 0.", "f is increasing."] }),
      ]),
      B("MATH.EQUATIONS", "Exercice 2 – Système d'équations (4 points)", "Exercise 2 – Simultaneous equations (4 marks)",
        "On considère le système : 2x + 3y = 13 et x − y = −1.", "Consider the system: 2x + 3y = 13 and x − y = −1.", [
        num({ d: 2, points: 2, fr: "1° Résous le système. Donne x.", en: "1° Solve the system. Give x.", ans: 2,
          sFr: ["De la 2ᵉ équation : x = y − 1 ; dans la 1ʳᵉ : 2(y − 1) + 3y = 13, soit 5y = 15, y = 3.", "x = 3 − 1 = 2."], sEn: ["From the 2nd equation: x = y − 1; in the 1st: 2(y − 1) + 3y = 13, so 5y = 15, y = 3.", "x = 3 − 1 = 2."] }),
        num({ d: 2, points: 2, fr: "2° Pour le même système, donne y.", en: "2° For the same system, give y.", ans: 3,
          sFr: ["Par substitution : 5y = 15.", "y = 3 (vérification : 2 × 2 + 3 × 3 = 13)."], sEn: ["By substitution: 5y = 15.", "y = 3 (check: 2 × 2 + 3 × 3 = 13)."] }),
      ]),
      B("FM.REPERE_DROITES", "Exercice 3 – Repère et droites (5 points)", "Exercise 3 – Coordinates and lines (5 marks)",
        "Dans un repère orthonormé, on donne A(1 ; 2) et B(3 ; 6), placés sur la figure ci-dessous.", "In an orthonormal coordinate system, A(1; 2) and B(3; 6), plotted in the figure below.", [
        num({ d: 1, points: 1.5, fr: "1° Calcule le coefficient directeur de (AB).", en: "1° Calculate the slope of (AB).", ans: 2,
          sFr: ["a = (6 − 2)/(3 − 1).", "a = 4/2 = 2."], sEn: ["a = (6 − 2)/(3 − 1).", "a = 4/2 = 2."] }),
        num({ d: 2, points: 1.5, fr: "2° L'équation de (AB) est y = 2x + p. Donne p.", en: "2° The equation of (AB) is y = 2x + p. Give p.", ans: 0,
          sFr: ["A(1 ; 2) est sur la droite : 2 = 2 × 1 + p.", "p = 0."], sEn: ["A(1; 2) lies on the line: 2 = 2 × 1 + p.", "p = 0."] }),
        num({ d: 1, points: 1, fr: "3° Donne l'abscisse du vecteur AB.", en: "3° Give the x-component of vector AB.", ans: 2,
          sFr: ["x_B − x_A.", "= 3 − 1 = 2."], sEn: ["x_B − x_A.", "= 3 − 1 = 2."] }),
        tf({ d: 1, points: 1, fr: "4° La droite d'équation y = 2x + 5 est parallèle à (AB).", en: "4° The line with equation y = 2x + 5 is parallel to (AB).", ok: true,
          sFr: ["Deux droites de même coefficient directeur sont parallèles.", "Les deux ont pour coefficient 2 : c'est vrai."], sEn: ["Two lines with the same slope are parallel.", "Both have slope 2: true."] }),
      ], { svg: FIG_REPERE_S4, altFr: "Repère orthonormé gradué de −1 à 5 en abscisse et de −1 à 7 en ordonnée, avec les points A(1 ; 2) et B(3 ; 6) reliés par un segment vert.", altEn: "Orthonormal axes from −1 to 5 on the x-axis and −1 to 7 on the y-axis, with points A(1; 2) and B(3; 6) joined by a green segment." }),
    ]),
    partB(6, [
      B("MATH.FONCTIONS_AFF", "Situation – Deux tarifs de taxi (6 points)", "Situation – Two taxi fares (6 marks)",
        "À Douala, une société de taxis propose deux tarifs : tarif A, 300 FCFA par kilomètre ; tarif B, 1 000 FCFA de prise en charge plus 200 FCFA par kilomètre.",
        "In Douala, a taxi company offers two fares: fare A, 300 FCFA per kilometre; fare B, a 1,000 FCFA pick-up charge plus 200 FCFA per kilometre.", [
        num({ d: 1, points: 1.5, fr: "Tâche 1 : calcule, en FCFA, le prix d'une course de 8 km au tarif A.", en: "Task 1: calculate, in FCFA, the price of an 8 km ride at fare A.", ans: 2400,
          sFr: ["Prix A = 300 × distance.", "300 × 8 = 2 400 FCFA."], sEn: ["Price A = 300 × distance.", "300 × 8 = 2,400 FCFA."] }),
        num({ d: 2, points: 2.5, fr: "Tâche 2 : pour quelle distance, en km, les deux tarifs donnent-ils le même prix ?", en: "Task 2: for what distance, in km, do both fares give the same price?", ans: 10,
          sFr: ["300x = 1 000 + 200x.", "100x = 1 000, x = 10 km."], sEn: ["300x = 1,000 + 200x.", "100x = 1,000, x = 10 km."] }),
        essay({ d: 2, fr: "Tâche 3 : conseille une cliente qui doit faire une course de 15 km. Justifie par des calculs.", en: "Task 3: advise a customer who must travel 15 km. Justify with calculations.",
          rubric: grid(0.5, 1, 0.5),
          sFr: ["Tarif A : 300 × 15 = 4 500 FCFA ; tarif B : 1 000 + 200 × 15 = 4 000 FCFA.", "Le tarif B est plus avantageux (500 FCFA d'économie) ; au-delà de 10 km, B est toujours moins cher."],
          sEn: ["Fare A: 300 × 15 = 4,500 FCFA; fare B: 1,000 + 200 × 15 = 4,000 FCFA.", "Fare B is cheaper (saves 500 FCFA); beyond 10 km, B is always cheaper."] }),
      ]),
    ]),
  ]),
  seq("MATH", 5, [
    partA(14, [
      B("MATH.STATS", "Exercice 1 – Série statistique (6 points)", "Exercise 1 – Statistical series (6 marks)",
        "Voici les notes sur 20 de huit élèves : 8 ; 12 ; 10 ; 15 ; 12 ; 9 ; 12 ; 14.", "Here are the marks out of 20 of eight students: 8; 12; 10; 15; 12; 9; 12; 14.", [
        num({ d: 1, points: 2, fr: "1° Calcule la moyenne de cette série.", en: "1° Calculate the mean of this series.", ans: 11.5,
          sFr: ["Somme : 8 + 12 + 10 + 15 + 12 + 9 + 12 + 14 = 92.", "Moyenne : 92 / 8 = 11,5."], sEn: ["Sum: 8 + 12 + 10 + 15 + 12 + 9 + 12 + 14 = 92.", "Mean: 92 / 8 = 11.5."] }),
        num({ d: 1, points: 1, fr: "2° Donne le mode de la série.", en: "2° Give the mode of the series.", ans: 12,
          sFr: ["Le mode est la valeur la plus fréquente.", "12 apparaît 3 fois : mode 12."], sEn: ["The mode is the most frequent value.", "12 appears 3 times: mode 12."] }),
        num({ d: 2, points: 2, fr: "3° Donne la médiane de la série.", en: "3° Give the median of the series.", ans: 12,
          sFr: ["Série rangée : 8 ; 9 ; 10 ; 12 ; 12 ; 12 ; 14 ; 15.", "8 valeurs : médiane = (4ᵉ + 5ᵉ)/2 = (12 + 12)/2 = 12."], sEn: ["Ordered: 8; 9; 10; 12; 12; 12; 14; 15.", "8 values: median = (4th + 5th)/2 = (12 + 12)/2 = 12."] }),
        num({ d: 1, points: 1, fr: "4° Calcule l'étendue de la série.", en: "4° Calculate the range of the series.", ans: 7,
          sFr: ["Étendue = plus grande valeur − plus petite.", "15 − 8 = 7."], sEn: ["Range = largest value − smallest.", "15 − 8 = 7."] }),
      ]),
      B("FM.HOMOTHETIE", "Exercice 2 – Homothétie (5 points)", "Exercise 2 – Enlargement (5 marks)", "", "", [
        num({ d: 1, points: 1.5, fr: "1° Une homothétie de rapport 3 transforme un segment de 2 cm. Quelle est la longueur de l'image, en cm ?", en: "1° An enlargement of scale factor 3 maps a 2 cm segment. What is the image's length, in cm?", ans: 6,
          sFr: ["Les longueurs sont multipliées par |k| = 3.", "2 × 3 = 6 cm."], sEn: ["Lengths are multiplied by |k| = 3.", "2 × 3 = 6 cm."] }),
        num({ d: 2, points: 1.5, fr: "2° Par cette homothétie de rapport 3, une figure de 4 cm² a pour image une figure de quelle aire, en cm² ?", en: "2° Under this enlargement of scale factor 3, a figure of 4 cm² has an image of what area, in cm²?", ans: 36,
          sFr: ["Les aires sont multipliées par k² = 9.", "4 × 9 = 36 cm²."], sEn: ["Areas are multiplied by k² = 9.", "4 × 9 = 36 cm²."] }),
        tf({ d: 1, points: 1, fr: "3° Le centre d'une homothétie est sa propre image.", en: "3° The centre of an enlargement is its own image.", ok: true,
          sFr: ["Pour le centre O, OO' = k × OO = 0.", "O' = O : c'est vrai."], sEn: ["For the centre O, OO' = k × OO = 0.", "O' = O: true."] }),
        mcq({ d: 2, points: 1, fr: "4° A' est l'image de A par une homothétie de centre O ; OA = 5 cm, OA' = 10 cm et A' est de l'autre côté de O. Le rapport est :", en: "4° A' is the image of A under an enlargement with centre O; OA = 5 cm, OA' = 10 cm and A' is on the other side of O. The scale factor is:", c: ["−2", "2", "1/2", "−1/2"], ok: 0,
          sFr: ["|k| = OA'/OA = 10/5 = 2.", "A et A' sont de part et d'autre de O : k est négatif, k = −2."], sEn: ["|k| = OA'/OA = 10/5 = 2.", "A and A' are on either side of O: k is negative, k = −2."] }),
      ]),
      B("MATH.STATS", "Exercice 3 – Fréquences (3 points)", "Exercise 3 – Frequencies (3 marks)",
        "Dans une classe de 40 élèves, 10 ont obtenu plus de 14 sur 20.", "In a class of 40 students, 10 scored more than 14 out of 20.", [
        num({ d: 1, points: 1.5, fr: "1° Calcule la fréquence, en %, des élèves ayant plus de 14.", en: "1° Calculate the frequency, in %, of students scoring above 14.", ans: 25,
          sFr: ["Fréquence = 10 / 40.", "= 0,25, soit 25 %."], sEn: ["Frequency = 10 / 40.", "= 0.25, that is 25%."] }),
        num({ d: 2, points: 1.5, fr: "2° On admet une fréquence de 25 %. Quel angle, en degrés, lui correspond dans un diagramme circulaire ?", en: "2° Assume a frequency of 25%. What angle, in degrees, matches it in a pie chart?", ans: 90,
          sFr: ["Angle = fréquence × 360°.", "0,25 × 360 = 90°."], sEn: ["Angle = frequency × 360°.", "0.25 × 360 = 90°."] }),
      ]),
    ]),
    partB(6, [
      B("MATH.STATS", "Situation – La boutique de Mama Ngo (6 points)", "Situation – Mama Ngo's shop (6 marks)",
        "Mama Ngo note les bénéfices mensuels de sa boutique, en milliers de FCFA : janvier 120 ; février 90 ; mars 150 ; avril 110 ; mai 130. Elle veut un bénéfice moyen de 130 milliers de FCFA sur les six premiers mois.",
        "Mama Ngo records her shop's monthly profits, in thousands of FCFA: January 120; February 90; March 150; April 110; May 130. She wants an average profit of 130 thousand FCFA over the first six months.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule le bénéfice moyen des cinq premiers mois, en milliers de FCFA.", en: "Task 1: calculate the average profit over the first five months, in thousands of FCFA.", ans: 120,
          sFr: ["Total : 120 + 90 + 150 + 110 + 130 = 600.", "Moyenne : 600 / 5 = 120."], sEn: ["Total: 120 + 90 + 150 + 110 + 130 = 600.", "Mean: 600 / 5 = 120."] }),
        num({ d: 2, points: 1.5, fr: "Tâche 2 : on admet que le total des cinq mois est 600. Quel bénéfice, en milliers de FCFA, doit-elle faire en juin pour atteindre son objectif ?", en: "Task 2: assume the five-month total is 600. What profit, in thousands of FCFA, must she make in June to reach her goal?", ans: 180,
          sFr: ["Total nécessaire sur 6 mois : 130 × 6 = 780.", "Juin : 780 − 600 = 180."], sEn: ["Total needed over 6 months: 130 × 6 = 780.", "June: 780 − 600 = 180."] }),
        essay({ d: 2, fr: "Tâche 3 : cet objectif te paraît-il réaliste ? Justifie à l'aide des données et propose une idée pour l'atteindre.", en: "Task 3: does this goal seem realistic to you? Justify with the data and suggest an idea to reach it.",
          rubric: grid(0.5, 0.5, 0.5),
          sFr: ["180 est supérieur au meilleur mois (150) : l'objectif est difficile.", "Idées : profiter d'une fête (rentrée scolaire), élargir l'assortiment, vendre en ligne."], sEn: ["180 is above the best month (150): the goal is hard.", "Ideas: use a festive period (back to school), widen the range, sell online."] }),
      ]),
    ]),
  ]),
  seq("MATH", 6, [
    partA(14, [
      B("FM.PYRAMIDE_CONE", "Exercice 1 – Cône de révolution (5 points)", "Exercise 1 – Cone (5 marks)",
        "Un cône de révolution de sommet S a un rayon de base OA = 3 cm et une hauteur SO = 4 cm (voir la figure ci-dessous).", "A cone with apex S has a base radius OA = 3 cm and a height SO = 4 cm (see the figure below).", [
        num({ d: 1, points: 1.5, fr: "1° Calcule la longueur de sa génératrice en cm.", en: "1° Calculate the length of its slant height in cm.", ans: 5,
          sFr: ["Pythagore : g² = 3² + 4² = 25.", "g = 5 cm."], sEn: ["Pythagoras: g² = 3² + 4² = 25.", "g = 5 cm."] }),
        num({ d: 2, points: 2, fr: "2° Calcule son volume en cm³, arrondi au centième.", en: "2° Calculate its volume in cm³, rounded to the hundredth.", ans: 37.7, tol: 0.01,
          sFr: ["V = π × r² × h / 3 = π × 9 × 4 / 3 = 12π.", "12π ≈ 37,70 cm³."], sEn: ["V = π × r² × h / 3 = π × 9 × 4 / 3 = 12π.", "12π ≈ 37.70 cm³."] }),
        num({ d: 2, points: 1.5, fr: "3° On coupe le cône par un plan parallèle à la base, à mi-hauteur. Calcule le rayon de la section en cm.", en: "3° The cone is cut by a plane parallel to the base, at half its height. Calculate the radius of the section in cm.", ans: 1.5,
          sFr: ["Coefficient de réduction k = 1/2.", "r' = 3 × 1/2 = 1,5 cm."], sEn: ["Reduction factor k = 1/2.", "r' = 3 × 1/2 = 1.5 cm."] }),
      ], { svg: FIG_CONE_S6, altFr: "Cône de sommet S ; O est le centre de la base, OA = 3 cm est un rayon, SO = 4 cm la hauteur ; la génératrice [SA] est en vert.", altEn: "Cone with apex S; O is the centre of the base, OA = 3 cm is a radius, SO = 4 cm the height; the slant height [SA] is in green." }),
      B("MATH.PYTHAGORE", "Exercice 2 – Pythagore (4 points)", "Exercise 2 – Pythagoras (4 marks)", "", "", [
        tf({ d: 1, points: 1, fr: "1° Un triangle de côtés 6 cm, 8 cm et 10 cm est rectangle.", en: "1° A triangle with sides 6 cm, 8 cm and 10 cm is right-angled.", ok: true,
          sFr: ["6² + 8² = 36 + 64 = 100 = 10².", "Par la réciproque de Pythagore, il est rectangle."], sEn: ["6² + 8² = 36 + 64 = 100 = 10².", "By the converse of Pythagoras, it is right-angled."] }),
        num({ d: 1, points: 1.5, fr: "2° Les côtés de l'angle droit d'un triangle rectangle mesurent 5 cm et 12 cm. Calcule l'hypoténuse en cm.", en: "2° The legs of a right-angled triangle are 5 cm and 12 cm. Calculate the hypotenuse in cm.", ans: 13,
          sFr: ["h² = 25 + 144 = 169.", "h = 13 cm."], sEn: ["h² = 25 + 144 = 169.", "h = 13 cm."] }),
        num({ d: 1, points: 1.5, fr: "3° Calcule en cm la diagonale d'un rectangle de 9 cm sur 12 cm.", en: "3° Calculate in cm the diagonal of a 9 cm by 12 cm rectangle.", ans: 15,
          sFr: ["d² = 81 + 144 = 225.", "d = 15 cm."], sEn: ["d² = 81 + 144 = 225.", "d = 15 cm."] }),
      ]),
      B("MATH.EQUATIONS", "Exercice 3 – Problème du premier degré (5 points)", "Exercise 3 – Linear problem (5 marks)",
        "Au marché, 3 cahiers et 2 stylos coûtent 1 150 FCFA ; 1 cahier et 1 stylo coûtent 450 FCFA.", "At the market, 3 books and 2 pens cost 1,150 FCFA; 1 book and 1 pen cost 450 FCFA.", [
        num({ d: 2, points: 2.5, fr: "1° Calcule le prix d'un cahier en FCFA.", en: "1° Calculate the price of a book in FCFA.", ans: 250,
          sFr: ["3c + 2s = 1 150 et c + s = 450 ; on retranche 2 × (c + s) = 900.", "c = 1 150 − 900 = 250 FCFA."], sEn: ["3b + 2p = 1,150 and b + p = 450; subtract 2 × (b + p) = 900.", "b = 1,150 − 900 = 250 FCFA."] }),
        num({ d: 1, points: 2.5, fr: "2° On admet qu'un cahier coûte 250 FCFA. Calcule le prix d'un stylo en FCFA.", en: "2° Assume a book costs 250 FCFA. Calculate the price of a pen in FCFA.", ans: 200,
          sFr: ["s = 450 − 250.", "= 200 FCFA."], sEn: ["p = 450 − 250.", "= 200 FCFA."] }),
      ]),
    ]),
    partB(6, [
      B("FM.PYRAMIDE_CONE", "Situation – La tente du comice (6 points)", "Situation – The agricultural show tent (6 marks)",
        "Pour un comice agropastoral, on monte une tente en forme de pyramide régulière à base carrée de 4 m de côté et de 3 m de hauteur. On doit couvrir de bâche les 4 faces latérales. La figure ci-dessous représente la tente SABCD ; H est le centre de la base.",
        "For an agricultural show, a tent shaped like a regular square-based pyramid is put up, with a 4 m base side and a 3 m height. The 4 side faces must be covered with tarpaulin. The figure below shows the tent SABCD; H is the centre of the base.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule le volume d'air de la tente en m³.", en: "Task 1: calculate the volume of air in the tent in m³.", ans: 16,
          sFr: ["V = aire de la base × hauteur / 3.", "V = 16 × 3 / 3 = 16 m³."], sEn: ["V = base area × height / 3.", "V = 16 × 3 / 3 = 16 m³."] }),
        num({ d: 3, points: 3, fr: "Tâche 2 : calcule l'aire de bâche nécessaire en m², arrondie au centième (l'apothème est la hauteur d'une face).", en: "Task 2: calculate the tarpaulin area needed in m², rounded to the hundredth (the slant height is the height of a face).", ans: 28.84, tol: 0.01,
          sFr: ["Apothème : √(3² + 2²) = √13 ≈ 3,606 m (du sommet au milieu d'un côté).", "Aire : 4 × (4 × 3,606 / 2) ≈ 28,84 m²."], sEn: ["Slant height: √(3² + 2²) = √13 ≈ 3.606 m (from apex to midpoint of a side).", "Area: 4 × (4 × 3.606 / 2) ≈ 28.84 m²."] }),
      ], { svg: FIG_TENTE, altFr: "Pyramide SABCD à base carrée de 4 m de côté ; H est le centre de la base et la hauteur SH mesure 3 m.", altEn: "Pyramid SABCD with a square base of side 4 m; H is the centre of the base and the height SH is 3 m." }),
    ]),
  ]),
];

// ─── Physique, chimie et technologie (A 12 + B 8) ──────────────────────────────────────────────────────────────
const PHY: PaperSeed[] = [
  seq("PHY", 1, [
    partA(12, [
      B("CHI.ATOME_PH", "Exercice 1 – Atomes, ions et mole (6 points)", "Exercise 1 – Atoms, ions and the mole (6 marks)",
        "On donne M(O) = 16 g/mol et N_A = 6,02 × 10²³ mol⁻¹.", "Given M(O) = 16 g/mol and N_A = 6.02 × 10²³ mol⁻¹.", [
        mcq({ d: 1, points: 1, fr: "1° L'ion chlorure Cl⁻ provient d'un atome de chlore qui a :", en: "1° The chloride ion Cl⁻ comes from a chlorine atom that has:", c: ["gagné un électron", "perdu un électron", "gagné un proton", "perdu un neutron"], ok: 0,
          sFr: ["Un anion porte une charge négative : il a un électron de plus que de protons.", "Cl⁻ a gagné un électron."], sEn: ["An anion carries a negative charge: it has one more electron than protons.", "Cl⁻ has gained one electron."] }),
        tf({ d: 1, points: 1, fr: "2° Un atome est électriquement neutre.", en: "2° An atom is electrically neutral.", ok: true,
          sFr: ["L'atome a autant d'électrons (−) que de protons (+).", "Il est neutre : c'est vrai."], sEn: ["An atom has as many electrons (−) as protons (+).", "It is neutral: true."] }),
        num({ d: 1, points: 1, fr: "3° Calcule la masse molaire du dioxygène O₂ en g/mol.", en: "3° Calculate the molar mass of oxygen O₂ in g/mol.", ans: 32,
          sFr: ["M(O₂) = 2 × M(O).", "= 32 g/mol."], sEn: ["M(O₂) = 2 × M(O).", "= 32 g/mol."] }),
        num({ d: 2, points: 1.5, fr: "4° On admet M(O₂) = 32 g/mol. Calcule la quantité de matière dans 64 g de dioxygène, en mol.", en: "4° Assume M(O₂) = 32 g/mol. Calculate the amount of substance in 64 g of oxygen, in mol.", ans: 2,
          sFr: ["n = m / M.", "n = 64 / 32 = 2 mol."], sEn: ["n = m / M.", "n = 64 / 32 = 2 mol."] }),
        num({ d: 2, points: 1.5, fr: "5° Combien de molécules contiennent 2 mol de dioxygène ? (écris le résultat comme 1.204e24)", en: "5° How many molecules are in 2 mol of oxygen? (write the result like 1.204e24)", ans: "1.204e24", tol: 0.01,
          sFr: ["N = n × N_A.", "N = 2 × 6,02 × 10²³ = 1,204 × 10²⁴ molécules."], sEn: ["N = n × N_A.", "N = 2 × 6.02 × 10²³ = 1.204 × 10²⁴ molecules."] }),
      ]),
      B("FS.CHI.MELANGES", "Exercice 2 – Réaction chimique et combustion (6 points)", "Exercise 2 – Chemical reaction and combustion (6 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La combustion complète du carbone dans le dioxygène produit :", en: "1° The complete combustion of carbon in oxygen produces:", c: ["du dioxyde de carbone", "de l'eau", "du dihydrogène", "du monoxyde de carbone uniquement"], ok: 0,
          sFr: ["C + O₂ → CO₂.", "Le produit est le dioxyde de carbone."], sEn: ["C + O₂ → CO₂.", "The product is carbon dioxide."] }),
        mcq({ d: 1, points: 1.5, fr: "2° Le gaz qui trouble l'eau de chaux est :", en: "2° The gas that turns limewater cloudy is:", c: ["le dioxyde de carbone", "le dioxygène", "le diazote", "le dihydrogène"], ok: 0,
          sFr: ["L'eau de chaux est le réactif d'identification du CO₂.", "Elle se trouble en sa présence."], sEn: ["Limewater is the test for CO₂.", "It turns cloudy with it."] }),
        num({ d: 2, points: 2, fr: "3° 12 g de carbone brûlent complètement avec 32 g de dioxygène. Quelle masse de dioxyde de carbone se forme, en g ?", en: "3° 12 g of carbon burn completely with 32 g of oxygen. What mass of carbon dioxide forms, in g?", ans: 44,
          sFr: ["Conservation de la masse : masse des réactifs = masse des produits.", "12 + 32 = 44 g."], sEn: ["Conservation of mass: mass of reactants = mass of products.", "12 + 32 = 44 g."] }),
        tf({ d: 1, points: 1.5, fr: "4° Au cours d'une réaction chimique, les atomes sont conservés.", en: "4° During a chemical reaction, atoms are conserved.", ok: true,
          sFr: ["Les atomes se réarrangent en nouvelles molécules sans disparaître.", "C'est vrai : d'où la conservation de la masse."], sEn: ["Atoms rearrange into new molecules without disappearing.", "True: hence conservation of mass."] }),
      ]),
    ]),
    partB(8, [
      B("FS.CHI.MELANGES", "Situation – Le réchaud dans la chambre (8 points)", "Situation – The stove in the bedroom (8 marks)",
        "Par une nuit froide à Dschang, une famille veut chauffer une chambre fermée avec un réchaud à charbon de bois. La voisine les en dissuade en rappelant qu'un accident est déjà arrivé dans le quartier.",
        "On a cold night in Dschang, a family wants to heat a closed bedroom with a charcoal stove. The neighbour talks them out of it, recalling that an accident already happened in the area.", [
        essay({ d: 2, fr: "Tâche 1 : explique le danger d'une combustion de charbon dans une pièce fermée.", en: "Task 1: explain the danger of burning charcoal in a closed room.",
          rubric: grid(1, 1, 1),
          sFr: ["Dans une pièce fermée, le dioxygène s'épuise et la combustion devient incomplète.", "Elle produit du monoxyde de carbone (CO), gaz invisible, inodore et mortel qui empêche le sang de transporter le dioxygène."],
          sEn: ["In a closed room, oxygen runs out and combustion becomes incomplete.", "It produces carbon monoxide (CO), an invisible, odourless, deadly gas that stops the blood carrying oxygen."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : si 24 g de carbone brûlaient complètement (C + O₂ → CO₂ ; M(C) = 12 g/mol, M(CO₂) = 44 g/mol), quelle masse de CO₂ se formerait, en g ?", en: "Task 2: if 24 g of carbon burned completely (C + O₂ → CO₂; M(C) = 12 g/mol, M(CO₂) = 44 g/mol), what mass of CO₂ would form, in g?", ans: 88,
          sFr: ["n(C) = 24 / 12 = 2 mol, donc n(CO₂) = 2 mol.", "m(CO₂) = 2 × 44 = 88 g."], sEn: ["n(C) = 24 / 12 = 2 mol, so n(CO₂) = 2 mol.", "m(CO₂) = 2 × 44 = 88 g."] }),
        essay({ d: 2, fr: "Tâche 3 : donne trois conseils de sécurité à cette famille.", en: "Task 3: give three safety tips to this family.",
          rubric: grid(1, 1, 1),
          sFr: ["Ne jamais utiliser un réchaud à charbon dans une pièce fermée ; cuisiner dehors ou dans un endroit aéré.", "Se couvrir avec des vêtements chauds et des couvertures ; en cas de maux de tête ou de vertiges, aérer et sortir aussitôt."],
          sEn: ["Never use a charcoal stove in a closed room; cook outside or in a ventilated place.", "Keep warm with clothes and blankets; if headache or dizziness occurs, ventilate and get out at once."] }),
      ]),
    ]),
  ]),
  seq("PHY", 2, [
    partA(12, [
      B("FS.CHI.METAUX", "Exercice 1 – Électrolyse et concentration (6 points)", "Exercise 1 – Electrolysis and concentration (6 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Lors de l'électrolyse de l'eau, le dihydrogène se dégage :", en: "1° During the electrolysis of water, hydrogen is released:", c: ["à la cathode (électrode reliée au pôle −)", "à l'anode (électrode reliée au pôle +)", "aux deux électrodes", "dans l'air"], ok: 0,
          sFr: ["Le dioxygène se forme à l'anode, le dihydrogène à la cathode.", "Réponse : à la cathode."], sEn: ["Oxygen forms at the anode, hydrogen at the cathode.", "Answer: at the cathode."] }),
        mcq({ d: 1, points: 1, fr: "2° On identifie le dihydrogène car :", en: "2° Hydrogen is identified because:", c: ["il produit une légère détonation au contact d'une flamme", "il rallume une bûchette incandescente", "il trouble l'eau de chaux", "il bleuit le sulfate de cuivre anhydre"], ok: 0,
          sFr: ["La bûchette qui se rallume caractérise le dioxygène.", "Le dihydrogène « aboie » (petite détonation) près d'une flamme."], sEn: ["A glowing splint that relights shows oxygen.", "Hydrogen 'pops' (small explosion) near a flame."] }),
        num({ d: 1, points: 1.5, fr: "3° On recueille 30 mL de dihydrogène. Quel volume de dioxygène, en mL, a-t-on recueilli ?", en: "3° 30 mL of hydrogen is collected. What volume of oxygen, in mL, was collected?", ans: 15,
          sFr: ["V(H₂) = 2 × V(O₂).", "V(O₂) = 30 / 2 = 15 mL."], sEn: ["V(H₂) = 2 × V(O₂).", "V(O₂) = 30 / 2 = 15 mL."] }),
        num({ d: 2, points: 1.5, fr: "4° On dissout 0,2 mol de soluté pour obtenir 500 mL de solution. Calcule la concentration molaire en mol/L.", en: "4° 0.2 mol of solute is dissolved to make 500 mL of solution. Calculate the molar concentration in mol/L.", ans: 0.4,
          sFr: ["C = n / V avec V = 0,5 L.", "C = 0,2 / 0,5 = 0,4 mol/L."], sEn: ["C = n / V with V = 0.5 L.", "C = 0.2 / 0.5 = 0.4 mol/L."] }),
        num({ d: 1, points: 1, fr: "5° On dissout 10 g de sucre pour obtenir 0,5 L de solution. Calcule la concentration massique en g/L.", en: "5° 10 g of sugar is dissolved to make 0.5 L of solution. Calculate the mass concentration in g/L.", ans: 20,
          sFr: ["Cm = m / V.", "Cm = 10 / 0,5 = 20 g/L."], sEn: ["Cm = m / V.", "Cm = 10 / 0.5 = 20 g/L."] }),
      ]),
      B("CHI.ATOME_PH", "Exercice 2 – Le pH (6 points)", "Exercise 2 – pH (6 marks)",
        "Un élève mesure le pH de quatre liquides : jus de citron pH 2 ; vinaigre pH 3 ; eau pure pH 7 ; eau savonneuse pH 10.",
        "A student measures the pH of four liquids: lemon juice pH 2; vinegar pH 3; pure water pH 7; soapy water pH 10.", [
        mcq({ d: 1, points: 1, fr: "1° Le vinaigre est une solution :", en: "1° Vinegar is a solution that is:", c: ["acide", "basique", "neutre", "ni acide ni basique ni neutre"], ok: 0,
          sFr: ["pH = 3 < 7.", "Solution acide."], sEn: ["pH = 3 < 7.", "Acidic solution."] }),
        tf({ d: 1, points: 1, fr: "2° L'eau pure est neutre.", en: "2° Pure water is neutral.", ok: true,
          sFr: ["À 25 °C, pH = 7 correspond à une solution neutre.", "C'est vrai."], sEn: ["At 25 °C, pH = 7 means a neutral solution.", "True."] }),
        mcq({ d: 1, points: 1, fr: "3° L'eau savonneuse est :", en: "3° Soapy water is:", c: ["basique", "acide", "neutre", "corrosive pour les métaux comme un acide"], ok: 0,
          sFr: ["pH = 10 > 7.", "Solution basique."], sEn: ["pH = 10 > 7.", "Basic solution."] }),
        mcq({ d: 2, points: 1.5, fr: "4° Le liquide le plus acide est :", en: "4° The most acidic liquid is:", c: ["le jus de citron", "le vinaigre", "l'eau pure", "l'eau savonneuse"], ok: 0,
          sFr: ["Plus le pH est petit, plus la solution est acide.", "Le jus de citron (pH 2) est le plus acide."], sEn: ["The lower the pH, the more acidic the solution.", "Lemon juice (pH 2) is the most acidic."] }),
        mcq({ d: 2, points: 1.5, fr: "5° On dilue beaucoup l'eau savonneuse avec de l'eau pure. Son pH :", en: "5° The soapy water is diluted a lot with pure water. Its pH:", c: ["diminue en se rapprochant de 7", "augmente au-delà de 10", "devient inférieur à 7", "ne change pas"], ok: 0,
          sFr: ["La dilution rapproche le pH de 7.", "Pour une base, le pH diminue vers 7 sans le dépasser."], sEn: ["Dilution brings the pH towards 7.", "For a base, the pH falls towards 7 without going below it."] }),
      ]),
    ]),
    partB(8, [
      B("FS.CHI.METAUX", "Situation – Le sérum salé de l'infirmerie (8 points)", "Situation – The infirmary's saline solution (8 marks)",
        "L'infirmière du collège veut préparer 0,5 L d'eau salée à 9 g/L pour nettoyer des plaies. Elle dispose de sel (NaCl, M = 58,5 g/mol), d'une balance, d'une fiole jaugée de 500 mL et d'eau bouillie refroidie.",
        "The school nurse wants to prepare 0.5 L of salt water at 9 g/L to clean wounds. She has salt (NaCl, M = 58.5 g/mol), a balance, a 500 mL volumetric flask and boiled, cooled water.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule la masse de sel à peser, en g.", en: "Task 1: calculate the mass of salt to weigh, in g.", ans: 4.5,
          sFr: ["m = Cm × V.", "m = 9 × 0,5 = 4,5 g."], sEn: ["m = Cm × V.", "m = 9 × 0.5 = 4.5 g."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : calcule la concentration molaire de cette eau salée en mol/L, arrondie au millième.", en: "Task 2: calculate the molar concentration of this salt water in mol/L, rounded to the thousandth.", ans: 0.154, tol: 0.01,
          sFr: ["C = Cm / M.", "C = 9 / 58,5 ≈ 0,154 mol/L."], sEn: ["C = Cm / M.", "C = 9 / 58.5 ≈ 0.154 mol/L."] }),
        essay({ d: 2, fr: "Tâche 3 : décris le mode opératoire de la préparation et une règle d'hygiène à respecter.", en: "Task 3: describe the procedure for the preparation and one hygiene rule to follow.",
          rubric: grid(1, 1, 1),
          sFr: ["Peser 4,5 g de sel, l'introduire dans la fiole, ajouter de l'eau à moitié, agiter jusqu'à dissolution, compléter jusqu'au trait de jauge et homogénéiser.", "Hygiène : matériel propre, eau bouillie, se laver les mains, étiqueter et couvrir le flacon."],
          sEn: ["Weigh 4.5 g of salt, put it in the flask, half-fill with water, shake until dissolved, fill to the mark and mix.", "Hygiene: clean equipment, boiled water, wash hands, label and cover the bottle."] }),
      ]),
    ]),
  ]),
  seq("PHY", 3, [
    partA(12, [
      B("FX.PHY.POIDS_4E", "Exercice 1 – Poids et masse (5 points)", "Exercise 1 – Weight and mass (5 marks)", "On prend g = 10 N/kg sur la Terre.", "Take g = 10 N/kg on Earth.", [
        num({ d: 1, points: 1.5, fr: "1° Calcule le poids d'un sac de riz de 20 kg, en N.", en: "1° Calculate the weight of a 20 kg bag of rice, in N.", ans: 200,
          sFr: ["P = m × g.", "P = 20 × 10 = 200 N."], sEn: ["W = m × g.", "W = 20 × 10 = 200 N."] }),
        tf({ d: 1, points: 1, fr: "2° Sur la Lune, la masse du sac de riz reste 20 kg.", en: "2° On the Moon, the mass of the bag of rice stays 20 kg.", ok: true,
          sFr: ["La masse est la quantité de matière : elle ne dépend pas du lieu.", "Seul le poids change : c'est vrai."], sEn: ["Mass is the amount of matter: it does not depend on place.", "Only weight changes: true."] }),
        mcq({ d: 1, points: 1, fr: "3° L'unité du poids dans le système international est :", en: "3° The SI unit of weight is:", c: ["le newton (N)", "le kilogramme (kg)", "le joule (J)", "le watt (W)"], ok: 0,
          sFr: ["Le poids est une force.", "Il s'exprime en newtons."], sEn: ["Weight is a force.", "It is measured in newtons."] }),
        mcq({ d: 1, points: 1.5, fr: "4° Le poids se mesure avec :", en: "4° Weight is measured with:", c: ["un dynamomètre", "une balance", "un thermomètre", "un ampèremètre"], ok: 0,
          sFr: ["La balance mesure la masse.", "Le dynamomètre mesure une force, donc le poids."], sEn: ["A balance measures mass.", "A spring balance (dynamometer) measures a force, so weight."] }),
      ]),
      B("PF.PHY.MACHINES_SIMPLES", "Exercice 2 – Machines simples (7 points)", "Exercise 2 – Simple machines (7 marks)", "Frottements et masses des poulies négligés.", "Friction and pulley masses neglected.", [
        mcq({ d: 1, points: 1.5, fr: "1° Une poulie fixe permet :", en: "1° A fixed pulley makes it possible to:", c: ["de changer la direction de la force, avec F = P", "de diviser la force par 2", "de diviser la force par 4", "de supprimer le poids"], ok: 0,
          sFr: ["La poulie fixe ne réduit pas l'effort.", "Elle permet de tirer vers le bas pour soulever : F = P."], sEn: ["A fixed pulley does not reduce the effort.", "It lets you pull down to lift: F = W."] }),
        num({ d: 2, points: 2, fr: "2° Avec une poulie mobile, quelle force, en N, faut-il pour soulever une charge de 600 N ?", en: "2° With a movable pulley, what force, in N, lifts a load of 600 N?", ans: 300,
          sFr: ["La charge est soutenue par 2 brins.", "F = 600 / 2 = 300 N."], sEn: ["The load is held by 2 strands.", "F = 600 / 2 = 300 N."] }),
        num({ d: 2, points: 2, fr: "3° Un levier soulève une pierre de 900 N placée à 0,3 m du point d'appui ; on pousse à 1,5 m du point d'appui. Calcule la force nécessaire en N.", en: "3° A lever lifts a 900 N stone placed 0.3 m from the pivot; the effort is applied 1.5 m from the pivot. Calculate the force needed in N.", ans: 180,
          sFr: ["Équilibre du levier : F × 1,5 = 900 × 0,3.", "F = 270 / 1,5 = 180 N."], sEn: ["Lever balance: F × 1.5 = 900 × 0.3.", "F = 270 / 1.5 = 180 N."] }),
        mcq({ d: 2, points: 1.5, fr: "4° Dans une brouette, la charge se trouve entre le point d'appui (la roue) et la force. C'est un levier :", en: "4° In a wheelbarrow, the load is between the pivot (the wheel) and the effort. It is a lever that is:", c: ["inter-résistant", "inter-appui", "inter-moteur", "sans point d'appui"], ok: 0,
          sFr: ["Le nom du levier dépend de l'élément placé au milieu.", "La charge (résistance) est au milieu : levier inter-résistant."], sEn: ["A lever's name depends on what is in the middle.", "The load (resistance) is in the middle: second-class (load-in-middle) lever."] }),
      ]),
    ]),
    partB(8, [
      B("PF.PHY.MACHINES_SIMPLES", "Situation – Le garage de Mbouda (8 points)", "Situation – The Mbouda garage (8 marks)",
        "Dans un garage de Mbouda, un mécanicien doit soulever un moteur de 120 kg. Il dispose d'une poulie fixe et d'un palan à 6 brins. Seul, il ne peut tirer qu'avec une force de 300 N. On prend g = 10 N/kg. Le schéma ci-dessous représente la poulie fixe (a) et le palan (b).",
        "In a garage in Mbouda, a mechanic must lift a 120 kg engine. He has a fixed pulley and a 6-strand pulley block. Alone, he can only pull with a force of 300 N. Take g = 10 N/kg. The diagram below shows the fixed pulley (a) and the pulley block (b).", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule la force à exercer avec le palan à 6 brins, en N.", en: "Task 1: calculate the force needed with the 6-strand pulley block, in N.", ans: 200,
          sFr: ["Poids du moteur : 120 × 10 = 1 200 N.", "F = 1 200 / 6 = 200 N."], sEn: ["Weight of the engine: 120 × 10 = 1,200 N.", "F = 1,200 / 6 = 200 N."] }),
        num({ d: 1, points: 2, fr: "Tâche 2 : quelle force, en N, faudrait-il avec la poulie fixe seule ?", en: "Task 2: what force, in N, would the fixed pulley alone require?", ans: 1200,
          sFr: ["Avec une poulie fixe, F = P.", "F = 1 200 N."], sEn: ["With a fixed pulley, F = W.", "F = 1,200 N."] }),
        essay({ d: 2, fr: "Tâche 3 : quel dispositif le mécanicien doit-il choisir ? Justifie, et indique une contrepartie de ce choix.", en: "Task 3: which device should the mechanic choose? Justify, and give one trade-off of this choice.",
          rubric: grid(1, 1, 1),
          sFr: ["Le palan : 200 N < 300 N, il peut soulever le moteur seul ; avec la poulie fixe il faudrait 1 200 N, impossible.", "Contrepartie : il doit tirer 6 fois plus de corde que la hauteur de levage, donc l'opération est plus lente."],
          sEn: ["The pulley block: 200 N < 300 N, he can lift the engine alone; with the fixed pulley he would need 1,200 N, impossible.", "Trade-off: he must pull 6 times more rope than the lifting height, so it is slower."] }),
      ], { svg: FIG_GARAGE, altFr: "(a) Poulie fixe : le moteur de 120 kg pend d'un côté de la corde, la force F tire de l'autre. (b) Palan à 6 brins : deux moufles de trois poulies, le moteur de 120 kg suspendu à la moufle mobile, la force F sur le brin libre.", altEn: "(a) Fixed pulley: the 120 kg engine hangs on one side of the rope, force F pulls on the other. (b) 6-strand pulley block: two blocks of three pulleys, the 120 kg engine hanging from the lower block, force F on the free rope." }),
    ]),
  ]),
  seq("PHY", 4, [
    partA(12, [
      B("PF.PHY.ALTERNATIF_3E", "Exercice 1 – Courant alternatif (6 points)", "Exercise 1 – Alternating current (6 marks)", "", "", [
        num({ d: 1, points: 1.5, fr: "1° La tension du secteur a une fréquence de 50 Hz. Calcule sa période en ms.", en: "1° The mains voltage has a frequency of 50 Hz. Calculate its period in ms.", ans: 20,
          sFr: ["T = 1 / f = 1 / 50 = 0,02 s.", "T = 20 ms."], sEn: ["T = 1 / f = 1 / 50 = 0.02 s.", "T = 20 ms."] }),
        num({ d: 2, points: 1.5, fr: "2° Une tension a une valeur efficace de 230 V. Calcule sa valeur maximale en V, arrondie à l'unité.", en: "2° A voltage has an rms value of 230 V. Calculate its maximum value in V, rounded to the unit.", ans: 325, tol: 0.01,
          sFr: ["U_max = U_eff × √2.", "230 × 1,414 ≈ 325 V."], sEn: ["U_max = U_rms × √2.", "230 × 1.414 ≈ 325 V."] }),
        mcq({ d: 1, points: 1.5, fr: "3° Les grandes centrales d'Édéa et de Song Loulou, sur la Sanaga, sont des centrales :", en: "3° The large Edéa and Song Loulou power stations, on the Sanaga, are:", c: ["hydroélectriques", "nucléaires", "solaires", "éoliennes"], ok: 0,
          sFr: ["Elles utilisent la force de l'eau du fleuve.", "Ce sont des centrales hydroélectriques."], sEn: ["They use the force of the river's water.", "They are hydroelectric stations."] }),
        mcq({ d: 2, points: 1.5, fr: "4° Un transformateur sert à :", en: "4° A transformer is used to:", c: ["modifier la valeur d'une tension alternative", "transformer l'alternatif en énergie chimique", "produire du courant à partir de rien", "mesurer l'intensité"], ok: 0,
          sFr: ["Le transformateur élève ou abaisse une tension alternative.", "Exemple : l'adaptateur secteur d'un téléphone abaisse 220 V."], sEn: ["A transformer raises or lowers an alternating voltage.", "Example: a phone charger lowers 220 V."] }),
      ]),
      B("FS.PHY.ENERGIE_ELEC", "Exercice 2 – Puissance et énergie (6 points)", "Exercise 2 – Power and energy (6 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Un appareil branché sous 220 V est traversé par un courant de 5 A. Calcule sa puissance en W.", en: "1° An appliance on 220 V carries a current of 5 A. Calculate its power in W.", ans: 1100,
          sFr: ["P = U × I.", "P = 220 × 5 = 1 100 W."], sEn: ["P = U × I.", "P = 220 × 5 = 1,100 W."] }),
        num({ d: 2, points: 2, fr: "2° On admet P = 1 100 W. Calcule l'énergie consommée en 3 h, en kWh.", en: "2° Assume P = 1,100 W. Calculate the energy used in 3 h, in kWh.", ans: 3.3,
          sFr: ["E = P × t = 1,1 kW × 3 h.", "E = 3,3 kWh."], sEn: ["E = P × t = 1.1 kW × 3 h.", "E = 3.3 kWh."] }),
        mcq({ d: 2, points: 2, fr: "3° Cet appareil fonctionne normalement sous 5 A. Quel fusible choisir ?", en: "3° This appliance normally draws 5 A. Which fuse should be chosen?", c: ["6 A", "2 A", "4 A", "32 A"], ok: 0,
          sFr: ["Le calibre doit être juste supérieur à l'intensité normale.", "2 A et 4 A fondraient ; 32 A ne protégerait pas : 6 A."], sEn: ["The rating must be just above the normal current.", "2 A and 4 A would blow; 32 A would not protect: 6 A."] }),
      ]),
    ]),
    partB(8, [
      B("FS.PHY.ENERGIE_ELEC", "Situation – Le fer à repasser (8 points)", "Situation – The iron (8 marks)",
        "Chez la couturière Mme Ekane, un fer à repasser de 1 000 W fonctionne 30 minutes par jour. Le kilowattheure coûte 50 FCFA (prix supposé). Elle veut savoir combien ce fer lui coûte par mois de 30 jours.",
        "At Mrs Ekane's sewing shop, a 1,000 W iron runs 30 minutes a day. A kilowatt-hour costs 50 FCFA (assumed price). She wants to know what the iron costs her per 30-day month.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule l'énergie consommée par le fer en une journée, en kWh.", en: "Task 1: calculate the energy used by the iron in one day, in kWh.", ans: 0.5,
          sFr: ["E = P × t = 1 kW × 0,5 h.", "E = 0,5 kWh."], sEn: ["E = P × t = 1 kW × 0.5 h.", "E = 0.5 kWh."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : on admet 0,5 kWh par jour. Calcule le coût mensuel en FCFA.", en: "Task 2: assume 0.5 kWh per day. Calculate the monthly cost in FCFA.", ans: 750,
          sFr: ["Énergie mensuelle : 0,5 × 30 = 15 kWh.", "Coût : 15 × 50 = 750 FCFA."], sEn: ["Monthly energy: 0.5 × 30 = 15 kWh.", "Cost: 15 × 50 = 750 FCFA."] }),
        essay({ d: 2, fr: "Tâche 3 : donne deux conseils pour économiser l'énergie et un conseil de sécurité pour l'usage du fer.", en: "Task 3: give two energy-saving tips and one safety tip for using the iron.",
          rubric: grid(0.5, 1, 0.5),
          sFr: ["Économies : repasser en une seule fois plusieurs vêtements, débrancher le fer dès la fin, régler la température au tissu.", "Sécurité : ne pas toucher le fer avec les mains mouillées, vérifier le cordon, brancher sur une prise avec terre."],
          sEn: ["Savings: iron many clothes in one session, unplug the iron right after, set the temperature to the fabric.", "Safety: never touch the iron with wet hands, check the cord, plug into an earthed socket."] }),
      ]),
    ]),
  ]),
  seq("PHY", 5, [
    partA(12, [
      B("PF.CHI.PETROLE_PLASTIQUES", "Exercice 1 – Pétrole et plastiques (6 points)", "Exercise 1 – Oil and plastics (6 marks)", "", "", [
        mcq({ d: 1, points: 1.5, fr: "1° Le pétrole brut est :", en: "1° Crude oil is:", c: ["un mélange d'hydrocarbures", "un corps pur", "un métal liquide", "une solution aqueuse"], ok: 0,
          sFr: ["Le pétrole contient de nombreux composés de carbone et d'hydrogène.", "C'est un mélange d'hydrocarbures."], sEn: ["Crude oil contains many carbon-hydrogen compounds.", "It is a mixture of hydrocarbons."] }),
        tf({ d: 1, points: 1.5, fr: "2° La raffinerie de la SONARA se trouve à Limbé.", en: "2° The SONARA refinery is in Limbe.", ok: true,
          sFr: ["La Société nationale de raffinage est installée à Limbé, dans le Sud-Ouest.", "C'est vrai."], sEn: ["The national refining company is located in Limbe, in the South-West.", "True."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Une matière thermoplastique :", en: "3° A thermoplastic material:", c: ["se ramollit à la chaleur et peut être remoulée", "durcit définitivement à la chaleur", "ne brûle jamais", "est un métal"], ok: 0,
          sFr: ["Les thermoplastiques (polyéthylène des sachets, PET des bouteilles) se ramollissent quand on les chauffe.", "On peut les remouler, donc les recycler."], sEn: ["Thermoplastics (polyethylene bags, PET bottles) soften when heated.", "They can be remoulded, so recycled."] }),
        mcq({ d: 1, points: 1.5, fr: "4° Le principal problème environnemental des plastiques est :", en: "4° The main environmental problem of plastics is:", c: ["ils se dégradent très lentement dans la nature", "ils sont trop lourds", "ils conduisent l'électricité", "ils sont comestibles"], ok: 0,
          sFr: ["Les plastiques mettent des dizaines à des centaines d'années à se dégrader.", "Ils polluent sols, cours d'eau et océans."], sEn: ["Plastics take decades to centuries to break down.", "They pollute soil, rivers and oceans."] }),
      ]),
      B("PF.PHY.MOTEUR_INSTALLATION", "Exercice 2 – Installation domestique et moteur (6 points)", "Exercise 2 – Home wiring and motor (6 marks)", "", "", [
        mcq({ d: 1, points: 1.5, fr: "1° Dans une maison, les appareils sont branchés :", en: "1° In a house, appliances are connected:", c: ["en dérivation", "en série", "un seul à la fois", "sans fil de phase"], ok: 0,
          sFr: ["En dérivation, chaque appareil reçoit 220 V et fonctionne seul.", "Si l'un tombe en panne, les autres continuent."], sEn: ["In parallel, each appliance gets 220 V and works independently.", "If one fails, the others keep working."] }),
        mcq({ d: 2, points: 1.5, fr: "2° Le fil de terre relié à la carcasse métallique d'un appareil sert à :", en: "2° The earth wire connected to an appliance's metal casing serves to:", c: ["protéger les personnes contre l'électrocution", "augmenter la puissance", "économiser l'énergie", "allumer l'appareil"], ok: 0,
          sFr: ["En cas de défaut, le courant s'écoule vers la terre plutôt qu'à travers le corps.", "Il protège les personnes."], sEn: ["If there is a fault, the current flows to earth rather than through the body.", "It protects people."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Le disjoncteur différentiel coupe le courant quand :", en: "3° A residual-current circuit breaker cuts the current when:", c: ["une fuite de courant est détectée", "on allume une lampe", "la tension est normale", "il fait nuit"], ok: 0,
          sFr: ["Il compare le courant qui entre et celui qui sort.", "Une différence (fuite) déclenche la coupure."], sEn: ["It compares the current going in and coming out.", "A difference (leak) trips it."] }),
        tf({ d: 1, points: 1.5, fr: "4° Un moteur électrique convertit l'énergie électrique en énergie mécanique.", en: "4° An electric motor converts electrical energy into mechanical energy.", ok: true,
          sFr: ["Le moteur fait tourner un axe grâce au courant.", "C'est vrai (avec des pertes en chaleur)."], sEn: ["A motor turns a shaft using current.", "True (with some heat losses)."] }),
      ]),
    ]),
    partB(8, [
      B("PF.CHI.PETROLE_PLASTIQUES", "Situation – Le groupe électrogène du quartier (8 points)", "Situation – The neighbourhood generator (8 marks)",
        "Lors des coupures, un commerçant de Garoua fait tourner un groupe électrogène à essence 5 h par jour ; il consomme 0,8 L par heure. Il stocke l'essence dans des bouteilles en plastique sous son comptoir et brûle ses déchets plastiques derrière la boutique. Prix supposé de l'essence : 840 FCFA/L.",
        "During power cuts, a shopkeeper in Garoua runs a petrol generator 5 h a day; it uses 0.8 L per hour. He stores petrol in plastic bottles under his counter and burns his plastic waste behind the shop. Assumed petrol price: 840 FCFA/L.", [
        num({ d: 2, points: 2, fr: "Tâche 1 : calcule la dépense journalière en essence, en FCFA.", en: "Task 1: calculate the daily spending on petrol, in FCFA.", ans: 3360,
          sFr: ["Consommation : 0,8 × 5 = 4 L par jour.", "Dépense : 4 × 840 = 3 360 FCFA."], sEn: ["Consumption: 0.8 × 5 = 4 L per day.", "Spending: 4 × 840 = 3,360 FCFA."] }),
        essay({ d: 2, fr: "Tâche 2 : explique les dangers du stockage de l'essence sous le comptoir et du brûlage des plastiques.", en: "Task 2: explain the dangers of storing petrol under the counter and of burning plastics.",
          rubric: grid(1, 1, 1),
          sFr: ["L'essence est très inflammable ; ses vapeurs peuvent prendre feu à la moindre étincelle et provoquer un incendie.", "Brûler les plastiques dégage des fumées toxiques (irritations, maladies respiratoires) et pollue l'air."],
          sEn: ["Petrol is highly flammable; its vapours can ignite at the slightest spark and cause a fire.", "Burning plastics gives off toxic fumes (irritation, respiratory diseases) and pollutes the air."] }),
        essay({ d: 2, fr: "Tâche 3 : propose au commerçant trois mesures plus sûres et plus respectueuses de l'environnement.", en: "Task 3: suggest three safer and more environmentally friendly measures to the shopkeeper.",
          rubric: grid(1, 1, 1),
          sFr: ["Stocker l'essence dans un bidon homologué, fermé, loin de toute flamme, à l'extérieur ; placer le groupe dehors (gaz d'échappement).", "Trier les plastiques et les remettre à un récupérateur ; envisager un panneau solaire pour l'éclairage."],
          sEn: ["Store petrol in an approved closed can, away from flames, outside; place the generator outdoors (exhaust gases).", "Sort plastics and give them to a collector; consider a solar panel for lighting."] }),
      ]),
    ]),
  ]),
  seq("PHY", 6, [
    partA(12, [
      B("FS.PHY.TECHNO", "Exercice 1 – Transmission et moteurs (6 points)", "Exercise 1 – Transmission and engines (6 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° Sur un vélo, le plateau a 48 dents et le pignon 16 dents. Le cycliste pédale à 60 tr/min. Calcule la vitesse de rotation de la roue arrière en tr/min.", en: "1° On a bicycle, the chainring has 48 teeth and the sprocket 16. The cyclist pedals at 60 rpm. Calculate the rear wheel's speed in rpm.", ans: 180,
          sFr: ["N₂ = N₁ × Z₁ / Z₂.", "N₂ = 60 × 48 / 16 = 180 tr/min."], sEn: ["N₂ = N₁ × Z₁ / Z₂.", "N₂ = 60 × 48 / 16 = 180 rpm."] }),
        num({ d: 2, points: 2, fr: "2° Une poulie motrice de 8 cm tourne à 1 200 tr/min et entraîne une poulie de 24 cm. Calcule la vitesse de cette poulie en tr/min.", en: "2° An 8 cm driving pulley turns at 1,200 rpm and drives a 24 cm pulley. Calculate this pulley's speed in rpm.", ans: 400,
          sFr: ["N₂ = N₁ × d₁ / d₂.", "N₂ = 1 200 × 8 / 24 = 400 tr/min."], sEn: ["N₂ = N₁ × d₁ / d₂.", "N₂ = 1,200 × 8 / 24 = 400 rpm."] }),
        mcq({ d: 2, points: 2, fr: "3° Dans un moteur à 2 temps, le cycle complet se fait en :", en: "3° In a 2-stroke engine, the complete cycle takes:", c: ["un tour de vilebrequin", "deux tours de vilebrequin", "quatre tours de vilebrequin", "un demi-tour de vilebrequin"], ok: 0,
          sFr: ["Le moteur 2 temps réalise ses 4 phases en 2 courses du piston.", "Soit un tour de vilebrequin (contre deux pour le 4 temps)."], sEn: ["A 2-stroke engine performs its 4 phases in 2 piston strokes.", "That is one crankshaft turn (two for a 4-stroke)."] }),
      ]),
      B("CHI.ATOME_PH", "Exercice 2 – Révision de chimie (6 points)", "Exercise 2 – Chemistry revision (6 marks)",
        "On donne : Ca = 40 g/mol ; C = 12 g/mol ; O = 16 g/mol.", "Given: Ca = 40 g/mol; C = 12 g/mol; O = 16 g/mol.", [
        num({ d: 1, points: 2, fr: "1° Calcule la masse molaire du carbonate de calcium CaCO₃ en g/mol.", en: "1° Calculate the molar mass of calcium carbonate CaCO₃ in g/mol.", ans: 100,
          sFr: ["M = 40 + 12 + 3 × 16.", "= 100 g/mol."], sEn: ["M = 40 + 12 + 3 × 16.", "= 100 g/mol."] }),
        num({ d: 1, points: 2, fr: "2° On admet M(CaCO₃) = 100 g/mol. Calcule la quantité de matière dans 50 g de CaCO₃, en mol.", en: "2° Assume M(CaCO₃) = 100 g/mol. Calculate the amount of substance in 50 g of CaCO₃, in mol.", ans: 0.5,
          sFr: ["n = m / M.", "n = 50 / 100 = 0,5 mol."], sEn: ["n = m / M.", "n = 50 / 100 = 0.5 mol."] }),
        tf({ d: 1, points: 2, fr: "3° Une solution de pH 12 est basique.", en: "3° A solution with pH 12 is basic.", ok: true,
          sFr: ["pH > 7 : solution basique.", "C'est vrai."], sEn: ["pH > 7: basic solution.", "True."] }),
      ]),
    ]),
    partB(8, [
      B("FS.PHY.TECHNO", "Situation – La moto-taxi de Moussa (8 points)", "Situation – Moussa's motorbike taxi (8 marks)",
        "Moussa, conducteur de moto-taxi à Ngaoundéré, a une moto à moteur 4 temps monocylindre de 125 cm³. Le moteur fume beaucoup et chauffe. Un mécanicien lui parle de vidange, de bougie et de filtre à air.",
        "Moussa, a motorbike-taxi driver in Ngaoundéré, has a bike with a 125 cm³ single-cylinder 4-stroke engine. The engine smokes a lot and overheats. A mechanic talks to him about oil changes, the spark plug and the air filter.", [
        essay({ d: 2, fr: "Tâche 1 : explique à Moussa les quatre temps du fonctionnement de son moteur.", en: "Task 1: explain to Moussa the four strokes of his engine.",
          rubric: grid(1, 1, 1),
          sFr: ["Admission : le piston descend, le mélange air-essence entre ; compression : le piston remonte et comprime le mélange.", "Explosion-détente : la bougie enflamme le mélange, qui repousse le piston (seul temps moteur) ; échappement : le piston remonte et chasse les gaz brûlés."],
          sEn: ["Intake: the piston goes down, the air-fuel mixture enters; compression: the piston rises and squeezes the mixture.", "Power: the spark plug ignites the mixture, which pushes the piston down (the only working stroke); exhaust: the piston rises and expels burnt gases."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : le moteur tourne à 3 000 tr/min. Combien d'explosions se produisent par minute dans le cylindre ?", en: "Task 2: the engine runs at 3,000 rpm. How many explosions happen per minute in the cylinder?", ans: 1500,
          sFr: ["Dans un moteur 4 temps, il y a une explosion tous les deux tours.", "3 000 / 2 = 1 500 explosions par minute."], sEn: ["In a 4-stroke engine, there is one explosion every two turns.", "3,000 / 2 = 1,500 explosions per minute."] }),
        essay({ d: 2, fr: "Tâche 3 : propose trois opérations d'entretien et explique leur intérêt pour la moto et pour l'environnement.", en: "Task 3: suggest three maintenance operations and explain their benefit for the bike and for the environment.",
          rubric: grid(1, 1, 1),
          sFr: ["Vidange régulière (lubrification, moins d'usure et d'échauffement) ; nettoyage ou changement de la bougie (bonne combustion).", "Nettoyage du filtre à air (mélange correct) : moins de fumée, moins de consommation et moins de pollution."],
          sEn: ["Regular oil change (lubrication, less wear and overheating); clean or replace the spark plug (good combustion).", "Clean the air filter (correct mixture): less smoke, lower consumption and less pollution."] }),
      ]),
    ]),
  ]),
];

// ─── SVTEEHB (A 10 + B 10) ─────────────────────────────────────────────────────────────────────────────────────
const SVT: PaperSeed[] = [
  seq("SVT", 1, [
    partA(10, [
      B("FX.SVT.PUBERTE_4E", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple choice (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Chez l'homme, les spermatozoïdes sont produits dans :", en: "1° In men, sperm cells are produced in:", c: ["les testicules", "la prostate", "la vessie", "l'urètre"], ok: 0,
          sFr: ["Les testicules sont les glandes sexuelles mâles.", "Ils produisent les spermatozoïdes et la testostérone."], sEn: ["The testes are the male sex glands.", "They produce sperm cells and testosterone."] }),
        mcq({ d: 1, points: 1, fr: "2° Chez la jeune fille, un signe de la puberté est :", en: "2° In a girl, a sign of puberty is:", c: ["l'apparition des règles", "la mue de la voix", "la pousse de la barbe", "la chute des dents de lait"], ok: 0,
          sFr: ["Les premières règles montrent que les ovaires commencent à fonctionner.", "La mue et la barbe concernent les garçons."], sEn: ["The first period shows the ovaries are starting to work.", "Voice breaking and beard concern boys."] }),
        tf({ d: 1, points: 1, fr: "3° Les transformations de la puberté sont commandées par des hormones.", en: "3° The changes of puberty are controlled by hormones.", ok: true,
          sFr: ["Les hormones sexuelles (testostérone, œstrogènes) déclenchent ces transformations.", "C'est vrai."], sEn: ["Sex hormones (testosterone, oestrogens) trigger these changes.", "True."] }),
        mcq({ d: 1, points: 1, fr: "4° La fécondation est :", en: "4° Fertilisation is:", c: [{ fr: "la fusion d'un spermatozoïde et d'un ovule", en: "the fusion of a sperm cell and an ovum" }, { fr: "la nidation de l'embryon", en: "the implantation of the embryo" }, { fr: "l'accouchement", en: "childbirth" }, { fr: "l'ovulation", en: "ovulation" }], ok: 0,
          sFr: ["Un spermatozoïde pénètre dans l'ovule ; leurs noyaux fusionnent.", "Il se forme une cellule-œuf."], sEn: ["A sperm cell enters the ovum; their nuclei fuse.", "A zygote forms."] }),
      ]),
      B("SVT.REPRO_SANTE", "Exercice 2 – Le cycle menstruel (6 points)", "Exercise 2 – The menstrual cycle (6 marks)",
        "Le cycle de Brenda dure régulièrement 28 jours. Ses règles durent du 1er au 5e jour du cycle.", "Brenda's cycle regularly lasts 28 days. Her period lasts from day 1 to day 5 of the cycle.", [
        num({ d: 1, points: 2, fr: "1° Vers quel jour du cycle a lieu l'ovulation ?", en: "1° Around which day of the cycle does ovulation occur?", ans: 14,
          sFr: ["L'ovulation a lieu environ 14 jours avant les règles suivantes.", "28 − 14 = 14 : vers le 14e jour."], sEn: ["Ovulation occurs about 14 days before the next period.", "28 − 14 = 14: around day 14."] }),
        mcq({ d: 2, points: 2, fr: "2° La période où un rapport peut le plus probablement aboutir à une grossesse se situe :", en: "2° The period when intercourse is most likely to lead to pregnancy is:", c: ["autour du 14e jour", "pendant les règles", "les derniers jours du cycle", "à aucun moment"], ok: 0,
          sFr: ["L'ovule vit environ 24 h et les spermatozoïdes quelques jours.", "La période fécondable est autour de l'ovulation, vers le 14e jour."], sEn: ["The ovum lives about 24 h and sperm a few days.", "The fertile period is around ovulation, about day 14."] }),
        tf({ d: 1, points: 2, fr: "3° La pilule contraceptive protège contre les IST.", en: "3° The contraceptive pill protects against STIs.", ok: false,
          sFr: ["La pilule empêche l'ovulation mais pas le contact des liquides sexuels.", "Seul le préservatif protège des IST : c'est faux."], sEn: ["The pill prevents ovulation but not contact between sexual fluids.", "Only the condom protects against STIs: false."] }),
      ]),
    ]),
    partB(10, [
      B("SVT.REPRO_SANTE", "Situation – Une grossesse précoce (10 points)", "Situation – An early pregnancy (10 marks)",
        "Clarisse, 15 ans, élève de 3e à Bafang, est enceinte. Elle a peur, se cache et pense abandonner l'école. Ses camarades ne savent pas comment l'aider ; certains se moquent d'elle.",
        "Clarisse, 15, a Form 3ᵉ student in Bafang, is pregnant. She is scared, hides and thinks of leaving school. Her classmates do not know how to help her; some make fun of her.", [
        essay({ d: 2, fr: "Tâche 1 : présente deux risques d'une grossesse précoce pour la santé et deux pour l'avenir de la jeune fille.", en: "Task 1: present two health risks of an early pregnancy and two risks for the girl's future.",
          rubric: grid(1.5, 1.5, 1),
          sFr: ["Santé : accouchement difficile (bassin pas encore mûr), anémie, risques liés aux avortements clandestins.", "Avenir : abandon scolaire, dépendance économique, rejet social."],
          sEn: ["Health: difficult delivery (pelvis not yet mature), anaemia, risks of unsafe abortions.", "Future: dropping out of school, economic dependence, social rejection."] }),
        essay({ d: 2, fr: "Tâche 2 : explique à tes camarades comment soutenir Clarisse.", en: "Task 2: explain to your classmates how to support Clarisse.",
          rubric: grid(1, 1, 1),
          sFr: ["Ne pas se moquer, l'écouter et l'encourager à rester à l'école.", "L'inciter à en parler à ses parents, à un conseiller d'orientation et à suivre les consultations prénatales au centre de santé."],
          sEn: ["Do not mock her, listen and encourage her to stay in school.", "Urge her to talk to her parents and a school counsellor and to attend antenatal visits at the health centre."] }),
        essay({ d: 2, fr: "Tâche 3 : propose trois moyens de prévenir les grossesses précoces chez les jeunes.", en: "Task 3: suggest three ways to prevent early pregnancies among young people.",
          rubric: grid(1, 1, 1),
          sFr: ["L'abstinence ou le report des premiers rapports ; l'éducation à la sexualité en famille et à l'école.", "L'utilisation correcte du préservatif et le recours aux conseils des centres de santé."],
          sEn: ["Abstinence or delaying first intercourse; sex education at home and at school.", "Correct use of condoms and seeking advice at health centres."] }),
      ]),
    ]),
  ]),
  seq("SVT", 2, [
    partA(10, [
      B("FS.SVT.MICROBIO", "Exercice 1 – Microbes et défenses de l'organisme (5 points)", "Exercise 1 – Germs and body defences (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Un virus :", en: "1° A virus:", c: ["ne se multiplie qu'à l'intérieur d'une cellule vivante", "est une bactérie de grande taille", "se soigne avec les antibiotiques", "est visible à l'œil nu"], ok: 0,
          sFr: ["Le virus n'a pas de vie autonome.", "Il utilise une cellule vivante pour se multiplier."], sEn: ["A virus has no independent life.", "It uses a living cell to multiply."] }),
        mcq({ d: 1, points: 1, fr: "2° La phagocytose est réalisée par :", en: "2° Phagocytosis is carried out by:", c: ["certains globules blancs", "les globules rouges", "les plaquettes", "les anticorps seuls"], ok: 0,
          sFr: ["Les phagocytes (globules blancs) englobent et digèrent les microbes.", "C'est une défense rapide et non spécifique."], sEn: ["Phagocytes (white blood cells) engulf and digest germs.", "It is a fast, non-specific defence."] }),
        mcq({ d: 2, points: 1, fr: "3° Contrairement au vaccin, le sérum :", en: "3° Unlike a vaccine, a serum:", c: ["apporte des anticorps tout faits, pour une action immédiate mais brève", "donne une protection pour toute la vie", "contient des microbes atténués", "agit seulement après plusieurs semaines"], ok: 0,
          sFr: ["Le sérum contient des anticorps déjà fabriqués : effet immédiat, mais passager.", "Le vaccin fait produire ses propres anticorps : effet retardé mais durable."], sEn: ["A serum contains ready-made antibodies: immediate but short-lived effect.", "A vaccine makes the body produce its own antibodies: delayed but lasting effect."] }),
        tf({ d: 1, points: 1, fr: "4° L'asepsie consiste à éviter l'entrée des microbes, par exemple en stérilisant le matériel.", en: "4° Asepsis means preventing germs from entering, for example by sterilising equipment.", ok: true,
          sFr: ["L'asepsie prévient la contamination ; l'antisepsie détruit les microbes déjà présents.", "C'est vrai."], sEn: ["Asepsis prevents contamination; antisepsis destroys germs already present.", "True."] }),
        num({ d: 2, points: 1, fr: "5° Une bactérie se divise en deux toutes les 30 minutes. Combien de bactéries obtient-on à partir d'une seule au bout de 2 h ?", en: "5° A bacterium divides in two every 30 minutes. How many bacteria come from a single one after 2 h?", ans: 16,
          sFr: ["2 h = 4 périodes de 30 min.", "2⁴ = 16 bactéries."], sEn: ["2 h = 4 periods of 30 min.", "2⁴ = 16 bacteria."] }),
      ]),
      B("FX.SVT.IST_4E", "Exercice 2 – Les IST (5 points)", "Exercise 2 – STIs (5 marks)",
        "Document : dans un centre de santé, sur 200 jeunes dépistés, 6 sont porteurs du VIH. Plusieurs ignoraient être infectés car ils ne présentaient aucun symptôme.",
        "Document: in a health centre, out of 200 young people tested, 6 carry HIV. Several did not know they were infected because they had no symptoms.", [
        num({ d: 1, points: 2, fr: "1° Calcule le pourcentage de jeunes porteurs du VIH.", en: "1° Calculate the percentage of young people carrying HIV.", ans: 3,
          sFr: ["6 / 200 × 100.", "= 3 %."], sEn: ["6 / 200 × 100.", "= 3%."] }),
        mcq({ d: 2, points: 2, fr: "2° Pourquoi certains jeunes ignoraient-ils leur infection ?", en: "2° Why did some young people not know they were infected?", c: ["l'infection par le VIH peut rester longtemps sans symptôme", "le VIH guérit tout seul", "le test est inutile", "le VIH ne touche que les adultes"], ok: 0,
          sFr: ["Après l'infection, une longue phase sans signe peut durer des années.", "Seul le dépistage permet de savoir."], sEn: ["After infection, a long symptom-free phase can last years.", "Only testing can tell."] }),
        tf({ d: 1, points: 1, fr: "3° Le dépistage permet une prise en charge précoce par les médicaments antirétroviraux.", en: "3° Testing allows early treatment with antiretroviral drugs.", ok: true,
          sFr: ["Les ARV, pris tôt, ralentissent le virus et réduisent la transmission.", "C'est vrai."], sEn: ["ARVs, taken early, slow the virus and reduce transmission.", "True."] }),
      ]),
    ]),
    partB(10, [
      B("FS.SVT.MICROBIO", "Situation – La campagne de vaccination (10 points)", "Situation – The vaccination campaign (10 marks)",
        "Une campagne de vaccination contre la rougeole passe dans ton village. Ta tante refuse de faire vacciner ses enfants : « Ils ne sont pas malades, pourquoi les piquer ? » Un voisin dit aussi qu'il suffit de soigner la maladie quand elle arrive.",
        "A measles vaccination campaign comes to your village. Your aunt refuses to have her children vaccinated: 'They are not sick, why prick them?' A neighbour also says it is enough to treat the disease when it comes.", [
        essay({ d: 2, fr: "Tâche 1 : explique à ta tante comment le vaccin protège l'organisme.", en: "Task 1: explain to your aunt how the vaccine protects the body.",
          rubric: grid(1.5, 1.5, 1),
          sFr: ["Le vaccin contient le microbe atténué ou tué (ou une partie) : il ne rend pas malade.", "L'organisme fabrique des anticorps et des cellules mémoire ; au contact du vrai microbe, il réagit vite et fort."],
          sEn: ["The vaccine contains a weakened or killed germ (or part of it): it does not make you ill.", "The body makes antibodies and memory cells; meeting the real germ, it reacts quickly and strongly."] }),
        essay({ d: 2, fr: "Tâche 2 : réponds au voisin en montrant pourquoi il vaut mieux prévenir que guérir.", en: "Task 2: answer the neighbour by showing why prevention is better than cure.",
          rubric: grid(1, 1, 1),
          sFr: ["La rougeole peut entraîner des complications graves (pneumonie, cécité, décès) avant tout traitement.", "Vacciner protège l'enfant et la communauté (moins de transmission) et coûte moins cher que soigner."],
          sEn: ["Measles can cause serious complications (pneumonia, blindness, death) before any treatment.", "Vaccination protects the child and the community (less transmission) and costs less than treatment."] }),
        essay({ d: 2, fr: "Tâche 3 : rédige un court message pour encourager les parents du village à faire vacciner leurs enfants.", en: "Task 3: write a short message encouraging the village parents to have their children vaccinated.",
          rubric: grid(1, 1, 1),
          sFr: ["Le message interpelle les parents et rappelle le danger de la rougeole.", "Il indique que le vaccin est sûr et gratuit pendant la campagne, et donne le lieu et la date."],
          sEn: ["The message addresses the parents and recalls the danger of measles.", "It states that the vaccine is safe and free during the campaign, and gives the place and date."] }),
      ]),
    ]),
  ]),
  seq("SVT", 3, [
    partA(10, [
      B("FS.SVT.SOLS_ROCHES", "Exercice 1 – Les sols (5 points)", "Exercise 1 – Soils (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'horizon le plus riche en humus est :", en: "1° The horizon richest in humus is:", c: ["l'horizon de surface", "la roche mère", "l'horizon le plus profond", "aucun"], ok: 0,
          sFr: ["Les débris végétaux se décomposent en surface.", "L'horizon supérieur est le plus riche en humus."], sEn: ["Plant debris decomposes at the surface.", "The top horizon is the richest in humus."] }),
        mcq({ d: 1, points: 1, fr: "2° L'érosion des sols est surtout favorisée par :", en: "2° Soil erosion is mainly favoured by:", c: ["le déboisement des pentes", "la plantation de haies", "le paillage", "les cultures en terrasses"], ok: 0,
          sFr: ["Sans végétation, la pluie emporte la terre des pentes.", "Les trois autres pratiques protègent le sol."], sEn: ["Without vegetation, rain washes soil off slopes.", "The other three practices protect the soil."] }),
        num({ d: 2, points: 1.5, fr: "3° 250 g de terre fraîche ne pèsent plus que 200 g après séchage. Calcule le pourcentage d'eau.", en: "3° 250 g of fresh soil weighs only 200 g after drying. Calculate the percentage of water.", ans: 20,
          sFr: ["Eau : 250 − 200 = 50 g.", "50 / 250 × 100 = 20 %."], sEn: ["Water: 250 − 200 = 50 g.", "50 / 250 × 100 = 20%."] }),
        tf({ d: 1, points: 1.5, fr: "4° Le sol se forme à partir de l'altération de la roche mère et de la matière organique.", en: "4° Soil forms from the weathering of the parent rock and from organic matter.", ok: true,
          sFr: ["La roche se fragmente sous l'action du climat et des êtres vivants ; l'humus s'y ajoute.", "C'est vrai."], sEn: ["Rock breaks up under climate and living things; humus is added.", "True."] }),
      ]),
      B("FS.SVT.ECOLOGIE", "Exercice 2 – Écosystème (5 points)", "Exercise 2 – Ecosystem (5 marks)",
        "Dans une savane de l'Adamaoua : l'herbe est mangée par les criquets et par les antilopes ; les criquets sont mangés par les lézards ; les antilopes par les lions. Les champignons et bactéries du sol décomposent les cadavres.",
        "In an Adamawa savanna: grass is eaten by locusts and antelopes; locusts are eaten by lizards; antelopes by lions. Soil fungi and bacteria decompose dead bodies.", [
        mcq({ d: 1, points: 1, fr: "1° Dans cet écosystème, le producteur est :", en: "1° In this ecosystem, the producer is:", c: ["l'herbe", "le criquet", "le lion", "les champignons"], ok: 0,
          sFr: ["Le producteur fabrique sa matière par photosynthèse.", "C'est l'herbe."], sEn: ["The producer makes its own matter by photosynthesis.", "It is the grass."] }),
        mcq({ d: 1, points: 1.5, fr: "2° Le rôle des champignons et bactéries du sol est :", en: "2° The role of soil fungi and bacteria is to:", c: ["décomposer la matière morte en sels minéraux", "chasser les lézards", "produire de l'oxygène la nuit", "manger l'herbe"], ok: 0,
          sFr: ["Ce sont des décomposeurs.", "Ils recyclent la matière organique en sels minéraux utilisés par les plantes."], sEn: ["They are decomposers.", "They recycle organic matter into mineral salts used by plants."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Une chaîne alimentaire correcte est :", en: "3° A correct food chain is:", c: ["herbe → criquet → lézard", "lézard → criquet → herbe", "lion → antilope → herbe", "herbe → lion → antilope"], ok: 0,
          sFr: ["La flèche signifie « est mangé par ».", "Herbe → criquet → lézard."], sEn: ["The arrow means 'is eaten by'.", "Grass → locust → lizard."] }),
        tf({ d: 2, points: 1, fr: "4° Si les lions disparaissaient, le nombre d'antilopes augmenterait d'abord.", en: "4° If the lions disappeared, the number of antelopes would first increase.", ok: true,
          sFr: ["Sans prédateur, les antilopes se multiplient.", "C'est vrai, au risque ensuite de surpâturage."], sEn: ["Without a predator, antelopes multiply.", "True, with a later risk of overgrazing."] }),
      ]),
    ]),
    partB(10, [
      B("FS.SVT.SOLS_ROCHES", "Situation – Les champs en pente de Bamenda (10 points)", "Situation – The sloping fields of Bamenda (10 marks)",
        "Sur les collines autour de Bamenda, des cultivateurs ont brûlé la végétation et labouré dans le sens de la pente. Après les fortes pluies, des ravines se creusent, la terre rouge descend vers la rivière, qui devient boueuse, et les récoltes baissent.",
        "On the hills around Bamenda, farmers burned the vegetation and ploughed up and down the slope. After heavy rains, gullies form, red soil washes down to the river, which turns muddy, and harvests fall.", [
        essay({ d: 2, fr: "Tâche 1 : explique le phénomène observé et ses causes.", en: "Task 1: explain the phenomenon observed and its causes.",
          rubric: grid(1, 1.5, 0.5),
          sFr: ["C'est l'érosion du sol par l'eau de ruissellement.", "Causes : sol nu après les feux de brousse, labour dans le sens de la pente qui guide l'eau, pluies fortes sur pente raide."],
          sEn: ["It is soil erosion by run-off water.", "Causes: bare soil after bush fires, ploughing up and down the slope which channels water, heavy rains on steep slopes."] }),
        essay({ d: 2, fr: "Tâche 2 : explique pourquoi les récoltes baissent et pourquoi la rivière devient boueuse.", en: "Task 2: explain why harvests fall and why the river turns muddy.",
          rubric: grid(1, 1.5, 0.5),
          sFr: ["L'eau emporte la couche superficielle riche en humus et en sels minéraux : le sol s'appauvrit.", "Les particules de terre arrachées se retrouvent dans la rivière, qui devient boueuse et s'ensable."],
          sEn: ["Water carries away the top layer rich in humus and minerals: the soil becomes poorer.", "The soil particles end up in the river, which turns muddy and silts up."] }),
        essay({ d: 2, fr: "Tâche 3 : propose aux cultivateurs quatre techniques pour protéger leurs sols.", en: "Task 3: suggest four techniques for the farmers to protect their soils.",
          rubric: grid(1.5, 1.5, 1),
          sFr: ["Labourer selon les courbes de niveau et cultiver en terrasses ou en billons perpendiculaires à la pente.", "Éviter les feux de brousse, planter des haies et des arbres (agroforesterie), pailler et apporter du compost."],
          sEn: ["Plough along contour lines and farm on terraces or ridges across the slope.", "Avoid bush fires, plant hedges and trees (agroforestry), mulch and add compost."] }),
      ]),
    ]),
  ]),
];

// ─── Français (compréhension 10 + langue 10) ───────────────────────────────────────────────────────────────────
const FR_TEXTS = [
  "« Quand notre car s'arrêta devant le lycée, je serrai mon sac contre moi. Tout me paraissait immense : la cour poussiéreuse, les grands bâtiments jaunes, et surtout ces centaines d'élèves qui riaient comme s'ils se connaissaient depuis toujours. Moi, je ne connaissais personne. Mon père venait d'être affecté dans le Nord, et j'avais dû quitter mes amis de Kribi.\nÀ la récréation, je restai seul près d'un manguier. Un garçon s'approcha, une orange à la main. « Tu es nouveau ? Je m'appelle Hamadou. » Il coupa le fruit en deux et m'en tendit la moitié. Ce simple geste fit fondre ma peur. Le soir, en rentrant, je racontai à ma mère que Ngaoundéré n'était peut-être pas si loin de la mer, après tout. »",
  "« À six heures, le marché Mokolo s'éveille déjà. Les premières femmes arrivent, des cuvettes de tomates en équilibre sur la tête. Les pousseurs crient pour se frayer un passage entre les étals. L'air sent le poisson fumé, le piment frais et la terre mouillée par la pluie de la nuit. Sous les parasols délavés, les vendeuses disposent avec soin leurs tas de gombo, de macabo et de safous violets. Plus loin, un vieux tailleur fait déjà ronronner sa machine à coudre. Peu à peu, le bruit grandit : marchandages, rires, klaxons et musique se mêlent en une seule voix, celle de Yaoundé qui commence sa journée. »",
  "« Beaucoup de jeunes pensent que la télévision et Internet ont rendu les livres inutiles. Pourquoi lire trois cents pages quand une vidéo résume l'histoire en dix minutes ? Pourtant, la lecture offre ce que l'écran donne rarement. D'abord, elle oblige l'esprit à travailler : le lecteur imagine les visages, les paysages, les voix. Ensuite, elle enrichit le vocabulaire et améliore l'orthographe, ce qui se voit vite dans les copies. Enfin, un livre se lit à son rythme ; on peut s'arrêter, relire une phrase, réfléchir. Il ne s'agit pas de rejeter les écrans, mais de leur laisser une place raisonnable. Une heure de lecture par jour, c'est un voyage gratuit dont on revient toujours plus riche. »",
];

// Choix traduits : { fr, en } ; la bonne réponse est en premier (mélangée à l'affichage).
type Ch = { fr: string; en: string };
const q = (n: number, pts: number, fr: string, en: string, c: (string | Ch)[], sFr: string[], sEn: string[]) =>
  mcq({ d: 2, points: pts, fr: `${n}° ${fr}`, en: `${n}° ${en}`, c, ok: 0, sFr, sEn });

const frSeq = (k: number, text: string, comp: PaperBlock["questions"], lang: [PaperBlock["questions"][number], PaperBlock["questions"][number], PaperBlock["questions"][number], PaperBlock["questions"][number]]) =>
  seq("FR", k, [
    { titleFr: "Partie 1 – Compréhension (10 points)", titleEn: "Part 1 – Comprehension (10 marks)", blocks: [
      B("FL.FR.ETUDE_TEXTE", "Questions sur le texte (10 points)", "Questions on the text (10 marks)",
        "Lis attentivement le texte suivant, puis réponds aux questions.\n\n" + text, "Read the following French text carefully, then answer the questions.\n\n" + text, comp),
    ] },
    { titleFr: "Partie 2 – Langue (10 points)", titleEn: "Part 2 – Language (10 marks)", blocks: [
      B("FL.FR.LEXIQUE", "Vocabulaire (2,5 points)", "Vocabulary (2.5 marks)", "", "", [lang[0]]),
      B("FL.FR.PHRASE", "Grammaire (2,5 points)", "Grammar (2.5 marks)", "", "", [lang[1]]),
      B("FL.FR.CONJUGAISON", "Conjugaison (2,5 points)", "Conjugation (2.5 marks)", "", "", [lang[2]]),
      B("FL.FR.ORTHOGRAPHE", "Orthographe (2,5 points)", "Spelling (2.5 marks)", "", "", [lang[3]]),
    ] },
  ]);

const opinion = (fr: string, en: string, sFr: string[], sEn: string[]) =>
  essay({ d: 3, fr: `4° ${fr}`, en: `4° ${en}`, rubric: grid(1.5, 1.5, 1), sFr, sEn });

const FR: PaperSeed[] = [
  frSeq(1, FR_TEXTS[0], [
    q(1, 2, "Pourquoi le narrateur ne connaît-il personne au lycée ?", "Why does the narrator know nobody at the school?", [{ fr: "son père vient d'être affecté dans le Nord", en: "his father has just been posted to the North" }, { fr: "il a été renvoyé de son ancien lycée", en: "he was expelled from his former school" }, { fr: "il refuse de parler aux autres", en: "he refuses to talk to others" }, { fr: "il arrive en retard", en: "he arrives late" }],
      ["Le texte dit : « Mon père venait d'être affecté dans le Nord ».", "Il a dû quitter ses amis de Kribi."], ["The text says his father had just been posted to the North.", "He had to leave his friends in Kribi."]),
    tf({ d: 1, points: 2, fr: "2° Hamadou partage une orange avec le narrateur.", en: "2° Hamadou shares an orange with the narrator.", ok: true,
      sFr: ["« Il coupa le fruit en deux et m'en tendit la moitié. »", "C'est vrai."], sEn: ["'He cut the fruit in two and handed me half.'", "True."] }),
    q(3, 2, "« Ce simple geste fit fondre ma peur » signifie :", "« Ce simple geste fit fondre ma peur » means:", [{ fr: "grâce à ce geste, sa peur disparut", en: "thanks to this gesture, his fear vanished" }, { fr: "il eut encore plus peur", en: "he became even more afraid" }, { fr: "il faisait très chaud", en: "it was very hot" }, { fr: "l'orange était mauvaise", en: "the orange was bad" }],
      ["« Fondre » est employé au sens figuré : la peur disparaît comme la glace qui fond.", "Le geste amical a rassuré le narrateur."], ["« Fondre » (melt) is figurative: fear disappears like melting ice.", "The friendly gesture reassured the narrator."]),
    opinion("Selon toi, comment une classe doit-elle accueillir un nouvel élève ? Réponds en quelques lignes avec deux propositions justifiées.", "In your view, how should a class welcome a new student? Answer in a few lines with two justified suggestions.",
      ["Une idée générale claire : l'accueil aide le nouveau à réussir.", "Deux propositions justifiées (lui présenter l'établissement, l'inviter dans un groupe de travail, partager comme Hamadou) et une conclusion."],
      ["A clear general idea: welcome helps the newcomer succeed.", "Two justified suggestions (showing the school, inviting him into a study group, sharing like Hamadou) and a conclusion."]),
  ], [
    q(1, 2.5, "Dans le texte, « immense » signifie :", "In the text, « immense » means:", [{ fr: "très grand", en: "very large" }, { fr: "très sale", en: "very dirty" }, { fr: "très ancien", en: "very old" }, { fr: "très bruyant", en: "very noisy" }],
      ["Le narrateur découvre une cour et de grands bâtiments.", "Immense = très grand."], ["The narrator discovers a yard and big buildings.", "Immense = very large."]),
    q(2, 2.5, "Dans « Quand notre car s'arrêta devant le lycée, je serrai mon sac », la proposition introduite par « quand » est une subordonnée :", "In « Quand notre car s'arrêta devant le lycée, je serrai mon sac », the clause introduced by « quand » is a subordinate clause of:", [{ fr: "circonstancielle de temps", en: "time" }, { fr: "relative", en: "relative" }, { fr: "circonstancielle de but", en: "purpose" }, { fr: "complétive", en: "noun clause" }],
      ["« Quand » indique le moment de l'action principale.", "C'est une circonstancielle de temps."], ["« Quand » (when) gives the time of the main action.", "It is an adverbial clause of time."]),
    q(3, 2.5, "« Le car s'arrêta » : le verbe est conjugué au :", "« Le car s'arrêta »: the verb is in the:", [{ fr: "passé simple", en: "simple past (passé simple)" }, { fr: "imparfait", en: "imperfect" }, { fr: "passé composé", en: "perfect" }, { fr: "présent", en: "present" }],
      ["Terminaison -a à la 3e personne des verbes en -er.", "C'est le passé simple, temps des actions de premier plan du récit."], ["Ending -a in the 3rd person of -er verbs.", "It is the passé simple, used for foreground actions in narrative."]),
    q(4, 2.5, "Complète : « Les amis que j'avais … à Kribi me manquaient. »", "Complete: « Les amis que j'avais … à Kribi me manquaient. »", ["quittés", "quitté", "quittées", "quitter"],
      ["Avec « avoir », le participe s'accorde avec le COD placé avant : « que » (les amis).", "Masculin pluriel : quittés."], ["With « avoir », the participle agrees with a preceding direct object: « que » (les amis).", "Masculine plural: quittés."]),
  ]),
  frSeq(2, FR_TEXTS[1], [
    q(1, 2, "Ce texte est principalement :", "This text is mainly:", [{ fr: "descriptif", en: "descriptive" }, { fr: "argumentatif", en: "argumentative" }, { fr: "injonctif", en: "instructional" }, { fr: "théâtral", en: "dramatic" }],
      ["Le texte présente un lieu, ses personnes, ses odeurs et ses bruits.", "Il est descriptif."], ["The text presents a place, its people, smells and sounds.", "It is descriptive."]),
    tf({ d: 1, points: 2, fr: "2° La scène se passe le soir.", en: "2° The scene takes place in the evening.", ok: false,
      sFr: ["Le texte commence par « À six heures, le marché Mokolo s'éveille ».", "C'est le matin : faux."], sEn: ["The text begins 'At six o'clock, Mokolo market wakes up'.", "It is morning: false."] }),
    q(3, 2, "La phrase « L'air sent le poisson fumé, le piment frais et la terre mouillée » fait surtout appel :", "The sentence « L'air sent le poisson fumé, le piment frais et la terre mouillée » mainly appeals to:", [{ fr: "à l'odorat", en: "smell" }, { fr: "à la vue", en: "sight" }, { fr: "au toucher", en: "touch" }, { fr: "à l'ouïe", en: "hearing" }],
      ["Le verbe « sent » renvoie aux odeurs.", "C'est l'odorat."], ["The verb « sent » (smells) refers to odours.", "It is smell."]),
    opinion("Décris en quelques lignes un lieu animé de ton quartier, en faisant appel à au moins deux sens.", "Describe in a few lines a lively place in your neighbourhood, appealing to at least two senses.",
      ["Le lieu est situé (moment, endroit) et décrit avec ordre.", "Au moins deux sens (vue, ouïe, odorat…), des adjectifs précis et des phrases correctes."],
      ["The place is set (time, location) and described in order.", "At least two senses (sight, hearing, smell…), precise adjectives and correct sentences."]),
  ], [
    q(1, 2.5, "« Des parasols délavés » sont des parasols :", "« Des parasols délavés » are sunshades that:", [{ fr: "qui ont perdu leurs couleurs", en: "have lost their colours" }, { fr: "tout neufs", en: "are brand new" }, { fr: "mouillés", en: "are wet" }, { fr: "déchirés", en: "are torn" }],
      ["Délavé : dont la couleur a pâli (soleil, lavages).", "Réponse : qui ont perdu leurs couleurs."], ["Délavé: faded (sun, washing).", "Answer: have lost their colours."]),
    q(2, 2.5, "Dans « Les premières femmes arrivent », le groupe « Les premières femmes » est :", "In « Les premières femmes arrivent », the group « Les premières femmes » is:", [{ fr: "le sujet du verbe", en: "the subject of the verb" }, { fr: "le COD", en: "the direct object" }, { fr: "un complément circonstanciel", en: "an adverbial" }, { fr: "un attribut du sujet", en: "a subject complement" }],
      ["On demande « Qui est-ce qui arrive ? »", "« Les premières femmes » : sujet."], ["Ask 'Who arrives?'", "« Les premières femmes »: subject."]),
    q(3, 2.5, "Mets « Les premières femmes arrivent » à l'imparfait :", "Put « Les premières femmes arrivent » in the imperfect:", ["Les premières femmes arrivaient.", "Les premières femmes arrivèrent.", "Les premières femmes arriveront.", "Les premières femmes sont arrivées."],
      ["Imparfait : radical + -aient à la 3e personne du pluriel.", "arrivaient."], ["Imperfect: stem + -aient in the 3rd person plural.", "arrivaient."]),
    q(4, 2.5, "Complète : « Les cuvettes sont … de tomates. »", "Complete: « Les cuvettes sont … de tomates. »", ["remplies", "rempli", "remplis", "remplie"],
      ["Avec « être », le participe s'accorde avec le sujet.", "« Les cuvettes » : féminin pluriel, remplies."], ["With « être », the participle agrees with the subject.", "« Les cuvettes »: feminine plural, remplies."]),
  ]),
  frSeq(3, FR_TEXTS[2], [
    q(1, 2, "La thèse de l'auteur est :", "The author's thesis is:", [{ fr: "la lecture apporte ce que l'écran donne rarement", en: "reading gives what the screen rarely gives" }, { fr: "les livres sont devenus inutiles", en: "books have become useless" }, { fr: "il faut interdire Internet", en: "the Internet should be banned" }, { fr: "les vidéos sont plus instructives", en: "videos are more instructive" }],
      ["La première phrase présente l'opinion adverse ; « Pourtant » introduit la thèse.", "La lecture offre ce que l'écran donne rarement."], ["The first sentence gives the opposing view; « Pourtant » introduces the thesis.", "Reading offers what the screen rarely gives."]),
    tf({ d: 2, points: 2, fr: "2° L'auteur veut supprimer complètement les écrans.", en: "2° The author wants to get rid of screens completely.", ok: false,
      sFr: ["« Il ne s'agit pas de rejeter les écrans, mais de leur laisser une place raisonnable. »", "C'est faux."], sEn: ["'It is not about rejecting screens, but giving them a reasonable place.'", "False."] }),
    q(3, 2, "Les mots « D'abord », « Ensuite », « Enfin » servent à :", "The words « D'abord », « Ensuite », « Enfin » serve to:", [{ fr: "organiser et énumérer les arguments", en: "organise and list the arguments" }, { fr: "exprimer une opposition", en: "express a contrast" }, { fr: "raconter une histoire", en: "tell a story" }, { fr: "donner un ordre", en: "give an order" }],
      ["Ce sont des connecteurs d'énumération.", "Ils structurent les trois arguments de l'auteur."], ["They are listing connectives.", "They structure the author's three arguments."]),
    opinion("Lis-tu plus de livres ou passes-tu plus de temps sur les écrans ? Donne ton avis sur la place de la lecture dans ta vie, avec deux arguments.", "Do you read more books or spend more time on screens? Give your opinion on the place of reading in your life, with two arguments.",
      ["Réponse personnelle et sincère, avec une opinion claire.", "Deux arguments illustrés (imagination, vocabulaire, détente, information rapide sur les écrans) et une conclusion."],
      ["A personal, honest answer with a clear opinion.", "Two illustrated arguments (imagination, vocabulary, relaxation, quick information on screens) and a conclusion."]),
  ], [
    q(1, 2.5, "Le contraire de « rejeter » est :", "The opposite of « rejeter » is:", ["accepter", "refuser", "repousser", "écarter"],
      ["Rejeter = refuser, repousser.", "Le contraire est accepter."], ["Rejeter = refuse, push away.", "The opposite is accepter (accept)."]),
    q(2, 2.5, "« Pourquoi lire trois cents pages quand une vidéo résume l'histoire en dix minutes ? » est une phrase :", "« Pourquoi lire trois cents pages quand une vidéo résume l'histoire en dix minutes ? » is a sentence that is:", [{ fr: "interrogative", en: "interrogative" }, { fr: "exclamative", en: "exclamatory" }, { fr: "impérative", en: "imperative" }, { fr: "déclarative", en: "declarative" }],
      ["Elle commence par « Pourquoi » et finit par un point d'interrogation.", "C'est une phrase interrogative (ici, question rhétorique)."], ["It starts with « Pourquoi » and ends with a question mark.", "It is interrogative (here, a rhetorical question)."]),
    q(3, 2.5, "Mets « la lecture offre » au futur simple :", "Put « la lecture offre » in the simple future:", ["la lecture offrira", "la lecture offrait", "la lecture offrirait", "la lecture offrit"],
      ["Futur simple : infinitif + terminaisons -ai, -as, -a…", "offrir + a = offrira."], ["Simple future: infinitive + endings -ai, -as, -a…", "offrir + a = offrira."]),
    q(4, 2.5, "Complète : « Cette année, mon frère … lu trois romans. »", "Complete: « Cette année, mon frère … lu trois romans. »", ["a", "à", "as", "ah"],
      ["On peut remplacer par « avait » : c'est le verbe avoir.", "On écrit « a » sans accent."], ["It can be replaced by « avait »: it is the verb avoir.", "It is written « a » without an accent."]),
  ]),
];

// ─── Anglais (4 sections de 5 points) ──────────────────────────────────────────────────────────────────────────
const sec = (letter: string, nameFr: string, nameEn: string, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Section ${letter} – ${nameFr} (5 points)`, titleEn: `Section ${letter} – ${nameEn} (5 marks)`, blocks });
const gap = (n: number, sentence: string, c: string[], whyFr: string, whyEn: string) =>
  mcq({ d: 2, points: 1, fr: `${n}° Choisis la bonne réponse : ${sentence}`, en: `${n}° Choose the correct answer: ${sentence}`, c, ok: 0, sFr: [whyFr, `Réponse : ${c[0]}.`], sEn: [whyEn, `Answer: ${c[0]}.`] });
const read = (n: number, fr: string, en: string, c: string[], sFr: string, sEn: string) =>
  mcq({ d: 1, points: 1, fr: `${n}° ${fr}`, en: `${n}° ${en}`, c, ok: 0, sFr: [sFr, `Réponse : ${c[0]}.`], sEn: [sEn, `Answer: ${c[0]}.`] });
const compo = (fr: string, en: string, sFr: string[], sEn: string[]) => essay({ d: 3, fr, en, sFr, sEn, rubric: [
  ["relev", "Pertinence : le sujet est traité", "Relevance: the topic is addressed", 2],
  ["org", "Organisation des idées", "Organisation of ideas", 1],
  ["lang", "Correction de la langue", "Accurate language", 1],
  ["orig", "Originalité et richesse du vocabulaire", "Originality and range of vocabulary", 1],
] });

const angSeq = (k: number, grammar: [PaperBlock["questions"], PaperBlock["questions"]], vocab: PaperBlock["questions"], text: string, reading: PaperBlock["questions"], composition: PaperBlock["questions"][number]) =>
  seq("ANG", k, [
    sec("A", "Grammaire", "Grammar", [
      B("FL.ANG.TENSES", "Temps verbaux (3 points)", "Verb tenses (3 marks)", "", "", grammar[0]),
      B("FL.ANG.STRUCTURES", "Structures (2 points)", "Structures (2 marks)", "", "", grammar[1]),
    ]),
    sec("B", "Vocabulaire", "Vocabulary", [B("FL.ANG.VOCABULARY", "Vocabulaire (5 points)", "Vocabulary (5 marks)", "", "", vocab)]),
    sec("C", "Compréhension écrite", "Reading comprehension", [
      B("FL.ANG.READING", "Texte (5 points)", "Text (5 marks)", "Lis le texte puis réponds aux questions.\n\n" + text, "Read the text and answer the questions.\n\n" + text, reading),
    ]),
    sec("D", "Composition", "Composition", [B("FL.ANG.COMPOSITION", "Rédaction (5 points)", "Composition (5 marks)", "", "", [composition])]),
  ]);

const ANG_TEXTS = [
  "Every Saturday, Ewane goes to the market in Limbe with his grandmother. They leave home at seven o'clock and take a taxi. His grandmother sells palm oil and fresh fish, while Ewane helps her to count the money. He likes the market because it is noisy and colourful. At noon, they eat roasted plantain and fish under a big umbrella. In the afternoon, Ewane goes home early to do his homework, but his grandmother stays until the evening.",
  "Last Friday, our school played the final of the inter-schools football tournament in Buea. The stadium was full and the students were singing. At half-time, the score was one-all. In the second half, our captain, Nkeng, scored a beautiful goal with his head. The other team tried hard, but our goalkeeper stopped every shot. When the referee blew the final whistle, we had won two goals to one. The principal promised the players a party, and the trophy is now in the school library.",
  "Malaria is still one of the most common diseases in Cameroon. It is caused by a parasite carried by female Anopheles mosquitoes, which bite mostly at night. Children under five and pregnant women are the most at risk. To protect themselves, families should sleep under insecticide-treated nets every night. They should also remove stagnant water around their houses, because mosquitoes lay their eggs there. If someone has a fever, he or she must go to a health centre quickly: malaria can be cured if it is treated early.",
];

const ANG: PaperSeed[] = [
  angSeq(1, [[
    gap(1, "My sister ___ rice every Sunday.", ["cooks", "cook", "is cook", "cooking"], "Habitude : présent simple, -s à la 3e personne.", "Habit: simple present, -s in the third person."),
    gap(2, "Be quiet! The baby ___.", ["is sleeping", "sleeps", "slept", "sleep"], "Action en cours au moment où l'on parle : présent progressif.", "Action happening now: present continuous."),
    gap(3, "Yesterday, we ___ to church.", ["went", "go", "goes", "have gone"], "« Yesterday » : prétérit ; go → went.", "'Yesterday': simple past; go → went."),
  ], [
    gap(4, "He is tall, ___?", ["isn't he", "is he", "doesn't he", "wasn't he"], "Phrase affirmative avec « is » : tag négatif.", "Positive sentence with 'is': negative tag."),
    gap(5, "They don't like rice, ___?", ["do they", "don't they", "are they", "did they"], "Phrase négative au présent : tag affirmatif « do they ».", "Negative present sentence: positive tag 'do they'."),
  ]], [
    gap(1, "My mother's brother is my ___.", ["uncle", "cousin", "nephew", "aunt"], "Le frère de la mère est l'oncle.", "Your mother's brother is your uncle."),
    gap(2, "The opposite of \"tall\" is ___.", ["short", "big", "long", "fat"], "Tall (grand de taille) s'oppose à short.", "Tall is the opposite of short."),
    gap(3, "We borrow books from the ___.", ["library", "kitchen", "hospital", "market"], "On emprunte des livres à la bibliothèque.", "Books are borrowed from a library."),
    gap(4, "A person who teaches is a ___.", ["teacher", "teaching", "taught", "teach"], "teach + -er = teacher.", "teach + -er = teacher."),
    gap(5, "A word that means the same as \"quick\" is ___.", ["fast", "slow", "late", "lazy"], "Quick et fast sont synonymes.", "Quick and fast are synonyms."),
  ], ANG_TEXTS[0], [
    read(1, "Avec qui Ewane va-t-il au marché ?", "Who does Ewane go to the market with?", ["His grandmother", "His father", "His teacher", "His friends"], "« with his grandmother ».", "'with his grandmother'."),
    read(2, "Comment vont-ils au marché ?", "How do they go to the market?", ["By taxi", "On foot", "By bus", "By motorbike"], "« take a taxi ».", "'take a taxi'."),
    read(3, "Que vend la grand-mère ?", "What does the grandmother sell?", ["Palm oil and fresh fish", "Clothes and shoes", "Rice and beans", "Fruit only"], "« sells palm oil and fresh fish ».", "'sells palm oil and fresh fish'."),
    read(4, "Pourquoi Ewane aime-t-il le marché ?", "Why does Ewane like the market?", ["It is noisy and colourful", "It is quiet", "It is near his school", "It is free"], "« because it is noisy and colourful ».", "'because it is noisy and colourful'."),
    read(5, "Pourquoi Ewane rentre-t-il tôt l'après-midi ?", "Why does Ewane go home early in the afternoon?", ["To do his homework", "To sleep", "To play football", "To cook"], "« to do his homework ».", "'to do his homework'."),
  ], compo("Rédige en anglais un paragraphe d'environ 80 mots pour présenter ta famille.", "Write a paragraph of about 80 words presenting your family.",
    ["Présenter les membres (noms, âges, métiers) au présent simple.", "Ajouter une activité faite ensemble et une phrase sur ce que l'on aime dans sa famille."],
    ["Present the members (names, ages, jobs) in the simple present.", "Add an activity done together and a sentence on what you like about your family."])),

  angSeq(2, [[
    gap(1, "I ___ TV when my friend called me.", ["was watching", "watched", "am watching", "have watched"], "Action en cours interrompue dans le passé : past continuous.", "Action in progress interrupted in the past: past continuous."),
    gap(2, "She ___ her homework yet.", ["hasn't finished", "didn't finish", "doesn't finish", "isn't finish"], "« yet » en phrase négative : present perfect.", "'yet' in a negative sentence: present perfect."),
    gap(3, "We have lived in Buea ___ five years.", ["for", "since", "during", "ago"], "« for » + durée ; « since » + point de départ.", "'for' + period; 'since' + starting point."),
  ], [
    gap(4, "People speak English in Bamenda. → English ___ in Bamenda.", ["is spoken", "speaks", "was speak", "is speaking"], "Passif au présent : is + participe passé (spoken).", "Present passive: is + past participle (spoken)."),
    gap(5, "Nkeng said, \"I am happy.\" → Nkeng said that he ___ happy.", ["was", "is", "be", "has been"], "Discours indirect après un verbe au passé : am → was.", "Reported speech after a past verb: am → was."),
  ]], [
    gap(1, "The person who controls a football match is the ___.", ["referee", "captain", "coach", "goalkeeper"], "L'arbitre se dit referee.", "The match official is the referee."),
    gap(2, "Nkeng scored a ___ with his head.", ["goal", "ball", "point", "whistle"], "On marque un but : score a goal.", "You score a goal."),
    gap(3, "The opposite of \"win\" is ___.", ["lose", "play", "beat", "score"], "Win (gagner) s'oppose à lose (perdre).", "Win is the opposite of lose."),
    gap(4, "A person who plays a game is a ___.", ["player", "playing", "played", "playful"], "play + -er = player.", "play + -er = player."),
    gap(5, "Football matches are played in a ___.", ["stadium", "classroom", "kitchen", "church"], "Le lieu des matchs est le stade.", "Matches are played in a stadium."),
  ], ANG_TEXTS[1], [
    read(1, "Où la finale s'est-elle jouée ?", "Where was the final played?", ["In Buea", "In Limbe", "In Douala", "In Kumba"], "« in Buea ».", "'in Buea'."),
    read(2, "Quel était le score à la mi-temps ?", "What was the score at half-time?", ["One-all", "Two-nil", "Two-one", "Nil-nil"], "« At half-time, the score was one-all ».", "'At half-time, the score was one-all'."),
    read(3, "Comment Nkeng a-t-il marqué ?", "How did Nkeng score?", ["With his head", "With his left foot", "From a penalty", "With his hand"], "« scored a beautiful goal with his head ».", "'scored a beautiful goal with his head'."),
    read(4, "Quel a été le score final ?", "What was the final score?", ["Two goals to one", "One goal to nil", "Three goals to one", "Two-all"], "« we had won two goals to one ».", "'we had won two goals to one'."),
    read(5, "Où se trouve maintenant le trophée ?", "Where is the trophy now?", ["In the school library", "In the principal's house", "In the stadium", "In Nkeng's bag"], "« the trophy is now in the school library ».", "'the trophy is now in the school library'."),
  ], compo("Rédige en anglais une lettre d'environ 80 mots à un ami pour lui raconter tes dernières vacances.", "Write a letter of about 80 words to a friend telling him or her about your last holidays.",
    ["Présentation de lettre : adresse, date, « Dear … », formule finale et signature.", "Récit au prétérit : où tu es allé, ce que tu as fait, ce que tu as aimé."],
    ["Letter layout: address, date, 'Dear …', closing and signature.", "Story in the simple past: where you went, what you did, what you liked."])),

  angSeq(3, [[
    gap(1, "Tomorrow, my father ___ to Douala.", ["will travel", "travelled", "travels yesterday", "has travelled"], "« Tomorrow » : futur avec will.", "'Tomorrow': future with will."),
    gap(2, "If you study hard, you ___ the BEPC.", ["will pass", "passed", "would passed", "pass will"], "Condition réelle : if + présent, will + base verbale.", "First conditional: if + present, will + base verb."),
    gap(3, "Look at the sky! It ___ rain.", ["is going to", "goes to", "went to", "has to"], "Prévision fondée sur un indice visible : be going to.", "Prediction from visible evidence: be going to."),
  ], [
    gap(4, "If I ___ rich, I would build a hospital in my village.", ["were", "am", "will be", "be"], "Condition irréelle : if + prétérit (were), would + base verbale.", "Second conditional: if + past (were), would + base verb."),
    gap(5, "She asked me, \"Are you sick?\" → She asked me if I ___ sick.", ["was", "am", "are", "were being"], "Question indirecte : if + ordre sujet-verbe ; are → was.", "Reported question: if + subject-verb order; are → was."),
  ]], [
    gap(1, "A doctor who takes care of teeth is a ___.", ["dentist", "nurse", "vet", "pharmacist"], "Le dentiste soigne les dents.", "A dentist cares for teeth."),
    gap(2, "We sleep under a mosquito ___ to avoid malaria.", ["net", "bed", "blanket", "mat"], "La moustiquaire se dit mosquito net.", "A mosquito net protects while sleeping."),
    gap(3, "The adjective formed from \"health\" is ___.", ["healthy", "healthful", "healthing", "healed"], "health + -y = healthy.", "health + -y = healthy."),
    gap(4, "The opposite of \"dirty\" is ___.", ["clean", "dusty", "old", "wet"], "Dirty (sale) s'oppose à clean (propre).", "Dirty is the opposite of clean."),
    gap(5, "A high body temperature is called a ___.", ["fever", "cough", "cold", "wound"], "Une température élevée est la fièvre : fever.", "A high temperature is a fever."),
  ], ANG_TEXTS[2], [
    read(1, "Qu'est-ce qui transporte le parasite du paludisme ?", "What carries the malaria parasite?", ["Female Anopheles mosquitoes", "Flies", "Dirty water", "Rats"], "« carried by female Anopheles mosquitoes ».", "'carried by female Anopheles mosquitoes'."),
    read(2, "Quand ces moustiques piquent-ils surtout ?", "When do these mosquitoes mostly bite?", ["At night", "At noon", "In the morning", "Only in the dry season"], "« which bite mostly at night ».", "'which bite mostly at night'."),
    read(3, "Qui est le plus exposé ?", "Who is most at risk?", ["Children under five and pregnant women", "Teachers", "Old men only", "Farmers only"], "« Children under five and pregnant women are the most at risk ».", "'Children under five and pregnant women are the most at risk'."),
    read(4, "Pourquoi faut-il supprimer les eaux stagnantes ?", "Why should stagnant water be removed?", ["Mosquitoes lay their eggs there", "It smells bad", "Children play in it", "It attracts snakes"], "« because mosquitoes lay their eggs there ».", "'because mosquitoes lay their eggs there'."),
    read(5, "Que doit faire une personne qui a de la fièvre ?", "What must a person with a fever do?", ["Go to a health centre quickly", "Wait a week", "Drink cold water only", "Sleep without a net"], "« must go to a health centre quickly ».", "'must go to a health centre quickly'."),
  ], compo("Rédige en anglais un court essai d'environ 80 mots : « Why is sport important for young people? »", "Write a short essay of about 80 words: 'Why is sport important for young people?'",
    ["Une phrase d'introduction qui annonce l'opinion.", "Deux ou trois raisons (santé, amitié, discipline) avec un exemple, puis une conclusion."],
    ["An opening sentence stating the opinion.", "Two or three reasons (health, friendship, discipline) with an example, then a conclusion."])),
];

export const PAPERS_BEPC_2: PaperSeed[] = [...MATH, ...PHY, ...SVT, ...FR, ...ANG];
