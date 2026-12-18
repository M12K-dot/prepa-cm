// Épreuves de séquence des matières scientifiques, partie 2 : 1ère (physique S4-S6, chimie S1-S6, SVTEEHB S1-S6) et
// Tle (physique S4-S6, SVTEEHB S4-S6, chimie S1-S6). Progression de docs/sources/programmes.md, format du Probatoire
// ou du BAC en plus court (docs/sources/examens.md). Suite de content-papers-seq-sci.mts ; INFO dans -3.mts.
// Contenus 100 % originaux et bilingues ; figures SVG calculées à partir des données des énoncés.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";

type Rubric = [string, string, string, number][];
type Qs = PaperBlock["questions"];
type Fig = NonNullable<PaperBlock["figure"]>;

const t = (fr: string, en: string) => ({ fr, en });
const grid = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence de la production", "Relevance of the answer", a],
  ["concepts", "Maîtrise des concepts", "Command of the concepts", b],
  ["coh", "Cohérence et présentation", "Coherence and presentation", c],
];

const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: Qs, figure?: Fig): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, ...(figure ? { figure } : {}), questions });
const partA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie A – Évaluation des ressources (${pts} points)`, titleEn: `Part A – Assessment of resources (${pts} marks)`, blocks });
const partB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie B – Évaluation des compétences (${pts} points)`, titleEn: `Part B – Assessment of competences (${pts} marks)`, blocks });


const CLS: Record<string, [string, string]> = { CL_1ERE: ["1ère", "1ère"], CL_TLE: ["Tle", "Tle"] };
const SUBJ: Record<string, [string, string]> = {
  PHY: ["Physique", "Physics"], CHI: ["Chimie", "Chemistry"], SVT: ["SVTEEHB", "Biology and earth sciences"],
};

const seq = (cls: string, subject: string, k: number, durationMin: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `seq-${cls.toLowerCase()}-${subject.toLowerCase()}-s${k}`, exam: cls, subject, kind: "SEQUENCE", sequence: k, durationMin,
    titleFr: `${SUBJ[subject][0]} ${CLS[cls][0]} – Épreuve de la séquence ${k}`,
    titleEn: `${SUBJ[subject][1]} ${CLS[cls][1]} – Sequence ${k} test`,
    parts,
  });


