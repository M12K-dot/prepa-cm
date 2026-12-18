// Sujets type concours, suite (PAPERS_CONCOURS_2) : écoles de gestion, d'administration, de statistique, de journalisme,
// de sport, corps en tenue et douanes. Mêmes règles que content-papers-concours.mts : une épreuve blanche par épreuve réelle
// relevée dans docs/sources (concours.md, scan/concours.md, scan/banques-1.md § 2), contenus 100 % originaux et bilingues,
// points des titres calculés à partir des questions. Les documents des synthèses sont rédigés pour l'épreuve.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay, type C } from "./kit.mts";
import type { ExerciseSeed } from "./content.mts";

type Q = ExerciseSeed;
type Rubric = [string, string, string, number][];
type Fig = { svg: string; altFr: string; altEn: string };

const arr = (s: string | string[]) => (Array.isArray(s) ? s : [s]);
const w = (fr: string, en: string): C => ({ fr, en });
// QCM, 1 point par défaut, corrigé en une étape.
const m = (d: number, fr: string, en: string, c: C[], ok: number, sFr: string, sEn: string, points = 1): Q =>
  mcq({ d, fr, en, c, ok, sFr: [sFr], sEn: [sEn], points });
const n = (points: number, d: number, fr: string, en: string, ans: number | string, sFr: string | string[], sEn: string | string[], tol?: number): Q =>
  num({ d, fr, en, ans, tol, sFr: arr(sFr), sEn: arr(sEn), points });
const t = (d: number, fr: string, en: string, ok: boolean, sFr: string, sEn: string, points = 1): Q =>
  tf({ d, fr, en, ok, sFr: [sFr], sEn: [sEn], points });
const es = (d: number, fr: string, en: string, rubric: Rubric, sFr: string[], sEn: string[]): Q =>
  essay({ d, fr, en, rubric, sFr, sEn });

// Grilles.
const diss = (a: number, b: number, c: number, d: number): Rubric => [
  ["pert", "Compréhension du sujet et pertinence des idées", "Grasp of the topic and relevance of ideas", a],
  ["conc", "Maîtrise des connaissances et des concepts", "Command of knowledge and concepts", b],
  ["coh", "Cohérence du plan et de l'argumentation", "Coherent plan and argument", c],
  ["pres", "Présentation et qualité de la langue", "Presentation and quality of language", d],
];
const sci = (a: number, b: number, c: number): Rubric => [
  ["exact", "Exactitude scientifique des éléments", "Scientific accuracy", a],
  ["vocab", "Vocabulaire scientifique et schémas justes", "Correct scientific vocabulary and diagrams", b],
  ["org", "Organisation et clarté de l'exposé", "Organisation and clarity", c],
];

const pts = (qs: Q[]) => qs.reduce((s, q) => s + (q.points ?? 1), 0);
const labFr = (x: number) => `(${String(x).replace(".", ",")} point${x >= 2 ? "s" : ""})`;
const labEn = (x: number) => `(${x} mark${x === 1 ? "" : "s"})`;
const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: Q[], figure?: Fig): PaperBlock =>
  ({ topic, titleFr: `${titleFr} ${labFr(pts(questions))}`, titleEn: `${titleEn} ${labEn(pts(questions))}`, stemFr, stemEn, questions, ...(figure ? { figure } : {}) });
const P = (titleFr: string, titleEn: string, blocks: PaperBlock[]): PaperPart => {
  const total = blocks.reduce((s, b) => s + pts(b.questions), 0);
  return { titleFr: `${titleFr} ${labFr(total)}`, titleEn: `${titleEn} ${labEn(total)}`, blocks };
};
const S = (id: string, exam: string, subject: string, durationMin: number, titleFr: string, titleEn: string, parts: PaperPart[]): PaperSeed =>
  paper({ id, exam, subject, kind: "PAPER", durationMin, titleFr, titleEn, parts });

const SVG = (wd: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wd} ${h}" width="${wd}" height="${h}" font-family="sans-serif" font-size="13"><rect width="${wd}" height="${h}" fill="#fff"/>${body}</svg>`;

// ─── Figures ────────────────────────────────────────────────────────────────────────────────────────────────

// Grilles propres à ce fichier.
const court = (a: number, b: number): Rubric => [
  ["exact", "Exactitude et précision des connaissances", "Accurate and precise knowledge", a],
  ["clar", "Clarté et concision de la réponse", "Clear and concise answer", b],
];
const synth = (a: number, b: number, c: number, d: number): Rubric => [
  ["fid", "Fidélité aux documents, sans opinion personnelle", "Faithful to the documents, no personal opinion", a],
  ["conf", "Confrontation des documents (rapprochements et oppositions)", "Documents compared (links and contrasts)", b],
  ["plan", "Plan thématique annoncé, titre, introduction et conclusion", "Announced thematic plan, title, introduction and conclusion", c],
  ["lang", "Langue correcte et longueur imposée respectée", "Correct language and word limit respected", d],
];
const writ = (a: number, b: number, c: number): Rubric => [
  ["cont", "Contenu pertinent et idées développées", "Relevant content and developed ideas", a],
  ["org", "Organisation en paragraphes et connecteurs", "Paragraphing and linking words", b],
  ["lang", "Grammaire, vocabulaire et orthographe", "Grammar, vocabulary and spelling", c],
];

// ─── Figures ────────────────────────────────────────────────────────────────────────────────────────────────
// Arbre pondéré : racine (30 ; 100), A (150 ; 50), B (150 ; 150), feuilles D et D̄ en x = 300.
const FIG_ARBRE: Fig = {
  svg: SVG(360, 200, `<g stroke="#0f172a" stroke-width="1.5"><line x1="30" y1="100" x2="140" y2="52"/><line x1="30" y1="100" x2="140" y2="148"/><line x1="160" y1="50" x2="290" y2="25"/><line x1="160" y1="50" x2="290" y2="75"/><line x1="160" y1="150" x2="290" y2="125"/><line x1="160" y1="150" x2="290" y2="175"/></g><circle cx="30" cy="100" r="3" fill="#0f172a"/><g fill="#0f172a"><text x="144" y="55">A</text><text x="144" y="155">B</text><text x="296" y="29" fill="#047857">D</text><text x="296" y="79">D̄</text><text x="296" y="129" fill="#047857">D</text><text x="296" y="179">D̄</text><text x="70" y="68">0,6</text><text x="70" y="140">0,4</text><text x="210" y="30">0,03</text><text x="210" y="74">0,97</text><text x="210" y="130">0,05</text><text x="210" y="174">0,95</text></g>`),
  altFr: "Arbre pondéré : de la racine partent A (0,6) et B (0,4) ; de A partent D (0,03) et D̄ (0,97) ; de B partent D (0,05) et D̄ (0,95).",
  altEn: "Weighted tree: from the root, A (0.6) and B (0.4); from A, D (0.03) and D̄ (0.97); from B, D (0.05) and D̄ (0.95).",
};

