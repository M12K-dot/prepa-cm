// Sujets type examen (kind PAPER), séries scientifiques, suite de content-papers-sci.mts : Probatoire C et Probatoire D.
// Contenus originaux, barème et durée officiels (docs/sources/examens.md et scan/officiel.md).
import { paper, type PaperSeed } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { axes, fig, pth, pt, tx, ln, box, arrow, dosage, graphe, HI, INK, PALE, DASH } from "./content-papers-sci.mts";

// Grille des tâches de compétence : pertinence, maîtrise des concepts, cohérence et présentation.
const crit = (a: number, b: number, c: number): [string, string, string, number][] => [
  ["pertinence", "Pertinence : la réponse traite la tâche demandée", "Relevance: the answer addresses the task", a],
  ["concepts", "Maîtrise des concepts et exactitude des calculs", "Command of concepts and accurate calculations", b],
  ["coherence", "Cohérence et présentation", "Coherence and presentation", c],
];

// ─── Figures SVG (aides dans content-papers-sci.mts) ───────────────────────────────────────────────────────────
const A_BARY = axes({ xmin: -1, xmax: 7, ymin: -1, ymax: 4, ux: 40, grid: true, origin: false });
const F_BARY = fig(A_BARY.w, A_BARY.h,
  A_BARY.s + pth(`M${A_BARY.X(0)},${A_BARY.Y(0)} L${A_BARY.X(6)},${A_BARY.Y(0)} L${A_BARY.X(0)},${A_BARY.Y(3)} Z`, HI, DASH) +
  pt(A_BARY.X(0), A_BARY.Y(0), "A", -16, 16) + pt(A_BARY.X(6), A_BARY.Y(0), "B", 4, -8) + pt(A_BARY.X(0), A_BARY.Y(3), "C", 7, -6),
  "Repère orthonormé gradué de −1 à 7 en abscisse et de −1 à 4 en ordonnée, avec les points A(0 ; 0), B(6 ; 0) et C(0 ; 3) ; le triangle ABC est tracé en pointillés.",
  "Orthonormal frame graduated from −1 to 7 on the x-axis and from −1 to 4 on the y-axis, with points A(0; 0), B(6; 0) and C(0; 3); triangle ABC is drawn dashed.");

const A_FB = axes({ xmin: 0, xmax: 15, ymin: 0, ymax: 11, ux: 22, dx: 2, dy: 2, grid: true, xl: "x", yl: "y" });
const F_FOUMBOT = fig(A_FB.w, A_FB.h,
  A_FB.s + ln(A_FB.X(0), A_FB.Y(10), A_FB.X(10), A_FB.Y(0), HI, "", 2) + ln(A_FB.X(0), A_FB.Y(7), A_FB.X(14), A_FB.Y(0), HI, "", 2) +
  tx(A_FB.X(1.3), A_FB.Y(9.6), "(D₁)") + tx(A_FB.X(10.6), A_FB.Y(2.2), "(D₂)"),
  "Repère gradué de 2 en 2 (x de 0 à 15, y de 0 à 11) avec la droite (D₁) : x + y = 10, qui passe par (0 ; 10) et (10 ; 0), et la droite (D₂) : 2x + 4y = 28, qui passe par (0 ; 7) et (14 ; 0).",
  "Frame graduated in steps of 2 (x from 0 to 15, y from 0 to 11) with the line (D₁): x + y = 10, through (0; 10) and (10; 0), and the line (D₂): 2x + 4y = 28, through (0; 7) and (14; 0).");

// Échelle : 4 px par cm ; O en x = 260, f' = 20 cm, objet à 50 cm.
const F_LENTILLE = fig(450, 215,
  arrow(20, 110, 440, 110) + arrow(260, 110, 260, 36) + arrow(260, 110, 260, 184) + tx(268, 44, "L") +
  ln(180, 105, 180, 115) + ln(340, 105, 340, 115) + tx(180, 128, "F", "middle") + tx(340, 128, "F'", "middle") + tx(266, 128, "O") +
  arrow(60, 110, 60, 70, HI) + tx(60, 128, "A", "middle") + tx(52, 74, "B", "end") +
  ln(40, 200, 80, 200) + ln(40, 195, 40, 205) + ln(80, 195, 80, 205) + tx(88, 204, "10 cm"),
  "Lentille convergente L de centre optique O sur l'axe optique horizontal ; les foyers F et F' sont à 20 cm de O, de part et d'autre ; l'objet AB, perpendiculaire à l'axe, est à 50 cm devant la lentille (échelle : 10 cm sur la figure).",
  "Converging lens L with optical centre O on the horizontal optical axis; the foci F and F' are 20 cm from O, on either side; the object AB, perpendicular to the axis, is 50 cm in front of the lens (scale: 10 cm shown on the figure).");

const F_PLAQUES = fig(360, 225,
  box(96, 40, 8, 150, "#cbd5e1") + box(256, 40, 8, 150, "#cbd5e1") + tx(100, 34, "−", "middle", ` font-size="16"`) + tx(260, 34, "+", "middle", ` font-size="16"`) +
  ln(100, 40, 100, 20) + ln(100, 20, 166, 20) + `<circle cx="180" cy="20" r="14" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(180, 25, "U", "middle") +
  ln(194, 20, 260, 20) + ln(260, 20, 260, 40) + pt(112, 115, "e⁻", 2, -10) +
  arrow(180, 205, 104, 205) + arrow(180, 205, 256, 205) + tx(180, 199, "d", "middle"),
  "Deux plaques métalliques verticales et parallèles, distantes de d, reliées à un générateur de tension U : la plaque de gauche est négative (−), celle de droite positive (+) ; un électron e⁻ part sans vitesse de la plaque négative.",
  "Two parallel vertical metal plates, a distance d apart, connected to a voltage source U: the left plate is negative (−) and the right plate positive (+); an electron e⁻ leaves the negative plate from rest.");

const F_DOSAGE_FE = dosage("K⁺ + MnO₄⁻", "Fe²⁺ (20 mL)",
  "Montage de dosage : burette graduée contenant la solution de permanganate de potassium (K⁺ + MnO₄⁻), au-dessus d'un bécher contenant 20 mL d'eau du puits (ions Fe²⁺), posé sur un agitateur magnétique.",
  "Titration set-up: graduated burette containing potassium permanganate solution (K⁺ + MnO₄⁻), above a beaker containing 20 mL of well water (Fe²⁺ ions), on a magnetic stirrer.");

const F_CUIVRAGE = fig(320, 235,
  `<rect x="61" y="110" width="198" height="109" fill="${PALE}"/>` + pth("M60,90 L60,220 L260,220 L260,90") +
  box(100, 50, 14, 140, "#e7c9a9") + tx(94, 64, "Cu", "end") + ln(220, 32, 220, 120) +
  `<ellipse cx="220" cy="146" rx="18" ry="26" fill="none" stroke="${INK}" stroke-width="4"/>` + tx(244, 150, "bracelet") +
  ln(107, 50, 107, 25) + ln(107, 25, 140, 25) + box(140, 12, 60, 26) + tx(170, 30, "G", "middle") + ln(200, 25, 220, 25) + ln(220, 25, 220, 32) +
  tx(160, 208, "Cu²⁺ + SO₄²⁻", "middle"),
  "Électrolyse : une lame de cuivre (Cu) et le bracelet plongent dans une solution de sulfate de cuivre (Cu²⁺ + SO₄²⁻) et sont reliés aux bornes d'un générateur G dont la polarité n'est pas indiquée.",
  "Electrolysis: a copper plate (Cu) and the bracelet dip into copper sulfate solution (Cu²⁺ + SO₄²⁻) and are connected to the terminals of a generator G whose polarity is not shown.");

const F_HEXA = fig(340, 240,
  graphe({ A: [80, 120, -14, 5], B: [125, 42, 0, -11], C: [215, 42, 0, -11], D: [260, 120, 14, 5], E: [215, 198, 0, 22], F: [125, 198, 0, 22] }, ["AB", "BC", "CD", "DE", "EF", "FA", "CF"]),
  "Graphe à six sommets A, B, C, D, E et F disposés en hexagone, avec les sept arêtes AB, BC, CD, DE, EF, FA et la diagonale CF.",
  "Graph with six vertices A, B, C, D, E and F arranged as a hexagon, with the seven edges AB, BC, CD, DE, EF, FA and the diagonal CF.");

const F_ENCLOS = fig(360, 195,
  pth("M20,30 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0", HI) + pth("M20,42 q20,-8 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0", HI) +
  tx(340, 22, "rivière / river", "end") + ln(82, 55, 278, 55, INK, DASH) + ln(82, 55, 82, 153, INK, "", 2.5) + ln(278, 55, 278, 153, INK, "", 2.5) +
  ln(82, 153, 278, 153, INK, "", 2.5) + tx(70, 108, "x", "end") + tx(290, 108, "x") + tx(180, 174, "60 − 2x", "middle"),
  "Enclos rectangulaire le long d'une rivière : le côté bordant la rivière (en pointillés) n'est pas clôturé ; les deux côtés perpendiculaires à la rivière mesurent x et le côté parallèle 60 − 2x (en m).",
  "Rectangular pen along a river: the side along the river (dashed) is not fenced; the two sides perpendicular to the river are x long and the parallel side 60 − 2x (in m).");

const coilLoops = (x0: number, n: number, gap: number, ry: number) =>
  Array.from({ length: n }, (_, i) => `<ellipse cx="${x0 + i * gap}" cy="100" rx="8" ry="${ry}" fill="none" stroke="${INK}" stroke-width="1.5"/>`).join("");
const F_SOLENOIDE = fig(380, 210,
  ln(30, 100, 360, 100, INK, DASH, 1) + coilLoops(80, 10, 25, 40) + ln(80, 140, 80, 190) + ln(305, 140, 305, 190) +
  arrow(80, 172, 80, 150, HI) + tx(88, 170, "I") + arrow(192, 160, 72, 160) + arrow(192, 160, 313, 160) + tx(192, 176, "L", "middle") +
  tx(192, 48, "N", "middle"),
  "Solénoïde de longueur L formé de N spires enroulées autour d'un axe horizontal (en pointillés), parcouru par un courant d'intensité I.",
  "Solenoid of length L made of N turns wound round a horizontal axis (dashed), carrying a current I.");

const F_BOBINE = fig(380, 230,
  coilLoops(140, 5, 25, 34) + ln(140, 134, 140, 200) + ln(240, 134, 240, 200) + ln(140, 200, 165, 200) + box(165, 192, 50, 16) + ln(215, 200, 240, 200) +
  tx(190, 225, "R", "middle") + arrow(40, 40, 340, 40, HI) + arrow(40, 100, 340, 100, HI) + tx(348, 44, "B") + tx(348, 104, "B") +
  tx(190, 58, "N, S", "middle"),
  "Bobine de N spires et de section S, d'axe horizontal, fermée sur une résistance R ; le champ magnétique B, représenté par des flèches, est parallèle à l'axe de la bobine.",
  "Coil of N turns and cross-section S, with a horizontal axis, closed on a resistance R; the magnetic field B, shown by arrows, is parallel to the coil's axis.");

const F_ZINC = fig(380, 235,
  `<polygon points="73.1,170 136.9,170 150,200 60,200" fill="${PALE}"/>` + pth("M95,80 L95,120 L60,200 L150,200 L115,120 L115,80") + box(92, 72, 26, 12, "#94a3b8") +
  pth("M105,72 V45 H250 V198 H292 V182") + `<rect x="221" y="150" width="138" height="59" fill="${PALE}"/>` + pth("M220,140 L220,210 L360,210 L360,140") +
  `<path d="M282,186 V100 A10,10 0 0 1 302,100 V186" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + `<rect x="283" y="150" width="18" height="35" fill="${PALE}"/>` +
  tx(292, 128, "H₂", "middle") + tx(105, 222, "Zn + (H⁺ + Cl⁻)", "middle") + tx(340, 200, "H₂O", "end"),
  "Erlenmeyer contenant le zinc et l'acide chlorhydrique (H⁺ + Cl⁻), fermé par un bouchon ; un tube à dégagement conduit le gaz sous une éprouvette retournée sur une cuve à eau, où le dihydrogène H₂ est recueilli par déplacement d'eau.",
  "Conical flask containing zinc and hydrochloric acid (H⁺ + Cl⁻), closed by a stopper; a delivery tube leads the gas under an inverted test tube in a trough of water, where hydrogen H₂ is collected over water.");

const F_DOSAGE_HCL = dosage("Na⁺ + HO⁻", "H₃O⁺ + Cl⁻ (10 mL)",
  "Montage de dosage : burette graduée contenant la soude (Na⁺ + HO⁻), au-dessus d'un bécher contenant 10 mL de détartrant dilué (H₃O⁺ + Cl⁻), posé sur un agitateur magnétique.",
  "Titration set-up: graduated burette containing sodium hydroxide (Na⁺ + HO⁻), above a beaker containing 10 mL of diluted descaler (H₃O⁺ + Cl⁻), on a magnetic stirrer.");

const flacon = (x: number) => `<polygon points="${x - 38},180 ${x + 38},180 ${x + 50},210 ${x - 50},210" fill="${PALE}"/>` +
  pth(`M${x - 10},70 L${x - 10},110 L${x - 50},210 L${x + 50},210 L${x + 10},110 L${x + 10},70`) + box(x - 13, 62, 26, 12, "#94a3b8");
const F_LEVURES = fig(400, 240,
  flacon(110) + pth("M104,40 V200") + arrow(60, 40, 102, 40, HI) + tx(56, 44, "air", "end") + pt(104, 196) + pt(112, 186) + pt(100, 176) + pth("M116,62 V40 H150") +
  flacon(290) + pth("M290,62 V40 H330") + arrow(330, 40, 372, 40, HI) + tx(352, 30, "CO₂", "middle") +
  tx(110, 196, "glucose", "middle", ` font-size="12"`) + tx(290, 196, "glucose", "middle", ` font-size="12"`) +
  tx(110, 232, "1", "middle", ` font-weight="bold"`) + tx(290, 232, "2", "middle", ` font-weight="bold"`),
  "Deux flacons contenant des levures dans une solution de glucose : le flacon 1 est aéré par un tube qui fait barboter de l'air ; le flacon 2 est fermé, privé de dioxygène, et un tube laisse s'échapper le CO₂ produit.",
  "Two flasks containing yeast in a glucose solution: flask 1 is aerated by a tube bubbling air through it; flask 2 is closed, without oxygen, and a tube lets out the CO₂ produced.");

