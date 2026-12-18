// Sujets type concours (kind PAPER, exam = code du concours) : une épreuve blanche par épreuve réelle relevée dans
// docs/sources/concours.md, docs/sources/scan/concours.md et docs/sources/scan/banques-1.md (§ 2, concours).
// QCM massifs groupés par thème, ou épreuves rédigées en ESSAY avec grille. Contenus 100 % originaux, bilingues.
// Les points des titres (blocs et parties) sont calculés à partir des questions : ils restent justes si on retouche.
// Identifiants : paper-<concours>-<matière>-<n>.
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
// Plan complexe, 1 unité = 40 px, O en (100 ; 130) : A(2) = (180 ; 130), B(1 + 2i) = (140 ; 50), C(1 − 2i) = (140 ; 210).
const FIG_ENSP_CPLX: Fig = {
  svg: SVG(280, 250, `<g stroke="#0f172a" stroke-width="1.2"><line x1="20" y1="130" x2="265" y2="130"/><line x1="100" y1="240" x2="100" y2="15"/><line x1="96" y1="90" x2="104" y2="90"/><line x1="140" y1="126" x2="140" y2="134"/></g><polygon points="180,130 140,50 140,210" fill="none" stroke="#047857" stroke-width="2"/><g fill="#0f172a"><circle cx="180" cy="130" r="3"/><circle cx="140" cy="50" r="3"/><circle cx="140" cy="210" r="3"/><text x="186" y="125">A</text><text x="146" y="46">B</text><text x="146" y="226">C</text><text x="86" y="146">O</text><text x="255" y="146">x</text><text x="106" y="24">y</text><text x="86" y="94">1</text><text x="122" y="146">1</text></g>`),
  altFr: "Repère orthonormé d'origine O (unité : 1 carreau de 40 px). Points A d'affixe 2, B d'affixe 1 + 2i et C d'affixe 1 − 2i, reliés en triangle.",
  altEn: "Orthonormal frame with origin O. Points A (affix 2), B (affix 1 + 2i) and C (affix 1 − 2i), joined as a triangle.",
};
// Plan incliné : base horizontale 260 px, hauteur 150 px, donc tan α = 150/260 ≈ 0,577 et α = 30°.
const FIG_ENSP_PLAN: Fig = {
  svg: SVG(480, 220, `<polygon points="80,30 80,180 340,180" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/><line x1="340" y1="180" x2="470" y2="180" stroke="#0f172a" stroke-width="1.5"/><g transform="translate(92,26) rotate(30)"><rect x="0" y="-22" width="30" height="20" fill="#047857"/></g><path d="M300,180 A40,40 0 0 1 305,160" fill="none" stroke="#0f172a"/><g fill="#0f172a"><text x="62" y="28">A</text><text x="336" y="200">B</text><text x="466" y="200">C</text><text x="268" y="172">α = 30°</text><text x="160" y="72">AB = 2,5 m</text><text x="370" y="170">sol horizontal</text></g>`),
  altFr: "Plan incliné AB de 2,5 m faisant un angle α = 30° avec l'horizontale ; un solide (rectangle vert) est posé en A, au sommet. En B, la piste se prolonge par un sol horizontal BC.",
  altEn: "Inclined plane AB, 2.5 m long, at α = 30° to the horizontal; a block (green rectangle) sits at the top A. At B the track continues as horizontal ground BC.",
};
// Circuit RLC série alimenté par un générateur de tension sinusoïdale.
const FIG_RLC: Fig = {
  svg: SVG(440, 210, `<g stroke="#0f172a" stroke-width="1.5" fill="none"><polyline points="40,92 40,40 100,40"/><rect x="100" y="30" width="60" height="20"/><line x1="160" y1="40" x2="200" y2="40"/><path d="M200,40 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0 a10,10 0 0 1 20,0"/><line x1="260" y1="40" x2="320" y2="40"/><line x1="320" y1="24" x2="320" y2="56"/><line x1="330" y1="24" x2="330" y2="56"/><polyline points="330,40 400,40 400,180 40,180 40,128"/><circle cx="40" cy="110" r="18"/><path d="M30,110 q5,-8 10,0 t10,0"/></g><g fill="#0f172a"><text x="104" y="22">R = 30 Ω</text><text x="200" y="22">L = 0,8 H</text><text x="296" y="76">C = 250 µF</text><text x="66" y="115">u(t)</text></g><rect x="100" y="30" width="60" height="20" fill="#047857" opacity="0.25"/>`),
  altFr: "Circuit série : générateur de tension sinusoïdale u(t), résistor R = 30 Ω, bobine d'inductance L = 0,8 H (résistance négligeable) et condensateur C = 250 µF.",
  altEn: "Series circuit: sinusoidal generator u(t), resistor R = 30 Ω, coil L = 0.8 H (negligible resistance) and capacitor C = 250 µF.",
};
// Tétraèdre OABC en perspective : x → (−35 ; +25) px, y → (+60 ; 0) px, z → (0 ; −45) px par unité, O en (150 ; 200).
const FIG_TETRA: Fig = {
  svg: SVG(340, 270, `<g stroke="#0f172a" stroke-width="1.2"><line x1="150" y1="200" x2="73" y2="255"/><line x1="150" y1="200" x2="325" y2="200"/><line x1="150" y1="200" x2="150" y2="25"/></g><polygon points="115,225 270,200 150,65" fill="#047857" fill-opacity="0.15" stroke="#047857" stroke-width="2"/><g fill="#0f172a"><circle cx="115" cy="225" r="3"/><circle cx="270" cy="200" r="3"/><circle cx="150" cy="65" r="3"/><text x="98" y="222">A</text><text x="270" y="218">B</text><text x="158" y="62">C</text><text x="136" y="196">O</text><text x="66" y="250">x</text><text x="318" y="194">y</text><text x="158" y="32">z</text></g>`),
  altFr: "Repère de l'espace (O ; x, y, z) en perspective. Points A(1 ; 0 ; 0) sur l'axe des x, B(0 ; 2 ; 0) sur l'axe des y et C(0 ; 0 ; 3) sur l'axe des z ; le triangle ABC est grisé en vert.",
  altEn: "Space frame (O; x, y, z) in perspective. Points A(1; 0; 0) on the x-axis, B(0; 2; 0) on the y-axis and C(0; 0; 3) on the z-axis; triangle ABC is shaded green.",
};
// Similitude : 1 unité = 40 px, O en (60 ; 170) ; Ω(2i) = (60 ; 90) ; O' = s(O) = 2 = (140 ; 170).
const FIG_SIMIL: Fig = {
  svg: SVG(240, 220, `<g stroke="#0f172a" stroke-width="1.2"><line x1="20" y1="170" x2="225" y2="170"/><line x1="60" y1="205" x2="60" y2="20"/></g><g stroke="#047857" stroke-width="2"><line x1="60" y1="90" x2="60" y2="170"/><line x1="60" y1="90" x2="140" y2="170"/></g><path d="M60,120 A30,30 0 0 0 81,111" fill="none" stroke="#0f172a"/><g fill="#0f172a"><circle cx="60" cy="90" r="3"/><circle cx="140" cy="170" r="3"/><circle cx="60" cy="170" r="3"/><text x="66" y="86">Ω (2i)</text><text x="44" y="186">O</text><text x="136" y="188">O′ (2)</text><text x="66" y="140">θ</text><text x="214" y="186">x</text><text x="66" y="28">y</text></g>`),
  altFr: "Plan complexe : le centre Ω d'affixe 2i, l'origine O et son image O′ d'affixe 2. Les segments ΩO et ΩO′ sont tracés, l'angle θ entre eux est marqué.",
  altEn: "Complex plane: centre Ω with affix 2i, origin O and its image O′ with affix 2. Segments ΩO and ΩO′ are drawn and the angle θ between them is marked.",
};
// Oscillateur horizontal : ressort de raideur k, solide de masse m, origine O à l'équilibre.
const FIG_RESSORT: Fig = {
  svg: SVG(360, 170, `<g stroke="#0f172a" stroke-width="1.5" fill="none"><line x1="30" y1="40" x2="30" y2="120"/><line x1="30" y1="120" x2="340" y2="120"/><polyline points="30,100 50,100 60,88 75,112 90,88 105,112 120,88 135,112 150,88 165,112 175,100 200,100"/><line x1="225" y1="145" x2="330" y2="145"/><path d="M322,141 L330,145 L322,149"/></g><rect x="200" y="80" width="50" height="40" fill="#047857"/><g fill="#0f172a"><text x="100" y="76">k = 40 N/m</text><text x="208" y="72">m = 100 g</text><text x="221" y="162">O</text><text x="334" y="160">x</text></g><line x1="225" y1="140" x2="225" y2="150" stroke="#0f172a"/>`),
  altFr: "Ressort horizontal de raideur k = 40 N/m fixé à un mur, relié à un solide de masse m = 100 g qui glisse sans frottement ; l'axe Ox a pour origine O la position d'équilibre du centre du solide.",
  altEn: "Horizontal spring of stiffness k = 40 N/m fixed to a wall, attached to a 100 g block sliding without friction; the x-axis has its origin O at the block's equilibrium position.",
};

// ─── ENSP Yaoundé : 2 épreuves de maths et 2 de physique, 3 h, problèmes (programme 1re-Tle C/D) ─────────────
const ENSP: PaperSeed[] = [
  S("paper-ensp-math-1", "ENSP", "MATH", 180, "Concours ENSP Yaoundé – Mathématiques, épreuve 1 (3 h), sujet type", "ENSP Yaoundé entrance exam – Mathematics, paper 1 (3 h), model paper", [
    P("Problèmes – calculatrice non programmable autorisée", "Problems – non-programmable calculator allowed", [
      B("MATH.COMPLEXES", "Exercice 1 – Nombres complexes", "Exercise 1 – Complex numbers",
        "On considère le polynôme P(z) = z³ − 4z² + 9z − 10. Dans le plan complexe (figure ci-dessous), on note A, B et C les points d'affixes 2, 1 + 2i et 1 − 2i.",
        "Consider the polynomial P(z) = z³ − 4z² + 9z − 10. In the complex plane (figure below), A, B and C are the points with affixes 2, 1 + 2i and 1 − 2i.",
        [
          n(1, 1, "1° 2 est racine de P. On écrit P(z) = (z − 2)(z² + az + b). Donne la valeur de b.", "1° 2 is a root of P. Write P(z) = (z − 2)(z² + az + b). Give the value of b.", 5,
            ["Le terme constant de (z − 2)(z² + az + b) vaut −2b ; il doit être égal à −10, donc b = 5 (et a = −2).", "Vérification : (z − 2)(z² − 2z + 5) = z³ − 4z² + 9z − 10."],
            ["The constant term of (z − 2)(z² + az + b) is −2b; it must equal −10, so b = 5 (and a = −2).", "Check: (z − 2)(z² − 2z + 5) = z³ − 4z² + 9z − 10."]),
          mcq({ d: 2, points: 1, fr: "2° On admet que P(z) = (z − 2)(z² − 2z + 5). Quelles sont les racines non réelles de P ?", en: "2° Assume that P(z) = (z − 2)(z² − 2z + 5). What are the non-real roots of P?", c: ["1 + 2i et 1 − 2i", "−1 + 2i et −1 − 2i", "2 + i et 2 − i", "1 + 4i et 1 − 4i"], ok: 0,
            sFr: ["Δ = 4 − 20 = −16 = (4i)².", "z = (2 ± 4i)/2 = 1 ± 2i."], sEn: ["Δ = 4 − 20 = −16 = (4i)².", "z = (2 ± 4i)/2 = 1 ± 2i."] }),
          mcq({ d: 2, points: 1, fr: "3° Quelle est la nature du triangle ABC ?", en: "3° What kind of triangle is ABC?", c: [w("isocèle en A", "isosceles at A"), w("équilatéral", "equilateral"), w("rectangle en A", "right-angled at A"), w("rectangle isocèle en B", "right isosceles at B")], ok: 0,
            sFr: ["AB = |−1 + 2i| = √5 et AC = |−1 − 2i| = √5 ; BC = |−4i| = 4.", "AB = AC ≠ BC et AB² + AC² = 10 ≠ 16 : ABC est isocèle en A, non rectangle."],
            sEn: ["AB = |−1 + 2i| = √5 and AC = |−1 − 2i| = √5; BC = |−4i| = 4.", "AB = AC ≠ BC and AB² + AC² = 10 ≠ 16: ABC is isosceles at A, not right-angled."] }),
          mcq({ d: 3, points: 2, fr: "4° Calcule Z = (z_B − z_A)/(z_C − z_A) sous forme algébrique.", en: "4° Compute Z = (z_B − z_A)/(z_C − z_A) in algebraic form.", c: ["(−3 − 4i)/5", "(3 + 4i)/5", "(−3 + 4i)/5", "i"], ok: 0,
            sFr: ["Z = (−1 + 2i)/(−1 − 2i) = (−1 + 2i)²/((−1)² + 2²).", "(−1 + 2i)² = 1 − 4i − 4 = −3 − 4i, donc Z = (−3 − 4i)/5 ; |Z| = 1 confirme AB = AC."],
            sEn: ["Z = (−1 + 2i)/(−1 − 2i) = (−1 + 2i)²/((−1)² + 2²).", "(−1 + 2i)² = 1 − 4i − 4 = −3 − 4i, so Z = (−3 − 4i)/5; |Z| = 1 confirms AB = AC."] }),
        ], FIG_ENSP_CPLX),
      B("FM.LN", "Exercice 2 – Étude de fonction et intégrales", "Exercise 2 – Function study and integrals",
        "Soit f la fonction définie sur ]0 ; +∞[ par f(x) = ln(x)/x, et, pour tout entier n ≥ 0, Iₙ = ∫₁ᵉ (ln x)ⁿ dx.",
        "Let f be defined on ]0; +∞[ by f(x) = ln(x)/x and, for every integer n ≥ 0, Iₙ = ∫₁ᵉ (ln x)ⁿ dx.",
        [
          m(1, "1° Que vaut la limite de f(x) quand x tend vers +∞ ?", "1° What is the limit of f(x) as x tends to +∞?", ["0", "+∞", "1", "−∞"], 0,
            "Par croissance comparée, ln(x)/x → 0 en +∞.", "By comparative growth, ln(x)/x → 0 as x → +∞."),
          m(2, "2° Quelle est la dérivée de f ?", "2° What is the derivative of f?", ["f′(x) = (1 − ln x)/x²", "f′(x) = (ln x − 1)/x²", "f′(x) = 1/x²", "f′(x) = (1 + ln x)/x²"], 0,
            "f′(x) = [(1/x)·x − ln x]/x² = (1 − ln x)/x².", "f′(x) = [(1/x)·x − ln x]/x² = (1 − ln x)/x²."),
          n(1, 2, "3° f admet un maximum en x = e. Donne sa valeur arrondie au millième.", "3° f has a maximum at x = e. Give its value to the nearest thousandth.", 0.368,
            ["f′ s'annule en x = e (ln e = 1), positive avant, négative après.", "f(e) = 1/e ≈ 0,368."], ["f′ vanishes at x = e (ln e = 1), positive before and negative after.", "f(e) = 1/e ≈ 0.368."], 0.001),
          n(1, 2, "4° On admet que f croît de −∞ à 1/e sur ]0 ; e] puis décroît vers 0 sur [e ; +∞[. Combien de solutions l'équation f(x) = 0,3 a-t-elle ?", "4° Assume that f increases from −∞ to 1/e on ]0; e] and then decreases towards 0 on [e; +∞[. How many solutions does f(x) = 0.3 have?", 2,
            ["0 < 0,3 < 1/e ≈ 0,368.", "Une solution sur ]0 ; e[ et une sur ]e ; +∞[ (théorème de la bijection) : 2 solutions."], ["0 < 0.3 < 1/e ≈ 0.368.", "One solution on ]0; e[ and one on ]e; +∞[ (bijection theorem): 2 solutions."]),
          n(2, 2, "5° Calcule ∫₁ᵉ f(x) dx.", "5° Compute ∫₁ᵉ f(x) dx.", 0.5,
            ["Une primitive de ln(x)/x est (ln x)²/2.", "∫₁ᵉ f(x) dx = (1² − 0²)/2 = 1/2."], ["An antiderivative of ln(x)/x is (ln x)²/2.", "∫₁ᵉ f(x) dx = (1² − 0²)/2 = 1/2."]),
          n(2, 3, "6° Une intégration par parties donne Iₙ₊₁ = e − (n + 1)Iₙ, et I₀ = e − 1. Calcule I₂ (arrondi au millième).", "6° Integration by parts gives Iₙ₊₁ = e − (n + 1)Iₙ, and I₀ = e − 1. Compute I₂ (to the nearest thousandth).", 0.718,
            ["I₁ = e − I₀ = e − (e − 1) = 1.", "I₂ = e − 2I₁ = e − 2 ≈ 0,718."], ["I₁ = e − I₀ = e − (e − 1) = 1.", "I₂ = e − 2I₁ = e − 2 ≈ 0.718."], 0.001),
        ]),
      B("MATH.PROBA", "Exercice 3 – Probabilités", "Exercise 3 – Probability",
        "Une urne contient 4 boules rouges et 6 boules blanches indiscernables au toucher. On tire simultanément 3 boules. X désigne le nombre de boules rouges tirées.",
        "An urn holds 4 red and 6 white balls, indistinguishable by touch. Three balls are drawn at once. X is the number of red balls drawn.",
        [
          n(1, 2, "1° Calcule P(X = 2).", "1° Compute P(X = 2).", 0.3,
            ["Nombre de tirages : C(10,3) = 120.", "P(X = 2) = C(4,2)·C(6,1)/120 = 6 × 6/120 = 0,3."], ["Number of draws: C(10,3) = 120.", "P(X = 2) = C(4,2)·C(6,1)/120 = 6 × 6/120 = 0.3."]),
          n(1, 2, "2° Calcule la probabilité de tirer au moins une boule rouge (arrondie au millième).", "2° Compute the probability of drawing at least one red ball (to the nearest thousandth).", 0.833,
            ["P(X = 0) = C(6,3)/120 = 20/120 = 1/6.", "P(X ≥ 1) = 1 − 1/6 = 5/6 ≈ 0,833."], ["P(X = 0) = C(6,3)/120 = 20/120 = 1/6.", "P(X ≥ 1) = 1 − 1/6 = 5/6 ≈ 0.833."], 0.001),
          n(2, 2, "3° Calcule l'espérance E(X).", "3° Compute the expectation E(X).", 1.2,
            ["Loi hypergéométrique : P(X=0) = 20/120, P(X=1) = 60/120, P(X=2) = 36/120, P(X=3) = 4/120.", "E(X) = (60 + 72 + 12)/120 = 144/120 = 1,2."],
            ["Hypergeometric law: P(X=0) = 20/120, P(X=1) = 60/120, P(X=2) = 36/120, P(X=3) = 4/120.", "E(X) = (60 + 72 + 12)/120 = 144/120 = 1.2."]),
        ]),
      B("MATH.ARITH", "Exercice 4 – Arithmétique", "Exercise 4 – Number theory", "", "",
        [
          n(1, 2, "1° Quel est le reste de la division euclidienne de 2²⁰²⁶ par 7 ?", "1° What is the remainder when 2²⁰²⁶ is divided by 7?", 2,
            ["2³ = 8 ≡ 1 (mod 7) et 2026 = 3 × 675 + 1.", "2²⁰²⁶ = (2³)⁶⁷⁵ × 2 ≡ 2 (mod 7)."], ["2³ = 8 ≡ 1 (mod 7) and 2026 = 3 × 675 + 1.", "2²⁰²⁶ = (2³)⁶⁷⁵ × 2 ≡ 2 (mod 7)."]),
          n(1, 2, "2° Calcule PGCD(1071 ; 462).", "2° Compute gcd(1071, 462).", 21,
            ["1071 = 2 × 462 + 147 ; 462 = 3 × 147 + 21 ; 147 = 7 × 21 + 0.", "Le dernier reste non nul est 21."], ["1071 = 2 × 462 + 147; 462 = 3 × 147 + 21; 147 = 7 × 21 + 0.", "The last non-zero remainder is 21."]),
          m(2, "3° Résous dans ℤ : 5x ≡ 3 (mod 7).", "3° Solve in ℤ: 5x ≡ 3 (mod 7).", ["x ≡ 2 (mod 7)", "x ≡ 3 (mod 7)", "x ≡ 5 (mod 7)", "x ≡ 6 (mod 7)"], 0,
            "L'inverse de 5 modulo 7 est 3 (5 × 3 = 15 ≡ 1), donc x ≡ 3 × 3 = 9 ≡ 2 (mod 7) ; contrôle : 5 × 2 = 10 ≡ 3.", "The inverse of 5 modulo 7 is 3 (5 × 3 = 15 ≡ 1), so x ≡ 3 × 3 = 9 ≡ 2 (mod 7); check: 5 × 2 = 10 ≡ 3."),
        ]),
    ]),
  ]),
  S("paper-ensp-phy-1", "ENSP", "PHY", 180, "Concours ENSP Yaoundé – Physique, épreuve 1 (3 h), sujet type", "ENSP Yaoundé entrance exam – Physics, paper 1 (3 h), model paper", [
    P("Problèmes – on prendra g = 10 m/s²", "Problems – take g = 10 m/s²", [
      B("PHY.MECANIQUE", "Exercice 1 – Mouvement sur un plan incliné", "Exercise 1 – Motion on an inclined plane",
        "Un solide de masse m = 2 kg est lâché sans vitesse initiale en A, au sommet du plan incliné AB représenté sur la figure ci-dessous (AB = 2,5 m, α = 30°). Les frottements sont négligeables sur AB. Sur le sol horizontal BC, le solide subit une force de frottement constante f = 4 N.",
        "A block of mass m = 2 kg is released from rest at A, the top of the inclined plane AB shown in the figure below (AB = 2.5 m, α = 30°). Friction is negligible on AB. On the horizontal ground BC, the block is subject to a constant friction force f = 4 N.",
        [
          n(2, 1, "1° Calcule l'accélération du solide sur AB, en m/s².", "1° Compute the block's acceleration on AB, in m/s².", 5,
            ["Deuxième loi de Newton projetée sur la ligne de plus grande pente : m·a = m·g·sin α.", "a = 10 × sin 30° = 5 m/s²."], ["Newton's second law along the line of greatest slope: m·a = m·g·sin α.", "a = 10 × sin 30° = 5 m/s²."]),
          n(2, 2, "2° On admet a = 5 m/s² sur AB. Calcule la vitesse du solide en B, en m/s.", "2° Take a = 5 m/s² on AB. Compute the block's speed at B, in m/s.", 5,
            ["v_B² = 2·a·AB = 2 × 5 × 2,5 = 25.", "v_B = 5 m/s."], ["v_B² = 2·a·AB = 2 × 5 × 2.5 = 25.", "v_B = 5 m/s."]),
          n(1, 1, "3° Calcule la durée du trajet AB, en s.", "3° Compute the time taken to travel AB, in s.", 1,
            ["v_B = a·t, donc t = 5/5.", "t = 1 s."], ["v_B = a·t, so t = 5/5.", "t = 1 s."]),
          n(2, 2, "4° Le solide arrive en B à 5 m/s. Calcule la distance qu'il parcourt sur BC avant de s'arrêter, en m.", "4° The block reaches B at 5 m/s. Compute the distance it travels on BC before stopping, in m.", 6.25,
            ["Décélération : a′ = f/m = 4/2 = 2 m/s².", "d = v_B²/(2a′) = 25/4 = 6,25 m (ou théorème de l'énergie cinétique : ½mv_B² = f·d)."], ["Deceleration: a′ = f/m = 4/2 = 2 m/s².", "d = v_B²/(2a′) = 25/4 = 6.25 m (or work-energy theorem: ½mv_B² = f·d)."]),
        ], FIG_ENSP_PLAN),
      B("FS.PHY.ALTERNATIF", "Exercice 2 – Circuit RLC série en régime sinusoïdal", "Exercise 2 – Series RLC circuit, sinusoidal regime",
        "Le circuit ci-dessous est alimenté par la tension u(t) = 12√2 cos(100t) (u en V, t en s). R = 30 Ω, L = 0,8 H (bobine de résistance négligeable), C = 250 µF.",
        "The circuit below is supplied with u(t) = 12√2 cos(100t) (u in V, t in s). R = 30 Ω, L = 0.8 H (coil of negligible resistance), C = 250 µF.",
        [
          n(2, 2, "1° Calcule l'impédance Z du circuit, en Ω.", "1° Compute the impedance Z of the circuit, in Ω.", 50,
            ["Lω = 0,8 × 100 = 80 Ω ; 1/(Cω) = 1/(250·10⁻⁶ × 100) = 40 Ω.", "Z = √(30² + (80 − 40)²) = √2500 = 50 Ω."], ["Lω = 0.8 × 100 = 80 Ω; 1/(Cω) = 1/(250·10⁻⁶ × 100) = 40 Ω.", "Z = √(30² + (80 − 40)²) = √2500 = 50 Ω."]),
          n(1, 1, "2° On admet Z = 50 Ω. Calcule l'intensité efficace I, en A.", "2° Take Z = 50 Ω. Compute the rms current I, in A.", 0.24,
            ["U = 12 V (valeur efficace).", "I = U/Z = 12/50 = 0,24 A."], ["U = 12 V (rms value).", "I = U/Z = 12/50 = 0.24 A."]),
          n(1, 1, "3° Calcule le facteur de puissance cos φ.", "3° Compute the power factor cos φ.", 0.6,
            ["cos φ = R/Z.", "cos φ = 30/50 = 0,6."], ["cos φ = R/Z.", "cos φ = 30/50 = 0.6."]),
          n(1, 2, "4° Calcule la puissance moyenne consommée, en W, pour I = 0,24 A.", "4° Compute the average power consumed, in W, for I = 0.24 A.", 1.728,
            ["Seul le résistor consomme : P = R·I².", "P = 30 × 0,24² = 1,728 W."], ["Only the resistor consumes power: P = R·I².", "P = 30 × 0.24² = 1.728 W."], 0.01),
          n(2, 2, "5° Calcule la pulsation de résonance ω₀, en rad/s (arrondie à 0,1).", "5° Compute the resonance angular frequency ω₀, in rad/s (to 0.1).", 70.7,
            ["ω₀ = 1/√(LC) = 1/√(0,8 × 250·10⁻⁶) = 1/√(2·10⁻⁴).", "ω₀ ≈ 1/0,014 14 ≈ 70,7 rad/s."], ["ω₀ = 1/√(LC) = 1/√(0.8 × 250·10⁻⁶) = 1/√(2·10⁻⁴).", "ω₀ ≈ 1/0.014 14 ≈ 70.7 rad/s."], 0.2),
        ], FIG_RLC),
      B("FS.PHY.CHAMP_ELEC", "Exercice 3 – Particule chargée dans un champ électrique", "Exercise 3 – Charged particle in an electric field",
        "Des électrons (e = 1,6·10⁻¹⁹ C ; m = 9,1·10⁻³¹ kg), émis sans vitesse, sont accélérés sous une tension U = 1 000 V. On néglige le poids.",
        "Electrons (e = 1.6·10⁻¹⁹ C; m = 9.1·10⁻³¹ kg), emitted at rest, are accelerated through a voltage U = 1 000 V. Weight is neglected.",
        [
          n(2, 2, "1° Calcule la vitesse acquise, en 10⁷ m/s (arrondie au centième).", "1° Compute the speed gained, in 10⁷ m/s (to the nearest hundredth).", 1.88,
            ["Théorème de l'énergie cinétique : ½mv² = eU.", "v = √(2 × 1,6·10⁻¹⁹ × 1000/9,1·10⁻³¹) ≈ 1,88·10⁷ m/s."], ["Work-energy theorem: ½mv² = eU.", "v = √(2 × 1.6·10⁻¹⁹ × 1000/9.1·10⁻³¹) ≈ 1.88·10⁷ m/s."], 0.02),
          n(1, 1, "2° Les électrons entrent ensuite entre deux plaques distantes de d = 2 cm, soumises à U′ = 400 V. Calcule le champ E, en V/m.", "2° The electrons then enter between two plates d = 2 cm apart, with U′ = 400 V across them. Compute the field E, in V/m.", 20000,
            ["E = U′/d.", "E = 400/0,02 = 20 000 V/m."], ["E = U′/d.", "E = 400/0.02 = 20 000 V/m."]),
          n(1, 1, "3° Calcule la force électrique subie par un électron, en 10⁻¹⁵ N.", "3° Compute the electric force on one electron, in 10⁻¹⁵ N.", 3.2,
            ["F = e·E.", "F = 1,6·10⁻¹⁹ × 2·10⁴ = 3,2·10⁻¹⁵ N."], ["F = e·E.", "F = 1.6·10⁻¹⁹ × 2·10⁴ = 3.2·10⁻¹⁵ N."]),
        ]),
      B("FS.PHY.PHOTON", "Exercice 4 – Effet photoélectrique", "Exercise 4 – Photoelectric effect",
        "On éclaire une cellule au césium (travail d'extraction W₀ = 1,9 eV) avec une lumière de longueur d'onde λ = 500 nm. h = 6,63·10⁻³⁴ J·s ; c = 3·10⁸ m/s ; 1 eV = 1,6·10⁻¹⁹ J.",
        "A caesium cell (work function W₀ = 1.9 eV) is lit with light of wavelength λ = 500 nm. h = 6.63·10⁻³⁴ J·s; c = 3·10⁸ m/s; 1 eV = 1.6·10⁻¹⁹ J.",
        [
          n(1, 2, "1° Calcule l'énergie d'un photon, en eV (arrondie au centième).", "1° Compute the energy of one photon, in eV (to the nearest hundredth).", 2.49,
            ["E = hc/λ = 6,63·10⁻³⁴ × 3·10⁸/5·10⁻⁷ ≈ 3,98·10⁻¹⁹ J.", "E ≈ 3,98·10⁻¹⁹/1,6·10⁻¹⁹ ≈ 2,49 eV."], ["E = hc/λ = 6.63·10⁻³⁴ × 3·10⁸/5·10⁻⁷ ≈ 3.98·10⁻¹⁹ J.", "E ≈ 3.98·10⁻¹⁹/1.6·10⁻¹⁹ ≈ 2.49 eV."], 0.02),
          n(1, 2, "2° Avec E = 2,49 eV, calcule l'énergie cinétique maximale des électrons émis, en eV.", "2° With E = 2.49 eV, compute the maximum kinetic energy of the emitted electrons, in eV.", 0.59,
            ["Relation d'Einstein : Ec max = E − W₀.", "Ec max = 2,49 − 1,9 = 0,59 eV."], ["Einstein's relation: KE max = E − W₀.", "KE max = 2.49 − 1.9 = 0.59 eV."], 0.01),
        ]),
    ]),
  ]),
];

// ─── ENS Yaoundé : épreuve 1 de spécialité (3 h, coef 4) + culture générale (2 h, coef 2), < 5/20 éliminatoire ───
const ENS_CG_PARTS = (): PaperPart[] => [
  P("Partie I – Questions à choix multiple", "Part I – Multiple-choice questions", [
    B("CG.CG.INSTITUTIONS", "Institutions et histoire du Cameroun", "Cameroon's institutions and history", "", "", [
      m(1, "La Constitution camerounaise en vigueur date du :", "Cameroon's current Constitution dates from:", ["18 janvier 1996", "20 mai 1972", "1er octobre 1961", "2 juin 1972"], 0,
        "La loi n° 96/06 du 18 janvier 1996 porte révision de la Constitution du 2 juin 1972 ; c'est le texte en vigueur (révisé en 2008).", "Law No. 96/06 of 18 January 1996 revised the Constitution of 2 June 1972; it is the text in force (amended in 2008)."),
      m(1, "Combien de membres compte le Sénat camerounais ?", "How many members does Cameroon's Senate have?", ["100", "180", "70", "150"], 0,
        "100 sénateurs : 70 élus au suffrage indirect et 30 nommés par le président de la République.", "100 senators: 70 indirectly elected and 30 appointed by the President of the Republic."),
      m(1, "La réunification du Cameroun oriental et du Cameroun méridional est intervenue le :", "The reunification of East Cameroon and Southern Cameroons took place on:", ["1er octobre 1961", "1er janvier 1960", "20 mai 1972", "11 février 1961"], 0,
        "Le 11 février 1961 est la date du plébiscite ; la réunification est effective le 1er octobre 1961.", "11 February 1961 was the plebiscite; reunification took effect on 1 October 1961."),
      m(2, "Le Conseil constitutionnel camerounais compte :", "Cameroon's Constitutional Council has:", [w("11 membres nommés pour 9 ans", "11 members appointed for 9 years"), w("9 membres nommés pour 7 ans", "9 members appointed for 7 years"), w("15 membres élus", "15 elected members"), w("7 membres à vie", "7 members for life")], 0,
        "Selon l'article 51 de la Constitution, il compte 11 membres désignés pour un mandat de 9 ans non renouvelable.", "Under Article 51 of the Constitution it has 11 members appointed for a non-renewable 9-year term."),
    ]),
    B("CG.CG.ONU", "Monde et organisations internationales", "World and international organisations", "", "", [
      m(1, "Le siège de la Commission de l'Union africaine se trouve à :", "The African Union Commission is headquartered in:", ["Addis-Abeba", "Abuja", "Durban", "Malabo"], 0,
        "L'UA, qui a succédé à l'OUA en 2002, siège à Addis-Abeba (Éthiopie).", "The AU, which succeeded the OAU in 2002, sits in Addis Ababa (Ethiopia)."),
      m(1, "Combien de membres permanents compte le Conseil de sécurité de l'ONU ?", "How many permanent members does the UN Security Council have?", ["5", "10", "15", "7"], 0,
        "15 membres dont 5 permanents disposant du droit de veto (Chine, États-Unis, France, Royaume-Uni, Russie).", "15 members, 5 of them permanent with a veto (China, France, Russia, the United Kingdom, the United States)."),
      m(2, "L'accord de Paris sur le climat a été adopté lors de la :", "The Paris climate agreement was adopted at:", ["COP21 (2015)", "COP15 (2009)", "COP3 (1997)", "COP26 (2021)"], 0,
        "La COP21 de décembre 2015 fixe l'objectif de limiter le réchauffement nettement en dessous de 2 °C.", "COP21 in December 2015 set the goal of keeping warming well below 2 °C."),
      m(1, "Quel pays ne fait PAS partie de la CEMAC ?", "Which country is NOT a CEMAC member?", ["Nigeria", "Gabon", "Tchad", "Guinée équatoriale"], 0,
        "La CEMAC regroupe le Cameroun, la Centrafrique, le Congo, le Gabon, la Guinée équatoriale et le Tchad.", "CEMAC groups Cameroon, the Central African Republic, Congo, Gabon, Equatorial Guinea and Chad."),
    ]),
    B("CS.CG.HISTOIRE_SCIENCES", "Sciences, techniques et société", "Science, technology and society", "", "", [
      m(1, "Qui a énoncé la théorie de l'évolution par la sélection naturelle ?", "Who put forward the theory of evolution by natural selection?", ["Charles Darwin", "Louis Pasteur", "Gregor Mendel", "Isaac Newton"], 0,
        "Darwin publie L'Origine des espèces en 1859.", "Darwin published On the Origin of Species in 1859."),
      m(1, "La catastrophe du lac Nyos (1986) est due à un dégagement massif de :", "The Lake Nyos disaster (1986) was caused by a massive release of:", [w("dioxyde de carbone", "carbon dioxide"), w("méthane", "methane"), w("chlore", "chlorine"), w("monoxyde de carbone", "carbon monoxide")], 0,
        "Le CO₂ accumulé au fond du lac s'est libéré et a asphyxié plus de 1 700 personnes.", "CO₂ stored at the bottom of the lake was released and suffocated over 1,700 people."),
      m(2, "Le paludisme est transmis par :", "Malaria is transmitted by:", [w("la piqûre de l'anophèle femelle", "the bite of the female Anopheles mosquito"), w("la mouche tsé-tsé", "the tsetse fly"), w("l'eau souillée", "dirty water"), w("le moustique Aedes mâle", "the male Aedes mosquito")], 0,
        "Le plasmodium est inoculé par l'anophèle femelle lors de son repas de sang.", "Plasmodium is injected by the female Anopheles during its blood meal."),
      m(1, "Le sigle TIC signifie :", "The French acronym TIC means:", [w("technologies de l'information et de la communication", "information and communication technologies"), w("techniques industrielles et commerciales", "industrial and commercial techniques"), w("transmission internationale de câbles", "international cable transmission"), w("traitement informatique centralisé", "centralised data processing")], 0,
        "TIC = technologies de l'information et de la communication (en anglais ICT).", "TIC = information and communication technologies (ICT in English)."),
    ]),
  ]),
  P("Partie II – Dissertation", "Part II – Essay", [
    B("CG.FR.DISSERTATION", "Sujet de réflexion", "Essay question", "", "", [
      es(3, "« Un enseignant ne transmet pas seulement des savoirs : il forme des citoyens. » Discutez cette affirmation en vous appuyant sur des exemples précis tirés du contexte camerounais.",
        "\"A teacher does not only pass on knowledge: he or she shapes citizens.\" Discuss this statement using precise examples from the Cameroonian context.",
        diss(2, 2, 2, 2),
        ["Introduction : amener le sujet (rôle de l'école), citer l'affirmation, poser le problème (instruire ou éduquer ?) et annoncer le plan.", "I. L'enseignant transmet des savoirs : programmes officiels, examens, compétences de base, réussite scolaire.", "II. Il forme aussi des citoyens : exemple de conduite, éducation à la citoyenneté, bilinguisme, vivre-ensemble, lutte contre la corruption et la fraude.", "Conclusion : les deux missions sont liées ; ouvrir sur la formation des enseignants (ENS)."],
        ["Introduction: lead in (the role of school), quote the statement, raise the problem (instruct or educate?) and announce the plan.", "I. The teacher passes on knowledge: official syllabuses, exams, basic skills, academic success.", "II. He or she also shapes citizens: example of conduct, citizenship education, bilingualism, living together, fight against corruption and cheating.", "Conclusion: the two missions are linked; open on teacher training (ENS)."]),
    ]),
  ]),
];

