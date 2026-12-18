// Sujets type GCE A Level (Paper 1 QCM, Paper 2 structuré) et épreuves de séquence anglophones :
// Form 5 Mathematics (séquences 1 à 6) et Lower Sixth Mathematics (séquences 1 à 3).
// Suite de content-papers-gce.mts ; structure d'après docs/sources/scan/gce.md. Contenus 100 % originaux,
// rédigés en anglais puis traduits. Identifiants : paper-gce_a-<matière>-1 = Paper 1, -2 = Paper 2.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay, type C } from "./kit.mts";
import type { ExerciseSeed } from "./content.mts";
import { type Fig, axes, fig, ln, pth, pt, tx, arc, cylinder, seriesParallel, HI, INK, PALE, DASH } from "./content-papers-sci.mts";

type Q = ExerciseSeed;
type Rubric = [string, string, string, number][];

const w = (en: string, fr: string): C => ({ en, fr });
// QCM à 1 point, corrigé en une étape.
const m = (d: number, en: string, fr: string, c: C[], ok: number, sEn: string, sFr: string): Q =>
  mcq({ d, en, fr, c, ok, sEn: [sEn], sFr: [sFr], points: 1 });
const mc = (points: number, d: number, en: string, fr: string, c: C[], ok: number, sEn: string[], sFr: string[]): Q =>
  mcq({ d, en, fr, c, ok, sEn, sFr, points });
const n = (points: number, d: number, en: string, fr: string, ans: number | string, sEn: string[], sFr: string[], tol?: number): Q =>
  num({ d, en, fr, ans, tol, sEn, sFr, points });
const t = (points: number, d: number, en: string, fr: string, ok: boolean, sEn: string[], sFr: string[]): Q =>
  tf({ d, en, fr, ok, sEn, sFr, points });
const es = (d: number, en: string, fr: string, rubric: Rubric, sEn: string[], sFr: string[]): Q =>
  essay({ d, en, fr, rubric, sEn, sFr });
const sci = (a: number, b: number, c: number): Rubric => [
  ["facts", "Points scientifiques exacts", "Correct scientific points", a],
  ["terms", "Vocabulaire scientifique juste", "Correct scientific vocabulary", b],
  ["clar", "Clarté et organisation", "Clarity and organisation", c],
];

const B = (topic: string, titleEn: string, titleFr: string, stemEn: string, stemFr: string, questions: Q[], figure?: Fig): PaperBlock =>
  ({ topic, titleEn, titleFr, stemEn, stemFr, questions, ...(figure && { figure }) });
const P = (titleEn: string, titleFr: string, blocks: PaperBlock[]): PaperPart => ({ titleEn, titleFr, blocks });
const p1 = (marks: number, blocks: PaperBlock[]) =>
  P(`Paper 1 – ${marks} multiple-choice questions, answer ALL (${marks} marks)`, `Paper 1 – ${marks} questions à choix multiple, toutes obligatoires (${marks} points)`, blocks);
const secA = (marks: number, blocks: PaperBlock[]) =>
  P(`Section A – ${marks} multiple-choice questions (${marks} marks)`, `Section A – ${marks} questions à choix multiple (${marks} points)`, blocks);
const secB = (marks: number, blocks: PaperBlock[]) =>
  P(`Section B – Structured questions, answer ALL (${marks} marks)`, `Section B – Questions structurées, toutes obligatoires (${marks} points)`, blocks);

// ─── Figures SVG (aides dans content-papers-sci.mts) ───────────────────────────────────────────────────────────
const H_CIRCUIT_R = seriesParallel("E", "4 Ω", "6 Ω", "3 Ω", "r",
  "Circuit : une batterie de f.é.m. E et de résistance interne r alimente une résistance de 4 Ω en série avec deux résistances de 6 Ω et 3 Ω montées en parallèle.",
  "Circuit: a battery of e.m.f. E and internal resistance r supplies a 4 Ω resistor in series with 6 Ω and 3 Ω resistors connected in parallel.");

const A_PHOTO = axes({ xmin: 0, xmax: 50, ymin: -4, ymax: 16, ux: 6, uy: 10, dx: 10, dy: 2, grid: true, xl: "I", yl: "O₂" });
const PHOTO = [[0, -2], [10, 0], [20, 6], [30, 12], [40, 14], [50, 14]];
const H_PHOTO = fig(A_PHOTO.w, A_PHOTO.h,
  A_PHOTO.s + pth(PHOTO.map(([x, y], i) => `${i ? "L" : "M"}${A_PHOTO.X(x)},${A_PHOTO.Y(y)}`).join(" "), HI, "", 2) + PHOTO.map(([x, y]) => pt(A_PHOTO.X(x), A_PHOTO.Y(y))).join(""),
  "Graphique du dégagement net de dioxygène (O₂, unités arbitraires, de −4 à 16) en fonction de l'intensité lumineuse (I, de 0 à 50) : points (0 ; −2), (10 ; 0), (20 ; 6), (30 ; 12), (40 ; 14) et (50 ; 14) reliés par des segments.",
  "Graph of net oxygen release (O₂, arbitrary units, from −4 to 16) against light intensity (I, from 0 to 50): points (0; −2), (10; 0), (20; 6), (30; 12), (40; 14) and (50; 14) joined by straight lines.");

const A_ENL = axes({ xmin: 0, xmax: 7, ymin: 0, ymax: 5, ux: 40, grid: true });
const H_ENLARGE = fig(A_ENL.w, A_ENL.h,
  A_ENL.s + `<path d="M${A_ENL.X(1)},${A_ENL.Y(1)} L${A_ENL.X(3)},${A_ENL.Y(1)} L${A_ENL.X(1)},${A_ENL.Y(2)} Z" fill="${PALE}" stroke="${HI}" stroke-width="2"/>` +
  pt(A_ENL.X(1), A_ENL.Y(1), "A", -16, 16) + pt(A_ENL.X(3), A_ENL.Y(1), "B", 6, 16) + pt(A_ENL.X(1), A_ENL.Y(2), "C", -16, -4),
  "Quadrillage gradué de 0 à 7 en abscisse et de 0 à 5 en ordonnée, avec le triangle ABC : A(1, 1), B(3, 1) et C(1, 2).",
  "Grid graduated from 0 to 7 across and from 0 to 5 up, with triangle ABC: A(1, 1), B(3, 1) and C(1, 2).");

// Échelle 30 px par cm : AB = 8 cm, AC = 6 cm, angle A = 60°.
const H_TRI = fig(320, 230,
  pth("M40,200 L280,200 L130,44.1 Z", HI, "", 2) + arc(40, 200, 28, 0, 60) + tx(74, 190, "60°") +
  tx(30, 214, "A", "end") + tx(290, 214, "B") + tx(130, 36, "C", "middle") + tx(160, 220, "8 cm", "middle") + tx(76, 118, "6 cm", "end"),
  "Triangle ABC avec AB = 8 cm (côté horizontal), AC = 6 cm et l'angle BAC de 60°.",
  "Triangle ABC with AB = 8 cm (horizontal side), AC = 6 cm and angle BAC of 60°.");

// Échelle 5 px par mètre : PF = 50 m, hauteur 50 tan 32° ≈ 31,2 m.
const MAST = 5 * 50 * Math.tan((32 * Math.PI) / 180);
const H_MAST = fig(330, 220,
  ln(20, 190, 320, 190) + ln(290, 190, 290, 190 - MAST, INK, "", 4) + ln(40, 190, 290, 190 - MAST, HI, DASH, 2) +
  `<rect x="278" y="178" width="12" height="12" fill="none" stroke="${INK}"/>` + arc(40, 190, 40, 0, 32) + tx(86, 180, "32°") +
  tx(36, 206, "P", "end") + tx(296, 206, "F") + tx(298, 190 - MAST + 4, "T") + tx(165, 208, "50 m", "middle") + tx(300, 120, "h"),
  "Le point P est sur un terrain plat à 50 m du pied F d'un pylône vertical FT ; la ligne de visée PT (en pointillés) fait un angle d'élévation de 32° avec le sol ; h est la hauteur du pylône.",
  "Point P is on level ground 50 m from the foot F of a vertical mast FT; the line of sight PT (dashed) makes an angle of elevation of 32° with the ground; h is the height of the mast.");

// Échelle 6 px par cm : rayon 21 cm, angle 120°.
const H_SECTOR = fig(300, 200,
  `<path d="M150,170 L276,170 A126,126 0 0 0 87,60.9 Z" fill="${PALE}" stroke="${HI}" stroke-width="2"/>` + arc(150, 170, 24, 0, 120) +
  tx(166, 150, "120°") + tx(213, 188, "21 cm", "middle") + tx(146, 186, "O", "end"),
  "Secteur de disque de centre O, de rayon 21 cm et d'angle 120°.",
  "Sector of a circle with centre O, radius 21 cm and angle 120°.");

const H_TIN = cylinder("7 cm", "10 cm",
  "Boîte cylindrique de rayon 7 cm et de hauteur 10 cm, dessinée en perspective.",
  "Cylindrical tin of radius 7 cm and height 10 cm, drawn in perspective.");

const A_CRV = axes({ xmin: -4, xmax: 2, ymin: -3, ymax: 10, ux: 40, uy: 20, dy: 2, grid: true, xl: "x", yl: "y" });
const H_CURVE = fig(A_CRV.w, A_CRV.h,
  A_CRV.s + A_CRV.plot((x) => x * x + 3 * x, -4, 2) + pt(A_CRV.X(1), A_CRV.Y(4), "P", -18, -4) + tx(A_CRV.X(1.75), A_CRV.Y(9), "C"),
  "Courbe C d'équation y = x² + 3x tracée pour x de −4 à 2 (graduations : 1 en abscisse, 2 en ordonnée), avec le point P(1, 4).",
  "Curve C with equation y = x² + 3x drawn for x from −4 to 2 (graduations: 1 across, 2 up), with the point P(1, 4).");

// Échelle 4 px par mètre pour x = 25 m : côtés 100 px et 200 px.
const H_PEN = fig(330, 175,
  ln(50, 30, 290, 30, INK, "", 3) + Array.from({ length: 21 }, (_, i) => ln(50 + i * 12, 30, 60 + i * 12, 20, INK, "", 1)).join("") + ln(70, 30, 70, 130, INK, "", 2.5) + ln(270, 30, 270, 130, INK, "", 2.5) +
  ln(70, 130, 270, 130, INK, "", 2.5) + tx(58, 84, "x", "end") + tx(282, 84, "x") + tx(170, 152, "100 − 2x", "middle"),
  "Enclos rectangulaire adossé à un mur droit (hachuré) : les deux côtés perpendiculaires au mur mesurent x m et le côté parallèle au mur mesure 100 − 2x m.",
  "Rectangular pen against a straight wall (hatched): the two sides perpendicular to the wall are x m long and the side parallel to the wall is 100 − 2x m long.");

