// Sujets type BEPC (épreuves complètes au format officiel, docs/sources/examens.md, section BEPC).
// Contenus 100 % originaux et bilingues ; les séquences de 3e sont dans content-papers-bepc-2.mts.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";

type Rubric = [string, string, string, number][];

const grid = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence de la production", "Relevance of the answer", a],
  ["concepts", "Maîtrise des concepts", "Command of the concepts", b],
  ["coh", "Cohérence et présentation", "Coherence and presentation", c],
];

type Fig = NonNullable<PaperBlock["figure"]>;

const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: PaperBlock["questions"], figure?: Fig): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, ...(figure ? { figure } : {}), questions });

// ─── Figures SVG : coordonnées calculées à partir des données de l'énoncé ───────────────────────────────────────
// Ces outils de dessin servent aussi aux autres fichiers de sujets (export en fin de section).
export type P = [number, number];
const INK = "#0f172a";
const HL = "#047857";
const n1 = (v: number) => Math.round(v * 10) / 10;
const pts = (ps: P[]) => ps.map(([x, y]) => `${n1(x)},${n1(y)}`).join(" ");
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round">${body}</svg>`;
const seg = (a: P, b: P, attr = "") => `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}"${attr}/>`;
const poly = (ps: P[], attr = "") => `<polygon points="${pts(ps)}"${attr}/>`;
const pline = (ps: P[], attr = "") => `<polyline points="${pts(ps)}"${attr}/>`;
const txt = (p: P, s: string, attr = "") => `<text x="${n1(p[0])}" y="${n1(p[1])}" fill="${INK}" stroke="none"${attr}>${s}</text>`;
const dot = (p: P) => `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="2.5" fill="${INK}" stroke="none"/>`;
const GREEN = ` stroke="${HL}" stroke-width="2"`;
const DASH = ` stroke-dasharray="5 4"`;
const MID = ` text-anchor="middle"`;
const END = ` text-anchor="end"`;
const SMALL = ` font-size="12"`;
const FAINT = ` stroke-opacity="0.15" stroke-width="1"`;
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const arrow = (a: P, b: P, c = INK) => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
  return seg(a, b, ` stroke="${c}"`) + poly([b, [b[0] - 9 * ux + 4 * uy, b[1] - 9 * uy - 4 * ux], [b[0] - 9 * ux - 4 * uy, b[1] - 9 * uy + 4 * ux]], ` fill="${c}" stroke="none"`);
};
// Triangle de côtés BC = a, AC = b, AB = c, à k px par unité : A en o, [AB] horizontal vers la droite, C au-dessus.
const triangle = (a: number, b: number, c: number, k: number, o: P): [P, P, P] => {
  const x = (c * c + b * b - a * a) / (2 * c);
  return [o, [o[0] + k * c, o[1]], [o[0] + k * x, o[1] - k * Math.sqrt(b * b - x * x)]];
};
const unit = (v: P, p: P): P => { const d = Math.hypot(p[0] - v[0], p[1] - v[1]); return [(p[0] - v[0]) / d, (p[1] - v[1]) / d]; };
const rightMark = (v: P, p: P, q: P, s = 9) => {
  const [u, w] = [unit(v, p), unit(v, q)];
  return pline([add(v, [s * u[0], s * u[1]]), add(v, [s * (u[0] + w[0]), s * (u[1] + w[1])]), add(v, [s * w[0], s * w[1]])]);
};
// Arc marquant l'angle saillant pqv de sommet v.
const angleMark = (v: P, p: P, q: P, r: number, attr = GREEN) => {
  const ang = (m: P) => Math.atan2(v[1] - m[1], m[0] - v[0]);
  let [a, d] = [ang(p), ang(q) - ang(p)];
  while (d < 0) d += 2 * Math.PI;
  if (d > Math.PI) { a = ang(q); d = 2 * Math.PI - d; }
  const s: P = [v[0] + r * Math.cos(a), v[1] - r * Math.sin(a)];
  const e: P = [v[0] + r * Math.cos(a + d), v[1] - r * Math.sin(a + d)];
  return `<path d="M${n1(s[0])} ${n1(s[1])} A${r} ${r} 0 0 0 ${n1(e[0])} ${n1(e[1])}"${attr}/>`;
};
// Repère orthonormé gradué : x de x0 à x1, y de y0 à y1, u px par unité.
const frame = (x0: number, x1: number, y0: number, y1: number, u: number) => {
  const m = 26;
  const at = (x: number, y: number): P => [m + (x - x0) * u, m + (y1 - y) * u];
  const sign = (v: number) => String(v).replace("-", "−");
  let g = "";
  for (let x = x0; x <= x1; x++) g += seg(at(x, y0), at(x, y1), FAINT);
  for (let y = y0; y <= y1; y++) g += seg(at(x0, y), at(x1, y), FAINT);
  g += arrow(at(x0, 0), at(x1 + 0.5, 0)) + arrow(at(0, y0), at(0, y1 + 0.5));
  for (let x = x0; x <= x1; x++) if (x !== 0) g += txt(add(at(x, 0), [0, 15]), sign(x), MID + SMALL);
  for (let y = y0; y <= y1; y++) if (y !== 0) g += txt(add(at(0, y), [-6, 4]), sign(y), END + SMALL);
  g += txt(add(at(0, 0), [-6, 15]), "O", END + SMALL);
  return { at, w: 2 * m + (x1 - x0) * u, h: 2 * m + (y1 - y0) * u, axes: g };
};
// Diagramme en bâtons (modalités xs) ou histogramme (bornes xs, une de plus que d'effectifs), effectifs ys,
// axe vertical de 0 à yMax gradué de 1 en 1.
const bars = (xs: string[], ys: number[], yMax: number, xName: string, yName: string, histogram = false) => {
  const [L, Bot, T, W] = [50, 200, 30, 300];
  const uy = (Bot - T) / yMax;
  const step = W / ys.length;
  const half = histogram ? step / 2 : 9;
  let g = arrow([L, Bot], [L + W + 20, Bot]) + arrow([L, Bot], [L, T - 18]);
  for (let y = 1; y <= yMax; y++) g += seg([L, Bot - y * uy], [L + W, Bot - y * uy], FAINT) + txt([L - 6, Bot - y * uy + 4], String(y), END + SMALL);
  ys.forEach((v, i) => {
    const cx = L + step * (i + 0.5);
    g += poly([[cx - half, Bot], [cx + half, Bot], [cx + half, Bot - v * uy], [cx - half, Bot - v * uy]], ` fill="${HL}" fill-opacity="0.35" stroke="${HL}"`);
  });
  xs.forEach((x, i) => { g += txt([histogram ? L + step * i : L + step * (i + 0.5), Bot + 16], x, MID + SMALL); });
  return svg(L + W + 40, Bot + 40, g + txt([L + 4, T - 14], yName, SMALL) + txt([L + W + 20, Bot + 34], xName, END + SMALL) + txt([L - 6, Bot + 4], "0", END + SMALL));
};
// Organigramme d'une boucle : initialisation, condition, corps (répété tant que la condition est vraie), sortie.
const flow = (init: string[], cond: string, body: string[], out: string) => {
  const lines = (x: number, y: number, ls: string[]) => ls.map((l, i) => txt([x, y + i * 17 - (ls.length - 1) * 8.5], l, MID)).join("");
  let g = `<ellipse cx="150" cy="24" rx="45" ry="16"/>` + txt([150, 29], "Début", MID) + arrow([150, 40], [150, 58]);
  g += poly([[70, 58], [230, 58], [230, 104], [70, 104]]) + lines(150, 86, init) + arrow([150, 104], [150, 130]);
  g += poly([[150, 130], [220, 160], [150, 190], [80, 160]], ` stroke="${HL}"`) + txt([150, 165], cond, MID);
  g += arrow([220, 160], [270, 160]) + txt([232, 152], "Oui", SMALL);
  g += poly([[270, 136], [430, 136], [430, 184], [270, 184]]) + lines(350, 165, body);
  g += pline([[350, 136], [350, 117], [158, 117]]) + arrow([170, 117], [151, 117]);
  g += arrow([150, 190], [150, 222]) + txt([158, 210], "Non", SMALL);
  g += poly([[95, 222], [225, 222], [205, 254], [75, 254]]) + txt([150, 243], out, MID) + arrow([150, 254], [150, 276]);
  g += `<ellipse cx="150" cy="292" rx="45" ry="16"/>` + txt([150, 297], "Fin", MID);
  return svg(440, 315, g);
};

// Maths 1, exercice 3 : ABC (AB = 7,5 ; AC = 6 ; BC = 9), AM = 3, AN = 2,4 ; DEF rectangle en E, DE = 6, DF = 10.
const FIG_THALES = (() => {
  const [A, Bp, C] = triangle(9, 6, 7.5, 26, [30, 185]);
  const [M, N] = [lerp(A, Bp, 3 / 7.5), lerp(A, C, 2.4 / 6)];
  const [E, D, F]: P[] = [[300, 185], [300 + 16 * 6, 185], [300, 185 - 16 * 8]];
  return svg(430, 210, poly([A, Bp, C]) + seg(M, N, GREEN) + [A, Bp, C, M, N].map(dot).join("")
    + txt(add(A, [-14, 14]), "A") + txt(add(Bp, [6, 14]), "B") + txt(add(C, [-4, -8]), "C") + txt(add(M, [-4, 17]), "M") + txt(add(N, [-16, 4]), "N")
    + poly([E, D, F]) + rightMark(E, D, F) + txt(add(E, [-14, 14]), "E") + txt(add(D, [6, 14]), "D") + txt(add(F, [-4, -8]), "F")
    + txt([348, 203], "6 cm", MID + SMALL) + txt([354, 118], "10 cm", SMALL));
})();
// Maths 1, exercice 4 : A(−1 ; 2), B(3 ; 4), C(5 ; 0).
const FIG_REPERE_1 = (() => {
  const f = frame(-2, 6, -1, 5, 36);
  const [A, Bp, C] = [f.at(-1, 2), f.at(3, 4), f.at(5, 0)];
  return svg(f.w, f.h, f.axes + seg(A, Bp, GREEN) + seg(Bp, C, GREEN) + seg(A, C, DASH) + [A, Bp, C].map(dot).join("")
    + txt(add(A, [-14, -6]), "A") + txt(add(Bp, [-4, -9]), "B") + txt(add(C, [6, -7]), "C"));
})();
// Maths 2, exercice 4 : angle au centre AOB = 110°, M sur le grand arc.
const FIG_CERCLE = (() => {
  const O: P = [150, 125];
  const on = (deg: number): P => [O[0] + 95 * Math.cos((deg * Math.PI) / 180), O[1] - 95 * Math.sin((deg * Math.PI) / 180)];
  const [A, Bp, M] = [on(215), on(325), on(100)];
  return svg(300, 250, `<circle cx="150" cy="125" r="95"/>` + seg(O, A) + seg(O, Bp) + seg(M, A, GREEN) + seg(M, Bp, GREEN)
    + angleMark(O, A, Bp, 22, "") + angleMark(M, A, Bp, 20) + [O, A, Bp, M].map(dot).join("")
    + txt([150, 167], "110°", MID + SMALL) + txt(add(O, [6, -6]), "O") + txt(add(A, [-16, 12]), "A") + txt(add(Bp, [6, 12]), "B") + txt(add(M, [-6, -8]), "M"));
})();
// Pyramide régulière à base carrée (côté s, hauteur h, k px par unité), coupée à la distance cut du sommet si cut > 0.
const pyramid = (s: number, h: number, k: number, cut: number, labels: [string, string, string]) => {
  const A: P = [40, 40 + h * k + 0.3 * s * k];
  const v: P = [0.45 * s * k, -0.3 * s * k];
  const [Bp, D] = [add(A, [s * k, 0]), add(A, v)];
  const C = add(Bp, v);
  const O = lerp(A, C, 0.5);
  const S = add(O, [0, -h * k]);
  let g = seg(A, Bp) + seg(Bp, C) + seg(D, A, DASH) + seg(C, D, DASH) + seg(S, A) + seg(S, Bp) + seg(S, C) + seg(S, D, DASH) + seg(S, O, DASH) + seg(A, C, DASH) + seg(Bp, D, DASH);
  g += [S, A, Bp, C, D, O].map(dot).join("") + txt(add(S, [-4, -8]), "S") + txt(add(A, [-14, 12]), "A") + txt(add(Bp, [4, 14]), "B") + txt(add(C, [6, 4]), "C") + txt(add(D, [-14, -2]), "D") + txt(add(O, [-4, 16]), "H");
  g += txt(add(lerp(A, Bp, 0.5), [0, 18]), labels[0], MID + SMALL) + txt(add(lerp(S, O, 0.62), [6, 0]), labels[1], SMALL);
  if (cut > 0) {
    const t = cut / h;
    const sec = [A, Bp, C, D].map((p) => lerp(S, p, t));
    g += seg(sec[0], sec[1], GREEN) + seg(sec[1], sec[2], GREEN) + seg(sec[2], sec[3], GREEN + DASH) + seg(sec[3], sec[0], GREEN + DASH);
    g += txt(add(lerp(S, O, t / 2), [6, 4]), labels[2], SMALL);
  }
  return svg(Math.ceil(C[0] + 40), Math.ceil(A[1] + 30), g);
};
// Cône de révolution : rayon r, hauteur h, k px par unité.
const cone = (r: number, h: number, k: number, labels: [string, string]) => {
  const O: P = [40 + r * k, 40 + h * k];
  const [A, A2, S]: P[] = [[O[0] + r * k, O[1]], [O[0] - r * k, O[1]], [O[0], O[1] - h * k]];
  const ry = 0.3 * r * k;
  const arc = (sweep: number, attr: string) => `<path d="M${A2[0]} ${O[1]} A${r * k} ${ry} 0 0 ${sweep} ${A[0]} ${O[1]}"${attr}/>`;
  return svg(80 + 2 * r * k, Math.ceil(O[1] + ry + 24), arc(0, "") + arc(1, DASH) + seg(S, A2) + seg(S, A, GREEN) + seg(S, O, DASH) + seg(O, A, DASH) + rightMark(O, A, S, 8)
    + [S, O, A].map(dot).join("") + txt(add(S, [-4, -8]), "S") + txt(add(O, [-6, 16]), "O") + txt(add(A, [6, 4]), "A")
    + txt(add(lerp(O, A, 0.5), [0, -6]), labels[0], MID + SMALL) + txt(add(lerp(S, O, 0.5), [-6, 0]), labels[1], END + SMALL));
};
// Maths 2, exercice 6 : base carrée de 6 cm, hauteur SH = 9 cm, section à 3 cm de S.
const FIG_PYRAMIDE = pyramid(6, 9, 20, 3, ["6 cm", "9 cm", "3 cm"]);
// Maths 2, situation : 10 régimes 3 j ; 15 régimes 7 j ; 20 régimes 6 j ; 25 régimes 4 j.
const FIG_PLANTAIN = bars(["10", "15", "20", "25"], [3, 7, 6, 4], 8, "régimes / bunches", "jours / days");
// PCT 1, exercice 3 : poulies de 10 cm et 30 cm de diamètre (4 px par cm), courroie tangente extérieure.
const FIG_POULIES = (() => {
  const [c1, c2, r1, r2]: [P, P, number, number] = [[80, 110], [300, 110], 20, 60];
  const nx = (r1 - r2) / (c2[0] - c1[0]);
  const ny = Math.sqrt(1 - nx * nx);
  const tan = (sy: number) => seg(add(c1, [r1 * nx, sy * r1 * ny]), add(c2, [r2 * nx, sy * r2 * ny]), GREEN);
  return svg(400, 200, `<circle cx="80" cy="110" r="20"/><circle cx="300" cy="110" r="60"/>` + tan(-1) + tan(1) + dot(c1) + dot(c2)
    + txt([80, 150], "(1) Ø 10 cm", MID + SMALL) + txt([300, 192], "(2) Ø 30 cm", MID + SMALL) + txt([80, 72], "moteur", MID + SMALL));
})();
// PCT 2, exercice 3 : période 4 divisions, tension maximale 311 V = 3,11 divisions à 100 V/div.
const FIG_OSCILLO = (() => {
  const [x0, y0, d] = [20, 16, 34];
  let g = "";
  for (let i = 0; i <= 10; i++) g += seg([x0 + i * d, y0], [x0 + i * d, y0 + 8 * d], i === 0 || i === 10 ? "" : FAINT);
  for (let j = 0; j <= 8; j++) g += seg([x0, y0 + j * d], [x0 + 10 * d, y0 + j * d], j === 0 || j === 8 ? "" : FAINT);
  const wave: P[] = [];
  for (let x = 0; x <= 10 * d; x += 2) wave.push([x0 + x, y0 + 4 * d - 3.11 * d * Math.sin((2 * Math.PI * x) / (4 * d))]);
  return svg(380, 330, g + pline(wave, GREEN) + txt([x0, y0 + 8 * d + 22], "horizontal : 5 ms/div", SMALL) + txt([x0, y0 + 8 * d + 40], "vertical : 100 V/div", SMALL));
})();
// PCT 2, situation : levier (bras de la charge 50 cm, bras de la force 200 cm) et palan à 4 brins.
const FIG_MACHINES = (() => {
  const O: P = [70, 120];
  let g = seg([30, 120], [230, 120], ` stroke-width="4"`) + poly([O, [60, 140], [80, 140]], ` fill="${INK}"`) + seg([45, 140], [95, 140]);
  g += poly([[20, 96], [40, 96], [40, 118], [20, 118]], ` fill="${HL}" fill-opacity="0.35" stroke="${HL}"`) + txt([30, 88], "50 kg", MID + SMALL);
  g += arrow([230, 82], [230, 116], HL) + txt([238, 92], "F", SMALL) + txt([50, 164], "50 cm", MID + SMALL) + txt([150, 164], "200 cm", MID + SMALL);
  g += seg([30, 150], [230, 150], ` stroke-width="1"`) + [30, 70, 230].map((x) => seg([x, 145], [x, 155], ` stroke-width="1"`)).join("");
  g += txt(add(O, [-4, -8]), "O", SMALL) + txt([130, 210], "(a)", MID);
  g += seg([290, 14], [420, 14], ` stroke-width="3"`) + seg([345, 14], [345, 30]) + poly([[300, 30], [390, 30], [390, 46], [300, 46]]);
  g += `<circle cx="320" cy="46" r="8"/><circle cx="370" cy="46" r="8"/><circle cx="320" cy="140" r="8"/><circle cx="370" cy="140" r="8"/>`;
  g += [312, 328, 362, 378].map((x) => seg([x, 46], [x, 140], GREEN)).join("") + poly([[300, 140], [390, 140], [390, 154], [300, 154]]);
  g += seg([345, 154], [345, 166]) + poly([[330, 166], [360, 166], [360, 188], [330, 188]], ` fill="${HL}" fill-opacity="0.35" stroke="${HL}"`) + txt([345, 202], "50 kg", MID + SMALL);
  g += seg([390, 38], [408, 38]) + arrow([408, 38], [408, 130], HL) + txt([414, 100], "F", SMALL) + txt([345, 222], "(b)", MID);
  return svg(440, 230, g);
})();
// SVT 1, exercice 2 : T4 par mm³ à 0, 12, 36 et 72 mois.
const FIG_T4 = (() => {
  const at = (m: number, t: number): P => [56 + 4 * m, 200 - 0.18 * t];
  let g = arrow(at(0, 0), at(80, 0)) + arrow(at(0, 0), at(0, 1120));
  for (let m = 12; m <= 72; m += 12) g += seg(at(m, 0), at(m, 1000), FAINT) + txt(add(at(m, 0), [0, 16]), String(m), MID + SMALL);
  for (let t = 200; t <= 1000; t += 200) g += seg(at(0, t), at(72, t), FAINT) + txt(add(at(0, t), [-6, 4]), String(t), END + SMALL);
  const data = [at(0, 1000), at(12, 800), at(36, 500), at(72, 200)];
  return svg(400, 240, g + pline(data, GREEN) + data.map(dot).join("") + txt(add(at(0, 0), [-6, 16]), "0", END + SMALL)
    + txt([376, 230], "mois / months", END + SMALL) + txt([62, 18], "T4 / mm³", SMALL));
})();
// Histoire 1, exercice 3 : frise graduée de 1910 à 1925.
const FIG_FRISE = (() => {
  const x = (y: number) => 30 + (y - 1910) * 25;
  let g = arrow([x(1910) - 10, 40], [x(1926), 40]);
  for (let y = 1910; y <= 1925; y++) g += seg([x(y), y % 5 === 0 ? 32 : 36], [x(y), y % 5 === 0 ? 48 : 44]) + (y % 5 === 0 ? txt([x(y), 66], String(y), MID + SMALL) : "");
  return svg(460, 80, g);
})();
const FIG_ALGO_1 = flow(["a ← 4 ; b ← 7", "s ← 0 ; i ← 1"], "i ≤ b ?", ["s ← s + a", "i ← i + 1"], "Écrire(s)");
const FIG_ALGO_2 = flow(["n ← 1 ; k ← 0"], "n &lt; 50 ?", ["n ← n × 2", "k ← k + 1"], "Écrire(n, k)");

export { INK, HL, svg, seg, poly, pline, txt, dot, GREEN, DASH, MID, END, SMALL, FAINT, add, lerp, arrow, triangle, rightMark, angleMark, frame, bars, pyramid, cone };

const partA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie A – Évaluation des ressources (${pts} points)`, titleEn: `Part A – Assessment of resources (${pts} marks)`, blocks });
const partB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie B – Évaluation des compétences (${pts} points)`, titleEn: `Part B – Assessment of competences (${pts} marks)`, blocks });

// Présentation de la copie (2 points), épreuves d'histoire, de géographie et d'ECM.
const presentation = (topic: string): PaperPart => ({
  titleFr: "Présentation (2 points)",
  titleEn: "Presentation (2 marks)",
  blocks: [
    B(topic, "Présentation de la copie (2 points)", "Presentation of the script (2 marks)", "", "", [
      essay({
        d: 1,
        fr: "Évalue la présentation de l'ensemble de ta copie : écriture lisible, absence de ratures, marges, orthographe et phrases correctes.",
        en: "Assess the presentation of your whole script: legible handwriting, no crossing-out, margins, correct spelling and sentences.",
        rubric: [
          ["lisib", "Lisibilité et propreté de la copie", "Legibility and neatness of the script", 1],
          ["langue", "Orthographe et correction de la langue", "Spelling and correct language", 1],
        ],
        sFr: ["Une copie lisible, aérée, sans ratures et écrite dans une langue correcte obtient les 2 points."],
        sEn: ["A legible, well-spaced script with no crossing-out and correct language earns the 2 marks."],
      }),
    ]),
  ],
});