const ENS: PaperSeed[] = [
  S("paper-ens_sciences-math-1", "ENS_SCIENCES", "MATH", 180, "Concours ENS Yaoundé (maths-informatique) – Épreuve 1 de spécialité (3 h, coef 4), sujet type", "ENS Yaoundé entrance exam (maths-computing) – Paper 1, specialism (3 h, coef 4), model paper", [
    P("Algèbre et analyse", "Algebra and analysis", [
      B("MATH.SUITES", "Exercice 1 – Suite récurrente", "Exercise 1 – Recursive sequence",
        "On définit la suite (uₙ) par u₀ = 1 et uₙ₊₁ = (2uₙ + 3)/4, puis vₙ = uₙ − 3/2.",
        "The sequence (uₙ) is defined by u₀ = 1 and uₙ₊₁ = (2uₙ + 3)/4; let vₙ = uₙ − 3/2.",
        [
          n(2, 1, "1° Si (uₙ) converge, quelle est sa limite ℓ ?", "1° If (uₙ) converges, what is its limit ℓ?", 1.5,
            ["ℓ vérifie ℓ = (2ℓ + 3)/4.", "4ℓ = 2ℓ + 3, donc ℓ = 3/2."], ["ℓ satisfies ℓ = (2ℓ + 3)/4.", "4ℓ = 2ℓ + 3, so ℓ = 3/2."]),
          m(2, "2° La suite (vₙ) est géométrique. Quelle est sa raison ?", "2° (vₙ) is geometric. What is its common ratio?", ["1/2", "2", "3/4", "1/4"], 0,
            "vₙ₊₁ = (2uₙ + 3)/4 − 3/2 = (2uₙ − 3)/4 = (1/2)(uₙ − 3/2) = vₙ/2.", "vₙ₊₁ = (2uₙ + 3)/4 − 3/2 = (2uₙ − 3)/4 = (1/2)(uₙ − 3/2) = vₙ/2."),
          n(2, 2, "3° On admet vₙ = −(1/2)ⁿ⁺¹. Calcule u₃.", "3° Assume vₙ = −(1/2)ⁿ⁺¹. Compute u₃.", 1.4375,
            ["v₃ = −(1/2)⁴ = −1/16.", "u₃ = 3/2 − 1/16 = 23/16 = 1,4375."], ["v₃ = −(1/2)⁴ = −1/16.", "u₃ = 3/2 − 1/16 = 23/16 = 1.4375."]),
          n(2, 3, "4° Calcule S = v₀ + v₁ + … + v₉ (arrondie au millième).", "4° Compute S = v₀ + v₁ + … + v₉ (to the nearest thousandth).", -0.999,
            ["S = v₀ × (1 − (1/2)¹⁰)/(1 − 1/2) avec v₀ = −1/2.", "S = −(1 − 1/1024) = −1023/1024 ≈ −0,999."], ["S = v₀ × (1 − (1/2)¹⁰)/(1 − 1/2) with v₀ = −1/2.", "S = −(1 − 1/1024) = −1023/1024 ≈ −0.999."], 0.001),
        ]),
      B("FM.EQ_DIFF", "Exercice 2 – Équation différentielle", "Exercise 2 – Differential equation",
        "On considère l'équation (E) : y″ + 4y = 0.", "Consider the equation (E): y″ + 4y = 0.",
        [
          m(1, "1° Quelle est la solution générale de (E) ?", "1° What is the general solution of (E)?", ["y = A cos 2x + B sin 2x", "y = A e²ˣ + B e⁻²ˣ", "y = A cos 4x + B sin 4x", "y = (Ax + B)e⁻²ˣ"], 0,
            "Équation caractéristique r² + 4 = 0, racines ±2i : y = A cos 2x + B sin 2x.", "Characteristic equation r² + 4 = 0, roots ±2i: y = A cos 2x + B sin 2x.", 2),
          n(2, 2, "2° La solution f vérifie f(0) = 1 et f′(0) = 2. Calcule f(π/8) (arrondie au millième).", "2° The solution f satisfies f(0) = 1 and f′(0) = 2. Compute f(π/8) (to the nearest thousandth).", 1.414,
            ["f(0) = A = 1 ; f′(0) = 2B = 2, donc B = 1 et f(x) = cos 2x + sin 2x.", "f(π/8) = cos(π/4) + sin(π/4) = √2 ≈ 1,414."], ["f(0) = A = 1; f′(0) = 2B = 2, so B = 1 and f(x) = cos 2x + sin 2x.", "f(π/8) = cos(π/4) + sin(π/4) = √2 ≈ 1.414."], 0.001),
          m(2, "3° On admet f(x) = cos 2x + sin 2x. Quelle est son amplitude (valeur maximale) ?", "3° Assume f(x) = cos 2x + sin 2x. What is its amplitude (maximum value)?", ["√2", "2", "1", "1/2"], 0,
            "f(x) = √2 cos(2x − π/4), donc son maximum vaut √2.", "f(x) = √2 cos(2x − π/4), so its maximum is √2."),
        ]),
    ]),
    P("Géométrie", "Geometry", [
      B("FM.ESPACE_TLE", "Exercice 3 – Géométrie dans l'espace", "Exercise 3 – Solid geometry",
        "L'espace est muni d'un repère orthonormé (O ; i, j, k). On considère les points A(1 ; 0 ; 0), B(0 ; 2 ; 0) et C(0 ; 0 ; 3) représentés sur la figure ci-dessous.",
        "Space has an orthonormal frame (O; i, j, k). Consider the points A(1; 0; 0), B(0; 2; 0) and C(0; 0; 3) shown in the figure below.",
        [
          m(2, "1° Quelle est une équation cartésienne du plan (ABC) ?", "1° What is a Cartesian equation of the plane (ABC)?", ["6x + 3y + 2z = 6", "x + 2y + 3z = 6", "3x + 2y + z = 6", "2x + 3y + 6z = 6"], 0,
            "x/1 + y/2 + z/3 = 1, puis on multiplie par 6 : 6x + 3y + 2z = 6 ; A, B et C le vérifient.", "x/1 + y/2 + z/3 = 1, then multiply by 6: 6x + 3y + 2z = 6; A, B and C satisfy it."),
          n(2, 2, "2° Calcule la distance de O au plan (ABC) (arrondie au millième).", "2° Compute the distance from O to the plane (ABC) (to the nearest thousandth).", 0.857,
            ["d = |6·0 + 3·0 + 2·0 − 6|/√(6² + 3² + 2²) = 6/√49.", "d = 6/7 ≈ 0,857."], ["d = |6·0 + 3·0 + 2·0 − 6|/√(6² + 3² + 2²) = 6/√49.", "d = 6/7 ≈ 0.857."], 0.001),
          n(1, 1, "3° Calcule le volume du tétraèdre OABC.", "3° Compute the volume of tetrahedron OABC.", 1,
            ["Base OAB rectangle en O : aire = 1 × 2/2 = 1 ; hauteur OC = 3.", "V = 1 × 3/3 = 1 unité de volume."], ["Base OAB, right-angled at O: area = 1 × 2/2 = 1; height OC = 3.", "V = 1 × 3/3 = 1 cubic unit."]),
          n(1, 2, "4° Calcule l'aire du triangle ABC.", "4° Compute the area of triangle ABC.", 3.5,
            ["AB ∧ AC = (−1 ; 2 ; 0) ∧ (−1 ; 0 ; 3) = (6 ; 3 ; 2), de norme 7.", "Aire = 7/2 = 3,5 unités d'aire."], ["AB × AC = (−1; 2; 0) × (−1; 0; 3) = (6; 3; 2), of norm 7.", "Area = 7/2 = 3.5 square units."]),
        ], FIG_TETRA),
      B("FM.SIMILITUDES", "Exercice 4 – Similitude directe", "Exercise 4 – Direct similarity",
        "Le plan complexe est rapporté à un repère orthonormé. s est la transformation d'écriture complexe z′ = (1 + i)z + 2. La figure ci-dessous montre son centre Ω, l'origine O et son image O′.",
        "The complex plane has an orthonormal frame. s is the map with complex form z′ = (1 + i)z + 2. The figure below shows its centre Ω, the origin O and its image O′.",
        [
          m(1, "1° Quel est le rapport de s ?", "1° What is the ratio of s?", ["√2", "2", "1", "1/√2"], 0,
            "Le rapport est |1 + i| = √2.", "The ratio is |1 + i| = √2."),
          m(1, "2° Quel est l'angle θ de s ?", "2° What is the angle θ of s?", ["π/4", "π/2", "−π/4", "π/3"], 0,
            "arg(1 + i) = π/4.", "arg(1 + i) = π/4."),
          m(2, "3° Quelle est l'affixe du centre Ω ?", "3° What is the affix of the centre Ω?", ["2i", "−2i", "2", "1 + i"], 0,
            "ω = (1 + i)ω + 2 ⇔ −iω = 2 ⇔ ω = 2/(−i) = 2i.", "ω = (1 + i)ω + 2 ⇔ −iω = 2 ⇔ ω = 2/(−i) = 2i."),
        ], FIG_SIMIL),
    ]),
  ]),
  S("paper-ens_sciences-phy-1", "ENS_SCIENCES", "PHY", 180, "Concours ENS Yaoundé (physique-chimie) – Épreuve 1 de spécialité (3 h, coef 4), sujet type", "ENS Yaoundé entrance exam (physics-chemistry) – Paper 1, specialism (3 h, coef 4), model paper", [
    P("Physique", "Physics", [
      B("FS.PHY.OSC_MECA", "Exercice 1 – Oscillateur élastique", "Exercise 1 – Spring oscillator",
        "Le solide de la figure ci-dessous est écarté de 3 cm de sa position d'équilibre puis lâché sans vitesse à t = 0. Les frottements sont négligeables.",
        "The block in the figure below is pulled 3 cm from equilibrium and released from rest at t = 0. Friction is negligible.",
        [
          n(1, 1, "1° Calcule la pulsation propre ω₀, en rad/s.", "1° Compute the natural angular frequency ω₀, in rad/s.", 20,
            ["ω₀ = √(k/m).", "ω₀ = √(40/0,1) = √400 = 20 rad/s."], ["ω₀ = √(k/m).", "ω₀ = √(40/0.1) = √400 = 20 rad/s."]),
          n(2, 1, "2° Calcule la période propre T₀, en s (arrondie au millième).", "2° Compute the natural period T₀, in s (to the nearest thousandth).", 0.314,
            ["T₀ = 2π/ω₀.", "T₀ = 2π/20 ≈ 0,314 s."], ["T₀ = 2π/ω₀.", "T₀ = 2π/20 ≈ 0.314 s."], 0.002),
          n(1, 2, "3° Calcule la vitesse maximale du solide, en m/s.", "3° Compute the block's maximum speed, in m/s.", 0.6,
            ["v max = Xₘ·ω₀.", "v max = 0,03 × 20 = 0,6 m/s."], ["v max = Xₘ·ω₀.", "v max = 0.03 × 20 = 0.6 m/s."]),
          n(2, 2, "4° Calcule l'énergie mécanique de l'oscillateur, en J.", "4° Compute the mechanical energy of the oscillator, in J.", 0.018,
            ["E = ½·k·Xₘ².", "E = 0,5 × 40 × 0,03² = 0,018 J."], ["E = ½·k·Xₘ².", "E = 0.5 × 40 × 0.03² = 0.018 J."]),
        ], FIG_RESSORT),
      B("FS.PHY.INDUCTION", "Exercice 2 – Auto-induction", "Exercise 2 – Self-induction",
        "Une bobine d'inductance L = 50 mH et de résistance négligeable est parcourue par un courant dont l'intensité croît régulièrement de 0 à 2 A en 0,1 s.",
        "A coil of inductance L = 50 mH and negligible resistance carries a current that rises steadily from 0 to 2 A in 0.1 s.",
        [
          n(2, 2, "1° Calcule la valeur absolue de la f.é.m. d'auto-induction, en V.", "1° Compute the absolute value of the self-induced emf, in V.", 1,
            ["|e| = L·|di/dt| avec di/dt = 2/0,1 = 20 A/s.", "|e| = 0,05 × 20 = 1 V."], ["|e| = L·|di/dt| with di/dt = 2/0.1 = 20 A/s.", "|e| = 0.05 × 20 = 1 V."]),
          n(2, 1, "2° Calcule l'énergie emmagasinée dans la bobine quand i = 2 A, en J.", "2° Compute the energy stored in the coil when i = 2 A, in J.", 0.1,
            ["W = ½·L·i².", "W = 0,5 × 0,05 × 4 = 0,1 J."], ["W = ½·L·i².", "W = 0.5 × 0.05 × 4 = 0.1 J."]),
        ]),
    ]),
    P("Chimie", "Chemistry", [
      B("FS.CHI.DOSAGE", "Exercice 3 – Dosage d'un acide faible", "Exercise 3 – Titration of a weak acid",
        "On dose V_a = 20 mL d'une solution d'acide éthanoïque par une solution d'hydroxyde de sodium de concentration C_b = 0,1 mol/L. L'équivalence est obtenue pour V_bE = 16 mL ; à la demi-équivalence, le pH vaut 4,8.",
        "V_a = 20 mL of an ethanoic acid solution is titrated with sodium hydroxide of concentration C_b = 0.1 mol/L. Equivalence is reached at V_bE = 16 mL; at half-equivalence the pH is 4.8.",
        [
          n(2, 1, "1° Calcule la concentration C_a de l'acide, en mol/L.", "1° Compute the acid concentration C_a, in mol/L.", 0.08,
            ["À l'équivalence : C_a·V_a = C_b·V_bE.", "C_a = 0,1 × 16/20 = 0,08 mol/L."], ["At equivalence: C_a·V_a = C_b·V_bE.", "C_a = 0.1 × 16/20 = 0.08 mol/L."]),
          n(1, 1, "2° Donne le pKa du couple acide éthanoïque / ion éthanoate.", "2° Give the pKa of the ethanoic acid / ethanoate pair.", 4.8,
            ["À la demi-équivalence, [CH₃COOH] = [CH₃COO⁻].", "Donc pH = pKa = 4,8."], ["At half-equivalence, [CH₃COOH] = [CH₃COO⁻].", "So pH = pKa = 4.8."]),
          m(2, "3° À l'équivalence, la solution est :", "3° At equivalence the solution is:", [w("basique (pH > 7)", "basic (pH > 7)"), w("neutre (pH = 7)", "neutral (pH = 7)"), w("acide (pH < 7)", "acidic (pH < 7)"), w("de pH égal au pKa", "at pH equal to pKa")], 0,
            "Il reste l'ion éthanoate, base faible : la solution est basique.", "Ethanoate ions remain; being a weak base, they make the solution basic."),
        ]),
      B("FS.CHI.ESTERS", "Exercice 4 – Estérification", "Exercise 4 – Esterification",
        "On chauffe à reflux 1 mol d'acide éthanoïque et 1 mol d'éthanol avec quelques gouttes d'acide sulfurique. À l'équilibre, il s'est formé 2/3 mol d'ester. M(ester) = 88 g/mol.",
        "1 mol of ethanoic acid and 1 mol of ethanol are refluxed with a few drops of sulfuric acid. At equilibrium, 2/3 mol of ester has formed. M(ester) = 88 g/mol.",
        [
          m(1, "1° Quel est le nom de l'ester formé ?", "1° What is the name of the ester formed?", [w("éthanoate d'éthyle", "ethyl ethanoate"), w("méthanoate d'éthyle", "ethyl methanoate"), w("éthanoate de méthyle", "methyl ethanoate"), w("propanoate d'éthyle", "ethyl propanoate")], 0,
            "Acide éthanoïque + éthanol → éthanoate d'éthyle CH₃COOC₂H₅ + eau.", "Ethanoic acid + ethanol → ethyl ethanoate CH₃COOC₂H₅ + water."),
          n(2, 2, "2° Calcule la constante d'équilibre K.", "2° Compute the equilibrium constant K.", 4,
            ["À l'équilibre : ester = eau = 2/3 mol ; acide = alcool = 1/3 mol.", "K = (2/3)²/(1/3)² = 4."], ["At equilibrium: ester = water = 2/3 mol; acid = alcohol = 1/3 mol.", "K = (2/3)²/(1/3)² = 4."]),
          n(2, 1, "3° Calcule la masse d'ester obtenue, en g (arrondie à 0,1).", "3° Compute the mass of ester obtained, in g (to 0.1).", 58.7,
            ["m = n × M.", "m = (2/3) × 88 ≈ 58,7 g."], ["m = n × M.", "m = (2/3) × 88 ≈ 58.7 g."], 0.1),
          m(2, "4° Comment augmenter le rendement de cette estérification ?", "4° How can the yield of this esterification be increased?", [w("en éliminant l'eau au fur et à mesure", "by removing water as it forms"), w("en ajoutant plus de catalyseur", "by adding more catalyst"), w("en chauffant plus fort", "by heating harder"), w("en diluant le mélange", "by diluting the mixture")], 0,
            "Retirer un produit déplace l'équilibre dans le sens direct ; catalyseur et chauffage ne changent que la vitesse.", "Removing a product shifts the equilibrium forwards; catalyst and heating only change the rate."),
        ]),
    ]),
  ]),
  S("paper-ens_sciences-svt-1", "ENS_SCIENCES", "SVT", 180, "Concours ENS Yaoundé (biologie-chimie-géologie) – Épreuve 1 de spécialité (3 h, coef 4), sujet type", "ENS Yaoundé entrance exam (biology-chemistry-geology) – Paper 1, specialism (3 h, coef 4), model paper", [
    P("Partie A – Restitution et exploitation des connaissances", "Part A – Knowledge and data analysis", [
      B("SVT.GENETIQUE", "Exercice 1 – Dihybridisme", "Exercise 1 – Dihybrid cross",
        "Chez la drosophile, on croise une femelle F1 hétérozygote pour deux gènes (AaBb) avec un mâle double récessif (aabb). On obtient 420 [AB], 80 [Ab], 80 [aB] et 420 [ab].",
        "In Drosophila, an F1 female heterozygous for two genes (AaBb) is crossed with a double recessive male (aabb). The offspring are 420 [AB], 80 [Ab], 80 [aB] and 420 [ab].",
        [
          m(1, "1° Si les deux gènes étaient indépendants, quelles proportions attendrait-on ?", "1° If the two genes were independent, what proportions would be expected?", ["25 % de chaque phénotype", "9/16, 3/16, 3/16, 1/16", "50 % [AB] et 50 % [ab]", "75 % [AB] et 25 % [ab]"], 0,
            "Le test-cross d'un double hétérozygote à gènes indépendants donne 4 phénotypes équiprobables.", "A test cross of a double heterozygote with independent genes gives 4 equally likely phenotypes."),
          n(2, 2, "2° Calcule le pourcentage de recombinés.", "2° Compute the percentage of recombinants.", 16,
            ["Recombinés : [Ab] + [aB] = 160 sur 1 000.", "160/1000 × 100 = 16 %."], ["Recombinants: [Ab] + [aB] = 160 out of 1,000.", "160/1000 × 100 = 16 %."]),
          m(2, "3° Comment expliquer l'apparition des phénotypes recombinés ?", "3° How do the recombinant phenotypes arise?", [w("par crossing-over entre gènes liés lors de la méiose", "by crossing-over between linked genes during meiosis"), w("par mutation spontanée", "by spontaneous mutation"), w("par brassage interchromosomique seul", "by independent assortment alone"), w("par dominance incomplète", "by incomplete dominance")], 0,
            "Les gènes sont liés (parentaux majoritaires) ; les recombinés proviennent d'échanges entre chromatides homologues (crossing-over) en prophase I.", "The genes are linked (parental types dominate); recombinants come from exchanges between homologous chromatids (crossing-over) in prophase I."),
        ]),
      B("SVT.IMMUNO", "Exercice 2 – Immunologie", "Exercise 2 – Immunology", "", "", [
        m(1, "1° Les anticorps sont produits par :", "1° Antibodies are produced by:", [w("les plasmocytes", "plasma cells"), w("les lymphocytes T4", "T4 lymphocytes"), w("les macrophages", "macrophages"), w("les hématies", "red blood cells")], 0,
          "Les lymphocytes B activés se différencient en plasmocytes sécréteurs d'anticorps.", "Activated B lymphocytes differentiate into antibody-secreting plasma cells."),
        m(1, "2° Le VIH détruit principalement :", "2° HIV mainly destroys:", [w("les lymphocytes T4 (CD4)", "T4 (CD4) lymphocytes"), w("les lymphocytes B", "B lymphocytes"), w("les plaquettes", "platelets"), w("les neurones", "neurons")], 0,
          "Le VIH se fixe sur la molécule CD4 et détruit les LT4, chefs d'orchestre de la réponse immunitaire.", "HIV binds to CD4 and destroys T4 cells, which coordinate the immune response."),
        m(1, "3° La vaccination repose sur :", "3° Vaccination relies on:", [w("la mémoire immunitaire", "immune memory"), w("l'immunité innée seule", "innate immunity alone"), w("l'injection d'anticorps tout faits", "injecting ready-made antibodies"), w("la phagocytose seule", "phagocytosis alone")], 0,
          "Le vaccin provoque une réponse primaire qui laisse des cellules mémoire ; l'injection d'anticorps tout faits est la sérothérapie.", "A vaccine triggers a primary response that leaves memory cells; injecting ready-made antibodies is serotherapy."),
      ]),
      B("FS.SVT.PHOTOSYNTHESE", "Exercice 3 – Photosynthèse", "Exercise 3 – Photosynthesis",
        "Bilan : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. M(C) = 12, M(O) = 16, M(H) = 1 g/mol.",
        "Overall equation: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. M(C) = 12, M(O) = 16, M(H) = 1 g/mol.",
        [
          m(1, "1° Le dioxygène libéré provient :", "1° The oxygen released comes from:", [w("de l'eau (photolyse)", "water (photolysis)"), w("du CO₂", "CO₂"), w("du glucose", "glucose"), w("de l'air", "the air")], 0,
            "Les expériences à l'oxygène 18 montrent que l'O₂ vient de la photolyse de l'eau en phase claire.", "Oxygen-18 experiments show that O₂ comes from the photolysis of water in the light phase."),
          m(1, "2° La phase claire se déroule dans :", "2° The light phase takes place in:", [w("les thylakoïdes", "the thylakoids"), w("le stroma", "the stroma"), w("la mitochondrie", "the mitochondrion"), w("le cytosol", "the cytosol")], 0,
            "Les pigments et la chaîne photosynthétique sont dans les membranes des thylakoïdes.", "Pigments and the photosynthetic chain sit in the thylakoid membranes."),
          n(2, 2, "3° Quelle masse de glucose, en g, une plante peut-elle produire à partir de 264 g de CO₂ ?", "3° What mass of glucose, in g, can a plant make from 264 g of CO₂?", 180,
            ["n(CO₂) = 264/44 = 6 mol, qui donnent 1 mol de glucose.", "m = 1 × 180 = 180 g."], ["n(CO₂) = 264/44 = 6 mol, which give 1 mol of glucose.", "m = 1 × 180 = 180 g."]),
        ]),
    ]),
    P("Partie B – Exposé", "Part B – Structured essay", [
      B("FS.SVT.GLYCEMIE", "Exercice 4 – Régulation de la glycémie", "Exercise 4 – Blood glucose regulation", "", "", [
        es(3, "Dans un exposé structuré, montrez comment l'organisme maintient sa glycémie autour de 1 g/L après un repas et pendant un jeûne. Précisez les organes et les hormones en jeu, puis expliquez l'origine du diabète de type 1.",
          "In a structured essay, show how the body keeps blood glucose near 1 g/L after a meal and during fasting. State the organs and hormones involved, then explain the cause of type 1 diabetes.",
          sci(4, 3, 2),
          ["Introduction : glycémie normale ≈ 1 g/L ; système régulé (capteur, centre, effecteurs).", "Après un repas : hyperglycémie détectée par les cellules β des îlots de Langerhans → insuline → stockage du glucose (glycogène hépatique et musculaire, lipides).", "Pendant un jeûne : cellules α → glucagon → glycogénolyse hépatique et néoglucogenèse, libération de glucose.", "Diabète de type 1 : destruction auto-immune des cellules β, absence d'insuline, hyperglycémie chronique ; traitement par insuline."],
          ["Introduction: normal blood glucose ≈ 1 g/L; a regulated system (sensor, centre, effectors).", "After a meal: high glucose sensed by β cells of the islets of Langerhans → insulin → glucose stored (liver and muscle glycogen, fat).", "During fasting: α cells → glucagon → liver glycogenolysis and gluconeogenesis, glucose released.", "Type 1 diabetes: autoimmune destruction of β cells, no insulin, chronic high blood glucose; treated with insulin."]),
      ]),
    ]),
  ]),
  S("paper-ens_sciences-cg-1", "ENS_SCIENCES", "CG", 120, "Concours ENS Yaoundé – Épreuve 2 : culture générale (2 h, coef 2), sujet type", "ENS Yaoundé entrance exam – Paper 2: general knowledge (2 h, coef 2), model paper", ENS_CG_PARTS()),
  S("paper-ens_lettres-cg-1", "ENS_LETTRES", "CG", 120, "Concours ENS Yaoundé (lettres) – Épreuve 2 : culture générale (2 h, coef 2), sujet type", "ENS Yaoundé entrance exam (arts) – Paper 2: general knowledge (2 h, coef 2), model paper", ENS_CG_PARTS()),
  S("paper-ens_lettres-fr-1", "ENS_LETTRES", "FR", 180, "Concours ENS Yaoundé (lettres modernes françaises) – Épreuve 1 : langue et dissertation (3 h, coef 4), sujet type", "ENS Yaoundé entrance exam (French studies) – Paper 1: language and essay (3 h, coef 4), model paper", [
    P("Partie I – Étude de la langue", "Part I – Language study", [
      B("CG.FR.GRAMMAIRE", "Texte et compréhension", "Text and comprehension",
        "Lisez le texte suivant.\n« Chaque soir, dans la cour de ma grand-mère, les voisins venaient s'asseoir sous le manguier. On n'y lisait aucun livre, et pourtant tout le monde y apprenait quelque chose : la patience du conteur qui retient sa chute, la ruse du lièvre, la honte de l'orgueilleux. Aujourd'hui, les écrans ont remplacé le manguier. Les enfants savent davantage de choses, mais ils écoutent moins longtemps. Faut-il s'en désoler ? Je ne le crois pas. Le conte n'est pas mort : il a seulement changé de voix. À l'école de lui rendre ses veillées. »",
        "Read the following text (in French).\n\"Every evening, in my grandmother's yard, the neighbours came to sit under the mango tree. No book was read there, and yet everyone learnt something: the patience of the storyteller holding back the ending, the hare's cunning, the shame of the proud. Today screens have replaced the mango tree. Children know more things, but they listen for less time. Should we be sorry? I do not think so. The tale is not dead: it has only changed its voice. It is up to the school to give it back its evenings.\"",
        [
          m(1, "1° Quel est le thème principal du texte ?", "1° What is the main theme of the text?", [w("la transmission par le conte, d'hier à aujourd'hui", "passing on knowledge through tales, then and now"), w("la vie à la campagne", "country life"), w("les dangers d'Internet", "the dangers of the Internet"), w("la culture du manguier", "growing mango trees")], 0,
            "Le texte oppose les veillées de conte aux écrans et conclut que le conte survit autrement.", "The text contrasts storytelling evenings with screens and concludes that the tale survives in another form."),
          m(2, "2° Quelle est la position de l'auteur ?", "2° What is the author's position?", [w("nuancée et optimiste", "balanced and hopeful"), w("nostalgique et désespérée", "nostalgic and despairing"), w("indifférente", "indifferent"), w("hostile à l'école", "hostile to school")], 0,
            "« Faut-il s'en désoler ? Je ne le crois pas » : l'auteur refuse le pessimisme et confie une mission à l'école.", "\"Should we be sorry? I do not think so\": the author rejects pessimism and gives the school a mission."),
          m(2, "3° « Le conte n'est pas mort : il a seulement changé de voix. » Quelle figure de style y trouve-t-on ?", "3° \"The tale is not dead: it has only changed its voice.\" Which figure of speech is used?", [w("une personnification", "personification"), w("une comparaison", "a simile"), w("une hyperbole", "hyperbole"), w("une antithèse", "antithesis")], 0,
            "Le conte, chose abstraite, reçoit des traits humains (mourir, avoir une voix) : c'est une personnification.", "The tale, an abstract thing, is given human features (dying, having a voice): personification."),
          m(1, "4° Dans « les voisins venaient s'asseoir », le verbe venaient est conjugué à :", "4° In \"les voisins venaient s'asseoir\", the verb venaient is in the:", [w("l'imparfait de l'indicatif", "imperfect indicative"), w("le passé simple", "simple past"), w("le conditionnel présent", "present conditional"), w("le plus-que-parfait", "pluperfect")], 0,
            "Terminaison -aient, valeur d'habitude dans le passé (« chaque soir ») : imparfait.", "Ending -aient, habitual past (\"every evening\"): imperfect."),
          m(2, "5° Dans « la patience du conteur qui retient sa chute », la proposition « qui retient sa chute » est :", "5° In \"la patience du conteur qui retient sa chute\", the clause \"qui retient sa chute\" is:", [w("une subordonnée relative, complément de l'antécédent « conteur »", "a relative clause modifying the antecedent \"conteur\""), w("une subordonnée complétive", "a noun clause"), w("une subordonnée circonstancielle de cause", "an adverbial clause of cause"), w("une proposition indépendante", "an independent clause")], 0,
            "Introduite par le pronom relatif « qui », elle complète le nom « conteur ».", "Introduced by the relative pronoun \"qui\", it modifies the noun \"conteur\"."),
          m(1, "6° Quel est le synonyme le plus proche de « se désoler » dans le texte ?", "6° Which is the closest synonym of \"se désoler\" in the text?", [w("s'affliger", "to grieve"), w("se réjouir", "to rejoice"), w("s'étonner", "to be surprised"), w("se moquer", "to mock")], 0,
            "Se désoler, c'est éprouver de la peine : s'affliger.", "Se désoler means to feel sorrow: s'affliger."),
          m(1, "7° Le mot « veillées » appartient au champ lexical de :", "7° The word \"veillées\" belongs to the lexical field of:", [w("la soirée passée ensemble", "evenings spent together"), w("la surveillance", "surveillance"), w("le sommeil", "sleep"), w("la fête religieuse seulement", "religious feasts only")], 0,
            "Une veillée est une soirée de réunion et de récits, comme les soirées sous le manguier.", "A veillée is a gathering in the evening with stories, like the evenings under the mango tree."),
        ]),
    ]),
    P("Partie II – Dissertation littéraire", "Part II – Literary essay", [
      B("FL.LIT.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« L'oralité est la première bibliothèque de l'Afrique. » En vous appuyant sur des œuvres africaines que vous avez lues, vous discuterez cette affirmation.",
          "\"Orality is Africa's first library.\" Drawing on African works you have read, discuss this statement.",
          diss(4, 4, 3, 2),
          ["Introduction : amener le sujet (place de la parole dans les sociétés africaines), citer et expliquer « première bibliothèque », problématique : l'oral suffit-il à conserver et transmettre ?", "I. L'oralité conserve la mémoire : griots, épopées (Soundjata), contes et proverbes, transmission des valeurs.", "II. Limites : fragilité de la mémoire, pertes, nécessité de l'écrit ; les écrivains (Birago Diop, Hampâté Bâ) fixent l'oral par l'écriture.", "III. Dépassement : oral et écrit se complètent ; la littérature africaine moderne puise dans l'oralité.", "Conclusion : bilan nuancé, ouverture sur le numérique."],
          ["Introduction: lead in (the place of speech in African societies), quote and explain \"first library\", problem: is the spoken word enough to keep and pass on knowledge?", "I. Orality keeps memory: griots, epics (Sundiata), tales and proverbs, values passed on.", "II. Limits: memory is fragile, losses, need for writing; writers (Birago Diop, Hampâté Bâ) fix oral works in writing.", "III. Beyond: oral and written forms complement each other; modern African literature draws on orality.", "Conclusion: balanced answer, opening on digital media."]),
      ]),
    ]),
  ]),
];

