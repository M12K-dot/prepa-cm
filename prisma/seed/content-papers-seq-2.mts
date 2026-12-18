// Épreuves de séquence de Terminale (progression de docs/sources/programmes.md) et sujets type de la série A
// (Probatoire A, BAC A ; structure de docs/sources/examens.md). Suite de content-papers-seq.mts.
// Contenus 100 % originaux et bilingues ; les textes d'étude sont écrits pour ces sujets.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { type P, HL, svg, seg, poly, pline, txt, dot, GREEN, DASH, MID, END, SMALL, FAINT, add, arrow, frame, bars } from "./content-papers-bepc.mts";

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
// Tle maths, séquence 5 : ellipse x²/25 + y²/9 = 1 (a = 5, b = 3), sommets seulement.
const FIG_ELLIPSE = (() => {
  const f = frame(-6, 6, -4, 4, 30);
  const c = f.at(0, 0);
  return svg(f.w, f.h, f.axes + `<ellipse cx="${c[0]}" cy="${c[1]}" rx="150" ry="90"${GREEN}/>`
    + [f.at(5, 0), f.at(-5, 0), f.at(0, 3), f.at(0, -3)].map(dot).join("")
    + txt(add(f.at(5, 0), [6, -6]), "A") + txt(add(f.at(-5, 0), [-6, -6]), "A′", END)
    + txt(add(f.at(0, 3), [6, -6]), "B") + txt(add(f.at(0, -3), [6, 16]), "B′"));
})();
// Tle maths, séquence 5 : arche y = −x² + 4x et terrain (aire ombrée) pour x de 0 à 4.
const FIG_ARCHE = (() => {
  const f = frame(-1, 5, -1, 5, 40);
  const curve = Array.from({ length: 41 }, (_, i) => f.at(i / 10, -((i / 10) ** 2) + (4 * i) / 10));
  return svg(f.w, f.h, poly(curve, ` fill="${HL}" fill-opacity="0.25" stroke="none"`) + f.axes + pline(curve, GREEN)
    + txt(f.at(3, 4), "y = −x² + 4x", SMALL) + txt(f.at(2, 1.5), "terrain", MID + SMALL));
})();
// Tle physique, séquence 3 : circuit de charge RC (générateur E, interrupteur K, résistor R, condensateur C).
const FIG_RC = (() => {
  const mask = (a: P, b: P) => seg(a, b, ` stroke="#fff" stroke-width="4"`);
  const gen = mask([40, 88], [40, 112]) + seg([25, 94], [55, 94]) + seg([32, 106], [48, 106], ` stroke-width="4"`)
    + txt([60, 92], "+", SMALL) + txt([60, 112], "E", SMALL);
  const k = mask([90, 40], [130, 40]) + seg([90, 40], [126, 22]) + dot([90, 40]) + dot([130, 40]) + txt([110, 18], "K", MID);
  const r = poly([[170, 32], [230, 32], [230, 48], [170, 48]], ` fill="#fff"`) + txt([200, 24], "R", MID);
  const c = mask([300, 94], [300, 106]) + seg([285, 94], [315, 94], ` stroke-width="3"`) + seg([285, 106], [315, 106], ` stroke-width="3"`)
    + txt([322, 105], "C", SMALL);
  return svg(345, 185, poly([[40, 40], [300, 40], [300, 160], [40, 160]]) + gen + k + r + c);
})();
// Tle SVT, séquence 2 : quantité d'ADN q → 2q → q → q/2 au cours du temps.
const FIG_ADN = (() => {
  const y = (v: number) => 190 - v * 50;
  const O: P = [70, 190];
  const curve: P[] = [[70, y(1)], [130, y(1)], [170, y(2)], [250, y(2)], [250, y(1)], [310, y(1)], [310, y(0.5)], [380, y(0.5)]];
  return svg(420, 225, arrow(O, [400, 190]) + arrow(O, [70, 20])
    + [0.5, 1, 2].map((v) => seg([70, y(v)], [380, y(v)], DASH + ` stroke-opacity="0.3"`)).join("")
    + txt([62, y(0.5) + 4], "q/2", END + SMALL) + txt([62, y(1) + 4], "q", END + SMALL) + txt([62, y(2) + 4], "2q", END + SMALL)
    + pline(curve, ` stroke="${HL}" stroke-width="2.5"`)
    + txt([76, 22], "quantité d'ADN / DNA content", SMALL) + txt([400, 210], "temps / time", END + SMALL));
})();
// Tle SVT, séquence 3 : arbre généalogique (grands-parents et parents non atteints, 3 enfants dont 1 albinos).
const FIG_ALBINISME = (() => {
  const man = (c: P, ill = false) => poly([add(c, [-10, -10]), add(c, [10, -10]), add(c, [10, 10]), add(c, [-10, 10])], ` fill="${ill ? HL : "#fff"}"`);
  const woman = (c: P, ill = false) => `<circle cx="${c[0]}" cy="${c[1]}" r="10" fill="${ill ? HL : "#fff"}"/>`;
  const lines = seg([90, 50], [130, 50]) + seg([110, 50], [110, 110]) + seg([290, 50], [330, 50]) + seg([310, 50], [310, 110])
    + seg([120, 120], [300, 120]) + seg([210, 120], [210, 160]) + seg([150, 160], [270, 160])
    + seg([150, 160], [150, 180]) + seg([210, 160], [210, 180]) + seg([270, 160], [270, 180]);
  return svg(400, 262, lines + man([80, 50]) + woman([140, 50]) + man([280, 50]) + woman([340, 50])
    + man([110, 120]) + woman([310, 120]) + man([150, 190]) + woman([210, 190], true) + man([270, 190])
    + txt([20, 55], "I") + txt([20, 125], "II") + txt([20, 195], "III")
    + man([46, 226], true) + txt([64, 230], "albinos / with albinism", SMALL)
    + man([46, 250]) + txt([64, 254], "non albinos / unaffected", SMALL)
    + man([256, 226]) + txt([274, 230], "homme / male", SMALL) + woman([256, 250]) + txt([274, 254], "femme / female", SMALL));
})();
// Probatoire A, maths : âges des 25 membres du club.
const FIG_AGES = bars(["15", "16", "17", "18"], [4, 7, 8, 6], 8, "âge / age (ans / years)", "effectif / members");
// BAC A, maths : nuage de points (xᵢ ; yᵢ), ventes en millions de FCFA.
const FIG_NUAGE = (() => {
  const [L, Bot, ux, uy] = [50, 260, 55, 10];
  const at = (x: number, v: number): P => [L + x * ux, Bot - v * uy];
  let g = "";
  for (let v = 1; v <= 22; v++) g += seg(at(0, v), at(5.5, v), FAINT) + (v % 2 === 0 ? txt(add(at(0, v), [-6, 4]), String(v), END + SMALL) : "");
  for (let x = 1; x <= 5; x++) g += seg(at(x, 0), at(x, 22), FAINT) + txt(add(at(x, 0), [0, 16]), String(x), MID + SMALL);
  const ys = [12, 15, 17, 20, 21];
  return svg(400, 300, g + arrow(at(0, 0), at(6.2, 0)) + arrow(at(0, 0), at(0, 23.5)) + txt([L - 6, Bot + 4], "0", END + SMALL)
    + ys.map((v, i) => `<circle cx="${at(i + 1, v)[0]}" cy="${at(i + 1, v)[1]}" r="4" fill="${HL}" stroke="none"/>`).join("")
    + txt([L + 6, 16], "yᵢ : ventes / sales (millions FCFA)", SMALL) + txt([390, Bot + 34], "xᵢ : année / year", END + SMALL));
})();

const part = (titleFr: string, titleEn: string, blocks: PaperBlock[]): PaperPart => ({ titleFr, titleEn, blocks });
const partA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  part(`Partie A – Évaluation des ressources (${pts} points)`, `Part A – Assessment of resources (${pts} marks)`, blocks);
const partB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  part(`Partie B – Évaluation des compétences (${pts} points)`, `Part B – Assessment of competences (${pts} marks)`, blocks);

// Présentation de la copie (2 points) : philosophie, histoire, géographie.
const presentation = (topic: string): PaperPart => part("Présentation (2 points)", "Presentation (2 marks)", [
  B(topic, "Présentation de la copie (2 points)", "Presentation of the script (2 marks)", "", "", [
    essay({ d: 1,
      fr: "Évalue la présentation de l'ensemble de ta copie : écriture lisible, absence de ratures, marges, orthographe et phrases correctes.",
      en: "Assess the presentation of your whole script: legible handwriting, no crossing-out, margins, correct spelling and sentences.",
      rubric: [
        ["lisib", "Lisibilité et propreté de la copie", "Legibility and neatness of the script", 1],
        ["langue", "Orthographe et correction de la langue", "Spelling and correct language", 1],
      ],
      sFr: ["Une copie lisible, aérée, sans ratures et écrite dans une langue correcte obtient les 2 points."],
      sEn: ["A legible, well-spaced script with no crossing-out and correct language earns the 2 marks."] }),
  ]),
]);

const SUBJ: Record<string, [string, string]> = {
  MATH: ["Mathématiques", "Mathematics"], PHY: ["Physique", "Physics"], SVT: ["SVTEEHB", "Biology"], PHILO: ["Philosophie", "Philosophy"],
  FR: ["Français", "French"], LIT: ["Littérature", "Literature"], HIST: ["Histoire", "History"], GEO: ["Géographie", "Geography"], ANG: ["Anglais", "English"],
};

const seq = (subject: string, k: number, durationMin: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `seq-cl_tle-${subject.toLowerCase()}-s${k}`, exam: "CL_TLE", subject, kind: "SEQUENCE", sequence: k, durationMin,
    titleFr: `${SUBJ[subject][0]} Tle – Épreuve de la séquence ${k}`, titleEn: `${SUBJ[subject][1]} Tle – Sequence ${k} test`, parts,
  });

const EXAM_NAME: Record<string, [string, string]> = { PROBATOIRE_A: ["Probatoire A", "Probatoire A"], BAC_A: ["BAC A", "Baccalaureate A"] };
const model = (exam: string, subject: string, durationMin: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `paper-${exam.toLowerCase()}-${subject.toLowerCase()}-1`, exam, subject, kind: "PAPER", durationMin,
    titleFr: `${EXAM_NAME[exam][0]} – ${SUBJ[subject][0]}, sujet type n° 1`, titleEn: `${EXAM_NAME[exam][1]} – ${SUBJ[subject][1]}, model paper 1`, parts,
  });