// ─── ESSEC Douala ───────────────────────────────────────────────────────────────────────────────────────────
const ESSEC: PaperSeed[] = [
  S("paper-essec-math-1", "ESSEC", "MATH", 120, "Concours ESSEC Douala – Mathématiques générales (2 h), sujet type", "ESSEC Douala entrance exam – General mathematics (2 h), model paper", [
    P("Partie I – Analyse", "Part I – Analysis", [
      B("CG.MATH.ANALYSE", "Exercice 1 – Coût, recette et bénéfice", "Exercise 1 – Cost, revenue and profit",
        "Une entreprise fabrique q centaines d'articles (0 < q ≤ 10). Son coût total, en millions de FCFA, est C(q) = q² − 4q + 9 et sa recette est R(q) = 4q.",
        "A firm makes q hundred items (0 < q ≤ 10). Its total cost, in millions of CFA francs, is C(q) = q² − 4q + 9 and its revenue is R(q) = 4q.",
        [
          n(1, 1, "1. Calcule le coût total C(2), en millions de FCFA.", "1. Compute the total cost C(2), in millions of CFA francs.", 5,
            ["C(2) = 4 − 8 + 9 = 5."], ["C(2) = 4 − 8 + 9 = 5."]),
          m(2, "2. Le coût moyen est CM(q) = C(q)/q. Pour quelle production est-il minimal ?", "2. The average cost is AC(q) = C(q)/q. For which output is it smallest?", [w("q = 3", "q = 3"), w("q = 2", "q = 2"), w("q = 4,5", "q = 4.5"), w("q = 9", "q = 9")], 0,
            "CM(q) = q − 4 + 9/q, CM'(q) = 1 − 9/q² s'annule en q = 3 (négative avant, positive après) ; CM(3) = 2.", "AC(q) = q − 4 + 9/q, AC'(q) = 1 − 9/q² is zero at q = 3 (negative before, positive after); AC(3) = 2.", 2),
          n(2, 2, "3. Le bénéfice est B(q) = R(q) − C(q). Calcule le bénéfice maximal, en millions de FCFA.", "3. The profit is P(q) = R(q) − C(q). Compute the maximum profit, in millions of CFA francs.", 7,
            ["B(q) = −q² + 8q − 9 ; B'(q) = −2q + 8 s'annule en q = 4.", "B(4) = −16 + 32 − 9 = 7."], ["P(q) = −q² + 8q − 9; P'(q) = −2q + 8 is zero at q = 4.", "P(4) = −16 + 32 − 9 = 7."]),
          m(2, "4. L'entreprise est bénéficiaire (B(q) > 0) exactement pour :", "4. The firm makes a profit (P(q) > 0) exactly for:", [w("4 − √7 < q < 4 + √7", "4 − √7 < q < 4 + √7"), w("q > 4", "q > 4"), w("1 < q < 9", "1 < q < 9"), w("q < 4 + √7", "q < 4 + √7")], 0,
            "q² − 8q + 9 = 0 a pour racines 4 ± √7 ; −q² + 8q − 9 est positif entre les racines.", "q² − 8q + 9 = 0 has roots 4 ± √7; −q² + 8q − 9 is positive between the roots.", 1),
        ]),
      B("CG.MATH.SUITES", "Exercice 2 – Suite arithmético-géométrique", "Exercise 2 – Arithmetic-geometric sequence",
        "On pose u₀ = 2 et, pour tout entier n, uₙ₊₁ = 0,5 uₙ + 3. On pose vₙ = uₙ − 6.",
        "Let u₀ = 2 and, for every integer n, uₙ₊₁ = 0.5 uₙ + 3. Let vₙ = uₙ − 6.",
        [
          m(1, "1. La suite (vₙ) est géométrique de raison :", "1. The sequence (vₙ) is geometric with common ratio:", ["0,5", "3", "2", "−6"], 0,
            "vₙ₊₁ = 0,5uₙ + 3 − 6 = 0,5(uₙ − 6) = 0,5vₙ.", "vₙ₊₁ = 0.5uₙ + 3 − 6 = 0.5(uₙ − 6) = 0.5vₙ."),
          n(1, 1, "2. Calcule u₃.", "2. Compute u₃.", 5.5,
            ["vₙ = −4 × 0,5ⁿ, donc uₙ = 6 − 4 × 0,5ⁿ.", "u₃ = 6 − 4/8 = 5,5."], ["vₙ = −4 × 0.5ⁿ, so uₙ = 6 − 4 × 0.5ⁿ.", "u₃ = 6 − 4/8 = 5.5."]),
          n(1, 1, "3. Quelle est la limite de (uₙ) ?", "3. What is the limit of (uₙ)?", 6,
            ["0,5ⁿ tend vers 0 car |0,5| < 1, donc uₙ tend vers 6."], ["0.5ⁿ tends to 0 since |0.5| < 1, so uₙ tends to 6."]),
          n(1, 2, "4. Calcule v₀ + v₁ + v₂ + v₃.", "4. Compute v₀ + v₁ + v₂ + v₃.", -7.5,
            ["Somme de 4 termes géométriques : v₀(1 − 0,5⁴)/(1 − 0,5).", "−4 × 0,9375/0,5 = −7,5."], ["Sum of 4 geometric terms: v₀(1 − 0.5⁴)/(1 − 0.5).", "−4 × 0.9375/0.5 = −7.5."]),
        ]),
    ]),
    P("Partie II – Algèbre et dénombrement", "Part II – Algebra and counting", [
      B("CG.MATH.MATRICES", "Exercice 3 – Système linéaire", "Exercise 3 – Linear system",
        "On considère le système (S) : x + y + z = 6 ; 2x − y + z = 3 ; x + 2y − z = 2, de matrice A = [[1, 1, 1], [2, −1, 1], [1, 2, −1]].",
        "Consider the system (S): x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2, with matrix A = [[1, 1, 1], [2, −1, 1], [1, 2, −1]].",
        [
          n(2, 2, "1. Calcule le déterminant de A.", "1. Compute the determinant of A.", 7,
            ["Développement selon la 1re ligne : 1(1 − 2) − 1(−2 − 1) + 1(4 + 1).", "−1 + 3 + 5 = 7."], ["Expansion along row 1: 1(1 − 2) − 1(−2 − 1) + 1(4 + 1).", "−1 + 3 + 5 = 7."]),
          m(1, "2. Le système (S) :", "2. The system (S):", [w("admet une solution unique", "has exactly one solution"), w("n'admet aucune solution", "has no solution"), w("admet une infinité de solutions", "has infinitely many solutions"), w("admet exactement deux solutions", "has exactly two solutions")], 0,
            "det A = 7 ≠ 0 : A est inversible, la solution est unique.", "det A = 7 ≠ 0: A is invertible, the solution is unique."),
          n(1, 2, "3. Résous (S). Donne la valeur de x.", "3. Solve (S). Give the value of x.", 1,
            ["L1 + L3 : 2x + 3y = 8 ; L2 + L3 : 3x + y = 5.", "y = 5 − 3x, donc 2x + 15 − 9x = 8 et x = 1 (puis y = 2, z = 3)."], ["R1 + R3: 2x + 3y = 8; R2 + R3: 3x + y = 5.", "y = 5 − 3x, so 2x + 15 − 9x = 8 and x = 1 (then y = 2, z = 3)."]),
          n(1, 1, "4. Donne la valeur de z.", "4. Give the value of z.", 3,
            ["x = 1, y = 2 ; z = 6 − 1 − 2 = 3 (vérification : 2 − 2 + 3 = 3)."], ["x = 1, y = 2; z = 6 − 1 − 2 = 3 (check: 2 − 2 + 3 = 3)."]),
        ]),
      B("CG.MATH.PROBA", "Exercice 4 – Tirage simultané", "Exercise 4 – Simultaneous draw",
        "Une urne contient 4 boules rouges et 6 boules blanches. On tire simultanément 3 boules au hasard.",
        "A bag holds 4 red balls and 6 white balls. Three balls are drawn at random at the same time.",
        [
          n(1, 1, "1. Combien de tirages sont possibles ?", "1. How many draws are possible?", 120,
            ["C(10, 3) = 10 × 9 × 8 / 6 = 120."], ["C(10, 3) = 10 × 9 × 8 / 6 = 120."]),
          m(1, "2. Probabilité d'obtenir 3 boules rouges :", "2. Probability of 3 red balls:", ["1/30", "1/10", "4/10", "1/120"], 0,
            "C(4, 3)/120 = 4/120 = 1/30.", "C(4, 3)/120 = 4/120 = 1/30."),
          n(1.5, 2, "3. Probabilité d'obtenir exactement 2 boules rouges (valeur décimale).", "3. Probability of exactly 2 red balls (decimal value).", 0.3,
            ["C(4, 2) × C(6, 1) = 6 × 6 = 36.", "36/120 = 0,3."], ["C(4, 2) × C(6, 1) = 6 × 6 = 36.", "36/120 = 0.3."], 0.001),
          m(2, "4. Probabilité d'obtenir au moins une boule rouge :", "4. Probability of at least one red ball:", ["5/6", "1/6", "2/3", "1/2"], 0,
            "Événement contraire : 3 blanches, C(6, 3)/120 = 20/120 = 1/6 ; donc 1 − 1/6 = 5/6.", "Complement: 3 white, C(6, 3)/120 = 20/120 = 1/6; so 1 − 1/6 = 5/6.", 1.5),
        ]),
    ]),
  ]),
  S("paper-essec-math-2", "ESSEC", "MATH", 120, "Concours ESSEC Douala – Probabilités et mathématiques financières (2 h), sujet type", "ESSEC Douala entrance exam – Probability and financial mathematics (2 h), model paper", [
    P("Partie I – Mathématiques financières", "Part I – Financial mathematics", [
      B("CG.MATH.FIN_SIMPLE", "Exercice 1 – Intérêts simples et escompte", "Exercise 1 – Simple interest and discount",
        "On utilise l'année commerciale de 360 jours.", "Use the 360-day commercial year.",
        [
          n(2, 1, "1. Un capital de 800 000 FCFA est placé à intérêts simples au taux annuel de 6 % pendant 9 mois. Calcule l'intérêt, en FCFA.", "1. 800,000 CFA francs are invested at 6% a year simple interest for 9 months. Compute the interest, in CFA francs.", 36000,
            ["I = C × t × n, avec n = 9/12 an.", "I = 800 000 × 0,06 × 0,75 = 36 000 FCFA."], ["I = C × r × n, with n = 9/12 year.", "I = 800,000 × 0.06 × 0.75 = 36,000 CFA francs."]),
          n(2, 2, "2. Un effet de valeur nominale 1 200 000 FCFA, échéant dans 60 jours, est escompté au taux de 9 %. Calcule sa valeur actuelle commerciale, en FCFA.", "2. A bill with face value 1,200,000 CFA francs, due in 60 days, is discounted at 9%. Compute its commercial present value, in CFA francs.", 1182000,
            ["Escompte e = 1 200 000 × 0,09 × 60/360 = 18 000.", "Valeur actuelle = 1 200 000 − 18 000 = 1 182 000 FCFA."], ["Discount d = 1,200,000 × 0.09 × 60/360 = 18,000.", "Present value = 1,200,000 − 18,000 = 1,182,000 CFA francs."]),
        ]),
      B("CG.MATH.FIN_COMPOSE", "Exercice 2 – Intérêts composés et annuités", "Exercise 2 – Compound interest and annuities", "", "",
        [
          n(2, 1, "1. 1 000 000 FCFA sont placés 3 ans à intérêts composés au taux annuel de 5 %. Calcule la valeur acquise, en FCFA.", "1. 1,000,000 CFA francs are invested for 3 years at 5% a year compound interest. Compute the final value, in CFA francs.", 1157625,
            ["Cₙ = C₀ × 1,05³.", "1,05³ = 1,157625, d'où 1 157 625 FCFA."], ["Cₙ = C₀ × 1.05³.", "1.05³ = 1.157625, hence 1,157,625 CFA francs."]),
          m(2, "2. Le taux semestriel équivalent au taux annuel de 10,25 % est :", "2. The half-yearly rate equivalent to an annual rate of 10.25% is:", ["5 %", "5,125 %", "4,5 %", "20,5 %"], 0,
            "(1 + i)² = 1,1025, donc 1 + i = 1,05 et i = 5 %.", "(1 + i)² = 1.1025, so 1 + i = 1.05 and i = 5%.", 2),
          n(2, 2, "3. On verse 100 000 FCFA à la fin de chaque année pendant 4 ans au taux de 10 %. Calcule la valeur acquise au moment du dernier versement, en FCFA.", "3. 100,000 CFA francs are paid at the end of each year for 4 years at 10%. Compute the accumulated value at the last payment, in CFA francs.", 464100,
            ["Vₙ = a × ((1 + i)ⁿ − 1)/i.", "100 000 × (1,4641 − 1)/0,1 = 464 100 FCFA."], ["Vₙ = a × ((1 + i)ⁿ − 1)/i.", "100,000 × (1.4641 − 1)/0.1 = 464,100 CFA francs."]),
        ]),
    ]),
    P("Partie II – Probabilités", "Part II – Probability", [
      B("CG.MATH.PROBA", "Exercice 3 – Contrôle de qualité", "Exercise 3 – Quality control",
        "Deux machines A et B produisent respectivement 60 % et 40 % des pièces d'une usine. 3 % des pièces de A et 5 % des pièces de B sont défectueuses (événement D). L'arbre pondéré ci-dessous résume la situation.",
        "Two machines A and B make 60% and 40% of a factory's parts. 3% of A's parts and 5% of B's parts are faulty (event D). The weighted tree below sums up the situation.",
        [
          n(1, 1, "1. Calcule P(A ∩ D).", "1. Compute P(A ∩ D).", 0.018,
            ["P(A ∩ D) = 0,6 × 0,03 = 0,018."], ["P(A ∩ D) = 0.6 × 0.03 = 0.018."], 0.0005),
          n(2, 2, "2. Calcule P(D).", "2. Compute P(D).", 0.038,
            ["Probabilités totales : P(D) = 0,6 × 0,03 + 0,4 × 0,05.", "0,018 + 0,020 = 0,038."], ["Total probability: P(D) = 0.6 × 0.03 + 0.4 × 0.05.", "0.018 + 0.020 = 0.038."], 0.0005),
          n(2, 3, "3. Une pièce est défectueuse. Calcule la probabilité qu'elle vienne de A (arrondi au millième).", "3. A part is faulty. Compute the probability that it came from A (to the nearest thousandth).", 0.474,
            ["P(A | D) = P(A ∩ D)/P(D).", "0,018/0,038 = 9/19 ≈ 0,474."], ["P(A | D) = P(A ∩ D)/P(D).", "0.018/0.038 = 9/19 ≈ 0.474."], 0.002),
        ], FIG_ARBRE),
      B("CG.MATH.PROBA", "Exercice 4 – Jeu de dé", "Exercise 4 – Dice game",
        "Un joueur paie 500 FCFA puis lance un dé équilibré. S'il obtient 6, il reçoit 2 000 FCFA ; s'il obtient 5, il reçoit 1 000 FCFA ; sinon, il ne reçoit rien. X désigne son gain net.",
        "A player pays 500 CFA francs then rolls a fair die. A 6 pays 2,000 CFA francs, a 5 pays 1,000 CFA francs, anything else pays nothing. X is the net gain.",
        [
          n(2, 2, "1. Calcule l'espérance E(X), en FCFA.", "1. Compute the expected value E(X), in CFA francs.", 0,
            ["X vaut 1 500 (1/6), 500 (1/6) ou −500 (4/6).", "E(X) = (1 500 + 500 − 2 000)/6 = 0."], ["X is 1,500 (1/6), 500 (1/6) or −500 (4/6).", "E(X) = (1,500 + 500 − 2,000)/6 = 0."]),
          m(1, "2. Ce jeu est :", "2. This game is:", [w("équitable", "fair"), w("favorable au joueur", "favourable to the player"), w("défavorable au joueur", "unfavourable to the player"), w("impossible à juger", "impossible to judge")], 0,
            "Un jeu d'espérance nulle est dit équitable.", "A game with zero expected value is called fair."),
          n(2, 3, "3. Calcule l'écart type de X, en FCFA (arrondi à l'unité).", "3. Compute the standard deviation of X, in CFA francs (to the nearest unit).", 764,
            ["V(X) = E(X²) − E(X)² = (2 250 000 + 250 000 + 4 × 250 000)/6 ≈ 583 333.", "σ = √583 333 ≈ 764 FCFA."], ["V(X) = E(X²) − E(X)² = (2,250,000 + 250,000 + 4 × 250,000)/6 ≈ 583,333.", "σ = √583,333 ≈ 764 CFA francs."], 1),
        ]),
    ]),
  ]),
  S("paper-essec-eco-1", "ESSEC", "ECO", 120, "Concours ESSEC Douala – Dissertation économique (2 h), sujet type", "ESSEC Douala entrance exam – Economics essay (2 h), model paper", [
    P("Partie I – Notions économiques", "Part I – Economic concepts", [
      B("CG.ECO.AGREGATS", "Agrégats et échanges", "Aggregates and trade", "", "", [
        m(1, "1. Le PIB se calcule notamment comme la somme :", "1. GDP is computed, among other ways, as the sum of:", [w("des valeurs ajoutées des producteurs résidents", "resident producers' value added"), w("des chiffres d'affaires des entreprises", "firms' turnover"), w("des salaires versés", "wages paid"), w("des exportations", "exports")], 0,
          "Approche production : PIB = somme des valeurs ajoutées (+ impôts sur les produits − subventions).", "Output approach: GDP = sum of value added (+ taxes on products − subsidies)."),
        m(1, "2. La balance commerciale compare :", "2. The trade balance compares:", [w("les exportations et les importations de biens", "exports and imports of goods"), w("les recettes et les dépenses de l'État", "government revenue and spending"), w("l'épargne et l'investissement", "saving and investment"), w("l'offre et la demande de monnaie", "money supply and demand")], 0,
          "Solde commercial = exportations − importations de biens.", "Trade balance = exports − imports of goods."),
        m(1, "3. L'inflation se mesure le plus souvent avec :", "3. Inflation is most often measured with:", [w("l'indice des prix à la consommation", "the consumer price index"), w("le taux de chômage", "the unemployment rate"), w("le solde budgétaire", "the budget balance"), w("le taux de change", "the exchange rate")], 0,
          "L'IPC suit l'évolution des prix d'un panier de biens et services consommés par les ménages.", "The CPI tracks the prices of a basket of goods and services bought by households."),
      ]),
      B("CG.ECO.MONNAIE", "Monnaie en zone CEMAC", "Money in the CEMAC zone", "", "", [
        m(1, "4. La banque centrale des États de la CEMAC est :", "4. The central bank of the CEMAC states is:", [w("la BEAC", "the BEAC"), w("la BCEAO", "the BCEAO"), w("la BAD", "the AfDB"), w("la BDEAC", "the BDEAC")], 0,
          "La Banque des États de l'Afrique centrale, dont le siège est à Yaoundé, émet le franc CFA d'Afrique centrale.", "The Bank of Central African States, based in Yaoundé, issues the Central African CFA franc."),
        m(1, "5. La parité fixe du franc CFA est :", "5. The CFA franc's fixed parity is:", ["1 € = 655,957 FCFA", "1 € = 500 FCFA", "1 € = 100 FCFA", "1 $ = 655,957 FCFA"], 0,
          "Depuis 1999, 1 euro = 655,957 FCFA.", "Since 1999, 1 euro = 655.957 CFA francs."),
        m(1, "6. Le franc CFA a été dévalué de 50 % en :", "6. The CFA franc was devalued by 50% in:", ["1994", "1985", "2002", "1973"], 0,
          "La dévaluation de janvier 1994 a fait passer 1 franc français de 50 à 100 FCFA.", "The January 1994 devaluation took 1 French franc from 50 to 100 CFA francs."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.ECO.DEVELOPPEMENT", "Sujet", "Question", "", "", [
        es(3, "« La croissance économique suffit-elle à assurer le développement ? » Vous répondrez de façon argumentée, en vous appuyant sur l'exemple du Cameroun.",
          "\"Is economic growth enough to bring about development?\" Give a reasoned answer, drawing on the example of Cameroon.",
          diss(4, 4, 4, 2),
          ["Introduction : définir croissance (hausse durable du PIB réel) et développement (amélioration du bien-être, IDH), poser le problème, annoncer le plan.", "I. La croissance est une condition nécessaire : revenus, recettes fiscales, financement de l'école, de la santé et des infrastructures.", "II. Elle n'est pas suffisante : inégalités, croissance tirée par les matières premières, informel, dégâts environnementaux ; rôle des politiques publiques (SND30).", "Conclusion : réponse nuancée, ouverture sur le développement durable."],
          ["Introduction: define growth (lasting rise in real GDP) and development (better well-being, HDI), state the problem, announce the plan.", "I. Growth is a necessary condition: income, tax revenue, funding for schools, health and infrastructure.", "II. It is not sufficient: inequality, commodity-driven growth, informal sector, environmental damage; the role of public policy (SND30).", "Conclusion: nuanced answer, opening on sustainable development."]),
      ]),
    ]),
  ]),
];

// ─── ESSTIC ─────────────────────────────────────────────────────────────────────────────────────────────────
const ESSTIC: PaperSeed[] = [
  S("paper-esstic-cg-1", "ESSTIC", "CG", 180, "Concours ESSTIC – Culture générale (3 h), sujet type", "ESSTIC entrance exam – General knowledge (3 h), model paper", [
    P("Partie I – Questions de culture générale", "Part I – General-knowledge questions", [
      B("FH.ECM.MEDIAS", "Médias et communication", "Media and communication", "", "", [
        m(1, "1. Au Cameroun, l'organe de régulation des médias est :", "1. Cameroon's media regulator is:", [w("le Conseil national de la communication", "the National Communication Council"), w("l'Agence de régulation des télécommunications", "the Telecommunications Regulatory Board"), w("le Conseil constitutionnel", "the Constitutional Council"), w("la CRTV", "CRTV")], 0,
          "Le CNC veille au respect de l'éthique et de la déontologie dans les médias ; l'ART régule les télécommunications.", "The CNC oversees ethics and professional conduct in the media; the ART regulates telecommunications."),
        m(1, "2. La loi camerounaise sur la liberté de communication sociale date de :", "2. Cameroon's law on freedom of mass communication dates from:", ["1990", "1972", "2010", "1960"], 0,
          "Loi n° 90/052 du 19 décembre 1990, adoptée lors du retour au multipartisme.", "Law No. 90/052 of 19 December 1990, passed with the return of multiparty politics."),
        m(1, "3. La Journée mondiale de la liberté de la presse est célébrée le :", "3. World Press Freedom Day is held on:", ["3 mai", "8 mars", "10 décembre", "1er mai"], 0,
          "Proclamée par l'ONU en 1993, elle a lieu chaque 3 mai.", "Proclaimed by the UN in 1993, it falls on 3 May each year."),
        m(1, "4. Le quotidien gouvernemental bilingue camerounais est :", "4. Cameroon's bilingual government daily is:", [w("Cameroon Tribune", "Cameroon Tribune"), w("Le Messager", "Le Messager"), w("Mutations", "Mutations"), w("The Post", "The Post")], 0,
          "Cameroon Tribune est édité par la SOPECAM, entreprise publique.", "Cameroon Tribune is published by SOPECAM, a state company."),
      ]),
      B("CG.CG.GEOPOLITIQUE", "Le Cameroun dans le monde", "Cameroon in the world", "", "", [
        m(1, "5. Le Cameroun a adhéré au Commonwealth en :", "5. Cameroon joined the Commonwealth in:", ["1995", "1961", "1972", "2005"], 0,
          "Le Cameroun est devenu membre du Commonwealth en novembre 1995.", "Cameroon became a Commonwealth member in November 1995."),
        m(1, "6. Le siège de l'Organisation internationale de la Francophonie est à :", "6. The International Organisation of La Francophonie is headquartered in:", ["Paris", "Dakar", "Québec", "Bruxelles"], 0,
          "Le secrétariat de l'OIF siège à Paris.", "The OIF secretariat sits in Paris."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« Les réseaux sociaux menacent-ils le journalisme ? » Vous discuterez cette question de façon argumentée, exemples précis à l'appui.",
          "\"Do social media threaten journalism?\" Discuss this question in a reasoned way, with precise examples.",
          diss(4, 4, 4, 2),
          ["Introduction : définir réseaux sociaux et journalisme (collecte, vérification et diffusion de l'information), poser le problème, annoncer le plan.", "I. Une menace réelle : fausses informations, concurrence de la vitesse, baisse des recettes publicitaires, confusion entre opinion et fait.", "II. Une chance à saisir : nouveaux publics, journalisme citoyen, diffusion des médias, vérification des faits (fact-checking).", "III. Le journalisme se distingue par la vérification, l'éthique et la déontologie. Conclusion : ouverture sur l'éducation aux médias."],
          ["Introduction: define social media and journalism (gathering, checking and spreading news), state the problem, announce the plan.", "I. A real threat: fake news, competition on speed, falling advertising revenue, confusion of opinion and fact.", "II. An opportunity: new audiences, citizen journalism, wider reach for the media, fact-checking.", "III. Journalism stands out through verification, ethics and professional conduct. Conclusion: open on media literacy."]),
      ]),
    ]),
  ]),
  S("paper-esstic-fr-1", "ESSTIC", "FR", 180, "Concours ESSTIC – Synthèse de dossier (3 h), sujet type", "ESSTIC entrance exam – Document synthesis (3 h), model paper", [
    P("Partie I – Lecture du dossier", "Part I – Reading the file", [
      B("CG.FR.SYNTHESE", "Questions sur les documents", "Questions on the documents",
        "Dossier (documents rédigés pour l'épreuve). Document 1 – Un urbaniste : « Dans nos villes, les quartiers construits sans plan reçoivent l'eau en dernier ; les familles achètent alors des bidons à des revendeurs, souvent plus cher qu'au robinet. » Document 2 – Une responsable d'association : « Les bornes-fontaines gérées par les habitants ont réduit les files d'attente ; mais sans entretien régulier, elles tombent en panne en quelques mois. » Document 3 – Un médecin : « Chaque saison des pluies, les maladies liées à une eau souillée remplissent nos services ; l'eau potable est d'abord une question de santé publique. »",
        "File (documents written for this paper). Document 1 – A town planner: \"In our cities, districts built without a plan get water last; families then buy cans from resellers, often at a higher price than tap water.\" Document 2 – A charity manager: \"Standpipes run by residents have cut queues; but without regular upkeep they break down within months.\" Document 3 – A doctor: \"Every rainy season, illnesses linked to dirty water fill our wards; drinking water is first of all a public-health issue.\"",
        [
          m(1, "1. Le thème commun aux trois documents est :", "1. The theme common to the three documents is:", [w("l'accès à l'eau potable en ville", "access to drinking water in towns"), w("la pollution des fleuves", "river pollution"), w("l'agriculture irriguée", "irrigated farming"), w("le prix de l'électricité", "the price of electricity")], 0,
            "Les trois auteurs parlent de l'eau potable en milieu urbain, sous des angles différents.", "All three writers deal with drinking water in towns, from different angles."),
          m(1, "2. Selon le document 1, les familles mal desservies :", "2. According to document 1, poorly served families:", [w("paient souvent l'eau plus cher", "often pay more for water"), w("ne consomment pas d'eau", "use no water"), w("reçoivent l'eau gratuitement", "get water free"), w("creusent toutes des puits", "all dig wells")], 0,
            "Elles achètent des bidons à des revendeurs, « souvent plus cher qu'au robinet ».", "They buy cans from resellers, \"often at a higher price than tap water\"."),
          m(1, "3. Le document 2 présente les bornes-fontaines comme :", "3. Document 2 presents standpipes as:", [w("utiles mais fragiles sans entretien", "useful but fragile without upkeep"), w("inutiles", "useless"), w("trop chères pour les habitants", "too expensive for residents"), w("interdites par la loi", "banned by law")], 0,
            "Elles réduisent les files d'attente mais tombent en panne sans entretien : c'est un avis nuancé.", "They cut queues but break down without upkeep: a nuanced view."),
          m(1, "4. Quel angle le document 3 ajoute-t-il au dossier ?", "4. What angle does document 3 add to the file?", [w("la santé publique", "public health"), w("l'économie des ménages", "household budgets"), w("l'urbanisme", "town planning"), w("la gestion associative", "community management")], 0,
            "Le médecin relie l'eau souillée aux maladies : c'est l'angle sanitaire.", "The doctor links dirty water to illness: the health angle."),
        ]),
    ]),
    P("Partie II – Note de synthèse", "Part II – Synthesis", [
      B("CG.FR.SYNTHESE", "Synthèse", "Synthesis", "", "", [
        es(3, "Rédigez une synthèse objective et ordonnée des trois documents du dossier, en 200 mots environ, sans donner votre avis. Donnez-lui un titre.",
          "Write an objective, well-ordered synthesis of the three documents in the file, in about 200 words, without giving your own view. Give it a title.",
          synth(5, 5, 4, 2),
          ["Titre possible : « L'eau potable en ville, un défi à la fois social, technique et sanitaire ».", "I. Un accès inégal et coûteux : les quartiers non planifiés sont servis en dernier et paient plus cher (doc. 1).", "II. Des solutions locales fragiles : les bornes-fontaines aident mais exigent un entretien (doc. 2) ; rapprocher des docs 1 et 2 sur la gestion.", "III. Un enjeu de santé publique : maladies liées à l'eau souillée (doc. 3). Conclusion fidèle, sans opinion personnelle."],
          ["Possible title: \"Drinking water in towns, a social, technical and health challenge\".", "I. Unequal and costly access: unplanned districts are served last and pay more (doc. 1).", "II. Fragile local fixes: standpipes help but need upkeep (doc. 2); link docs 1 and 2 on management.", "III. A public-health issue: illness from dirty water (doc. 3). Faithful conclusion, no personal opinion."]),
      ]),
    ]),
  ]),
];

// ─── ENAM ───────────────────────────────────────────────────────────────────────────────────────────────────
const ENAM: PaperSeed[] = [
  S("paper-enam-cg-1", "ENAM", "CG", 240, "Concours ENAM – Culture générale (4 h), sujet type", "ENAM entrance exam – General knowledge (4 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.CG.INSTITUTIONS", "Institutions du Cameroun", "Cameroon's institutions", "", "", [
        m(1, "1. Le mandat du président de la République du Cameroun dure :", "1. The term of Cameroon's President lasts:", ["7 ans", "5 ans", "6 ans", "4 ans"], 0,
          "Article 6 de la Constitution : le président est élu pour 7 ans.", "Article 6 of the Constitution: the President is elected for 7 years."),
        m(1, "2. Le Premier ministre est :", "2. The Prime Minister is:", [w("nommé par le président de la République", "appointed by the President"), w("élu par l'Assemblée nationale", "elected by the National Assembly"), w("élu au suffrage universel direct", "directly elected"), w("désigné par le Sénat", "chosen by the Senate")], 0,
          "Article 10 : le président nomme le Premier ministre et, sur proposition de celui-ci, les membres du gouvernement.", "Article 10: the President appoints the Prime Minister and, on his proposal, the members of government."),
        m(1, "3. Le Cameroun compte :", "3. Cameroon has:", [w("10 régions", "10 regions"), w("8 régions", "8 regions"), w("12 régions", "12 regions"), w("58 régions", "58 regions")], 0,
          "10 régions, subdivisées en 58 départements.", "10 regions, divided into 58 divisions."),
      ]),
      B("CG.CG.AFRIQUE", "Intégration africaine", "African integration", "", "", [
        m(1, "4. Le siège de la Commission de la CEMAC se trouve à :", "4. The CEMAC Commission is based in:", ["Bangui", "Yaoundé", "Libreville", "N'Djamena"], 0,
          "La Commission de la CEMAC siège à Bangui ; la BEAC siège à Yaoundé.", "The CEMAC Commission sits in Bangui; the BEAC sits in Yaoundé."),
        m(1, "5. La ZLECAf est :", "5. The AfCFTA is:", [w("la zone de libre-échange continentale africaine", "the African Continental Free Trade Area"), w("une banque de développement", "a development bank"), w("une force militaire africaine", "an African military force"), w("une monnaie commune", "a common currency")], 0,
          "Entrée en vigueur en 2019, son secrétariat siège à Accra.", "It came into force in 2019; its secretariat sits in Accra."),
        m(1, "6. L'Union africaine a succédé à l'OUA en :", "6. The African Union replaced the OAU in:", ["2002", "1963", "1991", "2010"], 0,
          "L'OUA, créée en 1963, a laissé place à l'UA en 2002 (sommet de Durban).", "The OAU, founded in 1963, gave way to the AU in 2002 (Durban summit)."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« L'intégration régionale en Afrique centrale : réalités et obstacles. » Analysez.",
          "\"Regional integration in Central Africa: achievements and obstacles.\" Discuss.",
          diss(4, 4, 4, 2),
          ["Introduction : définir l'intégration régionale, présenter la CEMAC et la CEEAC, poser le problème, annoncer le plan.", "I. Des réalités : monnaie commune, BEAC, libre circulation des personnes adoptée, marché commun en construction, projets d'infrastructures.", "II. Des obstacles : faible commerce entre États membres, infrastructures insuffisantes, barrières non tarifaires, crises sécuritaires, chevauchement des organisations.", "Conclusion : bilan nuancé ; ouvrir sur la ZLECAf."],
          ["Introduction: define regional integration, present CEMAC and ECCAS, state the problem, announce the plan.", "I. Achievements: common currency, BEAC, free movement of people adopted, common market under way, infrastructure projects.", "II. Obstacles: little trade between member states, poor infrastructure, non-tariff barriers, security crises, overlapping organisations.", "Conclusion: mixed record; open on the AfCFTA."]),
      ]),
    ]),
  ]),
  S("paper-enam-ecm-1", "ENAM", "ECM", 240, "Concours ENAM – Droit constitutionnel et institutions (4 h), sujet type", "ENAM entrance exam – Constitutional law and institutions (4 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.ECM.DROIT_CONSTIT", "Le Parlement et la Constitution", "Parliament and the Constitution", "", "", [
        m(1, "1. L'Assemblée nationale du Cameroun compte :", "1. Cameroon's National Assembly has:", [w("180 députés élus pour 5 ans", "180 members elected for 5 years"), w("100 députés élus pour 7 ans", "100 members elected for 7 years"), w("150 députés élus pour 5 ans", "150 members elected for 5 years"), w("180 députés élus pour 7 ans", "180 members elected for 7 years")], 0,
          "Article 15 : 180 députés élus au suffrage universel direct pour 5 ans.", "Article 15: 180 members directly elected for 5 years."),
        m(1, "2. Le Parlement camerounais est :", "2. Cameroon's Parliament is:", [w("bicaméral (Assemblée nationale et Sénat)", "bicameral (National Assembly and Senate)"), w("monocaméral", "unicameral"), w("composé de trois chambres", "made of three houses"), w("nommé par le gouvernement", "appointed by government")], 0,
          "Article 14 : le Parlement comprend l'Assemblée nationale et le Sénat.", "Article 14: Parliament is made up of the National Assembly and the Senate."),
        m(1, "3. Le contrôle de la constitutionnalité des lois relève :", "3. Review of the constitutionality of laws belongs to:", [w("du Conseil constitutionnel", "the Constitutional Council"), w("de la Cour suprême seule", "the Supreme Court alone"), w("du Sénat", "the Senate"), w("du ministère de la Justice", "the Ministry of Justice")], 0,
          "Article 46 : le Conseil constitutionnel est l'instance compétente en matière constitutionnelle.", "Article 46: the Constitutional Council is the competent body in constitutional matters."),
      ]),
      B("CG.ECM.DECENTRALISATION", "Décentralisation", "Decentralisation", "", "", [
        m(1, "4. Les collectivités territoriales décentralisées sont :", "4. The decentralised local authorities are:", [w("les régions et les communes", "regions and councils"), w("les départements et les arrondissements", "divisions and subdivisions"), w("les chefferies traditionnelles", "traditional chiefdoms"), w("les ministères", "ministries")], 0,
          "Article 55 : les CTD sont les régions et les communes ; départements et arrondissements sont des circonscriptions administratives.", "Article 55: the local authorities are regions and councils; divisions and subdivisions are administrative units."),
        m(1, "5. Le Code général des collectivités territoriales décentralisées a été adopté en :", "5. The General Code of Decentralised Local Authorities was adopted in:", ["2019", "1996", "2004", "2012"], 0,
          "Loi n° 2019/024 du 24 décembre 2019.", "Law No. 2019/024 of 24 December 2019."),
        m(1, "6. Un statut spécial a été reconnu aux régions :", "6. A special status was granted to the regions of:", [w("du Nord-Ouest et du Sud-Ouest", "the North-West and the South-West"), w("du Centre et du Littoral", "the Centre and the Littoral"), w("de l'Extrême-Nord et du Nord", "the Far North and the North"), w("de l'Est et du Sud", "the East and the South")], 0,
          "Le Code de 2019 accorde un statut spécial aux régions anglophones du Nord-Ouest et du Sud-Ouest.", "The 2019 Code grants a special status to the English-speaking North-West and South-West regions."),
      ]),
    ]),
    P("Partie II – Dissertation juridique", "Part II – Legal essay", [
      B("CG.ECM.DROIT_CONSTIT", "Sujet", "Question", "", "", [
        es(3, "« Le bicamérisme au Cameroun. » Traitez ce sujet sous forme de dissertation juridique.",
          "\"Bicameralism in Cameroon.\" Treat this topic as a legal essay.",
          diss(4, 4, 4, 2),
          ["Introduction : définir le bicamérisme, rappeler la consécration (Constitution de 1996) et la mise en place effective du Sénat (2013), poser le problème, annoncer le plan.", "I. Un bicamérisme consacré : deux chambres, composition (180 députés ; 100 sénateurs dont 70 élus et 30 nommés), représentation des régions par le Sénat.", "II. Un bicamérisme inégalitaire : primauté de l'Assemblée nationale dans la procédure législative, rôle du Sénat en cas de vacance de la présidence.", "Conclusion : apport à la stabilité et à la décentralisation ; limites."],
          ["Introduction: define bicameralism, recall its adoption (1996 Constitution) and the Senate's actual creation (2013), state the problem, announce the plan.", "I. Bicameralism established: two houses, membership (180 MPs; 100 senators, 70 elected and 30 appointed), the Senate represents the regions.", "II. Unequal bicameralism: the National Assembly prevails in law-making; the Senate's role if the presidency falls vacant.", "Conclusion: contribution to stability and decentralisation; limits."]),
      ]),
    ]),
  ]),
  S("paper-enam-eco-1", "ENAM", "ECO", 240, "Concours ENAM – Économie (4 h), sujet type", "ENAM entrance exam – Economics (4 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.ECO.MARCHE", "Mécanismes économiques", "Economic mechanisms", "", "", [
        m(1, "1. L'inflation est :", "1. Inflation is:", [w("une hausse générale et durable du niveau des prix", "a general and lasting rise in prices"), w("la hausse du prix d'un seul produit", "a rise in one product's price"), w("une baisse du chômage", "a fall in unemployment"), w("la hausse de la production", "a rise in output")], 0,
          "L'inflation touche le niveau général des prix et s'inscrit dans la durée.", "Inflation concerns the general price level and lasts over time."),
        m(1, "2. Le taux de chômage rapporte le nombre de chômeurs :", "2. The unemployment rate divides the number of unemployed by:", [w("à la population active", "the labour force"), w("à la population totale", "the total population"), w("aux personnes en emploi", "the people in work"), w("aux jeunes de moins de 25 ans", "people under 25")], 0,
          "Population active = actifs occupés + chômeurs.", "Labour force = people in work + the unemployed."),
        m(1, "3. Selon la loi d'Engel, quand le revenu augmente, la part de l'alimentation dans le budget :", "3. Under Engel's law, when income rises, the share of food in spending:", [w("diminue", "falls"), w("augmente", "rises"), w("reste constante", "stays the same"), w("devient nulle", "becomes zero")], 0,
          "Les dépenses alimentaires augmentent moins vite que le revenu.", "Food spending rises more slowly than income."),
      ]),
      B("CG.ECO.COMMERCE_INTL", "Finances publiques et échanges", "Public finance and trade", "", "", [
        m(1, "4. Au Cameroun, la loi de finances est votée par :", "4. In Cameroon, the finance law is passed by:", [w("le Parlement", "Parliament"), w("le ministère des Finances seul", "the Ministry of Finance alone"), w("la BEAC", "the BEAC"), w("le Conseil constitutionnel", "the Constitutional Council")], 0,
          "Le budget est préparé par le gouvernement et voté par le Parlement.", "The budget is drafted by government and passed by Parliament."),
        m(1, "5. Une dévaluation de la monnaie nationale rend les exportations :", "5. A devaluation of the national currency makes exports:", [w("moins chères pour les acheteurs étrangers", "cheaper for foreign buyers"), w("plus chères pour les acheteurs étrangers", "dearer for foreign buyers"), w("interdites", "banned"), w("sans effet sur leur prix", "no different in price")], 0,
          "Il faut moins de devises pour acheter la même quantité de monnaie nationale.", "Less foreign currency is needed to buy the same amount of national currency."),
        m(1, "6. Le déficit budgétaire désigne une situation où :", "6. A budget deficit is when:", [w("les dépenses de l'État dépassent ses recettes", "government spending exceeds revenue"), w("les importations dépassent les exportations", "imports exceed exports"), w("l'épargne dépasse l'investissement", "saving exceeds investment"), w("les prix baissent", "prices fall")], 0,
          "Solde budgétaire = recettes − dépenses ; il est négatif en cas de déficit.", "Budget balance = revenue − spending; it is negative in a deficit."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.ECO.DEVELOPPEMENT", "Sujet", "Question", "", "", [
        es(3, "« L'endettement public : frein ou levier du développement du Cameroun ? » Discutez.",
          "\"Public debt: a brake on or a lever for Cameroon's development?\" Discuss.",
          diss(4, 4, 4, 2),
          ["Introduction : définir la dette publique (intérieure et extérieure), rappeler l'initiative PPTE (point d'achèvement en 2006), poser le problème, annoncer le plan.", "I. Un levier : financer routes, barrages, ports, écoles et hôpitaux quand l'épargne intérieure est insuffisante ; effet sur la croissance future.", "II. Un frein : poids du service de la dette, éviction d'autres dépenses, risque de surendettement, dépendance envers les créanciers.", "Conclusion : tout dépend de l'usage productif et de la gestion de la dette."],
          ["Introduction: define public debt (domestic and external), recall the HIPC initiative (completion point in 2006), state the problem, announce the plan.", "I. A lever: funding roads, dams, ports, schools and hospitals when domestic saving falls short; effect on future growth.", "II. A brake: weight of debt service, crowding out other spending, risk of over-indebtedness, dependence on creditors.", "Conclusion: it depends on productive use and sound debt management."]),
      ]),
    ]),
  ]),
];

// ─── IRIC ───────────────────────────────────────────────────────────────────────────────────────────────────
const IRIC_TEXT_FR =
  "Texte (rédigé pour l'épreuve) – Across Africa, young people are leaving villages for cities in search of work. Some find jobs in trade, transport or digital services; many others survive in the informal sector, without contracts or social protection. Governments now try to create opportunities in rural areas, for example by supporting modern farming and local food processing. Experts agree that roads, electricity and internet access are needed before such projects can succeed.";
const IRIC_TEXT_EN =
  "Text (written for this paper) – Across Africa, young people are leaving villages for cities in search of work. Some find jobs in trade, transport or digital services; many others survive in the informal sector, without contracts or social protection. Governments now try to create opportunities in rural areas, for example by supporting modern farming and local food processing. Experts agree that roads, electricity and internet access are needed before such projects can succeed.";