// ─── Mathématiques ─────────────────────────────────────────────────────────────────────────────────────────────
const MATH: PaperSeed[] = [
  paper({
    id: "paper-bepc-math-1", exam: "BEPC", subject: "MATH", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – Mathématiques, sujet type n° 1", titleEn: "BEPC – Mathematics, model paper 1",
    parts: [
      partA(15, [
        B("FM.RADICAUX", "Exercice 1 – Calcul numérique (4 points)", "Exercise 1 – Numerical calculation (4 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° Réduis √50 + √18 − √8.", en: "1° Simplify √50 + √18 − √8.", c: ["6√2", "√60", "4√2", "8√2"], ok: 0,
            sFr: ["√50 = 5√2, √18 = 3√2 et √8 = 2√2.", "5√2 + 3√2 − 2√2 = 6√2."], sEn: ["√50 = 5√2, √18 = 3√2 and √8 = 2√2.", "5√2 + 3√2 − 2√2 = 6√2."] }),
          num({ d: 2, points: 1, fr: "2° Calcule A = 2/3 + 5/6 × 4/5 . On obtient A = a/3 sous forme irréductible : donne a.", en: "2° Calculate A = 2/3 + 5/6 × 4/5. You get A = a/3 in lowest terms: give a.", ans: 4,
            sFr: ["La multiplication d'abord : 5/6 × 4/5 = 20/30 = 2/3.", "A = 2/3 + 2/3 = 4/3."], sEn: ["Multiplication first: 5/6 × 4/5 = 20/30 = 2/3.", "A = 2/3 + 2/3 = 4/3."] }),
          num({ d: 2, points: 1, fr: "3° On pose B = (3 × 10⁴ × 8 × 10⁻²) / (6 × 10⁻³). L'écriture scientifique de B est 4 × 10ⁿ. Donne n.", en: "3° Let B = (3 × 10⁴ × 8 × 10⁻²) / (6 × 10⁻³). The scientific notation of B is 4 × 10ⁿ. Give n.", ans: 5,
            sFr: ["3 × 8 / 6 = 4.", "10⁴ × 10⁻² / 10⁻³ = 10^(4 − 2 + 3) = 10⁵, donc n = 5."], sEn: ["3 × 8 / 6 = 4.", "10⁴ × 10⁻² / 10⁻³ = 10^(4 − 2 + 3) = 10⁵, so n = 5."] }),
          num({ d: 1, points: 1, fr: "4° Calcule (2√3)².", en: "4° Calculate (2√3)².", ans: 12,
            sFr: ["(2√3)² = 2² × (√3)² = 4 × 3 = 12."], sEn: ["(2√3)² = 2² × (√3)² = 4 × 3 = 12."] }),
        ]),
        B("MATH.CALC_LITT", "Exercice 2 – Calcul littéral (3,5 points)", "Exercise 2 – Algebraic expressions (3.5 marks)",
          "On considère l'expression E = (2x − 3)² − (x + 1)(2x − 3).", "Consider the expression E = (2x − 3)² − (x + 1)(2x − 3).", [
          mcq({ d: 2, points: 1, fr: "1° La forme développée et réduite de E est :", en: "1° The expanded and simplified form of E is:", c: ["2x² − 11x + 12", "2x² − 13x + 6", "6x² − 11x + 12", "2x² + 11x − 12"], ok: 0,
            sFr: ["(2x − 3)² = 4x² − 12x + 9 et (x + 1)(2x − 3) = 2x² − x − 3.", "E = 4x² − 12x + 9 − 2x² + x + 3 = 2x² − 11x + 12."], sEn: ["(2x − 3)² = 4x² − 12x + 9 and (x + 1)(2x − 3) = 2x² − x − 3.", "E = 4x² − 12x + 9 − 2x² + x + 3 = 2x² − 11x + 12."] }),
          mcq({ d: 2, points: 1, fr: "2° Une factorisation de E est :", en: "2° A factorised form of E is:", c: ["(2x − 3)(x − 4)", "(2x − 3)(3x − 2)", "(2x + 3)(x − 4)", "(2x − 3)(x + 4)"], ok: 0,
            sFr: ["Facteur commun (2x − 3) : E = (2x − 3)[(2x − 3) − (x + 1)].", "(2x − 3) − (x + 1) = x − 4, donc E = (2x − 3)(x − 4)."], sEn: ["Common factor (2x − 3): E = (2x − 3)[(2x − 3) − (x + 1)].", "(2x − 3) − (x + 1) = x − 4, so E = (2x − 3)(x − 4)."] }),
          num({ d: 1, points: 0.5, fr: "3° On admet que E = (2x − 3)(x − 4). L'équation E = 0 a deux solutions. Donne la plus grande.", en: "3° Assume that E = (2x − 3)(x − 4). The equation E = 0 has two solutions. Give the larger one.", ans: 4,
            sFr: ["Un produit est nul si l'un des facteurs est nul : 2x − 3 = 0 ou x − 4 = 0.", "x = 3/2 ou x = 4 ; la plus grande est 4."], sEn: ["A product is zero if one factor is zero: 2x − 3 = 0 or x − 4 = 0.", "x = 3/2 or x = 4; the larger is 4."] }),
          num({ d: 2, points: 0.5, fr: "4° On pose F = E / (x² − 16). F n'existe pas pour deux valeurs de x. Donne la valeur positive.", en: "4° Let F = E / (x² − 16). F is undefined for two values of x. Give the positive one.", ans: 4,
            sFr: ["F existe si x² − 16 ≠ 0, c'est-à-dire (x − 4)(x + 4) ≠ 0.", "Valeurs interdites : −4 et 4 ; la positive est 4."], sEn: ["F exists if x² − 16 ≠ 0, that is (x − 4)(x + 4) ≠ 0.", "Forbidden values: −4 and 4; the positive one is 4."] }),
          num({ d: 3, points: 0.5, fr: "5° Pour x ≠ 4 et x ≠ −4, on admet que F = (2x − 3)/(x + 4). Calcule F(1) en écriture décimale.", en: "5° For x ≠ 4 and x ≠ −4, assume that F = (2x − 3)/(x + 4). Calculate F(1) as a decimal.", ans: -0.2,
            sFr: ["F(1) = (2 − 3)/(1 + 4) = −1/5.", "−1/5 = −0,2."], sEn: ["F(1) = (2 − 3)/(1 + 4) = −1/5.", "−1/5 = −0.2."] }),
        ]),
        B("MATH.THALES_TRIGO", "Exercice 3 – Thalès et trigonométrie (4 points)", "Exercise 3 – Thales and trigonometry (4 marks)",
          "ABC est un triangle tel que AB = 7,5 cm, AC = 6 cm et BC = 9 cm. M est le point de [AB] tel que AM = 3 cm et N le point de [AC] tel que AN = 2,4 cm.\nDEF est un triangle rectangle en E tel que DE = 6 cm et DF = 10 cm.\nLa figure ci-dessous représente ces deux triangles.",
          "ABC is a triangle with AB = 7.5 cm, AC = 6 cm and BC = 9 cm. M is the point of [AB] with AM = 3 cm and N the point of [AC] with AN = 2.4 cm.\nDEF is a triangle right-angled at E with DE = 6 cm and DF = 10 cm.\nThe figure below shows these two triangles.", [
          tf({ d: 2, points: 1, fr: "1° Les droites (MN) et (BC) sont parallèles.", en: "1° The lines (MN) and (BC) are parallel.", ok: true,
            sFr: ["AM/AB = 3/7,5 = 0,4 et AN/AC = 2,4/6 = 0,4.", "Les rapports sont égaux et les points sont dans le même ordre : d'après la réciproque de Thalès, (MN) // (BC)."], sEn: ["AM/AB = 3/7.5 = 0.4 and AN/AC = 2.4/6 = 0.4.", "The ratios are equal and the points are in the same order: by the converse of Thales, (MN) // (BC)."] }),
          num({ d: 2, points: 1, fr: "2° On admet que (MN) // (BC). Calcule MN en cm.", en: "2° Assume that (MN) // (BC). Calculate MN in cm.", ans: 3.6,
            sFr: ["D'après Thalès, MN/BC = AM/AB = 0,4.", "MN = 0,4 × 9 = 3,6 cm."], sEn: ["By Thales, MN/BC = AM/AB = 0.4.", "MN = 0.4 × 9 = 3.6 cm."] }),
          num({ d: 1, points: 1, fr: "3° Calcule cos(EDF) dans le triangle DEF.", en: "3° Calculate cos(EDF) in triangle DEF.", ans: 0.6,
            sFr: ["cos(EDF) = côté adjacent / hypoténuse = DE/DF.", "cos(EDF) = 6/10 = 0,6."], sEn: ["cos(EDF) = adjacent side / hypotenuse = DE/DF.", "cos(EDF) = 6/10 = 0.6."] }),
          num({ d: 2, points: 1, fr: "4° On admet que cos(EDF) = 0,6. Donne la mesure de l'angle EDF arrondie au degré.", en: "4° Assume that cos(EDF) = 0.6. Give the measure of angle EDF rounded to the nearest degree.", ans: 53, tol: 0.01,
            sFr: ["À la calculatrice, arccos(0,6) ≈ 53,13°.", "Arrondi au degré : 53°."], sEn: ["With a calculator, arccos(0.6) ≈ 53.13°.", "Rounded to the nearest degree: 53°."] }),
        ], { svg: FIG_THALES, altFr: "À gauche, le triangle ABC avec M sur [AB], N sur [AC] et le segment [MN] en vert ; à droite, le triangle DEF rectangle en E, avec DE = 6 cm et DF = 10 cm.", altEn: "On the left, triangle ABC with M on [AB], N on [AC] and segment [MN] in green; on the right, triangle DEF right-angled at E, with DE = 6 cm and DF = 10 cm." }),
        B("FM.REPERE_DROITES", "Exercice 4 – Repère et droites (3,5 points)", "Exercise 4 – Coordinates and lines (3.5 marks)",
          "Le plan est muni d'un repère orthonormé. On donne les points A(−1 ; 2), B(3 ; 4) et C(5 ; 0), placés sur la figure ci-dessous.",
          "The plane has an orthonormal coordinate system. The points are A(−1; 2), B(3; 4) and C(5; 0), plotted in the figure below.", [
          num({ d: 2, points: 1, fr: "1° Calcule la distance AB, arrondie au centième.", en: "1° Calculate the distance AB, rounded to the hundredth.", ans: 4.47, tol: 0.01,
            sFr: ["AB = √[(3 + 1)² + (4 − 2)²] = √(16 + 4) = √20.", "√20 = 2√5 ≈ 4,47."], sEn: ["AB = √[(3 + 1)² + (4 − 2)²] = √(16 + 4) = √20.", "√20 = 2√5 ≈ 4.47."] }),
          tf({ d: 3, points: 1, fr: "2° Les droites (AB) et (BC) sont perpendiculaires.", en: "2° The lines (AB) and (BC) are perpendicular.", ok: true,
            sFr: ["Coefficient directeur de (AB) : (4 − 2)/(3 + 1) = 1/2 ; de (BC) : (0 − 4)/(5 − 3) = −2.", "Le produit vaut 1/2 × (−2) = −1 : les droites sont perpendiculaires."], sEn: ["Slope of (AB): (4 − 2)/(3 + 1) = 1/2; of (BC): (0 − 4)/(5 − 3) = −2.", "The product is 1/2 × (−2) = −1: the lines are perpendicular."] }),
          num({ d: 2, points: 1, fr: "3° L'équation de (AB) s'écrit y = 0,5x + p. Donne p.", en: "3° The equation of (AB) is y = 0.5x + p. Give p.", ans: 2.5,
            sFr: ["A(−1 ; 2) est sur (AB) : 2 = 0,5 × (−1) + p.", "p = 2 + 0,5 = 2,5."], sEn: ["A(−1; 2) lies on (AB): 2 = 0.5 × (−1) + p.", "p = 2 + 0.5 = 2.5."] }),
          num({ d: 1, points: 0.5, fr: "4° Donne l'abscisse du milieu I du segment [AC].", en: "4° Give the x-coordinate of the midpoint I of segment [AC].", ans: 2,
            sFr: ["x_I = (x_A + x_C)/2 = (−1 + 5)/2.", "x_I = 2."], sEn: ["x_I = (x_A + x_C)/2 = (−1 + 5)/2.", "x_I = 2."] }),
        ], { svg: FIG_REPERE_1, altFr: "Repère orthonormé gradué de −2 à 6 en abscisse et de −1 à 5 en ordonnée, avec les points A(−1 ; 2), B(3 ; 4) et C(5 ; 0) ; les segments [AB] et [BC] sont en vert, [AC] en pointillés.", altEn: "Orthonormal axes from −2 to 6 on the x-axis and −1 to 5 on the y-axis, with points A(−1; 2), B(3; 4) and C(5; 0); segments [AB] and [BC] in green, [AC] dashed." }),
      ]),
      partB(5, [
        B("FM.SITUATION_BEPC", "Situation – La clôture du champ (5 points)", "Situation – Fencing the field (5 marks)",
          "M. Tchakounté possède à Bafoussam un champ rectangulaire de 40 m sur 25 m. Il veut le clôturer avec 4 rangées de fil barbelé. Un rouleau de 100 m de fil coûte 12 500 FCFA et ne se vend pas au détail. Il plante aussi un piquet tous les 2,5 m sur tout le tour du champ ; un piquet coûte 1 500 FCFA. Il dispose de 150 000 FCFA.",
          "Mr Tchakounté owns a rectangular field of 40 m by 25 m in Bafoussam. He wants to fence it with 4 rows of barbed wire. A 100 m roll of wire costs 12,500 FCFA and is not sold by the metre. He also puts a post every 2.5 m all around the field; a post costs 1,500 FCFA. He has 150,000 FCFA.", [
          num({ d: 2, points: 2, fr: "Tâche 1 : calcule, en FCFA, le prix du fil barbelé nécessaire.", en: "Task 1: calculate, in FCFA, the cost of the barbed wire needed.", ans: 75000,
            sFr: ["Périmètre : 2 × (40 + 25) = 130 m ; longueur de fil : 4 × 130 = 520 m.", "Il faut 6 rouleaux (5 rouleaux ne font que 500 m).", "Prix : 6 × 12 500 = 75 000 FCFA."], sEn: ["Perimeter: 2 × (40 + 25) = 130 m; wire length: 4 × 130 = 520 m.", "He needs 6 rolls (5 rolls only make 500 m).", "Cost: 6 × 12,500 = 75,000 FCFA."] }),
          num({ d: 2, points: 1.5, fr: "Tâche 2 : calcule, en FCFA, le prix des piquets.", en: "Task 2: calculate, in FCFA, the cost of the posts.", ans: 78000,
            sFr: ["Sur un tour fermé, le nombre de piquets est 130 / 2,5 = 52.", "Prix : 52 × 1 500 = 78 000 FCFA."], sEn: ["Around a closed loop, the number of posts is 130 / 2.5 = 52.", "Cost: 52 × 1,500 = 78,000 FCFA."] }),
          essay({ d: 2, fr: "Tâche 3 : on admet que le fil coûte 75 000 FCFA et les piquets 78 000 FCFA. Dis si M. Tchakounté a assez d'argent et propose-lui une solution argumentée.", en: "Task 3: assume the wire costs 75,000 FCFA and the posts 78,000 FCFA. Say whether Mr Tchakounté has enough money and propose a reasoned solution.",
            rubric: grid(0.5, 0.5, 0.5),
            sFr: ["Dépense totale : 75 000 + 78 000 = 153 000 FCFA, supérieure à 150 000 FCFA : il lui manque 3 000 FCFA.", "Solutions possibles : espacer les piquets de 2,6 m (50 piquets, 75 000 FCFA, total 150 000 FCFA), épargner 3 000 FCFA ou poser seulement 3 rangées de fil."],
            sEn: ["Total spending: 75,000 + 78,000 = 153,000 FCFA, more than 150,000 FCFA: he lacks 3,000 FCFA.", "Possible solutions: space the posts 2.6 m apart (50 posts, 75,000 FCFA, total 150,000 FCFA), save 3,000 FCFA or put only 3 rows of wire."] }),
        ]),
      ]),
    ],
  }),
  paper({
    id: "paper-bepc-math-2", exam: "BEPC", subject: "MATH", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – Mathématiques, sujet type n° 2", titleEn: "BEPC – Mathematics, model paper 2",
    parts: [
      partA(14, [
        B("PF.MATH.INTERVALLES_3E", "Exercice 1 – Intervalles et encadrement (3 points)", "Exercise 1 – Intervals and bounds (3 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° L'ensemble des réels x tels que −2 ≤ x < 5 est :", en: "1° The set of real numbers x such that −2 ≤ x < 5 is:", c: ["[−2 ; 5[", "]−2 ; 5]", "[−2 ; 5]", "]−2 ; 5["], ok: 0,
            sFr: ["−2 est inclus (≤) : crochet fermé ; 5 est exclu (<) : crochet ouvert.", "L'ensemble est [−2 ; 5[."], sEn: ["−2 is included (≤): closed bracket; 5 is excluded (<): open bracket.", "The set is [−2; 5[."] }),
          mcq({ d: 2, points: 1, fr: "2° L'intersection [−3 ; 4] ∩ [1 ; 7] est :", en: "2° The intersection [−3; 4] ∩ [1; 7] is:", c: ["[1 ; 4]", "[−3 ; 7]", "[4 ; 7]", "[−3 ; 1]"], ok: 0,
            sFr: ["On garde les réels qui sont dans les deux intervalles.", "Ils vont de 1 à 4 : [1 ; 4]."], sEn: ["Keep the numbers that belong to both intervals.", "They go from 1 to 4: [1; 4]."] }),
          num({ d: 2, points: 1, fr: "3° Sachant que 1,41 < √2 < 1,42, on obtient a < 3√2 < b. Calcule l'amplitude b − a de cet encadrement.", en: "3° Given that 1.41 < √2 < 1.42, we get a < 3√2 < b. Calculate the width b − a of these bounds.", ans: 0.03, tol: 0.001,
            sFr: ["On multiplie par 3 (positif) : 4,23 < 3√2 < 4,26.", "Amplitude : 4,26 − 4,23 = 0,03."], sEn: ["Multiply by 3 (positive): 4.23 < 3√2 < 4.26.", "Width: 4.26 − 4.23 = 0.03."] }),
        ]),
        B("FM.ARITH_PGCD", "Exercice 2 – Arithmétique (2 points)", "Exercise 2 – Arithmetic (2 marks)", "", "", [
          num({ d: 2, points: 1, fr: "1° Calcule PGCD(252 ; 360).", en: "1° Calculate GCD(252; 360).", ans: 36,
            sFr: ["252 = 2² × 3² × 7 et 360 = 2³ × 3² × 5.", "PGCD = 2² × 3² = 36."], sEn: ["252 = 2² × 3² × 7 and 360 = 2³ × 3² × 5.", "GCD = 2² × 3² = 36."] }),
          num({ d: 1, points: 1, fr: "2° On admet que PGCD(252 ; 360) = 36. Simplifie 252/360 en fraction irréductible a/10 et donne a.", en: "2° Assume that GCD(252; 360) = 36. Simplify 252/360 to the irreducible fraction a/10 and give a.", ans: 7,
            sFr: ["On divise le numérateur et le dénominateur par 36.", "252/360 = 7/10."], sEn: ["Divide numerator and denominator by 36.", "252/360 = 7/10."] }),
        ]),
        B("MATH.EQUATIONS", "Exercice 3 – Équations et système (2 points)", "Exercise 3 – Equations and system (2 marks)", "", "", [
          num({ d: 1, points: 0.5, fr: "1° Résous 3x − 7 = 2x + 5. Donne x.", en: "1° Solve 3x − 7 = 2x + 5. Give x.", ans: 12,
            sFr: ["3x − 2x = 5 + 7.", "x = 12."], sEn: ["3x − 2x = 5 + 7.", "x = 12."] }),
          mcq({ d: 1, points: 0.5, fr: "2° Les solutions de l'inéquation 2x − 3 ≤ 5 sont :", en: "2° The solutions of the inequality 2x − 3 ≤ 5 are:", c: ["x ≤ 4", "x ≥ 4", "x ≤ 1", "x < 4"], ok: 0,
            sFr: ["2x ≤ 8.", "x ≤ 4 (on divise par 2, positif, le sens ne change pas)."], sEn: ["2x ≤ 8.", "x ≤ 4 (dividing by 2, positive, keeps the direction)."] }),
          num({ d: 2, points: 0.5, fr: "3° Résous le système x + y = 10 et 2x − y = 11. Donne x.", en: "3° Solve the system x + y = 10 and 2x − y = 11. Give x.", ans: 7,
            sFr: ["En additionnant les deux équations : 3x = 21.", "x = 7."], sEn: ["Adding the two equations: 3x = 21.", "x = 7."] }),
          num({ d: 2, points: 0.5, fr: "4° Pour le même système, on admet que x = 7. Donne y.", en: "4° For the same system, assume that x = 7. Give y.", ans: 3,
            sFr: ["x + y = 10 donne y = 10 − 7.", "y = 3."], sEn: ["x + y = 10 gives y = 10 − 7.", "y = 3."] }),
        ]),
        B("FM.ANGLES_INSCRITS", "Exercice 4 – Angles inscrits (2 points)", "Exercise 4 – Inscribed angles (2 marks)",
          "A, B et M sont trois points d'un cercle de centre O. L'angle au centre AOB mesure 110° et M est sur le grand arc AB (voir la figure ci-dessous).",
          "A, B and M are three points of a circle with centre O. The central angle AOB measures 110° and M lies on the major arc AB (see the figure below).", [
          num({ d: 2, points: 1, fr: "1° Donne la mesure en degrés de l'angle inscrit AMB.", en: "1° Give the measure in degrees of the inscribed angle AMB.", ans: 55,
            sFr: ["Un angle inscrit mesure la moitié de l'angle au centre qui intercepte le même arc.", "AMB = 110° / 2 = 55°."], sEn: ["An inscribed angle measures half the central angle that intercepts the same arc.", "AMB = 110° / 2 = 55°."] }),
          num({ d: 1, points: 1, fr: "2° Donne la mesure en degrés de l'angle au centre d'un hexagone régulier.", en: "2° Give the measure in degrees of the central angle of a regular hexagon.", ans: 60,
            sFr: ["Angle au centre d'un polygone régulier à n côtés : 360°/n.", "360° / 6 = 60°."], sEn: ["Central angle of a regular n-sided polygon: 360°/n.", "360° / 6 = 60°."] }),
        ], { svg: FIG_CERCLE, altFr: "Cercle de centre O ; les rayons [OA] et [OB] forment l'angle au centre AOB de 110° ; M est sur le grand arc AB et l'angle inscrit AMB est marqué en vert.", altEn: "Circle with centre O; radii [OA] and [OB] form the central angle AOB of 110°; M lies on the major arc AB and the inscribed angle AMB is marked in green." }),
        B("FM.HOMOTHETIE", "Exercice 5 – Homothétie (2,5 points)", "Exercise 5 – Enlargement (2.5 marks)",
          "h est l'homothétie de centre O et de rapport −2. A est un point tel que OA = 3 cm.", "h is the enlargement with centre O and scale factor −2. A is a point such that OA = 3 cm.", [
          num({ d: 1, points: 1, fr: "1° A' est l'image de A par h. Calcule OA' en cm.", en: "1° A' is the image of A under h. Calculate OA' in cm.", ans: 6,
            sFr: ["OA' = |−2| × OA.", "OA' = 2 × 3 = 6 cm (A' est de l'autre côté de O)."], sEn: ["OA' = |−2| × OA.", "OA' = 2 × 3 = 6 cm (A' is on the other side of O)."] }),
          num({ d: 1, points: 0.5, fr: "2° Un segment mesure 4 cm. Quelle est la longueur de son image par h, en cm ?", en: "2° A segment is 4 cm long. What is the length of its image under h, in cm?", ans: 8,
            sFr: ["Les longueurs sont multipliées par |k| = 2.", "4 × 2 = 8 cm."], sEn: ["Lengths are multiplied by |k| = 2.", "4 × 2 = 8 cm."] }),
          num({ d: 2, points: 1, fr: "3° Un triangle a une aire de 5 cm². Quelle est l'aire de son image par h, en cm² ?", en: "3° A triangle has an area of 5 cm². What is the area of its image under h, in cm²?", ans: 20,
            sFr: ["Les aires sont multipliées par k² = (−2)² = 4.", "5 × 4 = 20 cm²."], sEn: ["Areas are multiplied by k² = (−2)² = 4.", "5 × 4 = 20 cm²."] }),
        ]),
        B("FM.PYRAMIDE_CONE", "Exercice 6 – Pyramide et section (2,5 points)", "Exercise 6 – Pyramid and cross-section (2.5 marks)",
          "SABCD est une pyramide régulière de sommet S dont la base est un carré de 6 cm de côté et dont la hauteur mesure 9 cm. On la coupe par un plan parallèle à la base, à 3 cm du sommet S. Sur la figure ci-dessous, H est le centre de la base.",
          "SABCD is a regular pyramid with apex S, a square base of side 6 cm and a height of 9 cm. It is cut by a plane parallel to the base, 3 cm from the apex S. In the figure below, H is the centre of the base.", [
          num({ d: 1, points: 1, fr: "1° Calcule le volume de la pyramide SABCD en cm³.", en: "1° Calculate the volume of pyramid SABCD in cm³.", ans: 108,
            sFr: ["V = (aire de la base × hauteur) / 3.", "V = (36 × 9) / 3 = 108 cm³."], sEn: ["V = (base area × height) / 3.", "V = (36 × 9) / 3 = 108 cm³."] }),
          num({ d: 2, points: 0.5, fr: "2° Calcule en cm le côté du carré obtenu par la section.", en: "2° Calculate in cm the side of the square obtained by the cross-section.", ans: 2,
            sFr: ["Coefficient de réduction : k = 3/9 = 1/3.", "Côté : 6 × 1/3 = 2 cm."], sEn: ["Reduction factor: k = 3/9 = 1/3.", "Side: 6 × 1/3 = 2 cm."] }),
          num({ d: 3, points: 1, fr: "3° On admet que V = 108 cm³ et k = 1/3. Calcule le volume de la petite pyramide en cm³.", en: "3° Assume V = 108 cm³ and k = 1/3. Calculate the volume of the small pyramid in cm³.", ans: 4,
            sFr: ["Les volumes sont multipliés par k³ = 1/27.", "108 / 27 = 4 cm³."], sEn: ["Volumes are multiplied by k³ = 1/27.", "108 / 27 = 4 cm³."] }),
        ], { svg: FIG_PYRAMIDE, altFr: "Pyramide SABCD à base carrée de 6 cm de côté et de hauteur SH = 9 cm (H centre de la base) ; la section, en vert, est à 3 cm du sommet S, parallèle à la base.", altEn: "Pyramid SABCD with a square base of side 6 cm and height SH = 9 cm (H centre of the base); the cross-section, in green, is 3 cm from apex S, parallel to the base." }),
      ]),
      partB(6, [
        B("MATH.STATS", "Situation – Les ventes de la coopérative (6 points)", "Situation – The cooperative's sales (6 marks)",
          "Une coopérative de femmes de Mbalmayo vend des régimes de plantain. Sur 20 jours, elle note le nombre de régimes vendus par jour :\n10 régimes : 3 jours ; 15 régimes : 7 jours ; 20 régimes : 6 jours ; 25 régimes : 4 jours (voir le diagramme en bâtons ci-dessous).\nUn régime est vendu 2 500 FCFA. La coopérative veut gagner 1 000 000 FCFA en 20 jours.",
          "A women's cooperative in Mbalmayo sells bunches of plantain. Over 20 days, it records the number of bunches sold per day:\n10 bunches: 3 days; 15 bunches: 7 days; 20 bunches: 6 days; 25 bunches: 4 days (see the bar chart below).\nA bunch sells for 2,500 FCFA. The cooperative wants to earn 1,000,000 FCFA in 20 days.", [
          num({ d: 2, points: 2, fr: "Tâche 1 : calcule le nombre moyen de régimes vendus par jour.", en: "Task 1: calculate the mean number of bunches sold per day.", ans: 17.75,
            sFr: ["Total vendu : 10 × 3 + 15 × 7 + 20 × 6 + 25 × 4 = 30 + 105 + 120 + 100 = 355 régimes.", "Moyenne : 355 / 20 = 17,75 régimes par jour."], sEn: ["Total sold: 10 × 3 + 15 × 7 + 20 × 6 + 25 × 4 = 30 + 105 + 120 + 100 = 355 bunches.", "Mean: 355 / 20 = 17.75 bunches per day."] }),
          num({ d: 2, points: 2, fr: "Tâche 2 : on admet que 355 régimes ont été vendus. Calcule la recette des 20 jours en FCFA.", en: "Task 2: assume 355 bunches were sold. Calculate the takings for the 20 days in FCFA.", ans: 887500,
            sFr: ["Recette = nombre de régimes × prix.", "355 × 2 500 = 887 500 FCFA."], sEn: ["Takings = number of bunches × price.", "355 × 2,500 = 887,500 FCFA."] }),
          essay({ d: 3, fr: "Tâche 3 : la recette est de 887 500 FCFA. Dis si l'objectif est atteint, calcule le nombre moyen de régimes à vendre par jour pour l'atteindre et propose deux moyens d'y parvenir.", en: "Task 3: the takings are 887,500 FCFA. Say whether the target is reached, calculate the mean number of bunches to sell per day to reach it and suggest two ways to do so.",
            rubric: grid(0.5, 1, 0.5),
            sFr: ["887 500 < 1 000 000 : l'objectif n'est pas atteint (il manque 112 500 FCFA).", "Il faut vendre 1 000 000 / 2 500 = 400 régimes, soit 400 / 20 = 20 régimes par jour en moyenne ; moyens : vendre dans un second marché, livrer les restaurants, transformer en chips les régimes invendus."],
            sEn: ["887,500 < 1,000,000: the target is not reached (112,500 FCFA short).", "They must sell 1,000,000 / 2,500 = 400 bunches, that is 400 / 20 = 20 bunches per day on average; ways: sell in a second market, deliver to restaurants, turn unsold bunches into chips."] }),
        ], { svg: FIG_PLANTAIN, altFr: "Diagramme en bâtons : 10 régimes vendus pendant 3 jours, 15 régimes pendant 7 jours, 20 régimes pendant 6 jours, 25 régimes pendant 4 jours.", altEn: "Bar chart: 10 bunches sold on 3 days, 15 bunches on 7 days, 20 bunches on 6 days, 25 bunches on 4 days." }),
      ]),
    ],
  }),
];