// ─── Tle : mathématiques (20 points, 2 h) ───────────────────────────────────────────────────────────────────────
const MATH_TLE: PaperSeed[] = [
  seq("MATH", 1, 120, [
    partA(13, [
      B("MATH.ARITH", "Exercice 1 – Arithmétique (5 points)", "Exercise 1 – Number theory (5 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° Calcule PGCD(1 071 ; 462) par l'algorithme d'Euclide.", en: "1° Calculate GCD(1,071, 462) by Euclid's algorithm.", ans: 21,
          sFr: ["1 071 = 2 × 462 + 147 ; 462 = 3 × 147 + 21 ; 147 = 7 × 21 + 0.", "Le dernier reste non nul est 21."], sEn: ["1,071 = 2 × 462 + 147; 462 = 3 × 147 + 21; 147 = 7 × 21 + 0.", "The last non-zero remainder is 21."] }),
        num({ d: 1, points: 1, fr: "2° Quel est le reste de la division euclidienne de 2 023 par 7 ?", en: "2° What is the remainder when 2,023 is divided by 7?", ans: 0,
          sFr: ["7 × 289 = 2 023.", "Le reste est 0."], sEn: ["7 × 289 = 2,023.", "The remainder is 0."] }),
        tf({ d: 2, points: 2, fr: "3° 221 est un nombre premier.", en: "3° 221 is a prime number.", ok: false,
          sFr: ["221 = 13 × 17.", "Il n'est donc pas premier : faux."], sEn: ["221 = 13 × 17.", "So it is not prime: false."] }),
      ]),
      B("MATH.LIMITES", "Exercice 2 – Limites (5 points)", "Exercise 2 – Limits (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La limite en +∞ de x − √x est :", en: "1° The limit at +∞ of x − √x is:", c: ["+∞", "0", "−∞", "1"], ok: 0,
          sFr: ["x − √x = √x(√x − 1), produit de deux facteurs qui tendent vers +∞."], sEn: ["x − √x = √x(√x − 1), a product of two factors tending to +∞."] }),
        num({ d: 3, points: 2, fr: "2° Calcule la limite en +∞ de √(x² + x) − x.", en: "2° Calculate the limit at +∞ of √(x² + x) − x.", ans: 0.5,
          sFr: ["Quantité conjuguée : √(x² + x) − x = x / (√(x² + x) + x) = 1 / (√(1 + 1/x) + 1).", "Limite : 1/2 = 0,5."], sEn: ["Conjugate: √(x² + x) − x = x / (√(x² + x) + x) = 1 / (√(1 + 1/x) + 1).", "Limit: 1/2 = 0.5."] }),
        num({ d: 2, points: 2, fr: "3° Calcule la limite en 0 de sin(3x) / x.", en: "3° Calculate the limit at 0 of sin(3x) / x.", ans: 3,
          sFr: ["sin(3x)/x = 3 × sin(3x)/(3x) et sin(u)/u → 1.", "Limite 3."], sEn: ["sin(3x)/x = 3 × sin(3x)/(3x) and sin(u)/u → 1.", "Limit 3."] }),
      ]),
      B("MATH.LIMITES", "Exercice 3 – Continuité (3 points)", "Exercise 3 – Continuity (3 marks)",
        "f(x) = (x² − 1) / (x − 1) pour x ≠ 1 et f(1) = a.", "f(x) = (x² − 1) / (x − 1) for x ≠ 1 and f(1) = a.", [
        num({ d: 2, points: 2, fr: "1° Pour quelle valeur de a la fonction f est-elle continue en 1 ?", en: "1° For which value of a is f continuous at 1?", ans: 2,
          sFr: ["Pour x ≠ 1, f(x) = x + 1, qui tend vers 2 en 1.", "f est continue en 1 si a = 2."], sEn: ["For x ≠ 1, f(x) = x + 1, which tends to 2 at 1.", "f is continuous at 1 if a = 2."] }),
        tf({ d: 1, points: 1, fr: "2° Une fonction continue sur [0 ; 1] avec g(0) = −1 et g(1) = 2 s'annule au moins une fois sur [0 ; 1].", en: "2° A function continuous on [0, 1] with g(0) = −1 and g(1) = 2 has at least one zero on [0, 1].", ok: true,
          sFr: ["Théorème des valeurs intermédiaires : 0 est compris entre −1 et 2. Vrai."], sEn: ["Intermediate value theorem: 0 lies between −1 and 2. True."] }),
      ]),
    ]),
    partB(7, [
      B("MATH.ARITH", "Situation – Les boîtes du collectionneur (7 points)", "Situation – The collector's boxes (7 marks)",
        "Un collectionneur de Buéa range 252 timbres et 180 pièces anciennes dans des boîtes identiques, en utilisant tout et avec le plus grand nombre de boîtes possible.",
        "A collector in Buea stores 252 stamps and 180 old coins in identical boxes, using everything and with as many boxes as possible.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : combien de boîtes peut-il remplir ?", en: "Task 1: how many boxes can he fill?", ans: 36,
          sFr: ["252 = 2² × 3² × 7 et 180 = 2² × 3² × 5.", "PGCD = 36 boîtes."], sEn: ["252 = 2² × 3² × 7 and 180 = 2² × 3² × 5.", "GCD = 36 boxes."] }),
        num({ d: 1, points: 2, fr: "Tâche 2 : avec 36 boîtes, combien de timbres chaque boîte contient-elle ?", en: "Task 2: with 36 boxes, how many stamps does each box hold?", ans: 7,
          sFr: ["252 / 36.", "= 7 timbres."], sEn: ["252 / 36.", "= 7 stamps."] }),
        num({ d: 1, points: 2, fr: "Tâche 3 : avec 36 boîtes, combien de pièces chaque boîte contient-elle ?", en: "Task 3: with 36 boxes, how many coins does each box hold?", ans: 5,
          sFr: ["180 / 36.", "= 5 pièces."], sEn: ["180 / 36.", "= 5 coins."] }),
      ]),
    ]),
  ]),
  seq("MATH", 2, 120, [
    partA(13, [
      B("MATH.ARITH", "Exercice 1 – Congruences (4 points)", "Exercise 1 – Congruences (4 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° Sachant que 3⁴ ≡ 1 (mod 5), donne le reste de 3²⁰²⁶ dans la division par 5.", en: "1° Given 3⁴ ≡ 1 (mod 5), give the remainder of 3²⁰²⁶ on division by 5.", ans: 4,
          sFr: ["2 026 = 4 × 506 + 2, donc 3²⁰²⁶ ≡ 3² = 9 (mod 5).", "9 ≡ 4 : le reste est 4."], sEn: ["2,026 = 4 × 506 + 2, so 3²⁰²⁶ ≡ 3² = 9 (mod 5).", "9 ≡ 4: the remainder is 4."] }),
        num({ d: 2, points: 2, fr: "2° Donne la plus petite solution positive de 3x ≡ 2 (mod 7).", en: "2° Give the smallest positive solution of 3x ≡ 2 (mod 7).", ans: 3,
          sFr: ["On teste : 3 × 3 = 9 ≡ 2 (mod 7).", "x = 3."], sEn: ["Test: 3 × 3 = 9 ≡ 2 (mod 7).", "x = 3."] }),
      ]),
      B("MATH.COMPLEXES", "Exercice 2 – Nombres complexes (5 points)", "Exercise 2 – Complex numbers (5 marks)", "On donne z₁ = 2 + 3i et z₂ = 1 − i.", "Let z₁ = 2 + 3i and z₂ = 1 − i.", [
        num({ d: 1, points: 2, fr: "1° Donne la partie réelle de z₁ z₂.", en: "1° Give the real part of z₁ z₂.", ans: 5,
          sFr: ["z₁ z₂ = 2 − 2i + 3i − 3i² = 2 + 3 + i.", "= 5 + i : partie réelle 5."], sEn: ["z₁ z₂ = 2 − 2i + 3i − 3i² = 2 + 3 + i.", "= 5 + i: real part 5."] }),
        num({ d: 1, points: 1, fr: "2° Calcule |z₂|, arrondi au millième.", en: "2° Calculate |z₂|, to the nearest thousandth.", ans: 1.414, tol: 0.001,
          sFr: ["|z₂| = √(1 + 1) = √2.", "≈ 1,414."], sEn: ["|z₂| = √(1 + 1) = √2.", "≈ 1.414."] }),
        num({ d: 2, points: 2, fr: "3° Donne la partie imaginaire de z₁ / z₂.", en: "3° Give the imaginary part of z₁ / z₂.", ans: 2.5,
          sFr: ["z₁ / z₂ = (2 + 3i)(1 + i) / 2 = (2 + 2i + 3i − 3) / 2.", "= (−1 + 5i) / 2 : partie imaginaire 2,5."], sEn: ["z₁ / z₂ = (2 + 3i)(1 + i) / 2 = (2 + 2i + 3i − 3) / 2.", "= (−1 + 5i) / 2: imaginary part 2.5."] }),
      ]),
      B("MATH.DERIVATION", "Exercice 3 – Dérivabilité (4 points)", "Exercise 3 – Differentiability (4 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° f(x) = x√x sur [0 ; +∞[. Calcule f'(4).", en: "1° f(x) = x√x on [0, +∞[. Calculate f'(4).", ans: 3,
          sFr: ["f(x) = x^(3/2), donc f'(x) = (3/2)√x.", "f'(4) = (3/2) × 2 = 3."], sEn: ["f(x) = x^(3/2), so f'(x) = (3/2)√x.", "f'(4) = (3/2) × 2 = 3."] }),
        tf({ d: 2, points: 2, fr: "2° La fonction x ↦ |x| est dérivable en 0.", en: "2° The function x ↦ |x| is differentiable at 0.", ok: false,
          sFr: ["Le taux |h|/h vaut 1 à droite et −1 à gauche.", "Les limites diffèrent : faux."], sEn: ["The ratio |h|/h is 1 on the right and −1 on the left.", "The limits differ: false."] }),
      ]),
    ]),
    partB(7, [
      B("MATH.ARITH", "Situation – Calendrier et correspondances (7 points)", "Situation – Calendar and connections (7 marks)",
        "Aujourd'hui lundi, un bus quitte Yaoundé pour Bafoussam ; ce bus repart tous les 12 jours et un train de marchandises tous les 18 jours, tous deux partis aujourd'hui.",
        "Today is Monday; a bus leaves Yaoundé for Bafoussam; it runs every 12 days and a goods train every 18 days, both having left today.", [
        mcq({ d: 2, points: 3, fr: "Tâche 1 : quel jour de la semaine serons-nous dans 100 jours ?", en: "Task 1: what day of the week will it be in 100 days?", c: [t("mercredi", "Wednesday"), t("lundi", "Monday"), t("mardi", "Tuesday"), t("jeudi", "Thursday")], ok: 0,
          sFr: ["100 = 7 × 14 + 2, donc 100 ≡ 2 (mod 7).", "Lundi + 2 jours : mercredi."], sEn: ["100 = 7 × 14 + 2, so 100 ≡ 2 (mod 7).", "Monday + 2 days: Wednesday."] }),
        num({ d: 2, points: 4, fr: "Tâche 2 : dans combien de jours le bus et le train partiront-ils de nouveau le même jour ?", en: "Task 2: in how many days will the bus and the train next leave on the same day?", ans: 36,
          sFr: ["On cherche PPCM(12 ; 18).", "12 = 2² × 3, 18 = 2 × 3² : PPCM = 36 jours."], sEn: ["Find LCM(12, 18).", "12 = 2² × 3, 18 = 2 × 3²: LCM = 36 days."] }),
      ]),
    ]),
  ]),
  seq("MATH", 3, 120, [
    partA(13, [
      B("MATH.COMPLEXES", "Exercice 1 – Forme exponentielle (5 points)", "Exercise 1 – Exponential form (5 marks)", "On pose z = 1 + i√3.", "Let z = 1 + i√3.", [
        mcq({ d: 1, points: 2, fr: "1° Le module et un argument de z sont :", en: "1° The modulus and an argument of z are:", c: ["2 et π/3", "2 et π/6", "4 et π/3", "√3 et π/3"], ok: 0,
          sFr: ["|z| = √(1 + 3) = 2.", "cos θ = 1/2, sin θ = √3/2 : θ = π/3."], sEn: ["|z| = √(1 + 3) = 2.", "cos θ = 1/2, sin θ = √3/2: θ = π/3."] }),
        num({ d: 2, points: 2, fr: "2° Sachant z = 2e^(iπ/3), calcule z⁶.", en: "2° Given z = 2e^(iπ/3), calculate z⁶.", ans: 64,
          sFr: ["z⁶ = 2⁶ e^(i 6π/3) = 64 e^(2iπ).", "= 64."], sEn: ["z⁶ = 2⁶ e^(i 6π/3) = 64 e^(2iπ).", "= 64."] }),
        tf({ d: 1, points: 1, fr: "3° Les solutions de z² + 4 = 0 dans ℂ sont 2i et −2i.", en: "3° The solutions of z² + 4 = 0 in ℂ are 2i and −2i.", ok: true,
          sFr: ["(±2i)² = −4 : vrai."], sEn: ["(±2i)² = −4: true."] }),
      ]),
      B("MATH.COMPLEXES", "Exercice 2 – Équation dans ℂ (3 points)", "Exercise 2 – Equation in ℂ (3 marks)", "On résout z² − 2z + 5 = 0 dans ℂ.", "Solve z² − 2z + 5 = 0 in ℂ.", [
        num({ d: 2, points: 2, fr: "1° Donne la partie imaginaire de la solution de partie imaginaire positive.", en: "1° Give the imaginary part of the solution with positive imaginary part.", ans: 2,
          sFr: ["Δ = 4 − 20 = −16 = (4i)².", "z = (2 ± 4i)/2 = 1 ± 2i : partie imaginaire 2."], sEn: ["Δ = 4 − 20 = −16 = (4i)².", "z = (2 ± 4i)/2 = 1 ± 2i: imaginary part 2."] }),
        tf({ d: 1, points: 1, fr: "2° Les deux solutions sont conjuguées.", en: "2° The two solutions are conjugates.", ok: true,
          sFr: ["1 + 2i et 1 − 2i sont conjuguées (équation à coefficients réels) : vrai."], sEn: ["1 + 2i and 1 − 2i are conjugates (real coefficients): true."] }),
      ]),
      B("FM.LN", "Exercice 3 – Logarithme népérien (5 points)", "Exercise 3 – Natural logarithm (5 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Résous ln(2x − 1) = 0.", en: "1° Solve ln(2x − 1) = 0.", ans: 1,
          sFr: ["ln u = 0 ⇔ u = 1 : 2x − 1 = 1.", "x = 1 (et 2x − 1 > 0)."], sEn: ["ln u = 0 ⇔ u = 1: 2x − 1 = 1.", "x = 1 (and 2x − 1 > 0)."] }),
        num({ d: 1, points: 2, fr: "2° Calcule ln 8 / ln 2.", en: "2° Calculate ln 8 / ln 2.", ans: 3,
          sFr: ["ln 8 = ln 2³ = 3 ln 2.", "Quotient : 3."], sEn: ["ln 8 = ln 2³ = 3 ln 2.", "Quotient: 3."] }),
        mcq({ d: 1, points: 1, fr: "3° La limite de ln x / x en +∞ est :", en: "3° The limit of ln x / x at +∞ is:", c: ["0", "+∞", "1", "−∞"], ok: 0,
          sFr: ["Croissances comparées : x l'emporte sur ln x."], sEn: ["Comparative growth: x dominates ln x."] }),
        num({ d: 2, points: 1, fr: "4° Calcule la dérivée de x ↦ ln(x² + 1) en x = 1.", en: "4° Calculate the derivative of x ↦ ln(x² + 1) at x = 1.", ans: 1,
          sFr: ["(ln u)' = u'/u = 2x / (x² + 1).", "En 1 : 2/2 = 1."], sEn: ["(ln u)' = u'/u = 2x / (x² + 1).", "At 1: 2/2 = 1."] }),
      ]),
    ]),
    partB(7, [
      B("FM.LN", "Situation – La croissance d'une ville (7 points)", "Situation – A growing town (7 marks)",
        "Une ville de 80 000 habitants voit sa population augmenter de 5 % par an. La population après n années est 80 000 × 1,05ⁿ.",
        "A town of 80,000 inhabitants grows by 5% a year. The population after n years is 80,000 × 1.05ⁿ.", [
        num({ d: 3, points: 4, fr: "Tâche 1 : au bout de combien d'années entières la population aura-t-elle doublé ?", en: "Task 1: after how many whole years will the population have doubled?", ans: 15,
          sFr: ["1,05ⁿ ≥ 2 ⇔ n ≥ ln 2 / ln 1,05 ≈ 14,21.", "Il faut 15 ans."], sEn: ["1.05ⁿ ≥ 2 ⇔ n ≥ ln 2 / ln 1.05 ≈ 14.21.", "15 years are needed."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : calcule la population après 10 ans, arrondie à l'unité.", en: "Task 2: calculate the population after 10 years, to the nearest unit.", ans: 130312, tol: 0.0005,
          sFr: ["1,05¹⁰ ≈ 1,628 89.", "80 000 × 1,628 89 ≈ 130 312 habitants."], sEn: ["1.05¹⁰ ≈ 1.628 89.", "80,000 × 1.628 89 ≈ 130,312 inhabitants."] }),
      ]),
    ]),
  ]),
  seq("MATH", 4, 120, [
    partA(13, [
      B("FM.SIMILITUDES", "Exercice 1 – Similitude directe (5 points)", "Exercise 1 – Direct similarity (5 marks)", "s est la similitude d'écriture complexe z' = (1 + i)z + 2.", "s is the similarity with complex form z' = (1 + i)z + 2.", [
        num({ d: 1, points: 2, fr: "1° Donne le rapport de s, arrondi au millième.", en: "1° Give the ratio of s, to the nearest thousandth.", ans: 1.414, tol: 0.001,
          sFr: ["Rapport = |1 + i|.", "= √2 ≈ 1,414."], sEn: ["Ratio = |1 + i|.", "= √2 ≈ 1.414."] }),
        mcq({ d: 1, points: 1, fr: "2° Un angle de s est :", en: "2° An angle of s is:", c: ["π/4", "π/2", "π/3", "−π/4"], ok: 0,
          sFr: ["Angle = arg(1 + i) = π/4."], sEn: ["Angle = arg(1 + i) = π/4."] }),
        mcq({ d: 2, points: 2, fr: "3° Le centre de s a pour affixe :", en: "3° The centre of s has affix:", c: ["2i", "−2i", "2", "1 + i"], ok: 0,
          sFr: ["ω = (1 + i)ω + 2 ⇔ −iω = 2.", "ω = 2 / (−i) = 2i."], sEn: ["ω = (1 + i)ω + 2 ⇔ −iω = 2.", "ω = 2 / (−i) = 2i."] }),
      ]),
      B("FM.EXP", "Exercice 2 – Fonction exponentielle (5 points)", "Exercise 2 – Exponential function (5 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Résous e^(2x) = e^(x + 3).", en: "1° Solve e^(2x) = e^(x + 3).", ans: 3,
          sFr: ["exp est injective : 2x = x + 3.", "x = 3."], sEn: ["exp is one-to-one: 2x = x + 3.", "x = 3."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la dérivée de x ↦ x eˣ en 0.", en: "2° Calculate the derivative of x ↦ x eˣ at 0.", ans: 1,
          sFr: ["(x eˣ)' = eˣ + x eˣ = (1 + x)eˣ.", "En 0 : 1."], sEn: ["(x eˣ)' = eˣ + x eˣ = (1 + x)eˣ.", "At 0: 1."] }),
        mcq({ d: 2, points: 2, fr: "3° La limite de x eˣ en −∞ est :", en: "3° The limit of x eˣ at −∞ is:", c: ["0", "−∞", "+∞", "1"], ok: 0,
          sFr: ["Croissances comparées : eˣ tend vers 0 plus vite que x ne tend vers −∞."], sEn: ["Comparative growth: eˣ tends to 0 faster than x tends to −∞."] }),
      ]),
      B("FM.LN", "Exercice 3 – Révision : logarithme (3 points)", "Exercise 3 – Revision: logarithm (3 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° Résous ln x + ln(x − 1) = ln 6 sur ]1 ; +∞[.", en: "1° Solve ln x + ln(x − 1) = ln 6 on ]1, +∞[.", ans: 3,
          sFr: ["ln[x(x − 1)] = ln 6 ⇔ x² − x − 6 = 0 ⇔ x = 3 ou x = −2.", "Seul x = 3 > 1 convient."], sEn: ["ln[x(x − 1)] = ln 6 ⇔ x² − x − 6 = 0 ⇔ x = 3 or x = −2.", "Only x = 3 > 1 is valid."] }),
        tf({ d: 1, points: 1, fr: "2° Pour a > 0 et b > 0, ln(ab) = ln a + ln b.", en: "2° For a > 0 and b > 0, ln(ab) = ln a + ln b.", ok: true,
          sFr: ["Propriété fondamentale du logarithme : vrai."], sEn: ["Fundamental property of the logarithm: true."] }),
      ]),
    ]),
    partB(7, [
      B("FM.EXP", "Situation – Un médicament dans le sang (7 points)", "Situation – A drug in the blood (7 marks)",
        "À l'hôpital de district de Mbalmayo, la concentration d'un médicament dans le sang d'un patient est C(t) = 20 e^(−0,2t) mg/L, t en heures après l'injection.",
        "At Mbalmayo district hospital, the concentration of a drug in a patient's blood is C(t) = 20 e^(−0.2t) mg/L, t in hours after injection.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule C(5), en mg/L, arrondi au millième.", en: "Task 1: calculate C(5), in mg/L, to the nearest thousandth.", ans: 7.358, tol: 0.001,
          sFr: ["C(5) = 20 e^(−1).", "≈ 7,358 mg/L."], sEn: ["C(5) = 20 e^(−1).", "≈ 7.358 mg/L."] }),
        num({ d: 3, points: 4, fr: "Tâche 2 : on réinjecte quand la concentration descend à 5 mg/L. Au bout de combien d'heures, arrondi au millième ?", en: "Task 2: a new dose is given when the concentration falls to 5 mg/L. After how many hours, to the nearest thousandth?", ans: 6.931, tol: 0.001,
          sFr: ["20 e^(−0,2t) = 5 ⇔ e^(−0,2t) = 0,25 ⇔ −0,2t = −ln 4.", "t = ln 4 / 0,2 ≈ 6,931 h."], sEn: ["20 e^(−0.2t) = 5 ⇔ e^(−0.2t) = 0.25 ⇔ −0.2t = −ln 4.", "t = ln 4 / 0.2 ≈ 6.931 h."] }),
      ]),
    ]),
  ]),
  seq("MATH", 5, 120, [
    partA(13, [
      B("FM.CONIQUES", "Exercice 1 – Ellipse (4 points)", "Exercise 1 – Ellipse (4 marks)", "On considère l'ellipse d'équation x²/25 + y²/9 = 1, représentée ci-dessous avec ses sommets A, A′, B et B′.", "Consider the ellipse x²/25 + y²/9 = 1, shown below with its vertices A, A′, B and B′.", [
        num({ d: 1, points: 2, fr: "1° Les foyers sont (c ; 0) et (−c ; 0) avec c > 0. Donne c.", en: "1° The foci are (c, 0) and (−c, 0) with c > 0. Give c.", ans: 4,
          sFr: ["a = 5, b = 3 et c² = a² − b² = 16.", "c = 4."], sEn: ["a = 5, b = 3 and c² = a² − b² = 16.", "c = 4."] }),
        num({ d: 1, points: 2, fr: "2° Calcule l'excentricité de l'ellipse.", en: "2° Calculate the eccentricity of the ellipse.", ans: 0.8,
          sFr: ["e = c / a.", "= 4 / 5 = 0,8."], sEn: ["e = c / a.", "= 4 / 5 = 0.8."] }),
      ], { svg: FIG_ELLIPSE, altFr: "Repère orthonormé gradué de −6 à 6 en abscisse et de −4 à 4 en ordonnée ; ellipse verte centrée en O, de sommets A(5 ; 0), A′(−5 ; 0), B(0 ; 3) et B′(0 ; −3).", altEn: "Orthonormal axes from −6 to 6 on the x-axis and −4 to 4 on the y-axis; green ellipse centred at O, with vertices A(5; 0), A′(−5; 0), B(0; 3) and B′(0; −3)." }),
      B("FM.ESPACE_TLE", "Exercice 2 – Produit vectoriel (4 points)", "Exercise 2 – Cross product (4 marks)", "Dans un repère orthonormé direct, u→(1 ; 0 ; 2) et v→(0 ; 1 ; 1).", "In a direct orthonormal frame, u→(1, 0, 2) and v→(0, 1, 1).", [
        mcq({ d: 2, points: 2, fr: "1° u→ ∧ v→ a pour coordonnées :", en: "1° u→ × v→ has coordinates:", c: ["(−2 ; −1 ; 1)", "(2 ; 1 ; −1)", "(−2 ; 1 ; 1)", "(0 ; 2 ; 1)"], ok: 0,
          sFr: ["(0 × 1 − 2 × 1 ; 2 × 0 − 1 × 1 ; 1 × 1 − 0 × 0).", "= (−2 ; −1 ; 1)."], sEn: ["(0 × 1 − 2 × 1, 2 × 0 − 1 × 1, 1 × 1 − 0 × 0).", "= (−2, −1, 1)."] }),
        num({ d: 2, points: 2, fr: "2° Calcule l'aire du parallélogramme construit sur u→ et v→, arrondie au millième.", en: "2° Calculate the area of the parallelogram on u→ and v→, to the nearest thousandth.", ans: 2.449, tol: 0.001,
          sFr: ["Aire = ‖u→ ∧ v→‖ = √(4 + 1 + 1).", "= √6 ≈ 2,449."], sEn: ["Area = ‖u→ × v→‖ = √(4 + 1 + 1).", "= √6 ≈ 2.449."] }),
      ]),
      B("MATH.INTEGRALES", "Exercice 3 – Calcul intégral (5 points)", "Exercise 3 – Integration (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Calcule l'intégrale de 0 à 2 de (3x² + 1) dx.", en: "1° Calculate the integral from 0 to 2 of (3x² + 1) dx.", ans: 10,
          sFr: ["Primitive : x³ + x.", "(8 + 2) − 0 = 10."], sEn: ["Antiderivative: x³ + x.", "(8 + 2) − 0 = 10."] }),
        num({ d: 1, points: 1, fr: "2° Calcule l'intégrale de 1 à e de (1/x) dx.", en: "2° Calculate the integral from 1 to e of (1/x) dx.", ans: 1,
          sFr: ["Primitive : ln x.", "ln e − ln 1 = 1."], sEn: ["Antiderivative: ln x.", "ln e − ln 1 = 1."] }),
        num({ d: 1, points: 2, fr: "3° Calcule l'intégrale de 0 à 1 de eˣ dx, arrondie au millième.", en: "3° Calculate the integral from 0 to 1 of eˣ dx, to the nearest thousandth.", ans: 1.718, tol: 0.001,
          sFr: ["Primitive : eˣ.", "e − 1 ≈ 1,718."], sEn: ["Antiderivative: eˣ.", "e − 1 ≈ 1.718."] }),
      ]),
    ]),
    partB(7, [
      B("MATH.INTEGRALES", "Situation – Le terrain sous l'arche (7 points)", "Situation – The land under the arch (7 marks)",
        "Un terrain est limité par l'axe des abscisses et la courbe y = −x² + 4x, pour x de 0 à 4 (unité : l'hectomètre, l'aire étant en hm²). Le terrain se vend 150 000 FCFA l'hm². La figure ci-dessous représente le terrain (zone ombrée).",
        "A plot is bounded by the x-axis and the curve y = −x² + 4x, for x from 0 to 4 (unit: hectometre, area in hm²). The land sells at 150,000 FCFA per hm². The figure below shows the plot (shaded area).", [
        num({ d: 2, points: 4, fr: "Tâche 1 : calcule l'aire du terrain, en hm², arrondie au millième.", en: "Task 1: calculate the area of the plot, in hm², to the nearest thousandth.", ans: 10.667, tol: 0.001,
          sFr: ["A = ∫₀⁴ (−x² + 4x) dx = [−x³/3 + 2x²]₀⁴.", "= −64/3 + 32 = 32/3 ≈ 10,667 hm²."], sEn: ["A = ∫₀⁴ (−x² + 4x) dx = [−x³/3 + 2x²]₀⁴.", "= −64/3 + 32 = 32/3 ≈ 10.667 hm²."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : l'aire valant 32/3 hm², quel est le prix du terrain, en FCFA ?", en: "Task 2: the area being 32/3 hm², what is the price of the plot, in FCFA?", ans: 1600000,
          sFr: ["Prix = 32/3 × 150 000.", "= 1 600 000 FCFA."], sEn: ["Price = 32/3 × 150,000.", "= 1,600,000 FCFA."] }),
      ], { svg: FIG_ARCHE, altFr: "Repère gradué de −1 à 5 sur chaque axe ; la parabole verte y = −x² + 4x part de O, culmine au point (2 ; 4) et retombe en (4 ; 0) ; le terrain, entre la courbe et l'axe des abscisses, est ombré.", altEn: "Axes from −1 to 5 on each axis; the green parabola y = −x² + 4x starts at O, peaks at (2; 4) and comes back down at (4; 0); the plot, between the curve and the x-axis, is shaded." }),
    ]),
  ]),
  seq("MATH", 6, 120, [
    partA(13, [
      B("FM.EQ_DIFF", "Exercice 1 – Équations différentielles (5 points)", "Exercise 1 – Differential equations (5 marks)", "", "", [
        num({ d: 2, points: 2, fr: "1° y est la solution de y' = 2y telle que y(0) = 3. Calcule y(1), arrondi au centième.", en: "1° y is the solution of y' = 2y with y(0) = 3. Calculate y(1), to the nearest hundredth.", ans: 22.17, tol: 0.001,
          sFr: ["y(x) = 3e^(2x).", "y(1) = 3e² ≈ 22,17."], sEn: ["y(x) = 3e^(2x).", "y(1) = 3e² ≈ 22.17."] }),
        mcq({ d: 2, points: 2, fr: "2° Les solutions de y'' + 4y = 0 sont :", en: "2° The solutions of y'' + 4y = 0 are:", c: ["A cos 2x + B sin 2x", "A e^(2x) + B e^(−2x)", "A cos 4x + B sin 4x", "(Ax + B) e^(2x)"], ok: 0,
          sFr: ["y'' + ω²y = 0 avec ω = 2.", "y = A cos 2x + B sin 2x."], sEn: ["y'' + ω²y = 0 with ω = 2.", "y = A cos 2x + B sin 2x."] }),
        tf({ d: 1, points: 1, fr: "3° x ↦ e^(−x) est solution de y' + y = 0.", en: "3° x ↦ e^(−x) is a solution of y' + y = 0.", ok: true,
          sFr: ["y' = −e^(−x), donc y' + y = 0 : vrai."], sEn: ["y' = −e^(−x), so y' + y = 0: true."] }),
      ]),
      B("MATH.PROBA", "Exercice 2 – Probabilités (5 points)", "Exercise 2 – Probability (5 marks)", "Une urne contient 4 boules rouges et 6 boules blanches. On tire simultanément 2 boules.", "A bag holds 4 red and 6 white balls. Two balls are drawn at once.", [
        num({ d: 2, points: 2, fr: "1° Calcule la probabilité de tirer 2 boules rouges, arrondie au dix-millième.", en: "1° Calculate the probability of drawing 2 red balls, to 4 decimal places.", ans: 0.1333, tol: 0.001,
          sFr: ["Tirages possibles : C(10 ; 2) = 45 ; favorables : C(4 ; 2) = 6.", "P = 6/45 ≈ 0,1333."], sEn: ["Possible draws: C(10, 2) = 45; favourable: C(4, 2) = 6.", "P = 6/45 ≈ 0.1333."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la probabilité de tirer une boule de chaque couleur, arrondie au dix-millième.", en: "2° Calculate the probability of drawing one ball of each colour, to 4 decimal places.", ans: 0.5333, tol: 0.001,
          sFr: ["Favorables : 4 × 6 = 24.", "P = 24/45 ≈ 0,5333."], sEn: ["Favourable: 4 × 6 = 24.", "P = 24/45 ≈ 0.5333."] }),
        tf({ d: 1, points: 1, fr: "3° Pour deux événements A et B, P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", en: "3° For two events A and B, P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", ok: true,
          sFr: ["Formule du cours : vrai."], sEn: ["Course formula: true."] }),
      ]),
      B("FM.LOIS_PROBA", "Exercice 3 – Loi binomiale (3 points)", "Exercise 3 – Binomial distribution (3 marks)", "X suit la loi binomiale de paramètres n = 5 et p = 0,2.", "X follows the binomial distribution with n = 5 and p = 0.2.", [
        num({ d: 1, points: 1, fr: "1° Calcule l'espérance E(X).", en: "1° Calculate the expectation E(X).", ans: 1,
          sFr: ["E(X) = np.", "= 5 × 0,2 = 1."], sEn: ["E(X) = np.", "= 5 × 0.2 = 1."] }),
        num({ d: 2, points: 2, fr: "2° Calcule P(X = 0).", en: "2° Calculate P(X = 0).", ans: 0.32768,
          sFr: ["P(X = 0) = (1 − p)⁵.", "= 0,8⁵ = 0,327 68."], sEn: ["P(X = 0) = (1 − p)⁵.", "= 0.8⁵ = 0.327 68."] }),
      ]),
    ]),
    partB(7, [
      B("FM.EQ_DIFF", "Situation – Le plat qui refroidit (7 points)", "Situation – The cooling dish (7 marks)",
        "Un plat de ndolè sort du feu à 85 °C dans une pièce à 25 °C. Sa température vérifie θ' = −0,1(θ − 25), t en minutes ; on admet que θ(t) = 25 + 60 e^(−0,1t).",
        "A dish of ndolè comes off the fire at 85 °C into a room at 25 °C. Its temperature satisfies θ' = −0.1(θ − 25), t in minutes; assume θ(t) = 25 + 60 e^(−0.1t).", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule la température du plat après 10 min, en °C, arrondie au centième.", en: "Task 1: calculate the dish's temperature after 10 min, in °C, to the nearest hundredth.", ans: 47.07, tol: 0.001,
          sFr: ["θ(10) = 25 + 60 e^(−1).", "≈ 25 + 22,07 = 47,07 °C."], sEn: ["θ(10) = 25 + 60 e^(−1).", "≈ 25 + 22.07 = 47.07 °C."] }),
        num({ d: 3, points: 4, fr: "Tâche 2 : au bout de combien de minutes le plat est-il à 40 °C, arrondi au centième ?", en: "Task 2: after how many minutes is the dish at 40 °C, to the nearest hundredth?", ans: 13.86, tol: 0.001,
          sFr: ["60 e^(−0,1t) = 15 ⇔ e^(−0,1t) = 0,25.", "t = 10 ln 4 ≈ 13,86 min."], sEn: ["60 e^(−0.1t) = 15 ⇔ e^(−0.1t) = 0.25.", "t = 10 ln 4 ≈ 13.86 min."] }),
      ]),
    ]),
  ]),
];