const IRIC: PaperSeed[] = [
  S("paper-iric-cg-1", "IRIC", "CG", 180, "Concours IRIC – Culture générale et relations internationales (3 h), sujet type", "IRIC entrance exam – General knowledge and international relations (3 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.CG.ONU", "Organisations internationales", "International organisations", "", "", [
        m(1, "1. La Charte des Nations unies a été signée en 1945 à :", "1. The UN Charter was signed in 1945 in:", ["San Francisco", "New York", "Genève", "Londres"], 0,
          "Signée le 26 juin 1945 à San Francisco, elle est entrée en vigueur le 24 octobre 1945.", "Signed on 26 June 1945 in San Francisco, it came into force on 24 October 1945."),
        m(1, "2. La Cour internationale de justice siège à :", "2. The International Court of Justice sits in:", ["La Haye", "Genève", "New York", "Strasbourg"], 0,
          "La CIJ, organe judiciaire principal de l'ONU, siège au palais de la Paix à La Haye.", "The ICJ, the UN's main judicial body, sits at the Peace Palace in The Hague."),
        m(1, "3. L'ONU compte actuellement :", "3. The UN currently has:", [w("193 États membres", "193 member states"), w("51 États membres", "51 member states"), w("150 États membres", "150 member states"), w("211 États membres", "211 member states")], 0,
          "193 États membres depuis l'admission du Soudan du Sud en 2011.", "193 member states since South Sudan joined in 2011."),
      ]),
      B("CG.CG.GEOPOLITIQUE", "Histoire des relations internationales", "History of international relations", "", "", [
        m(1, "4. Le différend frontalier de Bakassi a été tranché par la CIJ en :", "4. The Bakassi border dispute was settled by the ICJ in:", ["2002", "1994", "2008", "1981"], 0,
          "Arrêt du 10 octobre 2002, mis en œuvre par l'accord de Greentree (2006) ; la rétrocession est achevée en 2008.", "Judgment of 10 October 2002, implemented under the Greentree Agreement (2006); the handover was completed in 2008."),
        m(1, "5. Les traités de Westphalie (1648) sont associés à :", "5. The Peace of Westphalia (1648) is linked to:", [w("la souveraineté des États", "state sovereignty"), w("la création de l'ONU", "the founding of the UN"), w("la décolonisation", "decolonisation"), w("la naissance de l'Union européenne", "the birth of the European Union")], 0,
          "Ils sont considérés comme le point de départ du système d'États souverains.", "They are seen as the starting point of the system of sovereign states."),
        m(1, "6. L'OTAN a été créée en :", "6. NATO was founded in:", ["1949", "1945", "1955", "1991"], 0,
          "Le traité de l'Atlantique Nord est signé le 4 avril 1949 à Washington.", "The North Atlantic Treaty was signed on 4 April 1949 in Washington."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« Le multilatéralisme est-il en crise ? » Vous traiterez ce sujet en vous appuyant sur des exemples précis.",
          "\"Is multilateralism in crisis?\" Answer with precise examples.",
          diss(4, 4, 4, 2),
          ["Introduction : définir le multilatéralisme (coopération de nombreux États au sein d'institutions et de règles communes), poser le problème, annoncer le plan.", "I. Des signes de crise : blocages du Conseil de sécurité par le veto, retraits de traités, rivalités entre grandes puissances, contestation de l'OMC.", "II. Une résilience réelle : accord de Paris, opérations de maintien de la paix, coopération sanitaire, ZLECAf ; demande africaine de réforme du Conseil de sécurité.", "Conclusion : crise d'efficacité plus que disparition ; ouverture sur la réforme de l'ONU."],
          ["Introduction: define multilateralism (cooperation among many states through shared institutions and rules), state the problem, announce the plan.", "I. Signs of crisis: Security Council deadlock through the veto, withdrawals from treaties, great-power rivalry, challenges to the WTO.", "II. Real resilience: Paris Agreement, peacekeeping, health cooperation, AfCFTA; Africa's call for Security Council reform.", "Conclusion: a crisis of effectiveness rather than collapse; open on UN reform."]),
      ]),
    ]),
  ]),
  S("paper-iric-ang-1", "IRIC", "ANG", 120, "Concours IRIC – Anglais, seconde langue (2 h), sujet type", "IRIC entrance exam – English as a second language (2 h), model paper", [
    P("Part I – Reading comprehension", "Part I – Reading comprehension", [
      B("CG.ANG.READING", "Questions on the text", "Questions on the text", IRIC_TEXT_FR, IRIC_TEXT_EN, [
        m(1, "1. Why do young people leave villages, according to the text?", "1. Why do young people leave villages, according to the text?", [w("to look for work", "to look for work"), w("to go to university", "to go to university"), w("to escape floods", "to escape floods"), w("to join the army", "to join the army")], 0,
          "The text says they go to cities \"in search of work\".", "The text says they go to cities \"in search of work\"."),
        m(1, "2. Workers in the informal sector usually lack:", "2. Workers in the informal sector usually lack:", [w("contracts and social protection", "contracts and social protection"), w("customers", "customers"), w("mobile phones", "mobile phones"), w("transport", "transport")], 0,
          "They work \"without contracts or social protection\".", "They work \"without contracts or social protection\"."),
        m(1, "3. Which policy do governments now try?", "3. Which policy do governments now try?", [w("creating opportunities in rural areas", "creating opportunities in rural areas"), w("closing cities", "closing cities"), w("banning the informal sector", "banning the informal sector"), w("raising taxes on farmers", "raising taxes on farmers")], 0,
          "They support modern farming and local food processing in rural areas.", "They support modern farming and local food processing in rural areas."),
        m(1, "4. In the text, the word \"survive\" is closest in meaning to:", "4. In the text, the word \"survive\" is closest in meaning to:", [w("manage to live", "manage to live"), w("become rich", "become rich"), w("give up", "give up"), w("travel", "travel")], 0,
          "To survive is to manage to keep living despite difficulties.", "To survive is to manage to keep living despite difficulties."),
        m(1, "5. According to experts, what must come first?", "5. According to experts, what must come first?", [w("roads, electricity and internet access", "roads, electricity and internet access"), w("new cities", "new cities"), w("more imports", "more imports"), w("foreign workers", "foreign workers")], 0,
          "Infrastructure is \"needed before such projects can succeed\".", "Infrastructure is \"needed before such projects can succeed\"."),
        m(1, "6. The best title for the text is:", "6. The best title for the text is:", [w("Rural exodus and youth employment", "Rural exodus and youth employment"), w("The history of African cities", "The history of African cities"), w("How to build a road", "How to build a road"), w("Farming in Europe", "Farming in Europe")], 0,
          "The text links young people's move to cities with the search for jobs.", "The text links young people's move to cities with the search for jobs."),
      ]),
    ]),
    P("Part II – Language and writing", "Part II – Language and writing", [
      B("CG.ANG.GRAMMAR", "Grammar", "Grammar", "", "", [
        m(1, "7. If I ___ more time, I would travel.", "7. If I ___ more time, I would travel.", ["had", "have", "will have", "having"], 0,
          "Second conditional: if + past simple, would + base form.", "Second conditional: if + past simple, would + base form."),
        m(1, "8. She has lived in Yaoundé ___ 2015.", "8. She has lived in Yaoundé ___ 2015.", ["since", "for", "during", "from"], 0,
          "\"Since\" introduces a starting point with the present perfect.", "\"Since\" introduces a starting point with the present perfect."),
        m(1, "9. The report ___ by the minister yesterday.", "9. The report ___ by the minister yesterday.", ["was signed", "signed", "has signed", "is signing"], 0,
          "Passive voice in the past simple: was + past participle.", "Passive voice in the past simple: was + past participle."),
        m(1, "10. He asked me where ___.", "10. He asked me where ___.", ["I lived", "did I live", "do I live", "I do live"], 0,
          "Reported questions keep statement word order and shift the tense back.", "Reported questions keep statement word order and shift the tense back."),
      ]),
      B("CG.ANG.WRITING", "Essay writing", "Essay writing", "", "", [
        es(3, "In about 200 words, write an essay on this topic: \"International cooperation is the best way to fight climate change.\" Do you agree?",
          "In about 200 words, write an essay on this topic: \"International cooperation is the best way to fight climate change.\" Do you agree?",
          writ(4, 3, 3),
          ["Introduction stating a clear position.", "One paragraph for cooperation (shared problem, Paris Agreement, funding for poorer countries), one paragraph on its limits (national interests, unkept promises, the role of local action).", "Conclusion restating the position, with correct linking words (however, moreover, therefore)."],
          ["Introduction stating a clear position.", "One paragraph for cooperation (shared problem, Paris Agreement, funding for poorer countries), one paragraph on its limits (national interests, unkept promises, the role of local action).", "Conclusion restating the position, with correct linking words (however, moreover, therefore)."]),
      ]),
    ]),
  ]),
];

// ─── ENSET ──────────────────────────────────────────────────────────────────────────────────────────────────
const ENSET: PaperSeed[] = [
  S("paper-enset-math-1", "ENSET", "MATH", 180, "Concours ENSET – Mathématiques, niveau Tle C (3 h), sujet type", "ENSET entrance exam – Mathematics, Upper Sixth C level (3 h), model paper", [
    P("Partie A – Exercices", "Part A – Exercises", [
      B("MATH.COMPLEXES", "Exercice 1 – Nombres complexes", "Exercise 1 – Complex numbers",
        "On considère l'équation (E) : z² − 2z + 5 = 0 dans ℂ.", "Consider the equation (E): z² − 2z + 5 = 0 in ℂ.",
        [
          m(1, "1. Les solutions de (E) sont :", "1. The solutions of (E) are:", ["1 + 2i et 1 − 2i", "2 + i et 2 − i", "−1 + 2i et −1 − 2i", "1 + i et 1 − i"], 0,
            "Δ = 4 − 20 = −16 = (4i)², donc z = (2 ± 4i)/2 = 1 ± 2i.", "Δ = 4 − 20 = −16 = (4i)², so z = (2 ± 4i)/2 = 1 ± 2i."),
          n(1, 1, "2. Calcule |1 + 2i|².", "2. Compute |1 + 2i|².", 5,
            ["|a + bi|² = a² + b² = 1 + 4 = 5."], ["|a + bi|² = a² + b² = 1 + 4 = 5."]),
          n(1, 2, "3. Calcule la partie réelle de (1 + 2i)².", "3. Compute the real part of (1 + 2i)².", -3,
            ["(1 + 2i)² = 1 + 4i + 4i² = −3 + 4i."], ["(1 + 2i)² = 1 + 4i + 4i² = −3 + 4i."]),
          m(2, "4. Le quotient (1 + 2i)/(1 − 2i) vaut :", "4. The quotient (1 + 2i)/(1 − 2i) equals:", ["−3/5 + (4/5)i", "3/5 − (4/5)i", "1", "−1 + 2i"], 0,
            "On multiplie par le conjugué 1 + 2i : (1 + 2i)²/(1 + 4) = (−3 + 4i)/5.", "Multiply by the conjugate 1 + 2i: (1 + 2i)²/(1 + 4) = (−3 + 4i)/5.", 2),
        ]),
      B("MATH.INTEGRALES", "Exercice 2 – Calcul intégral", "Exercise 2 – Integration", "", "",
        [
          n(1, 1, "1. Calcule ∫₀¹ (2x + 1) dx.", "1. Compute ∫₀¹ (2x + 1) dx.", 2,
            ["Primitive x² + x ; (1 + 1) − 0 = 2."], ["Antiderivative x² + x; (1 + 1) − 0 = 2."]),
          n(2, 2, "2. À l'aide d'une intégration par parties, calcule ∫₀¹ x eˣ dx.", "2. Using integration by parts, compute ∫₀¹ x eˣ dx.", 1,
            ["u = x, v' = eˣ : ∫ x eˣ dx = x eˣ − eˣ.", "[x eˣ − eˣ]₀¹ = (e − e) − (0 − 1) = 1."], ["u = x, v' = eˣ: ∫ x eˣ dx = x eˣ − eˣ.", "[x eˣ − eˣ]₀¹ = (e − e) − (0 − 1) = 1."]),
          n(2, 2, "3. Calcule ∫₁ᵉ ln x dx.", "3. Compute ∫₁ᵉ ln x dx.", 1,
            ["Une primitive de ln x est x ln x − x.", "(e − e) − (0 − 1) = 1."], ["An antiderivative of ln x is x ln x − x.", "(e − e) − (0 − 1) = 1."]),
        ]),
    ]),
    P("Partie B – Problème", "Part B – Problem", [
      B("FM.LN", "Étude d'une fonction logarithme", "Study of a logarithm function",
        "Soit f la fonction définie sur ]0 ; +∞[ par f(x) = x − 1 − ln x.", "Let f be defined on ]0; +∞[ by f(x) = x − 1 − ln x.",
        [
          m(2, "1. La dérivée de f est :", "1. The derivative of f is:", ["f'(x) = (x − 1)/x", "f'(x) = 1 + 1/x", "f'(x) = x − 1/x", "f'(x) = −1/x"], 0,
            "f'(x) = 1 − 1/x = (x − 1)/x : négative sur ]0 ; 1[, positive sur ]1 ; +∞[.", "f'(x) = 1 − 1/x = (x − 1)/x: negative on ]0; 1[, positive on ]1; +∞[.", 2),
          n(2, 2, "2. Quelle est la valeur minimale de f ?", "2. What is the minimum value of f?", 0,
            ["f décroît puis croît : minimum en x = 1.", "f(1) = 1 − 1 − ln 1 = 0."], ["f decreases then increases: minimum at x = 1.", "f(1) = 1 − 1 − ln 1 = 0."]),
          m(1, "3. La limite de f(x) quand x tend vers 0⁺ est :", "3. The limit of f(x) as x tends to 0⁺ is:", ["+∞", "−∞", "0", "−1"], 0,
            "−ln x tend vers +∞ et x − 1 tend vers −1.", "−ln x tends to +∞ and x − 1 tends to −1."),
          n(1, 1, "4. Calcule f(e), arrondi au centième.", "4. Compute f(e), to two decimal places.", 0.72,
            ["f(e) = e − 1 − 1 = e − 2 ≈ 0,72."], ["f(e) = e − 1 − 1 = e − 2 ≈ 0.72."], 0.01),
          n(2, 2, "5. Calcule le coefficient directeur de la tangente en x = e, arrondi au centième.", "5. Compute the slope of the tangent at x = e, to two decimal places.", 0.63,
            ["f'(e) = 1 − 1/e.", "1 − 0,368 ≈ 0,63."], ["f'(e) = 1 − 1/e.", "1 − 0.368 ≈ 0.63."], 0.01),
          m(2, "6. On en déduit que, pour tout x > 0 :", "6. It follows that, for every x > 0:", ["ln x ≤ x − 1", "ln x ≥ x − 1", "ln x ≤ 1 − x", "ln x = x − 1"], 0,
            "Le minimum de f vaut 0, donc f(x) ≥ 0, soit x − 1 − ln x ≥ 0.", "The minimum of f is 0, so f(x) ≥ 0, that is x − 1 − ln x ≥ 0.", 2),
        ]),
    ]),
  ]),
  S("paper-enset-cg-1", "ENSET", "CG", 180, "Concours ENSET – Culture générale (3 h), sujet type", "ENSET entrance exam – General knowledge (3 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.CG.GEO_CMR", "Cameroun : géographie et développement", "Cameroon: geography and development", "", "", [
        m(1, "1. La capitale économique du Cameroun est :", "1. Cameroon's economic capital is:", ["Douala", "Yaoundé", "Garoua", "Bafoussam"], 0,
          "Douala, premier port du pays, concentre l'essentiel de l'activité industrielle et commerciale.", "Douala, the country's main port, holds most industrial and commercial activity."),
        m(1, "2. Le plus long fleuve du Cameroun est :", "2. Cameroon's longest river is:", [w("la Sanaga", "the Sanaga"), w("le Wouri", "the Wouri"), w("le Nyong", "the Nyong"), w("la Bénoué", "the Benue")], 0,
          "La Sanaga mesure environ 900 km et porte les barrages d'Edéa et de Song Loulou.", "The Sanaga is about 900 km long and carries the Edea and Song Loulou dams."),
        m(1, "3. La SND30 est :", "3. The SND30 is:", [w("la Stratégie nationale de développement 2020-2030", "the National Development Strategy 2020-2030"), w("un satellite camerounais", "a Cameroonian satellite"), w("un code du travail", "a labour code"), w("une loi électorale", "an electoral law")], 0,
          "Elle succède au DSCE et vise l'émergence du Cameroun à l'horizon 2035.", "It follows the DSCE and aims at Cameroon's emergence by 2035."),
      ]),
      B("CG.CG.CULTURE_SPORT", "Éducation et culture", "Education and culture", "", "", [
        m(1, "4. L'ENSET de Douala dépend de :", "4. ENSET Douala is part of:", [w("l'université de Douala", "the University of Douala"), w("l'université de Yaoundé I", "the University of Yaoundé I"), w("l'université de Buea", "the University of Buea"), w("l'université de Dschang", "the University of Dschang")], 0,
          "L'École normale supérieure d'enseignement technique de Douala est un établissement de l'université de Douala.", "The Higher Technical Teachers' Training College of Douala belongs to the University of Douala."),
        m(1, "5. Le Cameroun a organisé la Coupe d'Afrique des nations de football en :", "5. Cameroon hosted the Africa Cup of Nations in:", ["2022", "2010", "2019", "2002"], 0,
          "L'édition dite CAN 2021 s'est jouée au Cameroun en janvier-février 2022.", "The edition known as AFCON 2021 was played in Cameroon in January-February 2022."),
        m(1, "6. Le bilinguisme officiel du Cameroun associe :", "6. Cameroon's official bilingualism combines:", [w("le français et l'anglais", "French and English"), w("le français et l'allemand", "French and German"), w("l'anglais et le pidgin", "English and Pidgin"), w("le français et l'arabe", "French and Arabic")], 0,
          "Article 1er de la Constitution : l'anglais et le français sont les deux langues officielles d'égale valeur.", "Article 1 of the Constitution: English and French are the two official languages of equal status."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« L'enseignement technique est-il la clé de l'emploi des jeunes au Cameroun ? » Discutez.",
          "\"Is technical education the key to youth employment in Cameroon?\" Discuss.",
          diss(4, 4, 4, 2),
          ["Introduction : définir l'enseignement technique et professionnel, rappeler le chômage et le sous-emploi des jeunes diplômés, poser le problème, annoncer le plan.", "I. Un atout : compétences recherchées (BTP, électricité, mécanique, numérique), auto-emploi, adéquation formation-emploi.", "II. Pas une clé unique : équipements insuffisants, faible tissu industriel, poids de l'informel ; il faut aussi l'accès au crédit, l'entrepreneuriat et l'investissement.", "Conclusion : condition importante mais non suffisante ; rôle des enseignants formés à l'ENSET."],
          ["Introduction: define technical and vocational education, recall unemployment and underemployment among young graduates, state the problem, announce the plan.", "I. An asset: skills in demand (building, electrics, mechanics, digital), self-employment, training matched to jobs.", "II. Not the only key: poor equipment, weak industrial base, size of the informal sector; access to credit, entrepreneurship and investment also matter.", "Conclusion: important but not sufficient; role of teachers trained at ENSET."]),
      ]),
    ]),
  ]),
];