// Arbre généalogique : I-1 et I-2 sains ; II-1 garçon atteint (carré plein), II-2 fille saine, II-3 garçon sain.
const FIG_PEDIGREE: Fig = {
  svg: SVG(330, 200, `<g stroke="#0f172a" stroke-width="1.5" fill="none"><rect x="85" y="30" width="30" height="30"/><circle cx="215" cy="45" r="15"/><line x1="115" y1="45" x2="200" y2="45"/><line x1="165" y1="45" x2="165" y2="90"/><line x1="70" y1="90" x2="260" y2="90"/><line x1="70" y1="90" x2="70" y2="110"/><line x1="165" y1="90" x2="165" y2="110"/><line x1="260" y1="90" x2="260" y2="110"/><circle cx="165" cy="125" r="15"/><rect x="245" y="110" width="30" height="30"/></g><rect x="55" y="110" width="30" height="30" fill="#047857" stroke="#0f172a" stroke-width="1.5"/><g fill="#0f172a"><text x="20" y="50">I</text><text x="20" y="130">II</text><text x="96" y="76">1</text><text x="211" y="76">2</text><text x="66" y="158">1</text><text x="161" y="158">2</text><text x="256" y="158">3</text><text x="20" y="188">carré = homme, cercle = femme, plein = atteint</text></g>`),
  altFr: "Arbre généalogique sur deux générations. Génération I : un homme (1) et une femme (2), tous deux sains. Génération II : un garçon atteint (1, carré plein), une fille saine (2) et un garçon sain (3).",
  altEn: "Two-generation pedigree. Generation I: a man (1) and a woman (2), both unaffected. Generation II: an affected son (1, filled square), an unaffected daughter (2) and an unaffected son (3).",
};
// Organigramme : S ← 0 ; i ← 1 ; tant que i ≤ 5 : S ← S + i × i ; i ← i + 1 ; afficher S.
const FIG_ALGO: Fig = {
  svg: SVG(300, 360, `<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#0f172a"/></marker></defs><g stroke="#0f172a" stroke-width="1.5" fill="none"><rect x="110" y="10" width="80" height="26" rx="13"/><rect x="90" y="50" width="120" height="26"/><polygon points="150,95 215,120 150,145 85,120" stroke="#047857" stroke-width="2"/><rect x="80" y="170" width="140" height="26"/><rect x="100" y="210" width="100" height="26"/><rect x="205" y="290" width="90" height="26"/><rect x="215" y="330" width="70" height="24" rx="12"/><line x1="150" y1="36" x2="150" y2="50" marker-end="url(#ar)"/><line x1="150" y1="76" x2="150" y2="95" marker-end="url(#ar)"/><line x1="150" y1="145" x2="150" y2="170" marker-end="url(#ar)"/><line x1="150" y1="196" x2="150" y2="210" marker-end="url(#ar)"/><polyline points="150,236 150,256 40,256 40,120 85,120" marker-end="url(#ar)"/><polyline points="215,120 250,120 250,290" marker-end="url(#ar)"/><line x1="250" y1="316" x2="250" y2="330" marker-end="url(#ar)"/></g><g fill="#0f172a" text-anchor="middle"><text x="150" y="28">Début</text><text x="150" y="68">S ← 0 ; i ← 1</text><text x="150" y="125">i ≤ 5 ?</text><text x="150" y="188">S ← S + i × i</text><text x="150" y="228">i ← i + 1</text><text x="250" y="308">Afficher S</text><text x="250" y="347">Fin</text><text x="166" y="162">Oui</text><text x="232" y="112">Non</text></g>`),
  altFr: "Organigramme : Début ; S ← 0 et i ← 1 ; test « i ≤ 5 ? ». Si oui : S ← S + i × i, puis i ← i + 1, et retour au test. Si non : afficher S, puis Fin.",
  altEn: "Flowchart: Start; S ← 0 and i ← 1; test \"i ≤ 5?\". If yes: S ← S + i × i, then i ← i + 1, and back to the test. If no: display S, then End.",
};
const NONE = w("Aucune réponse exacte", "No correct answer");

// ─── FMSB / examen national d'aptitude (médecine) : QCM à 5 options, bio, chimie, physique, culture générale ─────
const FMSB: PaperSeed[] = [
  S("paper-fmsb-svt-1", "FMSB", "SVT", 60, "Examen national d'aptitude (médecine) – Biologie, QCM (1 h), sujet type", "National medical entrance exam – Biology, MCQ (1 h), model paper", [
    P("Biologie – une seule meilleure réponse par question", "Biology – one best answer per question", [
      B("CS.SVT.CELLULE", "Cellule et division cellulaire", "Cell and cell division", "", "", [
        m(1, "1. La respiration cellulaire aérobie se déroule principalement dans :", "1. Aerobic respiration mainly takes place in:", [w("la mitochondrie", "the mitochondrion"), w("le ribosome", "the ribosome"), w("l'appareil de Golgi", "the Golgi apparatus"), w("le lysosome", "the lysosome"), NONE], 0,
          "Le cycle de Krebs et la chaîne respiratoire sont mitochondriaux.", "The Krebs cycle and the respiratory chain are in the mitochondrion."),
        m(1, "2. Selon le modèle de la mosaïque fluide, la membrane plasmique est :", "2. According to the fluid mosaic model, the plasma membrane is:", [w("une bicouche de phospholipides où sont insérées des protéines", "a phospholipid bilayer with embedded proteins"), w("une couche unique de protéines", "a single layer of proteins"), w("une paroi de cellulose", "a cellulose wall"), w("une double couche de glucides", "a double layer of carbohydrates"), NONE], 0,
          "Phospholipides en bicouche, protéines intrinsèques et extrinsèques, mobiles latéralement.", "A phospholipid bilayer with intrinsic and extrinsic proteins that move sideways."),
        m(1, "3. La synthèse des protéines a lieu au niveau :", "3. Protein synthesis takes place at:", [w("des ribosomes", "the ribosomes"), w("du noyau", "the nucleus"), w("des mitochondries seulement", "the mitochondria only"), w("des vacuoles", "the vacuoles"), NONE], 0,
          "La traduction de l'ARNm se fait sur les ribosomes, libres ou liés au réticulum.", "mRNA is translated on ribosomes, free or bound to the reticulum."),
        m(2, "4. Au cours de la mitose, les chromatides sœurs se séparent pendant :", "4. During mitosis, sister chromatids separate during:", [w("l'anaphase", "anaphase"), w("la prophase", "prophase"), w("la métaphase", "metaphase"), w("la télophase", "telophase"), w("l'interphase", "interphase")], 0,
          "En anaphase, la scission des centromères permet la migration des chromatides vers les pôles.", "In anaphase, centromeres split and chromatids move to the poles."),
      ]),
      B("CS.SVT.METABOLISME", "Enzymes et métabolisme", "Enzymes and metabolism", "", "", [
        m(1, "5. Une enzyme :", "5. An enzyme:", [w("abaisse l'énergie d'activation d'une réaction", "lowers the activation energy of a reaction"), w("est consommée par la réaction", "is used up by the reaction"), w("modifie l'équilibre de la réaction", "changes the reaction equilibrium"), w("agit sur tous les substrats", "acts on every substrate"), NONE], 0,
          "Catalyseur biologique spécifique, l'enzyme est régénérée et ne déplace pas l'équilibre.", "A specific biological catalyst, the enzyme is regenerated and does not shift equilibrium."),
        m(2, "6. La glycolyse :", "6. Glycolysis:", [w("se déroule dans le cytoplasme et produit un gain net de 2 ATP par glucose", "occurs in the cytoplasm with a net gain of 2 ATP per glucose"), w("se déroule dans la matrice mitochondriale", "occurs in the mitochondrial matrix"), w("exige du dioxygène", "requires oxygen"), w("produit 36 ATP", "produces 36 ATP"), NONE], 0,
          "Glucose → 2 pyruvates dans le hyaloplasme, avec un bilan net de 2 ATP et 2 NADH,H⁺, sans O₂.", "Glucose → 2 pyruvates in the cytosol, net 2 ATP and 2 NADH, without O₂."),
        m(1, "7. Le cycle de Krebs a lieu dans :", "7. The Krebs cycle takes place in:", [w("la matrice mitochondriale", "the mitochondrial matrix"), w("le cytosol", "the cytosol"), w("la membrane plasmique", "the plasma membrane"), w("le noyau", "the nucleus"), NONE], 0,
          "Les enzymes du cycle de Krebs sont dans la matrice de la mitochondrie.", "Krebs cycle enzymes are in the mitochondrial matrix."),
      ]),
      B("CS.SVT.GENETIQUE", "Génétique", "Genetics",
        "Questions 10 et 11 : la figure ci-dessous montre la transmission d'une maladie héréditaire dans une famille. On admet que le gène est porté par un autosome.",
        "Questions 10 and 11: the figure below shows how an inherited disease is passed on in a family. Assume the gene is on an autosome.",
        [
          m(1, "8. Un codon est :", "8. A codon is:", [w("un triplet de nucléotides de l'ARNm", "a triplet of mRNA nucleotides"), w("un acide aminé", "an amino acid"), w("un gène entier", "a whole gene"), w("un doublet de bases de l'ADN", "a pair of DNA bases"), NONE], 0,
            "Chaque codon de l'ARNm (3 nucléotides) code un acide aminé ou un arrêt.", "Each mRNA codon (3 nucleotides) codes for one amino acid or a stop."),
          m(1, "9. La transcription produit :", "9. Transcription produces:", [w("un ARN messager à partir de l'ADN", "a messenger RNA from DNA"), w("une protéine à partir de l'ARN", "a protein from RNA"), w("une copie de l'ADN", "a copy of DNA"), w("des acides aminés", "amino acids"), NONE], 0,
            "La transcription copie un brin d'ADN en ARNm dans le noyau ; la traduction donne la protéine.", "Transcription copies a DNA strand into mRNA in the nucleus; translation gives the protein."),
          m(2, "10. D'après l'arbre, l'allèle responsable de la maladie est :", "10. From the pedigree, the disease allele is:", [w("récessif", "recessive"), w("dominant", "dominant"), w("codominant", "codominant"), w("porté par le chromosome Y", "carried on the Y chromosome"), NONE], 0,
            "Deux parents sains ont un enfant atteint : ils portent l'allèle sans l'exprimer, il est donc récessif.", "Two unaffected parents have an affected child: they carry the allele without showing it, so it is recessive."),
          m(3, "11. Quelle est la probabilité que la fille II-2, saine, soit hétérozygote ?", "11. What is the probability that the unaffected daughter II-2 is heterozygous?", ["2/3", "1/2", "1/4", "3/4", "1"], 0,
            "Les parents sont Aa × Aa ; parmi les enfants sains (AA ou Aa), 2 sur 3 sont Aa.", "The parents are Aa × Aa; among unaffected children (AA or Aa), 2 out of 3 are Aa."),
        ], FIG_PEDIGREE),
      B("CS.SVT.PHYSIO", "Physiologie humaine", "Human physiology", "", "", [
        m(1, "12. La filtration du sang dans le rein a lieu au niveau :", "12. Blood filtration in the kidney takes place at:", [w("du glomérule (capsule de Bowman)", "the glomerulus (Bowman's capsule)"), w("de l'anse de Henlé", "the loop of Henle"), w("du tube collecteur", "the collecting duct"), w("de la vessie", "the bladder"), NONE], 0,
          "L'urine primitive se forme par filtration glomérulaire dans la capsule de Bowman.", "Primary urine forms by glomerular filtration into Bowman's capsule."),
        m(1, "13. Le ventricule gauche envoie le sang dans :", "13. The left ventricle pumps blood into:", [w("l'aorte", "the aorta"), w("l'artère pulmonaire", "the pulmonary artery"), w("la veine cave", "the vena cava"), w("les veines pulmonaires", "the pulmonary veins"), NONE], 0,
          "Le ventricule gauche alimente la grande circulation par l'aorte.", "The left ventricle supplies the systemic circulation through the aorta."),
        m(1, "14. L'hémoglobine, qui transporte le dioxygène, se trouve dans :", "14. Haemoglobin, which carries oxygen, is found in:", [w("les hématies", "red blood cells"), w("les plaquettes", "platelets"), w("le plasma seul", "plasma alone"), w("les lymphocytes", "lymphocytes"), NONE], 0,
          "Les globules rouges (hématies) contiennent l'hémoglobine.", "Red blood cells contain haemoglobin."),
        m(1, "15. La digestion chimique de l'amidon commence dans :", "15. Chemical digestion of starch begins in:", [w("la bouche", "the mouth"), w("l'estomac", "the stomach"), w("le gros intestin", "the large intestine"), w("le foie", "the liver"), NONE], 0,
          "L'amylase salivaire commence l'hydrolyse de l'amidon dans la bouche.", "Salivary amylase starts hydrolysing starch in the mouth."),
        m(1, "16. Les échanges gazeux respiratoires se font au niveau :", "16. Respiratory gas exchange takes place in:", [w("des alvéoles pulmonaires", "the pulmonary alveoli"), w("de la trachée", "the trachea"), w("des bronches", "the bronchi"), w("du diaphragme", "the diaphragm"), NONE], 0,
          "La paroi très fine des alvéoles, au contact des capillaires, permet la diffusion de O₂ et CO₂.", "The very thin alveolar wall, next to capillaries, lets O₂ and CO₂ diffuse."),
      ]),
      B("CS.SVT.NERF_HORMONES", "Nerf, muscle et hormones", "Nerve, muscle and hormones", "", "", [
        m(2, "17. Le potentiel de repos d'un neurone vaut environ :", "17. A neuron's resting potential is about:", ["−70 mV", "+70 mV", "0 mV", "−7 V", "+30 mV"], 0,
          "L'intérieur de la cellule est négatif par rapport à l'extérieur, d'environ −70 mV.", "The inside of the cell is about −70 mV relative to the outside."),
        m(2, "18. Le neurotransmetteur de la jonction neuromusculaire est :", "18. The neurotransmitter at the neuromuscular junction is:", [w("l'acétylcholine", "acetylcholine"), w("l'adrénaline", "adrenaline"), w("l'insuline", "insulin"), w("la dopamine", "dopamine"), NONE], 0,
          "L'acétylcholine libérée par le motoneurone se fixe sur les récepteurs de la fibre musculaire.", "Acetylcholine released by the motor neuron binds to receptors on the muscle fibre."),
      ]),
      B("CS.SVT.IMMUNITE", "Immunité et transfusion", "Immunity and transfusion", "", "", [
        m(1, "19. La phagocytose est réalisée par :", "19. Phagocytosis is carried out by:", [w("les macrophages et les granulocytes", "macrophages and granulocytes"), w("les hématies", "red blood cells"), w("les plasmocytes", "plasma cells"), w("les plaquettes", "platelets"), NONE], 0,
          "Les phagocytes (polynucléaires, monocytes-macrophages) englobent et digèrent les microbes.", "Phagocytes (granulocytes, monocytes-macrophages) engulf and digest microbes."),
        m(2, "20. Une personne du groupe O est dite donneur universel car ses hématies :", "20. A group O person is called a universal donor because his or her red cells:", [w("ne portent ni l'antigène A ni l'antigène B", "carry neither antigen A nor antigen B"), w("portent les antigènes A et B", "carry antigens A and B"), w("n'ont pas d'hémoglobine", "have no haemoglobin"), w("portent des anticorps anti-A et anti-B", "carry anti-A and anti-B antibodies"), NONE], 0,
          "Sans antigène A ni B, ses hématies ne sont pas agglutinées par les anticorps du receveur (hors facteur Rhésus).", "With no A or B antigen, the red cells are not agglutinated by the recipient's antibodies (Rhesus aside)."),
      ]),
    ]),
  ]),
  S("paper-fmsb-chi-1", "FMSB", "CHI", 60, "Examen national d'aptitude (médecine) – Chimie, QCM (1 h), sujet type", "National medical entrance exam – Chemistry, MCQ (1 h), model paper", [
    P("Chimie – une seule meilleure réponse par question", "Chemistry – one best answer per question", [
      B("CS.CHI.ATOMISTIQUE", "Atomistique et liaisons", "Atomic structure and bonding", "", "", [
        m(1, "51. Combien d'électrons possède l'ion Na⁺ (Z = 11) ?", "51. How many electrons does the Na⁺ ion (Z = 11) have?", ["10", "11", "12", "23", "1"], 0,
          "Na perd un électron : 11 − 1 = 10.", "Na loses one electron: 11 − 1 = 10."),
        m(1, "52. Combien de neutrons contient le noyau ³⁵₁₇Cl ?", "52. How many neutrons are in the nucleus ³⁵₁₇Cl?", ["18", "17", "35", "52", NONE], 0,
          "N = A − Z = 35 − 17 = 18.", "N = A − Z = 35 − 17 = 18."),
        m(1, "53. La configuration électronique de l'oxygène (Z = 8) est :", "53. The electron configuration of oxygen (Z = 8) is:", ["1s² 2s² 2p⁴", "1s² 2s² 2p⁶", "1s² 2s⁴ 2p²", "1s² 2p⁶", NONE], 0,
          "8 électrons : 1s² 2s² 2p⁴.", "8 electrons: 1s² 2s² 2p⁴."),
        m(1, "54. L'élément le plus électronégatif de la classification est :", "54. The most electronegative element is:", [w("le fluor", "fluorine"), w("l'oxygène", "oxygen"), w("le chlore", "chlorine"), w("le césium", "caesium"), NONE], 0,
          "L'électronégativité croît vers le haut et la droite du tableau (hors gaz nobles) : fluor.", "Electronegativity rises up and to the right (noble gases aside): fluorine."),
        m(1, "55. La liaison dans le chlorure de sodium solide est :", "55. The bond in solid sodium chloride is:", [w("ionique", "ionic"), w("covalente non polaire", "non-polar covalent"), w("métallique", "metallic"), w("hydrogène", "hydrogen"), NONE], 0,
          "Grande différence d'électronégativité : Na⁺ et Cl⁻ s'attirent électrostatiquement.", "Large electronegativity difference: Na⁺ and Cl⁻ attract electrostatically."),
        m(2, "56. La molécule d'eau a une géométrie :", "56. The water molecule is:", [w("coudée", "bent"), w("linéaire", "linear"), w("tétraédrique plane", "flat tetrahedral"), w("trigonale plane", "trigonal planar"), NONE], 0,
          "Deux doublets liants et deux non liants (VSEPR AX₂E₂) : molécule coudée, angle ≈ 104,5°.", "Two bonding and two lone pairs (VSEPR AX₂E₂): bent, angle ≈ 104.5°."),
      ]),
      B("CS.CHI.PH_TAMPONS", "pH, dilution et tampons", "pH, dilution and buffers", "", "", [
        m(1, "57. Quel est le pH d'une solution d'acide chlorhydrique à 10⁻² mol/L ?", "57. What is the pH of 10⁻² mol/L hydrochloric acid?", ["2", "12", "1", "0,01", NONE], 0,
          "Acide fort : [H₃O⁺] = 10⁻², pH = 2.", "Strong acid: [H₃O⁺] = 10⁻², pH = 2."),
        m(2, "58. Quel est le pH à 25 °C d'une solution d'hydroxyde de sodium à 10⁻³ mol/L ?", "58. What is the pH at 25 °C of 10⁻³ mol/L sodium hydroxide?", ["11", "3", "10", "13", NONE], 0,
          "[OH⁻] = 10⁻³, pOH = 3, pH = 14 − 3 = 11.", "[OH⁻] = 10⁻³, pOH = 3, pH = 14 − 3 = 11."),
        m(2, "59. Une solution tampon est :", "59. A buffer solution is:", [w("un mélange d'un acide faible et de sa base conjuguée en quantités voisines", "a mixture of a weak acid and its conjugate base in similar amounts"), w("une solution d'acide fort très diluée", "a very dilute strong acid"), w("de l'eau pure", "pure water"), w("un mélange d'acide fort et de base forte", "a mixture of a strong acid and a strong base"), NONE], 0,
          "Son pH, proche du pKa, varie peu par ajout modéré d'acide, de base ou par dilution.", "Its pH, near the pKa, changes little with moderate acid, base or dilution."),
        m(2, "60. On dilue 10 fois une solution d'acide fort de pH 3. Le nouveau pH est :", "60. A strong acid solution of pH 3 is diluted 10 times. The new pH is:", ["4", "2", "3", "30", NONE], 0,
          "[H₃O⁺] passe de 10⁻³ à 10⁻⁴ mol/L : pH = 4.", "[H₃O⁺] goes from 10⁻³ to 10⁻⁴ mol/L: pH = 4."),
      ]),
      B("CS.CHI.REDOX", "Oxydoréduction", "Redox", "", "", [
        m(2, "61. Le nombre d'oxydation du manganèse dans MnO₄⁻ est :", "61. The oxidation number of manganese in MnO₄⁻ is:", ["+7", "+4", "+2", "−1", "+6"], 0,
          "x + 4 × (−2) = −1, donc x = +7.", "x + 4 × (−2) = −1, so x = +7."),
        m(1, "62. Un oxydant est une espèce chimique capable de :", "62. An oxidant is a species able to:", [w("capter des électrons", "gain electrons"), w("céder des électrons", "lose electrons"), w("céder des protons", "give up protons"), w("capter des protons", "accept protons"), NONE], 0,
          "Oxydant + n e⁻ → réducteur.", "Oxidant + n e⁻ → reductant."),
      ]),
      B("CS.CHI.ORGANIQUE", "Chimie organique", "Organic chemistry", "", "", [
        m(2, "63. Combien d'isomères de constitution correspondent à la formule C₄H₁₀ ?", "63. How many structural isomers have the formula C₄H₁₀?", ["2", "1", "3", "4", NONE], 0,
          "Le butane et le 2-méthylpropane.", "Butane and 2-methylpropane."),
        m(2, "64. L'estérification d'un acide carboxylique par un alcool est une réaction :", "64. The esterification of a carboxylic acid by an alcohol is:", [w("lente, limitée et athermique", "slow, limited and athermic"), w("rapide et totale", "fast and complete"), w("lente et totale", "slow and complete"), w("rapide et très exothermique", "fast and strongly exothermic"), NONE], 0,
          "Elle aboutit à un équilibre (≈ 67 % pour un alcool primaire en mélange équimolaire).", "It reaches an equilibrium (≈ 67 % for a primary alcohol in an equimolar mixture)."),
        m(2, "65. Quelle masse de NaOH (M = 40 g/mol) faut-il pour préparer 250 mL de solution à 0,2 mol/L ?", "65. What mass of NaOH (M = 40 g/mol) is needed for 250 mL of 0.2 mol/L solution?", ["2 g", "8 g", "0,05 g", "20 g", NONE], 0,
          "n = 0,2 × 0,25 = 0,05 mol, m = 0,05 × 40 = 2 g.", "n = 0.2 × 0.25 = 0.05 mol, m = 0.05 × 40 = 2 g."),
      ]),
    ]),
  ]),
  S("paper-fmsb-phy-1", "FMSB", "PHY", 60, "Examen national d'aptitude (médecine) – Physique, QCM (1 h), sujet type", "National medical entrance exam – Physics, MCQ (1 h), model paper", [
    P("Physique – une seule meilleure réponse par question (g = 10 m/s²)", "Physics – one best answer per question (g = 10 m/s²)", [
      B("CS.PHY.ELEC_QCM", "Électricité et magnétisme", "Electricity and magnetism", "", "", [
        m(1, "76. Deux résistors de 6 Ω et 3 Ω sont montés en parallèle. La résistance équivalente vaut :", "76. Resistors of 6 Ω and 3 Ω are in parallel. The equivalent resistance is:", ["2 Ω", "9 Ω", "4,5 Ω", "18 Ω", NONE], 0,
          "R = 6 × 3/(6 + 3) = 2 Ω.", "R = 6 × 3/(6 + 3) = 2 Ω."),
        m(2, "77. Un fer à repasser porte « 220 V – 1 100 W ». Sa résistance vaut :", "77. An iron is rated \"220 V – 1,100 W\". Its resistance is:", ["44 Ω", "5 Ω", "0,2 Ω", "242 000 Ω", NONE], 0,
          "R = U²/P = 48 400/1 100 = 44 Ω.", "R = U²/P = 48,400/1,100 = 44 Ω."),
        m(2, "78. L'énergie stockée dans un condensateur de 10 µF chargé sous 100 V vaut :", "78. The energy stored in a 10 µF capacitor charged to 100 V is:", ["0,05 J", "0,1 J", "1 mJ", "500 J", NONE], 0,
          "W = ½CU² = 0,5 × 10⁻⁵ × 10⁴ = 0,05 J.", "W = ½CU² = 0.5 × 10⁻⁵ × 10⁴ = 0.05 J."),
        m(1, "79. D'après la loi de Lenz, le courant induit :", "79. By Lenz's law, the induced current:", [w("s'oppose par ses effets à la cause qui lui donne naissance", "opposes the cause that produces it"), w("renforce toujours le champ inducteur", "always strengthens the inducing field"), w("est toujours nul", "is always zero"), w("ne dépend pas de la vitesse de variation du flux", "does not depend on how fast the flux changes"), NONE], 0,
          "C'est l'énoncé de la loi de Lenz.", "That is the statement of Lenz's law."),
        m(2, "80. Un proton entre perpendiculairement dans un champ magnétique uniforme. Son mouvement est :", "80. A proton enters a uniform magnetic field at right angles. Its motion is:", [w("circulaire uniforme", "uniform circular"), w("rectiligne uniformément accéléré", "uniformly accelerated in a straight line"), w("parabolique", "parabolic"), w("rectiligne uniforme", "uniform in a straight line"), NONE], 0,
          "La force de Lorentz, perpendiculaire à la vitesse, ne travaille pas : vitesse constante, trajectoire circulaire.", "The Lorentz force, perpendicular to velocity, does no work: constant speed, circular path."),
      ]),
      B("CS.PHY.MECA_QCM", "Mécanique", "Mechanics", "", "", [
        m(1, "81. Un objet tombe en chute libre sans vitesse initiale d'une hauteur de 20 m. Sa vitesse au sol vaut :", "81. An object falls freely from rest through 20 m. Its speed on reaching the ground is:", ["20 m/s", "200 m/s", "10 m/s", "400 m/s", NONE], 0,
          "v = √(2gh) = √400 = 20 m/s.", "v = √(2gh) = √400 = 20 m/s."),
        m(2, "82. La période d'un pendule simple de longueur 1 m vaut environ :", "82. The period of a 1 m simple pendulum is about:", ["2 s", "1 s", "0,5 s", "6,3 s", NONE], 0,
          "T = 2π√(L/g) = 2π√0,1 ≈ 1,99 s.", "T = 2π√(L/g) = 2π√0.1 ≈ 1.99 s."),
        m(2, "83. L'énergie cinétique d'une voiture de 1 000 kg roulant à 72 km/h vaut :", "83. The kinetic energy of a 1,000 kg car at 72 km/h is:", ["200 kJ", "2 592 kJ", "36 kJ", "20 kJ", NONE], 0,
          "72 km/h = 20 m/s ; Ec = ½ × 1000 × 400 = 200 000 J.", "72 km/h = 20 m/s; KE = ½ × 1000 × 400 = 200,000 J."),
      ]),
      B("CS.PHY.OPTIQUE_OEIL", "Ondes et optique", "Waves and optics", "", "", [
        m(1, "84. Un son de fréquence 680 Hz se propage à 340 m/s. Sa longueur d'onde vaut :", "84. A 680 Hz sound travels at 340 m/s. Its wavelength is:", ["0,5 m", "2 m", "231 200 m", "1 020 m", NONE], 0,
          "λ = v/f = 340/680 = 0,5 m.", "λ = v/f = 340/680 = 0.5 m."),
        m(1, "85. La vergence d'une lentille convergente de distance focale 20 cm vaut :", "85. The power of a converging lens of focal length 20 cm is:", ["5 δ", "20 δ", "0,05 δ", "−5 δ", NONE], 0,
          "C = 1/f′ = 1/0,20 = 5 dioptries.", "P = 1/f′ = 1/0.20 = 5 dioptres."),
        m(1, "86. La myopie se corrige avec :", "86. Short-sightedness is corrected with:", [w("une lentille divergente", "a diverging lens"), w("une lentille convergente", "a converging lens"), w("un prisme", "a prism"), w("un miroir plan", "a plane mirror"), NONE], 0,
          "L'œil myope est trop convergent : on diminue sa vergence avec une lentille divergente.", "The short-sighted eye converges too much: a diverging lens reduces its power."),
      ]),
      B("CS.PHY.RADIO_RX", "Radioactivité, rayons X et fluides", "Radioactivity, X-rays and fluids", "", "", [
        m(2, "87. Après 3 demi-vies, la fraction de noyaux radioactifs restants est :", "87. After 3 half-lives, the fraction of radioactive nuclei left is:", ["1/8", "1/3", "1/6", "1/9", NONE], 0,
          "(1/2)³ = 1/8.", "(1/2)³ = 1/8."),
        m(1, "88. Une particule α est :", "88. An α particle is:", [w("un noyau d'hélium ⁴₂He", "a helium nucleus ⁴₂He"), w("un électron", "an electron"), w("un photon", "a photon"), w("un neutron", "a neutron"), NONE], 0,
          "α = ⁴₂He²⁺, deux protons et deux neutrons.", "α = ⁴₂He²⁺, two protons and two neutrons."),
        m(1, "89. Les rayons X sont :", "89. X-rays are:", [w("des ondes électromagnétiques de longueur d'onde plus courte que l'ultraviolet", "electromagnetic waves shorter in wavelength than ultraviolet"), w("des ondes sonores", "sound waves"), w("des faisceaux de neutrons", "neutron beams"), w("des ondes radio", "radio waves"), NONE], 0,
          "Les rayons X (λ ≈ 10⁻¹¹ à 10⁻⁸ m) sont électromagnétiques, entre l'UV et le rayonnement γ.", "X-rays (λ ≈ 10⁻¹¹ to 10⁻⁸ m) are electromagnetic, between UV and γ rays."),
        m(2, "90. La surpression due à l'eau (ρ = 1 000 kg/m³) à 10 m de profondeur vaut :", "90. The extra pressure due to water (ρ = 1,000 kg/m³) at a depth of 10 m is:", ["10⁵ Pa", "10⁴ Pa", "10³ Pa", "10⁶ Pa", NONE], 0,
          "ΔP = ρgh = 1000 × 10 × 10 = 10⁵ Pa, soit environ 1 atmosphère.", "ΔP = ρgh = 1000 × 10 × 10 = 10⁵ Pa, about 1 atmosphere."),
      ]),
    ]),
  ]),
  S("paper-fmsb-cg-1", "FMSB", "CG", 60, "Examen national d'aptitude (médecine) – Culture générale, QCM (1 h), sujet type", "National medical entrance exam – General knowledge, MCQ (1 h), model paper", [
    P("Culture générale – une seule réponse par question", "General knowledge – one answer per question", [
      B("CG.CG.INSTITUTIONS", "Instruction civique et Cameroun", "Civics and Cameroon", "", "", [
        m(1, "1. La devise du Cameroun est :", "1. Cameroon's motto is:", ["Paix – Travail – Patrie", "Unité – Travail – Progrès", "Liberté – Égalité – Fraternité", "Union – Discipline – Travail", NONE], 0,
          "Paix – Travail – Patrie (Peace – Work – Fatherland).", "Peace – Work – Fatherland (Paix – Travail – Patrie)."),
        m(1, "2. Combien de régions compte le Cameroun ?", "2. How many regions does Cameroon have?", ["10", "8", "12", "58", NONE], 0,
          "Le Cameroun compte 10 régions (et 58 départements).", "Cameroon has 10 regions (and 58 divisions)."),
        m(1, "3. Le premier président du Cameroun indépendant est :", "3. The first president of independent Cameroon was:", ["Ahmadou Ahidjo", "John Ngu Foncha", "Ruben Um Nyobè", "André-Marie Mbida", NONE], 0,
          "Ahmadou Ahidjo, président de 1960 à 1982.", "Ahmadou Ahidjo, president from 1960 to 1982."),
        m(1, "4. Le plus long fleuve du Cameroun est :", "4. Cameroon's longest river is:", [w("la Sanaga", "the Sanaga"), w("le Wouri", "the Wouri"), w("le Nyong", "the Nyong"), w("la Bénoué", "the Benue"), NONE], 0,
          "La Sanaga, environ 900 km, la plus longue du pays.", "The Sanaga, about 900 km, the country's longest."),
      ]),
      B("CX.CG.SANTE_PUBLIQUE", "Santé et sciences", "Health and science", "", "", [
        m(1, "5. Le siège de l'Organisation mondiale de la santé (OMS) se trouve à :", "5. The World Health Organization (WHO) is headquartered in:", ["Genève", "New York", "Paris", "Addis-Abeba", NONE], 0,
          "L'OMS, créée en 1948, siège à Genève.", "WHO, set up in 1948, sits in Geneva."),
        m(1, "6. Le vaccin BCG protège contre :", "6. The BCG vaccine protects against:", [w("la tuberculose", "tuberculosis"), w("la rougeole", "measles"), w("le paludisme", "malaria"), w("la poliomyélite", "polio"), NONE], 0,
          "BCG = bacille de Calmette et Guérin, contre la tuberculose.", "BCG = Bacillus Calmette–Guérin, against tuberculosis."),
        m(1, "7. Une carence en vitamine C provoque :", "7. A lack of vitamin C causes:", [w("le scorbut", "scurvy"), w("le rachitisme", "rickets"), w("le béribéri", "beriberi"), w("le goitre", "goitre"), NONE], 0,
          "Scorbut : vitamine C ; rachitisme : vitamine D ; béribéri : B1 ; goitre : iode.", "Scurvy: vitamin C; rickets: vitamin D; beriberi: B1; goitre: iodine."),
        m(1, "8. Le choléra se transmet surtout par :", "8. Cholera spreads mainly through:", [w("l'eau et les aliments souillés", "contaminated water and food"), w("la piqûre de moustique", "mosquito bites"), w("l'air", "the air"), w("le sang", "blood"), NONE], 0,
          "Vibrio cholerae se transmet par voie fécale-orale (eau, aliments).", "Vibrio cholerae spreads by the faecal-oral route (water, food)."),
      ]),
      B("CS.INFO.NUMERATION", "Informatique", "Computing", "", "", [
        m(1, "9. Un octet contient :", "9. A byte contains:", [w("8 bits", "8 bits"), w("10 bits", "10 bits"), w("16 bits", "16 bits"), w("1 024 bits", "1,024 bits"), NONE], 0,
          "1 octet = 8 bits.", "1 byte = 8 bits."),
        m(1, "10. Quelle unité est la plus grande ?", "10. Which unit is the largest?", [w("le téraoctet", "the terabyte"), w("le gigaoctet", "the gigabyte"), w("le mégaoctet", "the megabyte"), w("le kilooctet", "the kilobyte"), NONE], 0,
          "Ko < Mo < Go < To.", "KB < MB < GB < TB."),
        m(1, "11. Lequel est un système d'exploitation ?", "11. Which is an operating system?", ["Linux", "Excel", "Google", "Word", NONE], 0,
          "Linux gère le matériel ; Excel et Word sont des logiciels d'application, Google un moteur de recherche.", "Linux manages the hardware; Excel and Word are applications, Google is a search engine."),
      ]),
      B("CG.ANG.GRAMMAR", "Anglais", "English", "", "", [
        m(1, "12. If I ___ rich, I would build a hospital in my village.", "12. If I ___ rich, I would build a hospital in my village.", ["were", "am", "will be", "have been", NONE], 0,
          "Conditionnel irréel (type 2) : if + prétérit (were), would + base verbale.", "Second conditional: if + past (were), would + base verb."),
        m(1, "13. She has lived in Bamenda ___ 2015.", "13. She has lived in Bamenda ___ 2015.", ["since", "for", "from", "during", NONE], 0,
          "Since + point de départ dans le temps, avec le present perfect.", "Since + starting point, with the present perfect."),
        m(1, "14. \"To look after\" a patient means to:", "14. \"To look after\" a patient means to:", [w("prendre soin de lui", "take care of him or her"), w("le chercher", "search for him or her"), w("le regarder de loin", "watch him or her from far away"), w("le renvoyer", "send him or her away"), NONE], 0,
          "Look after = take care of.", "Look after = take care of."),
        m(1, "15. The nurses ___ the ward when the doctor arrived.", "15. The nurses ___ the ward when the doctor arrived.", ["were cleaning", "cleans", "have cleaned", "are cleaning", NONE], 0,
          "Action en cours dans le passé, interrompue : past continuous.", "Action in progress in the past, interrupted: past continuous."),
      ]),
    ]),
  ]),
];