// ─── Tle : physique (40 points, 2 h) ────────────────────────────────────────────────────────────────────────────
const PHY_TLE: PaperSeed[] = [
  seq("PHY", 1, 120, [
    partA(24, [
      B("PF.PHY.MESURES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La dimension d'une force est :", en: "1° The dimensions of a force are:", c: ["M·L·T⁻²", "M·L²·T⁻²", "M·L·T⁻¹", "L·T⁻²"], ok: 0,
          sFr: ["F = m a : masse × longueur / temps²."], sEn: ["F = m a: mass × length / time²."] }),
        mcq({ d: 1, points: 2, fr: "2° La force d'attraction gravitationnelle entre deux masses m et m' distantes de d vaut :", en: "2° The gravitational force between masses m and m' a distance d apart is:", c: ["G m m' / d²", "G m m' / d", "k m m' / d²", "G m m' d²"], ok: 0,
          sFr: ["Loi de Newton de la gravitation : F = G m m' / d²."], sEn: ["Newton's law of gravitation: F = G m m' / d²."] }),
        tf({ d: 1, points: 2, fr: "3° Deux charges électriques de même signe se repoussent.", en: "3° Two electric charges of the same sign repel each other.", ok: true,
          sFr: ["Loi de Coulomb : vrai."], sEn: ["Coulomb's law: true."] }),
        mcq({ d: 1, points: 2, fr: "4° L'unité du champ électrique est :", en: "4° The unit of electric field is:", c: ["V/m", "V·m", "C/m", "N·C"], ok: 0,
          sFr: ["E = U / d : volt par mètre (équivalent à N/C)."], sEn: ["E = U / d: volt per metre (equivalent to N/C)."] }),
      ]),
      B("FS.PHY.GRAVITATION", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "G = 6,67 × 10⁻¹¹ SI ; masse de la Terre 6 × 10²⁴ kg ; masse de la Lune 7,3 × 10²² kg ; distance Terre–Lune 3,84 × 10⁸ m.",
        "G = 6.67 × 10⁻¹¹ SI; mass of the Earth 6 × 10²⁴ kg; mass of the Moon 7.3 × 10²² kg; Earth–Moon distance 3.84 × 10⁸ m.", [
        num({ d: 2, points: 4, fr: "1° Calcule l'intensité de la force exercée par la Terre sur la Lune, en N.", en: "1° Calculate the force exerted by the Earth on the Moon, in N.", ans: 1.981e20, tol: 0.003,
          sFr: ["F = 6,67 × 10⁻¹¹ × 6 × 10²⁴ × 7,3 × 10²² / (3,84 × 10⁸)².", "F ≈ 2,92 × 10³⁷ / 1,475 × 10¹⁷ ≈ 1,98 × 10²⁰ N."], sEn: ["F = 6.67 × 10⁻¹¹ × 6 × 10²⁴ × 7.3 × 10²² / (3.84 × 10⁸)².", "F ≈ 2.92 × 10³⁷ / 1.475 × 10¹⁷ ≈ 1.98 × 10²⁰ N."] }),
        num({ d: 1, points: 4, fr: "2° Deux plaques parallèles distantes de 4 cm sont soumises à 200 V. Calcule le champ électrique uniforme entre elles, en V/m.", en: "2° Two parallel plates 4 cm apart are at 200 V. Calculate the uniform electric field between them, in V/m.", ans: 5000,
          sFr: ["E = U / d.", "= 200 / 0,04 = 5 000 V/m."], sEn: ["E = U / d.", "= 200 / 0.04 = 5,000 V/m."] }),
      ]),
      B("FS.PHY.CHAMP_ELEC", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "k = 9 × 10⁹ SI ; g₀ = 9,8 N/kg au sol ; rayon terrestre R = 6 400 km.", "k = 9 × 10⁹ SI; g₀ = 9.8 N/kg at ground level; Earth's radius R = 6,400 km.", [
        num({ d: 2, points: 4, fr: "1° Calcule l'intensité de la pesanteur à l'altitude h = 6 400 km, en N/kg.", en: "1° Calculate the gravitational field strength at altitude h = 6,400 km, in N/kg.", ans: 2.45,
          sFr: ["g = g₀ R² / (R + h)² avec R + h = 2R.", "g = 9,8 / 4 = 2,45 N/kg."], sEn: ["g = g₀ R² / (R + h)² with R + h = 2R.", "g = 9.8 / 4 = 2.45 N/kg."] }),
        num({ d: 2, points: 4, fr: "2° Deux charges ponctuelles de 2 µC sont à 10 cm l'une de l'autre. Calcule l'intensité de la force de Coulomb, en N.", en: "2° Two 2 µC point charges are 10 cm apart. Calculate the Coulomb force, in N.", ans: 3.6,
          sFr: ["F = k q q' / d² = 9 × 10⁹ × (2 × 10⁻⁶)² / 0,1².", "= 9 × 10⁹ × 4 × 10⁻¹² / 0,01 = 3,6 N."], sEn: ["F = k q q' / d² = 9 × 10⁹ × (2 × 10⁻⁶)² / 0.1².", "= 9 × 10⁹ × 4 × 10⁻¹² / 0.01 = 3.6 N."] }),
      ]),
    ]),
    partB(16, [
      B("FS.PHY.GRAVITATION", "Situation – L'alpiniste du mont Cameroun (16 points)", "Situation – The Mount Cameroon climber (16 marks)",
        "Un athlète de 70 kg participe à la course de montée du mont Cameroun. On compare son poids au niveau de la mer (g₀ = 9,8 N/kg) et à 4 000 m d'altitude. Rayon terrestre : 6 400 km.",
        "A 70 kg athlete takes part in the Mount Cameroon race. His weight at sea level (g₀ = 9.8 N/kg) is compared with his weight at 4,000 m altitude. Earth's radius: 6,400 km.", [
        num({ d: 3, points: 8, fr: "Tâche 1 : calcule son poids à 4 000 m d'altitude, en N, arrondi au centième.", en: "Task 1: calculate his weight at 4,000 m altitude, in N, to the nearest hundredth.", ans: 685.14, tol: 0.0002,
          sFr: ["g = 9,8 × (6 400 / 6 404)² ≈ 9,8 × 0,998 75.", "P = 70 × g ≈ 685,14 N (contre 686 N au niveau de la mer)."], sEn: ["g = 9.8 × (6,400 / 6,404)² ≈ 9.8 × 0.998 75.", "P = 70 × g ≈ 685.14 N (against 686 N at sea level)."] }),
        essay({ d: 2, fr: "Tâche 2 : l'athlète croit être « beaucoup plus léger » au sommet. Explique pourquoi la différence est faible, puis compare avec un satellite situé à 6 400 km d'altitude.",
          en: "Task 2: the athlete believes he is “much lighter” at the summit. Explain why the difference is small, then compare with a satellite at 6,400 km altitude.", rubric: grid(3, 3, 2),
          sFr: ["g varie comme 1/(R + h)² ; 4 km est négligeable devant 6 400 km : le poids baisse d'environ 0,1 % seulement (moins de 1 N).", "À 6 400 km d'altitude, la distance au centre double et g est divisé par 4 : la variation devient alors très importante. Sa masse, elle, ne change jamais."],
          sEn: ["g varies as 1/(R + h)²; 4 km is negligible next to 6,400 km: the weight falls by only about 0.1% (less than 1 N).", "At 6,400 km altitude, the distance to the centre doubles and g is divided by 4: the change is then very large. His mass never changes."] }),
      ]),
    ]),
  ]),
  seq("PHY", 2, 120, [
    partA(24, [
      B("PHY.MECANIQUE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Dans un référentiel galiléen, la deuxième loi de Newton s'écrit :", en: "1° In an inertial frame, Newton's second law reads:", c: ["ΣF→ = m a→", "ΣF→ = m v→", "ΣF→ = 0→ toujours", "ΣF→ = ½ m v²"], ok: 0,
          sFr: ["Théorème du centre d'inertie : ΣF→ = m a→."], sEn: ["Centre-of-mass theorem: ΣF→ = m a→."] }),
        tf({ d: 2, points: 2, fr: "2° Un mouvement circulaire uniforme a une accélération nulle.", en: "2° Uniform circular motion has zero acceleration.", ok: false,
          sFr: ["La direction de la vitesse change : l'accélération est centripète, a = v²/r. Faux."], sEn: ["The velocity's direction changes: acceleration is centripetal, a = v²/r. False."] }),
        mcq({ d: 1, points: 2, fr: "3° Un projectile lancé obliquement dans le champ de pesanteur uniforme, sans frottements, a une trajectoire :", en: "3° A projectile launched obliquely in a uniform gravitational field, without friction, follows a path that is:", c: [t("parabolique", "parabolic"), t("rectiligne", "straight"), t("circulaire", "circular"), t("elliptique", "elliptical")], ok: 0,
          sFr: ["x linéaire en t, z du second degré en t : parabole."], sEn: ["x linear in t, z quadratic in t: a parabola."] }),
        mcq({ d: 1, points: 2, fr: "4° La vitesse d'un satellite en orbite circulaire de rayon r autour de la Terre (masse M) est :", en: "4° The speed of a satellite in a circular orbit of radius r around the Earth (mass M) is:", c: ["√(GM/r)", "GM/r²", "√(GM r)", "2π r"], ok: 0,
          sFr: ["G M m / r² = m v² / r.", "v = √(GM/r)."], sEn: ["G M m / r² = m v² / r.", "v = √(GM/r)."] }),
      ]),
      B("PHY.MECANIQUE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "On prend g = 10 m/s².", "Take g = 10 m/s².", [
        num({ d: 1, points: 4, fr: "1° Un bloc de 5 kg est tiré par une force horizontale de 20 N sur un plan horizontal sans frottement. Calcule son accélération, en m/s².", en: "1° A 5 kg block is pulled by a 20 N horizontal force on a frictionless horizontal surface. Calculate its acceleration, in m/s².", ans: 4,
          sFr: ["a = F / m.", "= 20 / 5 = 4 m/s²."], sEn: ["a = F / m.", "= 20 / 5 = 4 m/s²."] }),
        num({ d: 2, points: 4, fr: "2° Une bille est lancée horizontalement à 5 m/s depuis 20 m de hauteur. À quelle distance horizontale touche-t-elle le sol, en m ?", en: "2° A marble is thrown horizontally at 5 m/s from a height of 20 m. At what horizontal distance does it land, in m?", ans: 10,
          sFr: ["Durée de chute : 20 = ½ × 10 × t², t = 2 s.", "Portée : x = 5 × 2 = 10 m."], sEn: ["Fall time: 20 = ½ × 10 × t², t = 2 s.", "Range: x = 5 × 2 = 10 m."] }),
      ]),
      B("FS.PHY.CHAMP_ELEC", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "GM(Terre) = 4,0 × 10¹⁴ SI ; e = 1,6 × 10⁻¹⁹ C ; masse du proton 1,67 × 10⁻²⁷ kg.", "GM(Earth) = 4.0 × 10¹⁴ SI; e = 1.6 × 10⁻¹⁹ C; proton mass 1.67 × 10⁻²⁷ kg.", [
        num({ d: 2, points: 4, fr: "1° Calcule la vitesse d'un satellite en orbite circulaire de rayon 7,0 × 10⁶ m, en m/s, arrondie à l'unité.", en: "1° Calculate the speed of a satellite in a circular orbit of radius 7.0 × 10⁶ m, in m/s, to the nearest unit.", ans: 7559, tol: 0.001,
          sFr: ["v = √(GM/r) = √(4,0 × 10¹⁴ / 7,0 × 10⁶).", "v = √(5,714 × 10⁷) ≈ 7 559 m/s."], sEn: ["v = √(GM/r) = √(4.0 × 10¹⁴ / 7.0 × 10⁶).", "v = √(5.714 × 10⁷) ≈ 7,559 m/s."] }),
        num({ d: 2, points: 4, fr: "2° Un proton est placé dans un champ électrique uniforme de 1 000 V/m (poids négligé). Calcule son accélération, en m/s².", en: "2° A proton is placed in a uniform 1,000 V/m electric field (weight neglected). Calculate its acceleration, in m/s².", ans: 9.581e10, tol: 0.003,
          sFr: ["a = eE / m = 1,6 × 10⁻¹⁹ × 1 000 / 1,67 × 10⁻²⁷.", "a ≈ 9,58 × 10¹⁰ m/s²."], sEn: ["a = eE / m = 1.6 × 10⁻¹⁹ × 1,000 / 1.67 × 10⁻²⁷.", "a ≈ 9.58 × 10¹⁰ m/s²."] }),
      ]),
    ]),
    partB(16, [
      B("FS.PHY.GRAVITATION", "Situation – Un satellite de télécommunication (16 points)", "Situation – A telecommunications satellite (16 marks)",
        "Un opérateur veut couvrir le Cameroun avec un satellite géostationnaire, de période égale à 24 h (86 400 s). GM(Terre) = 4,0 × 10¹⁴ SI ; rayon terrestre 6,4 × 10⁶ m.",
        "An operator wants to cover Cameroon with a geostationary satellite whose period is 24 h (86,400 s). GM(Earth) = 4.0 × 10¹⁴ SI; Earth's radius 6.4 × 10⁶ m.", [
        num({ d: 3, points: 8, fr: "Tâche 1 : calcule le rayon r de son orbite, en m.", en: "Task 1: calculate the radius r of its orbit, in m.", ans: 4.229e7, tol: 0.003,
          sFr: ["Troisième loi de Kepler : r³ = GM T² / (4π²) = 4,0 × 10¹⁴ × 86 400² / 39,48 ≈ 7,56 × 10²².", "r ≈ 4,23 × 10⁷ m."], sEn: ["Kepler's third law: r³ = GM T² / (4π²) = 4.0 × 10¹⁴ × 86,400² / 39.48 ≈ 7.56 × 10²².", "r ≈ 4.23 × 10⁷ m."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : avec r ≈ 4,229 × 10⁷ m, calcule l'altitude du satellite, en m.", en: "Task 2: with r ≈ 4.229 × 10⁷ m, calculate the satellite's altitude, in m.", ans: 3.589e7, tol: 0.003,
          sFr: ["h = r − R.", "h ≈ 4,229 × 10⁷ − 0,64 × 10⁷ ≈ 3,59 × 10⁷ m (environ 36 000 km)."], sEn: ["h = r − R.", "h ≈ 4.229 × 10⁷ − 0.64 × 10⁷ ≈ 3.59 × 10⁷ m (about 36,000 km)."] }),
      ]),
    ]),
  ]),
  seq("PHY", 3, 120, [
    partA(24, [
      B("FS.PHY.OSC_MECA", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La période propre d'un pendule élastique (masse m, raideur k) est :", en: "1° The natural period of a spring–mass oscillator (mass m, stiffness k) is:", c: ["2π√(m/k)", "2π√(k/m)", "√(m/k)", "2π m/k"], ok: 0,
          sFr: ["ω₀ = √(k/m) et T₀ = 2π/ω₀ = 2π√(m/k)."], sEn: ["ω₀ = √(k/m) and T₀ = 2π/ω₀ = 2π√(m/k)."] }),
        tf({ d: 1, points: 2, fr: "2° Pour de petites oscillations, la période d'un pendule simple ne dépend pas de sa masse.", en: "2° For small oscillations, the period of a simple pendulum does not depend on its mass.", ok: true,
          sFr: ["T = 2π√(l/g) : la masse n'intervient pas. Vrai."], sEn: ["T = 2π√(l/g): mass does not appear. True."] }),
        mcq({ d: 1, points: 2, fr: "3° La charge d'un condensateur de capacité C soumis à la tension U est :", en: "3° The charge of a capacitor of capacitance C under voltage U is:", c: ["Q = C U", "Q = U / C", "Q = ½ C U²", "Q = C / U"], ok: 0,
          sFr: ["Définition de la capacité : Q = C U."], sEn: ["Definition of capacitance: Q = C U."] }),
        mcq({ d: 1, points: 2, fr: "4° L'énergie stockée dans un condensateur chargé est :", en: "4° The energy stored in a charged capacitor is:", c: ["½ C U²", "C U", "½ C U", "C U²"], ok: 0,
          sFr: ["E = ½ C U²."], sEn: ["E = ½ C U²."] }),
      ]),
      B("FS.PHY.OSC_MECA", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° Un solide de 0,2 kg est accroché à un ressort de raideur 20 N/m. Calcule la période propre, en s, arrondie au dix-millième.", en: "1° A 0.2 kg body hangs on a spring of stiffness 20 N/m. Calculate the natural period, in s, to 4 decimal places.", ans: 0.6283, tol: 0.001,
          sFr: ["T₀ = 2π√(0,2/20) = 2π × 0,1.", "≈ 0,6283 s."], sEn: ["T₀ = 2π√(0.2/20) = 2π × 0.1.", "≈ 0.6283 s."] }),
        num({ d: 1, points: 4, fr: "2° Un condensateur de 10 µF est chargé sous 12 V. Calcule sa charge, en C.", en: "2° A 10 µF capacitor is charged at 12 V. Calculate its charge, in C.", ans: 0.00012,
          sFr: ["Q = C U = 10 × 10⁻⁶ × 12.", "= 1,2 × 10⁻⁴ C."], sEn: ["Q = C U = 10 × 10⁻⁶ × 12.", "= 1.2 × 10⁻⁴ C."] }),
      ]),
      B("PHY.ELECTRICITE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Calcule la période d'un pendule simple de 1 m de longueur (g = 9,8 m/s²), en s, arrondie au millième.", en: "1° Calculate the period of a 1 m simple pendulum (g = 9.8 m/s²), in s, to the nearest thousandth.", ans: 2.007, tol: 0.001,
          sFr: ["T = 2π√(l/g) = 2π√(1/9,8).", "≈ 2,007 s."], sEn: ["T = 2π√(l/g) = 2π√(1/9.8).", "≈ 2.007 s."] }),
        { ...num({ d: 2, points: 4, fr: "2° Un condensateur (C = 100 µF) se charge à travers R = 10 kΩ sous E = 10 V, initialement déchargé (voir le schéma ; K est fermé à t = 0). Calcule la tension à ses bornes à t = τ, en V, arrondie au centième.", en: "2° A capacitor (C = 100 µF) charges through R = 10 kΩ from E = 10 V, initially uncharged (see the diagram; K is closed at t = 0). Calculate its voltage at t = τ, in V, to the nearest hundredth.", ans: 6.32, tol: 0.002,
          sFr: ["τ = RC = 1 s et u(t) = E(1 − e^(−t/τ)).", "u(τ) = 10(1 − e⁻¹) ≈ 6,32 V."], sEn: ["τ = RC = 1 s and u(t) = E(1 − e^(−t/τ)).", "u(τ) = 10(1 − e⁻¹) ≈ 6.32 V."] }), figure: { svg: FIG_RC, altFr: "Circuit en série : un générateur de tension E, un interrupteur K (ouvert sur le schéma), un résistor R et un condensateur C.", altEn: "Series circuit: a voltage source E, a switch K (open in the diagram), a resistor R and a capacitor C." } },
      ]),
    ]),
    partB(16, [
      B("PHY.ELECTRICITE", "Situation – Le flash du photographe (16 points)", "Situation – The photographer's flash (16 marks)",
        "Un photographe de mariage à Bafang utilise un flash dont le condensateur de 200 µF est chargé sous 300 V, puis se décharge dans la lampe en 1 ms.",
        "A wedding photographer in Bafang uses a flash whose 200 µF capacitor is charged at 300 V, then discharges into the lamp in 1 ms.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule l'énergie stockée dans le condensateur, en J.", en: "Task 1: calculate the energy stored in the capacitor, in J.", ans: 9,
          sFr: ["E = ½ C U² = ½ × 200 × 10⁻⁶ × 300².", "= ½ × 2 × 10⁻⁴ × 9 × 10⁴ = 9 J."], sEn: ["E = ½ C U² = ½ × 200 × 10⁻⁶ × 300².", "= ½ × 2 × 10⁻⁴ × 9 × 10⁴ = 9 J."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : les 9 J étant libérés en 1 ms, calcule la puissance moyenne du flash, en W.", en: "Task 2: the 9 J being released in 1 ms, calculate the flash's average power, in W.", ans: 9000,
          sFr: ["P = E / Δt.", "= 9 / 10⁻³ = 9 000 W, bien plus que ce que fournissent les piles directement."], sEn: ["P = E / Δt.", "= 9 / 10⁻³ = 9,000 W, far more than the batteries can supply directly."] }),
      ]),
    ]),
  ]),
];

