// Épreuves de séquence d'informatique, S1 à S6, de la 4e à la Tle. Progression de docs/sources/programmes.md ; formats
// du BEPC (4e, 3e), du Probatoire (2nde, 1ère) et du BAC (Tle) en plus court (docs/sources/examens.md). Suite de
// content-papers-seq-sci.mts et -2.mts. Contenus 100 % originaux et bilingues ; listings, feuilles de calcul, tables,
// organigrammes et schémas de réseau dessinés en SVG à partir des données des énoncés.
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


const CLS: Record<string, [string, string]> = { CL_4E: ["4e", "4e"], CL_3E: ["3e", "3e"], CL_2NDE: ["2nde", "2nde"], CL_1ERE: ["1ère", "1ère"], CL_TLE: ["Tle", "Tle"] };
const seq = (cls: string, k: number, durationMin: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `seq-${cls.toLowerCase()}-info-s${k}`, exam: cls, subject: "INFO", kind: "SEQUENCE", sequence: k, durationMin,
    titleFr: `Informatique ${CLS[cls][0]} – Épreuve de la séquence ${k}`,
    titleEn: `Computer science ${CLS[cls][1]} – Sequence ${k} test`,
    parts,
  });

// Raccourcis de questions : la bonne réponse d'un QCM est toujours la première proposition (mélange à l'affichage).
type Choice = string | [string, string];
const Q = (d: number, points: number, fr: string, en: string, c: Choice[], sFr: string, sEn: string) =>
  mcq({ d, points, fr, en, c: c.map((x) => (typeof x === "string" ? x : t(x[0], x[1]))), ok: 0, sFr: [sFr], sEn: [sEn] });
const N = (d: number, points: number, fr: string, en: string, ans: number, sFr: string, sEn: string, tol?: number) =>
  num({ d, points, fr, en, ans, ...(tol === undefined ? {} : { tol }), sFr: [sFr], sEn: [sEn] });
const V = (d: number, points: number, fr: string, en: string, ok: boolean, sFr: string, sEn: string) => tf({ d, points, fr, en, ok, sFr: [sFr], sEn: [sEn] });
const E = (d: number, fr: string, en: string, rubric: Rubric, sFr: string[], sEn: string[]) => essay({ d, fr, en, rubric, sFr, sEn });

// Formats : BEPC (architecture 8, citoyenneté 5, algorithmique 7), Probatoire (environnement 5, SI 7, algorithmique 8),
// BAC (systèmes 7, SI et bases de données 7, algorithmique 6), d'après docs/sources/examens.md.
const P = (fr: string, en: string, pts: number, b: PaperBlock): PaperPart => ({ titleFr: `${fr} (${pts} points)`, titleEn: `${en} (${pts} marks)`, blocks: [b] });
const bepc = (a: PaperBlock, b: PaperBlock, c: PaperBlock): PaperPart[] => [
  P("Partie I – Architecture et représentation de l'information", "Part I – Architecture and data representation", 8, a),
  P("Partie II – Citoyenneté numérique", "Part II – Digital citizenship", 5, b),
  P("Partie III – Algorithmique et développement logiciel", "Part III – Algorithms and software development", 7, c),
];
const proba = (a: PaperBlock, b: PaperBlock, c: PaperBlock): PaperPart[] => [
  P("Partie I – Environnement numérique", "Part I – Digital environment", 5, a),
  P("Partie II – Systèmes d'information", "Part II – Information systems", 7, b),
  P("Partie III – Algorithmique et programmation", "Part III – Algorithms and programming", 8, c),
];
const bac = (a: PaperBlock, b: PaperBlock, c: PaperBlock): PaperPart[] => [
  P("Partie I – Systèmes informatiques", "Part I – Computer systems", 7, a),
  P("Partie II – Systèmes d'information et bases de données", "Part II – Information systems and databases", 7, b),
  P("Partie III – Algorithmique et programmation", "Part III – Algorithms and programming", 6, c),
];
const X = (n: number, pts: number, fr: string, en: string) => [`Exercice ${n} – ${fr} (${pts} points)`, `Exercise ${n} – ${en} (${pts} marks)`] as const;

// ─── Figures propres à l'informatique : listing numéroté, feuille de calcul, tables, organigramme, réseau ───────
function code(lines: string[]): string {
  const h = 16 + lines.length * 18, w = Math.min(480, Math.max(440, Math.round(50 + Math.max(...lines.map((l) => l.length * 6.8)))));
  return svg(w, h, `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="#f8fafc" stroke="${INK}"/>` + ln(30, 1, 30, h - 1, ` stroke-width="0.6"`) +
    lines.map((l, i) => { const ind = l.length - l.trimStart().length, y = 22 + i * 18; return tx(24, y, String(i + 1), "end", ` font-size="11"`) + tx(38 + ind * 7, y, l.trimStart(), "start"); }).join(""));
}
const codeFig = (lines: string[], fr: string, en: string) => {
  const flat = lines.map((l) => l.trim()).join(" ; ");
  return fig(code(lines), `${fr}, lignes numérotées de 1 à ${lines.length} : ${flat}`, `${en}, lines numbered 1 to ${lines.length}: ${flat}`);
};

function sheet(widths: number[], rows: string[][], hi?: [number, number]): string {
  const H = 22, X0 = 30, W = X0 + widths.reduce((a, b) => a + b, 0), xs = widths.map((_, i) => X0 + widths.slice(0, i).reduce((a, b) => a + b, 0));
  let b = `<rect x="0" y="0" width="${W}" height="${H}" fill="#e2e8f0" stroke="${INK}" stroke-width="0.8"/>` +
    xs.map((x, c) => ln(x, 0, x, H, ` stroke-width="0.8"`) + tx(x + widths[c] / 2, 15, String.fromCharCode(65 + c))).join("");
  rows.forEach((r, i) => {
    const y = H * (i + 1);
    b += `<rect x="0" y="${y}" width="${X0}" height="${H}" fill="#e2e8f0" stroke="${INK}" stroke-width="0.8"/>` + tx(15, y + 15, String(i + 1));
    r.forEach((v, c) => {
      const on = hi && hi[0] === i && hi[1] === c;
      b += `<rect x="${xs[c]}" y="${y}" width="${widths[c]}" height="${H}" fill="${on ? PALE : "#fff"}" stroke="${on ? HI : INK}" stroke-width="${on ? 2 : 0.8}"/>` + tx(xs[c] + 5, y + 15, v, "start");
    });
  });
  return svg(W + 2, H * (rows.length + 1) + 2, b);
}
const sheetFig = (widths: number[], rows: string[][], fr: string, en: string, hi?: [number, number]) => {
  const cells = rows.map((r, i) => r.map((v, c) => (v ? `${String.fromCharCode(65 + c)}${i + 1} = ${v}` : "")).filter(Boolean).join(", "));
  return fig(sheet(widths, rows, hi), `${fr}. ${cells.join(" ; ")}.`, `${en}. ${cells.join("; ")}.`);
};

// Table de base de données : nom en gras, en-têtes grisés, clé primaire soulignée.
const tbl = (x: number, y: number, name: string, head: string[], widths: number[], rows: string[][], keys = [0]) => {
  const H = 22, xs = widths.map((_, i) => x + widths.slice(0, i).reduce((a, b) => a + b, 0));
  let b = tx(x, y + 12, name, "start", ` font-weight="bold"`);
  head.forEach((h, c) => { b += `<rect x="${xs[c]}" y="${y + 18}" width="${widths[c]}" height="${H}" fill="#e2e8f0" stroke="${INK}" stroke-width="0.8"/>` + tx(xs[c] + 5, y + 33, h, "start", keys.includes(c) ? ` text-decoration="underline" font-weight="bold"` : ` font-weight="bold"`); });
  rows.forEach((r, i) => r.forEach((v, c) => { b += `<rect x="${xs[c]}" y="${y + 18 + H * (i + 1)}" width="${widths[c]}" height="${H}" fill="#fff" stroke="${INK}" stroke-width="0.8"/>` + tx(xs[c] + 5, y + 33 + H * (i + 1), v, "start"); }));
  return b;
};
const tblH = (rows: number) => 18 + 22 * (rows + 1);
const tblAlt = (name: string, head: string[], rows: string[][]) => `${name}(${head.join(", ")}) : ${rows.map((r) => r.join(", ")).join(" ; ")}`;
const dbFig = (tables: { name: string; head: string[]; widths: number[]; rows: string[][]; keys?: number[] }[], fr: string, en: string) => {
  let y = 4, b = "";
  for (const tb of tables) { b += tbl(4, y, tb.name, tb.head, tb.widths, tb.rows, tb.keys); y += tblH(tb.rows.length) + 14; }
  const w = Math.max(...tables.map((tb) => tb.widths.reduce((a, c) => a + c, 0))) + 8;
  const alt = tables.map((tb) => tblAlt(tb.name, tb.head, tb.rows)).join(". ");
  return fig(svg(w, y - 8, b), `${fr} (clé primaire soulignée). ${alt}.`, `${en} (primary key underlined). ${alt}.`);
};

// Organigramme : colonne principale (x = 170), sortie « Non » d'une décision dans une colonne de droite (x = 360),
// retour de boucle par la gauche, et fusion éventuelle de la colonne de droite sur le dernier nœud principal.
type FN = { k: "start" | "io" | "proc" | "dec"; label: string };
function flow(main: FN[], o: { dec: number; side: FN[]; back?: number; merge?: boolean }): string {
  const MX = 170, SX = 360, step = 58, y = (i: number) => 30 + i * step;
  const fw = (n: FN) => Math.max(90, Math.round(n.label.length * 7.2 + 24));
  const hh = (n: FN) => (n.k === "dec" ? 22 : 15), hw = (n: FN) => fw(n) / 2 + (n.k === "proc" || n.k === "start" ? 0 : 10);
  const shape = (n: FN, x: number, cy: number) => {
    const w = fw(n), s = ` fill="${n.k === "dec" ? PALE : "#fff"}" stroke="${n.k === "dec" ? HI : INK}" stroke-width="1.5"`;
    const p = n.k === "start" ? `<rect x="${x - w / 2}" y="${cy - 15}" width="${w}" height="30" rx="15"${s}/>`
      : n.k === "proc" ? `<rect x="${x - w / 2}" y="${cy - 15}" width="${w}" height="30"${s}/>`
      : n.k === "io" ? `<polygon points="${x - w / 2 + 10},${cy - 15} ${x + w / 2 + 10},${cy - 15} ${x + w / 2 - 10},${cy + 15} ${x - w / 2 - 10},${cy + 15}"${s}/>`
      : `<polygon points="${x},${cy - 22} ${x + w / 2 + 10},${cy} ${x},${cy + 22} ${x - w / 2 - 10},${cy}"${s}/>`;
    return p + tx(x, cy + 4, n.label);
  };
  let b = ARROW;
  main.forEach((n, i) => {
    if (i < main.length - 1 && o.back !== i) {
      b += arrow(MX, y(i) + hh(n), MX, y(i + 1) - hh(main[i + 1]));
      if (i === o.dec) b += tx(MX + 8, y(i) + hh(n) + 14, "Oui", "start");
    }
  });
  const d = main[o.dec], yd = y(o.dec);
  if (o.back !== undefined) {
    const nb = main[o.back], yb = y(o.back) + hh(nb) + 12, LX = MX - Math.max(...main.map(hw)) - 20;
    b += `<path d="M${MX},${y(o.back) + hh(nb)} L${MX},${yb} L${LX},${yb} L${LX},${yd} L${MX - hw(d) - 2},${yd}" fill="none" stroke="${INK}" stroke-width="1.5" marker-end="url(#ar)"/>`;
  }
  b += arrow(MX + hw(d), yd, SX - hw(o.side[0]) - 2, yd) + tx((MX + hw(d) + SX - hw(o.side[0])) / 2, yd - 6, "Non");
  o.side.forEach((n, j) => { if (j < o.side.length - 1) b += arrow(SX, yd + j * step + hh(n), SX, yd + (j + 1) * step - hh(o.side[j + 1])); });
  if (o.merge) {
    const ls = o.side[o.side.length - 1], last = main[main.length - 1], yl = y(main.length - 1);
    b += `<path d="M${SX},${yd + (o.side.length - 1) * step + hh(ls)} L${SX},${yl} L${MX + hw(last) + 2},${yl}" fill="none" stroke="${INK}" stroke-width="1.5" marker-end="url(#ar)"/>`;
  }
  main.forEach((n, i) => { b += shape(n, MX, y(i)); });
  o.side.forEach((n, j) => { b += shape(n, SX, yd + j * step); });
  const h = Math.max(y(main.length - 1), yd + (o.side.length - 1) * step) + 32;
  return svg(460, h, b);
}

// Réseau : boîtes reliées par de simples traits (liaisons non orientées).
type NB = { id: string; x: number; y: number; label: string; hi?: boolean };
function netw(w: number, h: number, nodes: NB[], links: [string, string][]): string {
  const m = new Map(nodes.map((n) => [n.id, n]));
  let b = links.map(([a, c]) => { const p = m.get(a)!, q = m.get(c)!; return ln(p.x, p.y, q.x, q.y, ` stroke-width="1.5"`); }).join("");
  for (const n of nodes) {
    const W = Math.max(64, Math.round(n.label.length * 7.4 + 16));
    b += `<rect x="${n.x - W / 2}" y="${n.y - 14}" width="${W}" height="28" rx="5" fill="${n.hi ? PALE : "#fff"}" stroke="${n.hi ? HI : INK}" stroke-width="1.5"/>` + tx(n.x, n.y + 4, n.label);
  }
  return svg(w, h, b);
}