// ─── Physique-chimie-technologie (PCT) ─────────────────────────────────────────────────────────────────────────
const PCT: PaperSeed[] = [
  paper({
    id: "paper-bepc-phy-1", exam: "BEPC", subject: "PHY", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – Physique, chimie et technologie, sujet type n° 1", titleEn: "BEPC – Physics, chemistry and technology, model paper 1",
    parts: [
      partA(12, [
        B("PF.CHI.PETROLE_PLASTIQUES", "Exercice 1 – Évaluation des savoirs (4 points)", "Exercise 1 – Knowledge (4 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° Au raffinage, le pétrole brut est séparé en coupes par :", en: "1° In refining, crude oil is separated into fractions by:", c: ["distillation fractionnée", "filtration", "décantation", "électrolyse"], ok: 0,
            sFr: ["Les constituants du pétrole ont des températures d'ébullition différentes.", "On les sépare par distillation fractionnée dans une colonne."], sEn: ["The components of crude oil have different boiling points.", "They are separated by fractional distillation in a column."] }),
          tf({ d: 1, points: 1, fr: "2° Le butane, vendu en bouteilles pour la cuisine, est un produit pétrolier.", en: "2° Butane, sold in bottles for cooking, is a petroleum product.", ok: true,
            sFr: ["Le butane est un gaz obtenu au raffinage du pétrole (et à partir du gaz naturel).", "L'affirmation est vraie."], sEn: ["Butane is a gas obtained when refining oil (and from natural gas).", "The statement is true."] }),
          mcq({ d: 1, points: 1, fr: "3° Le principal danger de l'essence stockée dans une maison est :", en: "3° The main danger of petrol stored in a house is:", c: ["elle est très inflammable", "elle est radioactive", "elle est explosive au contact de l'eau", "elle attire la foudre"], ok: 0,
            sFr: ["L'essence émet des vapeurs qui s'enflamment au contact d'une flamme ou d'une étincelle.", "Il faut la stocker loin des feux, dans un récipient fermé."], sEn: ["Petrol gives off vapours that ignite in contact with a flame or a spark.", "It must be stored far from fires, in a closed container."] }),
          tf({ d: 1, points: 1, fr: "4° Le gaz naturel est constitué principalement de méthane.", en: "4° Natural gas is made mainly of methane.", ok: true,
            sFr: ["Le méthane (CH₄) est le constituant majoritaire du gaz naturel.", "L'affirmation est vraie."], sEn: ["Methane (CH₄) is the main component of natural gas.", "The statement is true."] }),
        ]),
        B("FS.CHI.METAUX", "Exercice 2 – Solution aqueuse et électrolyse (4 points)", "Exercise 2 – Aqueous solution and electrolysis (4 marks)",
          "On dissout 5,85 g de chlorure de sodium (NaCl) dans de l'eau pour obtenir 250 mL de solution. On donne M(NaCl) = 58,5 g/mol.",
          "5.85 g of sodium chloride (NaCl) is dissolved in water to make 250 mL of solution. Given M(NaCl) = 58.5 g/mol.", [
          num({ d: 1, points: 1, fr: "1° Calcule la quantité de matière de NaCl dissoute, en mol.", en: "1° Calculate the amount of NaCl dissolved, in mol.", ans: 0.1,
            sFr: ["n = m / M.", "n = 5,85 / 58,5 = 0,1 mol."], sEn: ["n = m / M.", "n = 5.85 / 58.5 = 0.1 mol."] }),
          num({ d: 2, points: 1, fr: "2° On admet que n = 0,1 mol. Calcule la concentration molaire de la solution en mol/L.", en: "2° Assume n = 0.1 mol. Calculate the molar concentration of the solution in mol/L.", ans: 0.4,
            sFr: ["C = n / V avec V = 0,250 L.", "C = 0,1 / 0,250 = 0,4 mol/L."], sEn: ["C = n / V with V = 0.250 L.", "C = 0.1 / 0.250 = 0.4 mol/L."] }),
          num({ d: 2, points: 1, fr: "3° Calcule la concentration massique de la solution en g/L.", en: "3° Calculate the mass concentration of the solution in g/L.", ans: 23.4,
            sFr: ["Cm = m / V.", "Cm = 5,85 / 0,250 = 23,4 g/L."], sEn: ["Cm = m / V.", "Cm = 5.85 / 0.250 = 23.4 g/L."] }),
          num({ d: 1, points: 1, fr: "4° Lors de l'électrolyse de l'eau, on recueille 20 mL de dioxygène. Quel volume de dihydrogène, en mL, recueille-t-on en même temps ?", en: "4° During the electrolysis of water, 20 mL of oxygen is collected. What volume of hydrogen, in mL, is collected at the same time?", ans: 40,
            sFr: ["L'électrolyse de l'eau donne un volume de dihydrogène double de celui du dioxygène.", "V(H₂) = 2 × 20 = 40 mL."], sEn: ["The electrolysis of water gives twice as much hydrogen as oxygen by volume.", "V(H₂) = 2 × 20 = 40 mL."] }),
        ]),
        B("FS.PHY.TECHNO", "Exercice 3 – Transmission du mouvement et moteur (4 points)", "Exercise 3 – Transmission of motion and engine (4 marks)",
          "Un moteur tourne à 1 500 tr/min. Sa poulie motrice a un diamètre de 10 cm et entraîne, par une courroie, une poulie réceptrice de 30 cm de diamètre (voir le schéma ci-dessous).",
          "A motor turns at 1,500 rpm. Its driving pulley has a diameter of 10 cm and drives, through a belt, a driven pulley of diameter 30 cm (see the diagram below).", [
          num({ d: 2, points: 1, fr: "1° Calcule la vitesse de rotation de la poulie réceptrice en tr/min.", en: "1° Calculate the speed of the driven pulley in rpm.", ans: 500,
            sFr: ["N₁ × d₁ = N₂ × d₂, donc N₂ = N₁ × d₁ / d₂.", "N₂ = 1 500 × 10 / 30 = 500 tr/min."], sEn: ["N₁ × d₁ = N₂ × d₂, so N₂ = N₁ × d₁ / d₂.", "N₂ = 1,500 × 10 / 30 = 500 rpm."] }),
          num({ d: 2, points: 1, fr: "2° Un engrenage relie une roue menante de 20 dents tournant à 1 200 tr/min à une roue menée de 60 dents. Calcule la vitesse de la roue menée en tr/min.", en: "2° A gear train links a driving wheel of 20 teeth turning at 1,200 rpm to a driven wheel of 60 teeth. Calculate the speed of the driven wheel in rpm.", ans: 400,
            sFr: ["Rapport de transmission : Z₁ / Z₂ = 20 / 60 = 1/3.", "N₂ = 1 200 × 1/3 = 400 tr/min."], sEn: ["Gear ratio: Z₁ / Z₂ = 20 / 60 = 1/3.", "N₂ = 1,200 × 1/3 = 400 rpm."] }),
          mcq({ d: 1, points: 1, fr: "3° L'ordre des quatre temps d'un moteur à essence est :", en: "3° The order of the four strokes of a petrol engine is:", c: ["admission, compression, explosion-détente, échappement", "compression, admission, échappement, détente", "admission, explosion, compression, échappement", "échappement, admission, détente, compression"], ok: 0,
            sFr: ["Le mélange entre (admission), est comprimé (compression), explose et pousse le piston (détente), puis les gaz sortent (échappement).", "Ordre : admission, compression, explosion-détente, échappement."], sEn: ["The mixture enters (intake), is squeezed (compression), explodes and pushes the piston (power), then the gases leave (exhaust).", "Order: intake, compression, power, exhaust."] }),
          num({ d: 1, points: 1, fr: "4° Un moteur a 4 cylindres de 0,4 L chacun. Calcule sa cylindrée totale en L.", en: "4° An engine has 4 cylinders of 0.4 L each. Calculate its total displacement in L.", ans: 1.6,
            sFr: ["Cylindrée totale = nombre de cylindres × cylindrée unitaire.", "4 × 0,4 = 1,6 L."], sEn: ["Total displacement = number of cylinders × displacement of one cylinder.", "4 × 0.4 = 1.6 L."] }),
        ], { svg: FIG_POULIES, altFr: "Poulie motrice (1) de 10 cm de diamètre, sur l'arbre du moteur, reliée par une courroie (en vert) à la poulie réceptrice (2) de 30 cm de diamètre.", altEn: "Driving pulley (1), 10 cm in diameter, on the motor shaft, linked by a belt (in green) to the driven pulley (2), 30 cm in diameter." }),
      ]),
      partB(8, [
        B("FS.PHY.ENERGIE_ELEC", "Situation – La facture d'électricité (8 points)", "Situation – The electricity bill (8 marks)",
          "À Garoua, la famille Bouba utilise chaque jour : 4 lampes de 15 W allumées 5 h, un téléviseur de 80 W allumé 4 h et un congélateur de 120 W qui fonctionne en tout 10 h. Le kilowattheure est facturé 79 FCFA (prix supposé). Le père trouve la facture trop élevée.",
          "In Garoua, the Bouba family uses every day: 4 lamps of 15 W switched on for 5 h, a TV of 80 W on for 4 h and a freezer of 120 W running 10 h in total. A kilowatt-hour costs 79 FCFA (assumed price). The father finds the bill too high.", [
          num({ d: 2, points: 3, fr: "Tâche 1 : calcule l'énergie électrique consommée par jour, en kWh.", en: "Task 1: calculate the electrical energy used per day, in kWh.", ans: 1.82,
            sFr: ["E = P × t pour chaque appareil : lampes 4 × 15 × 5 = 300 Wh ; téléviseur 80 × 4 = 320 Wh ; congélateur 120 × 10 = 1 200 Wh.", "Total : 1 820 Wh = 1,82 kWh."], sEn: ["E = P × t for each appliance: lamps 4 × 15 × 5 = 300 Wh; TV 80 × 4 = 320 Wh; freezer 120 × 10 = 1,200 Wh.", "Total: 1,820 Wh = 1.82 kWh."] }),
          num({ d: 2, points: 3, fr: "Tâche 2 : on admet une consommation de 1,82 kWh par jour. Calcule le coût de 30 jours de consommation en FCFA.", en: "Task 2: assume a consumption of 1.82 kWh per day. Calculate the cost of 30 days of consumption in FCFA.", ans: 4313.4, tol: 0.01,
            sFr: ["Énergie sur 30 jours : 1,82 × 30 = 54,6 kWh.", "Coût : 54,6 × 79 = 4 313,4 FCFA."], sEn: ["Energy over 30 days: 1.82 × 30 = 54.6 kWh.", "Cost: 54.6 × 79 = 4,313.4 FCFA."] }),
          essay({ d: 2, fr: "Tâche 3 : propose à la famille deux gestes pour réduire sa facture et un dispositif qui protège l'installation contre les surintensités.", en: "Task 3: suggest two actions for the family to reduce its bill and a device that protects the installation against overcurrents.",
            rubric: grid(0.5, 1, 0.5),
            sFr: ["Gestes : éteindre les lampes et le téléviseur inutiles, remplacer les lampes par des lampes LED, ne pas ouvrir souvent le congélateur.", "Protection : un fusible ou un disjoncteur coupe le courant en cas de surintensité ou de court-circuit."],
            sEn: ["Actions: switch off unused lamps and the TV, replace the lamps with LED lamps, avoid opening the freezer often.", "Protection: a fuse or a circuit breaker cuts the current in case of overcurrent or short circuit."] }),
        ]),
      ]),
    ],
  }),
  paper({
    id: "paper-bepc-phy-2", exam: "BEPC", subject: "PHY", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – Physique, chimie et technologie, sujet type n° 2", titleEn: "BEPC – Physics, chemistry and technology, model paper 2",
    parts: [
      partA(12, [
        B("CHI.ATOME_PH", "Exercice 1 – Évaluation des savoirs (4 points)", "Exercise 1 – Knowledge (4 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° L'ion sodium Na⁺ provient d'un atome de sodium qui a :", en: "1° The sodium ion Na⁺ comes from a sodium atom that has:", c: ["perdu un électron", "gagné un électron", "perdu un proton", "gagné un proton"], ok: 0,
            sFr: ["Un cation porte une charge positive : il a moins d'électrons que de protons.", "Na⁺ a perdu un électron."], sEn: ["A cation carries a positive charge: it has fewer electrons than protons.", "Na⁺ has lost one electron."] }),
          tf({ d: 1, points: 1, fr: "2° Une solution de pH égal à 3 est basique.", en: "2° A solution with a pH of 3 is basic.", ok: false,
            sFr: ["À 25 °C, pH < 7 : solution acide ; pH > 7 : solution basique.", "pH = 3 < 7 : la solution est acide, l'affirmation est fausse."], sEn: ["At 25 °C, pH < 7: acidic solution; pH > 7: basic solution.", "pH = 3 < 7: the solution is acidic, the statement is false."] }),
          mcq({ d: 2, points: 1, fr: "3° Dans la classification de Mendeleïev, les éléments d'une même colonne ont :", en: "3° In Mendeleev's periodic table, elements in the same column have:", c: ["le même nombre d'électrons sur la couche externe", "le même nombre de neutrons", "la même masse", "le même nombre de couches"], ok: 0,
            sFr: ["Une colonne (famille) regroupe des éléments aux propriétés chimiques voisines.", "Ils ont le même nombre d'électrons sur leur couche externe."], sEn: ["A column (group) gathers elements with similar chemical properties.", "They have the same number of electrons in their outer shell."] }),
          mcq({ d: 1, points: 1, fr: "4° Une mole d'entités contient environ :", en: "4° One mole of particles contains about:", c: ["6,02 × 10²³ entités", "6,02 × 10²³ grammes", "1 000 entités", "22,4 entités"], ok: 0,
            sFr: ["La mole est une quantité de matière.", "Elle contient N_A ≈ 6,02 × 10²³ entités (nombre d'Avogadro)."], sEn: ["The mole is an amount of substance.", "It contains N_A ≈ 6.02 × 10²³ particles (Avogadro's number)."] }),
        ]),
        B("CHI.ATOME_PH", "Exercice 2 – Masse molaire et quantité de matière (4 points)", "Exercise 2 – Molar mass and amount of substance (4 marks)",
          "On donne les masses molaires atomiques : H = 1 g/mol ; C = 12 g/mol ; O = 16 g/mol.", "Given atomic molar masses: H = 1 g/mol; C = 12 g/mol; O = 16 g/mol.", [
          num({ d: 1, points: 1, fr: "1° Calcule la masse molaire de l'eau H₂O en g/mol.", en: "1° Calculate the molar mass of water H₂O in g/mol.", ans: 18,
            sFr: ["M(H₂O) = 2 × M(H) + M(O).", "M(H₂O) = 2 × 1 + 16 = 18 g/mol."], sEn: ["M(H₂O) = 2 × M(H) + M(O).", "M(H₂O) = 2 × 1 + 16 = 18 g/mol."] }),
          num({ d: 1, points: 1, fr: "2° On admet que M(H₂O) = 18 g/mol. Calcule la quantité de matière contenue dans 36 g d'eau, en mol.", en: "2° Assume M(H₂O) = 18 g/mol. Calculate the amount of substance in 36 g of water, in mol.", ans: 2,
            sFr: ["n = m / M.", "n = 36 / 18 = 2 mol."], sEn: ["n = m / M.", "n = 36 / 18 = 2 mol."] }),
          num({ d: 1, points: 1, fr: "3° Calcule la masse molaire du dioxyde de carbone CO₂ en g/mol.", en: "3° Calculate the molar mass of carbon dioxide CO₂ in g/mol.", ans: 44,
            sFr: ["M(CO₂) = M(C) + 2 × M(O).", "M(CO₂) = 12 + 32 = 44 g/mol."], sEn: ["M(CO₂) = M(C) + 2 × M(O).", "M(CO₂) = 12 + 32 = 44 g/mol."] }),
          mcq({ d: 2, points: 1, fr: "4° On ajoute beaucoup d'eau à une solution acide de pH 3. Son pH :", en: "4° A lot of water is added to an acidic solution of pH 3. Its pH:", c: ["augmente en se rapprochant de 7", "diminue vers 0", "reste égal à 3", "devient supérieur à 7"], ok: 0,
            sFr: ["La dilution rend la solution moins acide.", "Le pH augmente et se rapproche de 7 sans le dépasser."], sEn: ["Dilution makes the solution less acidic.", "The pH rises towards 7 without going above it."] }),
        ]),
        B("PF.PHY.ALTERNATIF_3E", "Exercice 3 – Tension alternative (4 points)", "Exercise 3 – Alternating voltage (4 marks)",
          "Sur l'écran d'un oscilloscope, une période de la tension du secteur occupe 4 divisions horizontales. Le balayage est réglé sur 5 ms par division et la sensibilité verticale sur 100 V par division. La tension maximale vaut 311 V. L'oscillogramme est reproduit sur la figure ci-dessous.",
          "On an oscilloscope screen, one period of the mains voltage covers 4 horizontal divisions. The time base is set to 5 ms per division and the vertical sensitivity to 100 V per division. The maximum voltage is 311 V. The trace is reproduced in the figure below.", [
          num({ d: 1, points: 1, fr: "1° Calcule la période T de la tension en ms.", en: "1° Calculate the period T of the voltage in ms.", ans: 20,
            sFr: ["T = nombre de divisions × balayage.", "T = 4 × 5 = 20 ms."], sEn: ["T = number of divisions × time base.", "T = 4 × 5 = 20 ms."] }),
          num({ d: 2, points: 1, fr: "2° On admet que T = 20 ms. Calcule la fréquence f en Hz.", en: "2° Assume T = 20 ms. Calculate the frequency f in Hz.", ans: 50,
            sFr: ["f = 1 / T avec T = 0,020 s.", "f = 1 / 0,020 = 50 Hz."], sEn: ["f = 1 / T with T = 0.020 s.", "f = 1 / 0.020 = 50 Hz."] }),
          num({ d: 2, points: 1, fr: "3° Calcule la tension efficace en V, arrondie à l'unité.", en: "3° Calculate the effective (rms) voltage in V, rounded to the unit.", ans: 220, tol: 0.01,
            sFr: ["U_eff = U_max / √2.", "U_eff = 311 / 1,414 ≈ 220 V."], sEn: ["U_rms = U_max / √2.", "U_rms = 311 / 1.414 ≈ 220 V."] }),
          mcq({ d: 1, points: 1, fr: "4° Dans un alternateur de centrale hydroélectrique, le courant est produit par :", en: "4° In the alternator of a hydroelectric power station, the current is produced by:", c: ["un aimant (ou électroaimant) qui tourne devant des bobines", "une pile géante", "la chaleur de l'eau", "une réaction chimique"], ok: 0,
            sFr: ["L'eau fait tourner la turbine reliée au rotor (aimant ou électroaimant).", "Le mouvement de l'aimant devant les bobines y crée une tension alternative (induction)."], sEn: ["Water turns the turbine linked to the rotor (magnet or electromagnet).", "The motion of the magnet past the coils creates an alternating voltage in them (induction)."] }),
        ], { svg: FIG_OSCILLO, altFr: "Écran d'oscilloscope de 10 divisions sur 8 : une sinusoïde de période 4 divisions et d'amplitude 3,11 divisions ; balayage 5 ms/div, sensibilité verticale 100 V/div.", altEn: "Oscilloscope screen of 10 by 8 divisions: a sine wave with a period of 4 divisions and an amplitude of 3.11 divisions; time base 5 ms/div, vertical sensitivity 100 V/div." }),
      ]),
      partB(8, [
        B("PF.PHY.MACHINES_SIMPLES", "Situation – Le chantier de Douala (8 points)", "Situation – The Douala building site (8 marks)",
          "Sur un chantier de Douala, un ouvrier doit monter des sacs de ciment de 50 kg. Il ne peut pas exercer une force supérieure à 200 N. On lui propose un palan à 4 brins (frottements et masse des poulies négligés) ou un levier dont le bras de la charge mesure 0,5 m et celui de la force 2 m. On prend g = 10 N/kg. Le schéma ci-dessous représente le levier (a) et le palan (b).",
          "On a building site in Douala, a worker must lift bags of cement of 50 kg. He cannot exert a force greater than 200 N. He is offered a 4-strand pulley block (friction and pulley mass neglected) or a lever whose load arm is 0.5 m and effort arm 2 m. Take g = 10 N/kg. The diagram below shows the lever (a) and the pulley block (b).", [
          num({ d: 1, points: 2, fr: "Tâche 1 : calcule le poids d'un sac de ciment en N.", en: "Task 1: calculate the weight of a bag of cement in N.", ans: 500,
            sFr: ["P = m × g.", "P = 50 × 10 = 500 N."], sEn: ["W = m × g.", "W = 50 × 10 = 500 N."] }),
          num({ d: 2, points: 3, fr: "Tâche 2 : on admet que P = 500 N. Calcule, en N, la force à exercer avec le palan à 4 brins.", en: "Task 2: assume W = 500 N. Calculate, in N, the force needed with the 4-strand pulley block.", ans: 125,
            sFr: ["Avec un palan à n brins, F = P / n.", "F = 500 / 4 = 125 N."], sEn: ["With an n-strand pulley block, F = W / n.", "F = 500 / 4 = 125 N."] }),
          essay({ d: 2, fr: "Tâche 3 : calcule la force à exercer avec le levier, puis conseille l'ouvrier : quelle machine choisir pour monter les sacs à l'étage, et quelle règle de sécurité respecter ?", en: "Task 3: calculate the force needed with the lever, then advise the worker: which machine should he choose to lift the bags upstairs, and which safety rule should he follow?",
            rubric: grid(1, 1, 1),
            sFr: ["Levier : F × 2 = 500 × 0,5, donc F = 125 N ; les deux machines demandent moins de 200 N.", "Pour monter à l'étage, le palan convient (le levier ne soulève que de peu) ; sécurité : casque, ne pas rester sous la charge, vérifier la corde."],
            sEn: ["Lever: F × 2 = 500 × 0.5, so F = 125 N; both machines need less than 200 N.", "To lift upstairs, the pulley block is suitable (a lever only lifts a little); safety: helmet, never stand under the load, check the rope."] }),
        ], { svg: FIG_MACHINES, altFr: "(a) Levier d'appui O : le sac de 50 kg est à 50 cm de O, la force F s'exerce à 200 cm de O de l'autre côté. (b) Palan à 4 brins : deux moufles de deux poulies, la charge de 50 kg suspendue à la moufle mobile, la force F sur le brin libre.", altEn: "(a) Lever with pivot O: the 50 kg bag is 50 cm from O, force F acts 200 cm from O on the other side. (b) 4-strand pulley block: two blocks of two pulleys, the 50 kg load hanging from the lower block, force F on the free rope." }),
      ]),
    ],
  }),
];