// ─── FASA Dschang : 4 épreuves d'1 h (sciences naturelles, chimie, mathématiques, culture générale), QCM sur 20 ──
const FASA: PaperSeed[] = [
  S("paper-fasa-svt-1", "FASA", "SVT", 60, "Concours FASA Dschang – Sciences naturelles, QCM (1 h), sujet type", "FASA Dschang entrance exam – Natural sciences, MCQ (1 h), model paper", [
    P("20 questions à choix multiple, 1 point chacune", "20 multiple-choice questions, 1 mark each", [
      B("CS.SVT.AGRO", "Production végétale et animale", "Crop and livestock production", "", "", [
        m(1, "1. Les sels minéraux du sol sont absorbés surtout par :", "1. Soil minerals are absorbed mainly by:", [w("les poils absorbants des racines", "root hairs"), w("les feuilles", "leaves"), w("les fleurs", "flowers"), w("l'écorce de la tige", "stem bark")], 0,
          "La zone pilifère des racines offre une grande surface d'absorption.", "The root-hair zone offers a large absorbing surface."),
        m(1, "2. Les légumineuses enrichissent le sol en azote grâce :", "2. Legumes enrich the soil with nitrogen thanks to:", [w("aux bactéries Rhizobium de leurs nodosités", "Rhizobium bacteria in their nodules"), w("à leurs feuilles larges", "their broad leaves"), w("aux champignons du sol", "soil fungi"), w("à la photosynthèse", "photosynthesis")], 0,
          "Les Rhizobium fixent le diazote de l'air en symbiose avec la plante.", "Rhizobium fix atmospheric nitrogen in symbiosis with the plant."),
        m(1, "3. L'estomac d'un ruminant comporte :", "3. A ruminant's stomach has:", [w("4 poches : panse, bonnet, feuillet, caillette", "4 chambers: rumen, reticulum, omasum, abomasum"), w("2 poches", "2 chambers"), w("une seule poche", "a single chamber"), w("3 poches sans caillette", "3 chambers without the abomasum")], 0,
          "La caillette est l'estomac « vrai » ; la panse héberge les micro-organismes digérant la cellulose.", "The abomasum is the \"true\" stomach; the rumen hosts cellulose-digesting microbes."),
        m(1, "4. Le bouturage est un mode de :", "4. Taking cuttings is a form of:", [w("multiplication végétative", "vegetative propagation"), w("reproduction sexuée", "sexual reproduction"), w("pollinisation", "pollination"), w("fécondation croisée", "cross-fertilisation")], 0,
          "Une bouture redonne une plante identique à la plante mère, sans graine.", "A cutting gives a plant identical to the parent, without seed."),
        m(1, "5. Dans une greffe, la partie qui fournit les racines est :", "5. In grafting, the part that provides the roots is:", [w("le porte-greffe", "the rootstock"), w("le greffon", "the scion"), w("le bourgeon", "the bud"), w("le cambium seul", "the cambium alone")], 0,
          "Le greffon (variété voulue) est fixé sur le porte-greffe enraciné.", "The scion (chosen variety) is attached to the rooted rootstock."),
        m(1, "6. La durée de gestation d'une vache est d'environ :", "6. A cow's gestation lasts about:", [w("9 mois", "9 months"), w("5 mois", "5 months"), w("21 jours", "21 days"), w("12 mois", "12 months")], 0,
          "Environ 280 jours, soit un peu plus de 9 mois.", "About 280 days, just over 9 months."),
        m(1, "7. L'incubation d'un œuf de poule dure environ :", "7. A hen's egg takes about how long to hatch?", [w("21 jours", "21 days"), w("9 jours", "9 days"), w("45 jours", "45 days"), w("3 mois", "3 months")], 0,
          "21 jours à environ 37,5 °C.", "21 days at about 37.5 °C."),
        m(2, "8. Le principal avantage de l'insémination artificielle en élevage est :", "8. The main advantage of artificial insemination in livestock farming is:", [w("diffuser largement la semence de géniteurs améliorés", "spreading the semen of improved sires widely"), w("supprimer toute maladie", "removing every disease"), w("raccourcir la gestation", "shortening gestation"), w("éviter l'alimentation des femelles", "avoiding feeding the females")], 0,
          "Un seul mâle de haute valeur génétique peut féconder un très grand nombre de femelles.", "One high-value male can sire a very large number of females."),
      ]),
      B("FS.SVT.ECOLOGIE", "Écologie et environnement", "Ecology and environment", "", "", [
        m(1, "9. Dans un écosystème, les producteurs primaires sont :", "9. In an ecosystem, the primary producers are:", [w("les végétaux chlorophylliens", "green plants"), w("les herbivores", "herbivores"), w("les décomposeurs", "decomposers"), w("les carnivores", "carnivores")], 0,
          "Ils fabriquent la matière organique par photosynthèse.", "They make organic matter by photosynthesis."),
        m(1, "10. Les décomposeurs sont surtout :", "10. Decomposers are mainly:", [w("des bactéries et des champignons", "bacteria and fungi"), w("des oiseaux", "birds"), w("des herbivores", "herbivores"), w("des plantes vertes", "green plants")], 0,
          "Ils minéralisent la matière organique morte.", "They mineralise dead organic matter."),
        m(1, "11. La lutte biologique consiste à :", "11. Biological control means:", [w("utiliser les ennemis naturels d'un ravageur", "using a pest's natural enemies"), w("pulvériser des insecticides", "spraying insecticides"), w("brûler les champs", "burning the fields"), w("arroser davantage", "watering more")], 0,
          "Exemple : coccinelles contre les pucerons.", "Example: ladybirds against aphids."),
        m(1, "12. Une conséquence directe du défrichement sur une pente est :", "12. A direct consequence of clearing a slope is:", [w("l'érosion des sols", "soil erosion"), w("l'enrichissement du sol en humus", "more humus in the soil"), w("la hausse des pluies", "more rainfall"), w("la baisse de la température du sol", "cooler soil")], 0,
          "Sans couvert végétal, le ruissellement emporte la couche arable.", "Without plant cover, run-off carries away the topsoil."),
        m(2, "13. D'un niveau trophique au suivant, la part d'énergie transmise est d'environ :", "13. From one trophic level to the next, the share of energy passed on is about:", ["10 %", "90 %", "50 %", "100 %"], 0,
          "L'essentiel est perdu en respiration, chaleur et déchets : environ 10 % seulement passe au niveau suivant.", "Most is lost through respiration, heat and waste: only about 10 % passes on."),
      ]),
      B("FS.SVT.PHOTOSYNTHESE", "Nutrition des plantes", "Plant nutrition", "", "", [
        m(2, "14. Dans une serre bien éclairée, augmenter la teneur en CO₂ de l'air :", "14. In a well-lit greenhouse, raising the CO₂ level of the air:", [w("augmente l'intensité photosynthétique", "increases the rate of photosynthesis"), w("arrête la photosynthèse", "stops photosynthesis"), w("n'a aucun effet", "has no effect"), w("augmente seulement la transpiration", "only increases transpiration")], 0,
          "Quand la lumière n'est pas limitante, le CO₂ devient le facteur limitant.", "When light is not limiting, CO₂ becomes the limiting factor."),
        m(1, "15. Les échanges gazeux de la feuille se font par :", "15. A leaf exchanges gases through:", [w("les stomates", "the stomata"), w("les nervures", "the veins"), w("la cuticule", "the cuticle"), w("le pétiole", "the petiole")], 0,
          "Les stomates s'ouvrent pour laisser entrer le CO₂ et sortir O₂ et vapeur d'eau.", "Stomata open to let CO₂ in and O₂ and water vapour out."),
        m(1, "16. La sève brute circule dans :", "16. Raw sap flows in:", [w("le xylème", "the xylem"), w("le phloème", "the phloem"), w("le parenchyme", "the parenchyma"), w("l'épiderme", "the epidermis")], 0,
          "Le xylème conduit l'eau et les sels minéraux des racines vers les feuilles.", "Xylem carries water and minerals from roots to leaves."),
        m(1, "17. Un jaunissement général des feuilles âgées d'une culture traduit souvent une carence en :", "17. General yellowing of a crop's older leaves often shows a shortage of:", [w("azote", "nitrogen"), w("sodium", "sodium"), w("chlore", "chlorine"), w("carbone", "carbon")], 0,
          "L'azote, mobile dans la plante, quitte d'abord les vieilles feuilles : chlorose.", "Nitrogen, mobile in the plant, leaves the old leaves first: chlorosis."),
      ]),
      B("SVT.GENETIQUE", "Génétique appliquée", "Applied genetics", "", "", [
        m(1, "18. On croise une variété pure à fleurs rouges (allèle dominant) avec une variété pure à fleurs blanches. La F1 a :", "18. A pure red-flowered variety (dominant allele) is crossed with a pure white-flowered one. F1 has:", [w("100 % de fleurs rouges", "100 % red flowers"), w("50 % rouges, 50 % blanches", "50 % red, 50 % white"), w("100 % de fleurs blanches", "100 % white flowers"), w("75 % rouges, 25 % blanches", "75 % red, 25 % white")], 0,
          "Tous les F1 sont Rr et expriment l'allèle dominant.", "All F1 are Rr and show the dominant allele."),
        m(1, "19. En croisant deux F1 entre eux, on obtient en F2 :", "19. Crossing two F1 plants gives in F2:", [w("3/4 rouges et 1/4 blanches", "3/4 red and 1/4 white"), w("100 % rouges", "100 % red"), w("1/2 rouges et 1/2 blanches", "1/2 red and 1/2 white"), w("1/4 rouges et 3/4 blanches", "1/4 red and 3/4 white")], 0,
          "Rr × Rr → 1 RR : 2 Rr : 1 rr, soit 3 rouges pour 1 blanche.", "Rr × Rr → 1 RR : 2 Rr : 1 rr, i.e. 3 red to 1 white."),
        m(1, "20. La vigueur supérieure des hybrides F1 s'appelle :", "20. The greater vigour of F1 hybrids is called:", [w("l'hétérosis", "heterosis"), w("la consanguinité", "inbreeding"), w("la mutation", "mutation"), w("la sélection massale", "mass selection")], 0,
          "L'hétérosis est exploitée pour le maïs hybride, par exemple.", "Heterosis is used for hybrid maize, for example."),
      ]),
    ]),
  ]),
  S("paper-fasa-chi-1", "FASA", "CHI", 60, "Concours FASA Dschang – Chimie (1 h), sujet type", "FASA Dschang entrance exam – Chemistry (1 h), model paper", [
    P("QCM et calculs courts – masses molaires : H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35,5 g/mol", "MCQ and short calculations – molar masses: H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35.5 g/mol", [
      B("CS.CHI.AGRI", "Chimie agricole", "Agricultural chemistry", "", "", [
        n(2, 1, "1. Un sac de 50 kg d'engrais NPK 15-15-15 contient quelle masse d'azote (en kg) ?", "1. A 50 kg bag of NPK 15-15-15 fertiliser contains what mass of nitrogen (in kg)?", 7.5,
          ["Le premier nombre est le pourcentage d'azote : 15 %.", "m = 0,15 × 50 = 7,5 kg."], ["The first number is the nitrogen percentage: 15 %.", "m = 0.15 × 50 = 7.5 kg."]),
        n(2, 2, "2. Calcule le pourcentage massique d'azote dans l'urée CO(NH₂)₂ (arrondi à 0,1).", "2. Compute the mass percentage of nitrogen in urea CO(NH₂)₂ (to 0.1).", 46.7,
          ["M = 12 + 16 + 2 × (14 + 2) = 60 g/mol.", "%N = 28/60 × 100 ≈ 46,7 %."], ["M = 12 + 16 + 2 × (14 + 2) = 60 g/mol.", "%N = 28/60 × 100 ≈ 46.7 %."], 0.1),
        m(1, "3. Le chaulage d'un sol sert à :", "3. Liming a soil is used to:", [w("corriger son acidité", "correct its acidity"), w("augmenter sa salinité", "raise its salinity"), w("apporter de l'azote", "add nitrogen"), w("le rendre imperméable", "make it waterproof")], 0,
          "La chaux (CaO, CaCO₃) neutralise les ions H₃O⁺ du sol.", "Lime (CaO, CaCO₃) neutralises H₃O⁺ ions in the soil."),
        n(1, 1, "4. Calcule la masse molaire du nitrate d'ammonium NH₄NO₃, en g/mol.", "4. Compute the molar mass of ammonium nitrate NH₄NO₃, in g/mol.", 80,
          ["2 N + 4 H + 3 O = 28 + 4 + 48.", "M = 80 g/mol."], ["2 N + 4 H + 3 O = 28 + 4 + 48.", "M = 80 g/mol."]),
        m(1, "5. Un sol de pH 5 est :", "5. A soil of pH 5 is:", [w("acide", "acidic"), w("basique", "basic"), w("neutre", "neutral"), w("salé", "salty")], 0,
          "pH < 7 : sol acide.", "pH < 7: acidic soil."),
        m(1, "6. Dans « engrais NPK », la lettre K désigne :", "6. In \"NPK fertiliser\", the letter K stands for:", [w("le potassium", "potassium"), w("le calcium", "calcium"), w("le carbone", "carbon"), w("le krypton", "krypton")], 0,
          "K est le symbole du potassium (kalium).", "K is the symbol for potassium (kalium)."),
      ]),
      B("CHI.MOLE", "Quantité de matière et solutions", "Amount of substance and solutions", "", "", [
        n(2, 2, "7. On dissout 5,85 g de NaCl dans l'eau pour obtenir 500 mL de solution. Calcule la concentration molaire, en mol/L.", "7. 5.85 g of NaCl is dissolved in water to make 500 mL of solution. Compute the molar concentration, in mol/L.", 0.2,
          ["M(NaCl) = 58,5 g/mol, n = 5,85/58,5 = 0,1 mol.", "C = 0,1/0,5 = 0,2 mol/L."], ["M(NaCl) = 58.5 g/mol, n = 5.85/58.5 = 0.1 mol.", "C = 0.1/0.5 = 0.2 mol/L."]),
        n(1, 1, "8. Dans les conditions normales (V_m = 22,4 L/mol), quel volume occupent 2 mol de CO₂, en L ?", "8. At STP (V_m = 22.4 L/mol), what volume do 2 mol of CO₂ occupy, in L?", 44.8,
          ["V = n × V_m.", "V = 2 × 22,4 = 44,8 L."], ["V = n × V_m.", "V = 2 × 22.4 = 44.8 L."]),
        n(1, 1, "9. CH₄ + 2 O₂ → CO₂ + 2 H₂O. Combien de moles de O₂ faut-il pour brûler 1 mol de méthane ?", "9. CH₄ + 2 O₂ → CO₂ + 2 H₂O. How many moles of O₂ are needed to burn 1 mol of methane?", 2,
          ["Coefficients stœchiométriques : 1 CH₄ pour 2 O₂.", "Il faut 2 mol de O₂."], ["Stoichiometric coefficients: 1 CH₄ for 2 O₂.", "2 mol of O₂ are needed."]),
        n(1, 1, "10. Calcule la masse de 0,5 mol d'eau, en g.", "10. Compute the mass of 0.5 mol of water, in g.", 9,
          ["M(H₂O) = 18 g/mol.", "m = 0,5 × 18 = 9 g."], ["M(H₂O) = 18 g/mol.", "m = 0.5 × 18 = 9 g."]),
        n(2, 2, "11. On dilue 100 mL d'une solution à 1 mol/L pour obtenir une solution à 0,1 mol/L. Quel est le volume final, en mL ?", "11. 100 mL of a 1 mol/L solution is diluted to 0.1 mol/L. What is the final volume, in mL?", 1000,
          ["Conservation de la matière : C₁V₁ = C₂V₂.", "V₂ = 1 × 100/0,1 = 1 000 mL."], ["Conservation of matter: C₁V₁ = C₂V₂.", "V₂ = 1 × 100/0.1 = 1,000 mL."]),
        m(1, "12. À 25 °C, une solution neutre a un pH de :", "12. At 25 °C a neutral solution has a pH of:", ["7", "0", "14", "1"], 0,
          "[H₃O⁺] = [OH⁻] = 10⁻⁷ mol/L.", "[H₃O⁺] = [OH⁻] = 10⁻⁷ mol/L."),
      ]),
      B("CHI.ORGANIQUE", "Chimie organique", "Organic chemistry", "", "", [
        m(1, "13. Le propan-2-ol est un alcool :", "13. Propan-2-ol is a:", [w("secondaire", "secondary alcohol"), w("primaire", "primary alcohol"), w("tertiaire", "tertiary alcohol"), w("aromatique", "aromatic alcohol")], 0,
          "Le carbone fonctionnel porte deux groupes carbonés.", "The functional carbon carries two carbon groups."),
        m(1, "14. La fermentation alcoolique du glucose produit :", "14. Alcoholic fermentation of glucose produces:", [w("de l'éthanol et du dioxyde de carbone", "ethanol and carbon dioxide"), w("de l'acide lactique seul", "lactic acid only"), w("du méthane", "methane"), w("de l'eau et du dioxygène", "water and oxygen")], 0,
          "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (levures, sans O₂).", "C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ (yeast, no O₂)."),
        m(1, "15. La saponification d'un corps gras par la soude donne :", "15. Saponifying a fat with sodium hydroxide gives:", [w("du savon et du glycérol", "soap and glycerol"), w("un ester et de l'eau", "an ester and water"), w("de l'éthanol", "ethanol"), w("un acide fort", "a strong acid")], 0,
          "Triglycéride + 3 NaOH → glycérol + 3 carboxylates de sodium (savon).", "Triglyceride + 3 NaOH → glycerol + 3 sodium carboxylates (soap)."),
        m(1, "16. Le groupe fonctionnel d'un acide carboxylique est :", "16. The functional group of a carboxylic acid is:", ["−COOH", "−OH", "−CHO", "−NH₂"], 0,
          "−COOH = groupe carboxyle.", "−COOH = carboxyl group."),
      ]),
    ]),
  ]),
  S("paper-fasa-math-1", "FASA", "MATH", 60, "Concours FASA Dschang – Mathématiques (1 h), sujet type", "FASA Dschang entrance exam – Mathematics (1 h), model paper", [
    P("QCM et exercices courts", "MCQ and short exercises", [
      B("CG.MATH.SUITES", "Exercice 1 – Suites et croissance d'un troupeau", "Exercise 1 – Sequences and herd growth",
        "Un éleveur de Foumban possède 200 bovins. Son troupeau augmente de 10 % par an. On note uₙ l'effectif après n années (u₀ = 200).",
        "A farmer in Foumban owns 200 cattle. The herd grows by 10 % a year. Let uₙ be the herd size after n years (u₀ = 200).",
        [
          m(1, "1° La suite (uₙ) est :", "1° The sequence (uₙ) is:", [w("géométrique de raison 1,1", "geometric with ratio 1.1"), w("arithmétique de raison 10", "arithmetic with difference 10"), w("géométrique de raison 0,1", "geometric with ratio 0.1"), w("arithmétique de raison 20", "arithmetic with difference 20")], 0,
            "Augmenter de 10 % revient à multiplier par 1,1.", "A 10 % rise means multiplying by 1.1."),
          n(2, 1, "2° Calcule u₂.", "2° Compute u₂.", 242, ["u₂ = 200 × 1,1².", "u₂ = 200 × 1,21 = 242 bovins."], ["u₂ = 200 × 1.1².", "u₂ = 200 × 1.21 = 242 cattle."]),
          n(1, 1, "3° Calcule 1 + 2 + 3 + … + 20.", "3° Compute 1 + 2 + 3 + … + 20.", 210, ["Somme des n premiers entiers : n(n + 1)/2.", "20 × 21/2 = 210."], ["Sum of the first n integers: n(n + 1)/2.", "20 × 21/2 = 210."]),
        ]),
      B("CS.MATH.ANALYSE_QCM", "Exercice 2 – Fonctions et dérivées", "Exercise 2 – Functions and derivatives", "", "", [
        m(1, "1° La dérivée de f(x) = x³ − 3x est :", "1° The derivative of f(x) = x³ − 3x is:", ["3x² − 3", "3x² − 3x", "x² − 3", "3x − 3"], 0, "(x³)′ = 3x² et (3x)′ = 3.", "(x³)′ = 3x² and (3x)′ = 3."),
        n(2, 1, "2° Quel est le minimum de g(x) = x² − 4x + 7 sur ℝ ?", "2° What is the minimum of g(x) = x² − 4x + 7 on ℝ?", 3,
          ["g′(x) = 2x − 4 s'annule en x = 2.", "g(2) = 4 − 8 + 7 = 3."], ["g′(x) = 2x − 4 vanishes at x = 2.", "g(2) = 4 − 8 + 7 = 3."]),
        m(1, "3° La limite de (2x + 1)/(x − 3) quand x tend vers +∞ est :", "3° The limit of (2x + 1)/(x − 3) as x → +∞ is:", ["2", "0", "+∞", "−1/3"], 0, "Rapport des termes de plus haut degré : 2x/x = 2.", "Ratio of leading terms: 2x/x = 2."),
      ]),
      B("CS.MATH.INTEGRALES_RAPIDES", "Exercice 3 – Intégrales et complexes", "Exercise 3 – Integrals and complex numbers", "", "", [
        n(2, 1, "1° Calcule ∫₀² 3x² dx.", "1° Compute ∫₀² 3x² dx.", 8, ["Une primitive de 3x² est x³.", "2³ − 0³ = 8."], ["An antiderivative of 3x² is x³.", "2³ − 0³ = 8."]),
        n(1, 1, "2° Calcule ∫₁ᵉ (1/x) dx.", "2° Compute ∫₁ᵉ (1/x) dx.", 1, ["Une primitive de 1/x est ln x.", "ln e − ln 1 = 1."], ["An antiderivative of 1/x is ln x.", "ln e − ln 1 = 1."]),
        n(1, 1, "3° Calcule le module de 3 + 4i.", "3° Compute the modulus of 3 + 4i.", 5, ["|3 + 4i| = √(9 + 16).", "= √25 = 5."], ["|3 + 4i| = √(9 + 16).", "= √25 = 5."]),
        m(1, "4° (1 + i)² est égal à :", "4° (1 + i)² equals:", ["2i", "2", "1 + i²", "0"], 0, "(1 + i)² = 1 + 2i + i² = 2i.", "(1 + i)² = 1 + 2i + i² = 2i."),
      ]),
      B("CG.MATH.PROBA", "Exercice 4 – Statistiques et probabilités agricoles", "Exercise 4 – Farm statistics and probability",
        "Cinq parcelles de maïs ont donné les rendements suivants (en t/ha) : 2 ; 3 ; 3 ; 4 ; 8. Par ailleurs, une graine de haricot germe avec une probabilité 0,8, indépendamment des autres.",
        "Five maize plots gave these yields (in t/ha): 2; 3; 3; 4; 8. Also, a bean seed germinates with probability 0.8, independently of the others.",
        [
          n(2, 1, "1° Calcule le rendement moyen, en t/ha.", "1° Compute the mean yield, in t/ha.", 4, ["Somme : 2 + 3 + 3 + 4 + 8 = 20.", "Moyenne = 20/5 = 4 t/ha."], ["Sum: 2 + 3 + 3 + 4 + 8 = 20.", "Mean = 20/5 = 4 t/ha."]),
          n(1, 1, "2° Donne la médiane de la série, en t/ha.", "2° Give the median of the series, in t/ha.", 3, ["Série ordonnée de 5 valeurs : la 3e valeur.", "Médiane = 3 t/ha."], ["Ordered series of 5 values: the 3rd value.", "Median = 3 t/ha."]),
          n(2, 2, "3° On sème 2 graines. Calcule la probabilité que les deux germent.", "3° Two seeds are sown. Compute the probability that both germinate.", 0.64, ["Indépendance : on multiplie.", "0,8 × 0,8 = 0,64."], ["Independence: multiply.", "0.8 × 0.8 = 0.64."]),
          n(1, 2, "4° Calcule la probabilité qu'au moins une des deux graines germe.", "4° Compute the probability that at least one of the two seeds germinates.", 0.96, ["Événement contraire : aucune ne germe, 0,2 × 0,2 = 0,04.", "1 − 0,04 = 0,96."], ["Complement: neither germinates, 0.2 × 0.2 = 0.04.", "1 − 0.04 = 0.96."]),
          m(1, "5° On lance un dé équilibré. La probabilité d'obtenir un nombre pair est :", "5° A fair die is rolled. The probability of an even number is:", ["1/2", "1/3", "1/6", "2/3"], 0, "3 cas favorables (2, 4, 6) sur 6.", "3 favourable outcomes (2, 4, 6) out of 6."),
        ]),
    ]),
  ]),
  S("paper-fasa-cg-1", "FASA", "CG", 60, "Concours FASA Dschang – Culture générale, QCM (1 h), sujet type", "FASA Dschang entrance exam – General knowledge, MCQ (1 h), model paper", [
    P("20 questions à choix multiple, 1 point chacune", "20 multiple-choice questions, 1 mark each", [
      B("CS.CG.AGRICULTURE_CAMEROUN", "Agriculture et développement rural au Cameroun", "Agriculture and rural development in Cameroon", "", "", [
        m(1, "1. Le MINADER est le ministère de :", "1. MINADER is the ministry of:", [w("l'Agriculture et du Développement rural", "Agriculture and Rural Development"), w("l'Administration territoriale", "Territorial Administration"), w("l'Environnement", "the Environment"), w("l'Élevage", "Livestock")], 0,
          "MINADER = ministère de l'Agriculture et du Développement rural.", "MINADER = Ministry of Agriculture and Rural Development."),
        m(1, "2. Le MINEPIA s'occupe :", "2. MINEPIA deals with:", [w("de l'élevage, des pêches et des industries animales", "livestock, fisheries and animal industries"), w("des mines et de l'énergie", "mines and energy"), w("des forêts et de la faune", "forests and wildlife"), w("de l'eau", "water")], 0,
          "MINEPIA = ministère de l'Élevage, des Pêches et des Industries animales.", "MINEPIA = Ministry of Livestock, Fisheries and Animal Industries."),
        m(1, "3. La culture du coton au Cameroun est surtout pratiquée :", "3. In Cameroon cotton is mainly grown:", [w("dans le Nord, encadrée par la SODECOTON", "in the North, supervised by SODECOTON"), w("sur le littoral", "on the coast"), w("dans l'Est forestier", "in the forested East"), w("dans les Grassfields", "in the Grassfields")], 0,
          "La SODECOTON, basée à Garoua, encadre la filière dans les régions septentrionales.", "SODECOTON, based in Garoua, runs the sector in the northern regions."),
        m(1, "4. Le premier producteur mondial de cacao est :", "4. The world's leading cocoa producer is:", [w("la Côte d'Ivoire", "Côte d'Ivoire"), w("le Brésil", "Brazil"), w("le Cameroun", "Cameroon"), w("la France", "France")], 0,
          "La Côte d'Ivoire fournit à elle seule environ 40 % du cacao mondial.", "Côte d'Ivoire alone supplies about 40 % of the world's cocoa."),
        m(1, "5. L'IRAD est :", "5. IRAD is:", [w("l'institut de recherche agricole pour le développement", "the institute of agricultural research for development"), w("une banque rurale", "a rural bank"), w("une école d'agronomie", "an agricultural school"), w("une coopérative de café", "a coffee cooperative")], 0,
          "L'IRAD conduit la recherche agronomique nationale (semences améliorées, élevage…).", "IRAD runs national agricultural research (improved seeds, livestock…)."),
        m(1, "6. La CDC (Cameroon Development Corporation) exploite surtout :", "6. The CDC (Cameroon Development Corporation) mainly grows:", [w("palmier à huile, banane et hévéa dans le Sud-Ouest", "oil palm, bananas and rubber in the South-West"), w("coton dans le Nord", "cotton in the North"), w("thé dans l'Est", "tea in the East"), w("riz dans l'Adamaoua", "rice in Adamawa")], 0,
          "Basée à Limbé, la CDC gère de grandes plantations agro-industrielles.", "Based in Limbe, the CDC runs large agro-industrial plantations."),
        m(1, "7. La FAO, organisation des Nations unies pour l'alimentation et l'agriculture, siège à :", "7. FAO, the UN Food and Agriculture Organization, is based in:", ["Rome", "Genève", "New York", "Nairobi"], 0,
          "La FAO siège à Rome depuis 1951.", "FAO has been based in Rome since 1951."),
        m(1, "8. La Journée mondiale de l'alimentation est célébrée le :", "8. World Food Day is celebrated on:", [w("16 octobre", "16 October"), w("5 juin", "5 June"), w("1er mai", "1 May"), w("22 avril", "22 April")], 0,
          "Le 16 octobre, date de création de la FAO (1945).", "16 October, the day FAO was founded (1945)."),
        m(2, "9. Selon la FAO, la sécurité alimentaire existe quand :", "9. According to FAO, food security exists when:", [w("tous ont à tout moment accès à une nourriture suffisante, saine et nutritive", "all people at all times have access to sufficient, safe and nutritious food"), w("le pays exporte des vivres", "the country exports food"), w("les prix agricoles sont élevés", "farm prices are high"), w("chaque famille possède un champ", "every family owns a field")], 0,
          "Définition du Sommet mondial de l'alimentation (1996) : disponibilité, accès, utilisation, stabilité.", "Definition from the 1996 World Food Summit: availability, access, use, stability."),
        m(1, "10. L'agroforesterie consiste à :", "10. Agroforestry means:", [w("associer arbres, cultures et/ou élevage sur une même parcelle", "combining trees, crops and/or livestock on the same plot"), w("abattre la forêt pour cultiver", "clearing forest to farm"), w("cultiver uniquement des arbres fruitiers", "growing only fruit trees"), w("planter en serre", "planting in greenhouses")], 0,
          "Ex. : cacaoyers sous ombrage d'arbres fruitiers ou forestiers.", "E.g. cocoa grown under fruit or forest trees."),
        m(2, "11. La pourriture brune des cabosses du cacaoyer est causée par :", "11. Black pod disease of cocoa is caused by:", [w("un micro-organisme du genre Phytophthora", "a micro-organism of the genus Phytophthora"), w("un insecte, la mirde", "an insect, the mirid"), w("un virus", "a virus"), w("un manque d'eau", "lack of water")], 0,
          "Phytophthora, favorisé par l'humidité, fait pourrir les cabosses ; les mirides sont un autre ravageur.", "Phytophthora, favoured by humidity, rots the pods; mirids are a separate pest."),
        m(1, "12. Les Grassfields de l'Ouest et du Nord-Ouest sont des :", "12. The Grassfields of the West and North-West are:", [w("hauts plateaux de savane d'altitude", "high savannah plateaus"), w("plaines côtières", "coastal plains"), w("forêts denses", "dense forests"), w("zones désertiques", "desert areas")], 0,
          "Hauts plateaux volcaniques, densément peuplés, propices au maraîchage et à l'élevage.", "High volcanic plateaus, densely peopled, good for market gardening and livestock."),
      ]),
      B("CG.CG.ENVIRONNEMENT", "Environnement et climat", "Environment and climate", "", "", [
        m(1, "13. La région camerounaise la plus menacée par la désertification est :", "13. The Cameroonian region most threatened by desertification is:", [w("l'Extrême-Nord", "the Far North"), w("le Littoral", "the Littoral"), w("le Sud", "the South"), w("le Centre", "the Centre")], 0,
          "Climat soudano-sahélien, pluies faibles et pression sur les sols.", "Sudano-Sahelian climate, low rainfall and pressure on the land."),
        m(1, "14. Le lac Tchad est surtout menacé par :", "14. Lake Chad is mainly threatened by:", [w("son assèchement", "drying up"), w("les inondations", "flooding"), w("le gel", "freezing"), w("la marée", "tides")], 0,
          "Sa superficie a fortement diminué depuis les années 1960.", "Its surface has shrunk sharply since the 1960s."),
        m(1, "15. Les rizières et les ruminants émettent surtout un gaz à effet de serre :", "15. Rice paddies and ruminants mainly emit which greenhouse gas?", [w("le méthane", "methane"), w("l'ozone", "ozone"), w("le dioxygène", "oxygen"), w("le diazote", "nitrogen")], 0,
          "La fermentation anaérobie produit du méthane (CH₄).", "Anaerobic fermentation produces methane (CH₄)."),
        m(1, "16. La Convention sur la diversité biologique a été adoptée au Sommet de la Terre de :", "16. The Convention on Biological Diversity was adopted at the Earth Summit in:", [w("Rio de Janeiro (1992)", "Rio de Janeiro (1992)"), w("Kyoto (1997)", "Kyoto (1997)"), w("Paris (2015)", "Paris (2015)"), w("Stockholm (1972)", "Stockholm (1972)")], 0,
          "Rio 1992 a aussi lancé la convention-cadre sur les changements climatiques.", "Rio 1992 also launched the framework convention on climate change."),
        m(1, "17. Pour lutter contre le réchauffement, l'agriculture peut :", "17. To fight warming, farming can:", [w("reboiser et pratiquer l'agroforesterie", "replant trees and use agroforestry"), w("brûler les résidus de récolte", "burn crop residues"), w("défricher davantage", "clear more land"), w("abandonner la rotation des cultures", "drop crop rotation")], 0,
          "Les arbres stockent du carbone ; brûler et défricher en libèrent.", "Trees store carbon; burning and clearing release it."),
        m(1, "18. L'agriculture sur brûlis contribue surtout :", "18. Slash-and-burn farming mainly contributes to:", [w("à la déforestation", "deforestation"), w("à la hausse des rendements à long terme", "higher long-term yields"), w("à la protection de la faune", "wildlife protection"), w("à l'irrigation", "irrigation")], 0,
          "Elle détruit le couvert forestier et appauvrit le sol à terme.", "It destroys forest cover and eventually impoverishes the soil."),
      ]),
      B("CG.CG.INSTITUTIONS", "Institutions", "Institutions", "", "", [
        m(1, "19. Les collectivités territoriales décentralisées du Cameroun sont :", "19. Cameroon's decentralised local authorities are:", [w("les régions et les communes", "regions and councils"), w("les départements et les arrondissements", "divisions and subdivisions"), w("les chefferies", "chiefdoms"), w("les ministères", "ministries")], 0,
          "Article 55 de la Constitution : régions et communes ; départements et arrondissements sont des circonscriptions administratives.", "Article 55 of the Constitution: regions and councils; divisions and subdivisions are administrative units."),
        m(1, "20. La capitale économique du Cameroun est :", "20. Cameroon's economic capital is:", ["Douala", "Yaoundé", "Garoua", "Bafoussam"], 0,
          "Douala, premier port et première ville industrielle ; Yaoundé est la capitale politique.", "Douala, the main port and industrial city; Yaoundé is the political capital."),
      ]),
    ]),
  ]),
];

