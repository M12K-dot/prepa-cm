// Épreuves de séquence des matières scientifiques, partie 1 : 4e (PCT S4-S6, SVTEEHB S4-S6), 3e (SVTEEHB S4-S6),
// 2nde (physique S4-S6, chimie S4-S6, SVTEEHB S1-S6). Progression de docs/sources/programmes.md, format de l'examen de
// la classe en plus court (docs/sources/examens.md). Suite : content-papers-seq-sci-2.mts (1ère, Tle) et -3.mts (INFO).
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

const CLS: Record<string, [string, string]> = { CL_4E: ["4e", "4e"], CL_3E: ["3e", "3e"], CL_2NDE: ["2nde", "2nde"] };
const SUBJ: Record<string, Record<string, [string, string]>> = {
  CL_4E: { PHY: ["Physique, chimie et technologie", "Physics, chemistry and technology"], SVT: ["SVTEEHB", "Biology and earth sciences"] },
  CL_3E: { SVT: ["SVTEEHB", "Biology and earth sciences"] },
  CL_2NDE: { PHY: ["Physique", "Physics"], CHI: ["Chimie", "Chemistry"], SVT: ["SVTEEHB", "Biology and earth sciences"] },
};

const seq = (cls: string, subject: string, k: number, durationMin: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `seq-${cls.toLowerCase()}-${subject.toLowerCase()}-s${k}`, exam: cls, subject, kind: "SEQUENCE", sequence: k, durationMin,
    titleFr: `${SUBJ[cls][subject][0]} ${CLS[cls][0]} – Épreuve de la séquence ${k}`,
    titleEn: `${SUBJ[cls][subject][1]} ${CLS[cls][1]} – Sequence ${k} test`,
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

// ─── Figures fixes ───────────────────────────────────────────────────────────────────────────────────────────────
const dyna = (x: number, label: string) =>
  ln(x, 10, x, 24) + `<rect x="${x - 14}" y="24" width="28" height="80" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  [40, 55, 70, 85].map((y) => ln(x - 6, y, x + 6, y)).join("") + ln(x, 104, x, 150) + tx(x + 24, 68, label, "start", ` font-weight="bold"`);
const FIG_ARCHIMEDE = fig(svg(440, 250,
  dyna(110, "5 N") + `<rect x="90" y="150" width="40" height="40" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>` + tx(110, 232, "(a) dans l'air") +
  dyna(320, "3 N") + `<rect x="255" y="125" width="130" height="95" fill="#ecfdf5" stroke="${INK}" stroke-width="1.5"/>` + ln(255, 140, 385, 140, ` stroke-dasharray="4 3"`) +
  `<rect x="300" y="150" width="40" height="40" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>` + tx(370, 210, "eau", "end") + tx(320, 240, "(b) dans l'eau")),
  "Un même solide est suspendu à un dynamomètre : (a) dans l'air, le dynamomètre indique 5 N ; (b) complètement immergé dans l'eau d'un bécher, il indique 3 N.",
  "The same solid hangs from a spring balance: (a) in air, the balance reads 5 N; (b) fully immersed in the water of a beaker, it reads 3 N.");

const FIG_COMBUSTION = fig(svg(440, 250, ARROW +
  `<rect x="150" y="60" width="140" height="170" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>` + `<rect x="140" y="48" width="160" height="14" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  ln(220, 20, 220, 175) + `<path d="M200,175 L240,175 L232,188 L208,188 Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<circle cx="214" cy="170" r="5" fill="${HI}"/><circle cx="225" cy="168" r="5" fill="${HI}"/>` +
  tx(220, 115, "dioxygène") + arrow(300, 172, 245, 172) + tx(305, 168, "charbon", "start") + tx(305, 184, "incandescent", "start") +
  arrow(300, 30, 224, 30) + tx(305, 34, "têt à combustion", "start")),
  "Un morceau de charbon de bois incandescent (carbone), posé dans un têt à combustion, est introduit dans un flacon rempli de dioxygène et fermé par un couvercle.",
  "A glowing piece of charcoal (carbon), held in a deflagrating spoon, is lowered into a jar full of oxygen closed by a lid.");

// Bloc 60 × 20 × 30 mm en perspective cavalière (angle 45°, coefficient de réduction 0,5) à l'échelle 2 px/mm :
// face avant 120 × 40 px, fuyantes 30 mm × 0,5 = 15 mm = 30 px, soit un décalage de 21,2 px en x et en y.
const FIG_CAVALIERE = fig(svg(440, 200,
  `<polygon points="80,80 200,80 221.2,58.8 101.2,58.8" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  `<polygon points="200,80 221.2,58.8 221.2,98.8 200,120" fill="${PALE}" stroke="${INK}" stroke-width="2"/>` +
  `<rect x="80" y="80" width="120" height="40" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  tx(140, 142, "60") + tx(66, 104, "20", "end") + tx(226, 64, "30", "start") +
  `<path d="M235,80 A14,14 0 0 0 231,70" fill="none" stroke="${HI}" stroke-width="1.5"/>` + ln(221.2, 80, 260, 80, ` stroke-dasharray="3 3"`) + tx(262, 78, "45°", "start") +
  tx(300, 150, "cotes en mm", "start")),
  "Bloc parallélépipédique dessiné en perspective cavalière : face avant de 60 mm sur 20 mm, profondeur réelle 30 mm, fuyantes inclinées à 45°.",
  "Rectangular block drawn in oblique (cavalier) projection: front face 60 mm by 20 mm, real depth 30 mm, receding lines at 45°.");

const FIG_DIARRHEE = fig(bars({ labels: ["2019", "2020", "2021", "2022"], v: [48, 45, 20, 12], y: [0, 50, 10], yl: "Cas de diarrhée par an", xl: "Année" }),
  "Diagramme en bâtons des cas de diarrhée dans un village : 48 en 2019, 45 en 2020, 20 en 2021 (mise en service d'un forage) et 12 en 2022.",
  "Bar chart of diarrhoea cases in a village: 48 in 2019, 45 in 2020, 20 in 2021 (a borehole is opened) and 12 in 2022.");

const FIG_POISSONS = fig(chart({ x: [0, 5, 1], y: [0, 30, 5], xl: "Distance au rejet de l'usine (km)", yl: "Poissons pour 100 m²", s: [[[0, 2], [1, 5], [2, 12], [3, 20], [4, 24], [5, 25]]] }),
  "Courbe du nombre de poissons pour 100 m² en fonction de la distance au rejet d'une usine : 2 à 0 km, 5 à 1 km, 12 à 2 km, 20 à 3 km, 24 à 4 km et 25 à 5 km.",
  "Graph of the number of fish per 100 m² against distance from a factory outlet: 2 at 0 km, 5 at 1 km, 12 at 2 km, 20 at 3 km, 24 at 4 km and 25 at 5 km.");

const FIG_RESEAU_4E = fig(boxes(440, 240, [
  { id: "h", x: 90, y: 210, label: "Herbe", hi: true }, { id: "m", x: 330, y: 210, label: "Maïs", hi: true },
  { id: "c", x: 150, y: 145, label: "Criquet" }, { id: "a", x: 55, y: 45, label: "Aulacode" }, { id: "p", x: 330, y: 110, label: "Poule" },
  { id: "l", x: 170, y: 75, label: "Lézard" }, { id: "s", x: 250, y: 25, label: "Serpent" },
], [["h", "c"], ["h", "a"], ["m", "c"], ["m", "p"], ["c", "p"], ["c", "l"], ["l", "s"], ["p", "s"], ["a", "s"]]),
  "Réseau trophique : l'herbe est mangée par le criquet et l'aulacode ; le maïs par le criquet et la poule ; le criquet par la poule et le lézard ; le lézard, la poule et l'aulacode par le serpent. Les flèches signifient « est mangé par ».",
  "Food web: grass is eaten by the grasshopper and the grasscutter; maize by the grasshopper and the hen; the grasshopper by the hen and the lizard; the lizard, the hen and the grasscutter by the snake. Arrows mean 'is eaten by'.");

const FIG_REFLEXE = fig(boxes(440, 180, [
  { id: "1", x: 70, y: 40, label: "1 : peau", hi: true }, { id: "2", x: 220, y: 40, label: "2" }, { id: "3", x: 370, y: 95, label: "3" },
  { id: "4", x: 220, y: 150, label: "4" }, { id: "5", x: 70, y: 150, label: "5 : muscle", hi: true },
], [["1", "2"], ["2", "3"], ["3", "4"], ["4", "5"]]),
  "Arc réflexe en cinq éléments parcourus dans l'ordre 1 → 2 → 3 → 4 → 5 : 1 est la peau (récepteur), 5 le muscle (effecteur) ; 2, 3 et 4 sont à identifier.",
  "Reflex arc with five elements in the order 1 → 2 → 3 → 4 → 5: 1 is the skin (receptor), 5 the muscle (effector); 2, 3 and 4 are to be identified.");

const sq = (x: number, y: number, fill = "#fff") => `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
const ci = (x: number, y: number, fill = "#fff") => `<circle cx="${x}" cy="${y}" r="15" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
const FIG_PEDIGREE = fig(svg(440, 220,
  tx(20, 54, "I", "start", ` font-weight="bold"`) + tx(20, 154, "II", "start", ` font-weight="bold"`) +
  sq(160, 50) + ci(280, 50) + ln(175, 50, 265, 50) + ln(220, 50, 220, 100) + ln(110, 100, 330, 100) +
  ln(110, 100, 110, 135) + ln(220, 100, 220, 135) + ln(330, 100, 330, 135) + sq(110, 150) + ci(220, 150, HI) + sq(330, 150) +
  tx(160, 82, "1") + tx(280, 82, "2") + tx(110, 182, "1") + tx(220, 182, "2") + tx(330, 182, "3") +
  sq(310, 205, HI).replace('width="30" height="30"', 'width="14" height="14"').replace(`x="295" y="190"`, `x="300" y="198"`) + tx(322, 210, "atteint (albinos)", "start")),
  "Arbre généalogique : génération I, un homme (I1) et une femme (I2) non atteints ; génération II, leurs enfants : un garçon non atteint (II1), une fille albinos (II2, symbole plein) et un garçon non atteint (II3).",
  "Pedigree: generation I, an unaffected man (I1) and an unaffected woman (I2); generation II, their children: an unaffected boy (II1), an albino girl (II2, filled symbol) and an unaffected boy (II3).");

const FIG_FORET = fig(chart({ x: [1990, 2020, 10], y: [0, 100, 20], xl: "Année", yl: "Forêt (milliers d'hectares)", s: [[[1990, 80], [2000, 70], [2010, 58], [2020, 45]]] }),
  "Évolution de la surface forestière d'une commune : 80 000 ha en 1990, 70 000 ha en 2000, 58 000 ha en 2010 et 45 000 ha en 2020.",
  "Change in the forest area of a council: 80,000 ha in 1990, 70,000 ha in 2000, 58,000 ha in 2010 and 45,000 ha in 2020.");

// Réfraction air → eau : i = 45°, n = 1,33, donc sin r = 0,7071 / 1,33 = 0,532 et r ≈ 32,1° ; rayons de 110 px depuis I (220 ; 130).
const FIG_REFRACTION = fig(svg(440, 250,
  `<rect x="20" y="130" width="400" height="110" fill="#ecfdf5"/>` + ln(20, 130, 420, 130) + ln(220, 20, 220, 240, ` stroke-dasharray="5 4"`) +
  ln(142.2, 52.2, 220, 130, ` stroke-width="2.5"`) + ln(220, 130, 297.8, 52.2, ` stroke-dasharray="2 3"`) + `<line x1="220" y1="130" x2="278.5" y2="223.2" stroke="${HI}" stroke-width="2.5"/>` +
  tx(196, 80, "i") + tx(240, 190, "r") + tx(30, 120, "air", "start") + tx(30, 230, "eau (n = 1,33)", "start") + tx(226, 146, "I", "start") + tx(300, 48, "rayon réfléchi", "start") + tx(130, 46, "S", "end")),
  "Un rayon lumineux SI arrive de l'air sur la surface de l'eau au point I sous l'incidence i = 45° ; il se réfléchit partiellement et se réfracte dans l'eau (indice 1,33) en se rapprochant de la normale (en pointillés).",
  "A light ray SI travels from air onto the water surface at I with angle of incidence i = 45°; it is partly reflected and is refracted into the water (index 1.33), bending towards the normal (dashed).");

// Demi-cylindre de verre : rayon radial vers le centre O (220 ; 150) avec i = 50° ; points à 110 px : (135,7 ; 220,7) et (304,3 ; 220,7).
const FIG_DEMI_DISQUE = fig(svg(440, 280,
  `<path d="M110,150 A110,110 0 0 0 330,150 Z" fill="#ecfdf5" stroke="${INK}" stroke-width="2"/>` + ln(220, 30, 220, 270, ` stroke-dasharray="5 4"`) +
  `<line x1="135.7" y1="220.7" x2="220" y2="150" stroke="${HI}" stroke-width="2.5"/>` + `<line x1="220" y1="150" x2="304.3" y2="220.7" stroke="${HI}" stroke-width="2.5"/>` +
  tx(205, 195, "i") + tx(226, 145, "O", "start") + tx(40, 100, "air", "start") + tx(335, 220, "verre (n = 1,5)", "start")),
  "Demi-cylindre de verre d'indice 1,5 entouré d'air. Un rayon entre par la face courbe en direction du centre O et arrive sur la face plane sous l'incidence i = 50° ; il est entièrement réfléchi dans le verre.",
  "Glass half-cylinder of index 1.5 surrounded by air. A ray enters through the curved face towards the centre O and meets the flat face at an angle of incidence i = 50°; it is totally reflected inside the glass.");

const res = (x: number, y: number, label: string, ly = y - 14) => `<rect x="${x}" y="${y - 8}" width="60" height="16" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + tx(x + 30, ly, label);
const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${INK}"/>`;
const gen = (x: number, y: number, label: string) =>
  `<rect x="${x - 14}" y="${y - 12}" width="28" height="24" fill="#fff"/>` + ln(x - 14, y - 4, x + 14, y - 4, ` stroke-width="3"`) + ln(x - 8, y + 4, x + 8, y + 4, ` stroke-width="3"`) + tx(x + 20, y + 4, label, "start");
const FIG_RESISTORS = fig(svg(440, 250, ARROW +
  ln(60, 60, 250, 60) + ln(250, 60, 250, 130) + ln(250, 60, 390, 60) + ln(250, 130, 390, 130) + ln(390, 60, 390, 130) + ln(390, 60, 420, 60) +
  ln(420, 60, 420, 220) + ln(420, 220, 60, 220) + ln(60, 220, 60, 60) +
  res(120, 60, "R1 = 4 Ω") + res(290, 60, "R2 = 6 Ω") + res(290, 130, "R3 = 12 Ω", 156) + dot(250, 60) + dot(390, 60) + tx(250, 50, "A") + tx(390, 50, "B") +
  gen(60, 140, "E = 12 V") + arrow(90, 210, 130, 210) + tx(110, 204, "I")),
  "Circuit : un générateur de tension E = 12 V alimente un résistor R1 = 4 Ω en série avec l'association en dérivation, entre A et B, de R2 = 6 Ω et de R3 = 12 Ω. I est l'intensité délivrée par le générateur.",
  "Circuit: a 12 V voltage source supplies a resistor R1 = 4 Ω in series with the parallel combination, between A and B, of R2 = 6 Ω and R3 = 12 Ω. I is the current delivered by the source.");

const lamp = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + ln(x - 8, y - 8, x + 8, y + 8) + ln(x - 8, y + 8, x + 8, y - 8);
const FIG_LAMPE = fig(svg(440, 220,
  ln(60, 60, 380, 60) + ln(380, 60, 380, 180) + ln(380, 180, 60, 180) + ln(60, 180, 60, 60) +
  res(150, 60, "R") + `<rect x="268" y="48" width="24" height="24" fill="#fff"/>` + lamp(280, 60) + tx(280, 36, "L (6 V ; 3 W)") + gen(60, 120, "E = 9 V")),
  "Circuit série : une pile de 9 V, un résistor de résistance R et une lampe L portant l'indication « 6 V ; 3 W ».",
  "Series circuit: a 9 V battery, a resistor of resistance R and a lamp L marked '6 V; 3 W'.");

const FIG_TRANSISTOR = fig(svg(440, 260, ARROW +
  ln(80, 40, 400, 40) + ln(80, 40, 80, 130) + ln(80, 130, 110, 130) + res(110, 130, "RB", 116) + ln(170, 130, 236, 130) +
  `<circle cx="252" cy="130" r="26" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` + ln(236, 112, 236, 148, ` stroke-width="3"`) +
  ln(236, 122, 262, 106) + ln(262, 106, 262, 72) + lamp(262, 60) + ln(262, 48, 262, 40) +
  arrow(236, 138, 260, 153) + ln(262, 154, 262, 230) + ln(262, 230, 400, 230) + ln(400, 40, 400, 230) + gen(400, 135, "") + tx(420, 139, "9 V", "start") +
  tx(228, 126, "B", "end") + tx(270, 102, "C", "start") + tx(270, 166, "E", "start") + tx(290, 64, "lampe", "start") + tx(200, 122, "IB") + tx(276, 88, "IC", "start")),
  "Montage à transistor NPN : la base B est reliée au pôle + par le résistor RB ; la lampe est placée entre le pôle + et le collecteur C ; l'émetteur E est relié au pôle − d'une alimentation de 9 V.",
  "NPN transistor circuit: the base B is connected to the + terminal through resistor RB; the lamp is between the + terminal and the collector C; the emitter E is connected to the − terminal of a 9 V supply.");

const FIG_NAND = fig(svg(440, 200,
  ln(40, 80, 120, 80) + ln(40, 120, 120, 120) + tx(30, 84, "A", "end") + tx(30, 124, "B", "end") +
  `<path d="M120,70 L150,70 A30,30 0 0 1 150,130 L120,130 Z" fill="#fff" stroke="${INK}" stroke-width="2"/>` + tx(143, 104, "ET") +
  ln(180, 100, 220, 100) + `<path d="M220,80 L220,120 L254,100 Z" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  `<circle cx="259" cy="100" r="5" fill="#fff" stroke="${INK}" stroke-width="2"/>` + tx(232, 104, "1") + ln(264, 100, 340, 100) + tx(350, 104, "S", "start") + tx(237, 150, "porte NON")),
  "Circuit logique : les entrées A et B attaquent une porte ET, dont la sortie attaque une porte NON ; la sortie de la porte NON est S.",
  "Logic circuit: inputs A and B feed an AND gate, whose output feeds a NOT gate; the output of the NOT gate is S.");

const FIG_ANALYSE = fig(boxes(460, 120, [
  { id: "a", x: 78, y: 50, label: "Combustion (CuO)", w: 140, hi: true }, { id: "b", x: 230, y: 50, label: "Tube A : CaCl₂", w: 130 },
  { id: "c", x: 385, y: 50, label: "Tube B : potasse", w: 130 },
], [["a", "b"], ["b", "c"]], tx(78, 92, "échantillon chauffé") + tx(230, 92, "retient l'eau") + tx(385, 92, "retient le CO₂")),
  "Montage d'analyse élémentaire : l'échantillon est brûlé sur de l'oxyde de cuivre chauffé ; les gaz traversent le tube A (chlorure de calcium, qui retient l'eau) puis le tube B (potasse, qui retient le dioxyde de carbone).",
  "Elemental analysis set-up: the sample is burnt over heated copper oxide; the gases pass through tube A (calcium chloride, which absorbs water) then tube B (potassium hydroxide, which absorbs carbon dioxide).");

const tube = (x: number, label: string, result: string, ppt: boolean) =>
  `<path d="M${x - 14},40 L${x - 14},170 A14,14 0 0 0 ${x + 14},170 L${x + 14},40" fill="#fff" stroke="${INK}" stroke-width="2"/>` +
  `<path d="M${x - 13},110 L${x - 13},170 A13,13 0 0 0 ${x + 13},170 L${x + 13},110 Z" fill="#ecfdf5"/>` +
  (ppt ? [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${x - 7 + (i % 3) * 7}" cy="${168 + Math.floor(i / 3) * 7}" r="3" fill="${HI}"/>`).join("") : "") +
  tx(x, 30, label, "middle", ` font-weight="bold"`) + tx(x, 210, result);
const FIG_TUBES = fig(svg(440, 230,
  tube(70, "T1", "bleu", true) + tube(170, "T2", "vert", true) + tube(270, "T3", "rouille", true) + tube(370, "T4", "aucun", false)),
  "Quatre tubes contenant des solutions inconnues, après ajout de soude : précipité bleu dans T1, vert dans T2, couleur rouille dans T3, aucun précipité dans T4.",
  "Four tubes of unknown solutions after adding sodium hydroxide: blue precipitate in T1, green in T2, rust-coloured in T3, no precipitate in T4.");

const PT: [string, number, number, number][] = [["H", 1, 0, 0], ["He", 2, 7, 0], ["Li", 3, 0, 1], ["Be", 4, 1, 1], ["B", 5, 2, 1], ["C", 6, 3, 1], ["N", 7, 4, 1], ["O", 8, 5, 1], ["F", 9, 6, 1], ["Ne", 10, 7, 1],
  ["Na", 11, 0, 2], ["Mg", 12, 1, 2], ["Al", 13, 2, 2], ["Si", 14, 3, 2], ["P", 15, 4, 2], ["S", 16, 5, 2], ["Cl", 17, 6, 2], ["Ar", 18, 7, 2]];