// ─── Tle : SVTEEHB (40 points, 2 h ; A 20 = savoirs 8 + savoir-faire 12 ; B 20 = 2 situations de 10) ──────────
const SVT_TLE: PaperSeed[] = [
  seq("SVT", 1, 120, [
    partA(20, [
      B("FS.SVT.RESPI_FERM", "Exercice 1 – Savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Lors de l'osmose, l'eau se déplace :", en: "1° In osmosis, water moves:", c: [t("vers le milieu le plus concentré (hypertonique)", "towards the more concentrated (hypertonic) medium"), t("vers le milieu le moins concentré", "towards the less concentrated medium"), t("dans les deux sens sans bilan", "both ways with no net flow"), t("seulement par transport actif", "only by active transport")], ok: 0,
          sFr: ["L'eau traverse la membrane du milieu hypotonique vers le milieu hypertonique."], sEn: ["Water crosses the membrane from the hypotonic to the hypertonic medium."] }),
        tf({ d: 1, points: 2, fr: "2° La respiration produit beaucoup plus d'ATP par molécule de glucose que la fermentation.", en: "2° Respiration produces far more ATP per glucose molecule than fermentation.", ok: true,
          sFr: ["Respiration : environ 36 à 38 ATP ; fermentation : 2 ATP. Vrai."], sEn: ["Respiration: about 36 to 38 ATP; fermentation: 2 ATP. True."] }),
        mcq({ d: 1, points: 2, fr: "3° La fermentation alcoolique produit :", en: "3° Alcoholic fermentation produces:", c: [t("de l'éthanol et du CO₂", "ethanol and CO₂"), t("de l'acide lactique seul", "lactic acid only"), t("de l'eau et du CO₂", "water and CO₂"), t("du dioxygène", "oxygen")], ok: 0,
          sFr: ["C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (+ 2 ATP)."], sEn: ["C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (+ 2 ATP)."] }),
        mcq({ d: 1, points: 2, fr: "4° Le cycle de Krebs se déroule dans :", en: "4° The Krebs cycle takes place in:", c: [t("la matrice mitochondriale", "the mitochondrial matrix"), t("le cytoplasme (hyaloplasme)", "the cytoplasm (cytosol)"), t("le noyau", "the nucleus"), t("le chloroplaste", "the chloroplast")], ok: 0,
          sFr: ["La glycolyse a lieu dans le hyaloplasme ; le cycle de Krebs dans la matrice de la mitochondrie."], sEn: ["Glycolysis occurs in the cytosol; the Krebs cycle in the mitochondrial matrix."] }),
      ]),
      B("FX.SVT.OSMOSE", "Exercice 2 – Savoir-faire (12 points)", "Exercise 2 – Skills (12 marks)",
        "Des globules rouges sont placés dans trois solutions de NaCl : 3 g/L, 9 g/L et 15 g/L. Par ailleurs, un organisme consomme 40 mL de dioxygène et rejette 40 mL de CO₂ en un temps donné.",
        "Red blood cells are placed in three NaCl solutions: 3 g/L, 9 g/L and 15 g/L. Separately, an organism takes in 40 mL of oxygen and releases 40 mL of CO₂ in a given time.", [
        mcq({ d: 2, points: 4, fr: "1° Dans la solution à 3 g/L, les globules rouges :", en: "1° In the 3 g/L solution, the red cells:", c: [t("gonflent et peuvent éclater (hémolyse)", "swell and may burst (haemolysis)"), t("se ratatinent (plasmolyse)", "shrink (crenation)"), t("ne changent pas", "do not change"), t("se divisent", "divide")], ok: 0,
          sFr: ["3 g/L est hypotonique par rapport au plasma (≈ 9 g/L).", "L'eau entre dans les cellules, qui gonflent jusqu'à l'hémolyse."], sEn: ["3 g/L is hypotonic to plasma (≈ 9 g/L).", "Water enters the cells, which swell until haemolysis."] }),
        mcq({ d: 1, points: 4, fr: "2° La solution isotonique aux globules rouges est celle à :", en: "2° The solution isotonic to red cells is:", c: ["9 g/L", "3 g/L", "15 g/L", t("aucune", "none")], ok: 0,
          sFr: ["9 g/L correspond au sérum physiologique : pas d'échange net d'eau."], sEn: ["9 g/L matches physiological saline: no net water exchange."] }),
        num({ d: 2, points: 4, fr: "3° Calcule le quotient respiratoire QR = V(CO₂) / V(O₂) de l'organisme.", en: "3° Calculate the respiratory quotient RQ = V(CO₂) / V(O₂) of the organism.", ans: 1,
          sFr: ["QR = 40 / 40 = 1.", "Un QR de 1 indique que l'organisme oxyde des glucides."], sEn: ["RQ = 40 / 40 = 1.", "An RQ of 1 indicates that the organism oxidises carbohydrates."] }),
      ]),
    ]),
    partB(20, [
      B("FS.SVT.RESPI_FERM", "Situation 1 – La bière de mil (10 points)", "Situation 1 – Millet beer (10 marks)",
        "Dans l'Extrême-Nord, des femmes préparent une bière traditionnelle de mil. Elles laissent fermenter le moût sucré dans des jarres couvertes d'un simple tissu.",
        "In the Far North, women brew a traditional millet beer. They leave the sugary wort to ferment in jars covered with a simple cloth.", [
        essay({ d: 2, fr: "Tâche 1 : explique le rôle des levures et les conditions qui favorisent la production d'alcool.", en: "Task 1: explain the role of yeasts and the conditions that favour alcohol production.", rubric: grid(2, 2, 1),
          sFr: ["Les levures dégradent les sucres du moût ; en l'absence de dioxygène (anaérobiose), elles réalisent la fermentation alcoolique : glucose → éthanol + CO₂.", "Une température douce et l'absence d'aération favorisent la fermentation plutôt que la respiration."],
          sEn: ["Yeasts break down the sugars in the wort; without oxygen (anaerobic conditions), they carry out alcoholic fermentation: glucose → ethanol + CO₂.", "A mild temperature and no aeration favour fermentation over respiration."] }),
        essay({ d: 2, fr: "Tâche 2 : explique pourquoi il ne faut pas fermer hermétiquement les jarres ou les bouteilles en début de fermentation.", en: "Task 2: explain why the jars or bottles must not be sealed early in fermentation.", rubric: grid(2, 2, 1),
          sFr: ["La fermentation libère du CO₂ en continu.", "Dans un récipient fermé, la pression augmente et peut le faire éclater ; le tissu laisse le gaz s'échapper tout en protégeant des insectes."],
          sEn: ["Fermentation continuously releases CO₂.", "In a sealed container, pressure builds up and may burst it; the cloth lets the gas escape while keeping insects out."] }),
      ]),
      B("FS.SVT.RESPI_FERM", "Situation 2 – Les crampes du coureur (10 points)", "Situation 2 – The runner's cramps (10 marks)",
        "Un élève de Tle s'entraîne pour le 800 m des jeux scolaires. Après un sprint intense, il ressent des douleurs et des crampes dans les cuisses.",
        "A Tle pupil trains for the 800 m at the school games. After an intense sprint, he feels pain and cramps in his thighs.", [
        essay({ d: 2, fr: "Tâche 1 : explique l'origine de ces douleurs musculaires.", en: "Task 1: explain the origin of this muscle pain.", rubric: grid(2, 2, 1),
          sFr: ["Lors d'un effort intense, l'apport de dioxygène ne suffit plus : les fibres musculaires produisent une partie de leur ATP par fermentation lactique.", "L'acide lactique s'accumule et acidifie le muscle, ce qui contribue à la fatigue et aux douleurs."],
          sEn: ["During intense effort, the oxygen supply is not enough: muscle fibres make part of their ATP by lactic fermentation.", "Lactic acid builds up and acidifies the muscle, contributing to fatigue and pain."] }),
        essay({ d: 1, fr: "Tâche 2 : donne-lui trois conseils pour limiter ces troubles.", en: "Task 2: give him three tips to limit these problems.", rubric: grid(2, 2, 1),
          sFr: ["S'échauffer progressivement et s'entraîner régulièrement pour améliorer l'apport de dioxygène aux muscles.", "Bien s'hydrater, récupérer activement (marche, étirements doux) et avoir une alimentation riche en glucides."],
          sEn: ["Warm up gradually and train regularly to improve oxygen supply to the muscles.", "Drink enough water, recover actively (walking, gentle stretching) and eat enough carbohydrates."] }),
      ]),
    ]),
  ]),
  seq("SVT", 2, 120, [
    partA(20, [
      B("PF.SVT.MEIOSE", "Exercice 1 – Savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° À partir d'une cellule diploïde, la méiose produit :", en: "1° Starting from a diploid cell, meiosis produces:", c: [t("4 cellules haploïdes", "4 haploid cells"), t("2 cellules diploïdes", "2 diploid cells"), t("4 cellules diploïdes", "4 diploid cells"), t("2 cellules haploïdes", "2 haploid cells")], ok: 0,
          sFr: ["Deux divisions successives : 4 cellules à n chromosomes."], sEn: ["Two successive divisions: 4 cells with n chromosomes."] }),
        tf({ d: 1, points: 2, fr: "2° Chez l'homme, la spermatogenèse commence à la puberté.", en: "2° In men, spermatogenesis begins at puberty.", ok: true,
          sFr: ["Elle débute à la puberté et se poursuit toute la vie : vrai."], sEn: ["It starts at puberty and continues throughout life: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Un gamète humain contient :", en: "3° A human gamete contains:", c: [t("23 chromosomes", "23 chromosomes"), t("46 chromosomes", "46 chromosomes"), t("22 chromosomes", "22 chromosomes"), t("92 chromosomes", "92 chromosomes")], ok: 0,
          sFr: ["2n = 46, donc n = 23."], sEn: ["2n = 46, so n = 23."] }),
        mcq({ d: 1, points: 2, fr: "4° La fécondation :", en: "4° Fertilisation:", c: [t("rétablit la diploïdie", "restores diploidy"), t("réduit le nombre de chromosomes", "halves the chromosome number"), t("produit 4 cellules", "produces 4 cells"), t("supprime le brassage", "removes genetic mixing")], ok: 0,
          sFr: ["n + n = 2n : la cellule-œuf est diploïde."], sEn: ["n + n = 2n: the zygote is diploid."] }),
      ]),
      B("PF.SVT.MEIOSE", "Exercice 2 – Savoir-faire (12 points)", "Exercise 2 – Skills (12 marks)",
        "On suit la quantité d'ADN d'une cellule d'une espèce à 2n = 8 au cours d'une méiose : elle passe de q à 2q avant la division, puis à q, puis à q/2. Le graphique ci-dessous représente cette évolution.",
        "The DNA content of a cell of a species with 2n = 8 is followed during meiosis: it goes from q to 2q before division, then to q, then to q/2. The graph below shows this change.", [
        mcq({ d: 2, points: 4, fr: "1° Le passage de q à 2q a lieu :", en: "1° The change from q to 2q occurs:", c: [t("en phase S de l'interphase (réplication)", "in the S phase of interphase (replication)"), t("en anaphase I", "in anaphase I"), t("en télophase II", "in telophase II"), t("lors de la fécondation", "at fertilisation")], ok: 0,
          sFr: ["Le doublement de l'ADN correspond à la réplication, en phase S avant la méiose."], sEn: ["DNA doubling is replication, in the S phase before meiosis."] }),
        num({ d: 1, points: 4, fr: "2° Combien de chromosomes contient chaque gamète de cette espèce ?", en: "2° How many chromosomes does each gamete of this species contain?", ans: 4,
          sFr: ["Les gamètes sont haploïdes : n = 8 / 2.", "n = 4."], sEn: ["Gametes are haploid: n = 8 / 2.", "n = 4."] }),
        num({ d: 2, points: 4, fr: "3° Par le seul brassage interchromosomique, combien de combinaisons de chromosomes différentes peut-on obtenir dans les gamètes ?", en: "3° Through independent assortment alone, how many different chromosome combinations can gametes have?", ans: 16,
          sFr: ["n = 4 paires, chacune répartie au hasard en anaphase I.", "2⁴ = 16 combinaisons."], sEn: ["n = 4 pairs, each assorted at random in anaphase I.", "2⁴ = 16 combinations."] }),
      ], { svg: FIG_ADN, altFr: "Courbe en paliers de la quantité d'ADN en fonction du temps : palier à q, montée progressive jusqu'à 2q, palier à 2q, chute brutale à q, palier, puis chute brutale à q/2.", altEn: "Stepped curve of DNA content against time: level at q, gradual rise to 2q, level at 2q, sudden drop to q, level, then sudden drop to q/2." }),
    ]),
    partB(20, [
      B("FS.SVT.REPRO_HORM", "Situation 1 – Le couple sans enfant (10 points)", "Situation 1 – The childless couple (10 marks)",
        "À Bafia, un couple n'a pas d'enfant après trois ans d'union. Le spermogramme du mari montre un nombre de spermatozoïdes très faible et beaucoup de spermatozoïdes immobiles.",
        "In Bafia, a couple has had no child after three years together. The husband's semen analysis shows a very low sperm count and many immotile sperm.", [
        essay({ d: 2, fr: "Tâche 1 : explique pourquoi ces résultats réduisent les chances de fécondation.", en: "Task 1: explain why these results reduce the chances of fertilisation.", rubric: grid(2, 2, 1),
          sFr: ["Très peu de spermatozoïdes atteignent la trompe : un nombre élevé est nécessaire pour que l'un d'eux rencontre l'ovule.", "Les spermatozoïdes immobiles ne peuvent pas remonter les voies génitales féminines ni traverser les enveloppes de l'ovule."],
          sEn: ["Very few sperm reach the oviduct: a high number is needed for one to meet the egg.", "Immotile sperm cannot travel up the female tract or get through the egg's coverings."] }),
        essay({ d: 2, fr: "Tâche 2 : propose au couple une démarche responsable.", en: "Task 2: propose a responsible course of action for the couple.", rubric: grid(2, 2, 1),
          sFr: ["Consulter ensemble un médecin (urologue, gynécologue) pour rechercher la cause : infection, varicocèle, trouble hormonal ; éviter tabac, alcool et chaleur excessive.", "Selon le diagnostic : traitement médical, ou procréation médicalement assistée (insémination, FIV) ; éviter la stigmatisation de l'un des conjoints."],
          sEn: ["See a doctor together (urologist, gynaecologist) to find the cause: infection, varicocele, hormonal disorder; avoid tobacco, alcohol and excessive heat.", "Depending on the diagnosis: medical treatment, or assisted reproduction (insemination, IVF); avoid blaming either partner."] }),
      ]),
      B("PF.SVT.MEIOSE", "Situation 2 – Les fleurs d'arachide (10 points)", "Situation 2 – Groundnut flowers (10 marks)",
        "Un agriculteur de la Bénoué s'étonne que des graines se forment dans ses champs d'arachide et de haricot alors qu'il ne « sème » rien sur les fleurs.",
        "A farmer in the Benue valley is surprised that seeds form in his groundnut and bean fields although he “sows” nothing on the flowers.", [
        essay({ d: 2, fr: "Tâche 1 : explique la double fécondation chez les plantes à fleurs.", en: "Task 1: explain double fertilisation in flowering plants.", rubric: grid(2, 2, 1),
          sFr: ["Le grain de pollen germe sur le stigmate ; le tube pollinique apporte deux noyaux mâles jusqu'au sac embryonnaire de l'ovule.", "Un noyau féconde l'oosphère (→ zygote, futur embryon) ; l'autre s'unit aux noyaux centraux (→ albumen, réserves). L'ovule devient la graine."],
          sEn: ["The pollen grain germinates on the stigma; the pollen tube carries two male nuclei to the embryo sac of the ovule.", "One nucleus fertilises the egg cell (→ zygote, future embryo); the other joins the central nuclei (→ endosperm, food store). The ovule becomes the seed."] }),
        essay({ d: 2, fr: "Tâche 2 : explique-lui le rôle des insectes et du vent dans la production de graines, et un geste pour la protéger.", en: "Task 2: explain to him the role of insects and wind in seed production, and one action to protect it.", rubric: grid(2, 2, 1),
          sFr: ["La pollinisation transporte le pollen des étamines au stigmate, par les insectes (abeilles) ou le vent ; certaines espèces se pollinisent elles-mêmes.", "Limiter les insecticides pendant la floraison et préserver les haies protège les pollinisateurs."],
          sEn: ["Pollination carries pollen from the stamens to the stigma, through insects (bees) or wind; some species self-pollinate.", "Limiting insecticides during flowering and keeping hedges protects pollinators."] }),
      ]),
    ]),
  ]),
  seq("SVT", 3, 120, [
    partA(20, [
      B("SVT.GENETIQUE", "Exercice 1 – Savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le brassage interchromosomique a lieu :", en: "1° Independent assortment occurs:", c: [t("en anaphase I", "in anaphase I"), t("en prophase II", "in prophase II"), t("lors de la mitose", "during mitosis"), t("en interphase", "in interphase")], ok: 0,
          sFr: ["En anaphase I, les chromosomes homologues de chaque paire migrent au hasard vers les pôles."], sEn: ["In anaphase I, homologous chromosomes of each pair move at random to the poles."] }),
        tf({ d: 1, points: 2, fr: "2° Le crossing-over (brassage intrachromosomique) se produit en prophase I.", en: "2° Crossing-over (intrachromosomal mixing) occurs in prophase I.", ok: true,
          sFr: ["Les chromatides des homologues appariés échangent des segments en prophase I : vrai."], sEn: ["Chromatids of paired homologues exchange segments in prophase I: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Un allèle dominant est un allèle qui :", en: "3° A dominant allele is one that:", c: [t("s'exprime même à l'état hétérozygote", "is expressed even when heterozygous"), t("ne s'exprime jamais", "is never expressed"), t("s'exprime seulement chez les femmes", "is expressed only in women"), t("est toujours muté", "is always mutated")], ok: 0,
          sFr: ["Chez l'hétérozygote, seul le phénotype de l'allèle dominant apparaît."], sEn: ["In the heterozygote, only the phenotype of the dominant allele shows."] }),
        mcq({ d: 1, points: 2, fr: "4° Dans le système ABO, les allèles A et B sont :", en: "4° In the ABO system, alleles A and B are:", c: [t("codominants", "codominant"), t("récessifs", "recessive"), t("liés au sexe", "sex-linked"), t("létaux", "lethal")], ok: 0,
          sFr: ["Un individu A/B est de groupe AB : les deux allèles s'expriment. O est récessif."], sEn: ["An A/B person is group AB: both alleles are expressed. O is recessive."] }),
      ]),
      B("SVT.GENETIQUE", "Exercice 2 – Savoir-faire (12 points)", "Exercise 2 – Skills (12 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° On croise deux individus hétérozygotes pour deux gènes indépendants (AaBb × AaBb). Quelle proportion de la descendance est double récessive (aabb) ?", en: "1° Two individuals heterozygous for two independent genes are crossed (AaBb × AaBb). What proportion of the offspring is double recessive (aabb)?", ans: 0.0625,
          sFr: ["P(aa) = 1/4 et P(bb) = 1/4 ; les gènes sont indépendants.", "1/4 × 1/4 = 1/16 = 0,0625."], sEn: ["P(aa) = 1/4 and P(bb) = 1/4; the genes are independent.", "1/4 × 1/4 = 1/16 = 0.0625."] }),
        num({ d: 1, points: 4, fr: "2° Deux parents de génotype AS pour la drépanocytose ont un enfant. Quelle est la probabilité qu'il soit SS (malade) ?", en: "2° Two parents with genotype AS for sickle-cell disease have a child. What is the probability that the child is SS (affected)?", ans: 0.25,
          sFr: ["Chaque parent transmet S avec la probabilité 1/2.", "P(SS) = 1/2 × 1/2 = 0,25."], sEn: ["Each parent passes on S with probability 1/2.", "P(SS) = 1/2 × 1/2 = 0.25."] }),
        num({ d: 1, points: 4, fr: "3° On réalise un croisement Aa × aa (A dominant). Quelle proportion de la descendance a le phénotype récessif ?", en: "3° A cross Aa × aa is made (A dominant). What proportion of the offspring shows the recessive phenotype?", ans: 0.5,
          sFr: ["Gamètes : A ou a (1/2 chacun) × a.", "Aa : 1/2, aa : 1/2 ; phénotype récessif 0,5."], sEn: ["Gametes: A or a (1/2 each) × a.", "Aa: 1/2, aa: 1/2; recessive phenotype 0.5."] }),
      ]),
    ]),
    partB(20, [
      B("SVT.GENETIQUE", "Situation 1 – L'albinisme dans une famille (10 points)", "Situation 1 – Albinism in a family (10 marks)",
        "Dans une famille de l'Ouest, deux parents à la peau normalement pigmentée ont trois enfants, dont un albinos. Aucun des grands-parents n'est albinos. L'arbre généalogique ci-dessous représente cette famille.",
        "In a family in the West Region, two normally pigmented parents have three children, one of whom has albinism. None of the grandparents has albinism. The family tree below shows this family.", [
        essay({ d: 2, fr: "Tâche 1 : l'allèle responsable de l'albinisme est-il dominant ou récessif ? Justifie et donne le génotype des parents.", en: "Task 1: is the albinism allele dominant or recessive? Justify and give the parents' genotypes.", rubric: grid(2, 2, 1),
          sFr: ["Deux parents sains ont un enfant atteint : l'allèle de l'albinisme était présent mais masqué chez eux ; il est récessif.", "Les parents sont hétérozygotes (N/a) et l'enfant albinos est homozygote (a/a)."],
          sEn: ["Two unaffected parents have an affected child: the albinism allele was present but hidden in them; it is recessive.", "The parents are heterozygous (N/a) and the child with albinism is homozygous (a/a)."] }),
        num({ d: 2, points: 5, fr: "Tâche 2 : ces deux parents hétérozygotes attendent un quatrième enfant. Quelle est la probabilité qu'il soit albinos ?", en: "Task 2: these two heterozygous parents are expecting a fourth child. What is the probability that the child has albinism?", ans: 0.25,
          sFr: ["N/a × N/a : chaque parent transmet a avec la probabilité 1/2.", "P(a/a) = 1/4 = 0,25 à chaque naissance, quels que soient les enfants précédents."], sEn: ["N/a × N/a: each parent passes on a with probability 1/2.", "P(a/a) = 1/4 = 0.25 at every birth, whatever the previous children."] }),
      ], { svg: FIG_ALBINISME, altFr: "Arbre généalogique sur trois générations. I : deux couples de grands-parents non albinos. II : le père, fils du premier couple, et la mère, fille du second, tous deux non albinos. III : leurs trois enfants, un garçon non albinos, une fille albinos (symbole plein) et un garçon non albinos. Carré : homme ; cercle : femme.", altEn: "Family tree over three generations. I: two couples of grandparents without albinism. II: the father, son of the first couple, and the mother, daughter of the second, both without albinism. III: their three children, an unaffected boy, a girl with albinism (filled symbol) and an unaffected boy. Square: male; circle: female." }),
      B("FX.SVT.C_GROUPES_SANGUINS", "Situation 2 – Une recherche de paternité (10 points)", "Situation 2 – A paternity question (10 marks)",
        "Devant le tribunal de Bamenda, une mère de groupe O affirme qu'un homme de groupe B est le père de son enfant de groupe A.",
        "Before the Bamenda court, a mother of blood group O claims that a man of group B is the father of her group A child.", [
        essay({ d: 2, fr: "Tâche 1 : en raisonnant sur les allèles, montre si cet homme peut être le père.", en: "Task 1: reasoning with alleles, show whether this man can be the father.", rubric: grid(2, 2, 1),
          sFr: ["La mère O est O/O : elle ne transmet que O. L'enfant A est donc A/O et a reçu A de son père.", "Un homme de groupe B (B/B ou B/O) ne possède pas l'allèle A : il ne peut pas être le père."],
          sEn: ["The group O mother is O/O: she passes on only O. The group A child is therefore A/O and got A from the father.", "A group B man (B/B or B/O) has no A allele: he cannot be the father."] }),
        mcq({ d: 2, points: 5, fr: "Tâche 2 : parmi ces hommes, lequel pourrait être le père de l'enfant ?", en: "Task 2: which of these men could be the child's father?", c: [t("un homme de groupe AB", "a man of group AB"), t("un homme de groupe O", "a man of group O"), t("un homme de groupe B/B", "a man of group B/B"), t("aucun homme", "no man")], ok: 0,
          sFr: ["Le père doit porter l'allèle A.", "Un homme AB (A/B) peut transmettre A : il est compatible (ce qui ne prouve pas la paternité)."], sEn: ["The father must carry the A allele.", "An AB man (A/B) can pass on A: he is compatible (which does not prove paternity)."] }),
      ]),
    ]),
  ]),
];

// ─── Philosophie : questions sur texte + notions (9), dissertation en tâches (9), présentation (2) ──────────────
const philoRubric = (a: string, aEn: string, pa: number, b: string, bEn: string, pb: number): Rubric => [["a", a, aEn, pa], ["b", b, bEn, pb]];

const TEXT_CONSCIENCE_FR = "« Je crois me connaître parce que je m'entends penser. Pourtant, combien de fois ai-je agi sans savoir pourquoi, puis inventé après coup une raison flatteuse ? La conscience éclaire une scène, mais elle ne voit pas les coulisses. Mes habitudes, mes peurs d'enfant, les attentes de ma famille et de mon village travaillent en moi sans me demander mon avis. Faut-il pour autant renoncer à se connaître ? Non : il faut accepter que cette connaissance soit lente, faite d'examen de ses actes et du regard des autres, qui voient parfois en moi ce que je refuse de voir. »";
const TEXT_CONSCIENCE_EN = "“I think I know myself because I hear myself think. Yet how often have I acted without knowing why, then invented a flattering reason afterwards? Consciousness lights up a stage, but it does not see the wings. My habits, my childhood fears, the expectations of my family and my village work within me without asking my permission. Must we then give up knowing ourselves? No: we must accept that such knowledge is slow, made of examining our acts and of the gaze of others, who sometimes see in me what I refuse to see.”";