// Circuit à courant continu : générateur (E, r) en série avec un résistor R.
const FIG_DC: Fig = {
  svg: SVG(360, 230, `<g stroke="#0f172a" stroke-width="1.5" fill="none"><polyline points="60,70 60,40 300,40 300,90"/><rect x="290" y="90" width="20" height="60"/><polyline points="300,150 300,200 60,200 60,146"/><line x1="60" y1="128" x2="60" y2="110"/><rect x="50" y="70" width="20" height="40"/><line x1="40" y1="146" x2="80" y2="146" stroke-width="2"/><line x1="50" y1="128" x2="70" y2="128" stroke-width="4"/><path d="M170,34 L180,40 L170,46"/></g><rect x="290" y="90" width="20" height="60" fill="#047857" opacity="0.3"/><g fill="#0f172a"><text x="88" y="142">E = 12 V</text><text x="80" y="94">r = 1 Ω</text><text x="318" y="125">R = 5 Ω</text><text x="168" y="28">I</text></g>`),
  altFr: "Circuit série : un générateur de f.é.m. E = 12 V et de résistance interne r = 1 Ω alimente un résistor R = 5 Ω ; le courant I circule dans le fil du haut, de gauche à droite.",
  altEn: "Series circuit: a generator of emf E = 12 V and internal resistance r = 1 Ω feeds a resistor R = 5 Ω; current I flows along the top wire from left to right.",
};
const V = (fr: string, en: string, ok: boolean, sFr: string, sEn: string) => t(1, fr, en, ok, sFr, sEn, 0.5);

// ─── IUT Douala : culture générale (2 h, vrai/faux ±0,5), maths (3 h, QCM), spécialité (2 h, QCM) ; tests psychotechniques (IUT Ngaoundéré, 3 h) ──
const IUT: PaperSeed[] = [
  S("paper-iut-cg-1", "IUT", "CG", 120, "Concours IUT Douala – Culture générale, vrai ou faux (2 h), sujet type", "IUT Douala entrance exam – General knowledge, true or false (2 h), model paper", [
    P("40 affirmations : réponse juste +0,5, réponse fausse −0,5 sur la copie officielle", "40 statements: right answer +0.5, wrong answer −0.5 on the official answer sheet", [
      B("CS.INFO.RESEAUX_BD", "Exercice 1 – TIC", "Exercise 1 – ICT", "Dites si chaque affirmation est vraie ou fausse.", "Say whether each statement is true or false.", [
        V("1. La mémoire vive (RAM) perd son contenu quand l'ordinateur s'éteint.", "1. RAM loses its contents when the computer is switched off.", true, "Vrai : la RAM est une mémoire volatile.", "True: RAM is volatile memory."),
        V("2. Un navigateur web sert à envoyer des SMS.", "2. A web browser is used to send text messages.", false, "Faux : il sert à afficher des pages web.", "False: it displays web pages."),
        V("3. HTTP est un protocole de transfert de pages web.", "3. HTTP is a protocol for transferring web pages.", true, "Vrai : HyperText Transfer Protocol.", "True: HyperText Transfer Protocol."),
        V("4. Un virus informatique peut se propager par une clé USB.", "4. A computer virus can spread through a USB stick.", true, "Vrai : les supports amovibles sont un vecteur classique.", "True: removable media are a classic carrier."),
        V("5. Le clavier est un périphérique d'entrée.", "5. The keyboard is an input device.", true, "Vrai : il envoie des données vers l'ordinateur.", "True: it sends data into the computer."),
        V("6. Un tableur sert surtout à faire des calculs dans des cellules.", "6. A spreadsheet is mainly used for calculations in cells.", true, "Vrai : Excel, Calc…", "True: Excel, Calc…"),
        V("7. L'hameçonnage (phishing) vise à voler des données personnelles.", "7. Phishing aims to steal personal data.", true, "Vrai : faux messages imitant une banque, un opérateur…", "True: fake messages posing as a bank, an operator…"),
        V("8. Le processeur stocke durablement les fichiers.", "8. The processor stores files permanently.", false, "Faux : le stockage durable est le rôle du disque dur ou du SSD.", "False: long-term storage is the job of the hard disk or SSD."),
      ]),
      B("CG.CG.HISTOIRE_CMR", "Exercice 2 – Histoire, géographie et citoyenneté", "Exercise 2 – History, geography and citizenship", "Dites si chaque affirmation est vraie ou fausse.", "Say whether each statement is true or false.", [
        V("1. Le Cameroun devient protectorat allemand en 1884.", "1. Cameroon became a German protectorate in 1884.", true, "Vrai : traité germano-douala de juillet 1884.", "True: German-Duala treaty of July 1884."),
        V("2. Le mont Cameroun est le point culminant de l'Afrique.", "2. Mount Cameroon is Africa's highest point.", false, "Faux : c'est le Kilimandjaro (≈ 5 895 m) ; le mont Cameroun culmine vers 4 095 m.", "False: it is Kilimanjaro (≈ 5,895 m); Mount Cameroon rises to about 4,095 m."),
        V("3. Douala est située sur l'estuaire du Wouri.", "3. Douala lies on the Wouri estuary.", true, "Vrai.", "True."),
        V("4. Voter est à la fois un droit et un devoir civique.", "4. Voting is both a right and a civic duty.", true, "Vrai.", "True."),
        V("5. Le Cameroun compte 10 régions.", "5. Cameroon has 10 regions.", true, "Vrai.", "True."),
        V("6. La fête nationale du Cameroun est célébrée le 1er janvier.", "6. Cameroon's national day is 1 January.", false, "Faux : c'est le 20 mai (État unitaire, 1972).", "False: it is 20 May (unitary state, 1972)."),
        V("7. Le lac Tchad est partagé par le Cameroun, le Tchad, le Niger et le Nigeria.", "7. Lake Chad is shared by Cameroon, Chad, Niger and Nigeria.", true, "Vrai.", "True."),
        V("8. Le Cameroun est membre du Commonwealth.", "8. Cameroon is a member of the Commonwealth.", true, "Vrai : depuis 1995.", "True: since 1995."),
      ]),
      B("CG.CG.ONU", "Exercice 3 – Actualité et monde", "Exercise 3 – Current affairs and the world", "Dites si chaque affirmation est vraie ou fausse.", "Say whether each statement is true or false.", [
        V("1. Le siège de l'ONU se trouve à New York.", "1. The UN headquarters is in New York.", true, "Vrai.", "True."),
        V("2. L'euro est la monnaie du Cameroun.", "2. The euro is Cameroon's currency.", false, "Faux : c'est le franc CFA (BEAC), arrimé à l'euro.", "False: it is the CFA franc (BEAC), pegged to the euro."),
        V("3. La CEMAC regroupe six États.", "3. CEMAC has six member states.", true, "Vrai.", "True."),
        V("4. Le français et l'anglais sont les deux langues officielles du Cameroun.", "4. French and English are Cameroon's two official languages.", true, "Vrai : article 1er de la Constitution.", "True: Article 1 of the Constitution."),
        V("5. La BEAC a son siège à Libreville.", "5. The BEAC is headquartered in Libreville.", false, "Faux : à Yaoundé.", "False: in Yaoundé."),
        V("6. L'Union africaine a succédé à l'OUA.", "6. The African Union succeeded the OAU.", true, "Vrai : en 2002.", "True: in 2002."),
        V("7. Une COP est une conférence internationale sur le climat.", "7. A COP is an international climate conference.", true, "Vrai : conférence des parties à la convention climat.", "True: conference of the parties to the climate convention."),
        V("8. Le port en eau profonde de Kribi se trouve dans la région du Sud.", "8. The deep-sea port of Kribi is in the South region.", true, "Vrai.", "True."),
      ]),
      B("CS.CG.SANTE_ENVIRONNEMENT", "Exercice 4 – Sport, santé et environnement", "Exercise 4 – Sport, health and environment", "Dites si chaque affirmation est vraie ou fausse.", "Say whether each statement is true or false.", [
        V("1. Le Cameroun a remporté cinq fois la Coupe d'Afrique des nations de football.", "1. Cameroon has won the Africa Cup of Nations five times.", true, "Vrai : 1984, 1988, 2000, 2002 et 2017.", "True: 1984, 1988, 2000, 2002 and 2017."),
        V("2. Le paludisme est causé par un virus.", "2. Malaria is caused by a virus.", false, "Faux : par un parasite, le plasmodium.", "False: by a parasite, Plasmodium."),
        V("3. Le tabac est un facteur de risque du cancer du poumon.", "3. Tobacco is a risk factor for lung cancer.", true, "Vrai.", "True."),
        V("4. Le recyclage réduit la quantité de déchets à enfouir.", "4. Recycling reduces the amount of waste to bury.", true, "Vrai.", "True."),
        V("5. Le VIH se transmet par une poignée de main.", "5. HIV is passed on by shaking hands.", false, "Faux : voies sexuelle, sanguine et mère-enfant.", "False: sexual, blood and mother-to-child routes."),
        V("6. Une activité physique régulière réduit le risque de maladies cardio-vasculaires.", "6. Regular exercise lowers the risk of heart disease.", true, "Vrai.", "True."),
        V("7. La déforestation réduit la biodiversité.", "7. Deforestation reduces biodiversity.", true, "Vrai : destruction des habitats.", "True: habitats are destroyed."),
        V("8. Les sachets plastiques se dégradent en quelques jours dans la nature.", "8. Plastic bags break down in a few days in nature.", false, "Faux : des dizaines à des centaines d'années.", "False: decades to centuries."),
      ]),
      B("CG.FR.GRAMMAIRE", "Exercice 5 – Langue française", "Exercise 5 – French language", "Dites si chaque affirmation est vraie ou fausse.", "Say whether each statement (about French usage) is true or false.", [
        V("1. « Ils se sont lavé les mains » est correctement accordé.", "1. « Ils se sont lavé les mains » is correctly spelt.", true, "Vrai : le COD « les mains » est placé après, le participe ne s'accorde pas.", "True: the direct object « les mains » comes after, so no agreement."),
        V("2. Le pluriel de « cheval » est « chevals ».", "2. The plural of « cheval » is « chevals ».", false, "Faux : chevaux.", "False: chevaux."),
        V("3. « Quoique » et « quoi que » ont le même sens.", "3. « Quoique » and « quoi que » mean the same.", false, "Faux : quoique = bien que ; quoi que = quelle que soit la chose que.", "False: quoique = although; quoi que = whatever."),
        V("4. Le futur de « aller » à la 1re personne du singulier est « j'irai ».", "4. The future of « aller » in the first person singular is « j'irai ».", true, "Vrai.", "True."),
        V("5. « Malgré que » est la tournure recommandée à l'écrit soutenu.", "5. « Malgré que » is the recommended form in formal writing.", false, "Faux : on préfère « bien que ».", "False: « bien que » is preferred."),
        V("6. « Prompt » est un synonyme de « rapide ».", "6. « Prompt » is a synonym of « rapide ».", true, "Vrai.", "True."),
        V("7. Dans « la maison que j'ai achetée », le participe est bien accordé.", "7. In « la maison que j'ai achetée », the participle agrees correctly.", true, "Vrai : le COD « que » (= la maison) est placé avant l'auxiliaire avoir.", "True: the object « que » (= the house) comes before avoir."),
        V("8. « Il faut que tu viens » est correct.", "8. « Il faut que tu viens » is correct.", false, "Faux : subjonctif, « il faut que tu viennes ».", "False: subjunctive, « il faut que tu viennes »."),
      ]),
    ]),
  ]),
  S("paper-iut-math-1", "IUT", "MATH", 180, "Concours IUT Douala – Mathématiques, QCM (3 h), sujet type", "IUT Douala entrance exam – Mathematics, MCQ (3 h), model paper", [
    P("4 exercices – une seule bonne réponse par question", "4 exercises – one correct answer per question", [
      B("CS.MATH.ANALYSE_QCM", "Exercice 1 – Fonctions", "Exercise 1 – Functions", "", "", [
        m(1, "1. L'ensemble de définition de f(x) = ln(x − 2) est :", "1. The domain of f(x) = ln(x − 2) is:", ["]2 ; +∞[", "[2 ; +∞[", "]0 ; +∞[", "ℝ"], 0, "Il faut x − 2 > 0.", "We need x − 2 > 0."),
        m(1, "2. La dérivée de x ↦ e²ˣ est :", "2. The derivative of x ↦ e²ˣ is:", ["2e²ˣ", "e²ˣ", "2xe²ˣ⁻¹", "e²"], 0, "(eᵘ)′ = u′eᵘ avec u = 2x.", "(eᵘ)′ = u′eᵘ with u = 2x."),
        m(1, "3. lim (sin x)/x quand x → 0 vaut :", "3. lim (sin x)/x as x → 0 is:", ["1", "0", "+∞", "n'existe pas"], 0, "Limite de référence (nombre dérivé de sin en 0).", "Standard limit (derivative of sin at 0)."),
        m(2, "4. lim x·e⁻ˣ quand x → +∞ vaut :", "4. lim x·e⁻ˣ as x → +∞ is:", ["0", "+∞", "1", "−∞"], 0, "Croissance comparée : l'exponentielle l'emporte.", "Comparative growth: the exponential wins."),
        m(2, "5. La dérivée de f(x) = x²eˣ est :", "5. The derivative of f(x) = x²eˣ is:", ["(x² + 2x)eˣ", "2xeˣ", "x²eˣ", "(2x + 1)eˣ"], 0, "(uv)′ = 2x·eˣ + x²·eˣ.", "(uv)′ = 2x·eˣ + x²·eˣ."),
      ]),
      B("CS.MATH.SUITES_RAPIDES", "Exercice 2 – Suites", "Exercise 2 – Sequences", "", "", [
        m(1, "1. (uₙ) est arithmétique, u₀ = 3, raison 4. u₁₀ vaut :", "1. (uₙ) is arithmetic, u₀ = 3, difference 4. u₁₀ is:", ["43", "40", "47", "39"], 0, "u₁₀ = 3 + 10 × 4 = 43.", "u₁₀ = 3 + 10 × 4 = 43."),
        m(1, "2. (vₙ) est géométrique, v₀ = 2, raison 3. v₄ vaut :", "2. (vₙ) is geometric, v₀ = 2, ratio 3. v₄ is:", ["162", "54", "24", "486"], 0, "v₄ = 2 × 3⁴ = 162.", "v₄ = 2 × 3⁴ = 162."),
        m(1, "3. La limite de (1/2)ⁿ quand n → +∞ est :", "3. The limit of (1/2)ⁿ as n → +∞ is:", ["0", "1/2", "1", "+∞"], 0, "|q| < 1 donc qⁿ → 0.", "|q| < 1 so qⁿ → 0."),
        m(2, "4. 1 + 2 + 2² + … + 2⁹ vaut :", "4. 1 + 2 + 2² + … + 2⁹ equals:", ["1023", "1024", "511", "2047"], 0, "Somme géométrique : (2¹⁰ − 1)/(2 − 1) = 1023.", "Geometric sum: (2¹⁰ − 1)/(2 − 1) = 1023."),
        m(1, "5. La suite uₙ = (n + 1)/n converge vers :", "5. The sequence uₙ = (n + 1)/n converges to:", ["1", "0", "2", "+∞"], 0, "uₙ = 1 + 1/n → 1.", "uₙ = 1 + 1/n → 1."),
      ]),
      B("CS.MATH.INTEGRALES_RAPIDES", "Exercice 3 – Intégrales", "Exercise 3 – Integrals", "", "", [
        m(1, "1. ∫₀¹ eˣ dx vaut :", "1. ∫₀¹ eˣ dx equals:", ["e − 1", "e", "1", "e + 1"], 0, "[eˣ]₀¹ = e − 1.", "[eˣ]₀¹ = e − 1."),
        m(1, "2. ∫₀^π sin x dx vaut :", "2. ∫₀^π sin x dx equals:", ["2", "0", "1", "π"], 0, "[−cos x]₀^π = 1 + 1 = 2.", "[−cos x]₀^π = 1 + 1 = 2."),
        m(1, "3. ∫₁² (2x + 1) dx vaut :", "3. ∫₁² (2x + 1) dx equals:", ["4", "6", "3", "5"], 0, "[x² + x]₁² = 6 − 2 = 4.", "[x² + x]₁² = 6 − 2 = 4."),
        m(2, "4. La valeur moyenne de f(x) = x sur [0 ; 4] est :", "4. The mean value of f(x) = x on [0; 4] is:", ["2", "4", "8", "1"], 0, "(1/4) × ∫₀⁴ x dx = (1/4) × 8 = 2.", "(1/4) × ∫₀⁴ x dx = (1/4) × 8 = 2."),
        m(1, "5. Une primitive de 1/(x + 1) sur ]−1 ; +∞[ est :", "5. An antiderivative of 1/(x + 1) on ]−1; +∞[ is:", ["ln(x + 1)", "−1/(x + 1)²", "eˣ⁺¹", "ln x + 1"], 0, "(ln u)′ = u′/u.", "(ln u)′ = u′/u."),
      ]),
      B("CS.MATH.COMPLEXES_QCM", "Exercice 4 – Complexes et probabilités", "Exercise 4 – Complex numbers and probability", "", "", [
        m(2, "1. i²⁰²⁶ vaut :", "1. i²⁰²⁶ equals:", ["−1", "1", "i", "−i"], 0, "2026 = 4 × 506 + 2, donc i²⁰²⁶ = i² = −1.", "2026 = 4 × 506 + 2, so i²⁰²⁶ = i² = −1."),
        m(1, "2. Le conjugué de 2 − 3i est :", "2. The conjugate of 2 − 3i is:", ["2 + 3i", "−2 + 3i", "−2 − 3i", "3 − 2i"], 0, "On change le signe de la partie imaginaire.", "Change the sign of the imaginary part."),
        m(2, "3. Un argument de 1 + i√3 est :", "3. An argument of 1 + i√3 is:", ["π/3", "π/6", "π/4", "2π/3"], 0, "|z| = 2 ; cos θ = 1/2 et sin θ = √3/2, donc θ = π/3.", "|z| = 2; cos θ = 1/2 and sin θ = √3/2, so θ = π/3."),
        m(1, "4. Le nombre de façons de choisir 2 délégués parmi 5 élèves est :", "4. The number of ways to choose 2 delegates from 5 students is:", ["10", "20", "25", "5"], 0, "C(5,2) = 5 × 4/2 = 10.", "C(5,2) = 5 × 4/2 = 10."),
        m(2, "5. On lance deux fois un dé équilibré. La probabilité d'obtenir au moins un 6 est :", "5. A fair die is rolled twice. The probability of at least one 6 is:", ["11/36", "1/3", "1/36", "25/36"], 0, "1 − (5/6)² = 1 − 25/36 = 11/36.", "1 − (5/6)² = 1 − 25/36 = 11/36."),
      ]),
    ]),
  ]),
  S("paper-iut-info-1", "IUT", "INFO", 120, "Concours IUT Douala – Spécialité génie informatique, QCM (2 h), sujet type", "IUT Douala entrance exam – Computer engineering specialism, MCQ (2 h), model paper", [
    P("QCM : +1 si juste, −0,5 si faux, 0 sans réponse sur la copie officielle", "MCQ: +1 if right, −0.5 if wrong, 0 if blank on the official sheet", [
      B("CS.INFO.NUMERATION", "Exercice 1 – Numération", "Exercise 1 – Number systems", "", "", [
        m(1, "1. 1011₂ vaut en base dix :", "1. 1011₂ in base ten is:", ["11", "13", "9", "1011"], 0, "8 + 0 + 2 + 1 = 11.", "8 + 0 + 2 + 1 = 11."),
        m(1, "2. 255 s'écrit en hexadécimal :", "2. 255 in hexadecimal is:", ["FF", "EF", "F0", "100"], 0, "255 = 15 × 16 + 15 = FF.", "255 = 15 × 16 + 15 = FF."),
        m(1, "3. 13 s'écrit en binaire :", "3. 13 in binary is:", ["1101", "1011", "1110", "1001"], 0, "13 = 8 + 4 + 1 = 1101₂.", "13 = 8 + 4 + 1 = 1101₂."),
        m(2, "4. Combien de valeurs différentes peut-on coder sur 8 bits ?", "4. How many different values can be coded on 8 bits?", ["256", "255", "8", "128"], 0, "2⁸ = 256 (de 0 à 255).", "2⁸ = 256 (from 0 to 255)."),
        m(2, "5. A3₁₆ vaut en base dix :", "5. A3₁₆ in base ten is:", ["163", "103", "173", "313"], 0, "10 × 16 + 3 = 163.", "10 × 16 + 3 = 163."),
      ]),
      B("CS.INFO.ALGO", "Exercice 2 – Algorithmique", "Exercise 2 – Algorithms", "On considère l'organigramme ci-dessous.", "Consider the flowchart below.", [
        m(1, "1. Quelle valeur l'organigramme affiche-t-il ?", "1. What value does the flowchart display?", ["55", "15", "30", "91"], 0, "S = 1 + 4 + 9 + 16 + 25 = 55.", "S = 1 + 4 + 9 + 16 + 25 = 55."),
        m(1, "2. Combien de fois l'instruction S ← S + i × i est-elle exécutée ?", "2. How many times is S ← S + i × i executed?", ["5", "6", "4", "1"], 0, "Pour i = 1, 2, 3, 4 et 5.", "For i = 1, 2, 3, 4 and 5."),
        m(1, "3. Quelle est la valeur de i à la fin ?", "3. What is the value of i at the end?", ["6", "5", "0", "1"], 0, "Le test échoue pour la première fois quand i = 6.", "The test first fails when i = 6."),
        m(2, "4. Si le test devient « i ≤ 4 ? », la valeur affichée devient :", "4. If the test becomes \"i ≤ 4?\", the value displayed becomes:", ["30", "55", "10", "16"], 0, "1 + 4 + 9 + 16 = 30.", "1 + 4 + 9 + 16 = 30."),
        m(1, "5. Cette structure est :", "5. This structure is:", [w("une boucle « tant que »", "a \"while\" loop"), w("une alternative simple sans boucle", "a simple if-statement without a loop"), w("une fonction récursive", "a recursive function"), w("une séquence sans test", "a sequence without a test")], 0, "Le test est évalué avant chaque passage : boucle tant que.", "The test is checked before each pass: while loop."),
      ], FIG_ALGO),
      B("FS.INFO.RESEAUX", "Exercice 3 – Réseaux et bases de données", "Exercise 3 – Networks and databases", "", "", [
        m(1, "1. Une adresse IPv4 est codée sur :", "1. An IPv4 address is coded on:", ["32 bits", "64 bits", "128 bits", "16 bits"], 0, "4 octets = 32 bits.", "4 bytes = 32 bits."),
        m(1, "2. L'équipement qui relie deux réseaux différents est :", "2. The device that links two different networks is:", [w("le routeur", "the router"), w("le concentrateur (hub)", "the hub"), w("le répéteur", "the repeater"), w("la carte son", "the sound card")], 0, "Le routeur achemine les paquets entre réseaux IP.", "A router forwards packets between IP networks."),
        m(1, "3. Dans un réseau local en étoile, l'équipement central est souvent :", "3. In a star LAN, the central device is often:", [w("un commutateur (switch)", "a switch"), w("un modem", "a modem"), w("une imprimante", "a printer"), w("un scanner", "a scanner")], 0, "Le switch relie les postes d'un même réseau Ethernet.", "The switch links machines on the same Ethernet network."),
        m(1, "4. Le protocole TCP est :", "4. TCP is:", [w("orienté connexion et fiable", "connection-oriented and reliable"), w("sans connexion et sans accusé de réception", "connectionless with no acknowledgement"), w("un langage de programmation", "a programming language"), w("un type de câble", "a type of cable")], 0, "TCP établit une connexion et contrôle la livraison ; UDP non.", "TCP sets up a connection and checks delivery; UDP does not."),
        m(1, "5. La commande SQL qui lit des données est :", "5. The SQL command that reads data is:", ["SELECT", "INSERT", "DELETE", "UPDATE"], 0, "SELECT … FROM … WHERE …", "SELECT … FROM … WHERE …"),
        m(2, "6. Une clé primaire :", "6. A primary key:", [w("identifie chaque ligne d'une table de façon unique", "uniquely identifies each row of a table"), w("peut contenir des doublons", "can hold duplicates"), w("chiffre la base", "encrypts the database"), w("supprime une table", "deletes a table")], 0, "Valeur unique et non nulle pour chaque enregistrement.", "A unique, non-null value for each record."),
      ]),
    ]),
  ]),
  S("paper-iut-logic-1", "IUT", "LOGIC", 180, "Concours IUT – Tests psychotechniques (3 h), sujet type", "IUT entrance exam – Aptitude tests (3 h), model paper", [
    P("20 questions – une seule bonne réponse", "20 questions – one correct answer", [
      B("CG.LOGIC.SUITES_NUM", "Suites de nombres", "Number sequences", "Trouvez le nombre qui complète chaque suite.", "Find the number that completes each sequence.", [
        m(1, "1. 2 ; 6 ; 12 ; 20 ; 30 ; ?", "1. 2; 6; 12; 20; 30; ?", ["42", "40", "36", "44"], 0, "n(n + 1) : 6 × 7 = 42 (écarts 4, 6, 8, 10, 12).", "n(n + 1): 6 × 7 = 42 (gaps 4, 6, 8, 10, 12)."),
        m(1, "2. 3 ; 7 ; 15 ; 31 ; ?", "2. 3; 7; 15; 31; ?", ["63", "62", "47", "64"], 0, "× 2 + 1 : 31 × 2 + 1 = 63.", "× 2 + 1: 31 × 2 + 1 = 63."),
        m(1, "3. 1 ; 1 ; 2 ; 3 ; 5 ; 8 ; ?", "3. 1; 1; 2; 3; 5; 8; ?", ["13", "11", "12", "16"], 0, "Chaque terme est la somme des deux précédents.", "Each term is the sum of the two before it."),
        m(1, "4. 81 ; 27 ; 9 ; 3 ; ?", "4. 81; 27; 9; 3; ?", ["1", "0", "3", "1/9"], 0, "On divise par 3.", "Divide by 3."),
        m(1, "5. 2 ; 3 ; 5 ; 7 ; 11 ; ?", "5. 2; 3; 5; 7; 11; ?", ["13", "15", "12", "17"], 0, "Nombres premiers successifs.", "Successive primes."),
        m(1, "6. 4 ; 9 ; 16 ; 25 ; ?", "6. 4; 9; 16; 25; ?", ["36", "30", "34", "49"], 0, "Carrés : 2², 3², 4², 5², 6².", "Squares: 2², 3², 4², 5², 6²."),
      ]),
      B("CG.LOGIC.LETTRES_CODES", "Lettres, codes et intrus", "Letters, codes and odd one out", "", "", [
        m(1, "7. A ; C ; E ; G ; ?", "7. A; C; E; G; ?", ["I", "H", "J", "K"], 0, "On saute une lettre.", "Skip one letter."),
        m(1, "8. B ; E ; H ; K ; ?", "8. B; E; H; K; ?", ["N", "M", "O", "L"], 0, "On avance de 3 lettres.", "Move forward 3 letters."),
        m(2, "9. Si CHAT se code DIBU, comment se code CHIEN ?", "9. If CHAT is coded DIBU, how is CHIEN coded?", ["DIJFO", "DIJEN", "BGHDM", "DJIFO"], 0, "Chaque lettre est remplacée par la suivante.", "Each letter is replaced by the next one."),
        m(1, "10. Trouvez l'intrus : chien, chat, vache, sapin.", "10. Find the odd one out: dog, cat, cow, fir tree.", [w("sapin", "fir tree"), w("chien", "dog"), w("chat", "cat"), w("vache", "cow")], 0, "Le sapin est un végétal, les autres sont des animaux.", "The fir is a plant; the others are animals."),
        m(2, "11. AZ ; BY ; CX ; ?", "11. AZ; BY; CX; ?", ["DW", "DX", "EW", "DV"], 0, "Première lettre en avant, seconde en arrière.", "First letter moves forward, second moves back."),
      ]),
      B("CG.LOGIC.RAISONNEMENT", "Raisonnement logique", "Logical reasoning", "", "", [
        m(1, "12. Tous les mécaniciens sont des techniciens. Paul est mécanicien. Donc :", "12. All mechanics are technicians. Paul is a mechanic. So:", [w("Paul est technicien", "Paul is a technician"), w("tous les techniciens sont mécaniciens", "all technicians are mechanics"), w("Paul n'est pas technicien", "Paul is not a technician"), w("on ne peut rien conclure", "nothing can be concluded")], 0, "Syllogisme valide.", "Valid syllogism."),
        m(2, "13. « S'il pleut, la route est mouillée. » La route n'est pas mouillée. Donc :", "13. \"If it rains, the road is wet.\" The road is not wet. So:", [w("il n'a pas plu", "it did not rain"), w("il a plu", "it rained"), w("il va pleuvoir", "it will rain"), w("on ne peut rien conclure", "nothing can be concluded")], 0, "Contraposée : non-Q ⇒ non-P.", "Contrapositive: not-Q ⇒ not-P."),
        m(1, "14. Ali est plus grand que Ben ; Ben est plus grand que Carl. Le plus grand est :", "14. Ali is taller than Ben; Ben is taller than Carl. The tallest is:", ["Ali", "Ben", "Carl", w("impossible à dire", "cannot be told")], 0, "Transitivité : Ali > Ben > Carl.", "Transitivity: Ali > Ben > Carl."),
        m(1, "15. À 3 h pile, l'angle entre les aiguilles d'une horloge mesure :", "15. At exactly 3 o'clock, the angle between a clock's hands is:", ["90°", "45°", "120°", "180°"], 0, "3 intervalles de 30°.", "3 gaps of 30°."),
        m(1, "16. Si aujourd'hui est lundi, quel jour serons-nous dans 10 jours ?", "16. If today is Monday, what day will it be in 10 days?", [w("jeudi", "Thursday"), w("mercredi", "Wednesday"), w("vendredi", "Friday"), w("lundi", "Monday")], 0, "10 = 7 + 3 : lundi + 3 jours = jeudi.", "10 = 7 + 3: Monday + 3 days = Thursday."),
      ]),
      B("CG.LOGIC.PROBLEMES", "Problèmes", "Word problems", "", "", [
        m(1, "17. 5 ouvriers construisent un mur en 12 jours. En combien de jours 10 ouvriers le construisent-ils ?", "17. 5 workers build a wall in 12 days. How many days do 10 workers take?", ["6", "24", "10", "8"], 0, "Proportionnalité inverse : 12 × 5/10 = 6.", "Inverse proportion: 12 × 5/10 = 6."),
        m(1, "18. Après une remise de 20 %, un article coûte 8 000 FCFA. Quel était son prix initial ?", "18. After a 20 % discount an item costs 8,000 FCFA. What was its original price?", ["10 000 FCFA", "9 600 FCFA", "9 000 FCFA", "6 400 FCFA"], 0, "8 000/0,8 = 10 000.", "8,000/0.8 = 10,000."),
        m(1, "19. Un car parcourt 120 km en 1 h 30. Sa vitesse moyenne est :", "19. A coach covers 120 km in 1 h 30. Its average speed is:", ["80 km/h", "90 km/h", "60 km/h", "100 km/h"], 0, "120/1,5 = 80 km/h.", "120/1.5 = 80 km/h."),
        m(2, "20. Un père a 40 ans et son fils 10 ans. Dans combien d'années le père aura-t-il le double de l'âge de son fils ?", "20. A father is 40 and his son 10. In how many years will the father be twice his son's age?", ["20", "10", "15", "30"], 0, "40 + x = 2(10 + x) ⇔ x = 20.", "40 + x = 2(10 + x) ⇔ x = 20."),
      ]),
    ]),
  ]),
];