// ─── ISSEA ──────────────────────────────────────────────────────────────────────────────────────────────────
const ISSEA: PaperSeed[] = [
  S("paper-issea-cg-1", "ISSEA", "CG", 240, "Concours ISSEA – Composition d'ordre général (4 h), sujet type", "ISSEA entrance exam – General essay (4 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.CG.INSTITUTIONS", "Statistique publique", "Official statistics", "", "", [
        m(1, "1. Au Cameroun, la production des statistiques officielles relève principalement de :", "1. In Cameroon, official statistics are mainly produced by:", [w("l'Institut national de la statistique", "the National Institute of Statistics"), w("la BEAC seule", "the BEAC alone"), w("le Sénat", "the Senate"), w("la CRTV", "CRTV")], 0,
          "L'INS coordonne le système statistique national.", "The INS coordinates the national statistical system."),
        m(1, "2. L'ISSEA est une école :", "2. ISSEA is a school:", [w("inter-États de la CEMAC, basée à Yaoundé", "shared by CEMAC states, based in Yaoundé"), w("privée de Douala", "private, in Douala"), w("de l'Union européenne", "of the European Union"), w("militaire", "for the military")], 0,
          "L'Institut sous-régional de statistique et d'économie appliquée forme des statisticiens pour la CEMAC.", "The Sub-regional Institute of Statistics and Applied Economics trains statisticians for CEMAC."),
        m(1, "3. Le 3e recensement général de la population et de l'habitat du Cameroun a eu lieu en :", "3. Cameroon's 3rd general population and housing census took place in:", ["2005", "1987", "1976", "2015"], 0,
          "RGPH : 1976, 1987, puis 2005 (résultats publiés en 2010).", "Censuses: 1976, 1987, then 2005 (results published in 2010)."),
      ]),
      B("CG.ECO.DEVELOPPEMENT", "Indicateurs de développement", "Development indicators", "", "", [
        m(1, "4. L'indice de développement humain (IDH) est publié par :", "4. The Human Development Index (HDI) is published by:", [w("le PNUD", "the UNDP"), w("le FMI", "the IMF"), w("l'OMC", "the WTO"), w("la BEAC", "the BEAC")], 0,
          "Le Programme des Nations unies pour le développement le publie depuis 1990.", "The United Nations Development Programme has published it since 1990."),
        m(1, "5. L'IDH combine :", "5. The HDI combines:", [w("santé, éducation et revenu", "health, education and income"), w("PIB et inflation", "GDP and inflation"), w("population et superficie", "population and area"), w("exportations et importations", "exports and imports")], 0,
          "Espérance de vie à la naissance, durée de scolarisation et revenu national brut par habitant.", "Life expectancy at birth, years of schooling and gross national income per head."),
        m(1, "6. Le siège d'AFRISTAT, observatoire économique et statistique d'Afrique subsaharienne, est à :", "6. AFRISTAT, the economic and statistical observatory for sub-Saharan Africa, is based in:", ["Bamako", "Yaoundé", "Dakar", "Abidjan"], 0,
          "AFRISTAT siège à Bamako (Mali).", "AFRISTAT is based in Bamako (Mali)."),
      ]),
    ]),
    P("Partie II – Composition", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« Gouverner, c'est prévoir ; prévoir, c'est mesurer. » Les statistiques sont-elles indispensables à la décision publique ?",
          "\"To govern is to foresee; to foresee is to measure.\" Are statistics essential to public decision-making?",
          diss(4, 4, 4, 2),
          ["Introduction : définir statistique publique et décision publique, poser le problème, annoncer le plan.", "I. Indispensables : connaître la population (recensement), cibler les dépenses (écoles, santé), évaluer les politiques, rendre des comptes.", "II. Insuffisantes seules : données manquantes ou anciennes, informel mal mesuré, risques de manipulation ; la décision reste politique.", "Conclusion : renforcer l'appareil statistique ; rôle des statisticiens formés à l'ISSEA."],
          ["Introduction: define official statistics and public decision-making, state the problem, announce the plan.", "I. Essential: knowing the population (census), targeting spending (schools, health), evaluating policies, accountability.", "II. Not enough alone: missing or outdated data, informal sector poorly measured, risk of manipulation; the decision remains political.", "Conclusion: strengthen the statistical system; role of statisticians trained at ISSEA."]),
      ]),
    ]),
  ]),
  S("paper-issea-math-1", "ISSEA", "MATH", 240, "Concours ISSEA – Mathématiques (4 h), sujet type", "ISSEA entrance exam – Mathematics (4 h), model paper", [
    P("Partie I – Analyse", "Part I – Analysis", [
      B("CG.MATH.ANALYSE", "Exercice 1 – Fonction exponentielle", "Exercise 1 – Exponential function",
        "Soit f définie sur ℝ par f(x) = (x + 1)e⁻ˣ.", "Let f be defined on ℝ by f(x) = (x + 1)e⁻ˣ.",
        [
          m(2, "1. La dérivée de f est :", "1. The derivative of f is:", ["f'(x) = −x e⁻ˣ", "f'(x) = (x + 2)e⁻ˣ", "f'(x) = e⁻ˣ", "f'(x) = x e⁻ˣ"], 0,
            "f'(x) = e⁻ˣ − (x + 1)e⁻ˣ = −x e⁻ˣ.", "f'(x) = e⁻ˣ − (x + 1)e⁻ˣ = −x e⁻ˣ.", 2),
          n(2, 1, "2. Quelle est la valeur maximale de f ?", "2. What is the maximum value of f?", 1,
            ["f' est positive avant 0, négative après : maximum en 0.", "f(0) = 1."], ["f' is positive before 0, negative after: maximum at 0.", "f(0) = 1."]),
          m(1, "3. La limite de f en +∞ est :", "3. The limit of f at +∞ is:", ["0", "+∞", "1", "−∞"], 0,
            "Par croissances comparées, x e⁻ˣ tend vers 0, et e⁻ˣ aussi.", "By comparative growth, x e⁻ˣ tends to 0, and so does e⁻ˣ."),
          n(3, 3, "4. Vérifie que F(x) = −(x + 2)e⁻ˣ est une primitive de f, puis calcule ∫₀¹ f(x) dx (arrondi au millième).", "4. Check that F(x) = −(x + 2)e⁻ˣ is an antiderivative of f, then compute ∫₀¹ f(x) dx (to three decimal places).", 0.896,
            ["F'(x) = −e⁻ˣ + (x + 2)e⁻ˣ = (x + 1)e⁻ˣ.", "F(1) − F(0) = −3/e + 2 ≈ 0,896."], ["F'(x) = −e⁻ˣ + (x + 2)e⁻ˣ = (x + 1)e⁻ˣ.", "F(1) − F(0) = −3/e + 2 ≈ 0.896."], 0.003),
        ]),
    ]),
    P("Partie II – Algèbre et statistique", "Part II – Algebra and statistics", [
      B("CG.MATH.MATRICES", "Exercice 2 – Matrice 2 × 2", "Exercise 2 – 2 × 2 matrix",
        "Soit A = [[2, 1], [1, 2]].", "Let A = [[2, 1], [1, 2]].",
        [
          n(1, 1, "1. Calcule det A.", "1. Compute det A.", 3,
            ["det A = 2 × 2 − 1 × 1 = 3."], ["det A = 2 × 2 − 1 × 1 = 3."]),
          m(2, "2. Les valeurs propres de A sont :", "2. The eigenvalues of A are:", ["1 et 3", "2 et 2", "0 et 4", "−1 et 3"], 0,
            "det(A − λI) = (2 − λ)² − 1 = 0, donc 2 − λ = ±1 : λ = 1 ou 3.", "det(A − λI) = (2 − λ)² − 1 = 0, so 2 − λ = ±1: λ = 1 or 3.", 2),
          n(1, 1, "3. Calcule le coefficient de la 1re ligne, 2e colonne de A².", "3. Compute the entry in row 1, column 2 of A².", 4,
            ["A² = [[5, 4], [4, 5]] : 2 × 1 + 1 × 2 = 4."], ["A² = [[5, 4], [4, 5]]: 2 × 1 + 1 × 2 = 4."]),
          m(2, "4. L'inverse de A est :", "4. The inverse of A is:", ["(1/3)[[2, −1], [−1, 2]]", "[[2, −1], [−1, 2]]", "(1/3)[[2, 1], [1, 2]]", "[[1/2, 1], [1, 1/2]]"], 0,
            "A⁻¹ = (1/det A) × [[d, −b], [−c, a]].", "A⁻¹ = (1/det A) × [[d, −b], [−c, a]].", 2),
        ]),
      B("CG.MATH.STATS", "Exercice 3 – Ajustement affine", "Exercise 3 – Linear fit",
        "Une série double donne x : 1, 2, 3, 4, 5 et y : 2, 4, 5, 4, 5. On utilise la méthode des moindres carrés (droite de y en x).",
        "A two-variable series gives x: 1, 2, 3, 4, 5 and y: 2, 4, 5, 4, 5. Use least squares (regression of y on x).",
        [
          n(1, 1, "1. Calcule la moyenne de y.", "1. Compute the mean of y.", 4,
            ["(2 + 4 + 5 + 4 + 5)/5 = 20/5 = 4."], ["(2 + 4 + 5 + 4 + 5)/5 = 20/5 = 4."]),
          n(2, 2, "2. Calcule la covariance de x et y.", "2. Compute the covariance of x and y.", 1.2,
            ["Moyenne de x = 3. Produits des écarts : 4, 0, 0, 0, 2.", "cov = 6/5 = 1,2."], ["Mean of x = 3. Products of deviations: 4, 0, 0, 0, 2.", "cov = 6/5 = 1.2."], 0.01),
          n(2, 2, "3. Calcule le coefficient directeur a de la droite de régression.", "3. Compute the slope a of the regression line.", 0.6,
            ["V(x) = (4 + 1 + 0 + 1 + 4)/5 = 2.", "a = cov/V(x) = 1,2/2 = 0,6."], ["V(x) = (4 + 1 + 0 + 1 + 4)/5 = 2.", "a = cov/V(x) = 1.2/2 = 0.6."], 0.01),
          n(1, 2, "4. Estime y pour x = 7.", "4. Estimate y for x = 7.", 6.4,
            ["b = 4 − 0,6 × 3 = 2,2, donc y = 0,6x + 2,2.", "y(7) = 4,2 + 2,2 = 6,4."], ["b = 4 − 0.6 × 3 = 2.2, so y = 0.6x + 2.2.", "y(7) = 4.2 + 2.2 = 6.4."], 0.01),
        ]),
    ]),
  ]),
  S("paper-issea-eco-1", "ISSEA", "ECO", 240, "Concours ISSEA – Économie (4 h), sujet type", "ISSEA entrance exam – Economics (4 h), model paper", [
    P("Partie I – Exercices", "Part I – Exercises", [
      B("CG.ECO.AGREGATS", "Calculs économiques", "Economic calculations", "", "", [
        n(1, 1, "1. Le PIB passe de 200 à 210 milliards. Calcule son taux de croissance, en %.", "1. GDP rises from 200 to 210 billion. Compute its growth rate, in %.", 5,
          ["(210 − 200)/200 × 100 = 5 %."], ["(210 − 200)/200 × 100 = 5%."]),
        n(1, 2, "2. Le PIB nominal vaut 110 et le déflateur du PIB vaut 1,1. Calcule le PIB réel.", "2. Nominal GDP is 110 and the GDP deflator is 1.1. Compute real GDP.", 100,
          ["PIB réel = PIB nominal / déflateur = 110/1,1 = 100."], ["Real GDP = nominal GDP / deflator = 110/1.1 = 100."]),
        n(1, 2, "3. La propension marginale à consommer vaut 0,8. Calcule le multiplicateur keynésien d'investissement.", "3. The marginal propensity to consume is 0.8. Compute the Keynesian investment multiplier.", 5,
          ["k = 1/(1 − c) = 1/0,2 = 5."], ["k = 1/(1 − c) = 1/0.2 = 5."]),
        n(1, 2, "4. Le prix d'un bien augmente de 10 % et la quantité demandée baisse de 20 %. Calcule l'élasticité-prix de la demande.", "4. A good's price rises by 10% and the quantity demanded falls by 20%. Compute the price elasticity of demand.", -2,
          ["e = variation % de la quantité / variation % du prix = −20/10 = −2."], ["e = % change in quantity / % change in price = −20/10 = −2."]),
      ]),
      B("CG.ECO.MARCHE", "Notions", "Concepts", "", "", [
        m(1, "5. La courbe de Phillips décrit à l'origine une relation inverse entre :", "5. The Phillips curve originally shows an inverse relation between:", [w("inflation (salaires) et chômage", "inflation (wages) and unemployment"), w("épargne et investissement", "saving and investment"), w("prix et quantité offerte", "price and quantity supplied"), w("impôts et recettes", "taxes and revenue")], 0,
          "Phillips (1958) relie la hausse des salaires nominaux au taux de chômage.", "Phillips (1958) linked nominal wage growth to the unemployment rate."),
        m(1, "6. Selon la loi de l'offre, quand le prix augmente :", "6. Under the law of supply, when the price rises:", [w("la quantité offerte augmente", "the quantity supplied rises"), w("la quantité offerte baisse", "the quantity supplied falls"), w("la demande augmente", "demand rises"), w("rien ne change", "nothing changes")], 0,
          "Un prix plus élevé rend la production plus rentable.", "A higher price makes production more profitable."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.ECO.MONNAIE", "Sujet", "Question", "", "", [
        es(3, "« Inflation et pouvoir d'achat des ménages : quelles politiques économiques en zone CEMAC ? » Discutez.",
          "\"Inflation and household purchasing power: which economic policies in the CEMAC zone?\" Discuss.",
          diss(4, 4, 4, 2),
          ["Introduction : définir inflation et pouvoir d'achat, rappeler le cadre (monnaie commune, BEAC, change fixe), poser le problème, annoncer le plan.", "I. Causes et effets : inflation importée (carburant, céréales), coûts de transport, perte de pouvoir d'achat des revenus fixes.", "II. Politiques possibles : politique monétaire de la BEAC (taux directeur), mesures budgétaires ciblées, soutien à la production locale, lutte contre la spéculation ; limites de chaque outil.", "Conclusion : combiner stabilité monétaire et hausse de l'offre locale."],
          ["Introduction: define inflation and purchasing power, recall the setting (common currency, BEAC, fixed exchange rate), state the problem, announce the plan.", "I. Causes and effects: imported inflation (fuel, cereals), transport costs, loss of purchasing power for fixed incomes.", "II. Possible policies: BEAC monetary policy (policy rate), targeted budget measures, support for local production, action against speculation; limits of each tool.", "Conclusion: combine monetary stability with more local supply."]),
      ]),
    ]),
  ]),
  S("paper-issea-ang-1", "ISSEA", "ANG", 60, "Concours ISSEA – Anglais, QCM (1 h), sujet type", "ISSEA entrance exam – English, multiple choice (1 h), model paper", [
    P("Part I – Grammar and vocabulary", "Part I – Grammar and vocabulary", [
      B("CG.ANG.GRAMMAR", "Grammar", "Grammar", "", "", [
        m(1, "1. The report ___ written last week.", "1. The report ___ written last week.", ["was", "is", "were", "has"], 0, "Past passive with a singular subject: was + past participle.", "Past passive with a singular subject: was + past participle."),
        m(1, "2. Prices have risen ___ the beginning of the year.", "2. Prices have risen ___ the beginning of the year.", ["since", "for", "ago", "during"], 0, "\"Since\" + a starting point with the present perfect.", "\"Since\" + a starting point with the present perfect."),
        m(1, "3. This survey is ___ than the last one.", "3. This survey is ___ than the last one.", ["more reliable", "most reliable", "reliabler", "more reliabler"], 0, "Comparative of a long adjective: more + adjective.", "Comparative of a long adjective: more + adjective."),
        m(1, "4. If inflation rises, the central bank ___ its rate.", "4. If inflation rises, the central bank ___ its rate.", ["will raise", "would raise", "raised", "had raised"], 0, "First conditional: if + present, will + base form.", "First conditional: if + present, will + base form."),
        m(1, "5. Each of the students ___ a calculator.", "5. Each of the students ___ a calculator.", ["has", "have", "are having", "having"], 0, "\"Each\" takes a singular verb.", "\"Each\" takes a singular verb."),
        m(1, "6. She is used to ___ long reports.", "6. She is used to ___ long reports.", ["writing", "write", "wrote", "written"], 0, "\"Be used to\" is followed by the -ing form.", "\"Be used to\" is followed by the -ing form."),
        m(1, "7. Choose the correct question tag: \"You work at the bank, ___?\"", "7. Choose the correct question tag: \"You work at the bank, ___?\"", ["don't you", "doesn't you", "aren't you", "do you"], 0, "Positive statement in the present simple: negative tag with do.", "Positive statement in the present simple: negative tag with do."),
      ]),
      B("CG.ANG.VOCAB", "Vocabulary", "Vocabulary", "", "", [
        m(1, "8. A \"sample\" in statistics is:", "8. A \"sample\" in statistics is:", [w("a part of a population studied", "a part of a population studied"), w("the whole population", "the whole population"), w("a wrong result", "a wrong result"), w("a graph", "a graph")], 0, "A sample is a subset chosen from the population.", "A sample is a subset chosen from the population."),
        m(1, "9. The opposite of \"increase\" is:", "9. The opposite of \"increase\" is:", ["decrease", "growth", "rise", "boost"], 0, "Decrease means to become smaller.", "Decrease means to become smaller."),
        m(1, "10. \"Unemployment\" means:", "10. \"Unemployment\" means:", [w("being without a paid job", "being without a paid job"), w("working too much", "working too much"), w("being retired", "being retired"), w("a bank loan", "a bank loan")], 0, "Unemployed people want a job but have none.", "Unemployed people want a job but have none."),
        m(1, "11. A \"survey\" is:", "11. A \"survey\" is:", [w("a study collecting answers from people", "a study collecting answers from people"), w("a holiday", "a holiday"), w("a kind of tax", "a kind of tax"), w("a map", "a map")], 0, "A survey gathers information through questions.", "A survey gathers information through questions."),
        m(1, "12. \"Accurate\" is closest in meaning to:", "12. \"Accurate\" is closest in meaning to:", ["exact", "fast", "cheap", "late"], 0, "Accurate = correct in every detail.", "Accurate = correct in every detail."),
        m(1, "13. \"To forecast\" means:", "13. \"To forecast\" means:", ["to predict", "to forget", "to count", "to hide"], 0, "A forecast is a prediction of the future.", "A forecast is a prediction of the future."),
      ]),
    ]),
    P("Part II – Reading", "Part II – Reading", [
      B("CG.ANG.READING", "Short text", "Short text",
        "Text (written for this paper) – A national census counts every person living in a country on a given date. It tells governments how many schools, clinics and roads are needed, and where. Because a census is expensive, many countries hold one only every ten years and use smaller surveys in between.",
        "Text (written for this paper) – A national census counts every person living in a country on a given date. It tells governments how many schools, clinics and roads are needed, and where. Because a census is expensive, many countries hold one only every ten years and use smaller surveys in between.",
        [
          m(1, "14. A census counts:", "14. A census counts:", [w("every person living in the country", "every person living in the country"), w("only voters", "only voters"), w("only workers", "only workers"), w("only children", "only children")], 0, "\"Counts every person living in a country\".", "\"Counts every person living in a country\"."),
          m(1, "15. Governments use census results to plan:", "15. Governments use census results to plan:", [w("schools, clinics and roads", "schools, clinics and roads"), w("football matches", "football matches"), w("elections only", "elections only"), w("exchange rates", "exchange rates")], 0, "The text names schools, clinics and roads.", "The text names schools, clinics and roads."),
          m(1, "16. Why do many countries hold a census only every ten years?", "16. Why do many countries hold a census only every ten years?", [w("because it is expensive", "because it is expensive"), w("because the law forbids it", "because the law forbids it"), w("because people refuse", "because people refuse"), w("because it is easy", "because it is easy")], 0, "\"Because a census is expensive\".", "\"Because a census is expensive\"."),
          m(1, "17. What do countries use between two censuses?", "17. What do countries use between two censuses?", [w("smaller surveys", "smaller surveys"), w("nothing", "nothing"), w("elections", "elections"), w("tax returns only", "tax returns only")], 0, "\"Use smaller surveys in between\".", "\"Use smaller surveys in between\"."),
          m(1, "18. In the text, \"given\" in \"on a given date\" means:", "18. In the text, \"given\" in \"on a given date\" means:", [w("fixed, chosen", "fixed, chosen"), w("offered as a gift", "offered as a gift"), w("unknown", "unknown"), w("late", "late")], 0, "A given date is a specific, fixed date.", "A given date is a specific, fixed date."),
          m(1, "19. The word \"needed\" is closest to:", "19. The word \"needed\" is closest to:", ["required", "refused", "built", "counted"], 0, "Needed = required.", "Needed = required."),
          m(1, "20. The main idea of the text is that a census:", "20. The main idea of the text is that a census:", [w("is a costly but useful planning tool", "is a costly but useful planning tool"), w("is useless", "is useless"), w("is held every year everywhere", "is held every year everywhere"), w("replaces all surveys", "replaces all surveys")], 0, "It helps planning but is expensive.", "It helps planning but is expensive."),
        ]),
    ]),
  ]),
];

// ─── IFORD ──────────────────────────────────────────────────────────────────────────────────────────────────
// Diagramme en bâtons : origine (50 ; 200), 14 px par femme, bâton k centré en x = 90 + 55k.
const FIG_ENFANTS: Fig = {
  svg: SVG(400, 240, `<g stroke="#0f172a" stroke-width="1.5"><line x1="50" y1="200" x2="395" y2="200"/><line x1="50" y1="200" x2="50" y2="20"/></g><g stroke="#cbd5e1"><line x1="50" y1="172" x2="390" y2="172"/><line x1="50" y1="144" x2="390" y2="144"/><line x1="50" y1="116" x2="390" y2="116"/><line x1="50" y1="88" x2="390" y2="88"/><line x1="50" y1="60" x2="390" y2="60"/><line x1="50" y1="32" x2="390" y2="32"/></g><g fill="#047857"><rect x="70" y="130" width="40" height="70"/><rect x="125" y="88" width="40" height="112"/><rect x="180" y="32" width="40" height="168"/><rect x="235" y="60" width="40" height="140"/><rect x="290" y="74" width="40" height="126"/><rect x="345" y="116" width="40" height="84"/></g><g fill="#0f172a" font-size="12" text-anchor="middle"><text x="90" y="216">0</text><text x="145" y="216">1</text><text x="200" y="216">2</text><text x="255" y="216">3</text><text x="310" y="216">4</text><text x="365" y="216">5</text><text x="220" y="234">Nombre d'enfants / Number of children</text></g><g fill="#0f172a" font-size="12" text-anchor="end"><text x="44" y="204">0</text><text x="44" y="148">4</text><text x="44" y="92">8</text><text x="44" y="36">12</text></g><text x="56" y="16" fill="#0f172a" font-size="12">Effectif / Count</text>`),
  altFr: "Diagramme en bâtons de 50 femmes selon leur nombre d'enfants : 0 enfant, 5 femmes ; 1 enfant, 8 ; 2 enfants, 12 ; 3 enfants, 10 ; 4 enfants, 9 ; 5 enfants, 6.",
  altEn: "Bar chart of 50 women by number of children: 0 children, 5 women; 1 child, 8; 2 children, 12; 3 children, 10; 4 children, 9; 5 children, 6.",
};

const IFORD: PaperSeed[] = [
  S("paper-iford-cg-1", "IFORD", "CG", 240, "Concours IFORD – Culture générale (4 h), sujet type", "IFORD entrance exam – General knowledge (4 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.CG.AFRIQUE", "Population et démographie", "Population and demography", "", "", [
        m(1, "1. La population mondiale a franchi le cap des 8 milliards en :", "1. World population passed 8 billion in:", ["2022", "2011", "1999", "2030"], 0,
          "L'ONU a retenu le 15 novembre 2022 comme jour symbolique des 8 milliards.", "The UN marked 15 November 2022 as the symbolic day of 8 billion."),
        m(1, "2. Le pays le plus peuplé d'Afrique est :", "2. Africa's most populous country is:", ["le Nigeria", "l'Égypte", "l'Éthiopie", "la RD Congo"], 0,
          "Le Nigeria dépasse 200 millions d'habitants.", "Nigeria has over 200 million people."),
        m(1, "3. La transition démographique décrit le passage :", "3. The demographic transition describes the shift:", [w("d'une natalité et d'une mortalité fortes à une natalité et une mortalité faibles", "from high birth and death rates to low birth and death rates"), w("de la ville à la campagne", "from towns to the countryside"), w("d'une population jeune à une population sans enfants", "from a young population to one without children"), w("de l'émigration à l'immigration", "from emigration to immigration")], 0,
          "La mortalité baisse d'abord, puis la natalité : la population croît fortement entre les deux.", "Mortality falls first, then fertility: population grows fast in between."),
      ]),
      B("CG.CG.ONU", "Institutions et indicateurs", "Institutions and indicators", "", "", [
        m(1, "4. L'indice synthétique de fécondité mesure :", "4. The total fertility rate measures:", [w("le nombre moyen d'enfants par femme", "the average number of children per woman"), w("le nombre de naissances par an", "the number of births per year"), w("la part des femmes dans la population", "the share of women in the population"), w("l'âge moyen au mariage", "the average age at marriage")], 0,
          "Il donne le nombre d'enfants qu'aurait une femme aux taux de fécondité de l'année.", "It gives the number of children a woman would have at that year's fertility rates."),
        m(1, "5. L'agence de l'ONU chargée des questions de population est :", "5. The UN agency in charge of population issues is:", [w("le FNUAP (UNFPA)", "UNFPA"), w("l'UNESCO", "UNESCO"), w("la FAO", "FAO"), w("l'OIT", "the ILO")], 0,
          "Le Fonds des Nations unies pour la population.", "The United Nations Population Fund."),
        m(1, "6. L'IFORD, institut de formation et de recherche démographiques, est situé à :", "6. IFORD, the demographic training and research institute, is located in:", ["Yaoundé", "Dakar", "Abidjan", "Libreville"], 0,
          "L'IFORD est rattaché à l'université de Yaoundé II.", "IFORD is attached to the University of Yaoundé II."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« La croissance démographique est-elle une chance ou un fardeau pour l'Afrique ? » Discutez.",
          "\"Is population growth an opportunity or a burden for Africa?\" Discuss.",
          diss(4, 4, 4, 2),
          ["Introduction : rappeler la jeunesse et la croissance de la population africaine, définir le dividende démographique, poser le problème, annoncer le plan.", "I. Un fardeau possible : besoins en écoles, santé, emplois et logements ; pression sur les terres et les villes.", "II. Une chance à saisir : main-d'œuvre abondante, marché intérieur, dividende démographique si la fécondité baisse et si l'éducation et l'emploi suivent.", "Conclusion : tout dépend des politiques publiques (éducation des filles, santé, emploi)."],
          ["Introduction: recall Africa's young and growing population, define the demographic dividend, state the problem, announce the plan.", "I. A possible burden: needs for schools, health care, jobs and housing; pressure on land and cities.", "II. An opportunity: large workforce, domestic market, demographic dividend if fertility falls and education and jobs keep up.", "Conclusion: it depends on public policy (girls' education, health, jobs)."]),
      ]),
    ]),
  ]),
  S("paper-iford-math-1", "IFORD", "MATH", 240, "Concours IFORD – Statistique et démographie (4 h), sujet type", "IFORD entrance exam – Statistics and demography (4 h), model paper", [
    P("Partie I – Démographie", "Part I – Demography", [
      B("CG.MATH.STATS", "Exercice 1 – Mouvement naturel d'une population", "Exercise 1 – Natural change of a population",
        "Une région compte 1 000 000 d'habitants au 1er janvier. Pendant l'année, on enregistre 38 000 naissances et 10 000 décès ; le solde migratoire est nul. Les taux sont rapportés à la population au 1er janvier.",
        "A region has 1,000,000 inhabitants on 1 January. During the year there are 38,000 births and 10,000 deaths; net migration is zero. Rates are computed on the 1 January population.",
        [
          n(2, 1, "1. Calcule le taux brut de natalité, en ‰.", "1. Compute the crude birth rate, per thousand.", 38,
            ["38 000/1 000 000 × 1 000 = 38 ‰."], ["38,000/1,000,000 × 1,000 = 38 per thousand."]),
          n(1, 1, "2. Calcule le taux brut de mortalité, en ‰.", "2. Compute the crude death rate, per thousand.", 10,
            ["10 000/1 000 000 × 1 000 = 10 ‰."], ["10,000/1,000,000 × 1,000 = 10 per thousand."]),
          n(2, 2, "3. Calcule le taux d'accroissement naturel, en %.", "3. Compute the rate of natural increase, in %.", 2.8,
            ["Accroissement naturel = 38 000 − 10 000 = 28 000.", "28 000/1 000 000 = 2,8 %."], ["Natural increase = 38,000 − 10,000 = 28,000.", "28,000/1,000,000 = 2.8%."]),
          n(1, 1, "4. Quelle est la population au 31 décembre ?", "4. What is the population on 31 December?", 1028000,
            ["1 000 000 + 28 000 = 1 028 000."], ["1,000,000 + 28,000 = 1,028,000."]),
          n(2, 3, "5. Si ce taux reste constant, en combien d'années la population double-t-elle (arrondi à l'année) ?", "5. If this rate stays constant, in how many years does the population double (to the nearest year)?", 25,
            ["On cherche n tel que 1,028ⁿ = 2, soit n = ln 2/ln 1,028.", "0,6931/0,0276 ≈ 25 ans."], ["Find n with 1.028ⁿ = 2, so n = ln 2/ln 1.028.", "0.6931/0.0276 ≈ 25 years."], 0.5),
        ]),
    ]),
    P("Partie II – Statistique et probabilités", "Part II – Statistics and probability", [
      B("CG.MATH.STATS", "Exercice 2 – Enquête sur la fécondité", "Exercise 2 – Fertility survey",
        "Une enquête auprès de 50 femmes de 45 ans a relevé leur nombre d'enfants. Le diagramme en bâtons ci-dessous donne les effectifs.",
        "A survey of 50 women aged 45 recorded their number of children. The bar chart below gives the counts.",
        [
          m(1, "1. Le mode de la série est :", "1. The mode of the series is:", ["2", "3", "12", "5"], 0,
            "La valeur la plus fréquente est 2 enfants (12 femmes).", "The most frequent value is 2 children (12 women)."),
          n(2, 2, "2. Calcule le nombre moyen d'enfants par femme.", "2. Compute the mean number of children per woman.", 2.56,
            ["Σ nᵢxᵢ = 0 + 8 + 24 + 30 + 36 + 30 = 128.", "128/50 = 2,56."], ["Σ nᵢxᵢ = 0 + 8 + 24 + 30 + 36 + 30 = 128.", "128/50 = 2.56."], 0.01),
          n(2, 2, "3. Calcule la médiane.", "3. Compute the median.", 2.5,
            ["Effectifs cumulés : 5, 13, 25, 35, 44, 50 ; la médiane est entre la 25e et la 26e valeur.", "25e valeur = 2, 26e valeur = 3, donc médiane = 2,5."], ["Cumulative counts: 5, 13, 25, 35, 44, 50; the median lies between the 25th and 26th values.", "25th value = 2, 26th value = 3, so median = 2.5."], 0.01),
          n(1, 1, "4. Quel pourcentage des femmes a au moins 3 enfants ?", "4. What percentage of the women have at least 3 children?", 50,
            ["(10 + 9 + 6)/50 = 25/50 = 50 %."], ["(10 + 9 + 6)/50 = 25/50 = 50%."]),
        ], FIG_ENFANTS),
      B("CG.MATH.PROBA", "Exercice 3 – Composition d'une famille", "Exercise 3 – Family make-up",
        "Une famille a 3 enfants. On admet qu'à chaque naissance, la probabilité d'avoir une fille est 1/2, indépendamment des autres naissances.",
        "A family has 3 children. Assume that at each birth the probability of a girl is 1/2, independently of other births.",
        [
          n(1, 1, "1. Combien y a-t-il de suites possibles (fille ou garçon) pour les 3 naissances ?", "1. How many possible sequences (girl or boy) are there for the 3 births?", 8,
            ["2 × 2 × 2 = 8."], ["2 × 2 × 2 = 8."]),
          n(2, 2, "2. Calcule la probabilité d'avoir exactement 2 filles.", "2. Compute the probability of exactly 2 girls.", 0.375,
            ["Loi binomiale B(3 ; 1/2) : C(3, 2) × (1/2)³.", "3/8 = 0,375."], ["Binomial B(3; 1/2): C(3, 2) × (1/2)³.", "3/8 = 0.375."], 0.001),
          n(2, 2, "3. Calcule la probabilité d'avoir au moins un garçon.", "3. Compute the probability of at least one boy.", 0.875,
            ["Contraire : 3 filles, de probabilité 1/8.", "1 − 1/8 = 0,875."], ["Complement: 3 girls, probability 1/8.", "1 − 1/8 = 0.875."], 0.001),
          n(1, 1, "4. Quel est le nombre moyen de filles dans ces familles ?", "4. What is the expected number of girls in such families?", 1.5,
            ["E(X) = n × p = 3 × 1/2 = 1,5."], ["E(X) = n × p = 3 × 1/2 = 1.5."]),
        ]),
    ]),
  ]),
];