const PHILO_TLE: PaperSeed[] = [
  seq("PHILO", 1, 120, [
    part("Partie A – Évaluation des ressources (9 points)", "Part A – Assessment of resources (9 marks)", [
      B("FL.PHILO.TEXTE", "Exercice 1 – Questions sur le texte (6 points)", "Exercise 1 – Questions on the text (6 marks)", `Texte (écrit pour ce sujet) : ${TEXT_CONSCIENCE_FR}`, `Text (written for this paper): ${TEXT_CONSCIENCE_EN}`, [
        mcq({ d: 1, points: 2, fr: "1° La thèse de l'auteur est :", en: "1° The author's thesis is:", c: [t("la connaissance de soi est possible mais lente et indirecte", "self-knowledge is possible but slow and indirect"), t("la conscience nous fait tout connaître de nous-mêmes", "consciousness tells us everything about ourselves"), t("il est impossible de se connaître", "it is impossible to know oneself"), t("seuls les autres nous connaissent", "only others know us")], ok: 0,
          sFr: ["L'auteur refuse deux extrêmes : la transparence totale et le renoncement.", "Il défend une connaissance de soi progressive, par l'examen de ses actes et le regard d'autrui."], sEn: ["The author rejects two extremes: total transparency and giving up.", "He defends a gradual self-knowledge, through examining one's acts and the gaze of others."] }),
        mcq({ d: 2, points: 2, fr: "2° L'image « la conscience éclaire une scène, mais elle ne voit pas les coulisses » signifie que :", en: "2° The image “consciousness lights up a stage, but does not see the wings” means that:", c: [t("une partie de notre vie psychique échappe à la conscience", "part of our mental life escapes consciousness"), t("la conscience est une illusion totale", "consciousness is a total illusion"), t("nous ne pensons jamais", "we never think"), t("le théâtre est la vérité de l'homme", "theatre is the truth of man")], ok: 0,
          sFr: ["La « scène » est ce dont nous avons conscience ; les « coulisses », ce qui agit en nous sans être perçu (habitudes, peurs, inconscient)."], sEn: ["The “stage” is what we are aware of; the “wings” are what acts in us unperceived (habits, fears, the unconscious)."] }),
        tf({ d: 1, points: 2, fr: "3° Pour l'auteur, autrui peut nous aider à nous connaître.", en: "3° For the author, other people can help us know ourselves.", ok: true,
          sFr: ["Le texte dit que les autres « voient parfois en moi ce que je refuse de voir » : vrai."], sEn: ["The text says others “sometimes see in me what I refuse to see”: true."] }),
      ]),
      B("FL.PHILO.NOTIONS", "Exercice 2 – Définitions des notions (3 points)", "Exercise 2 – Defining notions (3 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La conscience est :", en: "1° Consciousness is:", c: [t("la connaissance immédiate que le sujet a de lui-même et de ses états", "the subject's immediate awareness of himself and his states"), t("l'ensemble des souvenirs oubliés", "the set of forgotten memories"), t("la soumission aux règles sociales", "submission to social rules"), t("une passion violente", "a violent passion")], ok: 0,
          sFr: ["Définition usuelle : savoir immédiat de soi et de ce que l'on vit."], sEn: ["Usual definition: immediate awareness of oneself and of what one experiences."] }),
        mcq({ d: 1, points: 1, fr: "2° L'inconscient, au sens psychanalytique, désigne :", en: "2° The unconscious, in the psychoanalytic sense, means:", c: [t("des contenus psychiques actifs mais inaccessibles directement à la conscience", "active mental contents not directly accessible to consciousness"), t("le sommeil sans rêve", "dreamless sleep"), t("l'absence de toute pensée", "the absence of all thought"), t("l'ignorance des lois", "ignorance of the law")], ok: 0,
          sFr: ["Chez Freud, l'inconscient regroupe des désirs refoulés qui influencent nos actes."], sEn: ["For Freud, the unconscious holds repressed desires that influence our acts."] }),
        mcq({ d: 1, points: 1, fr: "3° Une passion est :", en: "3° A passion is:", c: [t("une inclination forte et durable qui peut dominer la raison", "a strong, lasting inclination that can dominate reason"), t("un raisonnement logique", "a logical argument"), t("une loi de l'État", "a state law"), t("une simple sensation", "a mere sensation")], ok: 0,
          sFr: ["La passion est une tendance exclusive qui oriente toute la vie affective et peut aveugler le jugement."], sEn: ["Passion is an exclusive tendency that steers one's emotional life and can blind judgement."] }),
      ]),
    ]),
    part("Partie B – Dissertation en tâches (9 points)", "Part B – Essay in tasks (9 marks)", [
      B("FL.PHILO.DISSERTATION", "Sujet : « Peut-on se connaître soi-même ? » (9 points)", "Topic: “Can one know oneself?” (9 marks)",
        "Rédige la dissertation en trois tâches.", "Write the essay in three tasks.", [
        essay({ d: 2, fr: "Tâche 1 : rédige l'introduction (amener le sujet, poser le problème, annoncer le plan).", en: "Task 1: write the introduction (lead in, state the problem, announce the plan).", rubric: philoRubric("Problème clairement posé", "Problem clearly stated", 2, "Annonce du plan", "Plan announced", 1),
          sFr: ["Amorce : l'injonction « Connais-toi toi-même ». Problème : la conscience semble nous rendre transparents à nous-mêmes, mais l'inconscient et les passions nous échappent.", "Plan : 1) la conscience fonde une connaissance de soi ; 2) ses limites ; 3) une connaissance de soi indirecte et inachevée."],
          sEn: ["Lead-in: the injunction “Know thyself”. Problem: consciousness seems to make us transparent to ourselves, but the unconscious and passions escape us.", "Plan: 1) consciousness grounds self-knowledge; 2) its limits; 3) an indirect, unfinished self-knowledge."] }),
        essay({ d: 3, fr: "Tâche 2 : rédige le développement en deux ou trois parties argumentées, avec des exemples.", en: "Task 2: write the body in two or three argued parts, with examples.", rubric: philoRubric("Arguments pertinents et références", "Relevant arguments and references", 2, "Exemples et progression", "Examples and progression", 1),
          sFr: ["Thèse : par la réflexion, le sujet se saisit lui-même (le cogito de Descartes).", "Antithèse : l'inconscient (Freud), les passions et le conditionnement social limitent cette connaissance ; dépassement : on se connaît par ses actes et par autrui (Sartre, le regard d'autrui)."],
          sEn: ["Thesis: through reflection the subject grasps himself (Descartes' cogito).", "Antithesis: the unconscious (Freud), passions and social conditioning limit this knowledge; synthesis: we know ourselves through our acts and through others (Sartre, the gaze of others)."] }),
        essay({ d: 2, fr: "Tâche 3 : rédige la conclusion (bilan et réponse nuancée, ouverture).", en: "Task 3: write the conclusion (summary and nuanced answer, opening).", rubric: philoRubric("Réponse nette au problème", "Clear answer to the problem", 2, "Ouverture pertinente", "Relevant opening", 1),
          sFr: ["Bilan : la connaissance de soi est possible mais jamais totale ni immédiate.", "Ouverture : cette connaissance est aussi une tâche morale, liée à la responsabilité."], sEn: ["Summary: self-knowledge is possible but never complete or immediate.", "Opening: such knowledge is also a moral task, linked to responsibility."] }),
      ]),
    ]),
    presentation("FL.PHILO.DISSERTATION"),
  ]),
  seq("PHILO", 2, 120, [
    part("Partie A – Évaluation des ressources (9 points)", "Part A – Assessment of resources (9 marks)", [
      B("FL.PHILO.TEXTE", "Exercice 1 – Questions sur le texte (6 points)", "Exercise 1 – Questions on the text (6 marks)",
        "Texte (écrit pour ce sujet) : « Le paysan qui défriche son champ ne transforme pas seulement la forêt : il se transforme lui-même. En apprenant la saison des pluies, la fatigue du dos et la patience des récoltes, il devient prévoyant et solidaire de ceux qui travaillent avec lui. Le travail n'est pas d'abord une malédiction ; il est la manière dont l'homme imprime sa marque au monde. Mais lorsque le travailleur ne choisit ni sa tâche ni son rythme, et que le fruit de sa peine lui échappe, ce même travail l'abaisse au lieu de l'élever. »",
        "Text (written for this paper): “The farmer who clears his field transforms not only the forest: he transforms himself. By learning the rainy season, the ache of his back and the patience of harvests, he becomes far-sighted and bound to those who work beside him. Work is not first a curse; it is the way man leaves his mark on the world. But when the worker chooses neither his task nor his pace, and the fruit of his toil escapes him, that same work lowers him instead of raising him.”", [
        mcq({ d: 1, points: 2, fr: "1° L'idée générale du texte est :", en: "1° The main idea of the text is:", c: [t("le travail peut humaniser l'homme, mais il l'aliène quand il lui échappe", "work can make man more human, but alienates him when it escapes his control"), t("le travail est toujours une malédiction", "work is always a curse"), t("seuls les paysans travaillent vraiment", "only farmers really work"), t("il faut supprimer le travail", "work should be abolished")], ok: 0,
          sFr: ["Première partie : le travail transforme et forme l'homme.", "Seconde partie : il l'abaisse quand le travailleur perd la maîtrise de sa tâche et de son produit."], sEn: ["First part: work transforms and shapes man.", "Second part: it lowers him when the worker loses control of his task and product."] }),
        mcq({ d: 2, points: 2, fr: "2° La dernière phrase décrit ce que les philosophes appellent :", en: "2° The last sentence describes what philosophers call:", c: [t("l'aliénation du travailleur", "the alienation of the worker"), t("la vocation", "vocation"), t("le loisir", "leisure"), t("la contemplation", "contemplation")], ok: 0,
          sFr: ["Quand le travailleur ne maîtrise ni sa tâche ni son produit, il devient étranger à lui-même : c'est l'aliénation (Marx)."], sEn: ["When the worker controls neither task nor product, he becomes a stranger to himself: alienation (Marx)."] }),
        tf({ d: 1, points: 2, fr: "3° Selon le texte, le travail développe aussi des qualités morales.", en: "3° According to the text, work also develops moral qualities.", ok: true,
          sFr: ["Le paysan devient « prévoyant et solidaire » : vrai."], sEn: ["The farmer becomes “far-sighted and bound to” others: true."] }),
      ]),
      B("PF.PHILO.RELIGION", "Exercice 2 – Définitions des notions (3 points)", "Exercise 2 – Defining notions (3 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La culture, opposée à la nature, désigne :", en: "1° Culture, as opposed to nature, means:", c: [t("tout ce que l'homme ajoute à la nature par son activité et sa transmission", "all that man adds to nature through his activity and transmission"), t("les instincts innés", "innate instincts"), t("le seul savoir scolaire", "school knowledge alone"), t("le climat d'une région", "a region's climate")], ok: 0,
          sFr: ["Culture : ensemble des productions humaines acquises et transmises (techniques, langues, croyances, institutions)."], sEn: ["Culture: all acquired and transmitted human productions (techniques, languages, beliefs, institutions)."] }),
        mcq({ d: 1, points: 1, fr: "2° La religion peut se définir comme :", en: "2° Religion can be defined as:", c: [t("un ensemble de croyances et de pratiques qui relient l'homme au sacré", "a set of beliefs and practices linking man to the sacred"), t("une théorie scientifique", "a scientific theory"), t("une forme de travail", "a form of work"), t("un système politique", "a political system")], ok: 0,
          sFr: ["Étymologie possible : religare, relier ; croyances, rites et communauté autour du sacré."], sEn: ["Possible etymology: religare, to bind; beliefs, rites and a community around the sacred."] }),
        mcq({ d: 1, points: 1, fr: "3° L'histoire, comme réalité humaine, est :", en: "3° History, as a human reality, is:", c: [t("le devenir des sociétés humaines dans le temps", "the development of human societies over time"), t("un récit imaginaire", "an imaginary tale"), t("la nature sans l'homme", "nature without man"), t("une loi physique", "a physical law")], ok: 0,
          sFr: ["L'histoire désigne à la fois le devenir des hommes et la connaissance de ce passé."], sEn: ["History means both the course of human events and the knowledge of that past."] }),
      ]),
    ]),
    part("Partie B – Dissertation en tâches (9 points)", "Part B – Essay in tasks (9 marks)", [
      B("FL.PHILO.DISSERTATION", "Sujet : « Le travail libère-t-il l'homme ? » (9 points)", "Topic: “Does work set man free?” (9 marks)", "Rédige la dissertation en trois tâches.", "Write the essay in three tasks.", [
        essay({ d: 2, fr: "Tâche 1 : rédige l'introduction.", en: "Task 1: write the introduction.", rubric: philoRubric("Problème clairement posé", "Problem clearly stated", 2, "Annonce du plan", "Plan announced", 1),
          sFr: ["Amorce : le chômage des jeunes et la quête d'un emploi. Problème : le travail est-il le moyen de notre émancipation ou une contrainte qui nous asservit ?", "Plan : 1) le travail libère ; 2) il peut aliéner ; 3) il libère à certaines conditions."],
          sEn: ["Lead-in: youth unemployment and the search for a job. Problem: is work the means of our emancipation or a constraint that enslaves us?", "Plan: 1) work frees; 2) it can alienate; 3) it frees under certain conditions."] }),
        essay({ d: 3, fr: "Tâche 2 : rédige le développement argumenté.", en: "Task 2: write the argued body.", rubric: philoRubric("Arguments pertinents et références", "Relevant arguments and references", 2, "Exemples et progression", "Examples and progression", 1),
          sFr: ["Thèse : le travail arrache l'homme à la nécessité naturelle et le forme (Hegel, le maître et l'esclave) ; il donne une autonomie économique.", "Antithèse : division du travail et exploitation aliènent (Marx) ; dépassement : un travail choisi, protégé par le droit et partagé équitablement est libérateur."],
          sEn: ["Thesis: work frees man from natural necessity and shapes him (Hegel, master and slave); it gives economic autonomy.", "Antithesis: division of labour and exploitation alienate (Marx); synthesis: chosen work, protected by law and fairly shared, is liberating."] }),
        essay({ d: 2, fr: "Tâche 3 : rédige la conclusion.", en: "Task 3: write the conclusion.", rubric: philoRubric("Réponse nette au problème", "Clear answer to the problem", 2, "Ouverture pertinente", "Relevant opening", 1),
          sFr: ["Le travail n'est libérateur que s'il reste au service de l'homme.", "Ouverture : la place du loisir et de la technique dans une vie libre."], sEn: ["Work is liberating only if it remains at the service of man.", "Opening: the place of leisure and technology in a free life."] }),
      ]),
    ]),
    presentation("FL.PHILO.DISSERTATION"),
  ]),
  seq("PHILO", 3, 120, [
    part("Partie A – Évaluation des ressources (9 points)", "Part A – Assessment of resources (9 marks)", [
      B("FL.PHILO.EPISTEMOLOGIE", "Exercice 1 – Questions sur le texte (6 points)", "Exercise 1 – Questions on the text (6 marks)",
        "Texte (écrit pour ce sujet) : « Le chercheur qui observe mille cygnes blancs n'a pas encore le droit d'écrire que tous les cygnes sont blancs. L'expérience répétée rend une idée probable ; elle ne la rend jamais certaine. Ce qui fait la force de la science n'est donc pas d'accumuler des confirmations, mais d'oser soumettre ses hypothèses à des épreuves qui pourraient les détruire. Une théorie qui résiste à ces épreuves n'est pas vraie pour toujours : elle est seulement la meilleure dont nous disposons, en attendant mieux. »",
        "Text (written for this paper): “The researcher who observes a thousand white swans is not yet entitled to write that all swans are white. Repeated experience makes an idea probable; it never makes it certain. The strength of science is therefore not in piling up confirmations, but in daring to put its hypotheses to tests that could destroy them. A theory that survives such tests is not true forever: it is only the best we have, until something better comes.”", [
        mcq({ d: 1, points: 2, fr: "1° Le problème soulevé par l'exemple des cygnes est celui :", en: "1° The problem raised by the swan example is that of:", c: [t("de l'induction : passer de cas observés à une loi générale", "induction: moving from observed cases to a general law"), t("de la beauté des animaux", "the beauty of animals"), t("de la croyance religieuse", "religious belief"), t("de la mémoire", "memory")], ok: 0,
          sFr: ["Généraliser à partir de cas particuliers, même nombreux, ne garantit pas la vérité de la loi : c'est le problème de l'induction."], sEn: ["Generalising from particular cases, however many, does not guarantee the law's truth: the problem of induction."] }),
        mcq({ d: 2, points: 2, fr: "2° La conception de la science défendue rappelle :", en: "2° The view of science defended recalls:", c: [t("le critère de réfutabilité de Karl Popper", "Karl Popper's falsifiability criterion"), t("le dogmatisme", "dogmatism"), t("le scepticisme absolu", "absolute scepticism"), t("la révélation", "revelation")], ok: 0,
          sFr: ["Soumettre une hypothèse à des tests qui pourraient la réfuter : c'est la réfutabilité selon Popper."], sEn: ["Exposing a hypothesis to tests that could refute it: Popper's falsifiability."] }),
        tf({ d: 1, points: 2, fr: "3° Selon le texte, une théorie qui a résisté aux épreuves est vraie définitivement.", en: "3° According to the text, a theory that has survived tests is definitively true.", ok: false,
          sFr: ["Le texte dit le contraire : elle est « la meilleure dont nous disposons, en attendant mieux ». Faux."], sEn: ["The text says the opposite: it is “the best we have, until something better comes”. False."] }),
      ]),
      B("FL.PHILO.NOTIONS", "Exercice 2 – Définitions des notions (3 points)", "Exercise 2 – Defining notions (3 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La vérité, au sens classique, est :", en: "1° Truth, in the classical sense, is:", c: [t("l'accord de la pensée avec la réalité", "the agreement of thought with reality"), t("l'opinion de la majorité", "the majority opinion"), t("ce qui est utile", "what is useful"), t("une émotion forte", "a strong emotion")], ok: 0,
          sFr: ["Définition par la correspondance : adaequatio rei et intellectus."], sEn: ["Correspondence definition: adaequatio rei et intellectus."] }),
        mcq({ d: 1, points: 1, fr: "2° Une expérimentation scientifique est :", en: "2° A scientific experiment is:", c: [t("une observation provoquée et contrôlée pour tester une hypothèse", "a provoked, controlled observation to test a hypothesis"), t("une simple impression vécue", "a mere lived impression"), t("un récit traditionnel", "a traditional tale"), t("un raisonnement sans faits", "reasoning without facts")], ok: 0,
          sFr: ["Le savant crée les conditions d'un phénomène pour vérifier une hypothèse (démarche OHERIC)."], sEn: ["The scientist creates the conditions of a phenomenon to check a hypothesis."] }),
        mcq({ d: 1, points: 1, fr: "3° Le langage est :", en: "3° Language is:", c: [t("un système de signes permettant d'exprimer et de communiquer la pensée", "a system of signs for expressing and communicating thought"), t("un simple cri animal", "a mere animal cry"), t("une technique agricole", "a farming technique"), t("une passion", "a passion")], ok: 0,
          sFr: ["Le langage humain articule des signes conventionnels pour exprimer et transmettre des idées."], sEn: ["Human language combines conventional signs to express and pass on ideas."] }),
      ]),
    ]),
    part("Partie B – Dissertation en tâches (9 points)", "Part B – Essay in tasks (9 marks)", [
      B("FL.PHILO.DISSERTATION", "Sujet : « L'expérience suffit-elle à fonder la vérité scientifique ? » (9 points)", "Topic: “Is experience enough to ground scientific truth?” (9 marks)", "Rédige la dissertation en trois tâches.", "Write the essay in three tasks.", [
        essay({ d: 2, fr: "Tâche 1 : rédige l'introduction.", en: "Task 1: write the introduction.", rubric: philoRubric("Problème clairement posé", "Problem clearly stated", 2, "Annonce du plan", "Plan announced", 1),
          sFr: ["Amorce : les sciences se disent « expérimentales ». Problème : les faits suffisent-ils, ou la raison doit-elle construire hypothèses et théories ?", "Plan : 1) l'expérience comme juge ; 2) ses limites ; 3) la vérité scientifique comme dialogue entre raison et expérience."],
          sEn: ["Lead-in: sciences call themselves “experimental”. Problem: are facts enough, or must reason build hypotheses and theories?", "Plan: 1) experience as judge; 2) its limits; 3) scientific truth as a dialogue between reason and experience."] }),
        essay({ d: 3, fr: "Tâche 2 : rédige le développement argumenté.", en: "Task 2: write the argued body.", rubric: philoRubric("Arguments pertinents et références", "Relevant arguments and references", 2, "Exemples et progression", "Examples and progression", 1),
          sFr: ["Thèse : l'empirisme (Bacon, Hume) ; l'expérience vérifie et départage les hypothèses.", "Antithèse : le fait est construit par la théorie (Bachelard) et l'induction n'est jamais certaine (Popper) ; dépassement : rationalisme appliqué, la vérité scientifique est provisoire et rectifiable."],
          sEn: ["Thesis: empiricism (Bacon, Hume); experience checks and decides between hypotheses.", "Antithesis: facts are built by theory (Bachelard) and induction is never certain (Popper); synthesis: applied rationalism, scientific truth is provisional and correctable."] }),
        essay({ d: 2, fr: "Tâche 3 : rédige la conclusion.", en: "Task 3: write the conclusion.", rubric: philoRubric("Réponse nette au problème", "Clear answer to the problem", 2, "Ouverture pertinente", "Relevant opening", 1),
          sFr: ["L'expérience est nécessaire mais pas suffisante : la vérité scientifique naît de la rencontre entre raison et faits.", "Ouverture : la responsabilité du savant face aux usages de la science."], sEn: ["Experience is necessary but not sufficient: scientific truth comes from reason meeting facts.", "Opening: the scientist's responsibility for the uses of science."] }),
      ]),
    ]),
    presentation("FL.PHILO.DISSERTATION"),
  ]),
];

// ─── Probatoire A ───────────────────────────────────────────────────────────────────────────────────────────────
const TEXT_FR_PROBA_FR = "« Chaque samedi, Ma'a Ngo quitte son village pour vendre ses légumes au marché de la ville. Elle part avant l'aube, son panier sur la tête, et revient le soir, les jambes lourdes mais le cœur léger. Ses enfants, eux, ne reviennent plus. Partis étudier, ils ont trouvé en ville un travail, des amis, une autre manière de vivre. Lorsqu'ils téléphonent, ils promettent de venir pour les fêtes. Ma'a Ngo sourit, puis regarde ses champs qui attendent des bras. Qui cultivera demain la terre que ses parents lui ont confiée ? »";
const TEXT_FR_PROBA_EN = "“Every Saturday, Ma'a Ngo leaves her village to sell her vegetables at the town market. She sets off before dawn, her basket on her head, and comes back in the evening, legs heavy but heart light. Her children no longer come back. Having left to study, they found work in town, friends, another way of living. When they phone, they promise to come for the holidays. Ma'a Ngo smiles, then looks at her fields waiting for hands. Who will farm tomorrow the land her parents entrusted to her?”";