// ─── SVTEEHB ──────────────────────────────────────────────────────────────────────────────────────────────────
const SVT: PaperSeed[] = [
  paper({
    id: "paper-bepc-svt-1", exam: "BEPC", subject: "SVT", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – SVTEEHB, sujet type n° 1", titleEn: "BEPC – Biology and earth sciences, model paper 1",
    parts: [
      partA(10, [
        B("FS.SVT.CIRCULATION", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple choice (4 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° Le sang riche en dioxygène quitte le cœur par :", en: "1° Oxygen-rich blood leaves the heart through:", c: ["l'aorte, depuis le ventricule gauche", "l'artère pulmonaire, depuis le ventricule droit", "la veine cave", "les veines pulmonaires"], ok: 0,
            sFr: ["Le sang oxygéné revient des poumons dans le cœur gauche.", "Le ventricule gauche l'envoie dans tout le corps par l'aorte."], sEn: ["Oxygenated blood returns from the lungs to the left side of the heart.", "The left ventricle sends it to the whole body through the aorta."] }),
          mcq({ d: 1, points: 1, fr: "2° Le transport du dioxygène dans le sang est assuré surtout par :", en: "2° Oxygen is carried in the blood mainly by:", c: ["les globules rouges", "les globules blancs", "les plaquettes", "les anticorps"], ok: 0,
            sFr: ["Les globules rouges contiennent l'hémoglobine.", "L'hémoglobine fixe le dioxygène dans les poumons et le libère dans les organes."], sEn: ["Red blood cells contain haemoglobin.", "Haemoglobin binds oxygen in the lungs and releases it in the organs."] }),
          mcq({ d: 2, points: 1, fr: "3° Les valvules du cœur servent à :", en: "3° The valves of the heart serve to:", c: ["empêcher le sang de refluer", "fabriquer le sang", "filtrer le sang", "oxygéner le sang"], ok: 0,
            sFr: ["Les valvules s'ouvrent dans un seul sens.", "Elles empêchent le retour du sang en arrière : la circulation est à sens unique."], sEn: ["Valves open in one direction only.", "They stop blood from flowing back: circulation is one-way."] }),
          mcq({ d: 2, points: 1, fr: "4° La petite circulation (circulation pulmonaire) conduit le sang :", en: "4° The pulmonary circulation carries blood:", c: ["du ventricule droit aux poumons puis à l'oreillette gauche", "du ventricule gauche à tous les organes", "des organes à l'oreillette droite", "des poumons au foie"], ok: 0,
            sFr: ["Le ventricule droit envoie le sang pauvre en O₂ aux poumons par l'artère pulmonaire.", "Le sang oxygéné revient à l'oreillette gauche par les veines pulmonaires."], sEn: ["The right ventricle sends O₂-poor blood to the lungs through the pulmonary artery.", "Oxygenated blood returns to the left atrium through the pulmonary veins."] }),
        ]),
        B("SVT.REPRO_SANTE", "Exercice 2 – Exploitation d'un document sur le VIH (3 points)", "Exercise 2 – Using a document on HIV (3 marks)",
          "Le graphique ci-dessous et le tableau donnent le nombre de lymphocytes T4 (par mm³ de sang) chez une personne infectée par le VIH et non traitée :\n0 mois : 1 000 ; 12 mois : 800 ; 36 mois : 500 ; 72 mois : 200.",
          "The graph below and the table give the number of T4 lymphocytes (per mm³ of blood) in an untreated person infected with HIV:\n0 months: 1,000; 12 months: 800; 36 months: 500; 72 months: 200.", [
          tf({ d: 1, points: 1, fr: "1° Le nombre de lymphocytes T4 diminue au cours du temps.", en: "1° The number of T4 lymphocytes decreases over time.", ok: true,
            sFr: ["Les valeurs passent de 1 000 à 200 par mm³.", "Le nombre de T4 diminue : l'affirmation est vraie."], sEn: ["The values fall from 1,000 to 200 per mm³.", "The T4 count decreases: the statement is true."] }),
          num({ d: 1, points: 1, fr: "2° Calcule la baisse du nombre de T4 entre 0 et 72 mois, par mm³.", en: "2° Calculate the fall in the T4 count between 0 and 72 months, per mm³.", ans: 800,
            sFr: ["Baisse = valeur de départ − valeur finale.", "1 000 − 200 = 800 T4 par mm³."], sEn: ["Fall = starting value − final value.", "1,000 − 200 = 800 T4 per mm³."] }),
          mcq({ d: 2, points: 1, fr: "3° Quand le nombre de T4 descend vers 200 par mm³, la personne :", en: "3° When the T4 count falls towards 200 per mm³, the person:", c: ["entre au stade sida et souffre de maladies opportunistes", "est guérie", "ne peut plus transmettre le virus", "devient immunisée contre le VIH"], ok: 0,
            sFr: ["Les T4 coordonnent les défenses immunitaires ; leur chute affaiblit l'organisme.", "Vers 200 T4/mm³, c'est le stade sida : des maladies opportunistes apparaissent."], sEn: ["T4 cells coordinate immune defences; their fall weakens the body.", "Around 200 T4/mm³, it is the AIDS stage: opportunistic diseases appear."] }),
        ], { svg: FIG_T4, altFr: "Graphique du nombre de lymphocytes T4 par mm³ en fonction du temps en mois : 1 000 à 0 mois, 800 à 12 mois, 500 à 36 mois et 200 à 72 mois ; la courbe descend.", altEn: "Graph of the number of T4 lymphocytes per mm³ against time in months: 1,000 at 0 months, 800 at 12, 500 at 36 and 200 at 72; the curve falls." }),
        B("FS.SVT.MICROBIO", "Exercice 3 – Micro-organismes et défense (3 points)", "Exercise 3 – Micro-organisms and defence (3 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° Les antibiotiques sont efficaces contre :", en: "1° Antibiotics are effective against:", c: ["les bactéries", "les virus", "tous les microbes", "les vers intestinaux"], ok: 0,
            sFr: ["Les antibiotiques bloquent la vie des bactéries.", "Ils n'agissent pas sur les virus (grippe, VIH…)."], sEn: ["Antibiotics stop bacteria from living.", "They do not act on viruses (flu, HIV…)."] }),
          tf({ d: 1, points: 1, fr: "2° La vaccination confère une protection durable contre une maladie.", en: "2° Vaccination gives long-lasting protection against a disease.", ok: true,
            sFr: ["Le vaccin fait fabriquer des anticorps et des cellules mémoire.", "La protection est durable (parfois avec des rappels) : l'affirmation est vraie."], sEn: ["A vaccine makes the body produce antibodies and memory cells.", "Protection is long-lasting (sometimes with boosters): the statement is true."] }),
          num({ d: 2, points: 1, fr: "3° Une population de 100 bactéries double toutes les 20 minutes. Combien de bactéries y a-t-il au bout d'une heure ?", en: "3° A population of 100 bacteria doubles every 20 minutes. How many bacteria are there after one hour?", ans: 800,
            sFr: ["Une heure contient 3 périodes de 20 minutes.", "100 × 2 × 2 × 2 = 800 bactéries."], sEn: ["One hour contains 3 periods of 20 minutes.", "100 × 2 × 2 × 2 = 800 bacteria."] }),
        ]),
      ]),
      partB(10, [
        B("FS.SVT.ECOLOGIE", "Situation – La forêt de Nkolemvom (10 points)", "Situation – The Nkolemvom forest (10 marks)",
          "Près d'Ebolowa, les habitants de Nkolemvom défrichent chaque année une partie de la forêt pour leurs champs et chassent beaucoup. Les anciens remarquent que les singes, les pangolins et certains arbres médicinaux deviennent rares, et que les pluies semblent moins régulières. Dans cette forêt, les feuilles sont mangées par les chenilles, les chenilles par les oiseaux insectivores et ces oiseaux par l'aigle.",
          "Near Ebolowa, the people of Nkolemvom clear part of the forest every year for their farms and hunt a lot. The elders notice that monkeys, pangolins and some medicinal trees are becoming rare, and that rains seem less regular. In this forest, leaves are eaten by caterpillars, caterpillars by insect-eating birds and these birds by the eagle.", [
          essay({ d: 2, fr: "Tâche 1 : explique aux habitants deux conséquences du défrichement et de la chasse excessive sur la biodiversité de la forêt.", en: "Task 1: explain to the villagers two consequences of clearing and over-hunting on the biodiversity of the forest.",
            rubric: grid(1.5, 1.5, 1),
            sFr: ["Le défrichement détruit l'habitat et la nourriture des animaux et fait disparaître des plantes (arbres médicinaux).", "La chasse excessive réduit les populations animales jusqu'à leur disparition locale ; moins d'arbres signifie aussi moins d'humidité et des pluies perturbées."],
            sEn: ["Clearing destroys the animals' habitat and food and wipes out plants (medicinal trees).", "Over-hunting shrinks animal populations until they vanish locally; fewer trees also mean less moisture and disturbed rains."] }),
          essay({ d: 2, fr: "Tâche 2 : écris la chaîne alimentaire décrite dans la situation et explique ce qui arriverait aux chenilles si les oiseaux insectivores disparaissaient.", en: "Task 2: write the food chain described in the situation and explain what would happen to the caterpillars if the insect-eating birds disappeared.",
            rubric: grid(1, 1, 1),
            sFr: ["Chaîne : feuilles → chenilles → oiseaux insectivores → aigle (la flèche signifie « est mangé par »).", "Sans leurs prédateurs, les chenilles se multiplieraient et détruiraient davantage de feuilles ; l'aigle manquerait aussi de nourriture."],
            sEn: ["Chain: leaves → caterpillars → insect-eating birds → eagle (the arrow means 'is eaten by').", "Without their predators, caterpillars would multiply and destroy more leaves; the eagle would also lack food."] }),
          essay({ d: 2, fr: "Tâche 3 : propose trois mesures de gestion écoresponsable de cette forêt que le chef du village pourrait faire adopter.", en: "Task 3: suggest three eco-responsible management measures for this forest that the village chief could have adopted.",
            rubric: grid(1, 1, 1),
            sFr: ["Reboiser et garder des zones de forêt protégées ; respecter des périodes de fermeture de la chasse et protéger les espèces rares (pangolin).", "Pratiquer l'agroforesterie et des cultures améliorées sur les mêmes parcelles au lieu de défricher sans cesse ; sensibiliser les jeunes."],
            sEn: ["Replant trees and keep protected forest areas; respect closed hunting seasons and protect rare species (pangolin).", "Practise agroforestry and improved farming on the same plots instead of clearing endlessly; raise young people's awareness."] }),
        ]),
      ]),
    ],
  }),
  paper({
    id: "paper-bepc-svt-2", exam: "BEPC", subject: "SVT", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – SVTEEHB, sujet type n° 2", titleEn: "BEPC – Biology and earth sciences, model paper 2",
    parts: [
      partA(10, [
        B("SVT.REPRO_SANTE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple choice (4 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "1° Chez la femme, la fécondation a lieu normalement dans :", en: "1° In a woman, fertilisation normally takes place in:", c: ["la trompe (oviducte)", "l'utérus", "l'ovaire", "le vagin"], ok: 0,
            sFr: ["L'ovule libéré par l'ovaire est capté par la trompe.", "Les spermatozoïdes le rejoignent dans la trompe, où a lieu la fécondation."], sEn: ["The ovum released by the ovary is caught by the oviduct.", "Sperm cells meet it in the oviduct, where fertilisation takes place."] }),
          mcq({ d: 1, points: 1, fr: "2° Le moyen de contraception qui protège aussi des IST est :", en: "2° The contraceptive method that also protects against STIs is:", c: ["le préservatif", "la pilule", "le stérilet", "la méthode des températures"], ok: 0,
            sFr: ["Seul le préservatif empêche le contact entre les liquides sexuels.", "Il protège à la fois de la grossesse et des IST, dont le VIH."], sEn: ["Only the condom prevents contact between sexual fluids.", "It protects both against pregnancy and STIs, including HIV."] }),
          mcq({ d: 2, points: 1, fr: "3° Dans un cycle menstruel régulier de 28 jours, l'ovulation a lieu vers le :", en: "3° In a regular 28-day menstrual cycle, ovulation occurs around day:", c: ["14ᵉ jour", "1ᵉʳ jour", "7ᵉ jour", "28ᵉ jour"], ok: 0,
            sFr: ["Le cycle commence le premier jour des règles.", "L'ovulation a lieu environ 14 jours avant les règles suivantes, soit vers le 14ᵉ jour."], sEn: ["The cycle starts on the first day of the period.", "Ovulation occurs about 14 days before the next period, around day 14."] }),
          mcq({ d: 2, points: 1, fr: "4° Pendant la grossesse, les échanges entre la mère et le fœtus se font par :", en: "4° During pregnancy, exchanges between mother and foetus take place through:", c: ["le placenta", "le liquide amniotique", "l'ovaire", "la trompe"], ok: 0,
            sFr: ["Le placenta est relié au fœtus par le cordon ombilical.", "Il fait passer nutriments et dioxygène vers le fœtus et rejette ses déchets."], sEn: ["The placenta is linked to the foetus by the umbilical cord.", "It passes nutrients and oxygen to the foetus and removes its waste."] }),
        ]),
        B("FX.SVT.IST_4E", "Exercice 2 – Les infections sexuellement transmissibles (3 points)", "Exercise 2 – Sexually transmitted infections (3 marks)",
          "Document : la syphilis et la gonococcie sont dues à des bactéries ; le sida est dû au VIH, un virus. Les IST se transmettent surtout lors de rapports sexuels non protégés.",
          "Document: syphilis and gonorrhoea are caused by bacteria; AIDS is caused by HIV, a virus. STIs are mainly passed on through unprotected sexual intercourse.", [
          mcq({ d: 1, points: 1, fr: "1° D'après le document, l'agent du sida est :", en: "1° According to the document, the agent of AIDS is:", c: ["un virus", "une bactérie", "un champignon", "un ver"], ok: 0,
            sFr: ["Le document indique que le sida est dû au VIH.", "Le VIH est un virus."], sEn: ["The document says AIDS is caused by HIV.", "HIV is a virus."] }),
          tf({ d: 1, points: 1, fr: "2° La gonococcie est due à un virus.", en: "2° Gonorrhoea is caused by a virus.", ok: false,
            sFr: ["Le document range la gonococcie parmi les maladies dues à des bactéries.", "L'affirmation est fausse."], sEn: ["The document lists gonorrhoea among the diseases caused by bacteria.", "The statement is false."] }),
          mcq({ d: 1, points: 1, fr: "3° Parmi ces situations, laquelle ne transmet pas le VIH ?", en: "3° Which of these situations does not transmit HIV?", c: ["serrer la main d'une personne infectée", "un rapport sexuel non protégé", "partager une lame de rasoir", "une transfusion de sang non contrôlé"], ok: 0,
            sFr: ["Le VIH se transmet par le sang, les liquides sexuels et de la mère à l'enfant.", "Serrer la main ne met en contact aucun de ces liquides : pas de transmission."], sEn: ["HIV is passed on through blood, sexual fluids and from mother to child.", "Shaking hands involves none of these fluids: no transmission."] }),
        ]),
        B("FS.SVT.SOLS_ROCHES", "Exercice 3 – Le sol (3 points)", "Exercise 3 – Soil (3 marks)",
          "Un élève pèse 200 g de terre fraîche, la fait sécher à l'étuve, puis la pèse de nouveau : elle ne pèse plus que 170 g.",
          "A student weighs 200 g of fresh soil, dries it in an oven, then weighs it again: it now weighs only 170 g.", [
          num({ d: 2, points: 1, fr: "1° Calcule le pourcentage d'eau contenu dans cette terre.", en: "1° Calculate the percentage of water in this soil.", ans: 15,
            sFr: ["Masse d'eau : 200 − 170 = 30 g.", "Pourcentage : 30 / 200 × 100 = 15 %."], sEn: ["Mass of water: 200 − 170 = 30 g.", "Percentage: 30 / 200 × 100 = 15%."] }),
          mcq({ d: 1, points: 1, fr: "2° L'humus du sol provient :", en: "2° Soil humus comes from:", c: ["de la décomposition de la matière organique", "de la fragmentation de la roche mère", "de l'eau de pluie", "des engrais chimiques"], ok: 0,
            sFr: ["Feuilles et cadavres sont décomposés par les êtres vivants du sol.", "Cette décomposition forme l'humus, qui enrichit le sol."], sEn: ["Leaves and dead bodies are broken down by soil organisms.", "This decomposition forms humus, which enriches the soil."] }),
          mcq({ d: 2, points: 1, fr: "3° Le granite est une roche :", en: "3° Granite is a rock that is:", c: ["magmatique (formée par refroidissement lent d'un magma)", "sédimentaire", "formée par l'accumulation de coquilles", "d'origine organique"], ok: 0,
            sFr: ["Le granite a de grands cristaux visibles (quartz, feldspath, mica).", "Il se forme par refroidissement lent d'un magma en profondeur : c'est une roche magmatique."], sEn: ["Granite has large visible crystals (quartz, feldspar, mica).", "It forms by slow cooling of magma at depth: it is a magmatic (igneous) rock."] }),
        ]),
      ]),
      partB(10, [
        B("FS.SVT.MICROBIO", "Situation – Le choléra au quartier (10 points)", "Situation – Cholera in the neighbourhood (10 marks)",
          "Dans un quartier de Maroua, plusieurs familles souffrent de diarrhées très liquides et de vomissements ; un enfant a été hospitalisé pour déshydratation. Le centre de santé parle de choléra. Les familles boivent l'eau d'un puits non couvert, creusé à quelques mètres des latrines, et les marchandes vendent des jus préparés avec cette eau.",
          "In a neighbourhood of Maroua, several families suffer from very watery diarrhoea and vomiting; a child was hospitalised for dehydration. The health centre suspects cholera. The families drink water from an uncovered well dug a few metres from the latrines, and vendors sell juices made with this water.", [
          essay({ d: 2, fr: "Tâche 1 : identifie la source probable de la contamination et explique comment le microbe arrive jusqu'aux habitants.", en: "Task 1: identify the likely source of contamination and explain how the germ reaches the residents.",
            rubric: grid(1, 1, 1),
            sFr: ["Source probable : le puits non couvert, trop proche des latrines.", "Les selles des malades contiennent la bactérie du choléra ; elle s'infiltre dans le sol jusqu'au puits, puis on la boit avec l'eau ou les jus."],
            sEn: ["Likely source: the uncovered well, too close to the latrines.", "The sick people's stools contain the cholera bacterium; it seeps through the soil into the well, then is swallowed with the water or juices."] }),
          essay({ d: 2, fr: "Tâche 2 : indique les premiers soins à donner à un malade et quatre règles d'hygiène pour arrêter l'épidémie.", en: "Task 2: state the first care to give a patient and four hygiene rules to stop the epidemic.",
            rubric: grid(1.5, 1.5, 1),
            sFr: ["Premiers soins : faire boire une solution de réhydratation orale et conduire vite le malade au centre de santé.", "Hygiène : bouillir ou javelliser l'eau de boisson, se laver les mains au savon, couvrir le puits et l'éloigner des latrines, laver les fruits et protéger les aliments des mouches."],
            sEn: ["First care: give an oral rehydration solution and take the patient quickly to the health centre.", "Hygiene: boil or chlorinate drinking water, wash hands with soap, cover the well and keep it away from latrines, wash fruit and protect food from flies."] }),
          essay({ d: 2, fr: "Tâche 3 : rédige un court message de sensibilisation (5 à 6 lignes) destiné aux vendeuses de jus du quartier.", en: "Task 3: write a short awareness message (5 to 6 lines) for the juice vendors of the neighbourhood.",
            rubric: grid(1, 1, 1),
            sFr: ["Le message s'adresse directement aux vendeuses et explique le danger (le choléra se transmet par l'eau souillée).", "Il donne des consignes simples : eau bouillie ou traitée, mains lavées, récipients couverts, et se termine par un appel à agir."],
            sEn: ["The message speaks directly to the vendors and explains the danger (cholera spreads through dirty water).", "It gives simple instructions: boiled or treated water, washed hands, covered containers, and ends with a call to act."] }),
        ]),
      ]),
    ],
  }),
];

// ─── Français : étude de texte (1 h) et rédaction ──────────────────────────────────────────────────────────────
const TEXTE_1 = "« Chaque samedi, avant le lever du soleil, mon père me réveillait d'une main légère. Nous descendions vers la Sanaga par un sentier glissant, lui portant les filets, moi la lampe tempête qui dansait dans la brume. Au bord du fleuve, la pirogue nous attendait, couchée dans les herbes comme un vieux chien fidèle.\nMon père ne parlait presque pas. Il me montrait d'un geste où jeter le filet, comment lire le courant, à quel moment se taire. « Le fleuve n'aime pas les bavards », disait-il seulement. J'avais douze ans et je trouvais ces leçons silencieuses bien longues.\nPourtant, un matin, le filet est revenu si lourd que nous avons dû tirer ensemble, les pieds calés contre le bois humide. Des capitaines argentés se débattaient entre les mailles. Mon père a souri, ce sourire rare qui valait tous les discours. Ce jour-là, j'ai compris que la patience est une forme de courage. Aujourd'hui encore, quand une épreuve me semble trop dure, je repense au fleuve et à ce filet que nous avons hissé à deux. »";
const TEXTE_2 = "« Il y a vingt ans, pour annoncer une naissance au village, il fallait confier une lettre à un chauffeur de car et attendre plusieurs jours. Aujourd'hui, ma tante qui vend des arachides au marché de Bafia reçoit en quelques secondes les prix pratiqués à Yaoundé. Elle paie ses fournisseurs avec son téléphone et ne garde presque plus d'argent liquide dans sa boîte.\nLe téléphone portable a donc rapproché les hommes et facilité le commerce. Mais tout n'est pas rose. Dans la cour familiale, les soirs de veillée, les jeunes ne regardent plus le conteur : leurs yeux restent fixés sur l'écran. Les fausses nouvelles circulent aussi vite que les vraies, et certains élèves passent la nuit sur les réseaux sociaux au lieu de dormir.\nL'outil n'est ni bon ni mauvais en lui-même. Tout dépend de l'usage que nous en faisons. Un couteau peut couper le pain ou blesser ; un téléphone peut instruire ou abrutir. À nous d'apprendre à le maîtriser plutôt que de le laisser nous maîtriser. »";
const READ_FR = "Lis attentivement le texte suivant, puis réponds aux questions.\n\n";
const READ_EN = "Read the following French text carefully, then answer the questions.\n\n";
const compPart = (blocks: PaperBlock[]): PaperPart => ({ titleFr: "Partie 1 – Compréhension (10 points)", titleEn: "Part 1 – Comprehension (10 marks)", blocks });
const langPart = (blocks: PaperBlock[]): PaperPart => ({ titleFr: "Partie 2 – Langue (10 points)", titleEn: "Part 2 – Language (10 marks)", blocks });

const FR: PaperSeed[] = [
  paper({
    id: "paper-bepc-fr-1", exam: "BEPC", subject: "FR", kind: "PAPER", durationMin: 60,
    titleFr: "BEPC – Français, étude de texte, sujet type n° 1", titleEn: "BEPC – French, text study, model paper 1",
    parts: [
      compPart([
        B("FL.FR.ETUDE_TEXTE", "Questions de compréhension (10 points)", "Comprehension questions (10 marks)", READ_FR + TEXTE_1, READ_EN + TEXTE_1, [
          mcq({ d: 1, points: 1, fr: "1° Ce texte est principalement :", en: "1° This text is mainly:", c: [{ fr: "narratif", en: "narrative" }, { fr: "argumentatif", en: "argumentative" }, { fr: "explicatif", en: "explanatory" }, { fr: "injonctif", en: "instructional" }], ok: 0,
            sFr: ["Le texte raconte des événements passés (imparfait, passé composé).", "C'est un texte narratif (récit de souvenir)."], sEn: ["The text tells past events (imperfect, perfect tenses).", "It is a narrative text (a memory)."] }),
          mcq({ d: 1, points: 1, fr: "2° Le narrateur est :", en: "2° The narrator is:", c: [{ fr: "le fils, devenu adulte, qui se souvient", en: "the son, now an adult, remembering" }, { fr: "le père", en: "the father" }, { fr: "un témoin extérieur", en: "an outside witness" }, { fr: "le fleuve", en: "the river" }], ok: 0,
            sFr: ["Le récit est à la première personne (« mon père », « j'avais douze ans »).", "« Aujourd'hui encore » montre que le fils, devenu grand, se souvient."], sEn: ["The story is in the first person ('my father', 'I was twelve').", "'Still today' shows that the son, now grown up, remembers."] }),
          mcq({ d: 1, points: 1, fr: "3° Dans « la pirogue nous attendait […] comme un vieux chien fidèle », la figure de style est :", en: "3° In 'the canoe was waiting for us […] like a faithful old dog', the figure of speech is:", c: [{ fr: "une comparaison", en: "a simile" }, { fr: "une hyperbole", en: "a hyperbole" }, { fr: "une antithèse", en: "an antithesis" }, { fr: "une litote", en: "an understatement" }], ok: 0,
            sFr: ["Deux éléments (la pirogue, le chien) sont rapprochés.", "L'outil « comme » en fait une comparaison."], sEn: ["Two things (the canoe, the dog) are brought together.", "The word 'like' (« comme ») makes it a simile."] }),
          tf({ d: 1, points: 1, fr: "4° Le père donnait de longues explications à son fils.", en: "4° The father gave his son long explanations.", ok: false,
            sFr: ["Le texte dit : « Mon père ne parlait presque pas » et il montrait « d'un geste ».", "L'affirmation est fausse."], sEn: ["The text says the father hardly spoke and showed things with a gesture.", "The statement is false."] }),
          mcq({ d: 2, points: 2, fr: "5° La phrase « Le fleuve n'aime pas les bavards » signifie :", en: "5° The sentence « Le fleuve n'aime pas les bavards » means:", c: [{ fr: "il faut rester silencieux et attentif pour bien pêcher", en: "you must stay silent and attentive to fish well" }, { fr: "le fleuve est dangereux pour les enfants", en: "the river is dangerous for children" }, { fr: "le père n'aime pas son fils", en: "the father does not love his son" }, { fr: "les poissons parlent entre eux", en: "fish talk to each other" }], ok: 0,
            sFr: ["Le fleuve est personnifié ; le père enseigne aussi « à quel moment se taire ».", "Le sens : le silence et l'attention sont nécessaires à la pêche."], sEn: ["The river is personified; the father also teaches 'when to keep quiet'.", "Meaning: silence and attention are needed for fishing."] }),
          mcq({ d: 2, points: 1, fr: "6° La leçon que le narrateur tire de cette expérience est :", en: "6° The lesson the narrator draws from this experience is:", c: [{ fr: "la patience est une forme de courage", en: "patience is a form of courage" }, { fr: "la pêche rapporte beaucoup d'argent", en: "fishing earns a lot of money" }, { fr: "il faut se lever tard", en: "one should get up late" }, { fr: "les pères sont sévères", en: "fathers are strict" }], ok: 0,
            sFr: ["La leçon est dite explicitement : « j'ai compris que la patience est une forme de courage ».", "C'est la réponse."], sEn: ["The lesson is stated: 'I understood that patience is a form of courage'.", "That is the answer."] }),
          essay({ d: 3, fr: "7° Partages-tu l'idée du narrateur selon laquelle la patience est une forme de courage ? Réponds en quelques lignes avec deux arguments illustrés d'exemples.", en: "7° Do you share the narrator's view that patience is a form of courage? Answer in a few lines with two arguments illustrated by examples.",
            rubric: grid(1, 1, 1),
            sFr: ["Une opinion claire est donnée (par exemple : oui).", "Deux arguments illustrés : attendre sans abandonner demande de la maîtrise de soi (l'élève qui révise toute l'année) ; la patience permet d'affronter les difficultés (le cultivateur qui attend la récolte)."],
            sEn: ["A clear opinion is given (for example: yes).", "Two illustrated arguments: waiting without giving up requires self-control (the student revising all year); patience helps face difficulties (the farmer waiting for the harvest)."] }),
        ]),
      ]),
      langPart([
        B("FL.FR.LEXIQUE", "Vocabulaire (3 points)", "Vocabulary (3 marks)", "Les questions portent sur le texte de la partie 1.", "The questions refer to the text in part 1.", [
          mcq({ d: 1, points: 1, fr: "1° Dans le texte, le mot « brume » signifie :", en: "1° In the text, the word « brume » means:", c: [{ fr: "brouillard léger", en: "light fog" }, { fr: "pluie forte", en: "heavy rain" }, { fr: "fumée de feu", en: "smoke from a fire" }, { fr: "boue du sentier", en: "mud on the path" }], ok: 0,
            sFr: ["Le matin, au bord du fleuve, la lampe « dansait dans la brume ».", "La brume est un brouillard léger."], sEn: ["In the morning, by the river, the lamp 'danced in the mist'.", "« Brume » is a light fog (mist)."] }),
          mcq({ d: 2, points: 1, fr: "2° L'adjectif « silencieuses » est formé à partir du nom « silence » et :", en: "2° The adjective « silencieuses » is formed from the noun « silence » and:", c: [{ fr: "du suffixe -ieux (-ieuse)", en: "the suffix -ieux (-ieuse)" }, { fr: "du préfixe si-", en: "the prefix si-" }, { fr: "du suffixe -ment", en: "the suffix -ment" }, { fr: "d'un autre nom", en: "another noun" }], ok: 0,
            sFr: ["silence + -ieux → silencieux, au féminin pluriel silencieuses.", "C'est une dérivation par suffixe."], sEn: ["silence + -ieux → silencieux, feminine plural silencieuses.", "It is derivation by a suffix."] }),
          mcq({ d: 1, points: 1, fr: "3° Quel groupe de mots appartient au champ lexical de la pêche ?", en: "3° Which group of words belongs to the lexical field of fishing?", c: [{ fr: "filet, pirogue, mailles, courant", en: "filet, pirogue, mailles, courant (net, canoe, meshes, current)" }, { fr: "père, sourire, discours, leçons", en: "père, sourire, discours, leçons" }, { fr: "samedi, matin, jour, aujourd'hui", en: "samedi, matin, jour, aujourd'hui" }, { fr: "herbes, bois, sentier, lampe", en: "herbes, bois, sentier, lampe" }], ok: 0,
            sFr: ["Un champ lexical regroupe les mots liés à un même thème.", "Filet, pirogue, mailles et courant se rapportent à la pêche."], sEn: ["A lexical field groups words linked to one theme.", "Net, canoe, meshes and current relate to fishing."] }),
        ]),
        B("FL.FR.PHRASE", "Grammaire (3 points)", "Grammar (3 marks)", "", "", [
          mcq({ d: 2, points: 1.5, fr: "4° Dans « quand une épreuve me semble trop dure, je repense au fleuve », la proposition « quand une épreuve me semble trop dure » est une subordonnée :", en: "4° In « quand une épreuve me semble trop dure, je repense au fleuve », the clause « quand une épreuve me semble trop dure » is a subordinate clause of:", c: [{ fr: "circonstancielle de temps", en: "time (adverbial)" }, { fr: "relative", en: "relative" }, { fr: "complétive", en: "noun clause (completive)" }, { fr: "circonstancielle de cause", en: "cause (adverbial)" }], ok: 0,
            sFr: ["Elle est introduite par la conjonction « quand ».", "Elle indique le moment : subordonnée circonstancielle de temps."], sEn: ["It is introduced by the conjunction « quand » (when).", "It gives the time: adverbial clause of time."] }),
          mcq({ d: 2, points: 1.5, fr: "5° Au discours indirect, « Le fleuve n'aime pas les bavards », disait-il devient :", en: "5° In reported speech, « Le fleuve n'aime pas les bavards », disait-il becomes:", c: ["Il disait que le fleuve n'aimait pas les bavards.", "Il disait que le fleuve n'aime pas les bavards ?", "Il disait : le fleuve n'aimait pas les bavards.", "Il disait si le fleuve n'aimait pas les bavards."], ok: 0,
            sFr: ["On supprime les guillemets et on introduit la phrase par « que ».", "Le verbe introducteur est au passé : le présent devient imparfait (n'aimait)."], sEn: ["Remove the quotation marks and introduce the sentence with « que ».", "The reporting verb is in the past: the present becomes the imperfect (n'aimait)."] }),
        ]),
        B("FL.FR.CONJUGAISON", "Conjugaison (2 points)", "Conjugation (2 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "6° Dans « mon père me réveillait », le verbe est à l'imparfait. Ce temps exprime ici :", en: "6° In « mon père me réveillait », the verb is in the imperfect. Here this tense expresses:", c: [{ fr: "une habitude dans le passé", en: "a habit in the past" }, { fr: "une action future", en: "a future action" }, { fr: "un ordre", en: "an order" }, { fr: "une action brève et unique", en: "a short, one-off action" }], ok: 0,
            sFr: ["« Chaque samedi » indique une répétition.", "L'imparfait exprime ici une habitude passée."], sEn: ["'Every Saturday' shows repetition.", "Here the imperfect expresses a past habit."] }),
          mcq({ d: 1, points: 1, fr: "7° « Mon père a souri » : le verbe est conjugué au :", en: "7° « Mon père a souri »: the verb is conjugated in the:", c: [{ fr: "passé composé", en: "passé composé (perfect)" }, { fr: "plus-que-parfait", en: "pluperfect" }, { fr: "passé simple", en: "simple past" }, { fr: "présent", en: "present" }], ok: 0,
            sFr: ["Auxiliaire « avoir » au présent + participe passé « souri ».", "C'est le passé composé."], sEn: ["Auxiliary « avoir » in the present + past participle « souri ».", "It is the passé composé."] }),
        ]),
        B("FL.FR.ORTHOGRAPHE", "Orthographe (2 points)", "Spelling (2 marks)", "", "", [
          mcq({ d: 2, points: 1, fr: "8° Complète : « Les filets que nous avons … étaient lourds. »", en: "8° Complete: « Les filets que nous avons … étaient lourds. »", c: ["jetés", "jeté", "jetées", "jeter"], ok: 0,
            sFr: ["Avec « avoir », le participe s'accorde avec le COD placé avant : « que », mis pour « les filets ».", "Masculin pluriel : jetés."], sEn: ["With « avoir », the participle agrees with a direct object placed before it: « que », standing for « les filets ».", "Masculine plural: jetés."] }),
          mcq({ d: 1, points: 1, fr: "9° Complète : « Il me montrait … jeter le filet. »", en: "9° Complete: « Il me montrait … jeter le filet. »", c: ["où", "ou", "ont", "on"], ok: 0,
            sFr: ["Il s'agit du lieu : on ne peut pas remplacer par « ou bien ».", "On écrit « où » avec un accent."], sEn: ["It refers to a place: it cannot be replaced by « ou bien » (or else).", "It is written « où » with an accent."] }),
        ]),
      ]),
    ],
  }),
  paper({
    id: "paper-bepc-fr-2", exam: "BEPC", subject: "FR", kind: "PAPER", durationMin: 60,
    titleFr: "BEPC – Français, étude de texte, sujet type n° 2", titleEn: "BEPC – French, text study, model paper 2",
    parts: [
      compPart([
        B("FL.FR.ETUDE_TEXTE", "Questions de compréhension (10 points)", "Comprehension questions (10 marks)", READ_FR + TEXTE_2, READ_EN + TEXTE_2, [
          mcq({ d: 1, points: 1, fr: "1° Ce texte est à dominante :", en: "1° This text is mainly:", c: [{ fr: "argumentative", en: "argumentative" }, { fr: "narrative", en: "narrative" }, { fr: "descriptive", en: "descriptive" }, { fr: "poétique", en: "poetic" }], ok: 0,
            sFr: ["L'auteur pèse les avantages et les inconvénients du téléphone et donne son avis.", "Le texte est à dominante argumentative."], sEn: ["The author weighs the advantages and drawbacks of the phone and gives an opinion.", "The text is mainly argumentative."] }),
          mcq({ d: 2, points: 2, fr: "2° La thèse défendue par l'auteur est :", en: "2° The thesis defended by the author is:", c: [{ fr: "le téléphone n'est ni bon ni mauvais : tout dépend de l'usage qu'on en fait", en: "the phone is neither good nor bad: it all depends on how it is used" }, { fr: "il faut interdire le téléphone", en: "the phone should be banned" }, { fr: "le téléphone n'a que des avantages", en: "the phone has only advantages" }, { fr: "les lettres sont plus rapides que le téléphone", en: "letters are faster than the phone" }], ok: 0,
            sFr: ["Le dernier paragraphe conclut : « L'outil n'est ni bon ni mauvais en lui-même ».", "« Tout dépend de l'usage que nous en faisons » résume la thèse."], sEn: ["The last paragraph concludes that the tool is neither good nor bad in itself.", "'It all depends on how we use it' sums up the thesis."] }),
          tf({ d: 1, points: 1, fr: "3° La tante du narrateur garde beaucoup d'argent liquide dans sa boîte.", en: "3° The narrator's aunt keeps a lot of cash in her box.", ok: false,
            sFr: ["Le texte dit qu'elle « ne garde presque plus d'argent liquide ».", "L'affirmation est fausse."], sEn: ["The text says she keeps almost no cash any more.", "The statement is false."] }),
          mcq({ d: 1, points: 1, fr: "4° Lequel de ces arguments est en faveur du téléphone portable ?", en: "4° Which of these arguments is in favour of the mobile phone?", c: [{ fr: "il facilite le commerce", en: "it makes trade easier" }, { fr: "il diffuse de fausses nouvelles", en: "it spreads fake news" }, { fr: "il éloigne les jeunes du conteur", en: "it takes young people away from the storyteller" }, { fr: "il empêche les élèves de dormir", en: "it keeps students from sleeping" }], ok: 0,
            sFr: ["Les trois autres sont des inconvénients cités au 2ᵉ paragraphe.", "L'argument favorable : il facilite le commerce (exemple de la tante)."], sEn: ["The other three are drawbacks given in paragraph 2.", "The favourable argument: it makes trade easier (the aunt's example)."] }),
          mcq({ d: 2, points: 1, fr: "5° Dans « Un couteau peut couper le pain ou blesser », l'auteur :", en: "5° In 'A knife can cut bread or injure', the author:", c: [{ fr: "illustre sa thèse par une analogie", en: "illustrates his thesis with an analogy" }, { fr: "raconte un accident", en: "tells of an accident" }, { fr: "donne une définition", en: "gives a definition" }, { fr: "change de sujet", en: "changes the subject" }], ok: 0,
            sFr: ["Le couteau, comme le téléphone, peut servir au bien ou au mal.", "Ce rapprochement est une analogie qui illustre la thèse."], sEn: ["The knife, like the phone, can be used for good or ill.", "This comparison is an analogy illustrating the thesis."] }),
          mcq({ d: 1, points: 1, fr: "6° Le mot « Mais », au début du 2ᵉ paragraphe, marque :", en: "6° The word « Mais » (but), at the start of paragraph 2, marks:", c: [{ fr: "une opposition", en: "a contrast" }, { fr: "une cause", en: "a cause" }, { fr: "une addition", en: "an addition" }, { fr: "une conclusion", en: "a conclusion" }], ok: 0,
            sFr: ["Après les avantages, l'auteur annonce les inconvénients.", "« Mais » marque l'opposition."], sEn: ["After the advantages, the author introduces the drawbacks.", "« Mais » marks a contrast."] }),
          essay({ d: 3, fr: "7° Selon toi, les élèves de 3ᵉ font-ils un bon usage du téléphone portable ? Donne ton avis en quelques lignes, avec deux arguments et un exemple.", en: "7° In your view, do Form 3ᵉ students make good use of the mobile phone? Give your opinion in a few lines, with two arguments and an example.",
            rubric: grid(1, 1, 1),
            sFr: ["Une opinion nette est formulée (souvent nuancée : bon usage pour s'informer, mauvais pour le sommeil).", "Deux arguments distincts, un exemple concret (révisions en ligne, veille tardive sur les réseaux sociaux), une phrase de conclusion."],
            sEn: ["A clear opinion is given (often balanced: good for information, bad for sleep).", "Two distinct arguments, a concrete example (online revision, late nights on social media), a concluding sentence."] }),
        ]),
      ]),
      langPart([
        B("FL.FR.LEXIQUE", "Vocabulaire (3 points)", "Vocabulary (3 marks)", "Les questions portent sur le texte de la partie 1.", "The questions refer to the text in part 1.", [
          mcq({ d: 2, points: 1, fr: "1° Dans le texte, « abrutir » signifie :", en: "1° In the text, « abrutir » means:", c: [{ fr: "rendre stupide, empêcher de réfléchir", en: "make stupid, stop from thinking" }, { fr: "rendre riche", en: "make rich" }, { fr: "faire peur", en: "frighten" }, { fr: "instruire", en: "educate" }], ok: 0,
            sFr: ["« Abrutir » est opposé à « instruire » dans la phrase.", "Il signifie rendre stupide."], sEn: ["« Abrutir » is set against « instruire » (educate) in the sentence.", "It means to make stupid."] }),
          mcq({ d: 1, points: 1, fr: "2° Quel mot appartient à la même famille que « commerce » ?", en: "2° Which word belongs to the same family as « commerce »?", c: ["commerçant", "comment", "commander", "commun"], ok: 0,
            sFr: ["Une famille de mots partage le même radical et le même sens de base.", "Commerçant (celui qui fait du commerce) est de la famille de commerce."], sEn: ["A word family shares the same root and basic meaning.", "Commerçant (trader) is in the family of commerce."] }),
          mcq({ d: 1, points: 1, fr: "3° Le contraire de « rapproché » dans « a rapproché les hommes » est :", en: "3° The opposite of « rapproché » in « a rapproché les hommes » is:", c: ["éloigné", "réuni", "rassemblé", "associé"], ok: 0,
            sFr: ["Rapprocher = rendre plus proche.", "Le contraire est éloigner : éloigné."], sEn: ["Rapprocher = bring closer.", "The opposite is éloigner (move apart): éloigné."] }),
        ]),
        B("FL.FR.PHRASE", "Grammaire (3 points)", "Grammar (3 marks)", "", "", [
          mcq({ d: 2, points: 1.5, fr: "4° Dans « Tout dépend de l'usage que nous en faisons », la proposition « que nous en faisons » est une subordonnée :", en: "4° In « Tout dépend de l'usage que nous en faisons », the clause « que nous en faisons » is a subordinate clause that is:", c: [{ fr: "relative", en: "relative" }, { fr: "complétive", en: "a noun clause" }, { fr: "circonstancielle de but", en: "adverbial of purpose" }, { fr: "indépendante", en: "independent" }], ok: 0,
            sFr: ["« que » est un pronom relatif qui reprend « l'usage » (antécédent).", "C'est une subordonnée relative."], sEn: ["« que » is a relative pronoun referring back to « l'usage » (antecedent).", "It is a relative clause."] }),
          mcq({ d: 2, points: 1.5, fr: "5° La phrase « Les jeunes regardent l'écran » mise à la voix passive donne :", en: "5° The sentence « Les jeunes regardent l'écran » in the passive voice gives:", c: ["L'écran est regardé par les jeunes.", "L'écran a regardé les jeunes.", "Les jeunes sont regardés par l'écran.", "L'écran regarde les jeunes."], ok: 0,
            sFr: ["Le COD (l'écran) devient sujet ; le sujet devient complément d'agent introduit par « par ».", "Le verbe devient être + participe passé au même temps : est regardé."], sEn: ["The object (l'écran) becomes the subject; the subject becomes the agent introduced by « par ».", "The verb becomes être + past participle in the same tense: est regardé."] }),
        ]),
        B("FL.FR.CONJUGAISON", "Conjugaison (2 points)", "Conjugation (2 marks)", "", "", [
          mcq({ d: 1, points: 1, fr: "6° « Elle reçoit les prix » : à quel temps est le verbe « recevoir » ?", en: "6° « Elle reçoit les prix »: what tense is the verb « recevoir » in?", c: [{ fr: "présent de l'indicatif", en: "present indicative" }, { fr: "passé simple", en: "simple past" }, { fr: "imparfait", en: "imperfect" }, { fr: "futur simple", en: "simple future" }], ok: 0,
            sFr: ["Recevoir au présent : je reçois, tu reçois, il/elle reçoit.", "C'est le présent de l'indicatif."], sEn: ["Recevoir in the present: je reçois, tu reçois, il/elle reçoit.", "It is the present indicative."] }),
          mcq({ d: 1, points: 1, fr: "7° Conjugue « faire » au futur simple avec « nous » :", en: "7° Conjugate « faire » in the simple future with « nous »:", c: ["nous ferons", "nous faisons", "nous ferions", "nous fîmes"], ok: 0,
            sFr: ["Le futur de « faire » se forme sur le radical « fer- ».", "nous ferons."], sEn: ["The future of « faire » uses the stem « fer- ».", "nous ferons."] }),
        ]),
        B("FL.FR.ORTHOGRAPHE", "Orthographe (2 points)", "Spelling (2 marks)", "", "", [
          mcq({ d: 2, points: 1, fr: "8° Complète : « Les fausses nouvelles se sont … dans tout le village. »", en: "8° Complete: « Les fausses nouvelles se sont … dans tout le village. »", c: ["répandues", "répandu", "répandus", "répandre"], ok: 0,
            sFr: ["Verbe pronominal « se répandre » : le participe s'accorde ici avec le sujet.", "Sujet féminin pluriel : répandues."], sEn: ["Pronominal verb « se répandre »: here the participle agrees with the subject.", "Feminine plural subject: répandues."] }),
          mcq({ d: 1, points: 1, fr: "9° Complète : « Elle paie … fournisseurs avec son téléphone. »", en: "9° Complete: « Elle paie … fournisseurs avec son téléphone. »", c: ["ses", "ces", "c'est", "s'est"], ok: 0,
            sFr: ["Il s'agit des fournisseurs qui sont à elle (possession).", "On écrit « ses » (on peut dire « les siens »)."], sEn: ["They are her suppliers (possession).", "It is written « ses » (possessive)."] }),
        ]),
      ]),
    ],
  }),
];