// ─── 4e : matériel, système d'exploitation, traitement de texte, tableur, Internet ; algorithmique simple (1 h) ──
const INFO_4E: PaperSeed[] = [
  seq("CL_4E", 1, 60, bepc(
    B("FS.INFO.ARCHI", ...X(1, 8, "Le matériel informatique", "Computer hardware"), "", "", [
      Q(1, 2, "1° Le processeur (microprocesseur) se trouve :", "1° The processor (microprocessor) is located:", [["dans l'unité centrale, sur la carte mère", "in the system unit, on the motherboard"], ["dans l'écran", "in the monitor"], ["dans le clavier", "in the keyboard"], ["dans l'imprimante", "in the printer"]],
        "Le processeur est fixé sur la carte mère, à l'intérieur de l'unité centrale.", "The processor sits on the motherboard, inside the system unit."),
      V(1, 2, "2° La souris est un périphérique de sortie.", "2° The mouse is an output device.", false,
        "Faux : la souris envoie des informations à l'ordinateur, c'est un périphérique d'entrée.", "False: the mouse sends information to the computer, so it is an input device."),
      Q(1, 2, "3° Un octet est formé de :", "3° A byte is made of:", [["8 bits", "8 bits"], ["2 bits", "2 bits"], ["10 bits", "10 bits"], ["1 024 bits", "1,024 bits"]],
        "Par définition, 1 octet = 8 bits.", "By definition, 1 byte = 8 bits."),
      N(1, 2, "4° Combien de bits contiennent 3 octets ?", "4° How many bits do 3 bytes contain?", 24,
        "3 × 8 = 24 bits.", "3 × 8 = 24 bits."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Bien utiliser l'ordinateur", "Using the computer well"), "", "", [
      Q(1, 1, "1° Parmi ces mots de passe, le plus sûr est :", "1° Of these passwords, the safest is:", ["Mb@7kQ!29z", "123456", "marie2011", "azerty"],
        "Un bon mot de passe est long et mélange majuscules, minuscules, chiffres et symboles.", "A good password is long and mixes capitals, small letters, digits and symbols."),
      V(1, 1, "2° On peut donner son mot de passe à un ami de confiance.", "2° You may give your password to a trusted friend.", false,
        "Faux : un mot de passe est personnel et ne se partage avec personne.", "False: a password is personal and is shared with no one."),
      E(2, "3° Ton petit frère passe six heures par jour devant les écrans. Donne-lui deux conseils pour protéger sa santé.", "3° Your little brother spends six hours a day in front of screens. Give him two pieces of advice to protect his health.", grid(1, 1, 1),
        ["Limiter le temps d'écran et faire une pause toutes les heures pour reposer les yeux.", "Garder une bonne posture, l'écran à bonne distance, et pratiquer une activité physique."],
        ["Limit screen time and take a break every hour to rest the eyes.", "Keep a good posture, the screen at a proper distance, and do some physical activity."]),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Mon premier algorithme", "My first algorithm"),
      "Une vendeuse de beignets utilise l'algorithme ci-dessous pour calculer ce que lui doit un client.", "A doughnut seller uses the algorithm below to work out what a customer owes her.", [
      N(1, 2, "1° Quelle valeur l'algorithme affiche-t-il ?", "1° What value does the algorithm display?", 750,
        "total ← 3 × 250 = 750.", "total ← 3 × 250 = 750."),
      Q(1, 2, "2° Les variables de cet algorithme sont :", "2° The variables of this algorithm are:", ["q, p et total", "Prix et Début", "3 et 250", "Écrire et Fin"],
        "Les variables sont déclarées à la ligne 2 : q, p et total.", "The variables are declared on line 2: q, p and total."),
      N(2, 3, "3° On remplace 3 par 5 à la ligne 4. Quelle valeur est alors affichée ?", "3° Line 4 is changed from 3 to 5. What value is then displayed?", 1250,
        "total ← 5 × 250 = 1 250.", "total ← 5 × 250 = 1,250."),
    ], codeFig(["Algorithme Prix", "Variables q, p, total : entiers", "Début", "  q ← 3", "  p ← 250", "  total ← q × p", "  Écrire(total)", "Fin"],
      "Algorithme Prix", "Algorithm Prix")),
  )),
  seq("CL_4E", 2, 60, bepc(
    B("FS.INFO.ARCHI", ...X(1, 8, "Le système d'exploitation", "The operating system"), "", "", [
      Q(1, 2, "1° Le système d'exploitation est :", "1° The operating system is:", [["le logiciel qui gère le matériel et les autres programmes", "the software that manages the hardware and other programs"], ["un périphérique", "a device"], ["un traitement de texte", "a word processor"], ["un virus", "a virus"]],
        "Il fait le lien entre le matériel, l'utilisateur et les applications.", "It links the hardware, the user and the applications."),
      Q(1, 2, "2° Lequel de ces logiciels est un système d'exploitation ?", "2° Which of these programs is an operating system?", ["Linux", "Word", "Excel", "Paint"],
        "Linux, comme Windows, est un système d'exploitation ; les autres sont des applications.", "Linux, like Windows, is an operating system; the others are applications."),
      V(1, 2, "3° Un dossier peut contenir d'autres dossiers et des fichiers.", "3° A folder can contain other folders and files.", true,
        "Vrai : c'est ce qui forme l'arborescence.", "True: this is what forms the folder tree."),
      Q(2, 2, "4° Un fichier nommé « expose.docx » est probablement :", "4° A file named 'expose.docx' is probably:", [["un document de traitement de texte", "a word-processing document"], ["une image", "an image"], ["une musique", "a piece of music"], ["un programme", "a program"]],
        "L'extension .docx est celle des documents de traitement de texte.", "The .docx extension belongs to word-processing documents."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Respect des autres en ligne", "Respecting others online"), "", "", [
      Q(1, 1, "1° Copier et revendre le film d'un artiste sans son accord :", "1° Copying and reselling an artist's film without permission:", [["viole le droit d'auteur", "breaks copyright"], ["est autorisé", "is allowed"], ["aide l'artiste", "helps the artist"], ["est obligatoire", "is compulsory"]],
        "L'œuvre appartient à son auteur : la piraterie est interdite.", "The work belongs to its author: piracy is forbidden."),
      Q(1, 1, "2° Un camarade reçoit des messages insultants chaque jour sur un réseau social. Il doit d'abord :", "2° A classmate receives insulting messages every day on a social network. He should first:", [["garder les preuves et en parler à un adulte", "keep the evidence and tell an adult"], ["répondre par des insultes", "reply with insults"], ["supprimer son téléphone", "throw away his phone"], ["ne rien dire", "say nothing"]],
        "Il s'agit de cyberharcèlement : on conserve les captures et on alerte un adulte.", "This is cyberbullying: keep screenshots and alert an adult."),
      V(1, 1, "3° On peut publier la photo d'un camarade sans lui demander son accord.", "3° You may post a classmate's photo without asking for consent.", false,
        "Faux : chacun a droit au respect de son image.", "False: everyone has the right to control their own image."),
      Q(2, 2, "4° Un message dit : « Tu as gagné 500 000 FCFA, envoie ton code secret pour les recevoir. » C'est :", "4° A message says: 'You have won 500,000 FCFA, send your secret code to receive it.' It is:", [["une arnaque", "a scam"], ["une vraie bonne nouvelle", "real good news"], ["un message de la banque", "a bank message"], ["une mise à jour", "an update"]],
        "Aucun organisme sérieux ne demande un code secret : c'est une arnaque.", "No genuine organisation asks for a secret code: it is a scam."),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Lire et écrire", "Input and output"),
      "On donne l'algorithme ci-dessous, qui calcule le périmètre d'un rectangle de longueur L et de largeur l.", "Consider the algorithm below, which computes the perimeter of a rectangle of length L and width l.", [
      N(1, 2, "1° On saisit L = 7 et l = 3. Quelle valeur est affichée ?", "1° The user enters L = 7 and l = 3. What value is displayed?", 20,
        "P = 2 × (7 + 3) = 20.", "P = 2 × (7 + 3) = 20."),
      N(2, 2, "2° On saisit L = 12,5 et l = 4. Quelle valeur est affichée ?", "2° The user enters L = 12.5 and l = 4. What value is displayed?", 33,
        "P = 2 × (12,5 + 4) = 33.", "P = 2 × (12.5 + 4) = 33."),
      Q(1, 3, "3° L'instruction Lire (lignes 4 et 5) sert à :", "3° The Lire (read) instruction (lines 4 and 5) is used to:", [["recevoir une valeur saisie par l'utilisateur", "receive a value typed by the user"], ["afficher un résultat", "display a result"], ["arrêter l'algorithme", "stop the algorithm"], ["calculer le périmètre", "compute the perimeter"]],
        "Lire est une instruction d'entrée ; Écrire est une instruction de sortie.", "Lire is an input instruction; Écrire is an output instruction."),
    ], codeFig(["Algorithme Périmètre", "Variables L, l, P : réels", "Début", "  Lire(L)", "  Lire(l)", "  P ← 2 × (L + l)", "  Écrire(P)", "Fin"],
      "Algorithme Périmètre", "Algorithm Périmètre")),
  )),
  seq("CL_4E", 3, 60, bepc(
    B("GO.ICT.DOCS", ...X(1, 8, "Le traitement de texte", "Word processing"), "", "", [
      Q(1, 2, "1° Le raccourci clavier Ctrl + C sert à :", "1° The keyboard shortcut Ctrl + C is used to:", [["copier", "copy"], ["coller", "paste"], ["couper", "cut"], ["fermer", "close"]],
        "Ctrl + C copie, Ctrl + X coupe, Ctrl + V colle.", "Ctrl + C copies, Ctrl + X cuts, Ctrl + V pastes."),
      Q(1, 2, "2° Pour aligner un paragraphe à la fois sur la marge gauche et sur la marge droite, on choisit l'alignement :", "2° To align a paragraph with both the left and right margins, choose the alignment:", [["justifié", "justified"], ["centré", "centred"], ["à gauche", "left"], ["à droite", "right"]],
        "Le texte justifié s'étire jusqu'aux deux marges.", "Justified text stretches to both margins."),
      V(1, 2, "3° « Enregistrer sous » avec un nouveau nom crée une copie du document.", "3° 'Save as' with a new name creates a copy of the document.", true,
        "Vrai : l'ancien fichier reste intact, un second fichier est créé.", "True: the old file stays intact and a second file is created."),
      Q(2, 2, "4° Le correcteur orthographique :", "4° The spell checker:", [["signale des fautes mais ne les trouve pas toutes", "flags mistakes but does not find them all"], ["corrige toujours toutes les fautes", "always fixes every mistake"], ["traduit le texte", "translates the text"], ["met le texte en gras", "makes the text bold"]],
        "Il ne repère pas, par exemple, les erreurs d'accord entre mots bien orthographiés : il faut relire.", "It misses, for example, agreement errors between correctly spelled words: proofreading is needed."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Santé et sources", "Health and sources"), "", "", [
      Q(1, 1, "1° Devant l'ordinateur, l'écran doit être placé :", "1° At the computer, the screen should be placed:", [["à environ la longueur d'un bras, le haut à hauteur des yeux", "about an arm's length away, its top at eye level"], ["collé au visage", "right against the face"], ["au-dessus de la tête", "above the head"], ["par terre", "on the floor"]],
        "Une bonne distance et une bonne hauteur évitent la fatigue des yeux et du cou.", "A good distance and height avoid eye and neck strain."),
      Q(1, 1, "2° Après une heure de travail sur écran, il est conseillé de :", "2° After an hour of screen work, it is advisable to:", [["faire une courte pause", "take a short break"], ["augmenter la luminosité au maximum", "turn the brightness to maximum"], ["se rapprocher de l'écran", "move closer to the screen"], ["continuer sans arrêt", "carry on without stopping"]],
        "Une pause régulière repose les yeux et le corps.", "A regular break rests the eyes and body."),
      E(2, "3° Explique pourquoi il faut citer ses sources dans un exposé préparé avec Internet.", "3° Explain why you must cite your sources in a presentation prepared with the Internet.", grid(1, 1, 1),
        ["Le texte et les images appartiennent à leurs auteurs : les citer respecte le droit d'auteur et évite le plagiat.", "Citer permet aussi au lecteur de vérifier l'information et montre qu'elle vient d'un site fiable."],
        ["Text and images belong to their authors: citing them respects copyright and avoids plagiarism.", "Citing also lets the reader check the information and shows it comes from a reliable site."]),
    ]),
    B("INFO.ALGO", ...X(3, 7, "La structure conditionnelle", "The conditional structure"),
      "Le surveillant général utilise l'algorithme ci-dessous pour annoncer un résultat à partir de la moyenne n d'un élève.", "The discipline master uses the algorithm below to announce a result from a pupil's average n.", [
      Q(1, 2, "1° On saisit n = 12. Qu'affiche l'algorithme ?", "1° The user enters n = 12. What does the algorithm display?", ["Admis", "Ajourné", "12", ["rien", "nothing"]],
        "12 ≥ 10 : la condition est vraie, on affiche « Admis ».", "12 ≥ 10: the condition is true, 'Admis' is displayed."),
      Q(1, 2, "2° On saisit n = 9,5. Qu'affiche l'algorithme ?", "2° The user enters n = 9.5. What does the algorithm display?", ["Ajourné", "Admis", "9,5", ["rien", "nothing"]],
        "9,5 < 10 : la condition est fausse, on exécute la branche Sinon.", "9.5 < 10: the condition is false, the Sinon (else) branch runs."),
      V(1, 1, "3° Avec n = 10, l'algorithme affiche « Admis ».", "3° With n = 10, the algorithm displays 'Admis'.", true,
        "Vrai : la condition est n ≥ 10, et 10 ≥ 10.", "True: the condition is n ≥ 10, and 10 ≥ 10."),
      N(2, 2, "4° On exécute l'algorithme avec 8 ; 10 ; 14 ; 7. Combien de fois affiche-t-il « Admis » ?", "4° The algorithm is run with 8; 10; 14; 7. How many times does it display 'Admis'?", 2,
        "Seuls 10 et 14 sont supérieurs ou égaux à 10.", "Only 10 and 14 are greater than or equal to 10."),
    ], codeFig(["Algorithme Résultat", "Variable n : réel", "Début", "  Lire(n)", "  Si n ≥ 10 alors", '    Écrire("Admis")', "  Sinon", '    Écrire("Ajourné")', "  FinSi", "Fin"],
      "Algorithme Résultat", "Algorithm Résultat")),
  )),
  seq("CL_4E", 4, 60, bepc(
    B("FS.INFO.TABLEUR", ...X(1, 8, "Initiation au tableur", "Introduction to spreadsheets"),
      "Un commerçant de Dschang prépare la facture ci-dessous dans un tableur.", "A shopkeeper in Dschang prepares the invoice below in a spreadsheet.", [
      Q(1, 2, "1° La cellule B3 contient :", "1° Cell B3 contains:", ["100", "Stylo", "12", "300"],
        "Colonne B, ligne 3 : le prix unitaire du stylo, 100.", "Column B, row 3: the unit price of the pen, 100."),
      Q(1, 2, "2° La formule à écrire dans D2 est :", "2° The formula to type in D2 is:", ["=B2*C2", "=B2+C2", "B2*C2", "=D2*C2"],
        "Montant = prix unitaire × quantité ; une formule commence par le signe =.", "Amount = unit price × quantity; a formula starts with the = sign."),
      N(1, 2, "3° Quelle valeur affichera D3 ?", "3° What value will D3 show?", 1200,
        "100 × 12 = 1 200.", "100 × 12 = 1,200."),
      N(2, 2, "4° En D5, on écrit =SOMME(D2:D4). Quelle valeur s'affiche ?", "4° In D5, =SUM(D2:D4) is typed. What value is shown?", 3200,
        "D2 = 1 500, D3 = 1 200, D4 = 500 ; total 3 200.", "D2 = 1,500, D3 = 1,200, D4 = 500; total 3,200."),
    ], sheetFig([90, 110, 80, 90], [["Article", "Prix unitaire", "Quantité", "Montant"], ["Cahier", "300", "5", ""], ["Stylo", "100", "12", ""], ["Règle", "250", "2", ""], ["Total", "", "", ""]],
      "Feuille de calcul (colonnes A à D, lignes 1 à 5) ; la colonne Montant est vide", "Spreadsheet (columns A to D, rows 1 to 5); the Montant (amount) column is empty", [1, 3])),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Les enfants et Internet", "Children and the Internet"), "", "", [
      Q(1, 1, "1° Un inconnu rencontré en ligne demande à te voir seul. Tu dois :", "1° A stranger met online asks to meet you alone. You should:", [["refuser et prévenir tes parents", "refuse and tell your parents"], ["accepter en secret", "accept secretly"], ["lui donner ton adresse", "give him your address"], ["envoyer une photo", "send a photo"]],
        "On ne rencontre jamais seul une personne connue seulement en ligne.", "Never meet alone someone you only know online."),
      Q(1, 1, "2° Une information personnelle à ne pas publier est :", "2° A piece of personal information you should not post is:", [["ton adresse et ton numéro de téléphone", "your address and phone number"], ["ton plat préféré", "your favourite dish"], ["ta couleur préférée", "your favourite colour"], ["le nom de ton équipe de football", "your football team's name"]],
        "Adresse et numéro permettent de te localiser ou de te contacter.", "Address and number let people locate or contact you."),
      V(1, 1, "3° Ce qui est publié sur Internet peut être copié et rester en ligne longtemps.", "3° What is posted on the Internet can be copied and stay online for a long time.", true,
        "Vrai : on perd le contrôle de ce qu'on publie.", "True: you lose control of what you post."),
      Q(2, 2, "4° Le contrôle parental sert à :", "4° Parental control is used to:", [["limiter l'accès des enfants à certains contenus et le temps d'écran", "limit children's access to some content and screen time"], ["accélérer Internet", "speed up the Internet"], ["supprimer les virus", "remove viruses"], ["payer en ligne", "pay online"]],
        "C'est un outil de protection des mineurs.", "It is a tool to protect minors."),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Un organigramme", "A flowchart"),
      "L'organigramme ci-dessous traite deux nombres a et b saisis par l'utilisateur.", "The flowchart below processes two numbers a and b entered by the user.", [
      Q(1, 2, "1° Cet organigramme affiche :", "1° This flowchart displays:", [["le plus grand des deux nombres", "the larger of the two numbers"], ["le plus petit", "the smaller one"], ["leur somme", "their sum"], ["toujours a", "always a"]],
        "Si a > b on affiche a, sinon b : c'est le plus grand.", "If a > b it displays a, otherwise b: the larger one."),
      N(1, 2, "2° On saisit a = 4 et b = 9. Quelle valeur est affichée ?", "2° The user enters a = 4 and b = 9. What value is displayed?", 9,
        "4 > 9 est faux : on suit « Non » et on affiche b = 9.", "4 > 9 is false: follow 'Non' (no) and display b = 9."),
      N(1, 2, "3° On saisit a = 15 et b = 6. Quelle valeur est affichée ?", "3° The user enters a = 15 and b = 6. What value is displayed?", 15,
        "15 > 6 est vrai : on affiche a = 15.", "15 > 6 is true: a = 15 is displayed."),
      V(2, 1, "4° Avec a = 5 et b = 5, l'organigramme affiche 5.", "4° With a = 5 and b = 5, the flowchart displays 5.", true,
        "5 > 5 est faux : on affiche b, qui vaut 5. Vrai.", "5 > 5 is false: b is displayed, which is 5. True."),
    ], fig(flow([{ k: "start", label: "Début" }, { k: "io", label: "Lire a, b" }, { k: "dec", label: "a > b ?" }, { k: "io", label: "Afficher a" }, { k: "start", label: "Fin" }],
      { dec: 2, side: [{ k: "io", label: "Afficher b" }], merge: true }),
      "Organigramme : Début, puis Lire a, b, puis le test « a > b ? ». Si oui, Afficher a ; si non, Afficher b. Les deux branches mènent à Fin.",
      "Flowchart: Début (start), then read a, b, then the test 'a > b?'. If yes, display a; if no, display b. Both branches lead to Fin (end).")),
  )),
  seq("CL_4E", 5, 60, bepc(
    B("FS.INFO.WEB", ...X(1, 8, "Internet", "The Internet"), "", "", [
      Q(1, 2, "1° Lequel de ces logiciels est un navigateur ?", "1° Which of these programs is a web browser?", ["Firefox", "Word", "Windows", "Excel"],
        "Firefox, Chrome ou Edge permettent d'afficher les pages web.", "Firefox, Chrome or Edge display web pages."),
      Q(1, 2, "2° Dans l'adresse https://www.minesec.gov.cm, « gov.cm » indique :", "2° In the address https://www.minesec.gov.cm, 'gov.cm' indicates:", [["un site gouvernemental camerounais", "a Cameroonian government site"], ["un site commercial français", "a French commercial site"], ["une adresse électronique", "an email address"], ["un logiciel", "a program"]],
        ".cm est le domaine du Cameroun ; gov désigne l'administration.", ".cm is Cameroon's domain; gov means government."),
      V(1, 2, "3° Un moteur de recherche et un navigateur sont la même chose.", "3° A search engine and a web browser are the same thing.", false,
        "Faux : le navigateur affiche les pages ; le moteur de recherche (une page web) aide à les trouver.", "False: the browser displays pages; the search engine (a web page) helps find them."),
      Q(2, 2, "4° Laquelle de ces adresses électroniques est bien écrite ?", "4° Which of these email addresses is correctly written?", ["paul.ateba@mail.cm", "paul ateba@mail.cm", "paul.ateba.mail.cm", "@paul.ateba"],
        "Une adresse comporte un identifiant, le signe @ et un nom de domaine, sans espace.", "An address has a user name, the @ sign and a domain name, with no spaces."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Les fausses informations", "False information"), "", "", [
      Q(1, 1, "1° Avant de partager une information choquante reçue sur WhatsApp, il faut :", "1° Before sharing a shocking piece of news received on WhatsApp, you should:", [["vérifier sa source auprès de médias fiables", "check its source with reliable media"], ["la transférer vite à tous", "forward it quickly to everyone"], ["ajouter des détails", "add details"], ["la publier sur Facebook", "post it on Facebook"]],
        "On vérifie l'origine et on compare avec des sources sérieuses.", "Check the origin and compare with serious sources."),
      V(1, 1, "2° Une information partagée par beaucoup de personnes est forcément vraie.", "2° News shared by many people is necessarily true.", false,
        "Faux : une rumeur peut circuler très vite sans être vraie.", "False: a rumour can spread fast without being true."),
      E(2, "3° Explique deux dangers des fausses informations pour la société.", "3° Explain two dangers of false information for society.", grid(1, 1, 1),
        ["Elles peuvent provoquer la peur, la panique ou des violences entre personnes.", "Elles peuvent nuire à la santé (faux remèdes) ou à la réputation d'une personne innocente."],
        ["They can cause fear, panic or violence between people.", "They can harm health (fake remedies) or the reputation of an innocent person."]),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Choisir un tarif", "Choosing a fare"),
      "Le gérant d'un cinéma de Yaoundé calcule le prix d'un ticket avec l'algorithme ci-dessous.", "The manager of a Yaoundé cinema works out a ticket price with the algorithm below.", [
      N(1, 2, "1° On saisit age = 8. Quel prix est affiché, en FCFA ?", "1° The user enters age = 8. What price is displayed, in FCFA?", 500,
        "8 < 12 : prix ← 500.", "8 < 12: prix ← 500."),
      N(1, 2, "2° On saisit age = 12. Quel prix est affiché, en FCFA ?", "2° The user enters age = 12. What price is displayed, in FCFA?", 1000,
        "12 < 12 est faux : prix ← 1 000.", "12 < 12 is false: prix ← 1,000."),
      N(2, 2, "3° Une famille vient avec deux enfants de 6 et 10 ans et un adulte de 35 ans. Combien paie-t-elle en tout, en FCFA ?", "3° A family comes with two children aged 6 and 10 and one adult aged 35. How much do they pay in all, in FCFA?", 2000,
        "500 + 500 + 1 000 = 2 000 FCFA.", "500 + 500 + 1,000 = 2,000 FCFA."),
      Q(1, 1, "4° Les lignes 5 à 9 forment une structure :", "4° Lines 5 to 9 form a structure that is:", [["conditionnelle (Si… Sinon)", "conditional (if… else)"], ["répétitive", "repetitive"], ["de déclaration", "a declaration"], ["de lecture", "an input"]],
        "Si… alors… Sinon… FinSi est la structure conditionnelle.", "Si… alors… Sinon… FinSi is the conditional structure."),
    ], codeFig(["Algorithme Ticket", "Variables age, prix : entiers", "Début", "  Lire(age)", "  Si age < 12 alors", "    prix ← 500", "  Sinon", "    prix ← 1000", "  FinSi", "  Écrire(prix)", "Fin"],
      "Algorithme Ticket", "Algorithm Ticket")),
  )),
  seq("CL_4E", 6, 60, bepc(
    B("FS.INFO.ARCHI", ...X(1, 8, "Révision : l'ordinateur et ses logiciels", "Review: the computer and its software"), "", "", [
      Q(1, 2, "1° La mémoire qui garde son contenu quand l'ordinateur est éteint est :", "1° The memory that keeps its contents when the computer is off is:", [["la mémoire morte (ROM)", "read-only memory (ROM)"], ["la mémoire vive (RAM)", "random access memory (RAM)"], ["le processeur", "the processor"], ["l'écran", "the screen"]],
        "La ROM n'est pas volatile ; la RAM s'efface à l'arrêt.", "ROM is not volatile; RAM is erased when power goes off."),
      N(1, 2, "2° Un fichier fait 2 Ko. Combien d'octets cela représente-t-il ? (1 Ko = 1 024 octets)", "2° A file is 2 KB. How many bytes is that? (1 KB = 1,024 bytes)", 2048,
        "2 × 1 024 = 2 048 octets.", "2 × 1,024 = 2,048 bytes."),
      Q(1, 2, "3° Le raccourci clavier pour enregistrer un document est :", "3° The keyboard shortcut to save a document is:", ["Ctrl + S", "Ctrl + P", "Ctrl + Z", "Ctrl + A"],
        "Ctrl + S enregistre (save) ; Ctrl + P imprime ; Ctrl + Z annule.", "Ctrl + S saves; Ctrl + P prints; Ctrl + Z undoes."),
      Q(2, 2, "4° Dans un tableur, la cellule C5 se trouve :", "4° In a spreadsheet, cell C5 is located:", [["à la colonne C et à la ligne 5", "in column C and row 5"], ["à la ligne C et à la colonne 5", "in row C and column 5"], ["dans la 5e feuille", "on the 5th sheet"], ["en dehors du tableau", "outside the table"]],
        "Une adresse de cellule donne la lettre de la colonne puis le numéro de la ligne.", "A cell address gives the column letter then the row number."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Révision : citoyen numérique", "Review: digital citizen"), "", "", [
      Q(1, 1, "1° Un logiciel libre est un logiciel :", "1° Free (libre) software is software that:", [["qu'on peut utiliser, étudier, modifier et partager", "you may use, study, change and share"], ["toujours payant", "always costs money"], ["sans aucun auteur", "has no author"], ["qu'on ne peut pas installer", "cannot be installed"]],
        "Exemples : LibreOffice, Linux.", "Examples: LibreOffice, Linux."),
      V(1, 1, "2° Il faut se déconnecter de son compte après avoir utilisé l'ordinateur d'un cybercafé.", "2° You should log out of your account after using a cybercafé computer.", true,
        "Vrai : sinon le client suivant peut accéder au compte.", "True: otherwise the next customer can access the account."),
      Q(1, 1, "3° Pour protéger son ordinateur des virus, il faut :", "3° To protect your computer from viruses, you should:", [["installer un antivirus et le mettre à jour", "install an antivirus and keep it updated"], ["ouvrir toutes les pièces jointes", "open every attachment"], ["éteindre l'écran", "turn off the screen"], ["supprimer le navigateur", "delete the browser"]],
        "Un antivirus à jour détecte la plupart des programmes malveillants.", "An up-to-date antivirus detects most malicious programs."),
      Q(2, 2, "4° Sur un réseau social, ton « identité numérique » est formée :", "4° On a social network, your 'digital identity' is made up of:", [["de tout ce que tu publies et de ce que les autres publient sur toi", "everything you post and what others post about you"], ["seulement de ton nom", "only your name"], ["de ton mot de passe", "your password"], ["de ton adresse IP", "your IP address"]],
        "Publications, photos, commentaires et traces laissées forment l'identité numérique.", "Posts, photos, comments and traces left form the digital identity."),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Moyenne et décision", "Average and decision"),
      "On donne l'algorithme ci-dessous, qui reçoit trois notes a, b et c.", "Consider the algorithm below, which receives three marks a, b and c.", [
      N(1, 2, "1° On saisit a = 12, b = 8 et c = 13. Quelle valeur prend m ?", "1° The user enters a = 12, b = 8 and c = 13. What value does m take?", 11,
        "m = (12 + 8 + 13) / 3 = 33 / 3 = 11.", "m = (12 + 8 + 13) / 3 = 33 / 3 = 11."),
      Q(1, 2, "2° Avec m = 11, qu'affiche l'algorithme ?", "2° With m = 11, what does the algorithm display?", ["Passe", "Redouble", "11", "33"],
        "11 ≥ 10 : on affiche « Passe ».", "11 ≥ 10: 'Passe' is displayed."),
      N(2, 3, "3° Avec a = 9 et b = 8, quelle est la plus petite note entière c qui fait afficher « Passe » ?", "3° With a = 9 and b = 8, what is the smallest whole mark c that makes it display 'Passe'?", 13,
        "Il faut (9 + 8 + c) / 3 ≥ 10, donc 17 + c ≥ 30 et c ≥ 13.", "We need (9 + 8 + c) / 3 ≥ 10, so 17 + c ≥ 30 and c ≥ 13."),
    ], codeFig(["Algorithme Moyenne", "Variables a, b, c, m : réels", "Début", "  Lire(a, b, c)", "  m ← (a + b + c) / 3", "  Si m ≥ 10 alors", '    Écrire("Passe")', "  Sinon", '    Écrire("Redouble")', "  FinSi", "Fin"],
      "Algorithme Moyenne", "Algorithm Moyenne")),
  )),
];

// ─── 3e (BEPC) : représentation de l'information, réseaux, tableur, sécurité ; boucles et conditions (1 h) ────
const FIG_RESEAU_SALLE = fig(netw(460, 240, [
  { id: "net", x: 230, y: 30, label: "Internet" }, { id: "r", x: 230, y: 90, label: "Routeur" }, { id: "s", x: 230, y: 150, label: "Commutateur (switch)", hi: true },
  { id: "p1", x: 50, y: 215, label: "PC1" }, { id: "p2", x: 160, y: 215, label: "PC2" }, { id: "p3", x: 270, y: 215, label: "PC3" }, { id: "im", x: 390, y: 215, label: "Imprimante" },
], [["net", "r"], ["r", "s"], ["s", "p1"], ["s", "p2"], ["s", "p3"], ["s", "im"]]),
  "Réseau de la salle informatique : trois ordinateurs PC1, PC2, PC3 et une imprimante sont reliés chacun par un câble à un commutateur central ; le commutateur est relié à un routeur, lui-même relié à Internet.",
  "Computer-room network: three computers PC1, PC2, PC3 and a printer are each cabled to a central switch; the switch is connected to a router, which is connected to the Internet.");

const INFO_3E: PaperSeed[] = [
  seq("CL_3E", 1, 60, bepc(
    B("FS.INFO.CODAGE", ...X(1, 8, "Le codage binaire", "Binary coding"), "", "", [
      N(1, 2, "1° Écris le nombre décimal 19 en binaire (chiffres 0 et 1 seulement).", "1° Write the decimal number 19 in binary (digits 0 and 1 only).", 10011,
        "19 = 16 + 2 + 1 : 10011.", "19 = 16 + 2 + 1: 10011."),
      N(1, 2, "2° Convertis le nombre binaire 10110 en décimal.", "2° Convert the binary number 10110 to decimal.", 22,
        "16 + 4 + 2 = 22.", "16 + 4 + 2 = 22."),
      N(2, 2, "3° Combien de nombres différents peut-on coder avec 4 bits ?", "3° How many different numbers can be coded with 4 bits?", 16,
        "2⁴ = 16 (de 0000 à 1111).", "2⁴ = 16 (from 0000 to 1111)."),
      N(2, 2, "4° En code ASCII, la lettre A vaut 65. Quel est le code de la lettre D ?", "4° In ASCII, the letter A is 65. What is the code of the letter D?", 68,
        "Les lettres se suivent : B = 66, C = 67, D = 68.", "Letters follow each other: B = 66, C = 67, D = 68."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Identité numérique", "Digital identity"), "", "", [
      Q(1, 1, "1° Un mot de passe solide comporte au moins :", "1° A strong password has at least:", [["une dizaine de caractères variés (lettres, chiffres, symboles)", "about ten varied characters (letters, digits, symbols)"], ["sa date de naissance", "your date of birth"], ["son prénom", "your first name"], ["quatre chiffres", "four digits"]],
        "La longueur et la variété rendent le mot de passe difficile à deviner.", "Length and variety make the password hard to guess."),
      V(1, 1, "2° Utiliser le même mot de passe pour tous ses comptes est prudent.", "2° Using the same password for all your accounts is wise.", false,
        "Faux : si un compte est piraté, tous les autres le sont.", "False: if one account is hacked, all the others are too."),
      E(2, "3° Explique ce qu'est l'identité numérique et donne deux moyens de la protéger.", "3° Explain what digital identity is and give two ways of protecting it.", grid(1, 1, 1),
        ["C'est l'ensemble des traces qu'on laisse en ligne : profils, publications, photos, commentaires.", "On la protège en réglant la confidentialité de ses comptes et en réfléchissant avant de publier."],
        ["It is all the traces you leave online: profiles, posts, photos, comments.", "You protect it by setting your account privacy and thinking before you post."]),
    ]),
    B("INFO.ALGO", ...X(3, 7, "La boucle Pour", "The for loop"),
      "On donne l'algorithme ci-dessous.", "Consider the algorithm below.", [
      N(1, 2, "1° Quelle valeur l'algorithme affiche-t-il ?", "1° What value does the algorithm display?", 15,
        "s = 1 + 2 + 3 + 4 + 5 = 15.", "s = 1 + 2 + 3 + 4 + 5 = 15."),
      N(1, 2, "2° Combien de fois la ligne 6 est-elle exécutée ?", "2° How many times is line 6 executed?", 5,
        "i prend les valeurs 1 à 5 : 5 passages.", "i takes the values 1 to 5: 5 passes."),
      Q(1, 1, "3° Pour calculer la somme des entiers de 1 à 100, on modifie :", "3° To compute the sum of the integers from 1 to 100, one changes:", [["le 5 de la ligne 5 en 100", "the 5 on line 5 to 100"], ["le 0 de la ligne 4 en 100", "the 0 on line 4 to 100"], ["la ligne 8", "line 8"], ["le nom de l'algorithme", "the algorithm's name"]],
        "La borne finale de la boucle devient 100.", "The loop's upper bound becomes 100."),
      N(2, 2, "4° Quelle valeur affiche alors l'algorithme ?", "4° What value does the algorithm then display?", 5050,
        "1 + 2 + … + 100 = 100 × 101 / 2 = 5 050.", "1 + 2 + … + 100 = 100 × 101 / 2 = 5,050."),
    ], codeFig(["Algorithme Somme", "Variables i, s : entiers", "Début", "  s ← 0", "  Pour i allant de 1 à 5 faire", "    s ← s + i", "  FinPour", "  Écrire(s)", "Fin"],
      "Algorithme Somme", "Algorithm Somme")),
  )),
  seq("CL_3E", 2, 60, bepc(
    B("FS.INFO.RESEAUX", ...X(1, 8, "Le réseau de la salle informatique", "The computer-room network"),
      "La figure ci-dessous représente le réseau de la salle informatique d'un collège de Kribi.", "The figure below shows the computer-room network of a school in Kribi.", [
      Q(1, 2, "1° La topologie de ce réseau est en :", "1° The topology of this network is:", [["étoile", "star"], ["bus", "bus"], ["anneau", "ring"], ["maillage complet", "full mesh"]],
        "Tous les appareils sont reliés à un équipement central.", "All devices are connected to a central device."),
      Q(1, 2, "2° Le commutateur (switch) sert à :", "2° The switch is used to:", [["relier les appareils du réseau local et leur transmettre les données", "connect the local network's devices and pass data between them"], ["imprimer", "print"], ["protéger contre les virus", "protect against viruses"], ["fournir l'électricité", "supply electricity"]],
        "Le commutateur distribue les données entre les postes du réseau local.", "The switch passes data between the computers of the local network."),
      V(2, 2, "3° Si le commutateur tombe en panne, PC1 ne peut plus imprimer sur l'imprimante.", "3° If the switch breaks down, PC1 can no longer print on the printer.", true,
        "Vrai : dans une topologie en étoile, tout passe par l'équipement central.", "True: in a star topology, everything goes through the central device."),
      Q(1, 2, "4° Ce réseau limité à une salle est un :", "4° This network, limited to one room, is a:", [["réseau local (LAN)", "local area network (LAN)"], ["réseau étendu (WAN)", "wide area network (WAN)"], ["réseau mondial", "worldwide network"], ["réseau téléphonique", "telephone network"]],
        "LAN : réseau d'une salle, d'un bâtiment ou d'un établissement.", "LAN: the network of a room, building or school."),
    ], FIG_RESEAU_SALLE),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Logiciels et droit", "Software and the law"), "", "", [
      Q(1, 1, "1° Installer un logiciel payant « cracké » :", "1° Installing a 'cracked' paid program:", [["est illégal et expose aux virus", "is illegal and exposes you to viruses"], ["est légal", "is legal"], ["protège l'ordinateur", "protects the computer"], ["est conseillé par l'éditeur", "is recommended by the publisher"]],
        "C'est du piratage, et les versions crackées cachent souvent des programmes malveillants.", "It is piracy, and cracked versions often hide malicious programs."),
      Q(1, 1, "2° Au Cameroun, l'organisme chargé de la sécurité des réseaux et des systèmes d'information est :", "2° In Cameroon, the body in charge of network and information-system security is:", ["l'ANTIC", "la CAMTEL", "le MINESEC", "l'ENEO"],
        "L'Agence nationale des technologies de l'information et de la communication (ANTIC).", "The National Agency for Information and Communication Technologies (ANTIC)."),
      V(1, 1, "3° Une image trouvée sur Internet peut toujours être utilisée librement.", "3° An image found on the Internet can always be used freely.", false,
        "Faux : elle peut être protégée par le droit d'auteur ; il faut vérifier sa licence.", "False: it may be protected by copyright; its licence must be checked."),
      Q(2, 2, "4° Une alternative libre et gratuite à un traitement de texte payant est :", "4° A free alternative to a paid word processor is:", ["LibreOffice Writer", "Windows", "Google Chrome", "Paint"],
        "LibreOffice est une suite bureautique libre.", "LibreOffice is a free office suite."),
    ]),
    B("INFO.ALGO", ...X(3, 7, "La boucle TantQue", "The while loop"),
      "Awa économise 1 500 FCFA chaque mois pour s'acheter une calculatrice à 10 000 FCFA. Elle utilise l'algorithme ci-dessous.", "Awa saves 1,500 FCFA every month to buy a 10,000 FCFA calculator. She uses the algorithm below.", [
      Q(1, 2, "1° La variable m représente :", "1° The variable m represents:", [["le nombre de mois d'épargne", "the number of months of saving"], ["la somme épargnée", "the amount saved"], ["le prix de la calculatrice", "the price of the calculator"], ["l'argent de poche", "pocket money"]],
        "m augmente de 1 à chaque tour, c'est-à-dire à chaque mois.", "m increases by 1 on each pass, that is, each month."),
      N(2, 3, "2° Quelle valeur l'algorithme affiche-t-il ?", "2° What value does the algorithm display?", 7,
        "Après 6 mois s = 9 000 < 10 000 ; après 7 mois s = 10 500 : la boucle s'arrête, m = 7.", "After 6 months s = 9,000 < 10,000; after 7 months s = 10,500: the loop stops, m = 7."),
      N(1, 2, "3° Quelle est la valeur de s à la fin ?", "3° What is the value of s at the end?", 10500,
        "7 × 1 500 = 10 500.", "7 × 1,500 = 10,500."),
    ], codeFig(["Algorithme Épargne", "Variables s, m : entiers", "Début", "  s ← 0", "  m ← 0", "  TantQue s < 10000 faire", "    s ← s + 1500", "    m ← m + 1", "  FinTantQue", "  Écrire(m)", "Fin"],
      "Algorithme Épargne", "Algorithm Épargne")),
  )),
  seq("CL_3E", 3, 60, bepc(
    B("FS.INFO.TABLEUR", ...X(1, 8, "Formules et fonctions du tableur", "Spreadsheet formulas and functions"),
      "Le professeur principal saisit les notes de trois élèves dans la feuille de calcul ci-dessous.", "The class teacher enters three pupils' marks in the spreadsheet below.", [
      Q(1, 2, "1° La formule à écrire dans D2 pour calculer la moyenne d'Ali est :", "1° The formula to type in D2 to compute Ali's average is:", ["=MOYENNE(B2:C2)", "=SOMME(B2:C2)", "=MOYENNE(B2;D2)", "MOYENNE(B2:C2)"],
        "MOYENNE fait la moyenne de la plage B2:C2 ; la formule commence par =.", "MOYENNE (AVERAGE) averages the range B2:C2; the formula starts with =."),
      N(1, 2, "2° Quelle valeur affiche D3 ?", "2° What value does D3 show?", 10,
        "(9 + 11) / 2 = 10.", "(9 + 11) / 2 = 10."),
      Q(2, 2, "3° On recopie D2 vers D3. La formule de D3 devient :", "3° D2 is copied down to D3. The formula in D3 becomes:", ["=MOYENNE(B3:C3)", "=MOYENNE(B2:C2)", "=MOYENNE(C3:D3)", "=MOYENNE(B2:C3)"],
        "Les références relatives s'adaptent : la ligne 2 devient la ligne 3.", "Relative references adjust: row 2 becomes row 3."),
      N(1, 2, "4° Quelle valeur affiche =MAX(B2:B4) ?", "4° What value does =MAX(B2:B4) show?", 15,
        "La plus grande note de maths est celle de Chris, 15.", "The highest maths mark is Chris's, 15."),
    ], sheetFig([90, 80, 90, 90], [["Élève", "Maths", "Français", "Moyenne"], ["Ali", "12", "14", ""], ["Bella", "9", "11", ""], ["Chris", "15", "8", ""]],
      "Feuille de calcul des notes ; la colonne D (Moyenne) est vide", "Marks spreadsheet; column D (Moyenne, average) is empty", [1, 3])),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Réseaux sociaux", "Social networks"), "", "", [
      Q(1, 1, "1° Pour qu'un compte de réseau social ne soit visible que par ses amis, on règle :", "1° To make a social-network account visible only to friends, one adjusts:", [["les paramètres de confidentialité", "the privacy settings"], ["la luminosité", "the brightness"], ["la langue", "the language"], ["le fond d'écran", "the wallpaper"]],
        "Les paramètres de confidentialité limitent qui voit les publications.", "Privacy settings limit who sees posts."),
      Q(1, 1, "2° L'âge minimal demandé par la plupart des réseaux sociaux est :", "2° The minimum age required by most social networks is:", [["13 ans", "13"], ["5 ans", "5"], ["8 ans", "8"], ["il n'y en a pas", "there is none"]],
        "La plupart fixent 13 ans dans leurs conditions d'utilisation.", "Most set 13 in their terms of use."),
      V(1, 1, "3° Se moquer d'un camarade dans un groupe WhatsApp de la classe peut être du cyberharcèlement.", "3° Mocking a classmate in a class WhatsApp group can be cyberbullying.", true,
        "Vrai, surtout si les moqueries se répètent.", "True, especially if the mockery is repeated."),
      Q(2, 2, "4° Une bonne réaction face à un message haineux reçu est :", "4° A good reaction to a hateful message received is:", [["ne pas répondre, le signaler et bloquer l'expéditeur", "not reply, report it and block the sender"], ["le partager pour se moquer", "share it to mock"], ["répondre avec colère", "reply angrily"], ["changer de téléphone", "change phones"]],
        "On évite l'escalade et on utilise les outils de signalement.", "Avoid escalation and use the reporting tools."),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Boucle et condition", "Loop and condition"),
      "On donne l'algorithme ci-dessous ; « i mod 2 » est le reste de la division de i par 2.", "Consider the algorithm below; 'i mod 2' is the remainder when i is divided by 2.", [
      N(1, 2, "1° Quelle valeur l'algorithme affiche-t-il ?", "1° What value does the algorithm display?", 5,
        "Les nombres pairs de 1 à 10 sont 2, 4, 6, 8, 10 : c = 5.", "The even numbers from 1 to 10 are 2, 4, 6, 8, 10: c = 5."),
      Q(1, 2, "2° La condition « i mod 2 = 0 » est vraie quand :", "2° The condition 'i mod 2 = 0' is true when:", [["i est pair", "i is even"], ["i est impair", "i is odd"], ["i vaut 2", "i equals 2"], ["i est négatif", "i is negative"]],
        "Un nombre pair a un reste nul dans la division par 2.", "An even number leaves remainder 0 when divided by 2."),
      N(2, 3, "3° On remplace 10 par 25 à la ligne 5. Quelle valeur est affichée ?", "3° Line 5 is changed from 10 to 25. What value is displayed?", 12,
        "De 1 à 25, les pairs vont de 2 à 24 : 12 nombres.", "From 1 to 25, the even numbers run from 2 to 24: 12 numbers."),
    ], codeFig(["Algorithme Pairs", "Variables i, c : entiers", "Début", "  c ← 0", "  Pour i allant de 1 à 10 faire", "    Si i mod 2 = 0 alors", "      c ← c + 1", "    FinSi", "  FinPour", "  Écrire(c)", "Fin"],
      "Algorithme Pairs", "Algorithm Pairs")),
  )),
  seq("CL_3E", 4, 60, bepc(
    B("FS.INFO.ARCHI", ...X(1, 8, "Sécurité et stockage", "Security and storage"), "", "", [
      Q(1, 2, "1° Un virus informatique est :", "1° A computer virus is:", [["un programme malveillant qui se propage et endommage les données", "a malicious program that spreads and damages data"], ["une panne d'électricité", "a power cut"], ["un microbe sur le clavier", "a germ on the keyboard"], ["un logiciel de dessin", "a drawing program"]],
        "C'est un logiciel conçu pour nuire.", "It is software designed to cause harm."),
      Q(1, 2, "2° Le logiciel qui détecte et supprime les virus est :", "2° The program that detects and removes viruses is:", [["l'antivirus", "the antivirus"], ["le navigateur", "the browser"], ["le tableur", "the spreadsheet"], ["le pilote d'imprimante", "the printer driver"]],
        "Un antivirus à jour protège l'ordinateur.", "An up-to-date antivirus protects the computer."),
      V(2, 2, "3° Une sauvegarde placée sur le même disque dur que l'original protège contre la panne de ce disque.", "3° A backup on the same hard disk as the original protects against that disk failing.", false,
        "Faux : si le disque tombe en panne, l'original et la copie sont perdus ; il faut un autre support.", "False: if the disk fails, both original and copy are lost; another medium is needed."),
      N(2, 2, "4° Combien de fichiers de 500 Mo peut-on mettre sur une clé USB de 16 Go ? (on prendra 1 Go = 1 000 Mo)", "4° How many 500 MB files fit on a 16 GB USB stick? (take 1 GB = 1,000 MB)", 32,
        "16 000 / 500 = 32 fichiers.", "16,000 / 500 = 32 files."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Hameçonnage et sauvegarde", "Phishing and backups"), "", "", [
      Q(1, 1, "1° Un courriel imitant une banque et demandant ton code confidentiel est un exemple :", "1° An email imitating a bank and asking for your PIN is an example of:", [["d'hameçonnage (phishing)", "phishing"], ["de mise à jour", "an update"], ["de publicité légale", "legal advertising"], ["de sauvegarde", "a backup"]],
        "L'hameçonnage cherche à voler des informations en se faisant passer pour un organisme de confiance.", "Phishing tries to steal information by posing as a trusted body."),
      V(1, 1, "2° Il est prudent de vérifier l'adresse de l'expéditeur avant de cliquer sur un lien reçu.", "2° It is wise to check the sender's address before clicking a link received.", true,
        "Vrai : une adresse étrange est un signe d'arnaque.", "True: a strange address is a sign of a scam."),
      E(2, "3° Ta sœur garde tous ses cours et ses photos sur son seul téléphone. Propose-lui un plan simple de sauvegarde.", "3° Your sister keeps all her lessons and photos only on her phone. Suggest a simple backup plan for her.", grid(1, 1, 1),
        ["Copier régulièrement (par exemple chaque semaine) ses fichiers importants sur un autre support : clé USB, ordinateur ou stockage en ligne.", "Garder au moins deux copies en deux endroits différents et vérifier qu'elles s'ouvrent bien."],
        ["Regularly (for example weekly) copy important files to another medium: USB stick, computer or online storage.", "Keep at least two copies in two different places and check that they open properly."]),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Organigramme avec boucle", "Flowchart with a loop"),
      "On donne l'organigramme ci-dessous.", "Consider the flowchart below.", [
      N(2, 3, "1° Quelle valeur est affichée ?", "1° What value is displayed?", 30,
        "s = 1 × 1 + 2 × 2 + 3 × 3 + 4 × 4 = 1 + 4 + 9 + 16 = 30.", "s = 1 × 1 + 2 × 2 + 3 × 3 + 4 × 4 = 1 + 4 + 9 + 16 = 30."),
      N(2, 2, "2° Combien de fois le test « n ≤ 4 ? » est-il effectué ?", "2° How many times is the test 'n ≤ 4?' carried out?", 5,
        "Pour n = 1, 2, 3, 4 (oui) puis n = 5 (non) : 5 tests.", "For n = 1, 2, 3, 4 (yes) then n = 5 (no): 5 tests."),
      Q(1, 2, "3° Cet organigramme calcule :", "3° This flowchart computes:", [["la somme des carrés des entiers de 1 à 4", "the sum of the squares of the integers 1 to 4"], ["le produit des entiers de 1 à 4", "the product of the integers 1 to 4"], ["la somme des entiers de 1 à 4", "the sum of the integers 1 to 4"], ["le carré de 4", "the square of 4"]],
        "À chaque tour, on ajoute n × n à s.", "On each pass, n × n is added to s."),
    ], fig(flow([{ k: "start", label: "Début" }, { k: "proc", label: "s ← 0 ; n ← 1" }, { k: "dec", label: "n ≤ 4 ?" }, { k: "proc", label: "s ← s + n × n" }, { k: "proc", label: "n ← n + 1" }],
      { dec: 2, back: 4, side: [{ k: "io", label: "Afficher s" }, { k: "start", label: "Fin" }] }),
      "Organigramme : Début ; s ← 0 et n ← 1 ; test « n ≤ 4 ? ». Si oui : s ← s + n × n, puis n ← n + 1, puis retour au test. Si non : Afficher s, puis Fin.",
      "Flowchart: start; s ← 0 and n ← 1; test 'n ≤ 4?'. If yes: s ← s + n × n, then n ← n + 1, then back to the test. If no: display s, then end.")),
  )),
  seq("CL_3E", 5, 60, bepc(
    B("FS.INFO.RESEAUX", ...X(1, 8, "Internet et ses services", "The Internet and its services"), "", "", [
      Q(1, 2, "1° Pour chercher une expression exacte dans un moteur de recherche, on la met :", "1° To search for an exact phrase in a search engine, you put it:", [["entre guillemets", "in quotation marks"], ["en majuscules", "in capitals"], ["entre parenthèses", "in brackets"], ["en gras", "in bold"]],
        "Les guillemets imposent l'expression mot pour mot.", "Quotation marks force the phrase word for word."),
      Q(1, 2, "2° Sur Internet, chaque appareil connecté est identifié par :", "2° On the Internet, each connected device is identified by:", [["une adresse IP", "an IP address"], ["son mot de passe", "its password"], ["sa couleur", "its colour"], ["son antivirus", "its antivirus"]],
        "L'adresse IP joue le rôle d'une adresse postale sur le réseau.", "The IP address works like a postal address on the network."),
      V(1, 2, "3° Le protocole HTTPS chiffre les échanges entre le navigateur et le site.", "3° The HTTPS protocol encrypts exchanges between the browser and the site.", true,
        "Vrai : le S signifie « sécurisé » ; un cadenas s'affiche.", "True: the S means 'secure'; a padlock is shown."),
      Q(2, 2, "4° Enregistrer ses fichiers sur des serveurs distants accessibles par Internet, c'est utiliser :", "4° Saving your files on remote servers reached over the Internet means using:", [["le stockage en ligne (cloud)", "online storage (the cloud)"], ["la mémoire vive", "RAM"], ["le disque dur interne", "the internal hard disk"], ["une imprimante", "a printer"]],
        "Le cloud permet d'accéder à ses fichiers depuis n'importe quel appareil connecté.", "The cloud lets you reach your files from any connected device."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "E-réputation", "Online reputation"), "", "", [
      Q(1, 1, "1° Un employeur qui cherche ton nom sur Internet découvre :", "1° An employer who searches your name online discovers:", [["ton e-réputation", "your online reputation"], ["ton mot de passe", "your password"], ["ton adresse IP", "your IP address"], ["ton antivirus", "your antivirus"]],
        "L'e-réputation est l'image qu'on donne de soi en ligne.", "Online reputation is the image you give of yourself online."),
      V(1, 1, "2° Une photo supprimée d'un réseau social a forcément disparu d'Internet.", "2° A photo deleted from a social network has necessarily vanished from the Internet.", false,
        "Faux : elle a pu être copiée ou partagée avant sa suppression.", "False: it may have been copied or shared before being deleted."),
      Q(1, 1, "3° Avant de publier, il faut se demander :", "3° Before posting, you should ask yourself:", [["si on accepterait que tout le monde le voie, même plus tard", "whether you would accept everyone seeing it, even later"], ["si la photo est en couleur", "whether the photo is in colour"], ["si le téléphone est chargé", "whether the phone is charged"], ["si le réseau est rapide", "whether the network is fast"]],
        "Ce qui est publié peut rester en ligne longtemps.", "What is posted can stay online for a long time."),
      Q(2, 2, "4° Usurper le compte d'un camarade pour publier en son nom est :", "4° Taking over a classmate's account to post in their name is:", [["un délit puni par la loi", "an offence punished by law"], ["une simple blague sans conséquence", "a harmless joke"], ["autorisé entre amis", "allowed between friends"], ["conseillé", "recommended"]],
        "La loi camerounaise sur la cybersécurité et la cybercriminalité punit l'usurpation d'identité.", "Cameroon's cybersecurity and cybercrime law punishes identity theft."),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Le plus grand de trois nombres", "The largest of three numbers"),
      "On donne l'algorithme ci-dessous.", "Consider the algorithm below.", [
      N(1, 2, "1° On saisit 4, 11 et 7. Quelle valeur est affichée ?", "1° The user enters 4, 11 and 7. What value is displayed?", 11,
        "m = 4, puis 11 > 4 donne m = 11 ; 7 > 11 est faux.", "m = 4, then 11 > 4 gives m = 11; 7 > 11 is false."),
      N(2, 2, "2° On saisit −3, −8 et −1. Quelle valeur est affichée ?", "2° The user enters −3, −8 and −1. What value is displayed?", -1,
        "m = −3 ; −8 > −3 est faux ; −1 > −3 est vrai, m = −1.", "m = −3; −8 > −3 is false; −1 > −3 is true, m = −1."),
      Q(1, 3, "3° Cet algorithme affiche :", "3° This algorithm displays:", [["le plus grand des trois nombres", "the largest of the three numbers"], ["le plus petit", "the smallest"], ["la somme", "the sum"], ["le dernier nombre saisi", "the last number entered"]],
        "m garde à chaque étape la plus grande valeur rencontrée.", "At each step m keeps the largest value met so far."),
    ], codeFig(["Algorithme PlusGrand", "Variables a, b, c, m : entiers", "Début", "  Lire(a, b, c)", "  m ← a", "  Si b > m alors", "    m ← b", "  FinSi", "  Si c > m alors", "    m ← c", "  FinSi", "  Écrire(m)", "Fin"],
      "Algorithme PlusGrand", "Algorithm PlusGrand")),
  )),
  seq("CL_3E", 6, 60, bepc(
    B("FS.INFO.CODAGE", ...X(1, 8, "Révision : information et réseaux", "Review: information and networks"), "", "", [
      N(1, 2, "1° Convertis le nombre binaire 1111 en décimal.", "1° Convert the binary number 1111 to decimal.", 15,
        "8 + 4 + 2 + 1 = 15.", "8 + 4 + 2 + 1 = 15."),
      N(1, 2, "2° Écris 25 en binaire.", "2° Write 25 in binary.", 11001,
        "25 = 16 + 8 + 1 : 11001.", "25 = 16 + 8 + 1: 11001."),
      Q(2, 2, "3° Dans un tableur, la formule qui affiche « Admis » si B2 vaut au moins 10, et « Échec » sinon, est :", "3° In a spreadsheet, the formula that shows 'Admis' if B2 is at least 10, and 'Échec' otherwise, is:", ['=SI(B2>=10;"Admis";"Échec")', '=SI(B2>10;"Échec";"Admis")', '=SOMME(B2;"Admis")', '=SI(B2>=10;"Échec";"Admis")'],
        "SI(condition ; valeur si vrai ; valeur si faux).", "SI(condition; value if true; value if false) is the IF function."),
      Q(1, 2, "4° L'équipement qui relie le réseau local de l'école à Internet est :", "4° The device that connects the school's local network to the Internet is:", [["le routeur", "the router"], ["la souris", "the mouse"], ["le scanner", "the scanner"], ["le vidéoprojecteur", "the projector"]],
        "Le routeur fait passer les données d'un réseau à un autre.", "The router passes data from one network to another."),
    ]),
    B("FS.INFO.CITOYEN", ...X(2, 5, "Révision : la charte de la salle informatique", "Review: the computer-room charter"), "", "", [
      Q(1, 1, "1° Une charte informatique est :", "1° An IT charter is:", [["un ensemble de règles d'utilisation du matériel et d'Internet", "a set of rules for using the equipment and the Internet"], ["un logiciel", "a program"], ["un virus", "a virus"], ["un câble réseau", "a network cable"]],
        "Elle fixe les droits et devoirs des utilisateurs.", "It sets users' rights and duties."),
      V(1, 1, "2° On peut installer n'importe quel logiciel sur les ordinateurs de l'école.", "2° Any program may be installed on the school's computers.", false,
        "Faux : seuls les responsables installent des logiciels, pour éviter virus et piratage.", "False: only those in charge install software, to avoid viruses and piracy."),
      E(2, "3° Propose trois règles à inscrire dans la charte de la salle informatique de ton collège et justifie-les.", "3° Suggest three rules for your school's computer-room charter and justify them.", grid(1, 1, 1),
        ["Ne pas manger ni boire près des ordinateurs (protéger le matériel) ; ne pas installer de logiciels (éviter virus et piratage).", "Respecter les autres en ligne et ne pas consulter de sites interdits (sécurité et respect de la loi)."],
        ["No eating or drinking near the computers (protect equipment); no installing software (avoid viruses and piracy).", "Respect others online and do not visit forbidden sites (safety and respect for the law)."]),
    ]),
    B("INFO.ALGO", ...X(3, 7, "Compter les chiffres", "Counting digits"),
      "On donne l'algorithme ci-dessous ; « n div 10 » est le quotient entier de n par 10.", "Consider the algorithm below; 'n div 10' is the whole-number quotient of n by 10.", [
      N(2, 2, "1° On saisit n = 4782. Quelle valeur est affichée ?", "1° The user enters n = 4782. What value is displayed?", 4,
        "n prend les valeurs 478, 47, 4, 0 : quatre tours, c = 4.", "n takes the values 478, 47, 4, 0: four passes, c = 4."),
      N(1, 2, "2° On saisit n = 50. Quelle valeur est affichée ?", "2° The user enters n = 50. What value is displayed?", 2,
        "n devient 5 puis 0 : c = 2.", "n becomes 5 then 0: c = 2."),
      Q(1, 3, "3° Cet algorithme calcule :", "3° This algorithm computes:", [["le nombre de chiffres de n", "the number of digits of n"], ["la somme des chiffres de n", "the sum of the digits of n"], ["le dernier chiffre de n", "the last digit of n"], ["n divisé par 10", "n divided by 10"]],
        "Chaque division par 10 enlève un chiffre ; c compte les divisions.", "Each division by 10 removes one digit; c counts the divisions."),
    ], codeFig(["Algorithme Chiffres", "Variables n, c : entiers", "Début", "  Lire(n)", "  c ← 0", "  TantQue n > 0 faire", "    n ← n div 10", "    c ← c + 1", "  FinTantQue", "  Écrire(c)", "Fin"],
      "Algorithme Chiffres", "Algorithm Chiffres")),
  )),
];

// ─── 2nde : environnement numérique, tableur, HTML, bases de données ; algorithmique (Probatoire en 1 h 30) ─────
const ELEVES_2NDE = { name: "ELEVE", head: ["Matricule", "Nom", "Classe", "Age"], widths: [100, 110, 90, 60], rows: [["M101", "Abena", "2nde C", "15"], ["M102", "Bello", "2nde A", "16"], ["M103", "Abena", "2nde E", "15"], ["M104", "Chi", "2nde C", "14"]] };

const INFO_2NDE: PaperSeed[] = [
  seq("CL_2NDE", 1, 90, proba(
    B("FS.INFO.ARCHI", ...X(1, 5, "Matériel et logiciels", "Hardware and software"), "", "", [
      Q(1, 1, "1° Lequel de ces logiciels est un logiciel d'application ?", "1° Which of these programs is application software?", [["un tableur", "a spreadsheet"], ["le système d'exploitation", "the operating system"], ["le BIOS", "the BIOS"], ["un pilote de périphérique", "a device driver"]],
        "Les logiciels d'application répondent à un besoin de l'utilisateur ; les autres sont des logiciels système.", "Application software meets a user need; the others are system software."),
      Q(1, 1, "2° La carte qui relie tous les composants de l'ordinateur est :", "2° The board that connects all the computer's components is:", [["la carte mère", "the motherboard"], ["la carte graphique", "the graphics card"], ["la carte réseau", "the network card"], ["la carte SIM", "the SIM card"]],
        "Processeur, mémoire et cartes d'extension se branchent sur la carte mère.", "Processor, memory and expansion cards plug into the motherboard."),
      V(1, 1, "3° Un disque SSD est un support de stockage permanent.", "3° An SSD is a permanent storage medium.", true,
        "Vrai : il garde les données sans alimentation, comme un disque dur.", "True: it keeps data without power, like a hard disk."),
      Q(2, 2, "4° Un ordinateur a 8 Go de RAM et un disque de 512 Go. Le nombre 512 Go indique :", "4° A computer has 8 GB of RAM and a 512 GB disk. The figure 512 GB indicates:", [["la capacité de stockage permanent", "the permanent storage capacity"], ["la vitesse du processeur", "the processor speed"], ["la taille de l'écran", "the screen size"], ["la mémoire de travail", "the working memory"]],
        "Le disque stocke les fichiers ; la RAM (8 Go) sert aux programmes en cours.", "The disk stores files; the RAM (8 GB) serves running programs."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Notion de système d'information", "What an information system is"),
      "La bibliothèque d'un lycée de Bafoussam enregistre ses livres, ses lecteurs et ses prêts dans un cahier. Le proviseur veut informatiser cette gestion.",
      "The library of a Bafoussam high school records its books, readers and loans in a notebook. The principal wants to computerise this management.", [
      Q(1, 2, "1° Un système d'information est :", "1° An information system is:", [["un ensemble organisé de ressources qui collecte, stocke, traite et diffuse l'information", "an organised set of resources that collects, stores, processes and shares information"], ["un ordinateur", "a computer"], ["un logiciel de dessin", "a drawing program"], ["un réseau électrique", "an electrical network"]],
        "Il comprend des personnes, des données, des procédures et des moyens matériels et logiciels.", "It includes people, data, procedures, and hardware and software."),
      Q(1, 2, "2° Dans cette bibliothèque, « enregistrer la date de retour d'un livre » relève de la fonction :", "2° In this library, 'recording a book's return date' belongs to the function of:", [["mémorisation (stockage) de l'information", "storing information"], ["diffusion", "sharing"], ["impression", "printing"], ["sécurité électrique", "electrical safety"]],
        "On conserve une donnée pour l'utiliser plus tard.", "A piece of data is kept for later use."),
      E(2, "3° Décris deux avantages que l'informatisation apporterait à la bibliothèque.", "3° Describe two advantages that computerisation would bring to the library.", grid(1, 1, 1),
        ["Recherche rapide d'un livre ou d'un lecteur, et liste immédiate des prêts en retard.", "Moins d'erreurs et de pertes de données, avec des sauvegardes et des statistiques faciles à produire."],
        ["Quick search for a book or reader, and an instant list of overdue loans.", "Fewer errors and lost records, with backups and easy statistics."]),
    ]),
    B("INFO.ALGO", ...X(3, 8, "Algorithme séquentiel", "Sequential algorithm"),
      "On donne l'algorithme ci-dessous, qui convertit une température c en degrés Celsius.", "Consider the algorithm below, which converts a temperature c in degrees Celsius.", [
      N(1, 2, "1° On saisit c = 25. Quelle valeur est affichée ?", "1° The user enters c = 25. What value is displayed?", 77,
        "25 × 9 / 5 + 32 = 45 + 32 = 77.", "25 × 9 / 5 + 32 = 45 + 32 = 77."),
      N(2, 2, "2° On saisit c = −40. Quelle valeur est affichée ?", "2° The user enters c = −40. What value is displayed?", -40,
        "−40 × 9 / 5 + 32 = −72 + 32 = −40.", "−40 × 9 / 5 + 32 = −72 + 32 = −40."),
      N(1, 2, "3° On saisit c = 37. Quelle valeur est affichée ?", "3° The user enters c = 37. What value is displayed?", 98.6, "37 × 9 / 5 + 32 = 66,6 + 32 = 98,6.", "37 × 9 / 5 + 32 = 66.6 + 32 = 98.6."),
      Q(1, 2, "4° Pourquoi c et f sont-elles déclarées de type réel ?", "4° Why are c and f declared as real numbers?", [["parce que les températures peuvent avoir une partie décimale", "because temperatures can have a decimal part"], ["parce qu'elles sont négatives", "because they are negative"], ["parce qu'elles contiennent du texte", "because they contain text"], ["ce n'est pas nécessaire", "it is not necessary"]],
        "Par exemple, 37 °C donne 98,6 °F.", "For example, 37 °C gives 98.6 °F."),
    ], codeFig(["Algorithme Conversion", "Variables c, f : réels", "Début", "  Lire(c)", "  f ← c × 9 / 5 + 32", "  Écrire(f)", "Fin"], "Algorithme Conversion", "Algorithm Conversion")),
  )),
  seq("CL_2NDE", 2, 90, proba(
    B("FS.INFO.CODAGE", ...X(1, 5, "Numération", "Number systems"), "", "", [
      N(1, 1, "1° Convertis le nombre binaire 101101 en décimal.", "1° Convert the binary number 101101 to decimal.", 45,
        "32 + 8 + 4 + 1 = 45.", "32 + 8 + 4 + 1 = 45."),
      N(2, 2, "2° Convertis le nombre hexadécimal 2F en décimal (F = 15).", "2° Convert the hexadecimal number 2F to decimal (F = 15).", 47,
        "2 × 16 + 15 = 47.", "2 × 16 + 15 = 47."),
      Q(1, 2, "3° En informatique, 1 Ko vaut :", "3° In computing, 1 KiB (Ko) equals:", [["1 024 octets", "1,024 bytes"], ["1 000 bits", "1,000 bits"], ["8 octets", "8 bytes"], ["100 octets", "100 bytes"]],
        "1 Ko = 2¹⁰ = 1 024 octets (au sens binaire).", "1 KiB = 2¹⁰ = 1,024 bytes (binary sense)."),
    ]),
    B("FS.INFO.TABLEUR", ...X(2, 7, "Références relatives et absolues", "Relative and absolute references"),
      "Un commerçant de Garoua calcule la TVA de ses produits dans la feuille ci-dessous ; le taux est en B1.", "A shopkeeper in Garoua works out the VAT on his products in the sheet below; the rate is in B1.", [
      Q(1, 2, "1° La formule à écrire en C4, que l'on pourra recopier vers le bas, est :", "1° The formula to type in C4, which can then be copied down, is:", ["=B4*$B$1", "=B4*B1", "=$B$4*B1", "=B4+B1"],
        "B4 doit varier d'une ligne à l'autre, mais pas le taux B1 : on le fixe avec $.", "B4 must change from row to row, but not the rate B1: it is fixed with $."),
      Q(2, 2, "2° Si l'on recopie =B4*B1 de C4 vers C5, on obtient :", "2° If =B4*B1 is copied from C4 to C5, the result is:", [["=B5*B2, qui donne un résultat faux", "=B5*B2, which gives a wrong result"], ["=B5*B1, correct", "=B5*B1, correct"], ["=B4*B1", "=B4*B1"], ["une erreur de syntaxe", "a syntax error"]],
        "Les deux références sont relatives et descendent d'une ligne ; B2 est vide.", "Both references are relative and move down one row; B2 is empty."),
      N(1, 3, "3° Quelle valeur affiche C4 avec la bonne formule ?", "3° What value does C4 show with the correct formula?", 1925,
        "10 000 × 0,1925 = 1 925.", "10,000 × 0.1925 = 1,925."),
    ], sheetFig([90, 90, 80, 90], [["Taux TVA", "0,1925", "", ""], ["", "", "", ""], ["Produit", "Prix HT", "TVA", "Prix TTC"], ["Riz", "10000", "", ""], ["Huile", "2000", "", ""], ["Savon", "400", "", ""]],
      "Feuille de calcul de TVA ; les colonnes C (TVA) et D (Prix TTC) sont vides", "VAT spreadsheet; columns C (TVA, VAT) and D (Prix TTC, price incl. VAT) are empty", [3, 2])),
    B("INFO.ALGO", ...X(3, 8, "Structure conditionnelle", "Conditional structure"),
      "Une compagnie d'électricité applique un tarif fictif : 50 FCFA le kWh jusqu'à 110 kWh, puis 79 FCFA le kWh au-delà. On donne l'algorithme ci-dessous.",
      "An electricity company applies a notional rate: 50 FCFA per kWh up to 110 kWh, then 79 FCFA per kWh above that. Consider the algorithm below.", [
      N(1, 2, "1° On saisit k = 80. Quel montant est affiché, en FCFA ?", "1° The user enters k = 80. What amount is displayed, in FCFA?", 4000,
        "80 ≤ 110 : m = 80 × 50 = 4 000.", "80 ≤ 110: m = 80 × 50 = 4,000."),
      N(1, 2, "2° On saisit k = 110. Quel montant est affiché, en FCFA ?", "2° The user enters k = 110. What amount is displayed, in FCFA?", 5500,
        "110 ≤ 110 : m = 110 × 50 = 5 500.", "110 ≤ 110: m = 110 × 50 = 5,500."),
      N(2, 3, "3° On saisit k = 200. Quel montant est affiché, en FCFA ?", "3° The user enters k = 200. What amount is displayed, in FCFA?", 12610,
        "m = 110 × 50 + 90 × 79 = 5 500 + 7 110 = 12 610.", "m = 110 × 50 + 90 × 79 = 5,500 + 7,110 = 12,610."),
      V(1, 1, "4° Pour k = 111, la ligne 8 est exécutée.", "4° For k = 111, line 8 is executed.", true,
        "111 > 110 : la condition est fausse, on passe dans le Sinon (ligne 8).", "111 > 110: the condition is false, so the Sinon branch (line 8) runs."),
    ], codeFig(["Algorithme Facture", "Variables k, m : réels", "Début", "  Lire(k)", "  Si k ≤ 110 alors", "    m ← k × 50", "  Sinon", "    m ← 110 × 50 + (k − 110) × 79", "  FinSi", "  Écrire(m)", "Fin"], "Algorithme Facture", "Algorithm Facture")),
  )),
  seq("CL_2NDE", 3, 90, proba(
    B("FS.INFO.RESEAUX", ...X(1, 5, "Les réseaux", "Networks"), "", "", [
      Q(1, 1, "1° Dans une topologie en bus, les ordinateurs sont reliés :", "1° In a bus topology, computers are connected:", [["à un même câble principal", "to one main cable"], ["à un équipement central", "to a central device"], ["en cercle fermé", "in a closed circle"], ["sans câble", "without cables"]],
        "Tous les postes partagent un câble commun.", "All stations share one common cable."),
      Q(1, 1, "2° Le connecteur des câbles réseau à paires torsadées est :", "2° The connector of twisted-pair network cables is:", ["RJ45", "HDMI", "VGA", "USB-C"],
        "Le RJ45 équipe les câbles Ethernet.", "RJ45 is used on Ethernet cables."),
      V(1, 1, "3° Le Wi-Fi permet de relier des appareils à un réseau sans câble.", "3° Wi-Fi lets devices join a network without cables.", true,
        "Vrai : il utilise des ondes radio.", "True: it uses radio waves."),
      Q(2, 2, "4° Le réseau qui relie les agences d'une banque à Douala, Yaoundé et Garoua est un :", "4° The network linking a bank's branches in Douala, Yaoundé and Garoua is a:", [["réseau étendu (WAN)", "wide area network (WAN)"], ["réseau local (LAN)", "local area network (LAN)"], ["réseau personnel (PAN)", "personal area network (PAN)"], ["bus", "bus"]],
        "Il couvre plusieurs villes : c'est un WAN.", "It covers several cities: it is a WAN."),
    ]),
    B("FS.INFO.WEB", ...X(2, 7, "Le langage HTML", "The HTML language"),
      "Le club informatique publie la page dont le code HTML est donné ci-dessous.", "The computer club publishes the page whose HTML code is given below.", [
      Q(1, 2, "1° Le texte affiché dans l'onglet du navigateur est :", "1° The text shown in the browser tab is:", ["Club info", "Club informatique", "Réunion", "html"],
        "C'est le contenu de la balise <title>, ligne 4.", "It is the content of the <title> tag, line 4."),
      Q(1, 2, "2° La balise <h1> sert à :", "2° The <h1> tag is used for:", [["un titre de premier niveau", "a top-level heading"], ["un paragraphe", "a paragraph"], ["une image", "an image"], ["un lien", "a link"]],
        "h1 à h6 marquent des titres de niveaux décroissants.", "h1 to h6 mark headings of decreasing level."),
      V(1, 1, "3° Le mot « mercredi » s'affiche en gras.", "3° The word 'mercredi' is shown in bold.", true,
        "Il est placé entre <b> et </b>.", "It is placed between <b> and </b>."),
      Q(2, 2, "4° Le contenu visible de la page se trouve entre les balises :", "4° The visible content of the page is between the tags:", ["<body> et </body>", "<head> et </head>", "<title> et </title>", "<html> et <head>"],
        "L'en-tête (head) contient des informations sur la page ; le corps (body) son contenu affiché.", "The head holds information about the page; the body holds its displayed content."),
    ], codeFig(["<!DOCTYPE html>", "<html>", "  <head>", "    <title>Club info</title>", "  </head>", "  <body>", "    <h1>Club informatique</h1>", "    <p>Réunion le <b>mercredi</b> à 15 h.</p>", "  </body>", "</html>"],
      "Code HTML d'une page", "HTML code of a page")),
    B("INFO.ALGO", ...X(3, 8, "La boucle Pour", "The for loop"),
      "On donne l'algorithme ci-dessous, qui affiche une table de multiplication.", "Consider the algorithm below, which displays a multiplication table.", [
      N(1, 2, "1° Combien de lignes l'algorithme affiche-t-il ?", "1° How many lines does the algorithm display?", 10,
        "i va de 1 à 10 : 10 affichages.", "i runs from 1 to 10: 10 outputs."),
      N(1, 2, "2° On saisit n = 7. Quel est le dernier résultat affiché ?", "2° The user enters n = 7. What is the last result displayed?", 70,
        "Pour i = 10 : 7 × 10 = 70.", "For i = 10: 7 × 10 = 70."),
      N(2, 2, "3° On saisit n = 3. Quelle est la somme de tous les résultats affichés ?", "3° The user enters n = 3. What is the sum of all the results displayed?", 165,
        "3 × (1 + 2 + … + 10) = 3 × 55 = 165.", "3 × (1 + 2 + … + 10) = 3 × 55 = 165."),
      Q(1, 2, "4° Dans cette boucle, la variable i est :", "4° In this loop, the variable i is:", [["le compteur de la boucle", "the loop counter"], ["la valeur saisie", "the value entered"], ["le résultat", "the result"], ["une constante", "a constant"]],
        "La boucle Pour incrémente i automatiquement.", "The for loop increments i automatically."),
    ], codeFig(["Algorithme Table", "Variables n, i : entiers", "Début", "  Lire(n)", "  Pour i allant de 1 à 10 faire", '    Écrire(n, " x ", i, " = ", n × i)', "  FinPour", "Fin"], "Algorithme Table", "Algorithm Table")),
  )),
  seq("CL_2NDE", 4, 90, proba(
    B("FS.INFO.RESEAUX", ...X(1, 5, "Les services d'Internet", "Internet services"), "", "", [
      Q(1, 1, "1° Le service qui traduit un nom de domaine (www.exemple.cm) en adresse IP est :", "1° The service that translates a domain name (www.exemple.cm) into an IP address is:", ["DNS", "HTML", "USB", "PDF"],
        "Le DNS est l'annuaire d'Internet.", "DNS is the Internet's directory."),
      Q(1, 1, "2° Le protocole utilisé pour afficher les pages web est :", "2° The protocol used to display web pages is:", ["HTTP", "SMTP", "FTP", "IP"],
        "HTTP (ou HTTPS sécurisé) transporte les pages web.", "HTTP (or secure HTTPS) carries web pages."),
      V(1, 1, "3° Le protocole SMTP sert à envoyer des courriels.", "3° The SMTP protocol is used to send emails.", true,
        "Vrai : SMTP envoie, POP ou IMAP servent à relever.", "True: SMTP sends; POP or IMAP retrieve."),
      Q(2, 2, "4° Un fournisseur d'accès à Internet (FAI) est :", "4° An Internet service provider (ISP) is:", [["une entreprise qui permet de se connecter à Internet", "a company that lets you connect to the Internet"], ["un navigateur", "a browser"], ["un moteur de recherche", "a search engine"], ["un antivirus", "an antivirus"]],
        "Exemples : opérateurs de téléphonie mobile ou de fibre.", "Examples: mobile or fibre operators."),
    ]),
    B("FS.INFO.WEB", ...X(2, 7, "Tableaux et liens en HTML", "Tables and links in HTML"),
      "On donne le code HTML ci-dessous.", "Consider the HTML code below.", [
      N(1, 2, "1° Combien de lignes compte le tableau affiché ?", "1° How many rows does the displayed table have?", 3,
        "Chaque balise <tr> crée une ligne : il y en a 3.", "Each <tr> tag creates a row: there are 3."),
      Q(1, 2, "2° La balise <th> désigne :", "2° The <th> tag denotes:", [["une cellule d'en-tête", "a header cell"], ["un titre de page", "a page title"], ["une image", "an image"], ["un tableau", "a table"]],
        "th = table header, cellule d'en-tête (en gras par défaut).", "th = table header, a header cell (bold by default)."),
      Q(1, 1, "3° Un clic sur « Voir les notes » :", "3° Clicking 'Voir les notes':", [["ouvre la page notes.html", "opens the page notes.html"], ["imprime la page", "prints the page"], ["ferme le navigateur", "closes the browser"], ["envoie un courriel", "sends an email"]],
        "La balise <a href=…> crée un lien hypertexte.", "The <a href=…> tag creates a hyperlink."),
      N(2, 2, "4° Combien de cellules <td> contient ce tableau ?", "4° How many <td> cells does this table contain?", 4,
        "Deux cellules dans chacune des lignes 4 et 5.", "Two cells in each of lines 4 and 5."),
    ], codeFig(["<h2>Emploi du temps</h2>", '<table border="1">', "  <tr><th>Jour</th><th>Matière</th></tr>", "  <tr><td>Lundi</td><td>Maths</td></tr>", "  <tr><td>Mardi</td><td>Informatique</td></tr>", "</table>", '<a href="notes.html">Voir les notes</a>'],
      "Code HTML d'un tableau et d'un lien", "HTML code of a table and a link")),
    B("INFO.ALGO", ...X(3, 8, "La boucle TantQue", "The while loop"),
      "On donne l'algorithme ci-dessous ; « a mod b » est le reste de la division euclidienne de a par b.", "Consider the algorithm below; 'a mod b' is the remainder of the Euclidean division of a by b.", [
      N(1, 2, "1° On saisit a = 48 et b = 18. Quelle valeur est affichée ?", "1° The user enters a = 48 and b = 18. What value is displayed?", 6,
        "(48, 18) → (18, 12) → (12, 6) → (6, 0) : on affiche 6.", "(48, 18) → (18, 12) → (12, 6) → (6, 0): 6 is displayed."),
      N(2, 2, "2° Pour a = 48 et b = 18, combien de fois la boucle s'exécute-t-elle ?", "2° For a = 48 and b = 18, how many times does the loop run?", 3,
        "Trois passages, jusqu'à b = 0.", "Three passes, until b = 0."),
      N(1, 2, "3° On saisit a = 35 et b = 14. Quelle valeur est affichée ?", "3° The user enters a = 35 and b = 14. What value is displayed?", 7,
        "(35, 14) → (14, 7) → (7, 0) : 7.", "(35, 14) → (14, 7) → (7, 0): 7."),
      Q(1, 2, "4° Cet algorithme calcule :", "4° This algorithm computes:", [["le PGCD de a et b", "the GCD of a and b"], ["le PPCM de a et b", "the LCM of a and b"], ["le produit a × b", "the product a × b"], ["le quotient de a par b", "the quotient of a by b"]],
        "C'est l'algorithme d'Euclide.", "It is Euclid's algorithm."),
    ], codeFig(["Algorithme Euclide", "Variables a, b, r : entiers", "Début", "  Lire(a, b)", "  TantQue b ≠ 0 faire", "    r ← a mod b", "    a ← b", "    b ← r", "  FinTantQue", "  Écrire(a)", "Fin"], "Algorithme Euclide", "Algorithm Euclide")),
  )),
  seq("CL_2NDE", 5, 90, proba(
    B("FS.INFO.CITOYEN", ...X(1, 5, "Sécurité informatique", "Computer security"), "", "", [
      Q(1, 1, "1° Un pare-feu sert à :", "1° A firewall is used to:", [["filtrer les communications entre l'ordinateur et le réseau", "filter communications between the computer and the network"], ["refroidir le processeur", "cool the processor"], ["imprimer", "print"], ["accélérer le Wi-Fi", "speed up Wi-Fi"]],
        "Il bloque les connexions non autorisées.", "It blocks unauthorised connections."),
      Q(1, 1, "2° Un logiciel espion (spyware) :", "2° Spyware:", [["collecte des informations à l'insu de l'utilisateur", "collects information without the user knowing"], ["nettoie le disque", "cleans the disk"], ["met à jour le système", "updates the system"], ["protège la vie privée", "protects privacy"]],
        "C'est un programme malveillant.", "It is a malicious program."),
      V(1, 1, "3° Les mises à jour du système corrigent souvent des failles de sécurité.", "3° System updates often fix security holes.", true,
        "Vrai : il faut les installer régulièrement.", "True: they should be installed regularly."),
      Q(2, 2, "4° La double authentification consiste à :", "4° Two-factor authentication consists of:", [["demander, en plus du mot de passe, un code reçu sur un autre appareil", "asking, in addition to the password, for a code received on another device"], ["taper deux fois le même mot de passe", "typing the same password twice"], ["avoir deux comptes", "having two accounts"], ["utiliser deux navigateurs", "using two browsers"]],
        "Un voleur du mot de passe seul ne peut plus se connecter.", "A thief with only the password can no longer log in."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Introduction aux bases de données", "Introduction to databases"),
      "Le secrétariat du lycée enregistre les élèves dans la table ci-dessous.", "The school office records pupils in the table below.", [
      Q(1, 2, "1° Le champ qui identifie chaque élève de façon unique (clé primaire) est :", "1° The field that identifies each pupil uniquely (primary key) is:", ["Matricule", "Nom", "Classe", "Age"],
        "Deux élèves ne peuvent pas avoir le même matricule.", "Two pupils cannot have the same registration number."),
      N(1, 2, "2° Combien d'enregistrements (lignes) contient la table ?", "2° How many records (rows) does the table contain?", 4,
        "Quatre élèves sont enregistrés.", "Four pupils are recorded."),
      N(1, 1, "3° Combien de champs (colonnes) contient la table ?", "3° How many fields (columns) does the table contain?", 4,
        "Matricule, Nom, Classe, Age.", "Matricule, Nom, Classe, Age."),
      Q(2, 2, "4° Le champ Nom ne peut pas servir de clé primaire parce que :", "4° The Nom (name) field cannot be the primary key because:", [["deux élèves peuvent porter le même nom", "two pupils can have the same name"], ["il est trop court", "it is too short"], ["il contient des lettres", "it contains letters"], ["il est en deuxième colonne", "it is in the second column"]],
        "Exemple : M101 et M103 s'appellent tous deux Abena.", "Example: M101 and M103 are both called Abena."),
    ], dbFig([ELEVES_2NDE], "Table ELEVE", "Table ELEVE")),
    B("INFO.ALGO", ...X(3, 8, "Les tableaux", "Arrays"),
      "On donne l'algorithme ci-dessous, qui traite les cinq notes d'un élève.", "Consider the algorithm below, which processes a pupil's five marks.", [
      N(1, 2, "1° Quelle est la valeur de T[3] ?", "1° What is the value of T[3]?", 15,
        "Le troisième élément du tableau est 15.", "The third element of the array is 15."),
      N(1, 2, "2° Quelle valeur l'algorithme affiche-t-il ?", "2° What value does the algorithm display?", 10,
        "s = 12 + 8 + 15 + 10 + 5 = 50 ; 50 / 5 = 10.", "s = 12 + 8 + 15 + 10 + 5 = 50; 50 / 5 = 10."),
      N(2, 2, "3° On remplace la deuxième note par 18 à la ligne 4. Quelle valeur est alors affichée ?", "3° The second mark on line 4 is changed to 18. What value is then displayed?", 12,
        "s = 60 ; 60 / 5 = 12.", "s = 60; 60 / 5 = 12."),
      Q(1, 2, "4° L'algorithme affiche :", "4° The algorithm displays:", [["la moyenne des notes", "the average of the marks"], ["la meilleure note", "the best mark"], ["le nombre de notes", "the number of marks"], ["la dernière note", "the last mark"]],
        "La somme des notes est divisée par leur nombre.", "The sum of the marks is divided by their number."),
    ], codeFig(["Algorithme Notes", "Variables T : tableau[1..5] de réels ; i : entier ; s : réel", "Début", "  T ← [12, 8, 15, 10, 5]", "  s ← 0", "  Pour i allant de 1 à 5 faire", "    s ← s + T[i]", "  FinPour", "  Écrire(s / 5)", "Fin"], "Algorithme Notes", "Algorithm Notes")),
  )),
  seq("CL_2NDE", 6, 90, proba(
    B("FS.INFO.CODAGE", ...X(1, 5, "Révision : codage et matériel", "Review: coding and hardware"), "", "", [
      N(1, 1, "1° Convertis le nombre binaire 110 en décimal.", "1° Convert the binary number 110 to decimal.", 6,
        "4 + 2 = 6.", "4 + 2 = 6."),
      N(2, 2, "2° Convertis le nombre hexadécimal A3 en décimal (A = 10).", "2° Convert the hexadecimal number A3 to decimal (A = 10).", 163,
        "10 × 16 + 3 = 163.", "10 × 16 + 3 = 163."),
      Q(1, 2, "3° Le composant qui exécute les instructions des programmes est :", "3° The component that executes program instructions is:", [["le processeur", "the processor"], ["le disque dur", "the hard disk"], ["l'écran", "the screen"], ["l'alimentation", "the power supply"]],
        "Le processeur (CPU) exécute les instructions.", "The processor (CPU) executes instructions."),
    ]),
    B("FS.INFO.TABLEUR", ...X(2, 7, "Fonctions conditionnelles du tableur", "Spreadsheet conditional functions"),
      "Le professeur principal utilise la feuille ci-dessous pour le conseil de classe.", "The class teacher uses the sheet below for the class council.", [
      N(1, 2, "1° Quelle valeur affiche =NB.SI(B2:B6;\">=10\") ?", "1° What value does =NB.SI(B2:B6;\">=10\") (COUNTIF) show?", 3,
        "12,5 ; 10 et 14 sont supérieurs ou égaux à 10.", "12.5, 10 and 14 are greater than or equal to 10."),
      Q(1, 2, "2° La formule à écrire en C2 est :", "2° The formula to type in C2 is:", ['=SI(B2>=10;"Admis";"Refusé")', '=SI(B2<10;"Admis";"Refusé")', '=NB.SI(B2;"Admis")', '=SI(B2>=10;Admis;Refusé)'],
        "SI(test ; valeur si vrai ; valeur si faux), le texte entre guillemets.", "SI (IF)(test; value if true; value if false), with text in quotation marks."),
      N(2, 3, "3° Quelle valeur affiche =MOYENNE(B2:B6) ?", "3° What value does =MOYENNE(B2:B6) (AVERAGE) show?", 10.7,
        "(12,5 + 8 + 10 + 14 + 9) / 5 = 53,5 / 5 = 10,7.", "(12.5 + 8 + 10 + 14 + 9) / 5 = 53.5 / 5 = 10.7."),
    ], sheetFig([100, 90, 100], [["Élève", "Moyenne", "Décision"], ["Atangana", "12,5", ""], ["Bilong", "8", ""], ["Dikongué", "10", ""], ["Essomba", "14", ""], ["Fadimatou", "9", ""]],
      "Feuille du conseil de classe ; la colonne C (Décision) est vide", "Class council sheet; column C (Décision, decision) is empty", [1, 2])),
    B("INFO.ALGO", ...X(3, 8, "Recherche du maximum", "Finding the maximum"),
      "On donne l'algorithme ci-dessous.", "Consider the algorithm below.", [
      N(1, 2, "1° Quelle valeur l'algorithme affiche-t-il ?", "1° What value does the algorithm display?", 12,
        "La plus grande valeur du tableau est 12.", "The largest value in the array is 12."),
      N(2, 2, "2° Combien de fois la ligne 8 est-elle exécutée ?", "2° How many times is line 8 executed?", 1,
        "Seulement pour i = 3 (12 > 7) ; pour i = 5, 12 > 12 est faux.", "Only for i = 3 (12 > 7); for i = 5, 12 > 12 is false."),
      N(2, 2, "3° On remplace « > » par « < » à la ligne 7. Quelle valeur est affichée ?", "3° '>' is replaced by '<' on line 7. What value is displayed?", 3,
        "L'algorithme cherche alors le minimum : 3.", "The algorithm then looks for the minimum: 3."),
      Q(1, 2, "4° Pourquoi la boucle commence-t-elle à i = 2 ?", "4° Why does the loop start at i = 2?", [["parce que m contient déjà T[1]", "because m already holds T[1]"], ["parce que T[1] est faux", "because T[1] is wrong"], ["pour aller plus vite sans raison", "to go faster for no reason"], ["parce que les tableaux commencent à 2", "because arrays start at 2"]],
        "La ligne 5 place T[1] dans m ; il reste à comparer T[2] à T[6].", "Line 5 puts T[1] in m; T[2] to T[6] remain to be compared."),
    ], codeFig(["Algorithme Maximum", "Variables T : tableau[1..6] d'entiers ; i, m : entiers", "Début", "  T ← [7, 3, 12, 9, 12, 4]", "  m ← T[1]", "  Pour i allant de 2 à 6 faire", "    Si T[i] > m alors", "      m ← T[i]", "    FinSi", "  FinPour", "  Écrire(m)", "Fin"], "Algorithme Maximum", "Algorithm Maximum")),
  )),
];

// ─── 1ère : architecture, réseaux IP, HTML/CSS, modèle relationnel et SQL ; fonctions, tableaux, tris (1 h 30) ──
const ELEVE_1ERE = { name: "ELEVE", head: ["Matricule", "Nom", "Classe", "Moyenne"], widths: [90, 100, 90, 90], rows: [["E01", "Abena", "1ère C", "13.5"], ["E02", "Bello", "1ère D", "9"], ["E03", "Chi", "1ère C", "11"], ["E04", "Djoum", "1ère D", "15"], ["E05", "Etoundi", "1ère C", "8.5"]] };
const FIG_ELEVE_1ERE = dbFig([ELEVE_1ERE], "Table ELEVE", "Table ELEVE");

const INFO_1ERE: PaperSeed[] = [
  seq("CL_1ERE", 1, 90, proba(
    B("FS.INFO.ARCHI", ...X(1, 5, "Architecture de l'ordinateur", "Computer architecture"), "", "", [
      Q(1, 1, "1° Dans le processeur, l'unité qui effectue les calculs est :", "1° In the processor, the unit that performs calculations is:", [["l'unité arithmétique et logique (UAL)", "the arithmetic and logic unit (ALU)"], ["l'unité de commande", "the control unit"], ["le bus", "the bus"], ["la mémoire de masse", "mass storage"]],
        "L'UAL calcule ; l'unité de commande coordonne.", "The ALU calculates; the control unit coordinates."),
      Q(1, 1, "2° Les données circulent entre le processeur et la mémoire par :", "2° Data travels between the processor and memory through:", [["les bus", "the buses"], ["le Wi-Fi", "Wi-Fi"], ["l'alimentation", "the power supply"], ["le ventilateur", "the fan"]],
        "Bus de données, d'adresses et de commande.", "Data, address and control buses."),
      V(1, 1, "3° Les registres sont de petites mémoires très rapides situées dans le processeur.", "3° Registers are small, very fast memories inside the processor.", true,
        "Vrai : ils contiennent les données en cours de traitement.", "True: they hold the data being processed."),
      Q(2, 2, "4° Un processeur cadencé à 3 GHz effectue :", "4° A processor clocked at 3 GHz performs:", [["3 milliards de cycles d'horloge par seconde", "3 billion clock cycles per second"], ["3 000 calculs par jour", "3,000 calculations a day"], ["3 millions de cycles par heure", "3 million cycles an hour"], ["3 opérations au total", "3 operations in all"]],
        "1 GHz = 10⁹ Hz : 3 × 10⁹ cycles par seconde.", "1 GHz = 10⁹ Hz: 3 × 10⁹ cycles per second."),
    ]),
    B("FS.INFO.TABLEUR", ...X(2, 7, "Fonctions du tableur", "Spreadsheet functions"),
      "Une coopérative de Mbouda suit ses ventes dans la feuille ci-dessous.", "A cooperative in Mbouda tracks its sales in the sheet below.", [
      N(1, 2, "1° Quelle valeur affiche =SOMME(B2:B5) ?", "1° What value does =SOMME(B2:B5) (SUM) show?", 800000,
        "150 000 + 220 000 + 180 000 + 250 000 = 800 000.", "150,000 + 220,000 + 180,000 + 250,000 = 800,000."),
      N(1, 2, "2° Quelle valeur affiche =MAX(B2:B5) ?", "2° What value does =MAX(B2:B5) show?", 250000,
        "La plus grande vente est celle d'avril.", "The largest sale is April's."),
      Q(2, 3, "3° En C3, on écrit =SI(B3>200000;\"Bon\";\"Faible\"). Qu'affiche C3 ?", "3° In C3, =SI(B3>200000;\"Bon\";\"Faible\") is typed. What does C3 show?", ["Bon", "Faible", "220000", "VRAI"],
        "B3 = 220 000 > 200 000 : la condition est vraie.", "B3 = 220,000 > 200,000: the condition is true."),
    ], sheetFig([90, 110, 90], [["Mois", "Ventes (FCFA)", "Appréciation"], ["Janvier", "150000", ""], ["Février", "220000", ""], ["Mars", "180000", ""], ["Avril", "250000", ""]],
      "Feuille des ventes mensuelles ; la colonne C (Appréciation) est vide", "Monthly sales sheet; column C (Appréciation, rating) is empty")),
    B("FS.INFO.PROG", ...X(3, 8, "Fonctions", "Functions"),
      "On donne l'algorithme ci-dessous, formé d'une fonction et d'un programme principal.", "Consider the algorithm below, made of a function and a main program.", [
      N(1, 2, "1° Que renvoie Carre(6) ?", "1° What does Carre(6) return?", 36,
        "6 × 6 = 36.", "6 × 6 = 36."),
      N(2, 3, "2° Quelle valeur le programme principal affiche-t-il ?", "2° What value does the main program display?", 14,
        "s = 1 + 4 + 9 = 14.", "s = 1 + 4 + 9 = 14."),
      Q(1, 1, "3° Dans la ligne 1, x est :", "3° On line 1, x is:", [["le paramètre de la fonction", "the function's parameter"], ["une variable globale", "a global variable"], ["le résultat", "the result"], ["une constante", "a constant"]],
        "x reçoit la valeur passée lors de l'appel.", "x receives the value passed in the call."),
      Q(1, 2, "4° Un avantage d'écrire une fonction est :", "4° One advantage of writing a function is:", [["réutiliser le même calcul sans le réécrire", "reusing the same calculation without rewriting it"], ["rendre le programme plus long", "making the program longer"], ["supprimer les variables", "removing variables"], ["éviter les boucles", "avoiding loops"]],
        "La fonction est écrite une fois et appelée autant de fois que nécessaire.", "The function is written once and called as often as needed."),
    ], codeFig(["Fonction Carre(x : entier) : entier", "Début", "  Retourner x × x", "FinFonction", "Algorithme Principal", "Variables a, s : entiers", "Début", "  s ← 0", "  Pour a allant de 1 à 3 faire", "    s ← s + Carre(a)", "  FinPour", "  Écrire(s)", "Fin"],
      "Fonction Carre et algorithme principal", "Function Carre and main algorithm")),
  )),
  seq("CL_1ERE", 2, 90, proba(
    B("FS.INFO.CODAGE", ...X(1, 5, "Numération", "Number systems"), "", "", [
      N(2, 2, "1° Effectue l'addition binaire 1011 + 0110 (résultat en binaire).", "1° Work out the binary addition 1011 + 0110 (answer in binary).", 10001,
        "11 + 6 = 17, qui s'écrit 10001.", "11 + 6 = 17, written 10001."),
      N(1, 1, "2° Convertis le nombre hexadécimal 1F en décimal.", "2° Convert the hexadecimal number 1F to decimal.", 31,
        "16 + 15 = 31.", "16 + 15 = 31."),
      N(1, 2, "3° Combien d'octets occupe un nombre codé sur 32 bits ?", "3° How many bytes does a number coded on 32 bits take up?", 4,
        "32 / 8 = 4 octets.", "32 / 8 = 4 bytes."),
    ]),
    B("FS.INFO.WEB", ...X(2, 7, "HTML et CSS", "HTML and CSS"),
      "Le journal du lycée utilise le code ci-dessous.", "The school newspaper uses the code below.", [
      Q(1, 2, "1° Les règles CSS (lignes 1 à 4) servent à :", "1° The CSS rules (lines 1 to 4) are used to:", [["définir la mise en forme (couleurs, alignement)", "set the formatting (colours, alignment)"], ["structurer le contenu", "structure the content"], ["envoyer des données", "send data"], ["calculer", "calculate"]],
        "HTML structure, CSS met en forme.", "HTML structures, CSS formats."),
      Q(1, 2, "2° Le titre « Journal du lycée » s'affiche :", "2° The heading 'Journal du lycée' is shown:", [["en vert et centré", "in green and centred"], ["en rouge et en gras", "in red and bold"], ["en noir à gauche", "in black on the left"], ["en vert à droite", "in green on the right"]],
        "La règle h1 donne color: green et text-align: center.", "The h1 rule gives color: green and text-align: center."),
      V(1, 1, "3° Seul le premier paragraphe s'affiche en rouge.", "3° Only the first paragraph is shown in red.", true,
        "Seul ce paragraphe porte class=\"alerte\".", "Only that paragraph has class=\"alerte\"."),
      Q(2, 2, "4° Pour afficher un autre paragraphe en rouge et en gras, on écrit :", "4° To show another paragraph in red and bold, write:", ['<p class="alerte">…</p>', '<p id="red">…</p>', "<alerte>…</alerte>", '<p style="alerte">…</p>'],
        "On applique la classe .alerte avec l'attribut class.", "The .alerte class is applied with the class attribute."),
    ], codeFig(["<style>", "  h1 { color: green; text-align: center; }", "  .alerte { color: red; font-weight: bold; }", "</style>", "<h1>Journal du lycée</h1>", '<p class="alerte">Examens le 12 mai</p>', "<p>Bonne préparation à tous.</p>"],
      "Code HTML et CSS", "HTML and CSS code")),
    B("INFO.ALGO", ...X(3, 8, "Recherche séquentielle", "Linear search"),
      "On donne l'algorithme ci-dessous, qui cherche une valeur x dans un tableau.", "Consider the algorithm below, which looks for a value x in an array.", [
      N(1, 2, "1° On saisit x = 8. Quelle valeur est affichée ?", "1° The user enters x = 8. What value is displayed?", 4,
        "8 est à la position 4.", "8 is at position 4."),
      N(2, 2, "2° On saisit x = 27. Quelle valeur est affichée ?", "2° The user enters x = 27. What value is displayed?", 3,
        "La boucle s'arrête à la première occurrence, en position 3.", "The loop stops at the first occurrence, at position 3."),
      N(1, 2, "3° On saisit x = 10. Quelle valeur est affichée ?", "3° The user enters x = 10. What value is displayed?", 0,
        "10 n'est pas dans le tableau : p reste à 0.", "10 is not in the array: p stays 0."),
      N(2, 2, "4° Pour x = 10, combien de fois le corps de la boucle est-il exécuté ?", "4° For x = 10, how many times is the loop body executed?", 6,
        "Toutes les cases sont examinées : 6 passages.", "Every cell is examined: 6 passes."),
    ], codeFig(["Algorithme Recherche", "Variables T : tableau[1..6] d'entiers ; x, i, p : entiers", "Début", "  T ← [14, 3, 27, 8, 27, 5]", "  Lire(x)", "  p ← 0", "  i ← 1", "  TantQue i ≤ 6 et p = 0 faire", "    Si T[i] = x alors", "      p ← i", "    FinSi", "    i ← i + 1", "  FinTantQue", "  Écrire(p)", "Fin"],
      "Algorithme Recherche", "Algorithm Recherche")),
  )),
  seq("CL_1ERE", 3, 90, proba(
    B("FS.INFO.RESEAUX", ...X(1, 5, "Adressage IP", "IP addressing"), "", "", [
      N(1, 1, "1° Sur combien de bits une adresse IPv4 est-elle codée ?", "1° On how many bits is an IPv4 address coded?", 32,
        "Quatre octets de 8 bits.", "Four bytes of 8 bits."),
      Q(1, 2, "2° Un ordinateur a l'adresse 192.168.1.37 avec le masque 255.255.255.0. L'adresse de son réseau est :", "2° A computer has address 192.168.1.37 with mask 255.255.255.0. Its network address is:", ["192.168.1.0", "192.168.0.0", "192.168.1.255", "255.255.255.0"],
        "Le masque garde les trois premiers octets et met le dernier à 0.", "The mask keeps the first three bytes and sets the last to 0."),
      N(2, 2, "3° Combien d'adresses de machines sont utilisables dans ce réseau ?", "3° How many host addresses are usable in this network?", 254,
        "2⁸ − 2 = 254 (on retire l'adresse du réseau et celle de diffusion).", "2⁸ − 2 = 254 (the network and broadcast addresses are removed)."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Le modèle relationnel", "The relational model"),
      "La base de données du lycée contient les deux tables ci-dessous.", "The school database contains the two tables below.", [
      Q(1, 2, "1° La clé primaire de la table ELEVE est :", "1° The primary key of the ELEVE table is:", ["Matricule", "Nom", "CodeClasse", "Libelle"],
        "Elle est soulignée et identifie chaque élève.", "It is underlined and identifies each pupil."),
      Q(1, 2, "2° Dans la table ELEVE, le champ CodeClasse est :", "2° In the ELEVE table, the CodeClasse field is:", [["une clé étrangère qui renvoie à la table CLASSE", "a foreign key referring to the CLASSE table"], ["une clé primaire", "a primary key"], ["un champ calculé", "a calculated field"], ["inutile", "useless"]],
        "Il fait le lien avec la clé primaire de CLASSE.", "It links to the primary key of CLASSE."),
      V(1, 1, "3° Deux élèves peuvent avoir le même CodeClasse.", "3° Two pupils can have the same CodeClasse.", true,
        "Vrai : une classe contient plusieurs élèves (E1 et E3 sont en C1).", "True: a class holds several pupils (E1 and E3 are in C1)."),
      Q(2, 2, "4° On veut ajouter un élève avec CodeClasse = C9. Le système refuse parce que :", "4° We try to add a pupil with CodeClasse = C9. The system refuses because:", [["la classe C9 n'existe pas dans CLASSE (intégrité référentielle)", "class C9 does not exist in CLASSE (referential integrity)"], ["le nom est trop long", "the name is too long"], ["la table est pleine", "the table is full"], ["les élèves ne peuvent pas changer de classe", "pupils cannot change class"]],
        "Une clé étrangère doit correspondre à une clé primaire existante.", "A foreign key must match an existing primary key."),
    ], dbFig([
      { name: "CLASSE", head: ["CodeClasse", "Libelle", "Effectif"], widths: [100, 100, 80], rows: [["C1", "1ère C", "42"], ["C2", "1ère D", "55"]] },
      { name: "ELEVE", head: ["Matricule", "Nom", "CodeClasse"], widths: [100, 100, 100], rows: [["E1", "Ngo", "C1"], ["E2", "Fouda", "C2"], ["E3", "Kamga", "C1"]] },
    ], "Tables CLASSE et ELEVE", "Tables CLASSE and ELEVE")),
    B("INFO.ALGO", ...X(3, 8, "Tri par sélection", "Selection sort"),
      "On donne l'algorithme de tri ci-dessous.", "Consider the sorting algorithm below.", [
      Q(2, 2, "1° Quel est le contenu de T après le premier passage (i = 1) ?", "1° What does T contain after the first pass (i = 1)?", ["[1, 4, 7, 9, 6]", "[1, 9, 4, 7, 6]", "[4, 9, 7, 1, 6]", "[1, 4, 6, 7, 9]"],
        "Le minimum 1 (position 4) est échangé avec T[1] = 9.", "The minimum 1 (position 4) is swapped with T[1] = 9."),
      N(1, 2, "2° Quelle est la valeur de T[5] à la fin ?", "2° What is the value of T[5] at the end?", 9,
        "Le tableau trié est [1, 4, 6, 7, 9].", "The sorted array is [1, 4, 6, 7, 9]."),
      N(2, 2, "3° Combien de comparaisons (ligne 8) l'algorithme effectue-t-il ?", "3° How many comparisons (line 8) does the algorithm make?", 10,
        "4 + 3 + 2 + 1 = 10.", "4 + 3 + 2 + 1 = 10."),
      Q(1, 2, "4° Cet algorithme range le tableau dans l'ordre :", "4° This algorithm sorts the array in order that is:", [["croissant", "ascending"], ["décroissant", "descending"], ["alphabétique", "alphabetical"], ["aléatoire", "random"]],
        "On place à chaque fois le plus petit élément restant en tête.", "Each time the smallest remaining element is placed first."),
    ], codeFig(["Algorithme TriSelection", "Variables T : tableau[1..5] d'entiers ; i, j, m, x : entiers", "Début", "  T ← [9, 4, 7, 1, 6]", "  Pour i allant de 1 à 4 faire", "    m ← i", "    Pour j allant de i + 1 à 5 faire", "      Si T[j] < T[m] alors", "        m ← j", "      FinSi", "    FinPour", "    x ← T[i] ; T[i] ← T[m] ; T[m] ← x", "  FinPour", "Fin"],
      "Algorithme TriSelection", "Algorithm TriSelection")),
  )),
  seq("CL_1ERE", 4, 90, proba(
    B("FS.INFO.ARCHI", ...X(1, 5, "Le système d'exploitation", "The operating system"), "", "", [
      Q(1, 1, "1° Un processus est :", "1° A process is:", [["un programme en cours d'exécution", "a program being executed"], ["un fichier texte", "a text file"], ["un périphérique", "a device"], ["un câble", "a cable"]],
        "Le système d'exploitation crée un processus pour chaque programme lancé.", "The OS creates a process for each program launched."),
      Q(1, 1, "2° Un système multitâche peut :", "2° A multitasking system can:", [["faire fonctionner plusieurs programmes en même temps", "run several programs at the same time"], ["fonctionner sans processeur", "run without a processor"], ["remplacer l'antivirus", "replace the antivirus"], ["imprimer sans imprimante", "print without a printer"]],
        "Il partage le temps du processeur entre les processus.", "It shares processor time between processes."),
      V(1, 1, "3° Dans un chemin d'accès, chaque dossier est séparé du suivant par un séparateur (\\ sous Windows, / sous Linux).", "3° In a file path, each folder is separated from the next by a separator (\\ on Windows, / on Linux).", true,
        "Vrai.", "True."),
      Q(2, 2, "4° Le fichier C:\\Cours\\Info\\tp1.txt se trouve directement dans le dossier :", "4° The file C:\\Cours\\Info\\tp1.txt is directly inside the folder:", ["Info", "Cours", "C:", "tp1"],
        "Le dernier dossier avant le nom du fichier est Info.", "The last folder before the file name is Info."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Requêtes SQL de sélection", "SQL select queries"),
      "On considère la table ELEVE ci-dessous.", "Consider the ELEVE table below.", [
      Q(1, 2, "1° La requête SELECT Nom FROM ELEVE WHERE Moyenne >= 10 renvoie :", "1° The query SELECT Nom FROM ELEVE WHERE Moyenne >= 10 returns:", ["Abena, Chi, Djoum", "Bello, Etoundi", "Abena, Djoum", "tous les élèves"],
        "13,5 ; 11 et 15 sont au moins égaux à 10.", "13.5, 11 and 15 are at least 10."),
      N(1, 2, "2° Combien de lignes renvoie SELECT * FROM ELEVE WHERE Classe = '1ère C' ?", "2° How many rows does SELECT * FROM ELEVE WHERE Classe = '1ère C' return?", 3,
        "E01, E03 et E05.", "E01, E03 and E05."),
      Q(2, 3, "3° La requête qui donne les noms des élèves de 1ère D est :", "3° The query that gives the names of the 1ère D pupils is:", ["SELECT Nom FROM ELEVE WHERE Classe = '1ère D'", "SELECT * FROM 1ère D", "SELECT Classe FROM ELEVE WHERE Nom = '1ère D'", "SELECT Nom WHERE ELEVE = '1ère D'"],
        "SELECT colonnes FROM table WHERE condition.", "SELECT columns FROM table WHERE condition."),
    ], FIG_ELEVE_1ERE),
    B("FS.INFO.PROG", ...X(3, 8, "Chaînes de caractères", "Character strings"),
      "On donne l'algorithme ci-dessous ; m[i] désigne le i-ème caractère de m.", "Consider the algorithm below; m[i] is the i-th character of m.", [
      N(1, 2, "1° Que vaut Longueur(\"bamenda\") ?", "1° What is Longueur(\"bamenda\") (length)?", 7,
        "b-a-m-e-n-d-a : 7 caractères.", "b-a-m-e-n-d-a: 7 characters."),
      N(1, 2, "2° On saisit « limbe ». Quelle valeur est affichée ?", "2° The user enters 'limbe'. What value is displayed?", 2,
        "Les voyelles sont i et e.", "The vowels are i and e."),
      N(2, 2, "3° On saisit « informatique ». Quelle valeur est affichée ?", "3° The user enters 'informatique'. What value is displayed?", 6,
        "i, o, a, i, u, e : 6 voyelles.", "i, o, a, i, u, e: 6 vowels."),
      Q(1, 2, "4° Cet algorithme compte :", "4° This algorithm counts:", [["les voyelles du mot saisi", "the vowels of the word entered"], ["les consonnes", "the consonants"], ["les mots", "the words"], ["les lettres a", "the letters a"]],
        "c augmente quand le caractère est une voyelle.", "c increases when the character is a vowel."),
    ], codeFig(["Algorithme Voyelles", "Variables m : chaîne ; i, c : entiers", "Début", "  Lire(m)", "  c ← 0", "  Pour i allant de 1 à Longueur(m) faire", '    Si m[i] ∈ {"a", "e", "i", "o", "u"} alors', "      c ← c + 1", "    FinSi", "  FinPour", "  Écrire(c)", "Fin"],
      "Algorithme Voyelles", "Algorithm Voyelles")),
  )),
  seq("CL_1ERE", 5, 90, proba(
    B("FS.INFO.CITOYEN", ...X(1, 5, "Sécurité et chiffrement", "Security and encryption"), "", "", [
      Q(2, 2, "1° Avec le chiffrement de César de décalage 3 (A → D), le mot CHAT devient :", "1° With a Caesar cipher of shift 3 (A → D), the word CHAT becomes:", ["FKDW", "DIBU", "ZEXQ", "CHAT"],
        "C → F, H → K, A → D, T → W.", "C → F, H → K, A → D, T → W."),
      Q(1, 1, "2° Le chiffrement de César est un chiffrement :", "2° The Caesar cipher is a cipher that is:", [["symétrique (même clé pour chiffrer et déchiffrer)", "symmetric (same key to encrypt and decrypt)"], ["asymétrique", "asymmetric"], ["impossible à casser", "unbreakable"], ["sans clé", "keyless"]],
        "La clé est le décalage, partagé par les deux correspondants.", "The key is the shift, shared by both parties."),
      V(1, 1, "3° Le chiffrement de César est facile à casser en essayant les 25 décalages possibles.", "3° The Caesar cipher is easy to break by trying the 25 possible shifts.", true,
        "Vrai : c'est une attaque par force brute.", "True: it is a brute-force attack."),
      Q(1, 1, "4° Le chiffrement sert surtout à garantir :", "4° Encryption mainly ensures:", [["la confidentialité des données", "data confidentiality"], ["la vitesse du réseau", "network speed"], ["la taille des fichiers", "file size"], ["la couleur de l'écran", "screen colour"]],
        "Seul le destinataire qui a la clé peut lire le message.", "Only the recipient holding the key can read the message."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Tri et calculs en SQL", "Sorting and calculations in SQL"),
      "On considère de nouveau la table ELEVE ci-dessous.", "Consider again the ELEVE table below.", [
      N(1, 2, "1° Que renvoie SELECT COUNT(*) FROM ELEVE WHERE Moyenne < 10 ?", "1° What does SELECT COUNT(*) FROM ELEVE WHERE Moyenne < 10 return?", 2,
        "Bello (9) et Etoundi (8,5).", "Bello (9) and Etoundi (8.5)."),
      Q(1, 2, "2° Quel nom apparaît en premier avec SELECT Nom FROM ELEVE ORDER BY Moyenne DESC ?", "2° Which name appears first with SELECT Nom FROM ELEVE ORDER BY Moyenne DESC?", ["Djoum", "Abena", "Etoundi", "Chi"],
        "DESC trie du plus grand au plus petit : 15 en tête.", "DESC sorts from largest to smallest: 15 first."),
      N(2, 3, "3° Que renvoie SELECT AVG(Moyenne) FROM ELEVE WHERE Classe = '1ère D' ?", "3° What does SELECT AVG(Moyenne) FROM ELEVE WHERE Classe = '1ère D' return?", 12,
        "(9 + 15) / 2 = 12.", "(9 + 15) / 2 = 12."),
    ], FIG_ELEVE_1ERE),
    B("INFO.ALGO", ...X(3, 8, "Boucles imbriquées", "Nested loops"),
      "On donne l'algorithme ci-dessous ; AllerÀLaLigne() passe à la ligne suivante de l'écran.", "Consider the algorithm below; AllerÀLaLigne() moves to the next line of the screen.", [
      N(1, 2, "1° Combien d'étoiles s'affichent sur la troisième ligne ?", "1° How many stars are shown on the third line?", 3,
        "Pour i = 3, j va de 1 à 3.", "For i = 3, j runs from 1 to 3."),
      N(1, 2, "2° Combien d'étoiles s'affichent en tout ?", "2° How many stars are shown in all?", 10,
        "1 + 2 + 3 + 4 = 10.", "1 + 2 + 3 + 4 = 10."),
      N(2, 2, "3° On remplace 4 par 6 à la ligne 4. Combien d'étoiles s'affichent en tout ?", "3° Line 4 is changed from 4 to 6. How many stars are shown in all?", 21,
        "1 + 2 + … + 6 = 21.", "1 + 2 + … + 6 = 21."),
      Q(1, 2, "4° La figure dessinée à l'écran a la forme :", "4° The figure drawn on screen is shaped like:", [["d'un triangle", "a triangle"], ["d'un carré", "a square"], ["d'une ligne", "a line"], ["d'un cercle", "a circle"]],
        "Chaque ligne a une étoile de plus que la précédente.", "Each line has one more star than the one before."),
    ], codeFig(["Algorithme Motif", "Variables i, j : entiers", "Début", "  Pour i allant de 1 à 4 faire", "    Pour j allant de 1 à i faire", '      Écrire("*")', "    FinPour", "    AllerÀLaLigne()", "  FinPour", "Fin"], "Algorithme Motif", "Algorithm Motif")),
  )),
  seq("CL_1ERE", 6, 90, proba(
    B("FS.INFO.CODAGE", ...X(1, 5, "Logique booléenne", "Boolean logic"), "", "", [
      Q(1, 1, "1° La porte ET (AND) donne 1 seulement quand :", "1° The AND gate outputs 1 only when:", [["toutes ses entrées valent 1", "all its inputs are 1"], ["une entrée vaut 1", "one input is 1"], ["toutes ses entrées valent 0", "all its inputs are 0"], ["jamais", "never"]],
        "Table de vérité de ET.", "AND truth table."),
      N(2, 2, "2° Que vaut S = NON(A ET B) pour A = 1 et B = 1 ?", "2° What is S = NOT(A AND B) for A = 1 and B = 1?", 0,
        "A ET B = 1, donc NON(1) = 0.", "A AND B = 1, so NOT(1) = 0."),
      N(1, 2, "3° Que vaut S = A OU B pour A = 0 et B = 1 ?", "3° What is S = A OR B for A = 0 and B = 1?", 1,
        "Il suffit qu'une entrée vaille 1.", "One input equal to 1 is enough."),
    ]),
    B("FS.INFO.WEB", ...X(2, 7, "Les formulaires HTML", "HTML forms"),
      "Le site du lycée propose le formulaire d'inscription au club donné ci-dessous.", "The school website offers the club sign-up form given below.", [
      Q(1, 2, "1° Les données saisies sont envoyées au fichier :", "1° The data entered is sent to the file:", ["inscription.php", "index.html", "club.css", "nom"],
        "C'est la valeur de l'attribut action.", "It is the value of the action attribute."),
      Q(1, 2, "2° La ligne 2 affiche :", "2° Line 2 displays:", [["une zone de texte pour taper son nom", "a text box to type one's name"], ["une liste déroulante", "a drop-down list"], ["un bouton", "a button"], ["une image", "an image"]],
        "input type=\"text\" crée une zone de saisie.", "input type=\"text\" creates a text box."),
      V(1, 1, "3° La balise <select> crée une liste déroulante de choix.", "3° The <select> tag creates a drop-down list of choices.", true,
        "Vrai : chaque <option> est un choix.", "True: each <option> is a choice."),
      Q(2, 2, "4° L'élément qui déclenche l'envoi du formulaire est :", "4° The element that submits the form is:", ['<input type="submit">', "<select>", "<option>", "<form>"],
        "Le bouton de type submit envoie les données.", "The submit-type button sends the data."),
    ], codeFig(['<form action="inscription.php" method="post">', '  Nom : <input type="text" name="nom">', '  Classe : <select name="classe">', "    <option>1ère C</option>", "    <option>1ère D</option>", "  </select>", '  <input type="submit" value="Envoyer">', "</form>"],
      "Code HTML d'un formulaire", "HTML code of a form")),
    B("INFO.ALGO", ...X(3, 8, "Recherche dichotomique", "Binary search"),
      "On donne l'algorithme ci-dessous ; « div » est la division entière.", "Consider the algorithm below; 'div' is whole-number division.", [
      N(1, 2, "1° On saisit x = 23. Quelle valeur est affichée ?", "1° The user enters x = 23. What value is displayed?", 6,
        "m = 4 (T[4] = 12 < 23, g = 5), puis m = 6 et T[6] = 23 : p = 6.", "m = 4 (T[4] = 12 < 23, g = 5), then m = 6 and T[6] = 23: p = 6."),
      N(2, 2, "2° Pour x = 23, combien de fois la boucle s'exécute-t-elle ?", "2° For x = 23, how many times does the loop run?", 2,
        "Deux passages (m = 4 puis m = 6).", "Two passes (m = 4 then m = 6)."),
      N(2, 2, "3° On saisit x = 5. Quelle valeur est affichée ?", "3° The user enters x = 5. What value is displayed?", 2,
        "m = 4 (12 > 5, d = 3), puis m = 2 et T[2] = 5 : p = 2.", "m = 4 (12 > 5, d = 3), then m = 2 and T[2] = 5: p = 2."),
      Q(1, 2, "4° Cette méthode ne fonctionne que si le tableau est :", "4° This method only works if the array is:", [["trié", "sorted"], ["de taille paire", "of even size"], ["sans doublon", "free of duplicates"], ["rempli de nombres positifs", "filled with positive numbers"]],
        "On élimine une moitié en comparant au milieu : il faut un tableau trié.", "Half is discarded by comparing with the middle: the array must be sorted."),
    ], codeFig(["Algorithme Dichotomie", "Variables T : tableau[1..8] d'entiers ; x, g, d, m, p : entiers", "Début", "  T ← [2, 5, 8, 12, 16, 23, 38, 56]", "  Lire(x)", "  g ← 1 ; d ← 8 ; p ← 0", "  TantQue g ≤ d et p = 0 faire", "    m ← (g + d) div 2", "    Si T[m] = x alors", "      p ← m", "    SinonSi T[m] < x alors", "      g ← m + 1", "    Sinon", "      d ← m − 1", "    FinSi", "  FinTantQue", "  Écrire(p)", "Fin"],
      "Algorithme Dichotomie", "Algorithm Dichotomie")),
  )),
];

// ─── Tle : logique, systèmes, réseaux, sécurité ; MCD, MLD et SQL ; récursivité, tris, langage C (BAC en 1 h 30) ──
const FIG_CIRCUIT = fig(boxes(460, 220, [
  { id: "a", x: 40, y: 40, label: "A" }, { id: "b", x: 40, y: 100, label: "B" }, { id: "c", x: 40, y: 190, label: "C" },
  { id: "non", x: 140, y: 150, label: "NON" }, { id: "et1", x: 200, y: 70, label: "ET" }, { id: "et2", x: 255, y: 178, label: "ET" },
  { id: "ou", x: 350, y: 120, label: "OU", hi: true }, { id: "s", x: 425, y: 120, label: "S" },
], [["a", "et1"], ["b", "et1"], ["a", "non"], ["non", "et2"], ["c", "et2"], ["et1", "ou"], ["et2", "ou"], ["ou", "s"]]),
  "Circuit logique à trois entrées A, B, C : A et B entrent dans une première porte ET ; A passe par une porte NON dont la sortie entre, avec C, dans une seconde porte ET ; les sorties des deux portes ET entrent dans une porte OU dont la sortie est S.",
  "Logic circuit with three inputs A, B, C: A and B feed a first AND gate; A goes through a NOT gate whose output feeds, with C, a second AND gate; the outputs of the two AND gates feed an OR gate whose output is S.");

const VENTE = { name: "VENTE", head: ["Id", "Vendeur", "Produit", "Montant"], widths: [50, 100, 100, 90], rows: [["1", "Awa", "Riz", "5000"], ["2", "Ben", "Huile", "3000"], ["3", "Awa", "Savon", "1000"], ["4", "Carine", "Riz", "5000"], ["5", "Ben", "Riz", "4000"], ["6", "Awa", "Huile", "2000"]] };
const PRODUIT = { name: "PRODUIT", head: ["Code", "Libelle", "Prix", "Stock"], widths: [70, 110, 80, 80], rows: [["P1", "Cahier", "300", "120"], ["P2", "Stylo", "100", "300"], ["P3", "Règle", "250", "0"], ["P4", "Gomme", "150", "80"]] };

const INFO_TLE: PaperSeed[] = [
  seq("CL_TLE", 1, 90, bac(
    B("FS.INFO.CODAGE", ...X(1, 7, "Logique combinatoire", "Combinational logic"),
      "On étudie le circuit ci-dessous, dont la sortie vaut S = (A ET B) OU (NON A ET C).", "We study the circuit below, whose output is S = (A AND B) OR (NOT A AND C).", [
      N(1, 2, "1° Que vaut S pour A = 1, B = 0 et C = 1 ?", "1° What is S for A = 1, B = 0 and C = 1?", 0,
        "A ET B = 0 ; NON A = 0 donc NON A ET C = 0 ; S = 0 OU 0 = 0.", "A AND B = 0; NOT A = 0 so NOT A AND C = 0; S = 0 OR 0 = 0."),
      N(1, 2, "2° Que vaut S pour A = 0, B = 0 et C = 1 ?", "2° What is S for A = 0, B = 0 and C = 1?", 1,
        "NON A = 1 et C = 1 : la seconde porte ET donne 1, donc S = 1.", "NOT A = 1 and C = 1: the second AND gate gives 1, so S = 1."),
      N(2, 3, "3° Sur les 8 lignes de la table de vérité, combien donnent S = 1 ?", "3° Of the 8 rows of the truth table, how many give S = 1?", 4,
        "Si A = 1, S = B (2 lignes avec B = 1) ; si A = 0, S = C (2 lignes avec C = 1) : 4 lignes.", "If A = 1, S = B (2 rows with B = 1); if A = 0, S = C (2 rows with C = 1): 4 rows."),
    ], FIG_CIRCUIT),
    B("FS.INFO.BDD", ...X(2, 7, "Modèle conceptuel des données", "Conceptual data model"),
      "Une boutique de Douala veut une base de données : un client passe des commandes ; chaque commande est passée par un seul client et concerne un ou plusieurs produits, en une certaine quantité.",
      "A Douala shop wants a database: a customer places orders; each order is placed by one customer and covers one or more products, in a given quantity.", [
      Q(1, 2, "1° Les entités de ce modèle sont :", "1° The entities of this model are:", [["CLIENT, COMMANDE et PRODUIT", "CUSTOMER, ORDER and PRODUCT"], ["quantité et prix", "quantity and price"], ["passer et concerner", "place and cover"], ["la boutique seulement", "the shop only"]],
        "Les entités sont les objets du domaine ; « passer » et « concerner » sont des associations.", "Entities are the domain's objects; 'place' and 'cover' are associations."),
      Q(2, 2, "2° Côté COMMANDE, les cardinalités de l'association PASSER (CLIENT – COMMANDE) sont :", "2° On the ORDER side, the cardinalities of the PLACE association (CUSTOMER – ORDER) are:", ["(1,1)", "(0,n)", "(1,n)", "(0,1)"],
        "Une commande est passée par un et un seul client.", "An order is placed by exactly one customer."),
      Q(2, 3, "3° L'attribut « quantité » doit être placé :", "3° The 'quantity' attribute should be placed:", [["sur l'association CONCERNER entre COMMANDE et PRODUIT", "on the COVER association between ORDER and PRODUCT"], ["dans CLIENT", "in CUSTOMER"], ["dans PRODUIT", "in PRODUCT"], ["nulle part", "nowhere"]],
        "La quantité dépend à la fois de la commande et du produit : c'est une association porteuse.", "Quantity depends on both the order and the product: the association carries it."),
    ]),
    B("INFO.ALGO", ...X(3, 6, "Récursivité", "Recursion"),
      "On donne la fonction récursive ci-dessous.", "Consider the recursive function below.", [
      N(1, 2, "1° Que renvoie F(4) ?", "1° What does F(4) return?", 24,
        "F(4) = 4 × 3 × 2 × 1 × F(0) = 24.", "F(4) = 4 × 3 × 2 × 1 × F(0) = 24."),
      N(2, 2, "2° Combien d'appels de F (appel initial compris) le calcul de F(4) provoque-t-il ?", "2° How many calls to F (including the first) does computing F(4) make?", 5,
        "F(4), F(3), F(2), F(1), F(0) : 5 appels.", "F(4), F(3), F(2), F(1), F(0): 5 calls."),
      Q(1, 2, "3° Le rôle des lignes 3 et 4 est :", "3° The role of lines 3 and 4 is:", [["d'arrêter la récursivité (cas de base)", "to stop the recursion (base case)"], ["de lancer une boucle", "to start a loop"], ["d'afficher le résultat", "to display the result"], ["de déclarer n", "to declare n"]],
        "Sans cas de base, les appels ne s'arrêteraient jamais.", "Without a base case, the calls would never stop."),
    ], codeFig(["Fonction F(n : entier) : entier", "Début", "  Si n = 0 alors", "    Retourner 1", "  Sinon", "    Retourner n × F(n − 1)", "  FinSi", "FinFonction"], "Fonction récursive F", "Recursive function F")),
  )),
  seq("CL_TLE", 2, 90, bac(
    B("FS.INFO.ARCHI", ...X(1, 7, "Systèmes d'exploitation", "Operating systems"), "", "", [
      Q(1, 2, "1° L'ordonnanceur du système d'exploitation :", "1° The operating system's scheduler:", [["décide quel processus utilise le processeur et pendant combien de temps", "decides which process uses the processor and for how long"], ["imprime les documents", "prints documents"], ["chiffre les fichiers", "encrypts files"], ["refroidit le processeur", "cools the processor"]],
        "Il partage le temps processeur entre les processus.", "It shares processor time between processes."),
      Q(2, 2, "2° La mémoire virtuelle consiste à :", "2° Virtual memory consists of:", [["utiliser une partie du disque comme complément de la RAM", "using part of the disk to supplement RAM"], ["ajouter des barrettes de RAM", "adding RAM sticks"], ["stocker sur Internet", "storing on the Internet"], ["vider la mémoire", "clearing memory"]],
        "Les pages peu utilisées sont déplacées sur le disque.", "Rarely used pages are moved to disk."),
      V(1, 1, "3° La mémoire cache est plus rapide que la mémoire vive.", "3° Cache memory is faster than RAM.", true,
        "Vrai : elle est plus petite mais plus proche du processeur.", "True: it is smaller but closer to the processor."),
      Q(1, 2, "4° Un pilote (driver) est :", "4° A driver is:", [["un logiciel qui permet au système de commander un périphérique", "software that lets the system control a device"], ["un virus", "a virus"], ["un câble", "a cable"], ["un utilisateur", "a user"]],
        "Chaque périphérique a son pilote.", "Each device has its driver."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Du MCD au modèle logique", "From conceptual to logical model"),
      "Dans un MCD, un ÉLÈVE appartient à une seule CLASSE (1,1) et une CLASSE contient plusieurs élèves (1,n) ; par ailleurs, un ÉLÈVE suit plusieurs MATIÈRES et une MATIÈRE est suivie par plusieurs élèves.",
      "In a conceptual model, a PUPIL belongs to one CLASS (1,1) and a CLASS contains several pupils (1,n); also, a PUPIL takes several SUBJECTS and a SUBJECT is taken by several pupils.", [
      Q(2, 2, "1° Lors du passage au modèle logique, l'association ÉLÈVE – CLASSE donne :", "1° When moving to the logical model, the PUPIL – CLASS association gives:", [["une clé étrangère CodeClasse dans la table ELEVE", "a foreign key CodeClasse in the ELEVE table"], ["une nouvelle table APPARTENIR", "a new table APPARTENIR"], ["une clé étrangère Matricule dans CLASSE", "a foreign key Matricule in CLASSE"], ["rien", "nothing"]],
        "Pour une association (1,1)–(1,n), la clé du côté n migre vers la table du côté (1,1).", "For a (1,1)–(1,n) association, the key of the n side moves into the (1,1) side's table."),
      Q(2, 2, "2° L'association ÉLÈVE – MATIÈRE (plusieurs à plusieurs) donne :", "2° The PUPIL – SUBJECT (many-to-many) association gives:", [["une nouvelle table dont la clé réunit Matricule et CodeMatiere", "a new table whose key combines Matricule and CodeMatiere"], ["une clé étrangère dans ELEVE", "a foreign key in ELEVE"], ["une clé étrangère dans MATIERE", "a foreign key in MATIERE"], ["une fusion des deux tables", "a merger of the two tables"]],
        "Une association n–n devient une table de liaison.", "A many-to-many association becomes a link table."),
      Q(2, 3, "3° Combien de tables le modèle relationnel obtenu comporte-t-il ?", "3° How many tables does the resulting relational model have?", ["4", "3", "2", "5"],
        "ELEVE, CLASSE, MATIERE et la table de liaison SUIVRE.", "ELEVE, CLASSE, MATIERE and the link table SUIVRE."),
    ]),
    B("INFO.ALGO", ...X(3, 6, "Tri à bulles", "Bubble sort"),
      "On applique au tableau T = [5, 1, 4, 2] (n = 4) le tri à bulles ci-dessous.", "The bubble sort below is applied to the array T = [5, 1, 4, 2] (n = 4).", [
      Q(2, 2, "1° Quel est le contenu de T après le premier passage (i = 1) ?", "1° What does T contain after the first pass (i = 1)?", ["[1, 4, 2, 5]", "[1, 5, 4, 2]", "[1, 2, 4, 5]", "[5, 4, 2, 1]"],
        "5 est poussé jusqu'au bout : [1, 5, 4, 2] → [1, 4, 5, 2] → [1, 4, 2, 5].", "5 is pushed to the end: [1, 5, 4, 2] → [1, 4, 5, 2] → [1, 4, 2, 5]."),
      N(2, 2, "2° Combien d'échanges le tri effectue-t-il en tout ?", "2° How many swaps does the sort make in all?", 4,
        "3 au premier passage, 1 au deuxième (4 et 2), 0 au troisième.", "3 in the first pass, 1 in the second (4 and 2), 0 in the third."),
      N(1, 2, "3° Combien de comparaisons (ligne 3) effectue-t-il ?", "3° How many comparisons (line 3) does it make?", 6,
        "3 + 2 + 1 = 6.", "3 + 2 + 1 = 6."),
    ], codeFig(["Pour i allant de 1 à n − 1 faire", "  Pour j allant de 1 à n − i faire", "    Si T[j] > T[j + 1] alors", "      Échanger(T[j], T[j + 1])", "    FinSi", "  FinPour", "FinPour"], "Tri à bulles", "Bubble sort")),
  )),
  seq("CL_TLE", 3, 90, bac(
    B("FS.INFO.RESEAUX", ...X(1, 7, "Adressage et modèle OSI", "Addressing and the OSI model"),
      "Un poste du laboratoire a l'adresse 192.168.10.75/26 (masque 255.255.255.192).", "A lab computer has address 192.168.10.75/26 (mask 255.255.255.192).", [
      Q(2, 2, "1° L'adresse du réseau de ce poste est :", "1° The network address of this computer is:", ["192.168.10.64", "192.168.10.0", "192.168.10.75", "192.168.10.128"],
        "Les blocs de /26 font 64 adresses : 75 est dans le bloc 64 – 127.", "/26 blocks hold 64 addresses: 75 lies in the 64 – 127 block."),
      N(2, 2, "2° Combien de machines peut-on adresser dans ce sous-réseau ?", "2° How many hosts can be addressed in this subnet?", 62,
        "2⁶ − 2 = 62.", "2⁶ − 2 = 62."),
      Q(1, 2, "3° L'adresse de diffusion (broadcast) de ce sous-réseau est :", "3° The broadcast address of this subnet is:", ["192.168.10.127", "192.168.10.255", "192.168.10.64", "192.168.10.126"],
        "C'est la dernière adresse du bloc 64 – 127.", "It is the last address of the 64 – 127 block."),
      Q(1, 1, "4° Dans le modèle OSI, le protocole IP appartient à la couche :", "4° In the OSI model, the IP protocol belongs to the layer:", [["réseau (3)", "network (3)"], ["physique (1)", "physical (1)"], ["transport (4)", "transport (4)"], ["application (7)", "application (7)"]],
        "IP assure l'adressage et le routage : couche 3.", "IP handles addressing and routing: layer 3."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Les jointures", "Joins"),
      "On considère les tables ci-dessous.", "Consider the tables below.", [
      Q(1, 2, "1° SELECT Nom FROM ELEVE, CLASSE WHERE ELEVE.CodeCl = CLASSE.CodeCl AND Salle = 'S12' renvoie :", "1° SELECT Nom FROM ELEVE, CLASSE WHERE ELEVE.CodeCl = CLASSE.CodeCl AND Salle = 'S12' returns:", ["Ngo, Kamga", "Fouda", "Sali", "Ngo"],
        "La salle S12 est celle de C1 ; Ngo et Kamga sont en C1.", "Room S12 belongs to C1; Ngo and Kamga are in C1."),
      N(2, 2, "2° Combien de lignes renvoie SELECT * FROM ELEVE, CLASSE, sans condition ?", "2° How many rows does SELECT * FROM ELEVE, CLASSE return, with no condition?", 12,
        "Produit cartésien : 4 × 3 = 12 lignes.", "Cartesian product: 4 × 3 = 12 rows."),
      Q(2, 3, "3° La requête qui donne chaque nom d'élève avec le libellé de sa classe est :", "3° The query that gives each pupil's name with their class label is:", ["SELECT Nom, Libelle FROM ELEVE JOIN CLASSE ON ELEVE.CodeCl = CLASSE.CodeCl", "SELECT Nom, Libelle FROM ELEVE", "SELECT * FROM CLASSE WHERE Nom = Libelle", "SELECT Nom FROM CLASSE JOIN Libelle"],
        "La jointure relie la clé étrangère de ELEVE à la clé primaire de CLASSE.", "The join links ELEVE's foreign key to CLASSE's primary key."),
    ], dbFig([
      { name: "ELEVE", head: ["Mat", "Nom", "CodeCl"], widths: [70, 100, 80], rows: [["E1", "Ngo", "C1"], ["E2", "Fouda", "C2"], ["E3", "Kamga", "C1"], ["E4", "Sali", "C3"]] },
      { name: "CLASSE", head: ["CodeCl", "Libelle", "Salle"], widths: [80, 100, 70], rows: [["C1", "Tle C", "S12"], ["C2", "Tle D", "S14"], ["C3", "Tle A4", "S02"]] },
    ], "Tables ELEVE et CLASSE", "Tables ELEVE and CLASSE")),
    B("INFO.ALGO", ...X(3, 6, "Complexité de la recherche", "Search complexity"),
      "On cherche un nombre dans un tableau trié de 1 024 éléments. La recherche dichotomique effectue au plus ⌊log₂ n⌋ + 1 passages dans sa boucle.",
      "We look for a number in a sorted array of 1,024 elements. Binary search makes at most ⌊log₂ n⌋ + 1 passes through its loop.", [
      N(1, 2, "1° Combien de comparaisons fait, au pire, la recherche séquentielle ?", "1° How many comparisons does linear search make in the worst case?", 1024,
        "Au pire, on examine toutes les cases.", "In the worst case, every cell is examined."),
      N(2, 2, "2° Combien de passages fait, au pire, la recherche dichotomique ?", "2° How many passes does binary search make in the worst case?", 11,
        "log₂ 1 024 = 10, donc 10 + 1 = 11.", "log₂ 1,024 = 10, so 10 + 1 = 11."),
      Q(2, 2, "3° La complexité de la recherche dichotomique est :", "3° The complexity of binary search is:", ["O(log n)", "O(n)", "O(n²)", "O(1)"],
        "On divise la zone de recherche par deux à chaque passage.", "The search zone is halved at each pass."),
    ]),
  )),
  seq("CL_TLE", 4, 90, bac(
    B("FS.INFO.CITOYEN", ...X(1, 7, "Cryptographie", "Cryptography"), "", "", [
      Q(1, 2, "1° Dans un chiffrement asymétrique, on chiffre un message pour Paul avec :", "1° In asymmetric encryption, a message for Paul is encrypted with:", [["la clé publique de Paul", "Paul's public key"], ["la clé privée de Paul", "Paul's private key"], ["sa propre clé privée", "one's own private key"], ["aucune clé", "no key"]],
        "Seule la clé privée de Paul pourra le déchiffrer.", "Only Paul's private key can decrypt it."),
      Q(2, 2, "2° Une signature numérique garantit :", "2° A digital signature guarantees:", [["l'identité de l'expéditeur et l'intégrité du message", "the sender's identity and the message's integrity"], ["la rapidité de l'envoi", "fast delivery"], ["la gratuité", "that it is free"], ["la compression", "compression"]],
        "Elle est produite avec la clé privée de l'expéditeur.", "It is produced with the sender's private key."),
      V(1, 1, "3° Une fonction de hachage permet de retrouver le message d'origine à partir de son empreinte.", "3° A hash function lets you recover the original message from its digest.", false,
        "Faux : le hachage est à sens unique.", "False: hashing is one-way."),
      Q(1, 2, "4° Le certificat d'un site HTTPS sert à :", "4° An HTTPS site's certificate is used to:", [["prouver l'identité du site et fournir sa clé publique", "prove the site's identity and supply its public key"], ["accélérer le site", "speed up the site"], ["bloquer la publicité", "block advertising"], ["stocker les mots de passe", "store passwords"]],
        "Il est signé par une autorité de certification.", "It is signed by a certificate authority."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Regroupements en SQL", "Grouping in SQL"),
      "Un magasin de Ngaoundéré enregistre ses ventes dans la table ci-dessous.", "A shop in Ngaoundéré records its sales in the table below.", [
      N(1, 2, "1° Que renvoie SELECT SUM(Montant) FROM VENTE WHERE Vendeur = 'Awa' ?", "1° What does SELECT SUM(Montant) FROM VENTE WHERE Vendeur = 'Awa' return?", 8000,
        "5 000 + 1 000 + 2 000 = 8 000.", "5,000 + 1,000 + 2,000 = 8,000."),
      N(1, 2, "2° Combien de lignes renvoie SELECT Vendeur, SUM(Montant) FROM VENTE GROUP BY Vendeur ?", "2° How many rows does SELECT Vendeur, SUM(Montant) FROM VENTE GROUP BY Vendeur return?", 3,
        "Un groupe par vendeur : Awa, Ben, Carine.", "One group per seller: Awa, Ben, Carine."),
      Q(2, 3, "3° Avec … GROUP BY Vendeur ORDER BY SUM(Montant) DESC, le premier vendeur affiché est :", "3° With … GROUP BY Vendeur ORDER BY SUM(Montant) DESC, the first seller shown is:", ["Awa", "Ben", "Carine", "Riz"],
        "Awa 8 000, Ben 7 000, Carine 5 000.", "Awa 8,000, Ben 7,000, Carine 5,000."),
    ], dbFig([VENTE], "Table VENTE", "Table VENTE")),
    B("FS.INFO.PROG", ...X(3, 6, "Enregistrements", "Records"),
      "On donne l'algorithme ci-dessous ; les notes des quatre élèves sont 12, 7,5, 10 et 16.", "Consider the algorithm below; the four pupils' marks are 12, 7.5, 10 and 16.", [
      N(1, 2, "1° Quelle valeur l'algorithme affiche-t-il ?", "1° What value does the algorithm display?", 3,
        "12, 10 et 16 sont au moins égales à 10.", "12, 10 and 16 are at least 10."),
      Q(1, 2, "2° Pour désigner le nom du deuxième élève, on écrit :", "2° To refer to the second pupil's name, write:", ["C[2].nom", "C.nom[2]", "nom.C[2]", "C[nom].2"],
        "On indexe le tableau, puis on accède au champ avec le point.", "Index the array, then reach the field with a dot."),
      N(2, 2, "3° Quelle est la moyenne des quatre notes ?", "3° What is the average of the four marks?", 11.375,
        "(12 + 7,5 + 10 + 16) / 4 = 45,5 / 4 = 11,375.", "(12 + 7.5 + 10 + 16) / 4 = 45.5 / 4 = 11.375."),
    ], codeFig(["Type Eleve = Enregistrement", "  nom : chaîne", "  note : réel", "FinEnregistrement", "Variables C : tableau[1..4] de Eleve ; i, s : entiers", "Début", "  s ← 0", "  Pour i allant de 1 à 4 faire", "    Si C[i].note ≥ 10 alors", "      s ← s + 1", "    FinSi", "  FinPour", "  Écrire(s)", "Fin"],
      "Algorithme sur des enregistrements", "Algorithm on records")),
  )),
  seq("CL_TLE", 5, 90, bac(
    B("FS.INFO.CODAGE", ...X(1, 7, "Entiers signés", "Signed integers"),
      "Les entiers sont codés sur 8 bits en complément à deux.", "Integers are coded on 8 bits in two's complement.", [
      N(2, 2, "1° Écris le codage de −5 (8 chiffres binaires).", "1° Write the code for −5 (8 binary digits).", 11111011,
        "5 = 00000101 ; on inverse (11111010) et on ajoute 1 : 11111011.", "5 = 00000101; invert (11111010) and add 1: 11111011."),
      N(2, 2, "2° Quel entier représente le code 11110000 ?", "2° What integer does the code 11110000 represent?", -16,
        "Bit de signe 1 : on inverse (00001111) et on ajoute 1 (00010000 = 16), d'où −16.", "Sign bit 1: invert (00001111) and add 1 (00010000 = 16), hence −16."),
      N(1, 2, "3° Quel est le plus petit entier représentable ?", "3° What is the smallest representable integer?", -128,
        "De −2⁷ = −128 à 2⁷ − 1 = 127.", "From −2⁷ = −128 to 2⁷ − 1 = 127."),
      V(1, 1, "4° 127 + 1 calculé sur 8 bits donne −128 (dépassement).", "4° 127 + 1 computed on 8 bits gives −128 (overflow).", true,
        "01111111 + 1 = 10000000, qui code −128.", "01111111 + 1 = 10000000, which codes −128."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Mise à jour des données", "Updating data"),
      "La librairie du lycée gère son stock dans la table ci-dessous.", "The school bookshop manages its stock in the table below.", [
      Q(1, 2, "1° Pour ajouter un crayon à 75 FCFA, avec un stock de 200, on écrit :", "1° To add a pencil at 75 FCFA, with a stock of 200, write:", ["INSERT INTO PRODUIT VALUES ('P5', 'Crayon', 75, 200)", "ADD PRODUIT ('P5', 'Crayon', 75, 200)", "UPDATE PRODUIT SET 'Crayon'", "SELECT 'Crayon' INTO PRODUIT"],
        "INSERT INTO table VALUES (…).", "INSERT INTO table VALUES (…)."),
      N(2, 2, "2° Après UPDATE PRODUIT SET Prix = Prix + 50 WHERE Prix < 200, quel est le prix de la gomme ?", "2° After UPDATE PRODUIT SET Prix = Prix + 50 WHERE Prix < 200, what is the price of the eraser (Gomme)?", 200,
        "150 < 200 : 150 + 50 = 200.", "150 < 200: 150 + 50 = 200."),
      N(1, 2, "3° Combien de lignes reste-t-il après DELETE FROM PRODUIT WHERE Stock = 0 ?", "3° How many rows remain after DELETE FROM PRODUIT WHERE Stock = 0?", 3,
        "Seule la règle (stock 0) est supprimée.", "Only the ruler (stock 0) is deleted."),
      Q(2, 1, "4° Que fait DELETE FROM PRODUIT, sans clause WHERE ?", "4° What does DELETE FROM PRODUIT, with no WHERE clause, do?", [["elle supprime toutes les lignes de la table", "it deletes every row of the table"], ["elle ne fait rien", "it does nothing"], ["elle supprime la première ligne", "it deletes the first row"], ["elle supprime la colonne Stock", "it deletes the Stock column"]],
        "Sans condition, toutes les lignes sont concernées : prudence.", "With no condition, every row is affected: be careful."),
    ], dbFig([PRODUIT], "Table PRODUIT", "Table PRODUIT")),
    B("FS.INFO.PROG", ...X(3, 6, "Programme en langage C", "Program in C"),
      "On donne le programme C ci-dessous ; % donne le reste de la division entière.", "Consider the C program below; % gives the remainder of whole-number division.", [
      N(1, 2, "1° Quelle valeur le programme affiche-t-il ?", "1° What value does the program display?", 18,
        "Multiples de 3 jusqu'à 10 : 3 + 6 + 9 = 18.", "Multiples of 3 up to 10: 3 + 6 + 9 = 18."),
      Q(1, 2, "2° La condition i % 3 == 0 est vraie quand :", "2° The condition i % 3 == 0 is true when:", [["i est un multiple de 3", "i is a multiple of 3"], ["i vaut 3", "i equals 3"], ["i est impair", "i is odd"], ["i est inférieur à 3", "i is less than 3"]],
        "Le reste de la division par 3 est nul.", "The remainder when divided by 3 is zero."),
      N(2, 2, "3° On remplace 10 par 20 à la ligne 4. Quelle valeur est affichée ?", "3° Line 4 is changed from 10 to 20. What value is displayed?", 63,
        "3 + 6 + 9 + 12 + 15 + 18 = 63.", "3 + 6 + 9 + 12 + 15 + 18 = 63."),
    ], codeFig(["#include <stdio.h>", "int main(void) {", "    int i, s = 0;", "    for (i = 1; i <= 10; i++) {", "        if (i % 3 == 0) s += i;", "    }", '    printf("%d\\n", s);', "    return 0;", "}"], "Programme en langage C", "C program")),
  )),
  seq("CL_TLE", 6, 90, bac(
    B("FS.INFO.ARCHI", ...X(1, 7, "Révision : systèmes et réseaux", "Review: systems and networks"), "", "", [
      Q(1, 2, "1° Le protocole qui attribue automatiquement une adresse IP aux postes d'un réseau est :", "1° The protocol that automatically assigns an IP address to a network's computers is:", ["DHCP", "DNS", "HTTP", "FTP"],
        "Le serveur DHCP distribue les adresses.", "The DHCP server hands out addresses."),
      Q(1, 2, "2° Le protocole TCP assure :", "2° The TCP protocol ensures:", [["un transport fiable, avec accusés de réception", "reliable transport, with acknowledgements"], ["l'affichage des pages", "page display"], ["le chiffrement des disques", "disk encryption"], ["la résolution des noms", "name resolution"]],
        "TCP est un protocole de la couche transport.", "TCP is a transport-layer protocol."),
      V(1, 1, "3° Un système d'exploitation libre peut être étudié et modifié par ses utilisateurs.", "3° A free (libre) operating system can be studied and changed by its users.", true,
        "Vrai : c'est le principe du logiciel libre (ex. Linux).", "True: that is the principle of free software (e.g. Linux)."),
      Q(2, 2, "4° Une sauvegarde incrémentale copie :", "4° An incremental backup copies:", [["seulement les fichiers modifiés depuis la dernière sauvegarde", "only the files changed since the last backup"], ["tous les fichiers à chaque fois", "every file every time"], ["seulement le système", "only the system"], ["rien", "nothing"]],
        "Elle est rapide mais nécessite la chaîne des sauvegardes précédentes.", "It is fast but needs the chain of earlier backups."),
    ]),
    B("FS.INFO.BDD", ...X(2, 7, "Normalisation", "Normalisation"),
      "Une agence de voyages de Bamenda enregistre ses réservations dans une seule table RESERVATION(NumRes, DateRes, CodeClient, NomClient, VilleClient). Un même client a souvent plusieurs réservations.",
      "A Bamenda travel agency records its bookings in a single table RESERVATION(NumRes, DateRes, CodeClient, NomClient, VilleClient). The same customer often has several bookings.", [
      Q(1, 2, "1° Le défaut principal de cette table est :", "1° The main flaw of this table is:", [["la redondance : le nom et la ville d'un client sont répétés à chaque réservation", "redundancy: a customer's name and town are repeated in every booking"], ["l'absence de clé primaire", "the lack of a primary key"], ["le trop petit nombre de colonnes", "too few columns"], ["l'usage des dates", "the use of dates"]],
        "NomClient et VilleClient dépendent de CodeClient, pas de NumRes.", "NomClient and VilleClient depend on CodeClient, not on NumRes."),
      Q(2, 2, "2° Une bonne décomposition est :", "2° A good decomposition is:", ["CLIENT(CodeClient, NomClient, VilleClient) et RESERVATION(NumRes, DateRes, #CodeClient)", "CLIENT(NomClient) et RESERVATION(NumRes, VilleClient)", "une table par colonne", "RESERVATION(NumRes) seule"],
        "On isole le client et on garde sa clé comme clé étrangère dans RESERVATION.", "The customer is isolated and its key kept as a foreign key in RESERVATION."),
      E(2, "3° Explique deux problèmes concrets que la redondance peut provoquer si l'on garde la table d'origine.", "3° Explain two concrete problems that redundancy can cause if the original table is kept.", grid(1, 1, 1),
        ["Anomalie de mise à jour : si un client déménage, il faut modifier toutes ses lignes, et un oubli crée des incohérences.", "Anomalies d'insertion et de suppression : on ne peut pas enregistrer un client sans réservation, et supprimer sa dernière réservation efface le client."],
        ["Update anomaly: if a customer moves, all their rows must be changed, and missing one creates inconsistencies.", "Insertion and deletion anomalies: a customer cannot be recorded without a booking, and deleting their last booking erases the customer."]),
    ]),
    B("FS.INFO.PROG", ...X(3, 6, "Fonction et tableau en C", "Function and array in C"),
      "On donne le programme C ci-dessous.", "Consider the C program below.", [
      N(1, 2, "1° Quelle valeur le programme affiche-t-il ?", "1° What value does the program display?", 60,
        "12 + 9 + 15 + 10 + 14 = 60.", "12 + 9 + 15 + 10 + 14 = 60."),
      N(1, 2, "2° Que vaut notes[2] ?", "2° What is notes[2]?", 15,
        "En C, les indices commencent à 0 : notes[2] est le troisième élément.", "In C, indexes start at 0: notes[2] is the third element."),
      Q(2, 2, "3° Pour afficher la moyenne avec des décimales, on peut écrire :", "3° To display the average with decimals, one can write:", ['printf("%.2f\\n", somme(notes, 5) / 5.0);', 'printf("%d\\n", somme(notes, 5) / 5);', 'printf("%s\\n", notes);', "return somme / 5;"],
        "Diviser par 5.0 force un calcul en réel, affiché avec %f.", "Dividing by 5.0 forces a real-number calculation, displayed with %f."),
    ], codeFig(["#include <stdio.h>", "int somme(int t[], int n) {", "    int s = 0;", "    for (int i = 0; i < n; i++) s += t[i];", "    return s;", "}", "int main(void) {", "    int notes[5] = {12, 9, 15, 10, 14};", '    printf("%d\\n", somme(notes, 5));', "    return 0;", "}"], "Programme C avec une fonction", "C program with a function")),
  )),
];

export const PAPERS_SEQ_SCI_3: PaperSeed[] = [...INFO_4E, ...INFO_3E, ...INFO_2NDE, ...INFO_1ERE, ...INFO_TLE];