// ─── ENSPT / SUP'PTIC : maths 3 h, physique 3 h, langues 2 h ; < 5/20 éliminatoire ────────────────────────────────
const ENSPT: PaperSeed[] = [
  S("paper-enspt-math-1", "ENSPT", "MATH", 180, "Concours SUP'PTIC (ENSPT) – Mathématiques (3 h), sujet type", "SUP'PTIC (ENSPT) entrance exam – Mathematics (3 h), model paper", [
    P("Exercices", "Exercises", [
      B("FM.EXP", "Exercice 1 – Étude d'une fonction exponentielle", "Exercise 1 – Studying an exponential function",
        "Soit f la fonction définie sur ℝ par f(x) = (x + 1)e⁻ˣ.", "Let f be defined on ℝ by f(x) = (x + 1)e⁻ˣ.", [
          m(1, "1° f′(x) est égal à :", "1° f′(x) equals:", ["−x e⁻ˣ", "x e⁻ˣ", "(x + 2)e⁻ˣ", "e⁻ˣ"], 0, "f′(x) = e⁻ˣ − (x + 1)e⁻ˣ = −x e⁻ˣ.", "f′(x) = e⁻ˣ − (x + 1)e⁻ˣ = −x e⁻ˣ.", 2),
          n(1, 1, "2° f admet un maximum en x = 0. Donne sa valeur.", "2° f has a maximum at x = 0. Give its value.", 1, ["f′ > 0 sur ]−∞ ; 0[ et f′ < 0 sur ]0 ; +∞[.", "f(0) = 1 × e⁰ = 1."], ["f′ > 0 on ]−∞; 0[ and f′ < 0 on ]0; +∞[.", "f(0) = 1 × e⁰ = 1."]),
          m(1, "3° La limite de f en +∞ est :", "3° The limit of f at +∞ is:", ["0", "+∞", "1", "−∞"], 0, "Croissance comparée : (x + 1)e⁻ˣ → 0.", "Comparative growth: (x + 1)e⁻ˣ → 0.", 2),
          m(2, "4° L'équation de la tangente à la courbe de f au point d'abscisse −1 est :", "4° The equation of the tangent to the curve of f at x = −1 is:", ["y = e(x + 1)", "y = −e(x + 1)", "y = x + 1", "y = e x"], 0, "f(−1) = 0 et f′(−1) = −(−1)e¹ = e, donc y = e(x + 1).", "f(−1) = 0 and f′(−1) = −(−1)e¹ = e, so y = e(x + 1)."),
          n(2, 2, "5° Vérifie que F(x) = −(x + 2)e⁻ˣ est une primitive de f, puis calcule ∫₀¹ f(x) dx (arrondi au millième).", "5° Check that F(x) = −(x + 2)e⁻ˣ is an antiderivative of f, then compute ∫₀¹ f(x) dx (to the nearest thousandth).", 0.896,
            ["F′(x) = −e⁻ˣ + (x + 2)e⁻ˣ = (x + 1)e⁻ˣ.", "∫₀¹ f = F(1) − F(0) = −3/e + 2 ≈ 0,896."], ["F′(x) = −e⁻ˣ + (x + 2)e⁻ˣ = (x + 1)e⁻ˣ.", "∫₀¹ f = F(1) − F(0) = −3/e + 2 ≈ 0.896."], 0.001),
        ]),
      B("FM.LOIS_PROBA", "Exercice 2 – Transmission d'un message binaire", "Exercise 2 – Sending a binary message",
        "Un canal de transmission inverse chaque bit avec la probabilité p = 0,1, indépendamment des autres. On envoie un mot de 5 bits ; X est le nombre de bits erronés.",
        "A transmission channel flips each bit with probability p = 0.1, independently. A 5-bit word is sent; X is the number of wrong bits.", [
          n(2, 2, "1° Calcule P(X = 0) (arrondi au millième).", "1° Compute P(X = 0) (to the nearest thousandth).", 0.59, ["X suit la loi binomiale B(5 ; 0,1).", "P(X = 0) = 0,9⁵ ≈ 0,590."], ["X follows the binomial law B(5; 0.1).", "P(X = 0) = 0.9⁵ ≈ 0.590."], 0.001),
          n(2, 2, "2° Calcule P(X = 1) (arrondi au millième).", "2° Compute P(X = 1) (to the nearest thousandth).", 0.328, ["P(X = 1) = 5 × 0,1 × 0,9⁴.", "= 0,5 × 0,6561 ≈ 0,328."], ["P(X = 1) = 5 × 0.1 × 0.9⁴.", "= 0.5 × 0.6561 ≈ 0.328."], 0.001),
          n(1, 1, "3° Calcule l'espérance E(X).", "3° Compute the expectation E(X).", 0.5, ["E(X) = np.", "= 5 × 0,1 = 0,5."], ["E(X) = np.", "= 5 × 0.1 = 0.5."]),
          n(1, 1, "4° Calcule la variance V(X).", "4° Compute the variance V(X).", 0.45, ["V(X) = np(1 − p).", "= 5 × 0,1 × 0,9 = 0,45."], ["V(X) = np(1 − p).", "= 5 × 0.1 × 0.9 = 0.45."]),
        ]),
      B("MATH.COMPLEXES", "Exercice 3 – Nombres complexes", "Exercise 3 – Complex numbers",
        "On pose z = √3 + i.", "Let z = √3 + i.", [
          n(1, 1, "1° Calcule |z|.", "1° Compute |z|.", 2, ["|z| = √(3 + 1).", "= 2."], ["|z| = √(3 + 1).", "= 2."]),
          m(1, "2° Un argument de z est :", "2° An argument of z is:", ["π/6", "π/3", "π/4", "−π/6"], 0, "cos θ = √3/2 et sin θ = 1/2.", "cos θ = √3/2 and sin θ = 1/2."),
          n(2, 2, "3° En utilisant la forme exponentielle z = 2e^(iπ/6), calcule z⁶.", "3° Using the exponential form z = 2e^(iπ/6), compute z⁶.", -64, ["z⁶ = 2⁶ e^(iπ).", "= 64 × (−1) = −64."], ["z⁶ = 2⁶ e^(iπ).", "= 64 × (−1) = −64."]),
          n(1, 1, "4° Calcule z·z̄.", "4° Compute z·z̄.", 4, ["z·z̄ = |z|².", "= 4."], ["z·z̄ = |z|².", "= 4."]),
          m(2, "5° Les solutions de w² = 2i sont :", "5° The solutions of w² = 2i are:", ["1 + i et −1 − i", "1 − i et −1 + i", "√2 i et −√2 i", "2 et −2"], 0, "(1 + i)² = 2i ; l'autre racine est l'opposée.", "(1 + i)² = 2i; the other root is its opposite."),
        ]),
    ]),
  ]),
  S("paper-enspt-phy-1", "ENSPT", "PHY", 180, "Concours SUP'PTIC (ENSPT) – Physique (3 h), sujet type", "SUP'PTIC (ENSPT) entrance exam – Physics (3 h), model paper", [
    P("Exercices – e = 1,6·10⁻¹⁹ C ; mₑ = 9,1·10⁻³¹ kg ; c = 3·10⁸ m/s", "Exercises – e = 1.6·10⁻¹⁹ C; mₑ = 9.1·10⁻³¹ kg; c = 3·10⁸ m/s", [
      B("FS.PHY.ONDES", "Exercice 1 – Ondes et interférences", "Exercise 1 – Waves and interference", "", "", [
        n(2, 1, "1° Une onde progressive de fréquence 50 Hz se propage le long d'une corde à 10 m/s. Calcule sa longueur d'onde, en m.", "1° A travelling wave of frequency 50 Hz moves along a string at 10 m/s. Compute its wavelength, in m.", 0.2, ["λ = v/f.", "λ = 10/50 = 0,2 m."], ["λ = v/f.", "λ = 10/50 = 0.2 m."]),
          m(2, "2° Avec λ = 0,2 m, deux points de la corde distants de 0,3 m vibrent :", "2° With λ = 0.2 m, two points of the string 0.3 m apart vibrate:", [w("en opposition de phase", "in antiphase"), w("en phase", "in phase"), w("en quadrature", "in quadrature"), w("sans relation de phase", "with no phase relation")], 0, "d/λ = 1,5, demi-entier : opposition de phase.", "d/λ = 1.5, a half-integer: antiphase."),
          n(2, 2, "3° Fentes de Young : a = 0,5 mm, D = 1 m, λ = 600 nm. Calcule l'interfrange, en mm.", "3° Young's slits: a = 0.5 mm, D = 1 m, λ = 600 nm. Compute the fringe spacing, in mm.", 1.2, ["i = λD/a.", "i = 600·10⁻⁹ × 1/0,5·10⁻³ = 1,2·10⁻³ m = 1,2 mm."], ["i = λD/a.", "i = 600·10⁻⁹ × 1/0.5·10⁻³ = 1.2·10⁻³ m = 1.2 mm."]),
      ]),
      B("CG.PHY.ELECTRICITE", "Exercice 2 – Circuit en courant continu", "Exercise 2 – Direct-current circuit", "On étudie le circuit ci-dessous.", "Study the circuit below.", [
        n(2, 1, "1° Calcule l'intensité I du courant, en A.", "1° Compute the current I, in A.", 2, ["Loi de Pouillet : I = E/(R + r).", "I = 12/6 = 2 A."], ["Pouillet's law: I = E/(R + r).", "I = 12/6 = 2 A."]),
        n(1, 1, "2° Pour I = 2 A, calcule la tension aux bornes du générateur, en V.", "2° For I = 2 A, compute the voltage across the generator, in V.", 10, ["U = E − rI.", "U = 12 − 2 = 10 V."], ["U = E − rI.", "U = 12 − 2 = 10 V."]),
        n(2, 2, "3° Calcule la puissance perdue par effet Joule dans le générateur, en W.", "3° Compute the power lost as heat inside the generator, in W.", 4, ["P = r·I².", "P = 1 × 4 = 4 W."], ["P = r·I².", "P = 1 × 4 = 4 W."]),
        n(2, 2, "4° Calcule le rendement du générateur, en % (arrondi à 0,1).", "4° Compute the generator's efficiency, in % (to 0.1).", 83.3, ["η = U/E.", "η = 10/12 ≈ 83,3 %."], ["η = U/E.", "η = 10/12 ≈ 83.3 %."], 0.1),
      ], FIG_DC),
      B("FS.PHY.GRAVITATION", "Exercice 3 – Satellite de télécommunications", "Exercise 3 – Telecommunications satellite",
        "Un satellite géostationnaire décrit une orbite circulaire de rayon r = 4,2·10⁷ m autour de la Terre. On donne G·M_T = 4·10¹⁴ m³/s².",
        "A geostationary satellite moves in a circular orbit of radius r = 4.2·10⁷ m around the Earth. G·M_E = 4·10¹⁴ m³/s².", [
          n(2, 2, "1° Calcule sa vitesse, en km/s (arrondie au centième).", "1° Compute its speed, in km/s (to the nearest hundredth).", 3.09, ["v = √(G·M_T/r) = √(4·10¹⁴/4,2·10⁷) = √(9,52·10⁶).", "v ≈ 3 086 m/s ≈ 3,09 km/s."], ["v = √(G·M_E/r) = √(4·10¹⁴/4.2·10⁷) = √(9.52·10⁶).", "v ≈ 3,086 m/s ≈ 3.09 km/s."], 0.02),
          m(1, "2° La période d'un satellite géostationnaire est d'environ :", "2° The period of a geostationary satellite is about:", ["24 h", "12 h", "90 min", "1 an"], 0, "Il tourne avec la Terre et reste au-dessus du même point de l'équateur.", "It turns with the Earth and stays above the same point on the equator."),
          n(1, 1, "3° Calcule la longueur d'onde d'une onde radio de 100 MHz, en m.", "3° Compute the wavelength of a 100 MHz radio wave, in m.", 3, ["λ = c/f.", "λ = 3·10⁸/10⁸ = 3 m."], ["λ = c/f.", "λ = 3·10⁸/10⁸ = 3 m."]),
        ]),
      B("FS.PHY.CHAMP_MAG", "Exercice 4 – Forces de Laplace et de Lorentz", "Exercise 4 – Laplace and Lorentz forces", "", "", [
        n(2, 1, "1° Une tige de 10 cm parcourue par 5 A est placée perpendiculairement à un champ de 0,2 T. Calcule la force de Laplace, en N.", "1° A 10 cm rod carrying 5 A is at right angles to a 0.2 T field. Compute the Laplace force, in N.", 0.1, ["F = I·L·B.", "F = 5 × 0,1 × 0,2 = 0,1 N."], ["F = I·L·B.", "F = 5 × 0.1 × 0.2 = 0.1 N."]),
        n(2, 3, "2° Un électron entre à 10⁶ m/s perpendiculairement à un champ de 0,01 T. Calcule le rayon de sa trajectoire, en mm (arrondi au centième).", "2° An electron enters at 10⁶ m/s at right angles to a 0.01 T field. Compute the radius of its path, in mm (to the nearest hundredth).", 0.57, ["R = m·v/(e·B).", "R = 9,1·10⁻³¹ × 10⁶/(1,6·10⁻¹⁹ × 0,01) ≈ 5,69·10⁻⁴ m ≈ 0,57 mm."], ["R = m·v/(e·B).", "R = 9.1·10⁻³¹ × 10⁶/(1.6·10⁻¹⁹ × 0.01) ≈ 5.69·10⁻⁴ m ≈ 0.57 mm."], 0.01),
      ]),
    ]),
  ]),
  S("paper-enspt-ang-1", "ENSPT", "ANG", 120, "Concours SUP'PTIC (ENSPT) – Langue anglaise (2 h), sujet type", "SUP'PTIC (ENSPT) entrance exam – English language (2 h), model paper", [
    P("Section A – Grammar and vocabulary", "Section A – Grammar and vocabulary", [
      B("CG.ANG.GRAMMAR", "Grammar", "Grammar", "Choisissez la réponse correcte.", "Choose the correct answer.", [
        m(1, "1. The engineers ___ the new antenna since Monday.", "1. The engineers ___ the new antenna since Monday.", ["have been testing", "are testing", "tested", "test"], 0, "Since + durée jusqu'à maintenant : present perfect continuous.", "Since + duration up to now: present perfect continuous."),
        m(1, "2. If the network had been stronger, the call ___ dropped.", "2. If the network had been stronger, the call ___ dropped.", ["would not have", "will not", "would not", "had not"], 0, "Conditionnel de type 3 : would have + participe passé.", "Third conditional: would have + past participle."),
        m(1, "3. This is the technician ___ repaired our router.", "3. This is the technician ___ repaired our router.", ["who", "which", "whom", "whose"], 0, "Who, sujet, pour une personne.", "Who, subject, for a person."),
        m(1, "4. The data ___ by the server every night.", "4. The data ___ by the server every night.", ["are saved", "saves", "is saving", "saved"], 0, "Passif au présent simple (habitude).", "Present simple passive (habit)."),
        m(1, "5. She is good ___ programming.", "5. She is good ___ programming.", ["at", "in", "on", "for"], 0, "Good at + nom ou -ing.", "Good at + noun or -ing."),
      ]),
      B("CG.ANG.VOCAB", "Vocabulary", "Vocabulary", "", "", [
        m(1, "6. A \"subscriber\" is a person who:", "6. A \"subscriber\" is a person who:", [w("paie un abonnement à un service", "pays for a regular service"), w("répare les téléphones", "repairs phones"), w("vend des cartes SIM", "sells SIM cards"), w("écrit des logiciels", "writes software")], 0, "Subscriber = abonné.", "Subscriber = abonné."),
        m(1, "7. The opposite of \"upload\" is:", "7. The opposite of \"upload\" is:", ["download", "offload", "unload", "overload"], 0, "Upload = téléverser, download = télécharger.", "Upload = send up, download = bring down."),
        m(1, "8. \"Bandwidth\" refers to:", "8. \"Bandwidth\" refers to:", [w("la capacité de transmission d'un canal", "the transmission capacity of a channel"), w("la largeur d'un câble", "the width of a cable"), w("une bande dessinée", "a comic strip"), w("la portée d'une antenne", "the range of an antenna")], 0, "Bande passante.", "Bandwidth = data capacity."),
        m(1, "9. \"Actually\" means:", "9. \"Actually\" means:", [w("en réalité", "in fact"), w("actuellement", "at present"), w("rarement", "rarely"), w("bientôt", "soon")], 0, "Faux ami : actually = en fait ; actuellement = currently.", "False friend: actually = in fact; actuellement = currently."),
      ]),
    ]),
    P("Section B – Reading comprehension", "Section B – Reading comprehension", [
      B("CG.ANG.READING", "Passage", "Passage",
        "Lisez le texte (en anglais) puis répondez.\n\"Ten years ago, Mama Esther sold vegetables in Bafoussam market and kept her accounts in a school exercise book. Today she still sells vegetables, but her customers pay by mobile money and she orders tomatoes from farmers by text message. 'My phone is my second shop,' she laughs. Yet the change has not been easy. Network failures sometimes block payments for hours, and older traders who cannot read the screens feel left behind. Her daughter now runs evening lessons for them in a church hall.\"",
        "Read the passage and answer.\n\"Ten years ago, Mama Esther sold vegetables in Bafoussam market and kept her accounts in a school exercise book. Today she still sells vegetables, but her customers pay by mobile money and she orders tomatoes from farmers by text message. 'My phone is my second shop,' she laughs. Yet the change has not been easy. Network failures sometimes block payments for hours, and older traders who cannot read the screens feel left behind. Her daughter now runs evening lessons for them in a church hall.\"", [
          m(1, "10. What does Mama Esther sell?", "10. What does Mama Esther sell?", [w("des légumes", "vegetables"), w("des téléphones", "phones"), w("des cahiers", "exercise books"), w("du crédit", "airtime")], 0, "« sold vegetables… still sells vegetables ».", "\"sold vegetables… still sells vegetables\"."),
          m(1, "11. \"My phone is my second shop\" means that:", "11. \"My phone is my second shop\" means that:", [w("elle fait une partie de son commerce par téléphone", "she does part of her business by phone"), w("elle a ouvert une boutique de téléphones", "she opened a phone shop"), w("elle a deux téléphones", "she has two phones"), w("son magasin a fermé", "her shop closed")], 0, "Paiements et commandes passent par le téléphone.", "Payments and orders go through the phone."),
          m(1, "12. Which problem is mentioned?", "12. Which problem is mentioned?", [w("les pannes de réseau", "network failures"), w("le vol des téléphones", "phone theft"), w("les prix trop bas", "prices too low"), w("le manque de tomates", "a shortage of tomatoes")], 0, "« Network failures sometimes block payments ».", "\"Network failures sometimes block payments\"."),
          m(1, "13. Who feels left behind?", "13. Who feels left behind?", [w("les commerçants âgés qui ne savent pas lire les écrans", "older traders who cannot read the screens"), w("les agriculteurs", "the farmers"), w("la fille de Mama Esther", "Mama Esther's daughter"), w("les clients", "the customers")], 0, "Phrase sur « older traders ».", "Sentence about \"older traders\"."),
          m(1, "14. The word \"Yet\" in the text introduces:", "14. The word \"Yet\" in the text introduces:", [w("une opposition", "a contrast"), w("une cause", "a cause"), w("une conséquence", "a result"), w("un exemple", "an example")], 0, "Yet = however.", "Yet = however."),
        ]),
    ]),
    P("Section C – Composition", "Section C – Composition", [
      B("CG.ANG.WRITING", "Essay", "Essay", "", "", [
        es(2, "Rédigez en anglais un essai d'environ 200 mots : « Mobile phones have done more good than harm to small traders in Cameroon. » Do you agree?",
          "Write an essay of about 200 words in English: \"Mobile phones have done more good than harm to small traders in Cameroon.\" Do you agree?",
          [["content", "Idées pertinentes et exemples", "Relevant ideas and examples", 2], ["org", "Organisation (introduction, paragraphes, conclusion)", "Organisation (introduction, paragraphs, conclusion)", 2], ["lang", "Correction grammaticale et vocabulaire", "Grammar and vocabulary", 2]],
          ["Introduction : définir le sujet et annoncer sa position.", "Paragraphe pour : paiements mobiles, commandes rapides, sécurité, accès au crédit.", "Paragraphe contre : pannes, fraudes, exclusion des personnes âgées ou illettrées.", "Conclusion : position nuancée et suggestion (formation, meilleure couverture réseau)."],
          ["Introduction: define the topic and state your position.", "Paragraph for: mobile payments, quick orders, safety, access to credit.", "Paragraph against: outages, fraud, exclusion of older or non-literate people.", "Conclusion: balanced view and a suggestion (training, better coverage)."]),
      ]),
    ]),
  ]),
];

// ─── ENSTP : épreuve unique de 4 h, ~100 QCM (maths, physique, chimie, culture générale, français, anglais) ──────
const ENSTP: PaperSeed[] = [
  S("paper-enstp-math-1", "ENSTP", "MATH", 240, "Concours ENSTP (ingénieurs) – Épreuve unique pluridisciplinaire, QCM (4 h), sujet type réduit", "ENSTP entrance exam (engineers) – Single multi-subject MCQ paper (4 h), shortened model paper", [
    P("40 questions dans l'ordre officiel des matières (maths, physique, chimie, culture générale, français, anglais)", "40 questions in the official subject order (maths, physics, chemistry, general knowledge, French, English)", [
      B("CS.MATH.CALC_RAPIDE", "Mathématiques – calcul et algèbre", "Mathematics – calculation and algebra", "", "", [
        m(1, "1. log(1 000) vaut :", "1. log(1,000) equals:", ["3", "2", "10", "100"], 0, "10³ = 1 000.", "10³ = 1,000."),
        m(1, "2. e^(ln 5) vaut :", "2. e^(ln 5) equals:", ["5", "ln 5", "e⁵", "1/5"], 0, "exp et ln sont réciproques.", "exp and ln are inverse functions."),
        m(1, "3. La solution de 2ˣ = 32 est :", "3. The solution of 2ˣ = 32 is:", ["5", "16", "4", "6"], 0, "32 = 2⁵.", "32 = 2⁵."),
        m(1, "4. cos(π/3) vaut :", "4. cos(π/3) equals:", ["1/2", "√3/2", "√2/2", "0"], 0, "Valeur remarquable.", "Standard value."),
        m(1, "5. tan(π/4) vaut :", "5. tan(π/4) equals:", ["1", "0", "√3", "1/2"], 0, "sin et cos sont égaux en π/4.", "sin and cos are equal at π/4."),
        m(2, "6. L'ensemble des solutions de x² − 5x + 6 < 0 est :", "6. The solution set of x² − 5x + 6 < 0 is:", ["]2 ; 3[", "]−∞ ; 2[ ∪ ]3 ; +∞[", "[2 ; 3]", "∅"], 0, "Racines 2 et 3 ; le trinôme est négatif entre les racines.", "Roots 2 and 3; the quadratic is negative between them."),
        m(1, "7. 15 % de 2 400 valent :", "7. 15 % of 2,400 is:", ["360", "160", "240", "3 600"], 0, "0,15 × 2 400 = 360.", "0.15 × 2,400 = 360."),
        m(2, "8. Un prix augmente de 20 % puis baisse de 20 %. Au total, il :", "8. A price rises by 20 % then falls by 20 %. Overall it:", [w("baisse de 4 %", "falls by 4 %"), w("ne change pas", "does not change"), w("augmente de 4 %", "rises by 4 %"), w("baisse de 20 %", "falls by 20 %")], 0, "1,2 × 0,8 = 0,96.", "1.2 × 0.8 = 0.96."),
        m(2, "9. La négation de « tous les ponts sont solides » est :", "9. The negation of \"all bridges are solid\" is:", [w("il existe au moins un pont qui n'est pas solide", "at least one bridge is not solid"), w("aucun pont n'est solide", "no bridge is solid"), w("tous les ponts sont fragiles", "all bridges are fragile"), w("certains ponts sont solides", "some bridges are solid")], 0, "Non(∀x, P) ⇔ ∃x, non P.", "Not(∀x, P) ⇔ ∃x, not P."),
        m(1, "10. La distance entre A(1 ; 2) et B(4 ; 6) est :", "10. The distance between A(1; 2) and B(4; 6) is:", ["5", "7", "25", "√7"], 0, "√(3² + 4²) = 5.", "√(3² + 4²) = 5."),
        m(1, "11. La droite de pente 2 passant par (0 ; 1) a pour équation :", "11. The line with slope 2 through (0; 1) is:", ["y = 2x + 1", "y = x + 2", "y = 2x − 1", "y = −2x + 1"], 0, "y = ax + b avec a = 2 et b = 1.", "y = ax + b with a = 2 and b = 1."),
        m(1, "12. La solution du système x + y = 5, x − y = 1 est :", "12. The solution of x + y = 5, x − y = 1 is:", ["(3 ; 2)", "(2 ; 3)", "(4 ; 1)", "(1 ; 4)"], 0, "On additionne : 2x = 6.", "Add the equations: 2x = 6."),
        m(2, "13. La dérivée de ln(x² + 1) est :", "13. The derivative of ln(x² + 1) is:", ["2x/(x² + 1)", "1/(x² + 1)", "2x", "ln(2x)"], 0, "(ln u)′ = u′/u.", "(ln u)′ = u′/u."),
        m(1, "14. 5! vaut :", "14. 5! equals:", ["120", "25", "60", "720"], 0, "5 × 4 × 3 × 2 × 1 = 120.", "5 × 4 × 3 × 2 × 1 = 120."),
      ]),
      B("CS.PHY.MECA_QCM", "Physique (g = 10 m/s²)", "Physics (g = 10 m/s²)", "", "", [
        m(1, "15. L'unité de force est :", "15. The unit of force is:", [w("le newton", "the newton"), w("le joule", "the joule"), w("le watt", "the watt"), w("le pascal", "the pascal")], 0, "N = kg·m/s².", "N = kg·m/s²."),
        m(1, "16. Le poids d'un sac de ciment de 50 kg vaut :", "16. The weight of a 50 kg bag of cement is:", ["500 N", "50 N", "5 N", "5 000 N"], 0, "P = mg = 50 × 10.", "W = mg = 50 × 10."),
        m(1, "17. Le travail d'une force de 20 N qui déplace son point d'application de 5 m dans sa direction vaut :", "17. The work of a 20 N force moving its point of application 5 m in its own direction is:", ["100 J", "4 J", "25 J", "200 J"], 0, "W = F × d.", "W = F × d."),
        m(1, "18. Une grue fournit 100 J en 4 s. Sa puissance est :", "18. A crane supplies 100 J in 4 s. Its power is:", ["25 W", "400 W", "104 W", "0,04 W"], 0, "P = W/t.", "P = W/t."),
        m(2, "19. Si on double la distance entre deux charges, la force de Coulomb est :", "19. If the distance between two charges is doubled, the Coulomb force is:", [w("divisée par 4", "divided by 4"), w("divisée par 2", "halved"), w("doublée", "doubled"), w("inchangée", "unchanged")], 0, "F ∝ 1/d².", "F ∝ 1/d²."),
        m(1, "20. L'unité du champ électrique est :", "20. The unit of electric field is:", ["V/m", "T", "A", "Ω"], 0, "E = U/d en V/m (ou N/C).", "E = U/d in V/m (or N/C)."),
        m(1, "21. L'unité du champ magnétique est :", "21. The unit of magnetic field is:", [w("le tesla", "the tesla"), w("le weber", "the weber"), w("le henry", "the henry"), w("le volt", "the volt")], 0, "T.", "T."),
        m(2, "22. À température constante, si la pression d'un gaz parfait double, son volume :", "22. At constant temperature, if the pressure of an ideal gas doubles, its volume:", [w("est divisé par 2", "is halved"), w("double", "doubles"), w("ne change pas", "is unchanged"), w("quadruple", "quadruples")], 0, "Loi de Boyle-Mariotte : PV = constante.", "Boyle's law: PV = constant."),
        m(1, "23. Une onde de longueur d'onde 2 m et de fréquence 5 Hz se propage à :", "23. A wave of wavelength 2 m and frequency 5 Hz travels at:", ["10 m/s", "2,5 m/s", "0,4 m/s", "7 m/s"], 0, "v = λf.", "v = λf."),
        m(1, "24. Le son ne se propage pas :", "24. Sound does not travel:", [w("dans le vide", "in a vacuum"), w("dans l'eau", "in water"), w("dans l'acier", "in steel"), w("dans l'air", "in air")], 0, "Onde mécanique : il lui faut un milieu matériel.", "Mechanical wave: it needs a material medium."),
        m(2, "25. Dans un mouvement circulaire uniforme, l'accélération est :", "25. In uniform circular motion, the acceleration is:", [w("centripète", "centripetal"), w("nulle", "zero"), w("tangente à la trajectoire", "tangent to the path"), w("centrifuge", "centrifugal")], 0, "a = v²/R, dirigée vers le centre.", "a = v²/R, pointing to the centre."),
        m(1, "26. La quantité de mouvement d'un solide de 2 kg à 3 m/s vaut :", "26. The momentum of a 2 kg body at 3 m/s is:", ["6 kg·m/s", "9 kg·m/s", "1,5 kg·m/s", "18 kg·m/s"], 0, "p = mv.", "p = mv."),
      ]),
      B("CS.CHI.STOECHIO", "Chimie (C = 12, O = 16, Na = 23, H = 1 g/mol)", "Chemistry (C = 12, O = 16, Na = 23, H = 1 g/mol)", "", "", [
        m(1, "27. 22 g de CO₂ représentent :", "27. 22 g of CO₂ is:", ["0,5 mol", "1 mol", "2 mol", "0,25 mol"], 0, "M = 44 g/mol.", "M = 44 g/mol."),
        m(1, "28. 4 g de NaOH dissous dans 1 L donnent une concentration de :", "28. 4 g of NaOH in 1 L gives a concentration of:", ["0,1 mol/L", "4 mol/L", "0,4 mol/L", "1 mol/L"], 0, "n = 4/40 = 0,1 mol.", "n = 4/40 = 0.1 mol."),
        m(1, "29. 2 H₂ + O₂ → 2 H₂O. 4 mol de H₂ donnent :", "29. 2 H₂ + O₂ → 2 H₂O. 4 mol of H₂ give:", [w("4 mol d'eau", "4 mol of water"), w("2 mol d'eau", "2 mol of water"), w("8 mol d'eau", "8 mol of water"), w("1 mol d'eau", "1 mol of water")], 0, "Rapport 2 : 2.", "Ratio 2 : 2."),
        m(2, "30. Le noyau ²³⁸₉₂U émet une particule α. Le noyau fils est :", "30. ²³⁸₉₂U emits an α particle. The daughter nucleus is:", ["²³⁴₉₀Th", "²³⁴₉₂U", "²³⁸₉₃Np", "²³⁶₉₀Th"], 0, "A − 4 et Z − 2.", "A − 4 and Z − 2."),
        m(1, "31. La formule générale des alcanes est :", "31. The general formula of alkanes is:", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], 0, "Hydrocarbures saturés acycliques.", "Saturated acyclic hydrocarbons."),
        m(1, "32. Le groupe fonctionnel de l'éthanol est :", "32. The functional group of ethanol is:", [w("hydroxyle −OH", "hydroxyl −OH"), w("carboxyle −COOH", "carboxyl −COOH"), w("carbonyle C=O", "carbonyl C=O"), w("amine −NH₂", "amine −NH₂")], 0, "C₂H₅−OH.", "C₂H₅−OH."),
      ]),
      B("CG.CG.GEO_CMR", "Culture générale", "General knowledge", "", "", [
        m(1, "33. La capitale politique du Cameroun est :", "33. Cameroon's political capital is:", ["Yaoundé", "Douala", "Buea", "Bamenda"], 0, "Yaoundé.", "Yaoundé."),
        m(1, "34. Le second pont sur le Wouri relie les deux rives de :", "34. The second bridge over the Wouri links the two banks of:", ["Douala", "Edéa", "Kribi", "Limbé"], 0, "Il double l'ancien pont du Wouri à Douala.", "It doubles the old Wouri bridge in Douala."),
        m(1, "35. La Banque mondiale a son siège à :", "35. The World Bank is headquartered in:", ["Washington", "Genève", "Londres", "Paris"], 0, "Washington D.C.", "Washington D.C."),
      ]),
      B("CG.FR.GRAMMAIRE", "Français", "French", "", "", [
        m(1, "36. Quelle phrase est correcte ?", "36. Which French sentence is correct?", ["Les travaux que nous avons effectués", "Les travaux que nous avons effectué", "Les travaux que nous avons effectuées", "Les travaux que nous avont effectués"], 0, "COD « que » (= les travaux, masculin pluriel) placé avant avoir.", "Object « que » (= les travaux, masculine plural) placed before avoir."),
        m(1, "37. Un synonyme de « édifier » est :", "37. A synonym of « édifier » is:", [w("construire", "to build"), w("détruire", "to destroy"), w("dessiner", "to draw"), w("vendre", "to sell")], 0, "Édifier un bâtiment = le construire.", "Édifier a building = to build it."),
        m(1, "38. Le pluriel de « travail » (au sens d'ouvrage) est :", "38. The plural of « travail » (piece of work) is:", ["travaux", "travails", "travaills", "travaus"], 0, "Pluriel en -aux.", "Plural in -aux."),
      ]),
      B("CG.ANG.GRAMMAR", "Anglais", "English", "", "", [
        m(1, "39. The new bridge ___ built in 2017.", "39. The new bridge ___ built in 2017.", ["was", "is", "has", "were"], 0, "Passif au prétérit, sujet singulier.", "Past simple passive, singular subject."),
        m(1, "40. The opposite of \"strong\" is:", "40. The opposite of \"strong\" is:", ["weak", "tall", "heavy", "hard"], 0, "Strong ≠ weak.", "Strong ≠ weak."),
      ]),
    ]),
  ]),
];

// Suffisance des données (UCAC-ICAM) : cinq réponses types.
const SUFF: C[] = [
  w("A : l'information (1) seule suffit, pas la (2)", "A: statement (1) alone is enough, not (2)"),
  w("B : l'information (2) seule suffit, pas la (1)", "B: statement (2) alone is enough, not (1)"),
  w("C : il faut (1) et (2) ensemble", "C: (1) and (2) are needed together"),
  w("D : chacune suffit seule", "D: each statement alone is enough"),
  w("E : (1) et (2) ensemble ne suffisent pas", "E: (1) and (2) together are not enough"),
];
const sd = (d: number, fr: string, en: string, ok: number, sFr: string, sEn: string): Q => m(d, fr, en, SUFF, ok, sFr, sEn);

// Plan d'une pièce à l'échelle 1/50 : rectangle de 6 cm × 4 cm (soit 240 px × 160 px à 40 px/cm).
const FIG_PLAN: Fig = {
  svg: SVG(340, 260, `<rect x="50" y="40" width="240" height="160" fill="#f1f5f9" stroke="#0f172a" stroke-width="3"/><line x1="130" y1="200" x2="190" y2="200" stroke="#fff" stroke-width="4"/><path d="M130,200 A60,60 0 0 1 190,140" fill="none" stroke="#047857" stroke-width="1.5"/><g stroke="#0f172a" stroke-width="1"><line x1="50" y1="20" x2="290" y2="20"/><line x1="50" y1="14" x2="50" y2="26"/><line x1="290" y1="14" x2="290" y2="26"/><line x1="310" y1="40" x2="310" y2="200"/><line x1="304" y1="40" x2="316" y2="40"/><line x1="304" y1="200" x2="316" y2="200"/></g><g fill="#0f172a"><text x="150" y="16">6 cm</text><text x="316" y="125">4 cm</text><text x="140" y="125">Salle</text><text x="50" y="240">Échelle 1/50 – porte de 1,5 cm sur le plan</text></g>`),
  altFr: "Plan d'une salle rectangulaire à l'échelle 1/50 : 6 cm de long et 4 cm de large sur le plan, avec une porte de 1,5 cm sur le mur du bas (arc d'ouverture en vert).",
  altEn: "Plan of a rectangular room at scale 1/50: 6 cm long and 4 cm wide on the plan, with a 1.5 cm door on the bottom wall (opening arc in green).",
};