const PROBA_A: PaperSeed[] = [
  model("PROBATOIRE_A", "MATH", 120, [
    partA(13, [
      B("MATH.SUITES1", "Exercice 1 – Suites (4 points)", "Exercise 1 – Sequences (4 marks)", "(uₙ) est une suite arithmétique de premier terme u₀ = 3 et de raison 4.", "(uₙ) is an arithmetic sequence with u₀ = 3 and common difference 4.", [
        num({ d: 1, points: 2, fr: "1° Calcule u₁₀.", en: "1° Calculate u₁₀.", ans: 43,
          sFr: ["uₙ = u₀ + 4n.", "u₁₀ = 3 + 40 = 43."], sEn: ["uₙ = u₀ + 4n.", "u₁₀ = 3 + 40 = 43."] }),
        num({ d: 2, points: 2, fr: "2° Calcule u₀ + u₁ + … + u₉.", en: "2° Calculate u₀ + u₁ + … + u₉.", ans: 210,
          sFr: ["u₉ = 3 + 36 = 39 ; il y a 10 termes.", "S = 10 × (3 + 39) / 2 = 210."], sEn: ["u₉ = 3 + 36 = 39; there are 10 terms.", "S = 10 × (3 + 39) / 2 = 210."] }),
      ]),
      B("MATH.STATS", "Exercice 2 – Statistiques (5 points)", "Exercise 2 – Statistics (5 marks)", "Âges des 25 membres d'un club de lecture : 15 ans (4), 16 ans (7), 17 ans (8), 18 ans (6). Le diagramme en bâtons ci-dessous représente cette série.", "Ages of the 25 members of a reading club: 15 (4), 16 (7), 17 (8), 18 (6). The bar chart below shows this data.", [
        num({ d: 2, points: 2, fr: "1° Calcule l'âge moyen.", en: "1° Calculate the mean age.", ans: 16.64,
          sFr: ["Somme : 60 + 112 + 136 + 108 = 416.", "Moyenne : 416 / 25 = 16,64 ans."], sEn: ["Sum: 60 + 112 + 136 + 108 = 416.", "Mean: 416 / 25 = 16.64 years."] }),
        mcq({ d: 1, points: 1, fr: "2° Le mode est :", en: "2° The mode is:", c: ["17", "16", "18", "15"], ok: 0,
          sFr: ["L'effectif le plus grand (8) correspond à 17 ans."], sEn: ["The largest frequency (8) is for age 17."] }),
        num({ d: 2, points: 2, fr: "3° Donne la médiane.", en: "3° Give the median.", ans: 17,
          sFr: ["25 valeurs : la médiane est la 13e. Effectifs cumulés : 4, 11, 19.", "La 13e valeur est 17."], sEn: ["25 values: the median is the 13th. Cumulative: 4, 11, 19.", "The 13th value is 17."] }),
      ], { svg: FIG_AGES, altFr: "Diagramme en bâtons : âge 15 ans, effectif 4 ; 16 ans, 7 ; 17 ans, 8 ; 18 ans, 6.", altEn: "Bar chart: age 15, 4 members; 16, 7; 17, 8; 18, 6." }),
      B("FM.A_FONCTIONS", "Exercice 3 – Fonction du second degré (4 points)", "Exercise 3 – Quadratic function (4 marks)", "On considère f(x) = x² − 6x + 5.", "Consider f(x) = x² − 6x + 5.", [
        num({ d: 1, points: 1, fr: "1° Calcule f(0).", en: "1° Calculate f(0).", ans: 5,
          sFr: ["f(0) = 5."], sEn: ["f(0) = 5."] }),
        mcq({ d: 1, points: 2, fr: "2° Les solutions de f(x) = 0 sont :", en: "2° The solutions of f(x) = 0 are:", c: ["1 et 5", "−1 et −5", "2 et 3", "1 et 6"], ok: 0,
          sFr: ["f(x) = (x − 1)(x − 5).", "x = 1 ou x = 5."], sEn: ["f(x) = (x − 1)(x − 5).", "x = 1 or x = 5."] }),
        num({ d: 2, points: 1, fr: "3° Donne la valeur minimale de f.", en: "3° Give the minimum value of f.", ans: -4,
          sFr: ["Le sommet est en x = 3.", "f(3) = 9 − 18 + 5 = −4."], sEn: ["The vertex is at x = 3.", "f(3) = 9 − 18 + 5 = −4."] }),
      ]),
    ]),
    partB(7, [
      B("FM.A_POURCENT", "Situation – La vendeuse de pagnes (7 points)", "Situation – The cloth seller (7 marks)",
        "Au marché central de Douala, une commerçante vend un pagne 6 000 FCFA. Elle augmente le prix de 10 %, puis accorde une remise de 20 % pendant les soldes. Elle gagne 800 FCFA de bénéfice par pagne.",
        "At Douala central market, a trader sells a wrapper for 6,000 FCFA. She raises the price by 10%, then gives a 20% discount during the sales. She makes 800 FCFA profit per wrapper.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : calcule le prix d'un pagne pendant les soldes, en FCFA.", en: "Task 1: calculate the price of a wrapper during the sales, in FCFA.", ans: 5280,
          sFr: ["Après hausse : 6 000 × 1,10 = 6 600.", "Après remise : 6 600 × 0,80 = 5 280 FCFA."], sEn: ["After the rise: 6,000 × 1.10 = 6,600.", "After the discount: 6,600 × 0.80 = 5,280 FCFA."] }),
        num({ d: 1, points: 4, fr: "Tâche 2 : combien de pagnes doit-elle vendre pour réaliser 120 000 FCFA de bénéfice ?", en: "Task 2: how many wrappers must she sell to make 120,000 FCFA profit?", ans: 150,
          sFr: ["Nombre = 120 000 / 800.", "= 150 pagnes."], sEn: ["Number = 120,000 / 800.", "= 150 wrappers."] }),
      ]),
    ]),
  ]),
  model("PROBATOIRE_A", "FR", 120, [
    part("Étude de texte (20 points)", "Text study (20 marks)", [
      B("FL.FR.COMMUNICATION", "Rubrique 1 – Compréhension (5 points)", "Section 1 – Comprehension (5 marks)", `Texte (écrit pour ce sujet) : ${TEXT_FR_PROBA_FR}`, `Text (written for this paper): ${TEXT_FR_PROBA_EN}`, [
        mcq({ d: 1, points: 2, fr: "1° Le thème principal du texte est :", en: "1° The main theme of the text is:", c: [t("l'exode rural et l'avenir de la terre", "the rural exodus and the future of the land"), t("le commerce international", "international trade"), t("les fêtes de fin d'année", "end-of-year holidays"), t("les études à l'étranger", "studying abroad")], ok: 0,
          sFr: ["Les enfants partis en ville ne reviennent plus ; la question finale porte sur qui cultivera la terre."], sEn: ["The children who left for town do not return; the final question is who will farm the land."] }),
        tf({ d: 1, points: 1, fr: "2° Ma'a Ngo vend ses légumes au marché de son village.", en: "2° Ma'a Ngo sells her vegetables at her village market.", ok: false,
          sFr: ["Elle quitte son village pour vendre « au marché de la ville » : faux."], sEn: ["She leaves her village to sell “at the town market”: false."] }),
        mcq({ d: 2, points: 2, fr: "3° L'expression « les jambes lourdes mais le cœur léger » oppose :", en: "3° The phrase “legs heavy but heart light” contrasts:", c: [t("la fatigue physique et la satisfaction morale", "physical tiredness and inner satisfaction"), t("la richesse et la pauvreté", "wealth and poverty"), t("la ville et le village", "town and village"), t("le passé et le présent", "past and present")], ok: 0,
          sFr: ["« Lourdes » renvoie à l'épuisement du corps, « léger » au contentement de la journée accomplie."], sEn: ["“Heavy” refers to bodily exhaustion, “light” to contentment with the day's work."] }),
      ]),
      B("FR.LANGUE", "Rubrique 2 – Vocabulaire (5 points)", "Section 2 – Vocabulary (5 marks)", "Les mots étudiés sont tirés du texte sur Ma'a Ngo.", "The words studied come from the text about Ma'a Ngo.", [
        mcq({ d: 1, points: 2, fr: "1° Dans « elle part avant l'aube », le mot « aube » signifie :", en: "1° In “she sets off before l'aube”, the word “aube” means:", c: [t("le moment où le jour se lève", "the moment day breaks"), t("le coucher du soleil", "sunset"), t("midi", "noon"), t("la nuit profonde", "the dead of night")], ok: 0,
          sFr: ["L'aube est la première lueur du jour, avant le lever du soleil."], sEn: ["Dawn (“aube”) is the first light of day, before sunrise."] }),
        mcq({ d: 1, points: 1, fr: "2° Un antonyme de « confiée » dans « la terre que ses parents lui ont confiée » est :", en: "2° An antonym of “confiée” (entrusted) in “the land her parents entrusted to her” is:", c: [t("retirée", "taken back"), t("donnée", "given"), t("léguée", "bequeathed"), t("remise", "handed over")], ok: 0,
          sFr: ["Confier, c'est remettre à quelqu'un ; le contraire est retirer."], sEn: ["To entrust is to hand over to someone; the opposite is to take back."] }),
        mcq({ d: 2, points: 2, fr: "3° Le mot « exode », qui désigne le départ massif des campagnes vers les villes, appartient au même champ lexical que :", en: "3° The word “exode” (mass departure from countryside to towns) belongs to the same lexical field as:", c: [t("migration", "migration"), t("récolte", "harvest"), t("fête", "celebration"), t("panier", "basket")], ok: 0,
          sFr: ["Exode et migration désignent tous deux des déplacements de population."], sEn: ["Exodus and migration both refer to population movements."] }),
      ]),
      B("FL.FR.MORPHOSYNTAXE", "Rubrique 3 – Grammaire (5 points)", "Section 3 – Grammar (5 marks)", "Les phrases étudiées sont tirées du texte sur Ma'a Ngo.", "The sentences studied come from the text about Ma'a Ngo.", [
        mcq({ d: 2, points: 2, fr: "1° Dans « Chaque samedi, Ma'a Ngo quitte son village », le présent a une valeur :", en: "1° In “Chaque samedi, Ma'a Ngo quitte son village”, the present tense expresses:", c: [t("d'habitude (itérative)", "habit (repeated action)"), t("de vérité générale", "general truth"), t("de futur proche", "near future"), t("de narration historique", "historical narration")], ok: 0,
          sFr: ["« Chaque samedi » indique une action répétée : présent d'habitude."], sEn: ["“Every Saturday” marks a repeated action: present of habit."] }),
        mcq({ d: 2, points: 2, fr: "2° Dans « Partis étudier, ils ont trouvé en ville un travail », « partis étudier » est :", en: "2° In “Partis étudier, ils ont trouvé en ville un travail”, “partis étudier” is:", c: [t("une apposition au sujet « ils »", "an appositive to the subject “ils”"), t("le complément d'objet direct", "the direct object"), t("le verbe principal", "the main verb"), t("un complément de lieu", "an adverbial of place")], ok: 0,
          sFr: ["Le groupe participial, détaché par une virgule, se rapporte au sujet « ils » : c'est une apposition."], sEn: ["The participial phrase, set off by a comma, refers to the subject “ils”: an appositive."] }),
        tf({ d: 1, points: 1, fr: "3° « Qui cultivera demain la terre… ? » est une phrase interrogative.", en: "3° “Qui cultivera demain la terre… ?” is an interrogative sentence.", ok: true,
          sFr: ["Pronom interrogatif « qui » et point d'interrogation : vrai."], sEn: ["Interrogative pronoun “qui” and question mark: true."] }),
      ]),
      B("FL.FR.STYLISTIQUE", "Rubrique 4 – Stylistique et expression (5 points)", "Section 4 – Style and expression (5 marks)", "Les passages étudiés sont tirés du texte sur Ma'a Ngo.", "The passages studied come from the text about Ma'a Ngo.", [
        mcq({ d: 2, points: 1, fr: "1° « Ses champs qui attendent des bras » contient :", en: "1° “Her fields waiting for hands” contains:", c: [t("une personnification et une métonymie", "a personification and a metonymy"), t("une comparaison", "a simile"), t("une hyperbole", "a hyperbole"), t("une antithèse seulement", "an antithesis only")], ok: 0,
          sFr: ["Les champs « attendent » comme des personnes (personnification) ; « des bras » désigne les travailleurs (métonymie)."], sEn: ["The fields “wait” like people (personification); “hands” stands for workers (metonymy)."] }),
        mcq({ d: 1, points: 1, fr: "2° La question finale du texte est :", en: "2° The final question of the text is:", c: [t("une question rhétorique qui invite à réfléchir", "a rhetorical question inviting reflection"), t("une demande d'information précise", "a request for specific information"), t("un ordre", "an order"), t("une exclamation", "an exclamation")], ok: 0,
          sFr: ["Elle n'attend pas de réponse immédiate : elle souligne l'inquiétude et pousse le lecteur à réfléchir."], sEn: ["It expects no immediate answer: it stresses the worry and makes the reader think."] }),
        essay({ d: 2, fr: "3° En un paragraphe argumenté de 8 à 10 lignes, dis si les jeunes diplômés devraient retourner travailler à la campagne.", en: "3° In an argued paragraph of 8 to 10 lines, say whether young graduates should go back to work in the countryside.",
          rubric: [["these", "Idée directrice claire", "Clear main idea", 1], ["args", "Arguments et exemples", "Arguments and examples", 1], ["langue", "Correction de la langue", "Correct language", 1]],
          sFr: ["Énoncer une position nette (par exemple : oui, à condition d'être accompagnés).", "L'appuyer sur deux arguments et un exemple (agriculture moderne, emplois ruraux, infrastructures manquantes) et conclure."],
          sEn: ["State a clear position (e.g. yes, provided they are supported).", "Support it with two arguments and an example (modern farming, rural jobs, missing infrastructure) and conclude."] }),
      ]),
    ]),
  ]),
  model("PROBATOIRE_A", "LIT", 240, [
    part("Sujet I – Contraction de texte et discussion (20 points)", "Topic I – Summary and discussion (20 marks)", [
      B("FL.LIT.CONTRACTION", "Compréhension et contraction (8 points)", "Comprehension and summary (8 marks)",
        "Texte (écrit pour ce sujet, environ 230 mots) : « On répète que les jeunes ne lisent plus. Il faudrait d'abord se demander ce qu'on leur donne à lire. Dans bien des familles, le seul livre de la maison est le manuel scolaire, que l'on referme avec soulagement à la fin de l'année. La lecture devient alors une corvée liée aux examens, et non un plaisir. Pourtant, les mêmes jeunes passent des heures sur leur téléphone à lire des messages, des articles, des histoires publiées en épisodes. Ils lisent donc, mais autrement : vite, par fragments, souvent sans recul. Le danger n'est pas qu'ils abandonnent l'écrit ; c'est qu'ils perdent l'habitude de suivre une pensée longue, de s'attarder sur une phrase, de vivre dans un personnage. Or c'est précisément ce que donne le roman : le temps de comprendre un autre que soi. Pour réconcilier les jeunes avec le livre, il ne suffit pas de les blâmer. Il faut des bibliothèques ouvertes dans les quartiers, des livres d'auteurs qui parlent de leur monde, des enseignants qui lisent à voix haute et des parents qui montrent l'exemple. La lecture se transmet comme un goût, non comme une obligation. »",
        "Text (written for this paper, about 230 words): “It is often said that young people no longer read. We should first ask what we give them to read. In many families, the only book at home is the school textbook, closed with relief at the end of the year. Reading then becomes a chore tied to exams, not a pleasure. Yet the same young people spend hours on their phones reading messages, articles, stories published in episodes. So they do read, but differently: fast, in fragments, often without stepping back. The danger is not that they give up the written word; it is that they lose the habit of following a long thought, lingering on a sentence, living inside a character. And that is exactly what the novel offers: time to understand someone other than oneself. To reconcile young people with books, blaming them is not enough. We need libraries open in neighbourhoods, books by authors who speak of their world, teachers who read aloud and parents who set an example. Reading is passed on like a taste, not like a duty.”", [
        mcq({ d: 1, points: 1, fr: "1° Selon l'auteur, les jeunes :", en: "1° According to the author, young people:", c: [t("lisent encore, mais autrement", "still read, but differently"), t("ne lisent plus du tout", "no longer read at all"), t("lisent surtout des romans", "read mainly novels"), t("détestent les téléphones", "hate phones")], ok: 0,
          sFr: ["« Ils lisent donc, mais autrement : vite, par fragments »."], sEn: ["“So they do read, but differently: fast, in fragments”."] }),
        mcq({ d: 2, points: 1, fr: "2° La solution proposée par l'auteur repose surtout sur :", en: "2° The author's proposed solution rests mainly on:", c: [t("la transmission du goût de lire par l'exemple et l'accès aux livres", "passing on the taste for reading through example and access to books"), t("la sanction des élèves", "punishing pupils"), t("l'interdiction des téléphones", "banning phones"), t("la suppression des examens", "abolishing exams")], ok: 0,
          sFr: ["Bibliothèques, auteurs proches, lecture à voix haute, exemple des parents : « la lecture se transmet comme un goût »."], sEn: ["Libraries, relatable authors, reading aloud, parents' example: “reading is passed on like a taste”."] }),
        essay({ d: 2, fr: "3° Résume ce texte au quart de sa longueur (environ 60 mots, à 10 % près), en respectant l'ordre des idées et le système d'énonciation.", en: "3° Summarise the text to a quarter of its length (about 60 words, ±10%), keeping the order of ideas and the point of view.",
          rubric: [["idees", "Fidélité aux idées essentielles et à leur ordre", "Faithful to the key ideas and their order", 3], ["reform", "Reformulation personnelle, sans citation", "Own wording, no quotations", 2], ["nombre", "Respect du nombre de mots et correction de la langue", "Word count and correct language", 1]],
          sFr: ["Idées à garder : on accuse les jeunes de ne plus lire, mais l'école fait de la lecture une corvée ; ils lisent sur écran, vite et par fragments.", "Le vrai danger est la perte de la lecture longue que permet le roman ; il faut des bibliothèques, des auteurs proches et l'exemple des adultes, car le goût de lire se transmet."],
          sEn: ["Ideas to keep: young people are blamed for not reading, but school makes reading a chore; they read on screens, fast and in fragments.", "The real danger is losing the long reading the novel allows; libraries, relatable authors and adults' example are needed, because the taste for reading is passed on."] }),
      ]),
      B("FL.LIT.DISCUSSION", "Discussion (12 points)", "Discussion (12 marks)", "", "", [
        essay({ d: 3, fr: "L'auteur affirme : « La lecture se transmet comme un goût, non comme une obligation. » Dans un développement argumenté et illustré d'exemples précis (œuvres lues, expériences), discute cette affirmation.",
          en: "The author states: “Reading is passed on like a taste, not like a duty.” In an argued essay illustrated with precise examples (works read, experiences), discuss this statement.",
          rubric: [["intro", "Introduction : sujet amené, posé, plan annoncé", "Introduction: lead-in, topic stated, plan announced", 2], ["args", "Arguments pertinents et nuancés", "Relevant, nuanced arguments", 4], ["ex", "Exemples littéraires précis", "Precise literary examples", 3], ["concl", "Conclusion et correction de la langue", "Conclusion and correct language", 3]],
          sFr: ["Thèse : le plaisir, l'exemple familial et l'identification aux personnages (romans africains proches du vécu) créent des lecteurs durables.", "Antithèse : l'obligation scolaire fait découvrir des œuvres qu'on n'aurait pas choisies et forme à la lecture exigeante ; synthèse : l'obligation bien accompagnée peut faire naître le goût."],
          sEn: ["Thesis: pleasure, family example and identification with characters (African novels close to readers' lives) create lasting readers.", "Antithesis: school obligation introduces works one would not have chosen and trains demanding reading; synthesis: a well-guided obligation can give rise to the taste."] }),
      ]),
    ]),
  ]),
  model("PROBATOIRE_A", "PHILO", 120, [
    part("Partie A – Évaluation des ressources (9 points)", "Part A – Assessment of resources (9 marks)", [
      B("FL.PHILO.AFRIQUE", "Exercice 1 – Questions sur le texte (6 points)", "Exercise 1 – Questions on the text (6 marks)",
        "Texte (écrit pour ce sujet) : « Nos anciens n'ont pas écrit de traités, mais ils ont pensé. Leurs proverbes, leurs contes et leurs palabres contiennent une réflexion sur la justice, la mort et la place de l'homme dans la communauté. Faut-il pour autant appeler philosophie toute sagesse transmise ? La philosophie commence lorsque l'on interroge ce qui a été reçu, lorsque l'on demande pourquoi la coutume dit vrai. Respecter la tradition n'interdit pas de la soumettre à la raison ; c'est même la seule manière de la garder vivante. »",
        "Text (written for this paper): “Our elders wrote no treatises, but they thought. Their proverbs, tales and palavers contain reflection on justice, death and man's place in the community. Must we therefore call every inherited wisdom philosophy? Philosophy begins when one questions what has been received, when one asks why custom is right. Respecting tradition does not forbid submitting it to reason; it is even the only way to keep it alive.”", [
        mcq({ d: 1, points: 2, fr: "1° Pour l'auteur, la philosophie commence quand :", en: "1° For the author, philosophy begins when:", c: [t("on interroge rationnellement ce qu'on a reçu", "one rationally questions what one has received"), t("on récite les proverbes", "one recites proverbs"), t("on rejette toute tradition", "one rejects all tradition"), t("on écrit un livre", "one writes a book")], ok: 0,
          sFr: ["« La philosophie commence lorsque l'on interroge ce qui a été reçu »."], sEn: ["“Philosophy begins when one questions what has been received”."] }),
        mcq({ d: 2, points: 2, fr: "2° Le texte participe au débat sur :", en: "2° The text takes part in the debate on:", c: [t("l'existence d'une philosophie africaine", "the existence of an African philosophy"), t("la colonisation", "colonisation"), t("la religion révélée", "revealed religion"), t("le progrès technique", "technical progress")], ok: 0,
          sFr: ["Distinguer sagesse traditionnelle et philosophie critique rappelle la critique de l'ethnophilosophie (Hountondji, Towa)."], sEn: ["Distinguishing traditional wisdom from critical philosophy recalls the critique of ethnophilosophy (Hountondji, Towa)."] }),
        tf({ d: 1, points: 2, fr: "3° Selon l'auteur, soumettre la tradition à la raison la détruit nécessairement.", en: "3° According to the author, submitting tradition to reason necessarily destroys it.", ok: false,
          sFr: ["Il affirme le contraire : c'est « la seule manière de la garder vivante ». Faux."], sEn: ["He says the opposite: it is “the only way to keep it alive”. False."] }),
      ]),
      B("FL.PHILO.NOTIONS", "Exercice 2 – Définitions des notions (3 points)", "Exercise 2 – Defining notions (3 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La tradition est :", en: "1° Tradition is:", c: [t("l'ensemble des savoirs, valeurs et pratiques transmis de génération en génération", "the body of knowledge, values and practices handed down the generations"), t("une invention récente", "a recent invention"), t("une loi scientifique", "a scientific law"), t("l'opinion d'un individu", "one person's opinion")], ok: 0,
          sFr: ["Du latin tradere, transmettre."], sEn: ["From Latin tradere, to hand down."] }),
        mcq({ d: 1, points: 1, fr: "2° L'ethnophilosophie désigne :", en: "2° Ethnophilosophy means:", c: [t("la présentation de la vision du monde collective d'un peuple comme sa philosophie", "presenting a people's collective worldview as its philosophy"), t("la philosophie des sciences", "the philosophy of science"), t("une méthode de dissertation", "an essay method"), t("la logique formelle", "formal logic")], ok: 0,
          sFr: ["Le terme vise des travaux comme celui de Tempels ; Hountondji en a fait la critique."], sEn: ["The term targets works such as Tempels'; Hountondji criticised it."] }),
        mcq({ d: 1, points: 1, fr: "3° La raison est :", en: "3° Reason is:", c: [t("la faculté de juger, de démontrer et de distinguer le vrai du faux", "the faculty of judging, demonstrating and telling true from false"), t("une émotion collective", "a collective emotion"), t("une coutume", "a custom"), t("une croyance religieuse", "a religious belief")], ok: 0,
          sFr: ["Faculté de penser de manière ordonnée et critique."], sEn: ["The faculty of orderly, critical thought."] }),
      ]),
    ]),
    part("Partie B – Agir compétent (9 points)", "Part B – Competent action (9 marks)", [
      B("FL.PHILO.AGIR_COMPETENT", "Situation – Le rite contesté (9 points)", "Situation – The disputed rite (9 marks)",
        "Dans un village du Centre, un rite impose aux veuves de rester enfermées plusieurs mois et de céder les biens du mari à la famille de celui-ci. La fille d'une veuve, élève de 1ère, refuse ce rite « au nom des droits humains » ; les anciens l'accusent de mépriser la tradition.",
        "In a village in the Centre Region, a rite requires widows to stay confined for several months and give up the husband's property to his family. A widow's daughter, a 1ère pupil, rejects the rite “in the name of human rights”; the elders accuse her of despising tradition.", [
        essay({ d: 2, fr: "Tâche 1 : identifie le problème philosophique posé par cette situation.", en: "Task 1: identify the philosophical problem raised by this situation.", rubric: grid(1, 1, 1),
          sFr: ["Le conflit oppose le respect de la tradition aux exigences de la raison et des droits de la personne.", "Problème : une coutume est-elle juste du seul fait qu'elle est ancienne ?"], sEn: ["The conflict sets respect for tradition against the demands of reason and personal rights.", "Problem: is a custom just merely because it is old?"] }),
        essay({ d: 3, fr: "Tâche 2 : en t'appuyant sur des arguments philosophiques, montre comment concilier tradition et dignité humaine.", en: "Task 2: drawing on philosophical arguments, show how tradition and human dignity can be reconciled.", rubric: grid(1, 2, 1),
          sFr: ["Garder de la tradition ce qui fonde la solidarité et le respect des morts (deuil, entraide).", "Rejeter, par la raison et le droit, ce qui porte atteinte à la dignité et à l'égalité (spoliation, enfermement) ; une tradition vivante se réforme (Towa, Eboussi Boulaga)."],
          sEn: ["Keep from tradition what grounds solidarity and respect for the dead (mourning, mutual help).", "Reject, through reason and law, what harms dignity and equality (dispossession, confinement); a living tradition reforms itself (Towa, Eboussi Boulaga)."] }),
        essay({ d: 2, fr: "Tâche 3 : propose une démarche concrète et respectueuse pour faire évoluer ce rite.", en: "Task 3: propose a concrete, respectful approach to change this rite.", rubric: grid(1, 1, 0),
          sFr: ["Dialogue avec les anciens et le chef, appui des associations et des autorités.", "Rappel de la loi sur les successions et sensibilisation de la communauté."], sEn: ["Dialogue with the elders and the chief, support from associations and authorities.", "Reminder of inheritance law and awareness-raising in the community."] }),
      ]),
    ]),
    presentation("FL.PHILO.AGIR_COMPETENT"),
  ]),
];