// ─── ENSAI Ngaoundéré ───────────────────────────────────────────────────────────────────────────────────────
const ENSAI: PaperSeed[] = [
  S("paper-ensai-math-1", "ENSAI", "MATH", 120, "Concours ENSAI Ngaoundéré – Mathématiques, QCM (2 h), sujet type", "ENSAI Ngaoundéré entrance exam – Mathematics, multiple choice (2 h), model paper", [
    P("Partie I – Calcul et analyse", "Part I – Calculation and analysis", [
      B("CS.MATH.CALC_RAPIDE", "Calcul rapide", "Quick calculation", "", "", [
        m(1, "1. 15 % de 240 vaut :", "1. 15% of 240 is:", ["36", "24", "40", "32"], 0, "0,15 × 240 = 36.", "0.15 × 240 = 36."),
        m(1, "2. (2³)² vaut :", "2. (2³)² equals:", ["64", "32", "256", "12"], 0, "(2³)² = 2⁶ = 64.", "(2³)² = 2⁶ = 64."),
        m(1, "3. √50 × √2 vaut :", "3. √50 × √2 equals:", ["10", "√52", "25", "5√2"], 0, "√50 × √2 = √100 = 10.", "√50 × √2 = √100 = 10."),
        m(1, "4. 1/2 + 1/3 vaut :", "4. 1/2 + 1/3 equals:", ["5/6", "2/5", "1/5", "1/6"], 0, "3/6 + 2/6 = 5/6.", "3/6 + 2/6 = 5/6."),
        m(1, "5. log₁₀(1 000) vaut :", "5. log₁₀(1,000) equals:", ["3", "100", "10", "4"], 0, "1 000 = 10³.", "1,000 = 10³."),
      ]),
      B("CS.MATH.ANALYSE_QCM", "Limites et dérivées", "Limits and derivatives", "", "", [
        m(1, "6. La limite de (3x² + 1)/(x² − 2) en +∞ est :", "6. The limit of (3x² + 1)/(x² − 2) at +∞ is:", ["3", "+∞", "−1/2", "0"], 0, "Rapport des termes de plus haut degré : 3x²/x² = 3.", "Ratio of the leading terms: 3x²/x² = 3."),
        m(1, "7. La dérivée de x ln x est :", "7. The derivative of x ln x is:", ["ln x + 1", "1/x", "ln x", "x/ln x"], 0, "(uv)' = u'v + uv' = ln x + x × 1/x.", "(uv)' = u'v + uv' = ln x + x × 1/x."),
        m(1, "8. La limite de sin x / x quand x tend vers 0 est :", "8. The limit of sin x / x as x tends to 0 is:", ["1", "0", "+∞", "n'existe pas"], 0, "C'est le nombre dérivé de sin en 0, soit cos 0 = 1.", "It is the derivative of sin at 0, i.e. cos 0 = 1."),
        m(1, "9. La dérivée de e²ˣ est :", "9. The derivative of e²ˣ is:", ["2e²ˣ", "e²ˣ", "2xe²ˣ", "e²ˣ/2"], 0, "(eᵘ)' = u'eᵘ avec u = 2x.", "(eᵘ)' = u'eᵘ with u = 2x."),
        m(1, "10. La fonction x³ − 3x a une dérivée nulle en :", "10. The function x³ − 3x has zero derivative at:", ["x = −1 et x = 1", "x = 0", "x = 3", "x = √3"], 0, "f'(x) = 3x² − 3 = 0 donne x² = 1.", "f'(x) = 3x² − 3 = 0 gives x² = 1."),
      ]),
    ]),
    P("Partie II – Intégrales et probabilités", "Part II – Integrals and probability", [
      B("CS.MATH.INTEGRALES_RAPIDES", "Intégrales", "Integrals", "", "", [
        m(1, "11. ∫₀² x dx vaut :", "11. ∫₀² x dx equals:", ["2", "4", "1", "1/2"], 0, "[x²/2]₀² = 2.", "[x²/2]₀² = 2."),
        m(1, "12. ∫₀¹ eˣ dx vaut :", "12. ∫₀¹ eˣ dx equals:", ["e − 1", "e", "1", "e + 1"], 0, "[eˣ]₀¹ = e − 1.", "[eˣ]₀¹ = e − 1."),
        m(1, "13. ∫₁² (1/x) dx vaut :", "13. ∫₁² (1/x) dx equals:", ["ln 2", "1/2", "2", "ln 3"], 0, "[ln x]₁² = ln 2 − 0.", "[ln x]₁² = ln 2 − 0."),
        m(1, "14. ∫₀^π sin x dx vaut :", "14. ∫₀^π sin x dx equals:", ["2", "0", "1", "π"], 0, "[−cos x]₀^π = 1 + 1 = 2.", "[−cos x]₀^π = 1 + 1 = 2."),
        m(1, "15. ∫₀¹ 3x² dx vaut :", "15. ∫₀¹ 3x² dx equals:", ["1", "3", "1/3", "6"], 0, "[x³]₀¹ = 1.", "[x³]₀¹ = 1."),
      ]),
      B("CS.MATH.DENOMBREMENT_PROBA", "Dénombrement et probabilités", "Counting and probability", "", "", [
        m(1, "16. Le nombre d'anagrammes du mot ROSE est :", "16. The number of anagrams of the word ROSE is:", ["24", "12", "16", "4"], 0, "4 lettres distinctes : 4! = 24.", "4 distinct letters: 4! = 24."),
        m(1, "17. Le nombre de façons de choisir 2 délégués parmi 5 élèves est :", "17. The number of ways to choose 2 delegates from 5 students is:", ["10", "20", "25", "5"], 0, "C(5, 2) = 10.", "C(5, 2) = 10."),
        m(1, "18. On lance deux dés équilibrés. La probabilité que la somme vaille 7 est :", "18. Two fair dice are rolled. The probability that the sum is 7 is:", ["1/6", "7/36", "1/12", "1/36"], 0, "6 cas favorables sur 36.", "6 favourable outcomes out of 36."),
        m(1, "19. On lance deux fois une pièce équilibrée. La probabilité d'obtenir au moins un « pile » est :", "19. A fair coin is tossed twice. The probability of at least one head is:", ["3/4", "1/2", "1/4", "1"], 0, "1 − P(aucun pile) = 1 − 1/4.", "1 − P(no head) = 1 − 1/4."),
        m(1, "20. Le nombre de podiums (1er, 2e, 3e) possibles avec 5 coureurs est :", "20. The number of possible podiums (1st, 2nd, 3rd) with 5 runners is:", ["60", "10", "125", "15"], 0, "Arrangements : 5 × 4 × 3 = 60.", "Arrangements: 5 × 4 × 3 = 60."),
      ]),
    ]),
  ]),
  S("paper-ensai-logic-1", "ENSAI", "LOGIC", 60, "Concours ENSAI Ngaoundéré – Aptitude et logique (1 h), sujet type", "ENSAI Ngaoundéré entrance exam – Aptitude and logic (1 h), model paper", [
    P("Tests d'aptitude", "Aptitude tests", [
      B("CS.LOGIC.SUITES_LOGIQUES", "Suites logiques", "Logical sequences", "", "", [
        m(1, "1. 2, 6, 12, 20, 30, … Le terme suivant est :", "1. 2, 6, 12, 20, 30, … The next term is:", ["42", "40", "36", "44"], 0, "n(n + 1) : 6 × 7 = 42 (écarts 4, 6, 8, 10, 12).", "n(n + 1): 6 × 7 = 42 (gaps 4, 6, 8, 10, 12)."),
        m(1, "2. 1, 1, 2, 3, 5, 8, … Le terme suivant est :", "2. 1, 1, 2, 3, 5, 8, … The next term is:", ["13", "11", "12", "16"], 0, "Chaque terme est la somme des deux précédents : 5 + 8.", "Each term is the sum of the two before: 5 + 8."),
        m(1, "3. 3, 9, 27, 81, … Le terme suivant est :", "3. 3, 9, 27, 81, … The next term is:", ["243", "162", "108", "324"], 0, "On multiplie par 3.", "Multiply by 3."),
        m(1, "4. A, C, F, J, … La lettre suivante est :", "4. A, C, F, J, … The next letter is:", ["O", "N", "M", "P"], 0, "Rangs 1, 3, 6, 10 (écarts 2, 3, 4) ; l'écart suivant est 5 : rang 15 = O.", "Positions 1, 3, 6, 10 (gaps 2, 3, 4); the next gap is 5: position 15 = O."),
        m(1, "5. 100, 95, 85, 70, … Le terme suivant est :", "5. 100, 95, 85, 70, … The next term is:", ["50", "55", "45", "60"], 0, "On retire 5, 10, 15 puis 20.", "Subtract 5, 10, 15, then 20."),
        m(1, "6. 2, 3, 5, 7, 11, … Le terme suivant est :", "6. 2, 3, 5, 7, 11, … The next term is:", ["13", "12", "15", "17"], 0, "Suite des nombres premiers.", "The prime numbers."),
      ]),
      B("CS.LOGIC.PROPOSITIONS", "Logique des propositions", "Propositional logic", "", "", [
        m(1, "7. La négation de « Tous les étudiants sont présents » est :", "7. The negation of \"All the students are present\" is:", [w("Au moins un étudiant est absent", "At least one student is absent"), w("Tous les étudiants sont absents", "All the students are absent"), w("Aucun étudiant n'est présent", "No student is present"), w("Certains étudiants sont présents", "Some students are present")], 0, "Non(pour tout x, P) = il existe x tel que non P.", "Not(for all x, P) = there is an x with not P."),
        m(1, "8. « Si P alors Q » est équivalent à :", "8. \"If P then Q\" is equivalent to:", [w("Si non Q alors non P", "If not Q then not P"), w("Si Q alors P", "If Q then P"), w("Si non P alors non Q", "If not P then not Q"), w("P et Q", "P and Q")], 0, "C'est la contraposée.", "This is the contrapositive."),
        m(1, "9. La négation de « Il pleut et il fait froid » est :", "9. The negation of \"It is raining and it is cold\" is:", [w("Il ne pleut pas ou il ne fait pas froid", "It is not raining or it is not cold"), w("Il ne pleut pas et il ne fait pas froid", "It is not raining and it is not cold"), w("Il pleut ou il fait froid", "It is raining or it is cold"), w("Il fait chaud", "It is hot")], 0, "Loi de De Morgan : non(P et Q) = non P ou non Q.", "De Morgan's law: not(P and Q) = not P or not Q."),
        m(1, "10. « Tous les ingénieurs savent calculer. Paul est ingénieur. » On peut conclure :", "10. \"All engineers can calculate. Paul is an engineer.\" We can conclude:", [w("Paul sait calculer", "Paul can calculate"), w("Tous ceux qui calculent sont ingénieurs", "Everyone who calculates is an engineer"), w("Paul ne sait pas calculer", "Paul cannot calculate"), w("Rien", "Nothing")], 0, "Syllogisme valide.", "Valid syllogism."),
        m(1, "11. « Certains A sont B ; tous les B sont C. » On peut conclure :", "11. \"Some A are B; all B are C.\" We can conclude:", [w("Certains A sont C", "Some A are C"), w("Tous les A sont C", "All A are C"), w("Aucun A n'est C", "No A is C"), w("Tous les C sont A", "All C are A")], 0, "Les A qui sont B sont aussi C.", "The A that are B are also C."),
      ]),
      B("CS.LOGIC.PSYCHOTECHNIQUE", "Raisonnement pratique", "Practical reasoning", "", "", [
        m(1, "12. Trouve l'intrus : chien, chat, vache, aigle.", "12. Find the odd one out: dog, cat, cow, eagle.", [w("aigle", "eagle"), w("chien", "dog"), w("chat", "cat"), w("vache", "cow")], 0, "L'aigle est un oiseau ; les autres sont des mammifères.", "The eagle is a bird; the others are mammals."),
        m(1, "13. À 3 h 00, l'angle entre les aiguilles d'une horloge mesure :", "13. At 3:00, the angle between a clock's hands is:", ["90°", "45°", "180°", "120°"], 0, "3 intervalles de 30°.", "3 gaps of 30°."),
        m(1, "14. 3 ouvriers construisent un mur en 6 jours. Au même rythme, 6 ouvriers le construisent en :", "14. 3 workers build a wall in 6 days. At the same rate, 6 workers build it in:", [w("3 jours", "3 days"), w("12 jours", "12 days"), w("6 jours", "6 days"), w("2 jours", "2 days")], 0, "Proportionnalité inverse : 3 × 6 = 6 × 3.", "Inverse proportion: 3 × 6 = 6 × 3."),
        m(1, "15. Si CHAT se code DIBU, alors LION se code :", "15. If CHAT is coded DIBU, then LION is coded:", ["MJPO", "KHNM", "MJOP", "LJPO"], 0, "Chaque lettre est remplacée par la suivante dans l'alphabet.", "Each letter is replaced by the next one in the alphabet."),
        m(1, "16. Un père a 3 fois l'âge de son fils. Dans 10 ans, il aura 2 fois son âge. Quel est l'âge actuel du père ?", "16. A father is 3 times his son's age. In 10 years he will be twice his age. How old is the father now?", [w("30 ans", "30"), w("40 ans", "40"), w("36 ans", "36"), w("45 ans", "45")], 0, "3x + 10 = 2(x + 10) donne x = 10, donc le père a 30 ans.", "3x + 10 = 2(x + 10) gives x = 10, so the father is 30."),
      ]),
    ]),
    P("Problèmes", "Problems", [
      B("CG.LOGIC.PROBLEMES", "Problèmes chiffrés", "Number problems", "", "", [
        m(1, "17. Un article coûte 12 000 FCFA après une remise de 20 %. Son prix initial était :", "17. An item costs 12,000 CFA francs after a 20% discount. Its original price was:", [w("15 000 FCFA", "15,000 CFA francs"), w("14 400 FCFA", "14,400 CFA francs"), w("16 000 FCFA", "16,000 CFA francs"), w("9 600 FCFA", "9,600 CFA francs")], 0, "Prix initial × 0,8 = 12 000, donc 15 000.", "Original price × 0.8 = 12,000, so 15,000."),
        m(1, "18. Un car roule à 60 km/h pendant 2 h 30 min. Il parcourt :", "18. A bus travels at 60 km/h for 2 h 30 min. It covers:", ["150 km", "120 km", "180 km", "135 km"], 0, "60 × 2,5 = 150 km.", "60 × 2.5 = 150 km."),
        m(1, "19. La moyenne de 4 notes est 12. Avec une 5e note, elle passe à 13. La 5e note est :", "19. The mean of 4 marks is 12. With a 5th mark it becomes 13. The 5th mark is:", ["17", "13", "15", "14"], 0, "5 × 13 − 4 × 12 = 65 − 48 = 17.", "5 × 13 − 4 × 12 = 65 − 48 = 17."),
        m(1, "20. Dans une classe de 40 élèves, 25 font du football, 18 du basket et 8 les deux. Combien ne font aucun des deux ?", "20. In a class of 40, 25 play football, 18 basketball and 8 both. How many play neither?", ["5", "3", "13", "0"], 0, "Au moins un sport : 25 + 18 − 8 = 35 ; 40 − 35 = 5.", "At least one sport: 25 + 18 − 8 = 35; 40 − 35 = 5."),
      ]),
    ]),
  ]),
];

// ─── IIA ────────────────────────────────────────────────────────────────────────────────────────────────────
const IIA: PaperSeed[] = [
  S("paper-iia-cg-1", "IIA", "CG", 180, "Concours IIA – Culture générale et français (3 h), sujet type", "IIA entrance exam – General knowledge and French (3 h), model paper", [
    P("Partie I – Langue française", "Part I – French language", [
      B("CG.FR.GRAMMAIRE", "Grammaire et orthographe", "Grammar and spelling", "", "", [
        m(1, "1. Complète : « Les lettres que j'ai … hier sont parties. »", "1. Complete: \"Les lettres que j'ai … hier sont parties.\"", ["écrites", "écrit", "écrits", "écrite"], 0,
          "Avec avoir, le participe passé s'accorde avec le COD placé avant : « que » reprend « les lettres » (féminin pluriel).", "With avoir, the past participle agrees with a direct object placed before it: \"que\" stands for \"les lettres\" (feminine plural)."),
        m(1, "2. Complète : « … tu fasses, fais-le bien. »", "2. Complete: \"… tu fasses, fais-le bien.\"", ["Quoi que", "Quoique", "Quoiqu'", "Quelque"], 0,
          "« Quoi que » (en deux mots) signifie « quelle que soit la chose que » ; « quoique » signifie « bien que ».", "\"Quoi que\" (two words) means \"whatever\"; \"quoique\" means \"although\"."),
        m(1, "3. Complète : « Il faut que tu … à l'heure. »", "3. Complete: \"Il faut que tu … à l'heure.\"", ["sois", "es", "seras", "soit"], 0,
          "« Il faut que » exige le subjonctif : que tu sois.", "\"Il faut que\" takes the subjunctive: que tu sois."),
        m(1, "4. Le pluriel de « un chef-d'œuvre » est :", "4. The plural of \"un chef-d'œuvre\" is:", ["des chefs-d'œuvre", "des chef-d'œuvres", "des chefs-d'œuvres", "des chef-d'œuvre"], 0,
          "Seul le premier nom prend la marque du pluriel : des chefs-d'œuvre.", "Only the first noun takes the plural: des chefs-d'œuvre."),
      ]),
      B("CG.FR.VOCABULAIRE", "Vocabulaire", "Vocabulary", "", "", [
        m(1, "5. Un synonyme de « pérenne » est :", "5. A synonym of \"pérenne\" is:", [w("durable", "lasting"), w("passager", "fleeting"), w("annuel", "yearly"), w("fragile", "fragile")], 0,
          "Pérenne : qui dure longtemps.", "Pérenne: lasting a long time."),
        m(1, "6. Le contraire de « prolixe » est :", "6. The opposite of \"prolixe\" is:", [w("concis", "concise"), w("bavard", "talkative"), w("long", "long"), w("confus", "confused")], 0,
          "Prolixe : trop long, diffus ; le contraire est concis.", "Prolixe: wordy; the opposite is concise."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« Le numérique transforme-t-il le travail en Afrique ? » Vous répondrez de façon argumentée, exemples à l'appui.",
          "\"Is digital technology transforming work in Africa?\" Give a reasoned answer with examples.",
          diss(4, 4, 4, 2),
          ["Introduction : définir le numérique (ordinateurs, internet, téléphonie mobile, logiciels), poser le problème, annoncer le plan.", "I. Des transformations réelles : paiement mobile, commerce en ligne, télétravail, nouveaux métiers (développeurs, techniciens réseau), services publics en ligne.", "II. Des limites : fracture numérique (électricité, couverture, coût), manque de compétences, emplois précaires, cybercriminalité.", "Conclusion : transformation en cours mais inégale ; rôle de la formation (écoles d'informatique)."],
          ["Introduction: define digital technology (computers, internet, mobile phones, software), state the problem, announce the plan.", "I. Real changes: mobile money, online trade, remote work, new jobs (developers, network technicians), online public services.", "II. Limits: digital divide (power, coverage, cost), skills gap, insecure jobs, cybercrime.", "Conclusion: change under way but uneven; role of training (computing schools)."]),
      ]),
    ]),
  ]),
  S("paper-iia-math-1", "IIA", "MATH", 180, "Concours IIA – Mathématiques et statistique (3 h), sujet type", "IIA entrance exam – Mathematics and statistics (3 h), model paper", [
    P("Partie I – Mathématiques financières et algèbre", "Part I – Financial mathematics and algebra", [
      B("CG.MATH.FIN_COMPOSE", "Exercice 1 – Placement et emprunt", "Exercise 1 – Investment and loan", "", "", [
        n(3, 1, "1. 500 000 FCFA sont placés 2 ans à intérêts composés au taux annuel de 8 %. Calcule la valeur acquise, en FCFA.", "1. 500,000 CFA francs are invested for 2 years at 8% a year compound interest. Compute the final value, in CFA francs.", 583200,
          ["C₂ = 500 000 × 1,08².", "1,08² = 1,1664, d'où 583 200 FCFA."], ["C₂ = 500,000 × 1.08².", "1.08² = 1.1664, hence 583,200 CFA francs."]),
        n(3, 3, "2. Un emprunt de 1 000 000 FCFA est remboursé par 2 annuités constantes au taux de 10 %. Calcule l'annuité, en FCFA (arrondi à l'unité).", "2. A loan of 1,000,000 CFA francs is repaid in 2 equal annual payments at 10%. Compute the payment, in CFA francs (to the nearest unit).", 576190,
          ["a = C × i / (1 − (1 + i)⁻ⁿ) = 100 000 / (1 − 1/1,21).", "100 000 / 0,173554 ≈ 576 190 FCFA."], ["a = C × i / (1 − (1 + i)⁻ⁿ) = 100,000 / (1 − 1/1.21).", "100,000 / 0.173554 ≈ 576,190 CFA francs."], 1),
      ]),
      B("CG.MATH.MATRICES", "Exercice 2 – Matrices et système", "Exercise 2 – Matrices and system",
        "Soit M = [[1, 2], [3, 4]] et le système x + 2y = 5 ; 3x + 4y = 11.", "Let M = [[1, 2], [3, 4]] and the system x + 2y = 5; 3x + 4y = 11.",
        [
          n(1, 1, "1. Calcule det M.", "1. Compute det M.", -2,
            ["det M = 1 × 4 − 2 × 3 = −2."], ["det M = 1 × 4 − 2 × 3 = −2."]),
          n(2, 2, "2. Calcule la trace de M² (somme des coefficients diagonaux).", "2. Compute the trace of M² (sum of the diagonal entries).", 29,
            ["M² = [[7, 10], [15, 22]].", "7 + 22 = 29."], ["M² = [[7, 10], [15, 22]].", "7 + 22 = 29."]),
          n(1.5, 2, "3. Résous le système. Donne x.", "3. Solve the system. Give x.", 1,
            ["L2 − 2L1 : x = 11 − 10 = 1."], ["R2 − 2R1: x = 11 − 10 = 1."]),
          n(1.5, 1, "4. Donne y.", "4. Give y.", 2,
            ["x = 1, donc 2y = 5 − 1 = 4 et y = 2."], ["x = 1, so 2y = 5 − 1 = 4 and y = 2."]),
        ]),
    ]),
    P("Partie II – Statistique", "Part II – Statistics", [
      B("CG.MATH.STATS", "Exercice 3 – Série de notes", "Exercise 3 – A set of marks",
        "Voici les notes sur 20 de 10 candidats : 8, 10, 12, 12, 14, 9, 11, 13, 15, 6.",
        "Here are the marks out of 20 of 10 candidates: 8, 10, 12, 12, 14, 9, 11, 13, 15, 6.",
        [
          n(2, 1, "1. Calcule la moyenne.", "1. Compute the mean.", 11,
            ["Somme = 110 ; 110/10 = 11."], ["Sum = 110; 110/10 = 11."]),
          n(2, 2, "2. Calcule la médiane.", "2. Compute the median.", 11.5,
            ["Série rangée : 6, 8, 9, 10, 11, 12, 12, 13, 14, 15.", "Médiane = (11 + 12)/2 = 11,5."], ["Sorted: 6, 8, 9, 10, 11, 12, 12, 13, 14, 15.", "Median = (11 + 12)/2 = 11.5."]),
          n(1, 1, "3. Calcule l'étendue.", "3. Compute the range.", 9,
            ["15 − 6 = 9."], ["15 − 6 = 9."]),
          n(2, 2, "4. Calcule la variance.", "4. Compute the variance.", 7,
            ["Carrés des écarts à 11 : 9, 1, 1, 1, 9, 4, 0, 4, 16, 25 (somme 70).", "V = 70/10 = 7."], ["Squared deviations from 11: 9, 1, 1, 1, 9, 4, 0, 4, 16, 25 (sum 70).", "V = 70/10 = 7."]),
          m(1, "5. Le mode de la série est :", "5. The mode of the series is:", ["12", "11", "15", "6"], 0,
            "12 apparaît deux fois, les autres notes une seule fois.", "12 appears twice, every other mark once."),
        ]),
    ]),
  ]),
];