// ─── UCAC-ICAM : maths, physique, logique, français et dissertation, puis entretien ─────────────────────────────
const UCAC: PaperSeed[] = [
  S("paper-ucac_icam-math-1", "UCAC_ICAM", "MATH", 120, "Concours UCAC-ICAM – Mathématiques (2 h), sujet type", "UCAC-ICAM entrance exam – Mathematics (2 h), model paper", [
    P("QCM et calculs", "MCQ and calculations", [
      B("CS.MATH.ANALYSE_QCM", "Exercice 1 – Analyse", "Exercise 1 – Calculus", "", "", [
        m(1, "1. lim (x² − 1)/(x − 1) quand x → 1 vaut :", "1. lim (x² − 1)/(x − 1) as x → 1 is:", ["2", "0", "1", "+∞"], 0, "(x − 1)(x + 1)/(x − 1) = x + 1 → 2.", "(x − 1)(x + 1)/(x − 1) = x + 1 → 2.", 2),
        m(1, "2. La dérivée de √x sur ]0 ; +∞[ est :", "2. The derivative of √x on ]0; +∞[ is:", ["1/(2√x)", "2√x", "1/√x", "√x/2"], 0, "(x^(1/2))′ = (1/2)x^(−1/2).", "(x^(1/2))′ = (1/2)x^(−1/2).", 2),
        m(2, "3. La fonction x ↦ x³ − 3x est décroissante sur :", "3. The function x ↦ x³ − 3x is decreasing on:", ["[−1 ; 1]", "[1 ; +∞[", "ℝ", "]−∞ ; −1]"], 0, "f′(x) = 3(x² − 1) ≤ 0 sur [−1 ; 1].", "f′(x) = 3(x² − 1) ≤ 0 on [−1; 1].", 2),
        m(2, "4. lim (1 + 1/x)ˣ quand x → +∞ vaut :", "4. lim (1 + 1/x)ˣ as x → +∞ is:", ["e", "1", "+∞", "0"], 0, "x·ln(1 + 1/x) → 1, donc la limite est e¹.", "x·ln(1 + 1/x) → 1, so the limit is e¹.", 2),
      ]),
      B("CS.MATH.DENOMBREMENT_PROBA", "Exercice 2 – Dénombrement et probabilités", "Exercise 2 – Counting and probability", "", "", [
        n(2, 1, "1. Combien d'anagrammes (avec ou sans sens) du mot ICAM peut-on écrire ?", "1. How many arrangements (meaningful or not) of the word ICAM are there?", 24, ["4 lettres distinctes : 4!.", "4! = 24."], ["4 distinct letters: 4!.", "4! = 24."]),
        n(2, 2, "2. Combien de codes de 4 chiffres tous différents peut-on former avec les chiffres 0 à 9 ?", "2. How many 4-digit codes with all digits different can be formed from 0 to 9?", 5040, ["Arrangements A(10,4).", "10 × 9 × 8 × 7 = 5 040."], ["Arrangements A(10,4).", "10 × 9 × 8 × 7 = 5,040."]),
        n(2, 1, "3. On lance 3 pièces équilibrées. Calcule la probabilité d'obtenir 3 « pile ».", "3. Three fair coins are tossed. Compute the probability of 3 heads.", 0.125, ["Indépendance.", "(1/2)³ = 1/8 = 0,125."], ["Independence.", "(1/2)³ = 1/8 = 0.125."]),
      ]),
      B("CS.MATH.COMPLEXES_QCM", "Exercice 3 – Complexes et suites", "Exercise 3 – Complex numbers and sequences", "", "", [
        m(1, "1. Le module de (1 + i)/(1 − i) est :", "1. The modulus of (1 + i)/(1 − i) is:", ["1", "√2", "2", "0"], 0, "|1 + i| = |1 − i| = √2.", "|1 + i| = |1 − i| = √2.", 2),
        m(2, "2. (1 + i)/(1 − i) est égal à :", "2. (1 + i)/(1 − i) equals:", ["i", "−i", "1", "2i"], 0, "(1 + i)²/2 = 2i/2 = i.", "(1 + i)²/2 = 2i/2 = i.", 2),
        m(2, "3. La suite définie par uₙ = 3 × 2ⁿ vérifie :", "3. The sequence uₙ = 3 × 2ⁿ satisfies:", ["uₙ₊₁ = 2uₙ", "uₙ₊₁ = uₙ + 2", "uₙ₊₁ = 3uₙ", "uₙ₊₁ = uₙ + 3"], 0, "uₙ₊₁ = 3 × 2ⁿ⁺¹ = 2uₙ.", "uₙ₊₁ = 3 × 2ⁿ⁺¹ = 2uₙ.", 2),
      ]),
    ]),
  ]),
  S("paper-ucac_icam-phy-1", "UCAC_ICAM", "PHY", 120, "Concours UCAC-ICAM – Physique (2 h), sujet type", "UCAC-ICAM entrance exam – Physics (2 h), model paper", [
    P("Exercices – g = 10 m/s²", "Exercises – g = 10 m/s²", [
      B("CG.PHY.CINEMATIQUE", "Exercice 1 – Cinématique", "Exercise 1 – Kinematics",
        "Une moto démarre et atteint 20 m/s en 10 s, avec une accélération constante. Ensuite, sur un autre site, une pierre est lancée horizontalement à 10 m/s du haut d'une falaise de 20 m.",
        "A motorbike starts and reaches 20 m/s in 10 s with constant acceleration. Separately, a stone is thrown horizontally at 10 m/s from the top of a 20 m cliff.", [
          n(2, 1, "1° Calcule l'accélération de la moto, en m/s².", "1° Compute the motorbike's acceleration, in m/s².", 2, ["a = Δv/Δt.", "a = 20/10 = 2 m/s²."], ["a = Δv/Δt.", "a = 20/10 = 2 m/s²."]),
          n(2, 1, "2° Calcule la distance parcourue pendant ces 10 s, en m.", "2° Compute the distance covered in those 10 s, in m.", 100, ["d = ½at².", "d = 0,5 × 2 × 100 = 100 m."], ["d = ½at².", "d = 0.5 × 2 × 100 = 100 m."]),
          n(2, 2, "3° Calcule la durée de chute de la pierre, en s.", "3° Compute how long the stone falls, in s.", 2, ["Verticalement : h = ½gt².", "t = √(2 × 20/10) = 2 s."], ["Vertically: h = ½gt².", "t = √(2 × 20/10) = 2 s."]),
          n(2, 2, "4° La chute dure 2 s. À quelle distance du pied de la falaise la pierre tombe-t-elle, en m ?", "4° The fall lasts 2 s. How far from the foot of the cliff does the stone land, in m?", 20, ["Horizontalement : mouvement uniforme, x = v₀t.", "x = 10 × 2 = 20 m."], ["Horizontally: uniform motion, x = v₀t.", "x = 10 × 2 = 20 m."]),
        ]),
      B("CS.PHY.ELEC_QCM", "Exercice 2 – Électricité", "Exercise 2 – Electricity", "", "", [
        m(1, "1. Un condensateur de 10 µF est chargé sous 12 V. Sa charge vaut :", "1. A 10 µF capacitor is charged to 12 V. Its charge is:", ["120 µC", "1,2 µC", "0,83 µC", "22 µC"], 0, "Q = CU = 10·10⁻⁶ × 12.", "Q = CU = 10·10⁻⁶ × 12.", 2),
        m(2, "2. La constante de temps d'un dipôle RC avec R = 1 kΩ et C = 100 µF est :", "2. The time constant of an RC circuit with R = 1 kΩ and C = 100 µF is:", ["0,1 s", "10 s", "100 s", "0,01 s"], 0, "τ = RC = 10³ × 10⁻⁴ = 0,1 s.", "τ = RC = 10³ × 10⁻⁴ = 0.1 s.", 2),
        m(1, "3. Un appareil de 2 kW fonctionne 3 h. Il consomme :", "3. A 2 kW appliance runs for 3 h. It uses:", ["6 kWh", "1,5 kWh", "5 kWh", "6 000 kWh"], 0, "E = P × t = 2 × 3.", "E = P × t = 2 × 3.", 2),
      ]),
      B("CS.PHY.FLUIDES_THERMO", "Exercice 3 – Calorimétrie", "Exercise 3 – Heat", "On donne la capacité thermique massique de l'eau : c = 4 180 J/(kg·°C).", "Specific heat capacity of water: c = 4,180 J/(kg·°C).", [
        n(4, 1, "1. Calcule l'énergie nécessaire pour chauffer 2 kg d'eau de 20 °C à 70 °C, en kJ.", "1. Compute the energy needed to heat 2 kg of water from 20 °C to 70 °C, in kJ.", 418, ["Q = m·c·Δθ.", "Q = 2 × 4 180 × 50 = 418 000 J = 418 kJ."], ["Q = m·c·Δθ.", "Q = 2 × 4,180 × 50 = 418,000 J = 418 kJ."]),
        n(2, 2, "2. Un chauffe-eau de 2 000 W, sans pertes, fournit ces 418 kJ. Calcule la durée de chauffage, en s.", "2. A 2,000 W water heater with no losses supplies these 418 kJ. Compute the heating time, in s.", 209, ["t = Q/P.", "t = 418 000/2 000 = 209 s."], ["t = Q/P.", "t = 418,000/2,000 = 209 s."]),
      ]),
    ]),
  ]),
  S("paper-ucac_icam-logic-1", "UCAC_ICAM", "LOGIC", 60, "Concours UCAC-ICAM – Logique (1 h), sujet type", "UCAC-ICAM entrance exam – Logic (1 h), model paper", [
    P("Suffisance des données et logique", "Data sufficiency and logic", [
      B("CS.LOGIC.SUFFISANCE", "Suffisance des données", "Data sufficiency",
        "Pour chaque question, dites si les informations (1) et (2) permettent d'y répondre. Choisissez A, B, C, D ou E.",
        "For each question, decide whether statements (1) and (2) are enough to answer it. Choose A, B, C, D or E.", [
          sd(1, "1. Quelle est la valeur de x ? (1) 2x + 3 = 11. (2) x² = 16.", "1. What is x? (1) 2x + 3 = 11. (2) x² = 16.", 0, "(1) donne x = 4 ; (2) donne x = 4 ou −4.", "(1) gives x = 4; (2) gives x = 4 or −4."),
          sd(1, "2. Quel âge a Marie ? (1) Marie a 3 ans de plus que Paul. (2) Paul a 12 ans.", "2. How old is Marie? (1) Marie is 3 years older than Paul. (2) Paul is 12.", 2, "Ensemble : 15 ans ; séparément, impossible.", "Together: 15; separately, impossible."),
          sd(2, "3. L'entier x est-il pair ? (1) 3x est pair. (2) x + 4 est pair.", "3. Is the integer x even? (1) 3x is even. (2) x + 4 is even.", 3, "3x pair ⇒ x pair (3 est impair) ; x + 4 pair ⇒ x pair.", "3x even ⇒ x even (3 is odd); x + 4 even ⇒ x even."),
          sd(2, "4. Quelle est l'aire d'un rectangle ? (1) Son périmètre vaut 20 cm. (2) Sa longueur vaut 6 cm.", "4. What is the area of a rectangle? (1) Its perimeter is 20 cm. (2) Its length is 6 cm.", 2, "Ensemble : largeur 4 cm, aire 24 cm².", "Together: width 4 cm, area 24 cm²."),
          sd(2, "5. n est-il divisible par 6 ? (1) n est divisible par 3. (2) n est divisible par 4.", "5. Is n divisible by 6? (1) n is divisible by 3. (2) n is divisible by 4.", 2, "Seule, chacune laisse un doute (3 ; 4) ; ensemble, n est multiple de 12 donc de 6.", "Alone, each leaves doubt (3; 4); together n is a multiple of 12, hence of 6."),
          sd(2, "6. Quel est le prix d'un cahier ? (1) 3 cahiers et 2 stylos coûtent 1 300 FCFA. (2) Un stylo coûte 200 FCFA.", "6. What does an exercise book cost? (1) 3 books and 2 pens cost 1,300 FCFA. (2) A pen costs 200 FCFA.", 2, "Ensemble : 3c = 1 300 − 400 = 900, c = 300 FCFA.", "Together: 3b = 1,300 − 400 = 900, b = 300 FCFA."),
          sd(2, "7. A-t-on a > b ? (1) a − b > 0. (2) a² > b².", "7. Is a > b? (1) a − b > 0. (2) a² > b².", 0, "(1) suffit ; (2) non : a = −3, b = 1 donne a² > b² mais a < b.", "(1) is enough; (2) is not: a = −3, b = 1 gives a² > b² yet a < b."),
          sd(2, "8. Quelle est la valeur de y ? (1) x + y = 10. (2) 2x + 2y = 20.", "8. What is y? (1) x + y = 10. (2) 2x + 2y = 20.", 4, "(2) est la même équation que (1) : une infinité de solutions.", "(2) is the same equation as (1): infinitely many solutions."),
          sd(1, "9. Combien d'élèves compte la classe ? (1) Il y a plus de filles que de garçons. (2) Il y a 18 filles et 15 garçons.", "9. How many students are in the class? (1) There are more girls than boys. (2) There are 18 girls and 15 boys.", 1, "(2) donne 33 élèves ; (1) ne donne aucun nombre.", "(2) gives 33 students; (1) gives no number."),
        ]),
      B("CS.LOGIC.PROPOSITIONS", "Logique des propositions", "Propositional logic", "", "", [
        m(1, "10. La négation de « P et Q » est :", "10. The negation of \"P and Q\" is:", [w("non P ou non Q", "not P or not Q"), w("non P et non Q", "not P and not Q"), w("P ou Q", "P or Q"), w("non P et Q", "not P and Q")], 0, "Loi de De Morgan.", "De Morgan's law."),
        m(1, "11. L'implication P ⇒ Q est fausse seulement quand :", "11. The implication P ⇒ Q is false only when:", [w("P est vraie et Q fausse", "P is true and Q false"), w("P est fausse et Q vraie", "P is false and Q true"), w("P et Q sont fausses", "P and Q are false"), w("P et Q sont vraies", "P and Q are true")], 0, "Table de vérité de l'implication.", "Truth table of implication."),
        m(2, "12. La contraposée de « s'il pleut, je prends un parapluie » est :", "12. The contrapositive of \"if it rains, I take an umbrella\" is:", [w("si je ne prends pas de parapluie, il ne pleut pas", "if I do not take an umbrella, it is not raining"), w("si je prends un parapluie, il pleut", "if I take an umbrella, it is raining"), w("s'il ne pleut pas, je ne prends pas de parapluie", "if it does not rain, I do not take an umbrella"), w("il pleut et je ne prends pas de parapluie", "it rains and I do not take an umbrella")], 0, "Contraposée de P ⇒ Q : non Q ⇒ non P.", "Contrapositive of P ⇒ Q: not Q ⇒ not P."),
        m(1, "13. « P ou Q » est vraie et P est fausse. Alors :", "13. \"P or Q\" is true and P is false. Then:", [w("Q est vraie", "Q is true"), w("Q est fausse", "Q is false"), w("on ne peut rien dire de Q", "nothing can be said about Q"), w("P et Q sont vraies", "P and Q are true")], 0, "Le « ou » n'est vrai que si au moins une proposition l'est.", "\"Or\" is true only if at least one statement is."),
      ]),
    ]),
  ]),
  S("paper-ucac_icam-fr-1", "UCAC_ICAM", "FR", 120, "Concours UCAC-ICAM – Français et dissertation (2 h), sujet type", "UCAC-ICAM entrance exam – French and essay (2 h), model paper", [
    P("Partie I – Langue française", "Part I – French language", [
      B("CG.FR.VOCABULAIRE", "Vocabulaire et grammaire", "Vocabulary and grammar", "", "", [
        m(1, "1. Quel mot est le paronyme d'« éminent » ?", "1. Which word is the paronym of « éminent »?", ["imminent", "important", "élevé", "illustre"], 0, "Éminent = remarquable ; imminent = sur le point d'arriver.", "Éminent = outstanding; imminent = about to happen."),
        m(1, "2. Le contraire de « prolixe » est :", "2. The opposite of « prolixe » is:", ["concis", "bavard", "lent", "confus"], 0, "Prolixe = trop long ; concis = bref.", "Prolixe = wordy; concis = concise."),
        m(1, "3. Quelle phrase est correcte ?", "3. Which sentence is correct?", ["Si j'avais su, je serais venu.", "Si j'aurais su, je serais venu.", "Si j'avais su, je serai venu.", "Si je savais, je serais venu hier."], 0, "Si + plus-que-parfait, conditionnel passé.", "Si + pluperfect, past conditional."),
        m(1, "4. Dans « Je doute qu'il vienne », « vienne » est au :", "4. In « Je doute qu'il vienne », « vienne » is in the:", [w("subjonctif présent", "present subjunctive"), w("indicatif présent", "present indicative"), w("conditionnel", "conditional"), w("impératif", "imperative")], 0, "Douter que entraîne le subjonctif.", "Douter que takes the subjunctive."),
        m(1, "5. « Ingénieux » signifie :", "5. « Ingénieux » means:", [w("habile à inventer", "clever at inventing"), w("ingénieur", "engineer"), w("naïf", "naïve"), w("ignorant", "ignorant")], 0, "Ne pas confondre avec ingénu (naïf).", "Not to be confused with ingénu (naïve)."),
        m(1, "6. Quelle orthographe est correcte ?", "6. Which spelling is correct?", ["Quelles que soient les difficultés", "Quelque soient les difficultés", "Quelle que soit les difficultés", "Quels que soient les difficultés"], 0, "« Quel » s'accorde avec le sujet « les difficultés » (féminin pluriel).", "« Quel » agrees with « les difficultés » (feminine plural)."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« La technique libère-t-elle l'homme ou l'asservit-elle ? » Vous répondrez dans une dissertation organisée, illustrée d'exemples précis.",
          "\"Does technology free people or enslave them?\" Answer in an organised essay with precise examples.",
          diss(4, 3, 4, 3),
          ["Introduction : définir technique, libérer, asservir ; poser le problème ; annoncer le plan.", "I. La technique libère : moins d'efforts physiques, santé, communication, énergie (ex. téléphone, médecine, machines agricoles).", "II. Elle peut asservir : dépendance aux écrans, chômage technologique, pollution, surveillance.", "III. Tout dépend de l'usage : rôle de l'éthique, de l'éducation et de l'ingénieur responsable.", "Conclusion : réponse nuancée, ouverture sur l'intelligence artificielle."],
          ["Introduction: define technology, free, enslave; state the problem; announce the plan.", "I. Technology frees: less physical effort, health, communication, energy (e.g. phones, medicine, farm machines).", "II. It can enslave: screen dependence, job losses, pollution, surveillance.", "III. It depends on use: ethics, education and the responsible engineer.", "Conclusion: balanced answer, opening on artificial intelligence."]),
      ]),
    ]),
  ]),
];

// ─── EAMAU Lomé : maths 2 h, dessin 2 h, culture générale 1 h, français 2 h, physique 2 h ───────────────────────
const EAMAU: PaperSeed[] = [
  S("paper-eamau-math-1", "EAMAU", "MATH", 120, "Concours EAMAU (architecture et urbanisme) – Mathématiques (2 h), sujet type", "EAMAU entrance exam (architecture and planning) – Mathematics (2 h), model paper", [
    P("Exercices", "Exercises", [
      B("CG.MATH.ANALYSE", "Exercice 1 – Fonction et optimisation", "Exercise 1 – Function and optimisation",
        "Un architecte dispose de 40 m de clôture pour entourer un jardin rectangulaire de côtés x et 20 − x (en m).",
        "An architect has 40 m of fencing to enclose a rectangular garden with sides x and 20 − x (in m).", [
          m(1, "1° L'aire du jardin s'écrit :", "1° The area of the garden is:", ["A(x) = x(20 − x)", "A(x) = 2x + 2(20 − x)", "A(x) = x² + 20", "A(x) = 40x"], 0, "Aire = longueur × largeur.", "Area = length × width.", 3),
          n(3, 2, "2° Pour quelle valeur de x l'aire est-elle maximale (en m) ?", "2° For which x is the area largest (in m)?", 10, ["A′(x) = 20 − 2x s'annule en x = 10.", "Le jardin optimal est un carré de 10 m de côté."], ["A′(x) = 20 − 2x vanishes at x = 10.", "The best garden is a 10 m square."]),
          n(2, 1, "3° Calcule l'aire maximale, en m².", "3° Compute the maximum area, in m².", 100, ["A(10) = 10 × 10.", "= 100 m²."], ["A(10) = 10 × 10.", "= 100 m²."]),
        ]),
      B("CG.MATH.SUITES", "Exercice 2 – Suites", "Exercise 2 – Sequences",
        "Les marches d'un escalier ont des hauteurs qui forment une suite arithmétique : la 1re mesure 15 cm et chacune ajoute 0,5 cm à la précédente (escalier décoratif).",
        "The steps of a staircase have heights forming an arithmetic sequence: the 1st is 15 cm and each adds 0.5 cm to the previous one (decorative stairs).", [
          n(3, 1, "1° Calcule la hauteur de la 11e marche, en cm.", "1° Compute the height of the 11th step, in cm.", 20, ["h₁₁ = 15 + 10 × 0,5.", "= 20 cm."], ["h₁₁ = 15 + 10 × 0.5.", "= 20 cm."]),
          n(3, 2, "2° Calcule la hauteur totale des 11 marches, en cm.", "2° Compute the total height of the 11 steps, in cm.", 192.5, ["S = 11 × (15 + 20)/2.", "= 192,5 cm."], ["S = 11 × (15 + 20)/2.", "= 192.5 cm."]),
        ]),
      B("CG.MATH.PROBA", "Exercice 3 – Probabilités", "Exercise 3 – Probability", "Une urne contient 3 jetons rouges et 2 jetons verts. On tire successivement 2 jetons sans remise.", "A bag holds 3 red and 2 green tokens. Two tokens are drawn one after the other without replacement.", [
        n(3, 2, "1° Calcule la probabilité de tirer 2 jetons rouges.", "1° Compute the probability of drawing 2 red tokens.", 0.3, ["P = (3/5) × (2/4).", "= 6/20 = 0,3."], ["P = (3/5) × (2/4).", "= 6/20 = 0.3."]),
        n(3, 2, "2° Calcule la probabilité de tirer 2 jetons de couleurs différentes.", "2° Compute the probability of drawing 2 tokens of different colours.", 0.6, ["P = (3/5)(2/4) + (2/5)(3/4).", "= 6/20 + 6/20 = 0,6."], ["P = (3/5)(2/4) + (2/5)(3/4).", "= 6/20 + 6/20 = 0.6."]),
      ]),
    ]),
  ]),
  S("paper-eamau-art-1", "EAMAU", "ART", 120, "Concours EAMAU – Dessin (2 h), sujet type", "EAMAU entrance exam – Drawing (2 h), model paper", [
    P("Partie I – Lecture de plan et perspective", "Part I – Reading plans and perspective", [
      B("CG.ART.ECHELLES", "Exercice 1 – Échelle d'un plan", "Exercise 1 – Plan scale", "La figure ci-dessous est le plan d'une salle de classe à l'échelle 1/50.", "The figure below is the plan of a classroom at scale 1/50.", [
        n(1, 1, "1° Calcule la longueur réelle de la salle, en m.", "1° Compute the real length of the room, in m.", 3, ["Réel = plan × 50.", "6 cm × 50 = 300 cm = 3 m."], ["Real = plan × 50.", "6 cm × 50 = 300 cm = 3 m."]),
        n(1, 1, "2° Calcule la largeur réelle de la salle, en m.", "2° Compute the real width of the room, in m.", 2, ["4 cm × 50 = 200 cm.", "= 2 m."], ["4 cm × 50 = 200 cm.", "= 2 m."]),
        n(1, 1, "3° Calcule la surface réelle de la salle, en m².", "3° Compute the real floor area, in m².", 6, ["3 m × 2 m.", "= 6 m²."], ["3 m × 2 m.", "= 6 m²."]),
        n(1, 2, "4° Calcule la largeur réelle de la porte, en m.", "4° Compute the real width of the door, in m.", 0.75, ["1,5 cm × 50 = 75 cm.", "= 0,75 m."], ["1.5 cm × 50 = 75 cm.", "= 0.75 m."]),
      ], FIG_PLAN),
      B("CG.ART.PERSPECTIVE", "Exercice 2 – Perspective", "Exercise 2 – Perspective", "", "", [
        m(1, "1° Une perspective à deux points de fuite place ces points :", "1° Two-point perspective places the vanishing points:", [w("sur la ligne d'horizon", "on the horizon line"), w("au sol, devant l'objet", "on the ground, in front of the object"), w("au sommet de l'objet", "at the top of the object"), w("n'importe où", "anywhere")], 0, "Les points de fuite des horizontales sont sur la ligne d'horizon, à hauteur des yeux.", "Vanishing points of horizontal lines lie on the horizon, at eye level."),
        m(1, "2° En perspective cavalière, les fuyantes sont :", "2° In cavalier projection, receding lines are:", [w("parallèles entre elles", "parallel to each other"), w("concourantes en un point", "meeting at one point"), w("toujours verticales", "always vertical"), w("courbes", "curved")], 0, "Perspective parallèle : pas de point de fuite.", "Parallel projection: no vanishing point."),
        m(2, "3° Sur un plan, une ligne en pointillés représente souvent :", "3° On a plan, a dashed line often shows:", [w("un élément caché ou situé au-dessus du plan de coupe", "a hidden element or one above the cutting plane"), w("un mur porteur", "a load-bearing wall"), w("une cote", "a dimension"), w("une porte ouverte", "an open door")], 0, "Convention du dessin technique.", "Technical drawing convention."),
      ]),
    ]),
    P("Partie II – Dessin à main levée", "Part II – Freehand drawing", [
      B("CG.ART.ARCHITECTURE", "Exercice 3 – Composition", "Exercise 3 – Composition", "", "", [
        es(2, "Sur une feuille A4, dessinez à main levée, en perspective, une place de marché couverte d'une ville africaine : au moins un bâtiment, des étals, des personnages à l'échelle et une source de lumière clairement indiquée. Notez-vous avec la grille.",
          "On an A4 sheet, draw freehand, in perspective, a covered market square in an African town: at least one building, stalls, people to scale and a clearly shown light source. Mark yourself with the grid.",
          [["persp", "Perspective juste (horizon, fuyantes)", "Correct perspective (horizon, receding lines)", 4], ["prop", "Proportions et échelle humaine", "Proportions and human scale", 4], ["ombre", "Ombres et lumière cohérentes", "Consistent light and shade", 2], ["compo", "Composition et qualité du trait", "Composition and line quality", 3]],
          ["Tracer d'abord la ligne d'horizon à hauteur des yeux (environ 1,60 m) et placer les points de fuite.", "Esquisser les volumes simples (boîtes) du bâtiment et des étals, puis les détails.", "Placer les personnages : leurs yeux sont sur la ligne d'horizon s'ils sont debout sur le même sol.", "Ajouter les ombres à l'opposé de la source de lumière, puis repasser les traits utiles."],
          ["First draw the horizon at eye level (about 1.60 m) and place the vanishing points.", "Sketch the simple volumes (boxes) of the building and stalls, then the details.", "Place the people: their eyes lie on the horizon if they stand on the same ground.", "Add shadows opposite the light source, then go over the useful lines."]),
      ]),
    ]),
  ]),
  S("paper-eamau-cg-1", "EAMAU", "CG", 60, "Concours EAMAU – Culture générale (1 h), sujet type", "EAMAU entrance exam – General knowledge (1 h), model paper", [
    P("QCM", "MCQ", [
      B("CG.ART.ARCHITECTURE", "Architecture et urbanisme", "Architecture and town planning", "", "", [
        m(1, "1. La Grande Mosquée de Djenné (Mali) est construite en :", "1. The Great Mosque of Djenné (Mali) is built of:", [w("banco (terre crue)", "banco (mud brick)"), w("béton armé", "reinforced concrete"), w("acier", "steel"), w("marbre", "marble")], 0, "Plus grand édifice en terre crue du monde, crépi chaque année.", "The world's largest mud-brick building, re-plastered every year."),
        m(1, "2. Les églises monolithes taillées dans la roche se trouvent à :", "2. The rock-hewn monolithic churches are at:", ["Lalibela (Éthiopie)", "Tombouctou (Mali)", "Zanzibar (Tanzanie)", "Ouidah (Bénin)"], 0, "Lalibela, XIIe-XIIIe siècle, patrimoine mondial.", "Lalibela, 12th-13th century, World Heritage site."),
        m(1, "3. Le Corbusier est surtout connu comme :", "3. Le Corbusier is best known as:", [w("architecte et urbaniste du mouvement moderne", "an architect and planner of the modern movement"), w("peintre impressionniste", "an impressionist painter"), w("ingénieur de la tour Eiffel", "the Eiffel Tower engineer"), w("sculpteur grec", "a Greek sculptor")], 0, "Auteur de la villa Savoye et des « cinq points de l'architecture moderne ».", "Designer of Villa Savoye and the \"five points of modern architecture\"."),
        m(1, "4. La tour Eiffel a été achevée en :", "4. The Eiffel Tower was completed in:", ["1889", "1900", "1789", "1925"], 0, "Pour l'Exposition universelle de 1889.", "For the 1889 World's Fair."),
        m(1, "5. L'urbanisme est :", "5. Town planning is:", [w("l'art d'aménager les villes", "the art of organising towns"), w("l'étude des sols", "the study of soils"), w("la décoration intérieure", "interior design"), w("la construction des routes seulement", "road building only")], 0, "Il organise l'espace urbain : voirie, zonage, équipements.", "It organises urban space: streets, zoning, facilities."),
        m(1, "6. Le plus haut gratte-ciel du monde en 2026, le Burj Khalifa, se trouve à :", "6. The world's tallest skyscraper in 2026, the Burj Khalifa, is in:", ["Dubaï", "New York", "Shanghai", "Kuala Lumpur"], 0, "Environ 828 m, inauguré en 2010.", "About 828 m, opened in 2010."),
      ]),
      B("CG.CG.AFRIQUE", "Afrique et monde", "Africa and the world", "", "", [
        m(1, "7. La capitale du Togo est :", "7. The capital of Togo is:", ["Lomé", "Cotonou", "Accra", "Niamey"], 0, "Lomé, siège de l'EAMAU.", "Lomé, home of EAMAU."),
        m(1, "8. L'organisation des Nations unies chargée du patrimoine mondial est :", "8. The UN body in charge of World Heritage is:", ["l'UNESCO", "l'OMS", "la FAO", "l'UNICEF"], 0, "UNESCO : éducation, science et culture.", "UNESCO: education, science and culture."),
        m(1, "9. Le plus long fleuve d'Afrique est :", "9. Africa's longest river is:", [w("le Nil", "the Nile"), w("le Congo", "the Congo"), w("le Niger", "the Niger"), w("le Zambèze", "the Zambezi")], 0, "Environ 6 650 km.", "About 6,650 km."),
        m(1, "10. L'exode rural désigne :", "10. Rural exodus means:", [w("le départ des campagnes vers les villes", "people leaving the countryside for towns"), w("le retour des citadins au village", "townspeople returning to villages"), w("la migration des oiseaux", "bird migration"), w("le tourisme rural", "rural tourism")], 0, "Il alimente la croissance urbaine rapide en Afrique.", "It fuels rapid urban growth in Africa."),
      ]),
    ]),
  ]),
  S("paper-eamau-fr-1", "EAMAU", "FR", 120, "Concours EAMAU – Français (2 h), sujet type", "EAMAU entrance exam – French (2 h), model paper", [
    P("Résumé et discussion", "Summary and discussion", [
      B("CG.FR.CONTRACTION", "Compréhension du texte", "Text comprehension",
        "Lisez le texte.\n« Nos villes grandissent plus vite que nos plans. Chaque matin, de nouveaux quartiers naissent sans rues tracées, sans caniveaux, sans écoles. On accuse volontiers les habitants ; pourtant, ils ne font que répondre à un besoin que personne n'a anticipé. Bâtir une ville, ce n'est pas seulement poser des briques : c'est prévoir où l'eau coulera, où les enfants joueront, où l'on se rencontrera. L'architecte africain de demain devra moins dessiner des monuments qu'organiser la vie quotidienne. »",
        "Read the text (in French).\n\"Our cities grow faster than our plans. Every morning new districts appear without laid-out streets, drains or schools. People are quick to blame the residents; yet they are only meeting a need nobody foresaw. Building a city is not only laying bricks: it means planning where water will flow, where children will play, where people will meet. Tomorrow's African architect will have to design fewer monuments and organise more of daily life.\"", [
          m(1, "1° L'idée principale du texte est que :", "1° The main idea of the text is that:", [w("l'urbanisation rapide exige une planification de la vie quotidienne", "rapid urban growth demands planning for daily life"), w("les habitants sont responsables du désordre", "residents are to blame for the disorder"), w("il faut construire plus de monuments", "more monuments must be built"), w("les villes africaines ne grandissent pas", "African cities are not growing")], 0, "Dernière phrase : organiser la vie quotidienne.", "Last sentence: organise daily life.", 2),
          m(1, "2° « pourtant » exprime :", "2° « pourtant » expresses:", [w("une opposition", "a contrast"), w("une cause", "a cause"), w("une conséquence", "a result"), w("un but", "a purpose")], 0, "Pourtant = cependant.", "Pourtant = however.", 2),
          m(2, "3° Quel titre conviendrait le mieux ?", "3° Which title fits best?", [w("Planifier la ville avant qu'elle ne grandisse", "Planning the city before it grows"), w("Les briques de nos ancêtres", "Our ancestors' bricks"), w("Le monument parfait", "The perfect monument"), w("La campagne idéale", "The ideal countryside")], 0, "Le texte plaide pour l'anticipation urbaine.", "The text argues for planning ahead.", 2),
        ]),
      B("CG.FR.DISSERTATION", "Discussion", "Discussion", "", "", [
        es(2, "« L'architecte africain de demain devra moins dessiner des monuments qu'organiser la vie quotidienne. » Partagez-vous ce point de vue ? Vous répondrez dans un développement argumenté et illustré.",
          "\"Tomorrow's African architect will have to design fewer monuments and organise more of daily life.\" Do you share this view? Answer in a reasoned, illustrated essay (in French).",
          diss(4, 3, 4, 3),
          ["Introduction : situer la croissance urbaine africaine, reformuler la thèse, annoncer le plan.", "I. Arguments pour : quartiers spontanés, besoins en eau, assainissement, écoles, mobilité.", "II. Limites : les monuments portent l'identité et la fierté ; ils attirent le tourisme.", "Conclusion : concilier fonctions quotidiennes et symboles, ex. marchés couverts ou places publiques réussies."],
          ["Introduction: set African urban growth in context, restate the thesis, announce the plan.", "I. Arguments for: informal districts, water, sanitation, schools, transport needs.", "II. Limits: monuments carry identity and pride; they attract tourists.", "Conclusion: combine everyday functions and symbols, e.g. well-designed covered markets or squares."]),
      ]),
    ]),
  ]),
  S("paper-eamau-phy-1", "EAMAU", "PHY", 120, "Concours EAMAU – Physique (2 h), sujet type", "EAMAU entrance exam – Physics (2 h), model paper", [
    P("Exercices – g = 10 m/s²", "Exercises – g = 10 m/s²", [
      B("CG.PHY.DYNAMIQUE", "Exercice 1 – Travail, puissance et pression sur un chantier", "Exercise 1 – Work, power and pressure on a building site", "", "", [
        n(3, 1, "1° Une grue soulève 200 kg de parpaings à 15 m de hauteur. Calcule le travail du poids changé de signe (travail fourni), en J.", "1° A crane lifts 200 kg of blocks 15 m up. Compute the work supplied against weight, in J.", 30000, ["W = m·g·h.", "W = 200 × 10 × 15 = 30 000 J."], ["W = m·g·h.", "W = 200 × 10 × 15 = 30,000 J."]),
        n(3, 1, "2° L'opération dure 60 s. Calcule la puissance utile, en W.", "2° The operation lasts 60 s. Compute the useful power, in W.", 500, ["P = W/t.", "P = 30 000/60 = 500 W."], ["P = W/t.", "P = 30,000/60 = 500 W."]),
        n(4, 2, "3° Un poteau exerce une force de 1 000 N sur une semelle de 0,5 m². Calcule la pression sur le sol, en Pa.", "3° A post exerts 1,000 N on a 0.5 m² footing. Compute the pressure on the ground, in Pa.", 2000, ["p = F/S.", "p = 1 000/0,5 = 2 000 Pa."], ["p = F/S.", "p = 1,000/0.5 = 2,000 Pa."]),
      ]),
      B("CG.PHY.ELECTRICITE", "Exercice 2 – Éclairage d'un bâtiment", "Exercise 2 – Lighting a building", "Une lampe porte l'indication « 220 V – 60 W ». L'énergie électrique coûte 100 FCFA le kWh.", "A lamp is rated \"220 V – 60 W\". Electricity costs 100 FCFA per kWh.", [
        n(3, 2, "1° Calcule l'intensité du courant dans la lampe, en A (arrondie au centième).", "1° Compute the current in the lamp, in A (to the nearest hundredth).", 0.27, ["I = P/U.", "I = 60/220 ≈ 0,27 A."], ["I = P/U.", "I = 60/220 ≈ 0.27 A."], 0.01),
        n(3, 1, "2° Calcule l'énergie consommée en 5 h, en kWh.", "2° Compute the energy used in 5 h, in kWh.", 0.3, ["E = P × t = 0,06 kW × 5 h.", "= 0,3 kWh."], ["E = P × t = 0.06 kW × 5 h.", "= 0.3 kWh."]),
        n(4, 1, "3° Calcule le coût de 5 h d'éclairage pour 10 lampes identiques, en FCFA.", "3° Compute the cost of 5 h of lighting for 10 identical lamps, in FCFA.", 300, ["Énergie : 10 × 0,3 = 3 kWh.", "Coût : 3 × 100 = 300 FCFA."], ["Energy: 10 × 0.3 = 3 kWh.", "Cost: 3 × 100 = 300 FCFA."]),
      ]),
    ]),
  ]),
];