// ─── BAC A ──────────────────────────────────────────────────────────────────────────────────────────────────────
const BAC_A: PaperSeed[] = [
  model("BAC_A", "PHILO", 240, [
    part("Partie A – Évaluation des ressources (9 points)", "Part A – Assessment of resources (9 marks)", [
      B("PF.PHILO.JUSTICE", "Exercice 1 – Questions sur le texte (6 points)", "Exercise 1 – Questions on the text (6 marks)",
        "Texte (écrit pour ce sujet) : « On accuse souvent l'État d'être l'ennemi de la liberté, parce qu'il commande, taxe et punit. Mais que serait la liberté sans lui ? Le plus fort imposerait sa loi au plus faible, et chacun vivrait dans la peur. La loi commune, en limitant ma liberté, protège aussi celle des autres et la mienne contre eux. L'État devient pourtant oppressif lorsqu'il sert un clan plutôt que tous, lorsque la loi n'est plus faite par les citoyens ni appliquée également à chacun. La question n'est donc pas : faut-il l'État ? mais : quel État rend les hommes libres ? »",
        "Text (written for this paper): “The State is often accused of being the enemy of freedom, because it commands, taxes and punishes. But what would freedom be without it? The strongest would impose his law on the weakest, and everyone would live in fear. Common law, by limiting my freedom, also protects that of others and mine against them. The State nevertheless becomes oppressive when it serves a clan rather than all, when law is no longer made by citizens nor applied equally to each. The question is therefore not: do we need the State? but: what kind of State makes people free?”", [
        mcq({ d: 1, points: 2, fr: "1° La thèse du texte est :", en: "1° The thesis of the text is:", c: [t("l'État, s'il est juste, est la condition de la liberté", "the State, if just, is the condition of freedom"), t("l'État est toujours l'ennemi de la liberté", "the State is always the enemy of freedom"), t("la liberté consiste à faire tout ce que l'on veut", "freedom means doing whatever one wants"), t("le plus fort doit gouverner", "the strongest should rule")], ok: 0,
          sFr: ["Sans État, la loi du plus fort règne ; l'État protège la liberté, à condition de servir tous également."], sEn: ["Without the State, might is right; the State protects freedom, provided it serves all equally."] }),
        mcq({ d: 2, points: 2, fr: "2° L'argument « le plus fort imposerait sa loi au plus faible » renvoie à :", en: "2° The argument “the strongest would impose his law on the weakest” refers to:", c: [t("l'état de nature décrit par les théoriciens du contrat social", "the state of nature described by social-contract theorists"), t("la démocratie directe", "direct democracy"), t("la théocratie", "theocracy"), t("l'anarchie heureuse", "happy anarchy")], ok: 0,
          sFr: ["Hobbes décrit un état de nature de peur et de violence que le contrat social fait cesser."], sEn: ["Hobbes describes a state of nature of fear and violence that the social contract ends."] }),
        tf({ d: 1, points: 2, fr: "3° Selon l'auteur, un État devient oppressif quand la loi n'est plus appliquée également à tous.", en: "3° According to the author, a State becomes oppressive when law is no longer applied equally to all.", ok: true,
          sFr: ["C'est la condition énoncée dans l'avant-dernière phrase : vrai."], sEn: ["That is the condition stated in the second-last sentence: true."] }),
      ]),
      B("PHILO.METHODE", "Exercice 2 – Définitions des notions (3 points)", "Exercise 2 – Defining notions (3 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'État est :", en: "1° The State is:", c: [t("l'institution qui exerce l'autorité souveraine sur un territoire et sa population", "the institution exercising sovereign authority over a territory and its people"), t("le gouvernement d'un seul homme", "rule by one man"), t("une famille élargie", "an extended family"), t("une entreprise privée", "a private company")], ok: 0,
          sFr: ["Pouvoir politique institutionnalisé, souverain, sur un territoire et une population."], sEn: ["Institutionalised, sovereign political power over a territory and a population."] }),
        mcq({ d: 1, points: 1, fr: "2° La liberté politique est :", en: "2° Political freedom is:", c: [t("le pouvoir d'agir dans le cadre de lois que l'on a contribué à établir", "the power to act within laws one has helped make"), t("l'absence de toute règle", "the absence of any rule"), t("l'obéissance aveugle", "blind obedience"), t("la richesse", "wealth")], ok: 0,
          sFr: ["Rousseau : « l'obéissance à la loi qu'on s'est prescrite est liberté »."], sEn: ["Rousseau: “obedience to a law one has prescribed for oneself is freedom”."] }),
        mcq({ d: 1, points: 1, fr: "3° La justice, au sens moral, est :", en: "3° Justice, in the moral sense, is:", c: [t("le respect de l'égalité et du droit de chacun", "respect for equality and each person's rights"), t("la vengeance personnelle", "personal revenge"), t("la force du plus puissant", "the strength of the most powerful"), t("la coutume du village", "village custom")], ok: 0,
          sFr: ["Rendre à chacun ce qui lui est dû, dans l'égalité."], sEn: ["Giving each their due, in equality."] }),
      ]),
    ]),
    part("Partie B – Dissertation guidée (9 points)", "Part B – Guided essay (9 marks)", [
      B("FL.PHILO.DISSERTATION", "Sujet : « L'État est-il l'ennemi de la liberté ? » (9 points)", "Topic: “Is the State the enemy of freedom?” (9 marks)",
        "Rédige une dissertation complète en suivant les étapes guidées.", "Write a complete essay following the guided steps.", [
        essay({ d: 2, fr: "Tâche 1 : analyse les termes du sujet, formule la problématique et rédige l'introduction.", en: "Task 1: analyse the terms of the topic, state the problem and write the introduction.", rubric: philoRubric("Analyse des termes et problématique", "Analysis of terms and problem", 2, "Introduction complète", "Complete introduction", 1),
          sFr: ["Termes : « État » (pouvoir souverain), « ennemi » (ce qui menace, détruit), « liberté » (pouvoir d'agir selon sa volonté, dans le respect des lois).", "Problématique : l'État, qui contraint, est-il un obstacle à la liberté ou ce qui la rend possible ?"],
          sEn: ["Terms: “State” (sovereign power), “enemy” (what threatens, destroys), “freedom” (power to act by one's will, within the law).", "Problem: is the State, which constrains, an obstacle to freedom or what makes it possible?"] }),
        essay({ d: 3, fr: "Tâche 2 : rédige le développement en trois parties (thèse, antithèse, synthèse), avec références et exemples.", en: "Task 2: write the body in three parts (thesis, antithesis, synthesis), with references and examples.", rubric: philoRubric("Arguments et références", "Arguments and references", 2, "Exemples et transitions", "Examples and transitions", 1),
          sFr: ["Thèse : l'État limite la liberté par la contrainte et peut l'écraser (anarchistes, totalitarismes). Antithèse : sans État, la liberté est livrée à la force (Hobbes, Rousseau).", "Synthèse : l'État de droit et démocratique, où la loi est l'expression de la volonté générale, est la garantie de la liberté (Montesquieu, séparation des pouvoirs)."],
          sEn: ["Thesis: the State limits freedom by coercion and can crush it (anarchists, totalitarianism). Antithesis: without the State, freedom is left to force (Hobbes, Rousseau).", "Synthesis: the democratic rule-of-law State, where law expresses the general will, guarantees freedom (Montesquieu, separation of powers)."] }),
        essay({ d: 2, fr: "Tâche 3 : rédige la conclusion.", en: "Task 3: write the conclusion.", rubric: philoRubric("Réponse nuancée au problème", "Nuanced answer to the problem", 2, "Ouverture", "Opening", 1),
          sFr: ["L'État n'est l'ennemi de la liberté que lorsqu'il cesse d'être un État de droit.", "Ouverture : le rôle des citoyens et de la société civile dans la protection des libertés en Afrique."], sEn: ["The State is the enemy of freedom only when it ceases to be a rule-of-law State.", "Opening: the role of citizens and civil society in protecting freedoms in Africa."] }),
      ]),
    ]),
    presentation("FL.PHILO.DISSERTATION"),
  ]),
  model("BAC_A", "MATH", 120, [
    partA(15, [
      B("FM.STATS2", "Exercice 1 – Statistiques à deux variables (5 points)", "Exercise 1 – Two-variable statistics (5 marks)",
        "Ventes annuelles (en millions de FCFA) d'une librairie de Ngaoundéré : année xᵢ = 1, 2, 3, 4, 5 ; ventes yᵢ = 12, 15, 17, 20, 21. Le nuage de points est représenté ci-dessous.",
        "Annual sales (in millions of FCFA) of a bookshop in Ngaoundéré: year xᵢ = 1, 2, 3, 4, 5; sales yᵢ = 12, 15, 17, 20, 21. The scatter plot is shown below.", [
        num({ d: 1, points: 1, fr: "1° Calcule la moyenne ȳ des ventes.", en: "1° Calculate the mean ȳ of sales.", ans: 17,
          sFr: ["Somme : 12 + 15 + 17 + 20 + 21 = 85.", "ȳ = 85 / 5 = 17."], sEn: ["Sum: 12 + 15 + 17 + 20 + 21 = 85.", "ȳ = 85 / 5 = 17."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la covariance cov(x, y) (on a x̄ = 3).", en: "2° Calculate the covariance cov(x, y) (x̄ = 3).", ans: 4.6,
          sFr: ["Σxᵢyᵢ = 12 + 30 + 51 + 80 + 105 = 278.", "cov = 278/5 − 3 × 17 = 55,6 − 51 = 4,6."], sEn: ["Σxᵢyᵢ = 12 + 30 + 51 + 80 + 105 = 278.", "cov = 278/5 − 3 × 17 = 55.6 − 51 = 4.6."] }),
        num({ d: 2, points: 1, fr: "3° La variance de x vaut 2. Calcule le coefficient a de la droite de régression y = ax + b.", en: "3° The variance of x is 2. Calculate the slope a of the regression line y = ax + b.", ans: 2.3,
          sFr: ["a = cov(x, y) / V(x).", "a = 4,6 / 2 = 2,3."], sEn: ["a = cov(x, y) / V(x).", "a = 4.6 / 2 = 2.3."] }),
        num({ d: 2, points: 1, fr: "4° On admet y = 2,3x + 10,1. Estime les ventes de l'année 7, en millions de FCFA.", en: "4° Assume y = 2.3x + 10.1. Estimate the sales in year 7, in millions of FCFA.", ans: 26.2,
          sFr: ["y = 2,3 × 7 + 10,1.", "= 16,1 + 10,1 = 26,2."], sEn: ["y = 2.3 × 7 + 10.1.", "= 16.1 + 10.1 = 26.2."] }),
      ], { svg: FIG_NUAGE, altFr: "Nuage de cinq points verts : (1 ; 12), (2 ; 15), (3 ; 17), (4 ; 20) et (5 ; 21) ; année en abscisse, ventes en millions de FCFA en ordonnée.", altEn: "Scatter plot of five green points: (1; 12), (2; 15), (3; 17), (4; 20) and (5; 21); year on the x-axis, sales in millions of FCFA on the y-axis." }),
      B("MATH.DENOMBR", "Exercice 2 – Dénombrement et probabilités (5 points)", "Exercise 2 – Counting and probability (5 marks)", "Une classe de Tle A compte 30 élèves : 18 filles et 12 garçons. On choisit au hasard 3 délégués.", "A Tle A class has 30 pupils: 18 girls and 12 boys. 3 delegates are chosen at random.", [
        num({ d: 1, points: 2, fr: "1° Combien de groupes de 3 délégués peut-on former ?", en: "1° How many groups of 3 delegates can be formed?", ans: 4060,
          sFr: ["C(30 ; 3) = 30 × 29 × 28 / 6.", "= 4 060."], sEn: ["C(30, 3) = 30 × 29 × 28 / 6.", "= 4,060."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la probabilité que les 3 délégués soient des filles, arrondie au millième.", en: "2° Calculate the probability that all 3 delegates are girls, to the nearest thousandth.", ans: 0.201, tol: 0.003,
          sFr: ["C(18 ; 3) = 816.", "P = 816 / 4 060 ≈ 0,201."], sEn: ["C(18, 3) = 816.", "P = 816 / 4,060 ≈ 0.201."] }),
        tf({ d: 1, points: 1, fr: "3° On peut ranger 4 livres différents sur une étagère de 24 façons.", en: "3° 4 different books can be arranged on a shelf in 24 ways.", ok: true,
          sFr: ["4! = 24 : vrai."], sEn: ["4! = 24: true."] }),
      ]),
      B("MATH.SUITES1", "Exercice 3 – Suites (5 points)", "Exercise 3 – Sequences (5 marks)", "(uₙ) est géométrique de premier terme u₀ = 1 000 et de raison 1,1.", "(uₙ) is geometric with u₀ = 1,000 and ratio 1.1.", [
        num({ d: 1, points: 2, fr: "1° Calcule u₃.", en: "1° Calculate u₃.", ans: 1331,
          sFr: ["u₃ = 1 000 × 1,1³.", "= 1 000 × 1,331 = 1 331."], sEn: ["u₃ = 1,000 × 1.1³.", "= 1,000 × 1.331 = 1,331."] }),
        num({ d: 2, points: 2, fr: "2° Calcule u₀ + u₁ + u₂ + u₃ + u₄.", en: "2° Calculate u₀ + u₁ + u₂ + u₃ + u₄.", ans: 6105.1,
          sFr: ["S = u₀ × (1,1⁵ − 1) / (1,1 − 1).", "= 1 000 × 0,610 51 / 0,1 = 6 105,1."], sEn: ["S = u₀ × (1.1⁵ − 1) / (1.1 − 1).", "= 1,000 × 0.610 51 / 0.1 = 6,105.1."] }),
        tf({ d: 1, points: 1, fr: "3° Une suite arithmétique de raison négative est décroissante.", en: "3° An arithmetic sequence with a negative common difference is decreasing.", ok: true,
          sFr: ["uₙ₊₁ − uₙ = r < 0 : vrai."], sEn: ["uₙ₊₁ − uₙ = r < 0: true."] }),
      ]),
    ]),
    partB(5, [
      B("FM.A_POURCENT", "Situation – L'épargne d'Ali (5 points)", "Situation – Ali's savings (5 marks)",
        "Ali place 200 000 FCFA dans une banque de Garoua pendant 3 ans. Il hésite entre des intérêts composés à 5 % par an et des intérêts simples à 5 % par an.",
        "Ali invests 200,000 FCFA in a bank in Garoua for 3 years. He hesitates between compound interest at 5% a year and simple interest at 5% a year.", [
        num({ d: 2, points: 3, fr: "Tâche 1 : avec les intérêts composés, quel est le capital après 3 ans, en FCFA ?", en: "Task 1: with compound interest, what is the capital after 3 years, in FCFA?", ans: 231525,
          sFr: ["C = 200 000 × 1,05³.", "= 200 000 × 1,157 625 = 231 525 FCFA."], sEn: ["C = 200,000 × 1.05³.", "= 200,000 × 1.157 625 = 231,525 FCFA."] }),
        num({ d: 2, points: 2, fr: "Tâche 2 : quel gain supplémentaire, en FCFA, les intérêts composés rapportent-ils par rapport aux intérêts simples ?", en: "Task 2: what extra gain, in FCFA, does compound interest give compared with simple interest?", ans: 1525,
          sFr: ["Intérêts simples : 200 000 × (1 + 3 × 0,05) = 230 000 FCFA.", "Différence : 231 525 − 230 000 = 1 525 FCFA."], sEn: ["Simple interest: 200,000 × (1 + 3 × 0.05) = 230,000 FCFA.", "Difference: 231,525 − 230,000 = 1,525 FCFA."] }),
      ]),
    ]),
  ]),
  model("BAC_A", "LIT", 180, [
    part("Dissertation littéraire (20 points)", "Literary essay (20 marks)", [
      B("FL.LIT.MOUVEMENTS", "Travail préparatoire : repères littéraires (4 points)", "Preparation: literary landmarks (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Les fondateurs du mouvement de la Négritude sont :", en: "1° The founders of the Négritude movement are:", c: [t("Aimé Césaire, Léopold Sédar Senghor et Léon-Gontran Damas", "Aimé Césaire, Léopold Sédar Senghor and Léon-Gontran Damas"), t("Mongo Beti, Ferdinand Oyono et Camara Laye", "Mongo Beti, Ferdinand Oyono and Camara Laye"), t("Victor Hugo, Lamartine et Vigny", "Victor Hugo, Lamartine and Vigny"), t("Chinua Achebe, Wole Soyinka et Ngugi", "Chinua Achebe, Wole Soyinka and Ngugi")], ok: 0,
          sFr: ["Le mouvement naît à Paris dans les années 1930 autour de Césaire, Senghor et Damas."], sEn: ["The movement arose in Paris in the 1930s around Césaire, Senghor and Damas."] }),
        mcq({ d: 1, points: 1, fr: "2° « Une vie de boy » est un roman de :", en: "2° “Une vie de boy” (Houseboy) is a novel by:", c: ["Ferdinand Oyono", "Mongo Beti", "Camara Laye", "Cheikh Hamidou Kane"], ok: 0,
          sFr: ["Ferdinand Oyono, écrivain camerounais, publie « Une vie de boy » en 1956."], sEn: ["Ferdinand Oyono, a Cameroonian writer, published “Une vie de boy” in 1956."] }),
        tf({ d: 1, points: 1, fr: "3° Mongo Beti a publié son premier roman, « Ville cruelle », sous le pseudonyme d'Eza Boto.", en: "3° Mongo Beti published his first novel, “Ville cruelle”, under the pen name Eza Boto.", ok: true,
          sFr: ["« Ville cruelle » (1954) est signé Eza Boto : vrai."], sEn: ["“Ville cruelle” (1954) is signed Eza Boto: true."] }),
        mcq({ d: 2, points: 1, fr: "4° Dans une dissertation, la problématique est :", en: "4° In a literary essay, the problem statement is:", c: [t("la question centrale que pose le sujet et à laquelle le devoir répond", "the central question raised by the topic, which the essay answers"), t("le résumé de l'œuvre", "a summary of the work"), t("la liste des exemples", "the list of examples"), t("la biographie de l'auteur", "the author's biography")], ok: 0,
          sFr: ["La problématique reformule l'enjeu du sujet sous forme de question qui guide le plan."], sEn: ["The problem statement rephrases the topic's issue as a question that guides the plan."] }),
      ]),
      B("FL.LIT.DISSERTATION", "Dissertation (16 points)", "Essay (16 marks)",
        "Sujet : « Le roman africain n'a pas seulement raconté la colonisation et ses suites : il a appris à ses lecteurs à regarder leur propre société avec lucidité. » En vous appuyant sur des œuvres que vous avez lues, discutez cette affirmation.",
        "Topic: “The African novel has not only told the story of colonisation and its aftermath: it has taught its readers to look at their own society clearly.” Drawing on works you have read, discuss this statement.", [
        essay({ d: 3, fr: "Rédige la dissertation complète (introduction, développement en deux ou trois parties, conclusion).", en: "Write the complete essay (introduction, body in two or three parts, conclusion).",
          rubric: [["intro", "Introduction : sujet amené, cité, problématique, plan", "Introduction: lead-in, quotation, problem, plan", 3], ["args", "Arguments pertinents et progression du plan", "Relevant arguments and plan progression", 5], ["ex", "Exemples précis tirés des œuvres", "Precise examples from the works", 4], ["concl", "Conclusion et ouverture", "Conclusion and opening", 2], ["langue", "Correction de la langue et présentation", "Correct language and presentation", 2]],
          sFr: ["Première partie : le roman africain témoigne de la colonisation (Oyono, « Une vie de boy » ; Mongo Beti, « Le Pauvre Christ de Bomba »).", "Deuxième partie : il critique aussi les sociétés africaines elles-mêmes (désillusions des indépendances, corruption, condition de la femme) ; troisième partie : cette lucidité est un apprentissage de la liberté du lecteur, avec ses limites (lectorat restreint)."],
          sEn: ["Part one: the African novel bears witness to colonisation (Oyono, “Houseboy”; Mongo Beti, “The Poor Christ of Bomba”).", "Part two: it also criticises African societies themselves (post-independence disillusion, corruption, women's condition); part three: this clarity trains the reader's freedom, within limits (small readership)."] }),
      ]),
    ]),
  ]),
  model("BAC_A", "HIST", 120, [
    partA(9, [
      B("FH.HIST.GUERRE_FROIDE", "Exercice 1 – La guerre froide (5 points)", "Exercise 1 – The Cold War (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Le plan Marshall, aide américaine à la reconstruction de l'Europe, est annoncé en :", en: "1° The Marshall Plan, US aid for rebuilding Europe, was announced in:", c: ["1947", "1945", "1955", "1961"], ok: 0,
          sFr: ["Annoncé en juin 1947 par le secrétaire d'État George Marshall."], sEn: ["Announced in June 1947 by Secretary of State George Marshall."] }),
        mcq({ d: 1, points: 1, fr: "2° L'OTAN est créée en :", en: "2° NATO was created in:", c: ["1949", "1947", "1955", "1962"], ok: 0,
          sFr: ["Traité de l'Atlantique Nord signé en avril 1949."], sEn: ["North Atlantic Treaty signed in April 1949."] }),
        mcq({ d: 1, points: 1, fr: "3° Le pacte de Varsovie, alliance militaire du bloc de l'Est, est signé en :", en: "3° The Warsaw Pact, the Eastern bloc's military alliance, was signed in:", c: ["1955", "1949", "1968", "1991"], ok: 0,
          sFr: ["Signé en mai 1955 autour de l'URSS."], sEn: ["Signed in May 1955 around the USSR."] }),
        tf({ d: 1, points: 1, fr: "4° Le mur de Berlin, construit en 1961, tombe en novembre 1989.", en: "4° The Berlin Wall, built in 1961, fell in November 1989.", ok: true,
          sFr: ["Construit en août 1961, ouvert le 9 novembre 1989 : vrai."], sEn: ["Built in August 1961, opened on 9 November 1989: true."] }),
        mcq({ d: 2, points: 1, fr: "5° La crise des missiles de Cuba (1962) oppose directement :", en: "5° The Cuban missile crisis (1962) directly pitted against each other:", c: [t("les États-Unis et l'URSS", "the United States and the USSR"), t("la France et l'Allemagne", "France and Germany"), t("la Chine et l'Inde", "China and India"), t("le Royaume-Uni et l'Égypte", "the United Kingdom and Egypt")], ok: 0,
          sFr: ["L'installation de missiles soviétiques à Cuba provoque une confrontation entre les deux superpuissances."], sEn: ["Soviet missiles in Cuba led to a confrontation between the two superpowers."] }),
      ]),
      B("FH.HIST.NATIONALISME", "Exercice 2 – Le Cameroun de l'indépendance à l'État unitaire (4 points)", "Exercise 2 – Cameroon from independence to the unitary State (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'Union des populations du Cameroun (UPC) est fondée en :", en: "1° The Union of the Peoples of Cameroon (UPC) was founded in:", c: ["1948", "1955", "1960", "1972"], ok: 0,
          sFr: ["L'UPC est créée le 10 avril 1948 à Douala."], sEn: ["The UPC was founded on 10 April 1948 in Douala."] }),
        mcq({ d: 1, points: 1, fr: "2° Le Cameroun sous administration française accède à l'indépendance le :", en: "2° French-administered Cameroon became independent on:", c: [t("1er janvier 1960", "1 January 1960"), t("1er octobre 1961", "1 October 1961"), t("20 mai 1972", "20 May 1972"), t("27 août 1958", "27 August 1958")], ok: 0,
          sFr: ["Indépendance proclamée le 1er janvier 1960."], sEn: ["Independence proclaimed on 1 January 1960."] }),
        mcq({ d: 1, points: 1, fr: "3° La réunification avec le Southern Cameroons intervient le :", en: "3° Reunification with the Southern Cameroons took place on:", c: [t("1er octobre 1961", "1 October 1961"), t("1er janvier 1960", "1 January 1960"), t("20 mai 1972", "20 May 1972"), t("11 février 1961", "11 February 1961")], ok: 0,
          sFr: ["Après le plébiscite du 11 février 1961, la République fédérale naît le 1er octobre 1961."], sEn: ["After the plebiscite of 11 February 1961, the Federal Republic was born on 1 October 1961."] }),
        tf({ d: 1, points: 1, fr: "4° Le référendum du 20 mai 1972 met fin au fédéralisme et crée la République unie du Cameroun.", en: "4° The referendum of 20 May 1972 ended federalism and created the United Republic of Cameroon.", ok: true,
          sFr: ["Vrai : le 20 mai est devenu la fête nationale."], sEn: ["True: 20 May became the national day."] }),
      ]),
    ]),
    partB(9, [
      B("FH.HIST.DECOLONISATION", "Situation – L'exposé du club d'histoire (9 points)", "Situation – The history club presentation (9 marks)",
        "Le club d'histoire d'un lycée de Yaoundé prépare une exposition pour la fête nationale du 20 mai. On te demande d'expliquer aux visiteurs comment le Cameroun est passé de la tutelle à l'État unitaire, dans le contexte de la décolonisation africaine.",
        "A Yaoundé school's history club is preparing an exhibition for the 20 May national day. You are asked to explain to visitors how Cameroon moved from trusteeship to a unitary State, in the context of African decolonisation.", [
        essay({ d: 2, fr: "Tâche 1 : présente le contexte international qui a favorisé la décolonisation de l'Afrique après 1945.", en: "Task 1: present the international context that favoured the decolonisation of Africa after 1945.", rubric: grid(1, 1, 1),
          sFr: ["Affaiblissement des puissances coloniales après 1945, rôle de l'ONU et du statut de territoire sous tutelle du Cameroun.", "Contexte de guerre froide, conférence de Bandung (1955), indépendances voisines (Ghana en 1957)."],
          sEn: ["Weakening of colonial powers after 1945, role of the UN and Cameroon's trusteeship status.", "Cold War context, Bandung conference (1955), neighbouring independences (Ghana in 1957)."] }),
        essay({ d: 2, fr: "Tâche 2 : explique le rôle du mouvement nationaliste camerounais.", en: "Task 2: explain the role of the Cameroonian nationalist movement.", rubric: grid(1, 1, 1),
          sFr: ["L'UPC (1948) réclame l'indépendance et la réunification devant l'ONU ; Ruben Um Nyobè en est une figure majeure.", "Interdite en 1955, elle entre en lutte armée ; la pression nationaliste accélère l'indépendance de 1960."],
          sEn: ["The UPC (1948) demanded independence and reunification before the UN; Ruben Um Nyobè was a leading figure.", "Banned in 1955, it took up armed struggle; nationalist pressure hastened the 1960 independence."] }),
        essay({ d: 2, fr: "Tâche 3 : présente les grandes étapes institutionnelles de 1960 à 1972 sous forme d'une frise commentée.", en: "Task 3: present the main institutional stages from 1960 to 1972 as an annotated timeline.", rubric: grid(1, 1, 1),
          sFr: ["1er janvier 1960 : indépendance ; 11 février 1961 : plébiscite ; 1er octobre 1961 : République fédérale.", "20 mai 1972 : référendum et République unie du Cameroun, État unitaire."],
          sEn: ["1 January 1960: independence; 11 February 1961: plebiscite; 1 October 1961: Federal Republic.", "20 May 1972: referendum and United Republic of Cameroon, a unitary State."] }),
      ]),
    ]),
    presentation("FH.HIST.ETAT_UNITAIRE"),
  ]),
  model("BAC_A", "GEO", 120, [
    partA(9, [
      B("FH.GEO.CAM_CLIMAT", "Exercice 1 – Le milieu naturel camerounais (4 points)", "Exercise 1 – Cameroon's natural environment (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Le climat dominant dans le sud du Cameroun est :", en: "1° The dominant climate in southern Cameroon is:", c: [t("équatorial", "equatorial"), t("sahélien", "Sahelian"), t("méditerranéen", "Mediterranean"), t("désertique", "desert")], ok: 0,
          sFr: ["Le Sud est chaud et humide toute l'année, avec deux saisons des pluies : climat équatorial."], sEn: ["The South is hot and wet all year, with two rainy seasons: equatorial climate."] }),
        mcq({ d: 1, points: 1, fr: "2° Le plus long fleuve coulant entièrement au Cameroun est :", en: "2° The longest river flowing entirely within Cameroon is:", c: [t("la Sanaga", "the Sanaga"), t("la Bénoué", "the Benue"), t("le Logone", "the Logone"), t("le Nil", "the Nile")], ok: 0,
          sFr: ["La Sanaga, qui alimente les barrages d'Édéa et de Song Loulou."], sEn: ["The Sanaga, which feeds the Edea and Song Loulou dams."] }),
        tf({ d: 1, points: 1, fr: "3° Le lac Tchad est situé dans la région de l'Extrême-Nord.", en: "3° Lake Chad lies in the Far North Region.", ok: true,
          sFr: ["Vrai : le Cameroun partage ses rives avec le Tchad, le Niger et le Nigeria."], sEn: ["True: Cameroon shares its shores with Chad, Niger and Nigeria."] }),
        mcq({ d: 1, points: 1, fr: "4° Le port en eau profonde ouvert récemment sur la côte camerounaise est celui de :", en: "4° The deep-water port recently opened on Cameroon's coast is at:", c: ["Kribi", "Garoua", "Bertoua", "Maroua"], ok: 0,
          sFr: ["Le port autonome de Kribi complète celui de Douala."], sEn: ["Kribi's port complements Douala's."] }),
      ]),
      B("FH.GEO.CEMAC", "Exercice 2 – Population et intégration régionale (5 points)", "Exercise 2 – Population and regional integration (5 marks)", "", "", [
        num({ d: 1, points: 2, fr: "1° Une région compte 1 200 000 habitants pour 15 000 km². Calcule sa densité, en hab./km².", en: "1° A region has 1,200,000 inhabitants over 15,000 km². Calculate its density, in inhabitants/km².", ans: 80,
          sFr: ["Densité = population / superficie.", "= 1 200 000 / 15 000 = 80 hab./km²."], sEn: ["Density = population / area.", "= 1,200,000 / 15,000 = 80 inhabitants/km²."] }),
        mcq({ d: 1, points: 1, fr: "2° Combien d'États membres compte la CEMAC ?", en: "2° How many member States does CEMAC have?", c: ["6", "10", "15", "4"], ok: 0,
          sFr: ["Cameroun, Congo, Gabon, Guinée équatoriale, République centrafricaine, Tchad."], sEn: ["Cameroon, Congo, Gabon, Equatorial Guinea, Central African Republic, Chad."] }),
        mcq({ d: 1, points: 1, fr: "3° La banque centrale des États de la CEMAC (BEAC) a son siège à :", en: "3° The central bank of CEMAC States (BEAC) is headquartered in:", c: ["Yaoundé", "Libreville", "Bangui", "N'Djamena"], ok: 0,
          sFr: ["La BEAC, qui émet le franc CFA d'Afrique centrale, siège à Yaoundé."], sEn: ["BEAC, which issues the Central African CFA franc, is based in Yaoundé."] }),
        tf({ d: 2, points: 1, fr: "4° La libre circulation des personnes et des biens est un objectif de la CEMAC.", en: "4° Free movement of people and goods is a CEMAC objective.", ok: true,
          sFr: ["L'intégration régionale vise un marché commun : vrai."], sEn: ["Regional integration aims at a common market: true."] }),
      ]),
    ]),
    partB(9, [
      B("FH.GEO.CAM_ECONOMIE", "Situation – La coopérative de cacao (9 points)", "Situation – The cocoa cooperative (9 marks)",
        "Une coopérative de cacaoculteurs de la Lékié voit ses revenus chuter quand le cours mondial du cacao baisse. Ses membres envisagent de transformer une partie de leur production sur place.",
        "A cocoa farmers' cooperative in Lékié sees its income fall when the world cocoa price drops. Its members are considering processing part of their crop locally.", [
        essay({ d: 2, fr: "Tâche 1 : explique pourquoi les revenus des planteurs dépendent du marché mondial.", en: "Task 1: explain why the planters' income depends on the world market.", rubric: grid(1, 1, 1),
          sFr: ["Le cacao est surtout exporté brut ; son prix est fixé sur les marchés internationaux, selon l'offre et la demande mondiales.", "Le Cameroun, dépendant de quelques produits d'exportation, subit ces fluctuations : c'est un effet de la mondialisation."],
          sEn: ["Cocoa is mostly exported raw; its price is set on international markets by world supply and demand.", "Cameroon, depending on a few export products, suffers these fluctuations: an effect of globalisation."] }),
        essay({ d: 2, fr: "Tâche 2 : montre les avantages de la transformation locale du cacao.", en: "Task 2: show the advantages of processing cocoa locally.", rubric: grid(1, 1, 1),
          sFr: ["La transformation (pâte, beurre, chocolat) ajoute de la valeur et crée des emplois locaux.", "Elle réduit la dépendance aux cours du cacao brut et peut viser le marché régional de la CEMAC."],
          sEn: ["Processing (paste, butter, chocolate) adds value and creates local jobs.", "It reduces dependence on raw cocoa prices and can target the CEMAC regional market."] }),
        essay({ d: 2, fr: "Tâche 3 : propose trois actions concrètes pour la réussite de ce projet.", en: "Task 3: propose three concrete actions for this project to succeed.", rubric: grid(1, 1, 1),
          sFr: ["Former les membres et améliorer la qualité des fèves ; chercher un financement (microfinance, programmes publics).", "Accéder à l'énergie et à des routes de desserte ; trouver des débouchés (supermarchés, foires, exportation régionale)."],
          sEn: ["Train members and improve bean quality; seek funding (microfinance, public programmes).", "Secure energy and feeder roads; find outlets (supermarkets, fairs, regional export)."] }),
      ]),
    ]),
    presentation("FH.GEO.CARTO"),
  ]),
  model("BAC_A", "ANG", 120, [
    part("Section A – Grammar (10 points)", "Section A – Grammar (10 marks)", [
      B("FL.ANG.TENSES", "Grammaire : temps, structures et propositions (10 points)", "Grammar: tenses, structures and clauses (10 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Choisis la forme correcte : « She ___ in Buea since 2020. »", en: "1° Choose the correct form: “She ___ in Buea since 2020.”", c: ["has lived", "lives", "lived", "is living"], ok: 0,
          sFr: ["« Since » + point de départ : present perfect, action commencée dans le passé et qui continue."], sEn: ["“Since” + starting point: present perfect, an action begun in the past and still going on."] }),
        mcq({ d: 2, points: 2, fr: "2° Choisis la forme correcte : « If I ___ enough money, I would buy a farm. »", en: "2° Choose the correct form: “If I ___ enough money, I would buy a farm.”", c: ["had", "have", "will have", "would have"], ok: 0,
          sFr: ["Conditionnel de type 2 : if + prétérit, would + base verbale."], sEn: ["Second conditional: if + past simple, would + base form."] }),
        mcq({ d: 2, points: 2, fr: "3° Mets au passif : « The council built a new market. »", en: "3° Put into the passive: “The council built a new market.”", c: ["A new market was built by the council.", "A new market is built by the council.", "A new market has built the council.", "The council was built a new market."], ok: 0,
          sFr: ["Passif : be au temps du verbe actif (prétérit → was) + participe passé."], sEn: ["Passive: be in the active verb's tense (past → was) + past participle."] }),
        mcq({ d: 1, points: 2, fr: "4° Complète la « question tag » : « You are coming to the meeting, ___? »", en: "4° Complete the question tag: “You are coming to the meeting, ___?”", c: ["aren't you", "don't you", "isn't it", "are you"], ok: 0,
          sFr: ["Phrase affirmative avec « are » : tag négatif « aren't you »."], sEn: ["Affirmative sentence with “are”: negative tag “aren't you”."] }),
        mcq({ d: 2, points: 2, fr: "5° Choisis le pronom relatif : « The teacher ___ son won the prize is proud. »", en: "5° Choose the relative pronoun: “The teacher ___ son won the prize is proud.”", c: ["whose", "who", "which", "whom"], ok: 0,
          sFr: ["Possession (le fils du professeur) : « whose »."], sEn: ["Possession (the teacher's son): “whose”."] }),
      ]),
    ]),
    part("Section B – Vocabulary (10 points)", "Section B – Vocabulary (10 marks)", [
      B("FL.ANG.VOCABULARY", "Vocabulaire et formation des mots (10 points)", "Vocabulary and word formation (10 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Choisis le synonyme de « reluctant » :", en: "1° Choose the synonym of “reluctant”:", c: ["unwilling", "eager", "happy", "quick"], ok: 0,
          sFr: ["« Reluctant » signifie peu disposé, réticent : « unwilling »."], sEn: ["“Reluctant” means not willing: “unwilling”."] }),
        mcq({ d: 1, points: 2, fr: "2° Choisis le contraire de « scarce » :", en: "2° Choose the opposite of “scarce”:", c: ["plentiful", "rare", "small", "expensive"], ok: 0,
          sFr: ["« Scarce » = rare ; le contraire est « plentiful », abondant."], sEn: ["“Scarce” = rare; the opposite is “plentiful”."] }),
        mcq({ d: 2, points: 2, fr: "3° Forme le nom à partir de « decide » : « The ___ was difficult. »", en: "3° Form the noun from “decide”: “The ___ was difficult.”", c: ["decision", "deciding", "decisive", "decided"], ok: 0,
          sFr: ["decide → decision (nom)."], sEn: ["decide → decision (noun)."] }),
        mcq({ d: 2, points: 2, fr: "4° Complète : « The farmers had to ___ the meeting because of the rain. »", en: "4° Complete: “The farmers had to ___ the meeting because of the rain.”", c: ["put off", "put on", "put up", "put out"], ok: 0,
          sFr: ["« Put off » = reporter."], sEn: ["“Put off” = postpone."] }),
        mcq({ d: 1, points: 2, fr: "5° Un « harvest » est :", en: "5° A “harvest” is:", c: [t("une récolte", "the gathering of crops"), t("une tempête", "a storm"), t("un marché", "a market"), t("une semence", "a seed")], ok: 0,
          sFr: ["« Harvest » = récolte."], sEn: ["“Harvest” = the gathering of crops."] }),
      ]),
    ]),
    part("Section C – Reading comprehension (10 points)", "Section C – Reading comprehension (10 marks)", [
      B("FL.ANG.READING", "Compréhension écrite (10 points)", "Reading comprehension (10 marks)",
        "Texte (écrit pour ce sujet, en anglais) : “When Ngum finished secondary school in Bamenda, her parents hoped she would study medicine. She chose agriculture instead. ‘Everyone wants to eat, but few want to grow food,’ she told them. After her studies, she rented two hectares near Ndop and planted rice using new seeds and careful water management. Her first harvest was poor because of late rains, and some neighbours laughed. Ngum did not give up. She dug small channels to bring water from a stream and trained ten young people to work with her. Three years later, her cooperative sells rice to schools and restaurants in the region. ‘Farming is not a punishment,’ she says. ‘It is a business, and it can feed a nation.’”",
        "Text (written for this paper): “When Ngum finished secondary school in Bamenda, her parents hoped she would study medicine. She chose agriculture instead. ‘Everyone wants to eat, but few want to grow food,’ she told them. After her studies, she rented two hectares near Ndop and planted rice using new seeds and careful water management. Her first harvest was poor because of late rains, and some neighbours laughed. Ngum did not give up. She dug small channels to bring water from a stream and trained ten young people to work with her. Three years later, her cooperative sells rice to schools and restaurants in the region. ‘Farming is not a punishment,’ she says. ‘It is a business, and it can feed a nation.’”", [
        mcq({ d: 1, points: 2, fr: "1° Qu'espéraient les parents de Ngum ?", en: "1° What did Ngum's parents hope?", c: [t("qu'elle étudie la médecine", "that she would study medicine"), t("qu'elle devienne agricultrice", "that she would become a farmer"), t("qu'elle quitte le Cameroun", "that she would leave Cameroon"), t("qu'elle ouvre un restaurant", "that she would open a restaurant")], ok: 0,
          sFr: ["« Her parents hoped she would study medicine »."], sEn: ["“Her parents hoped she would study medicine”."] }),
        tf({ d: 1, points: 2, fr: "2° La première récolte de Ngum a été excellente.", en: "2° Ngum's first harvest was excellent.", ok: false,
          sFr: ["« Her first harvest was poor because of late rains » : faux."], sEn: ["“Her first harvest was poor because of late rains”: false."] }),
        mcq({ d: 2, points: 2, fr: "3° Comment Ngum a-t-elle résolu le problème de l'eau ?", en: "3° How did Ngum solve the water problem?", c: [t("en creusant des canaux depuis un ruisseau", "by digging channels from a stream"), t("en achetant de l'eau en bouteille", "by buying bottled water"), t("en attendant la pluie", "by waiting for rain"), t("en déménageant à Bamenda", "by moving to Bamenda")], ok: 0,
          sFr: ["« She dug small channels to bring water from a stream »."], sEn: ["“She dug small channels to bring water from a stream”."] }),
        num({ d: 1, points: 2, fr: "4° Combien de jeunes Ngum a-t-elle formés ?", en: "4° How many young people did Ngum train?", ans: 10,
          sFr: ["« trained ten young people to work with her » : 10."], sEn: ["“trained ten young people to work with her”: 10."] }),
        mcq({ d: 2, points: 2, fr: "5° Quel est le message principal du texte ?", en: "5° What is the main message of the text?", c: [t("l'agriculture peut être une activité rentable et utile", "farming can be a profitable and useful activity"), t("la médecine est le meilleur métier", "medicine is the best career"), t("il pleut trop à Ndop", "it rains too much in Ndop"), t("les voisins ont toujours raison", "neighbours are always right")], ok: 0,
          sFr: ["« It is a business, and it can feed a nation » résume l'idée."], sEn: ["“It is a business, and it can feed a nation” sums it up."] }),
      ]),
    ]),
    part("Section D – Composition (10 points)", "Section D – Composition (10 marks)", [
      B("FL.ANG.COMPOSITION", "Composition (10 points)", "Composition (10 marks)", "", "", [
        essay({ d: 3, fr: "Écris en anglais une composition de 200 à 250 mots : « Should young people in Cameroon be encouraged to go into farming? Give your opinion with reasons and examples. »",
          en: "Write a composition of 200 to 250 words: “Should young people in Cameroon be encouraged to go into farming? Give your opinion with reasons and examples.”",
          rubric: [["content", "Contenu : idées pertinentes et exemples", "Content: relevant ideas and examples", 4], ["org", "Organisation : introduction, paragraphes, conclusion", "Organisation: introduction, paragraphs, conclusion", 2], ["lang", "Langue : grammaire, vocabulaire, orthographe", "Language: grammar, vocabulary, spelling", 4]],
          sFr: ["Introduction donnant ton opinion ; deux ou trois paragraphes d'arguments (sécurité alimentaire, emploi des jeunes, techniques modernes, difficultés d'accès à la terre et au crédit).", "Conclusion qui reprend la position ; phrases variées, connecteurs (however, moreover, therefore) et temps corrects."],
          sEn: ["Introduction stating your opinion; two or three paragraphs of arguments (food security, youth employment, modern techniques, difficulties of access to land and credit).", "Conclusion restating the position; varied sentences, linking words (however, moreover, therefore) and correct tenses."] }),
      ]),
    ]),
  ]),
];

export const PAPERS_SEQ_2: PaperSeed[] = [...MATH_TLE, ...PHY_TLE, ...SVT_TLE, ...PHILO_TLE, ...PROBA_A, ...BAC_A];