// ─── INJS ───────────────────────────────────────────────────────────────────────────────────────────────────
const INJS: PaperSeed[] = [
  S("paper-injs-cg-1", "INJS", "CG", 240, "Concours INJS – Culture générale (4 h), sujet type", "INJS entrance exam – General knowledge (4 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("CG.CG.CULTURE_SPORT", "Sport camerounais", "Cameroonian sport", "", "", [
        m(1, "1. Combien de Coupes d'Afrique des nations les Lions indomptables ont-ils remportées ?", "1. How many Africa Cups of Nations have the Indomitable Lions won?", ["5", "3", "4", "7"], 0,
          "1984, 1988, 2000, 2002 et 2017.", "1984, 1988, 2000, 2002 and 2017."),
        m(1, "2. L'équipe olympique de football du Cameroun a remporté la médaille d'or aux Jeux de :", "2. Cameroon's Olympic football team won gold at the Games of:", ["Sydney 2000", "Atlanta 1996", "Athènes 2004", "Pékin 2008"], 0,
          "Victoire en finale contre l'Espagne en 2000.", "They beat Spain in the 2000 final."),
        m(1, "3. Françoise Mbango Etone a été deux fois championne olympique :", "3. Françoise Mbango Etone was twice Olympic champion in:", [w("du triple saut", "the triple jump"), w("du 100 m", "the 100 m"), w("de boxe", "boxing"), w("de lutte", "wrestling")], 0,
          "Au triple saut, à Athènes (2004) et à Pékin (2008).", "In the triple jump, in Athens (2004) and Beijing (2008)."),
        m(1, "4. À la Coupe du monde 1990 en Italie, le Cameroun a atteint :", "4. At the 1990 World Cup in Italy, Cameroon reached:", [w("les quarts de finale", "the quarter-finals"), w("la finale", "the final"), w("les demi-finales", "the semi-finals"), w("les huitièmes de finale seulement", "only the round of 16")], 0,
          "Premier pays africain en quart de finale, battu par l'Angleterre.", "First African side in a quarter-final, beaten by England."),
      ]),
      B("CG.CG.ONU", "Olympisme", "The Olympic movement", "", "", [
        m(1, "5. Le Comité international olympique siège à :", "5. The International Olympic Committee is based in:", ["Lausanne", "Paris", "Athènes", "Genève"], 0,
          "Le CIO est installé à Lausanne (Suisse) depuis 1915.", "The IOC has been in Lausanne (Switzerland) since 1915."),
        m(1, "6. Le drapeau olympique compte :", "6. The Olympic flag has:", [w("5 anneaux entrelacés", "5 interlocking rings"), w("6 anneaux", "6 rings"), w("4 étoiles", "4 stars"), w("7 anneaux", "7 rings")], 0,
          "Les 5 anneaux représentent l'union des continents.", "The 5 rings stand for the union of the continents."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« Le sport peut-il être un facteur d'unité nationale ? » Discutez à partir d'exemples camerounais.",
          "\"Can sport bring a nation together?\" Discuss with Cameroonian examples.",
          diss(4, 4, 4, 2),
          ["Introduction : définir le sport et l'unité nationale, poser le problème, annoncer le plan.", "I. Un facteur d'unité : ferveur autour des Lions indomptables, brassage des régions et des langues, fierté nationale, valeurs de discipline et de solidarité.", "II. Des limites : violences de supporters, régionalisme dans les clubs, unité passagère, sport confisqué par l'argent.", "Conclusion : le sport rassemble s'il est encadré par l'éducation physique et l'éthique ; rôle des cadres formés à l'INJS."],
          ["Introduction: define sport and national unity, state the problem, announce the plan.", "I. A uniting force: enthusiasm for the Indomitable Lions, mixing of regions and languages, national pride, values of discipline and solidarity.", "II. Limits: fan violence, regionalism in clubs, short-lived unity, sport hijacked by money.", "Conclusion: sport unites when guided by physical education and ethics; role of staff trained at INJS."]),
      ]),
    ]),
  ]),
  S("paper-injs-geo-1", "INJS", "GEO", 180, "Concours INJS – Économie et géographie (3 h), sujet type", "INJS entrance exam – Economics and geography (3 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("FH.GEO.CAM_ECONOMIE", "Économie du Cameroun", "Cameroon's economy", "", "", [
        m(1, "1. Le port en eau profonde du Cameroun se trouve à :", "1. Cameroon's deep-water port is at:", ["Kribi", "Douala", "Limbé", "Garoua"], 0,
          "Le port autonome de Kribi, dans la région du Sud, est entré en service en 2018.", "The Kribi port, in the South region, opened in 2018."),
        m(1, "2. Le barrage de Lom Pangar est situé dans la région :", "2. The Lom Pangar dam is in the region of:", [w("de l'Est", "the East"), w("du Littoral", "the Littoral"), w("du Nord", "the North"), w("de l'Ouest", "the West")], 0,
          "Il régule le débit de la Sanaga à partir du Lom, dans l'Est.", "It regulates the Sanaga's flow from the Lom river, in the East."),
        m(1, "3. La principale culture de rente du Sud forestier camerounais est :", "3. The main cash crop of Cameroon's southern forest zone is:", [w("le cacao", "cocoa"), w("le coton", "cotton"), w("l'arachide", "groundnuts"), w("le mil", "millet")], 0,
          "Le cacao est cultivé dans le Centre, le Sud, l'Est et le Sud-Ouest.", "Cocoa is grown in the Centre, South, East and South-West."),
        m(1, "4. Au Cameroun, le coton est surtout cultivé :", "4. In Cameroon, cotton is mainly grown:", [w("dans le Nord et l'Extrême-Nord", "in the North and Far North"), w("sur le littoral", "on the coast"), w("dans la forêt du Sud", "in the southern forest"), w("dans le Sud-Ouest", "in the South-West")], 0,
          "La SODECOTON encadre la culture du coton dans la partie septentrionale.", "SODECOTON runs cotton growing in the northern part of the country."),
      ]),
      B("FH.GEO.CEMAC", "Afrique centrale", "Central Africa", "", "", [
        m(1, "5. Le lac Tchad est partagé par :", "5. Lake Chad is shared by:", [w("le Cameroun, le Tchad, le Niger et le Nigeria", "Cameroon, Chad, Niger and Nigeria"), w("le Cameroun et le Gabon", "Cameroon and Gabon"), w("le Tchad et la Centrafrique seulement", "Chad and the CAR only"), w("le Cameroun, le Congo et le Gabon", "Cameroon, Congo and Gabon")], 0,
          "Quatre États riverains, membres de la Commission du bassin du lac Tchad.", "Four bordering states, members of the Lake Chad Basin Commission."),
        m(1, "6. La CEMAC compte :", "6. CEMAC has:", [w("6 États membres", "6 member states"), w("11 États membres", "11 member states"), w("15 États membres", "15 member states"), w("4 États membres", "4 member states")], 0,
          "Cameroun, Centrafrique, Congo, Gabon, Guinée équatoriale et Tchad.", "Cameroon, the CAR, Congo, Gabon, Equatorial Guinea and Chad."),
      ]),
    ]),
    P("Partie II – Composition", "Part II – Essay", [
      B("FH.GEO.CAM_ECONOMIE", "Sujet", "Question", "", "", [
        es(3, "« Atouts et contraintes de l'agriculture camerounaise. » Traitez ce sujet sous forme de composition organisée.",
          "\"Strengths and constraints of Cameroonian agriculture.\" Write an organised essay on this topic.",
          diss(4, 4, 4, 2),
          ["Introduction : place de l'agriculture dans l'emploi et l'économie, poser le problème, annoncer le plan.", "I. Des atouts : diversité des climats (équatorial au sud, tropical au nord), sols volcaniques de l'Ouest, cultures vivrières et de rente (cacao, café, coton, banane), marché de la sous-région.", "II. Des contraintes : outils rudimentaires, accès au crédit et aux intrants, routes rurales, pertes après récolte, aléas climatiques, insécurité dans certaines régions.", "Conclusion : moderniser (mécanisation, transformation locale) pour l'autosuffisance alimentaire."],
          ["Introduction: agriculture's place in jobs and the economy, state the problem, announce the plan.", "I. Strengths: varied climates (equatorial in the south, tropical in the north), volcanic soils in the West, food and cash crops (cocoa, coffee, cotton, bananas), the sub-regional market.", "II. Constraints: basic tools, access to credit and inputs, rural roads, post-harvest losses, climate hazards, insecurity in some regions.", "Conclusion: modernise (mechanisation, local processing) for food self-sufficiency."]),
      ]),
    ]),
  ]),
  S("paper-injs-fr-1", "INJS", "FR", 240, "Concours INJS – Synthèse de documents (4 h), sujet type", "INJS entrance exam – Document synthesis (4 h), model paper", [
    P("Partie I – Lecture du dossier", "Part I – Reading the file", [
      B("CG.FR.SYNTHESE", "Questions sur les documents", "Questions on the documents",
        "Dossier (documents rédigés pour l'épreuve). Document 1 – Un professeur d'EPS : « L'éducation physique apprend aux élèves à respecter une règle, un adversaire et un arbitre ; ce sont des leçons de vie. » Document 2 – Un chef d'établissement : « Nos terrains sont rares et mal équipés ; dans les classes de quatre-vingts élèves, le cours d'EPS devient difficile à organiser. » Document 3 – Une pédiatre : « Une activité physique régulière réduit le surpoids et améliore la concentration des enfants en classe. »",
        "File (documents written for this paper). Document 1 – A PE teacher: \"Physical education teaches pupils to respect a rule, an opponent and a referee; these are lessons for life.\" Document 2 – A head teacher: \"Our pitches are few and poorly equipped; in classes of eighty pupils, the PE lesson becomes hard to organise.\" Document 3 – A paediatrician: \"Regular physical activity reduces excess weight and improves children's concentration in class.\"",
        [
          m(1, "1. Le thème commun aux trois documents est :", "1. The theme common to the three documents is:", [w("l'éducation physique à l'école", "physical education at school"), w("le football professionnel", "professional football"), w("la santé des adultes", "adult health"), w("les Jeux olympiques", "the Olympic Games")], 0,
            "Les trois auteurs parlent de l'EPS et du sport des élèves.", "All three writers deal with PE and pupils' sport."),
          m(1, "2. Le document 1 insiste sur :", "2. Document 1 stresses:", [w("les valeurs éducatives de l'EPS", "the educational values of PE"), w("le manque de terrains", "the lack of pitches"), w("les bienfaits médicaux", "the medical benefits"), w("le coût du matériel", "the cost of equipment")], 0,
            "Respect de la règle, de l'adversaire et de l'arbitre : ce sont des valeurs.", "Respect for rules, opponents and referees: these are values."),
          m(1, "3. Le document 2 met en avant :", "3. Document 2 highlights:", [w("des difficultés matérielles", "practical difficulties"), w("des résultats sportifs", "sporting results"), w("des bienfaits pour la santé", "health benefits"), w("des règles d'arbitrage", "refereeing rules")], 0,
            "Terrains rares, mal équipés, classes surchargées.", "Few, poorly equipped pitches and overcrowded classes."),
          m(1, "4. Quels documents se rejoignent sur les bienfaits de l'EPS ?", "4. Which documents agree on the benefits of PE?", [w("les documents 1 et 3", "documents 1 and 3"), w("les documents 1 et 2", "documents 1 and 2"), w("les documents 2 et 3", "documents 2 and 3"), w("aucun", "none")], 0,
            "Le doc. 1 (valeurs) et le doc. 3 (santé, concentration) soulignent des bienfaits ; le doc. 2 parle des obstacles.", "Doc. 1 (values) and doc. 3 (health, concentration) stress benefits; doc. 2 deals with obstacles."),
        ]),
    ]),
    P("Partie II – Synthèse", "Part II – Synthesis", [
      B("CG.FR.SYNTHESE", "Synthèse", "Synthesis", "", "", [
        es(3, "Rédigez une synthèse objective et ordonnée des trois documents, en 200 mots environ, sans donner votre avis. Donnez-lui un titre.",
          "Write an objective, well-ordered synthesis of the three documents, in about 200 words, without giving your own view. Give it a title.",
          synth(5, 5, 4, 2),
          ["Titre possible : « L'éducation physique à l'école : des bienfaits reconnus, des moyens insuffisants ».", "I. Des bienfaits éducatifs et sanitaires : valeurs (doc. 1), santé et concentration (doc. 3).", "II. Des obstacles matériels : terrains rares, effectifs pléthoriques (doc. 2), qui limitent ces bienfaits.", "Conclusion fidèle aux documents, sans opinion personnelle."],
          ["Possible title: \"PE at school: recognised benefits, insufficient means\".", "I. Educational and health benefits: values (doc. 1), health and concentration (doc. 3).", "II. Practical obstacles: few pitches, overcrowded classes (doc. 2), which limit these benefits.", "Conclusion faithful to the documents, no personal opinion."]),
      ]),
    ]),
  ]),
];

// ─── Police ─────────────────────────────────────────────────────────────────────────────────────────────────
const POLICE: PaperSeed[] = [
  S("paper-police-cg-1", "POLICE", "CG", 120, "Concours de la Police (DGSN) – Culture générale, QCM (2 h), sujet type", "Police (DGSN) entrance exam – General knowledge, multiple choice (2 h), model paper", [
    P("Partie I – Institutions et symboles", "Part I – Institutions and symbols", [
      B("CG.CG.INSTITUTIONS", "Institutions", "Institutions", "", "", [
        m(1, "1. Le chef des forces armées camerounaises est :", "1. The head of Cameroon's armed forces is:", [w("le président de la République", "the President of the Republic"), w("le ministre de la Défense", "the Minister of Defence"), w("le Premier ministre", "the Prime Minister"), w("le président du Sénat", "the President of the Senate")], 0, "Article 8 de la Constitution.", "Article 8 of the Constitution."),
        m(1, "2. Le sigle DGSN signifie :", "2. The acronym DGSN stands for:", [w("Délégation générale à la sûreté nationale", "General Delegation for National Security"), w("Direction générale des services nationaux", "General Directorate of National Services"), w("Défense générale de la souveraineté nationale", "General Defence of National Sovereignty"), w("Délégation du gouvernement pour la sécurité nationale", "Government Delegation for National Security")], 0, "La DGSN dirige la police nationale.", "The DGSN runs the national police."),
        m(1, "3. Le Sénat camerounais compte :", "3. Cameroon's Senate has:", [w("100 sénateurs", "100 senators"), w("180 sénateurs", "180 senators"), w("70 sénateurs", "70 senators"), w("58 sénateurs", "58 senators")], 0, "70 élus et 30 nommés.", "70 elected and 30 appointed."),
        m(1, "4. La capitale politique du Cameroun est :", "4. Cameroon's political capital is:", ["Yaoundé", "Douala", "Buea", "Garoua"], 0, "Yaoundé est le siège des institutions.", "Yaoundé is the seat of the institutions."),
        m(1, "5. Le nombre de départements du Cameroun est :", "5. Cameroon's number of divisions is:", ["58", "10", "360", "45"], 0, "10 régions, 58 départements.", "10 regions, 58 divisions."),
      ]),
      B("CG.ECM.SYMBOLES", "Symboles de l'État", "State symbols", "", "", [
        m(1, "6. La devise du Cameroun est :", "6. Cameroon's motto is:", [w("Paix – Travail – Patrie", "Peace – Work – Fatherland"), w("Unité – Travail – Progrès", "Unity – Work – Progress"), w("Liberté – Égalité – Fraternité", "Liberty – Equality – Fraternity"), w("Travail – Justice – Solidarité", "Work – Justice – Solidarity")], 0, "Article 1er de la Constitution.", "Article 1 of the Constitution."),
        m(1, "7. La fête nationale du Cameroun est célébrée le :", "7. Cameroon's National Day is on:", ["20 mai", "1er janvier", "1er octobre", "11 février"], 0, "Elle commémore le référendum du 20 mai 1972 instituant l'État unitaire.", "It marks the referendum of 20 May 1972 that created the unitary state."),
        m(1, "8. Les couleurs du drapeau camerounais, de gauche à droite, sont :", "8. The colours of Cameroon's flag, from left to right, are:", [w("vert, rouge, jaune, avec une étoile jaune au centre", "green, red, yellow, with a yellow star in the centre"), w("rouge, vert, jaune", "red, green, yellow"), w("vert, jaune, rouge, sans étoile", "green, yellow, red, no star"), w("jaune, rouge, vert", "yellow, red, green")], 0, "Trois bandes verticales vert-rouge-jaune, étoile d'or sur la bande rouge.", "Three vertical bands green-red-yellow, a gold star on the red band."),
        m(1, "9. L'hymne national commence par :", "9. The national anthem begins with:", [w("« Ô Cameroun, berceau de nos ancêtres »", "\"O Cameroon, cradle of our forefathers\""), w("« Debout, fils de la patrie »", "\"Arise, sons of the fatherland\""), w("« Terre de nos aïeux »", "\"Land of our ancestors\""), w("« Allons enfants »", "\"Arise, children\"")], 0, "Le texte français commence par « Ô Cameroun, berceau de nos ancêtres ».", "The French text opens with « Ô Cameroun, berceau de nos ancêtres »."),
        m(1, "10. Les langues officielles du Cameroun sont :", "10. Cameroon's official languages are:", [w("le français et l'anglais", "French and English"), w("le français et le pidgin", "French and Pidgin"), w("l'anglais et l'ewondo", "English and Ewondo"), w("le français seul", "French only")], 0, "Article 1er, alinéa 3, de la Constitution.", "Article 1(3) of the Constitution."),
      ]),
    ]),
    P("Partie II – Géographie et fléaux sociaux", "Part II – Geography and social ills", [
      B("CG.CG.GEO_CMR", "Géographie du Cameroun", "Cameroon's geography", "", "", [
        m(1, "11. Le point culminant du Cameroun est :", "11. Cameroon's highest point is:", [w("le mont Cameroun", "Mount Cameroon"), w("le mont Manengouba", "Mount Manengouba"), w("le mont Oku", "Mount Oku"), w("le massif de l'Adamaoua", "the Adamawa plateau")], 0, "Volcan actif situé près de Buea, à environ 4 000 m.", "An active volcano near Buea, about 4,000 m high."),
        m(1, "12. Le Cameroun partage ses frontières avec :", "12. Cameroon shares borders with:", [w("6 pays", "6 countries"), w("4 pays", "4 countries"), w("8 pays", "8 countries"), w("5 pays", "5 countries")], 0, "Nigeria, Tchad, Centrafrique, Congo, Gabon et Guinée équatoriale.", "Nigeria, Chad, the CAR, Congo, Gabon and Equatorial Guinea."),
        m(1, "13. Le chef-lieu de la région de l'Ouest est :", "13. The capital of the West region is:", ["Bafoussam", "Bamenda", "Dschang", "Foumban"], 0, "Bamenda est le chef-lieu du Nord-Ouest.", "Bamenda is the capital of the North-West."),
        m(1, "14. Le lac Tchad borde la région :", "14. Lake Chad borders the region of:", [w("de l'Extrême-Nord", "the Far North"), w("du Nord", "the North"), w("de l'Adamaoua", "Adamawa"), w("de l'Est", "the East")], 0, "L'Extrême-Nord touche le lac Tchad.", "The Far North touches Lake Chad."),
        m(1, "15. La superficie du Cameroun est d'environ :", "15. Cameroon's area is about:", [w("475 000 km²", "475,000 km²"), w("150 000 km²", "150,000 km²"), w("1 000 000 km²", "1,000,000 km²"), w("250 000 km²", "250,000 km²")], 0, "Environ 475 000 km².", "About 475,000 km²."),
      ]),
      B("CG.ECM.FLEAUX", "Fléaux sociaux", "Social ills", "", "", [
        m(1, "16. La CONAC est :", "16. CONAC is:", [w("la Commission nationale anti-corruption", "the National Anti-Corruption Commission"), w("un conseil de l'Ordre des avocats", "a bar council"), w("une compagnie aérienne", "an airline"), w("un syndicat", "a trade union")], 0, "Créée en 2006 pour lutter contre la corruption.", "Set up in 2006 to fight corruption."),
        m(1, "17. La Journée mondiale de lutte contre le sida a lieu le :", "17. World AIDS Day is held on:", ["1er décembre", "7 avril", "31 mai", "26 juin"], 0, "Le 1er décembre de chaque année.", "On 1 December each year."),
        m(1, "18. Le VIH se transmet notamment par :", "18. HIV is transmitted, among other ways, through:", [w("les rapports sexuels non protégés", "unprotected sex"), w("une poignée de main", "a handshake"), w("la piqûre de moustique", "mosquito bites"), w("le partage d'un repas", "sharing a meal")], 0, "Voies sexuelle, sanguine et de la mère à l'enfant.", "Sexual, blood and mother-to-child routes."),
        m(1, "19. La Journée internationale contre la corruption a lieu le :", "19. International Anti-Corruption Day is held on:", ["9 décembre", "10 décembre", "1er mai", "8 mars"], 0, "Le 9 décembre, date de la convention de Mérida (2003).", "On 9 December, date of the Mérida convention (2003)."),
        m(1, "20. Le fait de solliciter un avantage pour accomplir un acte de sa fonction s'appelle :", "20. Asking for a benefit in return for carrying out one's official duty is called:", [w("la corruption", "corruption"), w("le vol", "theft"), w("l'escroquerie", "fraud"), w("le faux", "forgery")], 0, "C'est la corruption passive de l'agent public.", "This is passive corruption by a public official."),
      ]),
    ]),
  ]),
  S("paper-police-fr-1", "POLICE", "FR", 180, "Concours de la Police (DGSN) – Composition française (3 h), sujet type", "Police (DGSN) entrance exam – French composition (3 h), model paper", [
    P("Partie I – Langue", "Part I – Language", [
      B("CG.FR.GRAMMAIRE", "Grammaire et conjugaison", "Grammar and conjugation", "", "", [
        m(1, "1. Complète : « Bien qu'il … malade, il est venu. »", "1. Complete: \"Bien qu'il … malade, il est venu.\"", ["soit", "est", "était", "sera"], 0, "« Bien que » exige le subjonctif.", "\"Bien que\" takes the subjunctive."),
        m(1, "2. Le passé simple de « venir » à la 3e personne du pluriel est :", "2. The passé simple of \"venir\" in the 3rd person plural is:", ["ils vinrent", "ils venèrent", "ils vinent", "ils venurent"], 0, "Je vins, tu vins, il vint, nous vînmes, vous vîntes, ils vinrent.", "Je vins, tu vins, il vint, nous vînmes, vous vîntes, ils vinrent."),
        m(1, "3. Complète : « Ces policiers, je … ai parlé hier. »", "3. Complete: \"Ces policiers, je … ai parlé hier.\"", ["leur", "leurs", "les", "lui"], 0, "Pronom personnel complément (à eux) : « leur », invariable.", "Indirect object pronoun (to them): \"leur\", invariable."),
        m(1, "4. Complète : « Il … appris … conduire. »", "4. Complete: \"Il … appris … conduire.\"", ["a / à", "à / a", "a / a", "à / à"], 0, "« a » (verbe avoir) puis « à » (préposition).", "\"a\" (verb avoir) then \"à\" (preposition)."),
        m(1, "5. Dans « Ils se sont serré la main », le participe ne s'accorde pas car :", "5. In \"Ils se sont serré la main\", the participle does not agree because:", [w("le COD « la main » est placé après le verbe", "the direct object \"la main\" comes after the verb"), w("le sujet est masculin", "the subject is masculine"), w("le verbe est au passé simple", "the verb is in the passé simple"), w("« se » est COD", "\"se\" is the direct object")], 0, "« se » est COI ; le COD « la main » suit le verbe.", "\"se\" is an indirect object; the direct object \"la main\" follows the verb."),
        m(1, "6. Le mot « rapidement » est :", "6. The word \"rapidement\" is:", [w("un adverbe", "an adverb"), w("un adjectif", "an adjective"), w("un nom", "a noun"), w("un verbe", "a verb")], 0, "Adverbe de manière formé sur « rapide ».", "An adverb of manner formed from \"rapide\"."),
      ]),
    ]),
    P("Partie II – Composition", "Part II – Composition", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« La discipline est la force principale de tout corps en tenue. » Expliquez et discutez cette affirmation.",
          "\"Discipline is the main strength of any uniformed service.\" Explain and discuss this statement.",
          diss(4, 4, 4, 2),
          ["Introduction : définir discipline et corps en tenue (police, gendarmerie, armée), citer l'affirmation, poser le problème, annoncer le plan.", "I. Explication : la discipline garantit l'obéissance, l'efficacité, la sécurité des agents et la confiance des citoyens.", "II. Discussion : elle ne suffit pas ; il faut aussi la formation, le respect des droits de l'homme, l'intégrité et le discernement face à un ordre illégal.", "Conclusion : une discipline éclairée par la loi et l'éthique."],
          ["Introduction: define discipline and uniformed services (police, gendarmerie, army), quote the statement, state the problem, announce the plan.", "I. Explanation: discipline ensures obedience, effectiveness, officers' safety and citizens' trust.", "II. Discussion: it is not enough; training, respect for human rights, integrity and judgement when facing an unlawful order also matter.", "Conclusion: discipline guided by law and ethics."]),
      ]),
    ]),
  ]),
  S("paper-police-ecm-1", "POLICE", "ECM", 120, "Concours de la Police (DGSN) – Droit et éducation civique (2 h), sujet type", "Police (DGSN) entrance exam – Law and civics (2 h), model paper", [
    P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
      B("FH.ECM.DROITS", "Droits de l'homme", "Human rights", "", "", [
        m(1, "1. La Déclaration universelle des droits de l'homme a été adoptée le :", "1. The Universal Declaration of Human Rights was adopted on:", ["10 décembre 1948", "26 juin 1945", "4 juillet 1776", "18 janvier 1996"], 0, "Adoptée à Paris par l'Assemblée générale de l'ONU.", "Adopted in Paris by the UN General Assembly."),
        m(1, "2. La présomption d'innocence signifie que :", "2. The presumption of innocence means that:", [w("toute personne est innocente tant que sa culpabilité n'est pas établie", "everyone is innocent until proven guilty"), w("le suspect doit prouver son innocence", "the suspect must prove innocence"), w("la police décide de la culpabilité", "the police decide guilt"), w("seuls les mineurs sont innocents", "only minors are innocent")], 0, "La culpabilité est établie par un juge, après un procès.", "Guilt is established by a judge, after a trial."),
        m(1, "3. Au Cameroun, l'institution indépendante de promotion des droits de l'homme créée en 2019 est :", "3. In Cameroon, the independent human-rights body set up in 2019 is:", [w("la Commission des droits de l'homme du Cameroun", "the Cameroon Human Rights Commission"), w("la CONAC", "CONAC"), w("le Conseil constitutionnel", "the Constitutional Council"), w("ELECAM", "ELECAM")], 0, "La CDHC a remplacé la Commission nationale des droits de l'homme et des libertés.", "The CHRC replaced the National Commission on Human Rights and Freedoms."),
      ]),
      B("CG.ECM.DROIT_CONSTIT", "État et droit", "State and law", "", "", [
        m(1, "4. Au sommet de la hiérarchie des normes au Cameroun se trouve :", "4. At the top of Cameroon's hierarchy of norms is:", [w("la Constitution", "the Constitution"), w("le décret", "the decree"), w("l'arrêté", "the order"), w("la circulaire", "the circular")], 0, "Constitution, puis traités, lois, règlements.", "Constitution, then treaties, laws, regulations."),
        m(1, "5. La théorie de la séparation des pouvoirs est associée à :", "5. The theory of the separation of powers is associated with:", ["Montesquieu", "Rousseau", "Voltaire", "Hobbes"], 0, "De l'esprit des lois (1748).", "The Spirit of the Laws (1748)."),
        m(1, "6. Au Cameroun, le pouvoir judiciaire est exercé par :", "6. In Cameroon, judicial power is exercised by:", [w("la Cour suprême, les cours d'appel et les tribunaux", "the Supreme Court, the courts of appeal and the tribunals"), w("le Parlement", "Parliament"), w("les gouverneurs", "the governors"), w("la DGSN", "the DGSN")], 0, "Article 37 de la Constitution.", "Article 37 of the Constitution."),
      ]),
    ]),
    P("Partie II – Questions de réflexion", "Part II – Short essays", [
      B("CG.ECM.DROIT_CONSTIT", "Question 1", "Question 1", "", "", [
        es(2, "Qu'est-ce que l'État de droit ? Donnez deux garanties de l'État de droit au Cameroun.",
          "What is the rule of law? Give two safeguards of the rule of law in Cameroon.",
          court(4, 3),
          ["Définition : un État où gouvernants et gouvernés sont soumis au droit, sous le contrôle de juges indépendants.", "Garanties : une Constitution qui protège les libertés, le contrôle de constitutionnalité par le Conseil constitutionnel, les recours devant les tribunaux, la séparation des pouvoirs."],
          ["Definition: a state where rulers and ruled are bound by law, under the control of independent judges.", "Safeguards: a Constitution protecting freedoms, constitutional review by the Constitutional Council, appeals to the courts, separation of powers."]),
      ]),
      B("FH.ECM.DROITS", "Question 2", "Question 2", "", "", [
        es(2, "Citez au moins quatre devoirs du citoyen camerounais et expliquez-en deux.",
          "Name at least four duties of the Cameroonian citizen and explain two of them.",
          court(4, 3),
          ["Devoirs : respecter la Constitution et les lois, payer l'impôt, défendre la patrie, voter, respecter les biens publics et autrui.", "Explication : par exemple l'impôt finance les services publics ; le respect des lois garantit la paix sociale."],
          ["Duties: obey the Constitution and the laws, pay taxes, defend the nation, vote, respect public property and other people.", "Explanation: for example, taxes fund public services; obeying the law keeps social peace."]),
      ]),
    ]),
  ]),
];

// ─── Gendarmerie ────────────────────────────────────────────────────────────────────────────────────────────
const GEND_TEXT =
  "Text (written for this paper) – Every year, road accidents kill thousands of people in Africa. Most crashes are caused by speeding, overloaded vehicles and drivers who are tired or drunk. Road safety officers check vehicles, but they cannot be everywhere. Many experts believe that education is the key: when drivers and passengers understand the risks, they wear seat belts, respect speed limits and refuse to travel in dangerous vehicles.";