const F_REFLEXE = fig(420, 230,
  `<rect x="320" y="30" width="40" height="180" rx="18" fill="${PALE}" stroke="${INK}" stroke-width="1.5"/>` + tx(410, 20, "moelle épinière / spinal cord", "end", ` font-size="12"`) +
  `<ellipse cx="50" cy="120" rx="28" ry="40" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(50, 182, "main / hand", "middle", ` font-size="12"`) +
  pth("M70,100 C150,60 250,60 330,100", HI, "", 2) + pth("M330,140 C250,180 150,180 70,140", HI, "", 2) +
  arrow(196, 70, 210, 70, HI) + arrow(210, 170, 196, 170, HI) + tx(200, 60, "80 cm", "middle") + tx(200, 192, "80 cm", "middle"),
  "Schéma du trajet nerveux : un nerf relie la main à la moelle épinière (80 cm, message qui monte vers la moelle) et un autre ramène le message de la moelle épinière vers les muscles de la main (80 cm).",
  "Diagram of the nerve path: one nerve links the hand to the spinal cord (80 cm, message going up to the cord) and another carries the message back from the spinal cord to the hand muscles (80 cm).");

export const PAPERS_SCI_2: PaperSeed[] = [
  // ───────────────────────────── Probatoire C – Mathématiques ─────────────────────────────
  paper({
    id: "paper-probatoire_c-math-1",
    exam: "PROBATOIRE_C",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Probatoire C – Mathématiques, sujet type n° 1",
    titleEn: "Probatoire C – Mathematics, model paper no. 1",
    durationMin: 180,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (15 points)",
        titleEn: "Part A – Assessment of resources (15 marks)",
        blocks: [
          {
            topic: "MATH.SECOND_DEGRE",
            titleFr: "Exercice 1 – Second degré (3,5 points)",
            titleEn: "Exercise 1 – Quadratics (3.5 marks)",
            stemFr: "On considère le trinôme P(x) = 2x² − 7x + 3.",
            stemEn: "Consider the quadratic P(x) = 2x² − 7x + 3.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez le discriminant Δ.", en: "1° Compute the discriminant Δ.", ans: 25, sFr: ["Δ = (−7)² − 4 × 2 × 3 = 49 − 24 = 25."], sEn: ["Δ = (−7)² − 4 × 2 × 3 = 49 − 24 = 25."] }),
              mcq({ d: 1, points: 1, fr: "2° Quelles sont les racines de P ?", en: "2° What are the roots of P?", c: ["1/2 et 3", "−1/2 et −3", "1 et 3/2", "2 et 3"], ok: 0, sFr: ["x = (7 ± 5)/4, soit 3 et 1/2."], sEn: ["x = (7 ± 5)/4, i.e. 3 and 1/2."] }),
              num({ d: 2, points: 1.5, fr: "3° Combien d'entiers x vérifient P(x) < 0 ?", en: "3° How many integers x satisfy P(x) < 0?", ans: 2, sFr: ["P est négatif entre ses racines : P(x) < 0 ⇔ 1/2 < x < 3.", "Entiers : 1 et 2, soit 2 entiers."], sEn: ["P is negative between its roots: P(x) < 0 ⇔ 1/2 < x < 3.", "Integers: 1 and 2, i.e. 2 integers."] }),
            ],
          },
          {
            topic: "FM.EQ_TRIGO",
            titleFr: "Exercice 2 – Trigonométrie (3,5 points)",
            titleEn: "Exercise 2 – Trigonometry (3.5 marks)",
            stemFr: "On considère l'expression f(x) = cos x + √3 sin x, pour x réel.",
            stemEn: "Consider f(x) = cos x + √3 sin x, for real x.",
            questions: [
              num({ d: 1, points: 1, fr: "1° f(x) s'écrit r cos(x − φ) avec r > 0. Donnez r.", en: "1° f(x) can be written r cos(x − φ) with r > 0. Give r.", ans: 2, sFr: ["r = √(1² + (√3)²) = √4 = 2."], sEn: ["r = √(1² + (√3)²) = √4 = 2."] }),
              mcq({ d: 2, points: 1, fr: "2° Quelle est la valeur de φ dans [0 ; 2π[ ?", en: "2° What is φ in [0; 2π)?", c: ["π/3", "π/6", "2π/3", "π/4"], ok: 0, sFr: ["cos φ = 1/2 et sin φ = √3/2 : φ = π/3."], sEn: ["cos φ = 1/2 and sin φ = √3/2: φ = π/3."] }),
              num({ d: 3, points: 1.5, fr: "3° On admet f(x) = 2 cos(x − π/3). Combien l'équation f(x) = √2 a-t-elle de solutions dans [0 ; 2π[ ?", en: "3° We admit f(x) = 2 cos(x − π/3). How many solutions does f(x) = √2 have in [0; 2π)?", ans: 2, sFr: ["cos(x − π/3) = √2/2 ⇔ x − π/3 = ±π/4 + 2kπ.", "Dans [0 ; 2π[ : x = π/12 et x = 7π/12, soit 2 solutions."], sEn: ["cos(x − π/3) = √2/2 ⇔ x − π/3 = ±π/4 + 2kπ.", "In [0; 2π): x = π/12 and x = 7π/12, i.e. 2 solutions."] }),
            ],
          },
          {
            topic: "MATH.VECT_BARY",
            titleFr: "Exercice 3 – Barycentre (4 points)",
            titleEn: "Exercise 3 – Barycentre (4 marks)",
            stemFr: "Dans un repère orthonormé, on donne A(0 ; 0), B(6 ; 0) et C(0 ; 3). G est le barycentre des points pondérés (A ; 1), (B ; 2), (C ; 3). Les points A, B et C sont placés sur la figure ci-dessous.",
            stemEn: "In an orthonormal frame, A(0; 0), B(6; 0) and C(0; 3). G is the barycentre of the weighted points (A; 1), (B; 2), (C; 3). Points A, B and C are plotted in the figure below.",
            figure: F_BARY,
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez l'abscisse de G.", en: "1° Compute the x-coordinate of G.", ans: 2, sFr: ["x_G = (1 × 0 + 2 × 6 + 3 × 0)/6 = 12/6 = 2."], sEn: ["x_G = (1 × 0 + 2 × 6 + 3 × 0)/6 = 12/6 = 2."] }),
              num({ d: 1, points: 1, fr: "2° Calculez l'ordonnée de G.", en: "2° Compute the y-coordinate of G.", ans: 1.5, sFr: ["y_G = (0 + 0 + 3 × 3)/6 = 9/6 = 1,5."], sEn: ["y_G = (0 + 0 + 3 × 3)/6 = 9/6 = 1.5."] }),
              mcq({ d: 2, points: 2, fr: "3° Quel est l'ensemble des points M tels que ‖MA + 2MB + 3MC‖ = 12 (vecteurs) ?", en: "3° What is the set of points M such that ‖MA + 2MB + 3MC‖ = 12 (vectors)?", c: [{ fr: "Le cercle de centre G et de rayon 2", en: "The circle with centre G and radius 2" }, { fr: "Le cercle de centre G et de rayon 12", en: "The circle with centre G and radius 12" }, { fr: "La médiatrice de [AB]", en: "The perpendicular bisector of [AB]" }, { fr: "Le point G seul", en: "The point G alone" }], ok: 0, sFr: ["MA + 2MB + 3MC = 6 MG (propriété du barycentre).", "6 MG = 12 ⇔ MG = 2 : cercle de centre G, de rayon 2."], sEn: ["MA + 2MB + 3MC = 6 MG (barycentre property).", "6 MG = 12 ⇔ MG = 2: circle with centre G, radius 2."] }),
            ],
          },
          {
            topic: "MATH.DENOMBR",
            titleFr: "Exercice 4 – Dénombrement (4 points)",
            titleEn: "Exercise 4 – Counting (4 marks)",
            stemFr: "Une classe de 1ʳᵉ C compte 30 élèves : 18 filles et 12 garçons.",
            stemEn: "A Lower Sixth C class has 30 students: 18 girls and 12 boys.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Combien de comités de 3 élèves (sans fonction) peut-on former ?", en: "1° How many committees of 3 students (no roles) can be formed?", ans: 4060, sFr: ["C(30 ; 3) = 30 × 29 × 28 / 6 = 4 060."], sEn: ["C(30; 3) = 30 × 29 × 28 / 6 = 4,060."] }),
              num({ d: 2, points: 1.5, fr: "2° Combien de ces comités comptent exactement 2 filles ?", en: "2° How many of these committees have exactly 2 girls?", ans: 1836, sFr: ["C(18 ; 2) × C(12 ; 1) = 153 × 12.", "= 1 836."], sEn: ["C(18; 2) × C(12; 1) = 153 × 12.", "= 1,836."] }),
              num({ d: 2, points: 1.5, fr: "3° Combien de bureaux (président, secrétaire, trésorier, tous différents) peut-on former ?", en: "3° How many boards (president, secretary, treasurer, all different) can be formed?", ans: 24360, sFr: ["Arrangement : A(30 ; 3) = 30 × 29 × 28.", "= 24 360."], sEn: ["Arrangement: A(30; 3) = 30 × 29 × 28.", "= 24,360."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (5 points)",
        titleEn: "Part B – Assessment of skills (5 marks)",
        blocks: [
          {
            topic: "FM.SYSTEMES_PL",
            titleFr: "Situation – Le champ de Foumbot (5 points)",
            titleEn: "Situation – The field in Foumbot (5 marks)",
            stemFr: "Un agriculteur de Foumbot dispose de 10 ha. Il cultive x ha de maïs et y ha de haricot. Il dispose de 28 jours de main-d'œuvre : un hectare de maïs en demande 2, un hectare de haricot 4. Bénéfice par hectare : 300 000 FCFA (maïs), 500 000 FCFA (haricot). Contraintes : x ≥ 0, y ≥ 0, x + y ≤ 10, 2x + 4y ≤ 28. La figure ci-dessous représente les droites (D₁) : x + y = 10 et (D₂) : 2x + 4y = 28.",
            stemEn: "A farmer in Foumbot has 10 ha. He grows x ha of maize and y ha of beans. He has 28 days of labour: one hectare of maize needs 2, one of beans 4. Profit per hectare: 300,000 FCFA (maize), 500,000 FCFA (beans). Constraints: x ≥ 0, y ≥ 0, x + y ≤ 10, 2x + 4y ≤ 28. The figure below shows the lines (D₁): x + y = 10 and (D₂): 2x + 4y = 28.",
            figure: F_FOUMBOT,
            questions: [
              num({ d: 2, points: 2, fr: "Tâche 1 : calculez le bénéfice maximal, en millions de FCFA.", en: "Task 1: compute the maximum profit, in millions of FCFA.", ans: 3.8, tol: 0.001, sFr: ["Sommets du polygone : (0 ; 0), (10 ; 0), (0 ; 7) et (6 ; 4), intersection de x + y = 10 et x + 2y = 14.", "B(10 ; 0) = 3 ; B(0 ; 7) = 3,5 ; B(6 ; 4) = 1,8 + 2 = 3,8 millions : maximum."], sEn: ["Vertices of the polygon: (0; 0), (10; 0), (0; 7) and (6; 4), intersection of x + y = 10 and x + 2y = 14.", "B(10; 0) = 3; B(0; 7) = 3.5; B(6; 4) = 1.8 + 2 = 3.8 million: maximum."] }),
              num({ d: 1, points: 1.5, fr: "Tâche 2 : combien d'hectares de haricot doit-il cultiver pour obtenir ce maximum ?", en: "Task 2: how many hectares of beans should he grow to reach this maximum?", ans: 4, sFr: ["L'optimum est atteint au sommet (6 ; 4) : 4 ha de haricot."], sEn: ["The optimum is at vertex (6; 4): 4 ha of beans."] }),
              essay({ d: 2, fr: "Tâche 3 : l'agriculteur voulait tout planter en haricot. Conseillez-le par écrit.", en: "Task 3: the farmer wanted to plant only beans. Advise him in writing.", rubric: crit(0.5, 0.5, 0.5), sFr: ["Tout en haricot : la main-d'œuvre limite à 7 ha, bénéfice 3,5 millions, et 3 ha restent vides.", "6 ha de maïs et 4 ha de haricot utilisent toute la terre et tout le travail : 3,8 millions, soit 300 000 FCFA de plus."], sEn: ["Beans only: labour limits him to 7 ha, profit 3.5 million, and 3 ha stay empty.", "6 ha of maize and 4 ha of beans use all the land and labour: 3.8 million, i.e. 300,000 FCFA more."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire C – Physique ─────────────────────────────
  paper({
    id: "paper-probatoire_c-phy-1",
    exam: "PROBATOIRE_C",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Probatoire C – Physique, sujet type n° 1",
    titleEn: "Probatoire C – Physics, model paper no. 1",
    durationMin: 180,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "FX.PHY.LENTILLES",
            titleFr: "Exercice 1 – Évaluation des savoirs : lentilles minces (8 points)",
            titleEn: "Exercise 1 – Knowledge: thin lenses (8 marks)",
            stemFr: "La figure ci-dessous représente une lentille convergente L de centre optique O et de foyers F et F' (distance focale f' = OF' = 20 cm), ainsi qu'un objet AB placé à 50 cm devant la lentille.",
            stemEn: "The figure below shows a converging lens L with optical centre O and foci F and F' (focal length f' = OF' = 20 cm), and an object AB placed 50 cm in front of the lens.",
            figure: F_LENTILLE,
            questions: [
              mcq({ d: 1, points: 2, fr: "1° La vergence d'une lentille s'exprime en :", en: "1° The power of a lens is expressed in:", c: [{ fr: "dioptries (δ)", en: "dioptres (δ)" }, { fr: "mètres", en: "metres" }, { fr: "lux", en: "lux" }, { fr: "watts", en: "watts" }], ok: 0, sFr: ["C = 1/f' avec f' en mètres : l'unité est la dioptrie, 1 δ = 1 m⁻¹."], sEn: ["C = 1/f' with f' in metres: the unit is the dioptre, 1 δ = 1 m⁻¹."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : un rayon lumineux passant par le centre optique d'une lentille mince n'est pas dévié.", en: "2° True or false: a light ray passing through the optical centre of a thin lens is not deviated.", ok: true, sFr: ["C'est l'une des trois règles de construction des images. Vrai."], sEn: ["This is one of the three ray-construction rules. True."] }),
              mcq({ d: 2, points: 2, fr: "3° Pour un objet placé au-delà de 2f' devant une lentille convergente, l'image est :", en: "3° For an object placed beyond 2f' in front of a converging lens, the image is:", c: [{ fr: "réelle, renversée et plus petite", en: "real, inverted and smaller" }, { fr: "virtuelle, droite et plus grande", en: "virtual, upright and larger" }, { fr: "réelle, droite et plus grande", en: "real, upright and larger" }, { fr: "à l'infini", en: "at infinity" }], ok: 0, sFr: ["L'image se forme entre F' et 2F' : réelle, renversée, plus petite que l'objet (cas de l'appareil photo)."], sEn: ["The image forms between F' and 2F': real, inverted, smaller than the object (camera case)."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la vergence, en δ, d'une lentille de distance focale f' = 20 cm.", en: "4° Compute the power, in δ, of a lens of focal length f' = 20 cm.", ans: 5, sFr: ["C = 1/f' = 1/0,20 = 5 δ."], sEn: ["C = 1/f' = 1/0.20 = 5 δ."] }),
            ],
          },
          {
            topic: "PHY.ENERGIE",
            titleFr: "Exercice 2 – Application des savoirs : énergie cinétique et freinage (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: kinetic energy and braking (8 marks)",
            stemFr: "Une voiture de masse m = 1 000 kg roule à 72 km/h sur une route horizontale. Le conducteur freine et s'arrête sur 40 m.",
            stemEn: "A car of mass m = 1,000 kg travels at 72 km/h on a level road. The driver brakes and stops over 40 m.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Convertissez la vitesse en m/s.", en: "1° Convert the speed to m/s.", ans: 20, sFr: ["72 / 3,6 = 20 m/s."], sEn: ["72 / 3.6 = 20 m/s."] }),
              num({ d: 1, points: 2, fr: "2° Calculez l'énergie cinétique de la voiture, en kJ.", en: "2° Compute the car's kinetic energy, in kJ.", ans: 200, sFr: ["Ec = ½ m v² = 0,5 × 1 000 × 400 = 200 000 J.", "Ec = 200 kJ."], sEn: ["Ec = ½ m v² = 0.5 × 1,000 × 400 = 200,000 J.", "Ec = 200 kJ."] }),
              num({ d: 2, points: 2, fr: "3° Par le théorème de l'énergie cinétique, calculez l'intensité de la force de freinage supposée constante, en N.", en: "3° Using the work-energy theorem, compute the magnitude of the braking force, assumed constant, in N.", ans: 5000, sFr: ["0 − Ec = −F × d, donc F = Ec / d.", "F = 200 000 / 40 = 5 000 N."], sEn: ["0 − Ec = −F × d, so F = Ec / d.", "F = 200,000 / 40 = 5,000 N."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : sur cette route horizontale, le travail du poids de la voiture est nul.", en: "4° True or false: on this level road, the work done by the car's weight is zero.", ok: true, sFr: ["Le poids est perpendiculaire au déplacement horizontal : W = 0. Vrai."], sEn: ["Weight is perpendicular to the horizontal displacement: W = 0. True."] }),
            ],
          },
          {
            topic: "FS.PHY.CHAMP_ELEC",
            titleFr: "Exercice 3 – Utilisation des savoirs : électron dans un champ uniforme (8 points)",
            titleEn: "Exercise 3 – Using knowledge: electron in a uniform field (8 marks)",
            stemFr: "Deux plaques parallèles distantes de d = 2 cm sont soumises à une tension U = 400 V. Un électron (e = 1,6 × 10⁻¹⁹ C ; m = 9,1 × 10⁻³¹ kg) part sans vitesse de la plaque négative. Le dispositif est schématisé sur la figure ci-dessous.",
            stemEn: "Two parallel plates d = 2 cm apart are at a voltage U = 400 V. An electron (e = 1.6 × 10⁻¹⁹ C; m = 9.1 × 10⁻³¹ kg) leaves the negative plate from rest. The set-up is shown in the figure below.",
            figure: F_PLAQUES,
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez l'intensité du champ électrique E, en V/m.", en: "1° Compute the electric field strength E, in V/m.", ans: 20000, sFr: ["E = U/d = 400 / 0,02 = 20 000 V/m."], sEn: ["E = U/d = 400 / 0.02 = 20,000 V/m."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la force électrique subie par l'électron, en 10⁻¹⁵ N.", en: "2° Compute the electric force on the electron, in 10⁻¹⁵ N.", ans: 3.2, tol: 0.01, sFr: ["F = eE = 1,6 × 10⁻¹⁹ × 2 × 10⁴.", "F = 3,2 × 10⁻¹⁵ N."], sEn: ["F = eE = 1.6 × 10⁻¹⁹ × 2 × 10⁴.", "F = 3.2 × 10⁻¹⁵ N."] }),
              num({ d: 3, points: 2, fr: "3° Calculez la vitesse de l'électron à son arrivée sur la plaque positive, en 10⁷ m/s (à 0,01 près).", en: "3° Compute the electron's speed when it reaches the positive plate, in 10⁷ m/s (to 0.01).", ans: 1.186, tol: 0.01, sFr: ["Théorème de l'énergie cinétique : ½ m v² = eU.", "v = √(2 × 1,6 × 10⁻¹⁹ × 400 / 9,1 × 10⁻³¹) ≈ 1,19 × 10⁷ m/s."], sEn: ["Work-energy theorem: ½ m v² = eU.", "v = √(2 × 1.6 × 10⁻¹⁹ × 400 / 9.1 × 10⁻³¹) ≈ 1.19 × 10⁷ m/s."] }),
              mcq({ d: 1, points: 2, fr: "4° La force électrique qui s'exerce sur l'électron est :", en: "4° The electric force on the electron is:", c: [{ fr: "de sens opposé au champ E", en: "opposite to the field E" }, { fr: "de même sens que E", en: "in the same direction as E" }, { fr: "perpendiculaire à E", en: "perpendicular to E" }, { fr: "nulle", en: "zero" }], ok: 0, sFr: ["F = qE avec q = −e < 0 : F est opposée à E, vers la plaque positive."], sEn: ["F = qE with q = −e < 0: F is opposite to E, towards the positive plate."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (16 points)",
        titleEn: "Part B – Assessment of skills (16 marks)",
        blocks: [
          {
            topic: "FS.PHY.CALORIMETRIE",
            titleFr: "Situation – La glacière de la poissonnière de Limbé (16 points)",
            titleEn: "Situation – The Limbe fish seller's cooler (16 marks)",
            stemFr: "Une poissonnière de Limbé veut refroidir 20 kg de poisson de 28 °C à 4 °C avec de la glace à 0 °C. Capacité thermique massique du poisson : 3,6 kJ·kg⁻¹·°C⁻¹ ; chaleur latente de fusion de la glace : 334 kJ/kg. On suppose que l'eau de fusion reste à 0 °C et que la glacière est parfaitement isolée. Elle n'achète d'habitude que 4 kg de glace.",
            stemEn: "A fish seller in Limbe wants to cool 20 kg of fish from 28 °C to 4 °C with ice at 0 °C. Specific heat capacity of fish: 3.6 kJ·kg⁻¹·°C⁻¹; latent heat of fusion of ice: 334 kJ/kg. Assume the meltwater stays at 0 °C and the cooler is perfectly insulated. She usually buys only 4 kg of ice.",
            questions: [
              num({ d: 1, points: 5, fr: "Tâche 1 : calculez la quantité de chaleur que doit céder le poisson, en kJ.", en: "Task 1: compute the heat the fish must give out, in kJ.", ans: 1728, sFr: ["Q = m c Δθ = 20 × 3,6 × (28 − 4).", "Q = 1 728 kJ."], sEn: ["Q = m c Δθ = 20 × 3.6 × (28 − 4).", "Q = 1,728 kJ."] }),
              num({ d: 2, points: 5, fr: "Tâche 2 : avec Q = 1 728 kJ, calculez la masse de glace qui doit fondre, en kg (à 0,03 près).", en: "Task 2: with Q = 1,728 kJ, compute the mass of ice that must melt, in kg (to 0.03).", ans: 5.17, tol: 0.03, sFr: ["Q = m_glace × L_f, d'où m_glace = 1 728 / 334.", "m_glace ≈ 5,17 kg."], sEn: ["Q = m_ice × L_f, so m_ice = 1,728 / 334.", "m_ice ≈ 5.17 kg."] }),
              essay({ d: 3, fr: "Tâche 3 : ses 4 kg de glace suffisent-ils ? Rédigez-lui un conseil argumenté, en tenant compte des pertes réelles d'une glacière.", en: "Task 3: are her 4 kg of ice enough? Write her reasoned advice, taking into account the real losses of a cooler.", rubric: crit(2, 3, 1), sFr: ["Il faut au moins 5,2 kg de glace dans le cas idéal : 4 kg ne suffisent pas.", "En réalité, la glacière n'est pas parfaitement isolée et le soleil réchauffe la boîte : il faut une marge.", "Conseil : acheter 6 à 7 kg de glace, garder la glacière à l'ombre, fermée, et alterner couches de glace et de poisson."], sEn: ["At least 5.2 kg of ice are needed in the ideal case: 4 kg are not enough.", "In reality, the cooler is not perfectly insulated and the sun warms the box: a margin is needed.", "Advice: buy 6 to 7 kg of ice, keep the cooler shaded and closed, and alternate layers of ice and fish."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire C – Chimie ─────────────────────────────
  paper({
    id: "paper-probatoire_c-chi-1",
    exam: "PROBATOIRE_C",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Probatoire C – Chimie, sujet type n° 1",
    titleEn: "Probatoire C – Chemistry, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Exercice 1 – Évaluation des savoirs : hydrocarbures (8 points)",
            titleEn: "Exercise 1 – Knowledge: hydrocarbons (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° La formule générale des alcanes est :", en: "1° The general formula of alkanes is:", c: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], ok: 0, sFr: ["Les alcanes sont saturés et acycliques : CₙH₂ₙ₊₂."], sEn: ["Alkanes are saturated and acyclic: CₙH₂ₙ₊₂."] }),
              mcq({ d: 2, points: 2, fr: "2° Le nom de CH₃–CH(CH₃)–CH₃ est :", en: "2° The name of CH₃–CH(CH₃)–CH₃ is:", c: ["2-méthylpropane", "butane", "1-méthylpropane", "2-méthylbutane"], ok: 0, sFr: ["Chaîne principale de 3 carbones, méthyle en position 2 : 2-méthylpropane."], sEn: ["Main chain of 3 carbons, methyl on carbon 2: 2-methylpropane."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : les alcènes décolorent l'eau de brome.", en: "3° True or false: alkenes decolourise bromine water.", ok: true, sFr: ["Addition du dibrome sur la double liaison : l'eau de brome se décolore. Vrai."], sEn: ["Bromine adds across the double bond: bromine water decolourises. True."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la masse molaire du propène C₃H₆, en g/mol (C = 12, H = 1).", en: "4° Compute the molar mass of propene C₃H₆, in g/mol (C = 12, H = 1).", ans: 42, sFr: ["M = 3 × 12 + 6 × 1 = 42 g/mol."], sEn: ["M = 3 × 12 + 6 × 1 = 42 g/mol."] }),
            ],
          },
          {
            topic: "CHI.MOLE",
            titleFr: "Exercice 2 – Application des savoirs : préparation d'une solution (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: making a solution (8 marks)",
            stemFr: "On dissout 5,85 g de chlorure de sodium NaCl (M = 58,5 g/mol) dans de l'eau pour obtenir 500 mL de solution S.",
            stemEn: "5.85 g of sodium chloride NaCl (M = 58.5 g/mol) are dissolved in water to make 500 mL of solution S.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez la quantité de matière de NaCl dissoute, en mol.", en: "1° Compute the amount of NaCl dissolved, in mol.", ans: 0.1, sFr: ["n = m/M = 5,85 / 58,5 = 0,1 mol."], sEn: ["n = m/M = 5.85 / 58.5 = 0.1 mol."] }),
              num({ d: 1, points: 2, fr: "2° Calculez la concentration molaire de S, en mol/L.", en: "2° Compute the molar concentration of S, in mol/L.", ans: 0.2, sFr: ["C = n/V = 0,1 / 0,5 = 0,2 mol/L."], sEn: ["C = n/V = 0.1 / 0.5 = 0.2 mol/L."] }),
              num({ d: 2, points: 2, fr: "3° Quel volume de S (C = 0,2 mol/L) faut-il prélever pour préparer 100 mL de solution à 0,05 mol/L ? (en mL)", en: "3° What volume of S (C = 0.2 mol/L) must be taken to prepare 100 mL of solution at 0.05 mol/L? (in mL)", ans: 25, sFr: ["Dilution : C × V = C' × V'.", "V = 0,05 × 100 / 0,2 = 25 mL."], sEn: ["Dilution: C × V = C' × V'.", "V = 0.05 × 100 / 0.2 = 25 mL."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la concentration massique de S, en g/L.", en: "4° Compute the mass concentration of S, in g/L.", ans: 11.7, tol: 0.01, sFr: ["Cm = m/V = 5,85 / 0,5 = 11,7 g/L."], sEn: ["Cm = m/V = 5.85 / 0.5 = 11.7 g/L."] }),
            ],
          },
          {
            topic: "CHI.REDOX",
            titleFr: "Exercice 3 – Utilisation des savoirs : fer et ions cuivre (8 points)",
            titleEn: "Exercise 3 – Using knowledge: iron and copper ions (8 marks)",
            stemFr: "On plonge 2,8 g de poudre de fer (M = 56 g/mol) dans un excès de solution de sulfate de cuivre. La réaction est : Fe + Cu²⁺ → Fe²⁺ + Cu. M(Cu) = 63,5 g/mol.",
            stemEn: "2.8 g of iron powder (M = 56 g/mol) are added to excess copper sulfate solution. The reaction is: Fe + Cu²⁺ → Fe²⁺ + Cu. M(Cu) = 63.5 g/mol.",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Quel est l'oxydant dans cette réaction ?", en: "1° What is the oxidant in this reaction?", c: ["Cu²⁺", "Fe", "Fe²⁺", "Cu"], ok: 0, sFr: ["Cu²⁺ capte 2 électrons : Cu²⁺ + 2e⁻ → Cu. C'est l'oxydant."], sEn: ["Cu²⁺ gains 2 electrons: Cu²⁺ + 2e⁻ → Cu. It is the oxidant."] }),
              num({ d: 1, points: 2, fr: "2° Calculez la quantité de fer, en mol.", en: "2° Compute the amount of iron, in mol.", ans: 0.05, sFr: ["n = 2,8 / 56 = 0,05 mol."], sEn: ["n = 2.8 / 56 = 0.05 mol."] }),
              num({ d: 2, points: 2, fr: "3° Calculez la masse de cuivre déposée, en g (à 0,01 près).", en: "3° Compute the mass of copper deposited, in g (to 0.01).", ans: 3.175, tol: 0.01, sFr: ["n(Cu) = n(Fe) = 0,05 mol.", "m = 0,05 × 63,5 ≈ 3,18 g."], sEn: ["n(Cu) = n(Fe) = 0.05 mol.", "m = 0.05 × 63.5 ≈ 3.18 g."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : le fer est oxydé au cours de cette réaction.", en: "4° True or false: iron is oxidised in this reaction.", ok: true, sFr: ["Fe → Fe²⁺ + 2e⁻ : le fer perd des électrons, il est oxydé. Vrai."], sEn: ["Fe → Fe²⁺ + 2e⁻: iron loses electrons, it is oxidised. True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (16 points)",
        titleEn: "Part B – Assessment of skills (16 marks)",
        blocks: [
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Situation 1 – L'eau du puits (8 points)",
            titleEn: "Situation 1 – The well water (8 marks)",
            stemFr: "L'eau d'un puits de quartier a un goût métallique. On dose 20 mL de cette eau par une solution de permanganate de potassium à 2,0 × 10⁻³ mol/L ; l'équivalence est atteinte pour 8,0 mL. Équation : MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. M(Fe) = 56 g/mol. Valeur guide pour l'eau de boisson : 0,3 mg de fer par litre. Le montage du dosage est schématisé sur la figure ci-dessous.",
            stemEn: "Water from a neighbourhood well tastes metallic. 20 mL of it is titrated with potassium permanganate at 2.0 × 10⁻³ mol/L; equivalence is reached at 8.0 mL. Equation: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. M(Fe) = 56 g/mol. Guide value for drinking water: 0.3 mg of iron per litre. The titration set-up is shown in the figure below.",
            figure: F_DOSAGE_FE,
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez la concentration en ions Fe²⁺ de l'eau, en mmol/L.", en: "Task 1: compute the Fe²⁺ concentration of the water, in mmol/L.", ans: 4, tol: 0.01, sFr: ["n(MnO₄⁻) = 2,0 × 10⁻³ × 8,0 × 10⁻³ = 1,6 × 10⁻⁵ mol ; n(Fe²⁺) = 5 × 1,6 × 10⁻⁵ = 8,0 × 10⁻⁵ mol.", "C = 8,0 × 10⁻⁵ / 0,020 = 4,0 × 10⁻³ mol/L = 4 mmol/L."], sEn: ["n(MnO₄⁻) = 2.0 × 10⁻³ × 8.0 × 10⁻³ = 1.6 × 10⁻⁵ mol; n(Fe²⁺) = 5 × 1.6 × 10⁻⁵ = 8.0 × 10⁻⁵ mol.", "C = 8.0 × 10⁻⁵ / 0.020 = 4.0 × 10⁻³ mol/L = 4 mmol/L."] }),
              essay({ d: 2, fr: "Tâche 2 : cette eau respecte-t-elle la valeur guide ? Rédigez un avis pour le chef de quartier.", en: "Task 2: does this water meet the guide value? Write an opinion for the neighbourhood chief.", rubric: crit(1, 2, 1), sFr: ["Concentration massique : 4,0 × 10⁻³ × 56 = 0,224 g/L = 224 mg/L.", "C'est environ 750 fois la valeur guide de 0,3 mg/L.", "Avis : déconseiller cette eau pour la boisson, faire analyser le puits et prévoir un traitement (aération, filtration) ou une autre source."], sEn: ["Mass concentration: 4.0 × 10⁻³ × 56 = 0.224 g/L = 224 mg/L.", "That is about 750 times the 0.3 mg/L guide value.", "Opinion: advise against drinking this water, have the well analysed and plan treatment (aeration, filtration) or another source."] }),
            ],
          },
          {
            topic: "FS.CHI.PILES",
            titleFr: "Situation 2 – Cuivrer un bijou (8 points)",
            titleEn: "Situation 2 – Copper-plating a jewel (8 marks)",
            stemFr: "Un artisan de Foumban veut recouvrir un bracelet de cuivre par électrolyse dans une solution de sulfate de cuivre, avec une électrode de cuivre. Il fait passer I = 0,5 A pendant 30 min. F = 96 500 C/mol ; M(Cu) = 63,5 g/mol. Le montage d'électrolyse est schématisé sur la figure ci-dessous (la polarité du générateur G n'est pas indiquée).",
            stemEn: "A craftsman in Foumban wants to coat a bracelet with copper by electrolysis in copper sulfate solution, with a copper electrode. He passes I = 0.5 A for 30 min. F = 96,500 C/mol; M(Cu) = 63.5 g/mol. The electrolysis set-up is shown in the figure below (the polarity of generator G is not shown).",
            figure: F_CUIVRAGE,
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez la masse de cuivre déposée sur le bracelet, en g (à 0,005 près).", en: "Task 1: compute the mass of copper deposited on the bracelet, in g (to 0.005).", ans: 0.296, tol: 0.005, sFr: ["Q = I t = 0,5 × 1 800 = 900 C ; n(e⁻) = 900 / 96 500 ≈ 9,33 × 10⁻³ mol.", "Cu²⁺ + 2e⁻ → Cu : n(Cu) ≈ 4,66 × 10⁻³ mol, m ≈ 0,296 g."], sEn: ["Q = I t = 0.5 × 1,800 = 900 C; n(e⁻) = 900 / 96,500 ≈ 9.33 × 10⁻³ mol.", "Cu²⁺ + 2e⁻ → Cu: n(Cu) ≈ 4.66 × 10⁻³ mol, m ≈ 0.296 g."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez à l'artisan à quelle borne du générateur relier le bracelet et pourquoi la concentration de la solution reste constante.", en: "Task 2: explain to the craftsman which terminal of the generator to connect the bracelet to and why the solution's concentration stays constant.", rubric: crit(1, 2, 1), sFr: ["Le dépôt de cuivre est une réduction (Cu²⁺ + 2e⁻ → Cu) : elle a lieu à la cathode, reliée au pôle négatif ; le bracelet doit être la cathode.", "À l'anode en cuivre : Cu → Cu²⁺ + 2e⁻ ; il se forme autant d'ions Cu²⁺ qu'il en disparaît à la cathode.", "La concentration en Cu²⁺ reste donc constante (électrolyse à anode soluble)."], sEn: ["Copper deposition is a reduction (Cu²⁺ + 2e⁻ → Cu): it occurs at the cathode, connected to the negative pole; the bracelet must be the cathode.", "At the copper anode: Cu → Cu²⁺ + 2e⁻; as many Cu²⁺ ions form as disappear at the cathode.", "So the Cu²⁺ concentration stays constant (soluble-anode electrolysis)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire C – Philosophie ─────────────────────────────
  paper({
    id: "paper-probatoire_c-philo-1",
    exam: "PROBATOIRE_C",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Probatoire C – Philosophie, sujet type n° 1",
    titleEn: "Probatoire C – Philosophy, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FL.PHILO.NOTIONS",
            titleFr: "Exercice 1 – Définitions des notions (3 points)",
            titleEn: "Exercise 1 – Definitions of notions (3 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° La conscience est :", en: "1° Consciousness is:", c: [{ fr: "la connaissance que l'esprit a de lui-même et du monde", en: "the knowledge the mind has of itself and of the world" }, { fr: "l'ensemble des réflexes du corps", en: "the set of the body's reflexes" }, { fr: "l'obéissance aux lois", en: "obedience to the law" }, { fr: "la mémoire seule", en: "memory alone" }], ok: 0, sFr: ["Être conscient, c'est savoir que l'on pense, que l'on agit, et percevoir le monde."], sEn: ["To be conscious is to know that one thinks and acts, and to perceive the world."] }),
              mcq({ d: 1, points: 1, fr: "2° L'autonomie désigne :", en: "2° Autonomy means:", c: [{ fr: "le fait de se donner à soi-même sa propre loi", en: "giving oneself one's own law" }, { fr: "le fait de faire tout ce qui plaît", en: "doing whatever one likes" }, { fr: "la soumission à un maître", en: "submission to a master" }, { fr: "l'isolement total", en: "total isolation" }], ok: 0, sFr: ["Auto-nomos : obéir à une règle que l'on s'est donnée par la raison."], sEn: ["Auto-nomos: obeying a rule one has given oneself through reason."] }),
              mcq({ d: 1, points: 1, fr: "3° L'opinion se distingue du savoir parce qu'elle :", en: "3° Opinion differs from knowledge because it:", c: [{ fr: "n'est pas justifiée de façon rigoureuse", en: "is not rigorously justified" }, { fr: "est toujours fausse", en: "is always false" }, { fr: "est démontrée", en: "is proven" }, { fr: "est partagée par tous", en: "is shared by everyone" }], ok: 0, sFr: ["L'opinion peut être vraie, mais elle n'est pas fondée sur une démonstration ou une preuve."], sEn: ["An opinion may be true, but it is not grounded in proof or demonstration."] }),
            ],
          },
          {
            topic: "FL.PHILO.TEXTE",
            titleFr: "Exercice 2 – Questions sur le texte (6 points)",
            titleEn: "Exercise 2 – Questions on the text (6 marks)",
            stemFr: "Texte : « Être libre, ce n'est pas faire tout ce qui nous passe par la tête. Celui qui obéit à chacun de ses désirs est l'esclave de ses humeurs : aujourd'hui la colère le pousse, demain la peur le retient. La vraie liberté commence lorsque je me donne à moi-même une règle que ma raison approuve. Alors je ne subis plus, je choisis. Mais choisir, c'est aussi répondre de ses actes : nul ne peut se dire libre et accuser ensuite le destin, les ancêtres ou la société de tout ce qu'il a fait. La liberté et la responsabilité sont les deux faces d'une même pièce. »",
            stemEn: "Text: “To be free is not to do whatever comes into our heads. Whoever obeys each of his desires is the slave of his moods: today anger drives him, tomorrow fear holds him back. True freedom begins when I give myself a rule that my reason approves. Then I no longer undergo, I choose. But to choose is also to answer for one's acts: no one can call himself free and then blame fate, the ancestors or society for all he has done. Freedom and responsibility are two sides of the same coin.”",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quel est le thème du texte ?", en: "1° What is the theme of the text?", c: [{ fr: "La liberté et la responsabilité", en: "Freedom and responsibility" }, { fr: "La colère", en: "Anger" }, { fr: "Le culte des ancêtres", en: "Ancestor worship" }, { fr: "Le pouvoir politique", en: "Political power" }], ok: 0, sFr: ["Le texte définit la vraie liberté et la relie à la responsabilité."], sEn: ["The text defines true freedom and links it to responsibility."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Quelle est la thèse de l'auteur ?", en: "2° What is the author's thesis?", c: [{ fr: "La vraie liberté est l'obéissance à une règle rationnelle qu'on se donne, et elle implique la responsabilité", en: "True freedom is obeying a rational rule one gives oneself, and it implies responsibility" }, { fr: "Être libre, c'est suivre ses désirs", en: "To be free is to follow one's desires" }, { fr: "La société est responsable de nos actes", en: "Society is responsible for our acts" }, { fr: "La liberté n'existe pas", en: "Freedom does not exist" }], ok: 0, sFr: ["« La vraie liberté commence lorsque je me donne à moi-même une règle que ma raison approuve » ; elle va avec la responsabilité."], sEn: ["“True freedom begins when I give myself a rule that my reason approves”; it goes with responsibility."] }),
              tf({ d: 1, points: 1.5, fr: "3° Vrai ou faux : pour l'auteur, celui qui obéit à tous ses désirs est libre.", en: "3° True or false: for the author, whoever obeys all his desires is free.", ok: false, sFr: ["Il est « l'esclave de ses humeurs ». Faux."], sEn: ["He is “the slave of his moods”. False."] }),
              essay({ d: 2, fr: "4° Expliquez la dernière phrase du texte.", en: "4° Explain the last sentence of the text.", rubric: [["sens", "Sens de la phrase restitué", "Meaning of the sentence rendered", 1], ["exemple", "Exemple pertinent", "Relevant example", 0.5]], sFr: ["Si je choisis librement, je suis l'auteur de mes actes : je dois en répondre. Liberté et responsabilité ne se séparent pas.", "Exemple : l'élève qui choisit de ne pas réviser ne peut accuser ni le professeur ni la sorcellerie de son échec."], sEn: ["If I choose freely, I am the author of my acts: I must answer for them. Freedom and responsibility cannot be separated.", "Example: a student who chooses not to revise cannot blame the teacher or witchcraft for failing."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences : agir compétent (9 points + 2 points de présentation)",
        titleEn: "Part B – Assessment of skills: competent action (9 marks + 2 marks for presentation)",
        blocks: [
          {
            topic: "FL.PHILO.AGIR_COMPETENT",
            titleFr: "Situation – Les épreuves « fuitées » (11 points)",
            titleEn: "Situation – The “leaked” papers (11 marks)",
            stemFr: "À une semaine du Probatoire, ton ami Junior te propose d'acheter ensemble des épreuves qui auraient « fuité » sur les réseaux sociaux. « Tout le monde le fait, dit-il, et de toute façon ce n'est pas nous qui les avons volées. »",
            stemEn: "One week before the Probatoire, your friend Junior suggests buying together papers that have supposedly “leaked” on social media. “Everyone does it,” he says, “and anyway we are not the ones who stole them.”",
            questions: [
              essay({ d: 2, fr: "Tâche 1 : formulez le problème philosophique que pose cette situation.", en: "Task 1: state the philosophical problem raised by this situation.", rubric: [["probleme", "Problème clairement formulé", "Problem clearly stated", 2], ["notions", "Notions mobilisées (liberté, responsabilité, morale)", "Notions used (freedom, responsibility, morality)", 1]], sFr: ["Problème : peut-on se dire libre et innocent en suivant ce que « tout le monde fait », alors que l'on choisit de profiter d'une fraude ?", "Notions : liberté, responsabilité, conscience morale, justice."], sEn: ["Problem: can one claim to be free and innocent by following what “everyone does”, while choosing to benefit from fraud?", "Notions: freedom, responsibility, moral conscience, justice."] }),
              essay({ d: 3, fr: "Tâche 2 : examinez les arguments de Junior et opposez-leur des arguments philosophiques.", en: "Task 2: examine Junior's arguments and answer them with philosophical arguments.", rubric: [["analyse", "Analyse des arguments de Junior", "Analysis of Junior's arguments", 1.5], ["contre", "Contre-arguments pertinents et fondés", "Relevant, grounded counter-arguments", 2], ["reference", "Référence philosophique pertinente", "Relevant philosophical reference", 0.5]], sFr: ["« Tout le monde le fait » : le nombre ne fonde pas le droit ; c'est suivre l'opinion, pas la raison.", "« Ce n'est pas nous qui les avons volées » : acheter, c'est participer et encourager la fraude ; je suis responsable de mon choix (le texte de la partie A).", "Kant : agis de telle sorte que la règle de ton action puisse valoir pour tous ; si tous trichent, le diplôme ne vaut plus rien."], sEn: ["“Everyone does it”: numbers do not make something right; it follows opinion, not reason.", "“We are not the ones who stole them”: buying means taking part in and encouraging fraud; I am responsible for my choice (the part A text).", "Kant: act so that the rule of your action could hold for all; if everyone cheats, the diploma is worthless."] }),
              essay({ d: 2, fr: "Tâche 3 : dites ce que vous allez faire et répondez à Junior dans un court message argumenté. La présentation de la copie est notée ici.", en: "Task 3: say what you will do and answer Junior in a short reasoned message. The presentation of the paper is marked here.", rubric: [["decision", "Décision claire et justifiée", "Clear, justified decision", 2], ["presentation", "Présentation : lisibilité, orthographe, paragraphes", "Presentation: legibility, spelling, paragraphs", 2]], sFr: ["Décision : refuser d'acheter, réviser avec Junior et lui proposer un groupe de travail.", "Message : « Un diplôme acheté ne t'apprend rien ; et ces sujets sont souvent faux. Révisons ensemble : notre réussite sera vraiment la nôtre. »"], sEn: ["Decision: refuse to buy, revise with Junior and suggest a study group.", "Message: “A bought diploma teaches you nothing, and these papers are often fake. Let's revise together: our success will truly be ours.”"] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire C – Informatique ─────────────────────────────
  paper({
    id: "paper-probatoire_c-info-1",
    exam: "PROBATOIRE_C",
    subject: "INFO",
    kind: "PAPER",
    titleFr: "Probatoire C – Informatique, sujet type n° 1",
    titleEn: "Probatoire C – Computer science, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie I – Environnement numérique (5 points)",
        titleEn: "Part I – Digital environment (5 marks)",
        blocks: [
          {
            topic: "FS.INFO.CODAGE",
            titleFr: "Exercice 1 – Codage de l'information (2,5 points)",
            titleEn: "Exercise 1 – Data representation (2.5 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Convertissez le nombre binaire 11010110 en décimal.", en: "1° Convert the binary number 11010110 to decimal.", ans: 214, sFr: ["128 + 64 + 16 + 4 + 2.", "= 214."], sEn: ["128 + 64 + 16 + 4 + 2.", "= 214."] }),
              num({ d: 1, points: 1, fr: "2° Convertissez le nombre hexadécimal 2F en décimal.", en: "2° Convert the hexadecimal number 2F to decimal.", ans: 47, sFr: ["2 × 16 + 15 = 47."], sEn: ["2 × 16 + 15 = 47."] }),
            ],
          },
          {
            topic: "FS.INFO.CITOYEN",
            titleFr: "Exercice 2 – Sécurité et citoyenneté numérique (2,5 points)",
            titleEn: "Exercise 2 – Security and digital citizenship (2.5 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Lequel de ces mots de passe est le plus sûr ?", en: "1° Which of these passwords is the safest?", c: ["T4m!b@-Ngo#27", "123456", "motdepasse", "Paul2008"], ok: 0, sFr: ["Il est long et mêle majuscules, minuscules, chiffres et symboles, sans mot du dictionnaire ni date facile."], sEn: ["It is long and mixes upper and lower case, digits and symbols, with no dictionary word or easy date."] }),
              tf({ d: 1, points: 1.5, fr: "2° Vrai ou faux : un message qui demande de « confirmer son code Mobile Money » par un lien est probablement une tentative d'hameçonnage.", en: "2° True or false: a message asking you to “confirm your Mobile Money PIN” through a link is probably a phishing attempt.", ok: true, sFr: ["Aucun opérateur ne demande le code secret par message : c'est de l'hameçonnage (phishing). Vrai."], sEn: ["No operator asks for a secret PIN by message: this is phishing. True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie II – Systèmes d'information : le tableur (7 points)",
        titleEn: "Part II – Information systems: the spreadsheet (7 marks)",
        blocks: [
          {
            topic: "FS.INFO.TABLEUR",
            titleFr: "Exercice 3 – Feuille de notes (7 points)",
            titleEn: "Exercise 3 – Marks sheet (7 marks)",
            stemFr: "Dans une feuille de calcul, les cellules B2 à B6 contiennent les notes 12 ; 8 ; 15 ; 10 ; 9.",
            stemEn: "In a spreadsheet, cells B2 to B6 contain the marks 12; 8; 15; 10; 9.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quelle formule calcule la moyenne de ces notes ?", en: "1° Which formula computes the mean of these marks?", c: ["=MOYENNE(B2:B6)", "=SOMME(B2:B6)", "=MOYENNE(B2;B6)", "MOYENNE=B2:B6"], ok: 0, sFr: ["Une formule commence par = ; la plage B2 à B6 s'écrit B2:B6."], sEn: ["A formula starts with =; the range B2 to B6 is written B2:B6."] }),
              num({ d: 1, points: 1.5, fr: "2° Quel résultat affiche =MOYENNE(B2:B6) ?", en: "2° What does =MOYENNE(B2:B6) display?", ans: 10.8, tol: 0.01, sFr: ["(12 + 8 + 15 + 10 + 9) / 5 = 54 / 5 = 10,8."], sEn: ["(12 + 8 + 15 + 10 + 9) / 5 = 54 / 5 = 10.8."] }),
              num({ d: 2, points: 2, fr: "3° Quel résultat affiche =NB.SI(B2:B6;\">=10\") ?", en: "3° What does =NB.SI(B2:B6;\">=10\") (COUNTIF) display?", ans: 3, sFr: ["Notes ≥ 10 : 12, 15 et 10.", "Résultat : 3."], sEn: ["Marks ≥ 10: 12, 15 and 10.", "Result: 3."] }),
              mcq({ d: 2, points: 2, fr: "4° En C2, on veut afficher « Admis » si B2 ≥ 10, sinon « Échec ». Quelle formule ?", en: "4° In C2, display “Admis” if B2 ≥ 10, otherwise “Échec”. Which formula?", c: ["=SI(B2>=10;\"Admis\";\"Échec\")", "=SI(B2>10;\"Échec\";\"Admis\")", "=NB.SI(B2;\"Admis\")", "=SI(\"Admis\";B2>=10)"], ok: 0, sFr: ["Syntaxe : =SI(condition ; valeur si vrai ; valeur si faux)."], sEn: ["Syntax: =IF(condition; value if true; value if false)."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie III – Algorithmique et programmation (8 points)",
        titleEn: "Part III – Algorithms and programming (8 marks)",
        blocks: [
          {
            topic: "FS.INFO.PROG",
            titleFr: "Exercice 4 – Boucles (8 points)",
            titleEn: "Exercise 4 – Loops (8 marks)",
            stemFr: "Algorithme A : lire n ; f ← 1 ; pour i allant de 1 à n faire f ← f × i ; afficher f. Algorithme B : x ← 100 ; c ← 0 ; tant que x > 1 faire x ← x div 2 ; c ← c + 1 ; fin tant que ; afficher c (div est la division entière).",
            stemEn: "Algorithm A: read n; f ← 1; for i from 1 to n do f ← f × i; display f. Algorithm B: x ← 100; c ← 0; while x > 1 do x ← x div 2; c ← c + 1; end while; display c (div is integer division).",
            questions: [
              num({ d: 1, points: 2, fr: "1° Qu'affiche l'algorithme A pour n = 5 ?", en: "1° What does algorithm A display for n = 5?", ans: 120, sFr: ["f = 1 × 2 × 3 × 4 × 5 = 120."], sEn: ["f = 1 × 2 × 3 × 4 × 5 = 120."] }),
              mcq({ d: 1, points: 2, fr: "2° Que calcule l'algorithme A ?", en: "2° What does algorithm A compute?", c: [{ fr: "La factorielle de n", en: "n factorial" }, { fr: "La somme des entiers de 1 à n", en: "The sum of integers 1 to n" }, { fr: "La puissance n de 2", en: "2 to the power n" }, { fr: "Le carré de n", en: "n squared" }], ok: 0, sFr: ["f = 1 × 2 × … × n = n!."], sEn: ["f = 1 × 2 × … × n = n!."] }),
              num({ d: 2, points: 2, fr: "3° Qu'affiche l'algorithme B ?", en: "3° What does algorithm B display?", ans: 6, sFr: ["x : 100 → 50 → 25 → 12 → 6 → 3 → 1.", "6 passages dans la boucle : c = 6."], sEn: ["x: 100 → 50 → 25 → 12 → 6 → 3 → 1.", "6 passes through the loop: c = 6."] }),
              essay({ d: 2, fr: "4° Traduisez l'algorithme A en une fonction C long factorielle(int n).", en: "4° Translate algorithm A into a C function long factorielle(int n).", rubric: [["boucle", "Boucle for correcte", "Correct for loop", 1], ["init", "Initialisation f = 1 et retour", "Initialisation f = 1 and return", 1]], sFr: ["long factorielle(int n) { long f = 1; for (int i = 1; i <= n; i++) f = f * i; return f; }"], sEn: ["long factorielle(int n) { long f = 1; for (int i = 1; i <= n; i++) f = f * i; return f; }"] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire D – Mathématiques ─────────────────────────────
  paper({
    id: "paper-probatoire_d-math-1",
    exam: "PROBATOIRE_D",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Probatoire D – Mathématiques, sujet type n° 1",
    titleEn: "Probatoire D – Mathematics, model paper no. 1",
    durationMin: 180,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (15 points)",
        titleEn: "Part A – Assessment of resources (15 marks)",
        blocks: [
          {
            topic: "FM.FONC_RAT",
            titleFr: "Exercice 1 – Fonction rationnelle (4 points)",
            titleEn: "Exercise 1 – Rational function (4 marks)",
            stemFr: "Soit f la fonction définie sur ℝ \\ {1} par f(x) = (2x + 1)/(x − 1), de courbe (C).",
            stemEn: "Let f be defined on ℝ \\ {1} by f(x) = (2x + 1)/(x − 1), with curve (C).",
            questions: [
              num({ d: 1, points: 1, fr: "1° (C) admet une asymptote verticale d'équation x = a. Donnez a.", en: "1° (C) has a vertical asymptote x = a. Give a.", ans: 1, sFr: ["Le dénominateur s'annule en 1 et le numérateur y vaut 3 ≠ 0 : x = 1."], sEn: ["The denominator vanishes at 1 and the numerator is 3 ≠ 0 there: x = 1."] }),
              num({ d: 1, points: 1, fr: "2° (C) admet une asymptote horizontale d'équation y = b. Donnez b.", en: "2° (C) has a horizontal asymptote y = b. Give b.", ans: 2, sFr: ["En ±∞, f(x) a la limite du rapport des termes de plus haut degré : 2x/x = 2."], sEn: ["At ±∞, f(x) tends to the ratio of leading terms: 2x/x = 2."] }),
              num({ d: 2, points: 1, fr: "3° Calculez f'(2).", en: "3° Compute f'(2).", ans: -3, sFr: ["f'(x) = (2(x − 1) − (2x + 1))/(x − 1)² = −3/(x − 1)².", "f'(2) = −3."], sEn: ["f'(x) = (2(x − 1) − (2x + 1))/(x − 1)² = −3/(x − 1)².", "f'(2) = −3."] }),
              mcq({ d: 2, points: 1, fr: "4° Le centre de symétrie de (C) est :", en: "4° The centre of symmetry of (C) is:", c: ["(1 ; 2)", "(2 ; 1)", "(−1 ; 2)", "(0 ; 0)"], ok: 0, sFr: ["Le centre est l'intersection des asymptotes x = 1 et y = 2."], sEn: ["The centre is the intersection of the asymptotes x = 1 and y = 2."] }),
            ],
          },
          {
            topic: "FM.GRAPHES",
            titleFr: "Exercice 2 – Graphes (3,5 points)",
            titleEn: "Exercise 2 – Graphs (3.5 marks)",
            stemFr: "Six quartiers A, B, C, D, E, F sont reliés par des pistes : AB, BC, CD, DE, EF, FA et CF. Le graphe est représenté sur la figure ci-dessous.",
            stemEn: "Six districts A, B, C, D, E, F are linked by tracks: AB, BC, CD, DE, EF, FA and CF. The graph is drawn in the figure below.",
            figure: F_HEXA,
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez la somme des degrés des sommets.", en: "1° Compute the sum of the degrees of the vertices.", ans: 14, sFr: ["Degrés : A 2, B 2, C 3, D 2, E 2, F 3.", "Somme = 14 = 2 × 7 arêtes."], sEn: ["Degrees: A 2, B 2, C 3, D 2, E 2, F 3.", "Sum = 14 = 2 × 7 edges."] }),
              tf({ d: 1, points: 1, fr: "2° Vrai ou faux : il existe un graphe dont la somme des degrés est un nombre impair.", en: "2° True or false: there is a graph whose sum of degrees is odd.", ok: false, sFr: ["Chaque arête compte deux fois : la somme des degrés vaut 2 × (nombre d'arêtes), toujours paire. Faux."], sEn: ["Each edge counts twice: the sum of degrees is 2 × (number of edges), always even. False."] }),
              mcq({ d: 2, points: 1.5, fr: "3° Un agent veut parcourir chaque piste une seule fois. Que peut-on dire ?", en: "3° An agent wants to travel each track exactly once. What can be said?", c: [{ fr: "C'est possible en partant de C et en arrivant en F (ou l'inverse)", en: "It is possible starting at C and ending at F (or the reverse)" }, { fr: "C'est possible en revenant au point de départ", en: "It is possible returning to the starting point" }, { fr: "C'est impossible", en: "It is impossible" }, { fr: "Il faut partir de A", en: "He must start at A" }], ok: 0, sFr: ["Graphe connexe avec exactement deux sommets de degré impair, C et F.", "Il existe une chaîne eulérienne de C à F, mais pas de cycle eulérien."], sEn: ["Connected graph with exactly two odd-degree vertices, C and F.", "There is an Euler path from C to F, but no Euler circuit."] }),
            ],
          },
          {
            topic: "MATH.SUITES1",
            titleFr: "Exercice 3 – Suites arithmétiques et géométriques (3,5 points)",
            titleEn: "Exercise 3 – Arithmetic and geometric sequences (3.5 marks)",
            stemFr: "(uₙ) est arithmétique de premier terme u₀ = 5 et de raison 3 ; (vₙ) est géométrique de premier terme v₀ = 2 et de raison 3.",
            stemEn: "(uₙ) is arithmetic with first term u₀ = 5 and common difference 3; (vₙ) is geometric with first term v₀ = 2 and ratio 3.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez u₁₀.", en: "1° Compute u₁₀.", ans: 35, sFr: ["u₁₀ = u₀ + 10 × 3 = 5 + 30 = 35."], sEn: ["u₁₀ = u₀ + 10 × 3 = 5 + 30 = 35."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez S = u₀ + u₁ + … + u₁₀.", en: "2° Compute S = u₀ + u₁ + … + u₁₀.", ans: 220, sFr: ["11 termes : S = 11 × (u₀ + u₁₀)/2 = 11 × 40/2.", "S = 220."], sEn: ["11 terms: S = 11 × (u₀ + u₁₀)/2 = 11 × 40/2.", "S = 220."] }),
              num({ d: 1, points: 1, fr: "3° Calculez v₄.", en: "3° Compute v₄.", ans: 162, sFr: ["v₄ = 2 × 3⁴ = 2 × 81 = 162."], sEn: ["v₄ = 2 × 3⁴ = 2 × 81 = 162."] }),
            ],
          },
          {
            topic: "MATH.DERIV1",
            titleFr: "Exercice 4 – Dérivées et variations (4 points)",
            titleEn: "Exercise 4 – Derivatives and variations (4 marks)",
            stemFr: "Soit g la fonction définie sur ℝ par g(x) = x³ − 3x + 1.",
            stemEn: "Let g be defined on ℝ by g(x) = x³ − 3x + 1.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez g'(2).", en: "1° Compute g'(2).", ans: 9, sFr: ["g'(x) = 3x² − 3.", "g'(2) = 12 − 3 = 9."], sEn: ["g'(x) = 3x² − 3.", "g'(2) = 12 − 3 = 9."] }),
              mcq({ d: 2, points: 1, fr: "2° Sur quel intervalle g est-elle décroissante ?", en: "2° On which interval is g decreasing?", c: ["[−1 ; 1]", "[1 ; +∞[", "]−∞ ; −1]", "[0 ; 3]"], ok: 0, sFr: ["g'(x) = 3(x − 1)(x + 1) ≤ 0 ⇔ −1 ≤ x ≤ 1."], sEn: ["g'(x) = 3(x − 1)(x + 1) ≤ 0 ⇔ −1 ≤ x ≤ 1."] }),
              num({ d: 2, points: 1, fr: "3° Calculez le maximum local de g.", en: "3° Compute the local maximum of g.", ans: 3, sFr: ["g croît puis décroît en −1 : maximum local g(−1).", "g(−1) = −1 + 3 + 1 = 3."], sEn: ["g increases then decreases at −1: local maximum g(−1).", "g(−1) = −1 + 3 + 1 = 3."] }),
              num({ d: 1, points: 1, fr: "4° Donnez le coefficient directeur de la tangente à la courbe de g au point d'abscisse 0.", en: "4° Give the slope of the tangent to the curve of g at x = 0.", ans: -3, sFr: ["g'(0) = −3."], sEn: ["g'(0) = −3."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (5 points)",
        titleEn: "Part B – Assessment of skills (5 marks)",
        blocks: [
          {
            topic: "MATH.SECOND_DEGRE",
            titleFr: "Situation – L'enclos au bord de la rivière (5 points)",
            titleEn: "Situation – The riverside pen (5 marks)",
            stemFr: "Un éleveur de Ngaoundéré dispose de 60 m de grillage pour clôturer un enclos rectangulaire le long d'une rivière (le côté rivière n'est pas clôturé). On note x la largeur (côtés perpendiculaires à la rivière), en m ; l'aire est A(x) = x(60 − 2x). La figure ci-dessous schématise l'enclos.",
            stemEn: "A herder in Ngaoundéré has 60 m of fencing to enclose a rectangular pen along a river (the river side is not fenced). Let x be the width (sides perpendicular to the river), in m; the area is A(x) = x(60 − 2x). The figure below is a sketch of the pen.",
            figure: F_ENCLOS,
            questions: [
              num({ d: 2, points: 2, fr: "Tâche 1 : calculez l'aire maximale de l'enclos, en m².", en: "Task 1: compute the maximum area of the pen, in m².", ans: 450, sFr: ["A(x) = −2x² + 60x : maximum au sommet x = −60/(2 × (−2)) = 15.", "A(15) = 15 × 30 = 450 m²."], sEn: ["A(x) = −2x² + 60x: maximum at the vertex x = −60/(2 × (−2)) = 15.", "A(15) = 15 × 30 = 450 m²."] }),
              num({ d: 1, points: 1.5, fr: "Tâche 2 : quelle largeur x donne cette aire maximale, en m ?", en: "Task 2: which width x gives this maximum area, in m?", ans: 15, sFr: ["x = 15 m (et la longueur vaut 60 − 30 = 30 m)."], sEn: ["x = 15 m (and the length is 60 − 30 = 30 m)."] }),
              essay({ d: 2, fr: "Tâche 3 : l'éleveur veut un enclos de 400 m² exactement. Quelles dimensions lui proposer ?", en: "Task 3: the herder wants a pen of exactly 400 m². What dimensions would you suggest?", rubric: crit(0.5, 0.5, 0.5), sFr: ["x(60 − 2x) = 400 ⇔ x² − 30x + 200 = 0 ⇔ x = 10 ou x = 20.", "Deux possibilités : 10 m × 40 m ou 20 m × 20 m ; le carré 20 × 20 garde moins de bord de rivière, le 10 × 40 donne plus d'accès à l'eau aux bêtes."], sEn: ["x(60 − 2x) = 400 ⇔ x² − 30x + 200 = 0 ⇔ x = 10 or x = 20.", "Two options: 10 m × 40 m or 20 m × 20 m; the 20 × 20 square uses less riverbank, the 10 × 40 gives the animals more access to water."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire D – Physique ─────────────────────────────
  paper({
    id: "paper-probatoire_d-phy-1",
    exam: "PROBATOIRE_D",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Probatoire D – Physique, sujet type n° 1",
    titleEn: "Probatoire D – Physics, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "PHY.CINEMATIQUE",
            titleFr: "Exercice 1 – Évaluation des savoirs : cinématique et forces (8 points)",
            titleEn: "Exercise 1 – Knowledge: kinematics and forces (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Dans un mouvement rectiligne uniformément varié (accélération a), la vitesse vérifie :", en: "1° In uniformly accelerated straight-line motion (acceleration a), the speed satisfies:", c: ["v = a t + v₀", "v = ½ a t²", "v = a / t", "v = constante"], ok: 0, sFr: ["L'accélération est constante : v(t) = a t + v₀."], sEn: ["Acceleration is constant: v(t) = a t + v₀."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : dans un mouvement rectiligne uniforme, la somme des forces appliquées au solide est nulle.", en: "2° True or false: in uniform straight-line motion, the sum of the forces on the body is zero.", ok: true, sFr: ["Principe de l'inertie : vitesse constante en ligne droite ⇔ somme des forces nulle. Vrai."], sEn: ["Principle of inertia: constant velocity in a straight line ⇔ zero net force. True."] }),
              mcq({ d: 1, points: 2, fr: "3° L'unité de l'accélération dans le système international est :", en: "3° The SI unit of acceleration is:", c: ["m/s²", "m/s", "N", "km/h"], ok: 0, sFr: ["a = Δv/Δt : (m/s)/s = m/s²."], sEn: ["a = Δv/Δt: (m/s)/s = m/s²."] }),
              num({ d: 1, points: 2, fr: "4° Une mangue tombe sans vitesse initiale. Quelle distance parcourt-elle en 2 s ? (g = 10 m/s², en m)", en: "4° A mango falls from rest. How far does it fall in 2 s? (g = 10 m/s², in m)", ans: 20, sFr: ["d = ½ g t² = 0,5 × 10 × 4 = 20 m."], sEn: ["d = ½ g t² = 0.5 × 10 × 4 = 20 m."] }),
            ],
          },
          {
            topic: "FS.PHY.CHAMP_MAG",
            titleFr: "Exercice 2 – Application des savoirs : champ magnétique (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: magnetic field (8 marks)",
            stemFr: "Un long solénoïde de longueur L = 50 cm comporte N = 1 000 spires parcourues par I = 2 A. μ₀ = 4π × 10⁻⁷ SI. Le solénoïde est schématisé sur la figure ci-dessous.",
            stemEn: "A long solenoid of length L = 50 cm has N = 1,000 turns carrying I = 2 A. μ₀ = 4π × 10⁻⁷ SI. The solenoid is shown in the figure below.",
            figure: F_SOLENOIDE,
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez le champ magnétique au centre du solénoïde, en mT (à 0,02 près).", en: "1° Compute the magnetic field at the centre of the solenoid, in mT (to 0.02).", ans: 5.03, tol: 0.02, sFr: ["B = μ₀ N I / L = 4π × 10⁻⁷ × 1 000 × 2 / 0,5.", "B ≈ 5,03 × 10⁻³ T = 5,03 mT."], sEn: ["B = μ₀ N I / L = 4π × 10⁻⁷ × 1,000 × 2 / 0.5.", "B ≈ 5.03 × 10⁻³ T = 5.03 mT."] }),
              num({ d: 1, points: 2, fr: "2° Un fil rectiligne de 5 cm, parcouru par 3 A, est placé perpendiculairement à un champ B = 0,1 T. Calculez la force de Laplace, en N.", en: "2° A straight wire 5 cm long carrying 3 A is perpendicular to a field B = 0.1 T. Compute the Laplace force, in N.", ans: 0.015, tol: 0.0001, sFr: ["F = I ℓ B sin 90° = 3 × 0,05 × 0,1.", "F = 0,015 N."], sEn: ["F = I ℓ B sin 90° = 3 × 0.05 × 0.1.", "F = 0.015 N."] }),
              mcq({ d: 2, points: 2, fr: "3° La force de Laplace est :", en: "3° The Laplace force is:", c: [{ fr: "perpendiculaire au fil et au champ B", en: "perpendicular to both the wire and B" }, { fr: "parallèle au champ B", en: "parallel to B" }, { fr: "parallèle au fil", en: "parallel to the wire" }, { fr: "toujours verticale", en: "always vertical" }], ok: 0, sFr: ["F = I ℓ ∧ B : produit vectoriel, perpendiculaire à ℓ et à B."], sEn: ["F = I ℓ × B: cross product, perpendicular to ℓ and B."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : à l'intérieur d'un long solénoïde, loin des extrémités, le champ magnétique est uniforme.", en: "4° True or false: inside a long solenoid, away from its ends, the magnetic field is uniform.", ok: true, sFr: ["Les lignes de champ y sont parallèles à l'axe et également espacées. Vrai."], sEn: ["Field lines there are parallel to the axis and evenly spaced. True."] }),
            ],
          },
          {
            topic: "FS.PHY.INDUCTION",
            titleFr: "Exercice 3 – Utilisation des savoirs : induction (8 points)",
            titleEn: "Exercise 3 – Using knowledge: induction (8 marks)",
            stemFr: "Une bobine de N = 200 spires, de section S = 10 cm², est placée dans un champ magnétique parallèle à son axe, qui passe uniformément de 0 à 0,5 T en 0,1 s. La bobine est fermée sur une résistance totale R = 10 Ω. Le dispositif est schématisé sur la figure ci-dessous.",
            stemEn: "A coil of N = 200 turns, cross-section S = 10 cm², is in a magnetic field parallel to its axis which rises uniformly from 0 to 0.5 T in 0.1 s. The coil is closed on a total resistance R = 10 Ω. The set-up is shown in the figure below.",
            figure: F_BOBINE,
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez le flux magnétique final à travers la bobine, en Wb.", en: "1° Compute the final magnetic flux through the coil, in Wb.", ans: 0.1, tol: 0.001, sFr: ["Φ = N B S = 200 × 0,5 × 10⁻³.", "Φ = 0,1 Wb."], sEn: ["Φ = N B S = 200 × 0.5 × 10⁻³.", "Φ = 0.1 Wb."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la valeur absolue de la f.é.m. induite, en V.", en: "2° Compute the magnitude of the induced emf, in V.", ans: 1, tol: 0.001, sFr: ["|e| = ΔΦ / Δt = 0,1 / 0,1.", "|e| = 1 V."], sEn: ["|e| = ΔΦ / Δt = 0.1 / 0.1.", "|e| = 1 V."] }),
              num({ d: 1, points: 2, fr: "3° Calculez l'intensité du courant induit, en A.", en: "3° Compute the induced current, in A.", ans: 0.1, tol: 0.001, sFr: ["i = |e| / R = 1 / 10 = 0,1 A."], sEn: ["i = |e| / R = 1 / 10 = 0.1 A."] }),
              mcq({ d: 2, points: 2, fr: "4° La loi de Lenz affirme que le courant induit :", en: "4° Lenz's law states that the induced current:", c: [{ fr: "s'oppose par ses effets à la cause qui lui a donné naissance", en: "opposes, by its effects, the cause that produced it" }, { fr: "renforce toujours le champ extérieur", en: "always strengthens the external field" }, { fr: "est toujours nul", en: "is always zero" }, { fr: "ne dépend pas de la variation du flux", en: "does not depend on the change in flux" }], ok: 0, sFr: ["C'est l'énoncé de la loi de Lenz."], sEn: ["This is the statement of Lenz's law."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (16 points)",
        titleEn: "Part B – Assessment of skills (16 marks)",
        blocks: [
          {
            topic: "PHY.ENERGIE",
            titleFr: "Situation – Le château d'eau du village (16 points)",
            titleEn: "Situation – The village water tower (16 marks)",
            stemFr: "Un village de l'Adamaoua doit monter chaque jour 20 m³ d'eau d'un forage vers un château d'eau, sur une hauteur de 25 m. La pompe solaire absorbe une puissance électrique de 400 W avec un rendement de 50 %. Le village compte sur 6 h d'ensoleillement utile par jour. g = 10 N/kg ; masse volumique de l'eau : 1 000 kg/m³.",
            stemEn: "A village in Adamawa must lift 20 m³ of water every day from a borehole to a water tower, 25 m higher. The solar pump draws 400 W of electrical power with 50% efficiency. The village counts on 6 h of useful sunshine a day. g = 10 N/kg; density of water: 1,000 kg/m³.",
            questions: [
              num({ d: 1, points: 5, fr: "Tâche 1 : calculez l'énergie potentielle de pesanteur gagnée chaque jour par l'eau, en MJ.", en: "Task 1: compute the gravitational potential energy gained by the water each day, in MJ.", ans: 5, tol: 0.01, sFr: ["m = 20 × 1 000 = 20 000 kg ; Ep = m g h = 20 000 × 10 × 25.", "Ep = 5 × 10⁶ J = 5 MJ."], sEn: ["m = 20 × 1,000 = 20,000 kg; Ep = m g h = 20,000 × 10 × 25.", "Ep = 5 × 10⁶ J = 5 MJ."] }),
              num({ d: 2, points: 5, fr: "Tâche 2 : combien d'heures la pompe doit-elle fonctionner chaque jour ? (à 0,05 h près)", en: "Task 2: how many hours must the pump run each day? (to 0.05 h)", ans: 6.94, tol: 0.05, sFr: ["Puissance utile : 0,5 × 400 = 200 W.", "t = 5 × 10⁶ / 200 = 25 000 s ≈ 6,94 h."], sEn: ["Useful power: 0.5 × 400 = 200 W.", "t = 5 × 10⁶ / 200 = 25,000 s ≈ 6.94 h."] }),
              essay({ d: 3, fr: "Tâche 3 : l'installation suffit-elle pour le village ? Rédigez une recommandation au comité de gestion de l'eau.", en: "Task 3: is the installation enough for the village? Write a recommendation to the water management committee.", rubric: crit(2, 3, 1), sFr: ["Il faut environ 6,9 h de pompage, mais on ne dispose que de 6 h de soleil utile : il manque près d'1 h, soit environ 2,7 m³ d'eau par jour.", "Pistes : pompe plus puissante (au moins 470 W absorbés), rendement meilleur, ou panneaux supplémentaires.", "Recommandation : dimensionner l'installation avec une marge (saison des pluies moins ensoleillée) et sensibiliser à l'économie d'eau."], sEn: ["About 6.9 h of pumping are needed, but only 6 h of useful sun are available: almost 1 h is missing, about 2.7 m³ of water a day.", "Options: a more powerful pump (at least 470 W drawn), better efficiency, or extra panels.", "Recommendation: size the installation with a margin (less sun in the rainy season) and promote saving water."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire D – Chimie ─────────────────────────────
  paper({
    id: "paper-probatoire_d-chi-1",
    exam: "PROBATOIRE_D",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Probatoire D – Chimie, sujet type n° 1",
    titleEn: "Probatoire D – Chemistry, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "FS.CHI.ALCOOLS",
            titleFr: "Exercice 1 – Évaluation des savoirs : alcools et fermentation (8 points)",
            titleEn: "Exercise 1 – Knowledge: alcohols and fermentation (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° La formule semi-développée de l'éthanol est :", en: "1° The condensed structural formula of ethanol is:", c: ["CH₃–CH₂–OH", "CH₃–OH", "CH₃–CHO", "CH₃–COOH"], ok: 0, sFr: ["Éthanol : 2 carbones, groupe hydroxyle –OH."], sEn: ["Ethanol: 2 carbons, hydroxyl group –OH."] }),
              mcq({ d: 1, points: 2, fr: "2° La fermentation alcoolique du glucose (vin de palme, bière de mil) produit :", en: "2° Alcoholic fermentation of glucose (palm wine, millet beer) produces:", c: [{ fr: "de l'éthanol et du dioxyde de carbone", en: "ethanol and carbon dioxide" }, { fr: "du méthane et de l'eau", en: "methane and water" }, { fr: "de l'acide éthanoïque seul", en: "ethanoic acid only" }, { fr: "du dioxygène", en: "oxygen" }], ok: 0, sFr: ["C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂."], sEn: ["C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : un alcool primaire peut être oxydé en aldéhyde, puis en acide carboxylique.", en: "3° True or false: a primary alcohol can be oxidised to an aldehyde, then to a carboxylic acid.", ok: true, sFr: ["Oxydation ménagée d'un alcool primaire : aldéhyde, puis acide si l'oxydant est en excès. Vrai."], sEn: ["Mild oxidation of a primary alcohol: aldehyde, then acid if the oxidant is in excess. True."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la masse molaire du glucose C₆H₁₂O₆, en g/mol (C = 12, H = 1, O = 16).", en: "4° Compute the molar mass of glucose C₆H₁₂O₆, in g/mol (C = 12, H = 1, O = 16).", ans: 180, sFr: ["M = 6 × 12 + 12 × 1 + 6 × 16 = 180 g/mol."], sEn: ["M = 6 × 12 + 12 × 1 + 6 × 16 = 180 g/mol."] }),
            ],
          },
          {
            topic: "CHI.MOLE",
            titleFr: "Exercice 2 – Application des savoirs : quantité de matière d'un gaz (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: amount of a gas (8 marks)",
            stemFr: "On recueille 4,4 g de dioxyde de carbone CO₂ (M = 44 g/mol). Volume molaire des gaz dans les conditions de l'expérience : 24 L/mol ; N_A = 6,02 × 10²³ mol⁻¹.",
            stemEn: "4.4 g of carbon dioxide CO₂ (M = 44 g/mol) are collected. Molar volume of gases under the experiment's conditions: 24 L/mol; N_A = 6.02 × 10²³ mol⁻¹.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez la quantité de matière de CO₂, en mol.", en: "1° Compute the amount of CO₂, in mol.", ans: 0.1, sFr: ["n = 4,4 / 44 = 0,1 mol."], sEn: ["n = 4.4 / 44 = 0.1 mol."] }),
              num({ d: 1, points: 2, fr: "2° Calculez le volume occupé par ce gaz, en L.", en: "2° Compute the volume of this gas, in L.", ans: 2.4, tol: 0.001, sFr: ["V = n × Vm = 0,1 × 24 = 2,4 L."], sEn: ["V = n × Vm = 0.1 × 24 = 2.4 L."] }),
              num({ d: 1, points: 2, fr: "3° Calculez le nombre de molécules, en 10²² molécules.", en: "3° Compute the number of molecules, in 10²² molecules.", ans: 6.02, tol: 0.01, sFr: ["N = n × N_A = 0,1 × 6,02 × 10²³.", "N = 6,02 × 10²² molécules."], sEn: ["N = n × N_A = 0.1 × 6.02 × 10²³.", "N = 6.02 × 10²² molecules."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la masse de 0,5 mol d'eau (M = 18 g/mol), en g.", en: "4° Compute the mass of 0.5 mol of water (M = 18 g/mol), in g.", ans: 9, sFr: ["m = n × M = 0,5 × 18 = 9 g."], sEn: ["m = n × M = 0.5 × 18 = 9 g."] }),
            ],
          },
          {
            topic: "CHI.REDOX",
            titleFr: "Exercice 3 – Utilisation des savoirs : zinc et acide (8 points)",
            titleEn: "Exercise 3 – Using knowledge: zinc and acid (8 marks)",
            stemFr: "On fait réagir 6,54 g de zinc (M = 65,4 g/mol) avec un excès d'acide chlorhydrique : Zn + 2 H⁺ → Zn²⁺ + H₂. Volume molaire : 24 L/mol. Le dihydrogène est recueilli par déplacement d'eau, avec le montage de la figure ci-dessous.",
            stemEn: "6.54 g of zinc (M = 65.4 g/mol) react with excess hydrochloric acid: Zn + 2 H⁺ → Zn²⁺ + H₂. Molar volume: 24 L/mol. The hydrogen is collected over water, with the set-up in the figure below.",
            figure: F_ZINC,
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Quel est le réducteur dans cette réaction ?", en: "1° What is the reducing agent in this reaction?", c: ["Zn", "H⁺", "Zn²⁺", "H₂"], ok: 0, sFr: ["Zn cède 2 électrons : Zn → Zn²⁺ + 2e⁻. C'est le réducteur."], sEn: ["Zn gives up 2 electrons: Zn → Zn²⁺ + 2e⁻. It is the reducing agent."] }),
              num({ d: 1, points: 2, fr: "2° Calculez la quantité de zinc, en mol.", en: "2° Compute the amount of zinc, in mol.", ans: 0.1, sFr: ["n = 6,54 / 65,4 = 0,1 mol."], sEn: ["n = 6.54 / 65.4 = 0.1 mol."] }),
              num({ d: 2, points: 2, fr: "3° Calculez le volume de dihydrogène dégagé, en L.", en: "3° Compute the volume of hydrogen released, in L.", ans: 2.4, tol: 0.001, sFr: ["n(H₂) = n(Zn) = 0,1 mol.", "V = 0,1 × 24 = 2,4 L."], sEn: ["n(H₂) = n(Zn) = 0.1 mol.", "V = 0.1 × 24 = 2.4 L."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : les ions H⁺ sont réduits au cours de cette réaction.", en: "4° True or false: the H⁺ ions are reduced in this reaction.", ok: true, sFr: ["2 H⁺ + 2e⁻ → H₂ : les ions H⁺ gagnent des électrons. Vrai."], sEn: ["2 H⁺ + 2e⁻ → H₂: the H⁺ ions gain electrons. True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (16 points)",
        titleEn: "Part B – Assessment of skills (16 marks)",
        blocks: [
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Situation 1 – Le biogaz de la ferme (8 points)",
            titleEn: "Situation 1 – The farm biogas (8 marks)",
            stemFr: "Une ferme porcine de Bafoussam produit chaque jour 10 m³ de méthane CH₄ à partir du lisier. Volume molaire : 24 L/mol. La combustion d'une mole de méthane libère 890 kJ.",
            stemEn: "A pig farm in Bafoussam produces 10 m³ of methane CH₄ a day from manure. Molar volume: 24 L/mol. Burning one mole of methane releases 890 kJ.",
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez l'énergie libérée chaque jour par la combustion de ce méthane, en MJ (à 1 près).", en: "Task 1: compute the energy released each day by burning this methane, in MJ (to 1).", ans: 370.8, tol: 1, sFr: ["n = 10 000 / 24 ≈ 416,7 mol.", "E = 416,7 × 890 ≈ 370 800 kJ ≈ 370,8 MJ."], sEn: ["n = 10,000 / 24 ≈ 416.7 mol.", "E = 416.7 × 890 ≈ 370,800 kJ ≈ 370.8 MJ."] }),
              essay({ d: 2, fr: "Tâche 2 : présentez au propriétaire deux avantages du biogaz par rapport au bois de chauffe.", en: "Task 2: present to the owner two advantages of biogas over firewood.", rubric: crit(1, 2, 1), sFr: ["Le biogaz valorise un déchet (le lisier) qui, sinon, pollue et dégage du méthane dans l'air.", "Il limite la coupe du bois et donc la déforestation ; sa flamme est propre, avec moins de fumée dans la cuisine.", "Le résidu de méthanisation sert aussi d'engrais pour les champs."], sEn: ["Biogas turns a waste (manure) into a resource; otherwise it pollutes and releases methane into the air.", "It reduces wood cutting and thus deforestation; its flame is clean, with less smoke in the kitchen.", "The digestate can also be used as fertiliser for the fields."] }),
            ],
          },
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Situation 2 – Le détartrant (8 points)",
            titleEn: "Situation 2 – The descaler (8 marks)",
            stemFr: "Un détartrant contient de l'acide chlorhydrique. On le dilue 20 fois, puis on dose 10 mL de la solution diluée par la soude à 0,10 mol/L : l'équivalence est obtenue pour 15 mL. Le montage du dosage est schématisé sur la figure ci-dessous.",
            stemEn: "A descaler contains hydrochloric acid. It is diluted 20 times, then 10 mL of the diluted solution is titrated with sodium hydroxide at 0.10 mol/L: equivalence occurs at 15 mL. The titration set-up is shown in the figure below.",
            figure: F_DOSAGE_HCL,
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez la concentration en acide du détartrant commercial, en mol/L.", en: "Task 1: compute the acid concentration of the commercial descaler, in mol/L.", ans: 3, tol: 0.01, sFr: ["C_dil = 0,10 × 15 / 10 = 0,15 mol/L.", "C = 20 × 0,15 = 3,0 mol/L."], sEn: ["C_dil = 0.10 × 15 / 10 = 0.15 mol/L.", "C = 20 × 0.15 = 3.0 mol/L."] }),
              essay({ d: 2, fr: "Tâche 2 : rédigez trois consignes de sécurité pour l'utilisation de ce détartrant à la maison.", en: "Task 2: write three safety rules for using this descaler at home.", rubric: crit(1, 2, 1), sFr: ["Une solution à 3 mol/L est très acide et corrosive : porter des gants et éviter tout contact avec les yeux.", "Ne jamais mélanger avec de l'eau de Javel (dégagement de dichlore toxique) ; aérer la pièce.", "Ranger le flacon fermé, hors de portée des enfants, dans son emballage d'origine."], sEn: ["A 3 mol/L solution is very acidic and corrosive: wear gloves and avoid any contact with the eyes.", "Never mix with bleach (toxic chlorine gas is released); ventilate the room.", "Store the bottle closed, out of children's reach, in its original packaging."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire D – SVTEEHB ─────────────────────────────
  paper({
    id: "paper-probatoire_d-svt-1",
    exam: "PROBATOIRE_D",
    subject: "SVT",
    kind: "PAPER",
    titleFr: "Probatoire D – SVTEEHB, sujet type n° 1",
    titleEn: "Probatoire D – Biology (SVTEEHB), model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (20 points)",
        titleEn: "Part A – Assessment of resources (20 marks)",
        blocks: [
          {
            topic: "FS.SVT.DIGESTION",
            titleFr: "Exercice 1 – Évaluation des savoirs : digestion (8 points)",
            titleEn: "Exercise 1 – Knowledge: digestion (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° L'amylase salivaire transforme :", en: "1° Salivary amylase converts:", c: [{ fr: "l'amidon en maltose", en: "starch into maltose" }, { fr: "les protéines en acides aminés", en: "proteins into amino acids" }, { fr: "les lipides en glycérol", en: "lipids into glycerol" }, { fr: "le glucose en amidon", en: "glucose into starch" }], ok: 0, sFr: ["L'amylase hydrolyse l'amidon (du manioc, du riz…) en maltose."], sEn: ["Amylase hydrolyses starch (cassava, rice…) into maltose."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : l'absorption des nutriments se fait principalement dans l'intestin grêle.", en: "2° True or false: nutrients are mainly absorbed in the small intestine.", ok: true, sFr: ["L'intestin grêle, long et plissé, est le lieu principal de l'absorption. Vrai."], sEn: ["The long, folded small intestine is the main site of absorption. True."] }),
              mcq({ d: 2, points: 2, fr: "3° Les villosités intestinales :", en: "3° Intestinal villi:", c: [{ fr: "augmentent la surface d'échange avec le sang", en: "increase the exchange surface with the blood" }, { fr: "produisent la bile", en: "produce bile" }, { fr: "broient les aliments", en: "grind food" }, { fr: "détruisent les vitamines", en: "destroy vitamins" }], ok: 0, sFr: ["Replis et villosités multiplient la surface d'absorption (environ 200 m²) au contact de nombreux capillaires."], sEn: ["Folds and villi multiply the absorption surface (about 200 m²) in contact with many capillaries."] }),
              mcq({ d: 1, points: 2, fr: "4° La pepsine agit :", en: "4° Pepsin acts:", c: [{ fr: "dans l'estomac, sur les protéines", en: "in the stomach, on proteins" }, { fr: "dans la bouche, sur l'amidon", en: "in the mouth, on starch" }, { fr: "dans le gros intestin, sur les fibres", en: "in the large intestine, on fibre" }, { fr: "dans le foie, sur le glucose", en: "in the liver, on glucose" }], ok: 0, sFr: ["La pepsine du suc gastrique, active en milieu acide, coupe les protéines en polypeptides."], sEn: ["Pepsin in gastric juice, active in acid conditions, cuts proteins into polypeptides."] }),
            ],
          },
          {
            topic: "FS.SVT.RESPI_FERM",
            titleFr: "Exercice 2 – Évaluation des savoir-faire : levures en culture (12 points)",
            titleEn: "Exercise 2 – Skills: yeasts in culture (12 marks)",
            stemFr: "On cultive des levures dans deux flacons contenant la même quantité de glucose : flacon 1 aéré, flacon 2 privé de dioxygène. Après 24 h, la masse de levures est bien plus grande dans le flacon 1 ; le flacon 2 sent l'alcool et dégage du CO₂. On admet qu'une molécule de glucose fournit 36 ATP par respiration et 2 ATP par fermentation. Le dispositif est schématisé sur la figure ci-dessous.",
            stemEn: "Yeasts are grown in two flasks with the same amount of glucose: flask 1 aerated, flask 2 without oxygen. After 24 h, the yeast mass is much greater in flask 1; flask 2 smells of alcohol and releases CO₂. We admit that one glucose molecule yields 36 ATP by respiration and 2 ATP by fermentation. The set-up is shown in the figure below.",
            figure: F_LEVURES,
            questions: [
              num({ d: 1, points: 3, fr: "1° Combien de fois plus d'ATP la respiration fournit-elle que la fermentation, par molécule de glucose ?", en: "1° How many times more ATP does respiration give than fermentation, per glucose molecule?", ans: 18, sFr: ["36 / 2 = 18."], sEn: ["36 / 2 = 18."] }),
              mcq({ d: 1, points: 3, fr: "2° Quels sont les produits de la fermentation dans le flacon 2 ?", en: "2° What are the products of fermentation in flask 2?", c: [{ fr: "Éthanol et CO₂", en: "Ethanol and CO₂" }, { fr: "CO₂ et H₂O seulement", en: "CO₂ and H₂O only" }, { fr: "Acide lactique seul", en: "Lactic acid only" }, { fr: "Glucose et O₂", en: "Glucose and O₂" }], ok: 0, sFr: ["Odeur d'alcool et dégagement gazeux : fermentation alcoolique, éthanol + CO₂."], sEn: ["Smell of alcohol and gas release: alcoholic fermentation, ethanol + CO₂."] }),
              tf({ d: 1, points: 3, fr: "3° Vrai ou faux : chez la levure, une partie de la respiration a lieu dans les mitochondries.", en: "3° True or false: in yeast, part of respiration takes place in the mitochondria.", ok: true, sFr: ["La glycolyse se fait dans le cytoplasme, puis le cycle de Krebs et la chaîne respiratoire dans les mitochondries. Vrai."], sEn: ["Glycolysis occurs in the cytoplasm, then the Krebs cycle and respiratory chain in the mitochondria. True."] }),
              mcq({ d: 2, points: 3, fr: "4° Comment expliquer la plus forte croissance dans le flacon 1 ?", en: "4° How can the stronger growth in flask 1 be explained?", c: [{ fr: "La respiration tire beaucoup plus d'énergie du glucose, disponible pour la multiplication", en: "Respiration extracts much more energy from glucose, available for reproduction" }, { fr: "Le dioxygène est un aliment riche en sucre", en: "Oxygen is a sugar-rich food" }, { fr: "L'alcool favorise la croissance", en: "Alcohol promotes growth" }, { fr: "Le flacon 1 contenait plus de glucose", en: "Flask 1 contained more glucose" }], ok: 0, sFr: ["Même glucose, mais 18 fois plus d'ATP en aérobiose : plus d'énergie pour la synthèse et la division cellulaires."], sEn: ["Same glucose, but 18 times more ATP with oxygen: more energy for cell synthesis and division."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (20 points)",
        titleEn: "Part B – Assessment of skills (20 marks)",
        blocks: [
          {
            topic: "SVT.NERF",
            titleFr: "Situation 1 – La main sur la marmite (10 points)",
            titleEn: "Situation 1 – The hand on the pot (10 marks)",
            stemFr: "Ton petit frère touche une marmite brûlante et retire sa main avant même de sentir la douleur. Le trajet nerveux main → moelle épinière → main mesure 2 × 0,8 m et l'influx y circule à 50 m/s (on néglige le temps de passage dans la moelle). Le schéma ci-dessous représente ce trajet nerveux.",
            stemEn: "Your little brother touches a hot pot and pulls his hand away before even feeling pain. The nerve path hand → spinal cord → hand is 2 × 0.8 m long and the impulse travels at 50 m/s (time inside the spinal cord is neglected). The diagram below shows this nerve path.",
            figure: F_REFLEXE,
            questions: [
              num({ d: 1, points: 4, fr: "Tâche 1 : calculez la durée du trajet de l'influx nerveux, en millisecondes.", en: "Task 1: compute the travel time of the nerve impulse, in milliseconds.", ans: 32, sFr: ["d = 2 × 0,8 = 1,6 m ; t = d/v = 1,6 / 50 = 0,032 s.", "t = 32 ms."], sEn: ["d = 2 × 0.8 = 1.6 m; t = d/v = 1.6 / 50 = 0.032 s.", "t = 32 ms."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez à ton frère, avec des mots simples, comment son corps a réagi si vite (arc réflexe).", en: "Task 2: explain to your brother, in simple words, how his body reacted so fast (reflex arc).", rubric: crit(2, 3, 1), sFr: ["Des récepteurs de la peau captent la chaleur et envoient un message par un nerf sensitif vers la moelle épinière.", "La moelle, centre du réflexe, renvoie aussitôt un ordre par un nerf moteur vers les muscles du bras, qui se contractent.", "Le cerveau n'intervient pas d'abord : la douleur est perçue après le retrait, d'où la rapidité qui protège le corps."], sEn: ["Skin receptors detect the heat and send a message along a sensory nerve to the spinal cord.", "The spinal cord, the reflex centre, immediately sends a command along a motor nerve to the arm muscles, which contract.", "The brain is not involved first: pain is felt after the withdrawal, hence the speed that protects the body."] }),
            ],
          },
          {
            topic: "FS.SVT.PHOTOSYNTHESE",
            titleFr: "Situation 2 – Les tomates à l'ombre (10 points)",
            titleEn: "Situation 2 – Tomatoes in the shade (10 marks)",
            stemFr: "Une maraîchère de Dschang constate que ses plants de tomates plantés sous les manguiers poussent moins que ceux en plein soleil. Une mesure montre qu'un plant au soleil dégage 12 mL de dioxygène par heure.",
            stemEn: "A market gardener in Dschang notices that her tomato plants under mango trees grow less than those in full sun. A measurement shows that a plant in the sun releases 12 mL of oxygen per hour.",
            questions: [
              num({ d: 1, points: 4, fr: "Tâche 1 : quel volume de dioxygène ce plant dégage-t-il en 8 h d'éclairement, en mL ?", en: "Task 1: what volume of oxygen does this plant release in 8 h of light, in mL?", ans: 96, sFr: ["V = 12 × 8 = 96 mL."], sEn: ["V = 12 × 8 = 96 mL."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez à la maraîchère pourquoi ses tomates à l'ombre poussent moins et donnez-lui deux conseils.", en: "Task 2: explain to the gardener why her shaded tomatoes grow less and give her two pieces of advice.", rubric: crit(2, 3, 1), sFr: ["La photosynthèse (6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂) utilise l'énergie lumineuse captée par la chlorophylle.", "À l'ombre, l'éclairement est un facteur limitant : la plante fabrique moins de matière organique, donc elle grandit et produit moins.", "Conseils : replanter les tomates en plein soleil, espacer les plants pour qu'ils ne se fassent pas d'ombre, et bien arroser."], sEn: ["Photosynthesis (6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂) uses light energy captured by chlorophyll.", "In the shade, light is a limiting factor: the plant makes less organic matter, so it grows and yields less.", "Advice: replant tomatoes in full sun, space the plants so they do not shade each other, and water well."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire D – Philosophie ─────────────────────────────
  paper({
    id: "paper-probatoire_d-philo-1",
    exam: "PROBATOIRE_D",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Probatoire D – Philosophie, sujet type n° 1",
    titleEn: "Probatoire D – Philosophy, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (9 points)",
        titleEn: "Part A – Assessment of resources (9 marks)",
        blocks: [
          {
            topic: "FL.PHILO.NOTIONS",
            titleFr: "Exercice 1 – Définitions des notions (3 points)",
            titleEn: "Exercise 1 – Definitions of notions (3 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° La tradition est :", en: "1° Tradition is:", c: [{ fr: "l'ensemble des savoirs, valeurs et pratiques transmis d'une génération à l'autre", en: "the body of knowledge, values and practices handed down from one generation to the next" }, { fr: "une loi votée par l'Assemblée", en: "a law passed by parliament" }, { fr: "une invention récente", en: "a recent invention" }, { fr: "une science expérimentale", en: "an experimental science" }], ok: 0, sFr: ["Tradition vient du latin tradere, transmettre."], sEn: ["Tradition comes from the Latin tradere, to hand down."] }),
              mcq({ d: 2, points: 1, fr: "2° Une idéologie est :", en: "2° An ideology is:", c: [{ fr: "un système d'idées qui justifie les intérêts d'un groupe en se présentant comme une vérité", en: "a system of ideas that justifies a group's interests while presenting itself as the truth" }, { fr: "une connaissance démontrée", en: "a proven piece of knowledge" }, { fr: "un simple rêve", en: "a mere dream" }, { fr: "une méthode de calcul", en: "a method of calculation" }], ok: 0, sFr: ["L'idéologie masque souvent des intérêts sous l'apparence d'une vérité générale."], sEn: ["Ideology often hides interests behind the appearance of a general truth."] }),
              mcq({ d: 2, points: 1, fr: "3° Ce que des philosophes africains comme P. Hountondji ont appelé « ethnophilosophie » désigne :", en: "3° What African philosophers such as P. Hountondji called “ethnophilosophy” refers to:", c: [{ fr: "la présentation de la vision du monde collective d'un peuple comme sa philosophie", en: "presenting a people's collective worldview as its philosophy" }, { fr: "la philosophie critique d'un auteur", en: "an author's critical philosophy" }, { fr: "l'étude des langues africaines", en: "the study of African languages" }, { fr: "la philosophie des sciences", en: "the philosophy of science" }], ok: 0, sFr: ["Hountondji critique cette démarche : une philosophie suppose des auteurs et un débat critique, pas une pensée collective et unanime."], sEn: ["Hountondji criticises this approach: philosophy requires authors and critical debate, not a unanimous collective thought."] }),
            ],
          },
          {
            topic: "FL.PHILO.AFRIQUE",
            titleFr: "Exercice 2 – Questions sur le texte (6 points)",
            titleEn: "Exercise 2 – Questions on the text (6 marks)",
            stemFr: "Texte : « On croit souvent que la tradition est un héritage figé, un trésor qu'il faudrait conserver intact dans un coffre. Pourtant, nos ancêtres n'ont cessé de transformer ce qu'ils avaient reçu : ils ont adopté de nouvelles cultures, inventé de nouveaux chants, revu leurs alliances. Une tradition vivante est celle que chaque génération interroge. La défendre sans examen, c'est en faire une idéologie, un discours qui sert surtout ceux qui en tirent profit. La critiquer n'est donc pas la trahir : c'est lui permettre de rester féconde. »",
            stemEn: "Text: “People often believe that tradition is a frozen heritage, a treasure to be kept intact in a chest. Yet our ancestors never stopped transforming what they had received: they adopted new crops, invented new songs, revised their alliances. A living tradition is one that each generation questions. Defending it without examination turns it into an ideology, a discourse that mostly serves those who profit from it. Criticising it is therefore not betraying it: it allows it to remain fruitful.”",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quel est le thème du texte ?", en: "1° What is the theme of the text?", c: [{ fr: "Le rapport critique à la tradition", en: "The critical relationship to tradition" }, { fr: "L'agriculture africaine", en: "African agriculture" }, { fr: "La musique traditionnelle", en: "Traditional music" }, { fr: "Les alliances politiques", en: "Political alliances" }], ok: 0, sFr: ["Le texte s'interroge sur la manière de recevoir la tradition."], sEn: ["The text asks how tradition should be received."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Quelle est la thèse de l'auteur ?", en: "2° What is the author's thesis?", c: [{ fr: "Critiquer la tradition, c'est la garder vivante", en: "Criticising tradition keeps it alive" }, { fr: "Il faut garder la tradition intacte", en: "Tradition must be kept intact" }, { fr: "Il faut abandonner la tradition", en: "Tradition must be abandoned" }, { fr: "Les ancêtres n'ont rien changé", en: "The ancestors changed nothing" }], ok: 0, sFr: ["« La critiquer n'est donc pas la trahir : c'est lui permettre de rester féconde. »"], sEn: ["“Criticising it is therefore not betraying it: it allows it to remain fruitful.”"] }),
              tf({ d: 1, points: 1.5, fr: "3° Vrai ou faux : selon l'auteur, nos ancêtres ont transmis la tradition sans jamais la modifier.", en: "3° True or false: according to the author, our ancestors handed down tradition without ever changing it.", ok: false, sFr: ["Ils « n'ont cessé de transformer ce qu'ils avaient reçu ». Faux."], sEn: ["They “never stopped transforming what they had received”. False."] }),
              essay({ d: 2, fr: "4° Expliquez : « La défendre sans examen, c'est en faire une idéologie. »", en: "4° Explain: “Defending it without examination turns it into an ideology.”", rubric: [["sens", "Sens de la phrase restitué", "Meaning of the sentence rendered", 1], ["exemple", "Exemple pertinent", "Relevant example", 0.5]], sFr: ["Une coutume acceptée sans réflexion devient un discours qui impose et qui protège les intérêts de certains, au lieu d'éclairer.", "Exemple : invoquer la « coutume » pour priver les filles d'héritage profite à ceux qui gardent les terres."], sEn: ["A custom accepted without reflection becomes a discourse that imposes and protects some people's interests instead of enlightening.", "Example: invoking “custom” to deny daughters an inheritance benefits those who keep the land."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences : agir compétent (9 points + 2 points de présentation)",
        titleEn: "Part B – Assessment of skills: competent action (9 marks + 2 marks for presentation)",
        blocks: [
          {
            topic: "FL.PHILO.AGIR_COMPETENT",
            titleFr: "Situation – L'école ou le mariage ? (11 points)",
            titleEn: "Situation – School or marriage? (11 marks)",
            stemFr: "Ta cousine Aïssatou, 16 ans, excellente élève de 1ʳᵉ D, doit quitter l'école pour se marier : « c'est la coutume », disent certains membres de la famille. Elle te demande de l'aider à convaincre son père.",
            stemEn: "Your cousin Aïssatou, 16, an excellent Lower Sixth D student, is to leave school to get married: “it is the custom”, say some family members. She asks you to help her convince her father.",
            questions: [
              essay({ d: 2, fr: "Tâche 1 : formulez le problème philosophique posé par cette situation.", en: "Task 1: state the philosophical problem raised by this situation.", rubric: [["probleme", "Problème clairement formulé", "Problem clearly stated", 2], ["notions", "Notions mobilisées (tradition, liberté, dignité)", "Notions used (tradition, freedom, dignity)", 1]], sFr: ["Problème : faut-il obéir à une coutume quand elle prive une personne de sa liberté et de son droit à l'éducation ?", "Notions : tradition, idéologie, liberté, dignité de la personne."], sEn: ["Problem: must one obey a custom when it deprives a person of her freedom and her right to education?", "Notions: tradition, ideology, freedom, human dignity."] }),
              essay({ d: 3, fr: "Tâche 2 : construisez une argumentation philosophique en faveur de la poursuite des études, en tenant compte du respect dû à la famille.", en: "Task 2: build a philosophical argument for continuing her studies, while respecting the family.", rubric: [["arguments", "Arguments pertinents et fondés", "Relevant, grounded arguments", 2], ["objection", "Prise en compte de la position de la famille", "Takes the family's position into account", 1.5], ["reference", "Référence philosophique pertinente", "Relevant philosophical reference", 0.5]], sFr: ["La tradition est vivante : elle peut être réinterprétée (texte de la partie A) ; la défendre sans examen en fait une idéologie.", "La personne a une dignité : on ne peut décider de sa vie sans son consentement ; l'éducation la rend autonome (Kant : sortir de la minorité).", "Respecter la famille, c'est dialoguer : montrer qu'une fille instruite sert aussi la famille et la communauté."], sEn: ["Tradition is alive: it can be reinterpreted (part A text); defending it without examination makes it an ideology.", "A person has dignity: her life cannot be decided without her consent; education makes her autonomous (Kant: leaving immaturity).", "Respecting the family means dialogue: show that an educated daughter also serves the family and community."] }),
              essay({ d: 2, fr: "Tâche 3 : proposez une démarche concrète pour aider Aïssatou. La présentation de la copie est notée ici.", en: "Task 3: propose a concrete course of action to help Aïssatou. The presentation of the paper is marked here.", rubric: [["action", "Démarche concrète, respectueuse et réaliste", "Concrete, respectful, realistic course of action", 2], ["presentation", "Présentation : lisibilité, orthographe, paragraphes", "Presentation: legibility, spelling, paragraphs", 2]], sFr: ["Parler d'abord au père avec respect, accompagné d'un aîné écouté de la famille ou du chef traditionnel.", "Solliciter les enseignants, le chef d'établissement ou les services sociaux, et rappeler que la loi protège les mineures contre le mariage précoce."], sEn: ["First talk to the father respectfully, together with a respected elder or the traditional chief.", "Seek help from teachers, the head teacher or social services, and recall that the law protects minors against early marriage."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── Probatoire D – Informatique ─────────────────────────────
  paper({
    id: "paper-probatoire_d-info-1",
    exam: "PROBATOIRE_D",
    subject: "INFO",
    kind: "PAPER",
    titleFr: "Probatoire D – Informatique, sujet type n° 1",
    titleEn: "Probatoire D – Computer science, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie I – Environnement numérique (5 points)",
        titleEn: "Part I – Digital environment (5 marks)",
        blocks: [
          {
            topic: "FS.INFO.ARCHI",
            titleFr: "Exercice 1 – Matériel (2 points)",
            titleEn: "Exercise 1 – Hardware (2 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Lequel de ces périphériques est un périphérique d'entrée ?", en: "1° Which of these is an input device?", c: [{ fr: "Le clavier", en: "The keyboard" }, { fr: "L'imprimante", en: "The printer" }, { fr: "L'écran", en: "The monitor" }, { fr: "Le haut-parleur", en: "The speaker" }], ok: 0, sFr: ["Le clavier envoie des données vers l'ordinateur."], sEn: ["The keyboard sends data into the computer."] }),
              num({ d: 1, points: 1, fr: "2° Combien de bits contiennent 3 octets ?", en: "2° How many bits are there in 3 bytes?", ans: 24, sFr: ["1 octet = 8 bits : 3 × 8 = 24 bits."], sEn: ["1 byte = 8 bits: 3 × 8 = 24 bits."] }),
            ],
          },
          {
            topic: "FS.INFO.CITOYEN",
            titleFr: "Exercice 2 – Sécurité (3 points)",
            titleEn: "Exercise 2 – Security (3 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Un antivirus sert à :", en: "1° An antivirus is used to:", c: [{ fr: "détecter et neutraliser les logiciels malveillants", en: "detect and neutralise malicious software" }, { fr: "accélérer Internet", en: "speed up the Internet" }, { fr: "créer des documents", en: "create documents" }, { fr: "réparer l'écran", en: "repair the screen" }], ok: 0, sFr: ["L'antivirus analyse les fichiers et bloque virus, vers et chevaux de Troie."], sEn: ["The antivirus scans files and blocks viruses, worms and Trojans."] }),
              tf({ d: 1, points: 1.5, fr: "2° Vrai ou faux : partager le mot de passe de son compte avec ses camarades est sans risque.", en: "2° True or false: sharing your account password with classmates is risk-free.", ok: false, sFr: ["Un mot de passe est personnel : le partager permet l'usurpation d'identité et le piratage du compte. Faux."], sEn: ["A password is personal: sharing it allows identity theft and account hacking. False."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie II – Systèmes d'information (7 points)",
        titleEn: "Part II – Information systems (7 marks)",
        blocks: [
          {
            topic: "FS.INFO.BDD",
            titleFr: "Exercice 3 – La boutique de quartier (7 points)",
            titleEn: "Exercise 3 – The neighbourhood shop (7 marks)",
            stemFr: "Une boutique enregistre ses articles dans la table PRODUIT(code, libelle, prix, stock) : (P1, Riz 5 kg, 4 500, 20) ; (P2, Huile 1 L, 1 500, 0) ; (P3, Sucre 1 kg, 900, 35) ; (P4, Savon, 300, 50).",
            stemEn: "A shop records its items in the table PRODUIT(code, libelle, prix, stock): (P1, Rice 5 kg, 4,500, 20); (P2, Oil 1 L, 1,500, 0); (P3, Sugar 1 kg, 900, 35); (P4, Soap, 300, 50).",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quel attribut convient comme clé primaire ?", en: "1° Which attribute suits as the primary key?", c: ["code", "prix", "stock", "libelle"], ok: 0, sFr: ["Le code est unique pour chaque article ; un prix ou un stock peuvent se répéter."], sEn: ["The code is unique for each item; a price or stock can repeat."] }),
              num({ d: 1, points: 1.5, fr: "2° Combien de lignes renvoie SELECT * FROM PRODUIT WHERE prix > 1000; ?", en: "2° How many rows does SELECT * FROM PRODUIT WHERE prix > 1000; return?", ans: 2, sFr: ["Prix > 1 000 : 4 500 (P1) et 1 500 (P2).", "2 lignes."], sEn: ["Price > 1,000: 4,500 (P1) and 1,500 (P2).", "2 rows."] }),
              mcq({ d: 2, points: 2, fr: "3° Quelle requête liste les articles en rupture de stock ?", en: "3° Which query lists out-of-stock items?", c: ["SELECT libelle FROM PRODUIT WHERE stock = 0;", "SELECT stock FROM PRODUIT WHERE libelle = 0;", "DELETE FROM PRODUIT WHERE stock = 0;", "SELECT * FROM PRODUIT ORDER BY stock;"], ok: 0, sFr: ["On sélectionne les lignes dont le stock vaut 0 et on affiche le libellé ; DELETE les supprimerait."], sEn: ["Select rows whose stock is 0 and display the label; DELETE would remove them."] }),
              num({ d: 2, points: 2, fr: "4° Que renvoie SELECT SUM(stock) FROM PRODUIT; ?", en: "4° What does SELECT SUM(stock) FROM PRODUIT; return?", ans: 105, sFr: ["20 + 0 + 35 + 50 = 105."], sEn: ["20 + 0 + 35 + 50 = 105."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie III – Algorithmique et programmation (8 points)",
        titleEn: "Part III – Algorithms and programming (8 marks)",
        blocks: [
          {
            topic: "FS.INFO.PROG",
            titleFr: "Exercice 4 – Recherche du maximum (8 points)",
            titleEn: "Exercise 4 – Finding the maximum (8 marks)",
            stemFr: "Algorithme : T est un tableau de n entiers ; m ← T[1] ; pour i allant de 2 à n faire : si T[i] > m alors m ← T[i] ; fin si ; fin pour ; afficher m. On l'applique à T = [12 ; 7 ; 25 ; 3 ; 18].",
            stemEn: "Algorithm: T is an array of n integers; m ← T[1]; for i from 2 to n do: if T[i] > m then m ← T[i]; end if; end for; display m. It is applied to T = [12; 7; 25; 3; 18].",
            questions: [
              num({ d: 1, points: 2, fr: "1° Qu'affiche l'algorithme ?", en: "1° What does the algorithm display?", ans: 25, sFr: ["m part de 12, passe à 25, puis ne change plus.", "Affichage : 25."], sEn: ["m starts at 12, becomes 25, then no longer changes.", "Output: 25."] }),
              num({ d: 2, points: 2, fr: "2° Combien de fois l'instruction m ← T[i] est-elle exécutée dans la boucle ?", en: "2° How many times is m ← T[i] executed inside the loop?", ans: 1, sFr: ["Seul T[3] = 25 dépasse la valeur courante de m.", "1 fois."], sEn: ["Only T[3] = 25 exceeds the current value of m.", "Once."] }),
              mcq({ d: 1, points: 2, fr: "3° Que faut-il changer pour obtenir le minimum ?", en: "3° What must be changed to get the minimum?", c: [{ fr: "Remplacer T[i] > m par T[i] < m", en: "Replace T[i] > m with T[i] < m" }, { fr: "Commencer la boucle à 1", en: "Start the loop at 1" }, { fr: "Initialiser m à 0", en: "Initialise m to 0" }, { fr: "Afficher T[n]", en: "Display T[n]" }], ok: 0, sFr: ["On garde la plus petite valeur rencontrée : on inverse la comparaison."], sEn: ["Keep the smallest value seen: reverse the comparison."] }),
              essay({ d: 2, fr: "4° Écrivez une fonction C int maximum(int T[], int n) qui traduit l'algorithme (indices à partir de 0).", en: "4° Write a C function int maximum(int T[], int n) implementing the algorithm (indices from 0).", rubric: [["boucle", "Boucle for de 1 à n − 1 et comparaison", "for loop from 1 to n − 1 and comparison", 1], ["init", "Initialisation m = T[0] et retour", "Initialisation m = T[0] and return", 1]], sFr: ["int maximum(int T[], int n) { int m = T[0]; for (int i = 1; i < n; i++) if (T[i] > m) m = T[i]; return m; }"], sEn: ["int maximum(int T[], int n) { int m = T[0]; for (int i = 1; i < n; i++) if (T[i] > m) m = T[i]; return m; }"] }),
            ],
          },
        ],
      },
    ],
  }),
];
