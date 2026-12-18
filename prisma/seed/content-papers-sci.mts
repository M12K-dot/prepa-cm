// Sujets type examen (kind PAPER), séries scientifiques : BAC C (toutes matières écrites), BAC E et BAC TI (maths).
// Puis BAC D (maths, SVT, physique, chimie). Suite (Probatoire C et D) dans content-papers-sci-2.mts. Contenus originaux,
// barème et durée officiels (docs/sources/examens.md et scan/officiel.md).
import { paper, type PaperSeed } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";

// Grille des tâches de compétence : pertinence, maîtrise des concepts, cohérence et présentation.
const crit = (a: number, b: number, c: number): [string, string, string, number][] => [
  ["pertinence", "Pertinence : la réponse traite la tâche demandée", "Relevance: the answer addresses the task", a],
  ["concepts", "Maîtrise des concepts et exactitude des calculs", "Command of concepts and accurate calculations", b],
  ["coherence", "Cohérence et présentation", "Coherence and presentation", c],
];

// ─── Figures SVG des sujets ─────────────────────────────────────────────────────────────────────────────────────
// Aides partagées avec content-papers-sci-2, -gce et -gce-2. Traits #0f172a, éléments mis en avant #047857, police
// sans-serif ; les coordonnées sont calculées à partir des données de l'énoncé (repères en unités réelles).
export type Fig = { svg: string; altFr: string; altEn: string };
export const INK = "#0f172a";
export const HI = "#047857";
export const PALE = "#d1fae5";
export const DASH = ` stroke-dasharray="6 4"`;
const r1 = (v: number) => Math.round(v * 10) / 10;
export const fig = (w: number, h: number, body: string, altFr: string, altEn: string): Fig => ({
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`,
  altFr,
  altEn,
});
export const ln = (x1: number, y1: number, x2: number, y2: number, c = INK, a = "", sw = 1.5) =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${sw}"${a}/>`;
export const pth = (d: string, c = INK, a = "", sw = 1.5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}"${a}/>`;
export const box = (x: number, y: number, w: number, h: number, fill = "#fff") =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
export const tx = (x: number, y: number, s: string, anchor = "start", a = "") =>
  `<text x="${r1(x)}" y="${r1(y)}"${a.includes("fill=") ? "" : ` fill="${INK}"`} text-anchor="${anchor}"${a}>${s}</text>`;
export const pt = (x: number, y: number, label = "", dx = 7, dy = -7) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="3.5" fill="${HI}"/>` + (label ? tx(x + dx, y + dy, label) : "");
export const arrow = (x1: number, y1: number, x2: number, y2: number, c = INK, a = "") => {
  const t = Math.atan2(y2 - y1, x2 - x1);
  const p = (k: number) => `${r1(x2 - 9 * Math.cos(t + k))},${r1(y2 - 9 * Math.sin(t + k))}`;
  return ln(x1, y1, x2, y2, c, a) + `<polygon points="${r1(x2)},${r1(y2)} ${p(0.38)} ${p(-0.38)}" fill="${c}"/>`;
};
// Arc de cercle (centre, rayon, angles en degrés comptés dans le sens trigonométrique, à l'écran).
export const arc = (cx: number, cy: number, r: number, a1: number, a2: number, c = INK) => {
  const P = (a: number) => `${r1(cx + r * Math.cos((a * Math.PI) / 180))},${r1(cy - r * Math.sin((a * Math.PI) / 180))}`;
  return pth(`M${P(a1)} A${r},${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 0 : 1} ${P(a2)}`, c);
};

type AxesOpt = { xmin: number; xmax: number; ymin: number; ymax: number; ux: number; uy?: number; dx?: number; dy?: number; grid?: boolean; xl?: string; yl?: string; origin?: boolean };
// Repère gradué : X(x) et Y(y) convertissent les unités en pixels ; dx, dy = pas des graduations (0 : aucune).
export function axes(o: AxesOpt) {
  const pad = 30, uy = o.uy ?? o.ux, dx = o.dx ?? 1, dy = o.dy ?? 1;
  const w = Math.round(2 * pad + (o.xmax - o.xmin) * o.ux), h = Math.round(2 * pad + (o.ymax - o.ymin) * uy);
  const X = (x: number) => pad + (x - o.xmin) * o.ux;
  const Y = (y: number) => h - pad - (y - o.ymin) * uy;
  const x0 = X(Math.min(Math.max(0, o.xmin), o.xmax)), y0 = Y(Math.min(Math.max(0, o.ymin), o.ymax));
  const steps = (a: number, b: number, s: number) => {
    const out: number[] = [];
    if (s > 0) for (let v = Math.ceil(a / s - 1e-9) * s; v <= b + 1e-9; v += s) out.push(+v.toFixed(6));
    return out;
  };
  const lab = (v: number) => String(v).replace("-", "−");
  const grid = (x1: number, y1: number, x2: number, y2: number) => (o.grid ? ln(x1, y1, x2, y2, "#cbd5e1", "", 1) : "");
  let s = "";
  for (const x of steps(o.xmin, o.xmax, dx)) {
    s += grid(X(x), Y(o.ymin), X(x), Y(o.ymax));
    if (Math.abs(x) > 1e-9) s += ln(X(x), y0 - 3, X(x), y0 + 3) + tx(X(x), y0 + 16, lab(x), "middle");
  }
  for (const y of steps(o.ymin, o.ymax, dy)) {
    s += grid(X(o.xmin), Y(y), X(o.xmax), Y(y));
    if (Math.abs(y) > 1e-9) s += ln(x0 - 3, Y(y), x0 + 3, Y(y)) + tx(x0 - 6, Y(y) + 4, lab(y), "end");
  }
  s += arrow(X(o.xmin), y0, X(o.xmax) + 16, y0) + arrow(x0, Y(o.ymin), x0, Y(o.ymax) - 16);
  if (o.xl) s += tx(X(o.xmax) + 16, y0 - 8, o.xl, "end");
  if (o.yl) s += tx(x0 + 8, Y(o.ymax) - 6, o.yl);
  if (o.origin !== false && o.xmin <= 0 && o.ymin <= 0) s += tx(x0 - 6, y0 + 16, "O", "end");
  const plot = (f: (x: number) => number, a: number, b: number, c = HI, attr = "") =>
    pth(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return `${i ? "L" : "M"}${r1(X(x))},${r1(Y(f(x)))}`; }).join(" "), c, attr, 2);
  return { w, h, X, Y, s, plot };
}

// Montage de dosage : burette graduée sur support, bécher sur agitateur magnétique.
export const dosage = (top: string, bottom: string, altFr: string, altEn: string): Fig =>
  fig(360, 290,
    box(30, 272, 170, 8) + ln(50, 272, 50, 20) + ln(50, 70, 116, 70) +
    box(116, 20, 14, 150) + `<rect x="117" y="40" width="12" height="129" fill="${PALE}"/>` +
    [55, 70, 85, 100, 115, 130, 145, 160].map((y) => ln(116, y, 122, y, INK, "", 1)).join("") +
    pth("M116,170 L130,170 L125,192 L121,192 Z") + ln(110, 178, 136, 178, INK, "", 3) +
    box(70, 252, 110, 18) + `<rect x="83" y="222" width="84" height="27" fill="${PALE}"/>` + pth("M82,200 L82,250 L168,250 L168,200") +
    `<rect x="112" y="243" width="26" height="4" fill="${INK}"/>` +
    ln(136, 96, 150, 96) + tx(154, 100, top) + ln(168, 232, 184, 232) + tx(188, 236, bottom),
    altFr, altEn);

// Cylindre (citerne, boîte) : rayon de 84 px pour une hauteur de 120 px, soit r/h = 0,7.
export const cylinder = (rl: string, hl: string, altFr: string, altEn: string): Fig => {
  const cx = 130, top = 50, rx = 84, ry = 24, h = 120;
  return fig(300, 230,
    `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="${PALE}" stroke="${INK}" stroke-width="1.5"/>` +
    ln(cx - rx, top, cx - rx, top + h) + ln(cx + rx, top, cx + rx, top + h) +
    pth(`M${cx - rx},${top + h} A${rx},${ry} 0 0 0 ${cx + rx},${top + h}`) +
    pth(`M${cx - rx},${top + h} A${rx},${ry} 0 0 1 ${cx + rx},${top + h}`, INK, DASH) +
    ln(cx, top, cx + rx, top, HI, "", 2) + pt(cx, top) + tx(cx + rx / 2, top - 6, rl, "middle") +
    arrow(cx + rx + 22, top + h / 2, cx + rx + 22, top) + arrow(cx + rx + 22, top + h / 2, cx + rx + 22, top + h) +
    tx(cx + rx + 30, top + h / 2 + 4, hl),
    altFr, altEn);
};

// Circuit : générateur, résistance en série, puis deux résistances en parallèle (option : résistance interne).
export const seriesParallel = (src: string, rs: string, ra: string, rb: string, rint: string, altFr: string, altEn: string): Fig =>
  fig(420, 200,
    ln(60, 60, 60, 105) + ln(60, 115, 60, 175) + ln(46, 105, 74, 105) + ln(52, 115, 68, 115, INK, "", 3.5) + tx(40, 114, src, "end") +
    (rint ? box(52, 135, 16, 28) + tx(76, 153, rint) : "") +
    ln(60, 60, 110, 60) + box(110, 52, 50, 16) + tx(135, 45, rs, "middle") + ln(160, 60, 210, 60) +
    ln(210, 30, 210, 90) + ln(350, 30, 350, 90) +
    ln(210, 30, 255, 30) + box(255, 22, 50, 16) + ln(305, 30, 350, 30) + tx(280, 15, ra, "middle") +
    ln(210, 90, 255, 90) + box(255, 82, 50, 16) + ln(305, 90, 350, 90) + tx(280, 114, rb, "middle") +
    pt(210, 60) + pt(350, 60) + ln(350, 60, 390, 60) + ln(390, 60, 390, 175) + ln(390, 175, 60, 175),
    altFr, altEn);

const A_C1 = axes({ xmin: -1, xmax: 4, ymin: -3, ymax: 3, ux: 40, grid: true });
const F_C1_ABC = fig(A_C1.w, A_C1.h,
  A_C1.s + pth(`M${A_C1.X(1)},${A_C1.Y(2)} L${A_C1.X(1)},${A_C1.Y(-2)} L${A_C1.X(3)},${A_C1.Y(0)} Z`, HI, DASH) +
  pt(A_C1.X(1), A_C1.Y(2), "A") + pt(A_C1.X(1), A_C1.Y(-2), "B", 7, 16) + pt(A_C1.X(3), A_C1.Y(0), "C", 6, -8),
  "Repère orthonormé (O ; u, v) gradué de −1 à 4 en abscisse et de −3 à 3 en ordonnée, avec les points A(1 ; 2), B(1 ; −2) et C(3 ; 0) ; le triangle ABC est tracé en pointillés.",
  "Orthonormal frame (O; u, v) graduated from −1 to 4 on the x-axis and from −3 to 3 on the y-axis, with points A(1; 2), B(1; −2) and C(3; 0); triangle ABC is drawn dashed.");

// Ballon : y = x tan 30° − x²/60 (v₀ = 20 m/s, g = 10 m/s²), même échelle sur les deux axes (10 px par mètre).
const A_PROJ = axes({ xmin: 0, xmax: 38, ymin: 0, ymax: 8, ux: 10, dx: 0, dy: 0, xl: "x (m)", yl: "y (m)" });
const F_PROJ = fig(A_PROJ.w, A_PROJ.h,
  A_PROJ.s + A_PROJ.plot((x) => x * Math.tan(Math.PI / 6) - (x * x) / 60, 0, 20 * Math.sqrt(3), HI, DASH) +
  arrow(A_PROJ.X(0), A_PROJ.Y(0), A_PROJ.X(0) + 70 * Math.cos(Math.PI / 6), A_PROJ.Y(0) - 70 * Math.sin(Math.PI / 6), HI) +
  tx(A_PROJ.X(0) + 64, A_PROJ.Y(0) - 40, "v₀") + arc(A_PROJ.X(0), A_PROJ.Y(0), 28, 0, 30) + tx(A_PROJ.X(0) + 34, A_PROJ.Y(0) - 4, "α") +
  pt(A_PROJ.X(10 * Math.sqrt(3)), A_PROJ.Y(5), "S", -4, -9) + pt(A_PROJ.X(20 * Math.sqrt(3)), A_PROJ.Y(0), "P", 4, -8) +
  arrow(400, 28, 400, 62) + tx(408, 50, "g"),
  "Trajectoire en arc de parabole d'un ballon lancé du point O avec une vitesse v₀ faisant l'angle α avec l'horizontale ; S est le sommet, P le point de chute sur l'axe des x ; le vecteur g est vertical vers le bas.",
  "Parabolic path of a ball thrown from point O with velocity v₀ at angle α to the horizontal; S is the top and P the landing point on the x-axis; vector g points vertically down.");

const coil = (x: number, y: number, n: number) => pth(`M${x},${y}` + " a7.5,7.5 0 0 1 15,0".repeat(n));
const F_RLC = fig(420, 190,
  ln(50, 40, 190, 40) + box(100, 32, 50, 16) + tx(125, 24, "R", "middle") + coil(190, 40, 4) + tx(220, 24, "L", "middle") +
  ln(250, 40, 296, 40) + ln(296, 26, 296, 54, INK, "", 2.5) + ln(304, 26, 304, 54, INK, "", 2.5) + tx(300, 18, "C", "middle") +
  ln(304, 40, 380, 40) + ln(380, 40, 380, 160) + ln(380, 160, 50, 160) + ln(50, 40, 50, 84) + ln(50, 116, 50, 160) +
  `<circle cx="50" cy="100" r="16" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(50, 106, "~", "middle", ` font-size="18"`) +
  tx(26, 104, "u", "end") + arrow(380, 82, 380, 112, HI) + tx(390, 102, "i"),
  "Circuit série : un générateur de tension sinusoïdale u alimente un conducteur ohmique R, une bobine L et un condensateur C placés en série ; i est l'intensité du courant.",
  "Series circuit: a sinusoidal voltage source u feeds a resistor R, a coil L and a capacitor C in series; i is the current.");

// [H₂O₂] = 80 × 0,5^(t/10) mmol/L passe par les quatre mesures de l'énoncé.
const A_H2O2 = axes({ xmin: 0, xmax: 40, ymin: 0, ymax: 90, ux: 8, uy: 2, dx: 10, dy: 20, grid: true, xl: "t (min)", yl: "[H₂O₂] (mmol/L)" });
const F_H2O2 = fig(A_H2O2.w, A_H2O2.h,
  A_H2O2.s + A_H2O2.plot((t) => 80 * 0.5 ** (t / 10), 0, 40) + [[0, 80], [10, 40], [20, 20], [30, 10]].map(([t, c]) => pt(A_H2O2.X(t), A_H2O2.Y(c))).join(""),
  "Courbe décroissante de [H₂O₂] (en mmol/L) en fonction de t (en min), passant par les points (0 ; 80), (10 ; 40), (20 ; 20) et (30 ; 10) ; graduations tous les 10 min et tous les 20 mmol/L.",
  "Decreasing curve of [H₂O₂] (in mmol/L) against t (in min), through the points (0; 80), (10; 40), (20; 20) and (30; 10); gridlines every 10 min and every 20 mmol/L.");

const F_DOSAGE_VIN = dosage("Na⁺ + HO⁻", "CH₃COOH (10 mL)",
  "Montage de dosage : burette graduée contenant la soude (Na⁺ + HO⁻), fixée à un support, au-dessus d'un bécher contenant 10 mL de vinaigre dilué (CH₃COOH), posé sur un agitateur magnétique.",
  "Titration set-up: graduated burette containing sodium hydroxide (Na⁺ + HO⁻), clamped to a stand, above a beaker containing 10 mL of diluted vinegar (CH₃COOH), on a magnetic stirrer.");

const A_ELL = axes({ xmin: -6, xmax: 6, ymin: -4, ymax: 4, ux: 28, grid: true });
const F_ELLIPSE = fig(A_ELL.w, A_ELL.h,
  A_ELL.s + `<ellipse cx="${A_ELL.X(0)}" cy="${A_ELL.Y(0)}" rx="${5 * 28}" ry="${3 * 28}" fill="none" stroke="${HI}" stroke-width="2"/>` +
  pt(A_ELL.X(5), A_ELL.Y(0), "A", 5, -7) + pt(A_ELL.X(-5), A_ELL.Y(0), "A'", -20, -7) + pt(A_ELL.X(0), A_ELL.Y(3), "B", 6, -6) +
  pt(A_ELL.X(0), A_ELL.Y(-3), "B'", 6, 16) + tx(A_ELL.X(3.6), A_ELL.Y(2.7), "(Γ)"),
  "Ellipse (Γ) centrée en O dans un repère orthonormé gradué de −6 à 6 et de −4 à 4 ; ses sommets sont A(5 ; 0), A'(−5 ; 0), B(0 ; 3) et B'(0 ; −3).",
  "Ellipse (Γ) centred at O in an orthonormal frame graduated from −6 to 6 and from −4 to 4; its vertices are A(5; 0), A'(−5; 0), B(0; 3) and B'(0; −3).");

const A_TOUR = axes({ xmin: 0, xmax: 5, ymin: -2.5, ymax: 2.5, ux: 40, xl: "x", yl: "y" });
const F_TOURNE = fig(A_TOUR.w, A_TOUR.h,
  A_TOUR.s + A_TOUR.plot((x) => Math.sqrt(x), 0, 4) + A_TOUR.plot((x) => -Math.sqrt(x), 0, 4, HI, DASH) +
  `<ellipse cx="${A_TOUR.X(4)}" cy="${A_TOUR.Y(0)}" rx="10" ry="80" fill="none" stroke="${HI}" stroke-width="1.5"${DASH}/>` +
  tx(A_TOUR.X(1.4), A_TOUR.Y(1.55), "y = √x"),
  "Courbe y = √x pour x de 0 à 4 (en cm), en trait plein, et sa symétrique y = −√x en pointillés : en tournant autour de l'axe des abscisses, la courbe engendre la pièce, dont la face plane est le disque de rayon 2 en x = 4.",
  "Curve y = √x for x from 0 to 4 (in cm), solid, and its mirror image y = −√x, dashed: rotating about the x-axis, the curve generates the part, whose flat face is the disc of radius 2 at x = 4.");

export const graphe = (V: Record<string, [number, number, number, number]>, E: string[], weights: Record<string, [string, number, number]> = {}) =>
  E.map((e) => ln(V[e[0]][0], V[e[0]][1], V[e[1]][0], V[e[1]][1])).join("") +
  Object.values(weights).map(([s, x, y]) => tx(x, y, s, "middle", ` fill="${HI}"`)).join("") +
  Object.entries(V).map(([k, [x, y, dx, dy]]) => `<circle cx="${x}" cy="${y}" r="5" fill="${HI}"/>` + tx(x + dx, y + dy, k, "middle", ` font-weight="bold"`)).join("");
const F_GRAPHE5 = fig(330, 225,
  graphe({ A: [40, 115, -14, 5], B: [150, 40, 0, -11], C: [150, 190, 0, 22], D: [280, 60, 0, -11], E: [280, 190, 0, 22] }, ["AB", "AC", "BC", "BD", "CD", "CE", "DE"]),
  "Graphe G à cinq sommets A, B, C, D et E, avec les sept arêtes AB, AC, BC, BD, CD, CE et DE.",
  "Graph G with five vertices A, B, C, D and E and the seven edges AB, AC, BC, BD, CD, CE and DE.");

const nuage = (o: AxesOpt, P: number[][], altFr: string, altEn: string) => {
  const a = axes(o);
  return fig(a.w, a.h, a.s + P.map(([x, y]) => `<circle cx="${a.X(x)}" cy="${a.Y(y)}" r="4.5" fill="${HI}"/>`).join(""), altFr, altEn);
};
const F_NUAGE_TI = nuage({ xmin: 0, xmax: 6, ymin: 0, ymax: 24, ux: 50, uy: 8, dy: 4, grid: true, xl: "x", yl: "y" }, [[1, 10], [2, 12], [3, 15], [4, 17], [5, 21]],
  "Nuage de cinq points (1 ; 10), (2 ; 12), (3 ; 15), (4 ; 17) et (5 ; 21) : année x en abscisse, nombre d'abonnés y (en milliers) en ordonnée, graduée de 4 en 4.",
  "Scatter diagram of five points (1; 10), (2; 12), (3; 15), (4; 17) and (5; 21): year x across, number of subscribers y (in thousands) up, graduated in steps of 4.");

const A_OBC = axes({ xmin: -1, xmax: 2, ymin: -2, ymax: 2, ux: 60, grid: true });
const F_OBC = fig(A_OBC.w, A_OBC.h,
  A_OBC.s + pth(`M${A_OBC.X(0)},${A_OBC.Y(0)} L${A_OBC.X(1)},${A_OBC.Y(1)} L${A_OBC.X(1)},${A_OBC.Y(-1)} Z`, HI, DASH) +
  pt(A_OBC.X(1), A_OBC.Y(1), "B") + pt(A_OBC.X(1), A_OBC.Y(-1), "C", 7, 16),
  "Plan complexe gradué de −1 à 2 en abscisse et de −2 à 2 en ordonnée, avec l'origine O et les points B(1 ; 1) et C(1 ; −1) ; le triangle OBC est tracé en pointillés.",
  "Complex plane graduated from −1 to 2 on the real axis and from −2 to 2 on the imaginary axis, with the origin O and the points B(1; 1) and C(1; −1); triangle OBC is drawn dashed.");

const F_NUAGE_D = nuage({ xmin: 0, xmax: 5, ymin: 0, ymax: 10, ux: 50, uy: 18, dy: 2, grid: true, xl: "x", yl: "y" }, [[1, 3], [2, 5], [3, 6], [4, 8]],
  "Nuage de quatre points (1 ; 3), (2 ; 5), (3 ; 6) et (4 ; 8) : dépenses de publicité x en abscisse, ventes y en ordonnée, graduée de 2 en 2.",
  "Scatter diagram of four points (1; 3), (2; 5), (3; 6) and (4; 8): advertising spending x across, sales y up, graduated in steps of 2.");

const F_GRAPHE_POND = fig(460, 235,
  graphe({ Y: [45, 120, -14, 5], M: [150, 40, 0, -11], S: [170, 200, 0, 22], E: [300, 110, 0, -12], K: [420, 160, 14, 5] }, ["YM", "YS", "ME", "MS", "SE", "EK", "SK"],
    { YM: ["50", 86, 72], YS: ["170", 92, 178], ME: ["110", 226, 66], MS: ["120", 182, 128], SE: ["100", 246, 150], EK: ["160", 370, 126], SK: ["300", 292, 200] }),
  "Graphe pondéré à cinq sommets Y, M, S, E et K ; arêtes et longueurs en km : Y–M 50, Y–S 170, M–E 110, M–S 120, S–E 100, E–K 160 et S–K 300.",
  "Weighted graph with five vertices Y, M, S, E and K; edges and lengths in km: Y–M 50, Y–S 170, M–E 110, M–S 120, S–E 100, E–K 160 and S–K 300.");

// Perspective cavalière : i → (−22 ; 18) px, j → (60 ; 0) px, k → (0 ; −45) px, O en (150 ; 190).
const P3 = (x: number, y: number, z: number): [number, number] => [150 - 22 * x + 60 * y, 190 + 18 * x - 45 * z];
const L3 = (a: [number, number], b: [number, number], c = INK, at = "") => ln(a[0], a[1], b[0], b[1], c, at);
const F_TETRA = fig(340, 250,
  L3(P3(0, 0, 0), P3(1, 0, 0), INK, DASH) + L3(P3(0, 0, 0), P3(0, 2, 0), INK, DASH) + L3(P3(0, 0, 0), P3(0, 0, 3), INK, DASH) +
  arrow(...P3(1, 0, 0), ...P3(1.8, 0, 0)) + arrow(...P3(0, 2, 0), ...P3(0, 2.7, 0)) + arrow(...P3(0, 0, 3), ...P3(0, 0, 3.6)) +
  L3(P3(1, 0, 0), P3(0, 2, 0), HI) + L3(P3(1, 0, 0), P3(0, 0, 3), HI) + L3(P3(0, 2, 0), P3(0, 0, 3), HI) +
  [P3(0, 1, 0), P3(0, 0, 1), P3(0, 0, 2)].map(([x, y]) => pt(x, y)).join("") + tx(P3(0, 1, 0)[0], 206, "1", "middle") + tx(142, P3(0, 0, 1)[1] + 4, "1", "end") +
  tx(142, P3(0, 0, 2)[1] + 4, "2", "end") + tx(142, 204, "O", "end") + tx(P3(1, 0, 0)[0] - 8, P3(1, 0, 0)[1] + 4, "A", "end") +
  tx(P3(0, 2, 0)[0] + 2, 208, "B") + tx(160, P3(0, 0, 3)[1] + 4, "C") + tx(P3(1.8, 0, 0)[0] - 6, P3(1.8, 0, 0)[1] + 12, "x", "end") +
  tx(P3(0, 2.7, 0)[0], 180, "y", "middle") + tx(162, P3(0, 0, 3.6)[1] + 8, "z"),
  "Tétraèdre OABC en perspective dans le repère (O ; i, j, k) : A(1 ; 0 ; 0) sur l'axe des x, B(0 ; 2 ; 0) sur l'axe des y et C(0 ; 0 ; 3) sur l'axe des z ; les arêtes OA, OB et OC sont en pointillés, la face ABC en trait plein.",
  "Tetrahedron OABC in perspective in the frame (O; i, j, k): A(1; 0; 0) on the x-axis, B(0; 2; 0) on the y-axis and C(0; 0; 3) on the z-axis; edges OA, OB and OC are dashed, face ABC is solid.");

const zigzag = (x1: number, x2: number, y: number, n: number, amp: number) =>
  pth(`M${x1},${y} ` + Array.from({ length: n }, (_, i) => `L${r1(x1 + ((i + 0.5) * (x2 - x1)) / n)},${i % 2 ? y + amp : y - amp}`).join(" ") + ` L${x2},${y}`);
export const hatch = (x: number, y1: number, y2: number, dir: number) =>
  Array.from({ length: Math.floor((y2 - y1) / 12) + 1 }, (_, i) => ln(x, y1 + i * 12, x + 10 * dir, y1 + i * 12 - 10, INK, "", 1)).join("");
const F_RESSORT = fig(420, 185,
  ln(40, 50, 40, 130) + hatch(40, 56, 130, -1) + ln(30, 130, 400, 130) + zigzag(40, 200, 105, 12, 9) + tx(120, 86, "k", "middle") +
  box(200, 80, 60, 50, PALE) + tx(230, 110, "m", "middle") + pt(230, 105) + arrow(150, 155, 395, 155) + ln(230, 150, 230, 160) +
  tx(230, 176, "O", "middle") + tx(392, 172, "x", "end"),
  "Pendule élastique horizontal : un ressort de raideur k, fixé à un mur, retient un solide de masse m posé sur un plan horizontal ; l'axe Ox est horizontal et O correspond à la position d'équilibre du centre du solide.",
  "Horizontal spring-mass oscillator: a spring of stiffness k, fixed to a wall, holds a body of mass m on a horizontal surface; axis Ox is horizontal and O is the equilibrium position of the body's centre.");

const F_RC = fig(410, 185,
  ln(50, 40, 100, 40) + pt(100, 40) + ln(100, 40, 136, 24) + pt(140, 40) + tx(120, 18, "K", "middle") + ln(140, 40, 190, 40) +
  box(190, 32, 50, 16) + tx(215, 24, "R", "middle") + ln(240, 40, 330, 40) + ln(330, 40, 330, 95) + ln(315, 95, 345, 95, INK, "", 2.5) +
  ln(315, 105, 345, 105, INK, "", 2.5) + ln(330, 105, 330, 160) + tx(306, 104, "C", "end") + arrow(362, 128, 362, 72, HI) +
  tx(370, 104, `u<tspan font-size="10" dy="3">C</tspan>`) + ln(330, 160, 50, 160) + ln(50, 40, 50, 95) + ln(38, 95, 62, 95) +
  ln(44, 105, 56, 105, INK, "", 3.5) + ln(50, 105, 50, 160) + tx(30, 104, "E", "end"),
  "Circuit série : un générateur de tension constante E, un interrupteur K (ouvert), un conducteur ohmique R et un condensateur C ; la tension u_C aux bornes du condensateur est fléchée.",
  "Series circuit: a constant voltage source E, a switch K (open), a resistor R and a capacitor C; the voltage u_C across the capacitor is marked with an arrow.");

const F_REFLUX = fig(330, 260,
  box(85, 218, 110, 30) + pth("M100,233 q10,-8 20,0 t20,0 t20,0 t20,0 t20,0", INK, "", 1) +
  `<path d="M105.4,185 A35,35 0 0 0 174.6,185 Z" fill="${PALE}"/>` + `<circle cx="140" cy="180" r="35" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
  ln(133, 146, 133, 112) + ln(147, 146, 147, 112) + box(124, 30, 32, 82) + ln(135, 20, 135, 112) + ln(145, 20, 145, 112) +
  arrow(196, 98, 157, 98, HI) + arrow(124, 42, 86, 42, HI) + tx(200, 102, "H₂O") + tx(60, 46, "H₂O", "middle") +
  tx(186, 172, "CH₃COOH") + tx(186, 188, "+ C₂H₅OH") + tx(186, 204, "+ H₂SO₄"),
  "Montage de chauffage à reflux : ballon contenant le mélange CH₃COOH + C₂H₅OH + H₂SO₄, posé sur un chauffe-ballon et surmonté d'un réfrigérant à eau vertical (l'eau H₂O entre en bas et sort en haut).",
  "Reflux apparatus: flask containing the mixture CH₃COOH + C₂H₅OH + H₂SO₄, on a heating mantle, topped by a vertical water condenser (water H₂O enters at the bottom and leaves at the top).");

const F_DANIELL = fig(370, 255,
  `<rect x="41" y="140" width="108" height="79" fill="${PALE}"/><rect x="221" y="140" width="108" height="79" fill="${PALE}"/>` +
  pth("M40,120 L40,220 L150,220 L150,120") + pth("M220,120 L220,220 L330,220 L330,120") +
  box(85, 70, 14, 120, "#cbd5e1") + box(270, 70, 14, 120, "#e7c9a9") + tx(78, 84, "Zn", "end") + tx(292, 84, "Cu") +
  pth("M115,160 V95 H255 V160") + pth("M127,160 V107 H243 V160") +
  ln(92, 70, 92, 30) + ln(92, 30, 171, 30) + `<circle cx="185" cy="30" r="14" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(185, 35, "A", "middle") +
  ln(199, 30, 277, 30) + ln(277, 30, 277, 70) + tx(95, 242, "Zn²⁺ + SO₄²⁻", "middle") + tx(275, 242, "Cu²⁺ + SO₄²⁻", "middle"),
  "Pile Daniell : une lame de zinc plonge dans une solution de Zn²⁺ + SO₄²⁻, une lame de cuivre dans une solution de Cu²⁺ + SO₄²⁻ ; les deux béchers sont reliés par un pont salin en U et les lames par un circuit extérieur comportant un ampèremètre A.",
  "Daniell cell: a zinc plate dips into a Zn²⁺ + SO₄²⁻ solution and a copper plate into a Cu²⁺ + SO₄²⁻ solution; the two beakers are linked by a U-shaped salt bridge and the plates by an external circuit with an ammeter A.");

export const PAPERS_SCI: PaperSeed[] = [
  // ───────────────────────────── BAC C – Mathématiques, sujet 1 ─────────────────────────────
  paper({
    id: "paper-bac_c-math-1",
    exam: "BAC_C",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Mathématiques, sujet type n° 1",
    titleEn: "Baccalaureate C – Mathematics, model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "MATH.COMPLEXES",
            titleFr: "Exercice 1 – Nombres complexes (4 points)",
            titleEn: "Exercise 1 – Complex numbers (4 marks)",
            stemFr: "Dans ℂ, on considère l'équation (E) : z² − 2z + 5 = 0. Le plan est muni d'un repère orthonormé direct (O ; u, v). On note A, B et C les points d'affixes a = 1 + 2i, b = 1 − 2i et c = 3. Les points A, B et C sont placés sur la figure ci-dessous.",
            stemEn: "In ℂ, consider the equation (E): z² − 2z + 5 = 0. The plane has a direct orthonormal frame (O; u, v). A, B and C are the points with affixes a = 1 + 2i, b = 1 − 2i and c = 3. Points A, B and C are plotted in the figure below.",
            figure: F_C1_ABC,
            questions: [
              num({ d: 1, points: 1, fr: "1° On admet que a = 1 + 2i est une solution de (E). Calculez |a|².", en: "1° We admit that a = 1 + 2i is a solution of (E). Compute |a|².", ans: 5, sFr: ["|a|² = 1² + 2² = 5."], sEn: ["|a|² = 1² + 2² = 5."] }),
              mcq({ d: 2, points: 1, fr: "2° Quelle est la nature du triangle ABC ?", en: "2° What is the nature of triangle ABC?", c: [{ fr: "Isocèle rectangle en C", en: "Right isosceles at C" }, { fr: "Équilatéral", en: "Equilateral" }, { fr: "Rectangle en A", en: "Right-angled at A" }, { fr: "Isocèle non rectangle", en: "Isosceles, not right-angled" }], ok: 0, sFr: ["AB = |b − a| = |−4i| = 4 ; AC = |c − a| = |2 − 2i| = 2√2 ; BC = |2 + 2i| = 2√2.", "AC = BC et AC² + BC² = 8 + 8 = 16 = AB² : le triangle est isocèle rectangle en C."], sEn: ["AB = |b − a| = |−4i| = 4; AC = |c − a| = |2 − 2i| = 2√2; BC = |2 + 2i| = 2√2.", "AC = BC and AC² + BC² = 8 + 8 = 16 = AB²: the triangle is right isosceles at C."] }),
              num({ d: 2, points: 1, fr: "3° La rotation de centre C qui transforme A en B a pour angle θ ∈ [0 ; 360[. Donnez θ en degrés.", en: "3° The rotation with centre C mapping A to B has angle θ ∈ [0; 360). Give θ in degrees.", ans: 90, sFr: ["(b − c)/(a − c) = (−2 − 2i)/(−2 + 2i) = i.", "arg(i) = 90° : θ = 90°."], sEn: ["(b − c)/(a − c) = (−2 − 2i)/(−2 + 2i) = i.", "arg(i) = 90°: θ = 90°."] }),
              tf({ d: 2, points: 1, fr: "4° Vrai ou faux : (1 + 2i)⁴ = −7 − 24i.", en: "4° True or false: (1 + 2i)⁴ = −7 − 24i.", ok: true, sFr: ["(1 + 2i)² = 1 + 4i − 4 = −3 + 4i.", "(−3 + 4i)² = 9 − 24i − 16 = −7 − 24i : vrai."], sEn: ["(1 + 2i)² = 1 + 4i − 4 = −3 + 4i.", "(−3 + 4i)² = 9 − 24i − 16 = −7 − 24i: true."] }),
            ],
          },
          {
            topic: "MATH.ARITH",
            titleFr: "Exercice 2 – Arithmétique (4 points)",
            titleEn: "Exercise 2 – Arithmetic (4 marks)",
            stemFr: "On considère les entiers 1 071 et 462, puis l'équation (F) : 51x + 22y = 1 d'inconnues entières x et y.",
            stemEn: "Consider the integers 1,071 and 462, then the equation (F): 51x + 22y = 1 with integer unknowns x and y.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez PGCD(1 071 ; 462) par l'algorithme d'Euclide.", en: "1° Compute gcd(1,071; 462) using Euclid's algorithm.", ans: 21, sFr: ["1 071 = 2 × 462 + 147 ; 462 = 3 × 147 + 21 ; 147 = 7 × 21 + 0.", "Le dernier reste non nul est 21."], sEn: ["1,071 = 2 × 462 + 147; 462 = 3 × 147 + 21; 147 = 7 × 21 + 0.", "The last non-zero remainder is 21."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Quel couple est une solution particulière de (F) ?", en: "2° Which pair is a particular solution of (F)?", c: ["(−3 ; 7)", "(3 ; −7)", "(7 ; −3)", "(19 ; 44)"], ok: 0, sFr: ["51 × (−3) + 22 × 7 = −153 + 154 = 1.", "Les autres couples donnent −1, 335 et 1 937."], sEn: ["51 × (−3) + 22 × 7 = −153 + 154 = 1.", "The other pairs give −1, 335 and 1,937."] }),
              num({ d: 2, points: 1.5, fr: "3° Déterminez le reste de la division euclidienne de 2²⁰²⁶ par 7.", en: "3° Find the remainder of the Euclidean division of 2²⁰²⁶ by 7.", ans: 2, sFr: ["2³ = 8 ≡ 1 (mod 7).", "2026 = 3 × 675 + 1, donc 2²⁰²⁶ = (2³)⁶⁷⁵ × 2 ≡ 2 (mod 7)."], sEn: ["2³ = 8 ≡ 1 (mod 7).", "2026 = 3 × 675 + 1, so 2²⁰²⁶ = (2³)⁶⁷⁵ × 2 ≡ 2 (mod 7)."] }),
            ],
          },
          {
            topic: "MATH.SUITES",
            titleFr: "Exercice 3 – Suites numériques (5 points)",
            titleEn: "Exercise 3 – Sequences (5 marks)",
            stemFr: "Soit (uₙ) la suite définie par u₀ = 1 et, pour tout entier naturel n, uₙ₊₁ = ½ uₙ + 3. On pose vₙ = uₙ − 6.",
            stemEn: "Let (uₙ) be defined by u₀ = 1 and, for every natural number n, uₙ₊₁ = ½ uₙ + 3. Let vₙ = uₙ − 6.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez u₂.", en: "1° Compute u₂.", ans: 4.75, sFr: ["u₁ = 0,5 + 3 = 3,5.", "u₂ = 1,75 + 3 = 4,75."], sEn: ["u₁ = 0.5 + 3 = 3.5.", "u₂ = 1.75 + 3 = 4.75."] }),
              num({ d: 2, points: 1, fr: "2° La suite (vₙ) est géométrique. Donnez sa raison.", en: "2° The sequence (vₙ) is geometric. Give its common ratio.", ans: 0.5, sFr: ["vₙ₊₁ = uₙ₊₁ − 6 = ½ uₙ − 3 = ½ (uₙ − 6) = ½ vₙ.", "La raison est 0,5."], sEn: ["vₙ₊₁ = uₙ₊₁ − 6 = ½ uₙ − 3 = ½ (uₙ − 6) = ½ vₙ.", "The ratio is 0.5."] }),
              num({ d: 2, points: 1, fr: "3° On admet que vₙ = −5 × (½)ⁿ. Donnez la limite de (uₙ).", en: "3° We admit that vₙ = −5 × (½)ⁿ. Give the limit of (uₙ).", ans: 6, sFr: ["(½)ⁿ tend vers 0 car 0 < ½ < 1, donc vₙ → 0.", "uₙ = vₙ + 6 → 6."], sEn: ["(½)ⁿ tends to 0 since 0 < ½ < 1, so vₙ → 0.", "uₙ = vₙ + 6 → 6."] }),
              num({ d: 3, points: 1, fr: "4° Avec vₙ = −5 × (½)ⁿ, calculez S = v₀ + v₁ + … + v₉ (à 10⁻³ près).", en: "4° With vₙ = −5 × (½)ⁿ, compute S = v₀ + v₁ + … + v₉ (to 10⁻³).", ans: -9.990234375, tol: 0.001, sFr: ["S = v₀ × (1 − (½)¹⁰)/(1 − ½) = −5 × 2 × (1 − 1/1 024).", "S = −10 × 1 023/1 024 ≈ −9,990."], sEn: ["S = v₀ × (1 − (½)¹⁰)/(1 − ½) = −5 × 2 × (1 − 1/1,024).", "S = −10 × 1,023/1,024 ≈ −9.990."] }),
              num({ d: 3, points: 1, fr: "5° Avec vₙ = −5 × (½)ⁿ, déterminez le plus petit entier n tel que |uₙ − 6| < 0,01.", en: "5° With vₙ = −5 × (½)ⁿ, find the smallest integer n such that |uₙ − 6| < 0.01.", ans: 9, sFr: ["|uₙ − 6| = 5 × (½)ⁿ < 0,01 ⇔ 2ⁿ > 500.", "2⁸ = 256 < 500 < 512 = 2⁹ : n = 9."], sEn: ["|uₙ − 6| = 5 × (½)ⁿ < 0.01 ⇔ 2ⁿ > 500.", "2⁸ = 256 < 500 < 512 = 2⁹: n = 9."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.EXP",
            titleFr: "Situation – La cuve d'une usine de jus à Douala (7 points)",
            titleEn: "Situation – The tank of a juice factory in Douala (7 marks)",
            stemFr: "Une usine de jus de fruits de Douala vide une cuve pendant le conditionnement. Le volume restant, en litres, t heures après le début, est V(t) = 1 000 e^(−0,2t). Le chef d'atelier remplit la cuve dès que le volume passe sous 300 L, et il ne contrôle la cuve que toutes les 6 heures.",
            stemEn: "A fruit juice factory in Douala empties a tank during bottling. The remaining volume, in litres, t hours after the start, is V(t) = 1,000 e^(−0.2t). The foreman refills the tank as soon as the volume drops below 300 L, and he only checks the tank every 6 hours.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : au bout de combien d'heures la cuve ne contient-elle plus que 250 L ? (à 0,01 h près)", en: "Task 1: after how many hours does the tank hold only 250 L? (to 0.01 h)", ans: 6.931, tol: 0.01, sFr: ["1 000 e^(−0,2t) = 250 ⇔ e^(−0,2t) = 0,25 ⇔ −0,2t = −ln 4.", "t = 5 ln 4 ≈ 6,93 h."], sEn: ["1,000 e^(−0.2t) = 250 ⇔ e^(−0.2t) = 0.25 ⇔ −0.2t = −ln 4.", "t = 5 ln 4 ≈ 6.93 h."] }),
              num({ d: 3, points: 2, fr: "Tâche 2 : calculez le volume moyen de la cuve sur les 5 premières heures, en litres (à 0,1 L près).", en: "Task 2: compute the mean volume of the tank over the first 5 hours, in litres (to 0.1 L).", ans: 632.12, tol: 0.1, sFr: ["Vₘ = (1/5) ∫₀⁵ 1 000 e^(−0,2t) dt = (1/5) × 1 000 × [−5 e^(−0,2t)]₀⁵.", "Vₘ = 1 000 (1 − e^(−1)) ≈ 632,1 L."], sEn: ["Vₘ = (1/5) ∫₀⁵ 1,000 e^(−0.2t) dt = (1/5) × 1,000 × [−5 e^(−0.2t)]₀⁵.", "Vₘ = 1,000 (1 − e^(−1)) ≈ 632.1 L."] }),
              essay({ d: 2, fr: "Tâche 3 : un contrôle toutes les 6 heures permet-il au chef d'atelier de respecter sa règle (remplir sous 300 L) ? Argumentez avec un calcul et proposez un intervalle de contrôle.", en: "Task 3: does a check every 6 hours let the foreman keep his rule (refill below 300 L)? Argue with a calculation and propose a checking interval.", rubric: crit(1, 1, 0.5), sFr: ["V(6) = 1 000 e^(−1,2) ≈ 301 L : au premier contrôle, la cuve est juste au-dessus de 300 L.", "Le seuil de 300 L est atteint à t = 5 ln(10/3) ≈ 6,02 h, soit quelques minutes après le contrôle : au contrôle suivant (12 h), V ≈ 91 L.", "Conclusion : la marge est trop faible ; contrôler toutes les 5 heures (V(5) ≈ 368 L) est plus sûr."], sEn: ["V(6) = 1,000 e^(−1.2) ≈ 301 L: at the first check, the tank is just above 300 L.", "The 300 L threshold is reached at t = 5 ln(10/3) ≈ 6.02 h, a few minutes after the check: at the next check (12 h), V ≈ 91 L.", "Conclusion: the margin is too small; checking every 5 hours (V(5) ≈ 368 L) is safer."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Mathématiques, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_c-math-2",
    exam: "BAC_C",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Mathématiques, sujet type n° 2",
    titleEn: "Baccalaureate C – Mathematics, model paper no. 2",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FM.SIMILITUDES",
            titleFr: "Exercice 1 – Similitudes directes (4 points)",
            titleEn: "Exercise 1 – Direct similarities (4 marks)",
            stemFr: "Le plan complexe est rapporté à un repère orthonormé direct. On considère l'application s qui, au point M d'affixe z, associe le point M' d'affixe z' = (1 + i)z + 2.",
            stemEn: "The complex plane has a direct orthonormal frame. Consider the map s which sends the point M with affix z to the point M' with affix z' = (1 + i)z + 2.",
            questions: [
              num({ d: 1, points: 1, fr: "1° s est une similitude directe de rapport k. Donnez k (à 0,01 près).", en: "1° s is a direct similarity with ratio k. Give k (to 0.01).", ans: 1.414, tol: 0.01, sFr: ["k = |1 + i| = √2 ≈ 1,41."], sEn: ["k = |1 + i| = √2 ≈ 1.41."] }),
              num({ d: 1, points: 1, fr: "2° Donnez une mesure en degrés de l'angle de s, dans [0 ; 360[.", en: "2° Give a measure in degrees of the angle of s, in [0; 360).", ans: 45, sFr: ["arg(1 + i) = π/4, soit 45°."], sEn: ["arg(1 + i) = π/4, i.e. 45°."] }),
              mcq({ d: 2, points: 1, fr: "3° Quelle est l'affixe ω du centre de s ?", en: "3° What is the affix ω of the centre of s?", c: ["2i", "−2i", "2", "1 + i"], ok: 0, sFr: ["ω = (1 + i)ω + 2 ⇔ −iω = 2 ⇔ ω = 2/(−i) = 2i."], sEn: ["ω = (1 + i)ω + 2 ⇔ −iω = 2 ⇔ ω = 2/(−i) = 2i."] }),
              tf({ d: 1, points: 1, fr: "4° Vrai ou faux : l'image de l'origine O par s est le point d'affixe 2.", en: "4° True or false: the image of the origin O under s is the point with affix 2.", ok: true, sFr: ["z = 0 donne z' = (1 + i) × 0 + 2 = 2 : vrai."], sEn: ["z = 0 gives z' = (1 + i) × 0 + 2 = 2: true."] }),
            ],
          },
          {
            topic: "MATH.PROBA",
            titleFr: "Exercice 2 – Probabilités (4 points)",
            titleEn: "Exercise 2 – Probability (4 marks)",
            stemFr: "Une urne contient 4 boules rouges et 6 boules blanches, indiscernables au toucher.",
            stemEn: "A bag contains 4 red balls and 6 white balls, identical to the touch.",
            questions: [
              num({ d: 2, points: 1, fr: "1° On tire simultanément 3 boules. Calculez la probabilité d'obtenir exactement 2 boules rouges.", en: "1° Three balls are drawn at once. Compute the probability of getting exactly 2 red balls.", ans: 0.3, tol: 0.001, sFr: ["Nombre de tirages : C(10 ; 3) = 120.", "Favorables : C(4 ; 2) × C(6 ; 1) = 36 ; p = 36/120 = 0,3."], sEn: ["Number of draws: C(10; 3) = 120.", "Favourable: C(4; 2) × C(6; 1) = 36; p = 36/120 = 0.3."] }),
              num({ d: 2, points: 1.5, fr: "2° X est le nombre de boules rouges obtenues lors de ce tirage de 3 boules. On admet que P(X = 0) = 1/6, P(X = 1) = 1/2, P(X = 2) = 3/10 et P(X = 3) = 1/30. Calculez E(X).", en: "2° X is the number of red balls in this draw of 3 balls. We admit that P(X = 0) = 1/6, P(X = 1) = 1/2, P(X = 2) = 3/10 and P(X = 3) = 1/30. Compute E(X).", ans: 1.2, tol: 0.001, sFr: ["E(X) = 0 × 1/6 + 1 × 1/2 + 2 × 3/10 + 3 × 1/30.", "E(X) = 0,5 + 0,6 + 0,1 = 1,2."], sEn: ["E(X) = 0 × 1/6 + 1 × 1/2 + 2 × 3/10 + 3 × 1/30.", "E(X) = 0.5 + 0.6 + 0.1 = 1.2."] }),
              num({ d: 2, points: 1.5, fr: "3° On tire maintenant une boule avec remise, 5 fois de suite. Calculez la probabilité de n'obtenir aucune boule rouge (à 10⁻⁴ près).", en: "3° Now one ball is drawn with replacement, 5 times in a row. Compute the probability of getting no red ball (to 10⁻⁴).", ans: 0.07776, tol: 0.0001, sFr: ["Le nombre Y de boules rouges suit la loi binomiale B(5 ; 0,4).", "P(Y = 0) = 0,6⁵ = 0,07776."], sEn: ["The number Y of red balls follows the binomial law B(5; 0.4).", "P(Y = 0) = 0.6⁵ = 0.07776."] }),
            ],
          },
          {
            topic: "FM.EQ_DIFF",
            titleFr: "Exercice 3 – Équations différentielles (5 points)",
            titleEn: "Exercise 3 – Differential equations (5 marks)",
            stemFr: "On considère l'équation différentielle (E) : y'' + 4y = 0, où y est une fonction deux fois dérivable sur ℝ.",
            stemEn: "Consider the differential equation (E): y'' + 4y = 0, where y is a twice differentiable function on ℝ.",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Quelle est la solution générale de (E) (A et B réels) ?", en: "1° What is the general solution of (E) (A and B real)?", c: ["A cos 2x + B sin 2x", "A e^(2x) + B e^(−2x)", "A cos 4x + B sin 4x", "(Ax + B) e^(2x)"], ok: 0, sFr: ["L'équation y'' + ω²y = 0 avec ω = 2 a pour solutions A cos ωx + B sin ωx."], sEn: ["The equation y'' + ω²y = 0 with ω = 2 has solutions A cos ωx + B sin ωx."] }),
              num({ d: 2, points: 1.5, fr: "2° f est la solution telle que f(0) = 1 et f'(0) = 2 ; on admet que f(x) = cos 2x + sin 2x. Calculez f(π/8) (à 10⁻³ près).", en: "2° f is the solution with f(0) = 1 and f'(0) = 2; we admit f(x) = cos 2x + sin 2x. Compute f(π/8) (to 10⁻³).", ans: 1.414, tol: 0.001, sFr: ["f(π/8) = cos(π/4) + sin(π/4) = √2/2 + √2/2.", "f(π/8) = √2 ≈ 1,414."], sEn: ["f(π/8) = cos(π/4) + sin(π/4) = √2/2 + √2/2.", "f(π/8) = √2 ≈ 1.414."] }),
              num({ d: 1, points: 1, fr: "3° Donnez la période de f (à 10⁻³ près).", en: "3° Give the period of f (to 10⁻³).", ans: 3.1416, tol: 0.001, sFr: ["Les fonctions cos 2x et sin 2x sont de période 2π/2 = π ≈ 3,142."], sEn: ["cos 2x and sin 2x have period 2π/2 = π ≈ 3.142."] }),
              num({ d: 2, points: 1.5, fr: "4° g est la solution de y' = 2y telle que g(0) = 3. Calculez g(1) (à 0,01 près).", en: "4° g is the solution of y' = 2y with g(0) = 3. Compute g(1) (to 0.01).", ans: 22.167, tol: 0.01, sFr: ["g(x) = 3 e^(2x).", "g(1) = 3e² ≈ 22,17."], sEn: ["g(x) = 3 e^(2x).", "g(1) = 3e² ≈ 22.17."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "MATH.DERIVATION",
            titleFr: "Situation – L'atelier de menuiserie de Garoua (7 points)",
            titleEn: "Situation – The carpentry workshop in Garoua (7 marks)",
            stemFr: "Un menuisier de Garoua fabrique des tabourets. Pour x centaines de tabourets (1 ≤ x ≤ 20), son bénéfice, en centaines de milliers de FCFA, est B(x) = 10 ln x − x + 5. Un client lui propose une commande de 1 500 tabourets.",
            stemEn: "A carpenter in Garoua makes stools. For x hundred stools (1 ≤ x ≤ 20), his profit, in hundreds of thousands of FCFA, is B(x) = 10 ln x − x + 5. A customer offers him an order of 1,500 stools.",
            questions: [
              num({ d: 2, points: 2, fr: "Tâche 1 : pour quelle valeur de x le bénéfice est-il maximal ?", en: "Task 1: for which value of x is the profit maximal?", ans: 10, sFr: ["B'(x) = 10/x − 1 = (10 − x)/x.", "B' > 0 sur [1 ; 10[ et B' < 0 sur ]10 ; 20] : le maximum est atteint en x = 10, soit 1 000 tabourets."], sEn: ["B'(x) = 10/x − 1 = (10 − x)/x.", "B' > 0 on [1; 10) and B' < 0 on (10; 20]: the maximum is at x = 10, i.e. 1,000 stools."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez ce bénéfice maximal, en centaines de milliers de FCFA (à 0,01 près).", en: "Task 2: compute this maximum profit, in hundreds of thousands of FCFA (to 0.01).", ans: 18.026, tol: 0.01, sFr: ["B(10) = 10 ln 10 − 10 + 5 = 10 ln 10 − 5.", "B(10) ≈ 23,026 − 5 ≈ 18,03, soit environ 1 803 000 FCFA."], sEn: ["B(10) = 10 ln 10 − 10 + 5 = 10 ln 10 − 5.", "B(10) ≈ 23.026 − 5 ≈ 18.03, i.e. about 1,803,000 FCFA."] }),
              essay({ d: 2, fr: "Tâche 3 : le menuisier doit-il accepter la commande de 1 500 tabourets ? Comparez avec son niveau de production optimal et conseillez-le.", en: "Task 3: should the carpenter accept the order of 1,500 stools? Compare with his optimal output and advise him.", rubric: crit(1, 1.5, 0.5), sFr: ["B(15) = 10 ln 15 − 10 ≈ 17,08 : le bénéfice reste positif mais inférieur au maximum B(10) ≈ 18,03.", "Accepter fait perdre environ 95 000 FCFA par rapport à l'optimum, mais la commande reste rentable.", "Conseil : accepter si la commande fidélise le client ou si le prix est renégocié ; sinon produire 1 000 tabourets."], sEn: ["B(15) = 10 ln 15 − 10 ≈ 17.08: the profit stays positive but below the maximum B(10) ≈ 18.03.", "Accepting loses about 95,000 FCFA compared with the optimum, but the order remains profitable.", "Advice: accept if the order secures the customer or if the price is renegotiated; otherwise make 1,000 stools."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Physique ─────────────────────────────
  paper({
    id: "paper-bac_c-phy-1",
    exam: "BAC_C",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Physique, sujet type n° 1",
    titleEn: "Baccalaureate C – Physics, model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Exercice 1 – Évaluation des savoirs : radioactivité (8 points)",
            titleEn: "Exercise 1 – Knowledge: radioactivity (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° La période radioactive (demi-vie) d'un nucléide est :", en: "1° The radioactive half-life of a nuclide is:", c: [{ fr: "la durée au bout de laquelle la moitié des noyaux initiaux se sont désintégrés", en: "the time after which half of the initial nuclei have decayed" }, { fr: "la durée de vie d'un noyau", en: "the lifetime of one nucleus" }, { fr: "la moitié de la durée de vie de l'échantillon", en: "half the lifetime of the sample" }, { fr: "l'inverse de l'activité", en: "the inverse of the activity" }], ok: 0, sFr: ["Par définition, N(T) = N₀/2 : la moitié des noyaux présents s'est désintégrée."], sEn: ["By definition, N(T) = N₀/2: half of the nuclei present have decayed."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : lors d'une désintégration β⁻, le nombre de masse A est conservé et le numéro atomique Z augmente de 1.", en: "2° True or false: in a β⁻ decay, the mass number A is conserved and the atomic number Z increases by 1.", ok: true, sFr: ["β⁻ : ᴬ_Z X → ᴬ_(Z+1) Y + ⁰₋₁e : A conservé, Z + 1. Vrai."], sEn: ["β⁻: ᴬ_Z X → ᴬ_(Z+1) Y + ⁰₋₁e: A conserved, Z + 1. True."] }),
              mcq({ d: 1, points: 2, fr: "3° Dans la désintégration ²³⁸₉₂U → ²³⁴₉₀Th + X, la particule X est :", en: "3° In the decay ²³⁸₉₂U → ²³⁴₉₀Th + X, the particle X is:", c: [{ fr: "une particule α (⁴₂He)", en: "an α particle (⁴₂He)" }, { fr: "un électron", en: "an electron" }, { fr: "un positon", en: "a positron" }, { fr: "un neutron", en: "a neutron" }], ok: 0, sFr: ["Conservation : A = 238 − 234 = 4 et Z = 92 − 90 = 2 : X = ⁴₂He."], sEn: ["Conservation: A = 238 − 234 = 4 and Z = 92 − 90 = 2: X = ⁴₂He."] }),
              num({ d: 1, points: 2, fr: "4° Quel pourcentage des noyaux initiaux reste-t-il après 3 périodes ?", en: "4° What percentage of the initial nuclei remains after 3 half-lives?", ans: 12.5, sFr: ["N = N₀ / 2³ = N₀/8.", "1/8 = 12,5 %."], sEn: ["N = N₀ / 2³ = N₀/8.", "1/8 = 12.5%."] }),
            ],
          },
          {
            topic: "PHY.MECANIQUE",
            titleFr: "Exercice 2 – Application des savoirs : mouvement d'un projectile (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: projectile motion (8 marks)",
            stemFr: "Un ballon est lancé depuis le sol avec une vitesse v₀ = 20 m/s faisant un angle α = 30° avec l'horizontale. On néglige la résistance de l'air ; g = 10 m/s². La figure ci-dessous montre la trajectoire du ballon, lancé du point O, avec son sommet S et son point de chute P.",
            stemEn: "A ball is thrown from the ground at speed v₀ = 20 m/s at an angle α = 30° to the horizontal. Air resistance is neglected; g = 10 m/s². The figure below shows the path of the ball, thrown from point O, with its top S and its landing point P.",
            figure: F_PROJ,
            questions: [
              num({ d: 1, points: 2, fr: "1° Au bout de combien de secondes le ballon atteint-il le sommet de sa trajectoire ?", en: "1° After how many seconds does the ball reach the top of its path?", ans: 1, sFr: ["Au sommet, v_y = v₀ sin α − g t = 0.", "t = 20 × 0,5 / 10 = 1 s."], sEn: ["At the top, v_y = v₀ sin α − g t = 0.", "t = 20 × 0.5 / 10 = 1 s."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la hauteur maximale atteinte, en mètres.", en: "2° Compute the maximum height reached, in metres.", ans: 5, sFr: ["h = (v₀ sin α)² / (2g) = 10² / 20.", "h = 5 m."], sEn: ["h = (v₀ sin α)² / (2g) = 10² / 20.", "h = 5 m."] }),
              num({ d: 2, points: 2, fr: "3° Calculez la portée horizontale, en mètres (à 0,1 m près).", en: "3° Compute the horizontal range, in metres (to 0.1 m).", ans: 34.64, tol: 0.1, sFr: ["d = v₀² sin 2α / g = 400 × sin 60° / 10.", "d = 40 × 0,866 ≈ 34,6 m."], sEn: ["d = v₀² sin 2α / g = 400 × sin 60° / 10.", "d = 40 × 0.866 ≈ 34.6 m."] }),
              mcq({ d: 1, points: 2, fr: "4° Quelle est la nature de la trajectoire du ballon ?", en: "4° What is the shape of the ball's path?", c: [{ fr: "Un arc de parabole", en: "An arc of a parabola" }, { fr: "Une droite", en: "A straight line" }, { fr: "Un arc de cercle", en: "An arc of a circle" }, { fr: "Un arc d'hyperbole", en: "An arc of a hyperbola" }], ok: 0, sFr: ["x = (v₀ cos α) t et y = −½ g t² + (v₀ sin α) t donnent y fonction du second degré de x : parabole."], sEn: ["x = (v₀ cos α) t and y = −½ g t² + (v₀ sin α) t give y as a quadratic function of x: parabola."] }),
            ],
          },
          {
            topic: "FS.PHY.ALTERNATIF",
            titleFr: "Exercice 3 – Utilisation des savoirs : circuit RLC série (8 points)",
            titleEn: "Exercise 3 – Using knowledge: series RLC circuit (8 marks)",
            stemFr: "Un circuit RLC série comprend un conducteur ohmique R = 100 Ω, une bobine d'inductance L = 0,5 H (résistance négligeable) et un condensateur C = 20 μF. Il est alimenté par une tension sinusoïdale de valeur efficace U = 220 V et de fréquence f réglable. Le circuit est schématisé sur la figure ci-dessous.",
            stemEn: "A series RLC circuit has a resistor R = 100 Ω, a coil of inductance L = 0.5 H (negligible resistance) and a capacitor C = 20 μF. It is fed by a sinusoidal voltage of rms value U = 220 V and adjustable frequency f. The circuit is shown in the figure below.",
            figure: F_RLC,
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la fréquence de résonance f₀, en Hz (à 0,1 Hz près).", en: "1° Compute the resonance frequency f₀, in Hz (to 0.1 Hz).", ans: 50.33, tol: 0.1, sFr: ["f₀ = 1 / (2π √(LC)) avec LC = 0,5 × 20 × 10⁻⁶ = 10⁻⁵ s².", "f₀ = 1 / (2π × 3,162 × 10⁻³) ≈ 50,3 Hz."], sEn: ["f₀ = 1 / (2π √(LC)) with LC = 0.5 × 20 × 10⁻⁶ = 10⁻⁵ s².", "f₀ = 1 / (2π × 3.162 × 10⁻³) ≈ 50.3 Hz."] }),
              num({ d: 1, points: 2, fr: "2° Calculez l'intensité efficace I₀ à la résonance, en A.", en: "2° Compute the rms current I₀ at resonance, in A.", ans: 2.2, sFr: ["À la résonance, l'impédance vaut Z = R.", "I₀ = U/R = 220/100 = 2,2 A."], sEn: ["At resonance the impedance is Z = R.", "I₀ = U/R = 220/100 = 2.2 A."] }),
              num({ d: 2, points: 2, fr: "3° Calculez le facteur de qualité Q du circuit (à 0,01 près).", en: "3° Compute the quality factor Q of the circuit (to 0.01).", ans: 1.581, tol: 0.01, sFr: ["Q = (1/R) √(L/C) = (1/100) √(0,5 / 2 × 10⁻⁵) = √25 000 / 100.", "Q ≈ 158,1 / 100 ≈ 1,58."], sEn: ["Q = (1/R) √(L/C) = (1/100) √(0.5 / 2 × 10⁻⁵) = √25,000 / 100.", "Q ≈ 158.1 / 100 ≈ 1.58."] }),
              tf({ d: 2, points: 2, fr: "4° Vrai ou faux : à la résonance, la tension efficace aux bornes du condensateur vaut Q × U.", en: "4° True or false: at resonance, the rms voltage across the capacitor equals Q × U.", ok: true, sFr: ["U_C = I₀ / (Cω₀) = U / (RCω₀) = Q × U, car Q = 1/(RCω₀). Vrai."], sEn: ["U_C = I₀ / (Cω₀) = U / (RCω₀) = Q × U, since Q = 1/(RCω₀). True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (16 points)",
        titleEn: "Part B – Assessment of skills (16 marks)",
        blocks: [
          {
            topic: "FS.PHY.GRAVITATION",
            titleFr: "Situation – Un satellite de télévision pour le Cameroun (16 points)",
            titleEn: "Situation – A television satellite for Cameroon (16 marks)",
            stemFr: "Une chaîne de télévision camerounaise loue un canal sur un satellite géostationnaire pour couvrir tout le pays. Données : constante de gravitation × masse de la Terre GM = 3,986 × 10¹⁴ m³·s⁻² ; rayon terrestre R = 6 370 km ; période de rotation de la Terre (jour sidéral) T = 86 164 s ; célérité des ondes c = 3 × 10⁵ km/s. On admet que le rayon de l'orbite géostationnaire est r = 42 164 km.",
            stemEn: "A Cameroonian TV channel rents a channel on a geostationary satellite to cover the whole country. Data: gravitational constant × Earth's mass GM = 3.986 × 10¹⁴ m³·s⁻²; Earth's radius R = 6,370 km; Earth's rotation period (sidereal day) T = 86,164 s; wave speed c = 3 × 10⁵ km/s. We admit that the geostationary orbit radius is r = 42,164 km.",
            questions: [
              num({ d: 2, points: 5, fr: "Tâche 1 : vérifiez par la troisième loi de Kepler que r ≈ 42 164 km, puis calculez l'altitude h du satellite, en km.", en: "Task 1: check with Kepler's third law that r ≈ 42,164 km, then compute the satellite's altitude h, in km.", ans: 35794, tol: 100, sFr: ["r³ = GM T² / (4π²) = 3,986 × 10¹⁴ × 86 164² / 39,48 ≈ 7,50 × 10²² m³, d'où r ≈ 4,216 × 10⁷ m.", "h = r − R = 42 164 − 6 370 = 35 794 km."], sEn: ["r³ = GM T² / (4π²) = 3.986 × 10¹⁴ × 86,164² / 39.48 ≈ 7.50 × 10²² m³, so r ≈ 4.216 × 10⁷ m.", "h = r − R = 42,164 − 6,370 = 35,794 km."] }),
              num({ d: 2, points: 5, fr: "Tâche 2 : calculez la vitesse du satellite sur son orbite, en m/s.", en: "Task 2: compute the satellite's orbital speed, in m/s.", ans: 3075, tol: 20, sFr: ["v = 2πr / T = 2π × 4,2164 × 10⁷ / 86 164.", "v ≈ 3 075 m/s (on vérifie aussi v = √(GM/r) ≈ 3 075 m/s)."], sEn: ["v = 2πr / T = 2π × 4.2164 × 10⁷ / 86,164.", "v ≈ 3,075 m/s (also v = √(GM/r) ≈ 3,075 m/s)."] }),
              essay({ d: 3, fr: "Tâche 3 : expliquez au directeur de la chaîne pourquoi un satellite géostationnaire convient à la diffusion télévisée, et estimez le retard d'un signal émis depuis Yaoundé et reçu à Maroua via le satellite (on prendra le trajet ≈ 2h).", en: "Task 3: explain to the channel's director why a geostationary satellite suits TV broadcasting, and estimate the delay of a signal sent from Yaoundé and received in Maroua via the satellite (take the path ≈ 2h).", rubric: crit(2, 3, 1), sFr: ["Le satellite tourne dans le plan de l'équateur, dans le même sens et avec la même période que la Terre : il paraît immobile, les antennes paraboliques restent fixes.", "Il voit en permanence tout le Cameroun, proche de l'équateur ; un seul satellite suffit.", "Retard : Δt = 2h / c = 2 × 35 794 / 300 000 ≈ 0,24 s, négligeable pour la télévision."], sEn: ["The satellite orbits in the equatorial plane, in the same direction and with the same period as the Earth: it looks still, so dishes stay fixed.", "It permanently sees the whole of Cameroon, close to the equator; one satellite is enough.", "Delay: Δt = 2h / c = 2 × 35,794 / 300,000 ≈ 0.24 s, negligible for television."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Chimie ─────────────────────────────
  paper({
    id: "paper-bac_c-chi-1",
    exam: "BAC_C",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Chimie, sujet type n° 1",
    titleEn: "Baccalaureate C – Chemistry, model paper no. 1",
    durationMin: 180,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "FS.CHI.ALCOOLS",
            titleFr: "Exercice 1 – Évaluation des savoirs : alcools et composés carbonylés (8 points)",
            titleEn: "Exercise 1 – Knowledge: alcohols and carbonyl compounds (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Le butan-2-ol CH₃–CHOH–CH₂–CH₃ est un alcool :", en: "1° Butan-2-ol CH₃–CHOH–CH₂–CH₃ is:", c: [{ fr: "secondaire", en: "a secondary alcohol" }, { fr: "primaire", en: "a primary alcohol" }, { fr: "tertiaire", en: "a tertiary alcohol" }, { fr: "un phénol", en: "a phenol" }], ok: 0, sFr: ["Le carbone fonctionnel porte deux atomes de carbone : alcool secondaire."], sEn: ["The functional carbon is bonded to two carbon atoms: secondary alcohol."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : l'oxydation ménagée d'un alcool tertiaire donne une cétone.", en: "2° True or false: mild oxidation of a tertiary alcohol gives a ketone.", ok: false, sFr: ["Un alcool tertiaire ne subit pas d'oxydation ménagée ; c'est l'alcool secondaire qui donne une cétone. Faux."], sEn: ["A tertiary alcohol does not undergo mild oxidation; a secondary alcohol gives a ketone. False."] }),
              mcq({ d: 2, points: 2, fr: "3° Un composé donne un précipité jaune avec la DNPH et ne réagit pas avec le réactif de Tollens. C'est :", en: "3° A compound gives a yellow precipitate with DNPH and does not react with Tollens' reagent. It is:", c: [{ fr: "une cétone", en: "a ketone" }, { fr: "un aldéhyde", en: "an aldehyde" }, { fr: "un acide carboxylique", en: "a carboxylic acid" }, { fr: "un alcool", en: "an alcohol" }], ok: 0, sFr: ["DNPH positive : groupe carbonyle ; Tollens négatif : pas d'aldéhyde. C'est une cétone."], sEn: ["Positive DNPH: carbonyl group; negative Tollens: not an aldehyde. It is a ketone."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la masse molaire de l'éthanol C₂H₆O, en g/mol (C = 12, H = 1, O = 16).", en: "4° Compute the molar mass of ethanol C₂H₆O, in g/mol (C = 12, H = 1, O = 16).", ans: 46, sFr: ["M = 2 × 12 + 6 × 1 + 16 = 46 g/mol."], sEn: ["M = 2 × 12 + 6 × 1 + 16 = 46 g/mol."] }),
            ],
          },
          {
            topic: "CHI.ACIDE_BASE",
            titleFr: "Exercice 2 – Application des savoirs : solution d'acide éthanoïque (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: ethanoic acid solution (8 marks)",
            stemFr: "Une solution d'acide éthanoïque de concentration C = 1,0 × 10⁻² mol/L a un pH de 3,4 à 25 °C.",
            stemEn: "An ethanoic acid solution of concentration C = 1.0 × 10⁻² mol/L has a pH of 3.4 at 25 °C.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez [H₃O⁺], en 10⁻⁴ mol/L (à 0,02 près).", en: "1° Compute [H₃O⁺], in 10⁻⁴ mol/L (to 0.02).", ans: 3.98, tol: 0.02, sFr: ["[H₃O⁺] = 10^(−pH) = 10^(−3,4).", "[H₃O⁺] ≈ 3,98 × 10⁻⁴ mol/L."], sEn: ["[H₃O⁺] = 10^(−pH) = 10^(−3.4).", "[H₃O⁺] ≈ 3.98 × 10⁻⁴ mol/L."] }),
              num({ d: 2, points: 2, fr: "2° On admet [H₃O⁺] = 3,98 × 10⁻⁴ mol/L. Calculez le coefficient d'ionisation α de l'acide, en % (à 0,05 près).", en: "2° We admit [H₃O⁺] = 3.98 × 10⁻⁴ mol/L. Compute the degree of ionisation α of the acid, in % (to 0.05).", ans: 3.98, tol: 0.05, sFr: ["α = [CH₃COO⁻]/C = [H₃O⁺]/C.", "α = 3,98 × 10⁻⁴ / 10⁻² ≈ 3,98 %."], sEn: ["α = [CH₃COO⁻]/C = [H₃O⁺]/C.", "α = 3.98 × 10⁻⁴ / 10⁻² ≈ 3.98%."] }),
              num({ d: 3, points: 2, fr: "3° Avec [H₃O⁺] = 3,98 × 10⁻⁴ mol/L, calculez le pKa du couple CH₃COOH/CH₃COO⁻ (à 0,03 près).", en: "3° With [H₃O⁺] = 3.98 × 10⁻⁴ mol/L, compute the pKa of the CH₃COOH/CH₃COO⁻ pair (to 0.03).", ans: 4.78, tol: 0.03, sFr: ["Ka = [H₃O⁺]² / (C − [H₃O⁺]) = (3,98 × 10⁻⁴)² / 9,60 × 10⁻³ ≈ 1,65 × 10⁻⁵.", "pKa = −log Ka ≈ 4,78."], sEn: ["Ka = [H₃O⁺]² / (C − [H₃O⁺]) = (3.98 × 10⁻⁴)² / 9.60 × 10⁻³ ≈ 1.65 × 10⁻⁵.", "pKa = −log Ka ≈ 4.78."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : l'acide éthanoïque est un acide faible, car le pH de la solution est supérieur à −log C = 2.", en: "4° True or false: ethanoic acid is a weak acid, because the pH of the solution is greater than −log C = 2.", ok: true, sFr: ["Un acide fort donnerait pH = −log C = 2 ; ici pH = 3,4 > 2 : l'acide est partiellement ionisé, donc faible. Vrai."], sEn: ["A strong acid would give pH = −log C = 2; here pH = 3.4 > 2: the acid is partly ionised, hence weak. True."] }),
            ],
          },
          {
            topic: "FS.CHI.CINETIQUE",
            titleFr: "Exercice 3 – Utilisation des savoirs : décomposition de l'eau oxygénée (8 points)",
            titleEn: "Exercise 3 – Using knowledge: decomposition of hydrogen peroxide (8 marks)",
            stemFr: "On suit la décomposition de l'eau oxygénée H₂O₂ à température constante. Mesures : t = 0 min : [H₂O₂] = 0,080 mol/L ; t = 10 min : 0,040 mol/L ; t = 20 min : 0,020 mol/L ; t = 30 min : 0,010 mol/L. La courbe ci-dessous représente ces mesures ([H₂O₂] en mmol/L ; 1 mmol/L = 0,001 mol/L).",
            stemEn: "The decomposition of hydrogen peroxide H₂O₂ is followed at constant temperature. Data: t = 0 min: [H₂O₂] = 0.080 mol/L; t = 10 min: 0.040 mol/L; t = 20 min: 0.020 mol/L; t = 30 min: 0.010 mol/L. The graph below shows these measurements ([H₂O₂] in mmol/L; 1 mmol/L = 0.001 mol/L).",
            figure: F_H2O2,
            questions: [
              num({ d: 1, points: 2, fr: "1° Déterminez le temps de demi-réaction t½, en minutes.", en: "1° Find the half-reaction time t½, in minutes.", ans: 10, sFr: ["[H₂O₂] passe de 0,080 à 0,040 mol/L, la moitié, en 10 min : t½ = 10 min."], sEn: ["[H₂O₂] falls from 0.080 to 0.040 mol/L, half, in 10 min: t½ = 10 min."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la vitesse moyenne de disparition de H₂O₂ entre 0 et 10 min, en mol·L⁻¹·min⁻¹.", en: "2° Compute the mean rate of disappearance of H₂O₂ between 0 and 10 min, in mol·L⁻¹·min⁻¹.", ans: 0.004, tol: 0.0001, sFr: ["v = −Δ[H₂O₂]/Δt = (0,080 − 0,040)/10.", "v = 0,004 mol·L⁻¹·min⁻¹."], sEn: ["v = −Δ[H₂O₂]/Δt = (0.080 − 0.040)/10.", "v = 0.004 mol·L⁻¹·min⁻¹."] }),
              mcq({ d: 1, points: 2, fr: "3° Si l'on refait l'expérience à une température plus élevée :", en: "3° If the experiment is repeated at a higher temperature:", c: [{ fr: "la réaction est plus rapide", en: "the reaction is faster" }, { fr: "la réaction est plus lente", en: "the reaction is slower" }, { fr: "la vitesse ne change pas", en: "the rate does not change" }, { fr: "la réaction n'a plus lieu", en: "the reaction no longer occurs" }], ok: 0, sFr: ["La température est un facteur cinétique : son augmentation accélère la réaction."], sEn: ["Temperature is a kinetic factor: raising it speeds up the reaction."] }),
              num({ d: 2, points: 2, fr: "4° La concentration est divisée par 2 toutes les 10 min. Prévoyez [H₂O₂] à t = 40 min, en mol/L.", en: "4° The concentration halves every 10 min. Predict [H₂O₂] at t = 40 min, in mol/L.", ans: 0.005, tol: 0.0001, sFr: ["[H₂O₂](40) = 0,010 / 2.", "[H₂O₂](40) = 0,005 mol/L."], sEn: ["[H₂O₂](40) = 0.010 / 2.", "[H₂O₂](40) = 0.005 mol/L."] }),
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
            titleFr: "Situation 1 – Le vinaigre du marché (8 points)",
            titleEn: "Situation 1 – The market vinegar (8 marks)",
            stemFr: "Un vinaigre vendu au marché Mfoundi porte l'étiquette « 8° ». Au laboratoire, on dilue ce vinaigre 10 fois. On dose V = 10 mL de la solution diluée par la soude de concentration C_b = 0,10 mol/L ; l'équivalence est obtenue pour V_E = 12 mL. Le degré d'un vinaigre est la masse, en grammes, d'acide éthanoïque (M = 60 g/mol) dans 100 g de vinaigre ; on assimile 100 g de vinaigre à 100 mL. Le montage du dosage est schématisé sur la figure ci-dessous.",
            stemEn: "A vinegar sold at Mfoundi market is labelled “8°”. In the lab, this vinegar is diluted 10 times. V = 10 mL of the diluted solution is titrated with sodium hydroxide of concentration C_b = 0.10 mol/L; equivalence occurs at V_E = 12 mL. The degree of a vinegar is the mass, in grams, of ethanoic acid (M = 60 g/mol) in 100 g of vinegar; 100 g of vinegar is taken as 100 mL. The titration set-up is shown in the figure below.",
            figure: F_DOSAGE_VIN,
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez la concentration molaire en acide éthanoïque du vinaigre commercial, en mol/L.", en: "Task 1: compute the molar concentration of ethanoic acid in the commercial vinegar, in mol/L.", ans: 1.2, tol: 0.01, sFr: ["À l'équivalence : C_a V = C_b V_E, d'où C_a = 0,10 × 12 / 10 = 0,12 mol/L (solution diluée).", "Vinaigre commercial : C = 10 × 0,12 = 1,2 mol/L."], sEn: ["At equivalence: C_a V = C_b V_E, so C_a = 0.10 × 12 / 10 = 0.12 mol/L (diluted solution).", "Commercial vinegar: C = 10 × 0.12 = 1.2 mol/L."] }),
              essay({ d: 2, fr: "Tâche 2 : l'étiquette « 8° » est-elle honnête ? Justifiez par un calcul et rédigez un avis pour l'association des consommateurs.", en: "Task 2: is the “8°” label honest? Justify with a calculation and write an opinion for the consumers' association.", rubric: crit(1, 2, 1), sFr: ["Masse d'acide dans 1 L : 1,2 × 60 = 72 g, soit 7,2 g dans 100 mL : le vinaigre fait 7,2°.", "L'écart avec 8° est de 0,8°, soit 10 % de moins que l'étiquette.", "Avis : l'étiquette surestime l'acidité ; demander au producteur de corriger l'étiquette ou la composition."], sEn: ["Mass of acid in 1 L: 1.2 × 60 = 72 g, i.e. 7.2 g in 100 mL: the vinegar is 7.2°.", "The gap with 8° is 0.8°, i.e. 10% below the label.", "Opinion: the label overstates the acidity; ask the producer to correct the label or the composition."] }),
            ],
          },
          {
            topic: "FS.CHI.ESTERS",
            titleFr: "Situation 2 – Le savon à l'huile de palme (8 points)",
            titleEn: "Situation 2 – Palm-oil soap (8 marks)",
            stemFr: "Un groupe de femmes d'Edéa fabrique du savon à partir de 10 kg d'huile de palme, assimilée à de la palmitine (M = 806 g/mol). Équation : palmitine + 3 NaOH → 3 palmitate de sodium (M = 278 g/mol) + glycérol. Le rendement de leur fabrication est de 80 %.",
            stemEn: "A women's group in Edéa makes soap from 10 kg of palm oil, taken as palmitin (M = 806 g/mol). Equation: palmitin + 3 NaOH → 3 sodium palmitate (M = 278 g/mol) + glycerol. The yield of their process is 80%.",
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez la masse de savon obtenue, en kg (à 0,05 près).", en: "Task 1: compute the mass of soap obtained, in kg (to 0.05).", ans: 8.28, tol: 0.05, sFr: ["n(palmitine) = 10 000 / 806 ≈ 12,41 mol, d'où n(savon) théorique = 3 × 12,41 ≈ 37,22 mol.", "m = 0,80 × 37,22 × 278 ≈ 8 278 g ≈ 8,28 kg."], sEn: ["n(palmitin) = 10,000 / 806 ≈ 12.41 mol, so theoretical n(soap) = 3 × 12.41 ≈ 37.22 mol.", "m = 0.80 × 37.22 × 278 ≈ 8,278 g ≈ 8.28 kg."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez au groupe pourquoi on ajoute de l'eau salée en fin de fabrication (relargage) et comment le savon enlève les taches de graisse.", en: "Task 2: explain to the group why salt water is added at the end (salting out) and how soap removes grease stains.", rubric: crit(1, 2, 1), sFr: ["Le savon est peu soluble dans l'eau salée : le relargage le fait précipiter et le sépare du glycérol et de la soude en excès.", "L'ion carboxylate a une tête hydrophile (–COO⁻) et une longue queue hydrophobe : il est amphiphile.", "Les queues s'enfoncent dans la graisse, les têtes restent dans l'eau : des micelles se forment et emportent la graisse au rinçage."], sEn: ["Soap is poorly soluble in salt water: salting out makes it precipitate and separates it from glycerol and excess alkali.", "The carboxylate ion has a hydrophilic head (–COO⁻) and a long hydrophobic tail: it is amphiphilic.", "Tails go into the grease, heads stay in water: micelles form and carry the grease away when rinsing."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Philosophie ─────────────────────────────
  paper({
    id: "paper-bac_c-philo-1",
    exam: "BAC_C",
    subject: "PHILO",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Philosophie, sujet type n° 1",
    titleEn: "Baccalaureate C – Philosophy, model paper no. 1",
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
              mcq({ d: 1, points: 1, fr: "1° En épistémologie, une hypothèse est :", en: "1° In epistemology, a hypothesis is:", c: [{ fr: "une explication provisoire à soumettre à l'épreuve des faits", en: "a provisional explanation to be tested against facts" }, { fr: "une vérité démontrée", en: "a proven truth" }, { fr: "une simple opinion personnelle", en: "a mere personal opinion" }, { fr: "un fait observé", en: "an observed fact" }], ok: 0, sFr: ["L'hypothèse est une réponse anticipée, provisoire, que l'expérience doit confirmer ou infirmer."], sEn: ["A hypothesis is an anticipated, provisional answer that experiment must confirm or refute."] }),
              mcq({ d: 1, points: 1, fr: "2° Le dogmatisme désigne :", en: "2° Dogmatism means:", c: [{ fr: "l'attitude qui tient ses affirmations pour certaines sans les examiner", en: "the attitude of holding one's claims as certain without examining them" }, { fr: "le doute méthodique", en: "methodical doubt" }, { fr: "la méthode expérimentale", en: "the experimental method" }, { fr: "le refus de toute croyance", en: "the refusal of any belief" }], ok: 0, sFr: ["Le dogmatique affirme sans soumettre ses thèses à la critique."], sEn: ["The dogmatist asserts without submitting claims to criticism."] }),
              mcq({ d: 2, points: 1, fr: "3° Selon le critère de réfutabilité, une théorie est scientifique si :", en: "3° According to the falsifiability criterion, a theory is scientific if:", c: [{ fr: "elle peut en principe être contredite par une expérience", en: "it could in principle be contradicted by an experiment" }, { fr: "elle ne peut jamais être contredite", en: "it can never be contradicted" }, { fr: "elle est acceptée par la majorité", en: "it is accepted by the majority" }, { fr: "elle est ancienne", en: "it is old" }], ok: 0, sFr: ["Une théorie scientifique prend le risque d'être démentie par les faits ; ce qui ne peut jamais l'être sort de la science."], sEn: ["A scientific theory takes the risk of being refuted by facts; what never can be lies outside science."] }),
            ],
          },
          {
            topic: "FL.PHILO.TEXTE",
            titleFr: "Exercice 2 – Questions sur le texte (6 points)",
            titleEn: "Exercise 2 – Questions on the text (6 marks)",
            stemFr: "Texte : « Le savant n'est pas celui qui voit plus que les autres, mais celui qui sait ce qu'il cherche. Une observation sans question reste muette : le ciel nocturne a été contemplé pendant des millénaires avant que l'on ne se demande pourquoi certaines étoiles semblaient errer. C'est l'hypothèse qui rend le regard fécond, et c'est l'expérience qui la met à l'épreuve. Ainsi la science ne ramasse pas les faits comme on ramasse des cailloux ; elle les construit en les interrogeant. Mais cette puissance a sa limite : une théorie n'est jamais établie pour toujours ; elle demeure valable tant qu'aucun fait ne vient la contredire. »",
            stemEn: "Text: “The scientist is not the one who sees more than others, but the one who knows what he is looking for. An observation without a question remains silent: the night sky was gazed at for millennia before anyone asked why some stars seemed to wander. It is the hypothesis that makes the gaze fruitful, and it is the experiment that puts it to the test. Thus science does not pick up facts as one picks up pebbles; it builds them by questioning them. But this power has its limit: a theory is never established for ever; it remains valid as long as no fact contradicts it.”",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quel est le thème du texte ?", en: "1° What is the theme of the text?", c: [{ fr: "Le rôle de l'hypothèse dans la connaissance scientifique", en: "The role of hypothesis in scientific knowledge" }, { fr: "La beauté du ciel nocturne", en: "The beauty of the night sky" }, { fr: "L'histoire de l'astronomie africaine", en: "The history of African astronomy" }, { fr: "L'inutilité de l'observation", en: "The uselessness of observation" }], ok: 0, sFr: ["Le texte porte sur la manière dont la science construit ses faits grâce à l'hypothèse."], sEn: ["The text deals with how science builds its facts through hypothesis."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Quelle est la thèse de l'auteur ?", en: "2° What is the author's thesis?", c: [{ fr: "Les faits scientifiques sont construits par un regard guidé par l'hypothèse", en: "Scientific facts are built by a gaze guided by hypothesis" }, { fr: "La science se contente d'enregistrer ce que l'on voit", en: "Science merely records what is seen" }, { fr: "Une théorie scientifique est définitive", en: "A scientific theory is final" }, { fr: "L'expérience est inutile en science", en: "Experiment is useless in science" }], ok: 0, sFr: ["Thèse : « la science ne ramasse pas les faits… elle les construit en les interrogeant »."], sEn: ["Thesis: “science does not pick up facts… it builds them by questioning them”."] }),
              tf({ d: 1, points: 1.5, fr: "3° Vrai ou faux : selon l'auteur, une théorie scientifique est prouvée une fois pour toutes.", en: "3° True or false: according to the author, a scientific theory is proven once and for all.", ok: false, sFr: ["Le texte dit l'inverse : une théorie « demeure valable tant qu'aucun fait ne vient la contredire ». Faux."], sEn: ["The text says the opposite: a theory “remains valid as long as no fact contradicts it”. False."] }),
              essay({ d: 2, fr: "4° Expliquez en quelques lignes la phrase : « Une observation sans question reste muette. »", en: "4° Explain in a few lines the sentence: “An observation without a question remains silent.”", rubric: [["sens", "Sens de la phrase restitué", "Meaning of the sentence rendered", 1], ["exemple", "Exemple pertinent", "Relevant example", 0.5]], sFr: ["Observer sans savoir ce que l'on cherche ne produit aucune connaissance : le fait ne « parle » que si on l'interroge.", "Exemple : des siècles d'observation du ciel n'ont rien expliqué tant qu'on ne s'est pas demandé pourquoi les planètes errent."], sEn: ["Observing without knowing what one seeks produces no knowledge: a fact only “speaks” when questioned.", "Example: centuries of sky-watching explained nothing until people asked why the planets wander."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences : dissertation en tâches (9 points + 2 points de présentation)",
        titleEn: "Part B – Assessment of skills: essay in tasks (9 marks + 2 marks for presentation)",
        blocks: [
          {
            topic: "FL.PHILO.DISSERTATION",
            titleFr: "Sujet – « La science peut-elle tout expliquer ? » (11 points)",
            titleEn: "Topic – “Can science explain everything?” (11 marks)",
            stemFr: "Votre cousin, élève ingénieur, affirme que « tout ce qui ne se mesure pas n'existe pas ». Votre grand-mère, elle, pense que la science ne dira jamais pourquoi nous aimons ni pourquoi nous mourons. Vous rédigez une dissertation sur le sujet : « La science peut-elle tout expliquer ? »",
            stemEn: "Your cousin, an engineering student, claims that “whatever cannot be measured does not exist”. Your grandmother thinks science will never say why we love or why we die. You write an essay on the topic: “Can science explain everything?”",
            questions: [
              essay({ d: 2, fr: "Tâche 1 : rédigez l'introduction (définition des termes, problème, plan annoncé).", en: "Task 1: write the introduction (definition of terms, problem, outline).", rubric: [["termes", "Définition des termes clés (science, expliquer, tout)", "Definition of key terms (science, explain, everything)", 1], ["probleme", "Problème clairement posé", "Problem clearly stated", 1.5], ["plan", "Plan annoncé", "Outline announced", 0.5]], sFr: ["Science : savoir méthodique et vérifiable ; expliquer : rendre raison d'un phénomène par ses causes ou ses lois.", "Problème : la méthode scientifique, si féconde, peut-elle rendre compte de tout le réel, y compris du sens, des valeurs et de la conscience ?", "Plan : I. la puissance explicative de la science ; II. ses limites ; III. une complémentarité des savoirs."], sEn: ["Science: methodical, testable knowledge; explain: account for a phenomenon by its causes or laws.", "Problem: can the scientific method, so fruitful, account for all reality, including meaning, values and consciousness?", "Outline: I. the explanatory power of science; II. its limits; III. complementary forms of knowledge."] }),
              essay({ d: 3, fr: "Tâche 2 : rédigez le développement en deux ou trois parties argumentées, avec des exemples.", en: "Task 2: write the body in two or three argued parts, with examples.", rubric: [["arguments", "Arguments pertinents et articulés", "Relevant, linked arguments", 2], ["exemples", "Exemples précis", "Precise examples", 1], ["references", "Références philosophiques maîtrisées", "Command of philosophical references", 1]], sFr: ["I. La science explique de plus en plus : médecine, astronomie, génétique ; elle remplace les explications magiques (Comte, état positif).", "II. Elle a des limites : ses théories sont provisoires (Popper) ; elle dit le « comment », pas le « pourquoi » ultime ; elle ne fonde ni les valeurs ni le sens de la vie.", "III. D'autres savoirs (philosophie, art, sagesse africaine) éclairent ce qu'elle ne mesure pas ; la science gagne à rester humble."], sEn: ["I. Science explains more and more: medicine, astronomy, genetics; it replaces magical explanations (Comte's positive stage).", "II. It has limits: its theories are provisional (Popper); it says “how”, not the ultimate “why”; it grounds neither values nor the meaning of life.", "III. Other forms of knowledge (philosophy, art, African wisdom) shed light on what it cannot measure; science gains by staying humble."] }),
              essay({ d: 2, fr: "Tâche 3 : rédigez la conclusion (bilan et ouverture). La présentation de la copie est notée ici.", en: "Task 3: write the conclusion (summary and opening). The presentation of the paper is marked here.", rubric: [["bilan", "Bilan qui répond au problème", "Summary that answers the problem", 1], ["ouverture", "Ouverture pertinente", "Relevant opening", 1], ["presentation", "Présentation : lisibilité, orthographe, paragraphes", "Presentation: legibility, spelling, paragraphs", 2]], sFr: ["Bilan : la science explique beaucoup et toujours plus, mais pas tout ; elle laisse hors de son champ le sens et les valeurs.", "Ouverture : faut-il alors encadrer la science par une éthique ?"], sEn: ["Summary: science explains much and ever more, but not everything; meaning and values lie outside its field.", "Opening: should science then be framed by ethics?"] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Langue française ─────────────────────────────
  paper({
    id: "paper-bac_c-fr-1",
    exam: "BAC_C",
    subject: "FR",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Langue française, sujet type n° 1",
    titleEn: "Baccalaureate C – French language, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (15 points)",
        titleEn: "Part A – Assessment of resources (15 marks)",
        blocks: [
          {
            topic: "FL.FR.COMMUNICATION",
            titleFr: "Rubrique 1 – Compréhension du texte (5 points)",
            titleEn: "Section 1 – Understanding the text (5 marks)",
            stemFr: "Texte : « Chaque matin, bien avant que le soleil ne franchisse les collines, le marché de Mokolo s'éveille. Les vendeuses de légumes déchargent leurs paniers en riant, tandis que les porteurs, le dos courbé sous des sacs de riz, se frayent un passage dans les allées étroites. On dirait une fourmilière immense, où chacun connaît sa tâche sans qu'aucun chef ne la lui dicte. Pourtant, derrière ce vacarme joyeux se cache une organisation patiente : les prix se négocient, les crédits se consentent sur parole, et la confiance tient lieu de contrat. Qui oserait prétendre que ce désordre apparent n'obéit à aucune règle ? Le marché est une école : on y apprend à compter, à convaincre et, surtout, à écouter l'autre. Si nos villes savaient s'inspirer de cette solidarité, elles seraient sans doute plus humaines. »",
            stemEn: "Text (French language paper; the questions refer to the French text): “Chaque matin, bien avant que le soleil ne franchisse les collines, le marché de Mokolo s'éveille. Les vendeuses de légumes déchargent leurs paniers en riant, tandis que les porteurs, le dos courbé sous des sacs de riz, se frayent un passage dans les allées étroites. On dirait une fourmilière immense, où chacun connaît sa tâche sans qu'aucun chef ne la lui dicte. Pourtant, derrière ce vacarme joyeux se cache une organisation patiente : les prix se négocient, les crédits se consentent sur parole, et la confiance tient lieu de contrat. Qui oserait prétendre que ce désordre apparent n'obéit à aucune règle ? Le marché est une école : on y apprend à compter, à convaincre et, surtout, à écouter l'autre. Si nos villes savaient s'inspirer de cette solidarité, elles seraient sans doute plus humaines.” (Summary: every morning Mokolo market in Yaoundé wakes up; behind its noisy disorder lies a patient organisation based on trust; the market is a school of life and of solidarity.)",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Quel est le thème du texte ?", en: "1° What is the theme of the text?", c: [{ fr: "La vie et l'organisation d'un marché populaire", en: "The life and organisation of a popular market" }, { fr: "La pauvreté des porteurs", en: "The poverty of porters" }, { fr: "La culture du riz", en: "Rice farming" }, { fr: "Les embouteillages de Yaoundé", en: "Traffic jams in Yaoundé" }], ok: 0, sFr: ["Le texte décrit le marché de Mokolo et l'ordre caché qui le régit."], sEn: ["The text describes Mokolo market and the hidden order that governs it."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Comment le texte est-il construit ?", en: "2° How is the text organised?", c: [{ fr: "Une description, puis une réflexion qui défend une thèse", en: "A description, then a reflection defending a thesis" }, { fr: "Un récit au passé avec des dialogues", en: "A past-tense narrative with dialogue" }, { fr: "Une suite de consignes", en: "A series of instructions" }, { fr: "Un portrait d'un seul personnage", en: "A portrait of a single character" }], ok: 0, sFr: ["Les trois premières phrases décrivent ; à partir de « Pourtant », l'auteur argumente et conclut sur une leçon."], sEn: ["The first three sentences describe; from “Pourtant”, the author argues and draws a lesson."] }),
              tf({ d: 1, points: 1, fr: "3° Vrai ou faux : selon l'auteur, le marché fonctionne sans aucune règle.", en: "3° True or false: according to the author, the market works without any rules.", ok: false, sFr: ["L'auteur parle d'une « organisation patiente » et nie que ce « désordre apparent » n'obéisse à aucune règle. Faux."], sEn: ["The author speaks of a “patient organisation” and denies that this “apparent disorder” follows no rule. False."] }),
              mcq({ d: 2, points: 1.5, fr: "4° Quelle est la thèse défendue dans le texte ?", en: "4° What thesis does the text defend?", c: [{ fr: "Le marché est une école de solidarité dont les villes devraient s'inspirer", en: "The market is a school of solidarity that cities should learn from" }, { fr: "Les marchés doivent être fermés pour leur bruit", en: "Markets should be closed for their noise" }, { fr: "Il faut nommer un chef dans chaque marché", en: "Every market needs a chief" }, { fr: "Le crédit sur parole est dangereux", en: "Credit on one's word is dangerous" }], ok: 0, sFr: ["Dernières phrases : « Le marché est une école… Si nos villes savaient s'inspirer de cette solidarité… »."], sEn: ["Last sentences: “Le marché est une école… Si nos villes savaient s'inspirer de cette solidarité…”."] }),
            ],
          },
          {
            topic: "FL.FR.STYLISTIQUE",
            titleFr: "Rubrique 2 – Vocabulaire et stylistique (5 points)",
            titleEn: "Section 2 – Vocabulary and stylistics (5 marks)",
            stemFr: "Les questions portent sur le texte de la rubrique 1.",
            stemEn: "The questions refer to the text of section 1.",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° « On dirait une fourmilière immense » est :", en: "1° “On dirait une fourmilière immense” is:", c: [{ fr: "une comparaison", en: "a simile" }, { fr: "une métonymie", en: "a metonymy" }, { fr: "une antithèse", en: "an antithesis" }, { fr: "une litote", en: "a litotes" }], ok: 0, sFr: ["Le marché est rapproché d'une fourmilière grâce à l'outil de comparaison « on dirait »."], sEn: ["The market is likened to an anthill with the comparison marker “on dirait”."] }),
              mcq({ d: 1, points: 1.5, fr: "2° « Qui oserait prétendre que ce désordre apparent n'obéit à aucune règle ? » est :", en: "2° “Qui oserait prétendre que ce désordre apparent n'obéit à aucune règle ?” is:", c: [{ fr: "une question rhétorique", en: "a rhetorical question" }, { fr: "une vraie demande d'information", en: "a genuine request for information" }, { fr: "une hyperbole", en: "a hyperbole" }, { fr: "une énumération", en: "an enumeration" }], ok: 0, sFr: ["La réponse est sous-entendue (« personne ») : la question sert à convaincre, c'est une question rhétorique."], sEn: ["The answer is implied (“nobody”): the question serves to persuade, so it is rhetorical."] }),
              mcq({ d: 1, points: 1, fr: "3° Dans « la confiance tient lieu de contrat », « tenir lieu de » signifie :", en: "3° In “la confiance tient lieu de contrat”, “tenir lieu de” means:", c: [{ fr: "remplacer", en: "to replace" }, { fr: "s'opposer à", en: "to oppose" }, { fr: "signer", en: "to sign" }, { fr: "détruire", en: "to destroy" }], ok: 0, sFr: ["La confiance remplace le contrat écrit."], sEn: ["Trust replaces the written contract."] }),
              mcq({ d: 2, points: 1.5, fr: "4° Quel registre domine dans le portrait que l'auteur fait du marché ?", en: "4° Which register dominates the author's portrait of the market?", c: [{ fr: "Laudatif (éloge)", en: "Laudatory (praise)" }, { fr: "Tragique", en: "Tragic" }, { fr: "Polémique contre les vendeuses", en: "Polemical against the sellers" }, { fr: "Fantastique", en: "Fantastic" }], ok: 0, sFr: ["« vacarme joyeux », « organisation patiente », « école », « solidarité » : l'auteur fait l'éloge du marché."], sEn: ["“vacarme joyeux”, “organisation patiente”, “école”, “solidarité”: the author praises the market."] }),
            ],
          },
          {
            topic: "FL.FR.MORPHOSYNTAXE",
            titleFr: "Rubrique 3 – Grammaire : valeurs des temps et des modes (5 points)",
            titleEn: "Section 3 – Grammar: tenses and moods (5 marks)",
            stemFr: "Les questions portent sur le texte de la rubrique 1.",
            stemEn: "The questions refer to the text of section 1.",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Dans « avant que le soleil ne franchisse », le verbe est au :", en: "1° In “avant que le soleil ne franchisse”, the verb is in the:", c: [{ fr: "subjonctif présent", en: "present subjunctive" }, { fr: "indicatif présent", en: "present indicative" }, { fr: "conditionnel présent", en: "present conditional" }, { fr: "passé simple", en: "simple past" }], ok: 0, sFr: ["« avant que » est toujours suivi du subjonctif : franchisse."], sEn: ["“avant que” always takes the subjunctive: franchisse."] }),
              mcq({ d: 2, points: 1, fr: "2° Quelle est la valeur du présent dans « le marché de Mokolo s'éveille » ?", en: "2° What is the value of the present in “le marché de Mokolo s'éveille”?", c: [{ fr: "Présent d'habitude", en: "Habitual present" }, { fr: "Présent de vérité générale", en: "Present of general truth" }, { fr: "Présent de narration", en: "Narrative present" }, { fr: "Futur proche", en: "Near future" }], ok: 0, sFr: ["« Chaque matin » indique une action qui se répète : présent d'habitude."], sEn: ["“Chaque matin” shows a repeated action: habitual present."] }),
              mcq({ d: 2, points: 1.5, fr: "3° « Si nos villes savaient…, elles seraient… » exprime :", en: "3° “Si nos villes savaient…, elles seraient…” expresses:", c: [{ fr: "une hypothèse non réalisée dans le présent (irréel du présent)", en: "a hypothesis not fulfilled in the present (present unreal)" }, { fr: "un ordre", en: "an order" }, { fr: "un fait passé certain", en: "a certain past fact" }, { fr: "une condition déjà réalisée", en: "a condition already fulfilled" }], ok: 0, sFr: ["Si + imparfait, conditionnel présent : hypothèse contraire à la réalité actuelle."], sEn: ["Si + imperfect, present conditional: hypothesis contrary to present reality."] }),
              tf({ d: 1, points: 1.5, fr: "4° Vrai ou faux : « se frayent » est au présent de l'indicatif.", en: "4° True or false: “se frayent” is in the present indicative.", ok: true, sFr: ["Verbe se frayer, 3ᵉ personne du pluriel, présent de l'indicatif (ils se frayent). Vrai."], sEn: ["Verb se frayer, 3rd person plural, present indicative (ils se frayent). True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (5 points)",
        titleEn: "Part B – Assessment of skills (5 marks)",
        blocks: [
          {
            topic: "FL.FR.COMMUNICATION",
            titleFr: "Rubrique 4 – Production écrite (5 points)",
            titleEn: "Section 4 – Writing (5 marks)",
            stemFr: "Le conseil municipal envisage de remplacer le vieux marché de votre quartier par un centre commercial moderne.",
            stemEn: "The town council plans to replace the old market in your neighbourhood with a modern shopping centre.",
            questions: [
              essay({ d: 2, fr: "En un paragraphe argumentatif d'une quinzaine de lignes, dites si le marché traditionnel est encore « une école de la vie ». Utilisez au moins un connecteur logique d'opposition et un exemple tiré de votre expérience.", en: "In an argumentative paragraph of about fifteen lines (in French), say whether the traditional market is still “a school of life”. Use at least one linking word of contrast and one example from your own experience.", rubric: [["these", "Thèse claire et arguments pertinents", "Clear thesis and relevant arguments", 2], ["exemple", "Exemple personnel bien exploité", "Well-used personal example", 1], ["langue", "Correction de la langue et connecteurs", "Correct language and linking words", 1.5], ["presentation", "Présentation", "Presentation", 0.5]], sFr: ["Thèse : oui, le marché reste une école de négociation, de calcul et de relations humaines.", "Argument et opposition : certes le centre commercial est plus propre, mais il remplace la parole par l'étiquette de prix.", "Exemple : marchander le prix des tomates avec une vendeuse apprend à calculer vite et à rester poli."], sEn: ["Thesis: yes, the market remains a school of bargaining, arithmetic and human relations.", "Argument and contrast: admittedly the shopping centre is cleaner, but it replaces talk with a price tag.", "Example: bargaining over tomatoes with a seller teaches quick arithmetic and politeness."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Anglais ─────────────────────────────
  paper({
    id: "paper-bac_c-ang-1",
    exam: "BAC_C",
    subject: "ANG",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Anglais, sujet type n° 1",
    titleEn: "Baccalaureate C – English, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Section A – Grammaire (10 points)",
        titleEn: "Section A – Grammar (10 marks)",
        blocks: [
          {
            topic: "FL.ANG.TENSES",
            titleFr: "Exercice 1 – Temps et formes verbales (5 points)",
            titleEn: "Exercise 1 – Tenses and verb forms (5 marks)",
            stemFr: "Choisissez la forme qui complète correctement chaque phrase.",
            stemEn: "Choose the form that correctly completes each sentence.",
            questions: [
              mcq({ d: 1, points: 1, fr: "« By the time the bus arrived, we ___ for two hours. »", en: "“By the time the bus arrived, we ___ for two hours.”", c: ["had been waiting", "have waited", "are waiting", "will wait"], ok: 0, sFr: ["Action en cours avant un repère passé : past perfect continuous."], sEn: ["Action in progress before a past reference point: past perfect continuous."] }),
              mcq({ d: 1, points: 1, fr: "« She ___ in Bamenda since 2019. »", en: "“She ___ in Bamenda since 2019.”", c: ["has lived", "lives", "lived", "is living"], ok: 0, sFr: ["« since » + point de départ, situation qui dure encore : present perfect."], sEn: ["“since” + starting point, situation still true: present perfect."] }),
              mcq({ d: 1, points: 1, fr: "« Look at those clouds! It ___ rain. »", en: "“Look at those clouds! It ___ rain.”", c: ["is going to", "will have", "was", "has"], ok: 0, sFr: ["Prédiction fondée sur un indice présent : be going to."], sEn: ["Prediction based on present evidence: be going to."] }),
              mcq({ d: 2, points: 1, fr: "« While I ___ my lessons, the lights went out. »", en: "“While I ___ my lessons, the lights went out.”", c: ["was revising", "revised", "have revised", "revise"], ok: 0, sFr: ["Action en cours interrompue par une autre : past continuous."], sEn: ["Action in progress interrupted by another: past continuous."] }),
              mcq({ d: 2, points: 1, fr: "« This time next year, they ___ their degree. »", en: "“This time next year, they ___ their degree.”", c: ["will have completed", "completed", "have completed", "are completing"], ok: 0, sFr: ["Action achevée avant un repère futur : future perfect."], sEn: ["Action completed before a future reference point: future perfect."] }),
            ],
          },
          {
            topic: "FL.ANG.STRUCTURES",
            titleFr: "Exercice 2 – Passif, discours indirect, question tags (3 points)",
            titleEn: "Exercise 2 – Passive, reported speech, question tags (3 marks)",
            stemFr: "Choisissez la bonne réponse.",
            stemEn: "Choose the correct answer.",
            questions: [
              mcq({ d: 1, points: 1, fr: "Mettez au passif : « The council built a new bridge. »", en: "Turn into the passive: “The council built a new bridge.”", c: ["A new bridge was built by the council.", "A new bridge is built by the council.", "A new bridge has built the council.", "The council was built a new bridge."], ok: 0, sFr: ["Prétérit actif → was/were + participe passé."], sEn: ["Active past simple → was/were + past participle."] }),
              mcq({ d: 2, points: 1, fr: "Discours indirect : He said, « I am tired. » → He said that ___ .", en: "Reported speech: He said, “I am tired.” → He said that ___ .", c: ["he was tired", "I am tired", "he is being tired", "he had tired"], ok: 0, sFr: ["Changement de pronom (I → he) et concordance des temps (am → was)."], sEn: ["Pronoun change (I → he) and backshift (am → was)."] }),
              mcq({ d: 1, points: 1, fr: "« You have finished your homework, ___ ? »", en: "“You have finished your homework, ___ ?”", c: ["haven't you", "don't you", "have you", "didn't you"], ok: 0, sFr: ["Phrase affirmative avec l'auxiliaire have → tag négatif « haven't you »."], sEn: ["Affirmative sentence with auxiliary have → negative tag “haven't you”."] }),
            ],
          },
          {
            topic: "FL.ANG.CLAUSES",
            titleFr: "Exercice 3 – Relatives et conditionnelles (2 points)",
            titleEn: "Exercise 3 – Relative and conditional clauses (2 marks)",
            stemFr: "Choisissez la bonne réponse.",
            stemEn: "Choose the correct answer.",
            questions: [
              mcq({ d: 1, points: 1, fr: "« If I ___ rich, I would build a school in my village. »", en: "“If I ___ rich, I would build a school in my village.”", c: ["were", "am", "will be", "have been"], ok: 0, sFr: ["Conditionnel de type 2 : if + prétérit (were), would + base verbale."], sEn: ["Second conditional: if + past (were), would + base form."] }),
              mcq({ d: 1, points: 1, fr: "« The teacher ___ son won the prize is very proud. »", en: "“The teacher ___ son won the prize is very proud.”", c: ["whose", "who", "which", "whom"], ok: 0, sFr: ["Relatif de possession : whose."], sEn: ["Possessive relative pronoun: whose."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Section B – Vocabulaire (10 points)",
        titleEn: "Section B – Vocabulary (10 marks)",
        blocks: [
          {
            topic: "FL.ANG.VOCABULARY",
            titleFr: "Exercice 4 – Sens des mots et formation des mots (10 points)",
            titleEn: "Exercise 4 – Word meaning and word formation (10 marks)",
            stemFr: "Choisissez la bonne réponse.",
            stemEn: "Choose the correct answer.",
            questions: [
              mcq({ d: 1, points: 1, fr: "Synonyme de « reliable » :", en: "Synonym of “reliable”:", c: ["dependable", "careless", "expensive", "noisy"], ok: 0, sFr: ["reliable = sur qui l'on peut compter = dependable."], sEn: ["reliable = can be trusted = dependable."] }),
              mcq({ d: 1, points: 1, fr: "Contraire de « scarce » :", en: "Opposite of “scarce”:", c: ["plentiful", "rare", "small", "late"], ok: 0, sFr: ["scarce = rare ; contraire : plentiful (abondant)."], sEn: ["scarce = rare; opposite: plentiful."] }),
              mcq({ d: 1, points: 1, fr: "Nom formé sur « decide » :", en: "Noun formed from “decide”:", c: ["decision", "decisive", "decidedly", "decider's"], ok: 0, sFr: ["decide → decision (nom)."], sEn: ["decide → decision (noun)."] }),
              mcq({ d: 2, points: 1, fr: "Adjectif formé sur « danger » :", en: "Adjective formed from “danger”:", c: ["dangerous", "endanger", "dangerously", "dangers"], ok: 0, sFr: ["Suffixe -ous : dangerous."], sEn: ["Suffix -ous: dangerous."] }),
              mcq({ d: 2, points: 1, fr: "« The farmers ___ a good harvest this year. » (récolter)", en: "“The farmers ___ a good harvest this year.”", c: ["reaped", "sowed", "ploughed", "watered"], ok: 0, sFr: ["reap a harvest = faire la récolte."], sEn: ["reap a harvest = gather the crop."] }),
              mcq({ d: 1, points: 1, fr: "Un « pharmacist » travaille dans :", en: "A “pharmacist” works in:", c: ["a chemist's shop", "a bakery", "a garage", "a court"], ok: 0, sFr: ["Le pharmacien travaille dans une pharmacie (chemist's shop)."], sEn: ["A pharmacist works in a chemist's shop."] }),
              mcq({ d: 2, points: 1, fr: "Préfixe qui donne le contraire de « legal » :", en: "Prefix that gives the opposite of “legal”:", c: ["il-", "un-", "in-", "dis-"], ok: 0, sFr: ["legal → illegal."], sEn: ["legal → illegal."] }),
              mcq({ d: 2, points: 1, fr: "« To put off a meeting » signifie :", en: "“To put off a meeting” means:", c: ["to postpone it", "to cancel it forever", "to attend it", "to organise it"], ok: 0, sFr: ["put off = remettre à plus tard (postpone)."], sEn: ["put off = postpone."] }),
              mcq({ d: 1, points: 1, fr: "Intrus (le mot qui n'appartient pas au thème de la santé) :", en: "Odd one out (the word not related to health):", c: ["harbour", "vaccine", "nurse", "malaria"], ok: 0, sFr: ["harbour (port) n'a rien à voir avec la santé."], sEn: ["harbour has nothing to do with health."] }),
              mcq({ d: 2, points: 1, fr: "« Drought » désigne :", en: "“Drought” means:", c: ["a long period without rain", "a heavy flood", "a strong wind", "a cold season"], ok: 0, sFr: ["drought = sécheresse."], sEn: ["drought = long dry period."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Section C – Compréhension écrite (10 points)",
        titleEn: "Section C – Reading comprehension (10 marks)",
        blocks: [
          {
            topic: "FL.ANG.READING",
            titleFr: "Exercice 5 – Texte : « Light from the sky » (10 points)",
            titleEn: "Exercise 5 – Text: “Light from the sky” (10 marks)",
            stemFr: "Lisez le texte (en anglais) puis répondez. « When the national grid finally reached the outskirts of Mora, many families in the surrounding villages were still waiting. Instead of waiting longer, the women of the Djaoudé cooperative decided to act. With a small loan from a microfinance bank, they bought twelve solar panels and installed them on the roof of the community health centre. Within three months, the midwife no longer had to deliver babies by the light of a torch, and vaccines could be kept cold in a solar-powered refrigerator. Encouraged by this success, the cooperative began renting rechargeable lamps to households for 100 francs a night. The money paid back the loan in less than two years. Today, young people charge their phones at the centre and some students revise their lessons there in the evening. “We did not wait for electricity to come to us,” says Mrs Hadidja, the president of the cooperative. “We went to fetch it from the sky.” »",
            stemEn: "Read the text and answer. “When the national grid finally reached the outskirts of Mora, many families in the surrounding villages were still waiting. Instead of waiting longer, the women of the Djaoudé cooperative decided to act. With a small loan from a microfinance bank, they bought twelve solar panels and installed them on the roof of the community health centre. Within three months, the midwife no longer had to deliver babies by the light of a torch, and vaccines could be kept cold in a solar-powered refrigerator. Encouraged by this success, the cooperative began renting rechargeable lamps to households for 100 francs a night. The money paid back the loan in less than two years. Today, young people charge their phones at the centre and some students revise their lessons there in the evening. ‘We did not wait for electricity to come to us,’ says Mrs Hadidja, the president of the cooperative. ‘We went to fetch it from the sky.’”",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Pourquoi les femmes ont-elles agi ?", en: "1° Why did the women act?", c: [{ fr: "Le réseau électrique n'atteignait pas leurs villages", en: "The national grid had not reached their villages" }, { fr: "Le centre de santé allait fermer", en: "The health centre was going to close" }, { fr: "La banque leur offrait des panneaux", en: "The bank was giving them panels" }, { fr: "Le maire le leur avait ordonné", en: "The mayor had ordered them to" }], ok: 0, sFr: ["« many families in the surrounding villages were still waiting » : le réseau n'arrivait pas chez elles."], sEn: ["“many families in the surrounding villages were still waiting”: the grid had not reached them."] }),
              tf({ d: 1, points: 1, fr: "2° Vrai ou faux : la coopérative a financé les panneaux grâce à un prêt.", en: "2° True or false: the cooperative paid for the panels with a loan.", ok: true, sFr: ["« With a small loan from a microfinance bank » : vrai."], sEn: ["“With a small loan from a microfinance bank”: true."] }),
              mcq({ d: 1, points: 1, fr: "3° Où les panneaux ont-ils été installés ?", en: "3° Where were the panels installed?", c: [{ fr: "Sur le toit du centre de santé", en: "On the roof of the health centre" }, { fr: "Sur le toit de l'école", en: "On the school roof" }, { fr: "Au marché", en: "At the market" }, { fr: "Chez la présidente", en: "At the president's house" }], ok: 0, sFr: ["« installed them on the roof of the community health centre »."], sEn: ["“installed them on the roof of the community health centre”."] }),
              num({ d: 1, points: 1, fr: "4° Combien de panneaux solaires la coopérative a-t-elle achetés ?", en: "4° How many solar panels did the cooperative buy?", ans: 12, sFr: ["« twelve solar panels » : 12."], sEn: ["“twelve solar panels”: 12."] }),
              tf({ d: 1, points: 1, fr: "5° Vrai ou faux : le prêt a été remboursé en plus de trois ans.", en: "5° True or false: the loan was repaid in more than three years.", ok: false, sFr: ["« in less than two years » : faux."], sEn: ["“in less than two years”: false."] }),
              mcq({ d: 2, points: 1, fr: "6° « We went to fetch it from the sky » signifie :", en: "6° “We went to fetch it from the sky” means:", c: [{ fr: "elles ont utilisé l'énergie du soleil", en: "they used the sun's energy" }, { fr: "elles ont pris l'avion", en: "they took a plane" }, { fr: "elles ont prié pour la pluie", en: "they prayed for rain" }, { fr: "elles ont volé l'électricité", en: "they stole electricity" }], ok: 0, sFr: ["Image : l'électricité vient du ciel, c'est-à-dire du soleil capté par les panneaux."], sEn: ["Image: electricity comes from the sky, i.e. from the sun captured by the panels."] }),
              num({ d: 2, points: 2, fr: "7° Si 30 lampes sont louées chaque nuit pendant 30 nuits, quelle recette mensuelle obtient la coopérative, en francs ?", en: "7° If 30 lamps are rented every night for 30 nights, what monthly income does the cooperative earn, in francs?", ans: 90000, sFr: ["30 lampes × 100 F = 3 000 F par nuit.", "3 000 × 30 = 90 000 F."], sEn: ["30 lamps × 100 F = 3,000 F a night.", "3,000 × 30 = 90,000 F."] }),
              mcq({ d: 2, points: 2, fr: "8° Quel est le meilleur titre pour ce texte ?", en: "8° What is the best title for this text?", c: [{ fr: "Des femmes qui allument leur village", en: "Women who light up their village" }, { fr: "La fin de la microfinance", en: "The end of microfinance" }, { fr: "Une sage-femme en colère", en: "An angry midwife" }, { fr: "Le réseau national arrive partout", en: "The national grid reaches everyone" }], ok: 0, sFr: ["Le texte raconte comment la coopérative a apporté l'électricité solaire au village."], sEn: ["The text tells how the cooperative brought solar power to the village."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Section D – Composition (10 points)",
        titleEn: "Section D – Composition (10 marks)",
        blocks: [
          {
            topic: "FL.ANG.COMPOSITION",
            titleFr: "Exercice 6 – Rédaction (10 points)",
            titleEn: "Exercise 6 – Essay (10 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              essay({ d: 2, fr: "Rédigez en anglais un texte d'environ 200 mots sur le sujet : « Renewable energy is the future of Cameroon. » Discutez.", en: "Write an essay of about 200 words on the topic: “Renewable energy is the future of Cameroon.” Discuss.", rubric: [["content", "Contenu : idées pertinentes et exemples", "Content: relevant ideas and examples", 4], ["organisation", "Organisation : introduction, paragraphes, conclusion", "Organisation: introduction, paragraphs, conclusion", 3], ["language", "Langue : grammaire, vocabulaire, orthographe", "Language: grammar, vocabulary, spelling", 3]], sFr: ["Introduction : définir les énergies renouvelables (solaire, hydraulique, biomasse) et annoncer la discussion.", "Pour : soleil abondant dans le Nord, grands fleuves (Sanaga), électrification rurale ; contre : coût d'installation, entretien, stockage.", "Conclusion : un avenir probable si l'État et les communautés investissent ensemble."], sEn: ["Introduction: define renewable energy (solar, hydro, biomass) and announce the discussion.", "For: plenty of sun in the North, large rivers (Sanaga), rural electrification; against: installation cost, maintenance, storage.", "Conclusion: a likely future if the State and communities invest together."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Informatique ─────────────────────────────
  paper({
    id: "paper-bac_c-info-1",
    exam: "BAC_C",
    subject: "INFO",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Informatique, sujet type n° 1",
    titleEn: "Baccalaureate C – Computer science, model paper no. 1",
    durationMin: 120,
    parts: [
      {
        titleFr: "Partie I – Systèmes informatiques (7 points)",
        titleEn: "Part I – Computer systems (7 marks)",
        blocks: [
          {
            topic: "FS.INFO.ARCHI",
            titleFr: "Exercice 1 – Architecture de l'ordinateur (3,5 points)",
            titleEn: "Exercise 1 – Computer architecture (3.5 marks)",
            stemFr: "Le lycée achète des ordinateurs : processeur 4 cœurs, 4 Go de RAM, disque SSD de 256 Go.",
            stemEn: "The school buys computers: 4-core processor, 4 GB of RAM, 256 GB SSD.",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Quel est le rôle de la mémoire vive (RAM) ?", en: "1° What is the role of RAM?", c: [{ fr: "Stocker temporairement les programmes et données en cours d'utilisation", en: "Temporarily store the programs and data in use" }, { fr: "Conserver les fichiers après extinction", en: "Keep files after shutdown" }, { fr: "Afficher les images", en: "Display images" }, { fr: "Relier l'ordinateur à Internet", en: "Connect the computer to the Internet" }], ok: 0, sFr: ["La RAM est volatile : elle contient ce que le processeur utilise pendant l'exécution."], sEn: ["RAM is volatile: it holds what the processor uses while running."] }),
              num({ d: 1, points: 1, fr: "2° Convertissez 4 Go en Mo (1 Go = 1 024 Mo).", en: "2° Convert 4 GB into MB (1 GB = 1,024 MB).", ans: 4096, sFr: ["4 × 1 024 = 4 096 Mo."], sEn: ["4 × 1,024 = 4,096 MB."] }),
              tf({ d: 1, points: 1.5, fr: "3° Vrai ou faux : le micrologiciel de démarrage (BIOS/UEFI) est stocké dans une mémoire non volatile de la carte mère.", en: "3° True or false: the boot firmware (BIOS/UEFI) is stored in non-volatile memory on the motherboard.", ok: true, sFr: ["Il doit être disponible à la mise sous tension : il est en mémoire non volatile (ROM / flash). Vrai."], sEn: ["It must be available at power-on: it lives in non-volatile memory (ROM / flash). True."] }),
            ],
          },
          {
            topic: "FS.INFO.RESEAUX",
            titleFr: "Exercice 2 – Réseaux (3,5 points)",
            titleEn: "Exercise 2 – Networks (3.5 marks)",
            stemFr: "La salle informatique utilise le réseau 192.168.1.0 avec le masque 255.255.255.0 et un accès à Internet.",
            stemEn: "The computer room uses network 192.168.1.0 with mask 255.255.255.0 and Internet access.",
            questions: [
              num({ d: 2, points: 1.5, fr: "1° Combien d'adresses peuvent être attribuées à des machines dans ce réseau ?", en: "1° How many addresses can be assigned to hosts on this network?", ans: 254, sFr: ["8 bits pour l'hôte : 2⁸ = 256 adresses.", "On retire l'adresse du réseau et celle de diffusion : 254."], sEn: ["8 host bits: 2⁸ = 256 addresses.", "Remove the network and broadcast addresses: 254."] }),
              mcq({ d: 1, points: 1, fr: "2° Quel protocole sert à transférer les pages web ?", en: "2° Which protocol transfers web pages?", c: ["HTTP", "SMTP", "FTP", "DHCP"], ok: 0, sFr: ["HTTP (ou HTTPS) transporte les pages web."], sEn: ["HTTP (or HTTPS) carries web pages."] }),
              mcq({ d: 1, points: 1, fr: "3° Quel équipement relie le réseau local à Internet ?", en: "3° Which device connects the local network to the Internet?", c: [{ fr: "Le routeur", en: "The router" }, { fr: "Le concentrateur (hub)", en: "The hub" }, { fr: "L'imprimante", en: "The printer" }, { fr: "Le répéteur", en: "The repeater" }], ok: 0, sFr: ["Le routeur fait passer les paquets d'un réseau à un autre."], sEn: ["The router forwards packets from one network to another."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie II – Systèmes d'information et bases de données (7 points)",
        titleEn: "Part II – Information systems and databases (7 marks)",
        blocks: [
          {
            topic: "FS.INFO.BDD",
            titleFr: "Exercice 3 – Base de données des notes (7 points)",
            titleEn: "Exercise 3 – Marks database (7 marks)",
            stemFr: "Une base contient deux tables : ELEVE(matricule, nom, classe) et NOTE(#matricule, matiere, note). Extrait de NOTE : (E01, Maths, 14) ; (E01, PCT, 9) ; (E02, Maths, 11) ; (E03, Maths, 8) ; (E03, PCT, 12).",
            stemEn: "A database has two tables: ELEVE(matricule, nom, classe) and NOTE(#matricule, matiere, note). Extract of NOTE: (E01, Maths, 14); (E01, PCT, 9); (E02, Maths, 11); (E03, Maths, 8); (E03, PCT, 12).",
            questions: [
              mcq({ d: 1, points: 1, fr: "1° Quelle est la clé primaire de la table ELEVE ?", en: "1° What is the primary key of table ELEVE?", c: ["matricule", "nom", "classe", "note"], ok: 0, sFr: ["Le matricule identifie chaque élève de manière unique."], sEn: ["The matricule identifies each student uniquely."] }),
              mcq({ d: 1, points: 1, fr: "2° Dans NOTE, matricule est :", en: "2° In NOTE, matricule is:", c: [{ fr: "une clé étrangère vers ELEVE", en: "a foreign key to ELEVE" }, { fr: "la clé primaire seule", en: "the sole primary key" }, { fr: "un attribut calculé", en: "a computed attribute" }, { fr: "un index inutile", en: "a useless index" }], ok: 0, sFr: ["Il fait référence à la clé primaire d'ELEVE : c'est une clé étrangère (#)."], sEn: ["It refers to ELEVE's primary key: it is a foreign key (#)."] }),
              mcq({ d: 2, points: 1.5, fr: "3° Quelle requête affiche le nom des élèves de la classe « TleC » ?", en: "3° Which query displays the names of students in class “TleC”?", c: ["SELECT nom FROM ELEVE WHERE classe = 'TleC';", "SELECT * FROM NOTE WHERE classe = 'TleC';", "SELECT classe FROM ELEVE WHERE nom = 'TleC';", "DELETE nom FROM ELEVE WHERE classe = 'TleC';"], ok: 0, sFr: ["Projection sur nom, sélection sur classe, dans la table ELEVE."], sEn: ["Project on nom, select on classe, in table ELEVE."] }),
              num({ d: 2, points: 1.5, fr: "4° Combien de lignes renvoie SELECT * FROM NOTE WHERE note >= 10; sur l'extrait donné ?", en: "4° How many rows does SELECT * FROM NOTE WHERE note >= 10; return on the given extract?", ans: 3, sFr: ["Notes ≥ 10 : 14, 11 et 12.", "3 lignes."], sEn: ["Marks ≥ 10: 14, 11 and 12.", "3 rows."] }),
              mcq({ d: 2, points: 2, fr: "5° Un élève a plusieurs notes ; une note concerne un seul élève. Quelles cardinalités (Merise) pour l'association ELEVE – NOTE ?", en: "5° A student has several marks; a mark concerns one student. Which cardinalities (Merise) for the ELEVE – NOTE association?", c: [{ fr: "ELEVE (0,n) – NOTE (1,1)", en: "ELEVE (0,n) – NOTE (1,1)" }, { fr: "ELEVE (1,1) – NOTE (1,1)", en: "ELEVE (1,1) – NOTE (1,1)" }, { fr: "ELEVE (1,1) – NOTE (0,n)", en: "ELEVE (1,1) – NOTE (0,n)" }, { fr: "ELEVE (0,1) – NOTE (0,1)", en: "ELEVE (0,1) – NOTE (0,1)" }], ok: 0, sFr: ["Un élève peut avoir 0 à n notes ; chaque note appartient à exactement 1 élève."], sEn: ["A student may have 0 to n marks; each mark belongs to exactly 1 student."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie III – Algorithmique et programmation (6 points)",
        titleEn: "Part III – Algorithms and programming (6 marks)",
        blocks: [
          {
            topic: "FS.INFO.PROG",
            titleFr: "Exercice 4 – Analyse d'un algorithme (6 points)",
            titleEn: "Exercise 4 – Analysing an algorithm (6 marks)",
            stemFr: "Algorithme : lire n ; s ← 0 ; pour i allant de 1 à n faire : si i mod 3 = 0 alors s ← s + i ; fin si ; fin pour ; afficher s.",
            stemEn: "Algorithm: read n; s ← 0; for i from 1 to n do: if i mod 3 = 0 then s ← s + i; end if; end for; display s.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Qu'affiche l'algorithme pour n = 10 ?", en: "1° What does the algorithm display for n = 10?", ans: 18, sFr: ["Multiples de 3 entre 1 et 10 : 3, 6, 9.", "s = 3 + 6 + 9 = 18."], sEn: ["Multiples of 3 between 1 and 10: 3, 6, 9.", "s = 3 + 6 + 9 = 18."] }),
              mcq({ d: 1, points: 1.5, fr: "2° Que calcule cet algorithme ?", en: "2° What does this algorithm compute?", c: [{ fr: "La somme des multiples de 3 compris entre 1 et n", en: "The sum of multiples of 3 between 1 and n" }, { fr: "Le nombre de multiples de 3", en: "The number of multiples of 3" }, { fr: "La somme des entiers de 1 à n", en: "The sum of integers from 1 to n" }, { fr: "Le reste de n par 3", en: "The remainder of n by 3" }], ok: 0, sFr: ["On n'ajoute i que lorsqu'il est divisible par 3."], sEn: ["i is added only when it is divisible by 3."] }),
              num({ d: 1, points: 1, fr: "3° Combien de fois la boucle s'exécute-t-elle pour n = 10 ?", en: "3° How many times does the loop run for n = 10?", ans: 10, sFr: ["i prend les valeurs 1 à 10 : 10 itérations."], sEn: ["i takes values 1 to 10: 10 iterations."] }),
              essay({ d: 2, fr: "4° Écrivez une fonction C int somme3(int n) qui traduit cet algorithme.", en: "4° Write a C function int somme3(int n) that implements this algorithm.", rubric: [["boucle", "Boucle for correcte de 1 à n", "Correct for loop from 1 to n", 1], ["test", "Test i % 3 == 0 et accumulation", "Test i % 3 == 0 and accumulation", 0.5], ["retour", "Initialisation et return s", "Initialisation and return s", 0.5]], sFr: ["int somme3(int n) { int s = 0; for (int i = 1; i <= n; i++) { if (i % 3 == 0) s += i; } return s; }"], sEn: ["int somme3(int n) { int s = 0; for (int i = 1; i <= n; i++) { if (i % 3 == 0) s += i; } return s; }"] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC E – Mathématiques ─────────────────────────────
  paper({
    id: "paper-bac_e-math-1",
    exam: "BAC_E",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Mathématiques, sujet type n° 1",
    titleEn: "Baccalaureate E – Mathematics, model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FM.ESP_VECT",
            titleFr: "Exercice 1 – Application linéaire (4 points)",
            titleEn: "Exercise 1 – Linear map (4 marks)",
            stemFr: "Soit f l'endomorphisme de ℝ³ défini par f(x ; y ; z) = (x + y ; y + z ; x + 2y + z).",
            stemEn: "Let f be the endomorphism of ℝ³ defined by f(x; y; z) = (x + y; y + z; x + 2y + z).",
            questions: [
              num({ d: 2, points: 1, fr: "1° Calculez le déterminant de la matrice de f dans la base canonique.", en: "1° Compute the determinant of the matrix of f in the standard basis.", ans: 0, sFr: ["M = (1 1 0 ; 0 1 1 ; 1 2 1).", "det M = 1(1 − 2) − 1(0 − 1) + 0 = −1 + 1 = 0."], sEn: ["M = (1 1 0; 0 1 1; 1 2 1).", "det M = 1(1 − 2) − 1(0 − 1) + 0 = −1 + 1 = 0."] }),
              mcq({ d: 2, points: 1, fr: "2° Quel vecteur engendre le noyau de f ?", en: "2° Which vector spans the kernel of f?", c: ["(1 ; −1 ; 1)", "(1 ; 1 ; 1)", "(1 ; 0 ; −1)", "(0 ; 1 ; −1)"], ok: 0, sFr: ["x + y = 0 et y + z = 0 donnent x = −y, z = −y ; la 3ᵉ équation est vérifiée.", "Ker f = Vect(1 ; −1 ; 1)."], sEn: ["x + y = 0 and y + z = 0 give x = −y, z = −y; the 3rd equation holds.", "Ker f = Span(1; −1; 1)."] }),
              num({ d: 2, points: 1, fr: "3° Donnez la dimension de l'image de f.", en: "3° Give the dimension of the image of f.", ans: 2, sFr: ["Théorème du rang : dim Im f = 3 − dim Ker f = 3 − 1 = 2."], sEn: ["Rank theorem: dim Im f = 3 − dim Ker f = 3 − 1 = 2."] }),
              tf({ d: 1, points: 1, fr: "4° Vrai ou faux : f est bijective.", en: "4° True or false: f is bijective.", ok: false, sFr: ["Son noyau n'est pas réduit au vecteur nul (det = 0) : f n'est pas bijective. Faux."], sEn: ["Its kernel is not just the zero vector (det = 0): f is not bijective. False."] }),
            ],
          },
          {
            topic: "FM.CONIQUES",
            titleFr: "Exercice 2 – Coniques (4,5 points)",
            titleEn: "Exercise 2 – Conics (4.5 marks)",
            stemFr: "Dans un repère orthonormé, on considère l'ellipse (Γ) d'équation x²/25 + y²/9 = 1. Elle est tracée sur la figure ci-dessous.",
            stemEn: "In an orthonormal frame, consider the ellipse (Γ) with equation x²/25 + y²/9 = 1. It is drawn in the figure below.",
            figure: F_ELLIPSE,
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez c, distance du centre à chaque foyer.", en: "1° Compute c, the distance from the centre to each focus.", ans: 4, sFr: ["a = 5, b = 3, c² = a² − b² = 16.", "c = 4."], sEn: ["a = 5, b = 3, c² = a² − b² = 16.", "c = 4."] }),
              num({ d: 1, points: 1, fr: "2° On admet que c = 4. Calculez l'excentricité e.", en: "2° We admit c = 4. Compute the eccentricity e.", ans: 0.8, sFr: ["e = c/a = 4/5 = 0,8."], sEn: ["e = c/a = 4/5 = 0.8."] }),
              num({ d: 2, points: 1, fr: "3° Donnez l'abscisse positive de la directrice associée au foyer F(4 ; 0).", en: "3° Give the positive x-coordinate of the directrix associated with focus F(4; 0).", ans: 6.25, sFr: ["x = a²/c = 25/4.", "x = 6,25."], sEn: ["x = a²/c = 25/4.", "x = 6.25."] }),
              mcq({ d: 3, points: 1.5, fr: "4° Quelle hyperbole a les mêmes foyers que (Γ) et pour sommets (±2 ; 0) ?", en: "4° Which hyperbola has the same foci as (Γ) and vertices (±2; 0)?", c: ["x²/4 − y²/12 = 1", "x²/4 − y²/16 = 1", "x²/16 − y²/4 = 1", "x²/4 + y²/12 = 1"], ok: 0, sFr: ["Hyperbole : a = 2 et c = 4, donc b² = c² − a² = 12.", "Équation : x²/4 − y²/12 = 1."], sEn: ["Hyperbola: a = 2 and c = 4, so b² = c² − a² = 12.", "Equation: x²/4 − y²/12 = 1."] }),
            ],
          },
          {
            topic: "MATH.COMPLEXES",
            titleFr: "Exercice 3 – Racines cubiques (4,5 points)",
            titleEn: "Exercise 3 – Cube roots (4.5 marks)",
            stemFr: "On cherche les nombres complexes z tels que z³ = 8i.",
            stemEn: "We look for the complex numbers z such that z³ = 8i.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Quel est le module commun des solutions ?", en: "1° What is the common modulus of the solutions?", ans: 2, sFr: ["|z|³ = |8i| = 8, donc |z| = 2."], sEn: ["|z|³ = |8i| = 8, so |z| = 2."] }),
              mcq({ d: 2, points: 1, fr: "2° Lequel de ces nombres est une solution ?", en: "2° Which of these numbers is a solution?", c: ["−2i", "2i", "2", "1 + i"], ok: 0, sFr: ["(−2i)³ = −8 i³ = −8 × (−i) = 8i."], sEn: ["(−2i)³ = −8 i³ = −8 × (−i) = 8i."] }),
              num({ d: 2, points: 1, fr: "3° Calculez la somme des trois solutions.", en: "3° Compute the sum of the three solutions.", ans: 0, sFr: ["Les solutions sont √3 + i, −√3 + i et −2i.", "Leur somme vaut 0."], sEn: ["The solutions are √3 + i, −√3 + i and −2i.", "Their sum is 0."] }),
              num({ d: 3, points: 1.5, fr: "4° Les solutions sont les sommets d'un triangle équilatéral inscrit dans le cercle de rayon 2. Calculez son aire (à 0,01 près).", en: "4° The solutions are the vertices of an equilateral triangle inscribed in the circle of radius 2. Compute its area (to 0.01).", ans: 5.196, tol: 0.01, sFr: ["Côté : 2√3 (distance entre √3 + i et −√3 + i).", "Aire = (√3/4) × (2√3)² = 3√3 ≈ 5,20."], sEn: ["Side: 2√3 (distance between √3 + i and −√3 + i).", "Area = (√3/4) × (2√3)² = 3√3 ≈ 5.20."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "MATH.INTEGRALES",
            titleFr: "Situation – Une pièce tournée dans un atelier de Douala (7 points)",
            titleEn: "Situation – A turned part in a Douala workshop (7 marks)",
            stemFr: "Un atelier de mécanique de Douala tourne des pièces en acier. Chaque pièce est le solide engendré par la rotation, autour de l'axe des abscisses, de la courbe y = √x pour 0 ≤ x ≤ 4 (unité : cm). Masse volumique de l'acier : 7,8 g/cm³. L'atelier dispose d'un stock de 100 kg d'acier pour une commande de 500 pièces ; les copeaux font perdre 5 % de la matière. La figure ci-dessous montre la courbe et le profil de la pièce.",
            stemEn: "A mechanical workshop in Douala turns steel parts. Each part is the solid generated by rotating the curve y = √x for 0 ≤ x ≤ 4 (unit: cm) around the x-axis. Density of steel: 7.8 g/cm³. The workshop has 100 kg of steel for an order of 500 parts; chips waste 5% of the material. The figure below shows the curve and the profile of the part.",
            figure: F_TOURNE,
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez le volume d'une pièce, en cm³ (à 0,05 près).", en: "Task 1: compute the volume of one part, in cm³ (to 0.05).", ans: 25.133, tol: 0.05, sFr: ["V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = π [x²/2]₀⁴.", "V = 8π ≈ 25,13 cm³."], sEn: ["V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx = π [x²/2]₀⁴.", "V = 8π ≈ 25.13 cm³."] }),
              num({ d: 1, points: 2, fr: "Tâche 2 : avec V = 8π cm³, calculez la masse d'une pièce, en grammes (à 0,5 près).", en: "Task 2: with V = 8π cm³, compute the mass of one part, in grams (to 0.5).", ans: 196.04, tol: 0.5, sFr: ["m = 7,8 × 8π.", "m ≈ 196,0 g."], sEn: ["m = 7.8 × 8π.", "m ≈ 196.0 g."] }),
              essay({ d: 2, fr: "Tâche 3 : le stock de 100 kg suffit-il pour la commande de 500 pièces, compte tenu des copeaux ? Justifiez et conseillez le chef d'atelier.", en: "Task 3: is the 100 kg stock enough for the 500-part order, given the chips? Justify and advise the workshop manager.", rubric: crit(1, 1, 0.5), sFr: ["Masse utile : 500 × 196 g = 98 kg.", "Avec 5 % de pertes, il faut 98 / 0,95 ≈ 103,2 kg > 100 kg.", "Conseil : commander au moins 3,2 kg d'acier en plus, ou réduire les pertes de copeaux."], sEn: ["Useful mass: 500 × 196 g = 98 kg.", "With 5% waste, 98 / 0.95 ≈ 103.2 kg are needed > 100 kg.", "Advice: order at least 3.2 kg more steel, or reduce chip waste."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC TI – Mathématiques ─────────────────────────────
  paper({
    id: "paper-bac_ti-math-1",
    exam: "BAC_TI",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Mathématiques, sujet type n° 1",
    titleEn: "Baccalaureate TI – Mathematics, model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FM.GRAPHES",
            titleFr: "Exercice 1 – Graphes (4 points)",
            titleEn: "Exercise 1 – Graphs (4 marks)",
            stemFr: "Un réseau relie cinq bureaux A, B, C, D et E par des câbles. Le graphe G a pour arêtes : AB, AC, BC, BD, CD, CE et DE. Le graphe G est représenté sur la figure ci-dessous.",
            stemEn: "A network links five offices A, B, C, D and E with cables. Graph G has edges: AB, AC, BC, BD, CD, CE and DE. Graph G is drawn in the figure below.",
            figure: F_GRAPHE5,
            questions: [
              num({ d: 1, points: 1, fr: "1° Quel est le degré du sommet C ?", en: "1° What is the degree of vertex C?", ans: 4, sFr: ["C est relié à A, B, D et E : degré 4."], sEn: ["C is linked to A, B, D and E: degree 4."] }),
              num({ d: 1, points: 1, fr: "2° Calculez la somme des degrés de tous les sommets.", en: "2° Compute the sum of the degrees of all vertices.", ans: 14, sFr: ["Degrés : A 2, B 3, C 4, D 3, E 2.", "Somme = 14 = 2 × 7 arêtes."], sEn: ["Degrees: A 2, B 3, C 4, D 3, E 2.", "Sum = 14 = 2 × 7 edges."] }),
              mcq({ d: 2, points: 1, fr: "3° Un technicien veut inspecter chaque câble une seule fois. Que peut-on dire ?", en: "3° A technician wants to inspect each cable exactly once. What can be said?", c: [{ fr: "Il existe une chaîne eulérienne de B à D, mais pas de cycle eulérien", en: "There is an Euler path from B to D, but no Euler circuit" }, { fr: "Il existe un cycle eulérien", en: "There is an Euler circuit" }, { fr: "C'est impossible", en: "It is impossible" }, { fr: "Il faut partir de C", en: "He must start from C" }], ok: 0, sFr: ["Le graphe est connexe et a exactement deux sommets de degré impair (B et D).", "Il existe donc une chaîne eulérienne d'extrémités B et D, et pas de cycle eulérien."], sEn: ["The graph is connected with exactly two odd-degree vertices (B and D).", "So there is an Euler path with ends B and D, and no Euler circuit."] }),
              tf({ d: 1, points: 1, fr: "4° Vrai ou faux : le graphe G est complet.", en: "4° True or false: graph G is complete.", ok: false, sFr: ["Un graphe complet d'ordre 5 a 10 arêtes ; G n'en a que 7 (A et D ne sont pas reliés). Faux."], sEn: ["A complete graph of order 5 has 10 edges; G has only 7 (A and D are not linked). False."] }),
            ],
          },
          {
            topic: "FM.STATS2",
            titleFr: "Exercice 2 – Statistiques à deux variables (4,5 points)",
            titleEn: "Exercise 2 – Two-variable statistics (4.5 marks)",
            stemFr: "Un fournisseur d'accès Internet relève le nombre d'abonnés y (en milliers) selon l'année x : (1 ; 10), (2 ; 12), (3 ; 15), (4 ; 17), (5 ; 21). Le nuage de points est représenté sur la figure ci-dessous.",
            stemEn: "An Internet provider records the number of subscribers y (in thousands) by year x: (1; 10), (2; 12), (3; 15), (4; 17), (5; 21). The scatter diagram is shown in the figure below.",
            figure: F_NUAGE_TI,
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez la moyenne ȳ.", en: "1° Compute the mean ȳ.", ans: 15, sFr: ["ȳ = (10 + 12 + 15 + 17 + 21)/5 = 75/5 = 15."], sEn: ["ȳ = (10 + 12 + 15 + 17 + 21)/5 = 75/5 = 15."] }),
              num({ d: 2, points: 1, fr: "2° Calculez la covariance cov(x ; y), sachant que x̄ = 3.", en: "2° Compute the covariance cov(x; y), given that x̄ = 3.", ans: 5.4, tol: 0.01, sFr: ["Σxy = 10 + 24 + 45 + 68 + 105 = 252, donc Σxy/5 = 50,4.", "cov = 50,4 − 3 × 15 = 5,4."], sEn: ["Σxy = 10 + 24 + 45 + 68 + 105 = 252, so Σxy/5 = 50.4.", "cov = 50.4 − 3 × 15 = 5.4."] }),
              num({ d: 2, points: 1, fr: "3° Avec cov = 5,4 et V(x) = 2, donnez le coefficient a de la droite de régression de y en x.", en: "3° With cov = 5.4 and V(x) = 2, give the slope a of the regression line of y on x.", ans: 2.7, tol: 0.01, sFr: ["a = cov / V(x) = 5,4 / 2 = 2,7."], sEn: ["a = cov / V(x) = 5.4 / 2 = 2.7."] }),
              num({ d: 2, points: 1.5, fr: "4° La droite est y = 2,7x + 6,9. Estimez le nombre d'abonnés (en milliers) pour x = 7.", en: "4° The line is y = 2.7x + 6.9. Estimate the number of subscribers (in thousands) for x = 7.", ans: 25.8, tol: 0.01, sFr: ["y = 2,7 × 7 + 6,9 = 18,9 + 6,9.", "y = 25,8 milliers d'abonnés."], sEn: ["y = 2.7 × 7 + 6.9 = 18.9 + 6.9.", "y = 25.8 thousand subscribers."] }),
            ],
          },
          {
            topic: "MATH.COMPLEXES",
            titleFr: "Exercice 3 – Forme exponentielle (4,5 points)",
            titleEn: "Exercise 3 – Exponential form (4.5 marks)",
            stemFr: "On considère le nombre complexe z = 1 + i√3.",
            stemEn: "Consider the complex number z = 1 + i√3.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez |z|.", en: "1° Compute |z|.", ans: 2, sFr: ["|z| = √(1 + 3) = 2."], sEn: ["|z| = √(1 + 3) = 2."] }),
              num({ d: 1, points: 1, fr: "2° Donnez un argument de z, en degrés, dans ]−180 ; 180].", en: "2° Give an argument of z, in degrees, in (−180; 180].", ans: 60, sFr: ["cos θ = 1/2 et sin θ = √3/2 : θ = 60°."], sEn: ["cos θ = 1/2 and sin θ = √3/2: θ = 60°."] }),
              num({ d: 2, points: 1, fr: "3° On admet que z = 2e^(iπ/3). Calculez z⁶.", en: "3° We admit z = 2e^(iπ/3). Compute z⁶.", ans: 64, sFr: ["z⁶ = 2⁶ e^(i6π/3) = 64 e^(i2π).", "z⁶ = 64."], sEn: ["z⁶ = 2⁶ e^(i6π/3) = 64 e^(i2π).", "z⁶ = 64."] }),
              tf({ d: 1, points: 1.5, fr: "4° Vrai ou faux : le conjugué de z s'écrit 2e^(−iπ/3).", en: "4° True or false: the conjugate of z is 2e^(−iπ/3).", ok: true, sFr: ["Conjuguer change l'argument en son opposé et garde le module. Vrai."], sEn: ["Conjugation negates the argument and keeps the modulus. True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "MATH.SUITES",
            titleFr: "Situation – Le stockage d'un centre de données à Yaoundé (7 points)",
            titleEn: "Situation – Storage in a Yaoundé data centre (7 marks)",
            stemFr: "Un centre de données de Yaoundé utilise 40 To de stockage. Le volume utilisé augmente de 5 % par mois. La capacité totale est de 100 To. On note uₙ le volume utilisé (en To) après n mois : uₙ = 40 × 1,05ⁿ. Le fournisseur de disques livre en 4 mois après commande.",
            stemEn: "A data centre in Yaoundé uses 40 TB of storage. Usage grows by 5% per month. Total capacity is 100 TB. Let uₙ be the storage used (in TB) after n months: uₙ = 40 × 1.05ⁿ. The disk supplier delivers 4 months after ordering.",
            questions: [
              num({ d: 1, points: 2, fr: "Tâche 1 : calculez le volume utilisé après 12 mois, en To (à 0,05 près).", en: "Task 1: compute the storage used after 12 months, in TB (to 0.05).", ans: 71.83, tol: 0.05, sFr: ["u₁₂ = 40 × 1,05¹² ≈ 40 × 1,7959.", "u₁₂ ≈ 71,83 To."], sEn: ["u₁₂ = 40 × 1.05¹² ≈ 40 × 1.7959.", "u₁₂ ≈ 71.83 TB."] }),
              num({ d: 2, points: 2.5, fr: "Tâche 2 : au bout de combien de mois (entier) la capacité de 100 To est-elle dépassée ?", en: "Task 2: after how many (whole) months is the 100 TB capacity exceeded?", ans: 19, sFr: ["40 × 1,05ⁿ > 100 ⇔ n > ln 2,5 / ln 1,05 ≈ 18,8.", "n = 19 mois."], sEn: ["40 × 1.05ⁿ > 100 ⇔ n > ln 2.5 / ln 1.05 ≈ 18.8.", "n = 19 months."] }),
              essay({ d: 2, fr: "Tâche 3 : le directeur veut commander de nouveaux disques. À quel mois au plus tard doit-il passer commande ? Justifiez et rédigez une recommandation.", en: "Task 3: the director wants to order new disks. By which month at the latest must he order? Justify and write a recommendation.", rubric: crit(1, 1, 0.5), sFr: ["La capacité est dépassée au 19ᵉ mois (u₁₈ ≈ 96,3 To ; u₁₉ ≈ 101,1 To).", "Avec 4 mois de délai, il faut commander au plus tard au mois 15 (u₁₅ ≈ 83,2 To).", "Recommandation : commander vers le 14ᵉ mois pour garder une marge, et prévoir une capacité adaptée à la croissance de 5 % par mois."], sEn: ["Capacity is exceeded in month 19 (u₁₈ ≈ 96.3 TB; u₁₉ ≈ 101.1 TB).", "With a 4-month lead time, the order must be placed by month 15 at the latest (u₁₅ ≈ 83.2 TB).", "Recommendation: order around month 14 to keep a margin, and plan capacity for 5% monthly growth."] }),
            ],
          },
        ],
      },
    ],
  }),
  // ───────────────────────────── BAC D – Mathématiques, sujet 1 ─────────────────────────────
  paper({
    id: "paper-bac_d-math-1",
    exam: "BAC_D",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Mathématiques, sujet type n° 1",
    titleEn: "Baccalaureate D – Mathematics, model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "MATH.COMPLEXES",
            titleFr: "Exercice 1 – Nombres complexes (4,5 points)",
            titleEn: "Exercise 1 – Complex numbers (4.5 marks)",
            stemFr: "On considère le polynôme P(z) = z³ − 3z² + 4z − 2, pour z ∈ ℂ. Dans le plan complexe, B et C sont les points d'affixes 1 + i et 1 − i ; O est l'origine. Les points O, B et C sont placés sur la figure ci-dessous.",
            stemEn: "Consider the polynomial P(z) = z³ − 3z² + 4z − 2, for z ∈ ℂ. In the complex plane, B and C are the points with affixes 1 + i and 1 − i; O is the origin. Points O, B and C are plotted in the figure below.",
            figure: F_OBC,
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez P(1).", en: "1° Compute P(1).", ans: 0, sFr: ["P(1) = 1 − 3 + 4 − 2 = 0."], sEn: ["P(1) = 1 − 3 + 4 − 2 = 0."] }),
              mcq({ d: 2, points: 1, fr: "2° On admet que P(z) = (z − 1)(z² − 2z + 2). Quelles sont les solutions de z² − 2z + 2 = 0 ?", en: "2° We admit P(z) = (z − 1)(z² − 2z + 2). What are the solutions of z² − 2z + 2 = 0?", c: ["1 + i et 1 − i", "2 + i et 2 − i", "−1 + i et −1 − i", "1 et 2"], ok: 0, sFr: ["Δ = 4 − 8 = −4 = (2i)².", "z = (2 ± 2i)/2 = 1 ± i."], sEn: ["Δ = 4 − 8 = −4 = (2i)².", "z = (2 ± 2i)/2 = 1 ± i."] }),
              num({ d: 1, points: 1, fr: "3° Calculez |1 + i| (à 0,01 près).", en: "3° Compute |1 + i| (to 0.01).", ans: 1.414, tol: 0.01, sFr: ["|1 + i| = √(1 + 1) = √2 ≈ 1,41."], sEn: ["|1 + i| = √(1 + 1) = √2 ≈ 1.41."] }),
              num({ d: 2, points: 1.5, fr: "4° Calculez l'aire du triangle OBC.", en: "4° Compute the area of triangle OBC.", ans: 1, sFr: ["B(1 ; 1) et C(1 ; −1) sont sur la droite x = 1 : BC = 2.", "La hauteur issue de O vaut 1 : aire = 2 × 1 / 2 = 1."], sEn: ["B(1; 1) and C(1; −1) lie on the line x = 1: BC = 2.", "The height from O is 1: area = 2 × 1 / 2 = 1."] }),
            ],
          },
          {
            topic: "FM.STATS2",
            titleFr: "Exercice 2 – Statistiques à deux variables (4,5 points)",
            titleEn: "Exercise 2 – Two-variable statistics (4.5 marks)",
            stemFr: "Une boutique de Bafoussam relève ses dépenses de publicité x (en centaines de milliers de FCFA) et ses ventes y (en millions de FCFA) : (1 ; 3), (2 ; 5), (3 ; 6), (4 ; 8). Le nuage de points est représenté sur la figure ci-dessous.",
            stemEn: "A shop in Bafoussam records its advertising spending x (in hundreds of thousands of FCFA) and its sales y (in millions of FCFA): (1; 3), (2; 5), (3; 6), (4; 8). The scatter diagram is shown in the figure below.",
            figure: F_NUAGE_D,
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez la moyenne ȳ.", en: "1° Compute the mean ȳ.", ans: 5.5, sFr: ["ȳ = (3 + 5 + 6 + 8)/4 = 22/4 = 5,5."], sEn: ["ȳ = (3 + 5 + 6 + 8)/4 = 22/4 = 5.5."] }),
              num({ d: 2, points: 1, fr: "2° Calculez cov(x ; y), sachant que x̄ = 2,5.", en: "2° Compute cov(x; y), given that x̄ = 2.5.", ans: 2, tol: 0.001, sFr: ["Σxy/4 = (3 + 10 + 18 + 32)/4 = 15,75.", "cov = 15,75 − 2,5 × 5,5 = 2."], sEn: ["Σxy/4 = (3 + 10 + 18 + 32)/4 = 15.75.", "cov = 15.75 − 2.5 × 5.5 = 2."] }),
              num({ d: 2, points: 1, fr: "3° Avec cov = 2 et V(x) = 1,25, donnez le coefficient directeur a de la droite de régression de y en x.", en: "3° With cov = 2 and V(x) = 1.25, give the slope a of the regression line of y on x.", ans: 1.6, tol: 0.001, sFr: ["a = cov / V(x) = 2 / 1,25 = 1,6."], sEn: ["a = cov / V(x) = 2 / 1.25 = 1.6."] }),
              num({ d: 3, points: 1.5, fr: "4° Avec cov = 2, V(x) = 1,25 et V(y) = 3,25, calculez le coefficient de corrélation r (à 0,002 près).", en: "4° With cov = 2, V(x) = 1.25 and V(y) = 3.25, compute the correlation coefficient r (to 0.002).", ans: 0.9923, tol: 0.002, sFr: ["r = cov / √(V(x) V(y)) = 2 / √4,0625.", "r ≈ 2 / 2,0156 ≈ 0,992 : forte corrélation positive."], sEn: ["r = cov / √(V(x) V(y)) = 2 / √4.0625.", "r ≈ 2 / 2.0156 ≈ 0.992: strong positive correlation."] }),
            ],
          },
          {
            topic: "MATH.PROBA",
            titleFr: "Exercice 3 – Probabilités (4 points)",
            titleEn: "Exercise 3 – Probability (4 marks)",
            stemFr: "Dans un centre de santé, 20 % des patients reçus pour fièvre ont le paludisme (événement M). Un test rapide est positif (événement T) avec une probabilité 0,9 si le patient a le paludisme et 0,1 sinon.",
            stemEn: "In a health centre, 20% of patients seen for fever have malaria (event M). A rapid test is positive (event T) with probability 0.9 if the patient has malaria and 0.1 otherwise.",
            questions: [
              num({ d: 2, points: 1, fr: "1° Calculez P(T).", en: "1° Compute P(T).", ans: 0.26, tol: 0.001, sFr: ["Probabilités totales : P(T) = 0,2 × 0,9 + 0,8 × 0,1.", "P(T) = 0,18 + 0,08 = 0,26."], sEn: ["Total probability: P(T) = 0.2 × 0.9 + 0.8 × 0.1.", "P(T) = 0.18 + 0.08 = 0.26."] }),
              num({ d: 3, points: 1.5, fr: "2° On admet P(T) = 0,26. Calculez la probabilité qu'un patient testé positif ait le paludisme (à 0,001 près).", en: "2° We admit P(T) = 0.26. Compute the probability that a patient who tests positive has malaria (to 0.001).", ans: 0.6923, tol: 0.001, sFr: ["P_T(M) = P(M ∩ T) / P(T) = 0,18 / 0,26.", "P_T(M) ≈ 0,692."], sEn: ["P_T(M) = P(M ∩ T) / P(T) = 0.18 / 0.26.", "P_T(M) ≈ 0.692."] }),
              num({ d: 2, points: 1.5, fr: "3° Trois patients sont reçus de façon indépendante. Calculez la probabilité qu'exactement un ait le paludisme (à 0,001 près).", en: "3° Three patients are seen independently. Compute the probability that exactly one has malaria (to 0.001).", ans: 0.384, tol: 0.001, sFr: ["Loi binomiale B(3 ; 0,2) : P = C(3 ; 1) × 0,2 × 0,8².", "P = 3 × 0,2 × 0,64 = 0,384."], sEn: ["Binomial law B(3; 0.2): P = C(3; 1) × 0.2 × 0.8².", "P = 3 × 0.2 × 0.64 = 0.384."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.EQ_DIFF",
            titleFr: "Situation – Le plat de la restauratrice (7 points)",
            titleEn: "Situation – The restaurant owner's dish (7 marks)",
            stemFr: "Une restauratrice de Kribi sort du feu un plat de poisson braisé à 85 °C dans une salle à 25 °C. La température θ(t) du plat, t minutes après, vérifie θ' = −0,1(θ − 25) ; on admet que θ(t) = 25 + 60 e^(−0,1t). Elle veut servir ses clients à 60 °C au moins.",
            stemEn: "A restaurant owner in Kribi takes a grilled fish dish off the fire at 85 °C in a room at 25 °C. The dish temperature θ(t), t minutes later, satisfies θ' = −0.1(θ − 25); we admit θ(t) = 25 + 60 e^(−0.1t). She wants to serve customers at 60 °C at least.",
            questions: [
              num({ d: 1, points: 2, fr: "Tâche 1 : calculez la température du plat au bout de 10 minutes, en °C (à 0,1 près).", en: "Task 1: compute the dish temperature after 10 minutes, in °C (to 0.1).", ans: 47.07, tol: 0.1, sFr: ["θ(10) = 25 + 60 e^(−1).", "θ(10) ≈ 25 + 22,07 ≈ 47,1 °C."], sEn: ["θ(10) = 25 + 60 e^(−1).", "θ(10) ≈ 25 + 22.07 ≈ 47.1 °C."] }),
              num({ d: 2, points: 2.5, fr: "Tâche 2 : au bout de combien de minutes le plat atteint-il 40 °C ? (à 0,01 près)", en: "Task 2: after how many minutes does the dish reach 40 °C? (to 0.01)", ans: 13.863, tol: 0.01, sFr: ["60 e^(−0,1t) = 15 ⇔ e^(−0,1t) = 0,25.", "t = 10 ln 4 ≈ 13,86 min."], sEn: ["60 e^(−0.1t) = 15 ⇔ e^(−0.1t) = 0.25.", "t = 10 ln 4 ≈ 13.86 min."] }),
              essay({ d: 2, fr: "Tâche 3 : de combien de temps dispose-t-elle pour servir le plat à 60 °C au moins ? Justifiez et donnez-lui un conseil d'organisation.", en: "Task 3: how much time does she have to serve the dish at 60 °C at least? Justify and give her advice on organisation.", rubric: crit(1, 1, 0.5), sFr: ["θ(t) ≥ 60 ⇔ 60 e^(−0,1t) ≥ 35 ⇔ t ≤ 10 ln(60/35).", "t ≤ 10 ln(12/7) ≈ 5,4 min.", "Conseil : dresser les assiettes avant la sortie du feu et servir en moins de 5 minutes, ou couvrir le plat pour ralentir le refroidissement."], sEn: ["θ(t) ≥ 60 ⇔ 60 e^(−0.1t) ≥ 35 ⇔ t ≤ 10 ln(60/35).", "t ≤ 10 ln(12/7) ≈ 5.4 min.", "Advice: lay the plates before taking the dish off the fire and serve within 5 minutes, or cover the dish to slow cooling."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Mathématiques, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_d-math-2",
    exam: "BAC_D",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Mathématiques, sujet type n° 2",
    titleEn: "Baccalaureate D – Mathematics, model paper no. 2",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FM.GRAPHES",
            titleFr: "Exercice 1 – Graphe pondéré (4,5 points)",
            titleEn: "Exercise 1 – Weighted graph (4.5 marks)",
            stemFr: "Un transporteur relie cinq villes (distances fictives, en km) : Y–M 50 ; Y–S 170 ; M–E 110 ; M–S 120 ; S–E 100 ; E–K 160 ; S–K 300. Le graphe pondéré est représenté sur la figure ci-dessous.",
            stemEn: "A carrier links five towns (fictitious distances, in km): Y–M 50; Y–S 170; M–E 110; M–S 120; S–E 100; E–K 160; S–K 300. The weighted graph is drawn in the figure below.",
            figure: F_GRAPHE_POND,
            questions: [
              num({ d: 2, points: 1.5, fr: "1° Par l'algorithme de Dijkstra, déterminez la plus courte distance de Y à K, en km.", en: "1° Using Dijkstra's algorithm, find the shortest distance from Y to K, in km.", ans: 320, sFr: ["Depuis Y : M = 50, S = min(170 ; 50 + 120) = 170, E = 50 + 110 = 160.", "K = min(160 + 160 ; 170 + 300) = 320 km."], sEn: ["From Y: M = 50, S = min(170; 50 + 120) = 170, E = 50 + 110 = 160.", "K = min(160 + 160; 170 + 300) = 320 km."] }),
              mcq({ d: 2, points: 1, fr: "2° Quel est le plus court chemin de Y à K ?", en: "2° What is the shortest path from Y to K?", c: ["Y – M – E – K", "Y – S – K", "Y – S – E – K", "Y – M – S – K"], ok: 0, sFr: ["Y – M – E – K : 50 + 110 + 160 = 320 km, la plus petite longueur."], sEn: ["Y – M – E – K: 50 + 110 + 160 = 320 km, the smallest length."] }),
              num({ d: 1, points: 1, fr: "3° Quel est le degré du sommet S ?", en: "3° What is the degree of vertex S?", ans: 4, sFr: ["S est relié à Y, M, E et K : degré 4."], sEn: ["S is linked to Y, M, E and K: degree 4."] }),
              num({ d: 1, points: 1, fr: "4° Combien d'arêtes compte ce graphe ?", en: "4° How many edges does this graph have?", ans: 7, sFr: ["On compte les 7 liaisons de l'énoncé."], sEn: ["Count the 7 links given."] }),
            ],
          },
          {
            topic: "MATH.SUITES",
            titleFr: "Exercice 2 – Suites (4,5 points)",
            titleEn: "Exercise 2 – Sequences (4.5 marks)",
            stemFr: "Soit (uₙ) définie par u₀ = 0 et uₙ₊₁ = 0,8 uₙ + 2. On pose vₙ = uₙ − 10.",
            stemEn: "Let (uₙ) be defined by u₀ = 0 and uₙ₊₁ = 0.8 uₙ + 2. Let vₙ = uₙ − 10.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez u₂.", en: "1° Compute u₂.", ans: 3.6, tol: 0.001, sFr: ["u₁ = 2 ; u₂ = 0,8 × 2 + 2 = 3,6."], sEn: ["u₁ = 2; u₂ = 0.8 × 2 + 2 = 3.6."] }),
              num({ d: 2, points: 1, fr: "2° (vₙ) est géométrique. Donnez sa raison.", en: "2° (vₙ) is geometric. Give its ratio.", ans: 0.8, sFr: ["vₙ₊₁ = 0,8 uₙ + 2 − 10 = 0,8 (uₙ − 10) = 0,8 vₙ."], sEn: ["vₙ₊₁ = 0.8 uₙ + 2 − 10 = 0.8 (uₙ − 10) = 0.8 vₙ."] }),
              num({ d: 2, points: 1, fr: "3° On admet uₙ = 10 − 10 × 0,8ⁿ. Donnez la limite de (uₙ).", en: "3° We admit uₙ = 10 − 10 × 0.8ⁿ. Give the limit of (uₙ).", ans: 10, sFr: ["0,8ⁿ → 0 car 0 < 0,8 < 1, donc uₙ → 10."], sEn: ["0.8ⁿ → 0 since 0 < 0.8 < 1, so uₙ → 10."] }),
              num({ d: 2, points: 1.5, fr: "4° Avec uₙ = 10 − 10 × 0,8ⁿ, calculez u₅ (à 0,001 près).", en: "4° With uₙ = 10 − 10 × 0.8ⁿ, compute u₅ (to 0.001).", ans: 6.7232, tol: 0.001, sFr: ["0,8⁵ = 0,32768.", "u₅ = 10 − 3,2768 = 6,7232."], sEn: ["0.8⁵ = 0.32768.", "u₅ = 10 − 3.2768 = 6.7232."] }),
            ],
          },
          {
            topic: "FM.ESPACE_TLE",
            titleFr: "Exercice 3 – Géométrie dans l'espace (4 points)",
            titleEn: "Exercise 3 – Solid geometry (4 marks)",
            stemFr: "Dans un repère orthonormé (O ; i, j, k), on considère A(1 ; 0 ; 0), B(0 ; 2 ; 0) et C(0 ; 0 ; 3). Le tétraèdre OABC est représenté en perspective sur la figure ci-dessous.",
            stemEn: "In an orthonormal frame (O; i, j, k), consider A(1; 0; 0), B(0; 2; 0) and C(0; 0; 3). Tetrahedron OABC is drawn in perspective in the figure below.",
            figure: F_TETRA,
            questions: [
              mcq({ d: 2, points: 1, fr: "1° Une équation du plan (ABC) est :", en: "1° An equation of plane (ABC) is:", c: ["6x + 3y + 2z = 6", "x + 2y + 3z = 1", "2x + 3y + 6z = 6", "x + y + z = 1"], ok: 0, sFr: ["Plan x/1 + y/2 + z/3 = 1, soit 6x + 3y + 2z = 6 ; A, B et C le vérifient."], sEn: ["Plane x/1 + y/2 + z/3 = 1, i.e. 6x + 3y + 2z = 6; A, B and C satisfy it."] }),
              num({ d: 2, points: 1, fr: "2° Calculez la distance de O au plan 6x + 3y + 2z = 6 (à 0,001 près).", en: "2° Compute the distance from O to the plane 6x + 3y + 2z = 6 (to 0.001).", ans: 0.857, tol: 0.001, sFr: ["d = |−6| / √(36 + 9 + 4) = 6/7.", "d ≈ 0,857."], sEn: ["d = |−6| / √(36 + 9 + 4) = 6/7.", "d ≈ 0.857."] }),
              num({ d: 2, points: 1, fr: "3° Calculez l'aire du triangle ABC.", en: "3° Compute the area of triangle ABC.", ans: 3.5, tol: 0.001, sFr: ["AB ∧ AC = (−1 ; 2 ; 0) ∧ (−1 ; 0 ; 3) = (6 ; 3 ; 2), de norme 7.", "Aire = 7/2 = 3,5."], sEn: ["AB × AC = (−1; 2; 0) × (−1; 0; 3) = (6; 3; 2), of norm 7.", "Area = 7/2 = 3.5."] }),
              num({ d: 1, points: 1, fr: "4° Calculez le volume du tétraèdre OABC.", en: "4° Compute the volume of tetrahedron OABC.", ans: 1, sFr: ["V = (1/3) × aire(OAB) × OC = (1/3) × 1 × 3.", "V = 1."], sEn: ["V = (1/3) × area(OAB) × OC = (1/3) × 1 × 3.", "V = 1."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.LN",
            titleFr: "Situation – L'engrais du planteur de cacao (7 points)",
            titleEn: "Situation – The cocoa farmer's fertiliser (7 marks)",
            stemFr: "Un planteur de cacao de Mbalmayo épand x dizaines de kg d'engrais par hectare (1 ≤ x ≤ 10). Le rendement obtenu, en tonnes par hectare, est R(x) = 2 + 3 ln x − 0,5x. Son voisin épand 100 kg par hectare.",
            stemEn: "A cocoa farmer in Mbalmayo spreads x tens of kg of fertiliser per hectare (1 ≤ x ≤ 10). The yield, in tonnes per hectare, is R(x) = 2 + 3 ln x − 0.5x. His neighbour spreads 100 kg per hectare.",
            questions: [
              num({ d: 2, points: 2, fr: "Tâche 1 : pour quelle valeur de x le rendement est-il maximal ?", en: "Task 1: for which value of x is the yield maximal?", ans: 6, sFr: ["R'(x) = 3/x − 0,5 = (6 − x)/(2x).", "R' > 0 avant 6, R' < 0 après : maximum en x = 6, soit 60 kg/ha."], sEn: ["R'(x) = 3/x − 0.5 = (6 − x)/(2x).", "R' > 0 before 6, R' < 0 after: maximum at x = 6, i.e. 60 kg/ha."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez ce rendement maximal, en t/ha (à 0,01 près).", en: "Task 2: compute this maximum yield, in t/ha (to 0.01).", ans: 4.375, tol: 0.01, sFr: ["R(6) = 2 + 3 ln 6 − 3 = 3 ln 6 − 1.", "R(6) ≈ 5,375 − 1 ≈ 4,38 t/ha."], sEn: ["R(6) = 2 + 3 ln 6 − 3 = 3 ln 6 − 1.", "R(6) ≈ 5.375 − 1 ≈ 4.38 t/ha."] }),
              essay({ d: 2, fr: "Tâche 3 : le voisin pense que « plus on met d'engrais, plus on récolte ». Montrez-lui par un calcul qu'il se trompe et conseillez-le.", en: "Task 3: the neighbour thinks “the more fertiliser, the bigger the harvest”. Show him by a calculation that he is wrong and advise him.", rubric: crit(1, 1.5, 0.5), sFr: ["R(10) = 2 + 3 ln 10 − 5 ≈ 3,91 t/ha, contre 4,38 t/ha pour 60 kg/ha.", "Il dépense 40 kg d'engrais de plus par hectare pour récolter environ 0,47 t de moins.", "Conseil : réduire la dose à 60 kg/ha ; l'excès d'engrais coûte cher et pollue les sols et les cours d'eau."], sEn: ["R(10) = 2 + 3 ln 10 − 5 ≈ 3.91 t/ha, against 4.38 t/ha for 60 kg/ha.", "He spends 40 kg more fertiliser per hectare to harvest about 0.47 t less.", "Advice: cut the dose to 60 kg/ha; excess fertiliser is costly and pollutes soil and streams."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – SVTEEHB ─────────────────────────────
  paper({
    id: "paper-bac_d-svt-1",
    exam: "BAC_D",
    subject: "SVT",
    kind: "PAPER",
    titleFr: "Baccalauréat D – SVTEEHB, sujet type n° 1",
    titleEn: "Baccalaureate D – Biology (SVTEEHB), model paper no. 1",
    durationMin: 240,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (20 points)",
        titleEn: "Part A – Assessment of resources (20 marks)",
        blocks: [
          {
            topic: "SVT.IMMUNO",
            titleFr: "Exercice 1 – Évaluation des savoirs : immunologie (8 points)",
            titleEn: "Exercise 1 – Knowledge: immunology (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Les anticorps sont sécrétés par :", en: "1° Antibodies are secreted by:", c: [{ fr: "les plasmocytes", en: "plasma cells" }, { fr: "les hématies", en: "red blood cells" }, { fr: "les lymphocytes T4", en: "T4 lymphocytes" }, { fr: "les plaquettes", en: "platelets" }], ok: 0, sFr: ["Les lymphocytes B activés se différencient en plasmocytes qui sécrètent les anticorps."], sEn: ["Activated B lymphocytes differentiate into plasma cells which secrete antibodies."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : le VIH détruit principalement les lymphocytes T4 (CD4).", en: "2° True or false: HIV mainly destroys T4 (CD4) lymphocytes.", ok: true, sFr: ["Le VIH se fixe sur la protéine CD4 et détruit les T4, ce qui affaiblit toute la réponse immunitaire. Vrai."], sEn: ["HIV binds to the CD4 protein and destroys T4 cells, weakening the whole immune response. True."] }),
              mcq({ d: 2, points: 2, fr: "3° La vaccination protège durablement parce qu'elle :", en: "3° Vaccination gives lasting protection because it:", c: [{ fr: "provoque la formation de cellules mémoire", en: "triggers the formation of memory cells" }, { fr: "injecte des anticorps", en: "injects antibodies" }, { fr: "tue tous les microbes du corps", en: "kills all microbes in the body" }, { fr: "remplace les globules blancs", en: "replaces white blood cells" }], ok: 0, sFr: ["Le vaccin déclenche une réponse primaire et laisse des lymphocytes mémoire qui réagiront vite au vrai microbe."], sEn: ["The vaccine triggers a primary response and leaves memory lymphocytes that react quickly to the real microbe."] }),
              mcq({ d: 1, points: 2, fr: "4° Laquelle de ces réactions est une défense non spécifique ?", en: "4° Which of these is a non-specific defence?", c: [{ fr: "La phagocytose", en: "Phagocytosis" }, { fr: "La production d'anticorps anti-tétanos", en: "Production of anti-tetanus antibodies" }, { fr: "La lyse d'une cellule infectée par un T8 spécifique", en: "Lysis of an infected cell by a specific T8" }, { fr: "La mémoire immunitaire", en: "Immune memory" }], ok: 0, sFr: ["La phagocytose s'exerce contre tout élément étranger, sans reconnaissance d'un antigène précis."], sEn: ["Phagocytosis acts against any foreign element, without recognising a specific antigen."] }),
            ],
          },
          {
            topic: "SVT.GENETIQUE",
            titleFr: "Exercice 2 – Évaluation des savoir-faire : un croisement chez le maïs (12 points)",
            titleEn: "Exercise 2 – Skills: a cross in maize (12 marks)",
            stemFr: "On croise deux lignées pures de maïs : grains jaunes et lisses × grains blancs et ridés. Tous les grains de F1 sont jaunes et lisses. Les plantes de F1 croisées entre elles donnent en F2 1 600 grains : 900 jaunes lisses, 300 jaunes ridés, 300 blancs lisses et 100 blancs ridés.",
            stemEn: "Two pure lines of maize are crossed: yellow smooth grains × white wrinkled grains. All F1 grains are yellow and smooth. F1 plants crossed together give 1,600 F2 grains: 900 yellow smooth, 300 yellow wrinkled, 300 white smooth and 100 white wrinkled.",
            questions: [
              mcq({ d: 1, points: 3, fr: "1° Que montre l'homogénéité de F1 ?", en: "1° What does the uniformity of F1 show?", c: [{ fr: "Les parents sont de lignée pure ; « jaune » et « lisse » sont dominants", en: "The parents are pure lines; “yellow” and “smooth” are dominant" }, { fr: "« blanc » et « ridé » sont dominants", en: "“white” and “wrinkled” are dominant" }, { fr: "Les deux gènes sont liés au sexe", en: "Both genes are sex-linked" }, { fr: "Il y a codominance", en: "There is codominance" }], ok: 0, sFr: ["Première loi de Mendel : F1 homogène, le phénotype exprimé est dominant."], sEn: ["Mendel's first law: uniform F1; the phenotype expressed is dominant."] }),
              num({ d: 2, points: 3, fr: "2° Si les gènes sont indépendants, combien de grains blancs et ridés attend-on sur 1 600 ?", en: "2° If the genes are independent, how many white wrinkled grains are expected out of 1,600?", ans: 100, sFr: ["Proportion attendue du double récessif : 1/16.", "1 600 / 16 = 100, ce qui correspond à l'observation."], sEn: ["Expected proportion of the double recessive: 1/16.", "1,600 / 16 = 100, matching the observation."] }),
              mcq({ d: 2, points: 3, fr: "3° Les proportions 9/16, 3/16, 3/16, 1/16 indiquent que :", en: "3° The proportions 9/16, 3/16, 3/16, 1/16 show that:", c: [{ fr: "les deux gènes sont indépendants (sur des chromosomes différents)", en: "the two genes are independent (on different chromosomes)" }, { fr: "les deux gènes sont totalement liés", en: "the two genes are fully linked" }, { fr: "il s'agit d'un seul gène", en: "only one gene is involved" }, { fr: "il y a eu mutation", en: "a mutation occurred" }], ok: 0, sFr: ["Le rapport 9 : 3 : 3 : 1 traduit le brassage interchromosomique de deux gènes indépendants."], sEn: ["The 9 : 3 : 3 : 1 ratio reflects independent assortment of two independent genes."] }),
              num({ d: 2, points: 3, fr: "4° On croise une plante F1 avec une plante à grains blancs ridés (test-cross) et on obtient 400 grains. Combien de grains jaunes lisses attend-on ?", en: "4° An F1 plant is crossed with a white wrinkled plant (test cross), giving 400 grains. How many yellow smooth grains are expected?", ans: 100, sFr: ["F1 (JjLl) donne 4 types de gamètes équiprobables ; le parent récessif ne donne que jl.", "Quatre phénotypes à 1/4 chacun : 400 / 4 = 100."], sEn: ["F1 (YySs) gives 4 equally likely gamete types; the recessive parent only gives ys.", "Four phenotypes at 1/4 each: 400 / 4 = 100."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (20 points)",
        titleEn: "Part B – Assessment of skills (20 marks)",
        blocks: [
          {
            topic: "FS.SVT.GLYCEMIE",
            titleFr: "Situation 1 – La glycémie de l'oncle Ndongo (10 points)",
            titleEn: "Situation 1 – Uncle Ndongo's blood sugar (10 marks)",
            stemFr: "L'oncle Ndongo, 52 ans, habite Douala. Il a souvent soif et urine beaucoup. Sa glycémie à jeun est de 1,6 g/L (valeurs normales : 0,7 à 1,1 g/L). On estime son volume sanguin à 5 L.",
            stemEn: "Uncle Ndongo, 52, lives in Douala. He is often thirsty and urinates a lot. His fasting blood glucose is 1.6 g/L (normal values: 0.7 to 1.1 g/L). His blood volume is about 5 L.",
            questions: [
              num({ d: 1, points: 3, fr: "Tâche 1 : calculez la masse de glucose présente dans son sang, en grammes.", en: "Task 1: compute the mass of glucose in his blood, in grams.", ans: 8, sFr: ["m = glycémie × volume = 1,6 × 5.", "m = 8 g (au lieu de 5,5 g au plus pour 1,1 g/L)."], sEn: ["m = blood glucose × volume = 1.6 × 5.", "m = 8 g (instead of at most 5.5 g at 1.1 g/L)."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez à sa famille l'origine probable de cette hyperglycémie, en précisant le rôle de l'insuline.", en: "Task 2: explain to his family the likely cause of this high blood sugar, stating the role of insulin.", rubric: crit(1, 1.5, 0.5), sFr: ["L'insuline, sécrétée par les cellules β des îlots de Langerhans du pancréas, est la seule hormone hypoglycémiante.", "Elle fait entrer le glucose dans les cellules et favorise son stockage en glycogène dans le foie et les muscles.", "Un défaut de sécrétion ou d'action de l'insuline (diabète) laisse le glucose dans le sang ; au-delà du seuil rénal, il passe dans les urines et entraîne soif et urines abondantes."], sEn: ["Insulin, secreted by the β cells of the islets of Langerhans in the pancreas, is the only hormone that lowers blood sugar.", "It makes glucose enter cells and promotes its storage as glycogen in the liver and muscles.", "Lack of insulin secretion or action (diabetes) leaves glucose in the blood; above the renal threshold it passes into urine, causing thirst and heavy urination."] }),
              essay({ d: 2, fr: "Tâche 3 : rédigez pour l'oncle quatre conseils d'hygiène de vie adaptés.", en: "Task 3: write four suitable lifestyle tips for the uncle.", rubric: crit(1.5, 1.5, 1), sFr: ["Consulter un médecin et contrôler régulièrement sa glycémie.", "Réduire les sucres rapides (boissons sucrées, beignets) et préférer légumes, légumineuses et céréales complètes.", "Pratiquer une activité physique régulière (marche de 30 minutes par jour) et surveiller son poids."], sEn: ["See a doctor and check blood sugar regularly.", "Cut fast sugars (sweet drinks, fritters) and prefer vegetables, legumes and whole grains.", "Exercise regularly (30 minutes of walking a day) and watch his weight."] }),
            ],
          },
          {
            topic: "FS.SVT.ECOLOGIE",
            titleFr: "Situation 2 – Un pesticide dans le lac (10 points)",
            titleEn: "Situation 2 – A pesticide in the lake (10 marks)",
            stemFr: "Des pêcheurs observent la mort d'oiseaux piscivores au bord d'un lac entouré de plantations traitées. Concentrations d'un pesticide mesurées (en ppm) : plancton 0,04 ; petits poissons 0,5 ; gros poissons 2 ; oiseaux piscivores 25.",
            stemEn: "Fishermen notice fish-eating birds dying by a lake surrounded by sprayed plantations. Measured concentrations of a pesticide (in ppm): plankton 0.04; small fish 0.5; large fish 2; fish-eating birds 25.",
            questions: [
              num({ d: 1, points: 4, fr: "Tâche 1 : par combien la concentration est-elle multipliée entre le plancton et les oiseaux ?", en: "Task 1: by what factor does the concentration increase between plankton and birds?", ans: 625, sFr: ["Facteur = 25 / 0,04.", "Facteur = 625."], sEn: ["Factor = 25 / 0.04.", "Factor = 625."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez aux pêcheurs pourquoi les oiseaux sont les plus touchés et proposez deux mesures pour protéger le lac et leur santé.", en: "Task 2: explain to the fishermen why the birds are the most affected and propose two measures to protect the lake and their health.", rubric: crit(2, 3, 1), sFr: ["Le pesticide, peu dégradable et stocké dans les graisses, s'accumule à chaque maillon de la chaîne alimentaire (bioamplification).", "Les oiseaux, au sommet de la chaîne, mangent beaucoup de poissons contaminés : ils concentrent le plus de pesticide ; l'homme qui mange ces poissons est aussi exposé.", "Mesures : limiter les pesticides près du lac (bandes enherbées, lutte biologique), et informer les planteurs et les consommateurs."], sEn: ["The pesticide, hardly degradable and stored in fat, builds up at each link of the food chain (biomagnification).", "Birds, at the top of the chain, eat many contaminated fish: they hold the most pesticide; people who eat the fish are also exposed.", "Measures: limit pesticides near the lake (grass buffer strips, biological control) and inform planters and consumers."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Physique ─────────────────────────────
  paper({
    id: "paper-bac_d-phy-1",
    exam: "BAC_D",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Physique, sujet type n° 1",
    titleEn: "Baccalaureate D – Physics, model paper no. 1",
    durationMin: 180,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "FS.PHY.OSC_MECA",
            titleFr: "Exercice 1 – Évaluation des savoirs : oscillateurs mécaniques (8 points)",
            titleEn: "Exercise 1 – Knowledge: mechanical oscillators (8 marks)",
            stemFr: "La figure ci-dessous représente un pendule élastique horizontal : un solide de masse m, fixé à un ressort de raideur k, glisse sans frottement ; O est sa position d'équilibre.",
            stemEn: "The figure below shows a horizontal spring-mass oscillator: a body of mass m, attached to a spring of stiffness k, slides without friction; O is its equilibrium position.",
            figure: F_RESSORT,
            questions: [
              mcq({ d: 1, points: 2, fr: "1° La période propre d'un pendule élastique (masse m, raideur k) est :", en: "1° The natural period of a spring-mass oscillator (mass m, stiffness k) is:", c: ["T₀ = 2π √(m/k)", "T₀ = 2π √(k/m)", "T₀ = 2π m/k", "T₀ = √(mk)"], ok: 0, sFr: ["ω₀ = √(k/m), donc T₀ = 2π/ω₀ = 2π √(m/k)."], sEn: ["ω₀ = √(k/m), so T₀ = 2π/ω₀ = 2π √(m/k)."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : pour de petites oscillations, la période d'un pendule simple ne dépend pas de sa masse.", en: "2° True or false: for small oscillations, the period of a simple pendulum does not depend on its mass.", ok: true, sFr: ["T₀ = 2π √(ℓ/g) ne fait pas intervenir la masse. Vrai."], sEn: ["T₀ = 2π √(ℓ/g) does not involve the mass. True."] }),
              mcq({ d: 1, points: 2, fr: "3° Pour un oscillateur non amorti, l'énergie mécanique :", en: "3° For an undamped oscillator, the mechanical energy:", c: [{ fr: "se conserve", en: "is conserved" }, { fr: "diminue", en: "decreases" }, { fr: "augmente", en: "increases" }, { fr: "est nulle", en: "is zero" }], ok: 0, sFr: ["Sans frottements, l'énergie cinétique et l'énergie potentielle s'échangent, leur somme reste constante."], sEn: ["Without friction, kinetic and potential energy exchange and their sum stays constant."] }),
              num({ d: 1, points: 2, fr: "4° Calculez la pulsation propre ω₀ (rad/s) pour k = 40 N/m et m = 0,1 kg.", en: "4° Compute the natural angular frequency ω₀ (rad/s) for k = 40 N/m and m = 0.1 kg.", ans: 20, sFr: ["ω₀ = √(k/m) = √400 = 20 rad/s."], sEn: ["ω₀ = √(k/m) = √400 = 20 rad/s."] }),
            ],
          },
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Exercice 2 – Application des savoirs : charge d'un condensateur (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: charging a capacitor (8 marks)",
            stemFr: "Un condensateur de capacité C = 100 μF, initialement déchargé, est chargé à travers un conducteur ohmique R = 10 kΩ par un générateur de tension constante E = 12 V. Le circuit est schématisé sur la figure ci-dessous ; on ferme l'interrupteur K à t = 0.",
            stemEn: "A capacitor C = 100 μF, initially uncharged, is charged through a resistor R = 10 kΩ by a constant voltage source E = 12 V. The circuit is shown in the figure below; switch K is closed at t = 0.",
            figure: F_RC,
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez la constante de temps τ, en secondes.", en: "1° Compute the time constant τ, in seconds.", ans: 1, sFr: ["τ = RC = 10⁴ × 10⁻⁴ = 1 s."], sEn: ["τ = RC = 10⁴ × 10⁻⁴ = 1 s."] }),
              num({ d: 2, points: 2, fr: "2° u_C(t) = E(1 − e^(−t/τ)). Calculez u_C(τ), en V (à 0,02 près).", en: "2° u_C(t) = E(1 − e^(−t/τ)). Compute u_C(τ), in V (to 0.02).", ans: 7.585, tol: 0.02, sFr: ["u_C(τ) = 12 (1 − e^(−1)) = 12 × 0,632.", "u_C(τ) ≈ 7,59 V."], sEn: ["u_C(τ) = 12 (1 − e^(−1)) = 12 × 0.632.", "u_C(τ) ≈ 7.59 V."] }),
              num({ d: 2, points: 2, fr: "3° Calculez l'énergie stockée quand le condensateur est complètement chargé, en J.", en: "3° Compute the energy stored when the capacitor is fully charged, in J.", ans: 0.0072, tol: 0.0001, sFr: ["W = ½ C E² = 0,5 × 10⁻⁴ × 144.", "W = 7,2 × 10⁻³ J."], sEn: ["W = ½ C E² = 0.5 × 10⁻⁴ × 144.", "W = 7.2 × 10⁻³ J."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : on considère la charge pratiquement terminée au bout de 5τ.", en: "4° True or false: charging is considered practically complete after 5τ.", ok: true, sFr: ["u_C(5τ) = E(1 − e^(−5)) ≈ 0,993 E. Vrai."], sEn: ["u_C(5τ) = E(1 − e^(−5)) ≈ 0.993 E. True."] }),
            ],
          },
          {
            topic: "FS.PHY.PHOTON",
            titleFr: "Exercice 3 – Utilisation des savoirs : effet photoélectrique (8 points)",
            titleEn: "Exercise 3 – Using knowledge: photoelectric effect (8 marks)",
            stemFr: "Une cellule photoélectrique au césium (travail d'extraction W₀ = 1,9 eV) est éclairée par une lumière de longueur d'onde λ = 450 nm. Données : h = 6,63 × 10⁻³⁴ J·s ; c = 3 × 10⁸ m/s ; 1 eV = 1,6 × 10⁻¹⁹ J.",
            stemEn: "A caesium photocell (work function W₀ = 1.9 eV) is lit by light of wavelength λ = 450 nm. Data: h = 6.63 × 10⁻³⁴ J·s; c = 3 × 10⁸ m/s; 1 eV = 1.6 × 10⁻¹⁹ J.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez l'énergie d'un photon incident, en eV (à 0,02 près).", en: "1° Compute the energy of an incident photon, in eV (to 0.02).", ans: 2.76, tol: 0.02, sFr: ["E = hc/λ = 6,63 × 10⁻³⁴ × 3 × 10⁸ / 4,5 × 10⁻⁷ ≈ 4,42 × 10⁻¹⁹ J.", "E ≈ 4,42 × 10⁻¹⁹ / 1,6 × 10⁻¹⁹ ≈ 2,76 eV."], sEn: ["E = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸ / 4.5 × 10⁻⁷ ≈ 4.42 × 10⁻¹⁹ J.", "E ≈ 4.42 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹ ≈ 2.76 eV."] }),
              num({ d: 2, points: 2, fr: "2° On admet E = 2,76 eV. Calculez l'énergie cinétique maximale des électrons émis, en eV.", en: "2° We admit E = 2.76 eV. Compute the maximum kinetic energy of the emitted electrons, in eV.", ans: 0.86, tol: 0.02, sFr: ["Relation d'Einstein : Ec max = E − W₀.", "Ec max = 2,76 − 1,9 = 0,86 eV."], sEn: ["Einstein's relation: Ec max = E − W₀.", "Ec max = 2.76 − 1.9 = 0.86 eV."] }),
              num({ d: 2, points: 2, fr: "3° Calculez la longueur d'onde seuil λ₀ du césium, en nm (à 2 nm près).", en: "3° Compute the threshold wavelength λ₀ of caesium, in nm (to 2 nm).", ans: 654, tol: 2, sFr: ["λ₀ = hc / W₀ = 1,989 × 10⁻²⁵ / (1,9 × 1,6 × 10⁻¹⁹).", "λ₀ ≈ 6,54 × 10⁻⁷ m ≈ 654 nm."], sEn: ["λ₀ = hc / W₀ = 1.989 × 10⁻²⁵ / (1.9 × 1.6 × 10⁻¹⁹).", "λ₀ ≈ 6.54 × 10⁻⁷ m ≈ 654 nm."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : une lumière rouge de 700 nm provoque l'émission d'électrons par cette cellule.", en: "4° True or false: red light at 700 nm makes this cell emit electrons.", ok: false, sFr: ["700 nm > λ₀ ≈ 654 nm : l'énergie du photon est inférieure à W₀, pas d'émission. Faux."], sEn: ["700 nm > λ₀ ≈ 654 nm: the photon energy is below W₀, no emission. False."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (16 points)",
        titleEn: "Part B – Assessment of skills (16 marks)",
        blocks: [
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Situation – L'âge d'un masque en bois (16 points)",
            titleEn: "Situation – The age of a wooden mask (16 marks)",
            stemFr: "Un antiquaire de Foumban affirme qu'un masque en bois a 3 000 ans. Un laboratoire mesure que l'activité du carbone 14 du bois du masque vaut 80 % de celle d'un bois vivant. Période du carbone 14 : T = 5 730 ans. Loi de décroissance : A(t) = A₀ e^(−λt).",
            stemEn: "An antique dealer in Foumban claims that a wooden mask is 3,000 years old. A laboratory finds that the carbon-14 activity of the mask's wood is 80% of that of living wood. Carbon-14 half-life: T = 5,730 years. Decay law: A(t) = A₀ e^(−λt).",
            questions: [
              num({ d: 1, points: 5, fr: "Tâche 1 : calculez la constante radioactive λ du carbone 14, en 10⁻⁴ an⁻¹ (à 0,01 près).", en: "Task 1: compute the decay constant λ of carbon 14, in 10⁻⁴ yr⁻¹ (to 0.01).", ans: 1.21, tol: 0.01, sFr: ["λ = ln 2 / T = 0,6931 / 5 730.", "λ ≈ 1,21 × 10⁻⁴ an⁻¹."], sEn: ["λ = ln 2 / T = 0.6931 / 5,730.", "λ ≈ 1.21 × 10⁻⁴ yr⁻¹."] }),
              num({ d: 2, points: 5, fr: "Tâche 2 : calculez l'âge du masque, en années (à 10 ans près).", en: "Task 2: compute the age of the mask, in years (to 10 years).", ans: 1845, tol: 10, sFr: ["A/A₀ = 0,80 ⇔ t = ln(1/0,80) / λ = T × ln 1,25 / ln 2.", "t ≈ 5 730 × 0,2231 / 0,6931 ≈ 1 845 ans."], sEn: ["A/A₀ = 0.80 ⇔ t = ln(1/0.80) / λ = T × ln 1.25 / ln 2.", "t ≈ 5,730 × 0.2231 / 0.6931 ≈ 1,845 years."] }),
              essay({ d: 3, fr: "Tâche 3 : rédigez pour un acheteur un avis argumenté sur l'affirmation de l'antiquaire.", en: "Task 3: write a reasoned opinion for a buyer on the dealer's claim.", rubric: crit(2, 3, 1), sFr: ["Si le masque avait 3 000 ans, on aurait A/A₀ = 2^(−3 000/5 730) ≈ 0,70, soit 70 % et non 80 %.", "La mesure donne environ 1 850 ans : le masque est ancien, mais nettement plus jeune qu'annoncé.", "Avis : l'affirmation est exagérée ; le prix doit être revu, et l'on peut demander un certificat de datation."], sEn: ["If the mask were 3,000 years old, A/A₀ = 2^(−3,000/5,730) ≈ 0.70, i.e. 70%, not 80%.", "The measurement gives about 1,850 years: the mask is old, but clearly younger than claimed.", "Opinion: the claim is exaggerated; the price should be reviewed and a dating certificate requested."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Chimie ─────────────────────────────
  paper({
    id: "paper-bac_d-chi-1",
    exam: "BAC_D",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Chimie, sujet type n° 1",
    titleEn: "Baccalaureate D – Chemistry, model paper no. 1",
    durationMin: 180,
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (24 points)",
        titleEn: "Part A – Assessment of resources (24 marks)",
        blocks: [
          {
            topic: "FS.CHI.AMINES_AA",
            titleFr: "Exercice 1 – Évaluation des savoirs : acides α-aminés (8 points)",
            titleEn: "Exercise 1 – Knowledge: α-amino acids (8 marks)",
            stemFr: "",
            stemEn: "",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° La formule de la glycine est :", en: "1° The formula of glycine is:", c: ["H₂N–CH₂–COOH", "CH₃–CH(NH₂)–COOH", "H₂N–CH₂–CH₂–OH", "CH₃–CO–NH₂"], ok: 0, sFr: ["La glycine est l'acide α-aminé le plus simple : R = H."], sEn: ["Glycine is the simplest α-amino acid: R = H."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : tous les acides α-aminés naturels sauf la glycine sont chiraux.", en: "2° True or false: all natural α-amino acids except glycine are chiral.", ok: true, sFr: ["Le carbone α porte 4 groupes différents sauf pour la glycine (deux H). Vrai."], sEn: ["The α carbon carries 4 different groups except in glycine (two H). True."] }),
              mcq({ d: 1, points: 2, fr: "3° La liaison peptidique est :", en: "3° The peptide bond is:", c: ["–CO–NH–", "–COO–", "–O–", "–NH–NH–"], ok: 0, sFr: ["Elle résulte de la condensation du groupe –COOH d'un acide aminé avec le groupe –NH₂ d'un autre."], sEn: ["It results from condensation of the –COOH of one amino acid with the –NH₂ of another."] }),
              num({ d: 2, points: 2, fr: "4° Combien de dipeptides différents peut-on former à partir de la glycine et de l'alanine (un même acide pouvant être utilisé deux fois) ?", en: "4° How many different dipeptides can be formed from glycine and alanine (the same acid may be used twice)?", ans: 4, sFr: ["Gly-Gly, Gly-Ala, Ala-Gly, Ala-Ala.", "4 dipeptides (l'ordre compte)."], sEn: ["Gly-Gly, Gly-Ala, Ala-Gly, Ala-Ala.", "4 dipeptides (order matters)."] }),
            ],
          },
          {
            topic: "FS.CHI.ESTERS",
            titleFr: "Exercice 2 – Application des savoirs : estérification (8 points)",
            titleEn: "Exercise 2 – Applying knowledge: esterification (8 marks)",
            stemFr: "On chauffe à reflux 1 mol d'acide éthanoïque et 1 mol d'éthanol, avec quelques gouttes d'acide sulfurique. À l'équilibre, il s'est formé 2/3 mol d'éthanoate d'éthyle. Le montage de chauffage à reflux est schématisé sur la figure ci-dessous.",
            stemEn: "1 mol of ethanoic acid and 1 mol of ethanol are refluxed with a few drops of sulfuric acid. At equilibrium, 2/3 mol of ethyl ethanoate has formed. The reflux apparatus is shown in the figure below.",
            figure: F_REFLUX,
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez le rendement de l'estérification, en % (à 0,5 près).", en: "1° Compute the esterification yield, in % (to 0.5).", ans: 66.7, tol: 0.5, sFr: ["r = (2/3) / 1 ≈ 66,7 %."], sEn: ["r = (2/3) / 1 ≈ 66.7%."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la constante d'équilibre K.", en: "2° Compute the equilibrium constant K.", ans: 4, tol: 0.01, sFr: ["À l'équilibre : ester = eau = 2/3 mol, acide = alcool = 1/3 mol.", "K = (2/3)² / (1/3)² = 4."], sEn: ["At equilibrium: ester = water = 2/3 mol, acid = alcohol = 1/3 mol.", "K = (2/3)² / (1/3)² = 4."] }),
              num({ d: 3, points: 2, fr: "3° Avec K = 4, on part de 1 mol d'acide et 2 mol d'éthanol. Quelle quantité d'ester obtient-on à l'équilibre, en mol (à 0,005 près) ?", en: "3° With K = 4, start from 1 mol of acid and 2 mol of ethanol. What amount of ester is obtained at equilibrium, in mol (to 0.005)?", ans: 0.845, tol: 0.005, sFr: ["x² / ((1 − x)(2 − x)) = 4 ⇔ 3x² − 12x + 8 = 0.", "x = (12 − √48)/6 ≈ 0,845 mol (l'autre racine dépasse 1)."], sEn: ["x² / ((1 − x)(2 − x)) = 4 ⇔ 3x² − 12x + 8 = 0.", "x = (12 − √48)/6 ≈ 0.845 mol (the other root exceeds 1)."] }),
              mcq({ d: 1, points: 2, fr: "4° Quel est le rôle de l'acide sulfurique ?", en: "4° What is the role of sulfuric acid?", c: [{ fr: "Catalyseur : il accélère la réaction sans changer l'équilibre", en: "Catalyst: it speeds up the reaction without changing the equilibrium" }, { fr: "Il augmente le rendement final", en: "It increases the final yield" }, { fr: "Il est un réactif consommé", en: "It is a consumed reactant" }, { fr: "Il neutralise l'ester", en: "It neutralises the ester" }], ok: 0, sFr: ["Un catalyseur modifie la vitesse, pas la composition à l'équilibre."], sEn: ["A catalyst changes the rate, not the equilibrium composition."] }),
            ],
          },
          {
            topic: "PF.CHI.TAMPONS",
            titleFr: "Exercice 3 – Utilisation des savoirs : solution tampon (8 points)",
            titleEn: "Exercise 3 – Using knowledge: buffer solution (8 marks)",
            stemFr: "On mélange 0,1 mol d'acide éthanoïque et 0,1 mol d'éthanoate de sodium dans 1 L d'eau. pKa (CH₃COOH/CH₃COO⁻) = 4,8.",
            stemEn: "0.1 mol of ethanoic acid and 0.1 mol of sodium ethanoate are mixed in 1 L of water. pKa (CH₃COOH/CH₃COO⁻) = 4.8.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez le pH du mélange.", en: "1° Compute the pH of the mixture.", ans: 4.8, tol: 0.01, sFr: ["pH = pKa + log([A⁻]/[AH]) = 4,8 + log 1 = 4,8."], sEn: ["pH = pKa + log([A⁻]/[AH]) = 4.8 + log 1 = 4.8."] }),
              mcq({ d: 1, points: 2, fr: "2° Une solution tampon est une solution dont le pH :", en: "2° A buffer solution is one whose pH:", c: [{ fr: "varie peu par ajout modéré d'acide, de base ou par dilution", en: "changes little on moderate addition of acid, base or dilution" }, { fr: "vaut toujours 7", en: "is always 7" }, { fr: "ne dépend que de la température", en: "depends only on temperature" }, { fr: "varie fortement par dilution", en: "changes strongly on dilution" }], ok: 0, sFr: ["C'est la définition d'une solution tampon."], sEn: ["This is the definition of a buffer solution."] }),
              num({ d: 2, points: 2, fr: "3° On prépare un autre tampon avec [CH₃COO⁻]/[CH₃COOH] = 2. Calculez son pH (à 0,01 près).", en: "3° Another buffer is made with [CH₃COO⁻]/[CH₃COOH] = 2. Compute its pH (to 0.01).", ans: 5.1, tol: 0.01, sFr: ["pH = 4,8 + log 2 = 4,8 + 0,301.", "pH ≈ 5,10."], sEn: ["pH = 4.8 + log 2 = 4.8 + 0.301.", "pH ≈ 5.10."] }),
              tf({ d: 1, points: 2, fr: "4° Vrai ou faux : le sang humain est une solution tamponnée, de pH voisin de 7,4.", en: "4° True or false: human blood is a buffered solution with a pH close to 7.4.", ok: true, sFr: ["Le sang est tamponné (notamment par le couple CO₂,H₂O/HCO₃⁻) autour de pH 7,4. Vrai."], sEn: ["Blood is buffered (notably by the CO₂,H₂O/HCO₃⁻ pair) around pH 7.4. True."] }),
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
            titleFr: "Situation 1 – La bouteille de gaz domestique (8 points)",
            titleEn: "Situation 1 – The household gas bottle (8 marks)",
            stemFr: "Une famille de Yaoundé utilise une bouteille de 12,5 kg de gaz, assimilé à du butane C₄H₁₀ (M = 58 g/mol). Combustion complète : 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O. M(CO₂) = 44 g/mol. La cuisine est une petite pièce mal aérée.",
            stemEn: "A family in Yaoundé uses a 12.5 kg gas bottle, taken as butane C₄H₁₀ (M = 58 g/mol). Complete combustion: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O. M(CO₂) = 44 g/mol. The kitchen is a small, poorly ventilated room.",
            questions: [
              num({ d: 2, points: 4, fr: "Tâche 1 : calculez la masse de CO₂ rejetée par la combustion complète de la bouteille, en kg (à 0,2 près).", en: "Task 1: compute the mass of CO₂ released by complete combustion of the bottle, in kg (to 0.2).", ans: 37.93, tol: 0.2, sFr: ["n(C₄H₁₀) = 12 500 / 58 ≈ 215,5 mol ; n(CO₂) = 4 × 215,5 ≈ 862,1 mol.", "m(CO₂) = 862,1 × 44 ≈ 37 930 g ≈ 37,9 kg."], sEn: ["n(C₄H₁₀) = 12,500 / 58 ≈ 215.5 mol; n(CO₂) = 4 × 215.5 ≈ 862.1 mol.", "m(CO₂) = 862.1 × 44 ≈ 37,930 g ≈ 37.9 kg."] }),
              essay({ d: 2, fr: "Tâche 2 : expliquez à la famille le danger de cuisiner dans une pièce mal aérée et donnez deux consignes de sécurité.", en: "Task 2: explain to the family the danger of cooking in a poorly ventilated room and give two safety rules.", rubric: crit(1, 2, 1), sFr: ["Sans assez de dioxygène, la combustion devient incomplète et produit du monoxyde de carbone CO (flamme jaune).", "Le CO est inodore et toxique : il se fixe sur l'hémoglobine et peut tuer.", "Consignes : aérer la cuisine pendant la cuisson ; vérifier tuyau et détendeur et fermer le robinet après usage."], sEn: ["Without enough oxygen, combustion becomes incomplete and produces carbon monoxide CO (yellow flame).", "CO is odourless and toxic: it binds to haemoglobin and can kill.", "Rules: ventilate the kitchen while cooking; check the hose and regulator and close the valve after use."] }),
            ],
          },
          {
            topic: "FS.CHI.PILES",
            titleFr: "Situation 2 – La pile du club de sciences (8 points)",
            titleEn: "Situation 2 – The science club's cell (8 marks)",
            stemFr: "Le club de sciences construit une pile Daniell : électrode de zinc dans Zn²⁺, électrode de cuivre dans Cu²⁺. E°(Cu²⁺/Cu) = 0,34 V ; E°(Zn²⁺/Zn) = −0,76 V. La pile débite I = 0,1 A pendant 10 h. F = 96 500 C/mol ; M(Zn) = 65,4 g/mol. La pile est schématisée sur la figure ci-dessous.",
            stemEn: "The science club builds a Daniell cell: zinc electrode in Zn²⁺, copper electrode in Cu²⁺. E°(Cu²⁺/Cu) = 0.34 V; E°(Zn²⁺/Zn) = −0.76 V. The cell delivers I = 0.1 A for 10 h. F = 96,500 C/mol; M(Zn) = 65.4 g/mol. The cell is shown in the figure below.",
            figure: F_DANIELL,
            questions: [
              num({ d: 1, points: 3, fr: "Tâche 1 : calculez la force électromotrice standard de la pile, en V.", en: "Task 1: compute the standard emf of the cell, in V.", ans: 1.1, tol: 0.01, sFr: ["e = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = 0,34 − (−0,76).", "e = 1,10 V."], sEn: ["e = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = 0.34 − (−0.76).", "e = 1.10 V."] }),
              num({ d: 2, points: 3, fr: "Tâche 2 : calculez la masse de zinc consommée, en g (à 0,02 près).", en: "Task 2: compute the mass of zinc consumed, in g (to 0.02).", ans: 1.22, tol: 0.02, sFr: ["Q = I t = 0,1 × 36 000 = 3 600 C ; n(e⁻) = 3 600 / 96 500 ≈ 0,0373 mol.", "Zn → Zn²⁺ + 2e⁻ : n(Zn) ≈ 0,01865 mol, m ≈ 0,01865 × 65,4 ≈ 1,22 g."], sEn: ["Q = I t = 0.1 × 36,000 = 3,600 C; n(e⁻) = 3,600 / 96,500 ≈ 0.0373 mol.", "Zn → Zn²⁺ + 2e⁻: n(Zn) ≈ 0.01865 mol, m ≈ 0.01865 × 65.4 ≈ 1.22 g."] }),
              essay({ d: 2, fr: "Tâche 3 : expliquez à un nouveau membre du club quelle électrode s'use et pourquoi.", en: "Task 3: explain to a new club member which electrode wears away and why.", rubric: crit(0.5, 1, 0.5), sFr: ["Le zinc est le réducteur le plus fort (E° le plus bas) : il est oxydé, c'est le pôle négatif (anode).", "Zn → Zn²⁺ + 2e⁻ : la lame de zinc perd de la masse, tandis que du cuivre se dépose sur l'autre électrode."], sEn: ["Zinc is the stronger reducer (lowest E°): it is oxidised, it is the negative pole (anode).", "Zn → Zn²⁺ + 2e⁻: the zinc plate loses mass, while copper deposits on the other electrode."] }),
            ],
          },
        ],
      },
    ],
  }),
];