const redac = (n: number, sujets: [string, string], analyse: PaperBlock["questions"]): PaperSeed => paper({
  id: `paper-bepc-fr-redaction-${n}`, exam: "BEPC", subject: "FR", kind: "PAPER", durationMin: 120,
  titleFr: `BEPC – Français, rédaction, sujet type n° ${n}`, titleEn: `BEPC – French, essay writing, model paper ${n}`,
  parts: [
    { titleFr: "Partie 1 – Analyse du sujet (4 points)", titleEn: "Part 1 – Analysing the topic (4 marks)", blocks: [
      B("FL.FR.EXPRESSION", "Préparer son texte (4 points)", "Preparing your text (4 marks)", "", "", analyse),
    ] },
    { titleFr: "Partie 2 – Rédaction (16 points)", titleEn: "Part 2 – Writing (16 marks)", blocks: [
      B("FL.FR.EXPRESSION", "Un sujet au choix (16 points)", "One topic of your choice (16 marks)", "", "", [
        essay({ d: 3, fr: `Traite l'un des deux sujets suivants, en 20 à 25 lignes.\nSujet 1 : ${sujets[0]}\nSujet 2 : ${sujets[1]}`, en: `Write on one of the two following topics, in 20 to 25 lines (in French).\nTopic 1: ${sujets[0]}\nTopic 2: ${sujets[1]}`,
          rubric: [
            ["sujet", "Respect du sujet et du type de texte demandé", "Fits the topic and the required text type", 4],
            ["arg", "Qualité des arguments et des exemples", "Quality of arguments and examples", 5],
            ["plan", "Organisation : introduction, paragraphes, connecteurs, conclusion", "Organisation: introduction, paragraphs, connectives, conclusion", 3],
            ["langue", "Correction de la langue (orthographe, syntaxe, vocabulaire)", "Correct language (spelling, syntax, vocabulary)", 4],
          ],
          sFr: ["Introduction : amener le sujet, poser la question, annoncer le plan.", "Développement : deux ou trois paragraphes, chacun avec un argument, une explication et un exemple, reliés par des connecteurs.", "Conclusion : bilan de la réponse et ouverture ; relecture pour l'orthographe."],
          sEn: ["Introduction: lead into the topic, state the question, announce the plan.", "Body: two or three paragraphs, each with an argument, an explanation and an example, linked by connectives.", "Conclusion: sum up the answer and open out; reread for spelling."] }),
      ]),
    ] },
  ],
});

const REDAC: PaperSeed[] = [
  redac(1, [
    "Ton camarade affirme que travailler aux champs avec ses parents pendant les grandes vacances est une perte de temps. Dans un texte argumentatif, tu lui montres l'intérêt de ces travaux.",
    "Une épidémie de grippe touche ton collège. Dans une lettre adressée à un ami d'une autre ville, tu le convaincs de respecter les gestes d'hygiène (lavage des mains, port du masque quand on est malade, aération des salles).",
  ], [
    mcq({ d: 1, points: 1, fr: "1° Le sujet 1 demande d'écrire un texte :", en: "1° Topic 1 asks you to write a text that is:", c: [{ fr: "argumentatif", en: "argumentative" }, { fr: "narratif", en: "narrative" }, { fr: "descriptif", en: "descriptive" }, { fr: "poétique", en: "poetic" }], ok: 0,
      sFr: ["La consigne dit « dans un texte argumentatif, tu lui montres… ».", "Il faut convaincre : texte argumentatif."], sEn: ["The instruction says 'in an argumentative text, show him…'.", "You must convince: argumentative text."] }),
    mcq({ d: 1, points: 1, fr: "2° Dans un texte argumentatif, la thèse est :", en: "2° In an argumentative text, the thesis is:", c: [{ fr: "l'opinion que l'on défend", en: "the opinion being defended" }, { fr: "un exemple", en: "an example" }, { fr: "la conclusion seulement", en: "only the conclusion" }, { fr: "le titre du texte", en: "the title of the text" }], ok: 0,
      sFr: ["Les arguments servent à soutenir une idée principale.", "Cette idée défendue est la thèse."], sEn: ["Arguments support a main idea.", "This defended idea is the thesis."] }),
    mcq({ d: 2, points: 1, fr: "3° Quel connecteur permet d'ajouter un nouvel argument ?", en: "3° Which connective adds a new argument?", c: ["de plus", "pourtant", "donc", "car"], ok: 0,
      sFr: ["« Pourtant » oppose, « donc » conclut, « car » explique.", "« De plus » ajoute un argument."], sEn: ["« Pourtant » contrasts, « donc » concludes, « car » explains.", "« De plus » (moreover) adds an argument."] }),
    mcq({ d: 2, points: 1, fr: "4° Une lettre (sujet 2) commence normalement par :", en: "4° A letter (topic 2) normally begins with:", c: [{ fr: "le lieu et la date, puis une formule d'appel (« Cher ami, »)", en: "the place and date, then a greeting ('Dear friend,')" }, { fr: "la signature", en: "the signature" }, { fr: "la conclusion", en: "the conclusion" }, { fr: "un titre souligné", en: "an underlined title" }], ok: 0,
      sFr: ["En haut à droite : lieu et date (par exemple « Bertoua, le 3 mars »).", "Puis la formule d'appel ; la signature vient à la fin."], sEn: ["Top right: place and date (for example 'Bertoua, 3 March').", "Then the greeting; the signature comes at the end."] }),
  ]),
  redac(2, [
    "Certains parents souhaitent que le téléphone portable soit interdit au collège ; d'autres pensent qu'il peut aider les élèves à apprendre. Dans un texte argumentatif, tu donnes ton point de vue.",
    "Un jeune de ton quartier a quitté l'école en classe de 4ᵉ pour devenir conducteur de moto-taxi. Il pense que l'école ne sert à rien. Rédige le texte que tu lui adresses pour le convaincre de reprendre ses études.",
  ], [
    mcq({ d: 1, points: 1, fr: "1° L'introduction d'un texte argumentatif doit :", en: "1° The introduction of an argumentative text must:", c: [{ fr: "amener le sujet, poser le problème et annoncer le plan", en: "lead into the topic, state the problem and announce the plan" }, { fr: "donner tous les arguments", en: "give all the arguments" }, { fr: "raconter une histoire complète", en: "tell a complete story" }, { fr: "commencer par la conclusion", en: "start with the conclusion" }], ok: 0,
      sFr: ["L'introduction prépare le lecteur.", "Elle amène le sujet, pose la question et annonce le plan."], sEn: ["The introduction prepares the reader.", "It leads into the topic, states the question and announces the plan."] }),
    mcq({ d: 2, points: 1, fr: "2° Pour reconnaître un argument adverse avant de le réfuter, on peut écrire :", en: "2° To acknowledge an opposing argument before refuting it, one can write:", c: ["Certes…, mais…", "D'abord…, ensuite…", "En conclusion…", "Par exemple…"], ok: 0,
      sFr: ["« Certes » concède une idée adverse.", "« Mais » introduit la réfutation : c'est la concession."], sEn: ["« Certes » (admittedly) concedes the opposing idea.", "« Mais » introduces the rebuttal: this is concession."] }),
    tf({ d: 1, points: 1, fr: "3° Un bon argument doit être expliqué et illustré par un exemple.", en: "3° A good argument should be explained and illustrated with an example.", ok: true,
      sFr: ["Un argument seul convainc peu.", "L'explication et l'exemple le rendent solide : l'affirmation est vraie."], sEn: ["An argument on its own convinces little.", "Explanation and example make it strong: the statement is true."] }),
    mcq({ d: 2, points: 1, fr: "4° Dans le sujet 2, le destinataire du texte est :", en: "4° In topic 2, the reader of the text is:", c: [{ fr: "le jeune conducteur de moto-taxi", en: "the young motorbike-taxi driver" }, { fr: "le directeur de l'école", en: "the school principal" }, { fr: "les parents d'élèves", en: "the parents" }, { fr: "le maire", en: "the mayor" }], ok: 0,
      sFr: ["La consigne dit « le texte que tu lui adresses ».", "« Lui » désigne le jeune qui a quitté l'école."], sEn: ["The instruction says 'the text you address to him'.", "'Him' refers to the young man who left school."] }),
  ]),
];