const GENDARMERIE: PaperSeed[] = [
  S("paper-gendarmerie-cg-1", "GENDARMERIE", "CG", 120, "Concours de la Gendarmerie nationale – Culture générale, questions ouvertes (2 h), sujet type", "National Gendarmerie entrance exam – General knowledge, open questions (2 h), model paper", [
    P("Partie I – Défense et citoyenneté", "Part I – Defence and citizenship", [
      B("CG.ECM.DEFENSE", "Questions 1 et 2", "Questions 1 and 2", "", "", [
        es(2, "1. Présentez les principales missions de la Gendarmerie nationale.",
          "1. Present the main missions of the National Gendarmerie.",
          court(3, 2),
          ["Police administrative (maintien de l'ordre public, sécurité des personnes et des biens), police judiciaire (constat des infractions, enquêtes, arrestation des auteurs sous l'autorité du parquet).", "Missions militaires : participation à la défense du territoire, police militaire au sein des forces de défense."],
          ["Administrative policing (public order, safety of people and property), criminal investigation (recording offences, inquiries, arrests under the prosecutor's authority).", "Military missions: taking part in national defence, military police within the defence forces."]),
        es(2, "2. Qu'est-ce que le civisme ? Donnez trois comportements civiques attendus d'un citoyen.",
          "2. What is civic-mindedness? Give three civic behaviours expected of a citizen.",
          court(3, 2),
          ["Définition : attachement à la collectivité et respect de ses lois, de ses institutions et de ses biens.", "Exemples : voter, payer ses impôts, respecter le bien public, respecter le drapeau et l'hymne, dénoncer la corruption."],
          ["Definition: commitment to the community and respect for its laws, institutions and property.", "Examples: voting, paying taxes, respecting public property, respecting the flag and anthem, reporting corruption."]),
      ]),
    ]),
    P("Partie II – Histoire du Cameroun", "Part II – History of Cameroon", [
      B("CG.CG.HISTOIRE_CMR", "Questions 3 et 4", "Questions 3 and 4", "", "", [
        es(2, "3. Retracez les étapes de l'indépendance et de la réunification du Cameroun (1960-1961).",
          "3. Trace the stages of Cameroon's independence and reunification (1960-1961).",
          court(3, 2),
          ["1er janvier 1960 : indépendance du Cameroun sous tutelle française. 11 février 1961 : plébiscite dans le Cameroun sous administration britannique ; le Nord rejoint le Nigeria, le Sud choisit le Cameroun.", "1er octobre 1961 : réunification et naissance de la République fédérale du Cameroun."],
          ["1 January 1960: independence of French-administered Cameroon. 11 February 1961: plebiscite in British-administered Cameroons; the North joins Nigeria, the South chooses Cameroon.", "1 October 1961: reunification and birth of the Federal Republic of Cameroon."]),
        es(2, "4. Expliquez le passage de l'État fédéral à l'État unitaire en 1972.",
          "4. Explain the change from a federal to a unitary state in 1972.",
          court(3, 2),
          ["Référendum du 20 mai 1972 : les citoyens approuvent l'État unitaire ; le pays devient la République unie du Cameroun (Constitution du 2 juin 1972).", "Le 20 mai devient la fête nationale ; en 1984, le pays prend le nom de République du Cameroun."],
          ["Referendum of 20 May 1972: citizens approve a unitary state; the country becomes the United Republic of Cameroon (Constitution of 2 June 1972).", "20 May becomes National Day; in 1984 the country takes the name Republic of Cameroon."]),
      ]),
    ]),
  ]),
  S("paper-gendarmerie-ang-1", "GENDARMERIE", "ANG", 180, "Concours de la Gendarmerie nationale – Anglais (3 h), sujet type", "National Gendarmerie entrance exam – English (3 h), model paper", [
    P("Part I – Reading comprehension", "Part I – Reading comprehension", [
      B("CG.ANG.READING", "Questions on the text", "Questions on the text", GEND_TEXT, GEND_TEXT, [
        m(1, "1. According to the text, road accidents in Africa:", "1. According to the text, road accidents in Africa:", [w("kill thousands of people every year", "kill thousands of people every year"), w("are very rare", "are very rare"), w("only happen at night", "only happen at night"), w("are decreasing fast", "are decreasing fast")], 0, "\"Every year, road accidents kill thousands of people\".", "\"Every year, road accidents kill thousands of people\"."),
        m(1, "2. Which is NOT given as a cause of crashes?", "2. Which is NOT given as a cause of crashes?", [w("bad weather", "bad weather"), w("speeding", "speeding"), w("overloaded vehicles", "overloaded vehicles"), w("tired or drunk drivers", "tired or drunk drivers")], 0, "The text names speeding, overloading and tired or drunk drivers, not the weather.", "The text names speeding, overloading and tired or drunk drivers, not the weather."),
        m(1, "3. Why can't road safety officers solve the problem alone?", "3. Why can't road safety officers solve the problem alone?", [w("They cannot be everywhere.", "They cannot be everywhere."), w("They have no vehicles.", "They have no vehicles."), w("They are not trained.", "They are not trained."), w("They refuse to work.", "They refuse to work.")], 0, "\"They cannot be everywhere\".", "\"They cannot be everywhere\"."),
        m(1, "4. According to experts, the key to road safety is:", "4. According to experts, the key to road safety is:", ["education", "new roads", "fines", "faster cars"], 0, "\"Many experts believe that education is the key\".", "\"Many experts believe that education is the key\"."),
        m(1, "5. The word \"overloaded\" means:", "5. The word \"overloaded\" means:", [w("carrying too much", "carrying too much"), w("empty", "empty"), w("brand new", "brand new"), w("broken down", "broken down")], 0, "Over + loaded: loaded beyond the limit.", "Over + loaded: loaded beyond the limit."),
        m(1, "6. Educated passengers, according to the text:", "6. Educated passengers, according to the text:", [w("refuse to travel in dangerous vehicles", "refuse to travel in dangerous vehicles"), w("drive faster", "drive faster"), w("never travel", "never travel"), w("pay less", "pay less")], 0, "They \"refuse to travel in dangerous vehicles\".", "They \"refuse to travel in dangerous vehicles\"."),
      ]),
    ]),
    P("Part II – Language and writing", "Part II – Language and writing", [
      B("CG.ANG.GRAMMAR", "Grammar", "Grammar", "", "", [
        m(1, "7. The suspect ___ arrested yesterday evening.", "7. The suspect ___ arrested yesterday evening.", ["was", "is", "has", "were"], 0, "Past passive with a singular subject.", "Past passive with a singular subject."),
        m(1, "8. You ___ wear a seat belt: it is the law.", "8. You ___ wear a seat belt: it is the law.", ["must", "might", "would", "could"], 0, "\"Must\" expresses obligation.", "\"Must\" expresses obligation."),
        m(1, "9. He drives ___ than his brother.", "9. He drives ___ than his brother.", ["more carefully", "most carefully", "carefuller", "more careful"], 0, "Comparative of the adverb \"carefully\".", "Comparative of the adverb \"carefully\"."),
        m(1, "10. While I ___ on duty, the phone rang.", "10. While I ___ on duty, the phone rang.", ["was", "am", "have been", "be"], 0, "Past continuous context: while I was…", "Past continuous context: while I was…"),
      ]),
      B("CG.ANG.WRITING", "Writing", "Writing", "", "", [
        es(3, "In about 150 words, write a letter to the mayor of your town suggesting three ways to make the roads safer.",
          "In about 150 words, write a letter to the mayor of your town suggesting three ways to make the roads safer.",
          writ(4, 3, 3),
          ["Letter layout: address, date, greeting (Dear Mayor), closing (Yours faithfully).", "Three clear suggestions, e.g. speed bumps near schools, road safety lessons, more checks on overloaded vehicles, each with a reason; polite, correct language."],
          ["Letter layout: address, date, greeting (Dear Mayor), closing (Yours faithfully).", "Three clear suggestions, e.g. speed bumps near schools, road safety lessons, more checks on overloaded vehicles, each with a reason; polite, correct language."]),
      ]),
    ]),
  ]),
  S("paper-gendarmerie-fr-1", "GENDARMERIE", "FR", 120, "Concours de la Gendarmerie nationale – Français, orthographe et rédaction (2 h), sujet type", "National Gendarmerie entrance exam – French, spelling and writing (2 h), model paper", [
    P("Partie I – Orthographe et langue", "Part I – Spelling and language", [
      B("CX.FR.DICTEE", "Orthographe d'usage", "Spelling", "", "", [
        m(1, "1. Quelle orthographe est correcte ?", "1. Which spelling is correct?", ["accueil", "acceuil", "acueil", "accueuil"], 0, "Après « cc », on écrit « ueil » : accueil.", "After \"cc\", write \"ueil\": accueil."),
        m(1, "2. Quelle orthographe est correcte ?", "2. Which spelling is correct?", ["développement", "dévelopement", "développemment", "dévellopement"], 0, "Un seul « l », deux « p ».", "One \"l\", two \"p\"."),
        m(1, "3. Quelle orthographe est correcte ?", "3. Which spelling is correct?", ["néanmoins", "néamoins", "néanmoin", "néammoins"], 0, "Néanmoins s'écrit avec « an » et « s » final.", "Néanmoins is written with \"an\" and a final \"s\"."),
        m(1, "4. Quelle orthographe est correcte ?", "4. Which spelling is correct?", ["rationnel", "rationel", "rasionnel", "rationnell"], 0, "Deux « n » : rationnel.", "Two \"n\": rationnel."),
        m(1, "5. Quelle forme est correcte ?", "5. Which form is correct?", ["nous appelons", "nous appellons", "nous apelons", "nous appelont"], 0, "Appeler double le « l » devant un « e » muet : j'appelle, mais nous appelons.", "Appeler doubles the \"l\" before a silent \"e\": j'appelle, but nous appelons."),
        m(1, "6. Quelle orthographe est correcte ?", "6. Which spelling is correct?", ["connaissance", "conaissance", "connaisance", "connaissence"], 0, "Deux « n », deux « s », finale « ance ».", "Two \"n\", two \"s\", ending \"ance\"."),
      ]),
      B("CX.FR.LANGUE", "Grammaire", "Grammar", "", "", [
        m(1, "7. Complète : « Les gendarmes … patrouillé toute la nuit. »", "7. Complete: \"Les gendarmes … patrouillé toute la nuit.\"", ["ont", "on", "sont", "ont été"], 0, "Auxiliaire avoir au présent, 3e personne du pluriel.", "Auxiliary avoir, present, 3rd person plural."),
        m(1, "8. Complète : « Si j'… su, je serais venu. »", "8. Complete: \"Si j'… su, je serais venu.\"", ["avais", "aurais", "aurai", "ai"], 0, "Si + plus-que-parfait, conditionnel passé.", "Si + pluperfect, past conditional."),
        m(1, "9. Dans « Le chef donne les ordres », « le chef » est :", "9. In \"Le chef donne les ordres\", \"le chef\" is the:", [w("sujet", "subject"), w("COD", "direct object"), w("COI", "indirect object"), w("attribut", "complement")], 0, "C'est lui qui fait l'action de donner.", "He performs the action of giving."),
        m(1, "10. Le féminin de « directeur » est :", "10. The feminine of \"directeur\" is:", ["directrice", "directeuse", "directeure", "directresse"], 0, "Les noms en -teur forment souvent leur féminin en -trice.", "Nouns in -teur often form their feminine in -trice."),
      ]),
    ]),
    P("Partie II – Rédaction", "Part II – Writing", [
      B("CX.FR.REDACTION", "Sujet", "Question", "", "", [
        es(3, "En 20 lignes environ, racontez une situation où vous avez porté secours à une personne en difficulté, et dites ce que cette expérience vous a appris.",
          "In about 20 lines, tell of a time when you helped someone in difficulty, and say what you learned from it.",
          writ(4, 3, 3),
          ["Récit organisé : situation de départ, événement, action de secours, dénouement.", "Réflexion finale : sens du devoir, solidarité, sang-froid ; langue correcte, temps du récit maîtrisés."],
          ["Organised narrative: starting situation, event, rescue, outcome.", "Final reflection: sense of duty, solidarity, calm; correct language and narrative tenses."]),
      ]),
    ]),
  ]),
  S("paper-gendarmerie-math-1", "GENDARMERIE", "MATH", 60, "Concours de la Gendarmerie nationale – Mathématiques, QCM (1 h), sujet type", "National Gendarmerie entrance exam – Mathematics, multiple choice (1 h), model paper", [
    P("Partie I – Calcul et équations", "Part I – Calculation and equations", [
      B("CX.MATH.BEPC_CALCUL", "Calcul", "Calculation", "", "", [
        m(1, "1. 3 + 4 × 5 = ?", "1. 3 + 4 × 5 = ?", ["23", "35", "27", "60"], 0, "La multiplication est prioritaire : 3 + 20.", "Multiplication first: 3 + 20."),
        m(1, "2. (−2)³ = ?", "2. (−2)³ = ?", ["−8", "8", "−6", "6"], 0, "(−2) × (−2) × (−2) = −8.", "(−2) × (−2) × (−2) = −8."),
        m(1, "3. (2/3) × (9/4) = ?", "3. (2/3) × (9/4) = ?", ["3/2", "18/7", "11/7", "6"], 0, "18/12 = 3/2.", "18/12 = 3/2."),
        m(1, "4. 0,25 × 400 = ?", "4. 0.25 × 400 = ?", ["100", "40", "1 000", "25"], 0, "Un quart de 400.", "A quarter of 400."),
        m(1, "5. 10² × 10³ = ?", "5. 10² × 10³ = ?", ["10⁵", "10⁶", "100⁵", "10¹"], 0, "On additionne les exposants.", "Add the exponents."),
      ]),
      B("CX.MATH.EQUATIONS", "Équations", "Equations", "", "", [
        m(1, "6. Solution de 3x − 5 = 10 :", "6. Solution of 3x − 5 = 10:", ["5", "15", "5/3", "−5"], 0, "3x = 15, x = 5.", "3x = 15, x = 5."),
        m(1, "7. Solution de 2(x + 1) = 14 :", "7. Solution of 2(x + 1) = 14:", ["6", "7", "13/2", "8"], 0, "x + 1 = 7, x = 6.", "x + 1 = 7, x = 6."),
        m(1, "8. Solutions de x² = 49 :", "8. Solutions of x² = 49:", ["7 et −7", "7 seulement", "24,5", "49 et −49"], 0, "x = ±√49.", "x = ±√49."),
        m(1, "9. Si x + y = 10 et x − y = 2, alors x = ?", "9. If x + y = 10 and x − y = 2, then x = ?", ["6", "4", "8", "5"], 0, "En additionnant : 2x = 12.", "Adding: 2x = 12."),
        m(1, "10. Solutions de 5x > 20 :", "10. Solutions of 5x > 20:", ["x > 4", "x < 4", "x > 15", "x > 100"], 0, "On divise par 5 > 0 sans changer le sens.", "Divide by 5 > 0 without reversing the sign."),
      ]),
    ]),
    P("Partie II – Proportionnalité et géométrie", "Part II – Proportion and geometry", [
      B("CX.MATH.PROPORTION", "Proportionnalité", "Proportion", "", "", [
        m(1, "11. 3 kg de riz coûtent 1 500 FCFA. 5 kg coûtent :", "11. 3 kg of rice cost 1,500 CFA francs. 5 kg cost:", [w("2 500 FCFA", "2,500 CFA francs"), w("2 000 FCFA", "2,000 CFA francs"), w("3 000 FCFA", "3,000 CFA francs"), w("7 500 FCFA", "7,500 CFA francs")], 0, "500 FCFA le kg × 5.", "500 CFA francs a kg × 5."),
        m(1, "12. Sur une carte au 1/50 000, 4 cm représentent :", "12. On a 1:50,000 map, 4 cm stand for:", ["2 km", "20 km", "200 m", "0,2 km"], 0, "4 × 50 000 = 200 000 cm = 2 km.", "4 × 50,000 = 200,000 cm = 2 km."),
        m(1, "13. Un prix de 20 000 FCFA augmente de 15 %. Le nouveau prix est :", "13. A price of 20,000 CFA francs rises by 15%. The new price is:", [w("23 000 FCFA", "23,000 CFA francs"), w("21 500 FCFA", "21,500 CFA francs"), w("35 000 FCFA", "35,000 CFA francs"), w("3 000 FCFA", "3,000 CFA francs")], 0, "20 000 × 1,15.", "20,000 × 1.15."),
        m(1, "14. Un véhicule roule à 90 km/h pendant 45 min. Il parcourt :", "14. A vehicle travels at 90 km/h for 45 min. It covers:", ["67,5 km", "45 km", "90 km", "40,5 km"], 0, "90 × 0,75 = 67,5 km.", "90 × 0.75 = 67.5 km."),
        m(1, "15. 25 % de 120 gendarmes représentent :", "15. 25% of 120 gendarmes is:", ["30", "25", "40", "12"], 0, "120/4 = 30.", "120/4 = 30."),
      ]),
      B("CX.MATH.GEOMETRIE", "Géométrie", "Geometry", "", "", [
        m(1, "16. Un triangle rectangle a des côtés de l'angle droit de 6 cm et 8 cm. Son hypoténuse mesure :", "16. A right triangle has legs of 6 cm and 8 cm. Its hypotenuse is:", ["10 cm", "14 cm", "48 cm", "12 cm"], 0, "Pythagore : √(36 + 64) = 10.", "Pythagoras: √(36 + 64) = 10."),
        m(1, "17. L'aire d'un rectangle de 12 m sur 5 m est :", "17. The area of a 12 m by 5 m rectangle is:", ["60 m²", "34 m²", "17 m²", "120 m²"], 0, "12 × 5 = 60.", "12 × 5 = 60."),
        m(1, "18. Le périmètre d'un cercle de rayon 5 cm vaut environ :", "18. The circumference of a circle of radius 5 cm is about:", ["31,4 cm", "78,5 cm", "15,7 cm", "25 cm"], 0, "2πr = 10π ≈ 31,4.", "2πr = 10π ≈ 31.4."),
        m(1, "19. La somme des angles d'un triangle vaut :", "19. The angles of a triangle add up to:", ["180°", "360°", "90°", "270°"], 0, "Propriété du triangle.", "Property of any triangle."),
        m(1, "20. Le volume d'un cube d'arête 3 cm est :", "20. The volume of a cube with 3 cm edges is:", ["27 cm³", "9 cm³", "18 cm³", "54 cm³"], 0, "3³ = 27.", "3³ = 27."),
      ]),
    ]),
  ]),
];

// ─── Douanes ────────────────────────────────────────────────────────────────────────────────────────────────
// Diagramme en barres : origine (50 ; 200), 3 px par milliard, barre k de x = 70 + 65k, largeur 40.
const FIG_RECETTES: Fig = {
  svg: SVG(400, 240, `<g stroke="#0f172a" stroke-width="1.5"><line x1="50" y1="200" x2="390" y2="200"/><line x1="50" y1="200" x2="50" y2="30"/></g><g stroke="#cbd5e1"><line x1="50" y1="170" x2="385" y2="170"/><line x1="50" y1="140" x2="385" y2="140"/><line x1="50" y1="110" x2="385" y2="110"/><line x1="50" y1="80" x2="385" y2="80"/><line x1="50" y1="50" x2="385" y2="50"/></g><g fill="#047857"><rect x="70" y="80" width="40" height="120"/><rect x="135" y="95" width="40" height="105"/><rect x="200" y="65" width="40" height="135"/><rect x="265" y="50" width="40" height="150"/><rect x="330" y="110" width="40" height="90"/></g><g fill="#0f172a" font-size="12" text-anchor="middle"><text x="90" y="216">Janv.</text><text x="155" y="216">Févr.</text><text x="220" y="216">Mars</text><text x="285" y="216">Avr.</text><text x="350" y="216">Mai</text><text x="220" y="234">Mois / Month</text></g><g fill="#0f172a" font-size="12" text-anchor="end"><text x="44" y="204">0</text><text x="44" y="144">20</text><text x="44" y="84">40</text><text x="44" y="54">50</text></g><text x="56" y="22" fill="#0f172a" font-size="12">Milliards de FCFA / CFA billions</text>`),
  altFr: "Diagramme en barres des recettes douanières mensuelles, en milliards de FCFA : janvier 40, février 35, mars 45, avril 50, mai 30.",
  altEn: "Bar chart of monthly customs revenue, in billions of CFA francs: January 40, February 35, March 45, April 50, May 30.",
};

const DOUANES: PaperSeed[] = [
  S("paper-douanes-fr-1", "DOUANES", "FR", 120, "Concours des Douanes – Dictée et compréhension (2 h), sujet type", "Customs entrance exam – Dictation and comprehension (2 h), model paper", [
    P("Partie I – Orthographe et vocabulaire", "Part I – Spelling and vocabulary", [
      B("CX.FR.DICTEE", "Orthographe", "Spelling", "", "", [
        m(1, "1. Quelle phrase est correctement écrite ?", "1. Which sentence is spelled correctly?", ["Les marchandises saisies ont été détruites.", "Les marchandises saisi ont été détruite.", "Les marchandises saisies ont été détruit.", "Les marchandise saisies ont étés détruites."], 0, "Accord du participe avec le nom (saisies) et avec le sujet du passif (détruites).", "The participle agrees with the noun (saisies) and with the passive subject (détruites)."),
        m(1, "2. Quelle orthographe est correcte ?", "2. Which spelling is correct?", ["contrebande", "contrebende", "contre-bande", "controbande"], 0, "Contrebande, en un seul mot.", "Contrebande, written as one word."),
        m(1, "3. Complète : « Les agents se sont … dès l'aube. »", "3. Complete: \"Les agents se sont … dès l'aube.\"", ["levés", "levé", "levées", "lever"], 0, "Verbe pronominal réfléchi : accord avec le sujet (masculin pluriel).", "Reflexive verb: agrees with the subject (masculine plural)."),
        m(1, "4. Quelle orthographe est correcte ?", "4. Which spelling is correct?", ["dédouanement", "dédouannement", "dédouanemant", "dédounement"], 0, "Dé-douane-ment : un seul « n ».", "Dé-douane-ment: one \"n\"."),
        m(1, "5. Complète : « Quels que … les risques, il faut contrôler. »", "5. Complete: \"Quels que … les risques, il faut contrôler.\"", ["soient", "soit", "sont", "soyent"], 0, "Quel que + subjonctif d'être, accordé avec « les risques ».", "Quel que + subjunctive of être, agreeing with \"les risques\"."),
        m(1, "6. Quelle orthographe est correcte ?", "6. Which spelling is correct?", ["frontière", "frontiaire", "frontièrre", "frontier"], 0, "Frontière, avec accent grave.", "Frontière, with a grave accent."),
      ]),
      B("CX.FR.VOCABULAIRE", "Vocabulaire", "Vocabulary", "", "", [
        m(1, "7. Une « saisie » en douane est :", "7. A customs \"saisie\" is:", [w("la confiscation d'une marchandise en infraction", "the confiscation of goods in breach of the rules"), w("un paiement de taxe", "a tax payment"), w("un passeport", "a passport"), w("un entrepôt", "a warehouse")], 0, "La marchandise est retenue par l'administration.", "The goods are held by the authorities."),
        m(1, "8. Un synonyme de « fraude » est :", "8. A synonym of \"fraude\" is:", [w("tromperie", "deception"), w("honnêteté", "honesty"), w("contrôle", "check"), w("douane", "customs")], 0, "La fraude est une tromperie destinée à échapper à la loi.", "Fraud is deception meant to evade the law."),
        m(1, "9. « Importer » signifie :", "9. \"Importer\" means:", [w("faire entrer des marchandises dans le pays", "bring goods into the country"), w("vendre à l'étranger", "sell abroad"), w("fabriquer", "manufacture"), w("transporter dans le pays", "carry within the country")], 0, "Le contraire est exporter.", "The opposite is to export."),
        m(1, "10. Le mot « tarif » désigne ici :", "10. Here the word \"tarif\" means:", [w("le barème des droits à payer", "the schedule of duties to pay"), w("un moyen de transport", "a means of transport"), w("un document d'identité", "an identity document"), w("un bureau", "an office")], 0, "Le tarif douanier fixe le taux des droits par produit.", "The customs tariff sets the duty rate for each product."),
      ]),
    ]),
    P("Partie II – Compréhension et expression", "Part II – Comprehension and writing", [
      B("CX.FR.LANGUE", "Compréhension d'un texte", "Text comprehension",
        "Texte (rédigé pour l'épreuve) – « À la frontière, le douanier n'est pas seulement un collecteur de taxes. Il protège aussi les consommateurs contre les médicaments contrefaits et les produits dangereux, et il défend les entreprises locales contre une concurrence déloyale. Pourtant, son métier reste mal connu : beaucoup ne voient en lui qu'un obstacle sur la route. »",
        "Text (written for this paper) – \"At the border, the customs officer is not just a tax collector. He also protects consumers from counterfeit medicines and dangerous products, and defends local firms against unfair competition. Yet his job is little known: many people see him only as an obstacle on the road.\"",
        [
          m(1, "11. Selon le texte, le douanier :", "11. According to the text, the customs officer:", [w("protège les consommateurs et les entreprises locales", "protects consumers and local firms"), w("collecte seulement des taxes", "only collects taxes"), w("fabrique des médicaments", "makes medicines"), w("construit des routes", "builds roads")], 0, "Il « n'est pas seulement un collecteur de taxes ».", "He is \"not just a tax collector\"."),
          m(1, "12. « Contrefaits » signifie :", "12. \"Contrefaits\" means:", [w("imités frauduleusement", "fraudulently copied"), w("très chers", "very expensive"), w("importés légalement", "legally imported"), w("périmés", "expired")], 0, "Une contrefaçon imite un produit authentique.", "A counterfeit imitates a genuine product."),
          m(1, "13. Le connecteur « Pourtant » exprime :", "13. The linking word \"Pourtant\" expresses:", [w("l'opposition", "contrast"), w("la cause", "cause"), w("la conséquence", "consequence"), w("l'addition", "addition")], 0, "Pourtant = cependant.", "Pourtant = however."),
          m(1, "14. Selon le texte, beaucoup de gens voient le douanier comme :", "14. According to the text, many people see the customs officer as:", [w("un obstacle sur la route", "an obstacle on the road"), w("un héros", "a hero"), w("un commerçant", "a trader"), w("un médecin", "a doctor")], 0, "Dernière phrase du texte.", "Last sentence of the text."),
        ]),
      B("CX.FR.REDACTION", "Expression écrite", "Writing", "", "", [
        es(2, "En 10 lignes environ, expliquez pourquoi la lutte contre la contrebande est utile à toute la population.",
          "In about 10 lines, explain why the fight against smuggling benefits the whole population.",
          writ(3, 2, 1),
          ["Arguments : recettes pour l'État (écoles, hôpitaux, routes), santé (produits dangereux ou contrefaits), emplois des entreprises locales.", "Texte organisé avec connecteurs, langue correcte."],
          ["Arguments: revenue for the state (schools, hospitals, roads), health (dangerous or counterfeit products), jobs in local firms.", "Organised text with linking words, correct language."]),
      ]),
    ]),
  ]),
  S("paper-douanes-math-1", "DOUANES", "MATH", 240, "Concours des Douanes – Mathématiques et statistiques (4 h), sujet type", "Customs entrance exam – Mathematics and statistics (4 h), model paper", [
    P("Partie I – Calculs douaniers", "Part I – Customs calculations", [
      B("CX.MATH.DOUANE_CALCUL", "Exercice 1 – Liquidation des droits", "Exercise 1 – Assessing duties",
        "Un importateur fait venir des pièces détachées. Prix FOB : 1 800 000 FCFA ; fret : 150 000 FCFA ; assurance : 50 000 FCFA. Le droit de douane est de 30 % de la valeur CAF. On admet que la TVA (19,25 %) se calcule sur la valeur CAF augmentée du droit de douane.",
        "An importer brings in spare parts. FOB price: 1,800,000 CFA francs; freight: 150,000; insurance: 50,000. Customs duty is 30% of the CIF value. Assume VAT (19.25%) is computed on the CIF value plus customs duty.",
        [
          n(2, 1, "1. Calcule la valeur CAF, en FCFA.", "1. Compute the CIF value, in CFA francs.", 2000000,
            ["CAF = FOB + fret + assurance = 1 800 000 + 150 000 + 50 000 = 2 000 000."], ["CIF = FOB + freight + insurance = 1,800,000 + 150,000 + 50,000 = 2,000,000."]),
          n(2, 1, "2. Calcule le droit de douane, en FCFA.", "2. Compute the customs duty, in CFA francs.", 600000,
            ["2 000 000 × 0,30 = 600 000."], ["2,000,000 × 0.30 = 600,000."]),
          n(2, 2, "3. Calcule la TVA, en FCFA.", "3. Compute the VAT, in CFA francs.", 500500,
            ["Base : 2 000 000 + 600 000 = 2 600 000.", "2 600 000 × 0,1925 = 500 500."], ["Base: 2,000,000 + 600,000 = 2,600,000.", "2,600,000 × 0.1925 = 500,500."]),
          n(2, 1, "4. Calcule le total des droits et taxes, en FCFA.", "4. Compute the total duties and taxes, in CFA francs.", 1100500,
            ["600 000 + 500 500 = 1 100 500."], ["600,000 + 500,500 = 1,100,500."]),
        ]),
      B("CX.MATH.PROPORTION", "Exercice 2 – Conversions et droits spécifiques", "Exercise 2 – Conversions and specific duties", "", "", [
        n(2, 1, "1. Une facture s'élève à 3 000 euros. Sachant que 1 € = 655,957 FCFA, convertis-la en FCFA (arrondi à l'unité).", "1. An invoice comes to 3,000 euros. Given 1 € = 655.957 CFA francs, convert it to CFA francs (to the nearest unit).", 1967871,
          ["3 000 × 655,957 = 1 967 871."], ["3,000 × 655.957 = 1,967,871."], 1),
        n(2, 1, "2. Une marchandise de 2 400 kg supporte un droit spécifique de 50 FCFA par kg. Calcule ce droit, en FCFA.", "2. Goods weighing 2,400 kg bear a specific duty of 50 CFA francs per kg. Compute this duty, in CFA francs.", 120000,
          ["2 400 × 50 = 120 000."], ["2,400 × 50 = 120,000."]),
      ]),
    ]),
    P("Partie II – Statistiques", "Part II – Statistics", [
      B("CX.MATH.STATS", "Exercice 3 – Recettes mensuelles", "Exercise 3 – Monthly revenue",
        "Le diagramme ci-dessous donne les recettes d'un bureau de douane, en milliards de FCFA, de janvier à mai.",
        "The chart below gives a customs office's revenue, in billions of CFA francs, from January to May.",
        [
          n(2, 1, "1. Calcule la recette mensuelle moyenne, en milliards de FCFA.", "1. Compute the mean monthly revenue, in billions of CFA francs.", 40,
            ["Total = 40 + 35 + 45 + 50 + 30 = 200 ; 200/5 = 40."], ["Total = 40 + 35 + 45 + 50 + 30 = 200; 200/5 = 40."]),
          m(1, "2. Le mois de plus forte recette est :", "2. The month with the highest revenue is:", [w("avril", "April"), w("mars", "March"), w("janvier", "January"), w("mai", "May")], 0,
            "Avril, avec 50 milliards.", "April, with 50 billion."),
          n(2, 2, "3. Calcule la variation des recettes de mars à avril, en % (arrondi au dixième).", "3. Compute the change in revenue from March to April, in % (to one decimal place).", 11.1,
            ["(50 − 45)/45 × 100.", "≈ 11,1 %."], ["(50 − 45)/45 × 100.", "≈ 11.1%."], 0.1),
          n(2, 1, "4. Quelle part du total des 5 mois représente avril, en % ?", "4. What share of the 5-month total does April make up, in %?", 25,
            ["50/200 × 100 = 25 %."], ["50/200 × 100 = 25%."]),
          n(1, 1, "5. Calcule la médiane des 5 recettes.", "5. Compute the median of the 5 revenue figures.", 40,
            ["Série rangée : 30, 35, 40, 45, 50 ; valeur centrale : 40."], ["Sorted: 30, 35, 40, 45, 50; middle value: 40."]),
        ], FIG_RECETTES),
    ]),
  ]),
];