// ─── EAMAC Niamey (aviation civile, Bac+2 scientifique) : maths 4 h, physique 4 h, français 4 h, anglais ───────────
const EAMAC: PaperSeed[] = [
  S("paper-eamac-math-1", "EAMAC", "MATH", 240, "Concours EAMAC – Mathématiques (4 h), sujet type", "EAMAC entrance exam – Mathematics (4 h), model paper", [
    P("Exercices", "Exercises", [
      B("FM.ESP_VECT", "Exercice 1 – Algèbre linéaire", "Exercise 1 – Linear algebra", "On considère la matrice A = (2 1 ; 1 2) (lignes séparées par « ; »).", "Consider the matrix A = (2 1; 1 2) (rows separated by \";\").", [
        n(2, 1, "1° Calcule det A.", "1° Compute det A.", 3, ["det A = 2 × 2 − 1 × 1.", "= 3."], ["det A = 2 × 2 − 1 × 1.", "= 3."]),
        m(2, "2° Les valeurs propres de A sont :", "2° The eigenvalues of A are:", ["1 et 3", "2 et 2", "0 et 4", "−1 et 3"], 0, "det(A − λI) = (2 − λ)² − 1 = 0 ⇔ λ = 1 ou λ = 3.", "det(A − λI) = (2 − λ)² − 1 = 0 ⇔ λ = 1 or λ = 3.", 3),
        m(2, "3° Un vecteur propre associé à la valeur propre 3 est :", "3° An eigenvector for the eigenvalue 3 is:", ["(1 ; 1)", "(1 ; −1)", "(1 ; 0)", "(0 ; 1)"], 0, "A(1 ; 1) = (3 ; 3) = 3(1 ; 1).", "A(1; 1) = (3; 3) = 3(1; 1).", 2),
      ]),
      B("FM.EQ_DIFF", "Exercice 2 – Équation différentielle", "Exercise 2 – Differential equation", "On considère (E) : y′ + 2y = 4, avec y(0) = 0.", "Consider (E): y′ + 2y = 4, with y(0) = 0.", [
        m(1, "1° La solution générale de (E) est :", "1° The general solution of (E) is:", ["y = 2 + Ce⁻²ˣ", "y = 4 + Ce⁻²ˣ", "y = 2 + Ce²ˣ", "y = Ce⁻²ˣ"], 0, "Solution constante 2, plus la solution de y′ + 2y = 0.", "Constant solution 2, plus the solution of y′ + 2y = 0.", 2),
        n(3, 2, "2° Avec y(0) = 0, calcule y(1) (arrondi au millième).", "2° With y(0) = 0, compute y(1) (to the nearest thousandth).", 1.729, ["2 + C = 0, donc C = −2 et y = 2 − 2e⁻²ˣ.", "y(1) = 2 − 2e⁻² ≈ 1,729."], ["2 + C = 0, so C = −2 and y = 2 − 2e⁻²ˣ.", "y(1) = 2 − 2e⁻² ≈ 1.729."], 0.001),
        n(2, 1, "3° Vers quelle valeur tend y(x) quand x → +∞ ?", "3° What does y(x) tend to as x → +∞?", 2, ["e⁻²ˣ → 0.", "y → 2."], ["e⁻²ˣ → 0.", "y → 2."]),
      ]),
      B("MATH.INTEGRALES", "Exercice 3 – Intégration par parties", "Exercise 3 – Integration by parts", "", "", [
        n(3, 2, "1° Calcule ∫₀¹ x eˣ dx.", "1° Compute ∫₀¹ x eˣ dx.", 1, ["Par parties : [x eˣ]₀¹ − ∫₀¹ eˣ dx.", "= e − (e − 1) = 1."], ["By parts: [x eˣ]₀¹ − ∫₀¹ eˣ dx.", "= e − (e − 1) = 1."]),
        n(3, 2, "2° Calcule ∫₁ᵉ ln x dx.", "2° Compute ∫₁ᵉ ln x dx.", 1, ["Une primitive est x ln x − x.", "(e − e) − (0 − 1) = 1."], ["An antiderivative is x ln x − x.", "(e − e) − (0 − 1) = 1."]),
      ]),
    ]),
  ]),
  S("paper-eamac-phy-1", "EAMAC", "PHY", 240, "Concours EAMAC – Physique (4 h), sujet type", "EAMAC entrance exam – Physics (4 h), model paper", [
    P("Exercices – g = 10 m/s²", "Exercises – g = 10 m/s²", [
      B("CS.PHY.MECA_QCM", "Exercice 1 – Décollage d'un avion", "Exercise 1 – Aircraft take-off", "Un avion part du repos et accélère uniformément à 2,5 m/s² sur la piste jusqu'à sa vitesse de décollage de 75 m/s.", "An aircraft starts from rest and accelerates uniformly at 2.5 m/s² along the runway up to its take-off speed of 75 m/s.", [
        n(4, 1, "1° Calcule la durée du roulage, en s.", "1° Compute the take-off roll time, in s.", 30, ["t = v/a.", "t = 75/2,5 = 30 s."], ["t = v/a.", "t = 75/2.5 = 30 s."]),
        n(4, 2, "2° Calcule la longueur de piste nécessaire, en m.", "2° Compute the runway length needed, in m.", 1125, ["d = v²/(2a).", "d = 5 625/5 = 1 125 m."], ["d = v²/(2a).", "d = 5,625/5 = 1,125 m."]),
      ]),
      B("CS.PHY.FLUIDES_THERMO", "Exercice 2 – Portance", "Exercise 2 – Lift", "Air : ρ = 1,2 kg/m³. Aile : surface S = 20 m², coefficient de portance C_z = 0,5. Vitesse de l'air par rapport à l'aile : v = 50 m/s.", "Air: ρ = 1.2 kg/m³. Wing: area S = 20 m², lift coefficient C_L = 0.5. Air speed relative to the wing: v = 50 m/s.", [
        n(3, 1, "1° Calcule la pression dynamique ½ρv², en Pa.", "1° Compute the dynamic pressure ½ρv², in Pa.", 1500, ["q = 0,5 × 1,2 × 50².", "= 1 500 Pa."], ["q = 0.5 × 1.2 × 50².", "= 1,500 Pa."]),
        n(3, 2, "2° La portance vaut F = q·S·C_z. Calcule-la, en N.", "2° Lift is F = q·S·C_L. Compute it, in N.", 15000, ["F = 1 500 × 20 × 0,5.", "= 15 000 N."], ["F = 1,500 × 20 × 0.5.", "= 15,000 N."]),
        m(2, "3° Si la vitesse double, la portance est :", "3° If the speed doubles, the lift is:", [w("multipliée par 4", "multiplied by 4"), w("multipliée par 2", "doubled"), w("inchangée", "unchanged"), w("divisée par 2", "halved")], 0, "F est proportionnelle à v².", "F is proportional to v².", 2),
      ]),
      B("FS.PHY.ONDES", "Exercice 3 – Radar", "Exercise 3 – Radar", "Un radar d'aéroport émet une impulsion électromagnétique (c = 3·10⁸ m/s). L'écho revient 2·10⁻⁴ s après l'émission.", "An airport radar sends an electromagnetic pulse (c = 3·10⁸ m/s). The echo returns 2·10⁻⁴ s after emission.", [
        n(4, 2, "1° Calcule la distance de l'avion détecté, en km.", "1° Compute the distance of the detected aircraft, in km.", 30, ["L'onde fait l'aller-retour : d = c·t/2.", "d = 3·10⁸ × 2·10⁻⁴/2 = 30 000 m = 30 km."], ["The wave goes there and back: d = c·t/2.", "d = 3·10⁸ × 2·10⁻⁴/2 = 30,000 m = 30 km."]),
      ]),
    ]),
  ]),
  S("paper-eamac-fr-1", "EAMAC", "FR", 240, "Concours EAMAC – Français (4 h), sujet type", "EAMAC entrance exam – French (4 h), model paper", [
    P("Partie I – Langue", "Part I – Language", [
      B("CG.FR.GRAMMAIRE", "Questions de langue", "Language questions", "", "", [
        m(1, "1. « Les pilotes se sont ___ des consignes. » Complétez.", "1. « Les pilotes se sont ___ des consignes. » Fill in.", ["souvenus", "souvenu", "souvenues", "souvenut"], 0, "Verbe essentiellement pronominal : accord avec le sujet (masculin pluriel).", "Essentially pronominal verb: agrees with the subject (masculine plural)."),
        m(1, "2. Le mot « aéronef » désigne :", "2. The word « aéronef » means:", [w("tout appareil capable de voler", "any flying machine"), w("un aéroport", "an airport"), w("un pilote", "a pilot"), w("une piste", "a runway")], 0, "Avions, hélicoptères, ballons… sont des aéronefs.", "Planes, helicopters, balloons… are all aircraft."),
        m(1, "3. Dans « Bien qu'il pleuve, l'avion décolle », la subordonnée exprime :", "3. In « Bien qu'il pleuve, l'avion décolle », the clause expresses:", [w("la concession", "concession"), w("la cause", "cause"), w("le but", "purpose"), w("le temps", "time")], 0, "Bien que + subjonctif : concession.", "Bien que + subjunctive: concession."),
        m(1, "4. Quel mot est mal orthographié ?", "4. Which word is misspelt?", ["aérogare", "atterrissage", "décolage", "turbulence"], 2, "On écrit « décollage » (deux l).", "The correct spelling is « décollage » (double l)."),
      ]),
    ]),
    P("Partie II – Dissertation", "Part II – Essay", [
      B("CG.FR.DISSERTATION", "Sujet", "Question", "", "", [
        es(3, "« La sécurité n'est jamais un acquis : c'est une discipline de chaque instant. » Commentez et discutez cette affirmation à partir d'exemples tirés des transports et de la vie sociale.",
          "\"Safety is never achieved once and for all: it is a constant discipline.\" Comment on and discuss this statement with examples from transport and social life.",
          diss(4, 4, 5, 3),
          ["Introduction : définir sécurité et discipline, problématique : la sécurité dépend-elle surtout de la rigueur humaine ?", "I. La sécurité exige une vigilance constante : listes de vérification des pilotes, maintenance, culture du compte rendu d'incidents.", "II. Mais elle repose aussi sur la technique, les règles et les institutions (OACI, contrôle aérien), pas seulement sur l'individu.", "Conclusion : la sécurité est un système où l'humain discipliné reste le dernier rempart."],
          ["Introduction: define safety and discipline; problem: does safety depend mainly on human rigour?", "I. Safety needs constant vigilance: pilot checklists, maintenance, incident-reporting culture.", "II. But it also rests on technology, rules and institutions (ICAO, air traffic control), not only on individuals.", "Conclusion: safety is a system in which the disciplined human remains the last line of defence."]),
      ]),
    ]),
  ]),
  S("paper-eamac-ang-1", "EAMAC", "ANG", 120, "Concours EAMAC – Anglais (2 h), sujet type", "EAMAC entrance exam – English (2 h), model paper", [
    P("Grammar, reading and writing", "Grammar, reading and writing", [
      B("CG.ANG.GRAMMAR", "Grammar", "Grammar", "Choisissez la bonne réponse.", "Choose the right answer.", [
        m(1, "1. The flight ___ because of the storm.", "1. The flight ___ because of the storm.", ["was delayed", "delayed", "has delay", "is delaying"], 0, "Passif au prétérit.", "Past simple passive."),
        m(1, "2. By the time we reached the airport, the plane ___.", "2. By the time we reached the airport, the plane ___.", ["had taken off", "took off", "has taken off", "takes off"], 0, "Antériorité dans le passé : past perfect.", "Earlier past action: past perfect."),
        m(1, "3. Passengers must not smoke ___ the flight.", "3. Passengers must not smoke ___ the flight.", ["during", "while", "for", "since"], 0, "During + nom.", "During + noun."),
        m(1, "4. The controller asked the pilot ___ his altitude.", "4. The controller asked the pilot ___ his altitude.", ["to reduce", "reduce", "reducing", "reduced"], 0, "Ask somebody to do something.", "Ask somebody to do something."),
      ]),
      B("CG.ANG.READING", "Reading comprehension", "Reading comprehension",
        "Lisez le texte (en anglais).\n\"Air traffic controllers rarely see the aircraft they guide. They work in dark rooms, watching radar screens and speaking a short, standard English so that a pilot from any country understands them at once. A single misunderstood word can be dangerous, which is why controllers repeat key numbers and pilots read them back.\"",
        "Read the passage.\n\"Air traffic controllers rarely see the aircraft they guide. They work in dark rooms, watching radar screens and speaking a short, standard English so that a pilot from any country understands them at once. A single misunderstood word can be dangerous, which is why controllers repeat key numbers and pilots read them back.\"", [
          m(1, "5. Where do controllers usually work?", "5. Where do controllers usually work?", [w("dans des salles sombres, devant des écrans radar", "in dark rooms, in front of radar screens"), w("dans le cockpit", "in the cockpit"), w("sur la piste", "on the runway"), w("dans la tour, sans écran", "in the tower, without screens")], 0, "« They work in dark rooms, watching radar screens ».", "\"They work in dark rooms, watching radar screens\"."),
          m(1, "6. Why do they use a standard English?", "6. Why do they use a standard English?", [w("pour être compris immédiatement par tout pilote", "to be understood at once by any pilot"), w("parce qu'ils sont tous anglais", "because they are all English"), w("pour parler plus longtemps", "to talk for longer"), w("pour impressionner", "to impress")], 0, "« so that a pilot from any country understands them at once ».", "\"so that a pilot from any country understands them at once\"."),
          m(1, "7. \"Read them back\" means:", "7. \"Read them back\" means:", [w("les répéter pour confirmer", "repeat them to confirm"), w("les lire en silence", "read them silently"), w("les écrire", "write them down"), w("les oublier", "forget them")], 0, "Collationnement : le pilote répète pour confirmer.", "Read-back: the pilot repeats to confirm."),
        ]),
      B("CG.ANG.WRITING", "Writing", "Writing", "", "", [
        es(2, "Rédigez en anglais un texte d'environ 150 mots : « Why I want to work in civil aviation ».", "Write about 150 words in English: \"Why I want to work in civil aviation\".",
          [["content", "Idées et motivation claires", "Clear ideas and motivation", 5], ["org", "Organisation", "Organisation", 4], ["lang", "Grammaire et vocabulaire", "Grammar and vocabulary", 4]],
          ["Présenter le métier visé (contrôleur, technicien, ingénieur).", "Donner deux ou trois raisons appuyées d'exemples.", "Conclure sur ses qualités (rigueur, calme, anglais)."],
          ["Name the job you want (controller, technician, engineer).", "Give two or three reasons backed by examples.", "End with your strengths (rigour, calm, English)."]),
      ]),
    ]),
  ]),
];

// ─── EMIA : tronc A (maths, 3-4 h, Bac+1 : complexes, analyse, intégrales, algèbre linéaire), tronc B (culture militaire, QCM) ──
const EMIA: PaperSeed[] = [
  S("paper-emia-math-1", "EMIA", "MATH", 240, "Concours EMIA (tronc A) – Mathématiques (4 h), sujet type", "EMIA entrance exam (track A) – Mathematics (4 h), model paper", [
    P("4 exercices et un problème", "4 exercises and a problem", [
      B("MATH.COMPLEXES", "Exercice 1 – Nombres complexes", "Exercise 1 – Complex numbers", "", "", [
        m(1, "1° Les solutions de z² + 2z + 5 = 0 sont :", "1° The solutions of z² + 2z + 5 = 0 are:", ["−1 + 2i et −1 − 2i", "1 + 2i et 1 − 2i", "−2 + i et −2 − i", "−1 + 4i et −1 − 4i"], 0, "Δ = 4 − 20 = −16 ; z = (−2 ± 4i)/2.", "Δ = 4 − 20 = −16; z = (−2 ± 4i)/2.", 2),
        m(2, "2° La somme des trois racines cubiques de l'unité vaut :", "2° The sum of the three cube roots of unity is:", ["0", "1", "3", "i"], 0, "1 + j + j² = 0.", "1 + j + j² = 0.", 2),
        m(2, "3° Le module de (1 + i)⁸ vaut :", "3° The modulus of (1 + i)⁸ is:", ["16", "8", "√2", "256"], 0, "(√2)⁸ = 2⁴ = 16.", "(√2)⁸ = 2⁴ = 16.", 2),
      ]),
      B("MATH.DERIVATION", "Exercice 2 – Analyse", "Exercise 2 – Analysis", "Soit f(x) = x − 2 ln x sur ]0 ; +∞[.", "Let f(x) = x − 2 ln x on ]0; +∞[.", [
        m(1, "1° f′(x) =", "1° f′(x) =", ["1 − 2/x", "1 − 2x", "1 − 1/(2x)", "2/x"], 0, "(ln x)′ = 1/x.", "(ln x)′ = 1/x.", 2),
        n(2, 2, "2° f admet un minimum en x = 2. Donne sa valeur (arrondie au millième).", "2° f has a minimum at x = 2. Give its value (to the nearest thousandth).", 0.614, ["f(2) = 2 − 2 ln 2.", "≈ 2 − 1,386 = 0,614."], ["f(2) = 2 − 2 ln 2.", "≈ 2 − 1.386 = 0.614."], 0.001),
        m(1, "3° La limite de f en 0⁺ est :", "3° The limit of f at 0⁺ is:", ["+∞", "−∞", "0", "2"], 0, "−2 ln x → +∞.", "−2 ln x → +∞.", 2),
      ]),
      B("MATH.INTEGRALES", "Exercice 3 – Intégrales", "Exercise 3 – Integrals", "", "", [
        n(2, 2, "1° Calcule ∫₁² ln x dx (arrondi au millième).", "1° Compute ∫₁² ln x dx (to the nearest thousandth).", 0.386, ["Primitive : x ln x − x.", "(2 ln 2 − 2) − (−1) = 2 ln 2 − 1 ≈ 0,386."], ["Antiderivative: x ln x − x.", "(2 ln 2 − 2) − (−1) = 2 ln 2 − 1 ≈ 0.386."], 0.001),
        n(2, 2, "2° Calcule ∫₀^(π/2) cos²x dx (arrondi au millième).", "2° Compute ∫₀^(π/2) cos²x dx (to the nearest thousandth).", 0.785, ["cos²x = (1 + cos 2x)/2.", "[x/2 + sin 2x/4]₀^(π/2) = π/4 ≈ 0,785."], ["cos²x = (1 + cos 2x)/2.", "[x/2 + sin 2x/4]₀^(π/2) = π/4 ≈ 0.785."], 0.001),
      ]),
      B("FM.ESP_VECT", "Exercice 4 – Système linéaire", "Exercise 4 – Linear system", "On considère le système : x + y + z = 6 ; 2x − y + z = 3 ; x + 2y − z = 2.", "Consider the system: x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2.", [
        n(2, 2, "1° Résous le système et donne z.", "1° Solve the system and give z.", 3, ["L1 + L3 : 2x + 3y = 8 ; L2 + L3 : 3x + y = 5, donc y = 5 − 3x et 2x + 15 − 9x = 8, x = 1, y = 2.", "z = 6 − 1 − 2 = 3."], ["R1 + R3: 2x + 3y = 8; R2 + R3: 3x + y = 5, so y = 5 − 3x and 2x + 15 − 9x = 8, x = 1, y = 2.", "z = 6 − 1 − 2 = 3."]),
        n(2, 1, "2° Calcule le déterminant de la matrice (1 2 ; 3 4).", "2° Compute the determinant of the matrix (1 2; 3 4).", -2, ["1 × 4 − 2 × 3.", "= −2."], ["1 × 4 − 2 × 3.", "= −2."]),
      ]),
    ]),
  ]),
  S("paper-emia-cg-1", "EMIA", "CG", 60, "Concours EMIA (tronc B) – Culture militaire, QCM (1 h), sujet type", "EMIA entrance exam (track B) – Military knowledge, MCQ (1 h), model paper", [
    P("QCM", "MCQ", [
      B("CG.ECM.DEFENSE", "Défense nationale", "National defence", "", "", [
        m(1, "1. Le chef des forces armées camerounaises est :", "1. The head of Cameroon's armed forces is:", [w("le président de la République", "the President of the Republic"), w("le Premier ministre", "the Prime Minister"), w("le ministre de la Défense", "the Defence Minister"), w("le chef d'état-major", "the Chief of Staff")], 0, "Article 8 de la Constitution.", "Article 8 of the Constitution."),
        m(1, "2. Le MINDEF est :", "2. MINDEF is:", [w("le ministère délégué à la Présidence chargé de la Défense", "the Ministry Delegate at the Presidency in charge of Defence"), w("une école militaire", "a military school"), w("une unité de gendarmerie", "a gendarmerie unit"), w("une organisation internationale", "an international body")], 0, "Il administre les forces de défense.", "It runs the defence forces."),
        m(1, "3. Le premier grade d'officier est :", "3. The first officer rank is:", [w("sous-lieutenant", "second lieutenant"), w("capitaine", "captain"), w("sergent", "sergeant"), w("commandant", "major")], 0, "Sous-lieutenant, puis lieutenant, capitaine, commandant…", "Second lieutenant, then lieutenant, captain, major…"),
        m(1, "4. Quel grade est immédiatement supérieur à capitaine ?", "4. Which rank comes right above captain?", [w("commandant", "major"), w("lieutenant", "lieutenant"), w("colonel", "colonel"), w("adjudant", "warrant officer")], 0, "Capitaine < commandant < lieutenant-colonel < colonel.", "Captain < major < lieutenant colonel < colonel."),
        m(1, "5. Lequel ne fait PAS partie des forces de défense ?", "5. Which is NOT part of the defence forces?", [w("la Sûreté nationale (police)", "the National Security (police)"), w("l'Armée de terre", "the Army"), w("la Marine nationale", "the Navy"), w("l'Armée de l'air", "the Air Force")], 0, "La police relève de la DGSN, pas du MINDEF.", "The police come under DGSN, not MINDEF."),
        m(1, "6. La lutte contre Boko Haram au Cameroun concerne surtout la région :", "6. The fight against Boko Haram in Cameroon mainly concerns the region of:", [w("l'Extrême-Nord", "the Far North"), w("le Sud", "the South"), w("l'Est", "the East"), w("le Littoral", "the Littoral")], 0, "Frontière avec le Nigeria et le Tchad, bassin du lac Tchad.", "Border with Nigeria and Chad, Lake Chad basin."),
      ]),
      B("CX.CG.DEFENSE", "Droit international humanitaire", "International humanitarian law", "", "", [
        m(1, "7. Les quatre conventions de Genève actuelles datent de :", "7. The four current Geneva Conventions date from:", ["1949", "1864", "1919", "1977"], 0, "1949 ; les protocoles additionnels datent de 1977.", "1949; the additional protocols date from 1977."),
        m(1, "8. Le Comité international de la Croix-Rouge a été fondé à l'initiative de :", "8. The International Committee of the Red Cross was founded on the initiative of:", ["Henry Dunant", "Florence Nightingale", "Louis Pasteur", "Napoléon III"], 0, "Après la bataille de Solférino (1859), fondation en 1863 à Genève.", "After the battle of Solferino (1859), founded in Geneva in 1863."),
        m(2, "9. Le droit international humanitaire protège en priorité :", "9. International humanitarian law mainly protects:", [w("les personnes qui ne participent pas ou plus aux combats", "people not or no longer taking part in fighting"), w("les seuls chefs militaires", "military leaders only"), w("les armes lourdes", "heavy weapons"), w("les frontières", "borders")], 0, "Civils, blessés, malades, prisonniers.", "Civilians, wounded, sick, prisoners."),
        m(1, "10. Les « casques bleus » sont :", "10. The \"blue helmets\" are:", [w("les forces de maintien de la paix de l'ONU", "UN peacekeeping forces"), w("les pompiers", "firefighters"), w("la garde présidentielle", "the presidential guard"), w("des secouristes de la Croix-Rouge", "Red Cross first-aiders")], 0, "Contingents nationaux sous mandat de l'ONU.", "National contingents under UN mandate."),
      ]),
    ]),
  ]),
];

// ─── COLTECH Bambili (anglophone) : paper 1 (major, 3 h, coef 5), paper 2 (general knowledge and languages, 3 h, coef 2) ──
const COLTECH: PaperSeed[] = [
  S("paper-coltech-math-1", "COLTECH", "MATH", 180, "Concours COLTECH Bambili – Paper 1 : mathématiques (3 h, coef 5), sujet type", "COLTECH Bambili entrance exam – Paper 1: mathematics (3 h, coef 5), model paper", [
    P("Structured questions – answer all", "Questions structurées – toutes obligatoires", [
      B("MATH.DERIVATION", "Question 1 – Differentiation", "Question 1 – Differentiation", "Une courbe a pour équation y = x³ − 6x² + 9x + 1.", "A curve has equation y = x³ − 6x² + 9x + 1.", [
        m(1, "(a) dy/dx =", "(a) dy/dx =", ["3x² − 12x + 9", "3x² − 6x + 9", "x² − 12x + 9", "3x² − 12x"], 0, "On dérive terme à terme.", "Differentiate term by term.", 2),
        n(3, 2, "(b) La courbe a deux points stationnaires, en x = 1 et x = 3. Donne la valeur de y au maximum local.", "(b) The curve has two stationary points, at x = 1 and x = 3. Give y at the local maximum.", 5, ["y″ = 6x − 12 : y″(1) = −6 < 0, maximum en x = 1.", "y(1) = 1 − 6 + 9 + 1 = 5."], ["y″ = 6x − 12: y″(1) = −6 < 0, maximum at x = 1.", "y(1) = 1 − 6 + 9 + 1 = 5."]),
        m(2, "(c) Le point d'abscisse 3 est :", "(c) The point where x = 3 is:", [w("un minimum local", "a local minimum"), w("un maximum local", "a local maximum"), w("un point d'inflexion", "a point of inflection"), w("une discontinuité", "a discontinuity")], 0, "y″(3) = 6 > 0.", "y″(3) = 6 > 0.", 2),
      ]),
      B("MATH.INTEGRALES", "Question 2 – Integration", "Question 2 – Integration", "", "", [
        n(4, 1, "(a) Calcule l'aire comprise entre y = x², l'axe des x, x = 0 et x = 3.", "(a) Find the area between y = x², the x-axis, x = 0 and x = 3.", 9, ["∫₀³ x² dx = [x³/3]₀³.", "= 27/3 = 9 unités d'aire."], ["∫₀³ x² dx = [x³/3]₀³.", "= 27/3 = 9 square units."]),
        n(3, 2, "(b) Calcule ∫₀¹ 2x(x² + 1)³ dx.", "(b) Evaluate ∫₀¹ 2x(x² + 1)³ dx.", 3.75, ["Changement u = x² + 1 : primitive (x² + 1)⁴/4.", "(16 − 1)/4 = 3,75."], ["Substitution u = x² + 1: antiderivative (x² + 1)⁴/4.", "(16 − 1)/4 = 3.75."]),
      ]),
      B("MATH.PROBA", "Question 3 – Probability and binomial expansion", "Question 3 – Probability and binomial expansion", "", "", [
        n(3, 2, "(a) A et B sont indépendants, P(A) = 0,5 et P(B) = 0,4. Calcule P(A ∪ B).", "(a) A and B are independent, P(A) = 0.5 and P(B) = 0.4. Find P(A ∪ B).", 0.7, ["P(A ∩ B) = 0,5 × 0,4 = 0,2.", "P(A ∪ B) = 0,5 + 0,4 − 0,2 = 0,7."], ["P(A ∩ B) = 0.5 × 0.4 = 0.2.", "P(A ∪ B) = 0.5 + 0.4 − 0.2 = 0.7."]),
        n(3, 2, "(b) Calcule le coefficient de x² dans le développement de (1 + 2x)⁵.", "(b) Find the coefficient of x² in the expansion of (1 + 2x)⁵.", 40, ["Terme C(5,2)(2x)².", "10 × 4 = 40."], ["Term C(5,2)(2x)².", "10 × 4 = 40."]),
      ]),
    ]),
  ]),
  S("paper-coltech-cg-1", "COLTECH", "CG", 180, "Concours COLTECH Bambili – Paper 2 : culture générale et langues (3 h, coef 2), sujet type", "COLTECH Bambili entrance exam – Paper 2: general knowledge and languages (3 h, coef 2), model paper", [
    P("Section A – General knowledge", "Section A – Culture générale", [
      B("CG.CG.GEO_CMR", "Cameroon and the world", "Le Cameroun et le monde", "", "", [
        m(1, "1. Buea is the capital of the:", "1. Buea is the capital of the:", [w("région du Sud-Ouest", "South-West Region"), w("région du Nord-Ouest", "North-West Region"), w("région du Littoral", "Littoral Region"), w("région de l'Ouest", "West Region")], 0, "Buea : Sud-Ouest ; Bamenda : Nord-Ouest.", "Buea: South-West; Bamenda: North-West."),
        m(1, "2. The University of Bamenda is located in:", "2. The University of Bamenda is located in:", ["Bambili", "Buea", "Limbe", "Kumba"], 0, "Le campus principal est à Bambili, près de Bamenda.", "Its main campus is at Bambili, near Bamenda."),
        m(1, "3. The plebiscite in British Southern Cameroons took place in:", "3. The plebiscite in British Southern Cameroons took place in:", ["1961", "1972", "1960", "1916"], 0, "11 février 1961.", "11 February 1961."),
        m(1, "4. Which body settles disputes between states at the UN?", "4. Which body settles disputes between states at the UN?", [w("la Cour internationale de justice", "the International Court of Justice"), w("l'UNESCO", "UNESCO"), w("l'Assemblée nationale", "the National Assembly"), w("l'OMS", "WHO")], 0, "La CIJ, à La Haye (ex. affaire de Bakassi, 2002).", "The ICJ in The Hague (e.g. the Bakassi case, 2002)."),
        m(1, "5. Mount Cameroon is:", "5. Mount Cameroon is:", [w("un volcan actif", "an active volcano"), w("un volcan éteint depuis un million d'années", "a volcano extinct for a million years"), w("une montagne calcaire", "a limestone mountain"), w("un plateau", "a plateau")], 0, "Dernières éruptions en 1999 et 2000.", "Last eruptions in 1999 and 2000."),
        m(1, "6. The founder of modern computing theory, who described a universal machine in 1936, is:", "6. The founder of modern computing theory, who described a universal machine in 1936, is:", ["Alan Turing", "Bill Gates", "Charles Darwin", "Thomas Edison"], 0, "La machine de Turing (1936).", "The Turing machine (1936)."),
      ]),
    ]),
    P("Section B – French (bilingualism)", "Section B – Français (bilinguisme)", [
      B("CG.FR.GRAMMAIRE", "Langue française", "French language", "", "", [
        m(1, "7. Complétez : « Nous ___ à Bamenda demain. »", "7. Complete: « Nous ___ à Bamenda demain. »", ["irons", "allons hier", "irions hier", "allez"], 0, "Futur de aller, 1re personne du pluriel.", "Future of aller, first person plural."),
        m(1, "8. « Une bibliothèque » se traduit par :", "8. « Une bibliothèque » translates as:", ["a library", "a bookshop", "a bible", "a classroom"], 0, "Faux ami : bookshop = librairie.", "False friend: bookshop = librairie."),
        m(1, "9. Le pluriel de « un œil » est :", "9. The plural of « un œil » is:", ["des yeux", "des œils", "des œuils", "des yeuxs"], 0, "Pluriel irrégulier.", "Irregular plural."),
        m(1, "10. « Je suis content » signifie :", "10. « Je suis content » means:", ["I am happy", "I am content to leave", "I am tired", "I am angry"], 0, "Content = pleased, happy.", "Content = pleased, happy."),
      ]),
    ]),
    P("Section C – Essay", "Section C – Rédaction", [
      B("CG.ANG.WRITING", "Essay in English", "Rédaction en anglais", "", "", [
        es(2, "Rédigez en anglais un essai d'environ 300 mots : « Science and technology are the keys to Africa's development. » Discuss.",
          "Write an essay of about 300 words: \"Science and technology are the keys to Africa's development.\" Discuss.",
          [["content", "Idées pertinentes et exemples", "Relevant ideas and examples", 4], ["org", "Plan et cohérence", "Plan and coherence", 3], ["lang", "Langue correcte et variée", "Correct and varied language", 3]],
          ["Introduction : définir développement, science et technologie ; annoncer la discussion.", "Arguments pour : santé, agriculture, énergie, téléphonie mobile, emplois qualifiés.", "Limites : gouvernance, éducation, financement, infrastructures ; la technologie seule ne suffit pas.", "Conclusion : la science est une clé parmi d'autres ; rôle des écoles comme COLTECH."],
          ["Introduction: define development, science and technology; announce the discussion.", "Arguments for: health, farming, energy, mobile phones, skilled jobs.", "Limits: governance, education, funding, infrastructure; technology alone is not enough.", "Conclusion: science is one key among others; role of schools like COLTECH."]),
      ]),
    ]),
  ]),
];

export const PAPERS_CONCOURS: PaperSeed[] = [...ENSP, ...ENS, ...FMSB, ...FASA, ...IUT, ...ENSPT, ...ENSTP, ...UCAC, ...EAMAU, ...EAMAC, ...EMIA, ...COLTECH];
