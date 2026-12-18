// Sujets type GCE O Level (Cameroon GCE Board) : Paper 1 (QCM, 1 h 30) et Paper 2 (questions structurées).
// Structure d'après docs/sources/scan/gce.md (rapports du Board, calendrier 2026). Contenus 100 % originaux,
// rédigés en anglais puis traduits. Suite (A Level et séquences FORM_5 / LOWER_6) dans content-papers-gce-2.mts.
// Identifiants : paper-gce_o-<matière>-1 = Paper 1, -2 = Paper 2.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay, type C } from "./kit.mts";
import type { ExerciseSeed } from "./content.mts";
import { type Fig, fig, ln, pth, pt, tx, box, arrow, arc, hatch, dosage, cylinder, seriesParallel, HI, INK, PALE, DASH } from "./content-papers-sci.mts";

type Q = ExerciseSeed;
type Rubric = [string, string, string, number][];

const w = (en: string, fr: string): C => ({ en, fr });
// QCM de Paper 1 : 1 point, corrigé en une étape.
const m = (d: number, en: string, fr: string, c: C[], ok: number, sEn: string, sFr: string): Q =>
  mcq({ d, en, fr, c, ok, sEn: [sEn], sFr: [sFr], points: 1 });
// Sous-questions de Paper 2.
const mc = (points: number, d: number, en: string, fr: string, c: C[], ok: number, sEn: string[], sFr: string[]): Q =>
  mcq({ d, en, fr, c, ok, sEn, sFr, points });
const n = (points: number, d: number, en: string, fr: string, ans: number | string, sEn: string[], sFr: string[], tol?: number): Q =>
  num({ d, en, fr, ans, tol, sEn, sFr, points });
const t = (points: number, d: number, en: string, fr: string, ok: boolean, sEn: string[], sFr: string[]): Q =>
  tf({ d, en, fr, ok, sEn, sFr, points });
const es = (d: number, en: string, fr: string, rubric: Rubric, sEn: string[], sFr: string[]): Q =>
  essay({ d, en, fr, rubric, sEn, sFr });
// Grille des réponses rédigées de sciences.
const sci = (a: number, b: number, c: number): Rubric => [
  ["facts", "Points scientifiques exacts", "Correct scientific points", a],
  ["terms", "Vocabulaire scientifique juste", "Correct scientific vocabulary", b],
  ["clar", "Clarté et organisation", "Clarity and organisation", c],
];
// Grille des réponses rédigées d'économie.
const eco = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence des points développés", "Relevance of the points developed", a],
  ["concepts", "Maîtrise des concepts économiques", "Command of economic concepts", b],
  ["coh", "Cohérence, exemples et présentation", "Coherence, examples and presentation", c],
];

const B = (topic: string, titleEn: string, titleFr: string, stemEn: string, stemFr: string, questions: Q[], figure?: Fig): PaperBlock =>
  ({ topic, titleEn, titleFr, stemEn, stemFr, questions, ...(figure && { figure }) });
const P = (titleEn: string, titleFr: string, blocks: PaperBlock[]): PaperPart => ({ titleEn, titleFr, blocks });
const p1 = (marks: number, blocks: PaperBlock[]) =>
  P(`Paper 1 – ${marks} multiple-choice questions, answer ALL (${marks} marks)`, `Paper 1 – ${marks} questions à choix multiple, toutes obligatoires (${marks} points)`, blocks);

// ─── Figures SVG (aides dans content-papers-sci.mts) ───────────────────────────────────────────────────────────
// Échelle 40 px par mètre : pied de l'échelle à 3 m du mur, haut à 4 m.
const G_LADDER = fig(320, 230,
  ln(30, 200, 300, 200) + ln(260, 200, 260, 20, INK, "", 2.5) + hatch(260, 26, 200, 1) + `<rect x="248" y="188" width="12" height="12" fill="none" stroke="${INK}"/>` +
  ln(140, 200, 260, 40, HI, "", 3) + arc(140, 200, 26, 0, 53.13) + tx(172, 192, "θ") + tx(185, 112, "5 m", "end") + tx(200, 218, "3 m", "middle") + tx(250, 125, "h", "end"),
  "Échelle de 5 m appuyée contre un mur vertical ; son pied est à 3 m du mur sur le sol horizontal ; h est la hauteur atteinte sur le mur et θ l'angle entre l'échelle et le sol.",
  "A 5 m ladder leaning against a vertical wall; its foot is 3 m from the wall on horizontal ground; h is the height reached on the wall and θ the angle between the ladder and the ground.");

// Échelle 22 px par km : PQ = 12 km vers l'est, QR = 5 km vers le sud.
const G_BEARING = fig(360, 200,
  arrow(40, 60, 40, 18) + tx(40, 13, "N", "middle") + arrow(304, 60, 304, 18) + tx(304, 13, "N", "middle") +
  ln(40, 60, 304, 60) + ln(304, 60, 304, 170) + ln(40, 60, 304, 170, HI, DASH, 2) + `<rect x="292" y="60" width="12" height="12" fill="none" stroke="${INK}"/>` +
  pt(40, 60, "P", -16, 4) + pt(304, 60, "Q", 8, 16) + pt(304, 170, "R", 8, 4) + tx(172, 52, "12 km", "middle") + tx(312, 122, "5 km"),
  "Trajet de la pirogue : de P, 12 km plein est jusqu'à Q, puis 5 km plein sud jusqu'à R ; l'angle en Q est droit, PR est en pointillés et une flèche indique le nord en P et en Q.",
  "The boat's journey: from P, 12 km due east to Q, then 5 km due south to R; the angle at Q is a right angle, PR is dashed and an arrow shows north at P and at Q.");

const G_TANK = cylinder("r", "h",
  "Citerne cylindrique fermée de rayon r (1,4 m) et de hauteur h (2 m), dessinée en perspective.",
  "Closed cylindrical tank of radius r (1.4 m) and height h (2 m), drawn in perspective.");

const G_CIRCUIT = seriesParallel("12 V", "4 Ω", "6 Ω", "12 Ω", "",
  "Circuit : une pile de 12 V alimente une résistance de 4 Ω en série avec deux résistances de 6 Ω et 12 Ω montées en parallèle.",
  "Circuit: a 12 V battery supplies a 4 Ω resistor in series with 6 Ω and 12 Ω resistors connected in parallel.");

// i = 40°, r = sin⁻¹(sin 40° / 1,5) ≈ 25,4° ; bloc de 110 px d'épaisseur.
const RI = Math.asin(Math.sin((40 * Math.PI) / 180) / 1.5);
const G_REFRACT = fig(360, 260,
  `<rect x="60" y="90" width="280" height="110" fill="${PALE}" stroke="${INK}" stroke-width="1.5"/>` + ln(170, 30, 170, 225, INK, DASH, 1) +
  arrow(170 - 80 * Math.sin((40 * Math.PI) / 180), 90 - 80 * Math.cos((40 * Math.PI) / 180), 170, 90, HI) +
  arrow(170, 90, 170 + 110 * Math.tan(RI), 200, HI) +
  arrow(170 + 110 * Math.tan(RI), 200, 170 + 110 * Math.tan(RI) + 45 * Math.sin((40 * Math.PI) / 180), 200 + 45 * Math.cos((40 * Math.PI) / 180), HI) +
  arc(170, 90, 30, 90, 130) + tx(146, 52, "40°", "end") + arc(170, 90, 34, 270, 270 + (RI * 180) / Math.PI) + tx(180, 140, "r") +
  tx(70, 70, "air") + tx(330, 190, "n", "end"),
  "Rayon lumineux passant de l'air dans un bloc de verre d'indice n : l'angle d'incidence avec la normale (en pointillés) vaut 40° ; r est l'angle de réfraction ; le rayon ressort par la face opposée.",
  "Light ray passing from air into a glass block of refractive index n: the angle of incidence with the normal (dashed) is 40°; r is the angle of refraction; the ray leaves through the opposite face.");

const turns = (x1: number, x2: number, y1: number, n: number) => Array.from({ length: n }, (_, i) => ln(x1, y1 + i * 14, x2, y1 + i * 14 + 7)).join("");
const G_TRANSFO = fig(380, 220,
  `<path d="M100,40 H280 V180 H100 Z M140,80 V140 H240 V80 Z" fill="#e2e8f0" fill-rule="evenodd" stroke="${INK}" stroke-width="1.5"/>` +
  turns(90, 150, 52, 8) + turns(230, 290, 82, 4) + ln(90, 52, 30, 52) + ln(90, 157, 30, 157) + ln(290, 82, 350, 82) + ln(290, 131, 350, 131) +
  pt(30, 52) + pt(30, 157) + pt(350, 82) + pt(350, 131) +
  tx(14, 110, `V<tspan font-size="10" dy="3">p</tspan>`) + tx(354, 110, `V<tspan font-size="10" dy="3">s</tspan>`) +
  tx(120, 205, `N<tspan font-size="10" dy="3">p</tspan>`, "middle") + tx(260, 205, `N<tspan font-size="10" dy="3">s</tspan>`, "middle"),
  "Transformateur : un noyau de fer feuilleté porte une bobine primaire de Np spires (à gauche, tension Vp) et une bobine secondaire de Ns spires (à droite, tension Vs), avec moins de spires au secondaire.",
  "Transformer: a laminated iron core carries a primary coil of Np turns (left, voltage Vp) and a secondary coil of Ns turns (right, voltage Vs), with fewer turns on the secondary.");

const G_CHLORINE = fig(360, 250,
  `<path d="M58.4,175 A35,35 0 0 0 121.6,175 Z" fill="${PALE}"/>` + `<circle cx="90" cy="160" r="35" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
  ln(83, 126, 83, 92) + ln(97, 126, 97, 92) + box(80, 84, 20, 12, "#94a3b8") + pth("M90,84 V50 H270 V195") +
  pth("M240,90 V215 H300 V90") + ln(234, 90, 262, 90, INK, "", 3) + ln(278, 90, 306, 90, INK, "", 3) + tx(270, 140, "Cl₂", "middle") +
  pth("M78,205 L90,225 L102,205 Q90,192 78,205 Z", HI) + box(84, 225, 12, 18) + tx(130, 160, "MnO₂") + tx(130, 176, "+ HCl (conc.)"),
  "Préparation du dichlore : un ballon contenant MnO₂ et de l'acide chlorhydrique concentré est chauffé par une flamme ; un tube conduit le gaz Cl₂ jusqu'au fond d'un flacon collecteur droit (déplacement de l'air vers le haut, le dichlore étant plus dense que l'air).",
  "Preparing chlorine: a flask containing MnO₂ and concentrated hydrochloric acid is heated by a flame; a tube leads the Cl₂ gas to the bottom of an upright gas jar (upward displacement of air, chlorine being denser than air).");

const G_TITRATION = dosage("HCl(aq)", "NaOH(aq)",
  "Montage de titrage : burette contenant l'acide chlorhydrique HCl(aq), fixée à un support, au-dessus d'un bécher contenant la solution d'hydroxyde de sodium NaOH(aq) avec la phénolphtaléine, sur un agitateur magnétique.",
  "Titration set-up: burette containing hydrochloric acid HCl(aq), clamped to a stand, above a beaker containing the sodium hydroxide solution NaOH(aq) with phenolphthalein, on a magnetic stirrer.");

const G_POTOMETER = fig(420, 230,
  ln(70, 112, 70, 28, INK, "", 2) + [[52, 48, -30], [88, 60, 30], [52, 78, -30], [88, 90, 30]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="7" transform="rotate(${a} ${x} ${y})" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>`).join("") +
  box(62, 112, 16, 18, "#94a3b8") + `<rect x="67" y="130" width="6" height="20" fill="${PALE}"/><rect x="70" y="147" width="290" height="6" fill="${PALE}"/>` +
  pth("M67,130 V153 H357 V195") + pth("M73,130 V147 H363 V195") + `<ellipse cx="200" cy="150" rx="7" ry="3" fill="#fff" stroke="${INK}" stroke-width="1"/>` +
  `<rect x="331" y="170" width="68" height="39" fill="${PALE}"/>` + pth("M330,160 L330,210 L400,210 L400,160") +
  [120, 160, 200, 240, 280].map((x, i) => ln(x, 160, x, 168, INK, "", 1) + tx(x, 182, String(i * 10), "middle", ` font-size="12"`)).join("") + tx(300, 182, "mm") +
  arrow(250, 136, 205, 136, HI),
  "Potomètre : un rameau feuillé est fixé par un tube de caoutchouc à un tube capillaire horizontal rempli d'eau, dont l'extrémité plonge dans un bécher d'eau ; une bulle d'air dans le capillaire se déplace vers le rameau (flèche) le long d'une règle graduée en mm.",
  "Potometer: a leafy shoot is fixed by rubber tubing to a horizontal water-filled capillary tube whose end dips into a beaker of water; an air bubble in the capillary moves towards the shoot (arrow) along a scale in mm.");