// ─── ENIEG (format estimé : épreuves listées dans les banques, sans description détaillée) ─────────────────
const ENIEG: PaperSeed[] = [
  S("paper-enieg-fr-1", "ENIEG", "FR", 120, "Concours ENIEG – Français (2 h), sujet type", "ENIEG entrance exam – French (2 h), model paper", [
    P("Partie I – Langue", "Part I – Language", [
      B("CX.FR.LANGUE", "Grammaire et conjugaison", "Grammar and conjugation", "", "", [
        m(1, "1. Complète : « Les élèves … leurs cahiers. »", "1. Complete: \"Les élèves … leurs cahiers.\"", ["ouvrent", "ouvre", "ouvres", "ouvrons"], 0, "Sujet pluriel : 3e personne du pluriel.", "Plural subject: 3rd person plural."),
        m(1, "2. Le futur simple de « aller » à la 1re personne du singulier est :", "2. The future of \"aller\" in the 1st person singular is:", ["j'irai", "j'allerai", "j'irais", "j'allai"], 0, "Futur irrégulier : j'irai.", "Irregular future: j'irai."),
        m(1, "3. Dans « Le maître corrige les copies », « les copies » est :", "3. In \"Le maître corrige les copies\", \"les copies\" is the:", [w("complément d'objet direct", "direct object"), w("sujet", "subject"), w("complément circonstanciel", "adverbial"), w("attribut du sujet", "subject complement")], 0, "Il corrige quoi ? les copies.", "He corrects what? the copies."),
        m(1, "4. Complète : « Ces fillettes sont très … »", "4. Complete: \"Ces fillettes sont très …\"", ["attentives", "attentifs", "attentive", "attentif"], 0, "Adjectif attribut accordé au féminin pluriel.", "Adjective agreeing in the feminine plural."),
        m(1, "5. Le mot « instituteur » contient le suffixe :", "5. The word \"instituteur\" contains the suffix:", ["-teur", "-ins", "-titu", "-ut"], 0, "Le suffixe -teur désigne celui qui fait l'action.", "The suffix -teur names the person who acts."),
        m(1, "6. Le contraire de « attentif » est :", "6. The opposite of \"attentif\" is:", ["distrait", "sage", "studieux", "calme"], 0, "Distrait : qui ne fait pas attention.", "Distrait: not paying attention."),
      ]),
      B("CX.FR.VOCABULAIRE", "Vocabulaire de l'école", "School vocabulary", "", "", [
        m(1, "7. La « pédagogie » est :", "7. \"Pédagogie\" is:", [w("l'art et la méthode d'enseigner", "the art and method of teaching"), w("une matière de calcul", "an arithmetic subject"), w("une maladie infantile", "a childhood illness"), w("un bâtiment scolaire", "a school building")], 0, "Du grec : conduire l'enfant.", "From Greek: guiding the child."),
        m(1, "8. Un « effectif » de classe désigne :", "8. A class \"effectif\" is:", [w("le nombre d'élèves", "the number of pupils"), w("le programme", "the syllabus"), w("l'emploi du temps", "the timetable"), w("la salle", "the room")], 0, "Effectif = nombre d'élèves inscrits.", "Effectif = number of pupils enrolled."),
        m(1, "9. « Évaluer » signifie :", "9. \"Évaluer\" means:", [w("mesurer les acquis", "measure what has been learned"), w("punir", "punish"), w("recopier", "copy out"), w("absenter", "be absent")], 0, "Évaluer, c'est apprécier la valeur d'un travail.", "To evaluate is to judge the value of a piece of work."),
        m(1, "10. Un synonyme de « assidu » est :", "10. A synonym of \"assidu\" is:", ["régulier", "absent", "paresseux", "bruyant"], 0, "Assidu : présent et régulier.", "Assidu: present and regular."),
      ]),
    ]),
    P("Partie II – Rédaction", "Part II – Writing", [
      B("CX.FR.REDACTION", "Sujet", "Question", "", "", [
        es(3, "En 20 lignes environ, expliquez pourquoi vous voulez devenir instituteur ou institutrice et quelles qualités ce métier exige.",
          "In about 20 lines, explain why you want to become a primary-school teacher and what qualities the job requires.",
          writ(4, 3, 3),
          ["Motivations : transmettre le savoir, aimer les enfants, servir la communauté.", "Qualités : patience, rigueur, exemplarité, sens de l'écoute ; texte organisé, langue correcte."],
          ["Motives: passing on knowledge, love of children, serving the community.", "Qualities: patience, rigour, setting an example, listening skills; organised text, correct language."]),
      ]),
    ]),
  ]),
  S("paper-enieg-math-1", "ENIEG", "MATH", 120, "Concours ENIEG – Mathématiques (2 h), sujet type", "ENIEG entrance exam – Mathematics (2 h), model paper", [
    P("Partie I – Calcul", "Part I – Calculation", [
      B("CX.MATH.BEPC_CALCUL", "Exercice 1 – Calcul numérique", "Exercise 1 – Arithmetic", "", "", [
        n(2, 1, "1. Calcule 2/5 + 3/10, sous forme décimale.", "1. Compute 2/5 + 3/10 as a decimal.", 0.7,
          ["2/5 = 4/10 ; 4/10 + 3/10 = 7/10 = 0,7."], ["2/5 = 4/10; 4/10 + 3/10 = 7/10 = 0.7."]),
        n(2, 1, "2. Calcule le PGCD de 84 et 126.", "2. Compute the GCD of 84 and 126.", 42,
          ["126 = 84 × 1 + 42 ; 84 = 42 × 2 + 0.", "PGCD = 42."], ["126 = 84 × 1 + 42; 84 = 42 × 2 + 0.", "GCD = 42."]),
        n(2, 1, "3. Calcule (3 × 10⁴) × (2 × 10⁻²).", "3. Compute (3 × 10⁴) × (2 × 10⁻²).", 600,
          ["6 × 10² = 600."], ["6 × 10² = 600."]),
      ]),
      B("CX.MATH.EQUATIONS", "Exercice 2 – Problème de partage", "Exercise 2 – Sharing problem",
        "Une école reçoit 360 livres à répartir entre trois classes. La 2e classe reçoit le double de la 1re, et la 3e reçoit 40 livres de plus que la 1re.",
        "A school receives 360 books to share among three classes. The 2nd class gets twice as many as the 1st, and the 3rd gets 40 more than the 1st.",
        [
          n(2, 2, "1. Combien de livres reçoit la 1re classe ?", "1. How many books does the 1st class get?", 80,
            ["x + 2x + (x + 40) = 360, soit 4x = 320.", "x = 80."], ["x + 2x + (x + 40) = 360, so 4x = 320.", "x = 80."]),
          n(2, 1, "2. Combien de livres reçoit la 3e classe ?", "2. How many books does the 3rd class get?", 120,
            ["80 + 40 = 120 (et la 2e reçoit 160 ; total 360)."], ["80 + 40 = 120 (and the 2nd gets 160; total 360)."]),
        ]),
    ]),
    P("Partie II – Mesures et statistique", "Part II – Measures and statistics", [
      B("CX.MATH.AIRES_VOLUMES", "Exercice 3 – Salle de classe", "Exercise 3 – Classroom",
        "Une salle de classe a la forme d'un pavé droit de 9 m de long, 7 m de large et 3 m de haut.",
        "A classroom is a cuboid 9 m long, 7 m wide and 3 m high.",
        [
          n(2, 1, "1. Calcule l'aire du sol, en m².", "1. Compute the floor area, in m².", 63,
            ["9 × 7 = 63 m²."], ["9 × 7 = 63 m²."]),
          n(2, 1, "2. Calcule le volume de la salle, en m³.", "2. Compute the room's volume, in m³.", 189,
            ["63 × 3 = 189 m³."], ["63 × 3 = 189 m³."]),
          n(2, 2, "3. On prévoit au moins 1,5 m² de sol par élève. Quel est l'effectif maximal ?", "3. At least 1.5 m² of floor is needed per pupil. What is the largest class size?", 42,
            ["63/1,5 = 42 élèves."], ["63/1.5 = 42 pupils."]),
        ]),
      B("CX.MATH.STATS", "Exercice 4 – Notes d'un élève", "Exercise 4 – A pupil's marks",
        "Un élève a obtenu 12 (coef. 2), 9 (coef. 3) et 15 (coef. 1).", "A pupil scored 12 (weight 2), 9 (weight 3) and 15 (weight 1).",
        [
          n(4, 2, "Calcule sa moyenne pondérée.", "Compute the weighted mean.", 11,
            ["(12 × 2 + 9 × 3 + 15 × 1) = 24 + 27 + 15 = 66.", "66/6 = 11."], ["(12 × 2 + 9 × 3 + 15 × 1) = 24 + 27 + 15 = 66.", "66/6 = 11."]),
        ]),
    ]),
  ]),
];

// ─── IDE (format estimé : épreuves listées dans les banques, sans description détaillée) ───────────────────
const IDE: PaperSeed[] = [
  S("paper-ide-svt-1", "IDE", "SVT", 120, "Concours IDE (infirmiers) – Biologie, QCM (2 h), sujet type", "Nursing (IDE) entrance exam – Biology, multiple choice (2 h), model paper", [
    P("Partie I – Corps humain", "Part I – The human body", [
      B("CX.SVT.CORPS_HUMAIN", "Anatomie et physiologie", "Anatomy and physiology", "", "", [
        m(1, "1. L'organe qui pompe le sang dans l'organisme est :", "1. The organ that pumps blood round the body is:", [w("le cœur", "the heart"), w("le foie", "the liver"), w("le poumon", "the lung"), w("le rein", "the kidney")], 0, "Le cœur est une pompe musculaire.", "The heart is a muscular pump."),
        m(1, "2. Les échanges gazeux respiratoires se font au niveau :", "2. Respiratory gas exchange takes place in:", [w("des alvéoles pulmonaires", "the alveoli of the lungs"), w("de la trachée", "the trachea"), w("de l'estomac", "the stomach"), w("du larynx", "the larynx")], 0, "O₂ et CO₂ traversent la paroi fine des alvéoles.", "O₂ and CO₂ cross the thin wall of the alveoli."),
        m(1, "3. L'urine est produite par :", "3. Urine is made by:", [w("les reins", "the kidneys"), w("la vessie", "the bladder"), w("le foie", "the liver"), w("le pancréas", "the pancreas")], 0, "La vessie stocke l'urine produite par les reins.", "The bladder stores the urine made by the kidneys."),
        m(1, "4. Le transport du dioxygène dans le sang est assuré surtout par :", "4. Oxygen is carried in the blood mainly by:", [w("l'hémoglobine des globules rouges", "haemoglobin in red blood cells"), w("les globules blancs", "white blood cells"), w("les plaquettes", "platelets"), w("le plasma seul", "plasma alone")], 0, "L'hémoglobine fixe le dioxygène.", "Haemoglobin binds oxygen."),
        m(1, "5. Le nombre normal d'os chez l'adulte est d'environ :", "5. The normal number of bones in an adult is about:", ["206", "300", "106", "150"], 0, "Environ 206 os chez l'adulte.", "About 206 bones in an adult."),
      ]),
      B("CX.SVT.METABOLISME", "Nutrition", "Nutrition", "", "", [
        m(1, "6. La digestion de l'amidon commence :", "6. Starch digestion begins:", [w("dans la bouche, grâce à l'amylase salivaire", "in the mouth, through salivary amylase"), w("dans le gros intestin", "in the large intestine"), w("dans l'estomac seulement", "only in the stomach"), w("dans le foie", "in the liver")], 0, "L'amylase salivaire commence l'hydrolyse de l'amidon.", "Salivary amylase starts breaking down starch."),
        m(1, "7. L'insuline est sécrétée par :", "7. Insulin is secreted by:", [w("le pancréas", "the pancreas"), w("la thyroïde", "the thyroid"), w("le foie", "the liver"), w("les surrénales", "the adrenal glands")], 0, "Les cellules β des îlots de Langerhans du pancréas.", "The β cells of the pancreatic islets of Langerhans."),
        m(1, "8. Une carence en fer provoque surtout :", "8. A lack of iron mainly causes:", [w("une anémie", "anaemia"), w("le scorbut", "scurvy"), w("le rachitisme", "rickets"), w("le goitre", "goitre")], 0, "Le fer est nécessaire à l'hémoglobine.", "Iron is needed for haemoglobin."),
        m(1, "9. Le scorbut est dû à une carence en :", "9. Scurvy is caused by a lack of:", [w("vitamine C", "vitamin C"), w("vitamine D", "vitamin D"), w("iode", "iodine"), w("calcium", "calcium")], 0, "La vitamine C (acide ascorbique) prévient le scorbut.", "Vitamin C (ascorbic acid) prevents scurvy."),
        m(1, "10. Les lipides sont digérés principalement grâce :", "10. Fats are mainly digested thanks to:", [w("à la bile et aux lipases", "bile and lipases"), w("à l'amylase", "amylase"), w("à la pepsine seule", "pepsin alone"), w("à l'insuline", "insulin")], 0, "La bile émulsionne les graisses, les lipases les hydrolysent.", "Bile emulsifies fats, lipases break them down."),
      ]),
    ]),
    P("Partie II – Microbes et défenses", "Part II – Microbes and defences", [
      B("CX.SVT.IMMUNITE", "Immunité et maladies", "Immunity and disease", "", "", [
        m(1, "11. Les anticorps sont produits par :", "11. Antibodies are made by:", [w("les lymphocytes B (plasmocytes)", "B lymphocytes (plasma cells)"), w("les globules rouges", "red blood cells"), w("les plaquettes", "platelets"), w("les neurones", "neurons")], 0, "Les lymphocytes B se transforment en plasmocytes sécréteurs d'anticorps.", "B lymphocytes turn into antibody-secreting plasma cells."),
        m(1, "12. Le VIH détruit principalement :", "12. HIV mainly destroys:", [w("les lymphocytes T4 (CD4)", "CD4 T lymphocytes"), w("les globules rouges", "red blood cells"), w("les cellules du foie", "liver cells"), w("les os", "bones")], 0, "La chute des T4 affaiblit l'immunité.", "The fall in CD4 cells weakens immunity."),
        m(1, "13. Un vaccin contient :", "13. A vaccine contains:", [w("un antigène rendu inoffensif", "a harmless form of an antigen"), w("des antibiotiques", "antibiotics"), w("des anticorps du malade", "the patient's antibodies"), w("des globules rouges", "red blood cells")], 0, "Il provoque une réponse immunitaire et une mémoire.", "It triggers an immune response and memory."),
        m(1, "14. Les antibiotiques sont efficaces contre :", "14. Antibiotics work against:", [w("les bactéries", "bacteria"), w("les virus", "viruses"), w("toutes les maladies", "all diseases"), w("les allergies", "allergies")], 0, "Ils n'agissent pas sur les virus.", "They have no effect on viruses."),
        m(1, "15. Le choléra se transmet principalement par :", "15. Cholera is mainly spread through:", [w("l'eau et les aliments souillés", "dirty water and food"), w("la piqûre de moustique", "mosquito bites"), w("l'air", "the air"), w("le contact avec la peau", "skin contact")], 0, "Transmission féco-orale du vibrion cholérique.", "Faecal-oral spread of the cholera bacterium."),
      ]),
      B("CX.SVT.ECOLOGIE", "Hygiène et environnement", "Hygiene and environment", "", "", [
        m(1, "16. Le meilleur moyen de prévenir de nombreuses infections à l'hôpital est :", "16. The best way to prevent many hospital infections is:", [w("le lavage des mains", "hand washing"), w("la climatisation", "air conditioning"), w("les antibiotiques pour tous", "antibiotics for everyone"), w("la peinture des murs", "painting the walls")], 0, "L'hygiène des mains réduit fortement la transmission des germes.", "Hand hygiene greatly cuts the spread of germs."),
        m(1, "17. L'eau de Javel est utilisée comme :", "17. Bleach is used as:", [w("désinfectant", "a disinfectant"), w("médicament oral", "an oral medicine"), w("vaccin", "a vaccine"), w("aliment", "a food")], 0, "Hypochlorite de sodium : désinfectant.", "Sodium hypochlorite: a disinfectant."),
        m(1, "18. Le paludisme est causé par :", "18. Malaria is caused by:", [w("un parasite, le plasmodium", "a parasite, Plasmodium"), w("une bactérie", "a bacterium"), w("un virus", "a virus"), w("un champignon", "a fungus")], 0, "Le plasmodium est transmis par l'anophèle femelle.", "Plasmodium is spread by the female Anopheles."),
        m(1, "19. La moustiquaire imprégnée protège surtout contre :", "19. Treated bed nets mainly protect against:", [w("le paludisme", "malaria"), w("la tuberculose", "tuberculosis"), w("le choléra", "cholera"), w("la rougeole", "measles")], 0, "Elle empêche les piqûres d'anophèles la nuit.", "It stops Anopheles bites at night."),
        m(1, "20. Les déchets piquants (aiguilles) doivent être jetés dans :", "20. Sharp waste (needles) must go into:", [w("un collecteur rigide spécial", "a special rigid container"), w("une poubelle ordinaire", "an ordinary bin"), w("un sac en plastique", "a plastic bag"), w("les toilettes", "the toilet")], 0, "Le collecteur rigide évite les piqûres accidentelles.", "A rigid container prevents needle-stick injuries."),
      ]),
    ]),
  ]),
  S("paper-ide-cg-1", "IDE", "CG", 120, "Concours IDE (infirmiers) – Culture générale et calculs (2 h), sujet type", "Nursing (IDE) entrance exam – General knowledge and calculations (2 h), model paper", [
    P("Partie I – Santé publique", "Part I – Public health", [
      B("CX.CG.SANTE_PUBLIQUE", "Questions à choix multiple", "Multiple-choice questions", "", "", [
        m(1, "1. L'Organisation mondiale de la santé siège à :", "1. The World Health Organization is based in:", ["Genève", "New York", "Paris", "Nairobi"], 0, "L'OMS, créée en 1948, siège à Genève.", "WHO, founded in 1948, is based in Geneva."),
        m(1, "2. Le PEV (Programme élargi de vaccination) vise surtout :", "2. The EPI (Expanded Programme on Immunization) mainly targets:", [w("les enfants et les femmes enceintes", "children and pregnant women"), w("les personnes âgées seulement", "only the elderly"), w("les animaux", "animals"), w("les touristes", "tourists")], 0, "Vaccination des nourrissons et des femmes enceintes.", "Vaccinating infants and pregnant women."),
        m(1, "3. La Journée mondiale de la santé est célébrée le :", "3. World Health Day is held on:", ["7 avril", "1er décembre", "8 mars", "5 juin"], 0, "Anniversaire de la création de l'OMS (1948).", "Anniversary of WHO's founding (1948)."),
        m(1, "4. Le secret professionnel interdit à l'infirmier :", "4. Professional confidentiality forbids a nurse to:", [w("de divulguer les informations sur un patient", "disclose information about a patient"), w("de soigner un patient", "treat a patient"), w("de travailler la nuit", "work at night"), w("de porter une blouse", "wear a gown")], 0, "Les informations médicales sont confidentielles.", "Medical information is confidential."),
      ]),
      B("CX.CG.SANTE_PUBLIQUE", "Question de réflexion", "Short essay", "", "", [
        es(2, "En 15 lignes environ, expliquez le rôle de l'infirmier dans la prévention des maladies au sein de la communauté.",
          "In about 15 lines, explain the nurse's role in preventing disease in the community.",
          court(5, 3),
          ["Rôle : éducation pour la santé (hygiène, nutrition, eau potable), vaccination, dépistage, suivi des femmes enceintes et des enfants, sensibilisation contre le paludisme et le VIH.", "Qualités : écoute, discrétion, rigueur ; exemples précis et texte organisé."],
          ["Role: health education (hygiene, nutrition, safe water), vaccination, screening, follow-up of pregnant women and children, awareness on malaria and HIV.", "Qualities: listening, discretion, rigour; precise examples and organised text."]),
      ]),
    ]),
    P("Partie II – Calculs professionnels", "Part II – Professional calculations", [
      B("CX.MATH.CALCUL_SANTE", "Calculs de doses", "Dose calculations", "", "", [
        n(3, 1, "1. Un médecin prescrit 15 mg/kg d'un médicament à un enfant de 20 kg. Calcule la dose, en mg.", "1. A doctor prescribes 15 mg/kg of a drug for a 20 kg child. Compute the dose, in mg.", 300,
          ["15 × 20 = 300 mg."], ["15 × 20 = 300 mg."]),
        n(3, 2, "2. Un sirop contient 250 mg pour 5 mL. Quel volume faut-il pour 300 mg, en mL ?", "2. A syrup holds 250 mg per 5 mL. What volume gives 300 mg, in mL?", 6,
          ["50 mg par mL.", "300/50 = 6 mL."], ["50 mg per mL.", "300/50 = 6 mL."]),
        n(2, 2, "3. Une perfusion de 1 000 mL doit passer en 8 h. Calcule le débit, en mL/h.", "3. A 1,000 mL drip must run over 8 h. Compute the rate, in mL/h.", 125,
          ["1 000/8 = 125 mL/h."], ["1,000/8 = 125 mL/h."]),
      ]),
    ]),
  ]),
];

export const PAPERS_CONCOURS_2: PaperSeed[] = [
  ...ESSEC, ...ESSTIC, ...ENAM, ...IRIC, ...ENSET, ...ISSEA, ...IFORD, ...ENSAI, ...IIA,
  ...INJS, ...POLICE, ...GENDARMERIE, ...DOUANES, ...ENIEG, ...IDE,
];