// ─── Figures : petits outils SVG (traits #0f172a, mise en avant #047857) ───────────────────────────────────────────
const INK = "#0f172a", HI = "#047857", PALE = "#d1fae5";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const svg = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif" font-size="13"><rect width="${w}" height="${h}" fill="#fff"/>${body}</svg>`;
const fig = (code: string, altFr: string, altEn: string): Fig => ({ svg: code, altFr, altEn });
const ARROW = `<defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${INK}"/></marker></defs>`;
const tx = (x: number, y: number, s: string, anchor = "middle", extra = "") => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${INK}"${extra}>${esc(s)}</text>`;
const ln = (x1: number, y1: number, x2: number, y2: number, extra = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.5"${extra}/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number) => ln(x1, y1, x2, y2, ` marker-end="url(#ar)"`);
const fmt = (v: number) => String(Math.round(v * 1000) / 1000);

// Graphique cartésien : graduations (min, max, pas), une ou deux courbes calculées à partir des points de l'énoncé.
function chart(c: { x: [number, number, number]; y: [number, number, number]; xl: string; yl: string; s: [number, number][][]; w?: number; h?: number }): string {
  const w = c.w ?? 440, h = c.h ?? 260, L = 50, R = 16, T = 28, Bt = 40;
  const [x0, x1, dx] = c.x, [y0, y1, dy] = c.y;
  const X = (v: number) => +(L + ((v - x0) / (x1 - x0)) * (w - L - R)).toFixed(1);
  const Y = (v: number) => +(h - Bt - ((v - y0) / (y1 - y0)) * (h - T - Bt)).toFixed(1);
  let b = "";
  for (let i = 0; x0 + i * dx <= x1 + 1e-9; i++) { const v = x0 + i * dx; b += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${h - Bt}" stroke="#cbd5e1"/>` + tx(X(v), h - Bt + 16, fmt(v)); }
  for (let i = 0; y0 + i * dy <= y1 + 1e-9; i++) { const v = y0 + i * dy; b += `<line x1="${L}" y1="${Y(v)}" x2="${w - R}" y2="${Y(v)}" stroke="#cbd5e1"/>` + tx(L - 6, Y(v) + 4, fmt(v), "end"); }
  b += ln(L, T, L, h - Bt) + ln(L, h - Bt, w - R, h - Bt);
  if (y0 < 0 && y1 > 0) b += ln(L, Y(0), w - R, Y(0));
  c.s.forEach((s, i) => {
    const stroke = i === 0 ? `stroke="${HI}" stroke-width="2.5"` : `stroke="${INK}" stroke-width="2" stroke-dasharray="6 4"`;
    b += `<polyline points="${s.map(([a, v]) => `${X(a)},${Y(v)}`).join(" ")}" fill="none" ${stroke}/>`;
    b += s.map(([a, v]) => `<circle cx="${X(a)}" cy="${Y(v)}" r="3.5" fill="${i === 0 ? HI : INK}"/>`).join("");
  });
  return svg(w, h, b + tx(w - R, h - 4, c.xl, "end") + tx(8, 16, c.yl, "start"));
}

// Diagramme en bâtons : une barre par étiquette.
function bars(c: { labels: string[]; v: number[]; y: [number, number, number]; yl: string; xl: string }): string {
  const w = 440, h = 250, L = 50, R = 16, T = 28, Bt = 40;
  const [y0, y1, dy] = c.y;
  const Y = (v: number) => +(h - Bt - ((v - y0) / (y1 - y0)) * (h - T - Bt)).toFixed(1);
  const slot = (w - L - R) / c.labels.length;
  let b = "";
  for (let i = 0; y0 + i * dy <= y1 + 1e-9; i++) { const v = y0 + i * dy; b += `<line x1="${L}" y1="${Y(v)}" x2="${w - R}" y2="${Y(v)}" stroke="#cbd5e1"/>` + tx(L - 6, Y(v) + 4, fmt(v), "end"); }
  c.labels.forEach((lab, i) => {
    const x = +(L + i * slot + slot * 0.25).toFixed(1), bw = +(slot * 0.5).toFixed(1);
    b += `<rect x="${x}" y="${Y(c.v[i])}" width="${bw}" height="${+(Y(y0) - Y(c.v[i])).toFixed(1)}" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>`;
    b += tx(x + bw / 2, Y(c.v[i]) - 5, fmt(c.v[i])) + tx(x + bw / 2, h - Bt + 16, lab);
  });
  b += ln(L, T, L, h - Bt) + ln(L, h - Bt, w - R, h - Bt);
  return svg(w, h, b + tx(w - R, h - 4, c.xl, "end") + tx(8, 16, c.yl, "start"));
}

// Schéma en boîtes reliées par des flèches (réseau trophique, arc réflexe, montage simplifié).
type Box = { id: string; x: number; y: number; label: string; w?: number; hi?: boolean };
function boxes(w: number, h: number, nodes: Box[], edges: [string, string][], extra = ""): string {
  const H = 28;
  const bw = (n: Box) => n.w ?? Math.max(56, Math.round(n.label.length * 7.4 + 16));
  const m = new Map(nodes.map((n) => [n.id, n]));
  const clip = (a: Box, b: Box): [number, number] => {
    const dx = b.x - a.x, dy = b.y - a.y, hw = bw(a) / 2 + 3, hh = H / 2 + 3;
    const s = Math.min(dx ? hw / Math.abs(dx) : Infinity, dy ? hh / Math.abs(dy) : Infinity);
    return [+(a.x + dx * s).toFixed(1), +(a.y + dy * s).toFixed(1)];
  };
  let b = ARROW;
  for (const [f, to] of edges) { const a = m.get(f)!, c = m.get(to)!; const [x1, y1] = clip(a, c), [x2, y2] = clip(c, a); b += arrow(x1, y1, x2, y2); }
  for (const n of nodes) {
    const W = bw(n);
    b += `<rect x="${n.x - W / 2}" y="${n.y - H / 2}" width="${W}" height="${H}" rx="6" fill="${n.hi ? PALE : "#fff"}" stroke="${n.hi ? HI : INK}" stroke-width="1.5"/>` + tx(n.x, n.y + 4, n.label);
  }
  return svg(w, h, b + extra);
}

const res = (x: number, y: number, label: string, ly = y - 14) => `<rect x="${x}" y="${y - 8}" width="60" height="16" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(x + 30, ly, label);

// ─── Figures fixes ───────────────────────────────────────────────────────────────────────────────────────────────
const tube = (x: number, label: string, result: string, ppt: boolean, y0 = 40) =>
  `<path d="M${x - 14},${y0} L${x - 14},170 A14,14 0 0 0 ${x + 14},170 L${x + 14},${y0}" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  `<path d="M${x - 13},110 L${x - 13},170 A13,13 0 0 0 ${x + 13},170 L${x + 13},110 Z" fill="#ecfdf5"/>` +
  (ppt ? [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${x - 7 + (i % 3) * 7}" cy="${168 + Math.floor(i / 3) * 7}" r="3" fill="${HI}"/>`).join("") : "") +
  tx(x, 28, label, "middle", ` font-weight="bold"`) + tx(x, 205, result);

// Lentille convergente f' = 10 cm à l'échelle 6 px/cm : O (240 ; 120), F (180), F' (300), objet AB de 6 cm à 30 cm avant O (x = 60).
const FIG_LENTILLE = fig(svg(440, 225, ARROW +
  ln(20, 120, 420, 120) + `<line x1="240" y1="30" x2="240" y2="190" stroke="${HI}" stroke-width="2.5"/>` +
  `<path d="M232,40 L240,30 L248,40 M232,180 L240,190 L248,180" fill="none" stroke="${HI}" stroke-width="2.5"/>` +
  ln(180, 115, 180, 125) + ln(300, 115, 300, 125) + tx(180, 140, "F") + tx(300, 140, "F'") + tx(248, 138, "O", "start") +
  arrow(60, 120, 60, 86) + tx(60, 138, "A") + tx(48, 88, "B", "end") + tx(220, 215, "1 cm ↔ 6 px : f' = 10 cm, OA = 30 cm, AB = 6 cm")),
  "Lentille mince convergente de centre O et de distance focale 10 cm, foyers F et F'. Un objet AB de 6 cm, perpendiculaire à l'axe optique, est placé 30 cm avant la lentille.",
  "Thin converging lens with centre O and focal length 10 cm, focal points F and F'. An object AB 6 cm tall, perpendicular to the principal axis, stands 30 cm in front of the lens.");

const FIG_CARAC = fig(chart({ x: [0, 6, 1], y: [0, 14, 2], xl: "I (A)", yl: "U (V)", s: [[[0, 12], [6, 0]], [[0, 0], [3, 12]]] }),
  "Caractéristiques intensité-tension : en trait plein, la droite du générateur passe par (0 A ; 12 V) et (6 A ; 0 V) ; en pointillés, celle du résistor passe par (0 ; 0) et (3 A ; 12 V). Elles se coupent en (2 A ; 8 V).",
  "Current-voltage characteristics: the solid line (source) passes through (0 A; 12 V) and (6 A; 0 V); the dashed line (resistor) passes through (0; 0) and (3 A; 12 V). They cross at (2 A; 8 V).");

const FIG_INDUCTION = fig(svg(440, 240, ARROW +
  `<rect x="40" y="95" width="60" height="30" fill="#fff" stroke="${INK}" stroke-width="1.5"/><rect x="100" y="95" width="60" height="30" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>` +
  tx(70, 115, "S") + tx(130, 115, "N", "middle", ` font-weight="bold"`) + arrow(70, 75, 150, 75) + tx(110, 66, "déplacement") +
  [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${230 + i * 18}" cy="110" rx="8" ry="30" fill="none" stroke="${INK}" stroke-width="1.5"/>`).join("") +
  ln(230, 140, 230, 200) + ln(320, 140, 320, 200) + ln(230, 200, 255, 200) + ln(295, 200, 320, 200) +
  `<circle cx="275" cy="200" r="20" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(275, 205, "G") + tx(275, 60, "bobine")),
  "On approche le pôle nord d'un aimant droit de l'une des faces d'une bobine dont les bornes sont reliées à un galvanomètre G.",
  "The north pole of a bar magnet is moved towards one face of a coil whose terminals are connected to a galvanometer G.");

const grp = (xs: number[], labels: string[], y: number) =>
  labels.map((l, i) => tx(xs[i], y, l)).join("") + xs.slice(1).map((x, i) => tx((x + xs[i]) / 2, y, "—")).join("");
const FIG_ALCANES = fig(svg(440, 230,
  tx(20, 30, "(A)", "start", ` font-weight="bold"`) + grp([70, 150, 230, 310], ["CH₃", "CH", "CH₂", "CH₃"], 60) + ln(150, 66, 150, 88) + tx(150, 104, "CH₃") +
  tx(20, 140, "(B)", "start", ` font-weight="bold"`) + grp([70, 150, 230, 310], ["CH₃", "CH", "CH", "CH₃"], 170) +
  ln(150, 176, 150, 196) + tx(150, 212, "CH₃") + ln(230, 176, 230, 196) + tx(230, 212, "CH₃")),
  "Formules semi-développées : (A) CH₃–CH(CH₃)–CH₂–CH₃, chaîne de 4 carbones avec un groupe méthyle sur le carbone 2 ; (B) CH₃–CH(CH₃)–CH(CH₃)–CH₃, chaîne de 4 carbones avec un méthyle sur les carbones 2 et 3.",
  "Condensed structural formulas: (A) CH₃–CH(CH₃)–CH₂–CH₃, a 4-carbon chain with a methyl group on carbon 2; (B) CH₃–CH(CH₃)–CH(CH₃)–CH₃, a 4-carbon chain with methyl groups on carbons 2 and 3.");

const FIG_ACETYLENE = fig(svg(440, 240,
  `<path d="M105,70 L105,110 A45,45 0 1 0 135,110 L135,70" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  `<path d="M100,30 L140,30 L125,55 L125,95 L115,95 L115,55 Z" fill="#ecfdf5" stroke="${INK}" stroke-width="1.5"/>` + tx(160, 38, "eau", "start") +
  `<rect x="98" y="175" width="44" height="14" fill="${PALE}" stroke="${HI}"/>` + tx(120, 222, "carbure de calcium CaC₂") +
  `<path d="M135,80 L330,80 L330,175" fill="none" stroke="${INK}" stroke-width="2"/>` +
  `<rect x="250" y="150" width="170" height="75" fill="#ecfdf5" stroke="${INK}" stroke-width="2"/>` +
  `<path d="M315,195 L315,100 L345,100 L345,195" fill="#fff" stroke="${INK}" stroke-width="2"/>` + tx(380, 120, "gaz", "start") + tx(420, 240, "cuve à eau", "end")),
  "Préparation d'un gaz : de l'eau tombe goutte à goutte d'une ampoule de coulée sur du carbure de calcium placé dans un ballon ; le gaz formé est recueilli dans un tube retourné sur une cuve à eau.",
  "Preparing a gas: water drips from a dropping funnel onto calcium carbide in a flask; the gas formed is collected in an upturned tube over a water trough.");

const FIG_CLOU = fig(svg(440, 220,
  `<path d="M186,20 L186,170 A14,14 0 0 0 214,170 L214,20" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  `<path d="M187,80 L187,170 A13,13 0 0 0 213,170 L213,80 Z" fill="#ecfdf5"/>` + `<rect x="196" y="10" width="8" height="165" fill="#94a3b8" stroke="${INK}"/>` +
  `<rect x="195" y="110" width="10" height="65" fill="none" stroke="${HI}" stroke-width="3"/>` +
  ln(230, 40, 206, 40) + tx(236, 44, "clou de fer", "start") + ln(230, 95, 214, 95) + tx(236, 99, "solution de sulfate de cuivre(II)", "start") +
  ln(170, 140, 194, 140) + tx(164, 144, "dépôt rougeâtre", "end")),
  "Un clou en fer plonge dans une solution bleue de sulfate de cuivre(II) ; après quelques minutes, un dépôt rougeâtre recouvre la partie immergée du clou.",
  "An iron nail dips into a blue copper(II) sulphate solution; after a few minutes, a reddish deposit covers the immersed part of the nail.");

const FIG_DANIELL = fig(svg(440, 240,
  `<rect x="40" y="110" width="140" height="110" fill="#ecfdf5" stroke="${INK}" stroke-width="2"/><rect x="260" y="110" width="140" height="110" fill="#ecfdf5" stroke="${INK}" stroke-width="2"/>` +
  `<rect x="92" y="60" width="16" height="140" fill="#cbd5e1" stroke="${INK}"/><rect x="332" y="60" width="16" height="140" fill="${PALE}" stroke="${HI}"/>` +
  `<path d="M150,190 L150,85 L290,85 L290,190" fill="none" stroke="${INK}" stroke-width="10" stroke-opacity="0.25"/>` + tx(220, 78, "pont salin") +
  ln(100, 60, 100, 30) + ln(100, 30, 200, 30) + ln(240, 30, 340, 30) + ln(340, 30, 340, 60) + res(200, 30, "R", 20).replace('width="60"', 'width="40"') +
  tx(100, 216, "Zn²⁺ + SO₄²⁻") + tx(340, 216, "Cu²⁺ + SO₄²⁻") + tx(80, 75, "Zn", "end") + tx(360, 75, "Cu", "start")),
  "Pile Daniell : une lame de zinc plonge dans une solution de sulfate de zinc, une lame de cuivre dans une solution de sulfate de cuivre(II) ; les deux solutions sont reliées par un pont salin et les lames par un conducteur ohmique R.",
  "Daniell cell: a zinc plate dips into zinc sulphate solution, a copper plate into copper(II) sulphate solution; the two solutions are joined by a salt bridge and the plates by a resistor R.");

const FIG_CARBONYLE = fig(svg(440, 220,
  tube(70, "T1", "jaune", true) + tube(170, "T2", "rouge brique", true) + tube(270, "T3", "jaune", true) + tube(370, "T4", "reste bleu", false) +
  tx(120, 214, "composé X", "middle", ` font-weight="bold"`).replace('y="214"', 'y="12"') + tx(320, 12, "composé Y", "middle", ` font-weight="bold"`)),
  "Tests sur deux composés : X avec la 2,4-DNPH (T1, précipité jaune) et avec la liqueur de Fehling chauffée (T2, précipité rouge brique) ; Y avec la 2,4-DNPH (T3, précipité jaune) et avec la liqueur de Fehling chauffée (T4, la solution reste bleue).",
  "Tests on two compounds: X with 2,4-DNPH (T1, yellow precipitate) and with hot Fehling's solution (T2, brick-red precipitate); Y with 2,4-DNPH (T3, yellow precipitate) and with hot Fehling's solution (T4, stays blue).");

const FIG_DOSAGE = fig(svg(440, 280,
  `<rect x="202" y="15" width="16" height="160" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + `<rect x="203" y="40" width="14" height="134" fill="${PALE}"/>` +
  [40, 70, 100, 130, 160].map((y) => ln(202, y, 210, y)).join("") + `<rect x="196" y="175" width="28" height="8" fill="${INK}"/>` + ln(210, 183, 210, 198) +
  `<path d="M160,200 L160,250 L260,250 L260,200" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="161" y="220" width="98" height="29" fill="#ecfdf5"/>` +
  `<rect x="200" y="240" width="20" height="5" fill="${INK}"/>` + `<rect x="140" y="252" width="140" height="16" fill="#e2e8f0" stroke="${INK}"/>` +
  tx(232, 60, "burette graduée", "start") + tx(232, 76, "(solution titrante)", "start") + tx(270, 228, "bécher (solution à doser)", "start") + tx(290, 265, "agitateur magnétique", "start")),
  "Montage de dosage : une burette graduée contenant la solution titrante est placée au-dessus d'un bécher contenant la solution à doser, posé sur un agitateur magnétique.",
  "Titration set-up: a graduated burette holding the titrant is clamped above a beaker holding the solution to be titrated, standing on a magnetic stirrer.");

const FIG_ENZYME = fig(chart({ x: [0, 60, 10], y: [0, 100, 20], xl: "Température (°C)", yl: "Activité de l'amylase (%)", s: [[[0, 0], [10, 15], [20, 40], [30, 75], [37, 100], [45, 60], [55, 10], [60, 0]]] }),
  "Activité de l'amylase salivaire en fonction de la température : 0 % à 0 °C, 15 % à 10 °C, 40 % à 20 °C, 75 % à 30 °C, 100 % à 37 °C, 60 % à 45 °C, 10 % à 55 °C et 0 % à 60 °C.",
  "Activity of salivary amylase against temperature: 0% at 0 °C, 15% at 10 °C, 40% at 20 °C, 75% at 30 °C, 100% at 37 °C, 60% at 45 °C, 10% at 55 °C and 0% at 60 °C.");

const FIG_GLYCEMIE = fig(chart({ x: [0, 4, 1], y: [0, 3, 0.5], xl: "Temps après le repas (h)", yl: "Glycémie (g/L)", s: [[[0, 0.9], [0.5, 1.4], [1, 1.6], [1.5, 1.3], [2, 1], [3, 0.9], [4, 0.9]], [[0, 1.3], [0.5, 1.9], [1, 2.4], [1.5, 2.5], [2, 2.4], [3, 2.1], [4, 1.9]]] }),
  "Glycémie après un repas sucré. Sujet A (trait plein) : 0,9 g/L au départ, 1,6 g/L à 1 h, 1,0 g/L à 2 h, 0,9 g/L à 3 et 4 h. Sujet B (pointillés) : 1,3 g/L au départ, 2,5 g/L à 1 h 30, 2,4 à 2 h, 2,1 à 3 h et 1,9 g/L à 4 h.",
  "Blood glucose after a sugary meal. Subject A (solid line): 0.9 g/L at the start, 1.6 g/L at 1 h, 1.0 g/L at 2 h, 0.9 g/L at 3 and 4 h. Subject B (dashed): 1.3 g/L at the start, 2.5 g/L at 1.5 h, 2.4 at 2 h, 2.1 at 3 h and 1.9 g/L at 4 h.");

const FIG_NEURONE = fig(svg(440, 220,
  [[-40, -30], [-45, 0], [-40, 30], [-10, -42], [-10, 42]].map(([dx, dy]) => ln(90, 110, 90 + dx, 110 + dy)).join("") +
  `<circle cx="90" cy="110" r="24" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="90" cy="110" r="7" fill="${INK}"/>` + ln(114, 110, 380, 110, ` stroke-width="2"`) +
  [150, 205, 260, 315].map((x) => `<rect x="${x}" y="102" width="45" height="16" rx="6" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>`).join("") +
  ln(380, 110, 420, 85) + ln(380, 110, 425, 110) + ln(380, 110, 420, 135) +
  ln(45, 60, 55, 82) + tx(42, 54, "1", "end") + ln(90, 165, 90, 134) + tx(90, 180, "2") + ln(200, 150, 200, 112) + tx(200, 166, "3") +
  ln(282, 60, 282, 102) + tx(282, 54, "4") + ln(420, 170, 418, 135) + tx(420, 186, "5")),
  "Schéma d'un neurone : 1 fins prolongements ramifiés autour du corps, 2 corps cellulaire avec son noyau, 3 long prolongement unique, 4 manchons qui entourent ce prolongement, séparés par des étranglements, 5 ramifications à son extrémité.",
  "Drawing of a neuron: 1 fine branched extensions around the body, 2 cell body with its nucleus, 3 single long extension, 4 sleeves around this extension, separated by gaps, 5 branches at its end.");

const FIG_ANTICORPS = fig(chart({ x: [0, 60, 10], y: [0, 30, 5], xl: "Temps (jours)", yl: "Anticorps (u.a.)", s: [[[0, 0], [5, 0.2], [10, 2], [15, 3], [20, 2], [30, 1], [33, 4], [38, 20], [45, 25], [60, 18]]] }),
  "Concentration d'anticorps dans le sang après une première injection d'un antigène au jour 0 (maximum 3 u.a. vers le jour 15) puis une seconde injection du même antigène au jour 30 (maximum 25 u.a. au jour 45).",
  "Antibody concentration in the blood after a first injection of an antigen on day 0 (peak 3 a.u. around day 15) and a second injection of the same antigen on day 30 (peak 25 a.u. on day 45).");

const FIG_FLEUR = fig(svg(440, 240,
  `<path d="M200,190 C150,170 100,120 110,60 C150,90 185,140 205,185 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<path d="M240,190 C290,170 340,120 330,60 C290,90 255,140 235,185 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<path d="M200,200 C185,205 170,200 165,190 C180,190 192,192 205,196 Z M240,200 C255,205 270,200 275,190 C260,190 248,192 235,196 Z" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>` +
  `<ellipse cx="220" cy="175" rx="20" ry="24" fill="#fff" stroke="${INK}" stroke-width="2"/>` + [165, 178, 191].map((y) => `<circle cx="220" cy="${y}" r="4" fill="${INK}"/>`).join("") +
  ln(220, 151, 220, 95, ` stroke-width="2"`) + `<ellipse cx="220" cy="90" rx="12" ry="6" fill="${PALE}" stroke="${HI}" stroke-width="2"/>` +
  `<path d="M205,190 C190,160 180,130 178,110 M235,190 C250,160 260,130 262,110" fill="none" stroke="${INK}" stroke-width="1.5"/>` +
  `<ellipse cx="178" cy="104" rx="6" ry="10" fill="#e2e8f0" stroke="${INK}"/><ellipse cx="262" cy="104" rx="6" ry="10" fill="#e2e8f0" stroke="${INK}"/>` +
  `<rect x="190" y="200" width="60" height="12" fill="#e2e8f0" stroke="${INK}"/>` +
  ln(232, 88, 380, 60) + tx(388, 64, "1", "start") + ln(184, 100, 60, 90) + tx(52, 94, "2", "end") + ln(320, 90, 380, 110) + tx(388, 114, "3", "start") +
  ln(240, 175, 380, 170) + tx(388, 174, "4", "start") + ln(170, 196, 60, 210) + tx(52, 214, "5", "end")),
  "Coupe longitudinale d'une fleur : 1 extrémité renflée au sommet de l'organe central, 2 sac au bout d'un filament, 3 grande pièce colorée de l'enveloppe, 4 partie renflée à la base de l'organe central, contenant des petits grains, 5 petite pièce verte à la base de la fleur.",
  "Longitudinal section of a flower: 1 swollen tip at the top of the central organ, 2 sac at the end of a filament, 3 large coloured part of the envelope, 4 swollen base of the central organ containing small grains, 5 small green part at the base of the flower.");

const FIG_DORSALE = fig(chart({ x: [0, 300, 50], y: [0, 12, 2], xl: "Distance à l'axe de la dorsale (km)", yl: "Âge des basaltes (Ma)", s: [[[0, 0], [50, 2], [100, 4], [150, 6], [200, 8], [250, 10], [300, 12]]] }),
  "Âge des basaltes du plancher océanique en fonction de la distance à l'axe d'une dorsale : 0 Ma à l'axe, 4 Ma à 100 km, 8 Ma à 200 km et 12 Ma à 300 km (relation linéaire).",
  "Age of ocean-floor basalts against distance from the axis of a ridge: 0 Ma at the axis, 4 Ma at 100 km, 8 Ma at 200 km and 12 Ma at 300 km (linear relation).");

const FIG_YOUNG = fig(svg(440, 240, ARROW +
  `<circle cx="40" cy="120" r="5" fill="${HI}"/>` + tx(40, 104, "S") + `<rect x="118" y="30" width="6" height="78" fill="${INK}"/><rect x="118" y="114" width="6" height="12" fill="${INK}"/><rect x="118" y="132" width="6" height="78" fill="${INK}"/>` +
  ln(40, 120, 121, 111, ` stroke="${HI}"`) + ln(40, 120, 121, 129, ` stroke="${HI}"`) + tx(110, 106, "S₁", "end") + tx(110, 146, "S₂", "end") +
  ln(121, 111, 400, 80, ` stroke-dasharray="4 3"`) + ln(121, 129, 400, 80, ` stroke-dasharray="4 3"`) + tx(406, 78, "M", "start") +
  ln(400, 20, 400, 220, ` stroke-width="3"`) + [40, 64, 88, 112, 136, 160, 184].map((y) => `<rect x="403" y="${y - 6}" width="8" height="12" fill="${PALE}" stroke="${HI}"/>`).join("") +
  ln(124, 228, 400, 228) + tx(262, 222, "D") + tx(135, 124, "a", "start") + tx(400, 14, "écran")),
  "Dispositif des fentes de Young : une source S éclaire deux fentes fines S₁ et S₂ distantes de a ; on observe sur un écran situé à la distance D des fentes des franges brillantes et sombres alternées.",
  "Young's double-slit set-up: a source S lights two narrow slits S₁ and S₂ a distance a apart; alternate bright and dark fringes are seen on a screen at distance D from the slits.");

// Niveaux de l'hydrogène En = −13,6 / n² eV, placés à y = 40 + 25 × |En|.
const lev = (n: number) => { const e = 13.6 / (n * n); return { e, y: +(40 + 25 * e).toFixed(1) }; };
const FIG_NIVEAUX = fig(svg(440, 400, ARROW +
  ln(60, 40, 300, 40, ` stroke-dasharray="5 4"`) + tx(310, 44, "E∞ = 0 eV (n = ∞)", "start") +
  [1, 2, 3, 4].map((n) => { const l = lev(n); return ln(60, l.y, 300, l.y, ` stroke-width="2"`) + tx(310, l.y + 4, `n = ${n} : ${(-l.e).toFixed(2).replace(".", ",")} eV`, "start"); }).join("") +
  `<line x1="180" y1="${lev(3).y}" x2="180" y2="${lev(2).y - 8}" stroke="${HI}" stroke-width="2.5" marker-end="url(#ar)"/>` + tx(172, (lev(3).y + lev(2).y) / 2 + 4, "3 → 2", "end")),
  "Diagramme des niveaux d'énergie de l'atome d'hydrogène : n = 1 à −13,60 eV, n = 2 à −3,40 eV, n = 3 à −1,51 eV, n = 4 à −0,85 eV et E∞ = 0 eV ; une flèche marque la transition du niveau 3 vers le niveau 2.",
  "Energy-level diagram of the hydrogen atom: n = 1 at −13.60 eV, n = 2 at −3.40 eV, n = 3 at −1.51 eV, n = 4 at −0.85 eV and E∞ = 0 eV; an arrow marks the transition from level 3 to level 2.");

const FIG_ACTIVITE = fig(chart({ x: [0, 32, 8], y: [0, 800, 200], xl: "t (jours)", yl: "Activité A (Bq)", s: [[[0, 800], [4, 566], [8, 400], [12, 283], [16, 200], [20, 141], [24, 100], [28, 71], [32, 50]]] }),
  "Décroissance de l'activité d'un échantillon d'iode 131 : 800 Bq à t = 0, 400 Bq à 8 jours, 200 Bq à 16 jours, 100 Bq à 24 jours et 50 Bq à 32 jours.",
  "Decay of the activity of an iodine-131 sample: 800 Bq at t = 0, 400 Bq at 8 days, 200 Bq at 16 days, 100 Bq at 24 days and 50 Bq at 32 days.");

const FIG_PA = fig(chart({ x: [0, 5, 1], y: [-90, 40, 10], xl: "t (ms)", yl: "Potentiel de membrane (mV)", s: [[[0, -70], [1, -70], [1.5, -55], [2, 30], [2.5, -20], [3, -80], [4, -72], [5, -70]]] }),
  "Enregistrement du potentiel de membrane d'un axone : −70 mV jusqu'à 1 ms, montée rapide jusqu'à +30 mV à 2 ms, redescente jusqu'à −80 mV à 3 ms, puis retour à −70 mV à 5 ms.",
  "Recording of the membrane potential of an axon: −70 mV until 1 ms, rapid rise to +30 mV at 2 ms, fall to −80 mV at 3 ms, then return to −70 mV at 5 ms.");

const FIG_CD4 = fig(chart({ x: [0, 12, 2], y: [0, 1000, 200], xl: "Années après la contamination", yl: "Lymphocytes T4 (par mm³)", s: [[[0, 1000], [1, 700], [2, 650], [4, 550], [6, 450], [8, 300], [10, 150], [11, 100]]] }),
  "Nombre de lymphocytes T4 par mm³ de sang chez une personne infectée par le VIH : 1 000 à la contamination, 650 à 2 ans, 550 à 4 ans, 450 à 6 ans, 300 à 8 ans, 150 à 10 ans et 100 à 11 ans.",
  "Number of T4 lymphocytes per mm³ of blood in a person infected with HIV: 1,000 at infection, 650 at 2 years, 550 at 4 years, 450 at 6 years, 300 at 8 years, 150 at 10 years and 100 at 11 years.");

const FIG_ARBRE = fig(svg(440, 250,
  tx(70, 30, "Orang-outan") + tx(170, 30, "Gorille") + tx(270, 30, "Chimpanzé") + tx(370, 30, "Homme") +
  ln(370, 40, 320, 100) + ln(270, 40, 320, 100) + ln(320, 100, 245, 160) + ln(170, 40, 245, 160) + ln(245, 160, 170, 215) + ln(70, 40, 170, 215) + ln(170, 215, 170, 240) +
  `<circle cx="320" cy="100" r="5" fill="${HI}"/><circle cx="245" cy="160" r="5" fill="${HI}"/><circle cx="170" cy="215" r="5" fill="${HI}"/>` +
  tx(330, 112, "≈ 7 Ma", "start") + tx(255, 172, "≈ 9 Ma", "start") + tx(180, 228, "≈ 15 Ma", "start")),
  "Arbre de parenté de quatre primates : l'Homme et le Chimpanzé partagent l'ancêtre commun le plus récent (environ 7 millions d'années) ; le Gorille se rattache ensuite (environ 9 Ma), puis l'Orang-outan (environ 15 Ma).",
  "Family tree of four primates: humans and chimpanzees share the most recent common ancestor (about 7 million years ago); the gorilla joins next (about 9 Ma), then the orangutan (about 15 Ma).");

const FIG_REFLUX = fig(svg(440, 270,
  `<rect x="200" y="30" width="40" height="110" rx="6" fill="#ecfdf5" stroke="${INK}" stroke-width="1.5"/>` + `<rect x="212" y="20" width="16" height="140" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<path d="M212,160 L212,165 A40,40 0 1 0 228,165 L228,160" fill="#fff" stroke="${INK}" stroke-width="2"/>` + `<path d="M185,200 A38,38 0 0 0 255,200 Z" fill="${PALE}"/>` +
  `<circle cx="210" cy="222" r="3" fill="${INK}"/><circle cx="226" cy="226" r="3" fill="${INK}"/>` + `<path d="M170,235 A50,30 0 0 0 270,235 L270,255 L170,255 Z" fill="#e2e8f0" stroke="${INK}"/>` +
  ln(240, 45, 280, 45) + tx(286, 49, "sortie d'eau", "start") + ln(240, 125, 280, 125) + tx(286, 129, "entrée d'eau", "start") +
  tx(194, 90, "réfrigérant", "end") + tx(150, 200, "mélange réactionnel", "end") + tx(286, 250, "chauffe-ballon", "start") + ln(205, 222, 150, 225) + tx(146, 229, "pierre ponce", "end")),
  "Montage de chauffage à reflux : un ballon contenant le mélange réactionnel et des grains de pierre ponce est chauffé par un chauffe-ballon ; un réfrigérant à eau vertical, alimenté par le bas, surmonte le ballon.",
  "Reflux heating set-up: a flask holding the reaction mixture and pumice granules is heated by a heating mantle; a vertical water condenser, fed from the bottom, sits on top of the flask.");

const FIG_FISCHER = fig(svg(440, 210,
  ln(220, 55, 220, 165, ` stroke-width="2"`) + ln(150, 110, 290, 110, ` stroke-width="2"`) +
  tx(220, 44, "COOH", "middle", ` font-weight="bold"`) + tx(220, 186, "CH₃", "middle", ` font-weight="bold"`) + tx(140, 115, "H₂N", "end", ` font-weight="bold"`) + tx(300, 115, "H", "start", ` font-weight="bold"`) +
  `<circle cx="220" cy="110" r="4" fill="${HI}"/>`),
  "Représentation de Fischer d'un acide α-aminé : groupe COOH en haut, CH₃ en bas, NH₂ à gauche et H à droite du carbone central.",
  "Fischer projection of an α-amino acid: COOH group at the top, CH₃ at the bottom, NH₂ on the left and H on the right of the central carbon.");

const FIG_CINETIQUE = fig(chart({ x: [0, 40, 5], y: [0, 60, 10], xl: "t (min)", yl: "x (mmol/L)", s: [[[0, 0], [5, 20], [10, 32], [15, 40], [20, 45], [30, 49], [40, 50]]] }),
  "Avancement volumique x d'une réaction en fonction du temps : 0 à t = 0, 20 mmol/L à 5 min, 32 à 10 min, 40 à 15 min, 45 à 20 min, 49 à 30 min et 50 mmol/L à 40 min.",
  "Volumetric extent x of a reaction against time: 0 at t = 0, 20 mmol/L at 5 min, 32 at 10 min, 40 at 15 min, 45 at 20 min, 49 at 30 min and 50 mmol/L at 40 min.");

// Échelle de pH de 0 à 14 sur 380 px (27,14 px par unité) : pKa 4,8 → x = 170,3 ; pKa 9,2 → x = 289,7.
const phX = (p: number) => +(40 + p * (380 / 14)).toFixed(1);
const axisPh = (y: number, pka: number, acid: string, base: string) =>
  ln(40, y, 420, y, ` marker-end="url(#ar)"`) + [0, 2, 4, 6, 8, 10, 12, 14].map((p) => ln(phX(p), y - 4, phX(p), y + 4) + tx(phX(p), y + 20, String(p))).join("") +
  `<line x1="${phX(pka)}" y1="${y - 30}" x2="${phX(pka)}" y2="${y + 6}" stroke="${HI}" stroke-width="2.5"/>` + tx(phX(pka), y - 34, `pKa = ${String(pka).replace(".", ",")}`) +
  tx((40 + phX(pka)) / 2, y - 10, acid) + tx((phX(pka) + 420) / 2, y - 10, base);
const FIG_PREDOMINANCE = fig(svg(440, 220, ARROW + axisPh(80, 4.8, "CH₃COOH", "CH₃COO⁻") + axisPh(180, 9.2, "NH₄⁺", "NH₃") + tx(424, 70, "pH", "end") + tx(424, 170, "pH", "end")),
  "Diagrammes de prédominance sur une échelle de pH de 0 à 14 : couple CH₃COOH / CH₃COO⁻ avec pKa = 4,8 (l'acide prédomine à gauche, la base à droite) ; couple NH₄⁺ / NH₃ avec pKa = 9,2.",
  "Predominance diagrams on a pH scale from 0 to 14: the CH₃COOH / CH₃COO⁻ pair with pKa = 4.8 (the acid predominates on the left, the base on the right); the NH₄⁺ / NH₃ pair with pKa = 9.2.");

// Dosage de 20 mL d'acide éthanoïque 0,1 mol/L (pKa 4,8) par la soude 0,1 mol/L : pH = pKa + log(V / (20 − V)) avant
// l'équivalence ; à VE = 20 mL, pH = 7 + ½(pKa + log 0,05) ≈ 8,75 ; après, pH = 14 + log(0,1 (V − 20) / (20 + V)).
const FIG_TITRAGE = fig(chart({ x: [0, 30, 5], y: [0, 14, 2], xl: "V soude (mL)", yl: "pH", s: [[[0, 2.9], [5, 4.32], [10, 4.8], [15, 5.28], [18, 5.75], [19.5, 6.39], [20, 8.75], [20.5, 11.09], [22, 11.68], [25, 12.05], [30, 12.3]]] }),
  "Courbe de dosage pH-métrique de 20 mL d'une solution d'acide éthanoïque par la soude à 0,1 mol/L : pH 2,9 au départ, 4,8 pour 10 mL versés, saut de pH autour de 20 mL (pH 8,75 à l'équivalence), puis environ 12,3 pour 30 mL.",
  "pH titration curve of 20 mL of ethanoic acid solution with 0.1 mol/L sodium hydroxide: pH 2.9 at the start, 4.8 after 10 mL, a pH jump around 20 mL (pH 8.75 at equivalence), then about 12.3 after 30 mL.");

// ─── 1ère : physique (A 24 + B 16 = 40 points, 2 h) ─────────────────────────────────────────────────────────────
const PHY_1ERE: PaperSeed[] = [
  seq("CL_1ERE", "PHY", 4, 120, [
    partA(24, [
      B("FX.PHY.LENTILLES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La vergence C d'une lentille de distance focale f' s'exprime par :", en: "1° The power C of a lens of focal length f' is given by:", c: [t("C = 1/f', en dioptries (f' en m)", "C = 1/f', in dioptres (f' in m)"), t("C = f', en mètres", "C = f', in metres"), t("C = 2f', en dioptries", "C = 2f', in dioptres"), t("C = 1/f', en mètres", "C = 1/f', in metres")], ok: 0,
          sFr: ["C = 1/f' ; avec f' en mètres, C est en dioptries (δ)."], sEn: ["C = 1/f'; with f' in metres, C is in dioptres (D)."] }),
        tf({ d: 1, points: 2, fr: "2° Un rayon qui passe par le centre optique d'une lentille mince n'est pas dévié.", en: "2° A ray passing through the optical centre of a thin lens is not deviated.", ok: true,
          sFr: ["Propriété du centre optique : vrai."], sEn: ["Property of the optical centre: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Un œil myope se corrige avec une lentille :", en: "3° A short-sighted (myopic) eye is corrected with a lens that is:", c: [t("divergente", "diverging"), t("convergente", "converging"), t("cylindrique uniquement", "cylindrical only"), t("plane", "plane")], ok: 0,
          sFr: ["L'œil myope est trop convergent : on le corrige avec une lentille divergente."], sEn: ["The myopic eye converges too much: it is corrected with a diverging lens."] }),
        mcq({ d: 1, points: 2, fr: "4° Pour utiliser une lentille convergente comme loupe, on place l'objet :", en: "4° To use a converging lens as a magnifying glass, the object is placed:", c: [t("entre le foyer objet F et la lentille", "between the object focal point F and the lens"), t("au-delà de 2f'", "beyond 2f'"), t("exactement en F", "exactly at F"), t("derrière la lentille", "behind the lens")], ok: 0,
          sFr: ["Objet entre F et O : image virtuelle, droite et agrandie."], sEn: ["Object between F and O: virtual, upright, magnified image."] }),
      ]),
      B("FX.PHY.LENTILLES", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On considère la lentille et l'objet AB de la figure ci-dessous : f' = 10 cm, OA = −30 cm (mesure algébrique), AB = 6 cm. On rappelle 1/OA' − 1/OA = 1/f'.",
        "Consider the lens and object AB in the figure below: f' = 10 cm, OA = −30 cm (signed distance), AB = 6 cm. Recall 1/OA' − 1/OA = 1/f'.", [
        num({ d: 1, points: 2, fr: "1° Calcule la vergence de la lentille, en dioptries.", en: "1° Calculate the power of the lens, in dioptres.", ans: 10,
          sFr: ["C = 1/f' avec f' = 0,10 m.", "C = 10 δ."], sEn: ["C = 1/f' with f' = 0.10 m.", "C = 10 D."] }),
        num({ d: 2, points: 3, fr: "2° Calcule la position OA' de l'image, en cm.", en: "2° Calculate the image position OA', in cm.", ans: 15,
          sFr: ["1/OA' = 1/f' + 1/OA = 1/10 − 1/30 = 2/30.", "OA' = 15 cm."], sEn: ["1/OA' = 1/f' + 1/OA = 1/10 − 1/30 = 2/30.", "OA' = 15 cm."] }),
        num({ d: 1, points: 2, fr: "3° Avec OA' = 15 cm, calcule le grandissement γ = OA'/OA.", en: "3° With OA' = 15 cm, calculate the magnification γ = OA'/OA.", ans: -0.5,
          sFr: ["γ = 15 / (−30).", "γ = −0,5."], sEn: ["γ = 15 / (−30).", "γ = −0.5."] }),
        tf({ d: 1, points: 1, fr: "4° L'image A'B' est réelle et renversée.", en: "4° The image A'B' is real and inverted.", ok: true,
          sFr: ["OA' > 0 : image réelle ; γ < 0 : image renversée. Vrai."], sEn: ["OA' > 0: real image; γ < 0: inverted image. True."] }),
      ], FIG_LENTILLE),
      B("PF.PHY.INSTRUMENTS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Une loupe est une lentille convergente de distance focale f' = 5 cm. On place un timbre 4 cm avant la loupe (OA = −4 cm).", "A magnifying glass is a converging lens of focal length f' = 5 cm. A stamp is placed 4 cm in front of it (OA = −4 cm).", [
        num({ d: 2, points: 4, fr: "1° Calcule OA', en cm.", en: "1° Calculate OA', in cm.", ans: -20,
          sFr: ["1/OA' = 1/5 + 1/(−4) = 0,20 − 0,25 = −0,05.", "OA' = −20 cm : image virtuelle, du même côté que l'objet."], sEn: ["1/OA' = 1/5 + 1/(−4) = 0.20 − 0.25 = −0.05.", "OA' = −20 cm: virtual image, on the same side as the object."] }),
        num({ d: 2, points: 4, fr: "2° Avec OA' = −20 cm, calcule le grandissement.", en: "2° With OA' = −20 cm, calculate the magnification.", ans: 5,
          sFr: ["γ = OA'/OA = −20 / −4.", "γ = 5 : image droite, cinq fois plus grande."], sEn: ["γ = OA'/OA = −20 / −4.", "γ = 5: upright image, five times larger."] }),
      ]),
    ]),
    partB(16, [
      B("PF.PHY.INSTRUMENTS", "Situation – Les lunettes de grand-mère (16 points)", "Situation – Grandmother's glasses (16 marks)",
        "À Bamenda, une grand-mère presbyte ne voit nettement qu'au-delà de 75 cm ; elle veut lire son journal à 25 cm. Le verre correcteur, collé à l'œil, doit donner du journal (OA = −25 cm) une image virtuelle située à 75 cm (OA' = −75 cm).",
        "In Bamenda, a long-sighted (presbyopic) grandmother only sees clearly beyond 75 cm; she wants to read her newspaper at 25 cm. The corrective lens, close to the eye, must give of the newspaper (OA = −25 cm) a virtual image at 75 cm (OA' = −75 cm).", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la vergence du verre correcteur, en dioptries, arrondie au centième.", en: "Task 1: calculate the power of the corrective lens, in dioptres, to two decimal places.", ans: 2.67, tol: 0.01,
          sFr: ["C = 1/OA' − 1/OA avec les distances en mètres.", "C = 1/(−0,75) − 1/(−0,25) = −1,33 + 4 ≈ 2,67 δ."], sEn: ["C = 1/OA' − 1/OA with distances in metres.", "C = 1/(−0.75) − 1/(−0.25) = −1.33 + 4 ≈ 2.67 D."] }),
        essay({ d: 2, fr: "Tâche 2 : indique la nature du verre et explique comment il permet à la grand-mère de lire.", en: "Task 2: state the type of lens and explain how it lets the grandmother read.", rubric: grid(3, 3, 2),
          sFr: ["C > 0 : c'est une lentille convergente.", "Le journal, placé entre la lentille et son foyer, en donne une image virtuelle droite plus éloignée (75 cm), que l'œil peut voir nettement."],
          sEn: ["C > 0: it is a converging lens.", "The newspaper, between the lens and its focal point, gives an upright virtual image further away (75 cm), which the eye can see clearly."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "PHY", 5, 120, [
    partA(24, [
      B("PF.PHY.SPECTRES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° L'énergie d'un photon de longueur d'onde λ est :", en: "1° The energy of a photon of wavelength λ is:", c: ["E = hc/λ", "E = hλ/c", "E = hcλ", "E = λ/hc"], ok: 0,
          sFr: ["E = hν avec ν = c/λ, donc E = hc/λ."], sEn: ["E = hν with ν = c/λ, so E = hc/λ."] }),
        tf({ d: 1, points: 2, fr: "2° Le spectre de la lumière blanche d'une lampe à incandescence est continu.", en: "2° The spectrum of white light from a filament lamp is continuous.", ok: true,
          sFr: ["Un solide chaud émet toutes les radiations visibles : spectre continu, vrai."], sEn: ["A hot solid emits all visible radiations: continuous spectrum, true."] }),
        mcq({ d: 1, points: 2, fr: "3° Le spectre de raies d'émission d'un gaz :", en: "3° The emission line spectrum of a gas:", c: [t("caractérise l'élément chimique qui l'émet", "identifies the chemical element emitting it"), t("est identique pour tous les gaz", "is the same for all gases"), t("ne dépend que de la température", "depends only on temperature"), t("est toujours continu", "is always continuous")], ok: 0,
          sFr: ["Chaque élément a ses raies propres : c'est sa « signature »."], sEn: ["Each element has its own lines: its 'signature'."] }),
        mcq({ d: 1, points: 2, fr: "4° Les longueurs d'onde de la lumière visible sont comprises environ entre :", en: "4° The wavelengths of visible light lie roughly between:", c: ["400 nm et 800 nm", "4 nm et 8 nm", "400 µm et 800 µm", "40 nm et 80 nm"], ok: 0,
          sFr: ["Du violet (≈ 400 nm) au rouge (≈ 800 nm)."], sEn: ["From violet (≈ 400 nm) to red (≈ 800 nm)."] }),
      ]),
      B("PF.PHY.SPECTRES", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Une lampe émet une radiation orange de longueur d'onde λ = 600 nm. On donne h = 6,63 × 10⁻³⁴ J·s, c = 3 × 10⁸ m/s et 1 eV = 1,6 × 10⁻¹⁹ J.",
        "A lamp emits an orange radiation of wavelength λ = 600 nm. Given h = 6.63 × 10⁻³⁴ J·s, c = 3 × 10⁸ m/s and 1 eV = 1.6 × 10⁻¹⁹ J.", [
        num({ d: 1, points: 2, fr: "1° Calcule la fréquence de cette radiation, en 10¹⁴ Hz.", en: "1° Calculate the frequency of this radiation, in 10¹⁴ Hz.", ans: 5,
          sFr: ["ν = c/λ = 3 × 10⁸ / 6 × 10⁻⁷.", "ν = 5 × 10¹⁴ Hz."], sEn: ["ν = c/λ = 3 × 10⁸ / 6 × 10⁻⁷.", "ν = 5 × 10¹⁴ Hz."] }),
        num({ d: 2, points: 3, fr: "2° Calcule l'énergie d'un photon, en 10⁻¹⁹ J, arrondie au centième.", en: "2° Calculate the energy of one photon, in 10⁻¹⁹ J, to two decimal places.", ans: 3.32, tol: 0.01,
          sFr: ["E = hν = 6,63 × 10⁻³⁴ × 5 × 10¹⁴.", "E ≈ 3,32 × 10⁻¹⁹ J."], sEn: ["E = hν = 6.63 × 10⁻³⁴ × 5 × 10¹⁴.", "E ≈ 3.32 × 10⁻¹⁹ J."] }),
        num({ d: 1, points: 3, fr: "3° Avec E = 3,32 × 10⁻¹⁹ J, exprime cette énergie en eV, arrondie au centième.", en: "3° With E = 3.32 × 10⁻¹⁹ J, express this energy in eV, to two decimal places.", ans: 2.07, tol: 0.01,
          sFr: ["E = 3,32 × 10⁻¹⁹ / 1,6 × 10⁻¹⁹.", "E ≈ 2,07 eV."], sEn: ["E = 3.32 × 10⁻¹⁹ / 1.6 × 10⁻¹⁹.", "E ≈ 2.07 eV."] }),
      ]),
      B("PF.PHY.GENERATEURS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Le graphique ci-dessous donne la caractéristique U = f(I) d'un générateur linéaire (trait plein) et celle d'un résistor (pointillés) branché à ses bornes.", "The graph below gives the characteristic V = f(I) of a linear source (solid line) and that of a resistor (dashed) connected across it.", [
        num({ d: 1, points: 2, fr: "1° Quelle est la force électromotrice E du générateur, en V ?", en: "1° What is the emf E of the source, in V?", ans: 12,
          sFr: ["E est la tension à vide (I = 0) : lecture 12 V."], sEn: ["E is the open-circuit voltage (I = 0): reading 12 V."] }),
        num({ d: 2, points: 2, fr: "2° Calcule sa résistance interne r, en Ω.", en: "2° Calculate its internal resistance r, in Ω.", ans: 2,
          sFr: ["U = E − rI ; la droite passe par (6 A ; 0 V).", "r = 12 / 6 = 2 Ω."], sEn: ["V = E − rI; the line passes through (6 A; 0 V).", "r = 12 / 6 = 2 Ω."] }),
        num({ d: 1, points: 2, fr: "3° Quelle est l'intensité au point de fonctionnement, en A ?", en: "3° What is the current at the operating point, in A?", ans: 2,
          sFr: ["Le point de fonctionnement est l'intersection des deux caractéristiques.", "12 − 2I = 4I donne I = 2 A."], sEn: ["The operating point is where the two characteristics cross.", "12 − 2I = 4I gives I = 2 A."] }),
        num({ d: 1, points: 2, fr: "4° Avec I = 2 A, quelle est la tension aux bornes du résistor, en V ?", en: "4° With I = 2 A, what is the voltage across the resistor, in V?", ans: 8,
          sFr: ["U = 12 − 2 × 2.", "U = 8 V."], sEn: ["V = 12 − 2 × 2.", "V = 8 V."] }),
      ], FIG_CARAC),
    ]),
    partB(16, [
      B("PF.PHY.GENERATEURS", "Situation – La lampe solaire de Mokolo (16 points)", "Situation – The Mokolo solar lamp (16 marks)",
        "Dans un village près de Mokolo, une batterie chargée par un panneau solaire (E = 6 V, r = 0,5 Ω) alimente le soir une lampe assimilée à un résistor de 5,5 Ω.",
        "In a village near Mokolo, a battery charged by a solar panel (E = 6 V, r = 0.5 Ω) powers a lamp in the evening, treated as a 5.5 Ω resistor.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule l'intensité du courant dans la lampe, en A.", en: "Task 1: calculate the current through the lamp, in A.", ans: 1,
          sFr: ["Loi de Pouillet : I = E / (R + r).", "I = 6 / (5,5 + 0,5) = 1 A."], sEn: ["Pouillet's law: I = E / (R + r).", "I = 6 / (5.5 + 0.5) = 1 A."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : avec I = 1 A, calcule l'énergie électrique reçue par la lampe en 4 heures d'éclairage, en Wh.", en: "Task 2: with I = 1 A, calculate the electrical energy received by the lamp in 4 hours of lighting, in Wh.", ans: 22,
          sFr: ["P = R I² = 5,5 × 1² = 5,5 W.", "W = P × t = 5,5 × 4 = 22 Wh."], sEn: ["P = R I² = 5.5 × 1² = 5.5 W.", "W = P × t = 5.5 × 4 = 22 Wh."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "PHY", 6, 120, [
    partA(24, [
      B("FS.PHY.INDUCTION", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Un courant induit apparaît dans un circuit fermé quand :", en: "1° An induced current appears in a closed circuit when:", c: [t("le flux magnétique qui le traverse varie", "the magnetic flux through it changes"), t("le flux magnétique est constant et grand", "the magnetic flux is constant and large"), t("le circuit est chauffé", "the circuit is heated"), t("le circuit est éclairé", "the circuit is lit")], ok: 0,
          sFr: ["Loi de Faraday : seule une variation de flux crée une f.é.m. induite."], sEn: ["Faraday's law: only a change of flux creates an induced emf."] }),
        tf({ d: 1, points: 2, fr: "2° D'après la loi de Lenz, le courant induit s'oppose par ses effets à la cause qui lui donne naissance.", en: "2° By Lenz's law, the induced current opposes, by its effects, the cause that produces it.", ok: true,
          sFr: ["Énoncé de la loi de Lenz : vrai."], sEn: ["Statement of Lenz's law: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Un alternateur convertit :", en: "3° An alternator converts:", c: [t("de l'énergie mécanique en énergie électrique", "mechanical energy into electrical energy"), t("de l'énergie électrique en énergie mécanique", "electrical energy into mechanical energy"), t("de la chaleur en lumière", "heat into light"), t("de l'énergie chimique en énergie électrique", "chemical energy into electrical energy")], ok: 0,
          sFr: ["La rotation d'un aimant devant des bobines y induit une tension alternative."], sEn: ["A magnet rotating near coils induces an alternating voltage in them."] }),
        mcq({ d: 1, points: 2, fr: "4° L'unité du flux magnétique est :", en: "4° The unit of magnetic flux is:", c: [t("le weber (Wb)", "the weber (Wb)"), t("le tesla (T)", "the tesla (T)"), t("le henry (H)", "the henry (H)"), t("le volt (V)", "the volt (V)")], ok: 0,
          sFr: ["Φ = B S cos θ s'exprime en webers ; B s'exprime en teslas."], sEn: ["Φ = B S cos θ is in webers; B is in teslas."] }),
      ]),
      B("FS.PHY.INDUCTION", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On réalise l'expérience représentée sur la figure ci-dessous.", "The experiment shown in the figure below is carried out.", [
        tf({ d: 1, points: 2, fr: "1° Pendant que l'aimant s'approche, l'aiguille du galvanomètre dévie.", en: "1° While the magnet approaches, the galvanometer needle deflects.", ok: true,
          sFr: ["Le flux à travers la bobine augmente : un courant induit circule, vrai."], sEn: ["The flux through the coil increases: an induced current flows, true."] }),
        mcq({ d: 1, points: 2, fr: "2° Si l'aimant reste immobile près de la bobine, l'intensité du courant induit est :", en: "2° If the magnet stays still near the coil, the induced current is:", c: [t("nulle", "zero"), t("maximale", "maximum"), t("constante et non nulle", "constant and non-zero"), t("alternative", "alternating")], ok: 0,
          sFr: ["Aimant immobile : flux constant, donc pas de courant induit."], sEn: ["Still magnet: constant flux, so no induced current."] }),
        mcq({ d: 2, points: 2, fr: "3° Pendant l'approche, la face de la bobine tournée vers l'aimant se comporte comme :", en: "3° During the approach, the face of the coil facing the magnet behaves like:", c: [t("une face nord, qui repousse l'aimant", "a north face, which repels the magnet"), t("une face sud, qui attire l'aimant", "a south face, which attracts the magnet"), t("une face neutre", "a neutral face"), t("un isolant", "an insulator")], ok: 0,
          sFr: ["Loi de Lenz : le courant induit s'oppose à l'approche du pôle nord.", "La face en regard devient une face nord et repousse l'aimant."], sEn: ["Lenz's law: the induced current opposes the approach of the north pole.", "The facing side becomes a north face and repels the magnet."] }),
        tf({ d: 1, points: 2, fr: "4° Si l'on approche l'aimant plus vite, l'aiguille dévie davantage.", en: "4° If the magnet is moved closer faster, the needle deflects more.", ok: true,
          sFr: ["La f.é.m. induite est proportionnelle à la vitesse de variation du flux : vrai."], sEn: ["The induced emf is proportional to the rate of change of flux: true."] }),
      ], FIG_INDUCTION),
      B("FS.PHY.INDUCTION", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Une bobine de 200 spires, de section S = 20 cm², est placée perpendiculairement à un champ magnétique uniforme dont la valeur passe de 0 à 0,05 T en 0,1 s.",
        "A 200-turn coil of cross-section S = 20 cm² is placed perpendicular to a uniform magnetic field whose value rises from 0 to 0.05 T in 0.1 s.", [
        num({ d: 2, points: 4, fr: "1° Calcule la variation du flux total à travers la bobine, en Wb.", en: "1° Calculate the change of total flux through the coil, in Wb.", ans: 0.02,
          sFr: ["ΔΦ = N × ΔB × S avec S = 20 × 10⁻⁴ m².", "ΔΦ = 200 × 0,05 × 2 × 10⁻³ = 0,02 Wb."], sEn: ["ΔΦ = N × ΔB × S with S = 20 × 10⁻⁴ m².", "ΔΦ = 200 × 0.05 × 2 × 10⁻³ = 0.02 Wb."] }),
        num({ d: 2, points: 4, fr: "2° Avec ΔΦ = 0,02 Wb, calcule la valeur absolue de la f.é.m. moyenne induite, en V.", en: "2° With ΔΦ = 0.02 Wb, calculate the magnitude of the average induced emf, in V.", ans: 0.2,
          sFr: ["|e| = ΔΦ / Δt.", "|e| = 0,02 / 0,1 = 0,2 V."], sEn: ["|e| = ΔΦ / Δt.", "|e| = 0.02 / 0.1 = 0.2 V."] }),
      ]),
    ]),
    partB(16, [
      B("FS.PHY.ENERGIE_ELEC", "Situation – La facture de la famille Ateba (16 points)", "Situation – The Ateba family bill (16 marks)",
        "Chaque jour, la famille Ateba utilise un fer à repasser de 1 000 W pendant 30 min, un téléviseur de 100 W pendant 5 h et un réfrigérateur de 150 W pendant 24 h. On prend un tarif fictif de 50 FCFA le kWh et un mois de 30 jours.",
        "Every day, the Ateba family uses a 1,000 W iron for 30 min, a 100 W television for 5 h and a 150 W fridge for 24 h. Take a notional rate of 50 FCFA per kWh and a 30-day month.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule l'énergie consommée en un mois, en kWh.", en: "Task 1: calculate the energy used in one month, in kWh.", ans: 138,
          sFr: ["Par jour : 1 × 0,5 + 0,1 × 5 + 0,15 × 24 = 0,5 + 0,5 + 3,6 = 4,6 kWh.", "Par mois : 4,6 × 30 = 138 kWh."], sEn: ["Per day: 1 × 0.5 + 0.1 × 5 + 0.15 × 24 = 0.5 + 0.5 + 3.6 = 4.6 kWh.", "Per month: 4.6 × 30 = 138 kWh."] }),
        num({ d: 1, points: 8, fr: "Tâche 2 : avec 138 kWh, calcule le montant de la facture, en FCFA.", en: "Task 2: with 138 kWh, calculate the amount of the bill, in FCFA.", ans: 6900,
          sFr: ["Montant = énergie × prix du kWh.", "138 × 50 = 6 900 FCFA."], sEn: ["Amount = energy × price per kWh.", "138 × 50 = 6,900 FCFA."] }),
      ]),
    ]),
  ]),
];

// ─── 1ère : chimie (Probatoire : A 24 + B 16 en deux situations de 8, 2 h) ──────────────────────────────────────
const CHI_1ERE: PaperSeed[] = [
  seq("CL_1ERE", "CHI", 1, 120, [
    partA(24, [
      B("CHI.ORGANIQUE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La formule générale des alcanes est :", en: "1° The general formula of alkanes is:", c: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], ok: 0,
          sFr: ["Alcanes : hydrocarbures saturés à chaîne ouverte, CₙH₂ₙ₊₂."], sEn: ["Alkanes: saturated open-chain hydrocarbons, CₙH₂ₙ₊₂."] }),
        mcq({ d: 1, points: 2, fr: "2° Autour d'un carbone d'alcane, les quatre liaisons sont dirigées :", en: "2° Around an alkane carbon, the four bonds point:", c: [t("vers les sommets d'un tétraèdre (angles ≈ 109°)", "to the corners of a tetrahedron (angles ≈ 109°)"), t("dans un même plan à 90°", "in one plane at 90°"), t("en ligne droite", "in a straight line"), t("dans un plan à 120°", "in a plane at 120°")], ok: 0,
          sFr: ["Carbone tétraédrique : angles d'environ 109°."], sEn: ["Tetrahedral carbon: angles of about 109°."] }),
        tf({ d: 1, points: 2, fr: "3° Les alcanes réagissent avec le dichlore à la lumière par réactions de substitution.", en: "3° Alkanes react with chlorine in light by substitution reactions.", ok: true,
          sFr: ["Un atome H est remplacé par un atome Cl : substitution, vrai."], sEn: ["An H atom is replaced by a Cl atom: substitution, true."] }),
        mcq({ d: 1, points: 2, fr: "4° Le nom de l'alcane C₃H₈ est :", en: "4° The name of the alkane C₃H₈ is:", c: [t("propane", "propane"), t("butane", "butane"), t("éthane", "ethane"), t("propène", "propene")], ok: 0,
          sFr: ["Trois carbones : préfixe « prop- », terminaison « -ane »."], sEn: ["Three carbons: prefix 'prop-', ending '-ane'."] }),
      ]),
      B("CHI.ORGANIQUE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On donne les formules semi-développées (A) et (B) de la figure ci-dessous.", "The condensed structural formulas (A) and (B) are given in the figure below.", [
        mcq({ d: 1, points: 2, fr: "1° Le nom de (A) est :", en: "1° The name of (A) is:", c: [t("2-méthylbutane", "2-methylbutane"), t("3-méthylbutane", "3-methylbutane"), t("pentane", "pentane"), t("2-méthylpropane", "2-methylpropane")], ok: 0,
          sFr: ["Chaîne principale de 4 carbones (butane), méthyle sur le carbone 2 (plus petit indice) : 2-méthylbutane."], sEn: ["Main chain of 4 carbons (butane), methyl on carbon 2 (lowest number): 2-methylbutane."] }),
        mcq({ d: 1, points: 2, fr: "2° Le nom de (B) est :", en: "2° The name of (B) is:", c: [t("2,3-diméthylbutane", "2,3-dimethylbutane"), t("2,2-diméthylbutane", "2,2-dimethylbutane"), t("hexane", "hexane"), t("3,4-diméthylbutane", "3,4-dimethylbutane")], ok: 0,
          sFr: ["Butane portant un méthyle sur les carbones 2 et 3 : 2,3-diméthylbutane."], sEn: ["Butane with methyl groups on carbons 2 and 3: 2,3-dimethylbutane."] }),
        mcq({ d: 1, points: 2, fr: "3° La formule brute de (A) est :", en: "3° The molecular formula of (A) is:", c: ["C₅H₁₂", "C₄H₁₀", "C₅H₁₀", "C₆H₁₄"], ok: 0,
          sFr: ["5 carbones ; alcane : 2 × 5 + 2 = 12 hydrogènes."], sEn: ["5 carbons; alkane: 2 × 5 + 2 = 12 hydrogens."] }),
        tf({ d: 1, points: 2, fr: "4° (A) et le pentane CH₃–CH₂–CH₂–CH₂–CH₃ sont des isomères.", en: "4° (A) and pentane CH₃–CH₂–CH₂–CH₂–CH₃ are isomers.", ok: true,
          sFr: ["Même formule brute C₅H₁₂, enchaînements différents : isomères de chaîne, vrai."], sEn: ["Same formula C₅H₁₂, different chains: chain isomers, true."] }),
      ], FIG_ALCANES),
      B("CHI.ORGANIQUE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "La combustion complète de 0,1 mol d'un alcane CₙH₂ₙ₊₂ produit 13,2 g de dioxyde de carbone. On donne M(C) = 12, M(H) = 1, M(O) = 16 g/mol.", "Complete combustion of 0.1 mol of an alkane CₙH₂ₙ₊₂ produces 13.2 g of carbon dioxide. Given M(C) = 12, M(H) = 1, M(O) = 16 g/mol.", [
        num({ d: 2, points: 4, fr: "1° Détermine n.", en: "1° Find n.", ans: 3,
          sFr: ["n(CO₂) = 13,2 / 44 = 0,3 mol ; chaque mole d'alcane donne n moles de CO₂.", "n = 0,3 / 0,1 = 3 (propane)."], sEn: ["n(CO₂) = 13.2 / 44 = 0.3 mol; each mole of alkane gives n moles of CO₂.", "n = 0.3 / 0.1 = 3 (propane)."] }),
        num({ d: 2, points: 4, fr: "2° L'alcane étant C₃H₈, calcule la masse d'eau formée, en g.", en: "2° The alkane being C₃H₈, calculate the mass of water formed, in g.", ans: 7.2,
          sFr: ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O : 0,1 mol donne 0,4 mol d'eau.", "m = 0,4 × 18 = 7,2 g."], sEn: ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O: 0.1 mol gives 0.4 mol of water.", "m = 0.4 × 18 = 7.2 g."] }),
      ]),
    ]),
    partB(16, [
      B("CHI.ORGANIQUE", "Situation 1 – Le réchaud à butane (8 points)", "Situation 1 – The butane stove (8 marks)",
        "Une restauratrice de Limbé brûle 58 g de butane C₄H₁₀ (M = 58 g/mol) pour cuire un plat. On prend Vm = 24 L/mol.", "A restaurant owner in Limbe burns 58 g of butane C₄H₁₀ (M = 58 g/mol) to cook a dish. Take Vm = 24 L/mol.", [
        num({ d: 2, points: 8, fr: "Calcule le volume de dioxygène consommé, en L.", en: "Calculate the volume of oxygen used, in L.", ans: 156,
          sFr: ["2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O ; n(butane) = 1 mol, donc n(O₂) = 6,5 mol.", "V = 6,5 × 24 = 156 L."], sEn: ["2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O; n(butane) = 1 mol, so n(O₂) = 6.5 mol.", "V = 6.5 × 24 = 156 L."] }),
      ]),
      B("CHI.ORGANIQUE", "Situation 2 – Le chlorure de méthyle (8 points)", "Situation 2 – Methyl chloride (8 marks)",
        "Un élève lit qu'on fabrique industriellement du chlorométhane CH₃Cl à partir du méthane du gaz naturel et du dichlore, sous rayonnement ultraviolet.", "A pupil reads that chloromethane CH₃Cl is made industrially from natural-gas methane and chlorine, under ultraviolet light.", [
        essay({ d: 2, fr: "Explique la réaction mise en jeu (type, équation, rôle de la lumière) et nomme un autre produit qui peut se former.", en: "Explain the reaction involved (type, equation, role of light) and name another product that may form.", rubric: grid(3, 3, 2),
          sFr: ["Substitution : CH₄ + Cl₂ → CH₃Cl + HCl ; la lumière amorce la réaction en cassant les molécules de dichlore.", "La substitution peut se poursuivre : CH₂Cl₂ (dichlorométhane), CHCl₃, CCl₄ ; il se forme aussi du chlorure d'hydrogène HCl."],
          sEn: ["Substitution: CH₄ + Cl₂ → CH₃Cl + HCl; light starts the reaction by breaking chlorine molecules.", "Substitution can continue: CH₂Cl₂ (dichloromethane), CHCl₃, CCl₄; hydrogen chloride HCl also forms."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "CHI", 2, 120, [
    partA(24, [
      B("CHI.ORGANIQUE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La formule générale des alcènes est :", en: "1° The general formula of alkenes is:", c: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁"], ok: 0,
          sFr: ["Une double liaison C=C : deux hydrogènes de moins que l'alcane."], sEn: ["One C=C double bond: two hydrogens fewer than the alkane."] }),
        tf({ d: 1, points: 2, fr: "2° Les alcènes décolorent l'eau de brome.", en: "2° Alkenes decolourise bromine water.", ok: true,
          sFr: ["Le dibrome s'additionne sur la double liaison : vrai."], sEn: ["Bromine adds across the double bond: true."] }),
        mcq({ d: 1, points: 2, fr: "3° La réaction caractéristique des alcènes est :", en: "3° The characteristic reaction of alkenes is:", c: [t("l'addition", "addition"), t("la substitution", "substitution"), t("l'estérification", "esterification"), t("la saponification", "saponification")], ok: 0,
          sFr: ["La double liaison s'ouvre et fixe de nouveaux atomes : addition."], sEn: ["The double bond opens and takes on new atoms: addition."] }),
        mcq({ d: 1, points: 2, fr: "4° La formule de l'éthyne (acétylène) est :", en: "4° The formula of ethyne (acetylene) is:", c: ["C₂H₂", "C₂H₄", "C₂H₆", "CH₄"], ok: 0,
          sFr: ["Triple liaison C≡C : H–C≡C–H."], sEn: ["Triple bond C≡C: H–C≡C–H."] }),
      ]),
      B("CHI.ORGANIQUE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On prépare un gaz avec le montage de la figure ci-dessous, selon CaC₂ + a H₂O → C₂H₂ + Ca(OH)₂. On donne M(CaC₂) = 64 g/mol et Vm = 24 L/mol.", "A gas is prepared with the set-up in the figure below, according to CaC₂ + a H₂O → C₂H₂ + Ca(OH)₂. Given M(CaC₂) = 64 g/mol and Vm = 24 L/mol.", [
        mcq({ d: 1, points: 2, fr: "1° Le gaz recueilli est :", en: "1° The gas collected is:", c: [t("l'acétylène (éthyne)", "acetylene (ethyne)"), t("le méthane", "methane"), t("le dihydrogène", "hydrogen"), t("le dioxyde de carbone", "carbon dioxide")], ok: 0,
          sFr: ["Le carbure de calcium donne avec l'eau de l'acétylène C₂H₂."], sEn: ["Calcium carbide and water give acetylene C₂H₂."] }),
        num({ d: 1, points: 2, fr: "2° Donne le coefficient a.", en: "2° Give the coefficient a.", ans: 2,
          sFr: ["À droite : 2 H (C₂H₂) + 2 H (Ca(OH)₂) = 4 H et 2 O.", "a = 2."], sEn: ["On the right: 2 H (C₂H₂) + 2 H (Ca(OH)₂) = 4 H and 2 O.", "a = 2."] }),
        num({ d: 2, points: 2, fr: "3° Calcule le volume de gaz obtenu avec 6,4 g de carbure de calcium, en L.", en: "3° Calculate the volume of gas obtained from 6.4 g of calcium carbide, in L.", ans: 2.4,
          sFr: ["n(CaC₂) = 6,4 / 64 = 0,1 mol = n(C₂H₂).", "V = 0,1 × 24 = 2,4 L."], sEn: ["n(CaC₂) = 6.4 / 64 = 0.1 mol = n(C₂H₂).", "V = 0.1 × 24 = 2.4 L."] }),
        mcq({ d: 1, points: 2, fr: "4° On recueille ce gaz par déplacement d'eau parce qu'il est :", en: "4° The gas is collected over water because it is:", c: [t("très peu soluble dans l'eau", "only slightly soluble in water"), t("plus dense que l'eau", "denser than water"), t("très soluble dans l'eau", "very soluble in water"), t("coloré", "coloured")], ok: 0,
          sFr: ["Un gaz peu soluble chasse l'eau du tube sans s'y dissoudre."], sEn: ["A poorly soluble gas pushes the water out of the tube without dissolving."] }),
      ], FIG_ACETYLENE),
      B("CHI.ORGANIQUE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "", "", [
        mcq({ d: 2, points: 4, fr: "1° L'addition de bromure d'hydrogène HBr sur le propène donne majoritairement :", en: "1° Adding hydrogen bromide HBr to propene mainly gives:", c: [t("le 2-bromopropane", "2-bromopropane"), t("le 1-bromopropane", "1-bromopropane"), t("le 1,2-dibromopropane", "1,2-dibromopropane"), t("le bromopropène", "bromopropene")], ok: 0,
          sFr: ["Règle de Markovnikov : H se fixe sur le carbone le plus hydrogéné, Br sur le carbone central.", "Produit majoritaire : CH₃–CHBr–CH₃, le 2-bromopropane."], sEn: ["Markovnikov's rule: H goes to the carbon with more hydrogens, Br to the central carbon.", "Main product: CH₃–CHBr–CH₃, 2-bromopropane."] }),
        num({ d: 2, points: 4, fr: "2° Un polyéthylène a une masse molaire moyenne de 28 000 g/mol. Calcule son degré de polymérisation (M(C₂H₄) = 28 g/mol).", en: "2° A polyethylene has an average molar mass of 28,000 g/mol. Calculate its degree of polymerisation (M(C₂H₄) = 28 g/mol).", ans: 1000,
          sFr: ["n = M(polymère) / M(motif).", "n = 28 000 / 28 = 1 000."], sEn: ["n = M(polymer) / M(repeat unit).", "n = 28,000 / 28 = 1,000."] }),
      ]),
    ]),
    partB(16, [
      B("CHI.ORGANIQUE", "Situation 1 – Les bananes du marché de Njombé (8 points)", "Situation 1 – The Njombé market bananas (8 marks)",
        "Une commerçante enferme ses régimes de bananes vertes dans un sac avec quelques fruits très mûrs : elles mûrissent plus vite. Son fils apprend en classe que les fruits mûrs dégagent de l'éthylène (éthène).",
        "A trader shuts her green banana bunches in a bag with a few very ripe fruits: they ripen faster. Her son learns in class that ripe fruit gives off ethylene (ethene).", [
        essay({ d: 2, fr: "Explique la pratique de la commerçante et donne la formule et une propriété chimique de l'éthylène.", en: "Explain the trader's practice and give the formula and one chemical property of ethylene.", rubric: grid(3, 3, 2),
          sFr: ["Les fruits mûrs dégagent de l'éthène qui accélère le mûrissement ; le sac fermé le maintient autour des bananes vertes.", "Éthène : CH₂=CH₂, C₂H₄ ; sa double liaison lui permet des réactions d'addition (il décolore l'eau de brome) et de polymérisation."],
          sEn: ["Ripe fruit gives off ethene, which speeds up ripening; the closed bag keeps it around the green bananas.", "Ethene: CH₂=CH₂, C₂H₄; its double bond allows addition reactions (it decolourises bromine water) and polymerisation."] }),
      ]),
      B("CHI.ORGANIQUE", "Situation 2 – Le soudeur et sa bouteille (8 points)", "Situation 2 – The welder and his cylinder (8 marks)",
        "Un soudeur brûle 1 m³ d'acétylène selon 2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O ; les volumes gazeux sont mesurés dans les mêmes conditions.", "A welder burns 1 m³ of acetylene according to 2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O; gas volumes are measured under the same conditions.", [
        num({ d: 2, points: 8, fr: "Calcule le volume de dioxygène nécessaire, en m³.", en: "Calculate the volume of oxygen needed, in m³.", ans: 2.5,
          sFr: ["Pour des gaz, les volumes sont proportionnels aux quantités de matière.", "V(O₂) = 1 × 5 / 2 = 2,5 m³."], sEn: ["For gases, volumes are proportional to amounts of substance.", "V(O₂) = 1 × 5 / 2 = 2.5 m³."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "CHI", 3, 120, [
    partA(24, [
      B("CHI.REDOX", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Un oxydant est une espèce chimique capable de :", en: "1° An oxidant is a species able to:", c: [t("capter des électrons", "gain electrons"), t("céder des électrons", "lose electrons"), t("céder des protons", "lose protons"), t("capter des protons", "gain protons")], ok: 0,
          sFr: ["Oxydant : accepteur d'électrons ; réducteur : donneur d'électrons."], sEn: ["Oxidant: electron acceptor; reductant: electron donor."] }),
        mcq({ d: 1, points: 2, fr: "2° La demi-équation du couple Cu²⁺/Cu est :", en: "2° The half-equation of the Cu²⁺/Cu pair is:", c: ["Cu²⁺ + 2 e⁻ = Cu", "Cu²⁺ = Cu + 2 e⁻", "Cu²⁺ + e⁻ = Cu", "Cu + 2 e⁻ = Cu²⁺"], ok: 0,
          sFr: ["L'oxydant Cu²⁺ gagne 2 électrons pour donner le réducteur Cu."], sEn: ["The oxidant Cu²⁺ gains 2 electrons to give the reductant Cu."] }),
        tf({ d: 1, points: 2, fr: "3° Le zinc est un réducteur plus fort que le cuivre.", en: "3° Zinc is a stronger reductant than copper.", ok: true,
          sFr: ["Le zinc réduit les ions Cu²⁺ (dépôt de cuivre), l'inverse n'a pas lieu : vrai."], sEn: ["Zinc reduces Cu²⁺ ions (copper deposit); the reverse does not happen: true."] }),
        mcq({ d: 1, points: 2, fr: "4° Une oxydation est :", en: "4° An oxidation is:", c: [t("une perte d'électrons", "a loss of electrons"), t("un gain d'électrons", "a gain of electrons"), t("un gain de protons", "a gain of protons"), t("une perte de neutrons", "a loss of neutrons")], ok: 0,
          sFr: ["Le réducteur s'oxyde en perdant des électrons."], sEn: ["The reductant is oxidised by losing electrons."] }),
      ]),
      B("CHI.REDOX", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On réalise l'expérience de la figure ci-dessous. Peu à peu, la solution pâlit et prend une teinte verdâtre. On donne M(Fe) = 56 g/mol et M(Cu) = 63,5 g/mol.", "The experiment in the figure below is carried out. Gradually the solution fades and turns greenish. Given M(Fe) = 56 g/mol and M(Cu) = 63.5 g/mol.", [
        mcq({ d: 1, points: 2, fr: "1° Le dépôt rougeâtre est formé de :", en: "1° The reddish deposit is made of:", c: [t("cuivre métallique", "copper metal"), t("rouille", "rust"), t("fer", "iron"), t("sulfate de fer", "iron sulphate")], ok: 0,
          sFr: ["Les ions Cu²⁺ sont réduits en cuivre métallique rouge."], sEn: ["Cu²⁺ ions are reduced to red copper metal."] }),
        mcq({ d: 1, points: 2, fr: "2° L'équation bilan de la réaction est :", en: "2° The overall equation of the reaction is:", c: ["Fe + Cu²⁺ → Fe²⁺ + Cu", "Fe²⁺ + Cu → Fe + Cu²⁺", "Fe + Cu → Fe²⁺ + Cu²⁺", "2 Fe + Cu²⁺ → 2 Fe²⁺ + Cu"], ok: 0,
          sFr: ["Fe → Fe²⁺ + 2 e⁻ et Cu²⁺ + 2 e⁻ → Cu.", "Bilan : Fe + Cu²⁺ → Fe²⁺ + Cu (la teinte verte vient des ions Fe²⁺)."], sEn: ["Fe → Fe²⁺ + 2 e⁻ and Cu²⁺ + 2 e⁻ → Cu.", "Overall: Fe + Cu²⁺ → Fe²⁺ + Cu (the green tint comes from Fe²⁺ ions)."] }),
        num({ d: 2, points: 2, fr: "3° 0,56 g de fer ont réagi. Calcule la masse de cuivre déposée, en g, arrondie au millième.", en: "3° 0.56 g of iron reacted. Calculate the mass of copper deposited, in g, to three decimal places.", ans: 0.635, tol: 0.002,
          sFr: ["n(Fe) = 0,56 / 56 = 0,01 mol = n(Cu).", "m(Cu) = 0,01 × 63,5 = 0,635 g."], sEn: ["n(Fe) = 0.56 / 56 = 0.01 mol = n(Cu).", "m(Cu) = 0.01 × 63.5 = 0.635 g."] }),
        tf({ d: 1, points: 2, fr: "4° L'ion Cu²⁺ est un oxydant plus fort que l'ion Fe²⁺.", en: "4° The Cu²⁺ ion is a stronger oxidant than the Fe²⁺ ion.", ok: true,
          sFr: ["La réaction spontanée a lieu entre l'oxydant le plus fort (Cu²⁺) et le réducteur le plus fort (Fe) : vrai."], sEn: ["The spontaneous reaction occurs between the stronger oxidant (Cu²⁺) and the stronger reductant (Fe): true."] }),
      ], FIG_CLOU),
      B("CHI.REDOX", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Trois expériences : une lame de zinc dans une solution d'ions Pb²⁺ se couvre de plomb ; une lame de plomb dans une solution d'ions Cu²⁺ se couvre de cuivre ; une lame de cuivre dans une solution d'ions Zn²⁺ ne change pas.",
        "Three experiments: a zinc plate in a Pb²⁺ solution becomes coated with lead; a lead plate in a Cu²⁺ solution becomes coated with copper; a copper plate in a Zn²⁺ solution does not change.", [
        mcq({ d: 2, points: 4, fr: "1° Classe les métaux par pouvoir réducteur décroissant :", en: "1° Rank the metals by decreasing reducing power:", c: ["Zn > Pb > Cu", "Cu > Pb > Zn", "Pb > Zn > Cu", "Zn > Cu > Pb"], ok: 0,
          sFr: ["Zn réduit Pb²⁺ : Zn > Pb ; Pb réduit Cu²⁺ : Pb > Cu.", "Classement : Zn > Pb > Cu."], sEn: ["Zn reduces Pb²⁺: Zn > Pb; Pb reduces Cu²⁺: Pb > Cu.", "Ranking: Zn > Pb > Cu."] }),
        tf({ d: 2, points: 4, fr: "2° Une lame de zinc plongée dans une solution d'ions Cu²⁺ se couvre de cuivre.", en: "2° A zinc plate dipped in a Cu²⁺ solution becomes coated with copper.", ok: true,
          sFr: ["Zn est un réducteur plus fort que Cu : il réduit les ions Cu²⁺, vrai."], sEn: ["Zn is a stronger reductant than Cu: it reduces Cu²⁺ ions, true."] }),
      ]),
    ]),
    partB(16, [
      B("CHI.REDOX", "Situation 1 – La bouillie bordelaise du cacaoculteur (8 points)", "Situation 1 – The cocoa farmer's Bordeaux mixture (8 marks)",
        "Un cacaoculteur de la Lékié veut préparer sa bouillie bordelaise, à base de sulfate de cuivre, dans un vieux fût en fer.", "A cocoa farmer in the Lékié wants to prepare his Bordeaux mixture, based on copper sulphate, in an old iron drum.", [
        essay({ d: 2, fr: "Dis-lui s'il peut utiliser ce fût et justifie ta réponse par une équation.", en: "Tell him whether he can use this drum and justify your answer with an equation.", rubric: grid(3, 3, 2),
          sFr: ["Non : le fer, réducteur plus fort que le cuivre, réduit les ions Cu²⁺ : Fe + Cu²⁺ → Fe²⁺ + Cu.", "Le fût se corrode et se perce, et la bouillie perd ses ions cuivre actifs ; il faut un récipient en plastique."],
          sEn: ["No: iron, a stronger reductant than copper, reduces Cu²⁺ ions: Fe + Cu²⁺ → Fe²⁺ + Cu.", "The drum corrodes and gets holes, and the mixture loses its active copper ions; a plastic container is needed."] }),
      ]),
      B("CHI.REDOX", "Situation 2 – Le fût percé (8 points)", "Situation 2 – The leaking drum (8 marks)",
        "Le cacaoculteur a laissé 10 L d'une solution de sulfate de cuivre à 0,1 mol/L dans le fût en fer jusqu'à disparition totale des ions Cu²⁺. On donne M(Fe) = 56 g/mol.", "The farmer left 10 L of a 0.1 mol/L copper sulphate solution in the iron drum until all the Cu²⁺ ions were gone. Given M(Fe) = 56 g/mol.", [
        num({ d: 2, points: 8, fr: "Calcule la masse de fer arrachée au fût, en g.", en: "Calculate the mass of iron eaten away from the drum, in g.", ans: 56,
          sFr: ["n(Cu²⁺) = 0,1 × 10 = 1 mol ; Fe + Cu²⁺ → Fe²⁺ + Cu donne n(Fe) = 1 mol.", "m(Fe) = 1 × 56 = 56 g."], sEn: ["n(Cu²⁺) = 0.1 × 10 = 1 mol; Fe + Cu²⁺ → Fe²⁺ + Cu gives n(Fe) = 1 mol.", "m(Fe) = 1 × 56 = 56 g."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "CHI", 4, 120, [
    partA(24, [
      B("FS.CHI.PILES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Une pile convertit :", en: "1° A cell converts:", c: [t("de l'énergie chimique en énergie électrique", "chemical energy into electrical energy"), t("de l'énergie électrique en énergie chimique", "electrical energy into chemical energy"), t("de la lumière en chaleur", "light into heat"), t("de l'énergie mécanique en énergie électrique", "mechanical energy into electrical energy")], ok: 0,
          sFr: ["Une réaction d'oxydoréduction spontanée fournit un courant."], sEn: ["A spontaneous redox reaction supplies a current."] }),
        tf({ d: 1, points: 2, fr: "2° Dans la pile Daniell, la lame de zinc est le pôle négatif.", en: "2° In the Daniell cell, the zinc plate is the negative terminal.", ok: true,
          sFr: ["Le zinc s'oxyde et libère des électrons : pôle −, vrai."], sEn: ["Zinc is oxidised and releases electrons: − terminal, true."] }),
        mcq({ d: 1, points: 2, fr: "3° Le rôle du pont salin est :", en: "3° The role of the salt bridge is:", c: [t("fermer le circuit et maintenir la neutralité électrique des solutions", "close the circuit and keep the solutions electrically neutral"), t("fournir les électrons", "supply the electrons"), t("empêcher toute réaction", "prevent any reaction"), t("chauffer les solutions", "heat the solutions")], ok: 0,
          sFr: ["Les ions du pont migrent et compensent les charges apparues dans chaque compartiment."], sEn: ["The bridge's ions migrate and balance the charges appearing in each compartment."] }),
        num({ d: 1, points: 2, fr: "4° Avec E°(Cu²⁺/Cu) = 0,34 V et E°(Zn²⁺/Zn) = −0,76 V, calcule la f.é.m. standard de la pile Daniell, en V.", en: "4° With E°(Cu²⁺/Cu) = 0.34 V and E°(Zn²⁺/Zn) = −0.76 V, calculate the standard emf of the Daniell cell, in V.", ans: 1.1,
          sFr: ["E = E°(pôle +) − E°(pôle −).", "E = 0,34 − (−0,76) = 1,10 V."], sEn: ["E = E°(+ terminal) − E°(− terminal).", "E = 0.34 − (−0.76) = 1.10 V."] }),
      ]),
      B("FS.CHI.PILES", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On étudie la pile représentée sur la figure ci-dessous.", "We study the cell shown in the figure below.", [
        mcq({ d: 1, points: 2, fr: "1° Dans le circuit extérieur, les électrons circulent :", en: "1° In the external circuit, electrons flow:", c: [t("de la lame de zinc vers la lame de cuivre", "from the zinc plate to the copper plate"), t("de la lame de cuivre vers la lame de zinc", "from the copper plate to the zinc plate"), t("dans le pont salin", "through the salt bridge"), t("dans les deux sens", "both ways")], ok: 0,
          sFr: ["Les électrons partent du pôle − (zinc) vers le pôle + (cuivre)."], sEn: ["Electrons leave the − terminal (zinc) for the + terminal (copper)."] }),
        mcq({ d: 1, points: 2, fr: "2° La réaction à la lame de zinc est :", en: "2° The reaction at the zinc plate is:", c: ["Zn → Zn²⁺ + 2 e⁻", "Zn²⁺ + 2 e⁻ → Zn", "Cu²⁺ + 2 e⁻ → Cu", "Cu → Cu²⁺ + 2 e⁻"], ok: 0,
          sFr: ["Oxydation du zinc à l'anode."], sEn: ["Oxidation of zinc at the anode."] }),
        tf({ d: 1, points: 2, fr: "3° Pendant le fonctionnement, la masse de la lame de cuivre augmente.", en: "3° While the cell works, the mass of the copper plate increases.", ok: true,
          sFr: ["Cu²⁺ + 2 e⁻ → Cu : du cuivre se dépose sur la lame, vrai."], sEn: ["Cu²⁺ + 2 e⁻ → Cu: copper is deposited on the plate, true."] }),
        mcq({ d: 1, points: 2, fr: "4° L'équation de fonctionnement de la pile est :", en: "4° The cell reaction is:", c: ["Zn + Cu²⁺ → Zn²⁺ + Cu", "Cu + Zn²⁺ → Cu²⁺ + Zn", "Zn + Cu → Zn²⁺ + Cu²⁺", "Zn²⁺ + Cu²⁺ → Zn + Cu"], ok: 0,
          sFr: ["Somme des deux demi-équations, électrons simplifiés."], sEn: ["Sum of the two half-equations, electrons cancelled."] }),
      ], FIG_DANIELL),
      B("FS.CHI.PILES", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "La pile Daniell débite un courant constant I = 0,2 A pendant 2 h. On donne F = 96 500 C/mol et M(Zn) = 65,4 g/mol.", "The Daniell cell delivers a constant current I = 0.2 A for 2 h. Given F = 96,500 C/mol and M(Zn) = 65.4 g/mol.", [
        num({ d: 1, points: 3, fr: "1° Calcule la quantité d'électricité débitée, en C.", en: "1° Calculate the quantity of electricity delivered, in C.", ans: 1440,
          sFr: ["Q = I × t avec t = 7 200 s.", "Q = 0,2 × 7 200 = 1 440 C."], sEn: ["Q = I × t with t = 7,200 s.", "Q = 0.2 × 7,200 = 1,440 C."] }),
        num({ d: 2, points: 5, fr: "2° Avec Q = 1 440 C, calcule la masse de zinc consommée, en g, arrondie au centième.", en: "2° With Q = 1,440 C, calculate the mass of zinc used up, in g, to two decimal places.", ans: 0.49, tol: 0.01,
          sFr: ["n(e⁻) = Q / F = 1 440 / 96 500 ≈ 0,014 9 mol ; n(Zn) = n(e⁻) / 2 ≈ 0,007 46 mol.", "m = 0,007 46 × 65,4 ≈ 0,49 g."], sEn: ["n(e⁻) = Q / F = 1,440 / 96,500 ≈ 0.014 9 mol; n(Zn) = n(e⁻) / 2 ≈ 0.007 46 mol.", "m = 0.007 46 × 65.4 ≈ 0.49 g."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.PILES", "Situation 1 – Une pile zinc-argent (8 points)", "Situation 1 – A zinc-silver cell (8 marks)",
        "Pour sa montre, un horloger utilise une pile zinc-argent. On donne E°(Ag⁺/Ag) = 0,80 V et E°(Zn²⁺/Zn) = −0,76 V.", "A watchmaker uses a zinc-silver cell for a watch. Given E°(Ag⁺/Ag) = 0.80 V and E°(Zn²⁺/Zn) = −0.76 V.", [
        num({ d: 2, points: 8, fr: "Calcule la f.é.m. standard de cette pile, en V.", en: "Calculate the standard emf of this cell, in V.", ans: 1.56,
          sFr: ["Pôle + : argent (E° le plus grand) ; pôle − : zinc.", "E = 0,80 − (−0,76) = 1,56 V."], sEn: ["+ terminal: silver (higher E°); − terminal: zinc.", "E = 0.80 − (−0.76) = 1.56 V."] }),
      ]),
      B("FS.CHI.PILES", "Situation 2 – Les piles usagées (8 points)", "Situation 2 – Used batteries (8 marks)",
        "Dans un quartier de Douala, les piles usagées des radios et des lampes torches sont jetées dans les caniveaux.", "In a Douala neighbourhood, used batteries from radios and torches are thrown into the gutters.", [
        essay({ d: 2, fr: "Explique le danger de cette pratique et propose une solution.", en: "Explain the danger of this practice and suggest a solution.", rubric: grid(3, 3, 2),
          sFr: ["Les piles contiennent des métaux (zinc, manganèse, parfois mercure ou cadmium) et des électrolytes qui, libérés par la corrosion, polluent l'eau et les sols.", "Il faut les collecter séparément dans des points de dépôt et les recycler, et préférer les piles rechargeables."],
          sEn: ["Batteries contain metals (zinc, manganese, sometimes mercury or cadmium) and electrolytes that, released by corrosion, pollute water and soil.", "They should be collected separately at drop-off points and recycled, and rechargeable batteries preferred."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "CHI", 5, 120, [
    partA(24, [
      B("FS.CHI.ALCOOLS", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Les aldéhydes et les cétones possèdent le groupe :", en: "1° Aldehydes and ketones have the group:", c: [t("carbonyle C=O", "carbonyl C=O"), t("hydroxyle –OH", "hydroxyl –OH"), t("carboxyle –COOH", "carboxyl –COOH"), t("amine –NH₂", "amine –NH₂")], ok: 0,
          sFr: ["Composés carbonylés : groupe C=O."], sEn: ["Carbonyl compounds: C=O group."] }),
        tf({ d: 1, points: 2, fr: "2° La 2,4-DNPH donne un précipité jaune avec les aldéhydes et avec les cétones.", en: "2° 2,4-DNPH gives a yellow precipitate with both aldehydes and ketones.", ok: true,
          sFr: ["C'est le test du groupe carbonyle : vrai."], sEn: ["It is the test for the carbonyl group: true."] }),
        mcq({ d: 1, points: 2, fr: "3° La liqueur de Fehling chauffée donne un précipité rouge brique avec :", en: "3° Hot Fehling's solution gives a brick-red precipitate with:", c: [t("les aldéhydes seulement", "aldehydes only"), t("les cétones seulement", "ketones only"), t("les aldéhydes et les cétones", "both aldehydes and ketones"), t("les alcanes", "alkanes")], ok: 0,
          sFr: ["Les aldéhydes, réducteurs, réduisent Cu²⁺ en Cu₂O rouge brique ; les cétones non."], sEn: ["Aldehydes, being reducing, reduce Cu²⁺ to brick-red Cu₂O; ketones do not."] }),
        mcq({ d: 1, points: 2, fr: "4° Le nom de CH₃–CO–CH₃ est :", en: "4° The name of CH₃–CO–CH₃ is:", c: [t("propanone", "propanone"), t("propanal", "propanal"), t("propan-2-ol", "propan-2-ol"), t("éthanal", "ethanal")], ok: 0,
          sFr: ["Cétone à 3 carbones : propanone (acétone)."], sEn: ["3-carbon ketone: propanone (acetone)."] }),
      ]),
      B("FS.CHI.ALCOOLS", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Deux composés X et Y, de même formule brute C₃H₆O, sont testés comme le montre la figure ci-dessous.", "Two compounds X and Y, both with formula C₃H₆O, are tested as shown in the figure below.", [
        mcq({ d: 1, points: 2, fr: "1° Le composé X est :", en: "1° Compound X is:", c: [t("un aldéhyde", "an aldehyde"), t("une cétone", "a ketone"), t("un alcool", "an alcohol"), t("un alcane", "an alkane")], ok: 0,
          sFr: ["DNPH positive : groupe carbonyle ; Fehling positive : aldéhyde."], sEn: ["Positive DNPH: carbonyl group; positive Fehling: aldehyde."] }),
        mcq({ d: 1, points: 2, fr: "2° Le composé Y est :", en: "2° Compound Y is:", c: [t("une cétone", "a ketone"), t("un aldéhyde", "an aldehyde"), t("un acide", "an acid"), t("un ester", "an ester")], ok: 0,
          sFr: ["DNPH positive mais Fehling négative : cétone."], sEn: ["Positive DNPH but negative Fehling: ketone."] }),
        mcq({ d: 1, points: 2, fr: "3° Le nom de X est :", en: "3° The name of X is:", c: [t("propanal", "propanal"), t("propanone", "propanone"), t("éthanal", "ethanal"), t("propan-1-ol", "propan-1-ol")], ok: 0,
          sFr: ["Aldéhyde en C₃ : CH₃–CH₂–CHO, le propanal."], sEn: ["C₃ aldehyde: CH₃–CH₂–CHO, propanal."] }),
        mcq({ d: 1, points: 2, fr: "4° La formule semi-développée de Y est :", en: "4° The condensed structural formula of Y is:", c: ["CH₃–CO–CH₃", "CH₃–CH₂–CHO", "CH₃–CH₂–CH₂OH", "CH₂=CH–CH₂OH"], ok: 0,
          sFr: ["La seule cétone en C₃ est la propanone CH₃–CO–CH₃."], sEn: ["The only C₃ ketone is propanone CH₃–CO–CH₃."] }),
      ], FIG_CARBONYLE),
      B("FS.CHI.ALCOOLS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)", "On donne M(C) = 12, M(H) = 1, M(O) = 16 g/mol.", "Given M(C) = 12, M(H) = 1, M(O) = 16 g/mol.", [
        mcq({ d: 2, points: 4, fr: "1° L'oxydation ménagée du propan-2-ol par le dichromate de potassium acidifié donne :", en: "1° Mild oxidation of propan-2-ol by acidified potassium dichromate gives:", c: [t("la propanone", "propanone"), t("le propanal", "propanal"), t("l'acide propanoïque", "propanoic acid"), t("le propène", "propene")], ok: 0,
          sFr: ["Alcool secondaire → cétone : le propan-2-ol donne la propanone."], sEn: ["Secondary alcohol → ketone: propan-2-ol gives propanone."] }),
        num({ d: 2, points: 4, fr: "2° On oxyde complètement 4,4 g d'éthanal CH₃CHO en acide éthanoïque CH₃COOH. Calcule la masse d'acide obtenue, en g.", en: "2° 4.4 g of ethanal CH₃CHO are fully oxidised to ethanoic acid CH₃COOH. Calculate the mass of acid obtained, in g.", ans: 6,
          sFr: ["n(éthanal) = 4,4 / 44 = 0,1 mol = n(acide).", "m = 0,1 × 60 = 6,0 g."], sEn: ["n(ethanal) = 4.4 / 44 = 0.1 mol = n(acid).", "m = 0.1 × 60 = 6.0 g."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.ALCOOLS", "Situation 1 – Le dissolvant de la coiffeuse (8 points)", "Situation 1 – The hairdresser's nail-polish remover (8 marks)",
        "Une coiffeuse de Bafoussam utilise un dissolvant à base d'acétone dans un petit salon mal aéré ; elle a souvent mal à la tête.", "A hairdresser in Bafoussam uses an acetone-based nail-polish remover in a small, poorly ventilated salon; she often has headaches.", [
        essay({ d: 2, fr: "Donne le nom systématique et la famille de l'acétone, puis explique ses dangers et les précautions à prendre.", en: "Give the systematic name and family of acetone, then explain its dangers and the precautions to take.", rubric: grid(3, 3, 2),
          sFr: ["L'acétone est la propanone, CH₃–CO–CH₃, une cétone ; c'est un solvant très volatil.", "Ses vapeurs irritent et provoquent maux de tête et vertiges ; elle est très inflammable : aérer, fermer les flacons, éloigner des flammes."],
          sEn: ["Acetone is propanone, CH₃–CO–CH₃, a ketone; it is a very volatile solvent.", "Its vapours irritate and cause headaches and dizziness; it is highly flammable: ventilate, close bottles, keep away from flames."] }),
      ]),
      B("FS.CHI.ALCOOLS", "Situation 2 – Le formol du laboratoire (8 points)", "Situation 2 – The laboratory formalin (8 marks)",
        "Le laborantin du lycée prépare 500 mL d'une solution de méthanal HCHO à 0,4 mol/L pour conserver des échantillons. On donne M(HCHO) = 30 g/mol.", "The school lab technician prepares 500 mL of a 0.4 mol/L methanal HCHO solution to preserve specimens. Given M(HCHO) = 30 g/mol.", [
        num({ d: 1, points: 8, fr: "Calcule la masse de méthanal dissoute, en g.", en: "Calculate the mass of methanal dissolved, in g.", ans: 6,
          sFr: ["n = C × V = 0,4 × 0,5 = 0,2 mol.", "m = 0,2 × 30 = 6 g."], sEn: ["n = C × V = 0.4 × 0.5 = 0.2 mol.", "m = 0.2 × 30 = 6 g."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "CHI", 6, 120, [
    partA(24, [
      B("PF.CHI.AROMATIQUES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La formule brute du benzène est :", en: "1° The molecular formula of benzene is:", c: ["C₆H₆", "C₆H₁₂", "C₆H₁₄", "C₇H₈"], ok: 0,
          sFr: ["Cycle de 6 carbones portant chacun un hydrogène : C₆H₆."], sEn: ["Ring of 6 carbons each carrying one hydrogen: C₆H₆."] }),
        tf({ d: 1, points: 2, fr: "2° La rouille du fer ne se forme qu'en présence d'eau et de dioxygène.", en: "2° Iron rust forms only in the presence of water and oxygen.", ok: true,
          sFr: ["Il faut à la fois de l'eau et du dioxygène : vrai."], sEn: ["Both water and oxygen are needed: true."] }),
        mcq({ d: 1, points: 2, fr: "3° La galvanisation protège le fer en le recouvrant de :", en: "3° Galvanising protects iron by coating it with:", c: [t("zinc", "zinc"), t("cuivre", "copper"), t("peinture", "paint"), t("plomb", "lead")], ok: 0,
          sFr: ["Le zinc, plus réducteur, s'oxyde à la place du fer (anode sacrificielle)."], sEn: ["Zinc, a stronger reductant, is oxidised instead of iron (sacrificial anode)."] }),
        mcq({ d: 1, points: 2, fr: "4° À l'équivalence d'un dosage :", en: "4° At the equivalence point of a titration:", c: [t("les réactifs ont été mélangés dans les proportions stœchiométriques", "the reactants have been mixed in stoichiometric proportions"), t("le pH vaut toujours 7", "the pH is always 7"), t("la burette est vide", "the burette is empty"), t("le réactif titré est en excès", "the titrated reactant is in excess")], ok: 0,
          sFr: ["Définition de l'équivalence : changement de réactif limitant."], sEn: ["Definition of equivalence: the limiting reactant switches."] }),
      ]),
      B("FS.CHI.DOSAGE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Avec le montage de la figure ci-dessous, on dose 20 mL d'une solution d'ions Fe²⁺ par une solution acidifiée de permanganate de potassium à 0,02 mol/L : MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. L'équivalence est obtenue pour 12 mL versés.",
        "With the set-up in the figure below, 20 mL of an Fe²⁺ solution are titrated with 0.02 mol/L acidified potassium permanganate: MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. Equivalence is reached after 12 mL.", [
        num({ d: 1, points: 2, fr: "1° Calcule la quantité d'ions MnO₄⁻ versée à l'équivalence, en 10⁻⁴ mol.", en: "1° Calculate the amount of MnO₄⁻ ions added at equivalence, in 10⁻⁴ mol.", ans: 2.4,
          sFr: ["n = C × V = 0,02 × 0,012.", "n = 2,4 × 10⁻⁴ mol."], sEn: ["n = C × V = 0.02 × 0.012.", "n = 2.4 × 10⁻⁴ mol."] }),
        num({ d: 2, points: 3, fr: "2° Calcule la concentration de la solution d'ions Fe²⁺, en mol/L.", en: "2° Calculate the concentration of the Fe²⁺ solution, in mol/L.", ans: 0.06,
          sFr: ["n(Fe²⁺) = 5 × 2,4 × 10⁻⁴ = 1,2 × 10⁻³ mol.", "C = 1,2 × 10⁻³ / 0,020 = 0,06 mol/L."], sEn: ["n(Fe²⁺) = 5 × 2.4 × 10⁻⁴ = 1.2 × 10⁻³ mol.", "C = 1.2 × 10⁻³ / 0.020 = 0.06 mol/L."] }),
        mcq({ d: 1, points: 3, fr: "3° On repère l'équivalence par :", en: "3° Equivalence is detected by:", c: [t("la persistance de la teinte violette des ions MnO₄⁻", "the violet colour of MnO₄⁻ ions persisting"), t("un dégagement gazeux", "gas being given off"), t("la formation d'un précipité blanc", "a white precipitate forming"), t("un brusque refroidissement", "a sudden cooling")], ok: 0,
          sFr: ["Avant l'équivalence, MnO₄⁻ est consommé et se décolore ; après, il est en excès et la solution reste violette."], sEn: ["Before equivalence, MnO₄⁻ is used up and decolourised; after it, it is in excess and the solution stays violet."] }),
      ], FIG_DOSAGE),
      B("FS.CHI.PILES", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On électrolyse une solution de sulfate de cuivre(II) ; un courant de 2 A circule pendant 965 s. On donne F = 96 500 C/mol et M(Cu) = 63,5 g/mol.", "A copper(II) sulphate solution is electrolysed; a 2 A current flows for 965 s. Given F = 96,500 C/mol and M(Cu) = 63.5 g/mol.", [
        num({ d: 1, points: 4, fr: "1° Calcule la quantité d'électricité qui a traversé l'électrolyseur, en C.", en: "1° Calculate the quantity of electricity that passed through the cell, in C.", ans: 1930,
          sFr: ["Q = I × t.", "Q = 2 × 965 = 1 930 C."], sEn: ["Q = I × t.", "Q = 2 × 965 = 1,930 C."] }),
        num({ d: 2, points: 4, fr: "2° Avec Q = 1 930 C, calcule la masse de cuivre déposée à la cathode, en g, arrondie au millième.", en: "2° With Q = 1,930 C, calculate the mass of copper deposited on the cathode, in g, to three decimal places.", ans: 0.635, tol: 0.002,
          sFr: ["n(e⁻) = 1 930 / 96 500 = 0,02 mol ; Cu²⁺ + 2 e⁻ → Cu donne n(Cu) = 0,01 mol.", "m = 0,01 × 63,5 = 0,635 g."], sEn: ["n(e⁻) = 1,930 / 96,500 = 0.02 mol; Cu²⁺ + 2 e⁻ → Cu gives n(Cu) = 0.01 mol.", "m = 0.01 × 63.5 = 0.635 g."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.METAUX", "Situation 1 – Les toits de Douala (8 points)", "Situation 1 – The Douala roofs (8 marks)",
        "À Douala, ville humide au bord de la mer, les tôles des toits rouillent beaucoup plus vite qu'à Maroua, ville sèche.", "In Douala, a humid seaside city, roof sheets rust much faster than in Maroua, a dry city.", [
        essay({ d: 2, fr: "Explique cette différence et propose deux moyens de protéger les tôles.", en: "Explain this difference and suggest two ways of protecting the sheets.", rubric: grid(3, 3, 2),
          sFr: ["La corrosion du fer est une oxydation qui exige eau et dioxygène ; l'humidité et le sel marin (ions qui rendent l'eau conductrice) l'accélèrent à Douala.", "Protections : tôles galvanisées (couche de zinc), peinture ou revêtement, ou tôles en aluminium ou en matériaux non métalliques."],
          sEn: ["Iron corrosion is an oxidation that needs water and oxygen; humidity and sea salt (ions that make water conductive) speed it up in Douala.", "Protection: galvanised sheets (zinc layer), paint or coating, or aluminium or non-metal sheets."] }),
      ]),
      B("FS.CHI.PILES", "Situation 2 – L'argenture d'un bijou (8 points)", "Situation 2 – Silver-plating a piece of jewellery (8 marks)",
        "Un bijoutier de Garoua veut déposer 1,08 g d'argent sur une bague par électrolyse d'une solution d'ions Ag⁺, avec un courant de 0,5 A. On donne M(Ag) = 108 g/mol et F = 96 500 C/mol.", "A jeweller in Garoua wants to deposit 1.08 g of silver on a ring by electrolysis of an Ag⁺ solution, with a 0.5 A current. Given M(Ag) = 108 g/mol and F = 96,500 C/mol.", [
        num({ d: 2, points: 8, fr: "Calcule la durée de l'électrolyse, en s.", en: "Calculate the duration of the electrolysis, in s.", ans: 1930,
          sFr: ["n(Ag) = 1,08 / 108 = 0,01 mol ; Ag⁺ + e⁻ → Ag donne Q = 0,01 × 96 500 = 965 C.", "t = Q / I = 965 / 0,5 = 1 930 s."], sEn: ["n(Ag) = 1.08 / 108 = 0.01 mol; Ag⁺ + e⁻ → Ag gives Q = 0.01 × 96,500 = 965 C.", "t = Q / I = 965 / 0.5 = 1,930 s."] }),
      ]),
    ]),
  ]),
];

// ─── 1ère : SVTEEHB (A 10 + B 10, 1 h 30) ───────────────────────────────────────────────────────────────────────
const SVT_1ERE: PaperSeed[] = [
  seq("CL_1ERE", "SVT", 1, 90, [
    partA(10, [
      B("FS.SVT.DIGESTION", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'amylase salivaire transforme :", en: "1° Salivary amylase changes:", c: [t("l'amidon en maltose", "starch into maltose"), t("les protéines en acides aminés", "proteins into amino acids"), t("les lipides en acides gras", "fats into fatty acids"), t("le glucose en amidon", "glucose into starch")], ok: 0,
          sFr: ["L'amylase hydrolyse l'amidon en maltose."], sEn: ["Amylase hydrolyses starch into maltose."] }),
        mcq({ d: 1, points: 1, fr: "2° Dans l'estomac, la pepsine agit sur :", en: "2° In the stomach, pepsin acts on:", c: [t("les protéines", "proteins"), t("l'amidon", "starch"), t("les lipides", "fats"), t("les vitamines", "vitamins")], ok: 0,
          sFr: ["La pepsine, active en milieu acide, coupe les protéines en polypeptides."], sEn: ["Pepsin, active in acid, cuts proteins into polypeptides."] }),
        mcq({ d: 1, points: 1, fr: "3° L'absorption des nutriments se fait surtout :", en: "3° Nutrients are absorbed mainly:", c: [t("au niveau des villosités de l'intestin grêle", "through the villi of the small intestine"), t("dans l'estomac", "in the stomach"), t("dans l'œsophage", "in the oesophagus"), t("dans la bouche", "in the mouth")], ok: 0,
          sFr: ["Les villosités offrent une immense surface d'échange richement vascularisée."], sEn: ["The villi offer a huge exchange surface rich in blood vessels."] }),
        tf({ d: 1, points: 1, fr: "4° La bile émulsionne les graisses mais ne contient pas d'enzyme digestive.", en: "4° Bile emulsifies fats but contains no digestive enzyme.", ok: true,
          sFr: ["Les sels biliaires fragmentent les graisses en gouttelettes ; la digestion est faite par la lipase : vrai."], sEn: ["Bile salts break fats into droplets; digestion is done by lipase: true."] }),
      ]),
      B("FS.SVT.DIGESTION", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "On mesure l'activité de l'amylase salivaire à différentes températures. Les résultats sont présentés sur le graphique ci-dessous.", "The activity of salivary amylase is measured at different temperatures. The results are shown on the graph below.", [
        num({ d: 1, points: 1.5, fr: "1° Quelle est la température optimale de l'enzyme, en °C ?", en: "1° What is the optimum temperature of the enzyme, in °C?", ans: 37,
          sFr: ["L'activité est maximale (100 %) à 37 °C, température du corps."], sEn: ["Activity is highest (100%) at 37 °C, body temperature."] }),
        num({ d: 1, points: 1.5, fr: "2° Quelle est l'activité de l'enzyme à 20 °C, en % ?", en: "2° What is the enzyme's activity at 20 °C, in %?", ans: 40,
          sFr: ["Lecture sur la courbe : 40 %."], sEn: ["Reading on the curve: 40%."] }),
        mcq({ d: 2, points: 1.5, fr: "3° À 0 °C, l'activité est nulle. Si on ramène ensuite le tube à 37 °C :", en: "3° At 0 °C, activity is zero. If the tube is then brought back to 37 °C:", c: [t("l'enzyme redevient active", "the enzyme becomes active again"), t("l'enzyme reste définitivement inactive", "the enzyme stays inactive for good"), t("l'enzyme est détruite", "the enzyme is destroyed"), t("l'amidon devient du glucose sans enzyme", "starch turns into glucose without enzyme")], ok: 0,
          sFr: ["Le froid ralentit l'enzyme sans la détruire : l'inactivation est réversible."], sEn: ["Cold slows the enzyme without destroying it: inactivation is reversible."] }),
        mcq({ d: 2, points: 1.5, fr: "4° À 60 °C, l'activité est nulle car l'enzyme :", en: "4° At 60 °C, activity is zero because the enzyme:", c: [t("est dénaturée, de façon irréversible", "is denatured, irreversibly"), t("est seulement ralentie", "is only slowed down"), t("manque de substrat", "lacks substrate"), t("se multiplie", "multiplies")], ok: 0,
          sFr: ["La chaleur détruit la structure de la protéine enzymatique : dénaturation irréversible."], sEn: ["Heat destroys the structure of the enzyme protein: irreversible denaturation."] }),
      ], FIG_ENZYME),
    ]),
    partB(10, [
      B("FS.SVT.DIGESTION", "Situation – Le repas de manioc et de haricots (10 points)", "Situation – The cassava and beans meal (10 marks)",
        "Paul déjeune d'un plat de bâtons de manioc (riche en amidon) et de haricots (riches en protéines). Pressé, il avale sans mâcher.", "Paul has lunch of cassava sticks (rich in starch) and beans (rich in protein). In a hurry, he swallows without chewing.", [
        essay({ d: 2, fr: "Tâche 1 : décris le devenir de l'amidon et des protéines de ce repas jusqu'à leur absorption.", en: "Task 1: describe what happens to the starch and proteins of this meal up to their absorption.", rubric: grid(2, 2, 1),
          sFr: ["L'amidon est hydrolysé par les amylases (salive, suc pancréatique) en maltose puis en glucose ; les protéines par la pepsine puis les enzymes pancréatiques et intestinales en acides aminés.", "Le glucose et les acides aminés traversent la paroi des villosités de l'intestin grêle et passent dans le sang."],
          sEn: ["Starch is hydrolysed by amylases (saliva, pancreatic juice) to maltose then glucose; proteins by pepsin then pancreatic and intestinal enzymes into amino acids.", "Glucose and amino acids cross the wall of the small-intestine villi into the blood."] }),
        essay({ d: 1, fr: "Tâche 2 : explique à Paul pourquoi il doit bien mâcher.", en: "Task 2: explain to Paul why he should chew well.", rubric: grid(2, 2, 1),
          sFr: ["La mastication fragmente les aliments et augmente la surface d'action des enzymes ; elle les mélange à la salive qui commence la digestion de l'amidon.", "Des aliments mal mâchés sont digérés plus lentement et peuvent provoquer des troubles digestifs."],
          sEn: ["Chewing breaks food into pieces and increases the surface the enzymes act on; it mixes food with saliva, which starts starch digestion.", "Poorly chewed food is digested more slowly and may cause digestive problems."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "SVT", 2, 90, [
    partA(10, [
      B("FS.SVT.GLYCEMIE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° À jeun, la glycémie normale d'un adulte est voisine de :", en: "1° The normal fasting blood glucose of an adult is about:", c: ["1 g/L", "10 g/L", "0,1 g/L", "5 g/L"], ok: 0,
          sFr: ["Glycémie normale à jeun : environ 0,8 à 1,1 g/L."], sEn: ["Normal fasting blood glucose: about 0.8 to 1.1 g/L."] }),
        mcq({ d: 1, points: 1, fr: "2° L'hormone hypoglycémiante est :", en: "2° The hormone that lowers blood glucose is:", c: [t("l'insuline", "insulin"), t("le glucagon", "glucagon"), t("l'adrénaline", "adrenaline"), t("la testostérone", "testosterone")], ok: 0,
          sFr: ["L'insuline fait baisser la glycémie."], sEn: ["Insulin lowers blood glucose."] }),
        mcq({ d: 1, points: 1, fr: "3° L'insuline est sécrétée par :", en: "3° Insulin is secreted by:", c: [t("les cellules β des îlots de Langerhans du pancréas", "the β cells of the pancreatic islets of Langerhans"), t("le foie", "the liver"), t("les reins", "the kidneys"), t("l'estomac", "the stomach")], ok: 0,
          sFr: ["Pancréas endocrine : cellules β (insuline), cellules α (glucagon)."], sEn: ["Endocrine pancreas: β cells (insulin), α cells (glucagon)."] }),
        tf({ d: 1, points: 1, fr: "4° Le glucagon fait augmenter la glycémie.", en: "4° Glucagon raises blood glucose.", ok: true,
          sFr: ["Il stimule la libération du glucose stocké par le foie : vrai."], sEn: ["It makes the liver release stored glucose: true."] }),
      ]),
      B("FS.SVT.GLYCEMIE", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "Deux sujets à jeun, A et B, consomment la même boisson sucrée. On mesure ensuite leur glycémie (graphique ci-dessous).", "Two fasting subjects, A and B, drink the same sugary drink. Their blood glucose is then measured (graph below).", [
        num({ d: 1, points: 1.5, fr: "1° Quelle est la glycémie maximale du sujet A, en g/L ?", en: "1° What is subject A's maximum blood glucose, in g/L?", ans: 1.6,
          sFr: ["Lecture : 1,6 g/L à 1 h."], sEn: ["Reading: 1.6 g/L at 1 h."] }),
        num({ d: 1, points: 1.5, fr: "2° Au bout de combien d'heures la glycémie du sujet A revient-elle à environ 1 g/L ?", en: "2° After how many hours does subject A's blood glucose return to about 1 g/L?", ans: 2,
          sFr: ["Lecture : 1,0 g/L à 2 h."], sEn: ["Reading: 1.0 g/L at 2 h."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Le sujet B est probablement :", en: "3° Subject B is probably:", c: [t("diabétique", "diabetic"), t("en parfaite santé", "perfectly healthy"), t("en hypoglycémie", "hypoglycaemic"), t("un sportif après l'effort", "an athlete after exercise")], ok: 0,
          sFr: ["Glycémie à jeun élevée (1,3 g/L), pic à 2,5 g/L et retour très lent : régulation défaillante, signe de diabète."], sEn: ["High fasting glucose (1.3 g/L), peak at 2.5 g/L and very slow return: faulty regulation, a sign of diabetes."] }),
        tf({ d: 1, points: 1.5, fr: "4° Chez le sujet B, la glycémie revient à sa valeur de départ en 4 heures.", en: "4° In subject B, blood glucose returns to its starting value within 4 hours.", ok: false,
          sFr: ["À 4 h, elle vaut encore 1,9 g/L, au-dessus de 1,3 g/L : faux."], sEn: ["At 4 h it is still 1.9 g/L, above 1.3 g/L: false."] }),
      ], FIG_GLYCEMIE),
    ]),
    partB(10, [
      B("FS.SVT.GLYCEMIE", "Situation – Le diabète de Papa Ngono (10 points)", "Situation – Papa Ngono's diabetes (10 marks)",
        "Papa Ngono, 58 ans, a souvent soif, urine beaucoup et maigrit. Au centre de santé, sa glycémie à jeun est de 1,8 g/L. Il boit beaucoup de boissons sucrées et marche peu.",
        "Papa Ngono, 58, is often thirsty, passes a lot of urine and is losing weight. At the health centre, his fasting blood glucose is 1.8 g/L. He drinks many sugary drinks and walks little.", [
        essay({ d: 2, fr: "Tâche 1 : explique son état à partir de tes connaissances sur la régulation de la glycémie.", en: "Task 1: explain his condition using what you know about blood-glucose regulation.", rubric: grid(2, 2, 1),
          sFr: ["Une glycémie à jeun de 1,8 g/L dépasse la normale : la régulation par l'insuline est défaillante (sécrétion insuffisante ou cellules peu sensibles) : c'est le diabète.", "L'excès de glucose passe dans l'urine et entraîne une perte d'eau (soif, urines abondantes) ; les cellules utilisent mal le glucose, d'où l'amaigrissement."],
          sEn: ["A fasting glucose of 1.8 g/L is above normal: regulation by insulin fails (too little secretion or insensitive cells): this is diabetes.", "Excess glucose passes into the urine and takes water with it (thirst, much urine); cells use glucose poorly, hence weight loss."] }),
        essay({ d: 2, fr: "Tâche 2 : propose-lui quatre conseils d'hygiène de vie.", en: "Task 2: suggest four lifestyle tips for him.", rubric: grid(2, 2, 1),
          sFr: ["Supprimer les boissons sucrées, manger des repas équilibrés riches en légumes, à heures régulières.", "Marcher ou faire une activité physique chaque jour, suivre le traitement et contrôler régulièrement sa glycémie."],
          sEn: ["Cut out sugary drinks, eat balanced meals rich in vegetables at regular times.", "Walk or exercise every day, follow the treatment and check blood glucose regularly."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "SVT", 3, 90, [
    partA(10, [
      B("SVT.NERF", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Le message nerveux est de nature :", en: "1° The nerve message is:", c: [t("électrique le long des fibres", "electrical along the fibres"), t("uniquement chimique dans le sang", "only chemical in the blood"), t("mécanique", "mechanical"), t("lumineuse", "light-based")], ok: 0,
          sFr: ["Il se propage sous forme de potentiels d'action le long des fibres nerveuses."], sEn: ["It travels as action potentials along nerve fibres."] }),
        mcq({ d: 1, points: 1, fr: "2° La zone de jonction entre deux neurones s'appelle :", en: "2° The junction between two neurons is called:", c: [t("la synapse", "the synapse"), t("le nœud de Ranvier", "the node of Ranvier"), t("le noyau", "the nucleus"), t("la gaine de myéline", "the myelin sheath")], ok: 0,
          sFr: ["À la synapse, le message est transmis par un neurotransmetteur."], sEn: ["At the synapse, the message is passed on by a neurotransmitter."] }),
        mcq({ d: 1, points: 1, fr: "3° Un récepteur sensoriel :", en: "3° A sensory receptor:", c: [t("transforme un stimulus en message nerveux", "turns a stimulus into a nerve message"), t("commande les muscles", "controls the muscles"), t("fabrique des hormones", "makes hormones"), t("stocke les souvenirs", "stores memories")], ok: 0,
          sFr: ["Exemple : la rétine transforme la lumière en messages nerveux."], sEn: ["Example: the retina turns light into nerve messages."] }),
        tf({ d: 2, points: 1, fr: "4° Les neurones du cerveau adulte se divisent facilement pour remplacer ceux qui meurent.", en: "4° Neurons in the adult brain readily divide to replace those that die.", ok: false,
          sFr: ["Faux : les neurones ne se divisent pratiquement plus ; d'où la gravité des lésions cérébrales."], sEn: ["False: neurons almost never divide; hence the seriousness of brain damage."] }),
      ]),
      B("SVT.NERF", "Exercice 2 – Exploitation d'un schéma (6 points)", "Exercise 2 – Using a diagram (6 marks)",
        "Le schéma ci-dessous représente une cellule nerveuse.", "The diagram below shows a nerve cell.", [
        mcq({ d: 1, points: 1.5, fr: "1° L'élément 2 est :", en: "1° Element 2 is:", c: [t("le corps cellulaire", "the cell body"), t("une dendrite", "a dendrite"), t("l'axone", "the axon"), t("une synapse", "a synapse")], ok: 0,
          sFr: ["Partie renflée contenant le noyau : le corps cellulaire."], sEn: ["Swollen part containing the nucleus: the cell body."] }),
        mcq({ d: 1, points: 1.5, fr: "2° Les éléments 4 sont :", en: "2° Elements 4 are:", c: [t("des manchons de myéline", "myelin sheaths"), t("des dendrites", "dendrites"), t("des synapses", "synapses"), t("des vaisseaux sanguins", "blood vessels")], ok: 0,
          sFr: ["Manchons isolants autour de l'axone, séparés par les nœuds de Ranvier."], sEn: ["Insulating sleeves around the axon, separated by the nodes of Ranvier."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Le message nerveux parcourt ce neurone dans l'ordre :", en: "3° The nerve message travels through this neuron in the order:", c: ["1 → 2 → 3 → 5", "5 → 3 → 2 → 1", "2 → 1 → 5 → 3", "3 → 1 → 2 → 5"], ok: 0,
          sFr: ["Dendrites (1) → corps cellulaire (2) → axone (3) → arborisation terminale (5)."], sEn: ["Dendrites (1) → cell body (2) → axon (3) → terminal branches (5)."] }),
        tf({ d: 1, points: 1.5, fr: "4° La présence des éléments 4 accélère la propagation du message.", en: "4° The presence of elements 4 speeds up the message.", ok: true,
          sFr: ["Sur une fibre myélinisée, la conduction saute de nœud en nœud (saltatoire) : vrai."], sEn: ["On a myelinated fibre, conduction jumps from node to node (saltatory): true."] }),
      ], FIG_NEURONE),
    ]),
    partB(10, [
      B("SVT.NERF", "Situation – Les drogues au lycée (10 points)", "Situation – Drugs at school (10 marks)",
        "Des élèves d'un lycée de Yaoundé consomment du « tramadol » et du cannabis pour, disent-ils, « être en forme » pendant les examens. Plusieurs ont de mauvaises notes et des troubles du comportement.",
        "Pupils at a Yaoundé high school take 'tramadol' and cannabis to, they say, 'be on form' during exams. Several have poor marks and behaviour problems.", [
        essay({ d: 2, fr: "Tâche 1 : explique comment ces drogues perturbent le fonctionnement du système nerveux.", en: "Task 1: explain how these drugs disturb the working of the nervous system.", rubric: grid(2, 2, 1),
          sFr: ["Les drogues agissent au niveau des synapses : elles imitent, bloquent ou modifient l'action des neurotransmetteurs.", "La transmission des messages est faussée : troubles de l'attention, de la mémoire et de l'humeur, puis dépendance."],
          sEn: ["Drugs act at synapses: they mimic, block or alter the action of neurotransmitters.", "Message transmission is distorted: problems with attention, memory and mood, then addiction."] }),
        essay({ d: 2, fr: "Tâche 2 : rédige trois arguments pour convaincre un camarade d'arrêter.", en: "Task 2: write three arguments to convince a classmate to stop.", rubric: grid(2, 2, 1),
          sFr: ["Les drogues font baisser les résultats scolaires au lieu de les améliorer et créent une dépendance difficile à vaincre.", "Elles nuisent à la santé (cerveau, cœur), exposent à des sanctions et à des accidents ; on peut se faire aider par un adulte de confiance ou un centre de santé."],
          sEn: ["Drugs lower school results instead of improving them and create an addiction that is hard to beat.", "They harm health (brain, heart) and lead to sanctions and accidents; help is available from a trusted adult or a health centre."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "SVT", 4, 90, [
    partA(10, [
      B("SVT.IMMUNO", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Un antigène est :", en: "1° An antigen is:", c: [t("une substance reconnue comme étrangère, qui déclenche une réponse immunitaire", "a substance recognised as foreign that triggers an immune response"), t("un anticorps", "an antibody"), t("un globule blanc", "a white blood cell"), t("un médicament", "a medicine")], ok: 0,
          sFr: ["L'antigène est reconnu comme non-soi et déclenche la réponse."], sEn: ["The antigen is recognised as non-self and triggers the response."] }),
        mcq({ d: 1, points: 1, fr: "2° Les anticorps sont produits par :", en: "2° Antibodies are produced by:", c: [t("les plasmocytes issus des lymphocytes B", "plasma cells derived from B lymphocytes"), t("les globules rouges", "red blood cells"), t("les plaquettes", "platelets"), t("les neurones", "neurons")], ok: 0,
          sFr: ["Les lymphocytes B activés se transforment en plasmocytes sécréteurs d'anticorps."], sEn: ["Activated B lymphocytes become antibody-secreting plasma cells."] }),
        mcq({ d: 1, points: 1, fr: "3° La vaccination consiste à introduire dans l'organisme :", en: "3° Vaccination consists of introducing into the body:", c: [t("un antigène rendu inoffensif", "a harmless form of an antigen"), t("des anticorps tout faits", "ready-made antibodies"), t("des antibiotiques", "antibiotics"), t("du sang d'un donneur", "a donor's blood")], ok: 0,
          sFr: ["Le vaccin provoque une réponse et la formation de cellules mémoire, sans maladie."], sEn: ["The vaccine triggers a response and memory cells, without disease."] }),
        tf({ d: 1, points: 1, fr: "4° La sérothérapie apporte une protection immédiate mais de courte durée.", en: "4° Serum therapy gives immediate but short-lived protection.", ok: true,
          sFr: ["Elle injecte des anticorps déjà fabriqués, éliminés en quelques semaines : vrai."], sEn: ["It injects ready-made antibodies, removed within a few weeks: true."] }),
      ]),
      B("SVT.IMMUNO", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "On injecte un antigène à un lapin au jour 0, puis le même antigène au jour 30. Le graphique ci-dessous montre la concentration d'anticorps dans son sang.", "A rabbit is injected with an antigen on day 0, then with the same antigen on day 30. The graph below shows the antibody concentration in its blood.", [
        num({ d: 1, points: 1.5, fr: "1° Quelle est la concentration maximale d'anticorps après la première injection, en u.a. ?", en: "1° What is the maximum antibody concentration after the first injection, in a.u.?", ans: 3,
          sFr: ["Lecture : 3 u.a. vers le jour 15."], sEn: ["Reading: 3 a.u. around day 15."] }),
        num({ d: 1, points: 1.5, fr: "2° Quelle est la concentration maximale après la seconde injection, en u.a. ?", en: "2° What is the maximum concentration after the second injection, in a.u.?", ans: 25,
          sFr: ["Lecture : 25 u.a. au jour 45."], sEn: ["Reading: 25 a.u. on day 45."] }),
        mcq({ d: 2, points: 1.5, fr: "3° La réponse secondaire est plus rapide et plus forte grâce :", en: "3° The secondary response is faster and stronger thanks to:", c: [t("aux lymphocytes mémoire formés lors du premier contact", "memory lymphocytes formed during the first contact"), t("à la fatigue du lapin", "the rabbit's tiredness"), t("à une dose plus forte d'antibiotiques", "a bigger dose of antibiotics"), t("à la disparition de l'antigène", "the disappearance of the antigen")], ok: 0,
          sFr: ["Le premier contact laisse des cellules mémoire qui réagissent vite et fort au second contact."], sEn: ["The first contact leaves memory cells that react quickly and strongly at the second contact."] }),
        tf({ d: 1, points: 1.5, fr: "4° Ces résultats justifient les rappels de vaccin.", en: "4° These results justify vaccine booster doses.", ok: true,
          sFr: ["Le rappel déclenche une réponse secondaire puissante et durable : vrai."], sEn: ["A booster triggers a strong, lasting secondary response: true."] }),
      ], FIG_ANTICORPS),
    ]),
    partB(10, [
      B("SVT.IMMUNO", "Situation – La campagne contre la rougeole (10 points)", "Situation – The measles campaign (10 marks)",
        "Une épidémie de rougeole touche des enfants non vaccinés dans un district de santé de l'Est. Certains parents refusent le vaccin, pensant qu'il « rend malade ».",
        "A measles outbreak affects unvaccinated children in a health district in the East region. Some parents refuse the vaccine, thinking it 'makes children ill'.", [
        essay({ d: 2, fr: "Tâche 1 : explique aux parents comment le vaccin protège l'enfant.", en: "Task 1: explain to the parents how the vaccine protects the child.", rubric: grid(2, 2, 1),
          sFr: ["Le vaccin contient le virus atténué : l'organisme produit des anticorps et des lymphocytes mémoire sans faire la maladie grave.", "Au contact du vrai virus, les cellules mémoire déclenchent une réponse rapide et forte qui empêche la maladie."],
          sEn: ["The vaccine contains a weakened virus: the body makes antibodies and memory lymphocytes without getting the serious disease.", "On meeting the real virus, memory cells trigger a fast, strong response that prevents the disease."] }),
        essay({ d: 2, fr: "Tâche 2 : explique pourquoi il faut vacciner le plus grand nombre d'enfants.", en: "Task 2: explain why as many children as possible should be vaccinated.", rubric: grid(2, 2, 1),
          sFr: ["Plus il y a d'enfants vaccinés, moins le virus circule : les bébés trop jeunes et les enfants fragiles sont aussi protégés (immunité collective).", "Les légers effets du vaccin (fièvre passagère) sont sans commune mesure avec les complications de la rougeole."],
          sEn: ["The more children are vaccinated, the less the virus circulates: babies too young to be vaccinated and frail children are protected too (herd immunity).", "The vaccine's mild effects (brief fever) are nothing compared with measles complications."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "SVT", 5, 90, [
    partA(10, [
      B("GO.BIO.REPRO", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La pollinisation est :", en: "1° Pollination is:", c: [t("le transport du pollen des étamines vers le stigmate", "the transfer of pollen from stamens to stigma"), t("la fusion des gamètes", "the fusion of gametes"), t("la germination de la graine", "the germination of the seed"), t("la chute des pétales", "the fall of the petals")], ok: 0,
          sFr: ["Le pollen est transporté par le vent, les insectes ou d'autres animaux jusqu'au stigmate."], sEn: ["Pollen is carried by wind, insects or other animals to the stigma."] }),
        mcq({ d: 1, points: 1, fr: "2° L'organe mâle de la fleur est :", en: "2° The male organ of the flower is:", c: [t("l'étamine", "the stamen"), t("le pistil", "the pistil"), t("le pétale", "the petal"), t("le sépale", "the sepal")], ok: 0,
          sFr: ["L'étamine produit le pollen dans son anthère."], sEn: ["The stamen makes pollen in its anther."] }),
        mcq({ d: 1, points: 1, fr: "3° Après la fécondation, l'ovaire se transforme en :", en: "3° After fertilisation, the ovary becomes:", c: [t("fruit", "the fruit"), t("graine", "the seed"), t("fleur", "a flower"), t("racine", "a root")], ok: 0,
          sFr: ["L'ovaire devient le fruit ; les ovules deviennent les graines."], sEn: ["The ovary becomes the fruit; the ovules become the seeds."] }),
        tf({ d: 1, points: 1, fr: "4° Chaque ovule fécondé devient une graine.", en: "4° Each fertilised ovule becomes a seed.", ok: true,
          sFr: ["L'ovule fécondé contient l'embryon de la future plante : vrai."], sEn: ["The fertilised ovule contains the embryo of the future plant: true."] }),
      ]),
      B("GO.BIO.REPRO", "Exercice 2 – Exploitation d'un schéma (6 points)", "Exercise 2 – Using a diagram (6 marks)",
        "Le schéma ci-dessous représente la coupe longitudinale d'une fleur hermaphrodite.", "The diagram below shows a longitudinal section of a hermaphrodite flower.", [
        mcq({ d: 1, points: 1.5, fr: "1° L'élément 1 est :", en: "1° Element 1 is:", c: [t("le stigmate", "the stigma"), t("l'anthère", "the anther"), t("l'ovaire", "the ovary"), t("le sépale", "the sepal")], ok: 0,
          sFr: ["Sommet du pistil qui reçoit le pollen : le stigmate."], sEn: ["Top of the pistil that receives pollen: the stigma."] }),
        mcq({ d: 1, points: 1.5, fr: "2° L'élément 2 contient :", en: "2° Element 2 contains:", c: [t("les grains de pollen", "the pollen grains"), t("les ovules", "the ovules"), t("le nectar", "nectar"), t("les graines", "the seeds")], ok: 0,
          sFr: ["L'anthère, au bout du filet de l'étamine, produit le pollen."], sEn: ["The anther, at the end of the stamen's filament, makes pollen."] }),
        mcq({ d: 1, points: 1.5, fr: "3° L'élément 4 est :", en: "3° Element 4 is:", c: [t("l'ovaire", "the ovary"), t("le stigmate", "the stigma"), t("le réceptacle", "the receptacle"), t("le pétale", "the petal")], ok: 0,
          sFr: ["Base renflée du pistil contenant les ovules : l'ovaire."], sEn: ["Swollen base of the pistil containing ovules: the ovary."] }),
        tf({ d: 2, points: 1.5, fr: "4° Retirer les éléments 2 avant leur maturité empêche l'autopollinisation de cette fleur.", en: "4° Removing elements 2 before they mature prevents self-pollination of this flower.", ok: true,
          sFr: ["Sans anthères, la fleur ne peut recevoir que du pollen d'une autre fleur : vrai (castration utilisée en sélection)."], sEn: ["Without anthers, the flower can only receive pollen from another flower: true (emasculation used in plant breeding)."] }),
      ], FIG_FLEUR),
    ]),
    partB(10, [
      B("GO.BIO.REPRO", "Situation – Les cabosses de cacao (10 points)", "Situation – Cocoa pods (10 marks)",
        "Dans une cacaoyère du Sud, un planteur a traité abondamment ses arbres avec un insecticide pendant la floraison. Il constate ensuite que très peu de fleurs donnent des cabosses.",
        "In a cocoa farm in the South region, a planter sprayed his trees heavily with insecticide during flowering. He then notices that very few flowers produce pods.", [
        essay({ d: 2, fr: "Tâche 1 : propose une explication à cette faible production.", en: "Task 1: suggest an explanation for this poor yield.", rubric: grid(2, 2, 1),
          sFr: ["Les fleurs du cacaoyer sont pollinisées par de petits insectes ; l'insecticide les a tués.", "Sans pollinisation, pas de fécondation : les ovaires ne deviennent pas des fruits (cabosses) et les fleurs tombent."],
          sEn: ["Cocoa flowers are pollinated by tiny insects; the insecticide killed them.", "Without pollination there is no fertilisation: the ovaries do not become fruits (pods) and the flowers drop."] }),
        essay({ d: 2, fr: "Tâche 2 : conseille-lui trois pratiques pour améliorer la fructification.", en: "Task 2: advise him on three practices to improve fruiting.", rubric: grid(2, 2, 1),
          sFr: ["Éviter de traiter pendant la floraison et choisir des produits moins nocifs pour les pollinisateurs.", "Maintenir de la litière et de l'ombrage favorables aux insectes pollinisateurs ; pratiquer au besoin une pollinisation manuelle."],
          sEn: ["Avoid spraying during flowering and choose products less harmful to pollinators.", "Keep leaf litter and shade that favour pollinating insects; hand-pollinate if needed."] }),
      ]),
    ]),
  ]),
  seq("CL_1ERE", "SVT", 6, 90, [
    partA(10, [
      B("FS.SVT.TECTONIQUE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La lithosphère est découpée en :", en: "1° The lithosphere is divided into:", c: [t("plaques rigides mobiles", "rigid moving plates"), t("couches liquides", "liquid layers"), t("un seul bloc immobile", "a single still block"), t("noyaux", "cores")], ok: 0,
          sFr: ["Une douzaine de grandes plaques se déplacent sur l'asthénosphère."], sEn: ["About a dozen large plates move over the asthenosphere."] }),
        mcq({ d: 1, points: 1, fr: "2° Une dorsale océanique est une zone :", en: "2° A mid-ocean ridge is a zone of:", c: [t("d'écartement des plaques", "plates moving apart"), t("de collision", "collision"), t("de subduction", "subduction"), t("sans activité", "no activity")], ok: 0,
          sFr: ["À la dorsale, du magma monte et forme du nouveau plancher océanique."], sEn: ["At the ridge, magma rises and forms new ocean floor."] }),
        mcq({ d: 1, points: 1, fr: "3° La subduction est :", en: "3° Subduction is:", c: [t("le plongement d'une plaque océanique sous une autre plaque", "an oceanic plate sinking beneath another plate"), t("la formation d'une dorsale", "the formation of a ridge"), t("l'érosion des montagnes", "the erosion of mountains"), t("le dépôt de sédiments", "the deposit of sediments")], ok: 0,
          sFr: ["La plaque océanique, plus dense, plonge dans le manteau."], sEn: ["The denser oceanic plate sinks into the mantle."] }),
        tf({ d: 1, points: 1, fr: "4° Le mont Cameroun est un volcan actif.", en: "4° Mount Cameroon is an active volcano.", ok: true,
          sFr: ["Il est entré en éruption à plusieurs reprises, la dernière fois en 2000 : vrai."], sEn: ["It has erupted several times, most recently in 2000: true."] }),
      ]),
      B("FS.SVT.TECTONIQUE", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "On a daté les basaltes du plancher océanique de part et d'autre d'une dorsale. Le graphique ci-dessous donne leur âge en fonction de la distance à l'axe.", "The ocean-floor basalts on one side of a ridge have been dated. The graph below gives their age against distance from the axis.", [
        num({ d: 1, points: 1.5, fr: "1° Quel est l'âge des basaltes situés à 200 km de l'axe, en millions d'années ?", en: "1° How old are the basalts 200 km from the axis, in millions of years?", ans: 8,
          sFr: ["Lecture : 8 Ma."], sEn: ["Reading: 8 Ma."] }),
        num({ d: 2, points: 1.5, fr: "2° Calcule la vitesse d'éloignement de ce côté de la dorsale, en km par million d'années.", en: "2° Calculate the spreading rate on this side of the ridge, in km per million years.", ans: 25,
          sFr: ["v = distance / âge = 200 / 8.", "v = 25 km/Ma."], sEn: ["v = distance / age = 200 / 8.", "v = 25 km/Ma."] }),
        num({ d: 2, points: 1.5, fr: "3° Avec v = 25 km/Ma, exprime cette vitesse en cm par an.", en: "3° With v = 25 km/Ma, express this rate in cm per year.", ans: 2.5,
          sFr: ["25 km = 2 500 000 cm, en 1 000 000 d'années.", "v = 2,5 cm/an."], sEn: ["25 km = 2,500,000 cm, in 1,000,000 years.", "v = 2.5 cm/year."] }),
        tf({ d: 1, points: 1.5, fr: "4° Les roches les plus jeunes se trouvent à l'axe de la dorsale.", en: "4° The youngest rocks are at the ridge axis.", ok: true,
          sFr: ["Âge nul à l'axe : la croûte s'y forme, puis s'en éloigne en vieillissant, vrai."], sEn: ["Zero age at the axis: crust forms there and moves away as it ages, true."] }),
      ], FIG_DORSALE),
    ]),
    partB(10, [
      B("FS.SVT.TECTONIQUE", "Situation – Vivre au pied du mont Cameroun (10 points)", "Situation – Living at the foot of Mount Cameroon (10 marks)",
        "À Buea, des habitants ressentent parfois de petits séismes et se souviennent des coulées de lave de 1999 et de 2000. Un élève se demande pourquoi cette région est active et comment se protéger.",
        "In Buea, residents sometimes feel small earthquakes and remember the lava flows of 1999 and 2000. A pupil wonders why this region is active and how to stay safe.", [
        essay({ d: 2, fr: "Tâche 1 : explique l'origine de l'activité volcanique et sismique de la région.", en: "Task 1: explain the origin of the region's volcanic and seismic activity.", rubric: grid(2, 2, 1),
          sFr: ["Le mont Cameroun appartient à la ligne du Cameroun, une zone de fractures où du magma remonte du manteau.", "La montée du magma et les mouvements le long des fractures provoquent éruptions et séismes."],
          sEn: ["Mount Cameroon belongs to the Cameroon Line, a zone of fractures where magma rises from the mantle.", "Rising magma and movements along the fractures cause eruptions and earthquakes."] }),
        essay({ d: 2, fr: "Tâche 2 : propose quatre mesures de prévention pour les habitants.", en: "Task 2: suggest four prevention measures for residents.", rubric: grid(2, 2, 1),
          sFr: ["Surveiller le volcan (sismographes) et informer la population ; ne pas construire dans les couloirs de coulées.", "Construire solidement, préparer des plans d'évacuation et des exercices, connaître les gestes en cas de séisme."],
          sEn: ["Monitor the volcano (seismographs) and inform the public; do not build in lava-flow paths.", "Build solidly, prepare evacuation plans and drills, know what to do in an earthquake."] }),
      ]),
    ]),
  ]),
];

// ─── Tle : physique (A 24 + B 16 = 40 points, 2 h) ──────────────────────────────────────────────────────────────
const PHY_TLE: PaperSeed[] = [
  seq("CL_TLE", "PHY", 4, 120, [
    partA(24, [
      B("FS.PHY.ONDES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        tf({ d: 1, points: 2, fr: "1° Une onde mécanique a besoin d'un milieu matériel pour se propager.", en: "1° A mechanical wave needs a material medium to travel.", ok: true,
          sFr: ["Elle propage une perturbation de proche en proche dans la matière : vrai."], sEn: ["It passes a disturbance from point to point through matter: true."] }),
        mcq({ d: 1, points: 2, fr: "2° La longueur d'onde λ, la célérité v et la période T sont liées par :", en: "2° Wavelength λ, speed v and period T are related by:", c: ["λ = v × T", "λ = v / T", "λ = T / v", "λ = v + T"], ok: 0,
          sFr: ["λ est la distance parcourue pendant une période : λ = vT = v/f."], sEn: ["λ is the distance covered in one period: λ = vT = v/f."] }),
        mcq({ d: 1, points: 2, fr: "3° Pour observer des interférences lumineuses, les deux sources doivent être :", en: "3° To observe light interference, the two sources must be:", c: [t("cohérentes (même fréquence, déphasage constant)", "coherent (same frequency, constant phase difference)"), t("de couleurs différentes", "of different colours"), t("très éloignées l'une de l'autre", "very far apart"), t("de puissances différentes", "of different powers")], ok: 0,
          sFr: ["On les obtient en dédoublant une même source (fentes de Young)."], sEn: ["They are obtained by splitting one source (Young's slits)."] }),
        mcq({ d: 1, points: 2, fr: "4° Quand une source sonore s'approche d'un observateur immobile, la fréquence perçue est :", en: "4° When a sound source approaches a stationary observer, the frequency heard is:", c: [t("plus élevée que la fréquence émise", "higher than the emitted frequency"), t("plus basse", "lower"), t("identique", "the same"), t("nulle", "zero")], ok: 0,
          sFr: ["Effet Doppler : les fronts d'onde se resserrent, le son paraît plus aigu."], sEn: ["Doppler effect: wavefronts bunch up, the sound seems higher."] }),
      ]),
      B("FS.PHY.ONDES", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "L'extrémité d'une corde tendue est animée d'un mouvement sinusoïdal de fréquence 50 Hz ; l'onde se propage à la célérité v = 10 m/s.", "One end of a stretched rope moves sinusoidally at 50 Hz; the wave travels at speed v = 10 m/s.", [
        num({ d: 1, points: 2, fr: "1° Calcule la période T, en s.", en: "1° Calculate the period T, in s.", ans: 0.02,
          sFr: ["T = 1/f = 1/50.", "T = 0,02 s."], sEn: ["T = 1/f = 1/50.", "T = 0.02 s."] }),
        num({ d: 1, points: 3, fr: "2° Calcule la longueur d'onde, en m.", en: "2° Calculate the wavelength, in m.", ans: 0.2,
          sFr: ["λ = v / f = 10 / 50.", "λ = 0,2 m."], sEn: ["λ = v / f = 10 / 50.", "λ = 0.2 m."] }),
        mcq({ d: 2, points: 3, fr: "3° Deux points de la corde distants de 0,3 m vibrent :", en: "3° Two points of the rope 0.3 m apart vibrate:", c: [t("en opposition de phase", "in antiphase"), t("en phase", "in phase"), t("en quadrature", "in quadrature"), t("sans relation", "unrelated")], ok: 0,
          sFr: ["d / λ = 0,3 / 0,2 = 1,5, soit un nombre impair de demi-longueurs d'onde.", "Ils sont en opposition de phase."], sEn: ["d / λ = 0.3 / 0.2 = 1.5, an odd number of half-wavelengths.", "They are in antiphase."] }),
      ]),
      B("FS.PHY.ONDES", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Avec le dispositif de la figure ci-dessous, une lumière de longueur d'onde λ = 600 nm éclaire deux fentes distantes de a = 0,5 mm ; l'écran est à D = 2 m. L'interfrange est i = λD/a.",
        "With the set-up in the figure below, light of wavelength λ = 600 nm illuminates two slits a = 0.5 mm apart; the screen is D = 2 m away. The fringe spacing is i = λD/a.", [
        num({ d: 2, points: 4, fr: "1° Calcule l'interfrange i, en mm.", en: "1° Calculate the fringe spacing i, in mm.", ans: 2.4,
          sFr: ["i = 600 × 10⁻⁹ × 2 / 0,5 × 10⁻³.", "i = 2,4 × 10⁻³ m = 2,4 mm."], sEn: ["i = 600 × 10⁻⁹ × 2 / 0.5 × 10⁻³.", "i = 2.4 × 10⁻³ m = 2.4 mm."] }),
        num({ d: 2, points: 2, fr: "2° Avec i = 2,4 mm, quelle distance sépare les centres de 5 franges brillantes consécutives, en mm ?", en: "2° With i = 2.4 mm, what distance separates the centres of 5 consecutive bright fringes, in mm?", ans: 9.6,
          sFr: ["5 franges consécutives couvrent 4 interfranges.", "4 × 2,4 = 9,6 mm."], sEn: ["5 consecutive fringes span 4 fringe spacings.", "4 × 2.4 = 9.6 mm."] }),
        tf({ d: 1, points: 2, fr: "3° Si l'on augmente la distance a entre les fentes, l'interfrange diminue.", en: "3° If the slit separation a is increased, the fringe spacing decreases.", ok: true,
          sFr: ["i est inversement proportionnel à a : vrai."], sEn: ["i is inversely proportional to a: true."] }),
      ], FIG_YOUNG),
    ]),
    partB(16, [
      B("PF.PHY.DOPPLER", "Situation – L'ambulance de l'hôpital Laquintinie (16 points)", "Situation – The Laquintinie hospital ambulance (16 marks)",
        "Une ambulance de Douala roule à 25 m/s, sirène de fréquence f = 800 Hz. Un piéton immobile l'entend approcher puis s'éloigner. Célérité du son : v = 340 m/s. Source qui s'approche : f' = f v / (v − vs) ; qui s'éloigne : f'' = f v / (v + vs).",
        "An ambulance in Douala travels at 25 m/s with its siren at f = 800 Hz. A stationary pedestrian hears it approach then move away. Speed of sound: v = 340 m/s. Approaching source: f' = f v / (v − vs); receding: f'' = f v / (v + vs).", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la fréquence perçue pendant l'approche, en Hz, arrondie au dixième.", en: "Task 1: calculate the frequency heard during the approach, in Hz, to one decimal place.", ans: 863.5, tol: 0.002,
          sFr: ["f' = 800 × 340 / (340 − 25) = 272 000 / 315.", "f' ≈ 863,5 Hz : le son est plus aigu."], sEn: ["f' = 800 × 340 / (340 − 25) = 272,000 / 315.", "f' ≈ 863.5 Hz: the sound is higher."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : calcule la fréquence perçue quand l'ambulance s'éloigne, en Hz, arrondie au dixième.", en: "Task 2: calculate the frequency heard as the ambulance moves away, in Hz, to one decimal place.", ans: 745.2, tol: 0.002,
          sFr: ["f'' = 800 × 340 / (340 + 25) = 272 000 / 365.", "f'' ≈ 745,2 Hz : le son est plus grave."], sEn: ["f'' = 800 × 340 / (340 + 25) = 272,000 / 365.", "f'' ≈ 745.2 Hz: the sound is lower."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "PHY", 5, 120, [
    partA(24, [
      B("FS.PHY.PHOTON", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° L'effet photoélectrique met en évidence :", en: "1° The photoelectric effect shows:", c: [t("l'aspect corpusculaire de la lumière", "the particle nature of light"), t("l'aspect ondulatoire de la lumière", "the wave nature of light"), t("la radioactivité", "radioactivity"), t("la diffraction", "diffraction")], ok: 0,
          sFr: ["Seule l'idée de photons d'énergie hν explique l'existence d'un seuil."], sEn: ["Only the idea of photons of energy hν explains the threshold."] }),
        tf({ d: 1, points: 2, fr: "2° Si ν < ν₀ (fréquence seuil), aucun électron n'est extrait, quelle que soit l'intensité lumineuse.", en: "2° If ν < ν₀ (threshold frequency), no electron is emitted, whatever the light intensity.", ok: true,
          sFr: ["Chaque photon a une énergie insuffisante : vrai."], sEn: ["Each photon has too little energy: true."] }),
        mcq({ d: 1, points: 2, fr: "3° Les niveaux d'énergie d'un atome sont :", en: "3° The energy levels of an atom are:", c: [t("quantifiés (valeurs discrètes)", "quantised (discrete values)"), t("continus", "continuous"), t("tous positifs", "all positive"), t("identiques pour tous les atomes", "the same for all atoms")], ok: 0,
          sFr: ["L'atome ne peut prendre que certaines énergies : d'où les spectres de raies."], sEn: ["The atom can only take certain energies: hence line spectra."] }),
        mcq({ d: 1, points: 2, fr: "4° Dans l'effet Compton, le photon diffusé a une longueur d'onde :", en: "4° In the Compton effect, the scattered photon has a wavelength that is:", c: [t("plus grande que celle du photon incident", "longer than that of the incident photon"), t("plus petite", "shorter"), t("égale", "equal"), t("nulle", "zero")], ok: 0,
          sFr: ["Le photon cède de l'énergie à l'électron : son énergie baisse, λ augmente."], sEn: ["The photon gives energy to the electron: its energy falls, λ increases."] }),
      ]),
      B("FS.PHY.PHOTON", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "La figure ci-dessous donne le diagramme des niveaux d'énergie de l'atome d'hydrogène, Eₙ = −13,6 / n² (eV). On prend hc = 1 240 eV·nm.", "The figure below gives the energy-level diagram of the hydrogen atom, Eₙ = −13.6 / n² (eV). Take hc = 1,240 eV·nm.", [
        num({ d: 1, points: 2, fr: "1° Quelle énergie faut-il fournir pour ioniser l'atome pris dans son état fondamental, en eV ?", en: "1° What energy must be supplied to ionise the atom from its ground state, in eV?", ans: 13.6,
          sFr: ["E = E∞ − E₁ = 0 − (−13,6).", "E = 13,6 eV."], sEn: ["E = E∞ − E₁ = 0 − (−13.6).", "E = 13.6 eV."] }),
        num({ d: 2, points: 3, fr: "2° Calcule l'énergie du photon émis lors de la transition 3 → 2, en eV, arrondie au centième.", en: "2° Calculate the energy of the photon emitted in the 3 → 2 transition, in eV, to two decimal places.", ans: 1.89, tol: 0.01,
          sFr: ["E₃ = −13,6 / 9 ≈ −1,51 eV et E₂ = −13,6 / 4 = −3,40 eV.", "ΔE = −1,51 − (−3,40) ≈ 1,89 eV."], sEn: ["E₃ = −13.6 / 9 ≈ −1.51 eV and E₂ = −13.6 / 4 = −3.40 eV.", "ΔE = −1.51 − (−3.40) ≈ 1.89 eV."] }),
        num({ d: 2, points: 3, fr: "3° Avec ΔE = 1,89 eV, calcule la longueur d'onde de la radiation émise, en nm.", en: "3° With ΔE = 1.89 eV, calculate the wavelength of the emitted radiation, in nm.", ans: 656, tol: 0.005,
          sFr: ["λ = hc / ΔE = 1 240 / 1,89.", "λ ≈ 656 nm (raie rouge de l'hydrogène)."], sEn: ["λ = hc / ΔE = 1,240 / 1.89.", "λ ≈ 656 nm (red line of hydrogen)."] }),
      ], FIG_NIVEAUX),
      B("FS.PHY.PHOTON", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "Une cellule photoélectrique a une cathode de travail d'extraction W₀ = 2,0 eV. On l'éclaire avec une radiation de longueur d'onde λ = 400 nm. On prend hc = 1 240 eV·nm.", "A photocell has a cathode with work function W₀ = 2.0 eV. It is lit with radiation of wavelength λ = 400 nm. Take hc = 1,240 eV·nm.", [
        num({ d: 1, points: 2, fr: "1° Calcule l'énergie d'un photon incident, en eV.", en: "1° Calculate the energy of one incident photon, in eV.", ans: 3.1,
          sFr: ["E = hc / λ = 1 240 / 400.", "E = 3,1 eV."], sEn: ["E = hc / λ = 1,240 / 400.", "E = 3.1 eV."] }),
        num({ d: 2, points: 3, fr: "2° Avec E = 3,1 eV, calcule l'énergie cinétique maximale des électrons émis, en eV.", en: "2° With E = 3.1 eV, calculate the maximum kinetic energy of the emitted electrons, in eV.", ans: 1.1,
          sFr: ["Relation d'Einstein : Ec max = E − W₀.", "Ec max = 3,1 − 2,0 = 1,1 eV."], sEn: ["Einstein's relation: KE max = E − W₀.", "KE max = 3.1 − 2.0 = 1.1 eV."] }),
        num({ d: 2, points: 3, fr: "3° Calcule la longueur d'onde seuil λ₀ de cette cathode, en nm.", en: "3° Calculate the threshold wavelength λ₀ of this cathode, in nm.", ans: 620,
          sFr: ["λ₀ = hc / W₀ = 1 240 / 2,0.", "λ₀ = 620 nm."], sEn: ["λ₀ = hc / W₀ = 1,240 / 2.0.", "λ₀ = 620 nm."] }),
      ]),
    ]),
    partB(16, [
      B("FS.PHY.PHOTON", "Situation – Les panneaux solaires de Garoua (16 points)", "Situation – The Garoua solar panels (16 marks)",
        "Une école de Garoua installe des panneaux solaires. Un élève veut comprendre comment la lumière produit de l'électricité. On considère une lumière de puissance 1 W formée de photons d'énergie 2 eV (1 eV = 1,6 × 10⁻¹⁹ J).",
        "A school in Garoua installs solar panels. A pupil wants to understand how light produces electricity. Consider light of power 1 W made of photons of energy 2 eV (1 eV = 1.6 × 10⁻¹⁹ J).", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule le nombre de photons reçus par seconde, en 10¹⁸.", en: "Task 1: calculate the number of photons received per second, in 10¹⁸.", ans: 3.125, tol: 0.01,
          sFr: ["Énergie d'un photon : 2 × 1,6 × 10⁻¹⁹ = 3,2 × 10⁻¹⁹ J.", "N = 1 / 3,2 × 10⁻¹⁹ ≈ 3,125 × 10¹⁸ photons par seconde."], sEn: ["Energy of one photon: 2 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ J.", "N = 1 / 3.2 × 10⁻¹⁹ ≈ 3.125 × 10¹⁸ photons per second."] }),
        essay({ d: 2, fr: "Tâche 2 : explique à l'élève, à l'aide de la notion de photon, pourquoi le panneau produit du courant au soleil mais presque rien la nuit.", en: "Task 2: using the idea of photons, explain to the pupil why the panel produces current in sunlight but almost none at night.", rubric: grid(3, 3, 2),
          sFr: ["La lumière est formée de photons ; chaque photon d'énergie suffisante libère un électron dans le matériau du panneau, ce qui crée un courant.", "La nuit, il n'arrive presque plus de photons : pas d'électrons libérés, donc pas de courant ; le nombre de photons, donc le courant, augmente avec l'ensoleillement."],
          sEn: ["Light is made of photons; each photon with enough energy frees an electron in the panel's material, creating a current.", "At night almost no photons arrive: no electrons are freed, so no current; the number of photons, and so the current, rises with sunshine."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "PHY", 6, 120, [
    partA(24, [
      B("PHY.NUCLEAIRE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Deux isotopes d'un élément ont :", en: "1° Two isotopes of an element have:", c: [t("le même nombre de protons et des nombres de neutrons différents", "the same number of protons and different numbers of neutrons"), t("le même nombre de neutrons", "the same number of neutrons"), t("le même nombre de masse", "the same mass number"), t("des numéros atomiques différents", "different atomic numbers")], ok: 0,
          sFr: ["Même Z, A différent."], sEn: ["Same Z, different A."] }),
        mcq({ d: 1, points: 2, fr: "2° Lors d'une désintégration β⁻, dans le noyau :", en: "2° In a β⁻ decay, inside the nucleus:", c: [t("un neutron se transforme en proton avec émission d'un électron", "a neutron turns into a proton, emitting an electron"), t("un proton se transforme en neutron", "a proton turns into a neutron"), t("un noyau d'hélium est émis", "a helium nucleus is emitted"), t("rien ne change", "nothing changes")], ok: 0,
          sFr: ["n → p + e⁻ (+ antineutrino) : Z augmente de 1, A est conservé."], sEn: ["n → p + e⁻ (+ antineutrino): Z rises by 1, A is unchanged."] }),
        mcq({ d: 1, points: 2, fr: "3° L'unité d'activité d'une source radioactive est :", en: "3° The unit of activity of a radioactive source is:", c: [t("le becquerel (Bq)", "the becquerel (Bq)"), t("le gray (Gy)", "the gray (Gy)"), t("le sievert (Sv)", "the sievert (Sv)"), t("le joule (J)", "the joule (J)")], ok: 0,
          sFr: ["1 Bq = 1 désintégration par seconde."], sEn: ["1 Bq = 1 decay per second."] }),
        tf({ d: 1, points: 2, fr: "4° Une fission est la cassure d'un noyau lourd, provoquée par un neutron, en deux noyaux plus légers.", en: "4° Fission is the splitting of a heavy nucleus, caused by a neutron, into two lighter nuclei.", ok: true,
          sFr: ["Définition de la fission (ex. uranium 235) : vrai."], sEn: ["Definition of fission (e.g. uranium-235): true."] }),
      ]),
      B("PHY.NUCLEAIRE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Le graphique ci-dessous montre la décroissance de l'activité d'un échantillon d'iode 131 utilisé à l'hôpital.", "The graph below shows the decay of the activity of an iodine-131 sample used in hospital.", [
        num({ d: 1, points: 2, fr: "1° Détermine la demi-vie de l'iode 131, en jours.", en: "1° Find the half-life of iodine-131, in days.", ans: 8,
          sFr: ["L'activité passe de 800 Bq à 400 Bq en 8 jours.", "T = 8 jours."], sEn: ["Activity falls from 800 Bq to 400 Bq in 8 days.", "T = 8 days."] }),
        num({ d: 2, points: 3, fr: "2° Avec T = 8 jours, calcule la constante radioactive λ, en jour⁻¹, arrondie au dix-millième.", en: "2° With T = 8 days, calculate the decay constant λ, in day⁻¹, to four decimal places.", ans: 0.0866, tol: 0.005,
          sFr: ["λ = ln 2 / T = 0,693 / 8.", "λ ≈ 0,086 6 j⁻¹."], sEn: ["λ = ln 2 / T = 0.693 / 8.", "λ ≈ 0.086 6 day⁻¹."] }),
        num({ d: 2, points: 3, fr: "3° Avec T = 8 jours, calcule l'activité de l'échantillon au bout de 40 jours, en Bq.", en: "3° With T = 8 days, calculate the sample's activity after 40 days, in Bq.", ans: 25,
          sFr: ["40 jours = 5 demi-vies.", "A = 800 / 2⁵ = 800 / 32 = 25 Bq."], sEn: ["40 days = 5 half-lives.", "A = 800 / 2⁵ = 800 / 32 = 25 Bq."] }),
      ], FIG_ACTIVITE),
      B("PF.PHY.FISSION_FUSION", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "L'iode 131 (Z = 53, A = 131) est émetteur β⁻ et donne un noyau de xénon. Par ailleurs, une fission d'uranium 235 s'accompagne d'une perte de masse de 0,2 u ; on donne 1 u ≈ 931,5 MeV/c².",
        "Iodine-131 (Z = 53, A = 131) is a β⁻ emitter and gives a xenon nucleus. Separately, one uranium-235 fission comes with a mass loss of 0.2 u; given 1 u ≈ 931.5 MeV/c².", [
        num({ d: 1, points: 2, fr: "1° Quel est le numéro atomique du noyau de xénon formé ?", en: "1° What is the atomic number of the xenon nucleus formed?", ans: 54,
          sFr: ["Désintégration β⁻ : Z augmente de 1.", "Z = 53 + 1 = 54."], sEn: ["β⁻ decay: Z rises by 1.", "Z = 53 + 1 = 54."] }),
        num({ d: 1, points: 2, fr: "2° Quel est son nombre de masse ?", en: "2° What is its mass number?", ans: 131,
          sFr: ["L'électron émis a un nombre de masse nul : A est conservé, A = 131."], sEn: ["The emitted electron has mass number zero: A is unchanged, A = 131."] }),
        num({ d: 2, points: 4, fr: "3° Calcule l'énergie libérée par une fission, en MeV, arrondie au dixième.", en: "3° Calculate the energy released by one fission, in MeV, to one decimal place.", ans: 186.3, tol: 0.002,
          sFr: ["E = |Δm| c² = 0,2 × 931,5.", "E ≈ 186,3 MeV."], sEn: ["E = |Δm| c² = 0.2 × 931.5.", "E ≈ 186.3 MeV."] }),
      ]),
    ]),
    partB(16, [
      B("PF.PHY.RADIOPROTECTION", "Situation – Le service de médecine nucléaire (16 points)", "Situation – The nuclear medicine unit (16 marks)",
        "Un patient reçoit de l'iode 131 (demi-vie 8 jours) pour soigner sa thyroïde. Sa famille s'inquiète des risques pour elle et pour le personnel soignant.",
        "A patient is given iodine-131 (half-life 8 days) to treat his thyroid. His family worries about the risks for themselves and for the medical staff.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : au bout de combien de jours l'activité de l'iode administré est-elle divisée par 16 ?", en: "Task 1: after how many days is the activity of the iodine given divided by 16?", ans: 32,
          sFr: ["16 = 2⁴ : il faut 4 demi-vies.", "4 × 8 = 32 jours."], sEn: ["16 = 2⁴: 4 half-lives are needed.", "4 × 8 = 32 days."] }),
        essay({ d: 2, fr: "Tâche 2 : présente à la famille les règles de radioprotection à respecter.", en: "Task 2: present to the family the radiation-protection rules to follow.", rubric: grid(3, 3, 2),
          sFr: ["Trois règles : limiter le temps passé près de la source, augmenter la distance, interposer des écrans (plomb, béton).", "Respecter les consignes du service (chambre dédiée, hygiène, éloignement des femmes enceintes et des enfants) ; le personnel porte des dosimètres."],
          sEn: ["Three rules: limit time near the source, increase distance, use shielding (lead, concrete).", "Follow the unit's instructions (dedicated room, hygiene, keep pregnant women and children away); staff wear dosimeters."] }),
      ]),
    ]),
  ]),
];

// ─── Tle : SVTEEHB (A 20 = savoirs 8 + savoir-faire 12 ; B 20 = deux situations de 10 ; 2 h) ────────────────────
const SVT_TLE: PaperSeed[] = [
  seq("CL_TLE", "SVT", 4, 120, [
    partA(20, [
      B("SVT.NERF", "Exercice 1 – Savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le potentiel de repos d'un neurone vaut environ :", en: "1° The resting potential of a neuron is about:", c: ["−70 mV", "+70 mV", "0 mV", "−7 V"], ok: 0,
          sFr: ["L'intérieur de la membrane est négatif par rapport à l'extérieur : environ −70 mV."], sEn: ["The inside of the membrane is negative relative to the outside: about −70 mV."] }),
        mcq({ d: 1, points: 2, fr: "2° La dépolarisation du potentiel d'action est due à :", en: "2° The depolarisation of the action potential is due to:", c: [t("une entrée massive d'ions Na⁺", "a massive influx of Na⁺ ions"), t("une sortie d'ions K⁺", "an outflow of K⁺ ions"), t("une entrée d'ions Cl⁻", "an influx of Cl⁻ ions"), t("l'arrêt de la pompe Na⁺/K⁺", "the Na⁺/K⁺ pump stopping")], ok: 0,
          sFr: ["L'ouverture des canaux sodium fait entrer Na⁺ ; la repolarisation est due à la sortie de K⁺."], sEn: ["Sodium channels open and Na⁺ flows in; repolarisation is due to K⁺ flowing out."] }),
        mcq({ d: 1, points: 2, fr: "3° À la synapse neuromusculaire, le neurotransmetteur libéré est :", en: "3° At the neuromuscular synapse, the neurotransmitter released is:", c: [t("l'acétylcholine", "acetylcholine"), t("l'insuline", "insulin"), t("l'adrénaline sanguine", "blood adrenaline"), t("l'hémoglobine", "haemoglobin")], ok: 0,
          sFr: ["L'acétylcholine se fixe sur les récepteurs de la fibre musculaire."], sEn: ["Acetylcholine binds to receptors on the muscle fibre."] }),
        tf({ d: 1, points: 2, fr: "4° Dans une fibre myélinisée, la conduction est saltatoire et plus rapide.", en: "4° In a myelinated fibre, conduction is saltatory and faster.", ok: true,
          sFr: ["Les potentiels d'action naissent seulement aux nœuds de Ranvier : vrai."], sEn: ["Action potentials arise only at the nodes of Ranvier: true."] }),
      ]),
      B("SVT.NERF", "Exercice 2 – Savoir-faire (12 points)", "Exercise 2 – Skills (12 marks)",
        "Le graphique ci-dessous représente l'enregistrement, à l'oscilloscope, du potentiel de membrane d'un axone géant après une stimulation efficace à t = 1 ms.", "The graph below shows an oscilloscope recording of the membrane potential of a giant axon after an effective stimulus at t = 1 ms.", [
        num({ d: 1, points: 3, fr: "1° Quelle est la valeur du potentiel de repos, en mV ?", en: "1° What is the resting potential, in mV?", ans: -70,
          sFr: ["Avant la stimulation, le potentiel est stable à −70 mV."], sEn: ["Before the stimulus, the potential is steady at −70 mV."] }),
        num({ d: 1, points: 3, fr: "2° Calcule l'amplitude du potentiel d'action, en mV.", en: "2° Calculate the amplitude of the action potential, in mV.", ans: 100,
          sFr: ["Amplitude = pic − potentiel de repos.", "30 − (−70) = 100 mV."], sEn: ["Amplitude = peak − resting potential.", "30 − (−70) = 100 mV."] }),
        mcq({ d: 2, points: 3, fr: "3° Entre 1,5 ms et 2 ms, la membrane subit :", en: "3° Between 1.5 ms and 2 ms, the membrane undergoes:", c: [t("une dépolarisation", "depolarisation"), t("une repolarisation", "repolarisation"), t("une hyperpolarisation", "hyperpolarisation"), t("un repos", "rest")], ok: 0,
          sFr: ["Le potentiel monte de −55 mV à +30 mV : dépolarisation."], sEn: ["The potential rises from −55 mV to +30 mV: depolarisation."] }),
        num({ d: 1, points: 3, fr: "4° Quelle est la valeur minimale atteinte pendant l'hyperpolarisation, en mV ?", en: "4° What minimum value is reached during hyperpolarisation, in mV?", ans: -80,
          sFr: ["À 3 ms, le potentiel descend à −80 mV, sous le potentiel de repos."], sEn: ["At 3 ms, the potential drops to −80 mV, below the resting potential."] }),
      ], FIG_PA),
    ]),
    partB(20, [
      B("CS.SVT.NERF_HORMONES", "Situation 1 – La morsure de serpent (10 points)", "Situation 1 – The snake bite (10 marks)",
        "Un cultivateur du Mbam est mordu par un serpent dont le venin bloque les récepteurs de l'acétylcholine sur les muscles. Il ressent une faiblesse croissante et a du mal à respirer.",
        "A farmer in the Mbam is bitten by a snake whose venom blocks acetylcholine receptors on muscles. He feels growing weakness and has difficulty breathing.", [
        essay({ d: 3, fr: "Tâche 1 : explique l'origine de la paralysie et des difficultés respiratoires.", en: "Task 1: explain the cause of the paralysis and breathing difficulty.", rubric: grid(2, 2, 1),
          sFr: ["Le message nerveux arrive à la terminaison et libère l'acétylcholine, mais celle-ci ne peut plus se fixer sur ses récepteurs bloqués.", "Les fibres musculaires ne sont plus excitées : paralysie, y compris des muscles respiratoires (diaphragme), d'où l'asphyxie."],
          sEn: ["The nerve message reaches the terminal and releases acetylcholine, but it can no longer bind to its blocked receptors.", "Muscle fibres are no longer stimulated: paralysis, including the breathing muscles (diaphragm), hence suffocation."] }),
        essay({ d: 2, fr: "Tâche 2 : indique la conduite à tenir et le traitement adapté.", en: "Task 2: state what to do and the appropriate treatment.", rubric: grid(2, 2, 1),
          sFr: ["Rassurer et immobiliser la victime, ne pas inciser ni sucer la plaie, l'évacuer d'urgence vers un hôpital.", "Le traitement est le sérum antivenimeux (sérothérapie), avec une assistance respiratoire si nécessaire."],
          sEn: ["Reassure and immobilise the victim, do not cut or suck the wound, rush him to hospital.", "The treatment is antivenom (serum therapy), with breathing support if needed."] }),
      ]),
      B("SVT.NERF", "Situation 2 – Le coup de marteau du médecin (10 points)", "Situation 2 – The doctor's reflex hammer (10 marks)",
        "Lors d'une visite médicale, le médecin frappe le tendon sous la rotule de Marie : sa jambe se tend aussitôt. Chez un autre patient, le même geste ne provoque aucune réaction.",
        "During a medical check-up, the doctor taps the tendon below Marie's kneecap: her leg straightens at once. In another patient, the same tap causes no reaction.", [
        essay({ d: 2, fr: "Tâche 1 : décris le trajet du message nerveux dans ce réflexe.", en: "Task 1: describe the path of the nerve message in this reflex.", rubric: grid(2, 2, 1),
          sFr: ["L'étirement du muscle de la cuisse stimule les fuseaux neuromusculaires (récepteurs) ; le message part par la fibre sensitive vers la moelle épinière.", "Dans la moelle, il passe directement (une synapse) au motoneurone, qui commande la contraction du même muscle : la jambe se tend."],
          sEn: ["Stretching the thigh muscle stimulates the muscle spindles (receptors); the message travels along the sensory fibre to the spinal cord.", "In the cord it passes directly (one synapse) to the motor neuron, which makes the same muscle contract: the leg straightens."] }),
        essay({ d: 2, fr: "Tâche 2 : propose deux hypothèses sur l'absence de réflexe chez le second patient.", en: "Task 2: suggest two hypotheses for the missing reflex in the second patient.", rubric: grid(2, 2, 1),
          sFr: ["Une lésion d'un élément de l'arc réflexe : nerf sensitif ou moteur, ou segment de la moelle épinière.", "Une atteinte de la synapse ou du muscle (maladie neuromusculaire, médicament ou toxique)."],
          sEn: ["Damage to part of the reflex arc: sensory or motor nerve, or the spinal cord segment.", "A problem at the synapse or in the muscle (neuromuscular disease, drug or toxin)."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "SVT", 5, 120, [
    partA(20, [
      B("SVT.IMMUNO", "Exercice 1 – Savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le VIH infecte principalement :", en: "1° HIV mainly infects:", c: [t("les lymphocytes T4 (CD4)", "T4 (CD4) lymphocytes"), t("les globules rouges", "red blood cells"), t("les plaquettes", "platelets"), t("les neurones moteurs", "motor neurons")], ok: 0,
          sFr: ["Le virus se fixe sur la protéine CD4 des lymphocytes T4 et les détruit."], sEn: ["The virus binds to the CD4 protein of T4 lymphocytes and destroys them."] }),
        mcq({ d: 1, points: 2, fr: "2° Les anticorps sont sécrétés par :", en: "2° Antibodies are secreted by:", c: [t("les plasmocytes", "plasma cells"), t("les lymphocytes T cytotoxiques", "cytotoxic T lymphocytes"), t("les macrophages", "macrophages"), t("les hématies", "red cells")], ok: 0,
          sFr: ["Plasmocytes : lymphocytes B différenciés."], sEn: ["Plasma cells: differentiated B lymphocytes."] }),
        mcq({ d: 1, points: 2, fr: "3° Les lymphocytes T cytotoxiques :", en: "3° Cytotoxic T lymphocytes:", c: [t("détruisent les cellules infectées", "destroy infected cells"), t("produisent des anticorps", "produce antibodies"), t("transportent le dioxygène", "carry oxygen"), t("coagulent le sang", "clot the blood")], ok: 0,
          sFr: ["Réponse à médiation cellulaire : ils lysent les cellules qui présentent l'antigène."], sEn: ["Cell-mediated response: they kill cells displaying the antigen."] }),
        tf({ d: 1, points: 2, fr: "4° Dans une maladie auto-immune, le système immunitaire attaque les constituants du soi.", en: "4° In an autoimmune disease, the immune system attacks the body's own components.", ok: true,
          sFr: ["Perte de la tolérance au soi : vrai."], sEn: ["Loss of self-tolerance: true."] }),
      ]),
      B("SVT.IMMUNO", "Exercice 2 – Savoir-faire (12 points)", "Exercise 2 – Skills (12 marks)",
        "Le graphique ci-dessous montre l'évolution du nombre de lymphocytes T4 chez une personne infectée par le VIH et non traitée. Le stade sida est déclaré quand ce nombre passe sous 200 par mm³.",
        "The graph below shows the change in T4 lymphocyte count in an untreated person infected with HIV. AIDS is declared when this count falls below 200 per mm³.", [
        num({ d: 1, points: 3, fr: "1° Quel est le nombre de lymphocytes T4 au moment de la contamination, par mm³ ?", en: "1° What is the T4 count at infection, per mm³?", ans: 1000,
          sFr: ["Lecture : 1 000 par mm³."], sEn: ["Reading: 1,000 per mm³."] }),
        mcq({ d: 2, points: 3, fr: "2° Le stade sida est atteint :", en: "2° The AIDS stage is reached:", c: [t("entre 8 et 10 ans après la contamination", "between 8 and 10 years after infection"), t("dès la première année", "in the first year"), t("entre 2 et 4 ans", "between 2 and 4 years"), t("jamais", "never")], ok: 0,
          sFr: ["300 par mm³ à 8 ans et 150 à 10 ans : le seuil de 200 est franchi entre les deux."], sEn: ["300 per mm³ at 8 years and 150 at 10 years: the 200 threshold is crossed in between."] }),
        num({ d: 2, points: 3, fr: "3° Calcule le pourcentage de baisse des lymphocytes T4 entre 0 et 8 ans.", en: "3° Calculate the percentage fall in T4 count between 0 and 8 years.", ans: 70,
          sFr: ["Baisse : 1 000 − 300 = 700.", "700 / 1 000 = 70 %."], sEn: ["Fall: 1,000 − 300 = 700.", "700 / 1,000 = 70%."] }),
        mcq({ d: 2, points: 3, fr: "4° Au stade sida, les maladies opportunistes apparaissent parce que :", en: "4° At the AIDS stage, opportunistic diseases appear because:", c: [t("les T4, qui coordonnent les réponses immunitaires, sont trop peu nombreux", "T4 cells, which coordinate immune responses, are too few"), t("le virus disparaît", "the virus disappears"), t("les anticorps sont trop nombreux", "there are too many antibodies"), t("les globules rouges manquent", "red cells are lacking")], ok: 0,
          sFr: ["Sans T4, les lymphocytes B et T cytotoxiques ne sont plus activés : l'organisme ne se défend plus."], sEn: ["Without T4 cells, B and cytotoxic T cells are no longer activated: the body can no longer defend itself."] }),
      ], FIG_CD4),
    ]),
    partB(20, [
      B("SVT.IMMUNO", "Situation 1 – Le dépistage du VIH (10 points)", "Situation 1 – HIV testing (10 marks)",
        "Lors d'une campagne de dépistage à Ebolowa, un jeune homme dit qu'il n'a pas besoin de se faire tester car il « se sent en pleine forme ».",
        "During a testing campaign in Ebolowa, a young man says he does not need a test because he 'feels perfectly fine'.", [
        essay({ d: 2, fr: "Tâche 1 : explique-lui pourquoi on peut être séropositif sans se sentir malade.", en: "Task 1: explain to him why one can be HIV-positive without feeling ill.", rubric: grid(2, 2, 1),
          sFr: ["Après la contamination, le nombre de T4 baisse lentement pendant des années : c'est la phase asymptomatique.", "Pendant ce temps, la personne peut transmettre le virus ; seul un test sanguin (recherche d'anticorps) révèle l'infection."],
          sEn: ["After infection, the T4 count falls slowly for years: the symptom-free phase.", "Meanwhile, the person can pass on the virus; only a blood test (looking for antibodies) reveals the infection."] }),
        essay({ d: 2, fr: "Tâche 2 : présente l'intérêt d'un dépistage précoce.", en: "Task 2: present the benefits of early testing.", rubric: grid(2, 2, 1),
          sFr: ["Un traitement antirétroviral précoce freine la multiplication du virus, préserve les T4 et retarde le stade sida.", "Connaître son statut permet de protéger ses partenaires et d'éviter la transmission de la mère à l'enfant."],
          sEn: ["Early antiretroviral treatment slows virus multiplication, protects the T4 cells and delays AIDS.", "Knowing one's status helps protect partners and prevent mother-to-child transmission."] }),
      ]),
      B("SVT.IMMUNO", "Situation 2 – Le lupus de tante Mireille (10 points)", "Situation 2 – Aunt Mireille's lupus (10 marks)",
        "Tante Mireille souffre d'un lupus : ses analyses révèlent des anticorps dirigés contre les noyaux de ses propres cellules. Le médecin lui prescrit des médicaments qui freinent l'immunité.",
        "Aunt Mireille has lupus: her tests show antibodies against the nuclei of her own cells. The doctor prescribes drugs that dampen immunity.", [
        essay({ d: 2, fr: "Tâche 1 : explique pourquoi le lupus est une maladie auto-immune.", en: "Task 1: explain why lupus is an autoimmune disease.", rubric: grid(2, 2, 1),
          sFr: ["Normalement, le système immunitaire tolère les molécules du soi.", "Ici, il produit des auto-anticorps contre des constituants de ses propres cellules, qui sont attaquées et enflammées."],
          sEn: ["Normally, the immune system tolerates self molecules.", "Here it makes autoantibodies against parts of its own cells, which are attacked and inflamed."] }),
        essay({ d: 2, fr: "Tâche 2 : explique l'intérêt et le risque du traitement prescrit.", en: "Task 2: explain the benefit and the risk of the prescribed treatment.", rubric: grid(2, 2, 1),
          sFr: ["Les immunosuppresseurs réduisent la production d'auto-anticorps et calment les attaques contre les organes.", "Mais ils affaiblissent aussi les défenses contre les microbes : risque accru d'infections, d'où un suivi médical régulier."],
          sEn: ["Immunosuppressants reduce autoantibody production and calm the attacks on organs.", "But they also weaken defences against germs: a higher risk of infection, hence regular medical follow-up."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "SVT", 6, 120, [
    partA(20, [
      B("PF.SVT.EVOLUTION", "Exercice 1 – Savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La spéciation est :", en: "1° Speciation is:", c: [t("l'apparition de nouvelles espèces", "the appearance of new species"), t("la disparition d'une espèce", "the disappearance of a species"), t("la reproduction asexuée", "asexual reproduction"), t("la migration des oiseaux", "bird migration")], ok: 0,
          sFr: ["Des populations isolées divergent jusqu'à ne plus pouvoir se reproduire entre elles."], sEn: ["Isolated populations diverge until they can no longer interbreed."] }),
        mcq({ d: 1, points: 2, fr: "2° La catastrophe du lac Nyos, en 1986, a été causée par :", en: "2° The Lake Nyos disaster in 1986 was caused by:", c: [t("un dégagement massif de dioxyde de carbone", "a massive release of carbon dioxide"), t("une coulée de lave", "a lava flow"), t("un tsunami", "a tsunami"), t("une sécheresse", "a drought")], ok: 0,
          sFr: ["Un nuage de CO₂, plus dense que l'air, s'est échappé du lac et a asphyxié les habitants des vallées voisines."], sEn: ["A cloud of CO₂, denser than air, escaped from the lake and suffocated people in the nearby valleys."] }),
        mcq({ d: 1, points: 2, fr: "3° Une énergie renouvelable est :", en: "3° A renewable energy is:", c: [t("l'énergie hydroélectrique", "hydroelectric power"), t("le gaz naturel", "natural gas"), t("le pétrole", "oil"), t("le charbon", "coal")], ok: 0,
          sFr: ["Le cycle de l'eau renouvelle sans cesse la ressource."], sEn: ["The water cycle keeps renewing the resource."] }),
        tf({ d: 1, points: 2, fr: "4° Le yaourt est obtenu par une fermentation lactique du lait.", en: "4° Yoghurt is made by lactic fermentation of milk.", ok: true,
          sFr: ["Des bactéries lactiques transforment le lactose en acide lactique, qui fait cailler le lait : vrai."], sEn: ["Lactic bacteria turn lactose into lactic acid, which sets the milk: true."] }),
      ]),
      B("PF.SVT.EVOLUTION", "Exercice 2 – Savoir-faire (12 points)", "Exercise 2 – Skills (12 marks)",
        "La figure ci-dessous présente un arbre de parenté de quatre primates, établi à partir de la comparaison de leur ADN.", "The figure below shows a family tree of four primates, based on comparing their DNA.", [
        mcq({ d: 1, points: 3, fr: "1° L'espèce la plus proche de l'Homme est :", en: "1° The species closest to humans is:", c: [t("le Chimpanzé", "the chimpanzee"), t("le Gorille", "the gorilla"), t("l'Orang-outan", "the orangutan"), t("aucune", "none")], ok: 0,
          sFr: ["L'Homme et le Chimpanzé partagent l'ancêtre commun le plus récent."], sEn: ["Humans and chimpanzees share the most recent common ancestor."] }),
        tf({ d: 2, points: 3, fr: "2° L'ancêtre commun de l'Homme et du Gorille est aussi un ancêtre du Chimpanzé.", en: "2° The common ancestor of humans and gorillas is also an ancestor of the chimpanzee.", ok: true,
          sFr: ["Ce nœud (≈ 9 Ma) est situé sous celui qui réunit Homme et Chimpanzé : vrai."], sEn: ["That node (≈ 9 Ma) lies below the one joining humans and chimpanzees: true."] }),
        num({ d: 1, points: 3, fr: "3° D'après l'arbre, il y a environ combien de millions d'années que les lignées de l'Homme et du Chimpanzé se sont séparées ?", en: "3° According to the tree, about how many million years ago did the human and chimpanzee lines split?", ans: 7,
          sFr: ["Lecture du nœud Homme-Chimpanzé : environ 7 Ma."], sEn: ["Reading the human-chimpanzee node: about 7 Ma."] }),
        mcq({ d: 1, points: 3, fr: "4° Le primate le plus éloigné de l'Homme sur cet arbre est :", en: "4° The primate most distant from humans on this tree is:", c: [t("l'Orang-outan", "the orangutan"), t("le Gorille", "the gorilla"), t("le Chimpanzé", "the chimpanzee"), t("ils sont tous à égale distance", "they are all equally distant")], ok: 0,
          sFr: ["Son ancêtre commun avec l'Homme est le plus ancien (≈ 15 Ma)."], sEn: ["Its common ancestor with humans is the oldest (≈ 15 Ma)."] }),
      ], FIG_ARBRE),
    ]),
    partB(20, [
      B("PF.SVT.CATASTROPHES", "Situation 1 – Les lacs de la ligne du Cameroun (10 points)", "Situation 1 – The lakes of the Cameroon Line (10 marks)",
        "Les autorités veulent éviter que la catastrophe du lac Nyos (1986) se reproduise dans d'autres lacs de cratère où du CO₂ d'origine volcanique s'accumule en profondeur.",
        "The authorities want to prevent a repeat of the Lake Nyos disaster (1986) in other crater lakes where volcanic CO₂ builds up at depth.", [
        essay({ d: 2, fr: "Tâche 1 : explique le mécanisme de cette catastrophe.", en: "Task 1: explain the mechanism of this disaster.", rubric: grid(2, 2, 1),
          sFr: ["Du CO₂ volcanique se dissout dans les eaux profondes du lac et s'y accumule sous pression.", "Une perturbation libère brutalement le gaz ; plus dense que l'air, le nuage de CO₂ descend les vallées et asphyxie hommes et animaux."],
          sEn: ["Volcanic CO₂ dissolves in the lake's deep water and builds up under pressure.", "A disturbance suddenly releases the gas; denser than air, the CO₂ cloud flows down the valleys and suffocates people and animals."] }),
        essay({ d: 2, fr: "Tâche 2 : propose des mesures de prévention et de gestion du risque.", en: "Task 2: suggest measures to prevent and manage the risk.", rubric: grid(2, 2, 1),
          sFr: ["Dégazer progressivement le lac par des tuyaux qui remontent l'eau profonde, et surveiller la teneur en gaz.", "Installer des alarmes, informer les riverains, prévoir des plans d'évacuation vers les hauteurs."],
          sEn: ["Degas the lake gradually with pipes bringing up deep water, and monitor gas levels.", "Install alarms, inform residents, plan evacuation routes to higher ground."] }),
      ]),
      B("PF.SVT.BIOTECH_ALIM", "Situation 2 – Les déchets du marché de Bafoussam (10 points)", "Situation 2 – The Bafoussam market waste (10 marks)",
        "Le marché de Bafoussam produit chaque jour des tonnes de déchets végétaux (épluchures, feuilles, fruits abîmés) qui pourrissent en tas.", "Bafoussam market produces tonnes of plant waste every day (peelings, leaves, spoiled fruit) that rot in heaps.", [
        essay({ d: 2, fr: "Tâche 1 : propose deux façons de valoriser ces déchets et explique le rôle des micro-organismes.", en: "Task 1: suggest two ways of making use of this waste and explain the role of micro-organisms.", rubric: grid(2, 2, 1),
          sFr: ["Le compostage : des bactéries et champignons décomposent la matière organique en un amendement riche pour les champs.", "La méthanisation : en l'absence de dioxygène, des bactéries produisent du biogaz (méthane) utilisable pour cuisiner ou produire de l'électricité."],
          sEn: ["Composting: bacteria and fungi break organic matter down into a rich soil improver for fields.", "Anaerobic digestion: without oxygen, bacteria produce biogas (methane) for cooking or electricity."] }),
        essay({ d: 2, fr: "Tâche 2 : présente les avantages de ces solutions pour la ville.", en: "Task 2: present the advantages of these solutions for the city.", rubric: grid(2, 2, 1),
          sFr: ["Moins d'ordures, d'odeurs, de mouches et de maladies ; moins de gaz à effet de serre rejetés.", "Création d'emplois, engrais bon marché pour les agriculteurs et énergie locale."],
          sEn: ["Less rubbish, smell, flies and disease; fewer greenhouse gases released.", "New jobs, cheap fertiliser for farmers and local energy."] }),
      ]),
    ]),
  ]),
];

// ─── Tle : chimie (A 24 + B 16 = 40 points, 2 h) ────────────────────────────────────────────────────────────────
const CHI_TLE: PaperSeed[] = [
  seq("CL_TLE", "CHI", 1, 120, [
    partA(24, [
      B("FS.CHI.ALCOOLS", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le butan-2-ol CH₃–CHOH–CH₂–CH₃ est un alcool :", en: "1° Butan-2-ol CH₃–CHOH–CH₂–CH₃ is an alcohol that is:", c: [t("secondaire", "secondary"), t("primaire", "primary"), t("tertiaire", "tertiary"), t("aromatique", "aromatic")], ok: 0,
          sFr: ["Le carbone fonctionnel est lié à deux atomes de carbone : alcool secondaire."], sEn: ["The functional carbon is bonded to two carbons: secondary alcohol."] }),
        mcq({ d: 1, points: 2, fr: "2° L'oxydation ménagée d'un alcool primaire en défaut d'oxydant donne :", en: "2° Mild oxidation of a primary alcohol with too little oxidant gives:", c: [t("un aldéhyde", "an aldehyde"), t("une cétone", "a ketone"), t("un ester", "an ester"), t("un alcène", "an alkene")], ok: 0,
          sFr: ["Alcool primaire → aldéhyde, puis acide carboxylique si l'oxydant est en excès."], sEn: ["Primary alcohol → aldehyde, then carboxylic acid if oxidant is in excess."] }),
        tf({ d: 1, points: 2, fr: "3° Un alcool tertiaire ne subit pas d'oxydation ménagée.", en: "3° A tertiary alcohol does not undergo mild oxidation.", ok: true,
          sFr: ["Son carbone fonctionnel ne porte pas d'hydrogène : vrai."], sEn: ["Its functional carbon carries no hydrogen: true."] }),
        mcq({ d: 1, points: 2, fr: "4° La déshydratation de l'éthanol vers 170 °C, en présence d'acide sulfurique, donne :", en: "4° Dehydrating ethanol at about 170 °C with sulphuric acid gives:", c: [t("l'éthène", "ethene"), t("l'éthanal", "ethanal"), t("l'acide éthanoïque", "ethanoic acid"), t("le méthane", "methane")], ok: 0,
          sFr: ["Déshydratation intramoléculaire : C₂H₅OH → C₂H₄ + H₂O."], sEn: ["Intramolecular dehydration: C₂H₅OH → C₂H₄ + H₂O."] }),
      ]),
      B("FS.CHI.ALCOOLS", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Un alcool saturé X de formule CₙH₂ₙ₊₁OH a une masse molaire de 60 g/mol. Son oxydation ménagée donne un composé qui réagit avec la liqueur de Fehling. On donne M(C) = 12, M(H) = 1, M(O) = 16 g/mol.",
        "A saturated alcohol X of formula CₙH₂ₙ₊₁OH has a molar mass of 60 g/mol. Its mild oxidation gives a compound that reacts with Fehling's solution. Given M(C) = 12, M(H) = 1, M(O) = 16 g/mol.", [
        num({ d: 1, points: 2, fr: "1° Détermine n.", en: "1° Find n.", ans: 3,
          sFr: ["M = 14n + 18 = 60.", "n = 3."], sEn: ["M = 14n + 18 = 60.", "n = 3."] }),
        num({ d: 1, points: 2, fr: "2° Combien d'alcools isomères ont la formule C₃H₇OH ?", en: "2° How many isomeric alcohols have the formula C₃H₇OH?", ans: 2,
          sFr: ["Le propan-1-ol et le propan-2-ol.", "2 isomères."], sEn: ["Propan-1-ol and propan-2-ol.", "2 isomers."] }),
        mcq({ d: 2, points: 2, fr: "3° L'alcool X est :", en: "3° Alcohol X is:", c: [t("le propan-1-ol", "propan-1-ol"), t("le propan-2-ol", "propan-2-ol"), t("le méthylpropan-2-ol", "methylpropan-2-ol"), t("l'éthanol", "ethanol")], ok: 0,
          sFr: ["Le produit réduit la liqueur de Fehling : c'est un aldéhyde, donc X est un alcool primaire, le propan-1-ol."], sEn: ["The product reduces Fehling's solution: it is an aldehyde, so X is a primary alcohol, propan-1-ol."] }),
        mcq({ d: 1, points: 2, fr: "4° Le produit d'oxydation obtenu est :", en: "4° The oxidation product obtained is:", c: [t("le propanal", "propanal"), t("la propanone", "propanone"), t("le propène", "propene"), t("le propane", "propane")], ok: 0,
          sFr: ["CH₃–CH₂–CH₂OH → CH₃–CH₂–CHO, le propanal."], sEn: ["CH₃–CH₂–CH₂OH → CH₃–CH₂–CHO, propanal."] }),
      ]),
      B("FS.CHI.ALCOOLS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On fait réagir 4,6 g d'éthanol (M = 46 g/mol) avec un excès de sodium : 2 C₂H₅OH + 2 Na → 2 C₂H₅ONa + H₂. On prend Vm = 24 L/mol et M(CH₃COOH) = 60 g/mol.",
        "4.6 g of ethanol (M = 46 g/mol) react with excess sodium: 2 C₂H₅OH + 2 Na → 2 C₂H₅ONa + H₂. Take Vm = 24 L/mol and M(CH₃COOH) = 60 g/mol.", [
        num({ d: 2, points: 4, fr: "1° Calcule le volume de dihydrogène dégagé, en L.", en: "1° Calculate the volume of hydrogen given off, in L.", ans: 1.2,
          sFr: ["n(éthanol) = 4,6 / 46 = 0,1 mol ; n(H₂) = 0,1 / 2 = 0,05 mol.", "V = 0,05 × 24 = 1,2 L."], sEn: ["n(ethanol) = 4.6 / 46 = 0.1 mol; n(H₂) = 0.1 / 2 = 0.05 mol.", "V = 0.05 × 24 = 1.2 L."] }),
        num({ d: 2, points: 4, fr: "2° Une même quantité d'éthanol (0,1 mol) est entièrement oxydée en acide éthanoïque. Calcule la masse d'acide obtenue, en g.", en: "2° The same amount of ethanol (0.1 mol) is fully oxidised to ethanoic acid. Calculate the mass of acid obtained, in g.", ans: 6,
          sFr: ["1 mol d'éthanol donne 1 mol d'acide : n = 0,1 mol.", "m = 0,1 × 60 = 6,0 g."], sEn: ["1 mol of ethanol gives 1 mol of acid: n = 0.1 mol.", "m = 0.1 × 60 = 6.0 g."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.ALCOOLS", "Situation – Le contrôle routier (16 points)", "Situation – The roadside check (16 marks)",
        "Sur la route Yaoundé-Douala, des agents utilisent un éthylotest à dichromate de potassium : en présence d'éthanol, le réactif orange devient vert. Un conducteur a 0,5 g d'éthanol par litre de sang ; on admet un volume sanguin de 5 L.",
        "On the Yaoundé-Douala road, officers use a potassium dichromate breath tester: with ethanol, the orange reagent turns green. A driver has 0.5 g of ethanol per litre of blood; take a blood volume of 5 L.", [
        essay({ d: 2, fr: "Tâche 1 : explique le principe chimique de cet éthylotest.", en: "Task 1: explain the chemical principle of this breath tester.", rubric: grid(3, 3, 2),
          sFr: ["L'éthanol de l'air expiré est un réducteur : il est oxydé en éthanal ou en acide éthanoïque par les ions dichromate Cr₂O₇²⁻.", "Les ions dichromate (orange) sont réduits en ions Cr³⁺ (verts) : le changement de couleur révèle la présence d'alcool."],
          sEn: ["The ethanol in exhaled air is a reductant: it is oxidised to ethanal or ethanoic acid by dichromate ions Cr₂O₇²⁻.", "The orange dichromate ions are reduced to green Cr³⁺ ions: the colour change shows alcohol is present."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : calcule la quantité d'éthanol présente dans le sang du conducteur, en mol, arrondie au millième.", en: "Task 2: calculate the amount of ethanol in the driver's blood, in mol, to three decimal places.", ans: 0.054, tol: 0.01,
          sFr: ["m = 0,5 × 5 = 2,5 g.", "n = 2,5 / 46 ≈ 0,054 mol."], sEn: ["m = 0.5 × 5 = 2.5 g.", "n = 2.5 / 46 ≈ 0.054 mol."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "CHI", 2, 120, [
    partA(24, [
      B("FS.CHI.ESTERS", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° L'estérification d'un acide carboxylique par un alcool est une réaction :", en: "1° Esterification of a carboxylic acid with an alcohol is a reaction that is:", c: [t("lente, limitée et athermique", "slow, limited and athermic"), t("rapide et totale", "fast and complete"), t("rapide et limitée", "fast and limited"), t("lente et totale", "slow and complete")], ok: 0,
          sFr: ["Elle conduit à un équilibre avec l'hydrolyse ; sa chaleur de réaction est quasi nulle."], sEn: ["It reaches an equilibrium with hydrolysis; its heat of reaction is almost zero."] }),
        tf({ d: 1, points: 2, fr: "2° La saponification d'un ester par la soude est totale.", en: "2° Saponification of an ester by sodium hydroxide is complete.", ok: true,
          sFr: ["L'ion carboxylate formé ne réagit pas avec l'alcool : la réaction est totale, vrai."], sEn: ["The carboxylate ion formed does not react with the alcohol: the reaction is complete, true."] }),
        mcq({ d: 1, points: 2, fr: "3° Le nom de l'ester CH₃–COO–C₂H₅ est :", en: "3° The name of the ester CH₃–COO–C₂H₅ is:", c: [t("éthanoate d'éthyle", "ethyl ethanoate"), t("éthanoate de méthyle", "methyl ethanoate"), t("propanoate d'éthyle", "ethyl propanoate"), t("méthanoate d'éthyle", "ethyl methanoate")], ok: 0,
          sFr: ["Partie acide : éthanoate (CH₃COO–) ; partie alcool : éthyle."], sEn: ["Acid part: ethanoate (CH₃COO–); alcohol part: ethyl."] }),
        mcq({ d: 1, points: 2, fr: "4° Pour obtenir un ester avec un rendement total, on remplace l'acide par :", en: "4° To obtain an ester in complete yield, the acid is replaced by:", c: [t("son chlorure d'acyle ou son anhydride", "its acyl chloride or its anhydride"), t("son sel de sodium", "its sodium salt"), t("un alcane", "an alkane"), t("de l'eau", "water")], ok: 0,
          sFr: ["Chlorures d'acyle et anhydrides réagissent avec l'alcool de façon rapide et totale."], sEn: ["Acyl chlorides and anhydrides react with the alcohol quickly and completely."] }),
      ]),
      B("FS.CHI.ESTERS", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On chauffe 1 mol d'acide éthanoïque et 1 mol d'éthanol, avec quelques gouttes d'acide sulfurique, dans le montage de la figure ci-dessous. À l'équilibre, il s'est formé 0,67 mol d'ester.",
        "1 mol of ethanoic acid and 1 mol of ethanol, with a few drops of sulphuric acid, are heated in the set-up in the figure below. At equilibrium, 0.67 mol of ester has formed.", [
        mcq({ d: 1, points: 2, fr: "1° Le chauffage à reflux permet :", en: "1° Reflux heating allows:", c: [t("d'accélérer la réaction sans perte de matière", "speeding up the reaction without losing material"), t("de déplacer l'équilibre", "shifting the equilibrium"), t("de distiller l'ester", "distilling off the ester"), t("de refroidir le mélange", "cooling the mixture")], ok: 0,
          sFr: ["La température élevée accélère la réaction ; les vapeurs se condensent dans le réfrigérant et retombent dans le ballon."], sEn: ["High temperature speeds up the reaction; vapours condense in the condenser and fall back into the flask."] }),
        num({ d: 1, points: 2, fr: "2° Calcule le rendement de l'estérification, en %.", en: "2° Calculate the yield of esterification, in %.", ans: 67,
          sFr: ["Rendement = n(ester) / n(max) = 0,67 / 1.", "r = 67 %."], sEn: ["Yield = n(ester) / n(max) = 0.67 / 1.", "y = 67%."] }),
        mcq({ d: 2, points: 2, fr: "3° Pour améliorer ce rendement, on peut :", en: "3° To improve this yield, one can:", c: [t("mettre un réactif en excès ou éliminer l'eau formée", "use an excess of one reactant or remove the water formed"), t("ajouter de l'eau", "add water"), t("ajouter plus d'acide sulfurique seulement", "only add more sulphuric acid"), t("chauffer moins longtemps", "heat for a shorter time")], ok: 0,
          sFr: ["Déplacer l'équilibre dans le sens direct : excès de réactif ou élimination d'un produit."], sEn: ["Shift the equilibrium forward: excess reactant or removing a product."] }),
        mcq({ d: 1, points: 2, fr: "4° La pierre ponce sert à :", en: "4° The pumice serves to:", c: [t("régulariser l'ébullition", "ensure smooth boiling"), t("catalyser la réaction", "catalyse the reaction"), t("absorber l'eau", "absorb water"), t("colorer le mélange", "colour the mixture")], ok: 0,
          sFr: ["Elle évite les surchauffes et les projections."], sEn: ["It prevents superheating and bumping."] }),
      ], FIG_REFLUX),
      B("FS.CHI.ESTERS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On saponifie 89 g de tristéarine (triglycéride, M = 890 g/mol) par la soude. Le savon obtenu est le stéarate de sodium (M = 306 g/mol).", "89 g of tristearin (a triglyceride, M = 890 g/mol) are saponified with sodium hydroxide. The soap obtained is sodium stearate (M = 306 g/mol).", [
        num({ d: 2, points: 4, fr: "1° Calcule la quantité de soude nécessaire, en mol.", en: "1° Calculate the amount of sodium hydroxide needed, in mol.", ans: 0.3,
          sFr: ["n(triglycéride) = 89 / 890 = 0,1 mol ; 1 triglycéride réagit avec 3 OH⁻.", "n(NaOH) = 0,3 mol."], sEn: ["n(triglyceride) = 89 / 890 = 0.1 mol; 1 triglyceride reacts with 3 OH⁻.", "n(NaOH) = 0.3 mol."] }),
        num({ d: 2, points: 4, fr: "2° Calcule la masse maximale de savon obtenue, en g.", en: "2° Calculate the maximum mass of soap obtained, in g.", ans: 91.8,
          sFr: ["Il se forme 3 × 0,1 = 0,3 mol de stéarate de sodium.", "m = 0,3 × 306 = 91,8 g."], sEn: ["3 × 0.1 = 0.3 mol of sodium stearate form.", "m = 0.3 × 306 = 91.8 g."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.ESTERS", "Situation – La savonnerie artisanale de Bafang (16 points)", "Situation – The Bafang craft soap works (16 marks)",
        "Une coopérative de femmes de Bafang fabrique du savon avec de l'huile de palme et de la soude. Elle traite des lots de 0,5 mol de triglycérides. On donne M(NaOH) = 40 g/mol.",
        "A women's cooperative in Bafang makes soap from palm oil and sodium hydroxide. It processes batches of 0.5 mol of triglycerides. Given M(NaOH) = 40 g/mol.", [
        essay({ d: 2, fr: "Tâche 1 : explique la réaction de saponification et le rôle de l'eau salée ajoutée en fin de fabrication.", en: "Task 1: explain the saponification reaction and the role of the salt water added at the end.", rubric: grid(3, 3, 2),
          sFr: ["Les triglycérides de l'huile (esters) réagissent avec la soude : il se forme du glycérol et des carboxylates de sodium, le savon ; la réaction est lente mais totale à chaud.", "Le savon est peu soluble dans l'eau salée : il se sépare et remonte (relargage), ce qui permet de le récupérer."],
          sEn: ["The oil's triglycerides (esters) react with sodium hydroxide: glycerol and sodium carboxylates, the soap, form; the reaction is slow but complete when hot.", "Soap is poorly soluble in salt water: it separates and rises (salting out), so it can be collected."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : calcule la masse de soude nécessaire pour un lot, en g.", en: "Task 2: calculate the mass of sodium hydroxide needed for one batch, in g.", ans: 60,
          sFr: ["n(NaOH) = 3 × 0,5 = 1,5 mol.", "m = 1,5 × 40 = 60 g."], sEn: ["n(NaOH) = 3 × 0.5 = 1.5 mol.", "m = 1.5 × 40 = 60 g."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "CHI", 3, 120, [
    partA(24, [
      B("FS.CHI.AMINES_AA", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le caractère basique des amines est dû :", en: "1° The basic character of amines is due to:", c: [t("au doublet non liant de l'atome d'azote", "the lone pair on the nitrogen atom"), t("à l'atome d'oxygène", "the oxygen atom"), t("aux liaisons C–H", "the C–H bonds"), t("à un proton libre", "a free proton")], ok: 0,
          sFr: ["Le doublet de N peut capter un proton H⁺."], sEn: ["N's lone pair can accept a proton H⁺."] }),
        mcq({ d: 1, points: 2, fr: "2° La diméthylamine (CH₃)₂NH est une amine :", en: "2° Dimethylamine (CH₃)₂NH is an amine that is:", c: [t("secondaire", "secondary"), t("primaire", "primary"), t("tertiaire", "tertiary"), t("aromatique", "aromatic")], ok: 0,
          sFr: ["L'azote est lié à deux groupes carbonés : amine secondaire."], sEn: ["Nitrogen is bonded to two carbon groups: secondary amine."] }),
        tf({ d: 1, points: 2, fr: "3° Dans un acide α-aminé, les groupes –COOH et –NH₂ sont portés par le même atome de carbone.", en: "3° In an α-amino acid, the –COOH and –NH₂ groups are on the same carbon atom.", ok: true,
          sFr: ["C'est la définition de la position α : vrai."], sEn: ["This is what α position means: true."] }),
        mcq({ d: 1, points: 2, fr: "4° En solution aqueuse, un acide α-aminé existe surtout sous forme :", en: "4° In aqueous solution, an α-amino acid exists mainly as:", c: [t("d'amphion (zwitterion)", "a zwitterion"), t("de molécule neutre non ionisée", "a neutral non-ionised molecule"), t("d'anion seulement", "an anion only"), t("de gaz", "a gas")], ok: 0,
          sFr: ["Le groupe acide cède un proton au groupe basique : H₃N⁺–CHR–COO⁻."], sEn: ["The acid group gives a proton to the basic group: H₃N⁺–CHR–COO⁻."] }),
      ]),
      B("FS.CHI.AMINES_AA", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "La figure ci-dessous donne la représentation de Fischer de l'alanine, CH₃–CH(NH₂)–COOH. On donne M(C) = 12, M(H) = 1, M(O) = 16, M(N) = 14 g/mol.", "The figure below gives the Fischer projection of alanine, CH₃–CH(NH₂)–COOH. Given M(C) = 12, M(H) = 1, M(O) = 16, M(N) = 14 g/mol.", [
        mcq({ d: 1, points: 2, fr: "1° Cette molécule est de configuration :", en: "1° This molecule has the configuration:", c: ["L", "D", t("ni L ni D", "neither L nor D"), t("méso", "meso")], ok: 0,
          sFr: ["COOH en haut, chaîne carbonée en bas : le groupe NH₂ est à gauche, c'est la L-alanine."], sEn: ["COOH at the top, carbon chain at the bottom: the NH₂ group is on the left, so it is L-alanine."] }),
        num({ d: 1, points: 2, fr: "2° Combien d'atomes de carbone asymétriques possède l'alanine ?", en: "2° How many asymmetric carbon atoms does alanine have?", ans: 1,
          sFr: ["Seul le carbone α porte quatre groupes différents (H, CH₃, NH₂, COOH)."], sEn: ["Only the α carbon carries four different groups (H, CH₃, NH₂, COOH)."] }),
        num({ d: 1, points: 2, fr: "3° Calcule la masse molaire de l'alanine C₃H₇NO₂, en g/mol.", en: "3° Calculate the molar mass of alanine C₃H₇NO₂, in g/mol.", ans: 89,
          sFr: ["M = 3 × 12 + 7 + 14 + 2 × 16.", "M = 89 g/mol."], sEn: ["M = 3 × 12 + 7 + 14 + 2 × 16.", "M = 89 g/mol."] }),
        tf({ d: 1, points: 2, fr: "4° Les deux énantiomères de l'alanine sont images l'un de l'autre dans un miroir et non superposables.", en: "4° The two enantiomers of alanine are mirror images of each other and not superimposable.", ok: true,
          sFr: ["Définition de l'énantiomérie : vrai."], sEn: ["Definition of enantiomers: true."] }),
      ], FIG_FISCHER),
      B("FS.CHI.AMINES_AA", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On fait réagir l'alanine (Ala, M = 89 g/mol) et la glycine (Gly, M = 75 g/mol) pour former des dipeptides, sans protéger les groupes fonctionnels.", "Alanine (Ala, M = 89 g/mol) and glycine (Gly, M = 75 g/mol) react to form dipeptides, without protecting the functional groups.", [
        num({ d: 2, points: 4, fr: "1° Combien de dipeptides différents peut-on obtenir ?", en: "1° How many different dipeptides can be obtained?", ans: 4,
          sFr: ["Chaque position peut être occupée par Ala ou Gly : Ala-Ala, Ala-Gly, Gly-Ala, Gly-Gly.", "4 dipeptides."], sEn: ["Each position can be Ala or Gly: Ala-Ala, Ala-Gly, Gly-Ala, Gly-Gly.", "4 dipeptides."] }),
        num({ d: 2, points: 4, fr: "2° Calcule la masse molaire du dipeptide Ala-Gly, en g/mol.", en: "2° Calculate the molar mass of the dipeptide Ala-Gly, in g/mol.", ans: 146,
          sFr: ["La liaison peptidique libère une molécule d'eau (18 g/mol).", "M = 89 + 75 − 18 = 146 g/mol."], sEn: ["The peptide bond releases one water molecule (18 g/mol).", "M = 89 + 75 − 18 = 146 g/mol."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.AMINES_AA", "Situation – Les compléments du sportif (16 points)", "Situation – The athlete's supplements (16 marks)",
        "Un footballeur de Garoua achète des « compléments d'acides aminés ». Son entraîneur lui conseille plutôt de manger des haricots, des arachides, des œufs et du poisson. Pour une expérience, on prépare 250 mL d'une solution de glycine (M = 75 g/mol) à 0,2 mol/L.",
        "A footballer in Garoua buys 'amino acid supplements'. His coach advises him to eat beans, groundnuts, eggs and fish instead. For an experiment, 250 mL of a 0.2 mol/L glycine solution (M = 75 g/mol) are prepared.", [
        essay({ d: 2, fr: "Tâche 1 : explique le lien entre protéines et acides α-aminés, et justifie le conseil de l'entraîneur.", en: "Task 1: explain the link between proteins and α-amino acids, and justify the coach's advice.", rubric: grid(3, 3, 2),
          sFr: ["Les protéines sont des polypeptides : des enchaînements d'acides α-aminés unis par des liaisons peptidiques ; la digestion les hydrolyse en acides aminés.", "Une alimentation variée riche en protéines fournit tous les acides aminés nécessaires, à moindre coût et sans risque de produits douteux."],
          sEn: ["Proteins are polypeptides: chains of α-amino acids joined by peptide bonds; digestion hydrolyses them into amino acids.", "A varied, protein-rich diet supplies all the amino acids needed, more cheaply and without the risk of dubious products."] }),
        num({ d: 1, points: 8, fr: "Tâche 2 : calcule la masse de glycine à dissoudre, en g.", en: "Task 2: calculate the mass of glycine to dissolve, in g.", ans: 3.75,
          sFr: ["n = 0,2 × 0,250 = 0,05 mol.", "m = 0,05 × 75 = 3,75 g."], sEn: ["n = 0.2 × 0.250 = 0.05 mol.", "m = 0.05 × 75 = 3.75 g."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "CHI", 4, 120, [
    partA(24, [
      B("FS.CHI.CINETIQUE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° En général, quand la température augmente, la vitesse d'une réaction :", en: "1° In general, when temperature rises, the rate of a reaction:", c: [t("augmente", "increases"), t("diminue", "decreases"), t("ne change pas", "does not change"), t("s'annule", "becomes zero")], ok: 0,
          sFr: ["La température est un facteur cinétique : les chocs efficaces sont plus nombreux."], sEn: ["Temperature is a kinetic factor: there are more effective collisions."] }),
        tf({ d: 1, points: 2, fr: "2° Un catalyseur accélère une réaction sans être consommé.", en: "2° A catalyst speeds up a reaction without being used up.", ok: true,
          sFr: ["Il est régénéré en fin de réaction et ne modifie pas l'état final : vrai."], sEn: ["It is regenerated at the end and does not change the final state: true."] }),
        mcq({ d: 1, points: 2, fr: "3° La vitesse volumique de formation d'un produit, d'avancement volumique x, est :", en: "3° The volumetric rate of formation of a product with volumetric extent x is:", c: ["v = dx/dt", "v = x × t", "v = x / t toujours", "v = dt/dx"], ok: 0,
          sFr: ["C'est la dérivée de x par rapport au temps : coefficient directeur de la tangente."], sEn: ["It is the derivative of x with respect to time: gradient of the tangent."] }),
        mcq({ d: 1, points: 2, fr: "4° Le temps de demi-réaction est la durée au bout de laquelle :", en: "4° The half-reaction time is the time after which:", c: [t("l'avancement atteint la moitié de sa valeur finale", "the extent reaches half its final value"), t("la réaction s'arrête", "the reaction stops"), t("la vitesse double", "the rate doubles"), t("la température diminue de moitié", "the temperature halves")], ok: 0,
          sFr: ["x(t½) = x_final / 2."], sEn: ["x(t½) = x_final / 2."] }),
      ]),
      B("FS.CHI.CINETIQUE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Le graphique ci-dessous représente l'avancement volumique x d'une réaction en fonction du temps.", "The graph below shows the volumetric extent x of a reaction against time.", [
        num({ d: 1, points: 2, fr: "1° Quelle est la valeur finale de x, en mmol/L ?", en: "1° What is the final value of x, in mmol/L?", ans: 50,
          sFr: ["La courbe tend vers 50 mmol/L."], sEn: ["The curve levels off at 50 mmol/L."] }),
        mcq({ d: 2, points: 2, fr: "2° Le temps de demi-réaction est compris entre :", en: "2° The half-reaction time lies between:", c: [t("5 et 10 min", "5 and 10 min"), t("0 et 5 min", "0 and 5 min"), t("10 et 15 min", "10 and 15 min"), t("20 et 30 min", "20 and 30 min")], ok: 0,
          sFr: ["On cherche x = 25 mmol/L : x vaut 20 à 5 min et 32 à 10 min."], sEn: ["Look for x = 25 mmol/L: x is 20 at 5 min and 32 at 10 min."] }),
        num({ d: 1, points: 2, fr: "3° Calcule la vitesse moyenne de la réaction entre 0 et 10 min, en mmol·L⁻¹·min⁻¹.", en: "3° Calculate the average rate of reaction between 0 and 10 min, in mmol·L⁻¹·min⁻¹.", ans: 3.2,
          sFr: ["v = Δx / Δt = (32 − 0) / 10.", "v = 3,2 mmol·L⁻¹·min⁻¹."], sEn: ["v = Δx / Δt = (32 − 0) / 10.", "v = 3.2 mmol·L⁻¹·min⁻¹."] }),
        mcq({ d: 1, points: 2, fr: "4° La vitesse diminue au cours du temps parce que :", en: "4° The rate decreases over time because:", c: [t("la concentration des réactifs diminue", "the reactant concentration falls"), t("le catalyseur disparaît", "the catalyst disappears"), t("la température augmente", "the temperature rises"), t("le volume augmente", "the volume increases")], ok: 0,
          sFr: ["Les réactifs sont consommés : moins de chocs efficaces par seconde."], sEn: ["Reactants are used up: fewer effective collisions per second."] }),
      ], FIG_CINETIQUE),
      B("FS.CHI.CINETIQUE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "L'eau oxygénée se décompose lentement selon 2 H₂O₂ → 2 H₂O + O₂ ; quelques gouttes de chlorure de fer(III) accélèrent fortement la décomposition. On prend Vm = 24 L/mol.",
        "Hydrogen peroxide decomposes slowly according to 2 H₂O₂ → 2 H₂O + O₂; a few drops of iron(III) chloride speed up the decomposition greatly. Take Vm = 24 L/mol.", [
        mcq({ d: 1, points: 4, fr: "1° Les ions Fe³⁺, dissous dans la solution, réalisent une catalyse :", en: "1° Fe³⁺ ions, dissolved in the solution, provide a catalysis that is:", c: [t("homogène", "homogeneous"), t("hétérogène", "heterogeneous"), t("enzymatique", "enzymatic"), t("photochimique", "photochemical")], ok: 0,
          sFr: ["Catalyseur et réactifs sont dans la même phase (solution) : catalyse homogène."], sEn: ["Catalyst and reactants are in the same phase (solution): homogeneous catalysis."] }),
        num({ d: 2, points: 4, fr: "2° Calcule le volume de dioxygène obtenu par décomposition complète de 0,02 mol d'eau oxygénée, en L.", en: "2° Calculate the volume of oxygen obtained by complete decomposition of 0.02 mol of hydrogen peroxide, in L.", ans: 0.24,
          sFr: ["n(O₂) = 0,02 / 2 = 0,01 mol.", "V = 0,01 × 24 = 0,24 L."], sEn: ["n(O₂) = 0.02 / 2 = 0.01 mol.", "V = 0.01 × 24 = 0.24 L."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.CINETIQUE", "Situation – Le réfrigérateur de la vendeuse (16 points)", "Situation – The trader's fridge (16 marks)",
        "Une vendeuse de jus de bissap de Ngaoundéré remarque que ses jus se gâtent en une journée à 30 °C mais se conservent plusieurs jours au réfrigérateur. On admet que la vitesse des réactions de dégradation est divisée par 2 chaque fois que la température baisse de 10 °C.",
        "A hibiscus-juice seller in Ngaoundéré notices that her juices spoil in a day at 30 °C but keep for several days in the fridge. Assume that the rate of the spoiling reactions halves each time the temperature drops by 10 °C.", [
        essay({ d: 2, fr: "Tâche 1 : explique, à l'aide de la cinétique chimique, pourquoi le froid conserve les aliments.", en: "Task 1: using chemical kinetics, explain why cold preserves food.", rubric: grid(3, 3, 2),
          sFr: ["La dégradation des aliments résulte de réactions chimiques et de l'activité des microbes, toutes ralenties quand la température baisse.", "À basse température, les chocs efficaces entre molécules sont moins nombreux : les réactions sont plus lentes et le jus se garde plus longtemps."],
          sEn: ["Food spoils through chemical reactions and microbial activity, all slowed down when temperature falls.", "At low temperature there are fewer effective collisions between molecules: reactions are slower and the juice keeps longer."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : par combien la vitesse de dégradation est-elle divisée quand on passe de 30 °C à 0 °C ?", en: "Task 2: by what factor is the spoiling rate divided when going from 30 °C to 0 °C?", ans: 8,
          sFr: ["30 °C de baisse = 3 baisses de 10 °C.", "Facteur 2 × 2 × 2 = 8."], sEn: ["A 30 °C drop = 3 drops of 10 °C.", "Factor 2 × 2 × 2 = 8."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "CHI", 5, 120, [
    partA(24, [
      B("CHI.ACIDE_BASE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Selon Brønsted, un acide est une espèce capable de :", en: "1° According to Brønsted, an acid is a species able to:", c: [t("céder un proton H⁺", "give up a proton H⁺"), t("capter un proton", "accept a proton"), t("céder des électrons", "give up electrons"), t("capter des électrons", "accept electrons")], ok: 0,
          sFr: ["Acide : donneur de protons ; base : accepteur de protons."], sEn: ["Acid: proton donor; base: proton acceptor."] }),
        mcq({ d: 1, points: 2, fr: "2° À 25 °C, le produit ionique de l'eau vaut :", en: "2° At 25 °C, the ionic product of water is:", c: ["Ke = 10⁻¹⁴", "Ke = 10⁻⁷", "Ke = 14", "Ke = 1"], ok: 0,
          sFr: ["Ke = [H₃O⁺][OH⁻] = 10⁻¹⁴ à 25 °C."], sEn: ["Ke = [H₃O⁺][OH⁻] = 10⁻¹⁴ at 25 °C."] }),
        tf({ d: 1, points: 2, fr: "3° Un acide fort réagit totalement avec l'eau.", en: "3° A strong acid reacts completely with water.", ok: true,
          sFr: ["Sa dissociation est totale : pH = −log C, vrai."], sEn: ["Its dissociation is complete: pH = −log C, true."] }),
        mcq({ d: 1, points: 2, fr: "4° Le pKa d'un couple acide/base est défini par :", en: "4° The pKa of an acid/base pair is defined by:", c: ["pKa = −log Ka", "pKa = log Ka", "pKa = 1/Ka", "pKa = 14 − Ka"], ok: 0,
          sFr: ["pKa = −log Ka ; plus il est petit, plus l'acide est fort."], sEn: ["pKa = −log Ka; the smaller it is, the stronger the acid."] }),
      ]),
      B("CHI.ACIDE_BASE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)", "On travaille à 25 °C.", "Work at 25 °C.", [
        num({ d: 1, points: 2, fr: "1° Calcule le pH d'une solution d'acide chlorhydrique à 0,01 mol/L.", en: "1° Calculate the pH of a 0.01 mol/L hydrochloric acid solution.", ans: 2,
          sFr: ["Acide fort : [H₃O⁺] = 0,01 mol/L.", "pH = −log 0,01 = 2."], sEn: ["Strong acid: [H₃O⁺] = 0.01 mol/L.", "pH = −log 0.01 = 2."] }),
        num({ d: 1, points: 2, fr: "2° Calcule le pH d'une solution de soude à 0,01 mol/L.", en: "2° Calculate the pH of a 0.01 mol/L sodium hydroxide solution.", ans: 12,
          sFr: ["[OH⁻] = 0,01 mol/L, donc pOH = 2.", "pH = 14 − 2 = 12."], sEn: ["[OH⁻] = 0.01 mol/L, so pOH = 2.", "pH = 14 − 2 = 12."] }),
        num({ d: 2, points: 2, fr: "3° Pour un acide faible peu dissocié, pH = ½(pKa − log C). Calcule le pH d'une solution d'acide éthanoïque à 0,1 mol/L (pKa = 4,8).", en: "3° For a weak, slightly dissociated acid, pH = ½(pKa − log C). Calculate the pH of 0.1 mol/L ethanoic acid (pKa = 4.8).", ans: 2.9, tol: 0.02,
          sFr: ["pH = ½(4,8 − log 0,1) = ½(4,8 + 1).", "pH = 2,9."], sEn: ["pH = ½(4.8 − log 0.1) = ½(4.8 + 1).", "pH = 2.9."] }),
        mcq({ d: 1, points: 2, fr: "4° Une solution de pH 3 a une concentration en ions H₃O⁺ de :", en: "4° A solution of pH 3 has an H₃O⁺ concentration of:", c: ["10⁻³ mol/L", "3 mol/L", "10³ mol/L", "10⁻¹¹ mol/L"], ok: 0,
          sFr: ["[H₃O⁺] = 10⁻ᵖᴴ = 10⁻³ mol/L."], sEn: ["[H₃O⁺] = 10⁻ᵖᴴ = 10⁻³ mol/L."] }),
      ]),
      B("CHI.ACIDE_BASE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "La figure ci-dessous donne les diagrammes de prédominance des couples CH₃COOH/CH₃COO⁻ et NH₄⁺/NH₃.", "The figure below gives the predominance diagrams of the CH₃COOH/CH₃COO⁻ and NH₄⁺/NH₃ pairs.", [
        mcq({ d: 1, points: 2, fr: "1° À pH = 7, l'espèce prédominante du premier couple est :", en: "1° At pH = 7, the predominant species of the first pair is:", c: ["CH₃COO⁻", "CH₃COOH", t("les deux à égalité", "both equally"), "H₃O⁺"], ok: 0,
          sFr: ["pH = 7 > pKa = 4,8 : la base prédomine."], sEn: ["pH = 7 > pKa = 4.8: the base predominates."] }),
        mcq({ d: 1, points: 2, fr: "2° À pH = 7, l'espèce prédominante du second couple est :", en: "2° At pH = 7, the predominant species of the second pair is:", c: ["NH₄⁺", "NH₃", t("les deux à égalité", "both equally"), "OH⁻"], ok: 0,
          sFr: ["pH = 7 < pKa = 9,2 : l'acide NH₄⁺ prédomine."], sEn: ["pH = 7 < pKa = 9.2: the acid NH₄⁺ predominates."] }),
        mcq({ d: 1, points: 2, fr: "3° L'acide le plus fort des deux est :", en: "3° The stronger of the two acids is:", c: ["CH₃COOH", "NH₄⁺", t("ils sont de même force", "they are equally strong"), t("on ne peut pas savoir", "it cannot be known")], ok: 0,
          sFr: ["L'acide le plus fort a le plus petit pKa : 4,8 < 9,2."], sEn: ["The stronger acid has the smaller pKa: 4.8 < 9.2."] }),
        tf({ d: 1, points: 2, fr: "4° À pH = 9,2, [NH₄⁺] = [NH₃].", en: "4° At pH = 9.2, [NH₄⁺] = [NH₃].", ok: true,
          sFr: ["pH = pKa + log([NH₃]/[NH₄⁺]) ; si pH = pKa, le rapport vaut 1 : vrai."], sEn: ["pH = pKa + log([NH₃]/[NH₄⁺]); if pH = pKa, the ratio is 1: true."] }),
      ], FIG_PREDOMINANCE),
    ]),
    partB(16, [
      B("CHI.ACIDE_BASE", "Situation – Le laborantin de Bertoua (16 points)", "Situation – The Bertoua lab technician (16 marks)",
        "Un laborantin dispose d'une solution d'acide chlorhydrique de pH = 2. Il en prélève 10 mL qu'il complète à 1 L avec de l'eau distillée. Un élève remarque qu'une solution d'acide éthanoïque à 0,1 mol/L a un pH de 2,9 alors qu'une solution d'acide chlorhydrique de même concentration a un pH de 1.",
        "A lab technician has a hydrochloric acid solution of pH = 2. He takes 10 mL and makes it up to 1 L with distilled water. A pupil notices that 0.1 mol/L ethanoic acid has a pH of 2.9 while hydrochloric acid of the same concentration has a pH of 1.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule le pH de la solution diluée.", en: "Task 1: calculate the pH of the diluted solution.", ans: 4,
          sFr: ["Dilution par 100 : [H₃O⁺] passe de 10⁻² à 10⁻⁴ mol/L (acide fort).", "pH = 4."], sEn: ["Dilution by 100: [H₃O⁺] goes from 10⁻² to 10⁻⁴ mol/L (strong acid).", "pH = 4."] }),
        essay({ d: 2, fr: "Tâche 2 : explique à l'élève la différence de pH entre les deux acides de même concentration.", en: "Task 2: explain to the pupil the pH difference between the two acids of equal concentration.", rubric: grid(3, 3, 2),
          sFr: ["L'acide chlorhydrique est un acide fort, totalement dissocié : [H₃O⁺] = 0,1 mol/L et pH = 1.", "L'acide éthanoïque est un acide faible, peu dissocié (équilibre avec sa base) : il libère beaucoup moins d'ions H₃O⁺, d'où un pH plus élevé."],
          sEn: ["Hydrochloric acid is a strong acid, fully dissociated: [H₃O⁺] = 0.1 mol/L and pH = 1.", "Ethanoic acid is a weak acid, only slightly dissociated (equilibrium with its base): it releases far fewer H₃O⁺ ions, hence a higher pH."] }),
      ]),
    ]),
  ]),
  seq("CL_TLE", "CHI", 6, 120, [
    partA(24, [
      B("PF.CHI.TAMPONS", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° À l'équivalence d'un dosage acido-basique :", en: "1° At the equivalence point of an acid-base titration:", c: [t("les quantités d'acide et de base introduites sont dans les proportions stœchiométriques", "the amounts of acid and base added are in stoichiometric proportions"), t("le pH vaut toujours 7", "the pH is always 7"), t("l'indicateur est incolore", "the indicator is colourless"), t("la burette est vide", "the burette is empty")], ok: 0,
          sFr: ["Définition de l'équivalence ; le pH n'y vaut 7 que pour un dosage acide fort / base forte."], sEn: ["Definition of equivalence; the pH there is 7 only for a strong acid / strong base titration."] }),
        mcq({ d: 1, points: 2, fr: "2° Une solution tampon :", en: "2° A buffer solution:", c: [t("voit son pH peu varier par dilution modérée ou ajout modéré d'acide ou de base", "keeps its pH nearly constant on moderate dilution or addition of acid or base"), t("a toujours un pH de 7", "always has a pH of 7"), t("est un acide fort", "is a strong acid"), t("ne contient que de l'eau", "contains only water")], ok: 0,
          sFr: ["Mélange d'un acide faible et de sa base conjuguée en quantités voisines."], sEn: ["A mixture of a weak acid and its conjugate base in similar amounts."] }),
        tf({ d: 1, points: 2, fr: "3° À la demi-équivalence du dosage d'un acide faible par une base forte, pH = pKa.", en: "3° At half-equivalence in titrating a weak acid with a strong base, pH = pKa.", ok: true,
          sFr: ["La moitié de l'acide a été transformée en base : [A⁻] = [AH], vrai."], sEn: ["Half of the acid has become base: [A⁻] = [AH], true."] }),
        mcq({ d: 1, points: 2, fr: "4° On choisit un indicateur coloré dont la zone de virage :", en: "4° An indicator is chosen whose colour-change range:", c: [t("contient le pH à l'équivalence", "includes the pH at equivalence"), t("est loin du pH à l'équivalence", "is far from the pH at equivalence"), t("vaut toujours 7", "is always 7"), t("est la plus large possible", "is as wide as possible")], ok: 0,
          sFr: ["Le virage doit se produire dans le saut de pH."], sEn: ["The colour change must occur within the pH jump."] }),
      ]),
      B("FS.CHI.DOSAGE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On dose 20 mL d'une solution d'acide éthanoïque par la soude à 0,1 mol/L. Le graphique ci-dessous donne la courbe obtenue.", "20 mL of ethanoic acid solution are titrated with 0.1 mol/L sodium hydroxide. The graph below gives the curve obtained.", [
        num({ d: 1, points: 2, fr: "1° Quel est le volume de soude versé à l'équivalence, en mL ?", en: "1° What volume of sodium hydroxide is added at equivalence, in mL?", ans: 20,
          sFr: ["Le saut de pH est centré sur 20 mL."], sEn: ["The pH jump is centred on 20 mL."] }),
        num({ d: 1, points: 2, fr: "2° Avec VE = 20 mL, calcule la concentration de l'acide, en mol/L.", en: "2° With VE = 20 mL, calculate the acid concentration, in mol/L.", ans: 0.1,
          sFr: ["À l'équivalence : Ca × Va = Cb × VE.", "Ca = 0,1 × 20 / 20 = 0,1 mol/L."], sEn: ["At equivalence: Ca × Va = Cb × VE.", "Ca = 0.1 × 20 / 20 = 0.1 mol/L."] }),
        num({ d: 1, points: 2, fr: "3° Lis le pKa du couple sur la courbe.", en: "3° Read the pKa of the pair from the curve.", ans: 4.8,
          sFr: ["À la demi-équivalence (10 mL), pH = pKa.", "pKa = 4,8."], sEn: ["At half-equivalence (10 mL), pH = pKa.", "pKa = 4.8."] }),
        mcq({ d: 2, points: 2, fr: "4° Le pH à l'équivalence étant voisin de 8,7, l'indicateur adapté est :", en: "4° The pH at equivalence being about 8.7, the suitable indicator is:", c: [t("la phénolphtaléine (virage 8,2 – 10)", "phenolphthalein (range 8.2 – 10)"), t("l'hélianthine (virage 3,1 – 4,4)", "methyl orange (range 3.1 – 4.4)"), t("le rouge de méthyle (virage 4,2 – 6,2)", "methyl red (range 4.2 – 6.2)"), t("aucun", "none")], ok: 0,
          sFr: ["La zone de virage doit contenir pH ≈ 8,7 : phénolphtaléine."], sEn: ["The range must include pH ≈ 8.7: phenolphthalein."] }),
      ], FIG_TITRAGE),
      B("PF.CHI.TAMPONS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On prépare des mélanges d'acide éthanoïque (pKa = 4,8) et d'éthanoate de sodium. On rappelle pH = pKa + log(n(base) / n(acide)).", "Mixtures of ethanoic acid (pKa = 4.8) and sodium ethanoate are prepared. Recall pH = pKa + log(n(base) / n(acid)).", [
        num({ d: 1, points: 4, fr: "1° Calcule le pH d'un mélange de 0,05 mol d'acide et de 0,05 mol d'éthanoate.", en: "1° Calculate the pH of a mixture of 0.05 mol of acid and 0.05 mol of ethanoate.", ans: 4.8,
          sFr: ["n(base) / n(acide) = 1, donc log = 0.", "pH = pKa = 4,8."], sEn: ["n(base) / n(acid) = 1, so log = 0.", "pH = pKa = 4.8."] }),
        num({ d: 2, points: 4, fr: "2° Calcule le pH d'un mélange de 0,1 mol d'acide et de 0,05 mol d'éthanoate, arrondi au dixième.", en: "2° Calculate the pH of a mixture of 0.1 mol of acid and 0.05 mol of ethanoate, to one decimal place.", ans: 4.5, tol: 0.01,
          sFr: ["pH = 4,8 + log(0,05 / 0,1) = 4,8 + log 0,5.", "pH = 4,8 − 0,30 ≈ 4,5."], sEn: ["pH = 4.8 + log(0.05 / 0.1) = 4.8 + log 0.5.", "pH = 4.8 − 0.30 ≈ 4.5."] }),
      ]),
    ]),
    partB(16, [
      B("FS.CHI.DOSAGE", "Situation – Le vinaigre du marché (16 points)", "Situation – The market vinegar (16 marks)",
        "Un élève veut vérifier la concentration d'un vinaigre vendu au marché. Il le dilue 10 fois, puis dose 10 mL de la solution diluée par la soude à 0,1 mol/L avec le montage ci-dessous : l'équivalence est obtenue pour 8,5 mL. On donne M(CH₃COOH) = 60 g/mol.",
        "A pupil wants to check the concentration of a vinegar sold at the market. He dilutes it 10 times, then titrates 10 mL of the diluted solution with 0.1 mol/L sodium hydroxide using the set-up below: equivalence is reached at 8.5 mL. Given M(CH₃COOH) = 60 g/mol.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la concentration en acide éthanoïque du vinaigre commercial, en mol/L.", en: "Task 1: calculate the ethanoic acid concentration of the commercial vinegar, in mol/L.", ans: 0.85,
          sFr: ["Solution diluée : C = 0,1 × 8,5 / 10 = 0,085 mol/L.", "Vinaigre : 0,085 × 10 = 0,85 mol/L."], sEn: ["Diluted solution: C = 0.1 × 8.5 / 10 = 0.085 mol/L.", "Vinegar: 0.085 × 10 = 0.85 mol/L."] }),
        num({ d: 1, points: 8, fr: "Tâche 2 : avec 0,85 mol/L, calcule la masse d'acide éthanoïque par litre de vinaigre, en g/L.", en: "Task 2: with 0.85 mol/L, calculate the mass of ethanoic acid per litre of vinegar, in g/L.", ans: 51,
          sFr: ["Cm = C × M.", "Cm = 0,85 × 60 = 51 g/L."], sEn: ["Cm = C × M.", "Cm = 0.85 × 60 = 51 g/L."] }),
      ], FIG_DOSAGE),
    ]),
  ]),
];

export const PAPERS_SEQ_SCI_2: PaperSeed[] = [...PHY_1ERE, ...CHI_1ERE, ...SVT_1ERE, ...PHY_TLE, ...SVT_TLE, ...CHI_TLE];