const FIG_PERIODIQUE = fig(svg(440, 190,
  ["1", "2", "13", "14", "15", "16", "17", "18"].map((g, i) => tx(56 + i * 50, 20, g, "middle", ` font-weight="bold"`)).join("") +
  ["1", "2", "3"].map((p, i) => tx(18, 58 + i * 50, p, "middle", ` font-weight="bold"`)).join("") +
  PT.map(([s, z, c, r]) => `<rect x="${32 + c * 50}" y="${30 + r * 50}" width="48" height="48" fill="${c === 7 ? PALE : "#fff"}" stroke="${INK}" stroke-width="1.2"/>` +
    tx(36 + c * 50, 44 + r * 50, String(z), "start", ` font-size="12"`) + tx(56 + c * 50, 66 + r * 50, s, "middle", ` font-size="14" font-weight="bold"`)).join("")),
  "Extrait de la classification périodique : périodes 1 à 3 et groupes 1, 2, 13 à 18, avec le numéro atomique de chaque élément (H 1, He 2, Li 3, Be 4, B 5, C 6, N 7, O 8, F 9, Ne 10, Na 11, Mg 12, Al 13, Si 14, P 15, S 16, Cl 17, Ar 18).",
  "Extract of the periodic table: periods 1 to 3 and groups 1, 2, 13 to 18, with each element's atomic number (H 1, He 2, Li 3, Be 4, B 5, C 6, N 7, O 8, F 9, Ne 10, Na 11, Mg 12, Al 13, Si 14, P 15, S 16, Cl 17, Ar 18).");