// ─── Mathematics 0570 ──────────────────────────────────────────────────────────────────────────────────────────
const MATH: PaperSeed[] = [
  paper({
    id: "paper-gce_o-math-1", exam: "GCE_O", subject: "MATH", kind: "PAPER", durationMin: 90,
    titleEn: "GCE O Level – Mathematics (0570) Paper 1, model paper", titleFr: "GCE O Level – Mathématiques (0570) Paper 1, sujet type",
    parts: [p1(50, [
      B("GO.MATH.NUMBERS", "Numbers (6 marks)", "Nombres (6 points)", "", "", [
        m(1, "Find the LCM of 12, 18 and 30.", "Calcule le PPCM de 12, 18 et 30.", ["180", "360", "90", "6"], 0,
          "12 = 2²×3, 18 = 2×3², 30 = 2×3×5, so LCM = 2²×3²×5 = 180.", "12 = 2²×3, 18 = 2×3², 30 = 2×3×5, donc PPCM = 2²×3²×5 = 180."),
        m(1, "Find the HCF of 84 and 126.", "Calcule le PGCD de 84 et 126.", ["42", "21", "14", "252"], 0,
          "84 = 2²×3×7 and 126 = 2×3²×7, so HCF = 2×3×7 = 42.", "84 = 2²×3×7 et 126 = 2×3²×7, donc PGCD = 2×3×7 = 42."),
        m(1, "Write 0.000 507 in standard form.", "Écris 0,000 507 en notation scientifique.", ["5.07 × 10⁻⁴", "5.07 × 10⁻³", "50.7 × 10⁻⁵", "5.07 × 10⁴"], 0,
          "Move the decimal point 4 places to the right: 5.07 × 10⁻⁴.", "On déplace la virgule de 4 rangs vers la droite : 5,07 × 10⁻⁴."),
        m(2, "Evaluate 8^(2/3) × 4^(−1/2).", "Calcule 8^(2/3) × 4^(−1/2).", ["2", "1", "4", "1/2"], 0,
          "8^(2/3) = (∛8)² = 4 and 4^(−1/2) = 1/2, so the product is 2.", "8^(2/3) = (∛8)² = 4 et 4^(−1/2) = 1/2, donc le produit vaut 2."),
        m(1, "Simplify √50 − √18.", "Simplifie √50 − √18.", ["2√2", "√32", "4√2", "8√2"], 0,
          "√50 = 5√2 and √18 = 3√2, so √50 − √18 = 2√2.", "√50 = 5√2 et √18 = 3√2, donc √50 − √18 = 2√2."),
        m(1, "Round 0.047 86 to 2 significant figures.", "Arrondis 0,047 86 à 2 chiffres significatifs.", ["0.048", "0.047", "0.05", "0.0479"], 0,
          "The first two significant figures are 4 and 7; the next digit 8 rounds 7 up: 0.048.", "Les deux premiers chiffres significatifs sont 4 et 7 ; le chiffre suivant, 8, arrondit 7 à 8 : 0,048."),
      ]),
      B("PG.MATH.BASES", "Number bases (2 marks)", "Bases de numération (2 points)", "", "", [
        m(1, "Convert 101101₂ to base ten.", "Convertis 101101₂ en base dix.", ["45", "41", "37", "90"], 0,
          "32 + 8 + 4 + 1 = 45.", "32 + 8 + 4 + 1 = 45."),
        m(2, "Calculate 23₅ + 14₅, giving the answer in base five.", "Calcule 23₅ + 14₅ et donne le résultat en base cinq.", ["42₅", "37₅", "32₅", "41₅"], 0,
          "23₅ = 13 and 14₅ = 9; 13 + 9 = 22 = 4×5 + 2 = 42₅.", "23₅ = 13 et 14₅ = 9 ; 13 + 9 = 22 = 4×5 + 2 = 42₅."),
      ]),
      B("PG.MATH.LOGS", "Logarithms (2 marks)", "Logarithmes (2 points)", "", "", [
        m(2, "Given log 2 = 0.3010 and log 3 = 0.4771, find log 12.", "On donne log 2 = 0,3010 et log 3 = 0,4771. Calcule log 12.", ["1.0791", "0.7781", "1.2041", "0.9031"], 0,
          "log 12 = 2 log 2 + log 3 = 0.6020 + 0.4771 = 1.0791.", "log 12 = 2 log 2 + log 3 = 0,6020 + 0,4771 = 1,0791."),
        m(1, "Evaluate log₂ 32 − log₂ 4.", "Calcule log₂ 32 − log₂ 4.", ["3", "8", "28", "5"], 0,
          "log₂ 32 = 5 and log₂ 4 = 2, so the difference is 3.", "log₂ 32 = 5 et log₂ 4 = 2, donc la différence vaut 3."),
      ]),
      B("GO.MATH.PERCENT", "Percentages and interest (3 marks)", "Pourcentages et intérêts (3 points)", "", "", [
        m(1, "A trader buys a bag of rice for 20 000 FCFA and sells it for 23 000 FCFA. What is the percentage profit?", "Un commerçant achète un sac de riz 20 000 FCFA et le revend 23 000 FCFA. Quel est son bénéfice en pourcentage ?", ["15 %", "13 %", "3 %", "30 %"], 0,
          "Profit = 3 000 FCFA; 3 000 / 20 000 × 100 = 15 %.", "Bénéfice = 3 000 FCFA ; 3 000 / 20 000 × 100 = 15 %."),
        m(1, "Find the simple interest on 150 000 FCFA at 6 % per annum for 3 years.", "Calcule l'intérêt simple de 150 000 FCFA placés à 6 % par an pendant 3 ans.", ["27 000 FCFA", "9 000 FCFA", "18 000 FCFA", "177 000 FCFA"], 0,
          "I = P × r × t = 150 000 × 0.06 × 3 = 27 000 FCFA.", "I = C × t × n = 150 000 × 0,06 × 3 = 27 000 FCFA."),
        m(2, "After a discount of 20 %, a radio costs 36 000 FCFA. What was its marked price?", "Après une remise de 20 %, une radio coûte 36 000 FCFA. Quel était son prix affiché ?", ["45 000 FCFA", "43 200 FCFA", "40 000 FCFA", "28 800 FCFA"], 0,
          "36 000 is 80 % of the marked price: 36 000 / 0.8 = 45 000 FCFA.", "36 000 représente 80 % du prix affiché : 36 000 / 0,8 = 45 000 FCFA."),
      ]),
      B("GO.MATH.SETS", "Sets (2 marks)", "Ensembles (2 points)", "", "", [
        m(2, "n(U) = 50, n(A) = 30, n(B) = 25 and n(A ∩ B) = 12. Find n((A ∪ B)′).", "n(U) = 50, n(A) = 30, n(B) = 25 et n(A ∩ B) = 12. Calcule n((A ∪ B)′).", ["7", "43", "5", "17"], 0,
          "n(A ∪ B) = 30 + 25 − 12 = 43, so n((A ∪ B)′) = 50 − 43 = 7.", "n(A ∪ B) = 30 + 25 − 12 = 43, donc n((A ∪ B)′) = 50 − 43 = 7."),
        m(1, "How many subsets does the set {a, b, c, d} have?", "Combien de sous-ensembles l'ensemble {a, b, c, d} possède-t-il ?", ["16", "8", "4", "15"], 0,
          "A set with 4 elements has 2⁴ = 16 subsets.", "Un ensemble à 4 éléments a 2⁴ = 16 sous-ensembles."),
      ]),
      B("GO.MATH.ALGEBRA", "Algebra (5 marks)", "Algèbre (5 points)", "", "", [
        m(1, "Solve 3x − 7 = 2x + 5.", "Résous 3x − 7 = 2x + 5.", ["x = 12", "x = −2", "x = 2", "x = −12"], 0,
          "3x − 2x = 5 + 7, so x = 12.", "3x − 2x = 5 + 7, donc x = 12."),
        m(1, "Factorise x² − 5x + 6.", "Factorise x² − 5x + 6.", ["(x − 2)(x − 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)", "(x + 1)(x − 6)"], 0,
          "Two numbers with product 6 and sum −5: −2 and −3.", "Deux nombres de produit 6 et de somme −5 : −2 et −3."),
        m(1, "Solve x + y = 10 and x − y = 4.", "Résous x + y = 10 et x − y = 4.", ["x = 7, y = 3", "x = 3, y = 7", "x = 6, y = 4", "x = 14, y = −4"], 0,
          "Adding: 2x = 14, so x = 7 and y = 3.", "En additionnant : 2x = 14, donc x = 7 et y = 3."),
        m(1, "Solve the inequality 2x − 3 < 7.", "Résous l'inéquation 2x − 3 < 7.", ["x < 5", "x > 5", "x < 2", "x < 10"], 0,
          "2x < 10, so x < 5.", "2x < 10, donc x < 5."),
        m(2, "Find the nth term of the sequence 3, 7, 11, 15, …", "Donne le terme de rang n de la suite 3, 7, 11, 15, …", ["4n − 1", "4n + 3", "3n + 4", "n + 4"], 0,
          "Common difference 4 and first term 3: uₙ = 3 + 4(n − 1) = 4n − 1.", "Raison 4 et premier terme 3 : uₙ = 3 + 4(n − 1) = 4n − 1."),
      ]),
      B("PG.MATH.VARIATION", "Variation (1 mark)", "Variation (1 point)", "", "", [
        m(2, "y varies inversely as x, and y = 6 when x = 4. Find y when x = 3.", "y varie en raison inverse de x, et y = 6 quand x = 4. Calcule y quand x = 3.", ["8", "4.5", "2", "12"], 0,
          "y = k/x with k = 6 × 4 = 24, so y = 24/3 = 8.", "y = k/x avec k = 6 × 4 = 24, donc y = 24/3 = 8."),
      ]),
      B("GO.MATH.MATRIX_VECT", "Matrices, vectors and transformations (4 marks)", "Matrices, vecteurs et transformations (4 points)", "", "", [
        m(1, "Find the determinant of the matrix (3 2 / 4 5).", "Calcule le déterminant de la matrice (3 2 / 4 5).", ["7", "23", "−7", "15"], 0,
          "det = 3 × 5 − 2 × 4 = 15 − 8 = 7.", "dét = 3 × 5 − 2 × 4 = 15 − 8 = 7."),
        m(2, "A = (2 1 / 0 3) and B = (1 0 / 2 1). Find AB.", "A = (2 1 / 0 3) et B = (1 0 / 2 1). Calcule AB.", ["(4 1 / 6 3)", "(2 1 / 2 5)", "(2 0 / 0 3)", "(4 1 / 3 6)"], 0,
          "Row × column: (2+2, 0+1 / 0+6, 0+3) = (4 1 / 6 3).", "Ligne × colonne : (2+2, 0+1 / 0+6, 0+3) = (4 1 / 6 3)."),
        m(1, "Find the magnitude of the vector (6, −8).", "Calcule la norme du vecteur (6, −8).", ["10", "14", "2", "100"], 0,
          "√(6² + 8²) = √100 = 10.", "√(6² + 8²) = √100 = 10."),
        m(1, "The point (3, 5) is reflected in the x-axis. What is its image?", "Le point (3, 5) subit la symétrie d'axe (Ox). Quelle est son image ?", ["(3, −5)", "(−3, 5)", "(5, 3)", "(−3, −5)"], 0,
          "A reflection in the x-axis keeps x and changes the sign of y.", "La symétrie d'axe (Ox) garde x et change le signe de y."),
      ]),
      B("GO.MATH.GEOM_TRIG", "Geometry, trigonometry and bearings (4 marks)", "Géométrie, trigonométrie et relèvements (4 points)", "", "", [
        m(1, "The two shorter sides of a right-angled triangle are 9 cm and 12 cm. Find the hypotenuse.", "Les côtés de l'angle droit d'un triangle rectangle mesurent 9 cm et 12 cm. Calcule l'hypoténuse.", ["15 cm", "21 cm", "√63 cm", "13 cm"], 0,
          "√(81 + 144) = √225 = 15 cm.", "√(81 + 144) = √225 = 15 cm."),
        m(1, "Find the size of each interior angle of a regular hexagon.", "Calcule la mesure de chaque angle intérieur d'un hexagone régulier.", ["120°", "60°", "108°", "135°"], 0,
          "Sum of interior angles = (6 − 2) × 180° = 720°; 720° / 6 = 120°.", "Somme des angles intérieurs = (6 − 2) × 180° = 720° ; 720° / 6 = 120°."),
        m(1, "In a cyclic quadrilateral, one angle is 74°. Find the opposite angle.", "Dans un quadrilatère inscrit, un angle mesure 74°. Calcule l'angle opposé.", ["106°", "74°", "16°", "286°"], 0,
          "Opposite angles of a cyclic quadrilateral are supplementary: 180° − 74° = 106°.", "Les angles opposés d'un quadrilatère inscrit sont supplémentaires : 180° − 74° = 106°."),
        m(2, "The bearing of A from B is 060°. What is the bearing of B from A?", "Le relèvement de A depuis B est 060°. Quel est le relèvement de B depuis A ?", ["240°", "120°", "300°", "060°"], 0,
          "Back bearing = 060° + 180° = 240°.", "Relèvement inverse = 060° + 180° = 240°."),
      ]),
      B("PG.MATH.MENSURATION_2D", "Mensuration (2 marks)", "Mesures (2 points)", "", "", [
        m(1, "Find the area of a circle of radius 7 cm. (Take π = 22/7.)", "Calcule l'aire d'un disque de rayon 7 cm. (Prends π = 22/7.)", ["154 cm²", "44 cm²", "22 cm²", "308 cm²"], 0,
          "A = πr² = 22/7 × 49 = 154 cm².", "A = πr² = 22/7 × 49 = 154 cm²."),
        m(1, "A cylinder has radius 3 cm and height 10 cm. Find its volume in terms of π.", "Un cylindre a un rayon de 3 cm et une hauteur de 10 cm. Exprime son volume en fonction de π.", ["90π cm³", "30π cm³", "60π cm³", "900π cm³"], 0,
          "V = πr²h = π × 9 × 10 = 90π cm³.", "V = πr²h = π × 9 × 10 = 90π cm³."),
      ]),
      B("GO.MATH.STATS_PROB", "Statistics and probability (3 marks)", "Statistiques et probabilités (3 points)", "", "", [
        m(1, "Find the mean of 4, 7, 9, 10 and 15.", "Calcule la moyenne de 4, 7, 9, 10 et 15.", ["9", "10", "45", "11"], 0,
          "(4 + 7 + 9 + 10 + 15) / 5 = 45 / 5 = 9.", "(4 + 7 + 9 + 10 + 15) / 5 = 45 / 5 = 9."),
        m(2, "Find the median of 3, 8, 5, 12, 6, 9.", "Donne la médiane de 3, 8, 5, 12, 6, 9.", ["7", "6", "8", "7.2"], 0,
          "Ordered: 3, 5, 6, 8, 9, 12; median = (6 + 8) / 2 = 7.", "Rangées : 3, 5, 6, 8, 9, 12 ; médiane = (6 + 8) / 2 = 7."),
        m(1, "A bag holds 5 red and 3 blue balls. One ball is picked at random. Find P(blue).", "Un sac contient 5 boules rouges et 3 bleues. On tire une boule au hasard. Calcule P(bleue).", ["3/8", "3/5", "5/8", "1/3"], 0,
          "3 favourable outcomes out of 8: P = 3/8.", "3 cas favorables sur 8 : P = 3/8."),
      ]),
      B("GO.MATH.NUMBERS", "Numbers – further questions (4 marks)", "Nombres – questions complémentaires (4 points)", "", "", [
        m(1, "Round 0.049 76 to 2 significant figures.", "Arrondis 0,049 76 à 2 chiffres significatifs.", ["0.050", "0.049", "0.0497", "0.50"], 0,
          "The first two significant figures are 4 and 9; the next digit 7 rounds 49 up to 50: 0.050.", "Les deux premiers chiffres significatifs sont 4 et 9 ; le chiffre suivant 7 arrondit 49 à 50 : 0,050."),
        m(2, "Simplify √50 + √18.", "Simplifie √50 + √18.", ["8√2", "√68", "5√2", "2√17"], 0,
          "√50 = 5√2 and √18 = 3√2, so the sum is 8√2.", "√50 = 5√2 et √18 = 3√2, donc la somme vaut 8√2."),
        m(1, "45 000 FCFA is shared between two sisters in the ratio 2 : 3. Find the larger share.", "On partage 45 000 FCFA entre deux sœurs dans le rapport 2 : 3. Calcule la plus grande part.", ["27 000 FCFA", "18 000 FCFA", "22 500 FCFA", "30 000 FCFA"], 0,
          "One part = 45 000 ÷ 5 = 9 000 FCFA, so the larger share is 3 × 9 000 = 27 000 FCFA.", "Une part = 45 000 ÷ 5 = 9 000 FCFA, donc la plus grande part vaut 3 × 9 000 = 27 000 FCFA."),
        m(1, "Evaluate 2⁻³ × 16.", "Calcule 2⁻³ × 16.", ["2", "1/2", "8", "−128"], 0,
          "2⁻³ = 1/8, and 16 × 1/8 = 2.", "2⁻³ = 1/8, et 16 × 1/8 = 2."),
      ]),
      B("GO.MATH.ALGEBRA", "Algebra – further questions (5 marks)", "Algèbre – questions complémentaires (5 points)", "", "", [
        m(1, "Factorise x² − 5x + 6.", "Factorise x² − 5x + 6.", ["(x − 2)(x − 3)", "(x + 2)(x + 3)", "(x − 1)(x − 6)", "(x + 1)(x − 6)"], 0,
          "Two numbers with product 6 and sum −5 are −2 and −3: (x − 2)(x − 3).", "Deux nombres de produit 6 et de somme −5 sont −2 et −3 : (x − 2)(x − 3)."),
        m(1, "Solve 3(x − 2) = x + 4.", "Résous 3(x − 2) = x + 4.", ["x = 5", "x = 1", "x = 3", "x = −5"], 0,
          "3x − 6 = x + 4, so 2x = 10 and x = 5.", "3x − 6 = x + 4, donc 2x = 10 et x = 5."),
        m(1, "Make r the subject of A = πr² (r > 0).", "Exprime r en fonction de A dans A = πr² (r > 0).", ["r = √(A/π)", "r = A/π", "r = √A/π", "r = π/A"], 0,
          "Divide by π, then take the positive square root: r = √(A/π).", "On divise par π puis on prend la racine carrée positive : r = √(A/π)."),
        m(1, "Solve the inequality 2x − 3 < 7.", "Résous l'inéquation 2x − 3 < 7.", ["x < 5", "x > 5", "x < 2", "x < 10"], 0,
          "2x < 10, so x < 5.", "2x < 10, donc x < 5."),
        m(1, "f(x) = 2x² − 1. Find f(−3).", "f(x) = 2x² − 1. Calcule f(−3).", ["17", "−19", "35", "11"], 0,
          "f(−3) = 2 × 9 − 1 = 17.", "f(−3) = 2 × 9 − 1 = 17."),
      ]),
      B("GO.MATH.GEOM_TRIG", "Geometry and trigonometry – further questions (4 marks)", "Géométrie et trigonométrie – questions complémentaires (4 points)", "", "", [
        m(1, "Find the sum of the interior angles of a hexagon.", "Calcule la somme des angles intérieurs d'un hexagone.", ["720°", "540°", "1 080°", "360°"], 0,
          "Sum = (n − 2) × 180° = 4 × 180° = 720°.", "Somme = (n − 2) × 180° = 4 × 180° = 720°."),
        m(1, "Each exterior angle of a regular polygon is 30°. How many sides does it have?", "Chaque angle extérieur d'un polygone régulier mesure 30°. Combien de côtés a-t-il ?", ["12", "10", "6", "15"], 0,
          "The exterior angles add up to 360°, so n = 360 ÷ 30 = 12.", "Les angles extérieurs ont pour somme 360°, donc n = 360 ÷ 30 = 12."),
        m(1, "In a right-angled triangle, the side opposite angle θ is 6 cm and the hypotenuse is 10 cm. Find sin θ.", "Dans un triangle rectangle, le côté opposé à l'angle θ mesure 6 cm et l'hypoténuse 10 cm. Calcule sin θ.", ["0.6", "0.8", "0.75", "1.67"], 0,
          "sin θ = opposite ÷ hypotenuse = 6 ÷ 10 = 0.6.", "sin θ = côté opposé ÷ hypoténuse = 6 ÷ 10 = 0,6."),
        m(1, "Find the gradient of the line through (1, 2) and (3, 8).", "Calcule le coefficient directeur de la droite passant par (1, 2) et (3, 8).", ["3", "1/3", "−3", "5"], 0,
          "Gradient = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.", "Coefficient directeur = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3."),
      ]),
      B("GO.MATH.STATS_PROB", "Statistics and probability – further questions (3 marks)", "Statistiques et probabilités – questions complémentaires (3 points)", "", "", [
        m(1, "Find the mean of 4, 7, 7, 9 and 13.", "Calcule la moyenne de 4, 7, 7, 9 et 13.", ["8", "7", "9", "40"], 0,
          "Sum = 40 and there are 5 values, so the mean is 40 ÷ 5 = 8.", "Somme = 40 pour 5 valeurs, donc la moyenne vaut 40 ÷ 5 = 8."),
        m(1, "Find the median of 3, 9, 4, 12, 6 and 8.", "Calcule la médiane de 3, 9, 4, 12, 6 et 8.", ["7", "6", "8", "7.5"], 0,
          "In order: 3, 4, 6, 8, 9, 12; the median is (6 + 8) ÷ 2 = 7.", "Rangées : 3, 4, 6, 8, 9, 12 ; la médiane vaut (6 + 8) ÷ 2 = 7."),
        m(2, "A bag holds 5 red and 3 blue beads. Two beads are taken at random without replacement. Find the probability that both are red.", "Un sac contient 5 perles rouges et 3 bleues. On tire au hasard deux perles sans remise. Calcule la probabilité qu'elles soient toutes deux rouges.", ["5/14", "25/64", "5/8", "3/14"], 0,
          "P = 5/8 × 4/7 = 20/56 = 5/14.", "P = 5/8 × 4/7 = 20/56 = 5/14."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-math-2", exam: "GCE_O", subject: "MATH", kind: "PAPER", durationMin: 150,
    titleEn: "GCE O Level – Mathematics (0570) Paper 2, model paper", titleFr: "GCE O Level – Mathématiques (0570) Paper 2, sujet type",
    parts: [
      P("Section A – 10 short structured questions, answer ALL (40 marks)", "Section A – 10 questions structurées courtes, toutes obligatoires (40 points)", [
        B("GO.MATH.SETS", "Question 1 – Sets (4 marks)", "Question 1 – Ensembles (4 points)",
          "In a group of 60 traders at a market in Yaoundé, 35 sell fish, 28 sell plantains and 10 sell both.", "Dans un groupe de 60 commerçants d'un marché de Yaoundé, 35 vendent du poisson, 28 des plantains et 10 vendent les deux.", [
          n(2, 1, "(a) How many traders sell fish only?", "(a) Combien de commerçants vendent seulement du poisson ?", 25,
            ["Fish only = 35 − 10 = 25."], ["Poisson seulement = 35 − 10 = 25."]),
          n(2, 2, "(b) How many traders sell neither fish nor plantains?", "(b) Combien de commerçants ne vendent ni poisson ni plantains ?", 7,
            ["n(F ∪ P) = 35 + 28 − 10 = 53.", "Neither = 60 − 53 = 7."], ["n(F ∪ P) = 35 + 28 − 10 = 53.", "Aucun des deux = 60 − 53 = 7."]),
        ]),
        B("GO.MATH.NUMBERS", "Question 2 – Numbers (4 marks)", "Question 2 – Nombres (4 points)", "", "", [
          n(2, 1, "(a) Evaluate (2.4 × 10³) × (5 × 10⁻⁵) and give the answer as a decimal.", "(a) Calcule (2,4 × 10³) × (5 × 10⁻⁵) et donne le résultat en écriture décimale.", 0.12,
            ["2.4 × 5 = 12 and 10³ × 10⁻⁵ = 10⁻².", "12 × 10⁻² = 0.12."], ["2,4 × 5 = 12 et 10³ × 10⁻⁵ = 10⁻².", "12 × 10⁻² = 0,12."]),
          mc(2, 1, "(b) Express 252 as a product of prime factors.", "(b) Décompose 252 en produit de facteurs premiers.", ["2² × 3² × 7", "2 × 3² × 14", "2³ × 3 × 7", "4 × 9 × 7"], 0,
            ["252 = 2 × 126 = 2² × 63 = 2² × 3² × 7."], ["252 = 2 × 126 = 2² × 63 = 2² × 3² × 7."]),
        ]),
        B("GO.MATH.PERCENT", "Question 3 – Compound interest (4 marks)", "Question 3 – Intérêts composés (4 points)",
          "A farmer saves 200 000 FCFA in a credit union at 10 % per annum compound interest.", "Un agriculteur place 200 000 FCFA dans une coopérative d'épargne à 10 % par an, à intérêts composés.", [
          n(2, 2, "(a) Find the amount, in FCFA, after 2 years.", "(a) Calcule le montant acquis, en FCFA, au bout de 2 ans.", 242000,
            ["A = 200 000 × 1.1² = 200 000 × 1.21.", "A = 242 000 FCFA."], ["A = 200 000 × 1,1² = 200 000 × 1,21.", "A = 242 000 FCFA."]),
          n(2, 1, "(b) It is given that the amount after 2 years is 242 000 FCFA. Find the interest earned, in FCFA.", "(b) On admet que le montant au bout de 2 ans est 242 000 FCFA. Calcule l'intérêt gagné, en FCFA.", 42000,
            ["Interest = 242 000 − 200 000 = 42 000 FCFA."], ["Intérêt = 242 000 − 200 000 = 42 000 FCFA."]),
        ]),
        B("PG.MATH.LOGS", "Question 4 – Logarithms (4 marks)", "Question 4 – Logarithmes (4 points)", "", "", [
          n(2, 1, "(a) Solve log₂ x = 5.", "(a) Résous log₂ x = 5.", 32, ["x = 2⁵ = 32."], ["x = 2⁵ = 32."]),
          n(2, 2, "(b) Evaluate log 8 + log 125 without tables.", "(b) Calcule log 8 + log 125 sans table.", 3,
            ["log 8 + log 125 = log (8 × 125) = log 1000.", "log 1000 = 3."], ["log 8 + log 125 = log (8 × 125) = log 1000.", "log 1000 = 3."]),
        ]),
        B("PG.MATH.BASES", "Question 5 – Number bases (4 marks)", "Question 5 – Bases de numération (4 points)", "", "", [
          n(2, 2, "(a) Convert 47 (base ten) to base two. Write the digits only.", "(a) Convertis 47 (base dix) en base deux. Écris seulement les chiffres.", "101111",
            ["47 = 32 + 8 + 4 + 2 + 1.", "47 = 101111₂."], ["47 = 32 + 8 + 4 + 2 + 1.", "47 = 101111₂."]),
          n(2, 1, "(b) Convert 212₃ to base ten.", "(b) Convertis 212₃ en base dix.", 23,
            ["2 × 9 + 1 × 3 + 2 = 18 + 3 + 2 = 23."], ["2 × 9 + 1 × 3 + 2 = 18 + 3 + 2 = 23."]),
        ]),
        B("GO.MATH.ALGEBRA", "Question 6 – Equations (4 marks)", "Question 6 – Équations (4 points)", "", "", [
          n(2, 2, "(a) Solve x² − x − 12 = 0 and give the positive root.", "(a) Résous x² − x − 12 = 0 et donne la racine positive.", 4,
            ["x² − x − 12 = (x − 4)(x + 3).", "Roots 4 and −3; the positive root is 4."], ["x² − x − 12 = (x − 4)(x + 3).", "Racines 4 et −3 ; la racine positive est 4."]),
          n(2, 2, "(b) Solve 2x + 3y = 13 and x − y = −1. Give y.", "(b) Résous 2x + 3y = 13 et x − y = −1. Donne y.", 3,
            ["From the second equation, x = y − 1.", "2(y − 1) + 3y = 13 gives 5y = 15, so y = 3 (and x = 2)."], ["La deuxième équation donne x = y − 1.", "2(y − 1) + 3y = 13 donne 5y = 15, donc y = 3 (et x = 2)."]),
        ]),
        B("PG.MATH.VARIATION", "Question 7 – Variation (4 marks)", "Question 7 – Variation (4 points)",
          "P varies directly as the square of Q, and P = 18 when Q = 3.", "P varie proportionnellement au carré de Q, et P = 18 quand Q = 3.", [
          n(2, 2, "(a) Find P when Q = 5.", "(a) Calcule P quand Q = 5.", 50,
            ["P = kQ² with k = 18 / 9 = 2.", "P = 2 × 25 = 50."], ["P = kQ² avec k = 18 / 9 = 2.", "P = 2 × 25 = 50."]),
          n(2, 2, "(b) It is given that P = 2Q². Find the positive value of Q when P = 72.", "(b) On admet que P = 2Q². Calcule la valeur positive de Q quand P = 72.", 6,
            ["Q² = 72 / 2 = 36.", "Q = 6."], ["Q² = 72 / 2 = 36.", "Q = 6."]),
        ]),
        B("GO.MATH.MATRIX_VECT", "Question 8 – Matrices (4 marks)", "Question 8 – Matrices (4 points)",
          "M is the matrix (4 3 / 2 2).", "M est la matrice (4 3 / 2 2).", [
          n(2, 1, "(a) Find the determinant of M.", "(a) Calcule le déterminant de M.", 2, ["det M = 4 × 2 − 3 × 2 = 8 − 6 = 2."], ["dét M = 4 × 2 − 3 × 2 = 8 − 6 = 2."]),
          mc(2, 2, "(b) It is given that det M = 2. Find M⁻¹.", "(b) On admet que dét M = 2. Calcule M⁻¹.", ["(1 −1.5 / −1 2)", "(2 −3 / −2 4)", "(−1 1.5 / 1 −2)", "(1 1.5 / 1 2)"], 0,
            ["M⁻¹ = (1/det) × (2 −3 / −2 4).", "M⁻¹ = (1 −1.5 / −1 2)."], ["M⁻¹ = (1/dét) × (2 −3 / −2 4).", "M⁻¹ = (1 −1,5 / −1 2)."]),
        ]),
        B("GO.MATH.GEOM_TRIG", "Question 9 – Trigonometry (4 marks)", "Question 9 – Trigonométrie (4 points)",
          "A ladder 5 m long leans against a vertical wall. Its foot is 3 m from the wall on horizontal ground. The figure below shows the situation; θ is the angle between the ladder and the ground.", "Une échelle de 5 m est appuyée contre un mur vertical. Son pied est à 3 m du mur, sur un sol horizontal. La figure ci-dessous représente la situation ; θ est l'angle entre l'échelle et le sol.", [
          n(2, 1, "(a) How high up the wall does the ladder reach, in metres?", "(a) À quelle hauteur l'échelle touche-t-elle le mur, en mètres ?", 4,
            ["h² = 5² − 3² = 16.", "h = 4 m."], ["h² = 5² − 3² = 16.", "h = 4 m."]),
          n(2, 2, "(b) Find, in degrees to 1 decimal place, the angle between the ladder and the ground.", "(b) Calcule, en degrés au dixième, l'angle entre l'échelle et le sol.", 53.1,
            ["cos θ = 3/5 = 0.6.", "θ = cos⁻¹ 0.6 ≈ 53.1°."], ["cos θ = 3/5 = 0,6.", "θ = cos⁻¹ 0,6 ≈ 53,1°."], 0.002),
        ], G_LADDER),
        B("GO.MATH.STATS_PROB", "Question 10 – Probability (4 marks)", "Question 10 – Probabilités (4 points)",
          "A basket holds 4 green and 6 yellow mangoes. Two mangoes are taken at random, one after the other, without replacement.", "Un panier contient 4 mangues vertes et 6 jaunes. On prend au hasard deux mangues, l'une après l'autre, sans remise.", [
          n(2, 2, "(a) Find the probability that both mangoes are green. Give the answer to 3 decimal places.", "(a) Calcule la probabilité que les deux mangues soient vertes. Donne le résultat au millième.", 0.133,
            ["P = 4/10 × 3/9 = 12/90.", "12/90 = 2/15 ≈ 0.133."], ["P = 4/10 × 3/9 = 12/90.", "12/90 = 2/15 ≈ 0,133."], 0.005),
          n(2, 2, "(b) Find the probability that the two mangoes have different colours. Give the answer to 3 decimal places.", "(b) Calcule la probabilité que les deux mangues soient de couleurs différentes. Donne le résultat au millième.", 0.533,
            ["P(G then Y) + P(Y then G) = 4/10 × 6/9 + 6/10 × 4/9.", "= 24/90 + 24/90 = 48/90 = 8/15 ≈ 0.533."], ["P(V puis J) + P(J puis V) = 4/10 × 6/9 + 6/10 × 4/9.", "= 24/90 + 24/90 = 48/90 = 8/15 ≈ 0,533."], 0.002),
        ]),
      ]),
      P("Section B – 4 problems, answer ALL (60 marks)", "Section B – 4 problèmes, tous obligatoires (60 points)", [
        B("GO.MATH.PERCENT", "Question 11 – Mixtures and cost (15 marks)", "Question 11 – Mélanges et coûts (15 points)",
          "A cooperative in Foumbot mixes two grades of maize. Grade A costs 250 FCFA per kg and grade B costs 175 FCFA per kg. It mixes 60 kg of grade A with x kg of grade B so that the mixture costs 220 FCFA per kg.",
          "Une coopérative de Foumbot mélange deux qualités de maïs. La qualité A coûte 250 FCFA le kg et la qualité B 175 FCFA le kg. Elle mélange 60 kg de qualité A avec x kg de qualité B pour que le mélange revienne à 220 FCFA le kg.", [
          n(5, 2, "(a) Form an equation in x and solve it. Give x in kg.", "(a) Écris une équation en x et résous-la. Donne x en kg.", 40,
            ["Cost of the parts = cost of the mixture: 60 × 250 + 175x = 220(60 + x).", "15 000 + 175x = 13 200 + 220x.", "1 800 = 45x, so x = 40 kg."],
            ["Coût des parties = coût du mélange : 60 × 250 + 175x = 220(60 + x).", "15 000 + 175x = 13 200 + 220x.", "1 800 = 45x, donc x = 40 kg."]),
          n(4, 1, "(b) The 100 kg mixture costs 220 FCFA per kg and is sold at a profit of 25 %. Find the selling price per kg, in FCFA.", "(b) Le mélange de 100 kg revient à 220 FCFA le kg et il est vendu avec un bénéfice de 25 %. Calcule le prix de vente du kg, en FCFA.", 275,
            ["Selling price = 220 × 1.25.", "= 275 FCFA per kg."], ["Prix de vente = 220 × 1,25.", "= 275 FCFA le kg."]),
          n(3, 1, "(c) It is given that 100 kg is sold at 275 FCFA per kg. Find the total profit, in FCFA.", "(c) On admet que les 100 kg sont vendus 275 FCFA le kg. Calcule le bénéfice total, en FCFA.", 5500,
            ["Profit per kg = 275 − 220 = 55 FCFA.", "Total = 100 × 55 = 5 500 FCFA."], ["Bénéfice par kg = 275 − 220 = 55 FCFA.", "Total = 100 × 55 = 5 500 FCFA."]),
          n(3, 2, "(d) The price of grade B rises by 20 %. Keeping 60 kg of A and 40 kg of B, find the new cost per kg of the mixture, in FCFA.", "(d) Le prix de la qualité B augmente de 20 %. Avec toujours 60 kg de A et 40 kg de B, calcule le nouveau coût du kg de mélange, en FCFA.", 234,
            ["New price of B = 175 × 1.2 = 210 FCFA.", "Cost = (60 × 250 + 40 × 210) / 100 = (15 000 + 8 400) / 100 = 234 FCFA."], ["Nouveau prix de B = 175 × 1,2 = 210 FCFA.", "Coût = (60 × 250 + 40 × 210) / 100 = (15 000 + 8 400) / 100 = 234 FCFA."]),
        ]),
        B("GO.MATH.GEOM_TRIG", "Question 12 – Bearings (15 marks)", "Question 12 – Relèvements (15 points)",
          "A fishing boat leaves port P and sails 12 km on a bearing of 090° to a point Q. It then sails 5 km on a bearing of 180° to a point R. The figure below shows the journey.",
          "Une pirogue de pêche quitte le port P et parcourt 12 km au relèvement 090° jusqu'au point Q. Elle parcourt ensuite 5 km au relèvement 180° jusqu'au point R. La figure ci-dessous représente le trajet.", [
          n(4, 1, "(a) Find the distance PR, in km.", "(a) Calcule la distance PR, en km.", 13,
            ["Angle PQR = 90° (east then south).", "PR = √(12² + 5²) = √169 = 13 km."], ["L'angle PQR vaut 90° (est puis sud).", "PR = √(12² + 5²) = √169 = 13 km."]),
          n(4, 2, "(b) Find angle QPR, in degrees to 1 decimal place.", "(b) Calcule l'angle QPR, en degrés au dixième.", 22.6,
            ["tan QPR = QR / PQ = 5/12.", "QPR = tan⁻¹(0.4167) ≈ 22.6°."], ["tan QPR = QR / PQ = 5/12.", "QPR = tan⁻¹(0,4167) ≈ 22,6°."], 0.003),
          n(4, 2, "(c) It is given that angle QPR = 22.6°. Find the bearing of R from P, in degrees.", "(c) On admet que l'angle QPR = 22,6°. Calcule le relèvement de R depuis P, en degrés.", 112.6,
            ["PQ points due east (090°) and R lies south of that line.", "Bearing = 090° + 22.6° = 112.6°."], ["PQ est plein est (090°) et R est au sud de cette direction.", "Relèvement = 090° + 22,6° = 112,6°."], 0.001),
          n(3, 2, "(d) It is given that the bearing of R from P is 112.6°. Find the bearing of P from R, in degrees.", "(d) On admet que le relèvement de R depuis P est 112,6°. Calcule le relèvement de P depuis R, en degrés.", 292.6,
            ["Back bearing = 112.6° + 180°.", "= 292.6°."], ["Relèvement inverse = 112,6° + 180°.", "= 292,6°."], 0.001),
        ], G_BEARING),
        B("GO.MATH.STATS_PROB", "Question 13 – Statistics (15 marks)", "Question 13 – Statistiques (15 points)",
          "The scores (out of 5) of 40 Form 5 students in a quiz are: score 1: 4 students; score 2: 9; score 3: 12; score 4: 10; score 5: 5.",
          "Les notes (sur 5) de 40 élèves de Form 5 à un quiz sont : note 1 : 4 élèves ; note 2 : 9 ; note 3 : 12 ; note 4 : 10 ; note 5 : 5.", [
          n(5, 2, "(a) Calculate the mean score.", "(a) Calcule la note moyenne.", 3.075,
            ["Σfx = 4 + 18 + 36 + 40 + 25 = 123.", "Mean = 123 / 40 = 3.075."], ["Σfx = 4 + 18 + 36 + 40 + 25 = 123.", "Moyenne = 123 / 40 = 3,075."], 0.001),
          n(2, 1, "(b) State the modal score.", "(b) Donne la note modale.", 3, ["The highest frequency (12) is for score 3."], ["La plus grande fréquence (12) correspond à la note 3."]),
          n(3, 2, "(c) Find the median score.", "(c) Donne la note médiane.", 3,
            ["The median is the mean of the 20th and 21st scores.", "Cumulative frequencies: 4, 13, 25, so both are 3: median = 3."], ["La médiane est la moyenne des 20ᵉ et 21ᵉ notes.", "Effectifs cumulés : 4, 13, 25, donc les deux valent 3 : médiane = 3."]),
          n(3, 1, "(d) A student is chosen at random. Find the probability that the score is at least 4, as a decimal.", "(d) On choisit un élève au hasard. Calcule la probabilité que sa note soit au moins 4, en écriture décimale.", 0.375,
            ["Students with 4 or 5: 10 + 5 = 15.", "P = 15 / 40 = 0.375."], ["Élèves ayant 4 ou 5 : 10 + 5 = 15.", "P = 15 / 40 = 0,375."]),
          n(2, 1, "(e) Find the range of the scores.", "(e) Calcule l'étendue des notes.", 4, ["Range = 5 − 1 = 4."], ["Étendue = 5 − 1 = 4."]),
        ]),
        B("PG.MATH.MENSURATION_3D", "Question 14 – Mensuration (15 marks)", "Question 14 – Mesures (15 points)",
          "A school in Kumba stores water in a closed cylindrical tank of radius 1.4 m and height 2 m. Take π = 22/7. The figure below shows the tank.",
          "Une école de Kumba stocke l'eau dans une citerne cylindrique fermée de rayon 1,4 m et de hauteur 2 m. Prends π = 22/7. La figure ci-dessous représente la citerne.", [
          n(4, 1, "(a) Find the volume of the tank, in m³.", "(a) Calcule le volume de la citerne, en m³.", 12.32,
            ["V = πr²h = 22/7 × 1.96 × 2.", "V = 12.32 m³."], ["V = πr²h = 22/7 × 1,96 × 2.", "V = 12,32 m³."], 0.001),
          n(3, 1, "(b) It is given that the volume is 12.32 m³. Find its capacity in litres.", "(b) On admet que le volume vaut 12,32 m³. Donne sa contenance en litres.", 12320,
            ["1 m³ = 1 000 L.", "12.32 × 1 000 = 12 320 L."], ["1 m³ = 1 000 L.", "12,32 × 1 000 = 12 320 L."]),
          n(4, 2, "(c) Find the total outer surface area of the closed tank, in m².", "(c) Calcule l'aire totale extérieure de la citerne fermée, en m².", 29.92,
            ["Two discs: 2πr² = 2 × 22/7 × 1.96 = 12.32 m².", "Curved surface: 2πrh = 2 × 22/7 × 1.4 × 2 = 17.6 m²; total = 29.92 m²."], ["Deux disques : 2πr² = 2 × 22/7 × 1,96 = 12,32 m².", "Surface latérale : 2πrh = 2 × 22/7 × 1,4 × 2 = 17,6 m² ; total = 29,92 m²."], 0.001),
          n(4, 2, "(d) The full tank (12 320 L) supplies 560 litres per day. For how many full days does it last?", "(d) La citerne pleine (12 320 L) fournit 560 litres par jour. Pendant combien de jours complets dure-t-elle ?", 22,
            ["12 320 / 560 = 22.", "The tank lasts 22 days."], ["12 320 / 560 = 22.", "La citerne dure 22 jours."]),
        ], G_TANK),
      ]),
    ],
  }),
];

// ─── Physics 0580 ──────────────────────────────────────────────────────────────────────────────────────────────
const PHY: PaperSeed[] = [
  paper({
    id: "paper-gce_o-phy-1", exam: "GCE_O", subject: "PHY", kind: "PAPER", durationMin: 90,
    titleEn: "GCE O Level – Physics (0580) Paper 1, model paper", titleFr: "GCE O Level – Physique (0580) Paper 1, sujet type",
    parts: [p1(50, [
      B("GO.PHY.MEASURE", "Measurement (3 marks)", "Mesures (3 points)", "", "", [
        m(1, "Which is the SI unit of mass?", "Quelle est l'unité SI de masse ?", [w("kilogram", "kilogramme"), w("gram", "gramme"), w("newton", "newton"), w("tonne", "tonne")], 0,
          "Mass is a base quantity whose SI unit is the kilogram.", "La masse est une grandeur de base dont l'unité SI est le kilogramme."),
        m(2, "A vernier calliper reads 2.3 cm on the main scale and the 4th vernier division coincides (precision 0.01 cm). What is the reading?", "Un pied à coulisse indique 2,3 cm sur l'échelle principale et la 4ᵉ division du vernier coïncide (précision 0,01 cm). Quelle est la mesure ?", ["2.34 cm", "2.304 cm", "2.7 cm", "2.4 cm"], 0,
          "Reading = 2.3 + 4 × 0.01 = 2.34 cm.", "Mesure = 2,3 + 4 × 0,01 = 2,34 cm."),
        m(1, "A block of mass 600 g has a volume of 200 cm³. What is its density?", "Un bloc de masse 600 g a un volume de 200 cm³. Quelle est sa masse volumique ?", ["3 g/cm³", "0.33 g/cm³", "120 000 g/cm³", "400 g/cm³"], 0,
          "ρ = m / V = 600 / 200 = 3 g/cm³.", "ρ = m / V = 600 / 200 = 3 g/cm³."),
      ]),
      B("GO.PHY.MOTION", "Motion and momentum (4 marks)", "Mouvement et quantité de mouvement (4 points)", "", "", [
        m(1, "A car accelerates uniformly from rest to 20 m/s in 5 s. What is its acceleration?", "Une voiture accélère uniformément du repos à 20 m/s en 5 s. Quelle est son accélération ?", ["4 m/s²", "100 m/s²", "0.25 m/s²", "15 m/s²"], 0,
          "a = Δv / t = 20 / 5 = 4 m/s².", "a = Δv / t = 20 / 5 = 4 m/s²."),
        m(2, "A body starts from rest with acceleration 2 m/s². How far does it travel in 3 s?", "Un corps part du repos avec une accélération de 2 m/s². Quelle distance parcourt-il en 3 s ?", ["9 m", "6 m", "18 m", "3 m"], 0,
          "s = ½at² = ½ × 2 × 9 = 9 m.", "d = ½at² = ½ × 2 × 9 = 9 m."),
        m(1, "Find the momentum of a 1 500 kg car moving at 10 m/s.", "Calcule la quantité de mouvement d'une voiture de 1 500 kg roulant à 10 m/s.", ["15 000 kg m/s", "150 kg m/s", "75 000 kg m/s", "1 510 kg m/s"], 0,
          "p = mv = 1 500 × 10 = 15 000 kg m/s.", "p = mv = 1 500 × 10 = 15 000 kg m/s."),
        m(1, "Newton's first law of motion describes the property of", "La première loi de Newton décrit la propriété appelée", [w("inertia", "inertie"), w("weight", "poids"), w("friction", "frottement"), w("pressure", "pression")], 0,
          "A body keeps its state of rest or uniform motion unless a resultant force acts: this is inertia.", "Un corps garde son état de repos ou de mouvement uniforme sauf si une force résultante agit : c'est l'inertie."),
      ]),
      B("GO.PHY.FORCES_ENERGY", "Forces, work and energy (4 marks)", "Forces, travail et énergie (4 points)", "", "", [
        m(1, "A spring stretches 2 cm under a load of 4 N. Within the elastic limit, how much does it stretch under 10 N?", "Un ressort s'allonge de 2 cm sous une charge de 4 N. Dans la limite d'élasticité, de combien s'allonge-t-il sous 10 N ?", ["5 cm", "8 cm", "20 cm", "2.5 cm"], 0,
          "Extension ∝ load (Hooke's law): 2 × 10/4 = 5 cm.", "L'allongement est proportionnel à la charge (loi de Hooke) : 2 × 10/4 = 5 cm."),
        m(1, "Find the moment of a 20 N force acting 0.5 m from a pivot, perpendicular to the lever.", "Calcule le moment d'une force de 20 N appliquée à 0,5 m du pivot, perpendiculairement au levier.", ["10 N m", "40 N m", "20.5 N m", "0.025 N m"], 0,
          "Moment = F × d = 20 × 0.5 = 10 N m.", "Moment = F × d = 20 × 0,5 = 10 N m."),
        m(1, "How much work is done lifting a 50 kg bag of cocoa through 2 m? (g = 10 N/kg)", "Quel travail faut-il pour soulever un sac de cacao de 50 kg de 2 m ? (g = 10 N/kg)", ["1 000 J", "100 J", "500 J", "25 J"], 0,
          "W = mgh = 50 × 10 × 2 = 1 000 J.", "W = mgh = 50 × 10 × 2 = 1 000 J."),
        m(1, "A machine receives 800 J and gives out 600 J of useful work. What is its efficiency?", "Une machine reçoit 800 J et fournit 600 J de travail utile. Quel est son rendement ?", ["75 %", "133 %", "25 %", "60 %"], 0,
          "Efficiency = 600 / 800 × 100 = 75 %.", "Rendement = 600 / 800 × 100 = 75 %."),
      ]),
      B("PG.PHY.PRESSURE", "Pressure (2 marks)", "Pression (2 points)", "", "", [
        m(1, "Find the pressure due to water at a depth of 5 m (ρ = 1 000 kg/m³, g = 10 N/kg).", "Calcule la pression due à l'eau à 5 m de profondeur (ρ = 1 000 kg/m³, g = 10 N/kg).", ["50 000 Pa", "5 000 Pa", "500 Pa", "2 000 Pa"], 0,
          "p = ρgh = 1 000 × 10 × 5 = 50 000 Pa.", "p = ρgh = 1 000 × 10 × 5 = 50 000 Pa."),
        m(1, "A force of 200 N acts on an area of 0.04 m². What is the pressure?", "Une force de 200 N s'exerce sur une surface de 0,04 m². Quelle est la pression ?", ["5 000 Pa", "8 Pa", "800 Pa", "50 Pa"], 0,
          "p = F / A = 200 / 0.04 = 5 000 Pa.", "p = F / S = 200 / 0,04 = 5 000 Pa."),
      ]),
      B("GO.PHY.THERMAL", "Thermal physics (3 marks)", "Physique thermique (3 points)", "", "", [
        m(1, "How much heat raises 2 kg of water by 10 °C? (c = 4 200 J/kg °C)", "Quelle quantité de chaleur élève de 10 °C la température de 2 kg d'eau ? (c = 4 200 J/kg °C)", ["84 000 J", "8 400 J", "42 000 J", "840 J"], 0,
          "Q = mcΔθ = 2 × 4 200 × 10 = 84 000 J.", "Q = mcΔθ = 2 × 4 200 × 10 = 84 000 J."),
        m(1, "By which process does heat from the Sun reach the Earth through space?", "Par quel mode la chaleur du Soleil traverse-t-elle le vide spatial jusqu'à la Terre ?", [w("radiation", "rayonnement"), w("conduction", "conduction"), w("convection", "convection"), w("evaporation", "évaporation")], 0,
          "Only radiation can travel through a vacuum.", "Seul le rayonnement se propage dans le vide."),
        m(1, "A liquid-in-glass thermometer uses which thermometric property?", "Un thermomètre à liquide utilise quelle propriété thermométrique ?", [w("expansion of a liquid", "la dilatation d'un liquide"), w("change in resistance", "la variation de résistance"), w("change in colour", "le changement de couleur"), w("thermoelectric e.m.f.", "la f.é.m. thermoélectrique")], 0,
          "The volume of the liquid increases steadily with temperature.", "Le volume du liquide augmente régulièrement avec la température."),
      ]),
      B("PG.PHY.GAS_LAWS", "Gas laws (1 mark)", "Lois des gaz (1 point)", "", "", [
        m(2, "A gas occupies 3 L at 2 atm. At constant temperature, what volume does it occupy at 1 atm?", "Un gaz occupe 3 L sous 2 atm. À température constante, quel volume occupe-t-il sous 1 atm ?", ["6 L", "1.5 L", "3 L", "2 L"], 0,
          "Boyle's law: p₁V₁ = p₂V₂, so V₂ = 2 × 3 / 1 = 6 L.", "Loi de Boyle : p₁V₁ = p₂V₂, donc V₂ = 2 × 3 / 1 = 6 L."),
      ]),
      B("GO.PHY.WAVES", "Waves and light (3 marks)", "Ondes et lumière (3 points)", "", "", [
        m(1, "A wave has frequency 50 Hz and wavelength 4 m. What is its speed?", "Une onde a une fréquence de 50 Hz et une longueur d'onde de 4 m. Quelle est sa célérité ?", ["200 m/s", "12.5 m/s", "54 m/s", "0.08 m/s"], 0,
          "v = fλ = 50 × 4 = 200 m/s.", "v = fλ = 50 × 4 = 200 m/s."),
        m(2, "Light travels at 3 × 10⁸ m/s in air and 2 × 10⁸ m/s in glass. What is the refractive index of the glass?", "La lumière se propage à 3 × 10⁸ m/s dans l'air et à 2 × 10⁸ m/s dans le verre. Quel est l'indice de réfraction du verre ?", ["1.5", "0.67", "6", "1"], 0,
          "n = c_air / c_glass = 3 / 2 = 1.5.", "n = c_air / c_verre = 3 / 2 = 1,5."),
        m(1, "Total internal reflection happens when light goes from a denser to a less dense medium and the angle of incidence is", "La réflexion totale se produit quand la lumière passe d'un milieu plus réfringent à un milieu moins réfringent et que l'angle d'incidence est", [w("greater than the critical angle", "supérieur à l'angle critique"), w("less than the critical angle", "inférieur à l'angle critique"), w("equal to 0°", "égal à 0°"), w("equal to 90° in the denser medium", "égal à 90° dans le milieu plus réfringent")], 0,
          "Above the critical angle no refracted ray exists: all the light is reflected.", "Au-delà de l'angle critique, il n'y a plus de rayon réfracté : toute la lumière est réfléchie."),
      ]),
      B("PG.PHY.SOUND", "Sound (2 marks)", "Le son (2 points)", "", "", [
        m(1, "Sound cannot travel through", "Le son ne se propage pas dans", [w("a vacuum", "le vide"), w("water", "l'eau"), w("steel", "l'acier"), w("air", "l'air")], 0,
          "Sound needs a material medium to vibrate.", "Le son a besoin d'un milieu matériel qui vibre."),
        m(2, "A boy claps and hears the echo from a cliff 2 s later. The speed of sound is 340 m/s. How far is the cliff?", "Un garçon frappe dans ses mains et entend l'écho d'une falaise 2 s plus tard. Le son va à 340 m/s. À quelle distance est la falaise ?", ["340 m", "680 m", "170 m", "1 360 m"], 0,
          "The sound goes and returns: d = 340 × 2 / 2 = 340 m.", "Le son fait l'aller et le retour : d = 340 × 2 / 2 = 340 m."),
      ]),
      B("PG.PHY.LENSES", "Lenses (1 mark)", "Lentilles (1 point)", "", "", [
        m(2, "An object is 30 cm from a converging lens of focal length 10 cm. Where is the image?", "Un objet est à 30 cm d'une lentille convergente de distance focale 10 cm. Où se trouve l'image ?", [w("15 cm from the lens, real", "à 15 cm de la lentille, réelle"), w("15 cm from the lens, virtual", "à 15 cm de la lentille, virtuelle"), w("7.5 cm from the lens, real", "à 7,5 cm de la lentille, réelle"), w("20 cm from the lens, real", "à 20 cm de la lentille, réelle")], 0,
          "1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30, so v = 15 cm, a real image.", "1/v = 1/f − 1/u = 1/10 − 1/30 = 2/30, donc v = 15 cm, image réelle."),
      ]),
      B("GO.PHY.ELEC", "Electricity (4 marks)", "Électricité (4 points)", "", "", [
        m(1, "A current of 2 A flows for 30 s. How much charge passes?", "Un courant de 2 A circule pendant 30 s. Quelle charge passe ?", ["60 C", "15 C", "32 C", "0.07 C"], 0,
          "Q = It = 2 × 30 = 60 C.", "Q = It = 2 × 30 = 60 C."),
        m(1, "Resistors of 6 Ω and 3 Ω are connected in parallel. What is the combined resistance?", "Des résistances de 6 Ω et 3 Ω sont montées en parallèle. Quelle est la résistance équivalente ?", ["2 Ω", "9 Ω", "4.5 Ω", "18 Ω"], 0,
          "R = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω.", "R = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω."),
        m(1, "A lamp on a 240 V supply takes 0.5 A. What is its power?", "Une lampe branchée sur 240 V consomme 0,5 A. Quelle est sa puissance ?", ["120 W", "480 W", "240.5 W", "0.002 W"], 0,
          "P = VI = 240 × 0.5 = 120 W.", "P = UI = 240 × 0,5 = 120 W."),
        m(1, "How much energy does a 1 000 W heater use in 3 hours?", "Quelle énergie un radiateur de 1 000 W consomme-t-il en 3 heures ?", ["3 kWh", "3 000 kWh", "0.33 kWh", "1 kWh"], 0,
          "E = Pt = 1 kW × 3 h = 3 kWh.", "E = Pt = 1 kW × 3 h = 3 kWh."),
      ]),
      B("GO.PHY.MAGNET", "Magnetism and transformers (2 marks)", "Magnétisme et transformateurs (2 points)", "", "", [
        m(2, "A transformer has 1 000 primary turns and 50 secondary turns. The input is 240 V. What is the output voltage?", "Un transformateur a 1 000 spires au primaire et 50 au secondaire. L'entrée est 240 V. Quelle est la tension de sortie ?", ["12 V", "4 800 V", "24 V", "120 V"], 0,
          "Vs / Vp = Ns / Np, so Vs = 240 × 50 / 1 000 = 12 V.", "Us / Up = Ns / Np, donc Us = 240 × 50 / 1 000 = 12 V."),
        m(1, "Soft iron is used for the core of an electromagnet because it", "On utilise le fer doux pour le noyau d'un électroaimant parce qu'il", [w("is easily magnetised and demagnetised", "s'aimante et se désaimante facilement"), w("keeps its magnetism permanently", "garde son aimantation en permanence"), w("is a good insulator", "est un bon isolant"), w("is not attracted by magnets", "n'est pas attiré par les aimants")], 0,
          "The magnet must switch off when the current is cut, so the core must lose its magnetism easily.", "L'aimant doit s'arrêter quand on coupe le courant : le noyau doit perdre facilement son aimantation."),
      ]),
      B("GO.PHY.ATOMIC", "Atomic physics (3 marks)", "Physique atomique (3 points)", "", "", [
        m(2, "A radioactive isotope has a half-life of 8 days. What fraction is left after 24 days?", "Un isotope radioactif a une demi-vie de 8 jours. Quelle fraction reste-t-il après 24 jours ?", ["1/8", "1/3", "1/4", "1/16"], 0,
          "24 days = 3 half-lives: (1/2)³ = 1/8.", "24 jours = 3 demi-vies : (1/2)³ = 1/8."),
        m(1, "An alpha particle is", "Une particule alpha est", [w("a helium nucleus", "un noyau d'hélium"), w("an electron", "un électron"), w("a photon", "un photon"), w("a neutron", "un neutron")], 0,
          "An alpha particle has 2 protons and 2 neutrons, like a helium-4 nucleus.", "Une particule alpha compte 2 protons et 2 neutrons, comme un noyau d'hélium 4."),
        m(1, "Pure silicon doped with phosphorus becomes", "Le silicium pur dopé au phosphore devient", [w("an n-type semiconductor", "un semi-conducteur de type n"), w("a p-type semiconductor", "un semi-conducteur de type p"), w("an insulator", "un isolant"), w("a superconductor", "un supraconducteur")], 0,
          "Phosphorus has 5 outer electrons; the extra electron is a free negative carrier: n-type.", "Le phosphore a 5 électrons externes ; l'électron en trop est un porteur négatif libre : type n."),
      ]),
      B("GO.PHY.MOTION", "Motion – further questions (3 marks)", "Mouvement – questions complémentaires (3 points)", "", "", [
        m(1, "A car starts from rest and reaches 20 m s⁻¹ in 8 s with uniform acceleration. Find its acceleration.", "Une voiture part du repos et atteint 20 m s⁻¹ en 8 s avec une accélération constante. Calcule son accélération.", ["2.5 m s⁻²", "160 m s⁻²", "0.4 m s⁻²", "12 m s⁻²"], 0,
          "a = (v − u) ÷ t = 20 ÷ 8 = 2.5 m s⁻².", "a = (v − u) ÷ t = 20 ÷ 8 = 2,5 m s⁻²."),
        m(1, "How far does the same car travel in these 8 s?", "Quelle distance la même voiture parcourt-elle pendant ces 8 s ?", ["80 m", "160 m", "40 m", "20 m"], 0,
          "Distance = area under the speed–time graph = ½ × 20 × 8 = 80 m.", "Distance = aire sous le graphe vitesse–temps = ½ × 20 × 8 = 80 m."),
        m(1, "A stone is dropped from rest and falls freely for 3 s. Find its speed (g = 10 m s⁻²).", "On lâche une pierre sans vitesse ; elle tombe en chute libre pendant 3 s. Calcule sa vitesse (g = 10 m s⁻²).", ["30 m s⁻¹", "45 m s⁻¹", "3.3 m s⁻¹", "90 m s⁻¹"], 0,
          "v = u + gt = 0 + 10 × 3 = 30 m s⁻¹.", "v = v₀ + gt = 0 + 10 × 3 = 30 m s⁻¹."),
      ]),
      B("GO.PHY.FORCES_ENERGY", "Work, energy and power – further questions (2 marks)", "Travail, énergie et puissance – questions complémentaires (2 points)", "", "", [
        m(1, "A 2 kg mass is raised through 5 m. Find its gain in potential energy (g = 10 N kg⁻¹).", "On élève une masse de 2 kg de 5 m. Calcule son gain d'énergie potentielle (g = 10 N kg⁻¹).", ["100 J", "10 J", "50 J", "1 000 J"], 0,
          "Ep = mgh = 2 × 10 × 5 = 100 J.", "Ep = mgh = 2 × 10 × 5 = 100 J."),
        m(1, "A motor does 600 J of work in 12 s. Find its power.", "Un moteur fournit un travail de 600 J en 12 s. Calcule sa puissance.", ["50 W", "7 200 W", "0.02 W", "588 W"], 0,
          "P = W ÷ t = 600 ÷ 12 = 50 W.", "P = W ÷ t = 600 ÷ 12 = 50 W."),
      ]),
      B("PG.PHY.PRESSURE", "Pressure – further questions (2 marks)", "Pression – questions complémentaires (2 points)", "", "", [
        m(1, "Find the pressure due to the water alone at a depth of 5 m (density 1 000 kg m⁻³, g = 10 N kg⁻¹).", "Calcule la pression due à l'eau seule à 5 m de profondeur (masse volumique 1 000 kg m⁻³, g = 10 N kg⁻¹).", ["5.0 × 10⁴ Pa", "5.0 × 10³ Pa", "2.0 × 10³ Pa", "5.0 × 10⁵ Pa"], 0,
          "p = hρg = 5 × 1 000 × 10 = 5.0 × 10⁴ Pa.", "p = hρg = 5 × 1 000 × 10 = 5,0 × 10⁴ Pa."),
        m(1, "A force of 200 N acts evenly on an area of 0.5 m². Find the pressure.", "Une force de 200 N s'exerce uniformément sur une surface de 0,5 m². Calcule la pression.", ["400 Pa", "100 Pa", "200.5 Pa", "0.002 5 Pa"], 0,
          "p = F ÷ A = 200 ÷ 0.5 = 400 Pa.", "p = F ÷ S = 200 ÷ 0,5 = 400 Pa."),
      ]),
      B("GO.PHY.THERMAL", "Thermal physics – further questions (3 marks)", "Physique thermique – questions complémentaires (3 points)", "", "", [
        m(1, "Find the energy needed to warm 2 kg of water by 10 °C (c = 4 200 J kg⁻¹ °C⁻¹).", "Calcule l'énergie nécessaire pour chauffer 2 kg d'eau de 10 °C (c = 4 200 J kg⁻¹ °C⁻¹).", ["84 000 J", "8 400 J", "42 000 J", "840 J"], 0,
          "Q = mcΔθ = 2 × 4 200 × 10 = 84 000 J.", "Q = mcΔθ = 2 × 4 200 × 10 = 84 000 J."),
        m(1, "Which method of heat transfer can take place through a vacuum?", "Quel mode de transfert thermique peut se faire à travers le vide ?", [w("radiation", "le rayonnement"), w("conduction", "la conduction"), w("convection", "la convection"), w("evaporation", "l'évaporation")], 0,
          "Radiation travels as electromagnetic waves and needs no medium.", "Le rayonnement se propage par ondes électromagnétiques et n'a pas besoin de milieu matériel."),
        m(1, "Ice at 0 °C is heated while it melts. During melting, its temperature", "On chauffe de la glace à 0 °C pendant sa fusion. Pendant la fusion, sa température", [w("stays the same", "reste constante"), w("rises steadily", "augmente régulièrement"), w("falls", "diminue"), w("rises then falls", "augmente puis diminue")], 0,
          "The energy supplied is latent heat that breaks bonds, so the temperature stays at 0 °C.", "L'énergie reçue est une chaleur latente qui rompt les liaisons : la température reste à 0 °C."),
      ]),
      B("GO.PHY.WAVES", "Waves and light – further questions (3 marks)", "Ondes et lumière – questions complémentaires (3 points)", "", "", [
        m(1, "A wave has a frequency of 50 Hz and a wavelength of 4 m. Find its speed.", "Une onde a une fréquence de 50 Hz et une longueur d'onde de 4 m. Calcule sa célérité.", ["200 m s⁻¹", "12.5 m s⁻¹", "0.08 m s⁻¹", "54 m s⁻¹"], 0,
          "v = fλ = 50 × 4 = 200 m s⁻¹.", "v = fλ = 50 × 4 = 200 m s⁻¹."),
        m(1, "Which of these is a longitudinal wave?", "Laquelle de ces ondes est longitudinale ?", [w("sound in air", "le son dans l'air"), w("light", "la lumière"), w("radio waves", "les ondes radio"), w("X-rays", "les rayons X")], 0,
          "In sound the air particles vibrate along the direction of travel; the others are electromagnetic (transverse).", "Dans le son, les particules d'air vibrent dans la direction de propagation ; les autres ondes sont électromagnétiques (transversales)."),
        m(1, "The image formed by a plane mirror is", "L'image donnée par un miroir plan est", [w("virtual, upright and the same size", "virtuelle, droite et de même taille"), w("real, inverted and the same size", "réelle, renversée et de même taille"), w("virtual, inverted and smaller", "virtuelle, renversée et plus petite"), w("real, upright and larger", "réelle, droite et plus grande")], 0,
          "Reflected rays only appear to come from behind the mirror, so the image is virtual, upright and the same size.", "Les rayons réfléchis semblent seulement venir de derrière le miroir : l'image est virtuelle, droite et de même taille."),
      ]),
      B("GO.PHY.ELEC", "Electricity – further questions (3 marks)", "Électricité – questions complémentaires (3 points)", "", "", [
        m(1, "A 3 Ω resistor and a 6 Ω resistor are connected in parallel. Find the combined resistance.", "Une résistance de 3 Ω et une de 6 Ω sont montées en parallèle. Calcule la résistance équivalente.", ["2 Ω", "9 Ω", "4.5 Ω", "0.5 Ω"], 0,
          "R = (3 × 6) ÷ (3 + 6) = 18 ÷ 9 = 2 Ω.", "R = (3 × 6) ÷ (3 + 6) = 18 ÷ 9 = 2 Ω."),
        m(1, "A 1 000 W heater is used for 3 hours. How much energy does it use?", "Un radiateur de 1 000 W fonctionne pendant 3 heures. Quelle énergie consomme-t-il ?", ["3 kWh", "3 000 kWh", "0.33 kWh", "1 kWh"], 0,
          "E = P × t = 1 kW × 3 h = 3 kWh.", "E = P × t = 1 kW × 3 h = 3 kWh."),
        m(1, "In a three-pin plug, the fuse is connected in the", "Dans une prise à trois broches, le fusible est placé sur le fil", [w("live wire", "de phase"), w("neutral wire", "neutre"), w("earth wire", "de terre"), w("cable insulation", "de la gaine du câble")], 0,
          "The fuse must cut the live wire so that the appliance is no longer at high voltage when it blows.", "Le fusible doit couper la phase pour que l'appareil ne soit plus sous tension quand il fond."),
      ]),
      B("GO.PHY.ATOMIC", "Atomic physics – further questions (2 marks)", "Physique atomique – questions complémentaires (2 points)", "", "", [
        m(1, "How many neutrons are there in a nucleus of uranium-238 (proton number 92)?", "Combien de neutrons contient un noyau d'uranium 238 (numéro atomique 92) ?", ["146", "92", "238", "330"], 0,
          "Neutrons = nucleon number − proton number = 238 − 92 = 146.", "Neutrons = nombre de masse − numéro atomique = 238 − 92 = 146."),
        m(1, "A radioactive source has a half-life of 6 hours. What fraction of it remains after 18 hours?", "Une source radioactive a une demi-vie de 6 heures. Quelle fraction en reste-t-il au bout de 18 heures ?", ["1/8", "1/3", "1/6", "1/16"], 0,
          "18 h = 3 half-lives, so (1/2)³ = 1/8 remains.", "18 h = 3 demi-vies, donc il reste (1/2)³ = 1/8."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-phy-2", exam: "GCE_O", subject: "PHY", kind: "PAPER", durationMin: 150,
    titleEn: "GCE O Level – Physics (0580) Paper 2, model paper", titleFr: "GCE O Level – Physique (0580) Paper 2, sujet type",
    parts: [
      P("Section I – 6 short structured questions, answer ALL (60 marks)", "Section I – 6 questions structurées courtes, toutes obligatoires (60 points)", [
        B("GO.PHY.MEASURE", "Question 1 – Density (10 marks)", "Question 1 – Masse volumique (10 points)",
          "A stone of mass 150 g is lowered into a measuring cylinder. The water level rises from 40 cm³ to 100 cm³.", "On plonge une pierre de masse 150 g dans une éprouvette graduée. Le niveau d'eau monte de 40 cm³ à 100 cm³.", [
          n(3, 1, "(a) Find the volume of the stone, in cm³.", "(a) Calcule le volume de la pierre, en cm³.", 60, ["V = 100 − 40 = 60 cm³."], ["V = 100 − 40 = 60 cm³."]),
          n(4, 1, "(b) It is given that V = 60 cm³. Find the density of the stone, in g/cm³.", "(b) On admet que V = 60 cm³. Calcule la masse volumique de la pierre, en g/cm³.", 2.5,
            ["ρ = m / V = 150 / 60.", "ρ = 2.5 g/cm³."], ["ρ = m / V = 150 / 60.", "ρ = 2,5 g/cm³."]),
          n(3, 1, "(c) Express 2.5 g/cm³ in kg/m³.", "(c) Exprime 2,5 g/cm³ en kg/m³.", 2500, ["1 g/cm³ = 1 000 kg/m³.", "2.5 g/cm³ = 2 500 kg/m³."], ["1 g/cm³ = 1 000 kg/m³.", "2,5 g/cm³ = 2 500 kg/m³."]),
        ]),
        B("GO.PHY.MOTION", "Question 2 – Motion (10 marks)", "Question 2 – Mouvement (10 points)",
          "A motorbike taxi and its rider (total mass 200 kg) start from rest and accelerate uniformly at 1.5 m/s² for 8 s.", "Une moto-taxi et son conducteur (masse totale 200 kg) partent du repos et accélèrent uniformément à 1,5 m/s² pendant 8 s.", [
          n(3, 1, "(a) Find the speed after 8 s, in m/s.", "(a) Calcule la vitesse au bout de 8 s, en m/s.", 12, ["v = u + at = 0 + 1.5 × 8 = 12 m/s."], ["v = v₀ + at = 0 + 1,5 × 8 = 12 m/s."]),
          n(3, 2, "(b) Find the distance covered in the 8 s, in m.", "(b) Calcule la distance parcourue pendant les 8 s, en m.", 48, ["s = ½at² = ½ × 1.5 × 64.", "s = 48 m."], ["d = ½at² = ½ × 1,5 × 64.", "d = 48 m."]),
          n(2, 1, "(c) Find the resultant force on the motorbike, in N.", "(c) Calcule la force résultante sur la moto, en N.", 300, ["F = ma = 200 × 1.5 = 300 N."], ["F = ma = 200 × 1,5 = 300 N."]),
          n(2, 1, "(d) It is given that v = 12 m/s after 8 s. Find the momentum at that moment, in kg m/s.", "(d) On admet que v = 12 m/s au bout de 8 s. Calcule la quantité de mouvement à cet instant, en kg m/s.", 2400, ["p = mv = 200 × 12 = 2 400 kg m/s."], ["p = mv = 200 × 12 = 2 400 kg m/s."]),
        ]),
        B("GO.PHY.THERMAL", "Question 3 – Heating water (10 marks)", "Question 3 – Chauffer de l'eau (10 points)",
          "A 2 000 W electric kettle heats 1.5 kg of water from 25 °C to 100 °C. Specific heat capacity of water: 4 200 J/kg °C.", "Une bouilloire électrique de 2 000 W chauffe 1,5 kg d'eau de 25 °C à 100 °C. Capacité thermique massique de l'eau : 4 200 J/kg °C.", [
          n(4, 1, "(a) Find the heat absorbed by the water, in J.", "(a) Calcule la chaleur absorbée par l'eau, en J.", 472500,
            ["Q = mcΔθ = 1.5 × 4 200 × 75.", "Q = 472 500 J."], ["Q = mcΔθ = 1,5 × 4 200 × 75.", "Q = 472 500 J."]),
          n(3, 2, "(b) It is given that Q = 472 500 J. Assuming no heat losses, find the heating time, in s.", "(b) On admet que Q = 472 500 J. Sans pertes de chaleur, calcule la durée du chauffage, en s.", 236.25,
            ["t = Q / P = 472 500 / 2 000.", "t = 236.25 s (about 4 min)."], ["t = Q / P = 472 500 / 2 000.", "t = 236,25 s (environ 4 min)."], 0.005),
          mc(3, 1, "(c) Why is the heating element placed at the bottom of the kettle?", "(c) Pourquoi la résistance chauffante est-elle placée au fond de la bouilloire ?", [
            w("Hot water rises and cold water sinks, setting up convection currents", "L'eau chaude monte et l'eau froide descend : des courants de convection s'établissent"),
            w("Heat travels downwards by conduction", "La chaleur descend par conduction"),
            w("Radiation is stronger at the bottom", "Le rayonnement est plus fort au fond"),
            w("To keep the handle cool", "Pour garder la poignée froide")], 0,
            ["Heated water becomes less dense and rises; colder water sinks to be heated in turn."], ["L'eau chauffée devient moins dense et monte ; l'eau plus froide descend pour être chauffée à son tour."]),
        ]),
        B("GO.PHY.ELEC", "Question 4 – Circuit (10 marks)", "Question 4 – Circuit (10 points)",
          "A 12 V battery of negligible internal resistance is connected to a 4 Ω resistor in series with a parallel pair of 6 Ω and 12 Ω resistors. The circuit is shown in the figure below.", "Une pile de 12 V, de résistance interne négligeable, alimente une résistance de 4 Ω en série avec deux résistances en parallèle de 6 Ω et 12 Ω. Le circuit est schématisé sur la figure ci-dessous.", [
          n(3, 1, "(a) Find the resistance of the parallel pair, in Ω.", "(a) Calcule la résistance équivalente des deux résistances en parallèle, en Ω.", 4, ["R = (6 × 12) / (6 + 12) = 72 / 18 = 4 Ω."], ["R = (6 × 12) / (6 + 12) = 72 / 18 = 4 Ω."]),
          n(3, 1, "(b) It is given that the parallel pair is 4 Ω. Find the current from the battery, in A.", "(b) On admet que l'ensemble en parallèle vaut 4 Ω. Calcule le courant débité par la pile, en A.", 1.5, ["Total R = 4 + 4 = 8 Ω.", "I = 12 / 8 = 1.5 A."], ["R totale = 4 + 4 = 8 Ω.", "I = 12 / 8 = 1,5 A."]),
          n(2, 1, "(c) It is given that I = 1.5 A. Find the p.d. across the parallel pair, in V.", "(c) On admet que I = 1,5 A. Calcule la tension aux bornes de l'ensemble en parallèle, en V.", 6, ["V = IR = 1.5 × 4 = 6 V."], ["U = RI = 4 × 1,5 = 6 V."]),
          n(2, 1, "(d) It is given that the p.d. across the parallel pair is 6 V. Find the current in the 6 Ω resistor, in A.", "(d) On admet que la tension aux bornes de l'ensemble en parallèle vaut 6 V. Calcule le courant dans la résistance de 6 Ω, en A.", 1, ["I = V / R = 6 / 6 = 1 A."], ["I = U / R = 6 / 6 = 1 A."]),
        ], G_CIRCUIT),
        B("GO.PHY.ATOMIC", "Question 5 – Radioactivity (10 marks)", "Question 5 – Radioactivité (10 points)",
          "The corrected count rate of a radioactive sample is 800 counts per minute. Its half-life is 5 hours.", "Le taux de comptage corrigé d'un échantillon radioactif est de 800 coups par minute. Sa demi-vie est de 5 heures.", [
          n(3, 1, "(a) Find the count rate after 15 hours, in counts per minute.", "(a) Calcule le taux de comptage au bout de 15 heures, en coups par minute.", 100, ["15 h = 3 half-lives.", "800 → 400 → 200 → 100 counts/min."], ["15 h = 3 demi-vies.", "800 → 400 → 200 → 100 coups/min."]),
          n(3, 2, "(b) How many hours does it take for the count rate to fall to 50 counts per minute?", "(b) Au bout de combien d'heures le taux tombe-t-il à 50 coups par minute ?", 20, ["800 / 50 = 16 = 2⁴: 4 half-lives.", "4 × 5 h = 20 h."], ["800 / 50 = 16 = 2⁴ : 4 demi-vies.", "4 × 5 h = 20 h."]),
          mc(2, 1, "(c) Which radiation is the most penetrating?", "(c) Quel rayonnement est le plus pénétrant ?", [w("gamma", "gamma"), w("alpha", "alpha"), w("beta", "bêta"), w("all are equal", "tous sont égaux")], 0,
            ["Gamma rays pass through several centimetres of lead; alpha is stopped by paper."], ["Les rayons gamma traversent plusieurs centimètres de plomb ; l'alpha est arrêté par une feuille de papier."]),
          t(2, 1, "(d) True or false: the background count must be subtracted from each reading before working out the half-life.", "(d) Vrai ou faux : il faut soustraire le bruit de fond de chaque mesure avant de déterminer la demi-vie.", true,
            ["True: only the sample's own activity halves every half-life."], ["Vrai : seule l'activité propre de l'échantillon est divisée par deux à chaque demi-vie."]),
        ]),
        B("GO.PHY.WAVES", "Question 6 – Refraction (10 marks)", "Question 6 – Réfraction (10 points)",
          "A ray of light passes from air into a glass block of refractive index 1.5. The angle of incidence is 40°. The figure below shows the path of the ray through the block (n: refractive index; r: angle of refraction).", "Un rayon lumineux passe de l'air dans un bloc de verre d'indice 1,5. L'angle d'incidence vaut 40°. La figure ci-dessous montre le trajet du rayon à travers le bloc (n : indice de réfraction ; r : angle de réfraction).", [
          n(4, 2, "(a) Find the angle of refraction, in degrees to 1 decimal place.", "(a) Calcule l'angle de réfraction, en degrés au dixième.", 25.4,
            ["sin r = sin 40° / 1.5 = 0.6428 / 1.5 = 0.4285.", "r = sin⁻¹ 0.4285 ≈ 25.4°."], ["sin r = sin 40° / 1,5 = 0,6428 / 1,5 = 0,4285.", "r = sin⁻¹ 0,4285 ≈ 25,4°."], 0.004),
          n(4, 2, "(b) Find the critical angle of the glass, in degrees to 1 decimal place.", "(b) Calcule l'angle critique du verre, en degrés au dixième.", 41.8,
            ["sin c = 1 / n = 1 / 1.5 = 0.6667.", "c ≈ 41.8°."], ["sin c = 1 / n = 1 / 1,5 = 0,6667.", "c ≈ 41,8°."], 0.003),
          t(2, 1, "(c) True or false: light slows down when it enters the glass.", "(c) Vrai ou faux : la lumière ralentit en entrant dans le verre.", true,
            ["True: v = c / n = 3 × 10⁸ / 1.5 = 2 × 10⁸ m/s."], ["Vrai : v = c / n = 3 × 10⁸ / 1,5 = 2 × 10⁸ m/s."]),
        ], G_REFRACT),
      ]),
      P("Section II – 2 longer questions, answer ALL (40 marks)", "Section II – 2 questions longues, toutes obligatoires (40 points)", [
        B("GO.PHY.FORCES_ENERGY", "Question 7 – Energy and moments (20 marks)", "Question 7 – Énergie et moments (20 points)",
          "A small hydroelectric station on a river in the West Region uses water falling through a height of 50 m at a rate of 200 kg per second. Take g = 10 N/kg.",
          "Une petite centrale hydroélectrique sur une rivière de la région de l'Ouest utilise de l'eau qui tombe d'une hauteur de 50 m, avec un débit de 200 kg par seconde. Prends g = 10 N/kg.", [
          n(5, 2, "(a) Find the potential energy lost by the water each second, in W (J/s).", "(a) Calcule l'énergie potentielle perdue par l'eau chaque seconde, en W (J/s).", 100000,
            ["Energy per second = mgh per second = 200 × 10 × 50.", "= 100 000 J/s = 100 000 W."], ["Énergie par seconde = mgh par seconde = 200 × 10 × 50.", "= 100 000 J/s = 100 000 W."]),
          n(4, 1, "(b) It is given that the input power is 100 kW. The station is 80 % efficient. Find the electrical power output, in kW.", "(b) On admet que la puissance reçue est 100 kW. La centrale a un rendement de 80 %. Calcule la puissance électrique fournie, en kW.", 80,
            ["Output = 0.8 × 100 kW.", "= 80 kW."], ["Puissance fournie = 0,8 × 100 kW.", "= 80 kW."]),
          n(4, 1, "(c) It is given that the output is 80 kW. Find the electrical energy supplied in 10 hours, in kWh.", "(c) On admet que la puissance fournie est 80 kW. Calcule l'énergie électrique fournie en 10 heures, en kWh.", 800,
            ["E = Pt = 80 kW × 10 h.", "E = 800 kWh."], ["E = Pt = 80 kW × 10 h.", "E = 800 kWh."]),
          es(2, "(d) Describe an experiment to verify the principle of moments using a metre rule, a pivot and known masses. State what you measure and how you conclude.", "(d) Décris une expérience qui vérifie le principe des moments avec une règle d'un mètre, un pivot et des masses connues. Indique ce que tu mesures et comment tu conclus.", sci(4, 1, 2),
            ["Balance the metre rule at its centre of gravity on the pivot.", "Hang known masses on both sides and move them until the rule is balanced again.", "Measure each distance from the pivot and work out each moment (weight × distance).", "Repeat for several arrangements: clockwise moments equal anticlockwise moments each time."],
            ["Équilibrer la règle sur le pivot, à son centre de gravité.", "Suspendre des masses connues de chaque côté et les déplacer jusqu'à rétablir l'équilibre.", "Mesurer chaque distance au pivot et calculer chaque moment (poids × distance).", "Recommencer avec plusieurs dispositions : à chaque fois, la somme des moments horaires égale celle des moments antihoraires."]),
        ]),
        B("GO.PHY.MAGNET", "Question 8 – Transformers and induction (20 marks)", "Question 8 – Transformateurs et induction (20 points)",
          "A phone charger contains a step-down transformer that changes the 230 V mains to 11.5 V. The primary coil has 2 000 turns. The figure below shows the transformer (Np, Ns: numbers of turns; Vp, Vs: primary and secondary voltages).", "Un chargeur de téléphone contient un transformateur abaisseur qui transforme le secteur de 230 V en 11,5 V. Le primaire compte 2 000 spires. La figure ci-dessous représente le transformateur (Np, Ns : nombres de spires ; Vp, Vs : tensions primaire et secondaire, notées aussi Up et Us).", [
          n(4, 1, "(a) Find the number of turns on the secondary coil.", "(a) Calcule le nombre de spires du secondaire.", 100,
            ["Ns / Np = Vs / Vp, so Ns = 2 000 × 11.5 / 230.", "Ns = 100 turns."], ["Ns / Np = Us / Up, donc Ns = 2 000 × 11,5 / 230.", "Ns = 100 spires."]),
          n(4, 2, "(b) The transformer is ideal and the secondary current is 2 A. Find the primary current, in A.", "(b) Le transformateur est parfait et le courant secondaire vaut 2 A. Calcule le courant primaire, en A.", 0.1,
            ["Power in = power out: 230 × Ip = 11.5 × 2 = 23 W.", "Ip = 23 / 230 = 0.1 A."], ["Puissance reçue = puissance fournie : 230 × Ip = 11,5 × 2 = 23 W.", "Ip = 23 / 230 = 0,1 A."]),
          n(4, 2, "(c) A real transformer gives 23 W output with an efficiency of 90 %. Find the input power, in W, to 2 decimal places.", "(c) Un transformateur réel fournit 23 W avec un rendement de 90 %. Calcule la puissance reçue, en W, au centième.", 25.56,
            ["Input = output / efficiency = 23 / 0.9.", "Input ≈ 25.56 W."], ["Puissance reçue = puissance fournie / rendement = 23 / 0,9.", "Puissance reçue ≈ 25,56 W."], 0.002),
          es(2, "(d) Describe an experiment, using a coil, a bar magnet and a sensitive galvanometer, to show that a changing magnetic field induces an e.m.f. State two factors that increase the induced e.m.f.", "(d) Décris une expérience, avec une bobine, un aimant droit et un galvanomètre sensible, qui montre qu'un champ magnétique variable induit une f.é.m. Cite deux facteurs qui augmentent la f.é.m. induite.", sci(5, 1, 2),
            ["Connect the coil to the galvanometer; no deflection while the magnet is still.", "Push the magnet into the coil: the needle deflects; pull it out: it deflects the other way.", "Hold the magnet still inside the coil: no deflection, so only a changing field induces an e.m.f.", "The e.m.f. increases with a faster movement, a stronger magnet or more turns on the coil."],
            ["Relier la bobine au galvanomètre ; aucune déviation quand l'aimant est immobile.", "Enfoncer l'aimant dans la bobine : l'aiguille dévie ; le retirer : elle dévie dans l'autre sens.", "Aimant immobile dans la bobine : aucune déviation, donc seul un champ variable induit une f.é.m.", "La f.é.m. augmente avec un mouvement plus rapide, un aimant plus puissant ou plus de spires."]),
        ], G_TRANSFO),
      ]),
    ],
  }),
];

// ─── Chemistry 0515 ────────────────────────────────────────────────────────────────────────────────────────────
const CHI: PaperSeed[] = [
  paper({
    id: "paper-gce_o-chi-1", exam: "GCE_O", subject: "CHI", kind: "PAPER", durationMin: 90,
    titleEn: "GCE O Level – Chemistry (0515) Paper 1, model paper", titleFr: "GCE O Level – Chimie (0515) Paper 1, sujet type",
    parts: [p1(50, [
      B("GO.CHEM.ATOMS", "Atomic structure (4 marks)", "Structure de l'atome (4 points)", "", "", [
        m(1, "How many neutrons are in an atom of chlorine-37 (atomic number 17)?", "Combien de neutrons contient un atome de chlore 37 (numéro atomique 17) ?", ["20", "17", "37", "54"], 0,
          "Neutrons = mass number − atomic number = 37 − 17 = 20.", "Neutrons = nombre de masse − numéro atomique = 37 − 17 = 20."),
        m(1, "Isotopes of an element have the same number of", "Les isotopes d'un élément ont le même nombre de", [w("protons but different numbers of neutrons", "protons mais des nombres de neutrons différents"), w("neutrons but different numbers of protons", "neutrons mais des nombres de protons différents"), w("nucleons", "nucléons"), w("neutrons and protons", "neutrons et protons")], 0,
          "Same element means same atomic number (protons); the mass numbers differ.", "Même élément signifie même numéro atomique (protons) ; les nombres de masse diffèrent."),
        m(2, "Chlorine is 75 % chlorine-35 and 25 % chlorine-37. What is its relative atomic mass?", "Le chlore contient 75 % de chlore 35 et 25 % de chlore 37. Quelle est sa masse atomique relative ?", ["35.5", "36", "35", "37.5"], 0,
          "Ar = 0.75 × 35 + 0.25 × 37 = 26.25 + 9.25 = 35.5.", "Ar = 0,75 × 35 + 0,25 × 37 = 26,25 + 9,25 = 35,5."),
        m(1, "What is the electronic configuration of magnesium (Z = 12)?", "Quelle est la configuration électronique du magnésium (Z = 12) ?", ["2,8,2", "2,10", "2,8,1,1", "2,2,8"], 0,
          "Shells hold 2, then 8, then the remaining 2 electrons.", "Les couches reçoivent 2, puis 8, puis les 2 électrons restants."),
      ]),
      B("GO.CHEM.BONDING", "Bonding and formulae (3 marks)", "Liaisons et formules (3 points)", "", "", [
        m(1, "The bonding in sodium chloride is", "La liaison dans le chlorure de sodium est", [w("ionic", "ionique"), w("covalent", "covalente"), w("metallic", "métallique"), w("hydrogen bonding", "une liaison hydrogène")], 0,
          "Na gives one electron to Cl, forming Na⁺ and Cl⁻ ions.", "Na cède un électron à Cl : il se forme les ions Na⁺ et Cl⁻."),
        m(2, "How many shared pairs of electrons are in a nitrogen molecule, N₂?", "Combien de doublets liants contient une molécule de diazote N₂ ?", ["3", "1", "2", "5"], 0,
          "Each N needs 3 more electrons: a triple bond, so 3 shared pairs.", "Chaque N a besoin de 3 électrons : liaison triple, donc 3 doublets partagés."),
        m(1, "What is the formula of aluminium oxide?", "Quelle est la formule de l'oxyde d'aluminium ?", ["Al₂O₃", "AlO", "Al₃O₂", "AlO₂"], 0,
          "Al³⁺ and O²⁻: 2 × (+3) + 3 × (−2) = 0, so Al₂O₃.", "Al³⁺ et O²⁻ : 2 × (+3) + 3 × (−2) = 0, donc Al₂O₃."),
      ]),
      B("PG.CHEM.PERIODIC", "The periodic table (3 marks)", "Le tableau périodique (3 points)", "", "", [
        m(1, "Elements in the same group of the periodic table have the same", "Les éléments d'un même groupe du tableau périodique ont le même", [w("number of outer-shell electrons", "nombre d'électrons sur la couche externe"), w("number of shells", "nombre de couches"), w("mass number", "nombre de masse"), w("number of neutrons", "nombre de neutrons")], 0,
          "The group number gives the number of outer electrons, hence similar chemistry.", "Le numéro de groupe donne le nombre d'électrons externes, d'où une chimie semblable."),
        m(1, "Which halogen is the most reactive?", "Quel halogène est le plus réactif ?", [w("fluorine", "le fluor"), w("chlorine", "le chlore"), w("bromine", "le brome"), w("iodine", "l'iode")], 0,
          "Reactivity of the halogens decreases down the group; fluorine is at the top.", "La réactivité des halogènes diminue vers le bas du groupe ; le fluor est en haut."),
        m(1, "The noble gases are unreactive because", "Les gaz nobles sont peu réactifs parce que", [w("their outer shells are full", "leur couche externe est complète"), w("they are gases", "ce sont des gaz"), w("they have no electrons", "ils n'ont pas d'électrons"), w("they are very dense", "ils sont très denses")], 0,
          "A full outer shell is stable, so they neither gain, lose nor share electrons easily.", "Une couche externe complète est stable : ils ne gagnent, ne perdent ni ne partagent facilement d'électrons."),
      ]),
      B("GO.CHEM.MOLE", "The mole (4 marks)", "La mole (4 points)", "", "", [
        m(1, "What is the molar mass of calcium carbonate, CaCO₃? (Ca = 40, C = 12, O = 16)", "Quelle est la masse molaire du carbonate de calcium, CaCO₃ ? (Ca = 40, C = 12, O = 16)", ["100 g/mol", "68 g/mol", "84 g/mol", "116 g/mol"], 0,
          "40 + 12 + 3 × 16 = 100 g/mol.", "40 + 12 + 3 × 16 = 100 g/mol."),
        m(1, "How many moles are in 11 g of carbon dioxide? (C = 12, O = 16)", "Combien de moles y a-t-il dans 11 g de dioxyde de carbone ? (C = 12, O = 16)", ["0.25", "0.5", "4", "2.5"], 0,
          "M(CO₂) = 44 g/mol; n = 11 / 44 = 0.25 mol.", "M(CO₂) = 44 g/mol ; n = 11 / 44 = 0,25 mol."),
        m(1, "What volume does 0.5 mol of a gas occupy at room temperature and pressure (24 dm³/mol)?", "Quel volume occupe 0,5 mol d'un gaz dans les conditions ordinaires (24 dm³/mol) ?", ["12 dm³", "48 dm³", "24 dm³", "11.2 dm³"], 0,
          "V = n × Vm = 0.5 × 24 = 12 dm³.", "V = n × Vm = 0,5 × 24 = 12 dm³."),
        m(2, "4 g of sodium hydroxide (M = 40 g/mol) is dissolved to make 250 cm³ of solution. What is the concentration?", "On dissout 4 g d'hydroxyde de sodium (M = 40 g/mol) pour obtenir 250 cm³ de solution. Quelle est la concentration ?", ["0.4 mol/dm³", "0.1 mol/dm³", "1.6 mol/dm³", "0.016 mol/dm³"], 0,
          "n = 4 / 40 = 0.1 mol; c = 0.1 / 0.25 = 0.4 mol/dm³.", "n = 4 / 40 = 0,1 mol ; c = 0,1 / 0,25 = 0,4 mol/dm³."),
      ]),
      B("GO.CHEM.ACIDS", "Acids, bases and salts (4 marks)", "Acides, bases et sels (4 points)", "", "", [
        m(1, "A solution has a pH of 2. It is", "Une solution a un pH de 2. Elle est", [w("strongly acidic", "fortement acide"), w("weakly acidic", "faiblement acide"), w("neutral", "neutre"), w("strongly alkaline", "fortement basique")], 0,
          "pH well below 7 means strongly acidic.", "Un pH très inférieur à 7 signifie fortement acide."),
        m(1, "An acid reacts with a carbonate. The gas given off turns limewater milky. The gas is", "Un acide réagit avec un carbonate. Le gaz dégagé trouble l'eau de chaux. Ce gaz est", [w("carbon dioxide", "le dioxyde de carbone"), w("hydrogen", "le dihydrogène"), w("oxygen", "le dioxygène"), w("chlorine", "le dichlore")], 0,
          "Acid + carbonate → salt + water + CO₂; CO₂ turns limewater milky.", "Acide + carbonate → sel + eau + CO₂ ; le CO₂ trouble l'eau de chaux."),
        m(1, "A salt gives a lilac flame in a flame test. Which metal ion is present?", "Un sel donne une flamme lilas au test de flamme. Quel ion métallique contient-il ?", [w("potassium", "potassium"), w("sodium", "sodium"), w("calcium", "calcium"), w("copper", "cuivre")], 0,
          "K⁺ gives lilac; Na⁺ yellow, Ca²⁺ brick-red, Cu²⁺ blue-green.", "K⁺ donne du lilas ; Na⁺ du jaune, Ca²⁺ du rouge brique, Cu²⁺ du bleu-vert."),
        m(2, "Which method is used to prepare the insoluble salt barium sulfate?", "Quelle méthode utilise-t-on pour préparer le sel insoluble sulfate de baryum ?", [w("precipitation", "la précipitation"), w("titration", "le titrage"), w("excess metal and filtration", "le métal en excès puis filtration"), w("crystallisation from the acid alone", "la cristallisation à partir de l'acide seul")], 0,
          "Mix solutions of a soluble barium salt and a soluble sulfate; filter, wash and dry the precipitate.", "On mélange une solution d'un sel de baryum soluble et une solution d'un sulfate soluble ; on filtre, lave et sèche le précipité."),
      ]),
      B("GO.CHEM.REDOX", "Redox and electrolysis (4 marks)", "Oxydoréduction et électrolyse (4 points)", "", "", [
        m(2, "What is the oxidation number of manganese in KMnO₄?", "Quel est le nombre d'oxydation du manganèse dans KMnO₄ ?", ["+7", "+4", "+2", "−1"], 0,
          "+1 + x + 4(−2) = 0, so x = +7.", "+1 + x + 4(−2) = 0, donc x = +7."),
        m(1, "Oxidation is", "L'oxydation est", [w("loss of electrons", "une perte d'électrons"), w("gain of electrons", "un gain d'électrons"), w("gain of hydrogen", "un gain d'hydrogène"), w("loss of oxygen", "une perte d'oxygène")], 0,
          "OIL RIG: Oxidation Is Loss of electrons.", "Oxydation = perte d'électrons ; réduction = gain d'électrons."),
        m(1, "Chlorine water added to potassium bromide solution turns it orange. This shows that", "De l'eau de chlore ajoutée à une solution de bromure de potassium la colore en orange. Cela montre que", [w("chlorine is more reactive than bromine", "le chlore est plus réactif que le brome"), w("bromine is more reactive than chlorine", "le brome est plus réactif que le chlore"), w("potassium is oxidised", "le potassium est oxydé"), w("no reaction occurs", "il n'y a pas de réaction")], 0,
          "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂: chlorine displaces bromine.", "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂ : le chlore déplace le brome."),
        m(1, "In the electrolysis of molten sodium chloride, what forms at the cathode?", "Dans l'électrolyse du chlorure de sodium fondu, que se forme-t-il à la cathode ?", [w("sodium", "du sodium"), w("chlorine", "du dichlore"), w("hydrogen", "du dihydrogène"), w("oxygen", "du dioxygène")], 0,
          "Na⁺ ions gain electrons at the cathode: Na⁺ + e⁻ → Na.", "Les ions Na⁺ gagnent des électrons à la cathode : Na⁺ + e⁻ → Na."),
      ]),
      B("PG.CHEM.METALS", "Metals (2 marks)", "Métaux (2 points)", "", "", [
        m(1, "For iron to rust, it needs", "Pour rouiller, le fer a besoin", [w("both water and oxygen", "à la fois d'eau et de dioxygène"), w("water only", "d'eau seulement"), w("oxygen only", "de dioxygène seulement"), w("carbon dioxide only", "de dioxyde de carbone seulement")], 0,
          "Rust is hydrated iron(III) oxide: both air (oxygen) and water are needed.", "La rouille est un oxyde de fer(III) hydraté : il faut de l'air (dioxygène) et de l'eau."),
        m(1, "In the blast furnace, the main reducing agent of iron(III) oxide is", "Dans le haut fourneau, le principal réducteur de l'oxyde de fer(III) est", [w("carbon monoxide", "le monoxyde de carbone"), w("limestone", "le calcaire"), w("oxygen", "le dioxygène"), w("slag", "le laitier")], 0,
          "Fe₂O₃ + 3CO → 2Fe + 3CO₂.", "Fe₂O₃ + 3CO → 2Fe + 3CO₂."),
      ]),
      B("GO.CHEM.ORGANIC", "Organic chemistry (4 marks)", "Chimie organique (4 points)", "", "", [
        m(1, "What is the general formula of the alkanes?", "Quelle est la formule générale des alcanes ?", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁OH"], 0,
          "Alkanes are saturated: CₙH₂ₙ₊₂ (methane CH₄, ethane C₂H₆…).", "Les alcanes sont saturés : CₙH₂ₙ₊₂ (méthane CH₄, éthane C₂H₆…)."),
        m(1, "Which test shows that a hydrocarbon is an alkene?", "Quel test montre qu'un hydrocarbure est un alcène ?", [w("It decolourises bromine water", "Il décolore l'eau de brome"), w("It turns limewater milky", "Il trouble l'eau de chaux"), w("It relights a glowing splint", "Il rallume une bûchette incandescente"), w("It gives a pop with a lighted splint", "Il produit une détonation avec une flamme")], 0,
          "The C=C double bond adds bromine, so the orange colour disappears.", "La double liaison C=C fixe le brome : la couleur orange disparaît."),
        m(1, "The functional group of the alcohols is", "Le groupe fonctionnel des alcools est", ["−OH", "−COOH", "C=C", "−CHO"], 0,
          "Alcohols such as ethanol, C₂H₅OH, contain the hydroxyl group −OH.", "Les alcools comme l'éthanol, C₂H₅OH, contiennent le groupe hydroxyle −OH."),
        m(2, "How many structural isomers does C₄H₁₀ have?", "Combien d'isomères de constitution C₄H₁₀ possède-t-il ?", ["2", "1", "3", "4"], 0,
          "Butane and 2-methylpropane.", "Le butane et le 2-méthylpropane."),
      ]),
      B("GO.CHEM.ENERGY_SOILS", "Energetics, rates, soils and fertilisers (4 marks)", "Énergétique, vitesses, sols et engrais (4 points)", "", "", [
        m(1, "For an exothermic reaction, ΔH is", "Pour une réaction exothermique, ΔH est", [w("negative", "négatif"), w("positive", "positif"), w("zero", "nul"), w("always greater than 100 kJ", "toujours supérieur à 100 kJ")], 0,
          "Heat is given out, so the products have less energy: ΔH < 0.", "De la chaleur est libérée, les produits ont moins d'énergie : ΔH < 0."),
        m(1, "Raising the temperature increases the rate of a reaction mainly because", "Élever la température augmente la vitesse d'une réaction surtout parce que", [w("particles collide more often and with more energy", "les particules se heurtent plus souvent et avec plus d'énergie"), w("the activation energy increases", "l'énergie d'activation augmente"), w("more product is formed at equilibrium", "il se forme plus de produit à l'équilibre"), w("the catalyst is used up", "le catalyseur est consommé")], 0,
          "More collisions have at least the activation energy, so more are successful.", "Davantage de chocs atteignent l'énergie d'activation : plus de chocs efficaces."),
        m(2, "What is the percentage by mass of nitrogen in ammonium nitrate, NH₄NO₃? (N = 14, H = 1, O = 16)", "Quel est le pourcentage massique d'azote dans le nitrate d'ammonium, NH₄NO₃ ? (N = 14, H = 1, O = 16)", ["35 %", "17.5 %", "28 %", "60 %"], 0,
          "M = 80 g/mol with 2 × 14 = 28 g of N: 28 / 80 × 100 = 35 %.", "M = 80 g/mol avec 2 × 14 = 28 g de N : 28 / 80 × 100 = 35 %."),
        m(1, "A farmer's soil is too acidic. What should be added?", "Le sol d'un agriculteur est trop acide. Que faut-il ajouter ?", [w("lime (calcium hydroxide)", "de la chaux (hydroxyde de calcium)"), w("ammonium sulfate", "du sulfate d'ammonium"), w("sulfur", "du soufre"), w("dilute acid", "un acide dilué")], 0,
          "Lime is a base that neutralises the acid in the soil.", "La chaux est une base qui neutralise l'acidité du sol."),
      ]),
      B("GO.CHEM.ATOMS", "Atomic structure – further questions (2 marks)", "Structure de l'atome – questions complémentaires (2 points)", "", "", [
        m(1, "What is the electron arrangement of magnesium (proton number 12)?", "Quelle est la répartition électronique du magnésium (numéro atomique 12) ?", ["2, 8, 2", "2, 10", "2, 8, 1, 1", "8, 2, 2"], 0,
          "12 electrons fill the shells 2, then 8, then 2.", "Les 12 électrons remplissent les couches : 2, puis 8, puis 2."),
        m(1, "Isotopes of an element have different numbers of", "Les isotopes d'un élément diffèrent par leur nombre", [w("neutrons", "de neutrons"), w("protons", "de protons"), w("electrons", "d'électrons"), w("electron shells", "de couches électroniques")], 0,
          "Isotopes have the same proton number but different nucleon numbers, so different numbers of neutrons.", "Les isotopes ont le même numéro atomique mais des nombres de masse différents, donc des nombres de neutrons différents."),
      ]),
      B("GO.CHEM.BONDING", "Bonding – further questions (2 marks)", "Liaisons – questions complémentaires (2 points)", "", "", [
        m(1, "What type of bonding is found in sodium chloride?", "Quel type de liaison trouve-t-on dans le chlorure de sodium ?", [w("ionic", "ionique"), w("covalent", "covalente"), w("metallic", "métallique"), w("hydrogen bonding", "liaison hydrogène")], 0,
          "Sodium gives one electron to chlorine, forming Na⁺ and Cl⁻ ions held by electrostatic attraction.", "Le sodium cède un électron au chlore : les ions Na⁺ et Cl⁻ sont liés par attraction électrostatique."),
        m(1, "What is the formula of aluminium oxide?", "Quelle est la formule de l'oxyde d'aluminium ?", ["Al₂O₃", "AlO", "Al₃O₂", "AlO₃"], 0,
          "Al³⁺ and O²⁻: two Al³⁺ (6+) balance three O²⁻ (6−), giving Al₂O₃.", "Al³⁺ et O²⁻ : deux Al³⁺ (6+) équilibrent trois O²⁻ (6−), d'où Al₂O₃."),
      ]),
      B("GO.CHEM.MOLE", "The mole – further questions (3 marks)", "La mole – questions complémentaires (3 points)", "", "", [
        m(1, "Find the molar mass of calcium carbonate, CaCO₃ (Ca = 40, C = 12, O = 16).", "Calcule la masse molaire du carbonate de calcium, CaCO₃ (Ca = 40, C = 12, O = 16).", ["100 g mol⁻¹", "68 g mol⁻¹", "84 g mol⁻¹", "116 g mol⁻¹"], 0,
          "M = 40 + 12 + 3 × 16 = 100 g mol⁻¹.", "M = 40 + 12 + 3 × 16 = 100 g mol⁻¹."),
        m(1, "How many moles are there in 4.4 g of carbon dioxide (C = 12, O = 16)?", "Combien de moles y a-t-il dans 4,4 g de dioxyde de carbone (C = 12, O = 16) ?", ["0.1 mol", "0.2 mol", "10 mol", "4.4 mol"], 0,
          "M(CO₂) = 44 g mol⁻¹, so n = 4.4 ÷ 44 = 0.1 mol.", "M(CO₂) = 44 g mol⁻¹, donc n = 4,4 ÷ 44 = 0,1 mol."),
        m(2, "0.5 mol of sodium hydroxide is dissolved to make 250 cm³ of solution. Find the concentration.", "On dissout 0,5 mol d'hydroxyde de sodium pour obtenir 250 cm³ de solution. Calcule la concentration.", ["2.0 mol dm⁻³", "0.125 mol dm⁻³", "0.5 mol dm⁻³", "125 mol dm⁻³"], 0,
          "250 cm³ = 0.25 dm³, so c = 0.5 ÷ 0.25 = 2.0 mol dm⁻³.", "250 cm³ = 0,25 dm³, donc c = 0,5 ÷ 0,25 = 2,0 mol dm⁻³."),
      ]),
      B("GO.CHEM.ACIDS", "Acids, bases and salts – further questions (3 marks)", "Acides, bases et sels – questions complémentaires (3 points)", "", "", [
        m(1, "Which pH value is most likely for a solution of a weak acid such as ethanoic acid?", "Quel pH est le plus probable pour une solution d'un acide faible comme l'acide éthanoïque ?", ["5", "1", "7", "12"], 0,
          "A weak acid is only partly ionised, so its pH is a little below 7, about 4 to 6.", "Un acide faible n'est que partiellement ionisé : son pH est un peu inférieur à 7, vers 4 à 6."),
        m(1, "Which salt forms when hydrochloric acid neutralises potassium hydroxide?", "Quel sel se forme quand l'acide chlorhydrique neutralise l'hydroxyde de potassium ?", [w("potassium chloride", "le chlorure de potassium"), w("potassium hydride", "l'hydrure de potassium"), w("potassium chlorate", "le chlorate de potassium"), w("hydrogen chloride", "le chlorure d'hydrogène")], 0,
          "HCl + KOH → KCl + H₂O: the salt is potassium chloride.", "HCl + KOH → KCl + H₂O : le sel est le chlorure de potassium."),
        m(1, "An acid reacts with a carbonate. The gas given off turns limewater milky. The gas is", "Un acide réagit avec un carbonate. Le gaz dégagé trouble l'eau de chaux. Ce gaz est", [w("carbon dioxide", "le dioxyde de carbone"), w("hydrogen", "le dihydrogène"), w("oxygen", "le dioxygène"), w("chlorine", "le dichlore")], 0,
          "Acid + carbonate → salt + water + carbon dioxide; CO₂ turns limewater milky.", "Acide + carbonate → sel + eau + dioxyde de carbone ; le CO₂ trouble l'eau de chaux."),
      ]),
      B("GO.CHEM.REDOX", "Redox and electrolysis – further questions (2 marks)", "Oxydoréduction et électrolyse – questions complémentaires (2 points)", "", "", [
        m(1, "In terms of electrons, oxidation is", "En termes d'électrons, une oxydation est", [w("a loss of electrons", "une perte d'électrons"), w("a gain of electrons", "un gain d'électrons"), w("a sharing of electrons", "une mise en commun d'électrons"), w("a gain of protons", "un gain de protons")], 0,
          "OIL RIG: Oxidation Is Loss, Reduction Is Gain of electrons.", "Une oxydation est une perte d'électrons, une réduction un gain d'électrons."),
        m(1, "Molten lead(II) bromide is electrolysed with inert electrodes. What forms at the cathode?", "On électrolyse du bromure de plomb(II) fondu avec des électrodes inertes. Que se forme-t-il à la cathode ?", [w("lead", "du plomb"), w("bromine", "du dibrome"), w("hydrogen", "du dihydrogène"), w("oxygen", "du dioxygène")], 0,
          "Positive Pb²⁺ ions move to the cathode and gain electrons: Pb²⁺ + 2e⁻ → Pb.", "Les ions Pb²⁺ migrent vers la cathode et gagnent des électrons : Pb²⁺ + 2e⁻ → Pb."),
      ]),
      B("GO.CHEM.ORGANIC", "Organic chemistry – further questions (3 marks)", "Chimie organique – questions complémentaires (3 points)", "", "", [
        m(1, "What is the general formula of the alkanes?", "Quelle est la formule générale des alcanes ?", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁OH"], 0,
          "Alkanes are saturated: CₙH₂ₙ₊₂ (for example CH₄, C₂H₆).", "Les alcanes sont saturés : CₙH₂ₙ₊₂ (par exemple CH₄, C₂H₆)."),
        m(1, "Which observation shows that a hydrocarbon is unsaturated?", "Quelle observation montre qu'un hydrocarbure est insaturé ?", [w("it decolourises bromine water", "il décolore l'eau de brome"), w("it turns limewater milky", "il trouble l'eau de chaux"), w("it burns with a blue flame", "il brûle avec une flamme bleue"), w("it turns blue litmus red", "il rougit le papier de tournesol bleu")], 0,
          "The C=C double bond adds bromine, so the orange bromine water becomes colourless.", "La double liaison C=C fixe le brome : l'eau de brome orange se décolore."),
        m(1, "Ethanol is made from glucose by fermentation using", "On fabrique l'éthanol à partir du glucose par fermentation grâce à", [w("yeast", "la levure"), w("nickel", "le nickel"), w("concentrated sulfuric acid", "l'acide sulfurique concentré"), w("bromine", "le brome")], 0,
          "Enzymes in yeast convert glucose into ethanol and carbon dioxide without air.", "Les enzymes de la levure transforment le glucose en éthanol et dioxyde de carbone, à l'abri de l'air."),
      ]),
      B("GO.CHEM.ENERGY_SOILS", "Energetics, rates and fertilisers – further questions (3 marks)", "Énergétique, vitesses et engrais – questions complémentaires (3 points)", "", "", [
        m(1, "For an exothermic reaction, the enthalpy change ΔH is", "Pour une réaction exothermique, la variation d'enthalpie ΔH est", [w("negative", "négative"), w("positive", "positive"), w("zero", "nulle"), w("always 1 kJ", "toujours égale à 1 kJ")], 0,
          "Energy is given out to the surroundings, so the products have less energy: ΔH < 0.", "De l'énergie est cédée au milieu extérieur : les produits ont moins d'énergie, ΔH < 0."),
        m(1, "Raising the temperature increases the rate of a reaction mainly because the particles", "Élever la température augmente la vitesse d'une réaction surtout parce que les particules", [w("collide more often and with more energy", "se heurtent plus souvent et avec plus d'énergie"), w("become larger", "deviennent plus grosses"), w("become more concentrated", "deviennent plus concentrées"), w("lose their charge", "perdent leur charge")], 0,
          "Faster particles collide more often and more of the collisions exceed the activation energy.", "Les particules plus rapides se heurtent plus souvent et plus de chocs dépassent l'énergie d'activation."),
        m(1, "Which compound is used mainly as a nitrogen fertiliser?", "Quel composé sert surtout d'engrais azoté ?", [w("ammonium nitrate", "le nitrate d'ammonium"), w("potassium chloride", "le chlorure de potassium"), w("calcium phosphate", "le phosphate de calcium"), w("calcium carbonate", "le carbonate de calcium")], 0,
          "NH₄NO₃ contains nitrogen in both ions; the others supply K, P or neutralise soil acidity.", "NH₄NO₃ contient de l'azote dans ses deux ions ; les autres apportent K, P ou corrigent l'acidité du sol."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-chi-2", exam: "GCE_O", subject: "CHI", kind: "PAPER", durationMin: 150,
    titleEn: "GCE O Level – Chemistry (0515) Paper 2, model paper", titleFr: "GCE O Level – Chimie (0515) Paper 2, sujet type",
    parts: [
      P("Section A – Structured questions, answer ALL (48 marks)", "Section A – Questions structurées, toutes obligatoires (48 points)", [
        B("GO.CHEM.ATOMS", "Question 1 – Atomic structure (12 marks)", "Question 1 – Structure de l'atome (12 points)",
          "An atom of element X contains 11 protons and 12 neutrons.", "Un atome de l'élément X contient 11 protons et 12 neutrons.", [
          n(3, 1, "(a) Find the mass number of X.", "(a) Donne le nombre de masse de X.", 23, ["A = protons + neutrons = 11 + 12 = 23."], ["A = protons + neutrons = 11 + 12 = 23."]),
          mc(3, 1, "(b) Give the electronic configuration of X.", "(b) Donne la configuration électronique de X.", ["2,8,1", "2,9", "2,8,2", "2,1,8"], 0,
            ["11 electrons: 2 in the first shell, 8 in the second, 1 in the third."], ["11 électrons : 2 sur la première couche, 8 sur la deuxième, 1 sur la troisième."]),
          mc(3, 1, "(c) In which group and period is X?", "(c) Dans quel groupe et quelle période se trouve X ?", [w("group 1, period 3", "groupe 1, période 3"), w("group 3, period 1", "groupe 3, période 1"), w("group 11, period 2", "groupe 11, période 2"), w("group 2, period 3", "groupe 2, période 3")], 0,
            ["1 outer electron → group 1; 3 occupied shells → period 3."], ["1 électron externe → groupe 1 ; 3 couches occupées → période 3."]),
          mc(3, 2, "(d) What is the formula of the compound of X with chlorine?", "(d) Quelle est la formule du composé de X avec le chlore ?", ["XCl", "XCl₂", "X₂Cl", "XCl₃"], 0,
            ["X forms X⁺ and chlorine forms Cl⁻, so the ratio is 1 : 1: XCl."], ["X donne X⁺ et le chlore Cl⁻ : rapport 1 : 1, donc XCl."]),
        ]),
        B("GO.CHEM.MOLE", "Question 2 – Reacting masses (12 marks)", "Question 2 – Masses réagissantes (12 points)",
          "10 g of calcium carbonate reacts with excess hydrochloric acid: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. (Ca = 40, C = 12, O = 16, Cl = 35.5; molar volume 24 dm³ at r.t.p.)",
          "10 g de carbonate de calcium réagissent avec un excès d'acide chlorhydrique : CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. (Ca = 40, C = 12, O = 16, Cl = 35,5 ; volume molaire 24 dm³ dans les conditions ordinaires)", [
          n(3, 1, "(a) Find the number of moles of CaCO₃ used.", "(a) Calcule la quantité de matière de CaCO₃ utilisée, en mol.", 0.1, ["M(CaCO₃) = 100 g/mol.", "n = 10 / 100 = 0.1 mol."], ["M(CaCO₃) = 100 g/mol.", "n = 10 / 100 = 0,1 mol."]),
          n(4, 2, "(b) It is given that 0.1 mol of CaCO₃ reacts. Find the mass of calcium chloride formed, in g.", "(b) On admet que 0,1 mol de CaCO₃ réagit. Calcule la masse de chlorure de calcium formée, en g.", 11.1,
            ["1 mol CaCO₃ gives 1 mol CaCl₂, so 0.1 mol CaCl₂; M(CaCl₂) = 40 + 71 = 111 g/mol.", "m = 0.1 × 111 = 11.1 g."], ["1 mol de CaCO₃ donne 1 mol de CaCl₂, donc 0,1 mol ; M(CaCl₂) = 40 + 71 = 111 g/mol.", "m = 0,1 × 111 = 11,1 g."]),
          n(3, 1, "(c) It is given that 0.1 mol of CaCO₃ reacts. Find the volume of CO₂ produced at r.t.p., in dm³.", "(c) On admet que 0,1 mol de CaCO₃ réagit. Calcule le volume de CO₂ dégagé dans les conditions ordinaires, en dm³.", 2.4,
            ["n(CO₂) = 0.1 mol.", "V = 0.1 × 24 = 2.4 dm³."], ["n(CO₂) = 0,1 mol.", "V = 0,1 × 24 = 2,4 dm³."]),
          n(2, 1, "(d) How many moles of HCl react with 0.1 mol of CaCO₃?", "(d) Combien de moles de HCl réagissent avec 0,1 mol de CaCO₃ ?", 0.2, ["The ratio CaCO₃ : HCl is 1 : 2, so 0.2 mol."], ["Le rapport CaCO₃ : HCl est 1 : 2, donc 0,2 mol."]),
        ]),
        B("GO.CHEM.ORGANIC", "Question 3 – Ethene and ethanol (12 marks)", "Question 3 – Éthène et éthanol (12 points)",
          "Ethene, C₂H₄, is obtained by cracking long-chain alkanes. Ethanol, C₂H₅OH, can be made from ethene or by fermentation.", "L'éthène, C₂H₄, s'obtient par craquage d'alcanes à longue chaîne. L'éthanol, C₂H₅OH, peut être fabriqué à partir de l'éthène ou par fermentation.", [
          mc(2, 1, "(a) To which homologous series does ethene belong?", "(a) À quelle série homologue appartient l'éthène ?", [w("alkenes", "les alcènes"), w("alkanes", "les alcanes"), w("alcohols", "les alcools"), w("carboxylic acids", "les acides carboxyliques")], 0,
            ["C₂H₄ fits CₙH₂ₙ and has a C=C double bond: an alkene."], ["C₂H₄ suit CₙH₂ₙ et possède une double liaison C=C : c'est un alcène."]),
          mc(3, 1, "(b) Ethene reacts with hydrogen over a nickel catalyst. Name the product.", "(b) L'éthène réagit avec le dihydrogène sur un catalyseur au nickel. Nomme le produit.", [w("ethane", "l'éthane"), w("ethanol", "l'éthanol"), w("methane", "le méthane"), w("poly(ethene)", "le poly(éthène)")], 0,
            ["Addition of H₂ across C=C: C₂H₄ + H₂ → C₂H₆ (ethane)."], ["Addition de H₂ sur C=C : C₂H₄ + H₂ → C₂H₆ (éthane)."]),
          n(3, 1, "(c) Find the molar mass of ethanol, C₂H₅OH, in g/mol. (C = 12, H = 1, O = 16)", "(c) Calcule la masse molaire de l'éthanol, C₂H₅OH, en g/mol. (C = 12, H = 1, O = 16)", 46,
            ["2 × 12 + 6 × 1 + 16.", "= 46 g/mol."], ["2 × 12 + 6 × 1 + 16.", "= 46 g/mol."]),
          t(2, 1, "(d) True or false: yeast ferments glucose into ethanol and carbon dioxide.", "(d) Vrai ou faux : la levure fait fermenter le glucose en éthanol et dioxyde de carbone.", true,
            ["True: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, the basis of local brewing."], ["Vrai : C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, base de la fabrication des boissons fermentées."]),
          mc(2, 1, "(e) Name the polymer made from ethene.", "(e) Nomme le polymère obtenu à partir de l'éthène.", [w("poly(ethene)", "le poly(éthène)"), w("nylon", "le nylon"), w("starch", "l'amidon"), w("PVC", "le PVC")], 0,
            ["Addition polymerisation of many ethene molecules gives poly(ethene)."], ["La polymérisation par addition de nombreuses molécules d'éthène donne le poly(éthène)."]),
        ]),
        B("GO.CHEM.REDOX", "Question 4 – Preparing chlorine (12 marks)", "Question 4 – Préparation du dichlore (12 points)",
          "In the laboratory, chlorine is prepared by warming manganese(IV) oxide with concentrated hydrochloric acid: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O. The apparatus is shown in the figure below.", "Au laboratoire, on prépare le dichlore en chauffant de l'oxyde de manganèse(IV) avec de l'acide chlorhydrique concentré : MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O. Le montage est schématisé sur la figure ci-dessous.", [
          n(3, 1, "(a) Give the oxidation number of Mn in MnO₂ (write the number only, e.g. 4 for +4).", "(a) Donne le nombre d'oxydation de Mn dans MnO₂ (écris seulement le nombre, par exemple 4 pour +4).", 4, ["x + 2(−2) = 0, so x = +4."], ["x + 2(−2) = 0, donc x = +4."]),
          n(3, 1, "(b) Give the oxidation number of Mn in MnCl₂ (number only).", "(b) Donne le nombre d'oxydation de Mn dans MnCl₂ (nombre seulement).", 2, ["x + 2(−1) = 0, so x = +2."], ["x + 2(−1) = 0, donc x = +2."]),
          mc(3, 2, "(c) What is the role of MnO₂ in this reaction?", "(c) Quel est le rôle de MnO₂ dans cette réaction ?", [w("oxidising agent", "oxydant"), w("reducing agent", "réducteur"), w("catalyst", "catalyseur"), w("drying agent", "desséchant")], 0,
            ["Mn goes from +4 to +2 (reduced), so MnO₂ oxidises Cl⁻ to Cl₂: it is the oxidising agent."], ["Mn passe de +4 à +2 (réduit) : MnO₂ oxyde Cl⁻ en Cl₂, c'est l'oxydant."]),
          mc(3, 1, "(d) Which observation identifies chlorine?", "(d) Quelle observation permet d'identifier le dichlore ?", [
            w("It turns damp blue litmus red and then bleaches it", "Il rougit puis décolore le papier de tournesol bleu humide"),
            w("It turns limewater milky", "Il trouble l'eau de chaux"),
            w("It relights a glowing splint", "Il rallume une bûchette incandescente"),
            w("It burns with a pop", "Il brûle avec une détonation")], 0,
            ["Chlorine is acidic and a bleaching agent: damp blue litmus turns red, then white."], ["Le dichlore est acide et décolorant : le tournesol bleu humide rougit puis blanchit."]),
        ], G_CHLORINE),
      ]),
      P("Section B – Alternative to practical, answer ALL (22 marks)", "Section B – Questions sur les travaux pratiques, toutes obligatoires (22 points)", [
        B("GO.CHEM.ACIDS", "Question 5 – Titration (11 marks)", "Question 5 – Titrage (11 points)",
          "25.0 cm³ of sodium hydroxide solution is titrated with 0.10 mol/dm³ hydrochloric acid using phenolphthalein. Three titres are 20.10 cm³, 19.90 cm³ and 20.00 cm³. NaOH + HCl → NaCl + H₂O. The apparatus is shown in the figure below.",
          "On titre 25,0 cm³ de solution d'hydroxyde de sodium par de l'acide chlorhydrique à 0,10 mol/dm³, en présence de phénolphtaléine. Trois volumes équivalents sont 20,10 cm³, 19,90 cm³ et 20,00 cm³. NaOH + HCl → NaCl + H₂O. Le montage est schématisé sur la figure ci-dessous.", [
          n(3, 1, "(a) Find the mean titre, in cm³.", "(a) Calcule le volume moyen versé, en cm³.", 20, ["(20.10 + 19.90 + 20.00) / 3 = 60.00 / 3 = 20.00 cm³."], ["(20,10 + 19,90 + 20,00) / 3 = 60,00 / 3 = 20,00 cm³."]),
          n(3, 2, "(b) It is given that the mean titre is 20.00 cm³. Find the moles of HCl used.", "(b) On admet que le volume moyen est 20,00 cm³. Calcule la quantité de HCl utilisée, en mol.", 0.002, ["n = c × V = 0.10 × 0.020.", "n = 0.002 mol."], ["n = c × V = 0,10 × 0,020.", "n = 0,002 mol."]),
          n(3, 2, "(c) It is given that 0.002 mol of HCl was used. Find the concentration of the NaOH, in mol/dm³.", "(c) On admet que 0,002 mol de HCl a été utilisée. Calcule la concentration de NaOH, en mol/dm³.", 0.08,
            ["1 : 1 ratio, so n(NaOH) = 0.002 mol.", "c = 0.002 / 0.025 = 0.08 mol/dm³."], ["Rapport 1 : 1, donc n(NaOH) = 0,002 mol.", "c = 0,002 / 0,025 = 0,08 mol/dm³."]),
          mc(2, 1, "(d) What colour change shows the end point?", "(d) Quel changement de couleur indique l'équivalence ?", [w("pink to colourless", "rose à incolore"), w("colourless to pink", "incolore à rose"), w("yellow to red", "jaune à rouge"), w("blue to green", "bleu à vert")], 0,
            ["Phenolphthalein is pink in the alkali; the colour disappears when all the alkali is neutralised."], ["La phénolphtaléine est rose dans la base ; la couleur disparaît quand toute la base est neutralisée."]),
        ], G_TITRATION),
        B("GO.CHEM.ACIDS", "Question 6 – Identifying a salt (11 marks)", "Question 6 – Identifier un sel (11 points)",
          "A student tests a solution of salt Z. Test 1: aqueous sodium hydroxide gives a green precipitate, insoluble in excess. Test 2: dilute hydrochloric acid then barium chloride solution gives a white precipitate.",
          "Un élève teste une solution du sel Z. Test 1 : la soude aqueuse donne un précipité vert, insoluble dans un excès. Test 2 : l'acide chlorhydrique dilué puis le chlorure de baryum donnent un précipité blanc.", [
          mc(3, 1, "(a) Which cation does test 1 show?", "(a) Quel cation le test 1 met-il en évidence ?", ["Fe²⁺", "Fe³⁺", "Cu²⁺", "Zn²⁺"], 0,
            ["A green precipitate insoluble in excess NaOH is iron(II) hydroxide."], ["Un précipité vert insoluble dans un excès de soude est l'hydroxyde de fer(II)."]),
          mc(3, 1, "(b) Which anion does test 2 show?", "(b) Quel anion le test 2 met-il en évidence ?", ["SO₄²⁻", "Cl⁻", "CO₃²⁻", "NO₃⁻"], 0,
            ["A white precipitate with acidified barium chloride is barium sulfate."], ["Un précipité blanc avec le chlorure de baryum en milieu acide est le sulfate de baryum."]),
          mc(2, 1, "(c) Name salt Z.", "(c) Nomme le sel Z.", [w("iron(II) sulfate", "le sulfate de fer(II)"), w("iron(III) chloride", "le chlorure de fer(III)"), w("copper(II) sulfate", "le sulfate de cuivre(II)"), w("zinc sulfate", "le sulfate de zinc")], 0,
            ["Fe²⁺ with SO₄²⁻: iron(II) sulfate, FeSO₄."], ["Fe²⁺ avec SO₄²⁻ : sulfate de fer(II), FeSO₄."]),
          t(3, 2, "(d) True or false: on standing in air, the green precipitate turns brown because iron(II) is oxidised to iron(III).", "(d) Vrai ou faux : laissé à l'air, le précipité vert brunit parce que le fer(II) est oxydé en fer(III).", true,
            ["True: oxygen in the air oxidises Fe(OH)₂ to brown Fe(OH)₃."], ["Vrai : le dioxygène de l'air oxyde Fe(OH)₂ en Fe(OH)₃ brun."]),
        ]),
      ]),
      P("Section C – Longer questions, answer ALL (30 marks)", "Section C – Questions longues, toutes obligatoires (30 points)", [
        B("GO.CHEM.ENERGY_SOILS", "Question 7 – Energy from fuels (15 marks)", "Question 7 – L'énergie des combustibles (15 points)",
          "Methane (natural gas, M = 16 g/mol) burns: CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −890 kJ/mol. Specific heat capacity of water: 4.2 J/g °C.",
          "Le méthane (gaz naturel, M = 16 g/mol) brûle : CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −890 kJ/mol. Capacité thermique massique de l'eau : 4,2 J/g °C.", [
          mc(3, 1, "(a) What type of reaction is this, from the sign of ΔH?", "(a) D'après le signe de ΔH, de quel type de réaction s'agit-il ?", [w("exothermic", "exothermique"), w("endothermic", "endothermique"), w("reversible only", "seulement réversible"), w("photochemical", "photochimique")], 0,
            ["ΔH is negative: heat is given out, so the reaction is exothermic."], ["ΔH est négatif : de la chaleur est libérée, la réaction est exothermique."]),
          n(4, 1, "(b) How much heat, in kJ, is released by burning 8 g of methane?", "(b) Quelle chaleur, en kJ, libère la combustion de 8 g de méthane ?", 445,
            ["n = 8 / 16 = 0.5 mol.", "Heat = 0.5 × 890 = 445 kJ."], ["n = 8 / 16 = 0,5 mol.", "Chaleur = 0,5 × 890 = 445 kJ."]),
          n(5, 3, "(c) What mass of methane, in g to 1 decimal place, must burn to heat 2 000 g of water from 20 °C to 100 °C with no heat loss?", "(c) Quelle masse de méthane, en g au dixième, faut-il brûler pour chauffer 2 000 g d'eau de 20 °C à 100 °C sans perte de chaleur ?", 12.1,
            ["Heat needed = 2 000 × 4.2 × 80 = 672 000 J = 672 kJ.", "n = 672 / 890 = 0.755 mol.", "m = 0.755 × 16 ≈ 12.1 g."], ["Chaleur nécessaire = 2 000 × 4,2 × 80 = 672 000 J = 672 kJ.", "n = 672 / 890 = 0,755 mol.", "m = 0,755 × 16 ≈ 12,1 g."], 0.01),
          mc(3, 1, "(d) How does a catalyst increase the rate of a reaction?", "(d) Comment un catalyseur augmente-t-il la vitesse d'une réaction ?", [
            w("It provides a path with a lower activation energy", "Il offre un chemin d'énergie d'activation plus faible"),
            w("It raises the temperature", "Il élève la température"),
            w("It increases ΔH", "Il augmente ΔH"),
            w("It is used up and adds more reactant", "Il est consommé et ajoute du réactif")], 0,
            ["More collisions then have enough energy to react; the catalyst is unchanged at the end."], ["Davantage de chocs ont alors assez d'énergie pour réagir ; le catalyseur est intact à la fin."]),
        ]),
        B("PG.CHEM.METALS", "Question 8 – Iron (15 marks)", "Question 8 – Le fer (15 points)",
          "In the blast furnace, iron(III) oxide is reduced: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Limestone is also added. (Fe = 56, O = 16)", "Dans le haut fourneau, l'oxyde de fer(III) est réduit : Fe₂O₃ + 3CO → 2Fe + 3CO₂. On ajoute aussi du calcaire. (Fe = 56, O = 16)", [
          mc(3, 1, "(a) What is the role of carbon monoxide?", "(a) Quel est le rôle du monoxyde de carbone ?", [w("reducing agent", "réducteur"), w("oxidising agent", "oxydant"), w("catalyst", "catalyseur"), w("flux", "fondant")], 0,
            ["CO removes oxygen from Fe₂O₃ and is oxidised to CO₂: it is the reducing agent."], ["CO enlève l'oxygène de Fe₂O₃ et s'oxyde en CO₂ : c'est le réducteur."]),
          n(5, 2, "(b) What mass of iron, in kg, can be obtained from 320 kg of Fe₂O₃?", "(b) Quelle masse de fer, en kg, peut-on obtenir à partir de 320 kg de Fe₂O₃ ?", 224,
            ["M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160 g/mol, so 320 kg = 2 000 mol.", "1 mol Fe₂O₃ gives 2 mol Fe: 4 000 mol Fe.", "m = 4 000 × 56 g = 224 kg."], ["M(Fe₂O₃) = 2 × 56 + 3 × 16 = 160 g/mol, donc 320 kg = 2 000 mol.", "1 mol de Fe₂O₃ donne 2 mol de Fe : 4 000 mol de Fe.", "m = 4 000 × 56 g = 224 kg."]),
          mc(3, 1, "(c) Why is limestone added to the furnace?", "(c) Pourquoi ajoute-t-on du calcaire dans le fourneau ?", [
            w("To remove sandy impurities (silica) as slag", "Pour éliminer les impuretés sableuses (silice) sous forme de laitier"),
            w("To reduce the iron oxide", "Pour réduire l'oxyde de fer"),
            w("To make the iron rust-proof", "Pour rendre le fer inoxydable"),
            w("To provide oxygen", "Pour fournir du dioxygène")], 0,
            ["CaCO₃ → CaO + CO₂; CaO + SiO₂ → CaSiO₃ (slag)."], ["CaCO₃ → CaO + CO₂ ; CaO + SiO₂ → CaSiO₃ (laitier)."]),
          t(4, 2, "(d) True or false: galvanised (zinc-coated) iron is still protected where the coating is scratched, because zinc is more reactive than iron.", "(d) Vrai ou faux : le fer galvanisé (recouvert de zinc) reste protégé là où le revêtement est rayé, parce que le zinc est plus réactif que le fer.", true,
            ["True: zinc corrodes in place of iron (sacrificial protection)."], ["Vrai : le zinc s'oxyde à la place du fer (protection sacrificielle)."]),
        ]),
      ]),
    ],
  }),
];

// ─── Biology 0510 ──────────────────────────────────────────────────────────────────────────────────────────────
const SVT: PaperSeed[] = [
  paper({
    id: "paper-gce_o-svt-1", exam: "GCE_O", subject: "SVT", kind: "PAPER", durationMin: 90,
    titleEn: "GCE O Level – Biology (0510) Paper 1, model paper", titleFr: "GCE O Level – Biologie (0510) Paper 1, sujet type",
    parts: [p1(50, [
      B("GO.BIO.CELLS", "Cells (3 marks)", "La cellule (3 points)", "", "", [
        m(1, "In which organelle does aerobic respiration mainly take place?", "Dans quel organite la respiration aérobie a-t-elle surtout lieu ?", [w("mitochondrion", "la mitochondrie"), w("nucleus", "le noyau"), w("chloroplast", "le chloroplaste"), w("ribosome", "le ribosome")], 0,
          "Mitochondria release energy from glucose by aerobic respiration.", "Les mitochondries libèrent l'énergie du glucose par respiration aérobie."),
        m(1, "Which structure is found in plant cells but not in animal cells?", "Quelle structure trouve-t-on dans les cellules végétales mais pas dans les cellules animales ?", [w("cellulose cell wall", "la paroi cellulosique"), w("cell membrane", "la membrane cellulaire"), w("cytoplasm", "le cytoplasme"), w("nucleus", "le noyau")], 0,
          "Only plant cells have a cellulose cell wall (and chloroplasts, a large vacuole).", "Seules les cellules végétales ont une paroi cellulosique (et des chloroplastes, une grande vacuole)."),
        m(2, "Osmosis is the movement of water through a partially permeable membrane from", "L'osmose est le passage de l'eau à travers une membrane semi-perméable", [w("a dilute solution to a more concentrated solution", "d'une solution diluée vers une solution plus concentrée"), w("a concentrated solution to a more dilute solution", "d'une solution concentrée vers une solution plus diluée"), w("low pressure to high pressure only", "seulement d'une basse pression vers une haute pression"), w("a solute to a solvent", "d'un soluté vers un solvant")], 0,
          "Water moves from high water potential (dilute) to low water potential (concentrated).", "L'eau va du potentiel hydrique élevé (diluée) vers le potentiel faible (concentrée)."),
      ]),
      B("GO.BIO.PLANTS", "Photosynthesis and transpiration (3 marks)", "Photosynthèse et transpiration (3 points)", "", "", [
        m(1, "Which are the raw materials of photosynthesis?", "Quelles sont les matières premières de la photosynthèse ?", [w("carbon dioxide and water", "le dioxyde de carbone et l'eau"), w("oxygen and glucose", "le dioxygène et le glucose"), w("starch and water", "l'amidon et l'eau"), w("nitrogen and oxygen", "le diazote et le dioxygène")], 0,
          "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in the light, with chlorophyll.", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ à la lumière, grâce à la chlorophylle."),
        m(2, "A destarched variegated leaf is exposed to light and then tested with iodine. Only the green parts turn blue-black. This shows that photosynthesis needs", "Une feuille panachée privée d'amidon est éclairée puis testée à l'iode. Seules les parties vertes deviennent bleu-noir. Cela montre que la photosynthèse nécessite", [w("chlorophyll", "la chlorophylle"), w("carbon dioxide", "le dioxyde de carbone"), w("water", "l'eau"), w("oxygen", "le dioxygène")], 0,
          "The white parts lack chlorophyll and made no starch.", "Les parties blanches n'ont pas de chlorophylle et n'ont pas fabriqué d'amidon."),
        m(1, "Which condition increases the rate of transpiration?", "Quelle condition augmente la vitesse de transpiration ?", [w("windy, dry air", "un air sec et venteux"), w("high humidity", "une forte humidité"), w("darkness", "l'obscurité"), w("low temperature", "une basse température")], 0,
          "Wind and dry air keep a steep water vapour gradient between the leaf and the air.", "Le vent et l'air sec maintiennent un fort gradient de vapeur d'eau entre la feuille et l'air."),
      ]),
      B("GO.BIO.DIGESTION", "Nutrition and enzymes (3 marks)", "Nutrition et enzymes (3 points)", "", "", [
        m(1, "Which enzyme begins protein digestion in the stomach?", "Quelle enzyme commence la digestion des protéines dans l'estomac ?", [w("pepsin", "la pepsine"), w("amylase", "l'amylase"), w("lipase", "la lipase"), w("maltase", "la maltase")], 0,
          "Pepsin works in the acid conditions of the stomach.", "La pepsine agit dans le milieu acide de l'estomac."),
        m(1, "A food sample heated with Benedict's solution turns brick-red. It contains", "Un aliment chauffé avec la liqueur de Benedict devient rouge brique. Il contient", [w("a reducing sugar", "un sucre réducteur"), w("starch", "de l'amidon"), w("protein", "des protéines"), w("fat", "des lipides")], 0,
          "Benedict's test is positive (green to brick-red) for reducing sugars such as glucose.", "Le test de Benedict est positif (vert à rouge brique) pour les sucres réducteurs comme le glucose."),
        m(1, "The villi of the small intestine mainly", "Les villosités de l'intestin grêle servent surtout à", [w("increase the surface area for absorption", "augmenter la surface d'absorption"), w("produce bile", "produire la bile"), w("store food", "stocker les aliments"), w("digest starch mechanically", "digérer l'amidon mécaniquement")], 0,
          "A large surface area speeds up the absorption of digested food.", "Une grande surface accélère l'absorption des nutriments."),
      ]),
      B("GO.BIO.RESP_EXCR", "Respiration and excretion (3 marks)", "Respiration et excrétion (3 points)", "", "", [
        m(1, "During hard exercise, anaerobic respiration in human muscles produces", "Lors d'un effort intense, la respiration anaérobie dans les muscles humains produit", [w("lactic acid", "de l'acide lactique"), w("ethanol", "de l'éthanol"), w("oxygen", "du dioxygène"), w("starch", "de l'amidon")], 0,
          "Glucose → lactic acid + a little energy, without oxygen.", "Glucose → acide lactique + un peu d'énergie, sans dioxygène."),
        m(1, "What is the functional unit of the kidney?", "Quelle est l'unité fonctionnelle du rein ?", [w("nephron", "le néphron"), w("neurone", "le neurone"), w("alveolus", "l'alvéole"), w("villus", "la villosité")], 0,
          "Each kidney contains about a million nephrons that filter blood and form urine.", "Chaque rein contient environ un million de néphrons qui filtrent le sang et forment l'urine."),
        m(1, "Oxygen passes from the alveoli into the blood by", "Le dioxygène passe des alvéoles dans le sang par", [w("diffusion", "diffusion"), w("osmosis", "osmose"), w("active transport only", "transport actif seulement"), w("phagocytosis", "phagocytose")], 0,
          "It moves down a concentration gradient across thin moist walls.", "Il suit un gradient de concentration à travers des parois fines et humides."),
      ]),
      B("GO.HBIO.CIRCULATION", "Circulation (2 marks)", "Circulation (2 points)", "", "", [
        m(1, "Which vessel carries blood away from the heart?", "Quel vaisseau transporte le sang loin du cœur ?", [w("artery", "l'artère"), w("vein", "la veine"), w("capillary", "le capillaire"), w("lymph vessel", "le vaisseau lymphatique")], 0,
          "Arteries carry blood away from the heart under high pressure.", "Les artères éloignent le sang du cœur sous forte pression."),
        m(1, "Which chamber of the heart has the thickest muscular wall?", "Quelle cavité du cœur a la paroi musculaire la plus épaisse ?", [w("left ventricle", "le ventricule gauche"), w("right ventricle", "le ventricule droit"), w("left atrium", "l'oreillette gauche"), w("right atrium", "l'oreillette droite")], 0,
          "It pumps blood round the whole body, so it needs the most force.", "Il propulse le sang dans tout le corps : il lui faut le plus de force."),
      ]),
      B("GO.BIO.REPRO", "Reproduction in flowering plants (2 marks)", "Reproduction des plantes à fleurs (2 points)", "", "", [
        m(1, "Where are pollen grains produced?", "Où les grains de pollen sont-ils produits ?", [w("anther", "dans l'anthère"), w("stigma", "sur le stigmate"), w("ovary", "dans l'ovaire"), w("petal", "dans le pétale")], 0,
          "The anther, at the tip of the stamen, makes pollen.", "L'anthère, au bout de l'étamine, produit le pollen."),
        m(1, "A feature of wind-pollinated flowers such as maize is", "Une caractéristique des fleurs pollinisées par le vent comme le maïs est", [w("feathery stigmas hanging outside the flower", "des stigmates plumeux pendant hors de la fleur"), w("large brightly coloured petals", "de grands pétales vivement colorés"), w("sweet nectar", "un nectar sucré"), w("sticky heavy pollen", "un pollen lourd et collant")], 0,
          "Feathery stigmas catch light, dry pollen carried by the wind.", "Les stigmates plumeux captent le pollen léger et sec transporté par le vent."),
      ]),
      B("PG.BIO.GENETICS", "Cell division and genetics (4 marks)", "Division cellulaire et génétique (4 points)", "", "", [
        m(1, "Meiosis of one diploid cell produces", "La méiose d'une cellule diploïde produit", [w("four haploid cells", "quatre cellules haploïdes"), w("two diploid cells", "deux cellules diploïdes"), w("four diploid cells", "quatre cellules diploïdes"), w("two haploid cells", "deux cellules haploïdes")], 0,
          "Two divisions halve the chromosome number: 4 haploid gametes.", "Deux divisions réduisent de moitié le nombre de chromosomes : 4 gamètes haploïdes."),
        m(1, "How many chromosomes are in a normal human body cell?", "Combien de chromosomes contient une cellule normale du corps humain ?", ["46", "23", "44", "92"], 0,
          "23 pairs, so 46 chromosomes.", "23 paires, soit 46 chromosomes."),
        m(2, "Tall (T) is dominant over short (t). What is the expected ratio of offspring from Tt × tt?", "Grand (T) domine petit (t). Quelle proportion de descendants attend-on du croisement Tt × tt ?", [w("1 tall : 1 short", "1 grand : 1 petit"), w("3 tall : 1 short", "3 grands : 1 petit"), w("all tall", "tous grands"), w("1 tall : 3 short", "1 grand : 3 petits")], 0,
          "Gametes T, t × t: offspring Tt and tt in equal numbers.", "Gamètes T, t × t : descendants Tt et tt en nombres égaux."),
        m(1, "In humans, the sex of a child is decided by", "Chez l'humain, le sexe de l'enfant est déterminé par", [w("the sperm, which carries X or Y", "le spermatozoïde, qui porte X ou Y"), w("the egg, which carries X or Y", "l'ovule, qui porte X ou Y"), w("the temperature of the womb", "la température de l'utérus"), w("the mother's diet", "l'alimentation de la mère")], 0,
          "Eggs always carry X; a sperm carries X (girl) or Y (boy).", "L'ovule porte toujours X ; le spermatozoïde porte X (fille) ou Y (garçon)."),
      ]),
      B("GO.BIO.ECOLOGY", "Ecology (3 marks)", "Écologie (3 points)", "", "", [
        m(1, "In a food chain, the producers are", "Dans une chaîne alimentaire, les producteurs sont", [w("green plants", "les plantes vertes"), w("herbivores", "les herbivores"), w("decomposers", "les décomposeurs"), w("carnivores", "les carnivores")], 0,
          "Green plants make food by photosynthesis.", "Les plantes vertes fabriquent leur nourriture par photosynthèse."),
        m(2, "Producers in a chain hold 10 000 kJ. About how much energy reaches the secondary consumers, if 10 % passes on at each level?", "Les producteurs d'une chaîne contiennent 10 000 kJ. Environ combien d'énergie atteint les consommateurs secondaires, si 10 % passe à chaque niveau ?", ["100 kJ", "1 000 kJ", "10 kJ", "9 000 kJ"], 0,
          "10 000 → 1 000 (primary) → 100 kJ (secondary).", "10 000 → 1 000 (primaires) → 100 kJ (secondaires)."),
        m(1, "One harmful effect of repeated bush fires on farmland is", "Un effet nuisible des feux de brousse répétés sur les terres agricoles est", [w("loss of humus and soil organisms", "la perte de l'humus et des organismes du sol"), w("more rainfall", "une hausse des pluies"), w("increase in soil water", "une hausse de l'eau du sol"), w("more nitrogen-fixing bacteria", "plus de bactéries fixatrices d'azote")], 0,
          "Fire burns organic matter and kills soil life, leaving the soil bare and exposed to erosion.", "Le feu brûle la matière organique et tue la vie du sol, qui reste nu et exposé à l'érosion."),
      ]),
      B("GO.BIO.COORD", "Coordination (2 marks)", "Coordination (2 points)", "", "", [
        m(1, "Which part of the eye controls the amount of light entering it?", "Quelle partie de l'œil règle la quantité de lumière qui y entre ?", [w("iris", "l'iris"), w("lens", "le cristallin"), w("retina", "la rétine"), w("cornea", "la cornée")], 0,
          "The iris muscles change the size of the pupil.", "Les muscles de l'iris font varier le diamètre de la pupille."),
        m(1, "What is the correct order in a reflex arc?", "Quel est l'ordre correct dans un arc réflexe ?", [w("receptor → sensory neurone → relay neurone → motor neurone → effector", "récepteur → neurone sensitif → neurone d'association → neurone moteur → effecteur"), w("effector → motor neurone → relay neurone → sensory neurone → receptor", "effecteur → neurone moteur → neurone d'association → neurone sensitif → récepteur"), w("receptor → motor neurone → brain → effector", "récepteur → neurone moteur → cerveau → effecteur"), w("sensory neurone → receptor → effector → motor neurone", "neurone sensitif → récepteur → effecteur → neurone moteur")], 0,
          "The impulse goes from the receptor through the spinal cord to the effector.", "L'influx va du récepteur à l'effecteur en passant par la moelle épinière."),
      ]),
      B("PG.BIO.HIV_MALARIA", "Health and disease (3 marks)", "Santé et maladies (3 points)", "", "", [
        m(1, "Malaria is caused by", "Le paludisme est causé par", [w("Plasmodium, carried by female Anopheles mosquitoes", "Plasmodium, transmis par l'anophèle femelle"), w("a virus carried by houseflies", "un virus transmis par les mouches"), w("bacteria in dirty water", "des bactéries de l'eau sale"), w("a fungus on the skin", "un champignon de la peau")], 0,
          "The protist Plasmodium enters the blood when an infected female Anopheles bites.", "Le protiste Plasmodium entre dans le sang lors de la piqûre d'une anophèle femelle infectée."),
        m(1, "HIV weakens the immune system by destroying", "Le VIH affaiblit le système immunitaire en détruisant", [w("helper T lymphocytes", "les lymphocytes T auxiliaires"), w("red blood cells", "les globules rouges"), w("platelets", "les plaquettes"), w("nerve cells", "les cellules nerveuses")], 0,
          "Without helper T cells, the body cannot organise its defences.", "Sans lymphocytes T auxiliaires, l'organisme ne peut plus organiser ses défenses."),
        m(1, "A vaccine protects because it", "Un vaccin protège parce qu'il", [w("makes the body produce antibodies and memory cells", "fait produire des anticorps et des cellules mémoire"), w("kills all bacteria in the body", "tue toutes les bactéries du corps"), w("contains ready-made antibiotics", "contient des antibiotiques tout faits"), w("replaces white blood cells", "remplace les globules blancs")], 0,
          "Weakened or dead antigens trigger an immune response remembered for later infections.", "Des antigènes atténués ou tués déclenchent une réponse immunitaire mémorisée."),
      ]),
      B("GO.HBIO.HEALTH", "Hormones (1 mark)", "Hormones (1 point)", "", "", [
        m(1, "Which hormone lowers the blood glucose level?", "Quelle hormone fait baisser la glycémie ?", [w("insulin", "l'insuline"), w("adrenaline", "l'adrénaline"), w("glucagon", "le glucagon"), w("thyroxine", "la thyroxine")], 0,
          "Insulin from the pancreas makes cells take up glucose and the liver store it as glycogen.", "L'insuline du pancréas fait absorber le glucose par les cellules et le stocker en glycogène dans le foie."),
      ]),
      B("PG.BIO.CLASSIFICATION", "Classification (1 mark)", "Classification (1 point)", "", "", [
        m(1, "In the binomial name Zea mays, 'Zea' is the", "Dans le nom binomial Zea mays, « Zea » est", [w("genus", "le genre"), w("species", "l'espèce"), w("family", "la famille"), w("kingdom", "le règne")], 0,
          "Binomial names give the genus first (capital letter), then the species.", "Le nom binomial donne d'abord le genre (majuscule), puis l'espèce."),
      ]),
      B("GO.BIO.CELLS", "Cells – further questions (2 marks)", "La cellule – questions complémentaires (2 points)", "", "", [
        m(1, "Which structure is found in plant cells but not in animal cells?", "Quelle structure trouve-t-on dans les cellules végétales mais pas dans les cellules animales ?", [w("cell wall", "la paroi cellulaire"), w("cell membrane", "la membrane cellulaire"), w("nucleus", "le noyau"), w("mitochondrion", "la mitochondrie")], 0,
          "Plant cells have a cellulose cell wall; animal cells have only a membrane.", "Les cellules végétales ont une paroi de cellulose ; les cellules animales n'ont qu'une membrane."),
        m(1, "The movement of water across a partially permeable membrane from a dilute to a concentrated solution is called", "Le passage de l'eau à travers une membrane semi-perméable d'une solution diluée vers une solution concentrée s'appelle", [w("osmosis", "l'osmose"), w("diffusion of solutes", "la diffusion des solutés"), w("active transport", "le transport actif"), w("transpiration", "la transpiration")], 0,
          "Osmosis is the net movement of water down its water potential gradient through a partially permeable membrane.", "L'osmose est le passage net de l'eau, à travers une membrane semi-perméable, vers le milieu le plus concentré."),
      ]),
      B("GO.BIO.PLANTS", "Plants – further questions (2 marks)", "Les plantes – questions complémentaires (2 points)", "", "", [
        m(1, "What are the raw materials of photosynthesis?", "Quelles sont les matières premières de la photosynthèse ?", [w("carbon dioxide and water", "le dioxyde de carbone et l'eau"), w("oxygen and glucose", "le dioxygène et le glucose"), w("starch and water", "l'amidon et l'eau"), w("nitrogen and oxygen", "le diazote et le dioxygène")], 0,
          "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ in the light, with chlorophyll.", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ à la lumière, grâce à la chlorophylle."),
        m(1, "Gases enter and leave a leaf mainly through the", "Les gaz entrent dans une feuille et en sortent surtout par", [w("stomata", "les stomates"), w("xylem vessels", "les vaisseaux du xylème"), w("root hairs", "les poils absorbants"), w("cuticle", "la cuticule")], 0,
          "Stomata are pores, mostly on the lower epidermis, opened and closed by guard cells.", "Les stomates sont des pores, surtout sur l'épiderme inférieur, ouverts et fermés par les cellules de garde."),
      ]),
      B("GO.BIO.DIGESTION", "Nutrition – further questions (2 marks)", "Nutrition – questions complémentaires (2 points)", "", "", [
        m(1, "Which enzyme begins the digestion of starch in the mouth?", "Quelle enzyme commence la digestion de l'amidon dans la bouche ?", [w("salivary amylase", "l'amylase salivaire"), w("pepsin", "la pepsine"), w("lipase", "la lipase"), w("trypsin", "la trypsine")], 0,
          "Saliva contains amylase, which breaks starch into maltose.", "La salive contient l'amylase, qui transforme l'amidon en maltose."),
        m(1, "A food is heated with Benedict's solution and a brick-red precipitate forms. The food contains", "On chauffe un aliment avec la liqueur de Benedict (ou de Fehling) et il se forme un précipité rouge brique. L'aliment contient", [w("a reducing sugar", "un sucre réducteur"), w("starch", "de l'amidon"), w("protein", "des protéines"), w("fat", "des lipides")], 0,
          "Benedict's test is positive (blue to brick-red) for reducing sugars such as glucose.", "Le test est positif (bleu vers rouge brique) pour les sucres réducteurs comme le glucose."),
      ]),
      B("GO.BIO.RESP_EXCR", "Respiration and excretion – further questions (2 marks)", "Respiration et excrétion – questions complémentaires (2 points)", "", "", [
        m(1, "During hard exercise, anaerobic respiration in human muscles produces", "Pendant un effort intense, la respiration anaérobie dans les muscles humains produit", [w("lactic acid", "de l'acide lactique"), w("ethanol and carbon dioxide", "de l'éthanol et du dioxyde de carbone"), w("oxygen", "du dioxygène"), w("urea", "de l'urée")], 0,
          "In muscles, glucose → lactic acid without oxygen; ethanol is made by yeast.", "Dans les muscles, glucose → acide lactique sans dioxygène ; l'éthanol est produit par la levure."),
        m(1, "Which organ removes urea from the blood?", "Quel organe élimine l'urée du sang ?", [w("the kidney", "le rein"), w("the liver", "le foie"), w("the lung", "le poumon"), w("the stomach", "l'estomac")], 0,
          "The liver makes urea; the kidneys filter it out of the blood into the urine.", "Le foie fabrique l'urée ; les reins la filtrent du sang vers l'urine."),
      ]),
      B("GO.HBIO.CIRCULATION", "Circulation – further questions (2 marks)", "Circulation – questions complémentaires (2 points)", "", "", [
        m(1, "Which blood vessel carries blood from the heart to the lungs?", "Quel vaisseau conduit le sang du cœur vers les poumons ?", [w("the pulmonary artery", "l'artère pulmonaire"), w("the pulmonary vein", "la veine pulmonaire"), w("the aorta", "l'aorte"), w("the vena cava", "la veine cave")], 0,
          "The right ventricle pumps deoxygenated blood into the pulmonary artery towards the lungs.", "Le ventricule droit envoie le sang pauvre en dioxygène dans l'artère pulmonaire vers les poumons."),
        m(1, "Which blood cells defend the body against infection?", "Quelles cellules du sang défendent l'organisme contre les infections ?", [w("white blood cells", "les globules blancs"), w("red blood cells", "les globules rouges"), w("platelets", "les plaquettes"), w("plasma proteins", "les protéines du plasma")], 0,
          "White blood cells engulf microbes (phagocytes) or make antibodies (lymphocytes).", "Les globules blancs ingèrent les microbes (phagocytes) ou fabriquent des anticorps (lymphocytes)."),
      ]),
      B("GO.BIO.REPRO", "Reproduction – further questions (2 marks)", "Reproduction – questions complémentaires (2 points)", "", "", [
        m(1, "The transfer of pollen from an anther to a stigma is called", "Le transport du pollen d'une anthère vers un stigmate s'appelle", [w("pollination", "la pollinisation"), w("fertilisation", "la fécondation"), w("germination", "la germination"), w("dispersal", "la dissémination")], 0,
          "Pollination is the transfer of pollen; fertilisation is the later fusion of gametes.", "La pollinisation est le transport du pollen ; la fécondation est la fusion ultérieure des gamètes."),
        m(1, "After fertilisation, the ovary of a flower develops into the", "Après la fécondation, l'ovaire d'une fleur devient", [w("fruit", "le fruit"), w("seed", "la graine"), w("petal", "le pétale"), w("embryo", "l'embryon")], 0,
          "The ovule becomes the seed and the ovary wall becomes the fruit.", "L'ovule devient la graine et la paroi de l'ovaire devient le fruit."),
      ]),
      B("PG.BIO.GENETICS", "Genetics – further questions (3 marks)", "Génétique – questions complémentaires (3 points)", "", "", [
        m(2, "Tallness (T) is dominant over shortness (t). Two Tt plants are crossed. What fraction of the offspring is tall?", "Le caractère grand (T) domine le caractère nain (t). On croise deux plantes Tt. Quelle fraction des descendants est grande ?", ["3/4", "1/2", "1/4", w("all of them", "toutes")], 0,
          "Tt × Tt gives TT, 2 Tt and tt; three in four carry T, so 3/4 are tall.", "Tt × Tt donne TT, 2 Tt et tt ; trois sur quatre portent T, donc 3/4 sont grandes."),
        m(1, "Meiosis of one cell produces", "La méiose d'une cellule produit", [w("four haploid cells that differ genetically", "quatre cellules haploïdes génétiquement différentes"), w("two diploid cells that are identical", "deux cellules diploïdes identiques"), w("four diploid cells that are identical", "quatre cellules diploïdes identiques"), w("two haploid cells that are identical", "deux cellules haploïdes identiques")], 0,
          "Meiosis has two divisions, halves the chromosome number and mixes alleles.", "La méiose comporte deux divisions, réduit de moitié le nombre de chromosomes et brasse les allèles."),
        m(1, "How many chromosomes are there in a normal human body cell?", "Combien de chromosomes compte une cellule ordinaire du corps humain ?", ["46", "23", "44", "92"], 0,
          "Body cells are diploid: 23 pairs, so 46 chromosomes.", "Les cellules du corps sont diploïdes : 23 paires, soit 46 chromosomes."),
      ]),
      B("GO.BIO.ECOLOGY", "Ecology – further questions (2 marks)", "Écologie – questions complémentaires (2 points)", "", "", [
        m(1, "In a food chain, the organisms that make their own food are the", "Dans une chaîne alimentaire, les êtres vivants qui fabriquent leur propre nourriture sont", [w("producers", "les producteurs"), w("primary consumers", "les consommateurs primaires"), w("decomposers", "les décomposeurs"), w("carnivores", "les carnivores")], 0,
          "Green plants are producers: they make food by photosynthesis.", "Les plantes vertes sont des producteurs : elles fabriquent leur nourriture par photosynthèse."),
        m(1, "Which process returns carbon dioxide to the atmosphere?", "Quel processus renvoie du dioxyde de carbone dans l'atmosphère ?", [w("respiration", "la respiration"), w("photosynthesis", "la photosynthèse"), w("transpiration", "la transpiration"), w("nitrogen fixation", "la fixation de l'azote")], 0,
          "Respiration (and combustion and decay) release CO₂; photosynthesis removes it.", "La respiration (comme la combustion et la décomposition) libère du CO₂ ; la photosynthèse en absorbe."),
      ]),
      B("GO.BIO.COORD", "Coordination – further question (1 mark)", "Coordination – question complémentaire (1 point)", "", "", [
        m(1, "Which part of the eye controls how much light enters it?", "Quelle partie de l'œil règle la quantité de lumière qui y entre ?", [w("the iris", "l'iris"), w("the lens", "le cristallin"), w("the retina", "la rétine"), w("the cornea", "la cornée")], 0,
          "Muscles of the iris change the size of the pupil.", "Les muscles de l'iris font varier le diamètre de la pupille."),
      ]),
      B("PG.BIO.HIV_MALARIA", "Health and disease – further questions (2 marks)", "Santé et maladies – questions complémentaires (2 points)", "", "", [
        m(1, "Malaria is passed from person to person by", "Le paludisme se transmet d'une personne à l'autre par", [w("the female Anopheles mosquito", "la femelle du moustique anophèle"), w("the housefly", "la mouche domestique"), w("contaminated water", "l'eau contaminée"), w("the tsetse fly", "la mouche tsé-tsé")], 0,
          "The female Anopheles injects Plasmodium with its saliva when it bites.", "La femelle de l'anophèle injecte le Plasmodium avec sa salive en piquant."),
        m(1, "HIV weakens the body's defences because it destroys", "Le VIH affaiblit les défenses de l'organisme parce qu'il détruit", [w("some white blood cells (lymphocytes)", "certains globules blancs (lymphocytes)"), w("red blood cells", "les globules rouges"), w("platelets", "les plaquettes"), w("nerve cells", "les cellules nerveuses")], 0,
          "HIV infects and kills T-helper lymphocytes, so the immune system can no longer fight infections.", "Le VIH infecte et détruit des lymphocytes T auxiliaires : le système immunitaire ne combat plus les infections."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-svt-2", exam: "GCE_O", subject: "SVT", kind: "PAPER", durationMin: 150,
    titleEn: "GCE O Level – Biology (0510) Paper 2, model paper", titleFr: "GCE O Level – Biologie (0510) Paper 2, sujet type",
    parts: [
      P("Section A – 3 compulsory questions (60 marks)", "Section A – 3 questions obligatoires (60 points)", [
        B("GO.BIO.PLANTS", "Question 1 – Transpiration (20 marks)", "Question 1 – Transpiration (20 points)",
          "A leafy shoot is set up in a potometer whose capillary tube has a cross-section of 1 mm². In still air the air bubble moves 30 mm in 5 minutes; in front of a fan it moves 75 mm in 5 minutes. The potometer is shown in the figure below.",
          "Un rameau feuillé est monté dans un potomètre dont le tube capillaire a une section de 1 mm². En air calme, la bulle d'air avance de 30 mm en 5 minutes ; devant un ventilateur, elle avance de 75 mm en 5 minutes. Le potomètre est schématisé sur la figure ci-dessous.", [
          n(4, 1, "(a) Find the rate of bubble movement in still air, in mm per minute.", "(a) Calcule la vitesse de la bulle en air calme, en mm par minute.", 6, ["Rate = 30 / 5 = 6 mm/min."], ["Vitesse = 30 / 5 = 6 mm/min."]),
          n(4, 2, "(b) Find the volume of water taken up in 5 minutes in front of the fan, in mm³.", "(b) Calcule le volume d'eau absorbé en 5 minutes devant le ventilateur, en mm³.", 75, ["Volume = distance × cross-section = 75 × 1.", "= 75 mm³."], ["Volume = distance × section = 75 × 1.", "= 75 mm³."]),
          mc(4, 1, "(c) Why is the rate higher in front of the fan?", "(c) Pourquoi la vitesse est-elle plus grande devant le ventilateur ?", [
            w("Moving air removes water vapour near the stomata, keeping a steep diffusion gradient", "L'air en mouvement chasse la vapeur d'eau près des stomates et maintient un fort gradient de diffusion"),
            w("The fan cools the leaves, so they open their stomata less", "Le ventilateur refroidit les feuilles, qui ouvrent moins leurs stomates"),
            w("The fan adds water to the air", "Le ventilateur ajoute de l'eau à l'air"),
            w("Light intensity is higher near the fan", "L'intensité lumineuse est plus forte près du ventilateur")], 0,
            ["Wind sweeps away the humid layer around the leaf, so water vapour diffuses out faster."], ["Le vent balaie la couche d'air humide autour de la feuille : la vapeur d'eau diffuse plus vite."]),
          t(3, 2, "(d) True or false: a potometer measures water uptake, which is only approximately equal to the water lost by transpiration.", "(d) Vrai ou faux : un potomètre mesure l'absorption d'eau, qui n'est qu'à peu près égale à l'eau perdue par transpiration.", true,
            ["True: a little of the water taken up is used in photosynthesis or kept by the cells."], ["Vrai : une petite partie de l'eau absorbée sert à la photosynthèse ou reste dans les cellules."]),
          es(2, "(e) Explain two adaptations that reduce water loss in plants of the dry Far North Region.", "(e) Explique deux adaptations qui réduisent les pertes d'eau chez les plantes de la région sèche de l'Extrême-Nord.", sci(3, 1, 1),
            ["A thick waxy cuticle reduces evaporation from the leaf surface.", "Few or sunken stomata, or small/rolled leaves (or spines), trap humid air and reduce the surface for water loss."],
            ["Une cuticule cireuse épaisse limite l'évaporation à la surface des feuilles.", "Des stomates peu nombreux ou enfoncés, des feuilles petites, enroulées (ou des épines) retiennent l'air humide et réduisent la surface de perte d'eau."]),
        ], G_POTOMETER),
        B("GO.BIO.DIGESTION", "Question 2 – Enzymes (20 marks)", "Question 2 – Enzymes (20 points)",
          "Starch solution is mixed with amylase at different temperatures. The time taken for the starch to disappear is: 10 °C: 20 min; 25 °C: 10 min; 37 °C: 4 min; 60 °C: starch never disappears.",
          "On mélange de l'empois d'amidon avec de l'amylase à différentes températures. Le temps nécessaire à la disparition de l'amidon est : 10 °C : 20 min ; 25 °C : 10 min ; 37 °C : 4 min ; 60 °C : l'amidon ne disparaît jamais.", [
          mc(4, 1, "(a) Near which temperature is the enzyme most active?", "(a) Vers quelle température l'enzyme est-elle la plus active ?", ["37 °C", "10 °C", "25 °C", "60 °C"], 0,
            ["The shortest time (4 min) means the fastest reaction: around 37 °C."], ["Le temps le plus court (4 min) signifie la réaction la plus rapide : vers 37 °C."]),
          n(4, 2, "(b) Taking rate = 1 / time, find the rate at 37 °C, in min⁻¹.", "(b) En prenant vitesse = 1 / temps, calcule la vitesse à 37 °C, en min⁻¹.", 0.25, ["Rate = 1 / 4 = 0.25 min⁻¹."], ["Vitesse = 1 / 4 = 0,25 min⁻¹."]),
          mc(4, 1, "(c) Why is no starch digested at 60 °C?", "(c) Pourquoi l'amidon n'est-il pas digéré à 60 °C ?", [
            w("The enzyme is denatured: its active site changes shape", "L'enzyme est dénaturée : son site actif change de forme"),
            w("The enzyme is only slowed down", "L'enzyme est seulement ralentie"),
            w("Starch is destroyed by heat", "L'amidon est détruit par la chaleur"),
            w("Too much product is formed", "Il se forme trop de produit")], 0,
            ["High temperature breaks the bonds holding the protein's shape; starch no longer fits the active site."], ["La forte température rompt les liaisons qui maintiennent la forme de la protéine ; l'amidon ne s'adapte plus au site actif."]),
          mc(3, 1, "(d) Which reagent shows whether starch is still present?", "(d) Quel réactif montre si l'amidon est encore présent ?", [w("iodine solution (blue-black)", "l'eau iodée (bleu-noir)"), w("Benedict's solution", "la liqueur de Benedict"), w("biuret reagent", "le réactif du biuret"), w("ethanol", "l'éthanol")], 0,
            ["Iodine turns blue-black with starch and stays brown when starch is gone."], ["L'eau iodée devient bleu-noir avec l'amidon et reste brune quand il a disparu."]),
          es(2, "(e) Describe three ways in which the ileum is adapted for absorbing digested food.", "(e) Décris trois adaptations de l'iléon à l'absorption des nutriments.", sci(3, 1, 1),
            ["It is long and folded, with villi and microvilli giving a huge surface area.", "The villus wall is one cell thick, so the diffusion distance is short.", "Each villus has a dense capillary network and a lacteal that carry absorbed food away, keeping the gradient."],
            ["Il est long et plissé, avec villosités et microvillosités : surface immense.", "La paroi de la villosité n'a qu'une couche de cellules : distance de diffusion courte.", "Chaque villosité a un réseau dense de capillaires et un chylifère qui emportent les nutriments et maintiennent le gradient."]),
        ]),
        B("PG.BIO.GENETICS", "Question 3 – Genetics (20 marks)", "Question 3 – Génétique (20 points)",
          "In a flowering plant, the allele for red flowers (R) is dominant over the allele for white flowers (r).", "Chez une plante à fleurs, l'allèle fleur rouge (R) domine l'allèle fleur blanche (r).", [
          mc(3, 1, "(a) What is the genotype of a heterozygous red plant?", "(a) Quel est le génotype d'une plante rouge hétérozygote ?", ["Rr", "RR", "rr", "R"], 0,
            ["Heterozygous means two different alleles: Rr."], ["Hétérozygote signifie deux allèles différents : Rr."]),
          n(4, 2, "(b) Two heterozygous plants are crossed. What fraction of the offspring is expected to be white? Give a decimal.", "(b) On croise deux plantes hétérozygotes. Quelle proportion des descendants devrait être blanche ? Donne un nombre décimal.", 0.25,
            ["Rr × Rr gives RR, Rr, Rr, rr.", "Only rr is white: 1/4 = 0.25."], ["Rr × Rr donne RR, Rr, Rr, rr.", "Seul rr est blanc : 1/4 = 0,25."]),
          n(4, 1, "(c) It is given that 3/4 of the offspring are red. Out of 240 offspring, how many are expected to be red?", "(c) On admet que 3/4 des descendants sont rouges. Sur 240 descendants, combien devraient être rouges ?", 180, ["240 × 3/4 = 180."], ["240 × 3/4 = 180."]),
          mc(4, 2, "(d) How can you find out whether a red plant is RR or Rr?", "(d) Comment savoir si une plante rouge est RR ou Rr ?", [
            w("Cross it with a white (rr) plant: any white offspring show it is Rr", "La croiser avec une plante blanche (rr) : des descendants blancs montrent qu'elle est Rr"),
            w("Cross it with another red plant: all offspring red show it is Rr", "La croiser avec une autre plante rouge : des descendants tous rouges montrent qu'elle est Rr"),
            w("Look at the colour of its flowers", "Regarder la couleur de ses fleurs"),
            w("Count its chromosomes", "Compter ses chromosomes")], 0,
            ["This is a test cross: RR × rr gives all red; Rr × rr gives half white."], ["C'est un croisement-test : RR × rr donne tous rouges ; Rr × rr donne moitié blancs."]),
          es(2, "(e) State two differences between mitosis and meiosis.", "(e) Donne deux différences entre la mitose et la méiose.", sci(3, 1, 1),
            ["Mitosis gives 2 cells, meiosis gives 4 cells.", "Mitosis keeps the chromosome number (diploid, identical cells); meiosis halves it (haploid, genetically different gametes)."],
            ["La mitose donne 2 cellules, la méiose en donne 4.", "La mitose conserve le nombre de chromosomes (cellules diploïdes identiques) ; la méiose le réduit de moitié (gamètes haploïdes génétiquement différents)."]),
        ]),
      ]),
      P("Section B – 2 questions (40 marks; in the official paper, choose 2 of 4)", "Section B – 2 questions (40 points ; au vrai GCE, 2 au choix sur 4)", [
        B("GO.BIO.ECOLOGY", "Question 4 – A food chain (20 marks)", "Question 4 – Une chaîne alimentaire (20 points)",
          "On a farm near Bafoussam: maize → grasshopper → lizard → hawk. The maize plants fix 50 000 kJ of energy. About 10 % of the energy passes to the next level. The farmer sprays an insecticide that is not broken down in animals.",
          "Dans une ferme près de Bafoussam : maïs → criquet → lézard → épervier. Les plants de maïs fixent 50 000 kJ d'énergie. Environ 10 % de l'énergie passe au niveau suivant. L'agriculteur pulvérise un insecticide que les animaux ne dégradent pas.", [
          n(4, 1, "(a) How much energy, in kJ, reaches the lizards?", "(a) Quelle énergie, en kJ, atteint les lézards ?", 500, ["Grasshoppers: 10 % of 50 000 = 5 000 kJ.", "Lizards: 10 % of 5 000 = 500 kJ."], ["Criquets : 10 % de 50 000 = 5 000 kJ.", "Lézards : 10 % de 5 000 = 500 kJ."]),
          mc(3, 1, "(b) What is the trophic position of the lizard?", "(b) Quelle est la place trophique du lézard ?", [w("secondary consumer", "consommateur secondaire"), w("primary consumer", "consommateur primaire"), w("producer", "producteur"), w("decomposer", "décomposeur")], 0,
            ["It eats the grasshopper, which eats the producer: secondary consumer."], ["Il mange le criquet, qui mange le producteur : consommateur secondaire."]),
          mc(4, 2, "(c) Which animal is likely to end up with the highest concentration of insecticide in its body?", "(c) Quel animal risque d'avoir la plus forte concentration d'insecticide dans son corps ?", [w("the hawk", "l'épervier"), w("the grasshopper", "le criquet"), w("the lizard", "le lézard"), w("all the same", "tous pareil")], 0,
            ["The insecticide accumulates at each level (bioaccumulation): the top carnivore eats many contaminated prey."], ["L'insecticide s'accumule à chaque niveau (bioaccumulation) : le carnivore final mange de nombreuses proies contaminées."]),
          es(2, "(d) Fertilisers washed from such farms reach a lake. Describe three consequences for the lake and suggest two ways of preventing them.", "(d) Des engrais lessivés depuis ces fermes atteignent un lac. Décris trois conséquences pour le lac et propose deux moyens de les éviter.", sci(5, 2, 2),
            ["Nitrates and phosphates cause rapid growth of algae (algal bloom).", "Algae die; decomposers use up the dissolved oxygen as they break them down.", "Fish and other animals die from lack of oxygen (eutrophication).", "Prevention: apply fertiliser in the right amount and season, and keep strips of vegetation along the banks."],
            ["Les nitrates et phosphates provoquent une prolifération d'algues.", "Les algues meurent ; les décomposeurs consomment le dioxygène dissous en les dégradant.", "Poissons et autres animaux meurent faute de dioxygène (eutrophisation).", "Prévention : épandre la bonne dose à la bonne saison et garder des bandes de végétation le long des berges."]),
        ]),
        B("GO.BIO.RESP_EXCR", "Question 5 – The kidney (20 marks)", "Question 5 – Le rein (20 points)",
          "The concentration of urea is 0.03 g per 100 cm³ in blood plasma and 2.0 g per 100 cm³ in urine.", "La concentration d'urée est de 0,03 g pour 100 cm³ dans le plasma sanguin et de 2,0 g pour 100 cm³ dans l'urine.", [
          n(4, 2, "(a) By how many times is urea concentrated in the urine? Give 1 decimal place.", "(a) Combien de fois l'urée est-elle concentrée dans l'urine ? Donne le résultat au dixième.", 66.7, ["2.0 / 0.03 = 66.7.", "Urea is about 67 times more concentrated in urine."], ["2,0 / 0,03 = 66,7.", "L'urée est environ 67 fois plus concentrée dans l'urine."], 0.002),
          mc(3, 1, "(b) Where is blood filtered in the nephron?", "(b) Où le sang est-il filtré dans le néphron ?", [w("in the glomerulus and Bowman's capsule", "dans le glomérule et la capsule de Bowman"), w("in the loop of Henle", "dans l'anse de Henle"), w("in the collecting duct", "dans le tube collecteur"), w("in the ureter", "dans l'uretère")], 0,
            ["High pressure in the glomerulus forces small molecules into Bowman's capsule."], ["La forte pression dans le glomérule pousse les petites molécules dans la capsule de Bowman."]),
          mc(3, 1, "(c) Which substance is in the filtrate but is normally absent from urine?", "(c) Quelle substance est dans le filtrat mais normalement absente de l'urine ?", [w("glucose", "le glucose"), w("urea", "l'urée"), w("water", "l'eau"), w("salts", "les sels")], 0,
            ["All glucose is reabsorbed in the first coiled tubule."], ["Tout le glucose est réabsorbé dans le tube contourné proximal."]),
          mc(4, 2, "(d) On a very hot day, more ADH is released. What is the effect?", "(d) Par une journée très chaude, l'organisme libère plus d'ADH. Quel est l'effet ?", [
            w("More water is reabsorbed, giving a small volume of concentrated urine", "Plus d'eau est réabsorbée : urine peu abondante et concentrée"),
            w("Less water is reabsorbed, giving a lot of dilute urine", "Moins d'eau est réabsorbée : urine abondante et diluée"),
            w("Glucose appears in the urine", "Du glucose apparaît dans l'urine"),
            w("Filtration stops", "La filtration s'arrête")], 0,
            ["ADH makes the collecting ducts more permeable to water, which is saved."], ["L'ADH rend les tubes collecteurs plus perméables à l'eau, qui est ainsi économisée."]),
          es(2, "(e) Explain how a dialysis machine replaces the kidneys of a patient with kidney failure.", "(e) Explique comment un appareil de dialyse remplace les reins d'un malade atteint d'insuffisance rénale.", sci(4, 1, 1),
            ["Blood flows from an arm vessel through tubing made of a partially permeable membrane.", "Dialysis fluid on the other side has no urea and normal levels of glucose and salts.", "Urea and excess salts diffuse out into the fluid, while useful substances stay; the cleaned blood returns to the body."],
            ["Le sang passe d'un vaisseau du bras dans un tube fait d'une membrane semi-perméable.", "Le liquide de dialyse, de l'autre côté, est sans urée, avec des taux normaux de glucose et de sels.", "L'urée et les sels en excès diffusent dans le liquide, les substances utiles restent ; le sang épuré retourne dans le corps."]),
        ]),
      ]),
    ],
  }),
];

// ─── English Language 0530 (Paper 2) et Economics 0525 (Paper 2) ──────────────────────────────────────────────
const ARTS: PaperSeed[] = [
  paper({
    id: "paper-gce_o-ang-2", exam: "GCE_O", subject: "ANG", kind: "PAPER", durationMin: 120,
    titleEn: "GCE O Level – English Language (0530) Paper 2, model paper", titleFr: "GCE O Level – Anglais (0530) Paper 2, sujet type",
    parts: [
      P("Section A – Directed writing (20 marks)", "Section A – Écriture dirigée (20 points)", [
        B("GO.ANG.DIRECTED", "Question 1 – Speech (20 marks)", "Question 1 – Discours (20 points)",
          "The principal of your secondary school in Limbe plans to ban mobile phones completely on the campus. As senior prefect, you have been asked to speak for the students at the next general assembly.",
          "Le proviseur de ton lycée à Limbe envisage d'interdire totalement les téléphones portables dans l'établissement. En tant que chef des élèves, tu dois parler au nom des élèves lors de la prochaine assemblée générale.", [
          es(2, "Write your speech (about 250 words). Greet the audience, give the students' view, admit the problems phones cause, and propose three clear rules that could replace a total ban.", "Rédige ton discours en anglais (environ 250 mots). Salue l'assistance, donne le point de vue des élèves, reconnais les problèmes que posent les téléphones et propose trois règles claires qui pourraient remplacer une interdiction totale.", [
            ["task", "Respect de la tâche : salutations, point de vue, problèmes, trois règles", "Task fulfilment: greetings, view, problems, three rules", 8],
            ["org", "Organisation et format du discours (ouverture, paragraphes, clôture)", "Organisation and speech format (opening, paragraphs, closing)", 6],
            ["lang", "Correction de la langue (grammaire, vocabulaire, orthographe)", "Accuracy of language (grammar, vocabulary, spelling)", 6],
          ],
            ["Open with formal greetings: 'The Principal, members of staff, fellow students…'.", "Admit the problems: distraction in class, cheating, theft, social media quarrels.", "Give the students' view: phones help research, contact with parents and mobile-money payments of fees.", "Propose rules: phones off and kept in bags during lessons; use only in the library or at break; confiscation until the end of term for any abuse.", "Close by thanking the audience and asking the administration to consider the proposal."],
            ["Ouvrir par des salutations formelles : « The Principal, members of staff, fellow students… ».", "Reconnaître les problèmes : distraction en classe, fraude, vols, disputes sur les réseaux sociaux.", "Donner le point de vue des élèves : recherches, contact avec les parents, paiement des frais par mobile money.", "Proposer des règles : téléphones éteints et rangés pendant les cours ; usage seulement à la bibliothèque ou à la récréation ; confiscation jusqu'à la fin du trimestre en cas d'abus.", "Conclure en remerciant l'assistance et en demandant à l'administration d'étudier la proposition."]),
        ]),
      ]),
      P("Section B – Composition (30 marks)", "Section B – Rédaction (30 points)", [
        B("GO.ANG.COMPOSITION", "Question 2 – Composition (30 marks)", "Question 2 – Rédaction (30 points)", "", "", [
          es(2, "Write a composition of about 400 words on ONE of the following topics: (a) The day I got lost in a big city. (b) Describe a traditional festival celebrated in your community. (c) 'Social media does more harm than good to young people.' Do you agree? (d) Write a story that illustrates the saying 'Many hands make light work.'", "Rédige en anglais une composition d'environ 400 mots sur UN des sujets suivants : (a) Le jour où je me suis perdu dans une grande ville. (b) Décris une fête traditionnelle célébrée dans ta communauté. (c) « Les réseaux sociaux font plus de mal que de bien aux jeunes. » Es-tu d'accord ? (d) Écris une histoire qui illustre le dicton « Many hands make light work » (l'union fait la force).", [
            ["content", "Contenu : idées pertinentes, développées et adaptées au sujet choisi", "Content: relevant, developed ideas suited to the chosen topic", 10],
            ["org", "Organisation : introduction, paragraphes liés, conclusion", "Organisation: introduction, linked paragraphs, conclusion", 8],
            ["expr", "Expression : grammaire, vocabulaire varié, ponctuation", "Expression: grammar, varied vocabulary, punctuation", 12],
          ],
            ["Choose one topic and plan: introduction, three or four body paragraphs, conclusion.", "Narrative (a, d): set the scene, build to a climax, resolve, and for (d) make the saying clear at the end.", "Descriptive (b): use the senses (sounds of drums, colours, food) and a clear order (preparation, main day, end).", "Argumentative (c): state your position, give three arguments with examples, answer one opposing view, conclude.", "Check tenses, agreement and spelling before handing in."],
            ["Choisir un sujet et faire un plan : introduction, trois ou quatre paragraphes, conclusion.", "Récit (a, d) : poser le cadre, monter vers un moment fort, dénouer, et pour (d) faire ressortir le dicton à la fin.", "Description (b) : utiliser les sens (bruit des tambours, couleurs, plats) et un ordre clair (préparatifs, jour principal, fin).", "Argumentation (c) : annoncer sa position, donner trois arguments avec exemples, réfuter un argument opposé, conclure.", "Vérifier les temps, les accords et l'orthographe avant de rendre la copie."]),
        ]),
      ]),
    ],
  }),
  paper({
    id: "paper-gce_o-eco-2", exam: "GCE_O", subject: "ECO", kind: "PAPER", durationMin: 150,
    titleEn: "GCE O Level – Economics (0525) Paper 2, model paper", titleFr: "GCE O Level – Économie (0525) Paper 2, sujet type",
    parts: [
      P("Paper 2 – 5 questions of 20 marks (in the official paper, choose 5 of 8) (100 marks)", "Paper 2 – 5 questions de 20 points (au vrai GCE, 5 au choix sur 8) (100 points)", [
        B("GO.ECO.DEMAND_SUPPLY", "Question 1 – Demand and supply (20 marks)", "Question 1 – Demande et offre (20 points)",
          "Weekly market for plantains in a town (hypothetical data). Price per bunch (FCFA): 500, 600, 700, 800, 900. Quantity demanded: 100, 90, 80, 70, 60. Quantity supplied: 40, 60, 80, 100, 120.",
          "Marché hebdomadaire des plantains dans une ville (données fictives). Prix du régime (FCFA) : 500, 600, 700, 800, 900. Quantité demandée : 100, 90, 80, 70, 60. Quantité offerte : 40, 60, 80, 100, 120.", [
          n(3, 1, "(a) Find the equilibrium price, in FCFA.", "(a) Donne le prix d'équilibre, en FCFA.", 700, ["Equilibrium where quantity demanded = quantity supplied: 80 = 80 at 700 FCFA."], ["L'équilibre est atteint quand quantité demandée = quantité offerte : 80 = 80 à 700 FCFA."]),
          n(3, 1, "(b) Find the equilibrium quantity, in bunches.", "(b) Donne la quantité d'équilibre, en régimes.", 80, ["At 700 FCFA, 80 bunches are bought and sold."], ["À 700 FCFA, 80 régimes sont achetés et vendus."]),
          n(4, 2, "(c) The council fixes a maximum price of 600 FCFA. Find the shortage, in bunches.", "(c) La mairie fixe un prix maximum de 600 FCFA. Calcule la pénurie, en régimes.", 30, ["At 600 FCFA, demand = 90 and supply = 60.", "Shortage = 90 − 60 = 30 bunches."], ["À 600 FCFA, demande = 90 et offre = 60.", "Pénurie = 90 − 60 = 30 régimes."]),
          mc(4, 1, "(d) A very good harvest occurs. What happens to the market?", "(d) Une très bonne récolte a lieu. Que se passe-t-il sur le marché ?", [
            w("Supply increases (shifts right); price falls and quantity rises", "L'offre augmente (déplacement à droite) ; le prix baisse et la quantité augmente"),
            w("Demand increases; price rises", "La demande augmente ; le prix monte"),
            w("Supply decreases; price rises", "L'offre diminue ; le prix monte"),
            w("Nothing changes", "Rien ne change")], 0,
            ["More is offered at every price, so the supply curve shifts right to a lower equilibrium price."], ["Plus de quantités sont offertes à chaque prix : la courbe d'offre se déplace à droite, le prix d'équilibre baisse."]),
          es(2, "(e) Explain three consequences of the maximum price fixed in (c).", "(e) Explique trois conséquences du prix maximum fixé en (c).", eco(3, 2, 1),
            ["Shortages and queues, because demand exceeds supply.", "A black (parallel) market where plantains are sold above the legal price.", "Rationing or 'first come, first served'; farmers may also produce less in the future."],
            ["Pénuries et files d'attente, car la demande dépasse l'offre.", "Un marché noir (parallèle) où les plantains se vendent au-dessus du prix légal.", "Rationnement ou « premier arrivé, premier servi » ; les producteurs risquent aussi de produire moins à l'avenir."]),
        ]),
        B("GO.ECO.ELASTICITY", "Question 2 – Elasticity (20 marks)", "Question 2 – Élasticité (20 points)",
          "A bakery raises the price of a loaf from 200 FCFA to 250 FCFA. Daily sales fall from 1 000 to 900 loaves.", "Une boulangerie augmente le prix de la baguette de 200 FCFA à 250 FCFA. Les ventes quotidiennes passent de 1 000 à 900 baguettes.", [
          n(3, 1, "(a) Find the percentage change in price.", "(a) Calcule la variation du prix en pourcentage.", 25, ["(250 − 200) / 200 × 100 = 25 %."], ["(250 − 200) / 200 × 100 = 25 %."]),
          n(3, 1, "(b) Find the percentage change in quantity demanded (give the sign).", "(b) Calcule la variation de la quantité demandée en pourcentage (avec le signe).", -10, ["(900 − 1 000) / 1 000 × 100 = −10 %."], ["(900 − 1 000) / 1 000 × 100 = −10 %."]),
          n(4, 2, "(c) It is given that price rose by 25 % and quantity fell by 10 %. Find the price elasticity of demand, as a positive number.", "(c) On admet que le prix a augmenté de 25 % et la quantité baissé de 10 %. Calcule l'élasticité-prix de la demande, en valeur absolue.", 0.4, ["PED = % change in Qd / % change in P = −10 / 25 = −0.4.", "In absolute value: 0.4."], ["Élasticité = variation % de Qd / variation % de P = −10 / 25 = −0,4.", "En valeur absolue : 0,4."]),
          mc(3, 1, "(d) Demand for bread here is", "(d) Ici, la demande de pain est", [w("price-inelastic", "inélastique au prix"), w("price-elastic", "élastique au prix"), w("perfectly elastic", "parfaitement élastique"), w("unitary", "unitaire")], 0,
            ["|PED| = 0.4 < 1: quantity changes proportionally less than price."], ["|e| = 0,4 < 1 : la quantité varie proportionnellement moins que le prix."]),
          es(2, "(e) Explain two ways in which the government or a firm can use knowledge of price elasticity of demand.", "(e) Explique deux façons dont l'État ou une entreprise peut utiliser la connaissance de l'élasticité-prix de la demande.", eco(3, 2, 2),
            ["A firm raises the price of goods with inelastic demand to increase total revenue (as the bakery did: 200 000 → 225 000 FCFA).", "The government taxes goods with inelastic demand (fuel, beer, cigarettes) because sales fall little and tax revenue is high."],
            ["Une entreprise augmente le prix des biens à demande inélastique pour accroître sa recette totale (la boulangerie passe de 200 000 à 225 000 FCFA).", "L'État taxe les biens à demande inélastique (carburant, bière, cigarettes) : les ventes baissent peu et la recette fiscale est élevée."]),
        ]),
        B("GO.ECO.COSTS", "Question 3 – Costs of production (20 marks)", "Question 3 – Coûts de production (20 points)",
          "A soap factory in Douala has fixed costs of 500 000 FCFA per month and a variable cost of 150 FCFA per bar. It produces 10 000 bars a month and sells each at 250 FCFA (hypothetical data).",
          "Une savonnerie de Douala a des coûts fixes de 500 000 FCFA par mois et un coût variable de 150 FCFA par savon. Elle produit 10 000 savons par mois et les vend 250 FCFA l'unité (données fictives).", [
          n(3, 1, "(a) Find the total cost of 10 000 bars, in FCFA.", "(a) Calcule le coût total de 10 000 savons, en FCFA.", 2000000, ["TC = FC + VC = 500 000 + 150 × 10 000.", "TC = 2 000 000 FCFA."], ["CT = CF + CV = 500 000 + 150 × 10 000.", "CT = 2 000 000 FCFA."]),
          n(3, 1, "(b) It is given that TC = 2 000 000 FCFA. Find the average cost per bar, in FCFA.", "(b) On admet que CT = 2 000 000 FCFA. Calcule le coût moyen d'un savon, en FCFA.", 200, ["AC = TC / Q = 2 000 000 / 10 000 = 200 FCFA."], ["CM = CT / Q = 2 000 000 / 10 000 = 200 FCFA."]),
          n(4, 1, "(c) It is given that TC = 2 000 000 FCFA. Find the monthly profit, in FCFA.", "(c) On admet que CT = 2 000 000 FCFA. Calcule le bénéfice mensuel, en FCFA.", 500000, ["Revenue = 250 × 10 000 = 2 500 000 FCFA.", "Profit = 2 500 000 − 2 000 000 = 500 000 FCFA."], ["Recette = 250 × 10 000 = 2 500 000 FCFA.", "Bénéfice = 2 500 000 − 2 000 000 = 500 000 FCFA."]),
          es(2, "(d) The factory plans to double its output. Explain three internal economies of scale it may enjoy.", "(d) La savonnerie prévoit de doubler sa production. Explique trois économies d'échelle internes dont elle pourrait profiter.", eco(5, 3, 2),
            ["Purchasing economies: buying palm oil and caustic soda in bulk at a discount.", "Technical economies: larger, more efficient machines; fixed costs spread over more bars, so average cost falls.", "Financial economies: banks lend more easily and at lower interest to a large firm; marketing costs per bar also fall."],
            ["Économies d'achat : acheter l'huile de palme et la soude en gros, avec remise.", "Économies techniques : machines plus grandes et plus efficaces ; les coûts fixes sont répartis sur plus de savons, le coût moyen baisse.", "Économies financières : les banques prêtent plus facilement et à moindre taux à une grande entreprise ; le coût publicitaire par savon baisse aussi."]),
        ]),
        B("GO.ECO.MONEY_BANK", "Question 4 – Money and banking (20 marks)", "Question 4 – Monnaie et banques (20 points)",
          "Commercial banks must keep a cash reserve ratio of 20 %. A customer deposits 1 000 000 FCFA in a bank.", "Les banques commerciales doivent garder un coefficient de réserves de 20 %. Un client dépose 1 000 000 FCFA dans une banque.", [
          n(3, 1, "(a) Find the credit multiplier.", "(a) Calcule le multiplicateur de crédit.", 5, ["Multiplier = 1 / reserve ratio = 1 / 0.2 = 5."], ["Multiplicateur = 1 / coefficient de réserves = 1 / 0,2 = 5."]),
          n(4, 2, "(b) It is given that the multiplier is 5. Find the total deposits the banking system can create from this deposit, in FCFA.", "(b) On admet que le multiplicateur vaut 5. Calcule le total des dépôts que le système bancaire peut créer à partir de ce dépôt, en FCFA.", 5000000, ["Total deposits = 1 000 000 × 5.", "= 5 000 000 FCFA."], ["Total des dépôts = 1 000 000 × 5.", "= 5 000 000 FCFA."]),
          mc(3, 1, "(c) Which institution is the central bank of Cameroon and the other CEMAC countries?", "(c) Quelle institution est la banque centrale du Cameroun et des autres pays de la CEMAC ?", [w("the BEAC", "la BEAC"), w("the World Bank", "la Banque mondiale"), w("the IMF", "le FMI"), w("the BCEAO", "la BCEAO")], 0,
            ["The Bank of Central African States (BEAC) issues the CFA franc of Central Africa."], ["La Banque des États de l'Afrique centrale (BEAC) émet le franc CFA d'Afrique centrale."]),
          es(2, "(d) Explain four functions of a central bank.", "(d) Explique quatre fonctions d'une banque centrale.", eco(5, 3, 2),
            ["It issues the currency (notes and coins).", "It is the banker to the government (keeps its accounts, manages its borrowing).", "It is the bankers' bank and lender of last resort to commercial banks.", "It carries out monetary policy (interest rates, reserve ratio) to control credit and inflation, and keeps the foreign-exchange reserves."],
            ["Elle émet la monnaie (billets et pièces).", "Elle est la banque de l'État (tient ses comptes, gère ses emprunts).", "Elle est la banque des banques et le prêteur en dernier ressort.", "Elle conduit la politique monétaire (taux d'intérêt, réserves obligatoires) pour contrôler le crédit et l'inflation, et garde les réserves de change."]),
        ]),
        B("GO.ECO.TRADE", "Question 5 – International trade (20 marks)", "Question 5 – Commerce international (20 points)",
          "A country (hypothetical data) exports goods worth 2 400 billion FCFA and imports goods worth 2 900 billion FCFA in one year.", "Un pays (données fictives) exporte des marchandises pour 2 400 milliards de FCFA et en importe pour 2 900 milliards de FCFA en un an.", [
          mc(3, 1, "(a) Which is an invisible export?", "(a) Lequel est une exportation invisible ?", [w("services sold to foreign tourists", "des services vendus à des touristes étrangers"), w("cocoa beans", "des fèves de cacao"), w("timber", "du bois"), w("crude oil", "du pétrole brut")], 0,
            ["Invisibles are services; tourism earns foreign currency without goods crossing the border."], ["Les invisibles sont des services ; le tourisme rapporte des devises sans que des marchandises franchissent la frontière."]),
          n(4, 1, "(b) Find the balance of trade, in billion FCFA (give the sign).", "(b) Calcule la balance commerciale, en milliards de FCFA (avec le signe).", -500, ["Balance of trade = visible exports − visible imports = 2 400 − 2 900.", "= −500 billion FCFA (a deficit)."], ["Balance commerciale = exportations − importations de biens = 2 400 − 2 900.", "= −500 milliards de FCFA (déficit)."]),
          t(3, 1, "(c) True or false: a tariff is a tax on imported goods.", "(c) Vrai ou faux : un droit de douane est un impôt sur les marchandises importées.", true, ["True: it raises the price of imports to protect local producers or to earn revenue."], ["Vrai : il renchérit les importations pour protéger les producteurs locaux ou procurer des recettes."]),
          es(2, "(d) Explain three reasons why a country restricts imports and two disadvantages of doing so.", "(d) Explique trois raisons pour lesquelles un pays limite ses importations et deux inconvénients de ces restrictions.", eco(5, 3, 2),
            ["Reasons: protect infant industries and jobs; correct a balance of trade deficit; raise government revenue (or block harmful goods, prevent dumping).", "Disadvantage 1: consumers pay higher prices and have less choice.", "Disadvantage 2: partner countries may retaliate, and protected firms may stay inefficient."],
            ["Raisons : protéger les industries naissantes et l'emploi ; corriger un déficit commercial ; procurer des recettes à l'État (ou bloquer des produits dangereux, éviter le dumping).", "Inconvénient 1 : les consommateurs paient plus cher et ont moins de choix.", "Inconvénient 2 : les pays partenaires peuvent riposter, et les entreprises protégées peuvent rester peu efficaces."]),
        ]),
      ]),
    ],
  }),
];

export const PAPERS_GCE: PaperSeed[] = [...MATH, ...PHY, ...CHI, ...SVT, ...ARTS];