// ─── A Level Pure Mathematics with Statistics 0770 ─────────────────────────────────────────────────────────────
const A_MATH: PaperSeed[] = [
  paper({
    id: "paper-gce_a-math-1", exam: "GCE_A", subject: "MATH", kind: "PAPER", durationMin: 90,
    titleEn: "GCE A Level – Pure Mathematics with Statistics (0770) Paper 1, model paper", titleFr: "GCE A Level – Mathématiques pures et statistiques (0770) Paper 1, sujet type",
    parts: [p1(50, [
      B("PG.AMATH.LOGIC_SETS", "Logic and relations (2 marks)", "Logique et relations (2 points)", "", "", [
        m(1, "Which statement is equivalent to ¬(p ∧ q)?", "Quelle proposition équivaut à ¬(p ∧ q) ?", ["¬p ∨ ¬q", "¬p ∧ ¬q", "p ∨ q", "¬p ⇒ q"], 0,
          "De Morgan's law: ¬(p ∧ q) ≡ ¬p ∨ ¬q.", "Loi de De Morgan : ¬(p ∧ q) ≡ ¬p ∨ ¬q."),
        m(2, "On ℤ, a R b if and only if a − b is even. R is", "Sur ℤ, a R b si et seulement si a − b est pair. R est", [w("an equivalence relation", "une relation d'équivalence"), w("an order relation", "une relation d'ordre"), w("reflexive only", "seulement réflexive"), w("not transitive", "non transitive")], 0,
          "a − a = 0 is even; if a − b is even so is b − a; even + even is even: reflexive, symmetric and transitive.", "a − a = 0 est pair ; si a − b est pair, b − a aussi ; pair + pair est pair : réflexive, symétrique et transitive."),
      ]),
      B("GA.MATH.SERIES_NUM", "Sequences and series (3 marks)", "Suites et séries (3 points)", "", "", [
        m(1, "Find the sum of the first 20 terms of the arithmetic progression 3, 7, 11, …", "Calcule la somme des 20 premiers termes de la suite arithmétique 3, 7, 11, …", ["820", "800", "410", "79"], 0,
          "S₂₀ = 20/2 × (2 × 3 + 19 × 4) = 10 × 82 = 820.", "S₂₀ = 20/2 × (2 × 3 + 19 × 4) = 10 × 82 = 820."),
        m(1, "Find the sum to infinity of the geometric progression 12, 6, 3, …", "Calcule la somme infinie de la suite géométrique 12, 6, 3, …", ["24", "21", "18", "∞"], 0,
          "S∞ = a / (1 − r) = 12 / (1 − ½) = 24.", "S∞ = a / (1 − q) = 12 / (1 − ½) = 24."),
        m(2, "Find the coefficient of x² in the expansion of (1 + 2x)⁵.", "Calcule le coefficient de x² dans le développement de (1 + 2x)⁵.", ["40", "10", "20", "80"], 0,
          "C(5,2) × 2² = 10 × 4 = 40.", "C(5,2) × 2² = 10 × 4 = 40."),
      ]),
      B("PG.AMATH.DIFF", "Differentiation (3 marks)", "Dérivation (3 points)", "", "", [
        m(1, "Differentiate x² sin x.", "Dérive x² sin x.", ["2x sin x + x² cos x", "2x cos x", "2x sin x − x² cos x", "x² cos x"], 0,
          "Product rule: (uv)′ = u′v + uv′.", "Règle du produit : (uv)′ = u′v + uv′."),
        m(1, "Differentiate e^(3x).", "Dérive e^(3x).", ["3e^(3x)", "e^(3x)", "3x e^(3x−1)", "e^(3x)/3"], 0,
          "Chain rule: d/dx e^(kx) = k e^(kx).", "Dérivée composée : (e^(kx))′ = k e^(kx)."),
        m(2, "Differentiate ln(x² + 1).", "Dérive ln(x² + 1).", ["2x / (x² + 1)", "1 / (x² + 1)", "2x ln(x² + 1)", "1 / (2x)"], 0,
          "d/dx ln u = u′ / u with u = x² + 1, u′ = 2x.", "(ln u)′ = u′ / u avec u = x² + 1, u′ = 2x."),
      ]),
      B("PG.AMATH.CURVES", "Curves (2 marks)", "Étude de courbes (2 points)", "", "", [
        m(1, "The curve y = x² − 6x + 1 has a stationary point at", "La courbe y = x² − 6x + 1 a un point stationnaire en", [w("x = 3, a minimum", "x = 3, un minimum"), w("x = 3, a maximum", "x = 3, un maximum"), w("x = −3, a minimum", "x = −3, un minimum"), w("x = 6, a minimum", "x = 6, un minimum")], 0,
          "dy/dx = 2x − 6 = 0 at x = 3, and d²y/dx² = 2 > 0: minimum.", "y′ = 2x − 6 = 0 en x = 3, et y″ = 2 > 0 : minimum."),
        m(1, "Find the gradient of y = x³ at x = 2.", "Calcule le coefficient directeur de la tangente à y = x³ en x = 2.", ["12", "8", "6", "4"], 0,
          "dy/dx = 3x² = 12 at x = 2.", "y′ = 3x² = 12 en x = 2."),
      ]),
      B("PG.AMATH.TRIG", "Circular functions (2 marks)", "Fonctions circulaires (2 points)", "", "", [
        m(1, "Which identity is correct?", "Quelle identité est correcte ?", ["cos 2x = 1 − 2sin² x", "cos 2x = 2sin² x − 1", "sin 2x = 2sin x", "cos 2x = cos² x + sin² x"], 0,
          "cos 2x = cos² x − sin² x = 1 − 2sin² x.", "cos 2x = cos² x − sin² x = 1 − 2sin² x."),
        m(2, "Solve sin x = ½ for 0 ≤ x < 2π.", "Résous sin x = ½ pour 0 ≤ x < 2π.", ["π/6, 5π/6", "π/3, 2π/3", "π/6, 7π/6", "π/6 only"], 0,
          "sin(π/6) = ½ and sin(π − π/6) = ½.", "sin(π/6) = ½ et sin(π − π/6) = ½."),
      ]),
      B("GA.MATH.LOG_EXP", "Logarithms and exponentials (2 marks)", "Logarithmes et exponentielles (2 points)", "", "", [
        m(1, "Simplify e^(2 ln 3).", "Simplifie e^(2 ln 3).", ["9", "6", "e⁶", "3e²"], 0,
          "e^(2 ln 3) = e^(ln 9) = 9.", "e^(2 ln 3) = e^(ln 9) = 9."),
        m(1, "Solve ln x = 2.", "Résous ln x = 2.", ["x = e²", "x = 2e", "x = ln 2", "x = 100"], 0,
          "x = e².", "x = e²."),
      ]),
      B("GA.MATH.COMPLEX", "Complex numbers (3 marks)", "Nombres complexes (3 points)", "", "", [
        m(1, "Simplify (2 + 3i)(1 − i).", "Calcule (2 + 3i)(1 − i).", ["5 + i", "−1 + i", "5 − i", "2 − 3i"], 0,
          "2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i.", "2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i."),
        m(1, "Find |3 − 4i|.", "Calcule |3 − 4i|.", ["5", "7", "1", "25"], 0,
          "√(3² + 4²) = 5.", "√(3² + 4²) = 5."),
        m(1, "What is the principal argument of 1 + i?", "Quel est l'argument principal de 1 + i ?", ["π/4", "π/2", "−π/4", "3π/4"], 0,
          "The point (1, 1) is on the line y = x in the first quadrant: π/4.", "Le point (1, 1) est sur la droite y = x dans le premier quadrant : π/4."),
      ]),
      B("GA.MATH.INTEGRATION", "Integration (2 marks)", "Intégration (2 points)", "", "", [
        m(1, "Evaluate ∫₀¹ 2x dx.", "Calcule ∫₀¹ 2x dx.", ["1", "2", "½", "0"], 0,
          "[x²]₀¹ = 1.", "[x²]₀¹ = 1."),
        m(2, "Find ∫ x eˣ dx.", "Calcule ∫ x eˣ dx.", ["(x − 1)eˣ + c", "x eˣ + c", "½x² eˣ + c", "(x + 1)eˣ + c"], 0,
          "By parts: x eˣ − ∫ eˣ dx = (x − 1)eˣ + c.", "Par parties : x eˣ − ∫ eˣ dx = (x − 1)eˣ + c."),
      ]),
      B("GA.MATH.DIFF_EQ", "Differential equations (1 mark)", "Équations différentielles (1 point)", "", "", [
        m(2, "Solve dy/dx = 2y with y = 3 when x = 0.", "Résous dy/dx = 2y avec y = 3 quand x = 0.", ["y = 3e^(2x)", "y = 2e^(3x)", "y = 3 + 2x", "y = e^(2x) + 2"], 0,
          "Separating variables: ln y = 2x + c, so y = A e^(2x) with A = 3.", "Variables séparées : ln y = 2x + c, donc y = A e^(2x) avec A = 3."),
      ]),
      B("GA.MATH.MATRICES", "Matrices (1 mark)", "Matrices (1 point)", "", "", [
        m(1, "Which matrix represents a rotation of 90° anticlockwise about the origin?", "Quelle matrice représente la rotation de 90° dans le sens direct autour de l'origine ?", ["(0 −1 / 1 0)", "(0 1 / −1 0)", "(1 0 / 0 −1)", "(−1 0 / 0 −1)"], 0,
          "(1, 0) ↦ (0, 1) and (0, 1) ↦ (−1, 0): columns (0, 1) and (−1, 0).", "(1, 0) ↦ (0, 1) et (0, 1) ↦ (−1, 0) : colonnes (0, 1) et (−1, 0)."),
      ]),
      B("GA.MATH.VECTORS_3D", "Vectors (1 mark)", "Vecteurs (1 point)", "", "", [
        m(1, "Find the magnitude of the vector i + 2j + 2k.", "Calcule la norme du vecteur i + 2j + 2k.", ["3", "5", "9", "√5"], 0,
          "√(1 + 4 + 4) = 3.", "√(1 + 4 + 4) = 3."),
      ]),
      B("GA.MATH.PROBABILITY", "Probability (2 marks)", "Probabilités (2 points)", "", "", [
        m(1, "A and B are independent with P(A) = 0.5 and P(B) = 0.4. Find P(A ∩ B).", "A et B sont indépendants, P(A) = 0,5 et P(B) = 0,4. Calcule P(A ∩ B).", ["0.2", "0.9", "0.1", "0.45"], 0,
          "Independent: P(A ∩ B) = 0.5 × 0.4 = 0.2.", "Indépendants : P(A ∩ B) = 0,5 × 0,4 = 0,2."),
        m(1, "P(A ∩ B) = 0.12 and P(B) = 0.3. Find P(A | B).", "P(A ∩ B) = 0,12 et P(B) = 0,3. Calcule P(A | B).", ["0.4", "0.036", "0.18", "0.25"], 0,
          "P(A | B) = 0.12 / 0.3 = 0.4.", "P(A | B) = 0,12 / 0,3 = 0,4."),
      ]),
      B("GA.MATH.RANDOM_VAR", "Random variables (3 marks)", "Variables aléatoires (3 points)", "", "", [
        m(1, "X ~ B(10, 0.3). Find E(X).", "X suit B(10 ; 0,3). Calcule E(X).", ["3", "0.3", "2.1", "7"], 0,
          "E(X) = np = 10 × 0.3 = 3.", "E(X) = np = 10 × 0,3 = 3."),
        m(1, "X ~ B(10, 0.3). Find Var(X).", "X suit B(10 ; 0,3). Calcule V(X).", ["2.1", "3", "0.21", "0.9"], 0,
          "Var(X) = np(1 − p) = 10 × 0.3 × 0.7 = 2.1.", "V(X) = np(1 − p) = 10 × 0,3 × 0,7 = 2,1."),
        m(2, "P(X = 0) = 0.2, P(X = 1) = 0.5 and P(X = 2) = k. Find E(X).", "P(X = 0) = 0,2, P(X = 1) = 0,5 et P(X = 2) = k. Calcule E(X).", ["1.1", "1", "0.8", "1.3"], 0,
          "k = 1 − 0.7 = 0.3; E(X) = 0 + 0.5 + 2 × 0.3 = 1.1.", "k = 1 − 0,7 = 0,3 ; E(X) = 0 + 0,5 + 2 × 0,3 = 1,1."),
      ]),
      B("PG.AMATH.POISSON", "Poisson distribution (1 mark)", "Loi de Poisson (1 point)", "", "", [
        m(2, "X ~ Po(2). Find P(X = 0) to 3 decimal places.", "X suit la loi de Poisson P(2). Calcule P(X = 0) au millième.", ["0.135", "0.271", "0.865", "0.5"], 0,
          "P(X = 0) = e⁻² ≈ 0.135.", "P(X = 0) = e⁻² ≈ 0,135."),
      ]),
      B("GA.MATH.STATS_DATA", "Statistics (2 marks)", "Statistiques (2 points)", "", "", [
        m(1, "X ~ N(50, 4²). Find the standardised value z of x = 58.", "X suit N(50 ; 4²). Calcule la valeur centrée réduite z de x = 58.", ["2", "8", "0.5", "−2"], 0,
          "z = (58 − 50) / 4 = 2.", "z = (58 − 50) / 4 = 2."),
        m(1, "A product-moment correlation coefficient of r = −0.95 indicates", "Un coefficient de corrélation r = −0,95 indique", [w("a strong negative linear relationship", "une forte relation linéaire négative"), w("a weak negative relationship", "une faible relation négative"), w("no relationship", "aucune relation"), w("a strong positive relationship", "une forte relation positive")], 0,
          "|r| close to 1 means strong; the sign gives the direction.", "|r| proche de 1 signifie forte ; le signe donne le sens."),
      ]),
      B("PG.AMATH.SAMPLING", "Sampling (1 mark)", "Échantillonnage (1 point)", "", "", [
        m(1, "Samples of size 100 are taken from a population with standard deviation 10. Find the standard error of the mean.", "On prélève des échantillons de taille 100 dans une population d'écart type 10. Calcule l'erreur type de la moyenne.", ["1", "0.1", "10", "100"], 0,
          "σ / √n = 10 / 10 = 1.", "σ / √n = 10 / 10 = 1."),
      ]),
      B("PG.AMATH.DIFF", "Differentiation – further questions (3 marks)", "Dérivation – questions complémentaires (3 points)", "", "", [
        m(1, "Differentiate sin 3x with respect to x.", "Dérive sin 3x par rapport à x.", ["3 cos 3x", "cos 3x", "−3 cos 3x", "3 sin 3x"], 0,
          "Chain rule: d/dx sin(3x) = cos(3x) × 3.", "Dérivée d'une composée : (sin 3x)′ = 3 cos 3x."),
        m(1, "Differentiate ln(x² + 1) with respect to x.", "Dérive ln(x² + 1) par rapport à x.", ["2x / (x² + 1)", "1 / (x² + 1)", "2x ln(x² + 1)", "1 / (2x)"], 0,
          "(ln u)′ = u′ / u with u = x² + 1 and u′ = 2x.", "(ln u)′ = u′ / u avec u = x² + 1 et u′ = 2x."),
        m(2, "Find the x-coordinates of the stationary points of y = x³ − 3x.", "Trouve les abscisses des points stationnaires de y = x³ − 3x.", ["x = 1 and x = −1", "x = 0 only", "x = 3 and x = −3", "x = √3 and x = −√3"], 0,
          "dy/dx = 3x² − 3 = 0 gives x² = 1, so x = ±1.", "y′ = 3x² − 3 = 0 donne x² = 1, donc x = ±1."),
      ]),
      B("GA.MATH.INTEGRATION", "Integration – further questions (3 marks)", "Intégration – questions complémentaires (3 points)", "", "", [
        m(1, "Evaluate ∫₀¹ 3x² dx.", "Calcule ∫₀¹ 3x² dx.", ["1", "3", "1/3", "6"], 0,
          "[x³] from 0 to 1 = 1 − 0 = 1.", "[x³] de 0 à 1 = 1 − 0 = 1."),
        m(1, "Evaluate ∫₁ᵉ (2/x) dx.", "Calcule ∫₁ᵉ (2/x) dx.", ["2", "1", "2e", "2(e − 1)"], 0,
          "[2 ln x] from 1 to e = 2 ln e − 2 ln 1 = 2.", "[2 ln x] de 1 à e = 2 ln e − 2 ln 1 = 2."),
        m(1, "Find ∫ cos 2x dx.", "Calcule ∫ cos 2x dx.", ["½ sin 2x + c", "2 sin 2x + c", "−½ sin 2x + c", "sin 2x + c"], 0,
          "A primitive of cos(ax) is (1/a) sin(ax); here a = 2.", "Une primitive de cos(ax) est (1/a) sin(ax) ; ici a = 2."),
      ]),
      B("GA.MATH.COMPLEX", "Complex numbers – further questions (2 marks)", "Nombres complexes – questions complémentaires (2 points)", "", "", [
        m(1, "Find the modulus of 3 − 4i.", "Calcule le module de 3 − 4i.", ["5", "7", "1", "25"], 0,
          "|3 − 4i| = √(3² + 4²) = √25 = 5.", "|3 − 4i| = √(3² + 4²) = √25 = 5."),
        m(1, "Simplify (1 + i)².", "Simplifie (1 + i)².", ["2i", "2", "1 + i²", "2 + 2i"], 0,
          "(1 + i)² = 1 + 2i + i² = 1 + 2i − 1 = 2i.", "(1 + i)² = 1 + 2i + i² = 1 + 2i − 1 = 2i."),
      ]),
      B("GA.MATH.SERIES_NUM", "Sequences and series – further questions (2 marks)", "Suites et séries – questions complémentaires (2 points)", "", "", [
        m(1, "Find the sum to infinity of 8 + 4 + 2 + 1 + …", "Calcule la somme infinie 8 + 4 + 2 + 1 + …", ["16", "15", "∞", "8"], 0,
          "Geometric with a = 8 and r = ½: S∞ = a / (1 − r) = 8 / ½ = 16.", "Suite géométrique de premier terme 8 et de raison ½ : S = 8 / (1 − ½) = 16."),
        m(1, "Find the 10th term of the arithmetic progression 3, 7, 11, …", "Calcule le 10ᵉ terme de la suite arithmétique 3, 7, 11, …", ["39", "43", "40", "35"], 0,
          "u₁₀ = a + 9d = 3 + 9 × 4 = 39.", "u₁₀ = u₁ + 9r = 3 + 9 × 4 = 39."),
      ]),
      B("GA.MATH.LOG_EXP", "Logarithms and exponentials – further questions (2 marks)", "Logarithmes et exponentielles – questions complémentaires (2 points)", "", "", [
        m(1, "Solve e²ˣ = 9.", "Résous e²ˣ = 9.", ["x = ln 3", "x = ln 9", "x = 4.5", "x = 2 ln 9"], 0,
          "2x = ln 9 = 2 ln 3, so x = ln 3.", "2x = ln 9 = 2 ln 3, donc x = ln 3."),
        m(1, "Evaluate log₂ 32.", "Calcule log₂ 32.", ["5", "16", "4", "6"], 0,
          "2⁵ = 32, so log₂ 32 = 5.", "2⁵ = 32, donc log₂ 32 = 5."),
      ]),
      B("GA.MATH.MATRICES", "Matrices – further questions (2 marks)", "Matrices – questions complémentaires (2 points)", "", "", [
        m(1, "Find the determinant of the matrix with rows (2, 3) and (1, 4).", "Calcule le déterminant de la matrice de lignes (2, 3) et (1, 4).", ["5", "11", "8", "−5"], 0,
          "det = 2 × 4 − 3 × 1 = 5.", "dét = 2 × 4 − 3 × 1 = 5."),
        m(1, "Find the inverse of the diagonal matrix with rows (2, 0) and (0, 4).", "Calcule l'inverse de la matrice diagonale de lignes (2, 0) et (0, 4).", ["rows (½, 0) and (0, ¼)", "rows (−2, 0) and (0, −4)", "rows (4, 0) and (0, 2)", "rows (0, ½) and (¼, 0)"], 0,
          "For a diagonal matrix, invert each diagonal entry: ½ and ¼.", "Pour une matrice diagonale, on inverse chaque coefficient diagonal : ½ et ¼."),
      ]),
      B("GA.MATH.VECTORS_3D", "Vectors – further questions (2 marks)", "Vecteurs – questions complémentaires (2 points)", "", "", [
        m(1, "Find a·b for a = (1, 2, 3) and b = (4, −1, 2).", "Calcule a·b pour a = (1, 2, 3) et b = (4, −1, 2).", ["8", "12", "4", "−8"], 0,
          "a·b = 1 × 4 + 2 × (−1) + 3 × 2 = 4 − 2 + 6 = 8.", "a·b = 1 × 4 + 2 × (−1) + 3 × 2 = 4 − 2 + 6 = 8."),
        m(1, "Find the magnitude of the vector (2, −1, 2).", "Calcule la norme du vecteur (2, −1, 2).", ["3", "9", "√5", "5"], 0,
          "√(4 + 1 + 4) = √9 = 3.", "√(4 + 1 + 4) = √9 = 3."),
      ]),
      B("GA.MATH.RANDOM_VAR", "Random variables – further questions (3 marks)", "Variables aléatoires – questions complémentaires (3 points)", "", "", [
        m(1, "X ~ B(4, 0.5). Find P(X = 2).", "X suit la loi B(4 ; 0,5). Calcule P(X = 2).", ["3/8", "1/2", "1/4", "1/16"], 0,
          "P(X = 2) = C(4, 2) × 0.5⁴ = 6 / 16 = 3/8.", "P(X = 2) = C(4 ; 2) × 0,5⁴ = 6 / 16 = 3/8."),
        m(1, "X ~ B(20, 0.3). Find E(X).", "X suit la loi B(20 ; 0,3). Calcule E(X).", ["6", "4.2", "0.3", "14"], 0,
          "E(X) = np = 20 × 0.3 = 6.", "E(X) = np = 20 × 0,3 = 6."),
        m(1, "Var(X) = 5. Find Var(2X + 3).", "Var(X) = 5. Calcule Var(2X + 3).", ["20", "13", "10", "23"], 0,
          "Var(aX + b) = a² Var(X) = 4 × 5 = 20.", "Var(aX + b) = a² Var(X) = 4 × 5 = 20."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-math-2", exam: "GCE_A", subject: "MATH", kind: "PAPER", durationMin: 180,
    titleEn: "GCE A Level – Pure Mathematics with Statistics (0770) Paper 2, model paper", titleFr: "GCE A Level – Mathématiques pures et statistiques (0770) Paper 2, sujet type",
    parts: [P("Paper 2 – 10 questions of pure mathematics, answer ALL (100 marks)", "Paper 2 – 10 questions de mathématiques pures, toutes obligatoires (100 points)", [
      B("PG.AMATH.LOGIC_SETS", "Question 1 – Functions and logic (10 marks)", "Question 1 – Fonctions et logique (10 points)",
        "f and g are defined on ℝ by f(x) = 2x + 3 and g(x) = x².", "f et g sont définies sur ℝ par f(x) = 2x + 3 et g(x) = x².", [
        n(3, 1, "(a) Find fg(2).", "(a) Calcule f∘g(2).", 11, ["g(2) = 4.", "f(4) = 2 × 4 + 3 = 11."], ["g(2) = 4.", "f(4) = 2 × 4 + 3 = 11."]),
        n(3, 1, "(b) Find f⁻¹(7).", "(b) Calcule f⁻¹(7).", 2, ["f⁻¹(x) = (x − 3) / 2.", "f⁻¹(7) = 4 / 2 = 2."], ["f⁻¹(x) = (x − 3) / 2.", "f⁻¹(7) = 4 / 2 = 2."]),
        mc(4, 2, "(c) For which values of p and q is the implication p ⇒ q false?", "(c) Pour quelles valeurs de p et q l'implication p ⇒ q est-elle fausse ?", [w("p true and q false only", "seulement p vraie et q fausse"), w("p false and q true only", "seulement p fausse et q vraie"), w("both false", "les deux fausses"), w("never", "jamais")], 0,
          ["An implication fails only when a true premise leads to a false conclusion."], ["Une implication n'est fausse que si une hypothèse vraie mène à une conclusion fausse."]),
      ]),
      B("GA.MATH.SERIES_NUM", "Question 2 – Sequences and numerical methods (10 marks)", "Question 2 – Suites et méthodes numériques (10 points)",
        "The 3rd term of a geometric progression is 18 and its 6th term is 486. Separately, f(x) = x³ − x − 1.", "Le 3ᵉ terme d'une suite géométrique vaut 18 et son 6ᵉ terme 486. Par ailleurs, f(x) = x³ − x − 1.", [
        n(3, 1, "(a) Find the common ratio.", "(a) Calcule la raison.", 3, ["ar⁵ / ar² = r³ = 486 / 18 = 27.", "r = 3."], ["u₆ / u₃ = q³ = 486 / 18 = 27.", "q = 3."]),
        n(3, 1, "(b) It is given that r = 3. Find the first term.", "(b) On admet que la raison vaut 3. Calcule le premier terme.", 2, ["a × 3² = 18.", "a = 2."], ["u₁ × 3² = 18.", "u₁ = 2."]),
        mc(2, 1, "(c) Why does f(x) = 0 have a root between 1 and 2?", "(c) Pourquoi f(x) = 0 a-t-elle une racine entre 1 et 2 ?", [w("f(1) = −1 and f(2) = 5 have opposite signs and f is continuous", "f(1) = −1 et f(2) = 5 sont de signes contraires et f est continue"), w("f(1) = f(2)", "f(1) = f(2)"), w("f is decreasing", "f est décroissante"), w("f(1.5) = 0", "f(1,5) = 0")], 0,
          ["A continuous function changing sign on [1, 2] vanishes in between."], ["Une fonction continue qui change de signe sur [1, 2] s'y annule."]),
        n(2, 2, "(d) Apply one Newton-Raphson iteration from x₀ = 1.5. Give x₁ to 3 decimal places.", "(d) Applique une itération de Newton-Raphson à partir de x₀ = 1,5. Donne x₁ au millième.", 1.348,
          ["f(1.5) = 0.875 and f′(x) = 3x² − 1 gives f′(1.5) = 5.75.", "x₁ = 1.5 − 0.875 / 5.75 ≈ 1.348."], ["f(1,5) = 0,875 et f′(x) = 3x² − 1 donne f′(1,5) = 5,75.", "x₁ = 1,5 − 0,875 / 5,75 ≈ 1,348."], 0.001),
      ]),
      B("PG.AMATH.DIFF", "Question 3 – Differentiation (10 marks)", "Question 3 – Dérivation (10 points)", "", "", [
        n(3, 1, "(a) y = (2x + 1)³. Find dy/dx at x = 1.", "(a) y = (2x + 1)³. Calcule dy/dx en x = 1.", 54, ["dy/dx = 3(2x + 1)² × 2 = 6(2x + 1)².", "At x = 1: 6 × 9 = 54."], ["y′ = 3(2x + 1)² × 2 = 6(2x + 1)².", "En x = 1 : 6 × 9 = 54."]),
        n(3, 2, "(b) y = x / (x + 1). Find dy/dx at x = 1.", "(b) y = x / (x + 1). Calcule dy/dx en x = 1.", 0.25, ["Quotient rule: dy/dx = [(x + 1) − x] / (x + 1)² = 1 / (x + 1)².", "At x = 1: 1/4 = 0.25."], ["Règle du quotient : y′ = [(x + 1) − x] / (x + 1)² = 1 / (x + 1)².", "En x = 1 : 1/4 = 0,25."]),
        n(4, 1, "(c) y = sin 3x. Find dy/dx at x = 0.", "(c) y = sin 3x. Calcule dy/dx en x = 0.", 3, ["dy/dx = 3 cos 3x.", "At x = 0: 3 cos 0 = 3."], ["y′ = 3 cos 3x.", "En x = 0 : 3 cos 0 = 3."]),
      ]),
      B("PG.AMATH.CURVES", "Question 4 – Stationary points (10 marks)", "Question 4 – Points stationnaires (10 points)",
        "The curve C has equation y = x³ − 3x² − 9x + 5.", "La courbe C a pour équation y = x³ − 3x² − 9x + 5.", [
        n(3, 2, "(a) Find the x-coordinate of the maximum point.", "(a) Donne l'abscisse du point maximum.", -1, ["dy/dx = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0 at x = −1 or 3.", "d²y/dx² = 6x − 6 < 0 at x = −1: maximum."], ["y′ = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0 en x = −1 ou 3.", "y″ = 6x − 6 < 0 en x = −1 : maximum."]),
        n(2, 1, "(b) It is given that the maximum is at x = −1. Find its y-coordinate.", "(b) On admet que le maximum est en x = −1. Calcule son ordonnée.", 10, ["y = −1 − 3 + 9 + 5 = 10."], ["y = −1 − 3 + 9 + 5 = 10."]),
        n(3, 1, "(c) The minimum is at x = 3. Find its y-coordinate.", "(c) Le minimum est en x = 3. Calcule son ordonnée.", -22, ["y = 27 − 27 − 27 + 5.", "y = −22."], ["y = 27 − 27 − 27 + 5.", "y = −22."]),
        mc(2, 1, "(d) What is d²y/dx² at x = 3, and what does it show?", "(d) Que vaut d²y/dx² en x = 3, et que montre-t-il ?", [w("12 > 0: minimum", "12 > 0 : minimum"), w("−12 < 0: maximum", "−12 < 0 : maximum"), w("0: inflexion", "0 : inflexion"), w("12 > 0: maximum", "12 > 0 : maximum")], 0,
          ["d²y/dx² = 6(3) − 6 = 12, positive, so a minimum."], ["y″ = 6 × 3 − 6 = 12, positif, donc un minimum."]),
      ]),
      B("PG.AMATH.TRIG", "Question 5 – R sin(x + α) (10 marks)", "Question 5 – R sin(x + α) (10 points)",
        "3 sin x + 4 cos x is written in the form R sin(x + α), with R > 0 and 0° < α < 90°.", "On écrit 3 sin x + 4 cos x sous la forme R sin(x + α), avec R > 0 et 0° < α < 90°.", [
        n(3, 1, "(a) Find R.", "(a) Calcule R.", 5, ["R cos α = 3 and R sin α = 4.", "R = √(9 + 16) = 5."], ["R cos α = 3 et R sin α = 4.", "R = √(9 + 16) = 5."]),
        n(3, 2, "(b) Find α in degrees, to 2 decimal places.", "(b) Calcule α en degrés, au centième.", 53.13, ["tan α = 4/3.", "α ≈ 53.13°."], ["tan α = 4/3.", "α ≈ 53,13°."], 0.0005),
        n(4, 2, "(c) It is given that R = 5. Find the maximum value of 3 sin x + 4 cos x + 2.", "(c) On admet que R = 5. Calcule la valeur maximale de 3 sin x + 4 cos x + 2.", 7, ["The maximum of 5 sin(x + α) is 5.", "Maximum = 5 + 2 = 7."], ["Le maximum de 5 sin(x + α) est 5.", "Maximum = 5 + 2 = 7."]),
      ]),
      B("GA.MATH.COMPLEX", "Question 6 – Complex numbers (10 marks)", "Question 6 – Nombres complexes (10 points)",
        "z = 1 + i√3.", "z = 1 + i√3.", [
        n(2, 1, "(a) Find |z|.", "(a) Calcule |z|.", 2, ["|z| = √(1 + 3) = 2."], ["|z| = √(1 + 3) = 2."]),
        n(2, 1, "(b) Find arg z in degrees.", "(b) Calcule arg z en degrés.", 60, ["tan θ = √3 with z in the first quadrant.", "θ = 60° (π/3)."], ["tan θ = √3 avec z dans le premier quadrant.", "θ = 60° (π/3)."]),
        n(3, 2, "(c) It is given that z = 2(cos 60° + i sin 60°). Use de Moivre's theorem to find z³ (a real number).", "(c) On admet que z = 2(cos 60° + i sin 60°). Utilise la formule de Moivre pour calculer z³ (un réel).", -8, ["z³ = 2³(cos 180° + i sin 180°).", "z³ = 8 × (−1) = −8."], ["z³ = 2³(cos 180° + i sin 180°).", "z³ = 8 × (−1) = −8."]),
        n(3, 2, "(d) Solve z² − 4z + 13 = 0 and give the imaginary part of the root with positive imaginary part.", "(d) Résous z² − 4z + 13 = 0 et donne la partie imaginaire de la racine de partie imaginaire positive.", 3, ["Δ = 16 − 52 = −36 = (6i)².", "z = (4 ± 6i) / 2 = 2 ± 3i; imaginary part 3."], ["Δ = 16 − 52 = −36 = (6i)².", "z = (4 ± 6i) / 2 = 2 ± 3i ; partie imaginaire 3."]),
      ]),
      B("GA.MATH.INTEGRATION", "Question 7 – Integration (10 marks)", "Question 7 – Intégration (10 points)", "", "", [
        n(3, 2, "(a) Evaluate ∫₁^e ln x dx.", "(a) Calcule ∫₁^e ln x dx.", 1, ["By parts: ∫ ln x dx = x ln x − x.", "[x ln x − x]₁^e = (e − e) − (0 − 1) = 1."], ["Par parties : ∫ ln x dx = x ln x − x.", "[x ln x − x]₁^e = (e − e) − (0 − 1) = 1."]),
        n(3, 2, "(b) Evaluate ∫₀^(π/2) sin x cos x dx.", "(b) Calcule ∫₀^(π/2) sin x cos x dx.", 0.5, ["sin x cos x = ½ sin 2x, with antiderivative −¼ cos 2x.", "[−¼ cos 2x]₀^(π/2) = ¼ + ¼ = ½."], ["sin x cos x = ½ sin 2x, de primitive −¼ cos 2x.", "[−¼ cos 2x]₀^(π/2) = ¼ + ¼ = ½."]),
        n(4, 2, "(c) Find the area enclosed by y = x² and y = 2x, to 3 decimal places.", "(c) Calcule l'aire comprise entre y = x² et y = 2x, au millième.", 1.333, ["The curves meet at x = 0 and x = 2.", "Area = ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3 ≈ 1.333."], ["Les courbes se coupent en x = 0 et x = 2.", "Aire = ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3 ≈ 1,333."], 0.001),
      ]),
      B("GA.MATH.DIFF_EQ", "Question 8 – Population growth (10 marks)", "Question 8 – Croissance d'une population (10 points)",
        "The population P of a town satisfies dP/dt = 0.02P, where t is in years, and P = 50 000 when t = 0.", "La population P d'une ville vérifie dP/dt = 0,02P, t en années, et P = 50 000 quand t = 0.", [
        mc(2, 1, "(a) Which is the solution?", "(a) Quelle est la solution ?", ["P = 50 000 e^(0.02t)", "P = 50 000 + 0.02t", "P = 0.02 e^(50 000t)", "P = 50 000 e^(−0.02t)"], 0,
          ["Separate: dP/P = 0.02 dt, so ln P = 0.02t + c and P = 50 000 e^(0.02t)."], ["Variables séparées : dP/P = 0,02 dt, donc ln P = 0,02t + c et P = 50 000 e^(0,02t)."]),
        n(4, 2, "(b) It is given that P = 50 000 e^(0.02t). Find P after 10 years, to the nearest whole number.", "(b) On admet que P = 50 000 e^(0,02t). Calcule P au bout de 10 ans, à l'unité près.", 61070, ["P = 50 000 e^0.2.", "P ≈ 61 070."], ["P = 50 000 e^0,2.", "P ≈ 61 070."], 0.001),
        n(4, 2, "(c) Find the time for the population to double, in years to 2 decimal places.", "(c) Calcule le temps de doublement de la population, en années au centième.", 34.66, ["e^(0.02t) = 2, so 0.02t = ln 2.", "t = ln 2 / 0.02 ≈ 34.66 years."], ["e^(0,02t) = 2, donc 0,02t = ln 2.", "t = ln 2 / 0,02 ≈ 34,66 ans."], 0.001),
      ]),
      B("GA.MATH.MATRICES", "Question 9 – Matrices (10 marks)", "Question 9 – Matrices (10 points)",
        "M is the matrix (1 2 / 3 4), representing a transformation T of the plane.", "M est la matrice (1 2 / 3 4), qui représente une transformation T du plan.", [
        n(2, 1, "(a) Find det M.", "(a) Calcule dét M.", -2, ["det M = 1 × 4 − 2 × 3 = −2."], ["dét M = 1 × 4 − 2 × 3 = −2."]),
        mc(3, 2, "(b) It is given that det M = −2. Find M⁻¹.", "(b) On admet que dét M = −2. Calcule M⁻¹.", ["(−2 1 / 1.5 −0.5)", "(4 −2 / −3 1)", "(2 −1 / −1.5 0.5)", "(−2 1.5 / 1 −0.5)"], 0,
          ["M⁻¹ = (1/det)(4 −2 / −3 1) = −½(4 −2 / −3 1).", "M⁻¹ = (−2 1 / 1.5 −0.5)."], ["M⁻¹ = (1/dét)(4 −2 / −3 1) = −½(4 −2 / −3 1).", "M⁻¹ = (−2 1 / 1,5 −0,5)."]),
        n(2, 1, "(c) Find the y-coordinate of the image of the point (1, 1) under T.", "(c) Calcule l'ordonnée de l'image du point (1, 1) par T.", 7, ["M(1, 1) = (1 + 2, 3 + 4) = (3, 7)."], ["M(1, 1) = (1 + 2, 3 + 4) = (3, 7)."]),
        n(3, 2, "(d) A triangle of area 5 cm² is transformed by T. Find the area of its image, in cm².", "(d) Un triangle d'aire 5 cm² est transformé par T. Calcule l'aire de son image, en cm².", 10, ["Areas are multiplied by |det M| = 2.", "Image area = 5 × 2 = 10 cm²."], ["Les aires sont multipliées par |dét M| = 2.", "Aire de l'image = 5 × 2 = 10 cm²."]),
      ]),
      B("GA.MATH.VECTORS_3D", "Question 10 – Lines in space (10 marks)", "Question 10 – Droites de l'espace (10 points)",
        "A(1, 0, 2) and B(3, 2, 1) are points in space.", "A(1, 0, 2) et B(3, 2, 1) sont des points de l'espace.", [
        n(3, 1, "(a) Find |AB|.", "(a) Calcule AB.", 3, ["AB = (2, 2, −1).", "|AB| = √(4 + 4 + 1) = 3."], ["AB→ = (2, 2, −1).", "AB = √(4 + 4 + 1) = 3."]),
        mc(3, 1, "(b) The line AB is r = (1, 0, 2) + t(2, 2, −1). Which point has t = 2?", "(b) La droite (AB) a pour équation r = (1, 0, 2) + t(2, 2, −1). Quel point correspond à t = 2 ?", ["(5, 4, 0)", "(3, 2, 1)", "(4, 4, 0)", "(5, 4, 4)"], 0,
          ["(1 + 4, 0 + 4, 2 − 2) = (5, 4, 0)."], ["(1 + 4, 0 + 4, 2 − 2) = (5, 4, 0)."]),
        n(4, 3, "(c) Find, in degrees to 2 decimal places, the angle between AB and the unit vector k.", "(c) Calcule, en degrés au centième, l'angle entre AB→ et le vecteur unitaire k.", 109.47, ["cos θ = (AB · k) / (|AB| × 1) = −1 / 3.", "θ = cos⁻¹(−1/3) ≈ 109.47°."], ["cos θ = (AB→ · k) / (AB × 1) = −1 / 3.", "θ = cos⁻¹(−1/3) ≈ 109,47°."], 0.0005),
      ]),
    ])],
  }),
];

// ─── A Level Physics 0780 ──────────────────────────────────────────────────────────────────────────────────────
const A_PHY: PaperSeed[] = [
  paper({
    id: "paper-gce_a-phy-1", exam: "GCE_A", subject: "PHY", kind: "PAPER", durationMin: 90,
    titleEn: "GCE A Level – Physics (0780) Paper 1, model paper", titleFr: "GCE A Level – Physique (0780) Paper 1, sujet type",
    parts: [p1(50, [
      B("GA.PHY.DIMENSIONS", "Units and dimensions (3 marks)", "Unités et dimensions (3 points)", "", "", [
        m(1, "What are the dimensions of force?", "Quelle est la dimension d'une force ?", ["MLT⁻²", "MLT⁻¹", "ML²T⁻²", "MT⁻²"], 0, "F = ma: kg × m s⁻².", "F = ma : kg × m s⁻²."),
        m(1, "What is the SI unit of the Planck constant?", "Quelle est l'unité SI de la constante de Planck ?", ["J s", "J s⁻¹", "J Hz", "W s⁻¹"], 0, "h = E / f: J ÷ s⁻¹ = J s.", "h = E / f : J ÷ s⁻¹ = J s."),
        m(1, "Which of these is an SI base quantity?", "Laquelle est une grandeur de base du SI ?", [w("electric current", "l'intensité du courant"), w("charge", "la charge"), w("force", "la force"), w("energy", "l'énergie")], 0, "The ampere is a base unit; the coulomb is derived (A s).", "L'ampère est une unité de base ; le coulomb est dérivé (A s)."),
      ]),
      B("GA.PHY.GASES", "Gases and kinetic theory (3 marks)", "Gaz et théorie cinétique (3 points)", "", "", [
        m(2, "2 mol of an ideal gas at 300 K occupies 0.05 m³. What is its pressure? (R = 8.31 J mol⁻¹ K⁻¹)", "2 mol de gaz parfait à 300 K occupent 0,05 m³. Quelle est leur pression ? (R = 8,31 J mol⁻¹ K⁻¹)", ["about 1.0 × 10⁵ Pa", "about 1.0 × 10³ Pa", "about 5.0 × 10⁴ Pa", "about 2.5 × 10⁵ Pa"], 0,
          "p = nRT / V = 2 × 8.31 × 300 / 0.05 ≈ 9.97 × 10⁴ Pa.", "p = nRT / V = 2 × 8,31 × 300 / 0,05 ≈ 9,97 × 10⁴ Pa."),
        m(1, "The absolute temperature of a gas is doubled. Its mean molecular kinetic energy", "On double la température absolue d'un gaz. L'énergie cinétique moyenne de ses molécules", [w("doubles", "double"), w("quadruples", "quadruple"), w("is unchanged", "ne change pas"), w("increases by √2", "est multipliée par √2")], 0, "Mean KE = (3/2)kT is proportional to T.", "Ec moyenne = (3/2)kT est proportionnelle à T."),
        m(1, "The absolute temperature of a gas is multiplied by 4. The r.m.s. speed of its molecules is multiplied by", "On multiplie par 4 la température absolue d'un gaz. La vitesse quadratique moyenne de ses molécules est multipliée par", ["2", "4", "16", "√2"], 0, "c_rms ∝ √T and √4 = 2.", "v ∝ √T et √4 = 2."),
      ]),
      B("GA.PHY.CIRCUITS", "Circuits (3 marks)", "Circuits (3 points)", "", "", [
        m(1, "A cell of e.m.f. 3 V and internal resistance 1 Ω is connected to a 5 Ω resistor. Find the current.", "Une pile de f.é.m. 3 V et de résistance interne 1 Ω alimente une résistance de 5 Ω. Calcule le courant.", ["0.5 A", "0.6 A", "3 A", "0.75 A"], 0, "I = E / (R + r) = 3 / 6 = 0.5 A.", "I = E / (R + r) = 3 / 6 = 0,5 A."),
        m(1, "In the same circuit (I = 0.5 A), what is the terminal p.d.?", "Dans le même circuit (I = 0,5 A), quelle est la tension aux bornes de la pile ?", ["2.5 V", "3 V", "0.5 V", "2 V"], 0, "V = E − Ir = 3 − 0.5 = 2.5 V.", "U = E − rI = 3 − 0,5 = 2,5 V."),
        m(1, "Kirchhoff's first law is a consequence of the conservation of", "La première loi de Kirchhoff découle de la conservation", [w("charge", "de la charge"), w("energy", "de l'énergie"), w("momentum", "de la quantité de mouvement"), w("mass", "de la masse")], 0, "Charge entering a junction equals charge leaving it.", "La charge qui entre dans un nœud égale celle qui en sort."),
      ]),
      B("GA.PHY.PHOTOELECTRIC", "Photoelectric effect (3 marks)", "Effet photoélectrique (3 points)", "", "", [
        m(1, "Einstein's photoelectric equation is", "L'équation photoélectrique d'Einstein est", ["hf = φ + ½mv²max", "hf = φ − ½mv²max", "f = φ + h", "E = mc²"], 0, "Photon energy = work function + maximum kinetic energy.", "Énergie du photon = travail d'extraction + énergie cinétique maximale."),
        m(1, "Above the threshold frequency, increasing the intensity of the light", "Au-dessus de la fréquence seuil, augmenter l'intensité de la lumière", [w("increases the number of electrons but not their maximum energy", "augmente le nombre d'électrons mais pas leur énergie maximale"), w("increases the maximum energy of the electrons", "augmente l'énergie maximale des électrons"), w("has no effect", "n'a aucun effet"), w("reduces the threshold frequency", "réduit la fréquence seuil")], 0, "More photons per second, each with the same energy hf.", "Plus de photons par seconde, chacun de même énergie hf."),
        m(1, "Find the energy of a photon of frequency 5 × 10¹⁴ Hz. (h = 6.6 × 10⁻³⁴ J s)", "Calcule l'énergie d'un photon de fréquence 5 × 10¹⁴ Hz. (h = 6,6 × 10⁻³⁴ J s)", ["3.3 × 10⁻¹⁹ J", "1.3 × 10⁻⁴⁸ J", "3.3 × 10⁻²⁰ J", "7.6 × 10⁴⁷ J"], 0, "E = hf = 6.6 × 10⁻³⁴ × 5 × 10¹⁴ = 3.3 × 10⁻¹⁹ J.", "E = hf = 6,6 × 10⁻³⁴ × 5 × 10¹⁴ = 3,3 × 10⁻¹⁹ J."),
      ]),
      B("GA.PHY.ELECTROSTATICS", "Electrostatics (3 marks)", "Électrostatique (3 points)", "", "", [
        m(1, "The distance between two point charges is doubled. The force between them becomes", "On double la distance entre deux charges ponctuelles. La force entre elles devient", [w("one quarter", "quatre fois plus petite"), w("one half", "deux fois plus petite"), w("double", "deux fois plus grande"), w("unchanged", "inchangée")], 0, "Coulomb's law: F ∝ 1/r².", "Loi de Coulomb : F ∝ 1/r²."),
        m(1, "A charge of 4 × 10⁻⁶ C feels a force of 2 × 10⁻³ N. Find the field strength.", "Une charge de 4 × 10⁻⁶ C subit une force de 2 × 10⁻³ N. Calcule l'intensité du champ.", ["500 N/C", "8 × 10⁻⁹ N/C", "2 000 N/C", "0.002 N/C"], 0, "E = F / q = 2 × 10⁻³ / 4 × 10⁻⁶ = 500 N/C.", "E = F / q = 2 × 10⁻³ / 4 × 10⁻⁶ = 500 N/C."),
        m(1, "Electric field lines point", "Les lignes de champ électrique sont orientées", [w("from positive to negative charges", "des charges positives vers les charges négatives"), w("from negative to positive charges", "des charges négatives vers les charges positives"), w("along equipotentials", "le long des équipotentielles"), w("in circles round a charge", "en cercles autour d'une charge")], 0, "They show the force on a positive test charge.", "Elles indiquent la force sur une charge d'essai positive."),
      ]),
      B("GA.PHY.THERMAL", "Calorimetry (2 marks)", "Calorimétrie (2 points)", "", "", [
        m(1, "Specific latent heat of fusion is the energy needed to", "La chaleur latente massique de fusion est l'énergie nécessaire pour", [w("melt 1 kg of a solid at constant temperature", "fondre 1 kg de solide à température constante"), w("raise 1 kg by 1 K", "élever 1 kg de 1 K"), w("boil 1 kg of liquid", "vaporiser 1 kg de liquide"), w("melt any mass of solid", "fondre une masse quelconque de solide")], 0, "Latent heat changes state without changing temperature.", "La chaleur latente change l'état sans changer la température."),
        m(1, "How much energy melts 0.1 kg of ice at 0 °C? (L = 3.34 × 10⁵ J/kg)", "Quelle énergie faut-il pour fondre 0,1 kg de glace à 0 °C ? (L = 3,34 × 10⁵ J/kg)", ["33 400 J", "3 340 000 J", "334 J", "3 340 J"], 0, "Q = mL = 0.1 × 3.34 × 10⁵ = 33 400 J.", "Q = mL = 0,1 × 3,34 × 10⁵ = 33 400 J."),
      ]),
      B("GA.PHY.AC_RLC", "Alternating current (2 marks)", "Courant alternatif (2 points)", "", "", [
        m(1, "An a.c. supply has a peak voltage of 325 V. Its r.m.s. value is about", "Une tension alternative a une valeur crête de 325 V. Sa valeur efficace vaut environ", ["230 V", "325 V", "460 V", "163 V"], 0, "V_rms = V₀ / √2 = 325 / 1.414 ≈ 230 V.", "U_eff = U₀ / √2 = 325 / 1,414 ≈ 230 V."),
        m(1, "As the frequency increases, the reactance of a capacitor", "Quand la fréquence augmente, la réactance d'un condensateur", [w("decreases", "diminue"), w("increases", "augmente"), w("stays constant", "reste constante"), w("becomes infinite", "devient infinie")], 0, "X_C = 1 / (2πfC) falls as f rises.", "X_C = 1 / (2πfC) diminue quand f augmente."),
      ]),
      B("PG.APHY.CIRCULAR", "Circular motion (2 marks)", "Mouvement circulaire (2 points)", "", "", [
        m(1, "A body moves at 10 m/s in a circle of radius 5 m. Find its centripetal acceleration.", "Un corps décrit un cercle de rayon 5 m à 10 m/s. Calcule son accélération centripète.", ["20 m/s²", "2 m/s²", "50 m/s²", "500 m/s²"], 0, "a = v² / r = 100 / 5 = 20 m/s².", "a = v² / r = 100 / 5 = 20 m/s²."),
        m(1, "A wheel turns at 2 revolutions per second. Find its angular velocity.", "Une roue fait 2 tours par seconde. Calcule sa vitesse angulaire.", ["4π rad/s", "2π rad/s", "π rad/s", "2 rad/s"], 0, "ω = 2πf = 4π rad/s.", "ω = 2πf = 4π rad/s."),
      ]),
      B("PG.APHY.GRAVITATION", "Gravitation (2 marks)", "Gravitation (2 points)", "", "", [
        m(1, "At a height equal to one Earth radius above the surface, g becomes", "À une altitude égale au rayon terrestre, g devient", ["g/4", "g/2", "2g", "g"], 0, "g ∝ 1/r² and r doubles.", "g ∝ 1/r² et r double."),
        m(1, "The period of a geostationary satellite is", "La période d'un satellite géostationnaire est", [w("24 hours", "24 heures"), w("12 hours", "12 heures"), w("90 minutes", "90 minutes"), w("one year", "un an")], 0, "It turns with the Earth, so it stays above the same point.", "Il tourne avec la Terre et reste au-dessus du même point."),
      ]),
      B("PG.APHY.WAVES", "Waves (3 marks)", "Ondes (3 points)", "", "", [
        m(1, "In a stationary wave, the distance between adjacent nodes is", "Dans une onde stationnaire, la distance entre deux nœuds voisins est", ["λ/2", "λ", "λ/4", "2λ"], 0, "Nodes are half a wavelength apart.", "Les nœuds sont séparés d'une demi-longueur d'onde."),
        m(2, "In a Young's double-slit experiment, λ = 600 nm, D = 1.5 m and a = 0.5 mm. Find the fringe spacing.", "Dans l'expérience des fentes de Young, λ = 600 nm, D = 1,5 m et a = 0,5 mm. Calcule l'interfrange.", ["1.8 mm", "0.18 mm", "18 mm", "0.2 mm"], 0, "x = λD / a = 600 × 10⁻⁹ × 1.5 / 0.5 × 10⁻³ = 1.8 × 10⁻³ m.", "i = λD / a = 600 × 10⁻⁹ × 1,5 / 0,5 × 10⁻³ = 1,8 × 10⁻³ m."),
        m(1, "Diffraction through a gap is most noticeable when the gap width is", "La diffraction par une ouverture est la plus marquée quand la largeur de l'ouverture est", [w("about equal to the wavelength", "voisine de la longueur d'onde"), w("much larger than the wavelength", "très supérieure à la longueur d'onde"), w("zero", "nulle"), w("unrelated to the wavelength", "sans rapport avec la longueur d'onde")], 0, "Spreading is greatest when gap ≈ λ.", "L'étalement est maximal quand l'ouverture ≈ λ."),
      ]),
      B("PG.APHY.CAPACITORS", "Capacitors (2 marks)", "Condensateurs (2 points)", "", "", [
        m(1, "Find the energy stored in a 100 μF capacitor charged to 10 V.", "Calcule l'énergie stockée dans un condensateur de 100 μF chargé sous 10 V.", ["5 mJ", "1 mJ", "10 mJ", "0.5 J"], 0, "W = ½CV² = ½ × 10⁻⁴ × 100 = 5 × 10⁻³ J.", "W = ½CU² = ½ × 10⁻⁴ × 100 = 5 × 10⁻³ J."),
        m(1, "Find the time constant of a 10 kΩ resistor in series with a 100 μF capacitor.", "Calcule la constante de temps d'une résistance de 10 kΩ en série avec un condensateur de 100 μF.", ["1 s", "0.1 s", "10 s", "1 ms"], 0, "τ = RC = 10⁴ × 10⁻⁴ = 1 s.", "τ = RC = 10⁴ × 10⁻⁴ = 1 s."),
      ]),
      B("PG.APHY.INDUCTION", "Induction (1 mark)", "Induction (1 point)", "", "", [
        m(1, "Lenz's law is a consequence of the conservation of", "La loi de Lenz découle de la conservation", [w("energy", "de l'énergie"), w("charge", "de la charge"), w("mass", "de la masse"), w("momentum", "de la quantité de mouvement")], 0, "The induced current opposes the change, so work must be done to produce it.", "Le courant induit s'oppose à la variation : il faut fournir un travail pour le produire."),
      ]),
      B("PG.APHY.NUCLEAR", "Nuclear physics (2 marks)", "Physique nucléaire (2 points)", "", "", [
        m(1, "Binding energy per nucleon is greatest for nuclei near", "L'énergie de liaison par nucléon est maximale pour les noyaux proches de", [w("iron-56", "fer 56"), w("hydrogen-1", "hydrogène 1"), w("uranium-235", "uranium 235"), w("helium-3", "hélium 3")], 0, "Iron-56 sits at the peak of the binding-energy curve.", "Le fer 56 est au sommet de la courbe d'énergie de liaison."),
        m(1, "Fission of uranium-235 in a reactor is triggered mainly by", "La fission de l'uranium 235 dans un réacteur est surtout déclenchée par", [w("slow (thermal) neutrons", "des neutrons lents (thermiques)"), w("fast protons", "des protons rapides"), w("alpha particles", "des particules alpha"), w("gamma rays", "des rayons gamma")], 0, "The moderator slows neutrons so U-235 captures them easily.", "Le modérateur ralentit les neutrons pour que l'U 235 les capture facilement."),
      ]),
      B("PG.APHY.CIRCULAR", "Circular motion – further questions (2 marks)", "Mouvement circulaire – questions complémentaires (2 points)", "", "", [
        m(1, "A body moves at a steady 4 m s⁻¹ on a circle of radius 2 m. Find its centripetal acceleration.", "Un corps se déplace à 4 m s⁻¹ constants sur un cercle de rayon 2 m. Calcule son accélération centripète.", ["8 m s⁻²", "2 m s⁻²", "32 m s⁻²", "16 m s⁻²"], 0,
          "a = v² / r = 16 / 2 = 8 m s⁻².", "a = v² / r = 16 / 2 = 8 m s⁻²."),
        m(1, "A wheel turns at 2 revolutions per second. Find its angular velocity.", "Une roue fait 2 tours par seconde. Calcule sa vitesse angulaire.", ["4π rad s⁻¹", "2π rad s⁻¹", "π rad s⁻¹", "2 rad s⁻¹"], 0,
          "ω = 2πf = 2π × 2 = 4π rad s⁻¹.", "ω = 2πf = 2π × 2 = 4π rad s⁻¹."),
      ]),
      B("PG.APHY.GRAVITATION", "Gravitation – further questions (2 marks)", "Gravitation – questions complémentaires (2 points)", "", "", [
        m(1, "The gravitational field strength at the Earth's surface (radius R) is g. What is it at a distance 2R from the Earth's centre?", "L'intensité de la pesanteur à la surface de la Terre (rayon R) vaut g. Combien vaut-elle à la distance 2R du centre de la Terre ?", ["g/4", "g/2", "2g", "g"], 0,
          "g ∝ 1/r², so doubling r divides g by 4.", "g ∝ 1/r² : doubler r divise g par 4."),
        m(1, "What is the orbital period of a geostationary satellite?", "Quelle est la période de révolution d'un satellite géostationnaire ?", ["24 h", "12 h", "90 min", w("27 days", "27 jours")], 0,
          "It turns with the Earth, so its period equals one Earth rotation, about 24 h.", "Il tourne avec la Terre : sa période est celle d'une rotation terrestre, environ 24 h."),
      ]),
      B("PG.APHY.WAVES", "Waves – further questions (3 marks)", "Ondes – questions complémentaires (3 points)", "", "", [
        m(1, "Two coherent sources are in phase. Destructive interference occurs where the path difference is", "Deux sources cohérentes sont en phase. Il y a interférence destructive là où la différence de marche vaut", ["(n + ½)λ", "nλ", "2nλ", "λ/4"], 0,
          "The waves arrive half a cycle out of step when the path difference is an odd number of half-wavelengths.", "Les ondes arrivent en opposition de phase quand la différence de marche est un nombre impair de demi-longueurs d'onde."),
        m(2, "In a double-slit experiment, λ = 600 nm, the slit separation is 1.0 mm and the screen is 2.0 m away. Find the fringe spacing.", "Dans l'expérience des fentes d'Young, λ = 600 nm, l'écart entre les fentes vaut 1,0 mm et l'écran est à 2,0 m. Calcule l'interfrange.", ["1.2 mm", "0.3 mm", "12 mm", "3.0 mm"], 0,
          "w = λD / a = 600 × 10⁻⁹ × 2.0 / 1.0 × 10⁻³ = 1.2 × 10⁻³ m.", "i = λD / a = 600 × 10⁻⁹ × 2,0 / 1,0 × 10⁻³ = 1,2 × 10⁻³ m."),
        m(1, "In a stationary wave, the distance between two adjacent nodes is", "Dans une onde stationnaire, la distance entre deux nœuds voisins vaut", ["λ/2", "λ", "λ/4", "2λ"], 0,
          "Nodes are separated by half a wavelength.", "Deux nœuds voisins sont séparés d'une demi-longueur d'onde."),
      ]),
      B("PG.APHY.CAPACITORS", "Capacitors – further questions (3 marks)", "Condensateurs – questions complémentaires (3 points)", "", "", [
        m(1, "Find the energy stored in a 100 μF capacitor charged to 10 V.", "Calcule l'énergie stockée dans un condensateur de 100 μF chargé sous 10 V.", ["5.0 × 10⁻³ J", "1.0 × 10⁻³ J", "1.0 × 10⁻² J", "5.0 × 10⁻² J"], 0,
          "E = ½CV² = ½ × 100 × 10⁻⁶ × 100 = 5.0 × 10⁻³ J.", "E = ½CU² = ½ × 100 × 10⁻⁶ × 100 = 5,0 × 10⁻³ J."),
        m(1, "Two 4 μF capacitors are connected in series. Find the combined capacitance.", "Deux condensateurs de 4 μF sont montés en série. Calcule la capacité équivalente.", ["2 μF", "8 μF", "4 μF", "16 μF"], 0,
          "1/C = 1/4 + 1/4 = 1/2, so C = 2 μF.", "1/C = 1/4 + 1/4 = 1/2, donc C = 2 μF."),
        m(1, "A 100 μF capacitor discharges through a 10 kΩ resistor. Find the time constant.", "Un condensateur de 100 μF se décharge dans une résistance de 10 kΩ. Calcule la constante de temps.", ["1.0 s", "0.1 s", "10 s", "1.0 × 10⁻³ s"], 0,
          "τ = RC = 1.0 × 10⁴ × 1.0 × 10⁻⁴ = 1.0 s.", "τ = RC = 1,0 × 10⁴ × 1,0 × 10⁻⁴ = 1,0 s."),
      ]),
      B("PG.APHY.INDUCTION", "Induction – further questions (2 marks)", "Induction – questions complémentaires (2 points)", "", "", [
        m(1, "The flux linkage of a coil falls steadily from 0.6 Wb to zero in 0.2 s. Find the induced e.m.f.", "Le flux magnétique total à travers une bobine passe régulièrement de 0,6 Wb à zéro en 0,2 s. Calcule la f.é.m. induite.", ["3.0 V", "0.12 V", "0.8 V", "1.2 V"], 0,
          "E = Δ(NΦ) / Δt = 0.6 / 0.2 = 3.0 V.", "e = Δφ / Δt = 0,6 / 0,2 = 3,0 V."),
        m(1, "Lenz's law is a consequence of the conservation of", "La loi de Lenz découle de la conservation", [w("energy", "de l'énergie"), w("charge", "de la charge"), w("momentum", "de la quantité de mouvement"), w("mass", "de la masse")], 0,
          "If the induced current aided the change, energy would be created from nothing.", "Si le courant induit favorisait la variation, on créerait de l'énergie à partir de rien."),
      ]),
      B("GA.PHY.AC_RLC", "Alternating current – further questions (2 marks)", "Courant alternatif – questions complémentaires (2 points)", "", "", [
        m(1, "An alternating voltage has a peak value of 325 V. Find its r.m.s. value.", "Une tension alternative sinusoïdale a une valeur maximale de 325 V. Calcule sa valeur efficace.", ["230 V", "460 V", "163 V", "325 V"], 0,
          "V_rms = V₀ / √2 = 325 / 1.414 ≈ 230 V.", "U_eff = U_max / √2 = 325 / 1,414 ≈ 230 V."),
        m(1, "As the frequency of the supply increases, the reactance of a capacitor", "Quand la fréquence de l'alimentation augmente, la réactance d'un condensateur", [w("decreases", "diminue"), w("increases", "augmente"), w("stays the same", "ne change pas"), w("becomes negative", "devient négative")], 0,
          "X_C = 1 / (2πfC), so it falls as f rises.", "X_C = 1 / (2πfC) : elle diminue quand f augmente."),
      ]),
      B("PG.APHY.NUCLEAR", "Nuclear physics – further questions (3 marks)", "Physique nucléaire – questions complémentaires (3 points)", "", "", [
        m(1, "In β⁻ decay, what happens to the nucleus?", "Lors d'une désintégration β⁻, que devient le noyau ?", [w("the proton number rises by 1; the nucleon number is unchanged", "le numéro atomique augmente de 1 ; le nombre de masse ne change pas"), w("the proton number falls by 2; the nucleon number falls by 4", "le numéro atomique baisse de 2 ; le nombre de masse baisse de 4"), w("the proton number falls by 1; the nucleon number is unchanged", "le numéro atomique baisse de 1 ; le nombre de masse ne change pas"), w("nothing changes", "rien ne change")], 0,
          "A neutron becomes a proton and an electron is emitted: Z + 1, A unchanged.", "Un neutron devient un proton et un électron est émis : Z + 1, A inchangé."),
        m(1, "A nuclide has a half-life of 10 s. Find its decay constant.", "Un nucléide a une demi-vie de 10 s. Calcule sa constante radioactive.", ["0.069 s⁻¹", "0.10 s⁻¹", "6.9 s⁻¹", "14 s⁻¹"], 0,
          "λ = ln 2 / T½ = 0.693 / 10 ≈ 0.069 s⁻¹.", "λ = ln 2 / T = 0,693 / 10 ≈ 0,069 s⁻¹."),
        m(1, "A nuclear reaction has a mass defect of 0.010 u. Find the energy released (1 u ≡ 931 MeV).", "Une réaction nucléaire présente un défaut de masse de 0,010 u. Calcule l'énergie libérée (1 u ≡ 931 MeV).", ["9.3 MeV", "93 MeV", "0.93 MeV", "931 MeV"], 0,
          "E = 0.010 × 931 ≈ 9.3 MeV.", "E = 0,010 × 931 ≈ 9,3 MeV."),
      ]),
      B("GA.PHY.ELECTROSTATICS", "Electrostatics – further questions (2 marks)", "Électrostatique – questions complémentaires (2 points)", "", "", [
        m(1, "Two parallel plates 2.0 cm apart have a p.d. of 100 V between them. Find the field strength.", "Deux plaques parallèles distantes de 2,0 cm sont soumises à une tension de 100 V. Calcule l'intensité du champ.", ["5 000 V m⁻¹", "50 V m⁻¹", "200 V m⁻¹", "2 V m⁻¹"], 0,
          "E = V / d = 100 / 0.020 = 5 000 V m⁻¹.", "E = U / d = 100 / 0,020 = 5 000 V m⁻¹."),
        m(1, "The distance between two point charges is doubled. The force between them is", "On double la distance entre deux charges ponctuelles. La force entre elles est", [w("divided by 4", "divisée par 4"), w("halved", "divisée par 2"), w("doubled", "doublée"), w("unchanged", "inchangée")], 0,
          "Coulomb's law: F ∝ 1/r², so F becomes F/4.", "Loi de Coulomb : F ∝ 1/r², donc F devient F/4."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-phy-2", exam: "GCE_A", subject: "PHY", kind: "PAPER", durationMin: 180,
    titleEn: "GCE A Level – Physics (0780) Paper 2, model paper", titleFr: "GCE A Level – Physique (0780) Paper 2, sujet type",
    parts: [
      P("Section A – 4 compulsory questions (80 marks)", "Section A – 4 questions obligatoires (80 points)", [
        B("PG.APHY.GRAVITATION", "Question 1 – A satellite in orbit (20 marks)", "Question 1 – Un satellite en orbite (20 points)",
          "A satellite moves in a circular orbit of radius 7.0 × 10⁶ m round the Earth. Take GM = 4.0 × 10¹⁴ m³ s⁻² for the Earth.", "Un satellite décrit une orbite circulaire de rayon 7,0 × 10⁶ m autour de la Terre. Prends GM = 4,0 × 10¹⁴ m³ s⁻² pour la Terre.", [
          n(5, 2, "(a) Find its orbital speed, in m/s.", "(a) Calcule sa vitesse orbitale, en m/s.", 7559, ["Gravity provides the centripetal force: GMm/r² = mv²/r.", "v = √(GM / r) = √(4.0 × 10¹⁴ / 7.0 × 10⁶) ≈ 7 559 m/s."], ["La gravitation fournit la force centripète : GMm/r² = mv²/r.", "v = √(GM / r) = √(4,0 × 10¹⁴ / 7,0 × 10⁶) ≈ 7 559 m/s."], 0.005),
          n(5, 2, "(b) It is given that v = 7 559 m/s. Find its period, in s.", "(b) On admet que v = 7 559 m/s. Calcule sa période, en s.", 5818, ["T = 2πr / v = 2π × 7.0 × 10⁶ / 7 559.", "T ≈ 5 818 s (about 97 min)."], ["T = 2πr / v = 2π × 7,0 × 10⁶ / 7 559.", "T ≈ 5 818 s (environ 97 min)."], 0.005),
          mc(4, 1, "(c) Why do astronauts in this satellite feel weightless?", "(c) Pourquoi les astronautes de ce satellite se sentent-ils en apesanteur ?", [w("They and the satellite are in free fall with the same acceleration", "Eux et le satellite sont en chute libre avec la même accélération"), w("There is no gravity at that height", "Il n'y a pas de gravité à cette altitude"), w("The satellite is too far from the Earth", "Le satellite est trop loin de la Terre"), w("The air inside cancels gravity", "L'air à l'intérieur annule la gravité")], 0,
            ["Gravity still acts (g ≈ 8 N/kg) but everything falls together, so the floor pushes nothing."], ["La gravité agit toujours (g ≈ 8 N/kg) mais tout tombe ensemble : le plancher ne pousse plus rien."]),
          n(6, 2, "(d) Find the gravitational field strength at this orbit, in N/kg to 2 decimal places.", "(d) Calcule l'intensité du champ de gravitation sur cette orbite, en N/kg au centième.", 8.16, ["g = GM / r² = 4.0 × 10¹⁴ / (7.0 × 10⁶)².", "g = 4.0 × 10¹⁴ / 4.9 × 10¹³ ≈ 8.16 N/kg."], ["g = GM / r² = 4,0 × 10¹⁴ / (7,0 × 10⁶)².", "g = 4,0 × 10¹⁴ / 4,9 × 10¹³ ≈ 8,16 N/kg."], 0.002),
        ]),
        B("GA.PHY.CIRCUITS", "Question 2 – Internal resistance (20 marks)", "Question 2 – Résistance interne (20 points)",
          "A battery of e.m.f. 12 V and internal resistance 0.5 Ω supplies a 4 Ω resistor in series with a parallel pair of 6 Ω and 3 Ω resistors. The circuit is shown in the figure below (E: e.m.f.; r: internal resistance).", "Une batterie de f.é.m. 12 V et de résistance interne 0,5 Ω alimente une résistance de 4 Ω en série avec deux résistances en parallèle de 6 Ω et 3 Ω. Le circuit est schématisé sur la figure ci-dessous (E : f.é.m. ; r : résistance interne).", [
          n(5, 2, "(a) Find the current from the battery, in A to 2 decimal places.", "(a) Calcule le courant débité par la batterie, en A au centième.", 1.85, ["Parallel pair: 6 × 3 / 9 = 2 Ω; external 4 + 2 = 6 Ω.", "I = E / (R + r) = 12 / 6.5 ≈ 1.85 A."], ["Ensemble en parallèle : 6 × 3 / 9 = 2 Ω ; extérieur 4 + 2 = 6 Ω.", "I = E / (R + r) = 12 / 6,5 ≈ 1,85 A."], 0.005),
          n(5, 2, "(b) It is given that I = 12/6.5 A. Find the terminal p.d., in V to 2 decimal places.", "(b) On admet que I = 12/6,5 A. Calcule la tension aux bornes de la batterie, en V au centième.", 11.08, ["Lost volts = Ir = 1.846 × 0.5 = 0.923 V.", "V = 12 − 0.923 ≈ 11.08 V."], ["Chute de tension interne = rI = 0,5 × 1,846 = 0,923 V.", "U = 12 − 0,923 ≈ 11,08 V."], 0.002),
          n(5, 2, "(c) It is given that I = 12/6.5 A. Find the power wasted in the internal resistance, in W to 2 decimal places.", "(c) On admet que I = 12/6,5 A. Calcule la puissance perdue dans la résistance interne, en W au centième.", 1.7, ["P = I²r = (1.846)² × 0.5.", "P ≈ 1.70 W."], ["P = rI² = 0,5 × (1,846)².", "P ≈ 1,70 W."], 0.01),
          es(2, "(d) State Kirchhoff's two laws and the conservation principle behind each.", "(d) Énonce les deux lois de Kirchhoff et le principe de conservation sur lequel repose chacune.", sci(3, 1, 1),
            ["First law: the sum of currents into a junction equals the sum out (conservation of charge).", "Second law: round any closed loop, the sum of e.m.f.s equals the sum of p.d.s (IR) (conservation of energy)."],
            ["Première loi : la somme des courants entrant dans un nœud égale la somme des courants sortants (conservation de la charge).", "Deuxième loi : dans toute maille, la somme des f.é.m. égale la somme des tensions RI (conservation de l'énergie)."]),
        ], H_CIRCUIT_R),
        B("GA.PHY.GASES", "Question 3 – A car tyre (20 marks)", "Question 3 – Un pneu de voiture (20 points)",
          "A car tyre holds 0.025 m³ of air at 27 °C and 2.4 × 10⁵ Pa. Treat the air as an ideal gas. R = 8.31 J mol⁻¹ K⁻¹, k = 1.38 × 10⁻²³ J K⁻¹.", "Un pneu contient 0,025 m³ d'air à 27 °C sous 2,4 × 10⁵ Pa. On assimile l'air à un gaz parfait. R = 8,31 J mol⁻¹ K⁻¹, k = 1,38 × 10⁻²³ J K⁻¹.", [
          n(5, 2, "(a) Find the number of moles of air, to 2 decimal places.", "(a) Calcule la quantité d'air, en mol au centième.", 2.41, ["T = 27 + 273 = 300 K.", "n = pV / RT = 2.4 × 10⁵ × 0.025 / (8.31 × 300) ≈ 2.41 mol."], ["T = 27 + 273 = 300 K.", "n = pV / RT = 2,4 × 10⁵ × 0,025 / (8,31 × 300) ≈ 2,41 mol."], 0.005),
          n(5, 2, "(b) After a long journey the air is at 47 °C, volume unchanged. Find the new pressure, in Pa.", "(b) Après un long trajet, l'air est à 47 °C, à volume constant. Calcule la nouvelle pression, en Pa.", 256000, ["At constant volume p / T is constant.", "p = 2.4 × 10⁵ × 320 / 300 = 2.56 × 10⁵ Pa."], ["À volume constant, p / T est constant.", "p = 2,4 × 10⁵ × 320 / 300 = 2,56 × 10⁵ Pa."], 0.002),
          n(5, 2, "(c) Find the mean kinetic energy of an air molecule at 27 °C, in J (write e.g. 6.2e-21).", "(c) Calcule l'énergie cinétique moyenne d'une molécule d'air à 27 °C, en J (écris par exemple 6.2e-21).", "6.21e-21", ["Mean KE = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 300.", "≈ 6.21 × 10⁻²¹ J."], ["Ec moyenne = (3/2)kT = 1,5 × 1,38 × 10⁻²³ × 300.", "≈ 6,21 × 10⁻²¹ J."], 0.01),
          mc(5, 1, "(d) Which is an assumption of the kinetic theory of an ideal gas?", "(d) Laquelle est une hypothèse de la théorie cinétique du gaz parfait ?", [w("Collisions between molecules are perfectly elastic", "Les chocs entre molécules sont parfaitement élastiques"), w("Molecules attract each other strongly", "Les molécules s'attirent fortement"), w("Molecules fill most of the container volume", "Les molécules occupent l'essentiel du volume du récipient"), w("All molecules move at the same speed", "Toutes les molécules ont la même vitesse")], 0,
            ["Ideal-gas molecules have negligible volume and no forces except during elastic collisions; their speeds vary."], ["Les molécules d'un gaz parfait ont un volume négligeable et aucune force hors des chocs élastiques ; leurs vitesses varient."]),
        ]),
        B("GA.PHY.PHOTOELECTRIC", "Question 4 – Photoelectric emission (20 marks)", "Question 4 – Émission photoélectrique (20 points)",
          "Light of wavelength 400 nm falls on a metal of work function 2.0 eV. h = 6.63 × 10⁻³⁴ J s, c = 3.0 × 10⁸ m/s, e = 1.6 × 10⁻¹⁹ C.", "Une lumière de longueur d'onde 400 nm éclaire un métal de travail d'extraction 2,0 eV. h = 6,63 × 10⁻³⁴ J s, c = 3,0 × 10⁸ m/s, e = 1,6 × 10⁻¹⁹ C.", [
          n(5, 2, "(a) Find the photon energy, in eV to 2 decimal places.", "(a) Calcule l'énergie d'un photon, en eV au centième.", 3.11, ["E = hc / λ = 6.63 × 10⁻³⁴ × 3.0 × 10⁸ / 4.0 × 10⁻⁷ ≈ 4.97 × 10⁻¹⁹ J.", "E ≈ 4.97 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ ≈ 3.11 eV."], ["E = hc / λ = 6,63 × 10⁻³⁴ × 3,0 × 10⁸ / 4,0 × 10⁻⁷ ≈ 4,97 × 10⁻¹⁹ J.", "E ≈ 4,97 × 10⁻¹⁹ / 1,6 × 10⁻¹⁹ ≈ 3,11 eV."], 0.005),
          n(5, 2, "(b) It is given that the photon energy is 3.11 eV. Find the maximum kinetic energy of the electrons, in eV.", "(b) On admet que l'énergie du photon vaut 3,11 eV. Calcule l'énergie cinétique maximale des électrons, en eV.", 1.11, ["KEmax = hf − φ.", "= 3.11 − 2.0 = 1.11 eV."], ["Ec max = hf − W₀.", "= 3,11 − 2,0 = 1,11 eV."], 0.01),
          n(4, 1, "(c) It is given that KEmax = 1.11 eV. Find the stopping potential, in V.", "(c) On admet que Ec max = 1,11 eV. Calcule le potentiel d'arrêt, en V.", 1.11, ["eVs = KEmax, so Vs = 1.11 V."], ["eU₀ = Ec max, donc U₀ = 1,11 V."], 0.01),
          n(6, 2, "(d) Find the threshold frequency of the metal, in Hz (write e.g. 4.8e14).", "(d) Calcule la fréquence seuil du métal, en Hz (écris par exemple 4.8e14).", "4.83e14", ["φ = 2.0 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ J.", "f₀ = φ / h = 3.2 × 10⁻¹⁹ / 6.63 × 10⁻³⁴ ≈ 4.83 × 10¹⁴ Hz."], ["W₀ = 2,0 × 1,6 × 10⁻¹⁹ = 3,2 × 10⁻¹⁹ J.", "f₀ = W₀ / h = 3,2 × 10⁻¹⁹ / 6,63 × 10⁻³⁴ ≈ 4,83 × 10¹⁴ Hz."], 0.005),
        ]),
      ]),
      P("Section B – Option: medical and nuclear physics (20 marks; in the official paper, a choice of options)", "Section B – Option : physique médicale et nucléaire (20 points ; au vrai GCE, options au choix)", [
        B("PG.APHY.NUCLEAR", "Question 5 – Radioisotopes in hospitals (20 marks)", "Question 5 – Radio-isotopes à l'hôpital (20 points)",
          "Technetium-99m, a gamma emitter with a half-life of 6 hours, is injected into patients for imaging.", "Le technétium 99m, émetteur gamma de demi-vie 6 heures, est injecté aux malades pour l'imagerie médicale.", [
          n(5, 1, "(a) What fraction of the initial activity remains after 24 hours? Give a decimal.", "(a) Quelle fraction de l'activité initiale reste-t-il après 24 heures ? Donne un nombre décimal.", 0.0625, ["24 h = 4 half-lives.", "(1/2)⁴ = 1/16 = 0.0625."], ["24 h = 4 demi-vies.", "(1/2)⁴ = 1/16 = 0,0625."]),
          n(5, 2, "(b) Find the decay constant, in h⁻¹ to 4 decimal places.", "(b) Calcule la constante radioactive, en h⁻¹ au dix-millième.", 0.1155, ["λ = ln 2 / T½ = 0.6931 / 6.", "λ ≈ 0.1155 h⁻¹."], ["λ = ln 2 / T½ = 0,6931 / 6.", "λ ≈ 0,1155 h⁻¹."], 0.001),
          mc(4, 1, "(c) Why is a gamma emitter chosen for imaging inside the body?", "(c) Pourquoi choisit-on un émetteur gamma pour l'imagerie à l'intérieur du corps ?", [w("Gamma rays leave the body to reach the camera and ionise weakly", "Les rayons gamma sortent du corps jusqu'à la caméra et ionisent peu"), w("Gamma rays are stopped by the skin", "Les rayons gamma sont arrêtés par la peau"), w("Gamma rays are charged and easy to deflect", "Les rayons gamma sont chargés et faciles à dévier"), w("Gamma emitters have very long half-lives", "Les émetteurs gamma ont des demi-vies très longues")], 0,
            ["Alpha or beta would be absorbed in the tissue, causing damage without being detected outside."], ["L'alpha ou le bêta seraient absorbés dans les tissus, causant des dégâts sans être détectés à l'extérieur."]),
          es(2, "(d) Describe three precautions taken by hospital staff who handle radioactive sources.", "(d) Décris trois précautions prises par le personnel hospitalier qui manipule des sources radioactives.", sci(4, 1, 1),
            ["Keep sources in lead-lined containers and handle them with tongs or behind shielding.", "Limit the time of exposure and keep as far as possible from the source (inverse-square law).", "Wear film badges (dosimeters) to monitor the dose received, and store waste safely."],
            ["Garder les sources dans des conteneurs plombés et les manipuler avec des pinces ou derrière un écran.", "Limiter la durée d'exposition et rester le plus loin possible de la source (loi en 1/d²).", "Porter un dosimètre pour suivre la dose reçue et stocker les déchets en sécurité."]),
        ]),
      ]),
    ],
  }),
];

// ─── A Level Chemistry 0715 ────────────────────────────────────────────────────────────────────────────────────
const A_CHI: PaperSeed[] = [
  paper({
    id: "paper-gce_a-chi-1", exam: "GCE_A", subject: "CHI", kind: "PAPER", durationMin: 90,
    titleEn: "GCE A Level – Chemistry (0715) Paper 1, model paper", titleFr: "GCE A Level – Chimie (0715) Paper 1, sujet type",
    parts: [p1(50, [
      B("GA.CHI.ENERGETICS", "Energetics (3 marks)", "Énergétique (3 points)", "", "", [
        m(1, "Hess's law states that the enthalpy change of a reaction", "La loi de Hess affirme que la variation d'enthalpie d'une réaction", [w("is independent of the route taken", "ne dépend pas du chemin suivi"), w("depends on the catalyst", "dépend du catalyseur"), w("is always negative", "est toujours négative"), w("equals the activation energy", "égale l'énergie d'activation")], 0, "Enthalpy is a state function.", "L'enthalpie est une fonction d'état."),
        m(2, "Bond energies (kJ/mol): H–H 436, Cl–Cl 242, H–Cl 431. Find ΔH for H₂ + Cl₂ → 2HCl.", "Énergies de liaison (kJ/mol) : H–H 436, Cl–Cl 242, H–Cl 431. Calcule ΔH pour H₂ + Cl₂ → 2HCl.", ["−184 kJ/mol", "+184 kJ/mol", "−247 kJ/mol", "−431 kJ/mol"], 0, "ΔH = bonds broken − bonds made = (436 + 242) − 2 × 431 = −184 kJ/mol.", "ΔH = liaisons rompues − liaisons formées = (436 + 242) − 2 × 431 = −184 kJ/mol."),
        m(1, "The standard enthalpy of formation of an element in its standard state is", "L'enthalpie standard de formation d'un corps simple dans son état standard vaut", ["0", "1", "−1", "always positive"], 0, "By definition, forming an element from itself involves no change.", "Par définition, former un corps simple à partir de lui-même ne change rien."),
      ]),
      B("GA.CHI.KINETICS", "Kinetics (3 marks)", "Cinétique (3 points)", "", "", [
        m(1, "Rate = k[A]²[B]. What is the overall order?", "Vitesse = k[A]²[B]. Quel est l'ordre global ?", ["3", "2", "1", "4"], 0, "2 + 1 = 3.", "2 + 1 = 3."),
        m(1, "What are the units of k for a first-order reaction?", "Quelle est l'unité de k pour une réaction d'ordre 1 ?", ["s⁻¹", "mol dm⁻³ s⁻¹", "dm³ mol⁻¹ s⁻¹", "no units"], 0, "k = rate / [A] = (mol dm⁻³ s⁻¹) / (mol dm⁻³) = s⁻¹.", "k = v / [A] = (mol dm⁻³ s⁻¹) / (mol dm⁻³) = s⁻¹."),
        m(1, "For a first-order reaction, the half-life", "Pour une réaction d'ordre 1, le temps de demi-réaction", [w("is independent of the initial concentration", "ne dépend pas de la concentration initiale"), w("doubles when the concentration doubles", "double quand la concentration double"), w("halves each time", "diminue de moitié à chaque fois"), w("depends on the volume only", "ne dépend que du volume")], 0, "t½ = ln 2 / k is constant.", "t½ = ln 2 / k est constant."),
      ]),
      B("GA.CHI.EQUILIBRIUM", "Equilibria (3 marks)", "Équilibres (3 points)", "", "", [
        m(1, "N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0. Increasing the pressure", "N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0. Augmenter la pression", [w("shifts the equilibrium to the right", "déplace l'équilibre vers la droite"), w("shifts it to the left", "le déplace vers la gauche"), w("has no effect", "n'a aucun effet"), w("decreases Kc", "diminue Kc")], 0, "Fewer gas moles on the right (2 against 4).", "Moins de moles de gaz à droite (2 contre 4)."),
        m(1, "A catalyst added to a system at equilibrium", "Un catalyseur ajouté à un système à l'équilibre", [w("does not change the position of equilibrium", "ne modifie pas la position de l'équilibre"), w("shifts it to the right", "le déplace vers la droite"), w("increases Kc", "augmente Kc"), w("increases the yield", "augmente le rendement")], 0, "It speeds up both directions equally.", "Il accélère les deux sens de la même façon."),
        m(1, "Give Kc for H₂(g) + I₂(g) ⇌ 2HI(g).", "Donne Kc pour H₂(g) + I₂(g) ⇌ 2HI(g).", ["[HI]² / ([H₂][I₂])", "[HI] / ([H₂][I₂])", "[H₂][I₂] / [HI]²", "2[HI] / ([H₂] + [I₂])"], 0, "Products over reactants, each raised to its coefficient.", "Produits sur réactifs, chacun élevé à son coefficient."),
      ]),
      B("GA.CHI.ACIDS_BUFFERS", "Acids and buffers (3 marks)", "Acides et tampons (3 points)", "", "", [
        m(1, "Find the pH of 0.01 mol/dm³ hydrochloric acid.", "Calcule le pH de l'acide chlorhydrique à 0,01 mol/dm³.", ["2", "1", "0.01", "12"], 0, "Strong acid: [H⁺] = 10⁻², pH = 2.", "Acide fort : [H₃O⁺] = 10⁻², pH = 2."),
        m(1, "A buffer solution can be made from", "On peut préparer une solution tampon avec", [w("a weak acid and one of its salts", "un acide faible et l'un de ses sels"), w("a strong acid and a strong base", "un acide fort et une base forte"), w("pure water", "de l'eau pure"), w("a strong acid alone", "un acide fort seul")], 0, "e.g. ethanoic acid + sodium ethanoate.", "Par exemple acide éthanoïque + éthanoate de sodium."),
        m(2, "Find the pH of 0.1 mol/dm³ ethanoic acid (Ka = 1.8 × 10⁻⁵).", "Calcule le pH de l'acide éthanoïque à 0,1 mol/dm³ (Ka = 1,8 × 10⁻⁵).", ["2.87", "1.00", "4.74", "5.74"], 0, "[H⁺] = √(Ka c) = √(1.8 × 10⁻⁶) ≈ 1.34 × 10⁻³, pH ≈ 2.87.", "[H₃O⁺] = √(Ka c) = √(1,8 × 10⁻⁶) ≈ 1,34 × 10⁻³, pH ≈ 2,87."),
      ]),
      B("GA.CHI.SHAPES", "Shapes of molecules (3 marks)", "Forme des molécules (3 points)", "", "", [
        m(1, "What is the shape of NH₃?", "Quelle est la forme de NH₃ ?", [w("trigonal pyramidal", "pyramide à base triangulaire"), w("trigonal planar", "triangulaire plane"), w("tetrahedral", "tétraédrique"), w("linear", "linéaire")], 0, "3 bond pairs and 1 lone pair.", "3 doublets liants et 1 doublet non liant."),
        m(1, "What is the H–C–H bond angle in methane?", "Quel est l'angle H–C–H dans le méthane ?", ["109.5°", "120°", "107°", "90°"], 0, "4 bond pairs, tetrahedral.", "4 doublets liants, tétraèdre."),
        m(1, "What is the shape of BF₃?", "Quelle est la forme de BF₃ ?", [w("trigonal planar", "triangulaire plane"), w("trigonal pyramidal", "pyramide à base triangulaire"), w("T-shaped", "en T"), w("tetrahedral", "tétraédrique")], 0, "3 bond pairs and no lone pair on B: 120°.", "3 doublets liants et aucun doublet libre sur B : 120°."),
      ]),
      B("GA.CHI.INORGANIC", "Inorganic chemistry (3 marks)", "Chimie inorganique (3 points)", "", "", [
        m(1, "Which period 3 oxide is amphoteric?", "Quel oxyde de la période 3 est amphotère ?", ["Al₂O₃", "Na₂O", "SO₃", "P₄O₁₀"], 0, "Al₂O₃ reacts with both acids and bases.", "Al₂O₃ réagit avec les acides et les bases."),
        m(1, "What is the oxidation state of iron in [Fe(CN)₆]³⁻?", "Quel est le nombre d'oxydation du fer dans [Fe(CN)₆]³⁻ ?", ["+3", "+2", "+6", "−3"], 0, "x + 6(−1) = −3, so x = +3.", "x + 6(−1) = −3, donc x = +3."),
        m(1, "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. How many moles of Fe²⁺ react with 1 mol of MnO₄⁻?", "MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. Combien de moles de Fe²⁺ réagissent avec 1 mol de MnO₄⁻ ?", ["5", "1", "8", "2"], 0, "Read the coefficients: 1 : 5.", "On lit les coefficients : 1 : 5."),
      ]),
      B("PG.ACHEM.ELECTROCHEM", "Electrochemistry (2 marks)", "Électrochimie (2 points)", "", "", [
        m(1, "E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V. Find E°cell for the Daniell cell.", "E°(Zn²⁺/Zn) = −0,76 V et E°(Cu²⁺/Cu) = +0,34 V. Calcule la f.é.m. standard de la pile Daniell.", ["1.10 V", "0.42 V", "−1.10 V", "0.76 V"], 0, "E°cell = 0.34 − (−0.76) = 1.10 V.", "E° = 0,34 − (−0,76) = 1,10 V."),
        m(2, "What mass of copper (M = 63.5 g/mol) is deposited by 2 faradays? (Cu²⁺ + 2e⁻ → Cu)", "Quelle masse de cuivre (M = 63,5 g/mol) déposent 2 faradays ? (Cu²⁺ + 2e⁻ → Cu)", ["63.5 g", "127 g", "31.75 g", "2 g"], 0, "2 mol of electrons give 1 mol of Cu = 63.5 g.", "2 mol d'électrons donnent 1 mol de Cu = 63,5 g."),
      ]),
      B("PG.ACHEM.HALOGENS", "Halogens (2 marks)", "Halogènes (2 points)", "", "", [
        m(1, "Down group 17, the oxidising power of the halogens", "En descendant le groupe 17, le pouvoir oxydant des halogènes", [w("decreases", "diminue"), w("increases", "augmente"), w("stays the same", "reste le même"), w("first rises then falls", "monte puis baisse")], 0, "Larger atoms attract an extra electron less strongly.", "Les atomes plus gros attirent moins fortement un électron supplémentaire."),
        m(1, "Silver nitrate solution added to a bromide gives a precipitate that is", "Le nitrate d'argent ajouté à un bromure donne un précipité", [w("cream", "crème"), w("white", "blanc"), w("yellow", "jaune"), w("black", "noir")], 0, "AgCl white, AgBr cream, AgI yellow.", "AgCl blanc, AgBr crème, AgI jaune."),
      ]),
      B("GA.CHI.ORGANIC", "Organic chemistry (4 marks)", "Chimie organique (4 points)", "", "", [
        m(1, "Name CH₃CH(CH₃)CH₂OH.", "Nomme CH₃CH(CH₃)CH₂OH.", ["2-methylpropan-1-ol", "butan-1-ol", "2-methylpropan-2-ol", "butan-2-ol"], 0, "3-carbon chain with OH on C1 and a methyl on C2.", "Chaîne de 3 carbones avec OH sur C1 et un méthyle sur C2."),
        m(1, "Optical isomerism requires", "L'isomérie optique nécessite", [w("a carbon atom bonded to four different groups", "un carbone lié à quatre groupes différents"), w("a C=C double bond", "une double liaison C=C"), w("a ring", "un cycle"), w("an OH group", "un groupe OH")], 0, "A chiral centre gives non-superimposable mirror images.", "Un centre chiral donne deux images miroirs non superposables."),
        m(1, "Which compound shows cis-trans (geometric) isomerism?", "Quel composé présente une isomérie cis-trans (géométrique) ?", [w("but-2-ene", "le but-2-ène"), w("but-1-ene", "le but-1-ène"), w("propene", "le propène"), w("ethene", "l'éthène")], 0, "Each carbon of C=C carries two different groups.", "Chaque carbone de C=C porte deux groupes différents."),
        m(1, "Bromoethane warmed with aqueous NaOH undergoes", "Le bromoéthane chauffé avec NaOH aqueux subit", [w("nucleophilic substitution", "une substitution nucléophile"), w("electrophilic addition", "une addition électrophile"), w("free-radical substitution", "une substitution radicalaire"), w("elimination only", "seulement une élimination")], 0, "OH⁻ replaces Br⁻, giving ethanol.", "OH⁻ remplace Br⁻ et donne l'éthanol."),
      ]),
      B("PG.ACHEM.CARBONYL_AMINES", "Carbonyl compounds (2 marks)", "Composés carbonylés (2 points)", "", "", [
        m(1, "Tollens' reagent gives a silver mirror with", "Le réactif de Tollens donne un miroir d'argent avec", [w("aldehydes", "les aldéhydes"), w("ketones", "les cétones"), w("alcohols", "les alcools"), w("alkanes", "les alcanes")], 0, "Aldehydes are oxidised; Ag⁺ is reduced to Ag.", "Les aldéhydes sont oxydés ; Ag⁺ est réduit en Ag."),
        m(1, "2,4-dinitrophenylhydrazine gives an orange precipitate with", "La 2,4-DNPH donne un précipité orange avec", [w("aldehydes and ketones", "les aldéhydes et les cétones"), w("alcohols only", "seulement les alcools"), w("carboxylic acids", "les acides carboxyliques"), w("amines", "les amines")], 0, "It tests for the C=O group.", "Elle caractérise le groupe C=O."),
      ]),
      B("PG.ACHEM.POLYMERS_SPECTRO", "Polymers and spectroscopy (2 marks)", "Polymères et spectroscopie (2 points)", "", "", [
        m(1, "Nylon is", "Le nylon est", [w("a condensation polymer (polyamide)", "un polymère de condensation (polyamide)"), w("an addition polymer", "un polymère d'addition"), w("a natural polymer", "un polymère naturel"), w("a polyester", "un polyester")], 0, "Diamine + dicarboxylic acid with loss of water.", "Diamine + diacide avec élimination d'eau."),
        m(1, "A broad infrared absorption at 3 200–3 600 cm⁻¹ shows", "Une large bande infrarouge à 3 200–3 600 cm⁻¹ révèle", [w("an O–H bond (alcohol)", "une liaison O–H (alcool)"), w("a C=O bond", "une liaison C=O"), w("a C–H bond", "une liaison C–H"), w("a C≡C bond", "une liaison C≡C")], 0, "Hydrogen-bonded O–H gives a broad band there.", "Le O–H associé par liaison hydrogène donne là une bande large."),
      ]),
      B("GA.CHI.ENERGETICS", "Energetics – further questions (2 marks)", "Énergétique – questions complémentaires (2 points)", "", "", [
        m(1, "What is the standard enthalpy of formation of oxygen gas, O₂(g)?", "Quelle est l'enthalpie standard de formation du dioxygène gazeux, O₂(g) ?", ["0 kJ mol⁻¹", "−286 kJ mol⁻¹", "+498 kJ mol⁻¹", "−394 kJ mol⁻¹"], 0,
          "By definition, ΔfH° of an element in its standard state is zero.", "Par définition, ΔfH° d'un corps simple dans son état standard est nulle."),
        m(1, "A reaction has ΔH < 0 and ΔS > 0. Using ΔG = ΔH − TΔS, the reaction is feasible", "Une réaction a ΔH < 0 et ΔS > 0. D'après ΔG = ΔH − TΔS, la réaction est possible", [w("at all temperatures", "à toute température"), w("only at high temperature", "seulement à haute température"), w("only at low temperature", "seulement à basse température"), w("at no temperature", "à aucune température")], 0,
          "ΔH is negative and −TΔS is negative, so ΔG < 0 at every temperature.", "ΔH est négatif et −TΔS aussi, donc ΔG < 0 à toute température."),
      ]),
      B("GA.CHI.KINETICS", "Kinetics – further questions (2 marks)", "Cinétique – questions complémentaires (2 points)", "", "", [
        m(1, "Rate = k[A]². If [A] is doubled, the rate is multiplied by", "Vitesse = k[A]². Si on double [A], la vitesse est multipliée par", ["4", "2", "8", "1"], 0,
          "Second order in A: 2² = 4.", "Ordre 2 par rapport à A : 2² = 4."),
        m(1, "What are the units of the rate constant of a first-order reaction?", "Quelle est l'unité de la constante de vitesse d'une réaction d'ordre 1 ?", ["s⁻¹", "mol dm⁻³ s⁻¹", "dm³ mol⁻¹ s⁻¹", "mol⁻¹ s"], 0,
          "k = rate / [A] = (mol dm⁻³ s⁻¹) / (mol dm⁻³) = s⁻¹.", "k = v / [A] = (mol dm⁻³ s⁻¹) / (mol dm⁻³) = s⁻¹."),
      ]),
      B("GA.CHI.EQUILIBRIUM", "Equilibria – further questions (2 marks)", "Équilibres – questions complémentaires (2 points)", "", "", [
        m(1, "N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH < 0. Raising the pressure moves the equilibrium", "N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH < 0. Une hausse de pression déplace l'équilibre", [w("to the right, towards fewer gas molecules", "vers la droite, côté où il y a moins de molécules de gaz"), w("to the left", "vers la gauche"), w("nowhere", "nulle part"), w("to the right because the reaction is exothermic", "vers la droite parce que la réaction est exothermique")], 0,
          "4 mol of gas become 2 mol; higher pressure favours the side with fewer gas moles.", "4 mol de gaz deviennent 2 mol ; une pression plus forte favorise le côté qui en compte le moins."),
        m(1, "Adding a catalyst to a system at equilibrium", "Ajouter un catalyseur à un système en équilibre", [w("does not change the position of equilibrium", "ne change pas la position de l'équilibre"), w("moves it to the right", "le déplace vers la droite"), w("moves it to the left", "le déplace vers la gauche"), w("changes the value of Kc", "change la valeur de Kc")], 0,
          "A catalyst speeds up the forward and reverse reactions equally.", "Un catalyseur accélère autant la réaction directe que la réaction inverse."),
      ]),
      B("GA.CHI.ACIDS_BUFFERS", "Acids – further questions (2 marks)", "Acides – questions complémentaires (2 points)", "", "", [
        m(1, "Find the pH of 0.010 mol dm⁻³ hydrochloric acid.", "Calcule le pH d'une solution d'acide chlorhydrique à 0,010 mol dm⁻³.", ["2", "1", "0.01", "12"], 0,
          "HCl is fully ionised: [H⁺] = 10⁻² mol dm⁻³, so pH = 2.", "HCl est totalement ionisé : [H⁺] = 10⁻² mol dm⁻³, donc pH = 2."),
        m(1, "Find the pH of 0.001 0 mol dm⁻³ sodium hydroxide at 25 °C (Kw = 1.0 × 10⁻¹⁴).", "Calcule le pH d'une solution d'hydroxyde de sodium à 0,001 0 mol dm⁻³ à 25 °C (Ke = 1,0 × 10⁻¹⁴).", ["11", "3", "10", "13"], 0,
          "[OH⁻] = 10⁻³, so [H⁺] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ and pH = 11.", "[OH⁻] = 10⁻³, donc [H⁺] = 10⁻¹⁴ / 10⁻³ = 10⁻¹¹ et pH = 11."),
      ]),
      B("GA.CHI.SHAPES", "Shapes of molecules – further questions (2 marks)", "Forme des molécules – questions complémentaires (2 points)", "", "", [
        m(1, "What is the shape of an ammonia molecule, NH₃?", "Quelle est la forme de la molécule d'ammoniac, NH₃ ?", [w("trigonal pyramidal", "pyramidale à base triangulaire"), w("trigonal planar", "triangulaire plane"), w("tetrahedral", "tétraédrique"), w("linear", "linéaire")], 0,
          "Three bond pairs and one lone pair: the lone pair pushes the bonds down to about 107°.", "Trois doublets liants et un doublet non liant : celui-ci rabat les liaisons vers environ 107°."),
        m(1, "What is the shape of a carbon dioxide molecule, CO₂?", "Quelle est la forme de la molécule de dioxyde de carbone, CO₂ ?", [w("linear", "linéaire"), w("bent", "coudée"), w("trigonal planar", "triangulaire plane"), w("tetrahedral", "tétraédrique")], 0,
          "Two C=O double bonds and no lone pair on carbon: they point opposite ways (180°).", "Deux doubles liaisons C=O et aucun doublet libre sur le carbone : elles sont opposées (180°)."),
      ]),
      B("GA.CHI.INORGANIC", "Inorganic chemistry – further questions (2 marks)", "Chimie inorganique – questions complémentaires (2 points)", "", "", [
        m(1, "What is the oxidation state of manganese in KMnO₄?", "Quel est le nombre d'oxydation du manganèse dans KMnO₄ ?", ["+7", "+4", "+2", "+6"], 0,
          "K = +1 and 4 O = −8, so Mn = +7 for a neutral compound.", "K = +1 et 4 O = −8, donc Mn = +7 pour un composé neutre."),
        m(1, "Going down Group 2, the solubility of the hydroxides", "En descendant le groupe 2, la solubilité des hydroxydes", [w("increases", "augmente"), w("decreases", "diminue"), w("stays the same", "reste constante"), w("rises then falls", "augmente puis diminue")], 0,
          "Mg(OH)₂ is almost insoluble while Ba(OH)₂ is fairly soluble.", "Mg(OH)₂ est presque insoluble alors que Ba(OH)₂ est assez soluble."),
      ]),
      B("PG.ACHEM.ELECTROCHEM", "Electrochemistry – further questions (2 marks)", "Électrochimie – questions complémentaires (2 points)", "", "", [
        m(1, "E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V. Find the e.m.f. of the zinc–copper cell.", "E°(Zn²⁺/Zn) = −0,76 V et E°(Cu²⁺/Cu) = +0,34 V. Calcule la f.é.m. de la pile zinc–cuivre.", ["1.10 V", "0.42 V", "−1.10 V", "0.26 V"], 0,
          "E°cell = E°(positive) − E°(negative) = 0.34 − (−0.76) = 1.10 V.", "E° = E°(pôle +) − E°(pôle −) = 0,34 − (−0,76) = 1,10 V."),
        m(1, "How much charge deposits 1 mol of copper from Cu²⁺ ions? (F = 96 500 C mol⁻¹)", "Quelle charge dépose 1 mol de cuivre à partir d'ions Cu²⁺ ? (F = 96 500 C mol⁻¹)", ["193 000 C", "96 500 C", "48 250 C", "289 500 C"], 0,
          "Cu²⁺ + 2e⁻ → Cu needs 2 mol of electrons: 2 × 96 500 = 193 000 C.", "Cu²⁺ + 2e⁻ → Cu demande 2 mol d'électrons : 2 × 96 500 = 193 000 C."),
      ]),
      B("PG.ACHEM.HALOGENS", "Halogens – further question (1 mark)", "Halogènes – question complémentaire (1 point)", "", "", [
        m(1, "Aqueous silver nitrate gives a yellow precipitate that does not dissolve in concentrated ammonia. The halide ion is", "Le nitrate d'argent donne un précipité jaune qui ne se dissout pas dans l'ammoniac concentré. L'ion halogénure est", ["I⁻", "Cl⁻", "Br⁻", "F⁻"], 0,
          "AgI is yellow and insoluble even in concentrated NH₃; AgCl is white, AgBr cream.", "AgI est jaune et insoluble même dans NH₃ concentré ; AgCl est blanc, AgBr crème."),
      ]),
      B("GA.CHI.ORGANIC", "Organic chemistry – further questions (3 marks)", "Chimie organique – questions complémentaires (3 points)", "", "", [
        m(1, "How many structural isomers have the formula C₄H₁₀?", "Combien d'isomères de constitution ont pour formule C₄H₁₀ ?", ["2", "3", "1", "4"], 0,
          "Butane and methylpropane.", "Le butane et le méthylpropane."),
        m(1, "Methane reacts with chlorine in ultraviolet light by", "Le méthane réagit avec le dichlore sous ultraviolets par", [w("free-radical substitution", "substitution radicalaire"), w("electrophilic addition", "addition électrophile"), w("nucleophilic substitution", "substitution nucléophile"), w("elimination", "élimination")], 0,
          "UV splits Cl₂ into Cl• radicals, which substitute H atoms in a chain reaction.", "Les UV coupent Cl₂ en radicaux Cl• qui remplacent des atomes H par une réaction en chaîne."),
        m(1, "Which alcohol is oxidised by acidified dichromate(VI) to a ketone?", "Quel alcool est oxydé en cétone par le dichromate(VI) acidifié ?", [w("propan-2-ol", "le propan-2-ol"), w("propan-1-ol", "le propan-1-ol"), w("methanol", "le méthanol"), w("2-methylpropan-2-ol", "le 2-méthylpropan-2-ol")], 0,
          "Secondary alcohols give ketones; propan-2-ol gives propanone.", "Les alcools secondaires donnent des cétones ; le propan-2-ol donne la propanone."),
      ]),
      B("PG.ACHEM.CARBONYL_AMINES", "Carbonyl compounds – further question (1 mark)", "Composés carbonylés – question complémentaire (1 point)", "", "", [
        m(1, "Tollens' reagent gives a silver mirror with", "Le réactif de Tollens donne un miroir d'argent avec", [w("aldehydes", "les aldéhydes"), w("ketones", "les cétones"), w("alcohols", "les alcools"), w("carboxylic acids", "les acides carboxyliques")], 0,
          "Aldehydes are oxidised and reduce Ag⁺ to silver; ketones are not oxidised.", "Les aldéhydes s'oxydent et réduisent Ag⁺ en argent ; les cétones ne s'oxydent pas."),
      ]),
      B("PG.ACHEM.POLYMERS_SPECTRO", "Spectroscopy – further question (1 mark)", "Spectroscopie – question complémentaire (1 point)", "", "", [
        m(1, "A very broad infrared absorption between 2 500 and 3 300 cm⁻¹ shows", "Une bande infrarouge très large entre 2 500 et 3 300 cm⁻¹ révèle", [w("the O–H group of a carboxylic acid", "le groupe O–H d'un acide carboxylique"), w("a C=O group", "un groupe C=O"), w("a C–Cl bond", "une liaison C–Cl"), w("a C≡C bond", "une liaison C≡C")], 0,
          "Hydrogen-bonded O–H in carboxylic acids gives a very broad band at 2 500–3 300 cm⁻¹.", "Le O–H lié par liaisons hydrogène des acides carboxyliques donne une bande très large vers 2 500–3 300 cm⁻¹."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-chi-2", exam: "GCE_A", subject: "CHI", kind: "PAPER", durationMin: 180,
    titleEn: "GCE A Level – Chemistry (0715) Paper 2, model paper", titleFr: "GCE A Level – Chimie (0715) Paper 2, sujet type",
    parts: [P("Paper 2 – 6 compulsory questions of 20 marks (120 marks)", "Paper 2 – 6 questions obligatoires de 20 points (120 points)", [
      B("GA.CHI.ENERGETICS", "Question 1 – Enthalpy changes (20 marks)", "Question 1 – Variations d'enthalpie (20 points)",
        "Standard enthalpies of combustion (kJ/mol): C(s) −394; H₂(g) −286; C₂H₆(g) −1 560. In an experiment, 0.92 g of ethanol (M = 46 g/mol) burned under a can raises the temperature of 200 g of water by 30 °C (c = 4.18 J g⁻¹ K⁻¹).",
        "Enthalpies standard de combustion (kJ/mol) : C(s) −394 ; H₂(g) −286 ; C₂H₆(g) −1 560. Dans une expérience, 0,92 g d'éthanol (M = 46 g/mol) brûlé sous une canette élève de 30 °C la température de 200 g d'eau (c = 4,18 J g⁻¹ K⁻¹).", [
        n(6, 2, "(a) Use Hess's law to find the enthalpy of formation of ethane, in kJ/mol.", "(a) Utilise la loi de Hess pour calculer l'enthalpie de formation de l'éthane, en kJ/mol.", -86, ["2C + 3H₂ → C₂H₆: ΔHf = Σ ΔHc(reactants) − ΔHc(product).", "= 2(−394) + 3(−286) − (−1 560) = −788 − 858 + 1 560 = −86 kJ/mol."], ["2C + 3H₂ → C₂H₆ : ΔHf = Σ ΔHc(réactifs) − ΔHc(produit).", "= 2(−394) + 3(−286) − (−1 560) = −788 − 858 + 1 560 = −86 kJ/mol."]),
        n(6, 2, "(b) Find the experimental enthalpy of combustion of ethanol, in kJ/mol (give the sign).", "(b) Calcule l'enthalpie de combustion expérimentale de l'éthanol, en kJ/mol (avec le signe).", -1254, ["q = mcΔT = 200 × 4.18 × 30 = 25 080 J; n = 0.92 / 46 = 0.02 mol.", "ΔH = −25.08 / 0.02 = −1 254 kJ/mol."], ["q = mcΔT = 200 × 4,18 × 30 = 25 080 J ; n = 0,92 / 46 = 0,02 mol.", "ΔH = −25,08 / 0,02 = −1 254 kJ/mol."], 0.002),
        mc(4, 1, "(c) The data-book value is about −1 367 kJ/mol. The main reason for the difference is", "(c) La valeur des tables est d'environ −1 367 kJ/mol. La principale raison de l'écart est", [w("heat lost to the surroundings and incomplete combustion", "les pertes de chaleur vers l'extérieur et la combustion incomplète"), w("too much ethanol was burned", "trop d'éthanol a été brûlé"), w("water has a low heat capacity", "l'eau a une faible capacité thermique"), w("the reaction is endothermic", "la réaction est endothermique")], 0,
          ["Not all the heat reaches the water, so the measured value is less exothermic."], ["Toute la chaleur n'atteint pas l'eau : la valeur mesurée est moins exothermique."]),
        t(4, 1, "(d) True or false: breaking bonds is endothermic.", "(d) Vrai ou faux : la rupture de liaisons est endothermique.", true, ["True: energy must be supplied to separate bonded atoms."], ["Vrai : il faut fournir de l'énergie pour séparer des atomes liés."]),
      ]),
      B("GA.CHI.KINETICS", "Question 2 – Rate equation (20 marks)", "Question 2 – Loi de vitesse (20 points)",
        "For A + B → products: Exp 1: [A] = 0.10, [B] = 0.10, rate = 2.0 × 10⁻⁴; Exp 2: [A] = 0.20, [B] = 0.10, rate = 8.0 × 10⁻⁴; Exp 3: [A] = 0.10, [B] = 0.20, rate = 4.0 × 10⁻⁴ (concentrations in mol dm⁻³, rates in mol dm⁻³ s⁻¹).",
        "Pour A + B → produits : exp. 1 : [A] = 0,10, [B] = 0,10, v = 2,0 × 10⁻⁴ ; exp. 2 : [A] = 0,20, [B] = 0,10, v = 8,0 × 10⁻⁴ ; exp. 3 : [A] = 0,10, [B] = 0,20, v = 4,0 × 10⁻⁴ (concentrations en mol dm⁻³, vitesses en mol dm⁻³ s⁻¹).", [
        n(4, 2, "(a) Find the order with respect to A.", "(a) Donne l'ordre par rapport à A.", 2, ["Exp 1 → 2: [A] × 2, rate × 4.", "4 = 2², so order 2 in A."], ["Exp. 1 → 2 : [A] × 2, vitesse × 4.", "4 = 2², donc ordre 2 par rapport à A."]),
        n(4, 2, "(b) Find the order with respect to B.", "(b) Donne l'ordre par rapport à B.", 1, ["Exp 1 → 3: [B] × 2, rate × 2.", "Order 1 in B."], ["Exp. 1 → 3 : [B] × 2, vitesse × 2.", "Ordre 1 par rapport à B."]),
        n(6, 2, "(c) It is given that rate = k[A]²[B]. Find k.", "(c) On admet que v = k[A]²[B]. Calcule k.", 0.2, ["k = rate / ([A]²[B]) = 2.0 × 10⁻⁴ / (0.01 × 0.10).", "k = 0.2."], ["k = v / ([A]²[B]) = 2,0 × 10⁻⁴ / (0,01 × 0,10).", "k = 0,2."]),
        n(3, 2, "(d) It is given that k = 0.2. Find the rate when [A] = 0.30 and [B] = 0.10, in mol dm⁻³ s⁻¹.", "(d) On admet que k = 0,2. Calcule la vitesse quand [A] = 0,30 et [B] = 0,10, en mol dm⁻³ s⁻¹.", 0.0018, ["rate = 0.2 × 0.09 × 0.10.", "= 1.8 × 10⁻³ mol dm⁻³ s⁻¹."], ["v = 0,2 × 0,09 × 0,10.", "= 1,8 × 10⁻³ mol dm⁻³ s⁻¹."]),
        mc(3, 1, "(e) What are the units of k?", "(e) Quelle est l'unité de k ?", ["dm⁶ mol⁻² s⁻¹", "s⁻¹", "dm³ mol⁻¹ s⁻¹", "mol dm⁻³ s⁻¹"], 0,
          ["k = (mol dm⁻³ s⁻¹) / (mol dm⁻³)³ = dm⁶ mol⁻² s⁻¹."], ["k = (mol dm⁻³ s⁻¹) / (mol dm⁻³)³ = dm⁶ mol⁻² s⁻¹."]),
      ]),
      B("GA.CHI.EQUILIBRIUM", "Question 3 – Equilibrium constant (20 marks)", "Question 3 – Constante d'équilibre (20 points)",
        "1.0 mol of H₂ and 1.0 mol of I₂ are heated in a sealed 1.0 dm³ flask: H₂ + I₂ ⇌ 2HI. At equilibrium there is 1.6 mol of HI.", "On chauffe 1,0 mol de H₂ et 1,0 mol de I₂ dans un ballon scellé de 1,0 dm³ : H₂ + I₂ ⇌ 2HI. À l'équilibre, il y a 1,6 mol de HI.", [
        n(4, 1, "(a) How many moles of H₂ remain at equilibrium?", "(a) Combien de moles de H₂ restent à l'équilibre ?", 0.2, ["1.6 mol HI uses 0.8 mol H₂.", "1.0 − 0.8 = 0.2 mol."], ["1,6 mol de HI consomment 0,8 mol de H₂.", "1,0 − 0,8 = 0,2 mol."]),
        n(6, 2, "(b) It is given that [H₂] = [I₂] = 0.2 mol dm⁻³ at equilibrium. Find Kc.", "(b) On admet que [H₂] = [I₂] = 0,2 mol dm⁻³ à l'équilibre. Calcule Kc.", 64, ["Kc = [HI]² / ([H₂][I₂]) = 1.6² / (0.2 × 0.2).", "Kc = 2.56 / 0.04 = 64."], ["Kc = [HI]² / ([H₂][I₂]) = 1,6² / (0,2 × 0,2).", "Kc = 2,56 / 0,04 = 64."]),
        mc(4, 1, "(c) What is the effect of increasing the pressure on this equilibrium?", "(c) Quel est l'effet d'une hausse de pression sur cet équilibre ?", [w("no effect on the position", "aucun effet sur la position"), w("shifts to the right", "déplacement vers la droite"), w("shifts to the left", "déplacement vers la gauche"), w("Kc doubles", "Kc double")], 0,
          ["2 mol of gas on each side: pressure does not favour either side."], ["2 mol de gaz de chaque côté : la pression ne favorise aucun sens."]),
        es(2, "(d) The Haber process (N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0) runs at about 450 °C and 200 atm with an iron catalyst. Explain why these conditions are a compromise.", "(d) Le procédé Haber (N₂ + 3H₂ ⇌ 2NH₃, ΔH < 0) fonctionne vers 450 °C et 200 atm avec un catalyseur au fer. Explique pourquoi ces conditions sont un compromis.", sci(4, 1, 1),
          ["Low temperature favours the exothermic forward reaction (high yield) but makes the rate too slow; 450 °C gives an acceptable rate.", "High pressure favours fewer gas moles (right) and raises the rate, but very high pressure is costly and dangerous; 200 atm balances yield and cost.", "The iron catalyst speeds up the reaction without changing the yield."],
          ["Une basse température favorise la réaction directe exothermique (bon rendement) mais rend la réaction trop lente ; 450 °C donne une vitesse acceptable.", "Une haute pression favorise le côté à moins de moles de gaz (droite) et accélère la réaction, mais une pression très élevée coûte cher et est dangereuse ; 200 atm équilibre rendement et coût.", "Le catalyseur au fer accélère la réaction sans changer le rendement."]),
      ]),
      B("GA.CHI.ACIDS_BUFFERS", "Question 4 – pH and buffers (20 marks)", "Question 4 – pH et tampons (20 points)",
        "At 25 °C, Kw = 1.0 × 10⁻¹⁴ mol² dm⁻⁶. For ethanoic acid, Ka = 1.8 × 10⁻⁵ mol dm⁻³.", "À 25 °C, Ke = 1,0 × 10⁻¹⁴ mol² dm⁻⁶. Pour l'acide éthanoïque, Ka = 1,8 × 10⁻⁵ mol dm⁻³.", [
        n(5, 2, "(a) Find the pH of 0.05 mol dm⁻³ NaOH, to 2 decimal places.", "(a) Calcule le pH de NaOH à 0,05 mol dm⁻³, au centième.", 12.7, ["[OH⁻] = 0.05, pOH = −log 0.05 = 1.30.", "pH = 14 − 1.30 = 12.70."], ["[OH⁻] = 0,05, pOH = −log 0,05 = 1,30.", "pH = 14 − 1,30 = 12,70."], 0.001),
        n(6, 3, "(b) A buffer contains 0.10 mol dm⁻³ ethanoic acid and 0.20 mol dm⁻³ sodium ethanoate. Find its pH, to 2 decimal places.", "(b) Un tampon contient de l'acide éthanoïque à 0,10 mol dm⁻³ et de l'éthanoate de sodium à 0,20 mol dm⁻³. Calcule son pH, au centième.", 5.05, ["pKa = −log(1.8 × 10⁻⁵) = 4.74.", "pH = pKa + log([salt]/[acid]) = 4.74 + log 2 ≈ 5.05."], ["pKa = −log(1,8 × 10⁻⁵) = 4,74.", "pH = pKa + log([sel]/[acide]) = 4,74 + log 2 ≈ 5,05."], 0.002),
        mc(4, 2, "(c) How does this buffer resist a small addition of acid?", "(c) Comment ce tampon résiste-t-il à un petit ajout d'acide ?", [w("Ethanoate ions react with the added H⁺ to form ethanoic acid", "Les ions éthanoate réagissent avec les H⁺ ajoutés pour former de l'acide éthanoïque"), w("Water neutralises the acid", "L'eau neutralise l'acide"), w("Na⁺ ions remove H⁺", "Les ions Na⁺ éliminent H⁺"), w("Ethanoic acid releases OH⁻", "L'acide éthanoïque libère OH⁻")], 0,
          ["CH₃COO⁻ + H⁺ → CH₃COOH; the large reservoir of salt keeps [H⁺] almost unchanged."], ["CH₃COO⁻ + H⁺ → CH₃COOH ; la grande réserve de sel garde [H₃O⁺] presque constant."]),
        mc(5, 2, "(d) Which indicator suits the titration of ethanoic acid with sodium hydroxide?", "(d) Quel indicateur convient au titrage de l'acide éthanoïque par la soude ?", [w("phenolphthalein (range 8.3–10)", "la phénolphtaléine (zone 8,3–10)"), w("methyl orange (range 3.1–4.4)", "l'hélianthine (zone 3,1–4,4)"), w("no indicator works", "aucun indicateur ne convient"), w("litmus only", "seulement le tournesol")], 0,
          ["Weak acid + strong base: the equivalence point is above 7, inside phenolphthalein's range."], ["Acide faible + base forte : l'équivalence est au-dessus de 7, dans la zone de la phénolphtaléine."]),
      ]),
      B("GA.CHI.INORGANIC", "Question 5 – Redox titration (20 marks)", "Question 5 – Titrage redox (20 points)",
        "25.0 cm³ of an iron(II) solution is acidified and needs 20.0 cm³ of 0.020 mol dm⁻³ KMnO₄: MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.", "25,0 cm³ d'une solution de fer(II) acidifiée nécessitent 20,0 cm³ de KMnO₄ à 0,020 mol dm⁻³ : MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O.", [
        n(4, 1, "(a) Find the moles of MnO₄⁻ used.", "(a) Calcule la quantité de MnO₄⁻ utilisée, en mol.", 0.0004, ["n = 0.020 × 0.0200 = 4.0 × 10⁻⁴ mol."], ["n = 0,020 × 0,0200 = 4,0 × 10⁻⁴ mol."]),
        n(4, 1, "(b) It is given that 4.0 × 10⁻⁴ mol of MnO₄⁻ reacted. Find the moles of Fe²⁺.", "(b) On admet que 4,0 × 10⁻⁴ mol de MnO₄⁻ ont réagi. Calcule la quantité de Fe²⁺, en mol.", 0.002, ["Ratio 1 : 5.", "n(Fe²⁺) = 5 × 4.0 × 10⁻⁴ = 2.0 × 10⁻³ mol."], ["Rapport 1 : 5.", "n(Fe²⁺) = 5 × 4,0 × 10⁻⁴ = 2,0 × 10⁻³ mol."]),
        n(4, 1, "(c) It is given that n(Fe²⁺) = 2.0 × 10⁻³ mol. Find [Fe²⁺], in mol dm⁻³.", "(c) On admet que n(Fe²⁺) = 2,0 × 10⁻³ mol. Calcule [Fe²⁺], en mol dm⁻³.", 0.08, ["c = 2.0 × 10⁻³ / 0.0250 = 0.080 mol dm⁻³."], ["c = 2,0 × 10⁻³ / 0,0250 = 0,080 mol dm⁻³."]),
        mc(4, 1, "(d) Why is no indicator needed?", "(d) Pourquoi n'a-t-on pas besoin d'indicateur ?", [w("The first excess drop of purple MnO₄⁻ colours the solution pale pink", "La première goutte en excès de MnO₄⁻ violet colore la solution en rose pâle"), w("Fe³⁺ is colourless", "Fe³⁺ est incolore"), w("The reaction gives off a gas", "La réaction dégage un gaz"), w("The solution becomes neutral", "La solution devient neutre")], 0,
          ["MnO₄⁻ is decolourised while Fe²⁺ remains; at the end point it persists."], ["MnO₄⁻ se décolore tant qu'il reste du Fe²⁺ ; à l'équivalence, la couleur persiste."]),
        mc(4, 2, "(e) Transition-metal ions are usually coloured because", "(e) Les ions des métaux de transition sont souvent colorés parce que", [w("electrons move between split d-orbitals, absorbing visible light", "des électrons passent d'une orbitale d à une autre (orbitales d séparées) en absorbant de la lumière visible"), w("they have full d-orbitals", "leurs orbitales d sont pleines"), w("they emit light when heated", "ils émettent de la lumière quand on les chauffe"), w("they contain no electrons", "ils n'ont pas d'électrons")], 0,
          ["Ligands split the d-orbitals; d–d transitions absorb some wavelengths and the complementary colour is seen."], ["Les ligands séparent les orbitales d ; les transitions d–d absorbent certaines longueurs d'onde, on voit la couleur complémentaire."]),
      ]),
      B("GA.CHI.ORGANIC", "Question 6 – Isomers of C₃H₆O (20 marks)", "Question 6 – Isomères de C₃H₆O (20 points)",
        "Propanal (CH₃CH₂CHO) and propanone (CH₃COCH₃) both have the formula C₃H₆O (M = 58 g/mol).", "Le propanal (CH₃CH₂CHO) et la propanone (CH₃COCH₃) ont tous deux la formule C₃H₆O (M = 58 g/mol).", [
        mc(4, 1, "(a) Which test distinguishes propanal from propanone?", "(a) Quel test distingue le propanal de la propanone ?", [w("Tollens' reagent: silver mirror with propanal only", "Réactif de Tollens : miroir d'argent avec le propanal seulement"), w("2,4-DNPH: orange precipitate with propanal only", "2,4-DNPH : précipité orange avec le propanal seulement"), w("bromine water", "l'eau de brome"), w("litmus paper", "le papier de tournesol")], 0,
          ["Both give 2,4-DNPH precipitates; only the aldehyde is oxidised by Tollens' reagent."], ["Les deux réagissent avec la 2,4-DNPH ; seul l'aldéhyde est oxydé par le réactif de Tollens."]),
        n(4, 1, "(b) Find the percentage by mass of carbon in C₃H₆O, to 2 decimal places.", "(b) Calcule le pourcentage massique de carbone dans C₃H₆O, au centième.", 62.07, ["Mass of C = 3 × 12 = 36 g in 58 g.", "36 / 58 × 100 ≈ 62.07 %."], ["Masse de C = 3 × 12 = 36 g dans 58 g.", "36 / 58 × 100 ≈ 62,07 %."], 0.001),
        mc(4, 1, "(c) Reduction of propanone with NaBH₄ gives", "(c) La réduction de la propanone par NaBH₄ donne", [w("propan-2-ol", "le propan-2-ol"), w("propan-1-ol", "le propan-1-ol"), w("propanoic acid", "l'acide propanoïque"), w("propene", "le propène")], 0,
          ["A ketone is reduced to a secondary alcohol."], ["Une cétone est réduite en alcool secondaire."]),
        mc(4, 2, "(d) Which compound is chiral?", "(d) Quel composé est chiral ?", [w("butan-2-ol", "le butan-2-ol"), w("propan-2-ol", "le propan-2-ol"), w("propanone", "la propanone"), w("ethanol", "l'éthanol")], 0,
          ["In butan-2-ol, C2 carries H, OH, CH₃ and C₂H₅: four different groups."], ["Dans le butan-2-ol, C2 porte H, OH, CH₃ et C₂H₅ : quatre groupes différents."]),
        es(3, "(e) Describe the mechanism of the reaction of bromoethane with hydroxide ions (SN2).", "(e) Décris le mécanisme de la réaction du bromoéthane avec les ions hydroxyde (SN2).", sci(2, 1, 1),
          ["The C–Br bond is polar (Cδ+); OH⁻ attacks the carbon from the side opposite Br, through a single transition state.", "The C–Br bond breaks heterolytically, Br⁻ leaves and ethanol forms; the rate depends on both [RBr] and [OH⁻]."],
          ["La liaison C–Br est polarisée (Cδ+) ; OH⁻ attaque le carbone du côté opposé à Br, en passant par un état de transition unique.", "La liaison C–Br se rompt de façon hétérolytique, Br⁻ part et l'éthanol se forme ; la vitesse dépend de [RBr] et de [OH⁻]."]),
      ]),
    ])],
  }),
];

// ─── A Level Biology 0710 ──────────────────────────────────────────────────────────────────────────────────────
const A_SVT: PaperSeed[] = [
  paper({
    id: "paper-gce_a-svt-1", exam: "GCE_A", subject: "SVT", kind: "PAPER", durationMin: 90,
    titleEn: "GCE A Level – Biology (0710) Paper 1, model paper", titleFr: "GCE A Level – Biologie (0710) Paper 1, sujet type",
    parts: [p1(50, [
      B("GA.SVT.DNA", "DNA (4 marks)", "ADN (4 points)", "", "", [
        m(1, "Which base pairs with guanine in DNA?", "Quelle base s'apparie avec la guanine dans l'ADN ?", [w("cytosine", "la cytosine"), w("adenine", "l'adénine"), w("thymine", "la thymine"), w("uracil", "l'uracile")], 0, "G pairs with C by three hydrogen bonds.", "G s'apparie avec C par trois liaisons hydrogène."),
        m(2, "A DNA sample contains 30 % adenine. What percentage is guanine?", "Un échantillon d'ADN contient 30 % d'adénine. Quel pourcentage de guanine contient-il ?", ["20 %", "30 %", "40 %", "70 %"], 0, "A = T = 30 %, so G + C = 40 % and G = 20 %.", "A = T = 30 %, donc G + C = 40 % et G = 20 %."),
        m(1, "Meselson and Stahl showed that DNA replication is", "Meselson et Stahl ont montré que la réplication de l'ADN est", [w("semi-conservative", "semi-conservative"), w("conservative", "conservative"), w("dispersive", "dispersive"), w("random", "aléatoire")], 0, "Each new molecule keeps one old strand.", "Chaque nouvelle molécule garde un brin ancien."),
        m(1, "How many nucleotides of mRNA code for a chain of 100 amino acids (ignoring the stop codon)?", "Combien de nucléotides d'ARNm codent une chaîne de 100 acides aminés (sans le codon stop) ?", ["300", "100", "200", "600"], 0, "Three bases per codon: 3 × 100.", "Trois bases par codon : 3 × 100."),
      ]),
      B("GA.SVT.PHOTOSYNTHESIS", "Photosynthesis (4 marks)", "Photosynthèse (4 points)", "", "", [
        m(1, "Where do the light-dependent reactions take place?", "Où se déroulent les réactions photochimiques (phase claire) ?", [w("thylakoid membranes", "membranes des thylakoïdes"), w("stroma", "stroma"), w("cytoplasm", "cytoplasme"), w("mitochondria", "mitochondries")], 0, "Pigments and electron carriers are in the thylakoids.", "Les pigments et les transporteurs d'électrons sont dans les thylakoïdes."),
        m(1, "Which products of the light reactions are used in the Calvin cycle?", "Quels produits de la phase claire sont utilisés dans le cycle de Calvin ?", ["ATP and reduced NADP", "O₂ and ATP", "glucose and O₂", "CO₂ and water"], 0, "They reduce glycerate 3-phosphate to triose phosphate.", "Ils réduisent le glycérate 3-phosphate en triose phosphate."),
        m(2, "In C4 plants such as maize, CO₂ is first fixed by", "Chez les plantes en C4 comme le maïs, le CO₂ est d'abord fixé par", [w("PEP carboxylase, forming a 4-carbon acid", "la PEP carboxylase, qui forme un acide à 4 carbones"), w("rubisco, forming a 3-carbon acid", "la rubisco, qui forme un acide à 3 carbones"), w("ATP synthase", "l'ATP synthase"), w("chlorophyll", "la chlorophylle")], 0, "PEP + CO₂ → oxaloacetate in mesophyll cells.", "PEP + CO₂ → oxaloacétate dans les cellules du mésophylle."),
        m(1, "Rubisco catalyses the reaction between CO₂ and", "La rubisco catalyse la réaction entre le CO₂ et", [w("ribulose bisphosphate", "le ribulose bisphosphate"), w("glucose", "le glucose"), w("pyruvate", "le pyruvate"), w("NADP", "le NADP")], 0, "RuBP + CO₂ → 2 GP.", "RuBP + CO₂ → 2 GP."),
      ]),
      B("GA.SVT.TRANSPORT", "Transport (3 marks)", "Transport (3 points)", "", "", [
        m(1, "The Bohr effect: a higher CO₂ concentration shifts the oxygen dissociation curve", "Effet Bohr : une concentration de CO₂ plus élevée déplace la courbe de dissociation de l'oxyhémoglobine", [w("to the right", "vers la droite"), w("to the left", "vers la gauche"), w("upwards", "vers le haut"), w("not at all", "pas du tout")], 0, "Haemoglobin releases O₂ more readily in respiring tissues.", "L'hémoglobine libère plus facilement O₂ dans les tissus actifs."),
        m(1, "Most carbon dioxide is carried in the blood as", "La majeure partie du dioxyde de carbone est transportée dans le sang sous forme", [w("hydrogencarbonate ions in the plasma", "d'ions hydrogénocarbonate dans le plasma"), w("dissolved CO₂", "de CO₂ dissous"), w("carbaminohaemoglobin", "de carbaminohémoglobine"), w("carbon monoxide", "de monoxyde de carbone")], 0, "Carbonic anhydrase speeds CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻.", "L'anhydrase carbonique accélère CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻."),
        m(1, "Which structure starts each heartbeat?", "Quelle structure déclenche chaque battement cardiaque ?", [w("the sinoatrial node", "le nœud sinusal"), w("the atrioventricular node", "le nœud atrioventriculaire"), w("the bundle of His", "le faisceau de His"), w("the vagus nerve", "le nerf vague")], 0, "The SAN is the pacemaker.", "Le nœud sinusal est le stimulateur naturel."),
      ]),
      B("GA.SVT.NERVE", "Nerve impulse (3 marks)", "Influx nerveux (3 points)", "", "", [
        m(1, "The resting potential of a neurone is about", "Le potentiel de repos d'un neurone vaut environ", ["−70 mV", "+40 mV", "0 mV", "−7 mV"], 0, "The inside is negative relative to the outside.", "L'intérieur est négatif par rapport à l'extérieur."),
        m(1, "Depolarisation during an action potential is caused by", "La dépolarisation lors d'un potentiel d'action est due à", [w("Na⁺ ions diffusing into the axon", "l'entrée d'ions Na⁺ dans l'axone"), w("K⁺ ions diffusing in", "l'entrée d'ions K⁺"), w("Cl⁻ ions leaving", "la sortie d'ions Cl⁻"), w("the sodium-potassium pump", "la pompe sodium-potassium")], 0, "Voltage-gated Na⁺ channels open.", "Les canaux Na⁺ voltage-dépendants s'ouvrent."),
        m(1, "Release of neurotransmitter at a synapse is triggered by", "La libération du neurotransmetteur dans une synapse est déclenchée par", [w("Ca²⁺ ions entering the presynaptic knob", "l'entrée d'ions Ca²⁺ dans le bouton présynaptique"), w("Na⁺ leaving the knob", "la sortie de Na⁺ du bouton"), w("ATP leaving the cell", "la sortie d'ATP de la cellule"), w("acetylcholinesterase", "l'acétylcholinestérase")], 0, "Ca²⁺ makes vesicles fuse with the membrane.", "Ca²⁺ fait fusionner les vésicules avec la membrane."),
      ]),
      B("GA.SVT.HOMEOSTASIS", "Homeostasis (3 marks)", "Homéostasie (3 points)", "", "", [
        m(1, "Which hormone raises blood glucose?", "Quelle hormone élève la glycémie ?", [w("glucagon", "le glucagon"), w("insulin", "l'insuline"), w("ADH", "l'ADH"), w("oxytocin", "l'ocytocine")], 0, "Glucagon stimulates glycogen breakdown in the liver.", "Le glucagon stimule la dégradation du glycogène dans le foie."),
        m(1, "ADH acts on the collecting ducts by", "L'ADH agit sur les tubes collecteurs en", [w("increasing their permeability to water", "augmentant leur perméabilité à l'eau"), w("pumping salt out", "pompant le sel vers l'extérieur"), w("reducing filtration", "réduisant la filtration"), w("secreting urea", "sécrétant l'urée")], 0, "More aquaporins: more water reabsorbed.", "Plus d'aquaporines : plus d'eau réabsorbée."),
        m(1, "In hot conditions, skin arterioles", "Quand il fait chaud, les artérioles de la peau", [w("dilate (vasodilation)", "se dilatent (vasodilatation)"), w("constrict", "se contractent"), w("close completely", "se ferment complètement"), w("do not change", "ne changent pas")], 0, "More blood near the surface loses heat.", "Plus de sang près de la surface perd de la chaleur."),
      ]),
      B("GA.SVT.GENETICS", "Genetics (4 marks)", "Génétique (4 points)", "", "", [
        m(1, "What phenotype ratio is expected from AaBb × AaBb (unlinked, complete dominance)?", "Quelle proportion de phénotypes attend-on de AaBb × AaBb (gènes indépendants, dominance complète) ?", ["9 : 3 : 3 : 1", "1 : 1 : 1 : 1", "3 : 1", "1 : 2 : 1"], 0, "Two independent 3 : 1 ratios combined.", "Deux proportions 3 : 1 indépendantes combinées."),
        m(1, "Recombinant offspring from linked genes arise by", "Les descendants recombinés de gènes liés proviennent", [w("crossing over in meiosis", "du crossing-over à la méiose"), w("mitosis", "de la mitose"), w("mutation only", "seulement de mutations"), w("independent assortment of linked genes", "de la ségrégation indépendante des gènes liés")], 0, "Exchange between non-sister chromatids.", "Échange entre chromatides non sœurs."),
        m(2, "In a population, 16 % show a recessive trait. Find the frequency of heterozygotes (Hardy-Weinberg).", "Dans une population, 16 % présentent un caractère récessif. Calcule la fréquence des hétérozygotes (Hardy-Weinberg).", ["0.48", "0.16", "0.36", "0.24"], 0, "q² = 0.16, q = 0.4, p = 0.6; 2pq = 0.48.", "q² = 0,16, q = 0,4, p = 0,6 ; 2pq = 0,48."),
        m(1, "Expected ratio from the test cross AaBb × aabb (unlinked)?", "Proportions attendues du croisement-test AaBb × aabb (gènes indépendants) ?", ["1 : 1 : 1 : 1", "9 : 3 : 3 : 1", "3 : 1", "all AaBb"], 0, "Four gamete types in equal numbers from AaBb.", "AaBb produit quatre types de gamètes en nombres égaux."),
      ]),
      B("GA.SVT.ECOLOGY", "Ecology (3 marks)", "Écologie (3 points)", "", "", [
        m(1, "Net primary productivity equals", "La productivité primaire nette est égale à", [w("gross primary productivity minus plant respiration", "la productivité primaire brute moins la respiration des plantes"), w("gross productivity plus respiration", "la productivité brute plus la respiration"), w("energy in herbivores", "l'énergie des herbivores"), w("sunlight absorbed", "la lumière absorbée")], 0, "NPP = GPP − R.", "PPN = PPB − R."),
        m(1, "Which ecological pyramid can never be inverted?", "Quelle pyramide écologique ne peut jamais être inversée ?", [w("pyramid of energy", "la pyramide des énergies"), w("pyramid of numbers", "la pyramide des nombres"), w("pyramid of biomass", "la pyramide des biomasses"), w("all can be inverted", "toutes peuvent l'être")], 0, "Energy is lost at every level.", "De l'énergie est perdue à chaque niveau."),
        m(1, "In eutrophication, fish die mainly because", "Dans l'eutrophisation, les poissons meurent surtout parce que", [w("decomposers use up dissolved oxygen", "les décomposeurs consomment le dioxygène dissous"), w("nitrates are poisonous to fish", "les nitrates empoisonnent les poissons"), w("algae eat the fish", "les algues mangent les poissons"), w("the water gets colder", "l'eau se refroidit")], 0, "Bacteria decomposing dead algae respire aerobically.", "Les bactéries qui dégradent les algues mortes respirent en aérobie."),
      ]),
      B("PG.ABIO.IMMUNITY", "Immunity (3 marks)", "Immunité (3 points)", "", "", [
        m(1, "Antibodies are made by", "Les anticorps sont produits par", [w("plasma cells (from B lymphocytes)", "les plasmocytes (issus des lymphocytes B)"), w("T killer cells", "les lymphocytes T cytotoxiques"), w("red blood cells", "les globules rouges"), w("macrophages", "les macrophages")], 0, "Activated B cells become plasma cells.", "Les lymphocytes B activés deviennent des plasmocytes."),
        m(1, "Vaccination gives", "La vaccination procure une immunité", [w("artificial active immunity", "active artificielle"), w("natural passive immunity", "passive naturelle"), w("artificial passive immunity", "passive artificielle"), w("innate immunity", "innée")], 0, "The body makes its own antibodies and memory cells.", "L'organisme fabrique ses propres anticorps et cellules mémoire."),
        m(1, "Plasmodium multiplies in the human", "Plasmodium se multiplie chez l'humain dans", [w("liver cells and red blood cells", "les cellules du foie et les globules rouges"), w("lungs only", "les poumons seulement"), w("brain only", "le cerveau seulement"), w("stomach", "l'estomac")], 0, "Liver stage, then cycles in red cells causing fever.", "Phase hépatique puis cycles dans les globules rouges, avec fièvre."),
      ]),
      B("PG.ABIO.EVOLUTION", "Evolution (3 marks)", "Évolution (3 points)", "", "", [
        m(1, "Allopatric speciation follows", "La spéciation allopatrique fait suite à", [w("geographical isolation", "un isolement géographique"), w("polyploidy in the same area", "une polyploïdie dans la même zone"), w("behavioural isolation only", "un isolement comportemental seulement"), w("mitosis", "la mitose")], 0, "Separated populations diverge until they cannot interbreed.", "Les populations séparées divergent jusqu'à ne plus pouvoir se croiser."),
        m(1, "Natural selection acts directly on", "La sélection naturelle agit directement sur", [w("phenotypes", "les phénotypes"), w("genes in gametes only", "les gènes des gamètes seulement"), w("acquired characteristics", "les caractères acquis"), w("species names", "les noms d'espèces")], 0, "Individuals with advantageous phenotypes survive and reproduce more.", "Les individus aux phénotypes avantageux survivent et se reproduisent davantage."),
        m(1, "The sickle-cell allele stays common in malarial regions because of", "L'allèle drépanocytaire reste fréquent dans les zones impaludées à cause", [w("heterozygote advantage", "de l'avantage des hétérozygotes"), w("genetic drift only", "de la seule dérive génétique"), w("homozygote advantage", "de l'avantage des homozygotes"), w("mutation pressure", "de la pression de mutation")], 0, "HbA HbS carriers resist malaria without severe anaemia.", "Les porteurs HbA HbS résistent au paludisme sans anémie grave."),
      ]),
      B("GA.SVT.DNA", "DNA – further questions (3 marks)", "ADN – questions complémentaires (3 points)", "", "", [
        m(1, "In a DNA sample, 30 % of the bases are adenine. What percentage are cytosine?", "Dans un échantillon d'ADN, 30 % des bases sont de l'adénine. Quel pourcentage est de la cytosine ?", ["20 %", "30 %", "40 %", "70 %"], 0,
          "A = T = 30 %, so C + G = 40 % and C = 20 %.", "A = T = 30 %, donc C + G = 40 % et C = 20 %."),
        m(1, "A codon is", "Un codon est", [w("a sequence of three bases on mRNA", "une suite de trois bases sur l'ARNm"), w("a single amino acid", "un seul acide aminé"), w("a whole gene", "un gène entier"), w("a pair of chromosomes", "une paire de chromosomes")], 0,
          "Each triplet of mRNA bases codes for one amino acid or a stop signal.", "Chaque triplet de bases de l'ARNm code un acide aminé ou un signal d'arrêt."),
        m(1, "DNA replication is described as semi-conservative because each new molecule", "On dit que la réplication de l'ADN est semi-conservative parce que chaque nouvelle molécule", [w("contains one old strand and one new strand", "contient un brin ancien et un brin nouveau"), w("contains two new strands", "contient deux brins nouveaux"), w("keeps half of the genes", "garde la moitié des gènes"), w("is half the length of the parent", "a la moitié de la longueur de la molécule mère")], 0,
          "Each parent strand serves as a template and stays in one daughter molecule.", "Chaque brin parental sert de modèle et reste dans une des molécules filles."),
      ]),
      B("GA.SVT.PHOTOSYNTHESIS", "Photosynthesis – further questions (2 marks)", "Photosynthèse – questions complémentaires (2 points)", "", "", [
        m(1, "Where do the light-dependent reactions of photosynthesis take place?", "Où se déroulent les réactions photochimiques (phase claire) de la photosynthèse ?", [w("on the thylakoid membranes", "sur les membranes des thylakoïdes"), w("in the stroma", "dans le stroma"), w("in the mitochondria", "dans les mitochondries"), w("in the cytoplasm", "dans le cytoplasme")], 0,
          "Chlorophyll and the electron transport chain are in the thylakoid membranes; the Calvin cycle is in the stroma.", "La chlorophylle et la chaîne de transport d'électrons sont dans les thylakoïdes ; le cycle de Calvin est dans le stroma."),
        m(1, "In the Calvin cycle, carbon dioxide is first fixed by combining with", "Dans le cycle de Calvin, le dioxyde de carbone est d'abord fixé en se combinant avec", [w("ribulose bisphosphate (RuBP)", "le ribulose bisphosphate (RuBP)"), w("glycerate 3-phosphate (GP)", "le glycérate 3-phosphate (APG)"), w("ATP", "l'ATP"), w("water", "l'eau")], 0,
          "The enzyme rubisco joins CO₂ to RuBP, which splits into two GP molecules.", "L'enzyme rubisco fixe le CO₂ sur le RuBP, qui se scinde en deux molécules d'APG."),
      ]),
      B("GA.SVT.TRANSPORT", "Transport – further questions (2 marks)", "Transport – questions complémentaires (2 points)", "", "", [
        m(1, "Water rises in the xylem of a tall tree mainly because of", "L'eau monte dans le xylème d'un grand arbre surtout grâce à", [w("transpiration pull and the cohesion of water molecules", "l'appel transpiratoire et la cohésion des molécules d'eau"), w("root pressure alone", "la seule poussée racinaire"), w("active transport in the xylem", "un transport actif dans le xylème"), w("translocation in the phloem", "la translocation dans le phloème")], 0,
          "Evaporation from leaves creates tension that pulls a cohesive column of water up the xylem.", "L'évaporation dans les feuilles crée une tension qui tire une colonne d'eau cohérente dans le xylème."),
        m(1, "A higher carbon dioxide concentration shifts the oxygen dissociation curve of haemoglobin to the right. This is called", "Une concentration plus forte en dioxyde de carbone déplace vers la droite la courbe de dissociation de l'oxyhémoglobine. C'est", [w("the Bohr effect", "l'effet Bohr"), w("the chloride shift", "le déplacement des chlorures"), w("osmosis", "l'osmose"), w("the oxygen debt", "la dette d'oxygène")], 0,
          "CO₂ lowers haemoglobin's affinity for O₂, so more oxygen is released in active tissues.", "Le CO₂ abaisse l'affinité de l'hémoglobine pour O₂ : plus de dioxygène est libéré dans les tissus actifs."),
      ]),
      B("GA.SVT.NERVE", "Nerve impulse – further questions (2 marks)", "Influx nerveux – questions complémentaires (2 points)", "", "", [
        m(1, "What is the typical resting potential of a neurone?", "Quelle est la valeur habituelle du potentiel de repos d'un neurone ?", ["−70 mV", "+40 mV", "0 mV", "−7 mV"], 0,
          "The inside is about 70 mV negative relative to the outside at rest.", "Au repos, l'intérieur est négatif d'environ 70 mV par rapport à l'extérieur."),
        m(1, "Depolarisation of the axon membrane is caused by", "La dépolarisation de la membrane de l'axone est due à", [w("an inflow of sodium ions", "une entrée d'ions sodium"), w("an outflow of sodium ions", "une sortie d'ions sodium"), w("an inflow of potassium ions", "une entrée d'ions potassium"), w("an outflow of chloride ions", "une sortie d'ions chlorure")], 0,
          "Voltage-gated Na⁺ channels open and Na⁺ rushes in, making the inside positive.", "Les canaux Na⁺ voltage-dépendants s'ouvrent et Na⁺ entre, rendant l'intérieur positif."),
      ]),
      B("GA.SVT.HOMEOSTASIS", "Homeostasis – further questions (2 marks)", "Homéostasie – questions complémentaires (2 points)", "", "", [
        m(1, "Which hormone lowers the blood glucose concentration?", "Quelle hormone fait baisser la glycémie ?", [w("insulin", "l'insuline"), w("glucagon", "le glucagon"), w("adrenaline", "l'adrénaline"), w("ADH", "l'ADH")], 0,
          "Insulin from the β cells increases glucose uptake and glycogen synthesis.", "L'insuline des cellules β augmente l'entrée du glucose dans les cellules et la synthèse de glycogène."),
        m(1, "ADH reduces the volume of urine by", "L'ADH diminue le volume d'urine en", [w("making the collecting ducts more permeable to water", "rendant les tubes collecteurs plus perméables à l'eau"), w("increasing glomerular filtration", "augmentant la filtration glomérulaire"), w("removing urea from the blood", "retirant l'urée du sang"), w("closing the bladder sphincter", "fermant le sphincter de la vessie")], 0,
          "More water is reabsorbed from the collecting ducts into the blood, so urine is more concentrated.", "Plus d'eau est réabsorbée des tubes collecteurs vers le sang : l'urine est plus concentrée."),
      ]),
      B("GA.SVT.GENETICS", "Genetics – further questions (3 marks)", "Génétique – questions complémentaires (3 points)", "", "", [
        m(1, "Two plants heterozygous for two unlinked genes (AaBb × AaBb) are crossed. What is the expected phenotypic ratio?", "On croise deux plantes hétérozygotes pour deux gènes indépendants (AaBb × AaBb). Quelle répartition des phénotypes attend-on ?", ["9 : 3 : 3 : 1", "3 : 1", "1 : 1 : 1 : 1", "1 : 2 : 1"], 0,
          "Each gene gives 3 : 1; combined independently, (3 : 1)² = 9 : 3 : 3 : 1.", "Chaque gène donne 3 : 1 ; combinés indépendamment, (3 : 1)² = 9 : 3 : 3 : 1."),
        m(1, "A test cross is a cross with an individual that is", "Un croisement-test se fait avec un individu", [w("homozygous recessive", "homozygote récessif"), w("homozygous dominant", "homozygote dominant"), w("heterozygous", "hétérozygote"), w("of unknown genotype", "de génotype inconnu")], 0,
          "The recessive parent gives only recessive alleles, so the offspring reveal the other parent's genotype.", "Le parent récessif ne transmet que des allèles récessifs : les descendants révèlent le génotype de l'autre parent."),
        m(1, "Haemophilia is X-linked recessive. A carrier woman has a child with an unaffected man. What is the probability that a son is affected?", "L'hémophilie est récessive liée à l'X. Une femme conductrice a un enfant avec un homme non atteint. Quelle est la probabilité qu'un garçon soit atteint ?", ["1/2", "1/4", "0", "1"], 0,
          "A son receives his X from the mother: X^H or X^h with equal chance, so 1/2.", "Un garçon reçoit son X de sa mère : X^H ou X^h avec la même chance, soit 1/2."),
      ]),
      B("GA.SVT.ECOLOGY", "Ecology – further questions (2 marks)", "Écologie – questions complémentaires (2 points)", "", "", [
        m(1, "Roughly what percentage of energy passes from one trophic level to the next?", "Quel pourcentage de l'énergie passe à peu près d'un niveau trophique au suivant ?", ["10 %", "50 %", "90 %", "1 %"], 0,
          "Most energy is lost as heat in respiration and in waste; about 10 % is passed on.", "L'essentiel est perdu en chaleur par la respiration et dans les déchets ; environ 10 % est transmis."),
        m(1, "Rhizobium in root nodules of legumes converts", "Les Rhizobium des nodosités des légumineuses transforment", [w("nitrogen gas into ammonium", "le diazote en ammonium"), w("nitrate into nitrogen gas", "les nitrates en diazote"), w("ammonium into nitrite", "l'ammonium en nitrites"), w("protein into ammonia", "les protéines en ammoniac")], 0,
          "This is nitrogen fixation: N₂ is reduced to NH₄⁺, which the plant uses.", "C'est la fixation de l'azote : N₂ est réduit en NH₄⁺, utilisé par la plante."),
      ]),
      B("PG.ABIO.IMMUNITY", "Immunity – further questions (2 marks)", "Immunité – questions complémentaires (2 points)", "", "", [
        m(1, "Which cells secrete antibodies?", "Quelles cellules sécrètent les anticorps ?", [w("plasma cells derived from B lymphocytes", "les plasmocytes issus des lymphocytes B"), w("T killer cells", "les lymphocytes T cytotoxiques"), w("red blood cells", "les globules rouges"), w("macrophages", "les macrophages")], 0,
          "Activated B lymphocytes divide into plasma cells that release antibodies.", "Les lymphocytes B activés se multiplient en plasmocytes qui libèrent des anticorps."),
        m(1, "Vaccination gives", "La vaccination procure une immunité", [w("artificial active immunity", "active artificielle"), w("natural passive immunity", "passive naturelle"), w("artificial passive immunity", "passive artificielle"), w("natural active immunity", "active naturelle")], 0,
          "The body makes its own antibodies and memory cells (active) after an injected antigen (artificial).", "L'organisme fabrique ses propres anticorps et cellules mémoire (active) après injection d'un antigène (artificielle)."),
      ]),
      B("PG.ABIO.EVOLUTION", "Evolution – further questions (2 marks)", "Évolution – questions complémentaires (2 points)", "", "", [
        m(1, "Natural selection leads to evolution because", "La sélection naturelle conduit à l'évolution parce que", [w("individuals with favourable alleles survive and reproduce more", "les individus porteurs d'allèles favorables survivent et se reproduisent davantage"), w("organisms change their genes to suit the environment", "les organismes modifient leurs gènes pour s'adapter au milieu"), w("acquired characteristics are inherited", "les caractères acquis sont transmis"), w("all individuals in a population are identical", "tous les individus d'une population sont identiques")], 0,
          "Favourable alleles are passed on more often, so their frequency rises over generations.", "Les allèles favorables sont plus souvent transmis : leur fréquence augmente au fil des générations."),
        m(2, "In a population in Hardy–Weinberg equilibrium, 9 % of individuals show a recessive phenotype. What percentage are heterozygous?", "Dans une population à l'équilibre de Hardy–Weinberg, 9 % des individus présentent un phénotype récessif. Quel pourcentage est hétérozygote ?", ["42 %", "49 %", "21 %", "91 %"], 0,
          "q² = 0.09 so q = 0.3 and p = 0.7; 2pq = 2 × 0.7 × 0.3 = 0.42.", "q² = 0,09 donc q = 0,3 et p = 0,7 ; 2pq = 2 × 0,7 × 0,3 = 0,42."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-svt-2", exam: "GCE_A", subject: "SVT", kind: "PAPER", durationMin: 180,
    titleEn: "GCE A Level – Biology (0710) Paper 2, model paper", titleFr: "GCE A Level – Biologie (0710) Paper 2, sujet type",
    parts: [P("Paper 2 – 5 questions of 20 marks (in the official paper, choose 5 of 8) (100 marks)", "Paper 2 – 5 questions de 20 points (au vrai GCE, 5 au choix sur 8) (100 points)", [
      B("GA.SVT.DNA", "Question 1 – DNA and protein synthesis (20 marks)", "Question 1 – ADN et synthèse des protéines (20 points)",
        "Analysis of a DNA sample shows 22 % thymine. A short template strand reads TAC GGA.", "L'analyse d'un échantillon d'ADN montre 22 % de thymine. Un court brin matrice se lit TAC GGA.", [
        n(4, 1, "(a) Find the percentage of cytosine.", "(a) Calcule le pourcentage de cytosine.", 28, ["A = T = 22 %, so G + C = 56 %.", "C = 28 %."], ["A = T = 22 %, donc G + C = 56 %.", "C = 28 %."]),
        mc(4, 1, "(b) Which mRNA is transcribed from TAC GGA?", "(b) Quel ARNm est transcrit à partir de TAC GGA ?", ["AUG CCU", "ATG CCT", "UAC GGA", "AUG GGU"], 0, ["Complementary bases with U in place of T: AUG CCU."], ["Bases complémentaires, U à la place de T : AUG CCU."]),
        n(4, 2, "(c) The coding region of an mRNA has 450 nucleotides, ending with a stop codon. How many amino acids are in the polypeptide?", "(c) La région codante d'un ARNm compte 450 nucléotides et se termine par un codon stop. Combien d'acides aminés le polypeptide compte-t-il ?", 149, ["450 / 3 = 150 codons.", "The stop codon codes no amino acid: 149."], ["450 / 3 = 150 codons.", "Le codon stop ne code aucun acide aminé : 149."]),
        es(2, "(d) Describe the semi-conservative replication of DNA.", "(d) Décris la réplication semi-conservative de l'ADN.", sci(5, 2, 1),
          ["Helicase unwinds the double helix and breaks the hydrogen bonds between bases.", "Each strand acts as a template; free nucleotides pair by complementary base pairing (A–T, G–C).", "DNA polymerase joins the nucleotides (5′ → 3′); ligase joins fragments on the lagging strand.", "Each new molecule has one old and one new strand."],
          ["L'hélicase déroule la double hélice et rompt les liaisons hydrogène entre les bases.", "Chaque brin sert de matrice ; des nucléotides libres s'apparient par complémentarité (A–T, G–C).", "L'ADN polymérase relie les nucléotides (5′ → 3′) ; la ligase relie les fragments du brin discontinu.", "Chaque nouvelle molécule a un brin ancien et un brin nouveau."]),
      ]),
      B("GA.SVT.PHOTOSYNTHESIS", "Question 2 – Photosynthesis and light (20 marks)", "Question 2 – Photosynthèse et lumière (20 points)",
        "Net oxygen release by a pondweed (arbitrary units) at light intensities 0, 10, 20, 30, 40, 50: −2, 0, 6, 12, 14, 14. The results are plotted in the graph below (I: light intensity).", "Dégagement net de dioxygène d'une plante aquatique (unités arbitraires) pour des intensités lumineuses 0, 10, 20, 30, 40, 50 : −2, 0, 6, 12, 14, 14. Les résultats sont représentés sur le graphique ci-dessous (I : intensité lumineuse).", [
        mc(4, 1, "(a) What limits the rate between intensities 0 and 30?", "(a) Quel facteur limite la vitesse entre les intensités 0 et 30 ?", [w("light intensity", "l'intensité lumineuse"), w("CO₂ concentration", "la concentration en CO₂"), w("temperature only", "la température seulement"), w("oxygen", "le dioxygène")], 0, ["The rate rises when light rises, so light is limiting."], ["La vitesse augmente avec la lumière : la lumière est limitante."]),
        n(4, 1, "(b) At which light intensity is the compensation point?", "(b) À quelle intensité lumineuse se trouve le point de compensation ?", 10, ["Net release = 0: photosynthesis equals respiration at intensity 10."], ["Dégagement net nul : photosynthèse = respiration à l'intensité 10."]),
        n(4, 2, "(c) Assuming respiration stays at 2 units, find the gross photosynthesis at intensity 30.", "(c) En admettant que la respiration reste à 2 unités, calcule la photosynthèse brute à l'intensité 30.", 14, ["Gross = net + respiration = 12 + 2.", "= 14 units."], ["Brute = nette + respiration = 12 + 2.", "= 14 unités."]),
        es(2, "(d) Explain why C4 plants such as maize grow better than C3 plants in hot, sunny conditions.", "(d) Explique pourquoi les plantes en C4 comme le maïs poussent mieux que les plantes en C3 par temps chaud et ensoleillé.", sci(5, 2, 1),
          ["In heat, stomata close and O₂ builds up, so rubisco in C3 plants fixes O₂ (photorespiration) and wastes carbon.", "C4 plants fix CO₂ in mesophyll cells with PEP carboxylase, which has no affinity for O₂.", "The 4-carbon acid carries CO₂ to bundle-sheath cells, where CO₂ is concentrated around rubisco.", "Photorespiration is avoided, so C4 plants keep a high rate of photosynthesis."],
          ["Par forte chaleur, les stomates se ferment et O₂ s'accumule : la rubisco des plantes en C3 fixe O₂ (photorespiration) et gaspille du carbone.", "Les plantes en C4 fixent le CO₂ dans le mésophylle grâce à la PEP carboxylase, sans affinité pour O₂.", "L'acide à 4 carbones transporte le CO₂ vers les cellules de la gaine périvasculaire, où il est concentré autour de la rubisco.", "La photorespiration est évitée : les plantes en C4 gardent une forte photosynthèse."]),
      ], H_PHOTO),
      B("GA.SVT.TRANSPORT", "Question 3 – The heart and oxygen transport (20 marks)", "Question 3 – Le cœur et le transport du dioxygène (20 points)",
        "An athlete at rest has a heart rate of 75 beats per minute and a stroke volume of 70 cm³.", "Un athlète au repos a une fréquence cardiaque de 75 battements par minute et un volume d'éjection systolique de 70 cm³.", [
        n(4, 1, "(a) Find the cardiac output, in cm³ per minute.", "(a) Calcule le débit cardiaque, en cm³ par minute.", 5250, ["Cardiac output = heart rate × stroke volume = 75 × 70.", "= 5 250 cm³/min."], ["Débit = fréquence × volume d'éjection = 75 × 70.", "= 5 250 cm³/min."]),
        n(4, 1, "(b) Find the duration of one cardiac cycle, in s.", "(b) Calcule la durée d'un cycle cardiaque, en s.", 0.8, ["60 / 75 = 0.8 s."], ["60 / 75 = 0,8 s."]),
        mc(4, 1, "(c) When do the atrioventricular valves close?", "(c) Quand les valvules auriculo-ventriculaires se ferment-elles ?", [w("When ventricular pressure exceeds atrial pressure", "Quand la pression ventriculaire dépasse la pression auriculaire"), w("When the atria contract", "Quand les oreillettes se contractent"), w("When aortic pressure exceeds ventricular pressure", "Quand la pression aortique dépasse la pression ventriculaire"), w("At the end of diastole of the atria only", "Seulement à la fin de la diastole auriculaire")], 0,
          ["At the start of ventricular systole, blood pushes the valves shut, preventing backflow."], ["Au début de la systole ventriculaire, le sang ferme les valvules et empêche le reflux."]),
        es(2, "(d) Explain how the shape of the oxygen dissociation curve of haemoglobin allows loading in the lungs and unloading in respiring tissues.", "(d) Explique comment la forme de la courbe de dissociation de l'oxyhémoglobine permet la charge dans les poumons et la décharge dans les tissus actifs.", sci(5, 2, 1),
          ["The curve is S-shaped (sigmoid) because of cooperative binding of O₂.", "At the high pO₂ of the lungs, haemoglobin is almost fully saturated (about 97 %).", "At the low pO₂ of respiring tissues, a small fall in pO₂ on the steep part releases a lot of O₂.", "High CO₂ in tissues shifts the curve right (Bohr effect), releasing even more O₂."],
          ["La courbe est sigmoïde à cause de la fixation coopérative de O₂.", "À la forte pO₂ des poumons, l'hémoglobine est presque saturée (environ 97 %).", "À la faible pO₂ des tissus actifs, une petite baisse de pO₂ sur la partie raide libère beaucoup de O₂.", "Le CO₂ élevé des tissus déplace la courbe à droite (effet Bohr) et libère encore plus de O₂."]),
      ]),
      B("GA.SVT.HOMEOSTASIS", "Question 4 – Kidney and blood glucose (20 marks)", "Question 4 – Rein et glycémie (20 points)",
        "In a healthy adult, the glomerular filtration rate is 125 cm³ per minute and urine is produced at 1 cm³ per minute.", "Chez un adulte en bonne santé, le débit de filtration glomérulaire est de 125 cm³ par minute et l'urine est produite à 1 cm³ par minute.", [
        n(4, 1, "(a) What percentage of the filtrate is reabsorbed?", "(a) Quel pourcentage du filtrat est réabsorbé ?", 99.2, ["Reabsorbed = 125 − 1 = 124 cm³/min.", "124 / 125 × 100 = 99.2 %."], ["Réabsorbé = 125 − 1 = 124 cm³/min.", "124 / 125 × 100 = 99,2 %."]),
        n(4, 1, "(b) Find the volume of filtrate formed in one day, in dm³.", "(b) Calcule le volume de filtrat formé en un jour, en dm³.", 180, ["125 × 60 × 24 = 180 000 cm³.", "= 180 dm³."], ["125 × 60 × 24 = 180 000 cm³.", "= 180 dm³."]),
        mc(4, 1, "(c) A person who makes no ADH will produce", "(c) Une personne qui ne produit pas d'ADH produira", [w("large volumes of dilute urine", "de grands volumes d'urine diluée"), w("small volumes of concentrated urine", "de petits volumes d'urine concentrée"), w("urine containing glucose", "une urine contenant du glucose"), w("no urine", "pas d'urine")], 0,
          ["Without ADH the collecting ducts stay impermeable to water (diabetes insipidus)."], ["Sans ADH, les tubes collecteurs restent imperméables à l'eau (diabète insipide)."]),
        es(2, "(d) Describe how negative feedback keeps blood glucose close to its set point after a meal and during fasting.", "(d) Décris comment un rétrocontrôle négatif maintient la glycémie près de sa valeur de consigne après un repas et pendant un jeûne.", sci(5, 2, 1),
          ["After a meal, β cells of the islets of Langerhans detect high glucose and secrete insulin.", "Insulin makes cells take up glucose and the liver and muscles store it as glycogen; glucose falls.", "During fasting, α cells secrete glucagon, which makes the liver break down glycogen (and make glucose); glucose rises.", "Each response reverses the change that triggered it: this is negative feedback."],
          ["Après un repas, les cellules β des îlots de Langerhans détectent l'hyperglycémie et sécrètent l'insuline.", "L'insuline fait absorber le glucose par les cellules et le stocker en glycogène dans le foie et les muscles ; la glycémie baisse.", "Pendant le jeûne, les cellules α sécrètent le glucagon, qui fait dégrader le glycogène hépatique (et produire du glucose) ; la glycémie monte.", "Chaque réponse corrige l'écart qui l'a déclenchée : c'est un rétrocontrôle négatif."]),
      ]),
      B("GA.SVT.GENETICS", "Question 5 – Linkage and populations (20 marks)", "Question 5 – Liaison génétique et populations (20 points)",
        "In maize, purple grain (P) is dominant over yellow (p) and smooth (S) over wrinkled (s). A test cross PpSs × ppss gives 160 grains: 70 purple smooth, 10 purple wrinkled, 12 yellow smooth, 68 yellow wrinkled.",
        "Chez le maïs, le grain pourpre (P) domine le jaune (p) et le lisse (S) domine le ridé (s). Un croisement-test PpSs × ppss donne 160 grains : 70 pourpres lisses, 10 pourpres ridés, 12 jaunes lisses, 68 jaunes ridés.", [
        mc(4, 2, "(a) What do these results show?", "(a) Que montrent ces résultats ?", [w("The genes are linked", "Les gènes sont liés"), w("The genes assort independently", "Les gènes sont indépendants"), w("P is codominant with p", "P et p sont codominants"), w("The cross was not a test cross", "Ce n'était pas un croisement-test")], 0,
          ["Independent genes would give about 40 of each class; the parental classes dominate, so the genes are linked."], ["Des gènes indépendants donneraient environ 40 de chaque classe ; les classes parentales dominent : les gènes sont liés."]),
        n(4, 2, "(b) Find the recombination frequency, in %.", "(b) Calcule la fréquence de recombinaison, en %.", 13.75, ["Recombinants = 10 + 12 = 22.", "22 / 160 × 100 = 13.75 %."], ["Recombinés = 10 + 12 = 22.", "22 / 160 × 100 = 13,75 %."]),
        n(4, 2, "(c) In a population in Hardy-Weinberg equilibrium, 9 % of individuals show a recessive trait. Find the frequency of heterozygotes.", "(c) Dans une population à l'équilibre de Hardy-Weinberg, 9 % des individus présentent un caractère récessif. Calcule la fréquence des hétérozygotes.", 0.42, ["q² = 0.09, so q = 0.3 and p = 0.7.", "2pq = 2 × 0.7 × 0.3 = 0.42."], ["q² = 0,09, donc q = 0,3 et p = 0,7.", "2pq = 2 × 0,7 × 0,3 = 0,42."]),
        es(2, "(d) Explain how crossing over occurs and why it matters for variation.", "(d) Explique comment se produit le crossing-over et pourquoi il compte pour la variation.", sci(5, 2, 1),
          ["In prophase I of meiosis, homologous chromosomes pair up (bivalents).", "Non-sister chromatids break at chiasmata and exchange equivalent segments.", "New combinations of alleles of linked genes appear on the chromatids.", "Gametes become genetically different, increasing variation on which natural selection acts."],
          ["En prophase I de méiose, les chromosomes homologues s'apparient (bivalents).", "Des chromatides non sœurs se cassent aux chiasmas et échangent des segments équivalents.", "De nouvelles combinaisons d'allèles de gènes liés apparaissent sur les chromatides.", "Les gamètes deviennent génétiquement différents : la variation, sur laquelle agit la sélection naturelle, augmente."]),
      ]),
    ])],
  }),
];

// ─── Séquences : Form 5 Mathematics (S1 à S6) ──────────────────────────────────────────────────────────────────
const f5 = (k: number, themeEn: string, themeFr: string, parts: PaperPart[]): PaperSeed => paper({
  id: `seq-form_5-math-s${k}`, exam: "FORM_5", subject: "MATH", kind: "SEQUENCE", sequence: k, durationMin: 120,
  titleEn: `Form 5 – Mathematics, Sequence ${k} test: ${themeEn}`, titleFr: `Form 5 – Mathématiques, devoir de la séquence ${k} : ${themeFr}`, parts,
});

const SEQ_F5: PaperSeed[] = [
  f5(1, "numbers, indices, logarithms and bases", "nombres, puissances, logarithmes et bases", [
    secA(8, [
      B("GO.MATH.NUMBERS", "Numbers and indices (4 marks)", "Nombres et puissances (4 points)", "", "", [
        m(1, "Simplify 2³ × 2⁵ ÷ 2⁴.", "Simplifie 2³ × 2⁵ ÷ 2⁴.", ["16", "8", "32", "2"], 0, "2^(3 + 5 − 4) = 2⁴ = 16.", "2^(3 + 5 − 4) = 2⁴ = 16."),
        m(1, "Evaluate 27^(1/3).", "Calcule 27^(1/3).", ["3", "9", "1/3", "81"], 0, "The cube root of 27 is 3.", "La racine cubique de 27 est 3."),
        m(1, "Write 36 000 in standard form.", "Écris 36 000 en notation scientifique.", ["3.6 × 10⁴", "36 × 10³", "3.6 × 10³", "0.36 × 10⁵"], 0, "3.6 × 10 000 = 3.6 × 10⁴.", "3,6 × 10 000 = 3,6 × 10⁴."),
        m(1, "Find the HCF of 24 and 36.", "Calcule le PGCD de 24 et 36.", ["12", "6", "72", "4"], 0, "24 = 2³ × 3, 36 = 2² × 3²: HCF = 2² × 3 = 12.", "24 = 2³ × 3, 36 = 2² × 3² : PGCD = 2² × 3 = 12."),
      ]),
      B("PG.MATH.LOGS", "Logarithms (2 marks)", "Logarithmes (2 points)", "", "", [
        m(1, "Evaluate log 100.", "Calcule log 100.", ["2", "10", "1", "100"], 0, "10² = 100.", "10² = 100."),
        m(1, "Evaluate log₃ 81.", "Calcule log₃ 81.", ["4", "3", "27", "9"], 0, "3⁴ = 81.", "3⁴ = 81."),
      ]),
      B("PG.MATH.BASES", "Number bases (2 marks)", "Bases de numération (2 points)", "", "", [
        m(1, "Convert 1101₂ to base ten.", "Convertis 1101₂ en base dix.", ["13", "11", "26", "1 101"], 0, "8 + 4 + 1 = 13.", "8 + 4 + 1 = 13."),
        m(1, "Write 25 (base ten) in base five.", "Écris 25 (base dix) en base cinq.", ["100₅", "50₅", "25₅", "55₅"], 0, "25 = 1 × 5².", "25 = 1 × 5²."),
      ]),
    ]),
    secB(32, [
      B("GO.MATH.NUMBERS", "Question 1 – Numbers (16 marks)", "Question 1 – Nombres (16 points)",
        "Three school bells ring every 15, 20 and 24 minutes. They first ring together at 8:00 a.m.", "Trois cloches d'un établissement sonnent toutes les 15, 20 et 24 minutes. Elles sonnent ensemble pour la première fois à 8 h.", [
        n(4, 1, "(a) Evaluate (3.2 × 10⁵) ÷ (8 × 10²).", "(a) Calcule (3,2 × 10⁵) ÷ (8 × 10²).", 400, ["3.2 / 8 = 0.4 and 10⁵ / 10² = 10³.", "0.4 × 10³ = 400."], ["3,2 / 8 = 0,4 et 10⁵ / 10² = 10³.", "0,4 × 10³ = 400."]),
        n(4, 2, "(b) Find the LCM of 15, 20 and 24.", "(b) Calcule le PPCM de 15, 20 et 24.", 120, ["15 = 3 × 5, 20 = 2² × 5, 24 = 2³ × 3.", "LCM = 2³ × 3 × 5 = 120."], ["15 = 3 × 5, 20 = 2² × 5, 24 = 2³ × 3.", "PPCM = 2³ × 3 × 5 = 120."]),
        n(4, 1, "(c) It is given that the bells ring together every 120 minutes. At what hour (a.m.) do they next ring together? Give the hour only.", "(c) On admet que les cloches sonnent ensemble toutes les 120 minutes. À quelle heure sonnent-elles de nouveau ensemble ? Donne seulement l'heure.", 10, ["120 min = 2 h.", "8 a.m. + 2 h = 10 a.m."], ["120 min = 2 h.", "8 h + 2 h = 10 h."]),
        n(4, 1, "(d) Evaluate √12 × √3.", "(d) Calcule √12 × √3.", 6, ["√12 × √3 = √36.", "= 6."], ["√12 × √3 = √36.", "= 6."]),
      ]),
      B("PG.MATH.LOGS", "Question 2 – Logarithms and indices (16 marks)", "Question 2 – Logarithmes et puissances (16 points)", "", "", [
        n(4, 1, "(a) Given log 2 = 0.3010, find log 8.", "(a) On donne log 2 = 0,3010. Calcule log 8.", 0.903, ["log 8 = 3 log 2.", "= 0.9030."], ["log 8 = 3 log 2.", "= 0,9030."]),
        n(4, 2, "(b) Solve log x + log 4 = log 20.", "(b) Résous log x + log 4 = log 20.", 5, ["log 4x = log 20, so 4x = 20.", "x = 5."], ["log 4x = log 20, donc 4x = 20.", "x = 5."]),
        n(4, 2, "(c) Solve 2^(x + 1) = 32.", "(c) Résous 2^(x + 1) = 32.", 4, ["32 = 2⁵, so x + 1 = 5.", "x = 4."], ["32 = 2⁵, donc x + 1 = 5.", "x = 4."]),
        n(4, 1, "(d) Evaluate log₂ 64.", "(d) Calcule log₂ 64.", 6, ["2⁶ = 64, so log₂ 64 = 6."], ["2⁶ = 64, donc log₂ 64 = 6."]),
      ]),
    ]),
  ]),
  f5(2, "sets, equations and variation", "ensembles, équations et variation", [
    secA(8, [
      B("GO.MATH.SETS", "Sets (3 marks)", "Ensembles (3 points)", "", "", [
        m(1, "A = {1, 2, 3, 4} and B = {3, 4, 5}. Find A ∩ B.", "A = {1, 2, 3, 4} et B = {3, 4, 5}. Donne A ∩ B.", ["{3, 4}", "{1, 2, 3, 4, 5}", "{1, 2}", "{5}"], 0, "Elements common to A and B.", "Éléments communs à A et B."),
        m(1, "n(A) = 12, n(B) = 9 and n(A ∩ B) = 4. Find n(A ∪ B).", "n(A) = 12, n(B) = 9 et n(A ∩ B) = 4. Calcule n(A ∪ B).", ["17", "21", "25", "13"], 0, "12 + 9 − 4 = 17.", "12 + 9 − 4 = 17."),
        m(1, "U = {1, 2, …, 8} and A = {2, 4, 6, 8}. Find A′.", "U = {1, 2, …, 8} et A = {2, 4, 6, 8}. Donne A′.", ["{1, 3, 5, 7}", "{2, 4, 6, 8}", "{1, 2, 3, 4}", "∅"], 0, "Elements of U not in A.", "Éléments de U qui ne sont pas dans A."),
      ]),
      B("GO.MATH.ALGEBRA", "Algebra (3 marks)", "Algèbre (3 points)", "", "", [
        m(1, "Expand (x + 3)(x − 2).", "Développe (x + 3)(x − 2).", ["x² + x − 6", "x² − x − 6", "x² + 5x − 6", "x² − 6"], 0, "x² − 2x + 3x − 6 = x² + x − 6.", "x² − 2x + 3x − 6 = x² + x − 6."),
        m(1, "Solve 5x + 2 = 17.", "Résous 5x + 2 = 17.", ["x = 3", "x = 3.8", "x = 15", "x = 5"], 0, "5x = 15, x = 3.", "5x = 15, x = 3."),
        m(1, "Find the sum of the roots of x² − 7x + 10 = 0.", "Calcule la somme des racines de x² − 7x + 10 = 0.", ["7", "10", "−7", "3"], 0, "Roots 2 and 5; sum 7.", "Racines 2 et 5 ; somme 7."),
      ]),
      B("PG.MATH.VARIATION", "Variation (2 marks)", "Variation (2 points)", "", "", [
        m(1, "y varies directly as x and y = 12 when x = 4. Find y when x = 7.", "y est proportionnel à x et y = 12 quand x = 4. Calcule y quand x = 7.", ["21", "28", "19", "15"], 0, "k = 3, y = 3 × 7 = 21.", "k = 3, y = 3 × 7 = 21."),
        m(1, "y varies inversely as x² and y = 9 when x = 2. Find y when x = 3.", "y varie en raison inverse de x² et y = 9 quand x = 2. Calcule y quand x = 3.", ["4", "6", "12", "2.25"], 0, "k = 9 × 4 = 36, y = 36 / 9 = 4.", "k = 9 × 4 = 36, y = 36 / 9 = 4."),
      ]),
    ]),
    secB(32, [
      B("GO.MATH.SETS", "Question 1 – Sets (16 marks)", "Question 1 – Ensembles (16 points)",
        "In a Form 5 class of 50 students in Buea, 28 take Biology, 25 take Chemistry and 6 take neither.", "Dans une classe de Form 5 de 50 élèves à Buea, 28 suivent la biologie, 25 la chimie et 6 aucune des deux.", [
        n(4, 1, "(a) How many take at least one of the two subjects?", "(a) Combien suivent au moins une des deux matières ?", 44, ["50 − 6 = 44."], ["50 − 6 = 44."]),
        n(4, 2, "(b) It is given that 44 take at least one. How many take both?", "(b) On admet que 44 en suivent au moins une. Combien suivent les deux ?", 9, ["n(B ∩ C) = 28 + 25 − 44.", "= 9."], ["n(B ∩ C) = 28 + 25 − 44.", "= 9."]),
        n(4, 1, "(c) It is given that 9 take both. How many take Biology only?", "(c) On admet que 9 suivent les deux. Combien suivent seulement la biologie ?", 19, ["28 − 9 = 19."], ["28 − 9 = 19."]),
        n(4, 2, "(d) It is given that 19 take Biology only and 16 Chemistry only. A student is chosen at random: find the probability that he takes exactly one of the subjects.", "(d) On admet que 19 suivent seulement la biologie et 16 seulement la chimie. On choisit un élève au hasard : calcule la probabilité qu'il suive exactement une des matières.", 0.7, ["Exactly one: 19 + 16 = 35.", "P = 35 / 50 = 0.7."], ["Exactement une : 19 + 16 = 35.", "P = 35 / 50 = 0,7."]),
      ]),
      B("GO.MATH.ALGEBRA", "Question 2 – Equations (16 marks)", "Question 2 – Équations (16 points)",
        "For a bus journey, 3 adults and 2 children pay 1 300 FCFA; 2 adults and 3 children pay 1 200 FCFA.", "Pour un trajet en bus, 3 adultes et 2 enfants paient 1 300 FCFA ; 2 adultes et 3 enfants paient 1 200 FCFA.", [
        n(6, 2, "(a) Form two equations and find the adult fare, in FCFA.", "(a) Écris deux équations et calcule le prix adulte, en FCFA.", 300, ["3a + 2c = 1 300 and 2a + 3c = 1 200.", "Adding: 5a + 5c = 2 500, so a + c = 500; subtracting: a − c = 100.", "a = 300 FCFA."], ["3a + 2e = 1 300 et 2a + 3e = 1 200.", "En additionnant : 5a + 5e = 2 500, donc a + e = 500 ; en soustrayant : a − e = 100.", "a = 300 FCFA."]),
        n(4, 1, "(b) It is given that the adult fare is 300 FCFA. Find the child fare, in FCFA.", "(b) On admet que le prix adulte est 300 FCFA. Calcule le prix enfant, en FCFA.", 200, ["a + c = 500.", "c = 200 FCFA."], ["a + e = 500.", "e = 200 FCFA."]),
        n(3, 1, "(c) With adult fare 300 FCFA and child fare 200 FCFA, how much does a family of 2 adults and 4 children pay?", "(c) Avec 300 FCFA par adulte et 200 FCFA par enfant, combien paie une famille de 2 adultes et 4 enfants ?", 1400, ["2 × 300 + 4 × 200 = 600 + 800 = 1 400 FCFA."], ["2 × 300 + 4 × 200 = 600 + 800 = 1 400 FCFA."]),
        n(3, 2, "(d) Solve x² − 3x − 10 = 0 and give the positive root.", "(d) Résous x² − 3x − 10 = 0 et donne la racine positive.", 5, ["(x − 5)(x + 2) = 0.", "Positive root: 5."], ["(x − 5)(x + 2) = 0.", "Racine positive : 5."]),
      ]),
    ]),
  ]),
  f5(3, "percentages, matrices and vectors", "pourcentages, matrices et vecteurs", [
    secA(8, [
      B("GO.MATH.PERCENT", "Percentages (4 marks)", "Pourcentages (4 points)", "", "", [
        m(1, "Find 15 % of 8 000 FCFA.", "Calcule 15 % de 8 000 FCFA.", ["1 200 FCFA", "120 FCFA", "800 FCFA", "1 500 FCFA"], 0, "0.15 × 8 000 = 1 200.", "0,15 × 8 000 = 1 200."),
        m(1, "A price rises from 2 500 FCFA to 3 000 FCFA. Find the percentage increase.", "Un prix passe de 2 500 FCFA à 3 000 FCFA. Calcule le pourcentage d'augmentation.", ["20 %", "16.7 %", "50 %", "25 %"], 0, "500 / 2 500 × 100 = 20 %.", "500 / 2 500 × 100 = 20 %."),
        m(1, "Find the simple interest on 50 000 FCFA at 8 % per annum for 2 years.", "Calcule l'intérêt simple de 50 000 FCFA à 8 % par an pendant 2 ans.", ["8 000 FCFA", "4 000 FCFA", "58 000 FCFA", "16 000 FCFA"], 0, "50 000 × 0.08 × 2 = 8 000.", "50 000 × 0,08 × 2 = 8 000."),
        m(1, "Goods cost 40 000 FCFA and are sold at a loss of 10 %. Find the selling price.", "Une marchandise coûte 40 000 FCFA et est vendue à perte de 10 %. Calcule le prix de vente.", ["36 000 FCFA", "44 000 FCFA", "4 000 FCFA", "39 000 FCFA"], 0, "40 000 × 0.9 = 36 000.", "40 000 × 0,9 = 36 000."),
      ]),
      B("GO.MATH.MATRIX_VECT", "Matrices and vectors (4 marks)", "Matrices et vecteurs (4 points)", "", "", [
        m(1, "Find 2 × (1 3 / 0 2).", "Calcule 2 × (1 3 / 0 2).", ["(2 6 / 0 4)", "(3 5 / 2 4)", "(2 3 / 0 2)", "(1 6 / 0 4)"], 0, "Multiply every entry by 2.", "On multiplie chaque coefficient par 2."),
        m(1, "Find the determinant of (5 2 / 3 1).", "Calcule le déterminant de (5 2 / 3 1).", ["−1", "11", "1", "−11"], 0, "5 × 1 − 2 × 3 = −1.", "5 × 1 − 2 × 3 = −1."),
        m(1, "A(1, 2) and B(4, 6). Find the vector AB.", "A(1, 2) et B(4, 6). Donne le vecteur AB.", ["(3, 4)", "(5, 8)", "(−3, −4)", "(4, 3)"], 0, "B − A = (4 − 1, 6 − 2).", "B − A = (4 − 1, 6 − 2)."),
        m(1, "The translation by (2, −3) maps (1, 1) to", "La translation de vecteur (2, −3) transforme (1, 1) en", ["(3, −2)", "(−1, 4)", "(2, −3)", "(3, 4)"], 0, "(1 + 2, 1 − 3) = (3, −2).", "(1 + 2, 1 − 3) = (3, −2)."),
      ]),
    ]),
    secB(32, [
      B("GO.MATH.PERCENT", "Question 1 – VAT and discount (16 marks)", "Question 1 – TVA et remise (16 points)",
        "A refrigerator is priced at 250 000 FCFA before VAT. The VAT rate is 19.25 %.", "Un réfrigérateur est affiché 250 000 FCFA hors TVA. Le taux de TVA est de 19,25 %.", [
        n(4, 1, "(a) Find the VAT, in FCFA.", "(a) Calcule la TVA, en FCFA.", 48125, ["250 000 × 0.1925 = 48 125 FCFA."], ["250 000 × 0,1925 = 48 125 FCFA."]),
        n(4, 1, "(b) It is given that the VAT is 48 125 FCFA. Find the price including VAT, in FCFA.", "(b) On admet que la TVA vaut 48 125 FCFA. Calcule le prix TTC, en FCFA.", 298125, ["250 000 + 48 125 = 298 125 FCFA."], ["250 000 + 48 125 = 298 125 FCFA."]),
        n(4, 1, "(c) The shop gives a 10 % discount on the price before VAT. Find the discounted price before VAT, in FCFA.", "(c) Le magasin accorde une remise de 10 % sur le prix hors TVA. Calcule le prix remisé hors TVA, en FCFA.", 225000, ["250 000 × 0.9 = 225 000 FCFA."], ["250 000 × 0,9 = 225 000 FCFA."]),
        n(4, 2, "(d) It is given that the discounted price before VAT is 225 000 FCFA. Find the VAT on it, in FCFA.", "(d) On admet que le prix remisé hors TVA est 225 000 FCFA. Calcule la TVA correspondante, en FCFA.", 43312.5, ["225 000 × 0.1925.", "= 43 312.5 FCFA."], ["225 000 × 0,1925.", "= 43 312,5 FCFA."]),
      ]),
      B("GO.MATH.MATRIX_VECT", "Question 2 – Enlargement (16 marks)", "Question 2 – Agrandissement (16 points)",
        "Triangle ABC has vertices A(1, 1), B(3, 1) and C(1, 2). It is transformed by the matrix M = (2 0 / 0 2). Triangle ABC is drawn in the figure below.", "Le triangle ABC a pour sommets A(1, 1), B(3, 1) et C(1, 2). Il est transformé par la matrice M = (2 0 / 0 2). Le triangle ABC est tracé sur la figure ci-dessous.", [
        n(4, 1, "(a) Find the x-coordinate of B′, the image of B.", "(a) Donne l'abscisse de B′, image de B.", 6, ["M(3, 1) = (6, 2).", "x = 6."], ["M(3, 1) = (6, 2).", "x = 6."]),
        n(4, 1, "(b) Find det M.", "(b) Calcule dét M.", 4, ["2 × 2 − 0 × 0 = 4."], ["2 × 2 − 0 × 0 = 4."]),
        n(4, 1, "(c) Find the area of triangle ABC.", "(c) Calcule l'aire du triangle ABC.", 1, ["Base AB = 2, height AC = 1 (right angle at A).", "Area = ½ × 2 × 1 = 1."], ["Base AB = 2, hauteur AC = 1 (angle droit en A).", "Aire = ½ × 2 × 1 = 1."]),
        n(4, 2, "(d) It is given that area ABC = 1 and det M = 4. Find the area of the image triangle.", "(d) On admet que l'aire de ABC vaut 1 et dét M = 4. Calcule l'aire du triangle image.", 4, ["Areas are multiplied by det M.", "1 × 4 = 4."], ["Les aires sont multipliées par dét M.", "1 × 4 = 4."]),
      ], H_ENLARGE),
    ]),
  ]),
  f5(4, "geometry, trigonometry and bearings", "géométrie, trigonométrie et relèvements", [
    secA(8, [
      B("GO.MATH.GEOM_TRIG", "Geometry and trigonometry (8 marks)", "Géométrie et trigonométrie (8 points)", "", "", [
        m(1, "Give the exact value of sin 30°.", "Donne la valeur exacte de sin 30°.", ["0.5", "√3/2", "1", "√2/2"], 0, "sin 30° = ½.", "sin 30° = ½."),
        m(1, "Give the value of tan 45°.", "Donne la valeur de tan 45°.", ["1", "0", "√3", "0.5"], 0, "Opposite = adjacent in a right isosceles triangle.", "Côté opposé = côté adjacent dans un triangle rectangle isocèle."),
        m(1, "Find the sum of the interior angles of a pentagon.", "Calcule la somme des angles intérieurs d'un pentagone.", ["540°", "360°", "720°", "108°"], 0, "(5 − 2) × 180° = 540°.", "(5 − 2) × 180° = 540°."),
        m(1, "An angle at the circumference is 35°. Find the angle at the centre on the same arc.", "Un angle inscrit mesure 35°. Calcule l'angle au centre qui intercepte le même arc.", ["70°", "35°", "17.5°", "145°"], 0, "Angle at centre = 2 × angle at circumference.", "Angle au centre = 2 × angle inscrit."),
        m(1, "What is the angle in a semicircle?", "Combien mesure un angle inscrit dans un demi-cercle ?", ["90°", "180°", "45°", "60°"], 0, "Thales: the angle subtended by a diameter is a right angle.", "Thalès : l'angle qui intercepte un diamètre est droit."),
        m(1, "Find each exterior angle of a regular octagon.", "Calcule chaque angle extérieur d'un octogone régulier.", ["45°", "135°", "40°", "60°"], 0, "360° / 8 = 45°.", "360° / 8 = 45°."),
        m(1, "What is the three-figure bearing of south-west?", "Quel est le relèvement (trois chiffres) du sud-ouest ?", ["225°", "135°", "315°", "045°"], 0, "180° + 45° = 225°.", "180° + 45° = 225°."),
        m(1, "The shorter sides of a right-angled triangle are 8 cm and 15 cm. Find the hypotenuse.", "Les côtés de l'angle droit d'un triangle rectangle mesurent 8 cm et 15 cm. Calcule l'hypoténuse.", ["17 cm", "23 cm", "13 cm", "√161 cm"], 0, "√(64 + 225) = √289 = 17.", "√(64 + 225) = √289 = 17."),
      ]),
    ]),
    secB(32, [
      B("GO.MATH.GEOM_TRIG", "Question 1 – Cosine rule and area (16 marks)", "Question 1 – Loi des cosinus et aire (16 points)",
        "In triangle ABC, AB = 8 cm, AC = 6 cm and angle BAC = 60°. The figure below shows the triangle.", "Dans le triangle ABC, AB = 8 cm, AC = 6 cm et l'angle BAC = 60°. La figure ci-dessous représente le triangle.", [
        mc(5, 1, "(a) Which formula gives BC?", "(a) Quelle formule donne BC ?", ["BC² = AB² + AC² − 2·AB·AC·cos A", "BC² = AB² + AC²", "BC = AB·sin A", "BC² = AB² − AC²"], 0, ["Two sides and the included angle: cosine rule."], ["Deux côtés et l'angle compris : loi des cosinus (Al-Kashi)."]),
        n(6, 2, "(b) Find BC, in cm to 2 decimal places.", "(b) Calcule BC, en cm au centième.", 7.21, ["BC² = 64 + 36 − 2 × 8 × 6 × 0.5 = 52.", "BC = √52 ≈ 7.21 cm."], ["BC² = 64 + 36 − 2 × 8 × 6 × 0,5 = 52.", "BC = √52 ≈ 7,21 cm."], 0.002),
        n(5, 2, "(c) Find the area of the triangle, in cm² to 2 decimal places.", "(c) Calcule l'aire du triangle, en cm² au centième.", 20.78, ["Area = ½ × AB × AC × sin A = ½ × 8 × 6 × sin 60°.", "= 24 × 0.866 ≈ 20.78 cm²."], ["Aire = ½ × AB × AC × sin A = ½ × 8 × 6 × sin 60°.", "= 24 × 0,866 ≈ 20,78 cm²."], 0.002),
      ], H_TRI),
      B("GO.MATH.GEOM_TRIG", "Question 2 – Angle of elevation (16 marks)", "Question 2 – Angle d'élévation (16 points)",
        "From a point P on level ground, 50 m from the foot of a telecom mast, the angle of elevation of the top is 32°. The figure below shows the situation (F: foot of the mast; T: its top).", "D'un point P d'un terrain plat, à 50 m du pied d'un pylône de télécommunications, l'angle d'élévation du sommet est de 32°. La figure ci-dessous représente la situation (F : pied du pylône ; T : son sommet).", [
        n(6, 2, "(a) Find the height of the mast, in m to 2 decimal places.", "(a) Calcule la hauteur du pylône, en m au centième.", 31.24, ["tan 32° = h / 50.", "h = 50 × tan 32° ≈ 31.24 m."], ["tan 32° = h / 50.", "h = 50 × tan 32° ≈ 31,24 m."], 0.002),
        n(6, 2, "(b) It is given that the height is 31.24 m. A girl walks 20 m from P towards the mast. Find the new angle of elevation, in degrees to 1 decimal place.", "(b) On admet que la hauteur vaut 31,24 m. Une fille avance de 20 m depuis P vers le pylône. Calcule le nouvel angle d'élévation, en degrés au dixième.", 46.2, ["New distance = 30 m; tan θ = 31.24 / 30 ≈ 1.041.", "θ ≈ 46.2°."], ["Nouvelle distance = 30 m ; tan θ = 31,24 / 30 ≈ 1,041.", "θ ≈ 46,2°."], 0.003),
        t(4, 1, "(c) True or false: the angle of elevation of the top increases as one walks towards the mast.", "(c) Vrai ou faux : l'angle d'élévation du sommet augmente quand on s'approche du pylône.", true, ["True: the same height over a shorter distance gives a larger tangent."], ["Vrai : la même hauteur sur une distance plus courte donne une tangente plus grande."]),
      ], H_MAST),
    ]),
  ]),
  f5(5, "mensuration", "mesures (aires et volumes)", [
    secA(8, [
      B("PG.MATH.MENSURATION_2D", "Plane figures (4 marks)", "Figures planes (4 points)", "", "", [
        m(1, "Find the perimeter of a rectangle 12 cm by 5 cm.", "Calcule le périmètre d'un rectangle de 12 cm sur 5 cm.", ["34 cm", "60 cm", "17 cm", "24 cm"], 0, "2 × (12 + 5) = 34 cm.", "2 × (12 + 5) = 34 cm."),
        m(1, "Find the area of a triangle with base 10 cm and height 6 cm.", "Calcule l'aire d'un triangle de base 10 cm et de hauteur 6 cm.", ["30 cm²", "60 cm²", "16 cm²", "15 cm²"], 0, "½ × 10 × 6 = 30 cm².", "½ × 10 × 6 = 30 cm²."),
        m(1, "Find the length of an arc of radius 7 cm and angle 90°. (π = 22/7)", "Calcule la longueur d'un arc de rayon 7 cm et d'angle 90°. (π = 22/7)", ["11 cm", "22 cm", "44 cm", "38.5 cm"], 0, "90/360 × 2 × 22/7 × 7 = 11 cm.", "90/360 × 2 × 22/7 × 7 = 11 cm."),
        m(1, "A trapezium has parallel sides 6 cm and 10 cm, 4 cm apart. Find its area.", "Un trapèze a des bases de 6 cm et 10 cm, distantes de 4 cm. Calcule son aire.", ["32 cm²", "64 cm²", "240 cm²", "20 cm²"], 0, "½ × (6 + 10) × 4 = 32 cm².", "½ × (6 + 10) × 4 = 32 cm²."),
      ]),
      B("PG.MATH.MENSURATION_3D", "Solids (4 marks)", "Solides (4 points)", "", "", [
        m(1, "Find the volume of a cube of side 3 cm.", "Calcule le volume d'un cube d'arête 3 cm.", ["27 cm³", "9 cm³", "54 cm³", "18 cm³"], 0, "3³ = 27 cm³.", "3³ = 27 cm³."),
        m(1, "Find the volume of a cone of radius 3 cm and height 7 cm. (π = 22/7)", "Calcule le volume d'un cône de rayon 3 cm et de hauteur 7 cm. (π = 22/7)", ["66 cm³", "198 cm³", "22 cm³", "132 cm³"], 0, "⅓ × 22/7 × 9 × 7 = 66 cm³.", "⅓ × 22/7 × 9 × 7 = 66 cm³."),
        m(1, "Find the surface area of a sphere of radius 7 cm. (π = 22/7)", "Calcule l'aire d'une sphère de rayon 7 cm. (π = 22/7)", ["616 cm²", "154 cm²", "1 437 cm²", "308 cm²"], 0, "4 × 22/7 × 49 = 616 cm².", "4 × 22/7 × 49 = 616 cm²."),
        m(1, "Find the volume of a cuboid 2 cm by 3 cm by 4 cm.", "Calcule le volume d'un pavé de 2 cm × 3 cm × 4 cm.", ["24 cm³", "9 cm³", "52 cm³", "12 cm³"], 0, "2 × 3 × 4 = 24 cm³.", "2 × 3 × 4 = 24 cm³."),
      ]),
    ]),
    secB(32, [
      B("PG.MATH.MENSURATION_2D", "Question 1 – A sector (16 marks)", "Question 1 – Un secteur (16 points)",
        "A fan-shaped decoration is a sector of a circle of radius 21 cm and angle 120°. Take π = 22/7. The figure below shows the sector.", "Une décoration en éventail est un secteur de disque de rayon 21 cm et d'angle 120°. Prends π = 22/7. La figure ci-dessous représente le secteur.", [
        n(5, 1, "(a) Find the arc length, in cm.", "(a) Calcule la longueur de l'arc, en cm.", 44, ["Arc = 120/360 × 2 × 22/7 × 21.", "= ⅓ × 132 = 44 cm."], ["Arc = 120/360 × 2 × 22/7 × 21.", "= ⅓ × 132 = 44 cm."]),
        n(5, 1, "(b) It is given that the arc is 44 cm. Find the perimeter of the sector, in cm.", "(b) On admet que l'arc mesure 44 cm. Calcule le périmètre du secteur, en cm.", 86, ["Perimeter = arc + 2 radii = 44 + 42.", "= 86 cm."], ["Périmètre = arc + 2 rayons = 44 + 42.", "= 86 cm."]),
        n(6, 2, "(c) Find the area of the sector, in cm².", "(c) Calcule l'aire du secteur, en cm².", 462, ["Area = 120/360 × 22/7 × 21².", "= ⅓ × 1 386 = 462 cm²."], ["Aire = 120/360 × 22/7 × 21².", "= ⅓ × 1 386 = 462 cm²."]),
      ], H_SECTOR),
      B("PG.MATH.MENSURATION_3D", "Question 2 – A tin of oil (16 marks)", "Question 2 – Une boîte d'huile (16 points)",
        "A cylindrical tin has radius 7 cm and height 10 cm. Take π = 22/7. The figure below shows the tin.", "Une boîte cylindrique a un rayon de 7 cm et une hauteur de 10 cm. Prends π = 22/7. La figure ci-dessous représente la boîte.", [
        n(5, 1, "(a) Find its volume, in cm³.", "(a) Calcule son volume, en cm³.", 1540, ["V = 22/7 × 49 × 10.", "= 1 540 cm³."], ["V = 22/7 × 49 × 10.", "= 1 540 cm³."]),
        n(5, 1, "(b) Find its curved surface area, in cm².", "(b) Calcule son aire latérale, en cm².", 440, ["A = 2πrh = 2 × 22/7 × 7 × 10.", "= 440 cm²."], ["A = 2πrh = 2 × 22/7 × 7 × 10.", "= 440 cm²."]),
        n(6, 2, "(c) The full tin (1 540 cm³) is emptied into a cuboid container with a base 20 cm by 11 cm. Find the depth of liquid, in cm.", "(c) La boîte pleine (1 540 cm³) est vidée dans un récipient en forme de pavé de base 20 cm sur 11 cm. Calcule la hauteur de liquide, en cm.", 7, ["Base area = 20 × 11 = 220 cm².", "Depth = 1 540 / 220 = 7 cm."], ["Aire de base = 20 × 11 = 220 cm².", "Hauteur = 1 540 / 220 = 7 cm."]),
      ], H_TIN),
    ]),
  ]),
  f5(6, "statistics and probability", "statistiques et probabilités", [
    secA(8, [
      B("GO.MATH.STATS_PROB", "Statistics and probability (8 marks)", "Statistiques et probabilités (8 points)", "", "", [
        m(1, "Find the mode of 2, 3, 3, 5, 7, 3, 9.", "Donne le mode de 2, 3, 3, 5, 7, 3, 9.", ["3", "5", "4.6", "9"], 0, "3 appears most often.", "3 apparaît le plus souvent."),
        m(1, "Find the range of 4, 9, 1, 12.", "Calcule l'étendue de 4, 9, 1, 12.", ["11", "12", "8", "6.5"], 0, "12 − 1 = 11.", "12 − 1 = 11."),
        m(1, "A fair die is thrown. Find P(even number).", "On lance un dé équilibré. Calcule P(nombre pair).", ["1/2", "1/3", "1/6", "2/3"], 0, "3 even faces out of 6.", "3 faces paires sur 6."),
        m(1, "P(rain tomorrow) = 0.3. Find P(no rain).", "P(pluie demain) = 0,3. Calcule P(pas de pluie).", ["0.7", "0.3", "1.3", "0"], 0, "1 − 0.3 = 0.7.", "1 − 0,3 = 0,7."),
        m(1, "Two fair coins are tossed. Find P(two heads).", "On lance deux pièces équilibrées. Calcule P(deux faces).", ["1/4", "1/2", "1/3", "3/4"], 0, "½ × ½ = ¼.", "½ × ½ = ¼."),
        m(1, "In a pie chart of 120 farmers, 30 grow cocoa. Find the sector angle for cocoa.", "Dans un diagramme circulaire de 120 agriculteurs, 30 cultivent le cacao. Calcule l'angle du secteur cacao.", ["90°", "30°", "120°", "45°"], 0, "30 / 120 × 360° = 90°.", "30 / 120 × 360° = 90°."),
        m(1, "The mean of 5 numbers is 8. Find their sum.", "La moyenne de 5 nombres est 8. Calcule leur somme.", ["40", "13", "1.6", "45"], 0, "Sum = 5 × 8 = 40.", "Somme = 5 × 8 = 40."),
        m(1, "A cumulative frequency curve is used mainly to estimate the", "Une courbe des effectifs cumulés sert surtout à estimer", [w("median", "la médiane"), w("mode", "le mode"), w("mean", "la moyenne"), w("range only", "seulement l'étendue")], 0, "Read the value at half the total frequency.", "On lit la valeur à la moitié de l'effectif total."),
      ]),
    ]),
    secB(32, [
      B("GO.MATH.STATS_PROB", "Question 1 – Grouped data (16 marks)", "Question 1 – Données groupées (16 points)",
        "Masses (kg) of 50 bags of cocoa at a cooperative: 40–49: 5 bags; 50–59: 12; 60–69: 20; 70–79: 10; 80–89: 3.", "Masses (kg) de 50 sacs de cacao d'une coopérative : 40–49 : 5 sacs ; 50–59 : 12 ; 60–69 : 20 ; 70–79 : 10 ; 80–89 : 3.", [
        n(6, 2, "(a) Using class mid-points (44.5, 54.5, …), estimate the mean mass, in kg.", "(a) Avec les centres de classes (44,5 ; 54,5 ; …), estime la masse moyenne, en kg.", 63.3, ["Σfx = 222.5 + 654 + 1 290 + 745 + 253.5 = 3 165.", "Mean = 3 165 / 50 = 63.3 kg."], ["Σfx = 222,5 + 654 + 1 290 + 745 + 253,5 = 3 165.", "Moyenne = 3 165 / 50 = 63,3 kg."], 0.001),
        mc(4, 1, "(b) State the modal class.", "(b) Donne la classe modale.", ["60–69", "50–59", "70–79", "40–49"], 0, ["Highest frequency (20)."], ["Plus grand effectif (20)."]),
        n(6, 1, "(c) A bag is chosen at random. Find the probability that its mass is at least 70 kg.", "(c) On choisit un sac au hasard. Calcule la probabilité que sa masse soit d'au moins 70 kg.", 0.26, ["Bags of 70 kg or more: 10 + 3 = 13.", "P = 13 / 50 = 0.26."], ["Sacs de 70 kg ou plus : 10 + 3 = 13.", "P = 13 / 50 = 0,26."]),
      ]),
      B("GO.MATH.STATS_PROB", "Question 2 – Two dice (16 marks)", "Question 2 – Deux dés (16 points)",
        "Two fair six-sided dice are thrown together and the scores are noted.", "On lance ensemble deux dés équilibrés à six faces et on note les résultats.", [
        n(4, 1, "(a) How many of the 36 outcomes give a sum of 7?", "(a) Combien des 36 issues donnent une somme de 7 ?", 6, ["(1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 outcomes."], ["(1,6), (2,5), (3,4), (4,3), (5,2), (6,1) : 6 issues."]),
        n(4, 1, "(b) It is given that 6 outcomes give a sum of 7. Find P(sum = 7) to 3 decimal places.", "(b) On admet que 6 issues donnent une somme de 7. Calcule P(somme = 7) au millième.", 0.167, ["P = 6 / 36 = 1/6 ≈ 0.167."], ["P = 6 / 36 = 1/6 ≈ 0,167."], 0.005),
        n(4, 2, "(c) Find the probability that both scores are even.", "(c) Calcule la probabilité que les deux résultats soient pairs.", 0.25, ["P = 3/6 × 3/6 = 9/36.", "= 0.25."], ["P = 3/6 × 3/6 = 9/36.", "= 0,25."]),
        t(4, 1, "(d) True or false: a sum of 2 and a sum of 12 are equally likely.", "(d) Vrai ou faux : une somme de 2 et une somme de 12 sont également probables.", true, ["True: each has one outcome, (1,1) and (6,6), so 1/36 each."], ["Vrai : chacune a une seule issue, (1,1) et (6,6), soit 1/36."]),
      ]),
    ]),
  ]),
];

// ─── Séquences : Lower Sixth Mathematics (S1 à S3) ─────────────────────────────────────────────────────────────
const l6 = (k: number, themeEn: string, themeFr: string, parts: PaperPart[]): PaperSeed => paper({
  id: `seq-lower_6-math-s${k}`, exam: "LOWER_6", subject: "MATH", kind: "SEQUENCE", sequence: k, durationMin: 120,
  titleEn: `Lower Sixth – Mathematics, Sequence ${k} test: ${themeEn}`, titleFr: `Lower Sixth – Mathématiques, devoir de la séquence ${k} : ${themeFr}`, parts,
});

const SEQ_L6: PaperSeed[] = [
  l6(1, "logic, functions and differentiation", "logique, fonctions et dérivation", [
    secA(8, [
      B("PG.AMATH.LOGIC_SETS", "Logic, sets and relations (4 marks)", "Logique, ensembles et relations (4 points)", "", "", [
        m(1, "What is the contrapositive of p ⇒ q?", "Quelle est la contraposée de p ⇒ q ?", ["¬q ⇒ ¬p", "q ⇒ p", "¬p ⇒ ¬q", "p ∧ ¬q"], 0, "The contrapositive reverses and negates both parts.", "La contraposée inverse et nie les deux propositions."),
        m(1, "p is true and q is false. What is the truth value of p ⇒ q?", "p est vraie et q est fausse. Quelle est la valeur de vérité de p ⇒ q ?", [w("false", "faux"), w("true", "vrai"), w("undefined", "indéfinie"), w("depends on r", "dépend de r")], 0, "True premise, false conclusion: false.", "Hypothèse vraie, conclusion fausse : faux."),
        m(1, "On ℤ, x R y if and only if x + y is even. R is", "Sur ℤ, x R y si et seulement si x + y est pair. R est", [w("an equivalence relation", "une relation d'équivalence"), w("an order relation", "une relation d'ordre"), w("not reflexive", "non réflexive"), w("not symmetric", "non symétrique")], 0, "x + y even means x and y have the same parity: reflexive, symmetric, transitive.", "x + y pair signifie même parité : réflexive, symétrique, transitive."),
        m(1, "A = {1, 2} and B = {a, b, c}. Find n(A × B).", "A = {1, 2} et B = {a, b, c}. Calcule n(A × B).", ["6", "5", "8", "9"], 0, "2 × 3 = 6 ordered pairs.", "2 × 3 = 6 couples."),
      ]),
      B("PG.AMATH.DIFF", "Differentiation (4 marks)", "Dérivation (4 points)", "", "", [
        m(1, "Differentiate 5x³.", "Dérive 5x³.", ["15x²", "5x²", "15x³", "15x"], 0, "d/dx xⁿ = nxⁿ⁻¹.", "(xⁿ)′ = nxⁿ⁻¹."),
        m(1, "Differentiate √x.", "Dérive √x.", ["1 / (2√x)", "2√x", "√x / 2", "−1 / (2√x)"], 0, "x^(1/2) → ½x^(−1/2).", "x^(1/2) → ½x^(−1/2)."),
        m(1, "Differentiate (3x + 1)⁴.", "Dérive (3x + 1)⁴.", ["12(3x + 1)³", "4(3x + 1)³", "3(3x + 1)³", "12x(3x + 1)³"], 0, "Chain rule: 4(3x + 1)³ × 3.", "Dérivée composée : 4(3x + 1)³ × 3."),
        m(1, "Differentiate x / (x + 2).", "Dérive x / (x + 2).", ["2 / (x + 2)²", "1 / (x + 2)²", "x / (x + 2)²", "−2 / (x + 2)²"], 0, "[(x + 2) − x] / (x + 2)².", "[(x + 2) − x] / (x + 2)²."),
      ]),
    ]),
    secB(42, [
      B("PG.AMATH.LOGIC_SETS", "Question 1 – Functions (14 marks)", "Question 1 – Fonctions (14 points)",
        "f and g are defined on ℝ by f(x) = 3x − 2 and g(x) = x² + 1.", "f et g sont définies sur ℝ par f(x) = 3x − 2 et g(x) = x² + 1.", [
        n(4, 1, "(a) Find gf(1).", "(a) Calcule g∘f(1).", 2, ["f(1) = 1.", "g(1) = 1 + 1 = 2."], ["f(1) = 1.", "g(1) = 1 + 1 = 2."]),
        n(4, 1, "(b) Find f⁻¹(10).", "(b) Calcule f⁻¹(10).", 4, ["f⁻¹(x) = (x + 2) / 3.", "f⁻¹(10) = 12 / 3 = 4."], ["f⁻¹(x) = (x + 2) / 3.", "f⁻¹(10) = 12 / 3 = 4."]),
        mc(3, 2, "(c) Is g one-to-one (injective) on ℝ?", "(c) g est-elle injective sur ℝ ?", [w("No, because g(−1) = g(1)", "Non, car g(−1) = g(1)"), w("Yes, because g is a polynomial", "Oui, car g est un polynôme"), w("Yes, because g(x) > 0", "Oui, car g(x) > 0"), w("No, because g(0) = 0", "Non, car g(0) = 0")], 0, ["Two different inputs give the same output: g is not injective."], ["Deux antécédents différents ont la même image : g n'est pas injective."]),
        t(3, 1, "(d) True or false: (p ∧ q) ⇒ p is a tautology.", "(d) Vrai ou faux : (p ∧ q) ⇒ p est une tautologie.", true, ["True: whenever p ∧ q is true, p is true, so the implication is never false."], ["Vrai : chaque fois que p ∧ q est vraie, p l'est, donc l'implication n'est jamais fausse."]),
      ]),
      B("PG.AMATH.DIFF", "Question 2 – Derivatives (14 marks)", "Question 2 – Dérivées (14 points)", "", "", [
        n(4, 1, "(a) y = x²(x − 3). Find dy/dx at x = 1.", "(a) y = x²(x − 3). Calcule dy/dx en x = 1.", -3, ["y = x³ − 3x², so dy/dx = 3x² − 6x.", "At x = 1: 3 − 6 = −3."], ["y = x³ − 3x², donc y′ = 3x² − 6x.", "En x = 1 : 3 − 6 = −3."]),
        n(3, 1, "(b) For the same curve, find dy/dx at x = 2.", "(b) Pour la même courbe, calcule dy/dx en x = 2.", 0, ["dy/dx = 3(4) − 6(2) = 0."], ["y′ = 3 × 4 − 6 × 2 = 0."]),
        n(4, 2, "(c) y = (2x − 1)⁵. Find dy/dx at x = 1.", "(c) y = (2x − 1)⁵. Calcule dy/dx en x = 1.", 10, ["dy/dx = 5(2x − 1)⁴ × 2 = 10(2x − 1)⁴.", "At x = 1: 10 × 1 = 10."], ["y′ = 5(2x − 1)⁴ × 2 = 10(2x − 1)⁴.", "En x = 1 : 10 × 1 = 10."]),
        n(3, 2, "(d) y = (x + 1) / (x − 1). Find dy/dx at x = 2.", "(d) y = (x + 1) / (x − 1). Calcule dy/dx en x = 2.", -2, ["dy/dx = [(x − 1) − (x + 1)] / (x − 1)² = −2 / (x − 1)².", "At x = 2: −2 / 1 = −2."], ["y′ = [(x − 1) − (x + 1)] / (x − 1)² = −2 / (x − 1)².", "En x = 2 : −2 / 1 = −2."]),
      ]),
      B("PG.AMATH.DIFF", "Question 3 – Tangent and normal (14 marks)", "Question 3 – Tangente et normale (14 points)",
        "The curve C has equation y = x² + 3x. P is the point of C where x = 1. The figure below shows C and the point P.", "La courbe C a pour équation y = x² + 3x. P est le point de C d'abscisse 1. La figure ci-dessous représente C et le point P.", [
        n(4, 1, "(a) Find the gradient of C at P.", "(a) Calcule le coefficient directeur de la tangente à C en P.", 5, ["dy/dx = 2x + 3.", "At x = 1: 5."], ["y′ = 2x + 3.", "En x = 1 : 5."]),
        n(5, 2, "(b) It is given that the gradient at P(1, 4) is 5. Find the y-intercept of the tangent at P.", "(b) On admet que la pente en P(1, 4) vaut 5. Calcule l'ordonnée à l'origine de la tangente en P.", -1, ["y − 4 = 5(x − 1), so y = 5x − 1.", "The y-intercept is −1."], ["y − 4 = 5(x − 1), donc y = 5x − 1.", "L'ordonnée à l'origine est −1."]),
        n(5, 1, "(c) It is given that the tangent gradient is 5. Find the gradient of the normal at P.", "(c) On admet que la pente de la tangente vaut 5. Calcule la pente de la normale en P.", -0.2, ["Normal gradient = −1 / 5.", "= −0.2."], ["Pente de la normale = −1 / 5.", "= −0,2."]),
      ], H_CURVE),
    ]),
  ]),
  l6(2, "circular functions and curve sketching", "fonctions circulaires et étude de courbes", [
    secA(8, [
      B("PG.AMATH.TRIG", "Circular functions (4 marks)", "Fonctions circulaires (4 points)", "", "", [
        m(1, "Convert 150° to radians.", "Convertis 150° en radians.", ["5π/6", "3π/4", "2π/3", "5π/3"], 0, "150 × π / 180 = 5π/6.", "150 × π / 180 = 5π/6."),
        m(1, "Simplify 1 − cos² x.", "Simplifie 1 − cos² x.", ["sin² x", "tan² x", "cos 2x", "−sin² x"], 0, "sin² x + cos² x = 1.", "sin² x + cos² x = 1."),
        m(1, "What is the period of sin 2x?", "Quelle est la période de sin 2x ?", ["π", "2π", "π/2", "4π"], 0, "2π / 2 = π.", "2π / 2 = π."),
        m(1, "Give the exact value of cos(π/3).", "Donne la valeur exacte de cos(π/3).", ["1/2", "√3/2", "√2/2", "1"], 0, "cos 60° = ½.", "cos 60° = ½."),
      ]),
      B("PG.AMATH.CURVES", "Curves (4 marks)", "Étude de courbes (4 points)", "", "", [
        m(1, "Where is the stationary point of y = x² − 4x?", "Où se trouve le point stationnaire de y = x² − 4x ?", ["x = 2", "x = 4", "x = −2", "x = 0"], 0, "2x − 4 = 0.", "2x − 4 = 0."),
        m(1, "At a stationary point, d²y/dx² > 0. The point is", "En un point stationnaire, y″ > 0. Ce point est", [w("a minimum", "un minimum"), w("a maximum", "un maximum"), w("an inflexion", "une inflexion"), w("undetermined", "indéterminé")], 0, "The gradient is increasing: the curve is concave up.", "La pente augmente : la courbe est convexe."),
        m(1, "Find the gradient of y = 2x³ at x = 1.", "Calcule la pente de y = 2x³ en x = 1.", ["6", "2", "3", "12"], 0, "dy/dx = 6x² = 6.", "y′ = 6x² = 6."),
        m(1, "At x = 0, the curve y = x³ has", "En x = 0, la courbe y = x³ présente", [w("a point of inflexion", "un point d'inflexion"), w("a maximum", "un maximum"), w("a minimum", "un minimum"), w("a vertical tangent", "une tangente verticale")], 0, "dy/dx = 3x² ≥ 0 does not change sign.", "y′ = 3x² ≥ 0 ne change pas de signe."),
      ]),
    ]),
    secB(42, [
      B("PG.AMATH.TRIG", "Question 1 – Radians and equations (14 marks)", "Question 1 – Radians et équations (14 points)", "", "", [
        n(4, 1, "(a) Solve 2 sin x = 1 for 0° ≤ x ≤ 360° and give the larger solution, in degrees.", "(a) Résous 2 sin x = 1 pour 0° ≤ x ≤ 360° et donne la plus grande solution, en degrés.", 150, ["sin x = ½: x = 30° or 180° − 30° = 150°.", "Larger solution: 150°."], ["sin x = ½ : x = 30° ou 180° − 30° = 150°.", "Plus grande solution : 150°."]),
        n(5, 1, "(b) Find the area of a sector of radius 6 cm and angle 1.2 rad, in cm².", "(b) Calcule l'aire d'un secteur de rayon 6 cm et d'angle 1,2 rad, en cm².", 21.6, ["A = ½r²θ = ½ × 36 × 1.2.", "= 21.6 cm²."], ["A = ½r²θ = ½ × 36 × 1,2.", "= 21,6 cm²."]),
        n(5, 1, "(c) Find the arc length of the same sector, in cm.", "(c) Calcule la longueur de l'arc du même secteur, en cm.", 7.2, ["s = rθ = 6 × 1.2.", "= 7.2 cm."], ["s = rθ = 6 × 1,2.", "= 7,2 cm."]),
      ]),
      B("PG.AMATH.TRIG", "Question 2 – Identities (14 marks)", "Question 2 – Identités (14 points)",
        "A is an acute angle with sin A = 3/5.", "A est un angle aigu tel que sin A = 3/5.", [
        mc(4, 2, "(a) Give the exact value of sin 75°.", "(a) Donne la valeur exacte de sin 75°.", ["(√6 + √2) / 4", "(√6 − √2) / 4", "√3 / 2", "(√3 + 1) / 2"], 0, ["sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°.", "= (√2/2)(√3/2) + (√2/2)(½) = (√6 + √2) / 4."], ["sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°.", "= (√2/2)(√3/2) + (√2/2)(½) = (√6 + √2) / 4."]),
        n(3, 1, "(b) Find cos A.", "(b) Calcule cos A.", 0.8, ["cos² A = 1 − 9/25 = 16/25.", "A is acute, so cos A = 4/5 = 0.8."], ["cos² A = 1 − 9/25 = 16/25.", "A est aigu, donc cos A = 4/5 = 0,8."]),
        n(4, 2, "(c) It is given that cos A = 0.8. Find sin 2A.", "(c) On admet que cos A = 0,8. Calcule sin 2A.", 0.96, ["sin 2A = 2 sin A cos A = 2 × 0.6 × 0.8.", "= 0.96."], ["sin 2A = 2 sin A cos A = 2 × 0,6 × 0,8.", "= 0,96."]),
        n(3, 2, "(d) It is given that cos A = 0.8. Find cos 2A.", "(d) On admet que cos A = 0,8. Calcule cos 2A.", 0.28, ["cos 2A = cos² A − sin² A = 0.64 − 0.36.", "= 0.28."], ["cos 2A = cos² A − sin² A = 0,64 − 0,36.", "= 0,28."]),
      ]),
      B("PG.AMATH.CURVES", "Question 3 – Optimisation (14 marks)", "Question 3 – Optimisation (14 points)",
        "A farmer has 100 m of fencing to make a rectangular pen against a straight wall (the wall forms one side). The two sides perpendicular to the wall are x m long. The figure below shows the pen.", "Un éleveur dispose de 100 m de grillage pour faire un enclos rectangulaire contre un mur droit (le mur forme un côté). Les deux côtés perpendiculaires au mur mesurent x m. La figure ci-dessous représente l'enclos.", [
        n(5, 2, "(a) The area is A = x(100 − 2x). Find the value of x that maximises A, in m.", "(a) L'aire vaut A = x(100 − 2x). Calcule la valeur de x qui rend A maximale, en m.", 25, ["dA/dx = 100 − 4x.", "dA/dx = 0 gives x = 25 m."], ["A′(x) = 100 − 4x.", "A′(x) = 0 donne x = 25 m."]),
        n(5, 1, "(b) It is given that x = 25 m. Find the maximum area, in m².", "(b) On admet que x = 25 m. Calcule l'aire maximale, en m².", 1250, ["Side parallel to the wall = 100 − 50 = 50 m.", "A = 25 × 50 = 1 250 m²."], ["Côté parallèle au mur = 100 − 50 = 50 m.", "A = 25 × 50 = 1 250 m²."]),
        mc(4, 1, "(c) How do you confirm it is a maximum?", "(c) Comment confirmer qu'il s'agit d'un maximum ?", [w("d²A/dx² = −4 < 0", "A″(x) = −4 < 0"), w("d²A/dx² = 4 > 0", "A″(x) = 4 > 0"), w("A(25) > 0", "A(25) > 0"), w("dA/dx = 100", "A′(x) = 100")], 0, ["A negative second derivative means a maximum."], ["Une dérivée seconde négative signifie un maximum."]),
      ], H_PEN),
    ]),
  ]),
  l6(3, "logarithms, exponentials, sequences and the binomial theorem", "logarithmes, exponentielles, suites et binôme", [
    secA(8, [
      B("GA.MATH.LOG_EXP", "Logarithms and exponentials (4 marks)", "Logarithmes et exponentielles (4 points)", "", "", [
        m(1, "Simplify ln(e³).", "Simplifie ln(e³).", ["3", "e³", "3e", "1/3"], 0, "ln and exp are inverse functions.", "ln et exp sont des fonctions réciproques."),
        m(1, "Evaluate log₂ 8 + log₂ 4.", "Calcule log₂ 8 + log₂ 4.", ["5", "12", "32", "6"], 0, "3 + 2 = 5.", "3 + 2 = 5."),
        m(1, "Solve eˣ = 5.", "Résous eˣ = 5.", ["x = ln 5", "x = 5e", "x = e⁵", "x = log 5"], 0, "Take natural logarithms.", "On prend le logarithme népérien."),
        m(1, "Differentiate ln(2x).", "Dérive ln(2x).", ["1/x", "2/x", "1/(2x)", "ln 2"], 0, "ln 2x = ln 2 + ln x.", "ln 2x = ln 2 + ln x."),
      ]),
      B("GA.MATH.SERIES_NUM", "Sequences and binomial (4 marks)", "Suites et binôme (4 points)", "", "", [
        m(1, "An arithmetic progression has first term 4 and common difference 3. Find the 10th term.", "Une suite arithmétique a pour premier terme 4 et pour raison 3. Calcule le 10ᵉ terme.", ["31", "34", "30", "43"], 0, "4 + 9 × 3 = 31.", "4 + 9 × 3 = 31."),
        m(1, "Find the sum to infinity of a GP with a = 8 and r = ½.", "Calcule la somme infinie d'une suite géométrique de premier terme 8 et de raison ½.", ["16", "4", "12", "∞"], 0, "8 / (1 − ½) = 16.", "8 / (1 − ½) = 16."),
        m(1, "Find the coefficient of x³ in (1 + x)⁶.", "Calcule le coefficient de x³ dans (1 + x)⁶.", ["20", "15", "6", "120"], 0, "C(6,3) = 20.", "C(6,3) = 20."),
        m(1, "The expansion of (1 + x)⁻¹ in powers of x is valid for", "Le développement de (1 + x)⁻¹ en puissances de x est valable pour", ["|x| < 1", "all x", "x > 1", "x > 0 only"], 0, "Geometric series with ratio −x.", "Série géométrique de raison −x."),
      ]),
    ]),
    secB(42, [
      B("GA.MATH.LOG_EXP", "Question 1 – Exponential equations (14 marks)", "Question 1 – Équations exponentielles (14 points)", "", "", [
        n(5, 2, "(a) Solve 3ˣ = 20, to 3 decimal places.", "(a) Résous 3ˣ = 20, au millième.", 2.727, ["x ln 3 = ln 20.", "x = ln 20 / ln 3 ≈ 2.727."], ["x ln 3 = ln 20.", "x = ln 20 / ln 3 ≈ 2,727."], 0.001),
        n(4, 2, "(b) Solve ln(x + 1) = 2, to 3 decimal places.", "(b) Résous ln(x + 1) = 2, au millième.", 6.389, ["x + 1 = e².", "x = e² − 1 ≈ 6.389."], ["x + 1 = e².", "x = e² − 1 ≈ 6,389."], 0.001),
        n(5, 2, "(c) The mass (g) of a substance is m = 80e^(−0.1t), t in days. Find m when t = 5, to 2 decimal places.", "(c) La masse (g) d'une substance vaut m = 80e^(−0,1t), t en jours. Calcule m pour t = 5, au centième.", 48.52, ["m = 80e^(−0.5).", "m ≈ 80 × 0.6065 ≈ 48.52 g."], ["m = 80e^(−0,5).", "m ≈ 80 × 0,6065 ≈ 48,52 g."], 0.001),
      ]),
      B("GA.MATH.SERIES_NUM", "Question 2 – Progressions (14 marks)", "Question 2 – Suites (14 points)",
        "The 3rd term of an arithmetic progression is 11 and its 7th term is 23.", "Le 3ᵉ terme d'une suite arithmétique vaut 11 et son 7ᵉ terme 23.", [
        n(4, 1, "(a) Find the common difference.", "(a) Calcule la raison.", 3, ["4d = 23 − 11 = 12.", "d = 3."], ["4r = 23 − 11 = 12.", "r = 3."]),
        n(3, 1, "(b) It is given that d = 3. Find the first term.", "(b) On admet que la raison vaut 3. Calcule le premier terme.", 5, ["a + 2d = 11.", "a = 11 − 6 = 5."], ["u₁ + 2r = 11.", "u₁ = 11 − 6 = 5."]),
        n(4, 2, "(c) It is given that a = 5 and d = 3. Find the sum of the first 20 terms.", "(c) On admet que u₁ = 5 et r = 3. Calcule la somme des 20 premiers termes.", 670, ["S₂₀ = 20/2 × (2 × 5 + 19 × 3).", "= 10 × 67 = 670."], ["S₂₀ = 20/2 × (2 × 5 + 19 × 3).", "= 10 × 67 = 670."]),
        n(3, 1, "(d) A geometric progression has first term 3 and ratio 2. Find its 6th term.", "(d) Une suite géométrique a pour premier terme 3 et raison 2. Calcule son 6ᵉ terme.", 96, ["u₆ = 3 × 2⁵.", "= 96."], ["u₆ = 3 × 2⁵.", "= 96."]),
      ]),
      B("GA.MATH.SERIES_NUM", "Question 3 – Binomial expansion (14 marks)", "Question 3 – Formule du binôme (14 points)",
        "Consider the expansion of (2 + x)⁵ in ascending powers of x.", "On considère le développement de (2 + x)⁵ suivant les puissances croissantes de x.", [
        n(4, 1, "(a) Find the constant term.", "(a) Calcule le terme constant.", 32, ["2⁵ = 32."], ["2⁵ = 32."]),
        n(4, 2, "(b) Find the coefficient of x.", "(b) Calcule le coefficient de x.", 80, ["C(5,1) × 2⁴ = 5 × 16.", "= 80."], ["C(5,1) × 2⁴ = 5 × 16.", "= 80."]),
        n(3, 2, "(c) Find the coefficient of x².", "(c) Calcule le coefficient de x².", 80, ["C(5,2) × 2³ = 10 × 8.", "= 80."], ["C(5,2) × 2³ = 10 × 8.", "= 80."]),
        n(3, 3, "(d) It is given that (2 + x)⁵ ≈ 32 + 80x + 80x². Estimate (2.01)⁵ to 4 decimal places.", "(d) On admet que (2 + x)⁵ ≈ 32 + 80x + 80x². Estime (2,01)⁵ au dix-millième.", 32.808, ["x = 0.01: 32 + 0.8 + 0.008.", "≈ 32.8080."], ["x = 0,01 : 32 + 0,8 + 0,008.", "≈ 32,8080."], 0.00001),
      ]),
    ]),
  ]),
];

export const PAPERS_GCE_2: PaperSeed[] = [...A_MATH, ...A_PHY, ...A_CHI, ...A_SVT, ...SEQ_F5, ...SEQ_L6];