const FIG_CELLULE = fig(svg(440, 220,
  `<rect x="120" y="30" width="210" height="160" fill="#fff" stroke="${INK}" stroke-width="4"/>` + `<rect x="127" y="37" width="196" height="146" fill="#fff" stroke="${INK}" stroke-width="1"/>` +
  `<ellipse cx="205" cy="115" rx="62" ry="48" fill="#f1f5f9" stroke="${INK}" stroke-width="1.2"/>` +
  `<circle cx="287" cy="78" r="18" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="291" cy="80" r="5" fill="${INK}"/>` +
  [[150, 55], [148, 168], [292, 162], [255, 172], [300, 128]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="${PALE}" stroke="${HI}" stroke-width="1.5"/>`).join("") +
  ln(60, 45, 120, 45) + tx(52, 49, "1", "end") + ln(60, 100, 127, 100) + tx(52, 104, "2", "end") + ln(60, 150, 165, 135) + tx(52, 154, "4", "end") +
  ln(380, 70, 298, 76) + tx(388, 74, "3", "start") + ln(380, 165, 301, 162) + tx(388, 169, "5", "start")),
  "Schéma d'une cellule observée au microscope : 1 enveloppe épaisse externe, 2 fine enveloppe interne, 3 corps sphérique avec un nucléole, 4 grande poche centrale, 5 petits organites verts en forme de grains.",
  "Drawing of a cell seen under the microscope: 1 thick outer envelope, 2 thin inner envelope, 3 round body with a nucleolus, 4 large central sac, 5 small green grain-shaped organelles.");

const FIG_OSMOSE = fig(chart({ x: [0, 0.5, 0.1], y: [-10, 15, 5], xl: "Concentration en saccharose (mol/L)", yl: "Variation de masse (%)", s: [[[0, 12], [0.1, 6], [0.2, 1], [0.3, -4], [0.4, -8], [0.5, -10]]] }),
  "Variation de masse (en %) de fragments de pomme de terre après une heure dans des solutions de saccharose : +12 % à 0 mol/L, +6 % à 0,1, +1 % à 0,2, −4 % à 0,3, −8 % à 0,4 et −10 % à 0,5 mol/L.",
  "Change in mass (%) of potato pieces after one hour in sucrose solutions: +12% at 0 mol/L, +6% at 0.1, +1% at 0.2, −4% at 0.3, −8% at 0.4 and −10% at 0.5 mol/L.");

const FIG_ADN = fig(chart({ x: [0, 24, 6], y: [0, 5, 1], xl: "Temps (h)", yl: "Quantité d'ADN par cellule (u.a.)", s: [[[0, 2], [6, 2], [12, 4], [18, 4], [18, 2], [24, 2]]] }),
  "Quantité d'ADN par cellule en fonction du temps : 2 unités de 0 à 6 h, augmentation régulière jusqu'à 4 unités à 12 h, palier à 4 jusqu'à 18 h, chute brutale à 2 unités à 18 h, puis 2 unités jusqu'à 24 h.",
  "DNA content per cell against time: 2 units from 0 to 6 h, steady rise to 4 units at 12 h, plateau at 4 until 18 h, sudden drop to 2 units at 18 h, then 2 units until 24 h.");

const FIG_O2_LUMIERE = fig(chart({ x: [0, 25, 5], y: [-5, 15, 5], xl: "Éclairement (klux)", yl: "Dioxygène dégagé (mL/h)", s: [[[0, -2], [5, 4], [10, 9], [15, 12], [20, 13], [25, 13]]] }),
  "Dioxygène dégagé par une plante aquatique en fonction de l'éclairement : −2 mL/h à 0 klux, 4 à 5 klux, 9 à 10 klux, 12 à 15 klux, puis 13 mL/h à 20 et 25 klux.",
  "Oxygen given off by a water plant against light intensity: −2 mL/h at 0 klux, 4 at 5 klux, 9 at 10 klux, 12 at 15 klux, then 13 mL/h at 20 and 25 klux.");

const FIG_COUPE = fig(svg(440, 250,
  `<rect x="30" y="190" width="300" height="40" fill="#e2e8f0" stroke="${INK}" stroke-width="1.5"/>` + `<rect x="30" y="150" width="300" height="40" fill="#f8fafc" stroke="${INK}" stroke-width="1.5"/>` +
  `<rect x="30" y="110" width="300" height="40" fill="#e2e8f0" stroke="${INK}" stroke-width="1.5"/>` + `<rect x="30" y="70" width="300" height="40" fill="#fff" stroke="${INK}" stroke-width="1.5"/>` +
  `<polygon points="200,230 222,230 232,110 210,110" fill="${PALE}" stroke="${HI}" stroke-width="2"/>` +
  tx(345, 94, "D : sable", "start") + tx(345, 134, "C : calcaire", "start") + tx(345, 174, "B : argile", "start") + tx(345, 214, "A : grès", "start") +
  tx(226, 60, "F : basalte") + ln(226, 64, 226, 108, ` stroke-dasharray="3 3"`) + tx(30, 60, "surface", "start")),
  "Coupe géologique : de bas en haut, couches horizontales A (grès), B (argile), C (calcaire) et D (sable). Un filon de basalte F traverse A, B et C mais s'arrête sous la couche D.",
  "Geological section: from bottom to top, horizontal layers A (sandstone), B (clay), C (limestone) and D (sand). A basalt dyke F cuts through A, B and C but stops beneath layer D.");

const FIG_RESEAU_WAZA = fig(boxes(440, 220, [
  { id: "h", x: 120, y: 195, label: "Herbe", hi: true }, { id: "a", x: 340, y: 195, label: "Acacia", hi: true },
  { id: "c", x: 50, y: 125, label: "Criquet" }, { id: "k", x: 200, y: 125, label: "Cob (antilope)" }, { id: "g", x: 360, y: 125, label: "Girafe" },
  { id: "p", x: 60, y: 60, label: "Pintade" }, { id: "l", x: 280, y: 30, label: "Lion" }, { id: "j", x: 90, y: 20, label: "Chacal" },
], [["h", "c"], ["h", "k"], ["a", "g"], ["c", "p"], ["p", "j"], ["k", "l"], ["g", "l"]]),
  "Réseau trophique d'une savane : l'herbe est mangée par le criquet et le cob ; l'acacia par la girafe ; le criquet par la pintade ; la pintade par le chacal ; le cob et la girafe par le lion. Les flèches signifient « est mangé par ».",
  "Savanna food web: grass is eaten by the grasshopper and the kob; the acacia by the giraffe; the grasshopper by the guinea fowl; the guinea fowl by the jackal; the kob and the giraffe by the lion. Arrows mean 'is eaten by'.");

// ─── 4e : physique, chimie et technologie (A 12 + B 8, 1 h) ─────────────────────────────────────────────────────
const PHY_4E: PaperSeed[] = [
  seq("CL_4E", "PHY", 4, 60, [
    partA(12, [
      B("PF.PHY.ARCHIMEDE_4E", "Exercice 1 – Poussée d'Archimède (6 points)", "Exercise 1 – Upthrust (6 marks)",
        "La figure ci-dessous montre un même solide suspendu à un dynamomètre, dans l'air puis complètement immergé dans l'eau. On prend g = 10 N/kg et la masse volumique de l'eau ρ = 1 000 kg/m³.",
        "The figure below shows the same solid hanging from a spring balance, in air and then fully immersed in water. Take g = 10 N/kg and the density of water ρ = 1,000 kg/m³.", [
        num({ d: 1, points: 2, fr: "1° Calcule la valeur de la poussée d'Archimède exercée par l'eau sur le solide, en N.", en: "1° Calculate the upthrust exerted by the water on the solid, in N.", ans: 2,
          sFr: ["Poussée = poids dans l'air − poids apparent dans l'eau.", "PA = 5 − 3 = 2 N."], sEn: ["Upthrust = weight in air − apparent weight in water.", "U = 5 − 3 = 2 N."] }),
        mcq({ d: 1, points: 1, fr: "2° La poussée d'Archimède est une force :", en: "2° The upthrust is a force that is:", c: [t("verticale, dirigée vers le haut", "vertical, pointing upwards"), t("verticale, dirigée vers le bas", "vertical, pointing downwards"), t("horizontale", "horizontal"), t("sans direction précise", "without a definite direction")], ok: 0,
          sFr: ["Le liquide pousse le corps immergé verticalement vers le haut."], sEn: ["The liquid pushes the immersed body vertically upwards."] }),
        num({ d: 2, points: 2, fr: "3° Sachant que PA = ρ × V × g, calcule le volume du solide, en cm³.", en: "3° Given that U = ρ × V × g, calculate the volume of the solid, in cm³.", ans: 200,
          sFr: ["V = PA / (ρ × g) = 2 / (1 000 × 10) = 0,000 2 m³.", "1 m³ = 1 000 000 cm³, donc V = 200 cm³."], sEn: ["V = U / (ρ × g) = 2 / (1,000 × 10) = 0.000 2 m³.", "1 m³ = 1,000,000 cm³, so V = 200 cm³."] }),
        tf({ d: 2, points: 1, fr: "4° Dans de l'eau salée, plus dense que l'eau douce, le dynamomètre indiquerait moins de 3 N.", en: "4° In salt water, denser than fresh water, the spring balance would read less than 3 N.", ok: true,
          sFr: ["Un liquide plus dense exerce une poussée plus grande ; le poids apparent diminue : vrai."], sEn: ["A denser liquid gives a larger upthrust; the apparent weight decreases: true."] }),
      ], FIG_ARCHIMEDE),
      B("PF.PHY.ACTIONS_RECIP_4E", "Exercice 2 – Principe des actions réciproques (6 points)", "Exercise 2 – Action and reaction (6 marks)",
        "Un livre de poids 8 N est posé, immobile, sur une table horizontale.", "A book of weight 8 N rests, at rest, on a horizontal table.", [
        mcq({ d: 1, points: 2, fr: "1° La force exercée par le livre sur la table et celle exercée par la table sur le livre ont :", en: "1° The force of the book on the table and the force of the table on the book have:", c: [t("la même droite d'action, des sens opposés et la même valeur", "the same line of action, opposite directions and the same size"), t("le même sens et la même valeur", "the same direction and the same size"), t("des valeurs différentes", "different sizes"), t("des droites d'action perpendiculaires", "perpendicular lines of action")], ok: 0,
          sFr: ["Principe des actions réciproques : les deux forces sont opposées, de même droite d'action et de même valeur."], sEn: ["Action and reaction: the two forces are opposite, with the same line of action and the same size."] }),
        num({ d: 1, points: 2, fr: "2° Quelle est la valeur de la force exercée par la table sur le livre, en N ?", en: "2° What is the size of the force exerted by the table on the book, in N?", ans: 8,
          sFr: ["Le livre est immobile : la réaction de la table compense son poids.", "R = P = 8 N."], sEn: ["The book is at rest: the table's reaction balances its weight.", "R = W = 8 N."] }),
        tf({ d: 1, points: 2, fr: "3° Quand un nageur pousse l'eau vers l'arrière, l'eau le pousse vers l'avant.", en: "3° When a swimmer pushes the water backwards, the water pushes him forwards.", ok: true,
          sFr: ["L'eau exerce sur le nageur une force opposée à celle qu'il exerce sur elle : vrai."], sEn: ["The water exerts on the swimmer a force opposite to the one he exerts on it: true."] }),
      ]),
    ]),
    partB(8, [
      B("PF.PHY.ARCHIMEDE_4E", "Situation – La pirogue du Wouri (8 points)", "Situation – The Wouri dugout canoe (8 marks)",
        "Un pêcheur de 70 kg utilise une pirogue de 150 kg sur le Wouri. On prend g = 10 N/kg et ρ(eau) = 1 000 kg/m³. Une pirogue qui flotte reçoit une poussée égale à son poids total.",
        "A 70 kg fisherman uses a 150 kg dugout canoe on the Wouri. Take g = 10 N/kg and ρ(water) = 1,000 kg/m³. A floating canoe receives an upthrust equal to its total weight.", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule le poids total de la pirogue et du pêcheur, en N.", en: "Task 1: calculate the total weight of the canoe and the fisherman, in N.", ans: 2200,
          sFr: ["Masse totale : 150 + 70 = 220 kg.", "P = m × g = 220 × 10 = 2 200 N."], sEn: ["Total mass: 150 + 70 = 220 kg.", "W = m × g = 220 × 10 = 2,200 N."] }),
        num({ d: 2, points: 3, fr: "Tâche 2 : avec un poids total de 2 200 N, calcule le volume d'eau déplacé par la pirogue qui flotte, en m³.", en: "Task 2: with a total weight of 2,200 N, calculate the volume of water displaced by the floating canoe, in m³.", ans: 0.22,
          sFr: ["Flottaison : PA = P, donc ρ × V × g = 2 200.", "V = 2 200 / (1 000 × 10) = 0,22 m³."], sEn: ["Floating: U = W, so ρ × V × g = 2,200.", "V = 2,200 / (1,000 × 10) = 0.22 m³."] }),
        essay({ d: 2, fr: "Tâche 3 : explique au pêcheur pourquoi sa pirogue risque de couler s'il la charge de trop de poissons.", en: "Task 3: explain to the fisherman why his canoe may sink if he loads it with too much fish.", rubric: grid(1, 0.5, 0.5),
          sFr: ["Chaque kilogramme ajouté augmente le poids : la pirogue s'enfonce pour déplacer plus d'eau.", "La poussée maximale est atteinte quand toute la pirogue est immergée : au-delà, le poids l'emporte et elle coule."],
          sEn: ["Each extra kilogram increases the weight: the canoe sinks deeper to displace more water.", "The upthrust is largest when the whole canoe is under water: beyond that, the weight wins and it sinks."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "PHY", 5, 60, [
    partA(12, [
      B("FX.CHI.REACTION", "Exercice 1 – La combustion du carbone (6 points)", "Exercise 1 – Burning carbon (6 marks)",
        "On réalise l'expérience du schéma ci-dessous. À la fin, on verse de l'eau de chaux dans le flacon et on agite : elle se trouble.",
        "The experiment in the diagram below is carried out. At the end, limewater is poured into the jar and shaken: it turns milky.", [
        mcq({ d: 1, points: 1.5, fr: "1° Les réactifs de cette transformation sont :", en: "1° The reactants of this change are:", c: [t("le carbone et le dioxygène", "carbon and oxygen"), t("le carbone et l'eau de chaux", "carbon and limewater"), t("le dioxyde de carbone seul", "carbon dioxide only"), t("le dioxygène et le diazote", "oxygen and nitrogen")], ok: 0,
          sFr: ["Le charbon (carbone) brûle en consommant le dioxygène du flacon."], sEn: ["The charcoal (carbon) burns, using up the oxygen in the jar."] }),
        mcq({ d: 1, points: 1.5, fr: "2° Le gaz formé, qui trouble l'eau de chaux, est :", en: "2° The gas formed, which turns limewater milky, is:", c: [t("le dioxyde de carbone", "carbon dioxide"), t("le dihydrogène", "hydrogen"), t("la vapeur d'eau", "water vapour"), t("le dioxygène", "oxygen")], ok: 0,
          sFr: ["L'eau de chaux est le test du dioxyde de carbone CO₂."], sEn: ["Limewater is the test for carbon dioxide CO₂."] }),
        tf({ d: 1, points: 1, fr: "3° La combustion du carbone est une transformation physique.", en: "3° Burning carbon is a physical change.", ok: false,
          sFr: ["Faux : des réactifs disparaissent et un nouveau corps apparaît ; c'est une transformation chimique."], sEn: ["False: reactants disappear and a new substance appears; it is a chemical change."] }),
        num({ d: 2, points: 2, fr: "4° 12 g de carbone réagissent exactement avec 32 g de dioxygène. Quelle masse de dioxyde de carbone se forme-t-il, en g ?", en: "4° 12 g of carbon react exactly with 32 g of oxygen. What mass of carbon dioxide is formed, in g?", ans: 44,
          sFr: ["Au cours d'une réaction chimique, la masse totale se conserve.", "m = 12 + 32 = 44 g."], sEn: ["In a chemical reaction, total mass is conserved.", "m = 12 + 32 = 44 g."] }),
      ], FIG_COMBUSTION),
      B("FX.CHI.MOLECULES_4E", "Exercice 2 – Corps purs et éléments chimiques (6 points)", "Exercise 2 – Pure substances and elements (6 marks)", "", "", [
        mcq({ d: 1, points: 1.5, fr: "1° Lequel de ces corps est un corps pur composé ?", en: "1° Which of these is a compound?", c: [t("l'eau H₂O", "water H₂O"), t("le dioxygène O₂", "oxygen O₂"), t("le fer Fe", "iron Fe"), t("l'air", "air")], ok: 0,
          sFr: ["Un corps pur composé est formé d'au moins deux éléments : H₂O contient H et O.", "O₂ et Fe sont des corps purs simples ; l'air est un mélange."], sEn: ["A compound contains at least two elements: H₂O contains H and O.", "O₂ and Fe are elements; air is a mixture."] }),
        mcq({ d: 1, points: 1.5, fr: "2° Le symbole de l'élément sodium est :", en: "2° The symbol of the element sodium is:", c: ["Na", "S", "So", "N"], ok: 0,
          sFr: ["Na vient du latin natrium ; S est le soufre et N l'azote."], sEn: ["Na comes from the Latin natrium; S is sulphur and N nitrogen."] }),
        num({ d: 1, points: 1.5, fr: "3° Combien d'atomes contient une molécule de dioxyde de carbone CO₂ ?", en: "3° How many atoms are in one molecule of carbon dioxide CO₂?", ans: 3,
          sFr: ["Un atome de carbone et deux atomes d'oxygène.", "1 + 2 = 3 atomes."], sEn: ["One carbon atom and two oxygen atoms.", "1 + 2 = 3 atoms."] }),
        tf({ d: 1, points: 1.5, fr: "4° Le dioxygène O₂ est un corps pur simple.", en: "4° Oxygen O₂ is an element (a simple pure substance).", ok: true,
          sFr: ["Sa molécule ne contient qu'un seul élément, l'oxygène : vrai."], sEn: ["Its molecule contains only one element, oxygen: true."] }),
      ]),
    ]),
    partB(8, [
      B("FX.CHI.REACTION", "Situation – Le foyer à charbon d'Ebolowa (8 points)", "Situation – The charcoal stove in Ebolowa (8 marks)",
        "Pendant la saison des pluies, une famille d'Ebolowa fait cuire ses repas au charbon de bois dans une petite cuisine fermée. On assimile le charbon à du carbone pur : 12 kg de carbone consomment 32 kg de dioxygène pour former du dioxyde de carbone.",
        "During the rainy season, a family in Ebolowa cooks with charcoal in a small closed kitchen. Treat charcoal as pure carbon: 12 kg of carbon use up 32 kg of oxygen to form carbon dioxide.", [
        essay({ d: 2, fr: "Tâche 1 : explique à la famille le danger de brûler du charbon dans une pièce fermée et donne deux précautions.", en: "Task 1: explain to the family the danger of burning charcoal in a closed room and give two precautions.", rubric: grid(1.5, 1.5, 1),
          sFr: ["Dans une pièce fermée, le dioxygène s'épuise : la combustion devient incomplète et produit du monoxyde de carbone CO, gaz invisible, inodore et mortel.", "Précautions : cuisiner dehors ou dans une pièce bien aérée, ne jamais dormir près d'un foyer allumé."],
          sEn: ["In a closed room, oxygen runs out: combustion becomes incomplete and produces carbon monoxide CO, an invisible, odourless and deadly gas.", "Precautions: cook outside or in a well-ventilated room, never sleep near a lit stove."] }),
        num({ d: 2, points: 4, fr: "Tâche 2 : en une semaine, la famille brûle 6 kg de charbon (carbone). Calcule la masse de dioxyde de carbone rejetée, en kg.", en: "Task 2: in one week, the family burns 6 kg of charcoal (carbon). Calculate the mass of carbon dioxide released, in kg.", ans: 22,
          sFr: ["Proportionnalité : 6 kg de carbone consomment 32 × 6 / 12 = 16 kg de dioxygène.", "Conservation de la masse : 6 + 16 = 22 kg de CO₂."], sEn: ["Proportion: 6 kg of carbon use 32 × 6 / 12 = 16 kg of oxygen.", "Mass conservation: 6 + 16 = 22 kg of CO₂."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "PHY", 6, 60, [
    partA(12, [
      B("PF.CHI.ENGRAIS_4E", "Exercice 1 – Les engrais (6 points)", "Exercise 1 – Fertilisers (6 marks)",
        "Un sac d'engrais de 50 kg porte l'étiquette « NPK 20-10-10 » : il contient 20 % d'azote, 10 % de phosphore (P₂O₅) et 10 % de potassium (K₂O), en masse.",
        "A 50 kg bag of fertiliser is labelled 'NPK 20-10-10': it contains 20% nitrogen, 10% phosphorus (P₂O₅) and 10% potassium (K₂O), by mass.", [
        mcq({ d: 1, points: 1.5, fr: "1° La lettre N de l'étiquette désigne l'élément :", en: "1° The letter N on the label stands for the element:", c: [t("azote", "nitrogen"), t("sodium", "sodium"), t("nickel", "nickel"), t("néon", "neon")], ok: 0,
          sFr: ["N est le symbole de l'azote, élément fertilisant majeur."], sEn: ["N is the symbol of nitrogen, a major plant nutrient."] }),
        num({ d: 1, points: 2, fr: "2° Calcule la masse d'azote contenue dans le sac, en kg.", en: "2° Calculate the mass of nitrogen in the bag, in kg.", ans: 10,
          sFr: ["20 % de 50 kg.", "0,20 × 50 = 10 kg."], sEn: ["20% of 50 kg.", "0.20 × 50 = 10 kg."] }),
        mcq({ d: 1, points: 1.5, fr: "3° L'élément K de l'engrais est :", en: "3° The element K in the fertiliser is:", c: [t("le potassium", "potassium"), t("le calcium", "calcium"), t("le krypton", "krypton"), t("le carbone", "carbon")], ok: 0,
          sFr: ["K (du latin kalium) est le potassium."], sEn: ["K (from the Latin kalium) is potassium."] }),
        tf({ d: 1, points: 1, fr: "4° Un excès d'engrais entraîné par les pluies peut polluer les rivières.", en: "4° Excess fertiliser washed away by rain can pollute rivers.", ok: true,
          sFr: ["Les nitrates et phosphates entraînés favorisent la prolifération des algues (eutrophisation) : vrai."], sEn: ["Washed-out nitrates and phosphates make algae multiply (eutrophication): true."] }),
      ]),
      B("FS.PHY.TECHNO", "Exercice 2 – Dessin technique (6 points)", "Exercise 2 – Technical drawing (6 marks)",
        "La figure ci-dessous représente un bloc de bois de 60 mm × 20 mm × 30 mm.", "The figure below shows a wooden block measuring 60 mm × 20 mm × 30 mm.", [
        mcq({ d: 1, points: 1.5, fr: "1° Ce mode de représentation s'appelle :", en: "1° This type of drawing is called:", c: [t("la perspective cavalière", "oblique (cavalier) projection"), t("la projection orthogonale", "orthographic projection"), t("la coupe", "a section"), t("la cotation", "dimensioning")], ok: 0,
          sFr: ["Face avant en vraie grandeur et fuyantes obliques : c'est la perspective cavalière."], sEn: ["Front face true size with slanted receding lines: oblique (cavalier) projection."] }),
        num({ d: 1, points: 1.5, fr: "2° Quel angle, en degrés, les fuyantes font-elles avec l'horizontale ?", en: "2° What angle, in degrees, do the receding lines make with the horizontal?", ans: 45,
          sFr: ["L'angle de fuite usuel, indiqué sur la figure, est 45°."], sEn: ["The usual receding angle, shown on the figure, is 45°."] }),
        num({ d: 2, points: 2, fr: "3° Le coefficient de réduction est 0,5. Quelle longueur, en mm, faut-il tracer pour représenter la profondeur réelle de 30 mm ?", en: "3° The reduction factor is 0.5. What length, in mm, must be drawn to show the real depth of 30 mm?", ans: 15,
          sFr: ["Longueur tracée = longueur réelle × coefficient.", "30 × 0,5 = 15 mm."], sEn: ["Drawn length = real length × factor.", "30 × 0.5 = 15 mm."] }),
        mcq({ d: 1, points: 1, fr: "4° En projection orthogonale, la vue de face de ce bloc est un rectangle de :", en: "4° In orthographic projection, the front view of this block is a rectangle of:", c: ["60 mm × 20 mm", "60 mm × 30 mm", "30 mm × 20 mm", "60 mm × 15 mm"], ok: 0,
          sFr: ["La vue de face montre la longueur (60 mm) et la hauteur (20 mm) en vraie grandeur."], sEn: ["The front view shows the length (60 mm) and height (20 mm) true size."] }),
      ], FIG_CAVALIERE),
    ]),
    partB(8, [
      B("PF.CHI.ENGRAIS_4E", "Situation – Le champ de maïs de Foumban (8 points)", "Situation – The Foumban maize field (8 marks)",
        "Un agriculteur de Foumban cultive 2,5 ha de maïs. Le technicien agricole recommande 40 kg d'azote par hectare. Il dispose de sacs de 50 kg d'engrais NPK 20-10-10 (10 kg d'azote par sac).",
        "A farmer in Foumban grows 2.5 ha of maize. The farm adviser recommends 40 kg of nitrogen per hectare. He has 50 kg bags of NPK 20-10-10 fertiliser (10 kg of nitrogen per bag).", [
        num({ d: 1, points: 3, fr: "Tâche 1 : calcule la masse totale d'azote nécessaire pour le champ, en kg.", en: "Task 1: calculate the total mass of nitrogen needed for the field, in kg.", ans: 100,
          sFr: ["Azote = dose × surface.", "40 × 2,5 = 100 kg."], sEn: ["Nitrogen = rate × area.", "40 × 2.5 = 100 kg."] }),
        num({ d: 1, points: 3, fr: "Tâche 2 : avec un besoin de 100 kg d'azote, combien de sacs doit-il acheter ?", en: "Task 2: with a need of 100 kg of nitrogen, how many bags must he buy?", ans: 10,
          sFr: ["Chaque sac apporte 10 kg d'azote.", "100 / 10 = 10 sacs."], sEn: ["Each bag supplies 10 kg of nitrogen.", "100 / 10 = 10 bags."] }),
        essay({ d: 1, fr: "Tâche 3 : donne-lui deux précautions pour épandre l'engrais sans nuire à sa santé ni à l'environnement.", en: "Task 3: give him two precautions for spreading the fertiliser without harming his health or the environment.", rubric: grid(1, 0.5, 0.5),
          sFr: ["Porter des gants et se laver les mains après l'épandage ; stocker les sacs hors de portée des enfants.", "Respecter la dose, ne pas épandre juste avant une forte pluie ni près d'un cours d'eau."],
          sEn: ["Wear gloves and wash hands after spreading; store bags out of children's reach.", "Respect the dose, do not spread just before heavy rain or near a stream."] }),
      ]),
    ]),
  ]),
];

// ─── 4e : SVTEEHB (A 10 + B 10, 1 h) ────────────────────────────────────────────────────────────────────────────
const SVT_4E: PaperSeed[] = [
  seq("CL_4E", "SVT", 4, 60, [
    partA(10, [
      B("FS.SVT.MICROBIO", "Exercice 1 – Savoirs : microbes et hygiène (5 points)", "Exercise 1 – Knowledge: germs and hygiene (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Les microbes sont des êtres vivants :", en: "1° Germs are living things that are:", c: [t("visibles seulement au microscope", "visible only under a microscope"), t("visibles à l'œil nu", "visible to the naked eye"), t("toujours dangereux", "always harmful"), t("incapables de se multiplier", "unable to multiply")], ok: 0,
          sFr: ["Bactéries, virus et champignons microscopiques ne se voient qu'au microscope ; beaucoup sont utiles."], sEn: ["Bacteria, viruses and microscopic fungi can only be seen under a microscope; many are useful."] }),
        mcq({ d: 1, points: 1, fr: "2° Le choléra est une maladie due à une bactérie transmise surtout par :", en: "2° Cholera is a disease caused by a bacterium spread mainly through:", c: [t("l'eau et les aliments souillés", "contaminated water and food"), t("la piqûre de moustique", "mosquito bites"), t("l'air que l'on respire", "the air we breathe"), t("les rapports sexuels", "sexual contact")], ok: 0,
          sFr: ["Le vibrion cholérique se trouve dans les selles des malades et contamine l'eau et les aliments."], sEn: ["The cholera bacterium is in patients' stools and contaminates water and food."] }),
        tf({ d: 1, points: 1, fr: "3° Les antibiotiques sont efficaces contre les virus.", en: "3° Antibiotics are effective against viruses.", ok: false,
          sFr: ["Faux : les antibiotiques agissent sur les bactéries, pas sur les virus."], sEn: ["False: antibiotics act on bacteria, not on viruses."] }),
        mcq({ d: 1, points: 1, fr: "4° Le paludisme est transmis par :", en: "4° Malaria is transmitted by:", c: [t("la piqûre de l'anophèle femelle", "the bite of the female Anopheles mosquito"), t("l'eau de boisson", "drinking water"), t("la mouche domestique", "the housefly"), t("la poignée de main", "handshakes")], ok: 0,
          sFr: ["L'anophèle femelle injecte le plasmodium en piquant."], sEn: ["The female Anopheles injects the plasmodium when it bites."] }),
        tf({ d: 1, points: 1, fr: "5° Se laver les mains au savon avant de manger réduit les maladies diarrhéiques.", en: "5° Washing hands with soap before eating reduces diarrhoeal diseases.", ok: true,
          sFr: ["Le savon élimine les microbes des mains : vrai."], sEn: ["Soap removes germs from the hands: true."] }),
      ]),
      B("FS.SVT.MICROBIO", "Exercice 2 – Savoir-faire : un forage au village (5 points)", "Exercise 2 – Skills: a village borehole (5 marks)",
        "Le graphique ci-dessous donne le nombre de cas de diarrhée enregistrés au centre de santé d'un village. Un forage d'eau potable a été mis en service au début de 2021 ; avant, les habitants buvaient l'eau du marigot.",
        "The graph below gives the number of diarrhoea cases recorded at a village health centre. A drinking-water borehole was opened at the start of 2021; before that, people drank water from the stream.", [
        num({ d: 1, points: 2, fr: "1° De combien de cas le nombre de diarrhées a-t-il baissé entre 2020 et 2022 ?", en: "1° By how many cases did diarrhoea fall between 2020 and 2022?", ans: 33,
          sFr: ["Lecture : 45 cas en 2020 et 12 en 2022.", "45 − 12 = 33 cas."], sEn: ["Reading: 45 cases in 2020 and 12 in 2022.", "45 − 12 = 33 cases."] }),
        num({ d: 2, points: 2, fr: "2° Calcule le pourcentage de baisse entre 2020 et 2022, arrondi à l'unité.", en: "2° Calculate the percentage fall between 2020 and 2022, to the nearest whole number.", ans: 73, tol: 0.01,
          sFr: ["Baisse relative = 33 / 45.", "≈ 0,733, soit environ 73 %."], sEn: ["Relative fall = 33 / 45.", "≈ 0.733, about 73%."] }),
        mcq({ d: 1, points: 1, fr: "3° L'explication la plus probable de cette baisse est :", en: "3° The most likely explanation of this fall is:", c: [t("la consommation d'eau potable du forage", "drinking safe water from the borehole"), t("la saison sèche", "the dry season"), t("l'arrivée de nouveaux habitants", "the arrival of new residents"), t("la fermeture du centre de santé", "the closing of the health centre")], ok: 0,
          sFr: ["La baisse commence en 2021, l'année du forage : l'eau potable remplace l'eau souillée du marigot."], sEn: ["The fall starts in 2021, the year of the borehole: safe water replaces the stream's dirty water."] }),
      ], FIG_DIARRHEE),
    ]),
    partB(10, [
      B("FS.SVT.MICROBIO", "Situation – Le choléra à Garoua (10 points)", "Situation – Cholera in Garoua (10 marks)",
        "Pendant la saison des pluies, plusieurs cas de choléra sont signalés dans un quartier de Garoua où les latrines débordent près des puits et où l'on vend des jus non protégés des mouches.",
        "During the rainy season, several cholera cases are reported in a Garoua neighbourhood where latrines overflow near wells and where juices are sold uncovered, exposed to flies.", [
        essay({ d: 2, fr: "Tâche 1 : explique comment la maladie se propage dans ce quartier.", en: "Task 1: explain how the disease spreads in this neighbourhood.", rubric: grid(2, 2, 1),
          sFr: ["Les selles des malades contiennent le vibrion ; les latrines qui débordent contaminent l'eau des puits.", "Les mouches transportent les microbes des excréments vers les jus et les aliments ; les mains sales complètent la transmission."],
          sEn: ["Patients' stools contain the bacterium; overflowing latrines contaminate well water.", "Flies carry germs from faeces to juices and food; dirty hands complete the transmission."] }),
        essay({ d: 2, fr: "Tâche 2 : propose quatre mesures pour arrêter l'épidémie.", en: "Task 2: suggest four measures to stop the epidemic.", rubric: grid(2, 2, 1),
          sFr: ["Faire bouillir ou chlorer l'eau de boisson ; se laver les mains au savon.", "Protéger les aliments des mouches, éloigner les latrines des puits et conduire rapidement les malades au centre de santé (réhydratation)."],
          sEn: ["Boil or chlorinate drinking water; wash hands with soap.", "Cover food from flies, build latrines away from wells and take patients quickly to the health centre (rehydration)."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "SVT", 5, 60, [
    partA(10, [
      B("FX.SVT.POLLUTION_4E", "Exercice 1 – Savoirs : la pollution (5 points)", "Exercise 1 – Knowledge: pollution (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Les gaz d'échappement des voitures polluent surtout :", en: "1° Car exhaust gases mainly pollute:", c: [t("l'air", "the air"), t("le sous-sol", "the bedrock"), t("les nappes profondes", "deep groundwater"), t("les océans uniquement", "the oceans only")], ok: 0,
          sFr: ["Ils rejettent dans l'air du monoxyde de carbone, des fumées et du dioxyde de carbone."], sEn: ["They release carbon monoxide, smoke and carbon dioxide into the air."] }),
        tf({ d: 1, points: 1, fr: "2° Les sachets plastiques se dégradent dans le sol en quelques semaines.", en: "2° Plastic bags break down in the soil within a few weeks.", ok: false,
          sFr: ["Faux : ils mettent des dizaines voire des centaines d'années à se dégrader."], sEn: ["False: they take decades or even centuries to break down."] }),
        mcq({ d: 1, points: 1, fr: "3° La prolifération d'algues dans un lac enrichi en engrais s'appelle :", en: "3° The overgrowth of algae in a lake enriched with fertiliser is called:", c: [t("l'eutrophisation", "eutrophication"), t("l'érosion", "erosion"), t("la photosynthèse", "photosynthesis"), t("la désertification", "desertification")], ok: 0,
          sFr: ["L'excès de nitrates et de phosphates nourrit les algues : c'est l'eutrophisation."], sEn: ["Excess nitrates and phosphates feed the algae: this is eutrophication."] }),
        mcq({ d: 1, points: 1, fr: "4° Un gaz qui renforce l'effet de serre est :", en: "4° A gas that strengthens the greenhouse effect is:", c: [t("le dioxyde de carbone", "carbon dioxide"), t("le diazote", "nitrogen"), t("le dioxygène", "oxygen"), t("l'argon", "argon")], ok: 0,
          sFr: ["Le CO₂ retient une partie de la chaleur émise par la Terre."], sEn: ["CO₂ traps part of the heat given off by the Earth."] }),
        tf({ d: 1, points: 1, fr: "5° Brûler les ordures à l'air libre pollue l'air.", en: "5° Burning rubbish in the open pollutes the air.", ok: true,
          sFr: ["La combustion dégage des fumées et des gaz toxiques : vrai."], sEn: ["Burning releases smoke and toxic gases: true."] }),
      ]),
      B("FX.SVT.POLLUTION_4E", "Exercice 2 – Savoir-faire : les poissons de la rivière (5 points)", "Exercise 2 – Skills: the river fish (5 marks)",
        "Une usine rejette ses eaux usées dans une rivière. Des élèves comptent les poissons à différentes distances en aval du rejet. Leurs résultats sont représentés sur le graphique ci-dessous.",
        "A factory discharges its waste water into a river. Pupils count the fish at various distances downstream of the outlet. Their results are shown on the graph below.", [
        num({ d: 1, points: 1, fr: "1° Combien de poissons pour 100 m² compte-t-on au niveau du rejet (0 km) ?", en: "1° How many fish per 100 m² are counted at the outlet (0 km)?", ans: 2,
          sFr: ["Lecture du premier point de la courbe : 2 poissons."], sEn: ["Reading the first point of the curve: 2 fish."] }),
        num({ d: 1, points: 2, fr: "2° À quelle distance du rejet, en km, compte-t-on 20 poissons pour 100 m² ?", en: "2° At what distance from the outlet, in km, are 20 fish per 100 m² counted?", ans: 3,
          sFr: ["On cherche le point d'ordonnée 20.", "Il correspond à 3 km."], sEn: ["Find the point with y-value 20.", "It corresponds to 3 km."] }),
        mcq({ d: 2, points: 2, fr: "3° Que peut-on conclure de ces résultats ?", en: "3° What can be concluded from these results?", c: [t("Les eaux de l'usine polluent la rivière et tuent les poissons près du rejet.", "The factory water pollutes the river and kills fish near the outlet."), t("Les poissons préfèrent les eaux de l'usine.", "Fish prefer the factory water."), t("La distance n'a aucun effet.", "Distance has no effect."), t("La rivière est plus propre près de l'usine.", "The river is cleaner near the factory.")], ok: 0,
          sFr: ["Le nombre de poissons augmente quand on s'éloigne du rejet : la pollution se dilue avec la distance."], sEn: ["The number of fish rises with distance from the outlet: the pollution is diluted further away."] }),
      ], FIG_POISSONS),
    ]),
    partB(10, [
      B("FX.SVT.POLLUTION_4E", "Situation – Les ordures du marché Mokolo (10 points)", "Situation – The rubbish of Mokolo market (10 marks)",
        "À Yaoundé, des tas d'ordures s'accumulent près du marché Mokolo. Pendant les pluies, ils bouchent les caniveaux ; certains commerçants les brûlent le soir.",
        "In Yaoundé, piles of rubbish build up near Mokolo market. When it rains, they block the gutters; some traders burn them in the evening.", [
        essay({ d: 2, fr: "Tâche 1 : présente trois conséquences de cette situation sur la santé et l'environnement.", en: "Task 1: present three consequences of this situation on health and the environment.", rubric: grid(2, 2, 1),
          sFr: ["Les caniveaux bouchés provoquent des inondations et des eaux stagnantes où pullulent moustiques et microbes (paludisme, choléra).", "La fumée des ordures brûlées pollue l'air et irrite les poumons ; les déchets attirent rats et mouches."],
          sEn: ["Blocked gutters cause flooding and stagnant water where mosquitoes and germs thrive (malaria, cholera).", "Smoke from burnt rubbish pollutes the air and irritates the lungs; waste attracts rats and flies."] }),
        essay({ d: 2, fr: "Tâche 2 : propose aux commerçants un plan de gestion des déchets en quatre actions.", en: "Task 2: propose a four-action waste management plan to the traders.", rubric: grid(2, 2, 1),
          sFr: ["Installer des poubelles et organiser un ramassage régulier avec la commune ; ne plus brûler les ordures.", "Trier les déchets : composter les déchets végétaux, récupérer plastiques et métaux pour le recyclage ; curer les caniveaux."],
          sEn: ["Set up bins and arrange regular collection with the council; stop burning rubbish.", "Sort waste: compost plant waste, recover plastics and metals for recycling; clean out the gutters."] }),
      ]),
    ]),
  ]),
  seq("CL_4E", "SVT", 6, 60, [
    partA(10, [
      B("FS.SVT.ECOLOGIE", "Exercice 1 – Savoirs : le réseau trophique (5 points)", "Exercise 1 – Knowledge: the food web (5 marks)",
        "Le schéma ci-dessous représente un réseau trophique observé autour d'un village de l'Ouest.", "The diagram below shows a food web observed around a village in the West region.", [
        mcq({ d: 1, points: 1, fr: "1° Les producteurs de ce réseau sont :", en: "1° The producers of this web are:", c: [t("l'herbe et le maïs", "grass and maize"), t("le criquet et l'aulacode", "the grasshopper and the grasscutter"), t("le serpent", "the snake"), t("la poule et le lézard", "the hen and the lizard")], ok: 0,
          sFr: ["Les plantes vertes fabriquent leur matière organique : ce sont les producteurs."], sEn: ["Green plants make their own organic matter: they are the producers."] }),
        mcq({ d: 1, points: 1, fr: "2° Dans ce réseau, une flèche signifie :", en: "2° In this web, an arrow means:", c: [t("« est mangé par »", "'is eaten by'"), t("« mange »", "'eats'"), t("« vit à côté de »", "'lives next to'"), t("« se reproduit avec »", "'breeds with'")], ok: 0,
          sFr: ["Par convention, la flèche va de l'aliment vers le consommateur."], sEn: ["By convention, the arrow goes from the food to the consumer."] }),
        num({ d: 2, points: 2, fr: "3° Combien de chaînes alimentaires différentes, d'un producteur jusqu'au serpent, compte ce réseau ?", en: "3° How many different food chains, from a producer to the snake, does this web contain?", ans: 6,
          sFr: ["Depuis l'herbe : herbe-criquet-poule-serpent, herbe-criquet-lézard-serpent, herbe-aulacode-serpent (3).", "Depuis le maïs : maïs-criquet-poule-serpent, maïs-criquet-lézard-serpent, maïs-poule-serpent (3) ; total 6."],
          sEn: ["From grass: grass-grasshopper-hen-snake, grass-grasshopper-lizard-snake, grass-grasscutter-snake (3).", "From maize: maize-grasshopper-hen-snake, maize-grasshopper-lizard-snake, maize-hen-snake (3); total 6."] }),
        mcq({ d: 1, points: 1, fr: "4° Le criquet est un :", en: "4° The grasshopper is a:", c: [t("consommateur primaire", "primary consumer"), t("producteur", "producer"), t("décomposeur", "decomposer"), t("consommateur tertiaire", "tertiary consumer")], ok: 0,
          sFr: ["Il mange directement des plantes : consommateur de premier ordre."], sEn: ["It eats plants directly: first-order consumer."] }),
      ], FIG_RESEAU_4E),
      B("FS.SVT.ECOLOGIE", "Exercice 2 – Savoir-faire : équilibre du réseau (5 points)", "Exercise 2 – Skills: balance of the web (5 marks)",
        "On reprend le réseau trophique du schéma ci-dessous.", "Use again the food web in the diagram below.", [
        mcq({ d: 2, points: 2, fr: "1° Des chasseurs tuent presque tous les serpents. À court terme :", en: "1° Hunters kill almost all the snakes. In the short term:", c: [t("les poules, lézards et aulacodes deviennent plus nombreux", "hens, lizards and grasscutters become more numerous"), t("l'herbe se multiplie", "grass multiplies"), t("les criquets augmentent fortement", "grasshoppers increase sharply"), t("rien ne change", "nothing changes")], ok: 0,
          sFr: ["Les proies du serpent n'ont plus de prédateur : leurs populations augmentent.", "Ensuite, elles consomment davantage de criquets et de plantes : tout le réseau est déséquilibré."], sEn: ["The snake's prey have no predator: their populations grow.", "Then they eat more grasshoppers and plants: the whole web is unbalanced."] }),
        tf({ d: 2, points: 1.5, fr: "2° La poule est à la fois consommateur primaire et consommateur secondaire.", en: "2° The hen is both a primary and a secondary consumer.", ok: true,
          sFr: ["Elle mange du maïs (consommateur primaire) et des criquets (consommateur secondaire) : vrai."], sEn: ["It eats maize (primary consumer) and grasshoppers (secondary consumer): true."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Dans la chaîne herbe → criquet → lézard → serpent, le serpent est :", en: "3° In the chain grass → grasshopper → lizard → snake, the snake is:", c: [t("consommateur tertiaire", "a tertiary consumer"), t("consommateur primaire", "a primary consumer"), t("producteur", "a producer"), t("consommateur secondaire", "a secondary consumer")], ok: 0,
          sFr: ["Herbe : producteur ; criquet : 1er ordre ; lézard : 2e ordre ; serpent : 3e ordre."], sEn: ["Grass: producer; grasshopper: 1st order; lizard: 2nd order; snake: 3rd order."] }),
      ], FIG_RESEAU_4E),
    ]),
    partB(10, [
      B("FS.SVT.ECOLOGIE", "Situation – Les feux de brousse de l'Adamaoua (10 points)", "Situation – Bush fires in the Adamawa (10 marks)",
        "Chaque saison sèche, des éleveurs de l'Adamaoua mettent le feu à la brousse pour obtenir de l'herbe neuve. Les anciens constatent que les sols s'appauvrissent et que certains animaux sauvages disparaissent.",
        "Every dry season, herders in the Adamawa set fire to the bush to get fresh grass. The elders notice that soils are getting poorer and that some wild animals are disappearing.", [
        essay({ d: 2, fr: "Tâche 1 : explique les effets des feux de brousse sur le sol et sur les êtres vivants du milieu.", en: "Task 1: explain the effects of bush fires on the soil and on the living things of the area.", rubric: grid(2, 2, 1),
          sFr: ["Le feu détruit la litière et l'humus ; le sol nu est lessivé et érodé par les pluies, il s'appauvrit.", "Les animaux (insectes, reptiles, petits mammifères) meurent ou fuient ; les chaînes alimentaires sont rompues."],
          sEn: ["Fire destroys leaf litter and humus; the bare soil is leached and eroded by rain and becomes poorer.", "Animals (insects, reptiles, small mammals) die or flee; food chains are broken."] }),
        essay({ d: 2, fr: "Tâche 2 : propose aux éleveurs trois pratiques qui protègent le milieu tout en nourrissant leur bétail.", en: "Task 2: suggest to the herders three practices that protect the area while feeding their cattle.", rubric: grid(2, 2, 1),
          sFr: ["Pratiquer la rotation des pâturages et les cultures fourragères ; conserver du foin pour la saison sèche.", "Faire des feux précoces contrôlés avec des pare-feu, sous la surveillance des autorités, ou les éviter."],
          sEn: ["Rotate grazing land and grow fodder crops; store hay for the dry season.", "Use early controlled burns with firebreaks under official supervision, or avoid burning."] }),
      ]),
    ]),
  ]),
];

// ─── 3e : SVTEEHB (A 10 + B 10, 1 h 30) ─────────────────────────────────────────────────────────────────────────
const SVT_3E: PaperSeed[] = [
  seq("CL_3E", "SVT", 4, 90, [
    partA(10, [
      B("SVT.NERF", "Exercice 1 – Questions à choix multiple (5 points)", "Exercise 1 – Multiple-choice questions (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Le centre nerveux d'un réflexe comme le retrait de la main est :", en: "1° The nerve centre of a reflex such as pulling the hand away is:", c: [t("la moelle épinière", "the spinal cord"), t("le cerveau", "the brain"), t("le cœur", "the heart"), t("le muscle", "the muscle")], ok: 0,
          sFr: ["Les réflexes médullaires sont commandés par la moelle épinière, sans intervention de la volonté."], sEn: ["Spinal reflexes are controlled by the spinal cord, without conscious control."] }),
        mcq({ d: 1, points: 1, fr: "2° Le message nerveux va du récepteur au centre nerveux par :", en: "2° The nerve message travels from the receptor to the nerve centre through:", c: [t("un nerf sensitif", "a sensory nerve"), t("un nerf moteur", "a motor nerve"), t("un vaisseau sanguin", "a blood vessel"), t("un tendon", "a tendon")], ok: 0,
          sFr: ["Le nerf sensitif conduit le message du récepteur vers la moelle ou le cerveau."], sEn: ["The sensory nerve carries the message from the receptor to the spinal cord or brain."] }),
        tf({ d: 1, points: 1, fr: "3° Un mouvement volontaire est commandé par le cerveau.", en: "3° A voluntary movement is controlled by the brain.", ok: true,
          sFr: ["Le cortex cérébral décide et commande les mouvements volontaires : vrai."], sEn: ["The cerebral cortex decides and controls voluntary movements: true."] }),
        mcq({ d: 1, points: 1, fr: "4° La cellule nerveuse s'appelle :", en: "4° The nerve cell is called:", c: [t("le neurone", "the neuron"), t("le globule rouge", "the red blood cell"), t("la fibre musculaire", "the muscle fibre"), t("l'ovule", "the ovum")], ok: 0,
          sFr: ["Le neurone, avec son corps cellulaire et ses prolongements, conduit le message nerveux."], sEn: ["The neuron, with its cell body and extensions, conducts the nerve message."] }),
        tf({ d: 1, points: 1, fr: "5° L'alcool rend les réflexes plus rapides.", en: "5° Alcohol makes reflexes faster.", ok: false,
          sFr: ["Faux : l'alcool ralentit la transmission du message nerveux et allonge le temps de réaction."], sEn: ["False: alcohol slows nerve transmission and lengthens reaction time."] }),
      ]),
      B("SVT.NERF", "Exercice 2 – Exploitation d'un schéma : l'arc réflexe (5 points)", "Exercise 2 – Using a diagram: the reflex arc (5 marks)",
        "Le schéma ci-dessous représente le trajet du message nerveux quand on retire la main d'un objet brûlant.", "The diagram below shows the path of the nerve message when the hand is pulled away from a hot object.", [
        mcq({ d: 1, points: 1.5, fr: "1° L'élément 3 est :", en: "1° Element 3 is:", c: [t("la moelle épinière", "the spinal cord"), t("le nerf sensitif", "the sensory nerve"), t("le nerf moteur", "the motor nerve"), t("l'os", "the bone")], ok: 0,
          sFr: ["Entre le nerf sensitif (2) et le nerf moteur (4) se trouve le centre nerveux : la moelle épinière."], sEn: ["Between the sensory nerve (2) and the motor nerve (4) lies the nerve centre: the spinal cord."] }),
        mcq({ d: 2, points: 2, fr: "2° Si l'élément 4 est sectionné, la personne piquée à la main :", en: "2° If element 4 is cut, the person pricked on the hand:", c: [t("sent la piqûre mais ne retire pas la main", "feels the prick but does not pull the hand away"), t("ne sent rien et retire la main", "feels nothing and pulls the hand away"), t("sent la piqûre et retire la main", "feels the prick and pulls the hand away"), t("ne sent rien et ne bouge pas", "feels nothing and does not move")], ok: 0,
          sFr: ["Le message sensitif atteint la moelle puis le cerveau : la douleur est ressentie.", "Le nerf moteur coupé ne transmet plus l'ordre au muscle : pas de retrait."], sEn: ["The sensory message reaches the cord and then the brain: pain is felt.", "The cut motor nerve no longer carries the order to the muscle: no withdrawal."] }),
        mcq({ d: 1, points: 1.5, fr: "3° Le rôle de l'élément 5 est :", en: "3° The role of element 5 is:", c: [t("exécuter la réponse en se contractant", "carry out the response by contracting"), t("recevoir la stimulation", "receive the stimulus"), t("analyser le message", "analyse the message"), t("conduire le message vers la moelle", "carry the message to the cord")], ok: 0,
          sFr: ["Le muscle est l'effecteur : il se contracte et retire la main."], sEn: ["The muscle is the effector: it contracts and pulls the hand away."] }),
      ], FIG_REFLEXE),
    ]),
    partB(10, [
      B("SVT.NERF", "Situation – Le conducteur de moto-taxi (10 points)", "Situation – The motorbike-taxi rider (10 marks)",
        "À Douala, un conducteur de moto-taxi boit plusieurs bières avant de reprendre la route. Un enfant traverse brusquement ; il freine trop tard et le renverse.",
        "In Douala, a motorbike-taxi rider drinks several beers before getting back on the road. A child suddenly crosses; he brakes too late and knocks him down.", [
        essay({ d: 2, fr: "Tâche 1 : en t'appuyant sur le fonctionnement du système nerveux, explique pourquoi il a freiné trop tard.", en: "Task 1: using how the nervous system works, explain why he braked too late.", rubric: grid(2, 2, 1),
          sFr: ["Freiner suppose de voir l'enfant (récepteur : œil), de transmettre le message au cerveau, puis de commander les muscles par les nerfs moteurs.", "L'alcool ralentit la transmission et le traitement des messages nerveux : le temps de réaction s'allonge et la moto parcourt plus de distance avant le freinage."],
          sEn: ["Braking requires seeing the child (receptor: eye), sending the message to the brain, then commanding the muscles through motor nerves.", "Alcohol slows the transmission and processing of nerve messages: reaction time increases and the motorbike travels further before braking."] }),
        essay({ d: 2, fr: "Tâche 2 : rédige un court message de sensibilisation (quatre conseils) pour les conducteurs de moto-taxi.", en: "Task 2: write a short awareness message (four tips) for motorbike-taxi riders.", rubric: grid(2, 2, 1),
          sFr: ["Ne pas boire d'alcool ni consommer de drogue avant de conduire ; se reposer en cas de fatigue.", "Porter le casque, respecter la vitesse et ralentir près des écoles et des marchés."],
          sEn: ["Do not drink alcohol or take drugs before riding; rest when tired.", "Wear a helmet, keep to the speed limit and slow down near schools and markets."] }),
      ]),
    ]),
  ]),
  seq("CL_3E", "SVT", 5, 90, [
    partA(10, [
      B("SVT.GENETIQUE", "Exercice 1 – Savoirs : l'hérédité (5 points)", "Exercise 1 – Knowledge: heredity (5 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Combien de chromosomes contient une cellule humaine ordinaire (non sexuelle) ?", en: "1° How many chromosomes does an ordinary (non-sex) human cell contain?", ans: 46,
          sFr: ["23 paires de chromosomes, soit 46."], sEn: ["23 pairs of chromosomes, that is 46."] }),
        mcq({ d: 1, points: 1, fr: "2° Un gène est :", en: "2° A gene is:", c: [t("une portion d'ADN qui commande un caractère", "a section of DNA controlling a characteristic"), t("une cellule sexuelle", "a sex cell"), t("un organe du noyau visible à l'œil nu", "a part of the nucleus visible to the naked eye"), t("une maladie héréditaire", "an inherited disease")], ok: 0,
          sFr: ["Le gène est un segment d'ADN porté par un chromosome."], sEn: ["A gene is a segment of DNA carried by a chromosome."] }),
        tf({ d: 1, points: 1, fr: "3° Le sexe de l'enfant dépend du chromosome X ou Y apporté par le spermatozoïde.", en: "3° The sex of the child depends on the X or Y chromosome brought by the sperm.", ok: true,
          sFr: ["L'ovule porte toujours un X ; le spermatozoïde porte X (fille) ou Y (garçon) : vrai."], sEn: ["The egg always carries an X; the sperm carries X (girl) or Y (boy): true."] }),
        mcq({ d: 1, points: 1, fr: "4° Les chromosomes sexuels d'une femme sont :", en: "4° A woman's sex chromosomes are:", c: ["XX", "XY", "YY", "X"], ok: 0,
          sFr: ["Femme : XX ; homme : XY."], sEn: ["Woman: XX; man: XY."] }),
        tf({ d: 1, points: 1, fr: "5° Les muscles développés par un sportif se transmettent à ses enfants.", en: "5° Muscles built up by an athlete are passed on to his children.", ok: false,
          sFr: ["Faux : un caractère acquis au cours de la vie ne modifie pas les gènes des cellules sexuelles."], sEn: ["False: a characteristic acquired during life does not change the genes of sex cells."] }),
      ]),
      B("SVT.GENETIQUE", "Exercice 2 – Exploitation d'un arbre généalogique (5 points)", "Exercise 2 – Using a pedigree (5 marks)",
        "La figure ci-dessous représente une famille dans laquelle apparaît l'albinisme. On note A l'allèle de la pigmentation normale et a celui de l'albinisme.",
        "The figure below shows a family in which albinism appears. Let A be the allele for normal pigmentation and a the allele for albinism.", [
        mcq({ d: 2, points: 2, fr: "1° L'allèle de l'albinisme est :", en: "1° The allele for albinism is:", c: [t("récessif", "recessive"), t("dominant", "dominant"), t("porté par le chromosome Y", "carried on the Y chromosome"), t("absent chez les parents", "absent in the parents")], ok: 0,
          sFr: ["Les parents I1 et I2 sont non atteints mais ont une fille albinos (II2).", "Ils portent donc l'allèle sans l'exprimer : il est récessif."], sEn: ["Parents I1 and I2 are unaffected but have an albino daughter (II2).", "So they carry the allele without showing it: it is recessive."] }),
        mcq({ d: 2, points: 2, fr: "2° Le génotype des parents I1 et I2 est :", en: "2° The genotype of parents I1 and I2 is:", c: [t("Aa et Aa", "Aa and Aa"), t("AA et AA", "AA and AA"), t("aa et aa", "aa and aa"), t("AA et aa", "AA and aa")], ok: 0,
          sFr: ["II2 est aa : elle a reçu un a de chaque parent.", "Les parents étant non atteints, ils sont hétérozygotes Aa."], sEn: ["II2 is aa: she received one a from each parent.", "As the parents are unaffected, they are heterozygous Aa."] }),
        mcq({ d: 2, points: 1, fr: "3° Pour un prochain enfant de ce couple, le risque d'être albinos est de :", en: "3° For a next child of this couple, the risk of being albino is:", c: ["1/4", "1/2", "3/4", "0"], ok: 0,
          sFr: ["Aa × Aa donne AA, Aa, Aa, aa avec la même probabilité.", "Un cas sur quatre est aa : 1/4."], sEn: ["Aa × Aa gives AA, Aa, Aa, aa with equal probability.", "One case in four is aa: 1/4."] }),
      ], FIG_PEDIGREE),
    ]),
    partB(10, [
      B("SVT.GENETIQUE", "Situation – Le mariage entre cousins (10 points)", "Situation – Marriage between cousins (10 marks)",
        "Dans un village, Pierre et sa cousine germaine Claire veulent se marier. Le grand-père commun de Pierre et de Claire était albinos, mais aucun des deux n'est atteint.",
        "In a village, Pierre and his first cousin Claire want to marry. Pierre and Claire's common grandfather was albino, but neither of them is affected.", [
        essay({ d: 3, fr: "Tâche 1 : explique pourquoi ce couple a plus de risques qu'un autre d'avoir un enfant albinos.", en: "Task 1: explain why this couple has a higher risk than others of having an albino child.", rubric: grid(2, 2, 1),
          sFr: ["Le grand-père aa a transmis un allèle a à chacun de ses enfants ; Pierre et Claire peuvent avoir hérité de cet allèle et être porteurs sains (Aa).", "Si les deux sont Aa, chaque enfant a un risque de 1/4 d'être aa ; entre personnes apparentées, la probabilité d'être porteurs du même allèle est plus grande."],
          sEn: ["The aa grandfather passed an a allele to each of his children; Pierre and Claire may have inherited it and be healthy carriers (Aa).", "If both are Aa, each child has a 1/4 risk of being aa; between relatives, the chance of carrying the same allele is higher."] }),
        essay({ d: 2, fr: "Tâche 2 : rédige les conseils qu'un agent de santé pourrait donner à ce couple.", en: "Task 2: write the advice a health worker could give this couple.", rubric: grid(2, 2, 1),
          sFr: ["Consulter un médecin pour un conseil génétique et comprendre les risques.", "Un enfant albinos doit être protégé du soleil (vêtements, crème, lunettes) et suivi pour la vue ; il doit être accepté sans discrimination."],
          sEn: ["See a doctor for genetic counselling and understand the risks.", "An albino child must be protected from the sun (clothing, sunscreen, glasses) and have eye check-ups; he must be accepted without discrimination."] }),
      ]),
    ]),
  ]),
  seq("CL_3E", "SVT", 6, 90, [
    partA(10, [
      B("FS.SVT.ECOLOGIE", "Exercice 1 – Questions de cours : protéger l'environnement (5 points)", "Exercise 1 – Course questions: protecting the environment (5 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Planter des arbres sur une zone déboisée s'appelle :", en: "1° Planting trees on a cleared area is called:", c: [t("le reboisement", "reforestation"), t("le défrichement", "land clearing"), t("le brûlis", "slash-and-burn"), t("l'érosion", "erosion")], ok: 0,
          sFr: ["Le reboisement reconstitue la couverture forestière."], sEn: ["Reforestation restores the forest cover."] }),
        mcq({ d: 1, points: 1, fr: "2° Une source d'énergie renouvelable est :", en: "2° A renewable energy source is:", c: [t("le soleil", "the sun"), t("le pétrole", "oil"), t("le charbon minéral", "coal"), t("le gaz naturel", "natural gas")], ok: 0,
          sFr: ["L'énergie solaire ne s'épuise pas à notre échelle ; les combustibles fossiles s'épuisent."], sEn: ["Solar energy does not run out on our timescale; fossil fuels do."] }),
        tf({ d: 1, points: 1, fr: "3° Les feux de brousse enrichissent durablement le sol.", en: "3° Bush fires enrich the soil in the long term.", ok: false,
          sFr: ["Faux : les cendres fertilisent brièvement, mais l'humus détruit et l'érosion appauvrissent le sol."], sEn: ["False: ash fertilises briefly, but destroyed humus and erosion make the soil poorer."] }),
        mcq({ d: 1, points: 1, fr: "4° Une aire protégée du Cameroun est :", en: "4° A protected area of Cameroon is:", c: [t("le parc national de Waza", "Waza National Park"), t("le port de Douala", "the port of Douala"), t("le marché central de Yaoundé", "Yaoundé central market"), t("l'aéroport de Garoua", "Garoua airport")], ok: 0,
          sFr: ["Le parc national de Waza, dans l'Extrême-Nord, protège la faune de la savane."], sEn: ["Waza National Park, in the Far North, protects savanna wildlife."] }),
        tf({ d: 1, points: 1, fr: "5° Le tri des déchets facilite leur recyclage.", en: "5° Sorting waste makes recycling easier.", ok: true,
          sFr: ["Des déchets triés (plastiques, métaux, matières organiques) peuvent être traités séparément : vrai."], sEn: ["Sorted waste (plastics, metals, organic matter) can be processed separately: true."] }),
      ]),
      B("FS.SVT.ECOLOGIE", "Exercice 2 – Exploitation d'un graphique : la déforestation (5 points)", "Exercise 2 – Using a graph: deforestation (5 marks)",
        "Le graphique ci-dessous montre l'évolution de la surface forestière d'une commune du Centre.", "The graph below shows how the forest area of a council in the Centre region has changed.", [
        num({ d: 1, points: 2, fr: "1° Quelle surface de forêt, en milliers d'hectares, a disparu entre 1990 et 2020 ?", en: "1° What area of forest, in thousands of hectares, disappeared between 1990 and 2020?", ans: 35,
          sFr: ["Lecture : 80 en 1990 et 45 en 2020.", "80 − 45 = 35 milliers d'hectares."], sEn: ["Reading: 80 in 1990 and 45 in 2020.", "80 − 45 = 35 thousand hectares."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la perte moyenne de forêt par an entre 1990 et 2020, en hectares, arrondie à l'unité.", en: "2° Calculate the average forest loss per year between 1990 and 2020, in hectares, to the nearest whole number.", ans: 1167, tol: 0.001,
          sFr: ["35 000 ha perdus en 30 ans.", "35 000 / 30 ≈ 1 167 ha par an."], sEn: ["35,000 ha lost in 30 years.", "35,000 / 30 ≈ 1,167 ha per year."] }),
        mcq({ d: 1, points: 1, fr: "3° Une conséquence probable de cette évolution est :", en: "3° A likely consequence of this trend is:", c: [t("l'érosion des sols et la perte de biodiversité", "soil erosion and loss of biodiversity"), t("l'augmentation des pluies", "more rainfall"), t("l'enrichissement des sols", "richer soils"), t("le retour des grands animaux", "the return of large animals")], ok: 0,
          sFr: ["Sans arbres, le sol n'est plus protégé et les animaux perdent leur habitat."], sEn: ["Without trees, the soil is unprotected and animals lose their habitat."] }),
      ], FIG_FORET),
    ]),
    partB(10, [
      B("FS.SVT.ECOLOGIE", "Situation – La colline de Bafoussam (10 points)", "Situation – The Bafoussam hill (10 marks)",
        "Le club environnement de ton collège veut reboiser une colline dénudée près de Bafoussam, où les pluies emportent la terre jusque dans les maisons du bas.",
        "Your school's environment club wants to replant trees on a bare hill near Bafoussam, where rain washes soil down into the houses below.", [
        essay({ d: 2, fr: "Tâche 1 : explique aux habitants du quartier l'intérêt de reboiser cette colline.", en: "Task 1: explain to the residents why replanting this hill is useful.", rubric: grid(2, 2, 1),
          sFr: ["Les racines retiennent le sol et le feuillage freine les gouttes de pluie : l'érosion et les coulées de boue diminuent.", "Les arbres abritent des animaux, fournissent ombre, fruits ou bois et améliorent la qualité de l'air."],
          sEn: ["Roots hold the soil and leaves break the fall of raindrops: erosion and mudflows decrease.", "Trees shelter animals, provide shade, fruit or wood and improve air quality."] }),
        essay({ d: 2, fr: "Tâche 2 : propose un plan d'action en quatre étapes pour réussir ce reboisement.", en: "Task 2: propose a four-step action plan for this replanting to succeed.", rubric: grid(2, 2, 1),
          sFr: ["Choisir des espèces adaptées et préparer une pépinière ; obtenir l'accord de la commune et des propriétaires.", "Planter au début des pluies en courbes de niveau, puis entretenir (arrosage, désherbage) et protéger les plants des feux et du bétail."],
          sEn: ["Choose suitable species and set up a nursery; get the agreement of the council and landowners.", "Plant at the start of the rains along contour lines, then maintain (watering, weeding) and protect the seedlings from fire and cattle."] }),
      ]),
    ]),
  ]),
];

// ─── 2nde : physique (A 24 + B 16 = 40 points, 1 h 30) ──────────────────────────────────────────────────────────
const PHY_2NDE: PaperSeed[] = [
  seq("CL_2NDE", "PHY", 4, 90, [
    partA(24, [
      B("PHY.OPTIQUE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        tf({ d: 1, points: 2, fr: "1° Dans un milieu transparent et homogène, la lumière se propage en ligne droite.", en: "1° In a transparent, uniform medium, light travels in straight lines.", ok: true,
          sFr: ["C'est le principe de propagation rectiligne de la lumière : vrai."], sEn: ["This is the principle of rectilinear propagation of light: true."] }),
        mcq({ d: 1, points: 2, fr: "2° La vitesse de la lumière dans le vide vaut environ :", en: "2° The speed of light in a vacuum is about:", c: ["3 × 10⁸ m/s", "3 × 10⁵ m/s", "340 m/s", "3 × 10⁶ km/s"], ok: 0,
          sFr: ["c ≈ 3 × 10⁸ m/s, soit 300 000 km/s."], sEn: ["c ≈ 3 × 10⁸ m/s, that is 300,000 km/s."] }),
        mcq({ d: 1, points: 2, fr: "3° Lors d'une réflexion sur un miroir plan :", en: "3° In reflection on a plane mirror:", c: [t("l'angle de réflexion est égal à l'angle d'incidence", "the angle of reflection equals the angle of incidence"), t("l'angle de réflexion est le double de l'angle d'incidence", "the angle of reflection is twice the angle of incidence"), t("le rayon réfléchi sort du plan d'incidence", "the reflected ray leaves the plane of incidence"), t("la lumière change de milieu", "light changes medium")], ok: 0,
          sFr: ["Lois de Descartes pour la réflexion : même plan, r = i."], sEn: ["Laws of reflection: same plane, r = i."] }),
        mcq({ d: 1, points: 2, fr: "4° L'indice de réfraction n d'un milieu où la lumière se propage à la vitesse v est :", en: "4° The refractive index n of a medium where light travels at speed v is:", c: ["n = c / v", "n = v / c", "n = c × v", "n = c − v"], ok: 0,
          sFr: ["n = c / v ; comme v < c, n > 1."], sEn: ["n = c / v; since v < c, n > 1."] }),
      ]),
      B("PHY.OPTIQUE", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "La figure ci-dessous montre un rayon lumineux qui passe de l'air (n = 1) dans l'eau (n = 1,33) avec un angle d'incidence i = 45°. On donne c = 3 × 10⁸ m/s.",
        "The figure below shows a light ray passing from air (n = 1) into water (n = 1.33) with an angle of incidence i = 45°. Given c = 3 × 10⁸ m/s.", [
        num({ d: 1, points: 2, fr: "1° Quelle est la valeur de l'angle de réflexion, en degrés ?", en: "1° What is the angle of reflection, in degrees?", ans: 45,
          sFr: ["Loi de la réflexion : r' = i.", "r' = 45°."], sEn: ["Law of reflection: r' = i.", "r' = 45°."] }),
        num({ d: 2, points: 3, fr: "2° Calcule l'angle de réfraction r, en degrés, arrondi au dixième.", en: "2° Calculate the angle of refraction r, in degrees, to one decimal place.", ans: 32.1, tol: 0.01,
          sFr: ["Loi de Snell-Descartes : 1 × sin 45° = 1,33 × sin r.", "sin r = 0,707 1 / 1,33 ≈ 0,531 7, donc r ≈ 32,1°."], sEn: ["Snell's law: 1 × sin 45° = 1.33 × sin r.", "sin r = 0.707 1 / 1.33 ≈ 0.531 7, so r ≈ 32.1°."] }),
        num({ d: 1, points: 3, fr: "3° Calcule la vitesse de la lumière dans l'eau, en 10⁸ m/s, arrondie au centième.", en: "3° Calculate the speed of light in water, in 10⁸ m/s, to two decimal places.", ans: 2.26, tol: 0.01,
          sFr: ["v = c / n = 3 × 10⁸ / 1,33.", "v ≈ 2,26 × 10⁸ m/s."], sEn: ["v = c / n = 3 × 10⁸ / 1.33.", "v ≈ 2.26 × 10⁸ m/s."] }),
      ], FIG_REFRACTION),
      B("PHY.OPTIQUE", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "La figure ci-dessous représente un demi-cylindre de verre d'indice n = 1,5 placé dans l'air.", "The figure below shows a glass half-cylinder of index n = 1.5 placed in air.", [
        num({ d: 2, points: 4, fr: "1° Calcule l'angle limite de réfraction λ du verre vers l'air, en degrés, arrondi au dixième.", en: "1° Calculate the critical angle λ from glass to air, in degrees, to one decimal place.", ans: 41.8, tol: 0.01,
          sFr: ["À l'angle limite, l'angle de réfraction vaut 90° : 1,5 × sin λ = 1.", "sin λ = 1 / 1,5 ≈ 0,667, donc λ ≈ 41,8°."], sEn: ["At the critical angle, the angle of refraction is 90°: 1.5 × sin λ = 1.", "sin λ = 1 / 1.5 ≈ 0.667, so λ ≈ 41.8°."] }),
        tf({ d: 2, points: 4, fr: "2° Avec i = 50° sur la face plane, il y a réflexion totale.", en: "2° With i = 50° on the flat face, total internal reflection occurs.", ok: true,
          sFr: ["La lumière va d'un milieu plus réfringent vers un milieu moins réfringent.", "i = 50° > λ ≈ 41,8° : la réflexion est totale, vrai."], sEn: ["Light goes from a denser medium to a less dense one.", "i = 50° > λ ≈ 41.8°: reflection is total, true."] }),
      ], FIG_DEMI_DISQUE),
    ]),
    partB(16, [
      B("PHY.OPTIQUE", "Situation – Le pêcheur du lac Barombi (16 points)", "Situation – The Lake Barombi fisherman (16 marks)",
        "Un pêcheur du lac Barombi Mbo vise à la lance un poisson situé à 1,2 m sous la surface, presque à la verticale. Pour une observation presque verticale, la profondeur apparente vaut h' = h / n, avec n = 1,33 pour l'eau.",
        "A fisherman on Lake Barombi Mbo aims a spear at a fish 1.2 m below the surface, almost vertically below him. For near-vertical viewing, the apparent depth is h' = h / n, with n = 1.33 for water.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la profondeur à laquelle le pêcheur voit le poisson, en m, arrondie au centième.", en: "Task 1: calculate the depth at which the fisherman sees the fish, in m, to two decimal places.", ans: 0.9, tol: 0.01,
          sFr: ["h' = h / n = 1,2 / 1,33.", "h' ≈ 0,90 m : le poisson paraît moins profond qu'il n'est."], sEn: ["h' = h / n = 1.2 / 1.33.", "h' ≈ 0.90 m: the fish looks shallower than it is."] }),
        essay({ d: 2, fr: "Tâche 2 : explique au pêcheur pourquoi il manque souvent le poisson et comment il doit viser.", en: "Task 2: explain to the fisherman why he often misses the fish and how he should aim.", rubric: grid(3, 3, 2),
          sFr: ["La lumière venant du poisson se réfracte en sortant de l'eau et s'écarte de la normale ; l'œil prolonge les rayons en ligne droite et voit une image plus haute que le poisson.", "En visant l'image, la lance passe au-dessus du poisson : il faut viser plus bas que l'endroit où il le voit."],
          sEn: ["Light from the fish refracts as it leaves the water and bends away from the normal; the eye extends the rays in straight lines and sees an image higher than the fish.", "Aiming at the image, the spear passes above the fish: he must aim lower than where he sees it."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "PHY", 5, 90, [
    partA(24, [
      B("FX.PHY.DIPOLES", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° La loi d'Ohm pour un résistor s'écrit :", en: "1° Ohm's law for a resistor is:", c: ["U = R × I", "U = R / I", "U = I / R", "U = R + I"], ok: 0,
          sFr: ["La tension aux bornes d'un résistor est proportionnelle à l'intensité : U = R I."], sEn: ["The voltage across a resistor is proportional to the current: V = R I."] }),
        mcq({ d: 1, points: 2, fr: "2° Deux résistors R1 et R2 en série ont une résistance équivalente :", en: "2° Two resistors R1 and R2 in series have an equivalent resistance of:", c: ["R1 + R2", "R1 × R2", "R1R2 / (R1 + R2)", "|R1 − R2|"], ok: 0,
          sFr: ["En série, les résistances s'ajoutent."], sEn: ["In series, resistances add up."] }),
        tf({ d: 1, points: 2, fr: "3° Pour deux résistors en dérivation, 1/Req = 1/R1 + 1/R2.", en: "3° For two resistors in parallel, 1/Req = 1/R1 + 1/R2.", ok: true,
          sFr: ["En dérivation, les conductances s'ajoutent : vrai."], sEn: ["In parallel, conductances add up: true."] }),
        mcq({ d: 1, points: 2, fr: "4° L'unité de résistance électrique est :", en: "4° The unit of electrical resistance is:", c: [t("l'ohm (Ω)", "the ohm (Ω)"), t("le volt (V)", "the volt (V)"), t("l'ampère (A)", "the ampere (A)"), t("le watt (W)", "the watt (W)")], ok: 0,
          sFr: ["La résistance s'exprime en ohms (Ω)."], sEn: ["Resistance is measured in ohms (Ω)."] }),
      ]),
      B("FX.PHY.DIPOLES", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On considère le circuit représenté sur la figure ci-dessous.", "Consider the circuit shown in the figure below.", [
        num({ d: 1, points: 2, fr: "1° Calcule la résistance équivalente R' de R2 et R3 en dérivation, en Ω.", en: "1° Calculate the equivalent resistance R' of R2 and R3 in parallel, in Ω.", ans: 4,
          sFr: ["R' = R2 R3 / (R2 + R3) = 6 × 12 / 18.", "R' = 4 Ω."], sEn: ["R' = R2 R3 / (R2 + R3) = 6 × 12 / 18.", "R' = 4 Ω."] }),
        num({ d: 1, points: 2, fr: "2° Sachant que R' = 4 Ω, calcule la résistance équivalente du circuit, en Ω.", en: "2° Given R' = 4 Ω, calculate the equivalent resistance of the circuit, in Ω.", ans: 8,
          sFr: ["R1 est en série avec R'.", "Req = 4 + 4 = 8 Ω."], sEn: ["R1 is in series with R'.", "Req = 4 + 4 = 8 Ω."] }),
        num({ d: 1, points: 2, fr: "3° Avec Req = 8 Ω, calcule l'intensité I délivrée par le générateur, en A.", en: "3° With Req = 8 Ω, calculate the current I delivered by the source, in A.", ans: 1.5,
          sFr: ["I = E / Req = 12 / 8.", "I = 1,5 A."], sEn: ["I = E / Req = 12 / 8.", "I = 1.5 A."] }),
        num({ d: 1, points: 2, fr: "4° Avec I = 1,5 A, calcule la tension U1 aux bornes de R1, en V.", en: "4° With I = 1.5 A, calculate the voltage V1 across R1, in V.", ans: 6,
          sFr: ["U1 = R1 × I = 4 × 1,5.", "U1 = 6 V."], sEn: ["V1 = R1 × I = 4 × 1.5.", "V1 = 6 V."] }),
      ], FIG_RESISTORS),
      B("FX.PHY.DIPOLES", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On reprend le circuit de la figure ci-dessous. On admet que I = 1,5 A et que la tension entre A et B vaut UAB = 6 V.", "Use again the circuit in the figure below. Take I = 1.5 A and the voltage between A and B as VAB = 6 V.", [
        num({ d: 1, points: 3, fr: "1° Calcule l'intensité I2 du courant qui traverse R2, en A.", en: "1° Calculate the current I2 through R2, in A.", ans: 1,
          sFr: ["I2 = UAB / R2 = 6 / 6.", "I2 = 1 A."], sEn: ["I2 = VAB / R2 = 6 / 6.", "I2 = 1 A."] }),
        num({ d: 1, points: 3, fr: "2° Calcule l'intensité I3 du courant qui traverse R3, en A.", en: "2° Calculate the current I3 through R3, in A.", ans: 0.5,
          sFr: ["I3 = UAB / R3 = 6 / 12 = 0,5 A.", "Vérification par la loi des nœuds : I2 + I3 = 1,5 A = I."], sEn: ["I3 = VAB / R3 = 6 / 12 = 0.5 A.", "Check with the junction rule: I2 + I3 = 1.5 A = I."] }),
        num({ d: 2, points: 2, fr: "3° Calcule la puissance dissipée par effet Joule dans R1, en W.", en: "3° Calculate the power dissipated as heat in R1, in W.", ans: 9,
          sFr: ["P = R1 × I² = 4 × 1,5².", "P = 4 × 2,25 = 9 W."], sEn: ["P = R1 × I² = 4 × 1.5².", "P = 4 × 2.25 = 9 W."] }),
      ], FIG_RESISTORS),
    ]),
    partB(16, [
      B("FX.PHY.DIPOLES", "Situation – La lampe de chevet (16 points)", "Situation – The bedside lamp (16 marks)",
        "Pour lire le soir pendant les coupures d'électricité à Kumba, Aïcha veut alimenter une lampe « 6 V ; 3 W » avec une pile de 9 V. Son frère propose d'ajouter un résistor en série, comme sur le schéma ci-dessous.",
        "To read in the evening during power cuts in Kumba, Aïcha wants to run a '6 V; 3 W' lamp from a 9 V battery. Her brother suggests adding a resistor in series, as in the diagram below.", [
        num({ d: 1, points: 5, fr: "Tâche 1 : calcule l'intensité nominale de la lampe, en A.", en: "Task 1: calculate the rated current of the lamp, in A.", ans: 0.5,
          sFr: ["P = U × I, donc I = P / U.", "I = 3 / 6 = 0,5 A."], sEn: ["P = V × I, so I = P / V.", "I = 3 / 6 = 0.5 A."] }),
        num({ d: 2, points: 6, fr: "Tâche 2 : sachant que I = 0,5 A, calcule la résistance R qui permet à la lampe de fonctionner normalement, en Ω.", en: "Task 2: given I = 0.5 A, calculate the resistance R that lets the lamp work normally, in Ω.", ans: 6,
          sFr: ["Loi d'additivité des tensions : UR = 9 − 6 = 3 V.", "R = UR / I = 3 / 0,5 = 6 Ω."], sEn: ["Voltages add up: VR = 9 − 6 = 3 V.", "R = VR / I = 3 / 0.5 = 6 Ω."] }),
        essay({ d: 2, fr: "Tâche 3 : explique à Aïcha ce qui se passerait si elle branchait la lampe directement sur la pile de 9 V, puis avec un résistor de 20 Ω.", en: "Task 3: explain to Aïcha what would happen if she connected the lamp directly to the 9 V battery, then with a 20 Ω resistor.", rubric: grid(2, 2, 1),
          sFr: ["Directement sur 9 V, la lampe est en surtension : l'intensité dépasse 0,5 A et le filament risque de griller.", "Avec 20 Ω, la résistance totale est trop grande : l'intensité est inférieure à 0,5 A et la lampe éclaire faiblement."],
          sEn: ["Directly on 9 V, the lamp is over-voltage: the current exceeds 0.5 A and the filament may burn out.", "With 20 Ω, the total resistance is too large: the current is below 0.5 A and the lamp glows dimly."] }),
      ], FIG_LAMPE),
    ]),
  ]),
  seq("CL_2NDE", "PHY", 6, 90, [
    partA(24, [
      B("PF.PHY.TRANSISTOR", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Les trois bornes d'un transistor sont :", en: "1° The three terminals of a transistor are:", c: [t("la base, le collecteur et l'émetteur", "the base, the collector and the emitter"), t("l'anode, la cathode et la grille", "the anode, the cathode and the grid"), t("la phase, le neutre et la terre", "live, neutral and earth"), t("l'entrée, la sortie et la masse", "input, output and ground")], ok: 0,
          sFr: ["Transistor bipolaire : base B, collecteur C, émetteur E."], sEn: ["Bipolar transistor: base B, collector C, emitter E."] }),
        mcq({ d: 1, points: 2, fr: "2° La relation entre les intensités d'un transistor est :", en: "2° The relation between a transistor's currents is:", c: ["IE = IB + IC", "IC = IB + IE", "IB = IC + IE", "IE = IC − IB"], ok: 0,
          sFr: ["Loi des nœuds appliquée au transistor : le courant d'émetteur est la somme des deux autres."], sEn: ["Junction rule applied to the transistor: the emitter current is the sum of the other two."] }),
        tf({ d: 1, points: 2, fr: "3° La sortie d'une porte ET vaut 1 seulement si toutes ses entrées valent 1.", en: "3° The output of an AND gate is 1 only if all its inputs are 1.", ok: true,
          sFr: ["Table de vérité de la porte ET : vrai."], sEn: ["Truth table of the AND gate: true."] }),
        mcq({ d: 1, points: 2, fr: "4° Une porte NON (inverseur) dont l'entrée vaut 0 donne en sortie :", en: "4° A NOT gate (inverter) with input 0 gives an output of:", c: ["1", "0", "2", t("une valeur indéterminée", "an undefined value")], ok: 0,
          sFr: ["La porte NON inverse l'état logique : 0 donne 1."], sEn: ["The NOT gate inverts the logic state: 0 gives 1."] }),
      ]),
      B("PF.PHY.TRANSISTOR", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "Dans le montage de la figure ci-dessous, le transistor fonctionne en régime linéaire avec un gain en courant β = 100. On mesure IB = 0,2 mA.",
        "In the circuit in the figure below, the transistor works in its linear mode with current gain β = 100. IB = 0.2 mA is measured.", [
        num({ d: 1, points: 3, fr: "1° Calcule l'intensité IC du courant de collecteur, en mA.", en: "1° Calculate the collector current IC, in mA.", ans: 20,
          sFr: ["IC = β × IB.", "IC = 100 × 0,2 = 20 mA."], sEn: ["IC = β × IB.", "IC = 100 × 0.2 = 20 mA."] }),
        num({ d: 1, points: 3, fr: "2° Avec IC = 20 mA, calcule l'intensité IE du courant d'émetteur, en mA.", en: "2° With IC = 20 mA, calculate the emitter current IE, in mA.", ans: 20.2,
          sFr: ["IE = IB + IC.", "IE = 0,2 + 20 = 20,2 mA."], sEn: ["IE = IB + IC.", "IE = 0.2 + 20 = 20.2 mA."] }),
        tf({ d: 2, points: 2, fr: "3° Si l'on supprime le courant de base (IB = 0), la lampe s'éteint.", en: "3° If the base current is removed (IB = 0), the lamp goes out.", ok: true,
          sFr: ["Sans courant de base, le transistor est bloqué : IC = 0 et la lampe s'éteint, vrai."], sEn: ["With no base current, the transistor is off: IC = 0 and the lamp goes out, true."] }),
      ], FIG_TRANSISTOR),
      B("PF.PHY.PORTES_LOGIQUES", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On étudie le circuit logique de la figure ci-dessous.", "We study the logic circuit in the figure below.", [
        num({ d: 1, points: 2, fr: "1° Quelle est la valeur de S pour A = 1 et B = 1 ?", en: "1° What is the value of S for A = 1 and B = 1?", ans: 0,
          sFr: ["A ET B = 1.", "La porte NON inverse : S = 0."], sEn: ["A AND B = 1.", "The NOT gate inverts: S = 0."] }),
        num({ d: 1, points: 2, fr: "2° Quelle est la valeur de S pour A = 1 et B = 0 ?", en: "2° What is the value of S for A = 1 and B = 0?", ans: 1,
          sFr: ["A ET B = 0.", "S = NON 0 = 1."], sEn: ["A AND B = 0.", "S = NOT 0 = 1."] }),
        num({ d: 2, points: 2, fr: "3° Pour combien des quatre combinaisons d'entrées la sortie S vaut-elle 1 ?", en: "3° For how many of the four input combinations is the output S equal to 1?", ans: 3,
          sFr: ["A ET B ne vaut 1 que pour (1 ; 1).", "S vaut donc 1 pour les trois autres combinaisons."], sEn: ["A AND B is 1 only for (1; 1).", "So S is 1 for the other three combinations."] }),
        mcq({ d: 1, points: 2, fr: "4° Ce circuit est équivalent à une seule porte :", en: "4° This circuit is equivalent to a single gate:", c: [t("NON-ET (NAND)", "NAND"), t("OU (OR)", "OR"), t("NON-OU (NOR)", "NOR"), t("OU exclusif (XOR)", "XOR")], ok: 0,
          sFr: ["Une porte ET suivie d'une porte NON forme une porte NON-ET."], sEn: ["An AND gate followed by a NOT gate forms a NAND gate."] }),
      ], FIG_NAND),
    ]),
    partB(16, [
      B("PF.PHY.PORTES_LOGIQUES", "Situation – L'alarme de la boutique (16 points)", "Situation – The shop alarm (16 marks)",
        "Un commerçant de Bertoua veut une alarme qui sonne (S = 1) si la porte est ouverte (A = 1) OU si la fenêtre est ouverte (B = 1), mais seulement quand le système est armé (C = 1). On a donc S = (A OU B) ET C.",
        "A shopkeeper in Bertoua wants an alarm that rings (S = 1) if the door is open (A = 1) OR the window is open (B = 1), but only when the system is armed (C = 1). So S = (A OR B) AND C.", [
        num({ d: 2, points: 5, fr: "Tâche 1 : parmi les 8 combinaisons possibles de A, B et C, pour combien l'alarme sonne-t-elle ?", en: "Task 1: among the 8 possible combinations of A, B and C, for how many does the alarm ring?", ans: 3,
          sFr: ["Il faut C = 1 et (A OU B) = 1.", "Avec C = 1, (A ; B) vaut (1 ; 0), (0 ; 1) ou (1 ; 1) : 3 combinaisons."], sEn: ["We need C = 1 and (A OR B) = 1.", "With C = 1, (A; B) is (1; 0), (0; 1) or (1; 1): 3 combinations."] }),
        num({ d: 1, points: 5, fr: "Tâche 2 : la fenêtre est ouverte (B = 1), la porte fermée (A = 0) et le système désarmé (C = 0). Quelle est la valeur de S ?", en: "Task 2: the window is open (B = 1), the door closed (A = 0) and the system disarmed (C = 0). What is the value of S?", ans: 0,
          sFr: ["A OU B = 1.", "S = 1 ET 0 = 0 : l'alarme ne sonne pas."], sEn: ["A OR B = 1.", "S = 1 AND 0 = 0: the alarm does not ring."] }),
        essay({ d: 2, fr: "Tâche 3 : décris le circuit logique à réaliser avec des portes et explique le rôle de chaque porte.", en: "Task 3: describe the logic circuit to build with gates and explain the role of each gate.", rubric: grid(2, 3, 1),
          sFr: ["Les capteurs A et B attaquent une porte OU : sa sortie vaut 1 dès qu'une ouverture est détectée.", "La sortie de la porte OU et l'interrupteur d'armement C attaquent une porte ET, dont la sortie S commande la sirène."],
          sEn: ["Sensors A and B feed an OR gate: its output is 1 as soon as an opening is detected.", "The OR output and the arming switch C feed an AND gate, whose output S drives the siren."] }),
      ]),
    ]),
  ]),
];

// ─── 2nde : chimie (A 24 + B 16 = 40 points, 1 h 30) ────────────────────────────────────────────────────────────
const CHI_2NDE: PaperSeed[] = [
  seq("CL_2NDE", "CHI", 4, 90, [
    partA(24, [
      B("PF.CHI.ORGA_INTRO", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Un composé organique contient toujours l'élément :", en: "1° An organic compound always contains the element:", c: [t("carbone", "carbon"), t("azote", "nitrogen"), t("chlore", "chlorine"), t("soufre", "sulphur")], ok: 0,
          sFr: ["La chimie organique est la chimie des composés du carbone."], sEn: ["Organic chemistry is the chemistry of carbon compounds."] }),
        mcq({ d: 1, points: 2, fr: "2° Dans les molécules organiques, l'atome de carbone est :", en: "2° In organic molecules, the carbon atom is:", c: [t("tétravalent (4 liaisons)", "tetravalent (4 bonds)"), t("monovalent", "monovalent"), t("divalent", "divalent"), t("trivalent", "trivalent")], ok: 0,
          sFr: ["Avec 4 électrons de valence, le carbone forme 4 liaisons covalentes."], sEn: ["With 4 valence electrons, carbon forms 4 covalent bonds."] }),
        tf({ d: 1, points: 2, fr: "3° La combustion complète d'un composé organique produit du dioxyde de carbone qui trouble l'eau de chaux.", en: "3° Complete combustion of an organic compound produces carbon dioxide, which turns limewater milky.", ok: true,
          sFr: ["Le carbone du composé est oxydé en CO₂, mis en évidence par l'eau de chaux : vrai."], sEn: ["The compound's carbon is oxidised to CO₂, shown by limewater: true."] }),
        mcq({ d: 1, points: 2, fr: "4° Un hydrocarbure est un composé formé :", en: "4° A hydrocarbon is a compound made of:", c: [t("uniquement de carbone et d'hydrogène", "carbon and hydrogen only"), t("de carbone, d'hydrogène et d'oxygène", "carbon, hydrogen and oxygen"), t("d'hydrogène et d'oxygène", "hydrogen and oxygen"), t("de carbone seulement", "carbon only")], ok: 0,
          sFr: ["Hydrocarbure : CxHy, seulement C et H."], sEn: ["Hydrocarbon: CxHy, only C and H."] }),
      ]),
      B("PF.CHI.ORGA_INTRO", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On réalise l'analyse élémentaire de 0,58 g d'un hydrocarbure avec le montage de la figure ci-dessous. Le tube A gagne 0,90 g et le tube B gagne 1,76 g. On donne M(C) = 12 g/mol, M(H) = 1 g/mol, M(O) = 16 g/mol.",
        "An elemental analysis of 0.58 g of a hydrocarbon is carried out with the set-up in the figure below. Tube A gains 0.90 g and tube B gains 1.76 g. Given M(C) = 12 g/mol, M(H) = 1 g/mol, M(O) = 16 g/mol.", [
        num({ d: 2, points: 2, fr: "1° Calcule la masse de carbone contenue dans l'échantillon, en g.", en: "1° Calculate the mass of carbon in the sample, in g.", ans: 0.48,
          sFr: ["Le tube B retient le CO₂ : 44 g de CO₂ contiennent 12 g de carbone.", "m(C) = 1,76 × 12 / 44 = 0,48 g."], sEn: ["Tube B absorbs CO₂: 44 g of CO₂ contain 12 g of carbon.", "m(C) = 1.76 × 12 / 44 = 0.48 g."] }),
        num({ d: 2, points: 2, fr: "2° Calcule la masse d'hydrogène contenue dans l'échantillon, en g.", en: "2° Calculate the mass of hydrogen in the sample, in g.", ans: 0.1,
          sFr: ["Le tube A retient l'eau : 18 g d'eau contiennent 2 g d'hydrogène.", "m(H) = 0,90 × 2 / 18 = 0,10 g."], sEn: ["Tube A absorbs water: 18 g of water contain 2 g of hydrogen.", "m(H) = 0.90 × 2 / 18 = 0.10 g."] }),
        num({ d: 1, points: 2, fr: "3° Avec m(C) = 0,48 g, calcule le pourcentage massique de carbone, arrondi au dixième.", en: "3° With m(C) = 0.48 g, calculate the percentage by mass of carbon, to one decimal place.", ans: 82.8, tol: 0.005,
          sFr: ["%C = 0,48 / 0,58 × 100.", "%C ≈ 82,8 %."], sEn: ["%C = 0.48 / 0.58 × 100.", "%C ≈ 82.8%."] }),
        mcq({ d: 1, points: 2, fr: "4° Pourquoi place-t-on le tube à chlorure de calcium avant le tube à potasse ?", en: "4° Why is the calcium chloride tube placed before the potash tube?", c: [t("Parce que la potasse retiendrait aussi l'eau", "Because the potash would also absorb water"), t("Pour refroidir les gaz", "To cool the gases"), t("Pour retenir le dioxygène", "To absorb oxygen"), t("Sans raison particulière", "For no particular reason")], ok: 0,
          sFr: ["La potasse absorbe le CO₂ mais aussi l'eau : il faut d'abord retirer l'eau pour peser chaque produit séparément."], sEn: ["Potash absorbs CO₂ but also water: water must be removed first so each product is weighed separately."] }),
      ], FIG_ANALYSE),
      B("PF.CHI.ORGA_INTRO", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "L'hydrocarbure CxHy de l'exercice 2 contient 82,8 % de carbone et 17,2 % d'hydrogène en masse ; sa masse molaire est M = 58 g/mol.", "The hydrocarbon CxHy of exercise 2 contains 82.8% carbon and 17.2% hydrogen by mass; its molar mass is M = 58 g/mol.", [
        num({ d: 2, points: 3, fr: "1° Calcule x.", en: "1° Calculate x.", ans: 4, tol: 0.01,
          sFr: ["12x / M = 0,828.", "x = 0,828 × 58 / 12 ≈ 4."], sEn: ["12x / M = 0.828.", "x = 0.828 × 58 / 12 ≈ 4."] }),
        num({ d: 2, points: 3, fr: "2° Calcule y.", en: "2° Calculate y.", ans: 10, tol: 0.01,
          sFr: ["y / M = 0,172.", "y = 0,172 × 58 ≈ 10."], sEn: ["y / M = 0.172.", "y = 0.172 × 58 ≈ 10."] }),
        mcq({ d: 1, points: 2, fr: "3° La formule brute de cet hydrocarbure est :", en: "3° The molecular formula of this hydrocarbon is:", c: ["C₄H₁₀", "C₃H₈", "C₄H₈", "C₅H₁₂"], ok: 0,
          sFr: ["x = 4 et y = 10 : C₄H₁₀ (butane), et 4 × 12 + 10 = 58 g/mol."], sEn: ["x = 4 and y = 10: C₄H₁₀ (butane), and 4 × 12 + 10 = 58 g/mol."] }),
      ]),
    ]),
    partB(16, [
      B("PF.CHI.ORGA_INTRO", "Situation – Le solvant du laboratoire de Douala (16 points)", "Situation – The Douala laboratory solvent (16 marks)",
        "Une technicienne doit identifier un solvant liquide. Sa vapeur a une densité par rapport à l'air d = 1,59 (M = 29 d). L'analyse donne 52,2 % de carbone, 13,0 % d'hydrogène et 34,8 % d'oxygène en masse.",
        "A technician must identify a liquid solvent. Its vapour has a density relative to air d = 1.59 (M = 29 d). Analysis gives 52.2% carbon, 13.0% hydrogen and 34.8% oxygen by mass.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule la masse molaire du solvant, en g/mol, arrondie à l'unité.", en: "Task 1: calculate the molar mass of the solvent, in g/mol, to the nearest whole number.", ans: 46, tol: 0.01,
          sFr: ["M = 29 × d = 29 × 1,59.", "M ≈ 46 g/mol."], sEn: ["M = 29 × d = 29 × 1.59.", "M ≈ 46 g/mol."] }),
        mcq({ d: 2, points: 8, fr: "Tâche 2 : avec M = 46 g/mol, la formule brute du solvant est :", en: "Task 2: with M = 46 g/mol, the molecular formula of the solvent is:", c: ["C₂H₆O", "C₃H₈", "CH₄O", "C₂H₄O₂"], ok: 0,
          sFr: ["x = 0,522 × 46 / 12 ≈ 2 ; y = 0,130 × 46 ≈ 6 ; z = 0,348 × 46 / 16 ≈ 1.", "Formule C₂H₆O (par exemple l'éthanol)."], sEn: ["x = 0.522 × 46 / 12 ≈ 2; y = 0.130 × 46 ≈ 6; z = 0.348 × 46 / 16 ≈ 1.", "Formula C₂H₆O (for example ethanol)."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "CHI", 5, 90, [
    partA(24, [
      B("PF.CHI.TESTS_IONS", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)", "", "", [
        mcq({ d: 1, points: 2, fr: "1° Le réactif qui met en évidence les ions chlorure Cl⁻ est :", en: "1° The reagent that detects chloride ions Cl⁻ is:", c: [t("le nitrate d'argent", "silver nitrate"), t("la soude", "sodium hydroxide"), t("le chlorure de baryum", "barium chloride"), t("l'eau de chaux", "limewater")], ok: 0,
          sFr: ["Ag⁺ + Cl⁻ → AgCl, précipité blanc qui noircit à la lumière."], sEn: ["Ag⁺ + Cl⁻ → AgCl, a white precipitate that darkens in light."] }),
        mcq({ d: 1, points: 2, fr: "2° Avec la soude, les ions cuivre(II) Cu²⁺ donnent un précipité :", en: "2° With sodium hydroxide, copper(II) ions Cu²⁺ give a precipitate that is:", c: [t("bleu", "blue"), t("vert", "green"), t("rouille", "rust-coloured"), t("blanc", "white")], ok: 0,
          sFr: ["Cu²⁺ + 2 OH⁻ → Cu(OH)₂, précipité bleu."], sEn: ["Cu²⁺ + 2 OH⁻ → Cu(OH)₂, a blue precipitate."] }),
        tf({ d: 1, points: 2, fr: "3° Le chlorure de baryum permet d'identifier les ions sulfate SO₄²⁻.", en: "3° Barium chloride identifies sulphate ions SO₄²⁻.", ok: true,
          sFr: ["Ba²⁺ + SO₄²⁻ → BaSO₄, précipité blanc : vrai."], sEn: ["Ba²⁺ + SO₄²⁻ → BaSO₄, a white precipitate: true."] }),
        mcq({ d: 1, points: 2, fr: "4° Les ions fer(III) Fe³⁺ donnent avec la soude un précipité :", en: "4° Iron(III) ions Fe³⁺ give with sodium hydroxide a precipitate that is:", c: [t("rouille", "rust-coloured"), t("vert", "green"), t("bleu", "blue"), t("noir", "black")], ok: 0,
          sFr: ["Fe³⁺ + 3 OH⁻ → Fe(OH)₃, précipité rouille ; Fe²⁺ donne un précipité vert."], sEn: ["Fe³⁺ + 3 OH⁻ → Fe(OH)₃, rust-coloured; Fe²⁺ gives a green precipitate."] }),
      ]),
      B("PF.CHI.TESTS_IONS", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On ajoute quelques gouttes de soude à quatre solutions inconnues. Les résultats sont présentés sur la figure ci-dessous.", "A few drops of sodium hydroxide are added to four unknown solutions. The results are shown in the figure below.", [
        mcq({ d: 1, points: 2, fr: "1° Le tube T1 contient des ions :", en: "1° Tube T1 contains ions:", c: ["Cu²⁺", "Fe²⁺", "Fe³⁺", "Na⁺"], ok: 0,
          sFr: ["Précipité bleu avec la soude : ions cuivre(II)."], sEn: ["Blue precipitate with sodium hydroxide: copper(II) ions."] }),
        mcq({ d: 1, points: 2, fr: "2° Le tube T2 contient des ions :", en: "2° Tube T2 contains ions:", c: ["Fe²⁺", "Cu²⁺", "Fe³⁺", "Cl⁻"], ok: 0,
          sFr: ["Précipité vert : ions fer(II), qui forment Fe(OH)₂."], sEn: ["Green precipitate: iron(II) ions, forming Fe(OH)₂."] }),
        mcq({ d: 1, points: 2, fr: "3° Le tube T4 peut contenir :", en: "3° Tube T4 may contain:", c: [t("du chlorure de sodium", "sodium chloride"), t("du sulfate de cuivre", "copper sulphate"), t("du chlorure de fer(III)", "iron(III) chloride"), t("du sulfate de fer(II)", "iron(II) sulphate")], ok: 0,
          sFr: ["Aucun précipité : la solution ne contient ni Cu²⁺, ni Fe²⁺, ni Fe³⁺ ; Na⁺ ne précipite pas avec OH⁻."], sEn: ["No precipitate: the solution has no Cu²⁺, Fe²⁺ or Fe³⁺; Na⁺ does not precipitate with OH⁻."] }),
        mcq({ d: 2, points: 2, fr: "4° L'équation de la réaction dans le tube T3 est :", en: "4° The equation of the reaction in tube T3 is:", c: ["Fe³⁺ + 3 OH⁻ → Fe(OH)₃", "Fe²⁺ + 2 OH⁻ → Fe(OH)₂", "Cu²⁺ + 2 OH⁻ → Cu(OH)₂", "Fe³⁺ + OH⁻ → FeOH"], ok: 0,
          sFr: ["Précipité rouille : hydroxyde de fer(III) ; il faut 3 OH⁻ pour neutraliser la charge 3+."], sEn: ["Rust-coloured precipitate: iron(III) hydroxide; 3 OH⁻ balance the 3+ charge."] }),
      ], FIG_TUBES),
      B("PF.CHI.TESTS_IONS", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On verse un excès de nitrate d'argent dans 50 mL d'une solution de chlorure de sodium. On obtient 1,435 g de précipité de chlorure d'argent AgCl. On donne M(Ag) = 108 g/mol, M(Cl) = 35,5 g/mol.",
        "Excess silver nitrate is added to 50 mL of a sodium chloride solution. 1.435 g of silver chloride precipitate AgCl is obtained. Given M(Ag) = 108 g/mol, M(Cl) = 35.5 g/mol.", [
        num({ d: 2, points: 4, fr: "1° Calcule la quantité de matière d'ions chlorure dans la solution, en mol.", en: "1° Calculate the amount of chloride ions in the solution, in mol.", ans: 0.01,
          sFr: ["M(AgCl) = 108 + 35,5 = 143,5 g/mol ; n(AgCl) = 1,435 / 143,5 = 0,01 mol.", "Ag⁺ + Cl⁻ → AgCl : n(Cl⁻) = 0,01 mol."], sEn: ["M(AgCl) = 108 + 35.5 = 143.5 g/mol; n(AgCl) = 1.435 / 143.5 = 0.01 mol.", "Ag⁺ + Cl⁻ → AgCl: n(Cl⁻) = 0.01 mol."] }),
        num({ d: 2, points: 4, fr: "2° Avec n(Cl⁻) = 0,01 mol, calcule la concentration molaire en ions chlorure, en mol/L.", en: "2° With n(Cl⁻) = 0.01 mol, calculate the molar concentration of chloride ions, in mol/L.", ans: 0.2,
          sFr: ["C = n / V avec V = 0,050 L.", "C = 0,01 / 0,050 = 0,2 mol/L."], sEn: ["C = n / V with V = 0.050 L.", "C = 0.01 / 0.050 = 0.2 mol/L."] }),
      ]),
    ]),
    partB(16, [
      B("PF.CHI.TESTS_IONS", "Situation – L'eau du puits de Maroua (16 points)", "Situation – The Maroua well water (16 marks)",
        "Un élève analyse l'eau d'un puits. Avec le nitrate d'argent, il obtient un précipité blanc qui noircit à la lumière ; avec le chlorure de baryum, un précipité blanc ; avec la soude, aucun précipité. Avec 100 mL d'eau et un excès de chlorure de baryum, il recueille 0,233 g de sulfate de baryum BaSO₄ (M = 233 g/mol).",
        "A pupil analyses well water. With silver nitrate he gets a white precipitate that darkens in light; with barium chloride, a white precipitate; with sodium hydroxide, no precipitate. With 100 mL of water and excess barium chloride he collects 0.233 g of barium sulphate BaSO₄ (M = 233 g/mol).", [
        essay({ d: 2, fr: "Tâche 1 : identifie les ions mis en évidence et ceux qui sont absents, en justifiant.", en: "Task 1: identify the ions detected and those that are absent, with reasons.", rubric: grid(3, 3, 2),
          sFr: ["Le précipité blanc noircissant avec Ag⁺ révèle des ions chlorure Cl⁻ ; le précipité blanc avec Ba²⁺ révèle des ions sulfate SO₄²⁻.", "L'absence de précipité avec la soude montre l'absence d'ions Cu²⁺, Fe²⁺ et Fe³⁺."],
          sEn: ["The white precipitate darkening with Ag⁺ shows chloride ions Cl⁻; the white precipitate with Ba²⁺ shows sulphate ions SO₄²⁻.", "No precipitate with sodium hydroxide shows that Cu²⁺, Fe²⁺ and Fe³⁺ ions are absent."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : calcule la concentration de l'eau en ions sulfate, en mol/L.", en: "Task 2: calculate the sulphate ion concentration of the water, in mol/L.", ans: 0.01,
          sFr: ["n(BaSO₄) = 0,233 / 233 = 0,001 mol = n(SO₄²⁻).", "C = 0,001 / 0,100 = 0,01 mol/L."], sEn: ["n(BaSO₄) = 0.233 / 233 = 0.001 mol = n(SO₄²⁻).", "C = 0.001 / 0.100 = 0.01 mol/L."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "CHI", 6, 90, [
    partA(24, [
      B("FS.CHI.STRUCTURE", "Exercice 1 – Évaluation des savoirs (8 points)", "Exercise 1 – Knowledge (8 marks)",
        "La figure ci-dessous donne un extrait de la classification périodique.", "The figure below gives an extract of the periodic table.", [
        mcq({ d: 1, points: 2, fr: "1° L'élément de la 3e période et du groupe 17 est :", en: "1° The element in period 3 and group 17 is:", c: ["Cl", "F", "S", "Ar"], ok: 0,
          sFr: ["Lecture du tableau : ligne 3, colonne 17 : le chlore."], sEn: ["Reading the table: row 3, column 17: chlorine."] }),
        num({ d: 1, points: 2, fr: "2° Combien d'électrons de valence possède l'atome d'azote N ?", en: "2° How many valence electrons does the nitrogen atom N have?", ans: 5,
          sFr: ["N (Z = 7) : K² L⁵.", "Il appartient au groupe 15 : 5 électrons de valence."], sEn: ["N (Z = 7): K² L⁵.", "It is in group 15: 5 valence electrons."] }),
        mcq({ d: 1, points: 2, fr: "3° L'ion monoatomique formé par le magnésium est :", en: "3° The monatomic ion formed by magnesium is:", c: ["Mg²⁺", "Mg⁺", "Mg²⁻", "Mg³⁺"], ok: 0,
          sFr: ["Mg (Z = 12) : K² L⁸ M² ; il perd ses 2 électrons de valence."], sEn: ["Mg (Z = 12): K² L⁸ M²; it loses its 2 valence electrons."] }),
        tf({ d: 1, points: 2, fr: "4° He, Ne et Ar sont des gaz nobles, chimiquement très stables.", en: "4° He, Ne and Ar are noble gases, chemically very stable.", ok: true,
          sFr: ["Groupe 18 : couche externe saturée, d'où leur grande stabilité : vrai."], sEn: ["Group 18: full outer shell, hence their great stability: true."] }),
      ], FIG_PERIODIQUE),
      B("FX.CHI.REACTION", "Exercice 2 – Application des savoirs (8 points)", "Exercise 2 – Applying knowledge (8 marks)",
        "On brûle complètement 4,4 g de propane C₃H₈ dans le dioxygène. On donne M(C) = 12, M(H) = 1 et M(O) = 16 g/mol.", "4.4 g of propane C₃H₈ are burnt completely in oxygen. Given M(C) = 12, M(H) = 1 and M(O) = 16 g/mol.", [
        num({ d: 1, points: 2, fr: "1° Dans l'équation équilibrée C₃H₈ + a O₂ → 3 CO₂ + 4 H₂O, donne a.", en: "1° In the balanced equation C₃H₈ + a O₂ → 3 CO₂ + 4 H₂O, give a.", ans: 5,
          sFr: ["Atomes d'oxygène à droite : 3 × 2 + 4 = 10.", "a = 10 / 2 = 5."], sEn: ["Oxygen atoms on the right: 3 × 2 + 4 = 10.", "a = 10 / 2 = 5."] }),
        num({ d: 1, points: 2, fr: "2° Calcule la quantité de matière de propane brûlé, en mol.", en: "2° Calculate the amount of propane burnt, in mol.", ans: 0.1,
          sFr: ["M(C₃H₈) = 3 × 12 + 8 = 44 g/mol.", "n = 4,4 / 44 = 0,1 mol."], sEn: ["M(C₃H₈) = 3 × 12 + 8 = 44 g/mol.", "n = 4.4 / 44 = 0.1 mol."] }),
        num({ d: 1, points: 2, fr: "3° Avec n(propane) = 0,1 mol, quelle quantité de CO₂ se forme-t-il, en mol ?", en: "3° With n(propane) = 0.1 mol, what amount of CO₂ is formed, in mol?", ans: 0.3,
          sFr: ["1 mol de propane donne 3 mol de CO₂.", "n(CO₂) = 3 × 0,1 = 0,3 mol."], sEn: ["1 mol of propane gives 3 mol of CO₂.", "n(CO₂) = 3 × 0.1 = 0.3 mol."] }),
        num({ d: 2, points: 2, fr: "4° Avec n(propane) = 0,1 mol, calcule la masse d'eau formée, en g.", en: "4° With n(propane) = 0.1 mol, calculate the mass of water formed, in g.", ans: 7.2,
          sFr: ["n(H₂O) = 4 × 0,1 = 0,4 mol.", "m = 0,4 × 18 = 7,2 g."], sEn: ["n(H₂O) = 4 × 0.1 = 0.4 mol.", "m = 0.4 × 18 = 7.2 g."] }),
      ]),
      B("FX.CHI.REACTION", "Exercice 3 – Utilisation des savoirs (8 points)", "Exercise 3 – Using knowledge (8 marks)",
        "On fait réagir 2,7 g d'aluminium avec 0,1 mol de dioxygène selon 4 Al + 3 O₂ → 2 Al₂O₃. On donne M(Al) = 27 g/mol et M(Al₂O₃) = 102 g/mol.", "2.7 g of aluminium react with 0.1 mol of oxygen according to 4 Al + 3 O₂ → 2 Al₂O₃. Given M(Al) = 27 g/mol and M(Al₂O₃) = 102 g/mol.", [
        mcq({ d: 2, points: 2, fr: "1° Le réactif limitant est :", en: "1° The limiting reactant is:", c: [t("l'aluminium", "aluminium"), t("le dioxygène", "oxygen"), t("aucun, le mélange est stœchiométrique", "neither, the mixture is stoichiometric"), t("l'alumine", "alumina")], ok: 0,
          sFr: ["n(Al) = 2,7 / 27 = 0,1 mol ; il faudrait 0,1 × 3 / 4 = 0,075 mol de O₂.", "On dispose de 0,1 mol de O₂ > 0,075 : l'aluminium est limitant."], sEn: ["n(Al) = 2.7 / 27 = 0.1 mol; it needs 0.1 × 3 / 4 = 0.075 mol of O₂.", "0.1 mol of O₂ is available > 0.075: aluminium is limiting."] }),
        num({ d: 2, points: 3, fr: "2° L'aluminium (0,1 mol) étant limitant, calcule la quantité d'alumine formée, en mol.", en: "2° Aluminium (0.1 mol) being limiting, calculate the amount of alumina formed, in mol.", ans: 0.05,
          sFr: ["4 mol de Al donnent 2 mol de Al₂O₃.", "n = 0,1 × 2 / 4 = 0,05 mol."], sEn: ["4 mol of Al give 2 mol of Al₂O₃.", "n = 0.1 × 2 / 4 = 0.05 mol."] }),
        num({ d: 1, points: 3, fr: "3° Avec n(Al₂O₃) = 0,05 mol, calcule la masse d'alumine formée, en g.", en: "3° With n(Al₂O₃) = 0.05 mol, calculate the mass of alumina formed, in g.", ans: 5.1,
          sFr: ["m = n × M.", "m = 0,05 × 102 = 5,1 g."], sEn: ["m = n × M.", "m = 0.05 × 102 = 5.1 g."] }),
      ]),
    ]),
    partB(16, [
      B("FX.CHI.REACTION", "Situation – Le soudeur de Ngaoundéré (16 points)", "Situation – The Ngaoundéré welder (16 marks)",
        "Un soudeur utilise un chalumeau à acétylène C₂H₂ (M = 26 g/mol). La combustion complète s'écrit 2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O. Il brûle 52 g d'acétylène ; on prend Vm = 24 L/mol et M(CO₂) = 44 g/mol.",
        "A welder uses an acetylene C₂H₂ torch (M = 26 g/mol). Complete combustion is 2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O. He burns 52 g of acetylene; take Vm = 24 L/mol and M(CO₂) = 44 g/mol.", [
        num({ d: 2, points: 8, fr: "Tâche 1 : calcule le volume de dioxygène nécessaire, en L.", en: "Task 1: calculate the volume of oxygen needed, in L.", ans: 120,
          sFr: ["n(C₂H₂) = 52 / 26 = 2 mol ; n(O₂) = 2 × 5 / 2 = 5 mol.", "V = 5 × 24 = 120 L."], sEn: ["n(C₂H₂) = 52 / 26 = 2 mol; n(O₂) = 2 × 5 / 2 = 5 mol.", "V = 5 × 24 = 120 L."] }),
        num({ d: 2, points: 8, fr: "Tâche 2 : calcule la masse de dioxyde de carbone rejetée, en g.", en: "Task 2: calculate the mass of carbon dioxide released, in g.", ans: 176,
          sFr: ["2 mol de C₂H₂ donnent 4 mol de CO₂.", "m = 4 × 44 = 176 g."], sEn: ["2 mol of C₂H₂ give 4 mol of CO₂.", "m = 4 × 44 = 176 g."] }),
      ]),
    ]),
  ]),
];

// ─── 2nde : SVTEEHB (A 10 + B 10, 1 h 30) ───────────────────────────────────────────────────────────────────────
const SVT_2NDE: PaperSeed[] = [
  seq("CL_2NDE", "SVT", 1, 90, [
    partA(10, [
      B("FX.SVT.MICROSCOPE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        num({ d: 1, points: 1, fr: "1° Un microscope a un oculaire ×10 et un objectif ×40. Quel est son grossissement ?", en: "1° A microscope has a ×10 eyepiece and a ×40 objective. What is its magnification?", ans: 400,
          sFr: ["Grossissement = oculaire × objectif.", "10 × 40 = 400."], sEn: ["Magnification = eyepiece × objective.", "10 × 40 = 400."] }),
        mcq({ d: 1, points: 1, fr: "2° La cellule est :", en: "2° The cell is:", c: [t("l'unité de base de tout être vivant", "the basic unit of every living thing"), t("un organe", "an organ"), t("une molécule", "a molecule"), t("propre aux animaux", "found only in animals")], ok: 0,
          sFr: ["Tout être vivant est formé d'une ou de plusieurs cellules."], sEn: ["Every living thing is made of one or more cells."] }),
        mcq({ d: 1, points: 1, fr: "3° Un élément présent dans la cellule végétale mais absent de la cellule animale est :", en: "3° A structure in plant cells but not in animal cells is:", c: [t("la paroi cellulosique", "the cellulose cell wall"), t("le noyau", "the nucleus"), t("la membrane plasmique", "the cell membrane"), t("le cytoplasme", "the cytoplasm")], ok: 0,
          sFr: ["La paroi de cellulose (et les chloroplastes) est propre aux cellules végétales."], sEn: ["The cellulose wall (and chloroplasts) is specific to plant cells."] }),
        mcq({ d: 1, points: 1, fr: "4° Pour mieux voir le noyau d'une cellule d'oignon, on utilise :", en: "4° To see the nucleus of an onion cell better, we use:", c: [t("un colorant comme l'eau iodée ou le bleu de méthylène", "a stain such as iodine solution or methylene blue"), t("de l'eau salée", "salt water"), t("de l'huile", "oil"), t("de l'alcool pur", "pure alcohol")], ok: 0,
          sFr: ["Le colorant se fixe sur le noyau et le rend visible."], sEn: ["The stain binds to the nucleus and makes it visible."] }),
      ]),
      B("FX.SVT.MICROSCOPE", "Exercice 2 – Exploitation d'un schéma (6 points)", "Exercise 2 – Using a diagram (6 marks)",
        "Le schéma ci-dessous représente une cellule observée au microscope.", "The diagram below shows a cell observed under the microscope.", [
        mcq({ d: 1, points: 1.5, fr: "1° L'élément 5 est :", en: "1° Element 5 is:", c: [t("un chloroplaste", "a chloroplast"), t("le noyau", "the nucleus"), t("la vacuole", "the vacuole"), t("une mitochondrie géante", "a giant mitochondrion")], ok: 0,
          sFr: ["Petits organites verts en forme de grains : les chloroplastes, siège de la photosynthèse."], sEn: ["Small green grain-shaped organelles: chloroplasts, where photosynthesis occurs."] }),
        mcq({ d: 1, points: 1.5, fr: "2° L'élément 4 est :", en: "2° Element 4 is:", c: [t("la vacuole", "the vacuole"), t("le noyau", "the nucleus"), t("la paroi", "the wall"), t("le chloroplaste", "the chloroplast")], ok: 0,
          sFr: ["Grande poche centrale remplie de suc vacuolaire : la vacuole."], sEn: ["Large central sac full of cell sap: the vacuole."] }),
        tf({ d: 1, points: 1.5, fr: "3° Cette cellule est une cellule animale.", en: "3° This cell is an animal cell.", ok: false,
          sFr: ["Faux : la paroi épaisse (1), la grande vacuole et les chloroplastes indiquent une cellule végétale."], sEn: ["False: the thick wall (1), the large vacuole and the chloroplasts show a plant cell."] }),
        num({ d: 2, points: 1.5, fr: "4° Sur une photographie agrandie 600 fois, la cellule mesure 30 mm de long. Quelle est sa taille réelle, en µm ?", en: "4° On a photograph magnified 600 times, the cell is 30 mm long. What is its real size, in µm?", ans: 50,
          sFr: ["Taille réelle = 30 / 600 = 0,05 mm.", "0,05 mm = 50 µm."], sEn: ["Real size = 30 / 600 = 0.05 mm.", "0.05 mm = 50 µm."] }),
      ], FIG_CELLULE),
    ]),
    partB(10, [
      B("FX.SVT.MICROSCOPE", "Situation – L'épiderme d'oignon (10 points)", "Situation – The onion epidermis (10 marks)",
        "Au laboratoire du lycée de Kribi, Ruth doit observer des cellules d'épiderme d'oignon au microscope. Elle ne sait pas comment préparer sa lame et s'étonne de ne voir aucun chloroplaste.",
        "In the Kribi high-school laboratory, Ruth must observe onion epidermis cells under the microscope. She does not know how to prepare her slide and is surprised to see no chloroplasts.", [
        essay({ d: 2, fr: "Tâche 1 : décris à Ruth les étapes de la préparation et de l'observation.", en: "Task 1: describe to Ruth the steps of preparation and observation.", rubric: grid(2, 2, 1),
          sFr: ["Prélever un fin fragment d'épiderme, l'étaler dans une goutte d'eau iodée sur la lame, recouvrir d'une lamelle sans bulles d'air.", "Placer la lame sur la platine, observer d'abord au plus faible objectif, faire la mise au point puis passer à un objectif plus fort."],
          sEn: ["Peel a thin piece of epidermis, spread it in a drop of iodine solution on the slide, cover with a coverslip without air bubbles.", "Put the slide on the stage, observe first with the lowest objective, focus, then switch to a stronger objective."] }),
        essay({ d: 2, fr: "Tâche 2 : explique pourquoi on utilise un colorant et pourquoi les cellules de bulbe d'oignon n'ont pas de chloroplastes.", en: "Task 2: explain why a stain is used and why onion bulb cells have no chloroplasts.", rubric: grid(2, 2, 1),
          sFr: ["Les cellules sont presque transparentes : le colorant fait ressortir le noyau et les limites cellulaires.", "Le bulbe est un organe de réserve souterrain, à l'abri de la lumière : ses cellules ne font pas de photosynthèse et n'ont pas de chloroplastes."],
          sEn: ["Cells are almost transparent: the stain shows up the nucleus and the cell outlines.", "The bulb is an underground storage organ, kept from light: its cells do not photosynthesise and have no chloroplasts."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "SVT", 2, 90, [
    partA(10, [
      B("FX.SVT.OSMOSE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° La diffusion est le passage d'une substance :", en: "1° Diffusion is the movement of a substance:", c: [t("du milieu le plus concentré vers le moins concentré", "from the more concentrated to the less concentrated medium"), t("du milieu le moins concentré vers le plus concentré", "from the less concentrated to the more concentrated medium"), t("avec dépense d'énergie", "using energy"), t("seulement à travers la paroi", "only through the cell wall")], ok: 0,
          sFr: ["La diffusion suit le gradient de concentration, sans dépense d'énergie."], sEn: ["Diffusion follows the concentration gradient, without using energy."] }),
        mcq({ d: 1, points: 1, fr: "2° L'osmose est le passage :", en: "2° Osmosis is the movement:", c: [t("de l'eau à travers une membrane semi-perméable", "of water through a semi-permeable membrane"), t("du sel vers l'eau", "of salt towards water"), t("du sucre dans les deux sens", "of sugar both ways"), t("des gaz respiratoires", "of respiratory gases")], ok: 0,
          sFr: ["L'eau traverse la membrane vers le milieu hypertonique."], sEn: ["Water crosses the membrane towards the hypertonic medium."] }),
        mcq({ d: 1, points: 1, fr: "3° Une cellule végétale placée dans une solution très salée :", en: "3° A plant cell placed in a very salty solution:", c: [t("se plasmolyse", "becomes plasmolysed"), t("devient turgescente", "becomes turgid"), t("éclate", "bursts"), t("ne change pas", "does not change")], ok: 0,
          sFr: ["Le milieu est hypertonique : la cellule perd de l'eau, sa vacuole se rétracte (plasmolyse)."], sEn: ["The medium is hypertonic: the cell loses water and its vacuole shrinks (plasmolysis)."] }),
        tf({ d: 1, points: 1, fr: "4° Une cellule végétale placée dans l'eau pure devient turgescente.", en: "4° A plant cell placed in pure water becomes turgid.", ok: true,
          sFr: ["L'eau entre dans la vacuole ; la paroi empêche l'éclatement : vrai."], sEn: ["Water enters the vacuole; the wall prevents bursting: true."] }),
      ]),
      B("FX.SVT.OSMOSE", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "Des fragments de pomme de terre de même masse sont placés pendant une heure dans des solutions de saccharose de concentrations différentes. Le graphique ci-dessous donne la variation de leur masse.",
        "Potato pieces of equal mass are left for one hour in sucrose solutions of different concentrations. The graph below gives the change in their mass.", [
        num({ d: 1, points: 1.5, fr: "1° Quelle est la variation de masse, en %, dans la solution à 0,1 mol/L ?", en: "1° What is the change in mass, in %, in the 0.1 mol/L solution?", ans: 6,
          sFr: ["Lecture sur la courbe : +6 %."], sEn: ["Reading on the curve: +6%."] }),
        mcq({ d: 2, points: 1.5, fr: "2° La concentration isotonique aux cellules de pomme de terre est comprise entre :", en: "2° The concentration isotonic to the potato cells lies between:", c: ["0,2 et 0,3 mol/L", "0 et 0,1 mol/L", "0,4 et 0,5 mol/L", "0,1 et 0,2 mol/L"], ok: 0,
          sFr: ["La masse ne varie pas quand la courbe coupe l'axe 0 %.", "Elle passe de +1 % (0,2) à −4 % (0,3) : entre 0,2 et 0,3 mol/L."], sEn: ["Mass does not change where the curve crosses 0%.", "It goes from +1% (0.2) to −4% (0.3): between 0.2 and 0.3 mol/L."] }),
        mcq({ d: 1, points: 1.5, fr: "3° Dans la solution à 0,5 mol/L, les cellules :", en: "3° In the 0.5 mol/L solution, the cells:", c: [t("perdent de l'eau et se plasmolysent", "lose water and become plasmolysed"), t("gagnent de l'eau", "gain water"), t("ne changent pas", "do not change"), t("absorbent le saccharose et grossissent", "absorb sucrose and grow")], ok: 0,
          sFr: ["Perte de masse de 10 % : la solution est hypertonique, l'eau sort des cellules."], sEn: ["10% loss of mass: the solution is hypertonic, water leaves the cells."] }),
        tf({ d: 1, points: 1.5, fr: "4° Dans l'eau pure (0 mol/L), l'eau entre dans les cellules de pomme de terre.", en: "4° In pure water (0 mol/L), water enters the potato cells.", ok: true,
          sFr: ["La masse augmente de 12 % : l'eau pure est hypotonique, vrai."], sEn: ["Mass increases by 12%: pure water is hypotonic, true."] }),
      ], FIG_OSMOSE),
    ]),
    partB(10, [
      B("FX.SVT.OSMOSE", "Situation – Légumes du marché et poisson salé (10 points)", "Situation – Market vegetables and salted fish (10 marks)",
        "Au marché Mfoundi, une vendeuse asperge régulièrement d'eau ses légumes-feuilles pour qu'ils restent fermes. Sa voisine conserve du poisson en le couvrant de sel.",
        "At Mfoundi market, a trader regularly sprinkles her leafy vegetables with water to keep them firm. Her neighbour preserves fish by covering it in salt.", [
        essay({ d: 2, fr: "Tâche 1 : explique pourquoi l'eau rend aux légumes leur fermeté.", en: "Task 1: explain why water makes the vegetables firm again.", rubric: grid(2, 2, 1),
          sFr: ["Les feuilles fanées ont perdu de l'eau par évaporation ; l'eau pulvérisée est hypotonique par rapport au contenu des cellules.", "L'eau entre par osmose dans les vacuoles, les cellules redeviennent turgescentes et la feuille se raffermit."],
          sEn: ["Wilted leaves have lost water by evaporation; the sprayed water is hypotonic to the cell contents.", "Water enters the vacuoles by osmosis, the cells become turgid again and the leaf stiffens."] }),
        essay({ d: 2, fr: "Tâche 2 : explique comment le sel conserve le poisson.", en: "Task 2: explain how salt preserves the fish.", rubric: grid(2, 2, 1),
          sFr: ["Le sel crée un milieu très hypertonique : l'eau sort par osmose des cellules du poisson et des microbes.", "Privés d'eau, les microbes responsables de la pourriture ne peuvent plus se multiplier."],
          sEn: ["Salt creates a strongly hypertonic medium: water leaves the cells of the fish and of microbes by osmosis.", "Deprived of water, the microbes that cause decay can no longer multiply."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "SVT", 3, 90, [
    partA(10, [
      B("FX.SVT.MITOSE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'ordre des phases de la mitose est :", en: "1° The order of the phases of mitosis is:", c: [t("prophase, métaphase, anaphase, télophase", "prophase, metaphase, anaphase, telophase"), t("métaphase, prophase, télophase, anaphase", "metaphase, prophase, telophase, anaphase"), t("anaphase, prophase, métaphase, télophase", "anaphase, prophase, metaphase, telophase"), t("télophase, anaphase, métaphase, prophase", "telophase, anaphase, metaphase, prophase")], ok: 0,
          sFr: ["Ordre classique : P, M, A, T."], sEn: ["Standard order: P, M, A, T."] }),
        mcq({ d: 1, points: 1, fr: "2° Les chromosomes s'alignent sur le plan équatorial pendant :", en: "2° Chromosomes line up on the equator during:", c: [t("la métaphase", "metaphase"), t("la prophase", "prophase"), t("l'anaphase", "anaphase"), t("la télophase", "telophase")], ok: 0,
          sFr: ["À la métaphase, les chromosomes forment la plaque équatoriale."], sEn: ["At metaphase, chromosomes form the equatorial plate."] }),
        mcq({ d: 1, points: 1, fr: "3° Une mitose donne :", en: "3° One mitosis produces:", c: [t("deux cellules identiques à la cellule mère", "two cells identical to the parent cell"), t("quatre cellules différentes", "four different cells"), t("deux cellules à moitié moins de chromosomes", "two cells with half the chromosomes"), t("une seule cellule plus grosse", "one larger cell")], ok: 0,
          sFr: ["La mitose conserve le nombre et l'information des chromosomes."], sEn: ["Mitosis keeps the number and information of the chromosomes."] }),
        num({ d: 1, points: 1, fr: "4° Une cellule de peau humaine à 46 chromosomes se divise par mitose. Combien de chromosomes possède chaque cellule fille ?", en: "4° A human skin cell with 46 chromosomes divides by mitosis. How many chromosomes does each daughter cell have?", ans: 46,
          sFr: ["Chaque cellule fille reçoit un lot complet : 46 chromosomes."], sEn: ["Each daughter cell receives a full set: 46 chromosomes."] }),
      ]),
      B("FX.SVT.MITOSE", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "Le graphique ci-dessous montre l'évolution de la quantité d'ADN dans une cellule de racine d'oignon au cours d'un cycle cellulaire qui débute à 0 h.", "The graph below shows the change in DNA content of an onion root cell during a cell cycle starting at 0 h.", [
        num({ d: 1, points: 1.5, fr: "1° Combien d'heures dure la phase de réplication de l'ADN (phase S) ?", en: "1° How many hours does the DNA replication phase (S phase) last?", ans: 6,
          sFr: ["L'ADN passe de 2 à 4 unités entre 6 h et 12 h.", "12 − 6 = 6 h."], sEn: ["DNA rises from 2 to 4 units between 6 h and 12 h.", "12 − 6 = 6 h."] }),
        mcq({ d: 2, points: 1.5, fr: "2° La chute brutale de la quantité d'ADN à 18 h correspond :", en: "2° The sudden drop in DNA content at 18 h corresponds to:", c: [t("à la séparation des chromatides et au partage en deux cellules filles", "the separation of chromatids and division into two daughter cells"), t("à la réplication de l'ADN", "DNA replication"), t("à la mort de la cellule", "the death of the cell"), t("à la fécondation", "fertilisation")], ok: 0,
          sFr: ["En fin de mitose (anaphase, télophase), l'ADN est partagé entre deux cellules : la quantité par cellule est divisée par 2."], sEn: ["At the end of mitosis (anaphase, telophase), DNA is shared between two cells: the amount per cell is halved."] }),
        num({ d: 1, points: 1.5, fr: "3° Quelle est la durée, en heures, de ce cycle cellulaire ?", en: "3° How long, in hours, does this cell cycle last?", ans: 18,
          sFr: ["Le cycle commence à 0 h et s'achève à la division, à 18 h.", "Durée : 18 h."], sEn: ["The cycle starts at 0 h and ends with division at 18 h.", "Duration: 18 h."] }),
        tf({ d: 1, points: 1.5, fr: "4° La quantité d'ADN double pendant l'interphase.", en: "4° The DNA content doubles during interphase.", ok: true,
          sFr: ["La réplication (phase S) fait partie de l'interphase : de 2 à 4 unités, vrai."], sEn: ["Replication (S phase) is part of interphase: from 2 to 4 units, true."] }),
      ], FIG_ADN),
    ]),
    partB(10, [
      B("FX.SVT.MITOSE", "Situation – La plaie de Jean (10 points)", "Situation – Jean's wound (10 marks)",
        "Jean s'est blessé au genou en jouant au football. Deux semaines plus tard, la plaie est refermée et la nouvelle peau ressemble à l'ancienne.",
        "Jean grazed his knee playing football. Two weeks later, the wound has closed and the new skin looks like the old one.", [
        essay({ d: 2, fr: "Tâche 1 : explique le rôle des divisions cellulaires dans la cicatrisation.", en: "Task 1: explain the role of cell division in healing.", rubric: grid(2, 2, 1),
          sFr: ["Les cellules de la peau situées au bord de la plaie se divisent par mitoses successives.", "Le nombre de cellules augmente et la plaie se referme progressivement."],
          sEn: ["Skin cells at the edge of the wound divide by repeated mitoses.", "The number of cells increases and the wound gradually closes."] }),
        essay({ d: 2, fr: "Tâche 2 : explique pourquoi la nouvelle peau est identique à l'ancienne.", en: "Task 2: explain why the new skin is identical to the old one.", rubric: grid(2, 2, 1),
          sFr: ["Avant chaque mitose, l'ADN est répliqué à l'identique ; chaque cellule fille reçoit les mêmes chromosomes que la cellule mère.", "Les nouvelles cellules ont donc la même information génétique et forment le même tissu."],
          sEn: ["Before each mitosis, DNA is copied exactly; each daughter cell receives the same chromosomes as the parent cell.", "So the new cells carry the same genetic information and form the same tissue."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "SVT", 4, 90, [
    partA(10, [
      B("FX.SVT.NUTRI_PLANTE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° L'eau et les sels minéraux sont absorbés au niveau :", en: "1° Water and mineral salts are absorbed through:", c: [t("des poils absorbants des racines", "the root hairs"), t("des feuilles", "the leaves"), t("des fleurs", "the flowers"), t("de l'écorce du tronc", "the bark of the trunk")], ok: 0,
          sFr: ["Les poils absorbants multiplient la surface d'échange avec le sol."], sEn: ["Root hairs greatly increase the exchange surface with the soil."] }),
        mcq({ d: 1, points: 1, fr: "2° La sève brute, formée d'eau et de sels minéraux, circule dans :", en: "2° Raw sap, made of water and mineral salts, flows in:", c: [t("les vaisseaux du bois (xylème)", "the wood vessels (xylem)"), t("le liber (phloème)", "the phloem"), t("les stomates", "the stomata"), t("les chloroplastes", "the chloroplasts")], ok: 0,
          sFr: ["Sève brute : xylème ; sève élaborée : phloème."], sEn: ["Raw sap: xylem; processed sap: phloem."] }),
        mcq({ d: 1, points: 1, fr: "3° L'équation globale de la photosynthèse est :", en: "3° The overall equation of photosynthesis is:", c: ["6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂", "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O", "6 O₂ + 6 H₂O → C₆H₁₂O₆ + 6 CO₂", "CO₂ + O₂ → C₆H₁₂O₆"], ok: 0,
          sFr: ["À la lumière, la plante fabrique du glucose à partir de CO₂ et d'eau et libère du dioxygène."], sEn: ["In light, the plant makes glucose from CO₂ and water and releases oxygen."] }),
        tf({ d: 1, points: 1, fr: "4° La chlorophylle se trouve dans les chloroplastes.", en: "4° Chlorophyll is found in the chloroplasts.", ok: true,
          sFr: ["Le pigment vert est localisé dans les chloroplastes : vrai."], sEn: ["The green pigment is located in chloroplasts: true."] }),
      ]),
      B("FS.SVT.PHOTOSYNTHESE", "Exercice 2 – Exploitation d'un graphique (6 points)", "Exercise 2 – Using a graph (6 marks)",
        "On mesure le volume de dioxygène dégagé par une plante aquatique (élodée) éclairée avec des intensités différentes. Les résultats sont portés sur le graphique ci-dessous.",
        "The volume of oxygen given off by a water plant (Elodea) lit at different intensities is measured. The results are plotted on the graph below.", [
        num({ d: 1, points: 1.5, fr: "1° Quel est le volume de dioxygène dégagé à l'obscurité (0 klux), en mL/h ?", en: "1° What volume of oxygen is given off in the dark (0 klux), in mL/h?", ans: -2,
          sFr: ["Lecture : −2 mL/h ; la plante absorbe du dioxygène."], sEn: ["Reading: −2 mL/h; the plant takes in oxygen."] }),
        mcq({ d: 2, points: 1.5, fr: "2° Cette valeur négative s'explique par :", en: "2° This negative value is explained by:", c: [t("la respiration, seule active à l'obscurité", "respiration, the only process at work in the dark"), t("une photosynthèse très intense", "very intense photosynthesis"), t("la transpiration", "transpiration"), t("une erreur de mesure", "a measuring error")], ok: 0,
          sFr: ["Sans lumière, pas de photosynthèse : la plante respire et consomme du dioxygène."], sEn: ["Without light there is no photosynthesis: the plant respires and uses up oxygen."] }),
        num({ d: 1, points: 1.5, fr: "3° À partir de quel éclairement, en klux, le dégagement de dioxygène cesse-t-il d'augmenter ?", en: "3° From what light intensity, in klux, does oxygen production stop increasing?", ans: 20,
          sFr: ["La courbe atteint un palier de 13 mL/h à partir de 20 klux."], sEn: ["The curve levels off at 13 mL/h from 20 klux."] }),
        tf({ d: 2, points: 1.5, fr: "4° Au-delà de 20 klux, la lumière n'est plus le facteur qui limite la photosynthèse.", en: "4° Above 20 klux, light is no longer the factor limiting photosynthesis.", ok: true,
          sFr: ["Augmenter la lumière ne change plus rien : un autre facteur (CO₂, température) limite : vrai."], sEn: ["More light changes nothing: another factor (CO₂, temperature) is limiting: true."] }),
      ], FIG_O2_LUMIERE),
    ]),
    partB(10, [
      B("FX.SVT.NUTRI_PLANTE", "Situation – Les tomates de Santa (10 points)", "Situation – The Santa tomatoes (10 marks)",
        "Un maraîcher de Santa constate que ses plants de tomates, cultivés depuis plusieurs années sur la même parcelle sans engrais, ont des feuilles jaunes et poussent mal. Ceux qui sont à l'ombre d'un grand arbre poussent aussi plus lentement.",
        "A market gardener in Santa notices that his tomato plants, grown for several years on the same plot without fertiliser, have yellow leaves and grow poorly. Those in the shade of a big tree also grow more slowly.", [
        essay({ d: 2, fr: "Tâche 1 : explique le jaunissement des feuilles et propose une solution.", en: "Task 1: explain the yellowing of the leaves and suggest a solution.", rubric: grid(2, 2, 1),
          sFr: ["Les cultures répétées ont épuisé le sol en sels minéraux, en particulier en azote nécessaire à la chlorophylle : les feuilles jaunissent.", "Apporter de la fumure organique ou un engrais adapté, et pratiquer la rotation des cultures."],
          sEn: ["Repeated cropping has drained the soil of mineral salts, especially nitrogen needed for chlorophyll: the leaves turn yellow.", "Add manure or a suitable fertiliser, and rotate crops."] }),
        essay({ d: 2, fr: "Tâche 2 : explique pourquoi les plants à l'ombre poussent plus lentement.", en: "Task 2: explain why the shaded plants grow more slowly.", rubric: grid(2, 2, 1),
          sFr: ["La photosynthèse dépend de l'éclairement : à l'ombre, elle est faible et la plante fabrique peu de matière organique.", "Avec moins de glucides, la croissance ralentit ; il faut éclaircir l'arbre ou déplacer la culture."],
          sEn: ["Photosynthesis depends on light: in shade it is weak and the plant makes little organic matter.", "With fewer sugars, growth slows; the tree should be pruned or the crop moved."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "SVT", 5, 90, [
    partA(10, [
      B("FS.SVT.SOLS_ROCHES", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Le granite est une roche :", en: "1° Granite is a rock that is:", c: [t("magmatique plutonique", "plutonic igneous"), t("sédimentaire", "sedimentary"), t("volcanique", "volcanic"), t("organique", "organic")], ok: 0,
          sFr: ["Le granite cristallise lentement en profondeur : roche plutonique à gros cristaux."], sEn: ["Granite crystallises slowly at depth: a plutonic rock with large crystals."] }),
        mcq({ d: 1, points: 1, fr: "2° Le basalte du mont Cameroun est une roche :", en: "2° The basalt of Mount Cameroon is a rock that is:", c: [t("volcanique", "volcanic"), t("sédimentaire", "sedimentary"), t("métamorphique", "metamorphic"), t("plutonique", "plutonic")], ok: 0,
          sFr: ["Le basalte provient de laves refroidies rapidement en surface."], sEn: ["Basalt comes from lava that cooled quickly at the surface."] }),
        mcq({ d: 1, points: 1, fr: "3° Une roche qui fait effervescence avec l'acide chlorhydrique est :", en: "3° A rock that fizzes with hydrochloric acid is:", c: [t("le calcaire", "limestone"), t("le granite", "granite"), t("le grès", "sandstone"), t("le basalte", "basalt")], ok: 0,
          sFr: ["Le carbonate de calcium réagit avec l'acide en libérant du CO₂."], sEn: ["Calcium carbonate reacts with the acid, releasing CO₂."] }),
        tf({ d: 1, points: 1, fr: "4° Le gneiss est une roche métamorphique.", en: "4° Gneiss is a metamorphic rock.", ok: true,
          sFr: ["Le gneiss résulte de la transformation de roches sous forte pression et température : vrai."], sEn: ["Gneiss forms when rocks are transformed by high pressure and temperature: true."] }),
      ]),
      B("FS.SVT.SOLS_ROCHES", "Exercice 2 – Exploitation d'une coupe géologique (6 points)", "Exercise 2 – Using a geological section (6 marks)",
        "La coupe géologique ci-dessous a été relevée dans une carrière. Les couches sédimentaires n'ont pas été retournées.", "The geological section below was drawn in a quarry. The sedimentary layers have not been overturned.", [
        mcq({ d: 1, points: 1.5, fr: "1° La couche la plus ancienne est :", en: "1° The oldest layer is:", c: ["A", "B", "C", "D"], ok: 0,
          sFr: ["Principe de superposition : une couche est plus ancienne que celle qui la recouvre ; A est à la base."], sEn: ["Principle of superposition: a layer is older than the one above it; A is at the bottom."] }),
        mcq({ d: 2, points: 1.5, fr: "2° Par rapport à la couche C, le filon F est :", en: "2° Compared with layer C, dyke F is:", c: [t("plus récent", "younger"), t("plus ancien", "older"), t("du même âge", "the same age"), t("impossible à dater", "impossible to date")], ok: 0,
          sFr: ["Principe de recoupement : une structure qui en traverse une autre est plus récente qu'elle."], sEn: ["Principle of cross-cutting: a structure that cuts across another is younger than it."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Par rapport à la couche D, le filon F est :", en: "3° Compared with layer D, dyke F is:", c: [t("plus ancien", "older"), t("plus récent", "younger"), t("du même âge", "the same age"), t("à l'intérieur de D", "inside D")], ok: 0,
          sFr: ["Le filon s'arrête sous D : D s'est déposée après la mise en place de F."], sEn: ["The dyke stops below D: D was laid down after F formed."] }),
        tf({ d: 1, points: 1.5, fr: "4° Une goutte d'acide chlorhydrique sur la couche C provoque une effervescence.", en: "4° A drop of hydrochloric acid on layer C causes fizzing.", ok: true,
          sFr: ["C est du calcaire, riche en carbonate de calcium : vrai."], sEn: ["C is limestone, rich in calcium carbonate: true."] }),
      ], FIG_COUPE),
    ]),
    partB(10, [
      B("FS.SVT.SOLS_ROCHES", "Situation – La carrière du mont Cameroun (10 points)", "Situation – The Mount Cameroon quarry (10 marks)",
        "Sur les pentes du mont Cameroun, une entreprise exploite une roche sombre à petits cristaux, parfois creusée de bulles, pour fabriquer du gravier. Les riverains se plaignent de la poussière et des éboulements.",
        "On the slopes of Mount Cameroon, a company quarries a dark rock with tiny crystals, sometimes full of bubble holes, to make gravel. Local residents complain of dust and rock falls.", [
        essay({ d: 2, fr: "Tâche 1 : identifie cette roche et explique son origine.", en: "Task 1: identify this rock and explain its origin.", rubric: grid(2, 2, 1),
          sFr: ["Roche sombre, à petits cristaux et à bulles, sur un volcan : c'est du basalte, roche volcanique.", "Elle provient d'une lave émise lors des éruptions, refroidie rapidement en surface ; les bulles sont des gaz piégés."],
          sEn: ["A dark rock with tiny crystals and bubbles on a volcano: basalt, a volcanic rock.", "It comes from lava erupted by the volcano and cooled quickly at the surface; the holes are trapped gas bubbles."] }),
        essay({ d: 2, fr: "Tâche 2 : propose trois mesures pour réduire les nuisances de la carrière pour les riverains.", en: "Task 2: suggest three measures to reduce the quarry's nuisance for residents.", rubric: grid(2, 2, 1),
          sFr: ["Arroser les pistes et les tas de gravier pour limiter la poussière ; équiper les ouvriers de masques.", "Stabiliser les fronts de taille en gradins, éloigner l'exploitation des habitations et reboiser les zones exploitées."],
          sEn: ["Spray tracks and gravel heaps with water to reduce dust; give workers masks.", "Cut the quarry face in benches, keep the work away from houses and replant worked-out areas."] }),
      ]),
    ]),
  ]),
  seq("CL_2NDE", "SVT", 6, 90, [
    partA(10, [
      B("FS.SVT.ECOLOGIE", "Exercice 1 – Questions à choix multiple (4 points)", "Exercise 1 – Multiple-choice questions (4 marks)", "", "", [
        mcq({ d: 1, points: 1, fr: "1° Un écosystème est formé :", en: "1° An ecosystem is made of:", c: [t("d'un biotope et d'une biocénose", "a habitat and a community of living things"), t("seulement des animaux d'un milieu", "only the animals of an area"), t("seulement du sol et du climat", "only the soil and climate"), t("d'une seule espèce", "a single species")], ok: 0,
          sFr: ["Écosystème = biotope (milieu physique) + biocénose (êtres vivants)."], sEn: ["Ecosystem = habitat (physical setting) + community (living things)."] }),
        mcq({ d: 1, points: 1, fr: "2° Les décomposeurs (bactéries, champignons) :", en: "2° Decomposers (bacteria, fungi):", c: [t("transforment la matière organique morte en matière minérale", "turn dead organic matter into mineral matter"), t("fabriquent de la matière organique par photosynthèse", "make organic matter by photosynthesis"), t("sont des prédateurs", "are predators"), t("n'existent que dans l'eau", "exist only in water")], ok: 0,
          sFr: ["Ils recyclent la matière : les sels minéraux libérés nourrissent les plantes."], sEn: ["They recycle matter: the released mineral salts feed plants."] }),
        mcq({ d: 1, points: 1, fr: "3° Le biotope correspond :", en: "3° The habitat (biotope) is:", c: [t("au milieu physique et chimique", "the physical and chemical setting"), t("aux êtres vivants", "the living things"), t("aux seuls végétaux", "plants only"), t("aux relations alimentaires", "the feeding relationships")], ok: 0,
          sFr: ["Sol, eau, climat, lumière : c'est le biotope."], sEn: ["Soil, water, climate, light: this is the habitat."] }),
        tf({ d: 1, points: 1, fr: "4° Seuls les végétaux chlorophylliens sont des producteurs.", en: "4° Only green plants (with chlorophyll) are producers.", ok: true,
          sFr: ["Dans ces écosystèmes, seuls les végétaux chlorophylliens fabriquent la matière organique à partir de matière minérale : vrai."], sEn: ["In these ecosystems, only green plants make organic matter from mineral matter: true."] }),
      ]),
      B("FS.SVT.ECOLOGIE", "Exercice 2 – Exploitation d'un réseau trophique (6 points)", "Exercise 2 – Using a food web (6 marks)",
        "Le schéma ci-dessous représente un réseau trophique simplifié du parc national de Waza.", "The diagram below shows a simplified food web of Waza National Park.", [
        num({ d: 1, points: 1.5, fr: "1° Combien de chaînes alimentaires compte ce réseau, d'un producteur à un consommateur final ?", en: "1° How many food chains does this web contain, from a producer to a top consumer?", ans: 3,
          sFr: ["Herbe → criquet → pintade → chacal ; herbe → cob → lion ; acacia → girafe → lion.", "Soit 3 chaînes."], sEn: ["Grass → grasshopper → guinea fowl → jackal; grass → kob → lion; acacia → giraffe → lion.", "That is 3 chains."] }),
        mcq({ d: 1, points: 1.5, fr: "2° La pintade est un consommateur :", en: "2° The guinea fowl is a consumer of:", c: [t("secondaire", "the second order"), t("primaire", "the first order"), t("tertiaire", "the third order"), t("producteur", "producer level")], ok: 0,
          sFr: ["Elle mange le criquet, lui-même herbivore : 2e ordre."], sEn: ["It eats the grasshopper, itself a herbivore: 2nd order."] }),
        mcq({ d: 2, points: 1.5, fr: "3° Si les cobs sont massivement braconnés, on peut s'attendre à ce que :", en: "3° If kobs are heavily poached, we can expect that:", c: [t("les lions chassent davantage les girafes ou diminuent", "lions hunt more giraffes or decline"), t("les criquets disparaissent", "grasshoppers disappear"), t("les acacias meurent", "acacias die"), t("rien ne change", "nothing changes")], ok: 0,
          sFr: ["Le lion perd une proie : il se reporte sur la girafe ou sa population baisse."], sEn: ["The lion loses a prey: it turns to the giraffe or its population falls."] }),
        tf({ d: 1, points: 1.5, fr: "4° Dans la chaîne herbe → cob → lion, le lion est un consommateur secondaire.", en: "4° In the chain grass → kob → lion, the lion is a secondary consumer.", ok: true,
          sFr: ["Herbe : producteur ; cob : 1er ordre ; lion : 2e ordre : vrai."], sEn: ["Grass: producer; kob: 1st order; lion: 2nd order: true."] }),
      ], FIG_RESEAU_WAZA),
    ]),
    partB(10, [
      B("FS.SVT.ECOLOGIE", "Situation – Le braconnage à Waza (10 points)", "Situation – Poaching in Waza (10 marks)",
        "Les gardes du parc de Waza constatent une forte baisse du nombre de cobs et de girafes, chassés pour leur viande, alors que les lions s'approchent de plus en plus des villages pour attaquer le bétail.",
        "Waza park rangers notice a sharp fall in the number of kobs and giraffes, hunted for meat, while lions come closer and closer to villages to attack cattle.", [
        essay({ d: 2, fr: "Tâche 1 : explique, à partir du réseau trophique, pourquoi les lions attaquent le bétail.", en: "Task 1: using the food web, explain why lions attack cattle.", rubric: grid(2, 2, 1),
          sFr: ["Le braconnage réduit les proies naturelles du lion (cobs, girafes) : la chaîne alimentaire est rompue.", "Affamés, les lions cherchent d'autres proies et se tournent vers le bétail des villages."],
          sEn: ["Poaching reduces the lion's natural prey (kobs, giraffes): the food chain is broken.", "Hungry, the lions look for other prey and turn to village cattle."] }),
        essay({ d: 2, fr: "Tâche 2 : propose trois mesures pour protéger la faune du parc et les villageois.", en: "Task 2: suggest three measures to protect the park's wildlife and the villagers.", rubric: grid(2, 2, 1),
          sFr: ["Renforcer la surveillance et punir le braconnage ; sensibiliser les populations à l'intérêt de la faune.", "Développer des activités de remplacement (élevage, écotourisme) et protéger le bétail par des enclos la nuit."],
          sEn: ["Step up patrols and punish poaching; raise local awareness of the value of wildlife.", "Develop alternative activities (livestock, ecotourism) and protect cattle in enclosures at night."] }),
      ]),
    ]),
  ]),
];

export const PAPERS_SEQ_SCI: PaperSeed[] = [...PHY_4E, ...SVT_4E, ...SVT_3E, ...PHY_2NDE, ...CHI_2NDE, ...SVT_2NDE];