// ─── Anglais (4 sections de 10 points) ─────────────────────────────────────────────────────────────────────────
const sec = (letterFr: string, nameFr: string, nameEn: string, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Section ${letterFr} – ${nameFr} (10 points)`, titleEn: `Section ${letterFr} – ${nameEn} (10 marks)`, blocks });

// Question de grammaire ou de vocabulaire : phrase à compléter, bonne réponse en premier (l'ordre est mélangé à l'affichage).
const gap = (n: number, pts: number, sentence: string, c: string[], whyFr: string, whyEn: string) =>
  mcq({ d: 2, points: pts, fr: `${n}° Choisis la bonne réponse : ${sentence}`, en: `${n}° Choose the correct answer: ${sentence}`, c, ok: 0, sFr: [whyFr, `Réponse : ${c[0]}.`], sEn: [whyEn, `Answer: ${c[0]}.`] });

const compoRubric: Rubric = [
  ["relev", "Pertinence : le sujet est traité", "Relevance: the topic is addressed", 3],
  ["org", "Organisation : paragraphes et liens logiques", "Organisation: paragraphs and logical links", 2],
  ["lang", "Correction de la grammaire et richesse du vocabulaire", "Accurate grammar and range of vocabulary", 3],
  ["orig", "Originalité des idées", "Originality of ideas", 2],
];

const READING_1 = "Every Friday afternoon, the students of a government bilingual college in Bamenda work in the school garden. Each class has a plot where it grows vegetables such as huckleberry, carrots and tomatoes. Mr Fon, the agriculture teacher, says that the garden teaches more than farming: students learn to plan, to share tasks and to be patient. Last year, the Form Four class sold its harvest at the local market and used the money to buy books for the library. However, the garden also has problems. During the dry season, water is scarce and the students must carry buckets from a stream far away. This year, the principal plans to build a tank to collect rainwater so that the garden can stay green all year.";
const READING_2 = "When Mbah was fourteen, she noticed that plastic bottles were blocking the gutters of her street in Douala. Every rainy season, the water could not flow and the street flooded. Instead of complaining, Mbah decided to act. With three friends, she began collecting bottles every Saturday morning. They washed them, cut them and turned them into flower pots, which they sold to neighbours. Soon, a local radio station invited Mbah to talk about her project. Today, about twenty young people work with her, and the street no longer floods as often as before. Mbah says the hardest part was not the work but convincing adults that teenagers could solve a real problem.";

const ANG: PaperSeed[] = [
  paper({
    id: "paper-bepc-ang-1", exam: "BEPC", subject: "ANG", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – Anglais, sujet type n° 1", titleEn: "BEPC – English language, model paper 1",
    parts: [
      sec("A", "Grammaire", "Grammar", [
        B("FL.ANG.TENSES", "Temps verbaux (5 points)", "Verb tenses (5 marks)", "", "", [
          gap(1, 1, "She ___ to school every day.", ["goes", "go", "is go", "going"], "Habitude au présent simple, 3ᵉ personne du singulier : -s.", "Habit in the simple present, third person singular: -s."),
          gap(2, 1, "Look! The children ___ in the rain.", ["are playing", "play", "played", "plays"], "« Look! » indique une action en cours : présent progressif.", "'Look!' shows an action in progress: present continuous."),
          gap(3, 1, "We ___ Kribi last year.", ["visited", "visit", "have visited", "are visiting"], "« Last year » : moment passé terminé, prétérit.", "'Last year': finished past time, simple past."),
          gap(4, 1, "I ___ in Yaoundé since 2020.", ["have lived", "live", "lived", "am living"], "« Since » + point de départ : present perfect.", "'Since' + starting point: present perfect."),
          gap(5, 1, "If it rains tomorrow, we ___ at home.", ["will stay", "stayed", "would stay", "stay"], "Condition réelle (if + présent) : futur avec will.", "First conditional (if + present): future with will."),
        ]),
        B("FL.ANG.STRUCTURES", "Structures (5 points)", "Structures (5 marks)", "", "", [
          gap(6, 1, "The farmers grow cocoa. → Cocoa ___ by the farmers.", ["is grown", "grows", "was grow", "is growing"], "Passif au présent : is/are + participe passé.", "Present passive: is/are + past participle."),
          gap(7, 1, "He said, \"I am tired.\" → He said that he ___ tired.", ["was", "is", "be", "were being"], "Discours indirect après un verbe au passé : am devient was.", "Reported speech after a past verb: am becomes was."),
          gap(8, 1, "You are a student, ___?", ["aren't you", "are you", "don't you", "isn't it"], "Phrase affirmative avec « are » : tag négatif « aren't you ».", "Positive sentence with 'are': negative tag 'aren't you'."),
          gap(9, 1, "She didn't come, ___?", ["did she", "didn't she", "does she", "was she"], "Phrase négative au prétérit : tag affirmatif « did she ».", "Negative sentence in the past: positive tag 'did she'."),
          gap(10, 1, "Someone stole my bag. → My bag ___.", ["was stolen", "is stolen", "stole", "has steal"], "Passif au prétérit : was/were + participe passé (stolen).", "Past passive: was/were + past participle (stolen)."),
        ]),
      ]),
      sec("B", "Vocabulaire", "Vocabulary", [
        B("FL.ANG.VOCABULARY", "Vocabulaire (10 points)", "Vocabulary (10 marks)", "", "", [
          gap(1, 2, "The opposite of \"generous\" is ___.", ["mean", "kind", "rich", "happy"], "Generous = qui donne volontiers ; le contraire est mean (avare).", "Generous = giving freely; the opposite is mean."),
          gap(2, 2, "A doctor who treats sick animals is a ___.", ["vet", "nurse", "dentist", "pilot"], "Le vétérinaire se dit vet (veterinary surgeon).", "An animal doctor is a vet (veterinary surgeon)."),
          gap(3, 2, "The noun formed from \"happy\" is ___.", ["happiness", "happily", "unhappy", "happen"], "Suffixe -ness pour former un nom ; y devient i.", "Suffix -ness forms a noun; y changes to i."),
          gap(4, 2, "Planes take off and land at the ___.", ["airport", "harbour", "station", "garage"], "Les avions utilisent l'aéroport.", "Planes use the airport."),
          gap(5, 2, "A word that means the same as \"begin\" is ___.", ["start", "finish", "stop", "leave"], "Begin et start sont synonymes.", "Begin and start are synonyms."),
        ]),
      ]),
      sec("C", "Compréhension écrite", "Reading comprehension", [
        B("FL.ANG.READING", "Texte : le jardin de l'école (10 points)", "Text: the school garden (10 marks)", "Lis le texte puis réponds aux questions.\n\n" + READING_1, "Read the text and answer the questions.\n\n" + READING_1, [
          mcq({ d: 1, points: 2, fr: "1° Quand les élèves travaillent-ils au jardin ?", en: "1° When do the students work in the garden?", c: ["Every Friday afternoon", "Every Monday morning", "Only during holidays", "Every evening"], ok: 0,
            sFr: ["Première phrase : « Every Friday afternoon ».", "Réponse : le vendredi après-midi."], sEn: ["First sentence: 'Every Friday afternoon'.", "Answer: on Friday afternoons."] }),
          tf({ d: 1, points: 2, fr: "2° La classe de Form Four a utilisé l'argent de la récolte pour acheter des livres.", en: "2° The Form Four class used the money from the harvest to buy books.", ok: true,
            sFr: ["Le texte dit : « used the money to buy books for the library ».", "C'est vrai."], sEn: ["The text says: 'used the money to buy books for the library'.", "It is true."] }),
          mcq({ d: 2, points: 2, fr: "3° Quel est le principal problème du jardin ?", en: "3° What is the main problem of the garden?", c: ["Lack of water in the dry season", "Too many students", "Thieves at night", "Bad seeds"], ok: 0,
            sFr: ["« During the dry season, water is scarce. »", "Le problème est le manque d'eau en saison sèche."], sEn: ["'During the dry season, water is scarce.'", "The problem is the lack of water in the dry season."] }),
          mcq({ d: 2, points: 2, fr: "4° Dans le texte, « scarce » signifie :", en: "4° In the text, 'scarce' means:", c: ["not enough", "very clean", "too much", "free"], ok: 0,
            sFr: ["Les élèves doivent chercher l'eau loin : elle manque.", "Scarce = rare, en quantité insuffisante."], sEn: ["Students must fetch water far away: there is not enough.", "Scarce = in short supply."] }),
          mcq({ d: 1, points: 2, fr: "5° Que prévoit le principal cette année ?", en: "5° What does the principal plan this year?", c: ["To build a rainwater tank", "To close the garden", "To buy a tractor", "To sell the land"], ok: 0,
            sFr: ["Dernière phrase : « build a tank to collect rainwater ».", "Réponse : construire une citerne d'eau de pluie."], sEn: ["Last sentence: 'build a tank to collect rainwater'.", "Answer: build a rainwater tank."] }),
        ]),
      ]),
      sec("D", "Composition", "Composition", [
        B("FL.ANG.COMPOSITION", "Rédaction (10 points)", "Composition (10 marks)", "", "", [
          essay({ d: 3, fr: "Rédige en anglais un essai d'environ 150 mots : « Should students do manual work, such as gardening, at school? » Donne ton opinion avec au moins deux arguments.", en: "Write an essay of about 150 words: 'Should students do manual work, such as gardening, at school?' Give your opinion with at least two arguments.",
            rubric: compoRubric,
            sFr: ["Introduction : présenter la question et annoncer son avis.", "Deux paragraphes d'arguments (apprendre la responsabilité, gagner un peu d'argent pour l'école, garder la forme ; ou au contraire perte de temps d'étude) avec des exemples.", "Conclusion qui reprend l'opinion ; relecture des temps et de l'orthographe."],
            sEn: ["Introduction: present the question and state your view.", "Two paragraphs of arguments (learning responsibility, earning money for the school, keeping fit; or, against, losing study time) with examples.", "Conclusion restating the opinion; check tenses and spelling."] }),
        ]),
      ]),
    ],
  }),
  paper({
    id: "paper-bepc-ang-2", exam: "BEPC", subject: "ANG", kind: "PAPER", durationMin: 120,
    titleFr: "BEPC – Anglais, sujet type n° 2", titleEn: "BEPC – English language, model paper 2",
    parts: [
      sec("A", "Grammaire", "Grammar", [
        B("FL.ANG.TENSES", "Temps verbaux (5 points)", "Verb tenses (5 marks)", "", "", [
          gap(1, 1, "My father usually ___ tea in the morning.", ["drinks", "drink", "is drinking", "drank"], "« Usually » : habitude, présent simple avec -s.", "'Usually': habit, simple present with -s."),
          gap(2, 1, "While I ___ my homework, the lights went out.", ["was doing", "did", "am doing", "have done"], "Action en cours interrompue dans le passé : past continuous.", "Action in progress interrupted in the past: past continuous."),
          gap(3, 1, "When we arrived, the bus ___ already ___.", ["had / left", "has / left", "was / leaving", "did / leave"], "Action antérieure à une autre action passée : past perfect.", "Action before another past action: past perfect."),
          gap(4, 1, "She has just ___ her lunch.", ["eaten", "ate", "eat", "eating"], "Present perfect : have/has + participe passé (eaten).", "Present perfect: have/has + past participle (eaten)."),
          gap(5, 1, "Look at those dark clouds! It ___ rain.", ["is going to", "goes to", "went to", "has to"], "Prévision fondée sur un indice visible : be going to.", "Prediction based on visible evidence: be going to."),
        ]),
        B("FL.ANG.STRUCTURES", "Structures (5 points)", "Structures (5 marks)", "", "", [
          gap(6, 1, "They will build a new road. → A new road ___.", ["will be built", "will build", "is built", "would built"], "Passif au futur : will be + participe passé.", "Future passive: will be + past participle."),
          gap(7, 1, "She asked me, \"Where do you live?\" → She asked me where I ___.", ["lived", "live", "do live", "did live"], "Question indirecte : ordre sujet-verbe, présent devenu prétérit.", "Reported question: subject-verb order, present becomes past."),
          gap(8, 1, "\"Close the door,\" he told me. → He told me ___ the door.", ["to close", "close", "closing", "that close"], "Ordre rapporté : tell somebody + to + infinitif.", "Reported command: tell somebody + to + infinitive."),
          gap(9, 1, "Paul can swim, ___?", ["can't he", "can he", "doesn't he", "isn't he"], "Phrase affirmative avec « can » : tag « can't he ».", "Positive sentence with 'can': tag 'can't he'."),
          gap(10, 1, "Let's go to the market, ___?", ["shall we", "will you", "don't we", "let we"], "Après « Let's », le tag est « shall we ».", "After 'Let's', the tag is 'shall we'."),
        ]),
      ]),
      sec("B", "Vocabulaire", "Vocabulary", [
        B("FL.ANG.VOCABULARY", "Vocabulaire (10 points)", "Vocabulary (10 marks)", "", "", [
          gap(1, 2, "The opposite of \"ancient\" is ___.", ["modern", "old", "historic", "famous"], "Ancient = très ancien ; le contraire est modern.", "Ancient = very old; the opposite is modern."),
          gap(2, 2, "A person who writes books is an ___.", ["author", "editor", "actor", "engineer"], "Celui qui écrit des livres : author.", "Someone who writes books: author."),
          gap(3, 2, "The noun formed from \"decide\" is ___.", ["decision", "decisive", "deciding", "decided"], "decide → decision (suffixe -sion).", "decide → decision (suffix -sion)."),
          gap(4, 2, "We use an ___ to protect ourselves from the rain.", ["umbrella", "oven", "envelope", "engine"], "Le parapluie se dit umbrella.", "An umbrella protects from rain."),
          gap(5, 2, "A word that means the same as \"big\" is ___.", ["large", "tiny", "thin", "short"], "Big et large sont synonymes.", "Big and large are synonyms."),
        ]),
      ]),
      sec("C", "Compréhension écrite", "Reading comprehension", [
        B("FL.ANG.READING", "Texte : le projet de Mbah (10 points)", "Text: Mbah's project (10 marks)", "Lis le texte puis réponds aux questions.\n\n" + READING_2, "Read the text and answer the questions.\n\n" + READING_2, [
          mcq({ d: 1, points: 2, fr: "1° Qu'est-ce qui bouchait les caniveaux de la rue de Mbah ?", en: "1° What was blocking the gutters of Mbah's street?", c: ["Plastic bottles", "Sand", "Leaves", "Old cars"], ok: 0,
            sFr: ["« plastic bottles were blocking the gutters ».", "Réponse : des bouteilles en plastique."], sEn: ["'plastic bottles were blocking the gutters'.", "Answer: plastic bottles."] }),
          tf({ d: 1, points: 2, fr: "2° Mbah a commencé le projet toute seule.", en: "2° Mbah started the project alone.", ok: false,
            sFr: ["Le texte dit : « With three friends, she began collecting bottles ».", "C'est faux."], sEn: ["The text says: 'With three friends, she began collecting bottles'.", "It is false."] }),
          mcq({ d: 2, points: 2, fr: "3° Que fabriquaient les jeunes avec les bouteilles ?", en: "3° What did the young people make with the bottles?", c: ["Flower pots", "Chairs", "Toys", "Water tanks"], ok: 0,
            sFr: ["« turned them into flower pots ».", "Réponse : des pots de fleurs."], sEn: ["'turned them into flower pots'.", "Answer: flower pots."] }),
          mcq({ d: 2, points: 2, fr: "4° Quel a été le résultat du projet pour la rue ?", en: "4° What was the result of the project for the street?", c: ["It floods less often", "It was rebuilt", "It became a market", "It was closed"], ok: 0,
            sFr: ["« the street no longer floods as often as before ».", "La rue est moins souvent inondée."], sEn: ["'the street no longer floods as often as before'.", "The street floods less often."] }),
          mcq({ d: 3, points: 2, fr: "5° Selon Mbah, la partie la plus difficile a été :", en: "5° According to Mbah, the hardest part was:", c: ["convincing adults", "washing the bottles", "talking on the radio", "selling the pots"], ok: 0,
            sFr: ["Dernière phrase : « the hardest part was not the work but convincing adults ».", "Réponse : convaincre les adultes."], sEn: ["Last sentence: 'the hardest part was not the work but convincing adults'.", "Answer: convincing adults."] }),
        ]),
      ]),
      sec("D", "Composition", "Composition", [
        B("FL.ANG.COMPOSITION", "Rédaction (10 points)", "Composition (10 marks)", "", "", [
          essay({ d: 3, fr: "Rédige en anglais une lettre d'environ 150 mots à un correspondant étranger : présente ta ville et un problème d'environnement qu'on y rencontre, puis dis ce que les jeunes peuvent faire pour le résoudre.", en: "Write a letter of about 150 words to a pen friend abroad: present your town and an environmental problem found there, then say what young people can do to solve it.",
            rubric: compoRubric,
            sFr: ["Présentation de lettre : adresse et date, « Dear … », formule finale (« Yours », « Best wishes ») et signature.", "Paragraphe sur la ville, paragraphe sur le problème (déchets, inondations, déforestation), paragraphe sur les solutions des jeunes.", "Phrases simples et correctes, temps variés, vocabulaire de l'environnement."],
            sEn: ["Letter layout: address and date, 'Dear …', closing ('Yours', 'Best wishes') and signature.", "A paragraph on the town, one on the problem (waste, floods, deforestation), one on young people's solutions.", "Simple, correct sentences, varied tenses, environment vocabulary."] }),
        ]),
      ]),
    ],
  }),
];

// ─── Histoire, géographie, ECM : A 9 + B 9 (3 tâches de 3) + présentation 2 ─────────────────────────────────────
const tasks3 = (t: [string, string, string, string, string[], string[]][]) =>
  t.map(([fr, en, , , sFr, sEn]) => essay({ d: 2, fr, en, rubric: grid(1, 1, 1), sFr, sEn }));

const SH = (id: string, subject: string, titleFr: string, titleEn: string, a: PaperBlock[], b: PaperBlock, pres: string): PaperSeed =>
  paper({ id, exam: "BEPC", subject, kind: "PAPER", durationMin: 120, titleFr, titleEn, parts: [partA(9, a), partB(9, [b]), presentation(pres)] });

const HGE: PaperSeed[] = [
  SH("paper-bepc-hist-1", "HIST", "BEPC – Histoire, sujet type n° 1", "BEPC – History, model paper 1", [
    B("FH.HIST.IMPERIALISME", "Exercice 1 – Savoirs : l'impérialisme (2 points)", "Exercise 1 – Knowledge: imperialism (2 marks)", "", "", [
      mcq({ d: 1, points: 1, fr: "1° La conférence de Berlin, qui fixe les règles du partage de l'Afrique, se tient en :", en: "1° The Berlin Conference, which set the rules for the partition of Africa, was held in:", c: ["1884-1885", "1914-1918", "1919", "1945"], ok: 0,
        sFr: ["La conférence s'ouvre en novembre 1884 et se termine en février 1885.", "Réponse : 1884-1885."], sEn: ["The conference opened in November 1884 and ended in February 1885.", "Answer: 1884-1885."] }),
      mcq({ d: 1, points: 1, fr: "2° L'impérialisme est :", en: "2° Imperialism is:", c: [{ fr: "la volonté d'un État d'étendre sa domination sur d'autres territoires", en: "a state's will to extend its rule over other territories" }, { fr: "l'union de plusieurs pays africains", en: "the union of several African countries" }, { fr: "un régime où le roi a tous les pouvoirs", en: "a regime where the king holds all powers" }, { fr: "le commerce entre pays égaux", en: "trade between equal countries" }], ok: 0,
        sFr: ["L'impérialisme est une politique d'expansion et de domination.", "Elle s'exerce sur le plan politique, économique et culturel."], sEn: ["Imperialism is a policy of expansion and domination.", "It works politically, economically and culturally."] }),
    ]),
    B("FH.HIST.CAM_ALLEMAND", "Exercice 2 – Savoirs : le Kamerun allemand (3 points)", "Exercise 2 – Knowledge: German Kamerun (3 marks)", "", "", [
      tf({ d: 1, points: 1, fr: "1° Le traité germano-douala a été signé en juillet 1884.", en: "1° The German-Douala treaty was signed in July 1884.", ok: true,
        sFr: ["Le traité est signé le 12 juillet 1884 entre les chefs douala et les représentants allemands.", "L'affirmation est vraie."], sEn: ["The treaty was signed on 12 July 1884 between the Douala chiefs and German representatives.", "The statement is true."] }),
      mcq({ d: 2, points: 1, fr: "2° Le premier gouverneur allemand du Kamerun est :", en: "2° The first German governor of Kamerun was:", c: ["Julius von Soden", "Jesko von Puttkamer", "Gustav Nachtigal", "Theodor Seitz"], ok: 0,
        sFr: ["Nachtigal a signé les traités en 1884, mais n'a pas été gouverneur.", "Julius von Soden est le premier gouverneur (1885)."], sEn: ["Nachtigal signed the treaties in 1884 but was not governor.", "Julius von Soden was the first governor (1885)."] }),
      mcq({ d: 2, points: 1, fr: "3° Quels résistants ont été exécutés par les Allemands en 1914 ?", en: "3° Which resisters were executed by the Germans in 1914?", c: ["Rudolf Duala Manga Bell et Martin-Paul Samba", "Ruben Um Nyobè et Félix Moumié", "Ahmadou Ahidjo et John Ngu Foncha", "Charles Atangana et Paul Biya"], ok: 0,
        sFr: ["En août 1914, les Allemands exécutent Rudolf Duala Manga Bell à Douala et Martin-Paul Samba à Ebolowa.", "Les autres noms appartiennent à d'autres périodes."], sEn: ["In August 1914, the Germans executed Rudolf Duala Manga Bell in Douala and Martin-Paul Samba in Ebolowa.", "The other names belong to other periods."] }),
    ]),
    B("FH.HIST.GUERRES_MONDIALES", "Exercice 3 – Savoir-faire : chronologie (4 points)", "Exercise 3 – Skills: chronology (4 marks)",
      "Recopie la frise ci-dessous (graduée de 1910 à 1925) et places-y les événements suivants : début de la Première Guerre mondiale ; départ des derniers soldats allemands du Cameroun ; traité de Versailles ; partage du Cameroun en mandats.",
      "Copy the timeline below (from 1910 to 1925) and place on it the following events: start of the First World War; departure of the last German soldiers from Cameroon; Treaty of Versailles; division of Cameroon into mandates.", [
      num({ d: 1, points: 1, fr: "1° En quelle année débute la Première Guerre mondiale ?", en: "1° In what year did the First World War begin?", ans: 1914,
        sFr: ["La guerre éclate en Europe en août 1914.", "Réponse : 1914."], sEn: ["War broke out in Europe in August 1914.", "Answer: 1914."] }),
      num({ d: 2, points: 1, fr: "2° En quelle année les dernières troupes allemandes quittent-elles le Cameroun ?", en: "2° In what year did the last German troops leave Cameroon?", ans: 1916,
        sFr: ["Après la chute de Yaoundé, les Allemands se replient en Guinée espagnole ; Mora capitule.", "C'est en 1916."], sEn: ["After Yaoundé fell, the Germans withdrew to Spanish Guinea; Mora surrendered.", "That was in 1916."] }),
      mcq({ d: 1, points: 1, fr: "3° Le traité de Versailles, qui enlève à l'Allemagne ses colonies, est signé en :", en: "3° The Treaty of Versailles, which took Germany's colonies away, was signed in:", c: ["1919", "1916", "1922", "1939"], ok: 0,
        sFr: ["Le traité de paix avec l'Allemagne est signé le 28 juin 1919.", "Réponse : 1919."], sEn: ["The peace treaty with Germany was signed on 28 June 1919.", "Answer: 1919."] }),
      tf({ d: 2, points: 1, fr: "4° La Société des Nations a confié le Cameroun, sous forme de mandats, à la France et à la Grande-Bretagne.", en: "4° The League of Nations entrusted Cameroon, as mandates, to France and Great Britain.", ok: true,
        sFr: ["Les mandats de la SDN sur le Cameroun sont confirmés en 1922.", "La France reçoit la plus grande partie, la Grande-Bretagne une bande à l'ouest : c'est vrai."], sEn: ["The League of Nations mandates over Cameroon were confirmed in 1922.", "France got the larger part, Britain a strip in the west: true."] }),
    ], { svg: FIG_FRISE, altFr: "Frise chronologique vierge, graduée année par année de 1910 à 1925, avec les années 1910, 1915, 1920 et 1925 écrites.", altEn: "Blank timeline marked year by year from 1910 to 1925, with the years 1910, 1915, 1920 and 1925 written." }),
  ],
  B("FH.HIST.CAM_ALLEMAND", "Situation – Une exposition au collège (9 points)", "Situation – An exhibition at school (9 marks)",
    "Pour la semaine culturelle de ton collège, ta classe prépare une exposition sur « Le Cameroun sous domination allemande (1884-1916) ». Un camarade affirme que la présence allemande n'a apporté que des routes et des chemins de fer. Tu es chargé de rédiger trois panneaux.",
    "For your school's cultural week, your class is preparing an exhibition on 'Cameroon under German rule (1884-1916)'. A classmate claims that the German presence brought only roads and railways. You must write three panels.", tasks3([
    ["Tâche 1 : rédige le panneau 1, qui présente deux formes d'exploitation des populations par les Allemands.", "Task 1: write panel 1, presenting two forms of exploitation of the people by the Germans.", "", "",
      ["Le travail forcé : les populations construisent routes, chemins de fer et travaillent dans les plantations (Victoria, mont Cameroun) souvent sans salaire.", "Les impôts et les expropriations : impôt de capitation, terres confisquées, comme celles des Douala à Douala."],
      ["Forced labour: people built roads and railways and worked on plantations (Victoria, Mount Cameroon), often unpaid.", "Taxes and land seizures: head tax, confiscated land, such as the Douala people's land in Douala."]],
    ["Tâche 2 : rédige le panneau 2, qui explique les résistances des Camerounais à la domination allemande, avec deux exemples.", "Task 2: write panel 2, explaining Cameroonians' resistance to German rule, with two examples.", "", "",
      ["Les résistances armées : les Bulu, les Bassa, les Bafut ou les Lamibé du Nord combattent la pénétration allemande.", "Les résistances politiques : Rudolf Duala Manga Bell conteste l'expropriation des terres et est pendu en 1914."],
      ["Armed resistance: the Bulu, Bassa, Bafut or the northern Lamibe fought German penetration.", "Political resistance: Rudolf Duala Manga Bell opposed the land seizures and was hanged in 1914."]],
    ["Tâche 3 : rédige le panneau 3, qui répond au camarade : nuance son affirmation et dis quelle leçon les jeunes peuvent tirer de cette période.", "Task 3: write panel 3, answering your classmate: qualify his claim and say what lesson young people can draw from this period.", "", "",
      ["Les infrastructures ont existé (chemin de fer Douala-Éséka, ports), mais elles servaient d'abord l'exploitation coloniale et ont coûté des vies.", "Leçon : connaître son histoire, honorer les résistants et défendre la dignité et la souveraineté du pays."],
      ["Infrastructure did exist (Douala-Eseka railway, ports), but it served colonial exploitation first and cost lives.", "Lesson: know your history, honour the resisters and defend the country's dignity and sovereignty."]],
  ])), "FH.HIST.CAM_ALLEMAND"),

  SH("paper-bepc-hist-2", "HIST", "BEPC – Histoire, sujet type n° 2", "BEPC – History, model paper 2", [
    B("PF.HIST.CRISE_1929", "Exercice 1 – Savoirs : crise et totalitarismes (5 points)", "Exercise 1 – Knowledge: crisis and totalitarianism (5 marks)", "", "", [
      mcq({ d: 1, points: 1, fr: "1° Le krach boursier qui déclenche la crise de 1929 a lieu :", en: "1° The stock market crash that started the 1929 crisis took place:", c: ["à Wall Street, à New York", "à Londres", "à Berlin", "à Paris"], ok: 0,
        sFr: ["Le « jeudi noir », 24 octobre 1929, les cours s'effondrent à la Bourse de New York.", "Réponse : Wall Street."], sEn: ["On 'Black Thursday', 24 October 1929, prices collapsed on the New York Stock Exchange.", "Answer: Wall Street."] }),
      mcq({ d: 1, points: 1, fr: "2° Le New Deal est la politique de lutte contre la crise menée par :", en: "2° The New Deal was the anti-crisis policy led by:", c: ["Franklin D. Roosevelt", "Adolf Hitler", "Winston Churchill", "Joseph Staline"], ok: 0,
        sFr: ["Élu président des États-Unis en 1932, Roosevelt lance le New Deal en 1933.", "Réponse : Roosevelt."], sEn: ["Elected US President in 1932, Roosevelt launched the New Deal in 1933.", "Answer: Roosevelt."] }),
      mcq({ d: 2, points: 1, fr: "3° Un régime totalitaire est un régime :", en: "3° A totalitarian regime is one:", c: [{ fr: "où un parti unique contrôle toute la vie de la société", en: "where a single party controls all of society's life" }, { fr: "où plusieurs partis s'affrontent librement", en: "where several parties compete freely" }, { fr: "dirigé par un roi sans pouvoir", en: "led by a powerless king" }, { fr: "où la presse est libre", en: "where the press is free" }], ok: 0,
        sFr: ["Le totalitarisme supprime les libertés et encadre la population (propagande, police politique).", "Un parti unique et un chef contrôlent tout."], sEn: ["Totalitarianism abolishes freedoms and regiments the population (propaganda, political police).", "A single party and a leader control everything."] }),
      num({ d: 2, points: 1, fr: "4° En quelle année Adolf Hitler devient-il chancelier d'Allemagne ?", en: "4° In what year did Adolf Hitler become Chancellor of Germany?", ans: 1933,
        sFr: ["Hitler est nommé chancelier le 30 janvier 1933.", "Réponse : 1933."], sEn: ["Hitler was appointed Chancellor on 30 January 1933.", "Answer: 1933."] }),
      mcq({ d: 1, points: 1, fr: "5° Le fascisme s'installe en Italie sous la direction de :", en: "5° Fascism took power in Italy under the leadership of:", c: ["Benito Mussolini", "Francisco Franco", "Adolf Hitler", "Lénine"], ok: 0,
        sFr: ["Mussolini prend le pouvoir en 1922 après la marche sur Rome.", "Réponse : Mussolini."], sEn: ["Mussolini took power in 1922 after the March on Rome.", "Answer: Mussolini."] }),
    ]),
    B("FH.HIST.DECOLONISATION", "Exercice 2 – Savoir-faire : la décolonisation (4 points)", "Exercise 2 – Skills: decolonisation (4 marks)", "", "", [
      num({ d: 2, points: 1, fr: "1° En quelle année se tient la conférence afro-asiatique de Bandung ?", en: "1° In what year was the Afro-Asian Bandung Conference held?", ans: 1955,
        sFr: ["La conférence de Bandung (Indonésie) réunit des pays d'Asie et d'Afrique en avril 1955.", "Réponse : 1955."], sEn: ["The Bandung Conference (Indonesia) gathered Asian and African countries in April 1955.", "Answer: 1955."] }),
      mcq({ d: 1, points: 1, fr: "2° L'Organisation de l'unité africaine (OUA) est créée en 1963 à :", en: "2° The Organisation of African Unity (OAU) was founded in 1963 in:", c: ["Addis-Abeba", "Accra", "Dakar", "Yaoundé"], ok: 0,
        sFr: ["L'OUA est fondée le 25 mai 1963 dans la capitale éthiopienne.", "Réponse : Addis-Abeba."], sEn: ["The OAU was founded on 25 May 1963 in the Ethiopian capital.", "Answer: Addis Ababa."] }),
      num({ d: 2, points: 1, fr: "3° En quelle année la Gold Coast devient-elle indépendante sous le nom de Ghana ?", en: "3° In what year did the Gold Coast become independent as Ghana?", ans: 1957,
        sFr: ["Sous la direction de Kwame Nkrumah, le Ghana accède à l'indépendance le 6 mars 1957.", "Réponse : 1957."], sEn: ["Led by Kwame Nkrumah, Ghana became independent on 6 March 1957.", "Answer: 1957."] }),
      tf({ d: 1, points: 1, fr: "4° Le Cameroun sous tutelle française devient indépendant le 1er janvier 1960.", en: "4° French-administered Cameroon became independent on 1 January 1960.", ok: true,
        sFr: ["Le 1er janvier 1960, le Cameroun oriental proclame son indépendance.", "L'affirmation est vraie."], sEn: ["On 1 January 1960, East Cameroon proclaimed its independence.", "The statement is true."] }),
    ]),
  ],
  B("FH.HIST.NATIONALISME", "Situation – La causerie du 20 mai (9 points)", "Situation – The 20 May talk (9 marks)",
    "À l'occasion de la fête nationale, le club d'histoire de ton collège organise une causerie sur « Le chemin du Cameroun vers l'indépendance et la réunification ». Ton petit frère demande pourquoi l'on célèbre aussi le 1er octobre dans les régions du Nord-Ouest et du Sud-Ouest. On te demande de préparer trois interventions.",
    "For the national day, your school's history club organises a talk on 'Cameroon's road to independence and reunification'. Your little brother asks why 1 October is also celebrated in the North-West and South-West regions. You are asked to prepare three talks.", tasks3([
    ["Tâche 1 : présente le rôle de l'UPC dans la lutte nationaliste (date de création, deux revendications).", "Task 1: present the role of the UPC in the nationalist struggle (founding date, two demands).", "", "",
      ["L'Union des populations du Cameroun est créée le 10 avril 1948 ; Ruben Um Nyobè en devient le secrétaire général.", "Revendications : l'indépendance du Cameroun et la réunification des deux Cameroun (français et britannique)."],
      ["The Union of the Peoples of Cameroon was founded on 10 April 1948; Ruben Um Nyobè became its secretary general.", "Demands: Cameroon's independence and the reunification of the two Cameroons (French and British)."]],
    ["Tâche 2 : explique à ton petit frère ce qui s'est passé le 1er octobre 1961.", "Task 2: explain to your little brother what happened on 1 October 1961.", "", "",
      ["Après le plébiscite de février 1961, le Southern Cameroons choisit de rejoindre la République du Cameroun.", "Le 1er octobre 1961 naît la République fédérale du Cameroun : c'est la réunification."],
      ["After the February 1961 plebiscite, Southern Cameroons chose to join the Republic of Cameroon.", "On 1 October 1961 the Federal Republic of Cameroon was born: this is reunification."]],
    ["Tâche 3 : dis quelles valeurs les jeunes d'aujourd'hui peuvent retenir des nationalistes, et comment les vivre au quotidien.", "Task 3: say what values young people today can learn from the nationalists, and how to live them daily.", "", "",
      ["Valeurs : courage, patriotisme, sens du sacrifice, attachement à l'unité nationale.", "Au quotidien : respecter les symboles nationaux, refuser le tribalisme, s'engager pour sa communauté."],
      ["Values: courage, patriotism, sense of sacrifice, attachment to national unity.", "Daily life: respect national symbols, reject tribalism, get involved in one's community."]],
  ])), "FH.HIST.NATIONALISME"),

  SH("paper-bepc-geo-1", "GEO", "BEPC – Géographie, sujet type n° 1", "BEPC – Geography, model paper 1", [
    B("FH.GEO.CAM_RELIEF", "Exercice 1 – Savoirs : relief et cours d'eau (5 points)", "Exercise 1 – Knowledge: relief and rivers (5 marks)", "", "", [
      mcq({ d: 1, points: 1, fr: "1° Le plus haut sommet du Cameroun est :", en: "1° The highest peak in Cameroon is:", c: ["le mont Cameroun", "le mont Manengouba", "le mont Oku", "les monts Mandara"], ok: 0,
        sFr: ["Le mont Cameroun, volcan actif près de Buea, dépasse 4 000 m.", "C'est le point culminant du pays."], sEn: ["Mount Cameroon, an active volcano near Buea, rises above 4,000 m.", "It is the country's highest point."] }),
      mcq({ d: 1, points: 1, fr: "2° Le plus long fleuve entièrement camerounais est :", en: "2° The longest river lying entirely in Cameroon is:", c: ["la Sanaga", "le Wouri", "le Ntem", "le Nyong"], ok: 0,
        sFr: ["La Sanaga parcourt environ 900 km de l'Adamaoua à l'océan Atlantique.", "C'est le plus long fleuve du pays."], sEn: ["The Sanaga runs about 900 km from the Adamawa to the Atlantic Ocean.", "It is the country's longest river."] }),
      tf({ d: 1, points: 1, fr: "3° Le Wouri se jette dans l'océan Atlantique par un estuaire, au niveau de Douala.", en: "3° The Wouri flows into the Atlantic Ocean through an estuary at Douala.", ok: true,
        sFr: ["Douala est bâtie sur l'estuaire du Wouri.", "L'affirmation est vraie."], sEn: ["Douala is built on the Wouri estuary.", "The statement is true."] }),
      mcq({ d: 1, points: 1, fr: "4° Le lac Tchad se trouve dans la région :", en: "4° Lake Chad is located in the region of:", c: ["de l'Extrême-Nord", "de l'Est", "du Sud", "du Littoral"], ok: 0,
        sFr: ["Le lac Tchad est à la frontière avec le Tchad, le Nigeria et le Niger.", "Côté camerounais, il est dans l'Extrême-Nord."], sEn: ["Lake Chad lies on the border with Chad, Nigeria and Niger.", "On the Cameroonian side, it is in the Far North."] }),
      mcq({ d: 2, points: 1, fr: "5° On appelle l'Adamaoua le « château d'eau » du Cameroun parce que :", en: "5° The Adamawa is called Cameroon's 'water tower' because:", c: [{ fr: "de nombreux cours d'eau y prennent leur source", en: "many rivers rise there" }, { fr: "il y pleut toute l'année", en: "it rains there all year" }, { fr: "on y trouve la mer", en: "the sea is found there" }, { fr: "il possède de grands barrages", en: "it has large dams" }], ok: 0,
        sFr: ["Le plateau de l'Adamaoua est une région haute au centre du pays.", "La Sanaga, la Bénoué, le Djérem et d'autres y prennent leur source."], sEn: ["The Adamawa plateau is a highland in the centre of the country.", "The Sanaga, Benue, Djerem and others rise there."] }),
    ]),
    B("FH.GEO.POPULATION", "Exercice 2 – Savoir-faire : population (4 points)", "Exercise 2 – Skills: population (4 marks)",
      "Une région imaginaire a une superficie de 10 000 km² et compte 1 200 000 habitants. Son taux de natalité est de 38 ‰ et son taux de mortalité de 9 ‰.",
      "An imaginary region has an area of 10,000 km² and 1,200,000 inhabitants. Its birth rate is 38‰ and its death rate 9‰.", [
      num({ d: 1, points: 1, fr: "1° Calcule la densité de population en hab./km².", en: "1° Calculate the population density in inhabitants/km².", ans: 120,
        sFr: ["Densité = population / superficie.", "1 200 000 / 10 000 = 120 hab./km²."], sEn: ["Density = population / area.", "1,200,000 / 10,000 = 120 inhabitants/km²."] }),
      num({ d: 2, points: 1, fr: "2° Calcule le taux d'accroissement naturel, en % .", en: "2° Calculate the natural growth rate, in %.", ans: 2.9,
        sFr: ["Taux d'accroissement naturel = natalité − mortalité = 38 − 9 = 29 ‰.", "29 ‰ = 2,9 %."], sEn: ["Natural growth rate = birth rate − death rate = 38 − 9 = 29‰.", "29‰ = 2.9%."] }),
      mcq({ d: 1, points: 1, fr: "3° L'exode rural est :", en: "3° Rural exodus is:", c: [{ fr: "le départ massif des habitants des campagnes vers les villes", en: "the mass movement of country people to towns" }, { fr: "le retour des citadins au village", en: "townspeople returning to the village" }, { fr: "l'émigration vers l'Europe", en: "emigration to Europe" }, { fr: "la croissance des villages", en: "the growth of villages" }], ok: 0,
        sFr: ["Les jeunes surtout quittent les campagnes pour chercher emploi et services en ville.", "C'est l'exode rural."], sEn: ["Mostly young people leave the countryside for jobs and services in town.", "That is rural exodus."] }),
      tf({ d: 2, points: 1, fr: "4° Une population où les moins de 15 ans sont très nombreux est une population jeune.", en: "4° A population where under-15s are very numerous is a young population.", ok: true,
        sFr: ["La pyramide des âges a alors une base large.", "C'est le cas du Cameroun : l'affirmation est vraie."], sEn: ["The age pyramid then has a wide base.", "This is the case of Cameroon: the statement is true."] }),
    ]),
  ],
  B("FH.GEO.CAM_ECONOMIE", "Situation – Kribi, entre port et tourisme (9 points)", "Situation – Kribi, between port and tourism (9 marks)",
    "Ton oncle, pêcheur à Kribi, hésite : doit-il continuer la pêche artisanale, ouvrir un petit restaurant pour les touristes qui visitent les chutes de la Lobé, ou chercher un emploi au port en eau profonde ? Il te demande conseil.",
    "Your uncle, a fisherman in Kribi, is hesitating: should he go on with small-scale fishing, open a small restaurant for tourists visiting the Lobé falls, or look for a job at the deep-sea port? He asks for your advice.", tasks3([
    ["Tâche 1 : présente deux atouts touristiques de la région de Kribi.", "Task 1: present two tourist assets of the Kribi area.", "", "",
      ["Les plages de sable fin au bord de l'océan Atlantique.", "Les chutes de la Lobé, qui tombent directement dans la mer, et la cuisine de poissons et fruits de mer."],
      ["Fine sandy beaches on the Atlantic Ocean.", "The Lobé falls, which drop straight into the sea, and the fish and seafood cuisine."]],
    ["Tâche 2 : explique ce que le port en eau profonde apporte à l'économie de la région et du pays.", "Task 2: explain what the deep-sea port brings to the economy of the area and the country.", "", "",
      ["Il accueille de grands navires et facilite les importations et les exportations (bois, minerais, conteneurs).", "Il crée des emplois et attire des industries et des services ; il soulage le port de Douala."],
      ["It takes large ships and eases imports and exports (timber, ores, containers).", "It creates jobs and attracts industries and services; it relieves the port of Douala."]],
    ["Tâche 3 : conseille ton oncle en justifiant ton choix.", "Task 3: advise your uncle and justify your choice.", "", "",
      ["Un choix clair est fait (par exemple ouvrir un restaurant de poissons, qui valorise son savoir de pêcheur).", "Justification : clientèle touristique et ouvriers du port, revenus réguliers ; conditions : hygiène, qualité, prix adaptés."],
      ["A clear choice is made (for example a fish restaurant, using his fishing know-how).", "Justification: tourist customers and port workers, regular income; conditions: hygiene, quality, fair prices."]],
  ])), "FH.GEO.CAM_ECONOMIE"),

  SH("paper-bepc-geo-2", "GEO", "BEPC – Géographie, sujet type n° 2", "BEPC – Geography, model paper 2", [
    B("FH.GEO.CAM_CLIMAT", "Exercice 1 – Savoirs : climats et végétation (5 points)", "Exercise 1 – Knowledge: climates and vegetation (5 marks)", "", "", [
      mcq({ d: 1, points: 1, fr: "1° Le climat équatorial du Sud du Cameroun compte :", en: "1° The equatorial climate of southern Cameroon has:", c: ["quatre saisons (deux sèches, deux pluvieuses)", "deux saisons", "une seule saison sèche toute l'année", "six saisons"], ok: 0,
        sFr: ["Au sud, alternent une grande saison sèche, une petite saison des pluies, une petite saison sèche et une grande saison des pluies.", "Soit quatre saisons."], sEn: ["In the south, a long dry season, a short rainy season, a short dry season and a long rainy season alternate.", "That is four seasons."] }),
      mcq({ d: 1, points: 1, fr: "2° Dans l'Extrême-Nord, la végétation dominante est :", en: "2° In the Far North, the main vegetation is:", c: ["la steppe", "la forêt dense", "la mangrove", "la forêt de montagne"], ok: 0,
        sFr: ["Le climat y est chaud et sec, avec une courte saison des pluies.", "La végétation est la steppe (herbes courtes et épineux)."], sEn: ["The climate there is hot and dry, with a short rainy season.", "The vegetation is steppe (short grass and thorny bushes)."] }),
      mcq({ d: 1, points: 1, fr: "3° La mangrove se rencontre :", en: "3° Mangrove is found:", c: ["sur le littoral, dans les estuaires", "sur le plateau de l'Adamaoua", "autour du lac Tchad", "dans les monts Mandara"], ok: 0,
        sFr: ["La mangrove pousse dans l'eau saumâtre des côtes basses.", "On la trouve sur le littoral, par exemple autour de Douala."], sEn: ["Mangrove grows in the brackish water of low coasts.", "It is found on the coast, for example around Douala."] }),
      tf({ d: 2, points: 1, fr: "4° Debundscha, au pied du mont Cameroun, est l'un des endroits les plus pluvieux du monde.", en: "4° Debundscha, at the foot of Mount Cameroon, is one of the rainiest places in the world.", ok: true,
        sFr: ["Les vents humides de la mer butent sur le mont Cameroun et provoquent des pluies énormes.", "Debundscha reçoit environ 10 m de pluie par an : c'est vrai."], sEn: ["Moist sea winds hit Mount Cameroon and cause huge rainfall.", "Debundscha receives about 10 m of rain a year: true."] }),
      mcq({ d: 2, points: 1, fr: "5° Sur le plateau de l'Adamaoua, la végétation dominante est :", en: "5° On the Adamawa plateau, the main vegetation is:", c: ["la savane", "la forêt dense", "la mangrove", "le désert"], ok: 0,
        sFr: ["Le climat tropical d'altitude a une longue saison sèche.", "Il favorise la savane, propice à l'élevage."], sEn: ["The highland tropical climate has a long dry season.", "It favours savanna, good for cattle rearing."] }),
    ]),
    B("FH.GEO.CEMAC", "Exercice 2 – Savoir-faire : la CEMAC (4 points)", "Exercise 2 – Skills: CEMAC (4 marks)", "", "", [
      num({ d: 1, points: 1, fr: "1° Combien d'États membres compte la CEMAC ?", en: "1° How many member states does CEMAC have?", ans: 6,
        sFr: ["Cameroun, Centrafrique, Congo, Gabon, Guinée équatoriale et Tchad.", "Soit 6 États."], sEn: ["Cameroon, Central African Republic, Congo, Gabon, Equatorial Guinea and Chad.", "That is 6 states."] }),
      mcq({ d: 2, points: 1, fr: "2° Le siège de la Commission de la CEMAC est à :", en: "2° The headquarters of the CEMAC Commission is in:", c: ["Bangui", "Yaoundé", "Libreville", "N'Djamena"], ok: 0,
        sFr: ["La Commission de la CEMAC siège à Bangui (Centrafrique).", "Réponse : Bangui."], sEn: ["The CEMAC Commission sits in Bangui (Central African Republic).", "Answer: Bangui."] }),
      tf({ d: 2, points: 1, fr: "3° Le siège de la BEAC, la banque centrale commune, est à Yaoundé.", en: "3° The headquarters of the BEAC, the common central bank, is in Yaoundé.", ok: true,
        sFr: ["La Banque des États de l'Afrique centrale a son siège à Yaoundé.", "C'est vrai."], sEn: ["The Bank of Central African States has its headquarters in Yaoundé.", "True."] }),
      mcq({ d: 1, points: 1, fr: "4° La monnaie commune des pays de la CEMAC est :", en: "4° The common currency of CEMAC countries is:", c: ["le franc CFA", "le naira", "l'euro", "le dollar"], ok: 0,
        sFr: ["La BEAC émet le franc CFA d'Afrique centrale (XAF).", "Réponse : le franc CFA."], sEn: ["The BEAC issues the Central African CFA franc (XAF).", "Answer: the CFA franc."] }),
    ]),
  ],
  B("FH.GEO.MONDIALISATION", "Situation – Le téléphone de Nadia (9 points)", "Situation – Nadia's phone (9 marks)",
    "Nadia, élève à Ngaoundéré, vient d'acheter un téléphone fabriqué en Asie, vendu par un commerçant qui l'a fait venir par le port de Douala. Elle remarque au marché que des oignons de son village sont vendus jusqu'au Gabon. Elle se demande si la mondialisation profite au Cameroun.",
    "Nadia, a student in Ngaoundéré, has just bought a phone made in Asia, sold by a trader who brought it in through the port of Douala. At the market she notices that onions from her village are sold as far as Gabon. She wonders whether globalisation benefits Cameroon.", tasks3([
    ["Tâche 1 : explique à Nadia ce qu'est la mondialisation, à partir de l'exemple de son téléphone.", "Task 1: explain to Nadia what globalisation is, using the example of her phone.", "", "",
      ["La mondialisation est l'intégration des économies du monde par la multiplication des échanges de biens, de capitaux, d'informations et de personnes.", "Le téléphone est conçu, fabriqué, transporté et vendu dans plusieurs pays : il circule à l'échelle mondiale."],
      ["Globalisation is the integration of the world's economies through growing exchanges of goods, capital, information and people.", "The phone is designed, made, shipped and sold in several countries: it moves on a world scale."]],
    ["Tâche 2 : présente deux avantages et deux inconvénients de la mondialisation pour le Cameroun.", "Task 2: present two advantages and two drawbacks of globalisation for Cameroon.", "", "",
      ["Avantages : accès à des produits moins chers (téléphones), débouchés pour les exportations (cacao, café, oignons vers la sous-région).", "Inconvénients : concurrence qui fragilise les industries locales, dépendance aux importations et aux prix mondiaux."],
      ["Advantages: access to cheaper goods (phones), markets for exports (cocoa, coffee, onions to the sub-region).", "Drawbacks: competition weakening local industries, dependence on imports and world prices."]],
    ["Tâche 3 : propose deux actions que des jeunes comme Nadia peuvent mener pour que le Cameroun profite davantage de la mondialisation.", "Task 3: suggest two actions young people like Nadia can take so that Cameroon benefits more from globalisation.", "", "",
      ["Consommer et promouvoir les produits locaux ; se former au numérique pour vendre en ligne.", "Créer des petites entreprises de transformation (jus, farine d'oignon séché) pour exporter des produits à plus forte valeur."],
      ["Buy and promote local products; train in digital skills to sell online.", "Create small processing businesses (juice, dried onion powder) to export higher-value goods."]],
  ])), "FH.GEO.MONDIALISATION"),

  SH("paper-bepc-ecm-1", "ECM", "BEPC – Éducation à la citoyenneté et à la morale, sujet type n° 1", "BEPC – Citizenship and moral education, model paper 1", [
    B("FH.ECM.INSTITUTIONS", "Exercice 1 – Savoirs : les institutions (5 points)", "Exercise 1 – Knowledge: the institutions (5 marks)", "", "", [
      num({ d: 1, points: 1, fr: "1° Pour combien d'années le président de la République du Cameroun est-il élu ?", en: "1° For how many years is the President of the Republic of Cameroon elected?", ans: 7,
        sFr: ["La Constitution prévoit un mandat présidentiel de 7 ans.", "Réponse : 7."], sEn: ["The Constitution provides for a 7-year presidential term.", "Answer: 7."] }),
      mcq({ d: 1, points: 1, fr: "2° Le Parlement camerounais est composé :", en: "2° Cameroon's Parliament is made up of:", c: ["de l'Assemblée nationale et du Sénat", "du Gouvernement et de l'Assemblée nationale", "du Sénat seul", "des conseils régionaux"], ok: 0,
        sFr: ["Le pouvoir législatif est exercé par deux chambres.", "Ce sont l'Assemblée nationale et le Sénat."], sEn: ["Legislative power is exercised by two chambers.", "They are the National Assembly and the Senate."] }),
      num({ d: 1, points: 1, fr: "3° Combien de régions compte le Cameroun ?", en: "3° How many regions does Cameroon have?", ans: 10,
        sFr: ["Adamaoua, Centre, Est, Extrême-Nord, Littoral, Nord, Nord-Ouest, Ouest, Sud, Sud-Ouest.", "Soit 10 régions."], sEn: ["Adamawa, Centre, East, Far North, Littoral, North, North-West, West, South, South-West.", "That is 10 regions."] }),
      mcq({ d: 2, points: 1, fr: "4° Le Conseil constitutionnel a notamment pour rôle :", en: "4° One role of the Constitutional Council is:", c: [{ fr: "de veiller à la conformité des lois à la Constitution et de proclamer les résultats de l'élection présidentielle", en: "to check that laws comply with the Constitution and proclaim presidential election results" }, { fr: "de voter le budget", en: "to vote the budget" }, { fr: "de juger les vols", en: "to try thefts" }, { fr: "de nommer les ministres", en: "to appoint ministers" }], ok: 0,
        sFr: ["Le Conseil constitutionnel est juge de la constitutionnalité des lois.", "Il proclame aussi les résultats de l'élection présidentielle."], sEn: ["The Constitutional Council rules on whether laws are constitutional.", "It also proclaims the presidential election results."] }),
      mcq({ d: 2, points: 1, fr: "5° Le pouvoir de juger appartient :", en: "5° The power to judge belongs to:", c: ["au pouvoir judiciaire (les tribunaux)", "au Parlement", "au Gouvernement", "aux partis politiques"], ok: 0,
        sFr: ["La séparation des pouvoirs distingue l'exécutif, le législatif et le judiciaire.", "Juger revient aux cours et tribunaux."], sEn: ["Separation of powers distinguishes the executive, the legislature and the judiciary.", "Judging belongs to the courts."] }),
    ]),
    B("FH.ECM.ELECTIONS", "Exercice 2 – Savoir-faire : répartir des sièges (4 points)", "Exercise 2 – Skills: allocating seats (4 marks)",
      "Dans une commune, 5 sièges de conseillers sont à pourvoir à la proportionnelle. Il y a 10 000 suffrages exprimés : liste A 5 400 voix, liste B 2 800 voix, liste C 1 800 voix. Les sièges restants sont attribués au plus fort reste.",
      "In a council, 5 seats are to be filled by proportional representation. There are 10,000 valid votes: list A 5,400 votes, list B 2,800, list C 1,800. Remaining seats go to the largest remainders.", [
      num({ d: 1, points: 1, fr: "1° Calcule le quotient électoral (nombre de voix pour un siège).", en: "1° Calculate the electoral quotient (votes per seat).", ans: 2000,
        sFr: ["Quotient = suffrages exprimés / nombre de sièges.", "10 000 / 5 = 2 000 voix."], sEn: ["Quotient = valid votes / number of seats.", "10,000 / 5 = 2,000 votes."] }),
      num({ d: 2, points: 1, fr: "2° Avec un quotient de 2 000, combien de sièges la liste A obtient-elle à la première répartition ?", en: "2° With a quotient of 2,000, how many seats does list A get in the first allocation?", ans: 2,
        sFr: ["5 400 / 2 000 = 2,7.", "On garde la partie entière : 2 sièges (reste 1 400 voix)."], sEn: ["5,400 / 2,000 = 2.7.", "Keep the whole part: 2 seats (remainder 1,400 votes)."] }),
      num({ d: 3, points: 1, fr: "3° On admet qu'à la première répartition A a 2 sièges (reste 1 400), B 1 siège (reste 800) et C 0 siège (reste 1 800). Combien de sièges A a-t-elle au total après le plus fort reste ?", en: "3° Assume that in the first allocation A has 2 seats (remainder 1,400), B 1 seat (remainder 800) and C 0 seats (remainder 1,800). How many seats does A have in total after the largest remainders?", ans: 3,
        sFr: ["Il reste 5 − 3 = 2 sièges, donnés aux plus forts restes : C (1 800) puis A (1 400).", "A obtient 2 + 1 = 3 sièges."], sEn: ["5 − 3 = 2 seats remain, given to the largest remainders: C (1,800) then A (1,400).", "A gets 2 + 1 = 3 seats."] }),
      tf({ d: 2, points: 1, fr: "4° Avec ce mode de scrutin, la liste C, qui n'a pas atteint le quotient, peut quand même avoir un siège.", en: "4° With this voting system, list C, which did not reach the quotient, can still win a seat.", ok: true,
        sFr: ["Le plus fort reste profite aux listes dont le reste est élevé.", "C obtient un siège grâce à son reste de 1 800 : c'est vrai."], sEn: ["The largest-remainder rule helps lists with high remainders.", "C wins a seat thanks to its remainder of 1,800: true."] }),
    ]),
  ],
  B("FH.ECM.ELECTIONS", "Situation – Les jeunes et le vote (9 points)", "Situation – Young people and voting (9 marks)",
    "Ton cousin vient d'avoir 21 ans. Il refuse de s'inscrire sur les listes électorales : « Voter ne sert à rien, ce sont toujours les mêmes », dit-il. Des élections municipales approchent dans votre commune.",
    "Your cousin has just turned 21. He refuses to register on the electoral roll: 'Voting is useless, it's always the same people,' he says. Municipal elections are coming up in your council.", tasks3([
    ["Tâche 1 : explique à ton cousin comment s'inscrire sur les listes électorales et quel organisme organise les élections.", "Task 1: explain to your cousin how to register on the electoral roll and which body organises elections.", "", "",
      ["Au Cameroun, on peut s'inscrire à partir de 20 ans, avec sa carte nationale d'identité, auprès d'une antenne d'ELECAM.", "ELECAM (Elections Cameroon) organise et supervise les élections."],
      ["In Cameroon, one can register from age 20, with one's national ID card, at an ELECAM office.", "ELECAM (Elections Cameroon) organises and supervises elections."]],
    ["Tâche 2 : présente deux raisons qui montrent que voter est important.", "Task 2: give two reasons showing that voting is important.", "", "",
      ["Le vote permet de choisir ses représentants (maire, conseillers, députés) et de sanctionner ceux qui n'ont pas tenu leurs promesses.", "C'est un droit acquis par des luttes et un devoir civique : s'abstenir, c'est laisser les autres décider."],
      ["Voting lets you choose your representatives (mayor, councillors, MPs) and punish those who broke their promises.", "It is a right won through struggles and a civic duty: abstaining lets others decide."]],
    ["Tâche 3 : rédige un court message invitant les jeunes de ton quartier à voter dans le calme le jour du scrutin.", "Task 3: write a short message inviting the young people of your neighbourhood to vote peacefully on election day.", "", "",
      ["Le message interpelle les jeunes, rappelle l'enjeu de l'élection municipale (routes, marchés, eau).", "Il appelle à voter librement, à respecter le secret du vote, à refuser la violence et l'achat de conscience."],
      ["The message addresses young people and recalls what is at stake in the municipal election (roads, markets, water).", "It calls for free voting, respect for the secret ballot, and rejection of violence and vote-buying."]],
  ])), "FH.ECM.ELECTIONS"),

  SH("paper-bepc-ecm-2", "ECM", "BEPC – Éducation à la citoyenneté et à la morale, sujet type n° 2", "BEPC – Citizenship and moral education, model paper 2", [
    B("FH.ECM.DROITS", "Exercice 1 – Savoirs : droits et devoirs (5 points)", "Exercise 1 – Knowledge: rights and duties (5 marks)", "", "", [
      num({ d: 1, points: 1, fr: "1° En quelle année l'ONU adopte-t-elle la Déclaration universelle des droits de l'homme ?", en: "1° In what year did the UN adopt the Universal Declaration of Human Rights?", ans: 1948,
        sFr: ["La DUDH est adoptée à Paris le 10 décembre 1948.", "Réponse : 1948."], sEn: ["The UDHR was adopted in Paris on 10 December 1948.", "Answer: 1948."] }),
      mcq({ d: 1, points: 1, fr: "2° Parmi les propositions suivantes, laquelle est un devoir du citoyen ?", en: "2° Which of the following is a citizen's duty?", c: [{ fr: "payer ses impôts", en: "paying taxes" }, { fr: "aller à l'école", en: "going to school" }, { fr: "être soigné", en: "receiving health care" }, { fr: "s'exprimer librement", en: "speaking freely" }], ok: 0,
        sFr: ["Un devoir est une obligation envers la société ; un droit est une liberté ou un avantage garanti.", "Payer ses impôts est un devoir ; les autres sont des droits."], sEn: ["A duty is an obligation to society; a right is a guaranteed freedom or benefit.", "Paying taxes is a duty; the others are rights."] }),
      num({ d: 2, points: 1, fr: "3° En quelle année l'ONU adopte-t-elle la Convention relative aux droits de l'enfant ?", en: "3° In what year did the UN adopt the Convention on the Rights of the Child?", ans: 1989,
        sFr: ["La Convention est adoptée le 20 novembre 1989.", "Réponse : 1989."], sEn: ["The Convention was adopted on 20 November 1989.", "Answer: 1989."] }),
      tf({ d: 1, points: 1, fr: "4° Faire travailler un enfant de 10 ans toute la journée au lieu de l'envoyer à l'école viole ses droits.", en: "4° Making a 10-year-old work all day instead of sending him to school violates his rights.", ok: true,
        sFr: ["L'enfant a droit à l'éducation et à la protection contre l'exploitation.", "C'est vrai : c'est du travail des enfants."], sEn: ["A child has the right to education and to protection from exploitation.", "True: this is child labour."] }),
      mcq({ d: 2, points: 1, fr: "5° Le principe d'égalité signifie que :", en: "5° The principle of equality means that:", c: [{ fr: "tous les citoyens ont les mêmes droits devant la loi", en: "all citizens have the same rights before the law" }, { fr: "tous gagnent le même salaire", en: "everyone earns the same wage" }, { fr: "seuls les adultes ont des droits", en: "only adults have rights" }, { fr: "les riches ont plus de droits", en: "the rich have more rights" }], ok: 0,
        sFr: ["L'égalité est juridique : la loi est la même pour tous.", "Elle interdit les discriminations (sexe, ethnie, religion)."], sEn: ["Equality is legal: the law is the same for all.", "It forbids discrimination (sex, ethnicity, religion)."] }),
    ]),
    B("FH.ECM.DECENTRALISATION", "Exercice 2 – Savoir-faire : la décentralisation (4 points)", "Exercise 2 – Skills: decentralisation (4 marks)",
      "Une commune dispose d'un budget annuel de 200 millions de FCFA. Le conseil municipal décide d'en consacrer 30 % aux investissements (routes, points d'eau, salles de classe).",
      "A council has an annual budget of 200 million FCFA. The municipal council decides to spend 30% of it on investment (roads, water points, classrooms).", [
      mcq({ d: 1, points: 1, fr: "1° La décentralisation consiste à :", en: "1° Decentralisation consists in:", c: [{ fr: "transférer des compétences et des moyens de l'État à des collectivités territoriales", en: "transferring powers and resources from the state to local authorities" }, { fr: "concentrer tous les pouvoirs à Yaoundé", en: "concentrating all power in Yaoundé" }, { fr: "supprimer les communes", en: "abolishing councils" }, { fr: "nommer tous les maires par décret", en: "appointing all mayors by decree" }], ok: 0,
        sFr: ["L'État confie des compétences (écoles, santé de base, voirie) aux régions et communes.", "Elles s'administrent librement par des conseils élus."], sEn: ["The state hands powers (schools, basic health, roads) to regions and councils.", "They govern themselves through elected councils."] }),
      mcq({ d: 1, points: 1, fr: "2° Les collectivités territoriales décentralisées au Cameroun sont :", en: "2° Cameroon's decentralised local authorities are:", c: ["les régions et les communes", "les ministères", "les tribunaux", "les chefferies traditionnelles"], ok: 0,
        sFr: ["La Constitution de 1996 crée deux types de collectivités territoriales.", "Ce sont les régions et les communes."], sEn: ["The 1996 Constitution creates two kinds of local authorities.", "They are regions and councils."] }),
      num({ d: 1, points: 1, fr: "3° Calcule, en millions de FCFA, la somme consacrée aux investissements.", en: "3° Calculate, in millions of FCFA, the amount spent on investment.", ans: 60,
        sFr: ["30 % de 200 millions = 0,30 × 200.", "= 60 millions de FCFA."], sEn: ["30% of 200 million = 0.30 × 200.", "= 60 million FCFA."] }),
      tf({ d: 2, points: 1, fr: "4° Le maire est élu par les conseillers municipaux.", en: "4° The mayor is elected by the municipal councillors.", ok: true,
        sFr: ["Les citoyens élisent les conseillers municipaux.", "Les conseillers élisent ensuite le maire en leur sein : c'est vrai."], sEn: ["Citizens elect the municipal councillors.", "The councillors then elect the mayor from among themselves: true."] }),
    ]),
  ],
  B("FH.ECM.ENVIRONNEMENT", "Situation – Les sachets du quartier (9 points)", "Situation – The neighbourhood's plastic bags (9 marks)",
    "Dans ton quartier, à Bertoua, les sachets plastiques et les bouteilles s'entassent dans les caniveaux. Lors des pluies, l'eau déborde dans les maisons et les moustiques se multiplient. Le chef de quartier réunit les jeunes pour trouver des solutions.",
    "In your neighbourhood in Bertoua, plastic bags and bottles pile up in the gutters. When it rains, water floods into houses and mosquitoes multiply. The neighbourhood head gathers the young people to find solutions.", tasks3([
    ["Tâche 1 : présente trois conséquences de cette mauvaise gestion des déchets.", "Task 1: present three consequences of this poor waste management.", "", "",
      ["Inondations des maisons et des routes quand les caniveaux sont bouchés.", "Maladies : paludisme (moustiques), choléra et diarrhées ; pollution des sols et de l'eau par le plastique, qui ne se dégrade pas."],
      ["Flooding of houses and roads when gutters are blocked.", "Diseases: malaria (mosquitoes), cholera and diarrhoea; pollution of soil and water by plastic, which does not break down."]],
    ["Tâche 2 : propose trois actions concrètes que les jeunes peuvent mener avec le chef de quartier et la commune.", "Task 2: suggest three practical actions young people can take with the neighbourhood head and the council.", "", "",
      ["Organiser des journées d'investissement humain pour curer les caniveaux.", "Installer des poubelles avec la commune et trier les déchets ; récupérer les bouteilles pour les réutiliser ou les vendre au recyclage."],
      ["Organise community work days to clean the gutters.", "Install bins with the council and sort waste; collect bottles to reuse them or sell them for recycling."]],
    ["Tâche 3 : montre en quoi protéger l'environnement est un acte de citoyenneté.", "Task 3: show how protecting the environment is an act of citizenship.", "", "",
      ["L'environnement est un bien commun : le protéger, c'est respecter les autres et les générations futures.", "Le citoyen a des devoirs (respecter les règles d'hygiène et de salubrité) et participe à la vie de sa commune."],
      ["The environment is a common good: protecting it means respecting others and future generations.", "Citizens have duties (respecting hygiene and sanitation rules) and take part in the life of their council."]],
  ])), "FH.ECM.ENVIRONNEMENT"),
];

// ─── Informatique : architecture et information 8, citoyenneté numérique 5, algorithmique 7 ───────────────────
const infoParts = (p1: PaperBlock[], p2: PaperBlock, p3: PaperBlock): PaperPart[] => [
  { titleFr: "Partie I – Architecture et représentation de l'information (8 points)", titleEn: "Part I – Architecture and data representation (8 marks)", blocks: p1 },
  { titleFr: "Partie II – Citoyenneté numérique (5 points)", titleEn: "Part II – Digital citizenship (5 marks)", blocks: [p2] },
  { titleFr: "Partie III – Algorithmique et développement logiciel (7 points)", titleEn: "Part III – Algorithms and software development (7 marks)", blocks: [p3] },
];

const ALGO_1 = "Algorithme Produit\nVariables a, b, i, s : entiers\nDébut\n  a ← 4\n  b ← 7\n  s ← 0\n  Pour i allant de 1 à b faire\n    s ← s + a\n  FinPour\n  Écrire(s)\nFin";
const ALGO_2 = "Algorithme Puissances\nVariables n, k : entiers\nDébut\n  n ← 1\n  k ← 0\n  TantQue n < 50 faire\n    n ← n × 2\n    k ← k + 1\n  FinTantQue\n  Écrire(n, k)\nFin";

const INFO: PaperSeed[] = [
  paper({
    id: "paper-bepc-info-1", exam: "BEPC", subject: "INFO", kind: "PAPER", durationMin: 90,
    titleFr: "BEPC – Informatique, sujet type n° 1", titleEn: "BEPC – Computer science, model paper 1",
    parts: infoParts([
      B("FS.INFO.ARCHI", "Exercice 1 – Architecture de l'ordinateur (4 points)", "Exercise 1 – Computer architecture (4 marks)", "", "", [
        mcq({ d: 2, points: 1, fr: "1° Dans l'architecture de Von Neumann, les programmes sont :", en: "1° In the Von Neumann architecture, programs are:", c: [{ fr: "stockés dans la mémoire, avec les données", en: "stored in memory, together with the data" }, { fr: "gravés dans le clavier", en: "engraved in the keyboard" }, { fr: "stockés uniquement sur papier", en: "stored only on paper" }, { fr: "exécutés par l'écran", en: "run by the screen" }], ok: 0,
          sFr: ["Von Neumann : unité centrale (unité de commande + UAL), mémoire, entrées-sorties.", "Programme et données sont rangés dans la même mémoire."], sEn: ["Von Neumann: central unit (control unit + ALU), memory, input-output.", "Program and data are kept in the same memory."] }),
        tf({ d: 1, points: 1, fr: "2° La mémoire vive (RAM) perd son contenu quand on éteint l'ordinateur.", en: "2° Random access memory (RAM) loses its contents when the computer is switched off.", ok: true,
          sFr: ["La RAM est une mémoire volatile.", "L'affirmation est vraie."], sEn: ["RAM is volatile memory.", "The statement is true."] }),
        mcq({ d: 1, points: 1, fr: "3° Lequel de ces périphériques est un périphérique d'entrée ?", en: "3° Which of these devices is an input device?", c: [{ fr: "le clavier", en: "the keyboard" }, { fr: "l'imprimante", en: "the printer" }, { fr: "l'écran", en: "the screen" }, { fr: "le haut-parleur", en: "the loudspeaker" }], ok: 0,
          sFr: ["Un périphérique d'entrée envoie des informations à l'ordinateur.", "Le clavier ; les autres sont des périphériques de sortie."], sEn: ["An input device sends information to the computer.", "The keyboard; the others are output devices."] }),
        mcq({ d: 2, points: 1, fr: "4° Laquelle de ces actions relève de la maintenance préventive ?", en: "4° Which of these actions is preventive maintenance?", c: [{ fr: "dépoussiérer l'unité centrale et mettre à jour l'antivirus", en: "dusting the system unit and updating the antivirus" }, { fr: "remplacer un disque dur tombé en panne", en: "replacing a failed hard disk" }, { fr: "réparer un écran cassé", en: "repairing a broken screen" }, { fr: "réinstaller le système après un virus", en: "reinstalling the system after a virus" }], ok: 0,
          sFr: ["La maintenance préventive agit avant la panne ; la corrective après.", "Dépoussiérer et mettre à jour l'antivirus préviennent les pannes."], sEn: ["Preventive maintenance acts before a fault; corrective maintenance after.", "Dusting and updating the antivirus prevent faults."] }),
      ]),
      B("FS.INFO.CODAGE", "Exercice 2 – Représentation de l'information (4 points)", "Exercise 2 – Data representation (4 marks)", "", "", [
        num({ d: 2, points: 1, fr: "1° Écris le nombre décimal 13 en binaire (chiffres 0 et 1 seulement).", en: "1° Write the decimal number 13 in binary (digits 0 and 1 only).", ans: 1101,
          sFr: ["13 = 8 + 4 + 1 = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰.", "13 s'écrit 1101 en binaire."], sEn: ["13 = 8 + 4 + 1 = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰.", "13 is 1101 in binary."] }),
        num({ d: 1, points: 1, fr: "2° Convertis le nombre binaire 1011 en décimal.", en: "2° Convert the binary number 1011 to decimal.", ans: 11,
          sFr: ["1011 = 1 × 8 + 0 × 4 + 1 × 2 + 1 × 1.", "= 11."], sEn: ["1011 = 1 × 8 + 0 × 4 + 1 × 2 + 1 × 1.", "= 11."] }),
        num({ d: 2, points: 1, fr: "3° Convertis le nombre hexadécimal 2F en décimal.", en: "3° Convert the hexadecimal number 2F to decimal.", ans: 47,
          sFr: ["En hexadécimal, F vaut 15.", "2F = 2 × 16 + 15 = 47."], sEn: ["In hexadecimal, F is 15.", "2F = 2 × 16 + 15 = 47."] }),
        num({ d: 1, points: 1, fr: "4° Le code ASCII de la lettre « A » est 65. Quel est celui de la lettre « C » ?", en: "4° The ASCII code of the letter 'A' is 65. What is the code of the letter 'C'?", ans: 67,
          sFr: ["Les majuscules ont des codes ASCII consécutifs : A = 65, B = 66.", "C = 67."], sEn: ["Capital letters have consecutive ASCII codes: A = 65, B = 66.", "C = 67."] }),
      ]),
    ],
    B("FS.INFO.CITOYEN", "Exercice 3 – Une fausse nouvelle (5 points)", "Exercise 3 – A piece of fake news (5 marks)",
      "Un soir, Aïcha reçoit sur un groupe WhatsApp le message suivant : « URGENT ! Le BEPC est annulé cette année, partagez à tous vos contacts ! » Le message ne cite aucune source. Plusieurs camarades l'ont déjà transféré.",
      "One evening, Aïcha receives the following message on a WhatsApp group: 'URGENT! The BEPC is cancelled this year, share with all your contacts!' The message cites no source. Several classmates have already forwarded it.", [
      mcq({ d: 1, points: 1, fr: "1° Ce message présente les caractéristiques :", en: "1° This message has the features of:", c: [{ fr: "d'une fausse nouvelle (infox)", en: "fake news" }, { fr: "d'un communiqué officiel", en: "an official press release" }, { fr: "d'un courriel professionnel", en: "a business email" }, { fr: "d'une publicité légale", en: "a legal advertisement" }], ok: 0,
        sFr: ["Ton alarmiste, absence de source, appel à partager massivement.", "Ce sont les signes d'une fausse nouvelle."], sEn: ["Alarmist tone, no source, call to share widely.", "These are signs of fake news."] }),
      tf({ d: 1, points: 1, fr: "2° Partager une fausse nouvelle sans la vérifier n'engage aucune responsabilité.", en: "2° Sharing fake news without checking it carries no responsibility.", ok: false,
        sFr: ["Celui qui relaie une fausse information participe à sa diffusion.", "La loi camerounaise sur la cybersécurité et la cybercriminalité punit la propagation de fausses nouvelles : c'est faux."], sEn: ["Whoever passes on false information takes part in spreading it.", "Cameroon's cybersecurity and cybercrime law punishes spreading false news: false."] }),
      mcq({ d: 1, points: 1, fr: "3° Le bon réflexe d'Aïcha est :", en: "3° Aïcha's right reaction is:", c: [{ fr: "vérifier l'information auprès d'une source officielle (ministère, établissement) avant toute action", en: "check the information with an official source (ministry, school) before doing anything" }, { fr: "le transférer à tous ses contacts", en: "forward it to all her contacts" }, { fr: "arrêter de réviser", en: "stop revising" }, { fr: "ajouter des détails pour le rendre crédible", en: "add details to make it believable" }], ok: 0,
        sFr: ["Une information importante se vérifie à la source.", "Seul un communiqué officiel peut annoncer une telle décision."], sEn: ["Important information is checked at the source.", "Only an official statement can announce such a decision."] }),
      essay({ d: 2, fr: "4° Explique deux conséquences possibles de ce message s'il était cru, et rédige la réponse qu'Aïcha peut poster sur le groupe.", en: "4° Explain two possible consequences of this message if it were believed, and write the reply Aïcha could post on the group.",
        rubric: [["csq", "Deux conséquences pertinentes", "Two relevant consequences", 1], ["rep", "Réponse responsable et respectueuse", "Responsible and respectful reply", 1]],
        sFr: ["Conséquences : des élèves arrêtent de réviser et échouent ; panique des parents, perte de confiance dans l'information.", "Réponse : « Ce message n'a aucune source officielle ; vérifions sur les canaux du ministère avant de partager et continuons à réviser. »"],
        sEn: ["Consequences: students stop revising and fail; parents panic, loss of trust in information.", "Reply: 'This message has no official source; let's check the ministry's channels before sharing and keep revising.'"] }),
    ]),
    B("FS.INFO.PROG", "Exercice 4 – Lecture d'un algorithme (7 points)", "Exercise 4 – Reading an algorithm (7 marks)",
      "On considère l'algorithme suivant :\n\n" + ALGO_1 + "\n\nSon organigramme est donné par la figure ci-dessous.", "Consider the following algorithm (in French pseudo-code; « Pour … faire » is a for loop):\n\n" + ALGO_1 + "\n\nIts flowchart is given in the figure below.", [
      num({ d: 2, points: 2, fr: "1° Quelle valeur l'algorithme affiche-t-il ?", en: "1° What value does the algorithm display?", ans: 28,
        sFr: ["La boucle s'exécute 7 fois et ajoute 4 à chaque tour.", "s = 7 × 4 = 28."], sEn: ["The loop runs 7 times and adds 4 each time.", "s = 7 × 4 = 28."] }),
      mcq({ d: 2, points: 1, fr: "2° Quel est le rôle de cet algorithme ?", en: "2° What does this algorithm do?", c: [{ fr: "calculer le produit a × b par additions successives", en: "compute the product a × b by repeated addition" }, { fr: "calculer a + b", en: "compute a + b" }, { fr: "calculer a puissance b", en: "compute a to the power b" }, { fr: "compter jusqu'à a", en: "count up to a" }], ok: 0,
        sFr: ["On ajoute b fois le nombre a.", "s = a × b : c'est un produit par additions successives."], sEn: ["The number a is added b times.", "s = a × b: a product by repeated addition."] }),
      num({ d: 2, points: 1, fr: "3° Quelle valeur serait affichée si l'on remplaçait a ← 4 par a ← 5 et b ← 7 par b ← 3 ?", en: "3° What value would be displayed if a ← 4 were replaced by a ← 5 and b ← 7 by b ← 3?", ans: 15,
        sFr: ["La boucle s'exécute 3 fois en ajoutant 5.", "s = 15."], sEn: ["The loop runs 3 times, adding 5.", "s = 15."] }),
      mcq({ d: 1, points: 1, fr: "4° Dans le cycle de vie d'un logiciel, la première étape est :", en: "4° In the software life cycle, the first stage is:", c: [{ fr: "l'analyse des besoins", en: "requirements analysis" }, { fr: "la maintenance", en: "maintenance" }, { fr: "les tests", en: "testing" }, { fr: "la distribution", en: "distribution" }], ok: 0,
        sFr: ["On commence par comprendre ce que l'utilisateur attend.", "Viennent ensuite la conception, le codage, les tests, puis la maintenance."], sEn: ["One starts by understanding what the user needs.", "Then come design, coding, testing and maintenance."] }),
      essay({ d: 3, fr: "5° Écris un algorithme qui lit trois notes et affiche leur moyenne.", en: "5° Write an algorithm that reads three marks and displays their average.",
        rubric: [["struct", "Structure correcte (variables, Début, Fin, lecture, affichage)", "Correct structure (variables, Begin, End, input, output)", 1], ["calc", "Calcul juste de la moyenne", "Correct average calculation", 1]],
        sFr: ["Variables n1, n2, n3, m : réels ; Début ; Lire(n1, n2, n3).", "m ← (n1 + n2 + n3) / 3 ; Écrire(m) ; Fin."], sEn: ["Variables n1, n2, n3, m: reals; Begin; Read(n1, n2, n3).", "m ← (n1 + n2 + n3) / 3; Write(m); End."] }),
    ], { svg: FIG_ALGO_1, altFr: "Organigramme : Début ; a ← 4, b ← 7, s ← 0, i ← 1 ; test « i ≤ b ? » ; si oui, s ← s + a et i ← i + 1, puis retour au test ; si non, Écrire(s) ; Fin.", altEn: "Flowchart: Start; a ← 4, b ← 7, s ← 0, i ← 1; test 'i ≤ b?'; if yes, s ← s + a and i ← i + 1, then back to the test; if no, Write(s); End." })),
  }),
  paper({
    id: "paper-bepc-info-2", exam: "BEPC", subject: "INFO", kind: "PAPER", durationMin: 90,
    titleFr: "BEPC – Informatique, sujet type n° 2", titleEn: "BEPC – Computer science, model paper 2",
    parts: infoParts([
      B("FS.INFO.ARCHI", "Exercice 1 – Matériel et mémoire (4 points)", "Exercise 1 – Hardware and memory (4 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Combien de bits contient un octet ?", en: "1° How many bits are there in a byte?", ans: 8,
          sFr: ["Un octet est un groupe de bits.", "1 octet = 8 bits."], sEn: ["A byte is a group of bits.", "1 byte = 8 bits."] }),
        num({ d: 2, points: 1, fr: "2° Un fichier occupe 3 Ko. Combien d'octets cela représente-t-il (1 Ko = 1 024 octets) ?", en: "2° A file takes up 3 KB. How many bytes is that (1 KB = 1,024 bytes)?", ans: 3072,
          sFr: ["3 × 1 024.", "= 3 072 octets."], sEn: ["3 × 1,024.", "= 3,072 bytes."] }),
        mcq({ d: 1, points: 1, fr: "3° Le microprocesseur a pour rôle :", en: "3° The role of the microprocessor is to:", c: [{ fr: "exécuter les instructions des programmes", en: "execute program instructions" }, { fr: "afficher les images", en: "display images" }, { fr: "stocker durablement les fichiers", en: "store files permanently" }, { fr: "fournir le courant", en: "supply power" }], ok: 0,
          sFr: ["Le processeur contient l'unité de commande et l'unité arithmétique et logique.", "Il exécute les instructions."], sEn: ["The processor contains the control unit and the arithmetic and logic unit.", "It executes instructions."] }),
        mcq({ d: 1, points: 1, fr: "4° Lequel de ces éléments est une mémoire de masse ?", en: "4° Which of these is a mass storage device?", c: [{ fr: "le disque dur", en: "the hard disk" }, { fr: "la RAM", en: "RAM" }, { fr: "le registre du processeur", en: "a processor register" }, { fr: "la souris", en: "the mouse" }], ok: 0,
          sFr: ["Une mémoire de masse conserve de grandes quantités de données sans alimentation.", "Le disque dur en est une."], sEn: ["Mass storage keeps large amounts of data without power.", "The hard disk is one."] }),
      ]),
      B("FS.INFO.CODAGE", "Exercice 2 – Conversions (4 points)", "Exercise 2 – Conversions (4 marks)", "", "", [
        num({ d: 2, points: 1, fr: "1° Convertis le nombre binaire 100110 en décimal.", en: "1° Convert the binary number 100110 to decimal.", ans: 38,
          sFr: ["100110 = 32 + 4 + 2.", "= 38."], sEn: ["100110 = 32 + 4 + 2.", "= 38."] }),
        num({ d: 2, points: 1, fr: "2° Écris le nombre décimal 25 en binaire.", en: "2° Write the decimal number 25 in binary.", ans: 11001,
          sFr: ["25 = 16 + 8 + 1.", "25 s'écrit 11001 en binaire."], sEn: ["25 = 16 + 8 + 1.", "25 is 11001 in binary."] }),
        num({ d: 2, points: 1, fr: "3° Convertis le nombre hexadécimal A3 en décimal.", en: "3° Convert the hexadecimal number A3 to decimal.", ans: 163,
          sFr: ["A vaut 10.", "A3 = 10 × 16 + 3 = 163."], sEn: ["A is 10.", "A3 = 10 × 16 + 3 = 163."] }),
        num({ d: 2, points: 1, fr: "4° Le code ASCII standard utilise 7 bits. Combien de caractères différents peut-il coder ?", en: "4° Standard ASCII uses 7 bits. How many different characters can it encode?", ans: 128,
          sFr: ["Avec n bits, on code 2ⁿ valeurs.", "2⁷ = 128 caractères."], sEn: ["With n bits, 2ⁿ values can be encoded.", "2⁷ = 128 characters."] }),
      ]),
    ],
    B("FS.INFO.CITOYEN", "Exercice 3 – Sécurité des comptes (5 points)", "Exercise 3 – Account security (5 marks)",
      "Paul, élève de 3ᵉ, utilise le mot de passe « paul2011 » pour tous ses comptes. Il l'a donné à son meilleur ami. Un jour, des messages insultants sont publiés depuis son compte sur un réseau social, visant une camarade de classe.",
      "Paul, a Form 3ᵉ student, uses the password 'paul2011' for all his accounts. He gave it to his best friend. One day, insulting messages are posted from his social media account, targeting a classmate.", [
      mcq({ d: 1, points: 1, fr: "1° Lequel de ces mots de passe est le plus sûr ?", en: "1° Which of these passwords is the safest?", c: ["T4m!r-9qL#vz", "paul2011", "123456", "motdepasse"], ok: 0,
        sFr: ["Un mot de passe sûr est long et mélange majuscules, minuscules, chiffres et symboles.", "Il ne contient ni nom ni date de naissance."], sEn: ["A safe password is long and mixes capitals, lower case, digits and symbols.", "It contains no name or birth date."] }),
      tf({ d: 1, points: 1, fr: "2° Donner son mot de passe à un ami proche ne présente aucun risque.", en: "2° Giving your password to a close friend carries no risk.", ok: false,
        sFr: ["Le mot de passe est personnel : celui qui le connaît peut agir en ton nom.", "C'est faux."], sEn: ["A password is personal: whoever knows it can act in your name.", "False."] }),
      mcq({ d: 1, points: 1, fr: "3° Publier de façon répétée des messages humiliants contre une personne sur Internet s'appelle :", en: "3° Repeatedly posting humiliating messages about someone online is called:", c: [{ fr: "le cyberharcèlement", en: "cyberbullying" }, { fr: "le téléchargement", en: "downloading" }, { fr: "le partage de connexion", en: "tethering" }, { fr: "la sauvegarde", en: "backup" }], ok: 0,
        sFr: ["Le harcèlement en ligne est une violence répétée via les outils numériques.", "C'est le cyberharcèlement, puni par la loi."], sEn: ["Online harassment is repeated violence through digital tools.", "It is cyberbullying, punishable by law."] }),
      essay({ d: 2, fr: "4° Indique à Paul ce qu'il doit faire immédiatement pour protéger son compte et pour aider la camarade visée.", en: "4° Tell Paul what he must do at once to protect his account and to help the targeted classmate.",
        rubric: [["proteg", "Mesures de protection du compte", "Account protection measures", 1], ["aide", "Aide à la victime et signalement", "Help for the victim and reporting", 1]],
        sFr: ["Changer tous ses mots de passe (un différent par compte), activer la double authentification, se déconnecter des autres appareils.", "Supprimer les messages, présenter ses excuses, signaler les faits à la plateforme et à un adulte (parents, surveillant général)."],
        sEn: ["Change all his passwords (a different one per account), turn on two-factor authentication, log out of other devices.", "Delete the messages, apologise, report the facts to the platform and to an adult (parents, discipline master)."] }),
    ]),
    B("FS.INFO.PROG", "Exercice 4 – Boucle « Tant que » (7 points)", "Exercise 4 – 'While' loop (7 marks)",
      "On considère l'algorithme suivant :\n\n" + ALGO_2 + "\n\nSon organigramme est donné par la figure ci-dessous.", "Consider the following algorithm (in French pseudo-code; « TantQue … faire » is a while loop):\n\n" + ALGO_2 + "\n\nIts flowchart is given in the figure below.", [
      num({ d: 2, points: 2, fr: "1° Quelle valeur de n l'algorithme affiche-t-il ?", en: "1° What value of n does the algorithm display?", ans: 64,
        sFr: ["n prend les valeurs 1, 2, 4, 8, 16, 32, 64.", "La boucle s'arrête quand n = 64 (64 n'est pas inférieur à 50)."], sEn: ["n takes the values 1, 2, 4, 8, 16, 32, 64.", "The loop stops when n = 64 (64 is not less than 50)."] }),
      num({ d: 2, points: 1, fr: "2° Quelle valeur de k est affichée (nombre de tours de boucle) ?", en: "2° What value of k is displayed (number of loop turns)?", ans: 6,
        sFr: ["On double 6 fois pour passer de 1 à 64.", "k = 6."], sEn: ["It doubles 6 times to go from 1 to 64.", "k = 6."] }),
      mcq({ d: 1, points: 1, fr: "3° Quelle structure permet d'exécuter des instructions seulement si une condition est vraie ?", en: "3° Which structure runs instructions only if a condition is true?", c: [{ fr: "Si … Alors … Sinon … FinSi", en: "If … Then … Else … EndIf" }, { fr: "Pour … FinPour", en: "For … EndFor" }, { fr: "Lire", en: "Read" }, { fr: "Écrire", en: "Write" }], ok: 0,
        sFr: ["Les boucles répètent ; Lire et Écrire font des entrées-sorties.", "La structure conditionnelle est Si … Alors … Sinon."], sEn: ["Loops repeat; Read and Write handle input-output.", "The conditional structure is If … Then … Else."] }),
      num({ d: 2, points: 1, fr: "4° On remplace la condition par « n < 100 ». Quelle valeur de n est alors affichée ?", en: "4° The condition is replaced by 'n < 100'. What value of n is then displayed?", ans: 128,
        sFr: ["n continue à doubler tant qu'il est inférieur à 100 : 64 < 100 donne 128.", "128 n'est pas inférieur à 100 : affichage 128."], sEn: ["n keeps doubling while less than 100: 64 < 100 gives 128.", "128 is not less than 100: it displays 128."] }),
      essay({ d: 3, fr: "5° Un commerçant accorde une remise de 10 % si le montant d'un achat dépasse 10 000 FCFA. Écris un algorithme qui lit le prix unitaire et la quantité, puis affiche le montant à payer.", en: "5° A trader gives a 10% discount if a purchase exceeds 10,000 FCFA. Write an algorithm that reads the unit price and the quantity, then displays the amount to pay.",
        rubric: [["struct", "Lecture, calcul du montant et affichage", "Input, amount calculation and output", 1], ["cond", "Condition et remise correctes", "Correct condition and discount", 1]],
        sFr: ["Lire(p, q) ; m ← p × q.", "Si m > 10 000 Alors m ← m × 0,9 FinSi ; Écrire(m)."], sEn: ["Read(p, q); m ← p × q.", "If m > 10,000 Then m ← m × 0.9 EndIf; Write(m)."] }),
    ], { svg: FIG_ALGO_2, altFr: "Organigramme : Début ; n ← 1, k ← 0 ; test « n < 50 ? » ; si oui, n ← n × 2 et k ← k + 1, puis retour au test ; si non, Écrire(n, k) ; Fin.", altEn: "Flowchart: Start; n ← 1, k ← 0; test 'n < 50?'; if yes, n ← n × 2 and k ← k + 1, then back to the test; if no, Write(n, k); End." })),
  }),
];

export const PAPERS_BEPC: PaperSeed[] = [...MATH, ...PCT, ...SVT, ...FR, ...REDAC, ...ANG, ...HGE, ...INFO];
