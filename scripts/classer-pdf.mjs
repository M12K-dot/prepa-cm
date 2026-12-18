// Trie les PDF téléchargés (docs/sources/pdf) : garde seulement les examens et matières du catalogue
// (prisma/seed/content.mts, de la 4e / Form 3 aux concours) et les range par examen puis matière.
// Usage : npm run pdf:classer            → déplace vers docs/sources/epreuves/<EXAMEN>/<MATIERE>/
//         npm run pdf:classer -- --essai → affiche le tri sans rien déplacer
// Les PDF écartés (communiqués, résultats, classes avant la 4e, cycles post-licence…) restent dans docs/sources/pdf.
// Index : docs/sources/epreuves/index.json et index.md (examen, matière, année, source, raison).
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, linkSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCES = join(ROOT, "docs", "sources");
const RAW = join(SOURCES, "pdf");
const OUT = join(SOURCES, "epreuves");

export const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[_\s.]+/g, "-");

// Documents à écarter : l'ordre compte, la première règle qui correspond l'emporte.
const DROP = [
  // minesup, camgceb, officedubac : listes d'admis, communiqués, emplois du temps (vérifié sur échantillon), jamais des sujets
  [/^(minesup|camgceb|officedubac)-|concours-enspy-20\d\d|communique|arrete|resultat|results|timetable|calendrier|horaire|circulaire|classement|additif|admis|modalites|liste-des|selection/, "administratif (communiqué, résultats, calendrier)"],
  [/form-1\b|form-2\b|\b6e\b|\b5e\b|6eme|5eme|\bcep\b|primaire/, "classe avant la 4e"],
  [/cycle-?2|3e-annee|licence|\bl[2-4]-|conseiller-orientation|guidance-and-counc/, "niveau post-licence"],
  [/epreuves-physiques|\bvms\b|\bvma\b|sport/, "épreuves sportives"],
];

// Programmes, progressions et syllabus : rangés à part, utiles pour le référentiel.
const PROGRAMME = /syllabus|progression|programmes?-d|instructions-officielles|\bgpm\b|\bprog-e[cgio]p/;

// Examens du catalogue (codes de prisma/seed/content.mts). Ordre : le plus précis d'abord.
const EXAMS = [
  [/medecine|fmsb/, "FMSB"], [/enspy|\bensp\b|ensp-/, "ENSP"], [/enset/, "ENSET"], [/enstp/, "ENSTP"], [/\benam\b/, "ENAM"],
  [/\biric\b/, "IRIC"], [/esstic/, "ESSTIC"], [/essec|\bdesc\b/, "ESSEC"], [/\biut\b|institue-universitaire-des-technologies/, "IUT"],
  [/injs|cenajes|\bcja\b/, "INJS"], [/fasa/, "FASA"], [/ensai/, "ENSAI"], [/eamau/, "EAMAU"], [/eamac/, "EAMAC"], [/emia|cmia/, "EMIA"],
  [/gendarm|\beg-/, "GENDARMERIE"], [/police|eipd?|ecpd|eopd|egpx/, "POLICE"], [/douane/, "DOUANES"], [/ucac|universite-catholique/, "UCAC_ICAM"],
  [/iford/, "IFORD"], [/issea/, "ISSEA"], [/\bens\b|ens-|bambili|httc/, "ENS"],
  [/\bal-|a-level|advanced-level|-al-/, "GCE_A"], [/\bol-|o-level|ordinary-level|-ol-/, "GCE_O"], [/tvee/, "GCE_TVEE"],
  [/\bbts\b|bts-?\d/, "BTS"], [/\bhnd\b/, "HND"], [/\bcap\b|4a-me-anna-e-ind/, "CAP"], [/\bbepc\b/, "BEPC"],
  [/probat/, "PROBATOIRE"], [/\bbac\b|baccalaur/, "BAC"],
  [/form-3/, "FORM_3"], [/form-4/, "FORM_4"], [/form-5/, "FORM_5"], [/lower-six/, "LOWER_6"], [/upper-six/, "GCE_A"],
  [/\btle|terminale/, "CL_TLE"], [/\b1ere\b/, "CL_1ERE"], [/\b2nde?\b/, "CL_2NDE"], [/\b3e\b|3eme/, "CL_3E"], [/\b4e\b|4eme|4ieme/, "CL_4E"],
];

// Matières (codes SUBJECTS du seed ; MULTI = épreuve qui mêle plusieurs matières).
const SUBJECTS = [
  [/bio(logie)?-?(chim|phy)|bio-phy-chem|biologie-chimie-physique|biol-chim|medecine-20\d\d-answers/, "MULTI"],
  [/svteehb|\bsvt\b|biolog|sciences-serie-a|\bsciences\b/, "SVT"], [/chimie|chemistry/, "CHI"], [/physique|physics|\bpct\b/, "PHY"],
  [/math|mechanics|tech-?quan/, "MATH"], [/informatique|computer/, "INFO"], [/philosophie/, "PHILO"], [/litterature|litta-rature|literature|-arts-langues/, "LIT"],
  [/francais|frana-ais|french|etude-de-texte|tude-de-texte|expression-|dictee|comprehension|synthese-de-texte|\blangue\b|composition-francaise/, "FR"],
  [/anglais|english/, "ANG"], [/histoire|history|hist-geo|his-geo/, "HIST"], [/geographie|ga-ographie|geography/, "GEO"],
  [/\becm\b|citizenship|citoyennete/, "ECM"], [/econom|econometrie|\bstat\b/, "ECO"], [/compta|finance/, "COMPTA"],
  [/culture-?g|cult-gen|general-knowledge|connaissances-gen|guide-complet/, "CG"], [/marketing|management|commerc|communication-administrative/, "COMM"],
  [/secretariat|bureautique/, "BUREAU"], [/electro|electri|technolog|machines|meca|schema/, "TECH"],
  [/droit|psycholog/, "CG"], // droit et psychologie des concours administratifs : rangés avec la culture générale
];

// Séries → code d'examen précis (Probatoire / Bac général ; F, G, STT, IH, ESF → filière technique).
function withSeries(base, h) {
  if (/serie-?f|\bf\d|\bstt\b|\bih\b|\besf\b|tgf|probatb|-b-?\d{4}|\bescom\b|\bbt\b/.test(h)) return base === "BAC" ? "BAC_TECH" : "PROBATOIRE_TECH";
  const s = h.match(/serie-?(ti|[acde])(?:\d|\b)|probat-?([acde])|bac-([acde])-|-([acde])-ti\b/);
  const letter = (s?.[1] ?? s?.[2] ?? s?.[3] ?? s?.[4] ?? "").toUpperCase();
  return letter ? `${base}_${letter}` : `${base}_C`;
}

// Toutes les séries d'une épreuve commune (« SERIE-C-D-E », « MATHEMATIQUES-D-TI ») : le fichier est rendu
// accessible dans chaque dossier de série. Sans liste lisible, une seule série (withSeries).
export function seriesList(base, h) {
  const single = withSeries(base, h);
  if (single.endsWith("_TECH")) return [single];
  const after = h.includes("serie") ? h.split(/serie-?/)[1] : h.replace(/^.*?\b(probatoire|bac|baccalaureat)-?(\d{4}-?)?/, "");
  const found = [];
  for (const tok of after.split("-")) {
    const m = tok.match(/^(a)\d?$|^(c|d|e|ti)$/);
    if (m) found.push((m[1] ?? m[2]).toUpperCase());
  }
  const codes = [...new Set(found)].map((x) => `${base}_${x}`);
  return codes.length ? codes : [single];
}

// Classe de la rubrique epreuvesetcorriges (…/colleges/terminale/…) : fait foi pour les devoirs séquentiels.
const CLASS_PAGE = { "4eme": "CL_4E", "3eme": "CL_3E", seconde: "CL_2NDE", premiere: "CL_1ERE", terminale: "CL_TLE" };

// ENS Yaoundé / Bambili : sciences ou lettres selon la matière.
const ENS_LETTRES_SUBJECTS = new Set(["LIT", "FR", "ANG", "HIST", "GEO", "PHILO", "CG"]);

const first = (rules, h) => rules.find(([re]) => re.test(h))?.[1] ?? null;
export const subjectOf = (text) => first(SUBJECTS, norm(text));

// Numéro de séquence (1 à 6) : les séquences suivent l'ordre du programme officiel, donc la séquence n
// couvre les chapitres vus jusqu'à ce point de l'année (T1 : 1-2, T2 : 3-4, T3 : 5-6).
const ORDINALS = { premiere: 1, "1ere": 1, deuxieme: 2, "2eme": 2, troisieme: 3, "3eme": 3, quatrieme: 4, "4eme": 4, cinquieme: 5, "5eme": 5, sixieme: 6, "6eme": 6 };
export function sequenceOf(text) {
  const h = norm(text);
  const n = Number(h.match(/(?:s(?:a-)?e?q(?:uence)?|(?:a-)?e?valuation|devoir|controle)-?(?:n[ao°]?-?)?([1-6])(?!\d)/)?.[1] ?? ORDINALS[h.match(/(premiere|1ere|deuxieme|2eme|troisieme|3eme|quatrieme|4eme|cinquieme|5eme|sixieme|6eme)-seq/)?.[1]]);
  return n >= 1 && n <= 6 ? n : null;
}

// Priorités : examen = nom > texte du PDF > libellé du scan ; matière = nom > libellé > texte.
export function classify(nameHint, textHint = "", labelHint = "") {
  const h = norm(nameHint);
  const raw = norm(textHint).slice(0, 600);
  const t = (raw.match(/[a-z]{4,}/g) ?? []).length >= 30 ? raw : ""; // texte de scan illisible : ignoré
  const l = norm(labelHint);
  const drop = first(DROP, h);
  if (drop) return { action: "ecarter", reason: drop };
  if (PROGRAMME.test(h) || PROGRAMME.test(t.slice(0, 300))) return { action: "programme", exam: first(EXAMS, h) ?? first(EXAMS, t), subject: first(SUBJECTS, h) };
  let exam = first(EXAMS, h) ?? first(EXAMS, t) ?? first(EXAMS, l);
  const subject = first(SUBJECTS, h) ?? first(SUBJECTS, l) ?? first(SUBJECTS, t);
  const page = l.match(/colleges\/(4eme|3eme|seconde|premiere|terminale)/)?.[1];
  if (page && !/^(BEPC|PROBATOIRE|BAC)/.test(exam ?? "")) exam = CLASS_PAGE[page];
  let exams = exam ? [exam] : [];
  if (exam === "PROBATOIRE" || exam === "BAC") [exam] = exams = seriesList(exam, h);
  if (exam === "ENS") exams = [exam = ENS_LETTRES_SUBJECTS.has(subject) ? "ENS_LETTRES" : "ENS_SCIENCES"];
  const year = (h.match(/(?:19|20)\d\d/) ?? [])[0] ?? null;
  if (!exam || !subject) return { action: "verifier", exam, subject, year, reason: `${exam ? "" : "examen"}${!exam && !subject ? " et " : ""}${subject ? "" : "matière"} non reconnus` };
  return { action: "garder", exam, exams, subject, year, sequence: sequenceOf(h) };
}

function firstText(file) {
  try {
    return execFileSync("pdftotext", ["-l", "2", "-enc", "UTF-8", file, "-"], { timeout: 20_000, stdio: ["ignore", "pipe", "ignore"] }).toString().replace(/\s+/g, " ");
  } catch { return ""; } // pdftotext absent ou PDF scanné : le nom et la source suffisent souvent
}

// Indice tiré des scans : la ligne qui cite l'identifiant Drive porte souvent « ENSAI_francais », « ESSEC_maths »…
function scanLabels() {
  const lines = [];
  for (const dir of [SOURCES, join(SOURCES, "scan")]) for (const f of readdirSync(dir)) if (f.endsWith(".md")) lines.push(...readFileSync(join(dir, f), "utf8").split("\n"));
  return lines;
}

// Épreuve commune à plusieurs séries : lien physique (même fichier, pas d'espace en plus) dans chaque dossier de série.
function linkSeries(row) {
  if (row.statut !== "garder") return;
  const name = row.fichier.split("/").pop();
  row.examens ??= classify(name).exams ?? [row.examen];
  for (const exam of row.examens.slice(1)) {
    const dir = join(OUT, exam, row.matiere);
    const dest = join(dir, name);
    if (existsSync(dest)) continue;
    mkdirSync(dir, { recursive: true });
    try { linkSync(join(OUT, row.fichier), dest); } catch { copyFileSync(join(OUT, row.fichier), dest); }
  }
}

function main() {
  const dry = process.argv.includes("--essai");
  const manifest = JSON.parse(readFileSync(join(RAW, "manifest.json"), "utf8"));
  const lines = scanLabels();
  const byFile = new Map();
  for (const [key, e] of Object.entries(manifest)) if (e.file && !e.doublon && !byFile.has(e.file)) byFile.set(e.file, { key, ...e });
  const indexPath = join(OUT, "index.json");
  const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : [];
  const counts = {};
  for (const [file, e] of byFile) {
    const src = join(RAW, file);
    if (!existsSync(src)) continue; // déjà classé
    const id = e.key.replace(/^drive:/, "");
    const label = (lines.find((l) => l.includes(id)) ?? "").replace(/https?:\/\/\S+/g, "");
    const page = (e.from ?? e.url ?? "").replace(/^https?:\/\/[^/]+/, "");
    const pageExam = /anciennes-epreuves-francais-du-concours_5/.test(page) ? " ensai " : ""; // page ENSAI français (scan banques-1)
    const c = classify(`${file}${pageExam}`, firstText(src), `${label} ${page}`);
    const name = file.split("/").pop().replace(/-?www-?concourscameroon-?com|-?concourscameroon-com|-Copy(_free)?|_free/gi, "");
    const sub = { garder: `${c.exam}/${c.subject}`, programme: `_programmes/${c.exam ?? "GENERAL"}`, verifier: "_a-verifier" }[c.action];
    counts[c.action] = (counts[c.action] ?? 0) + 1;
    console.log(`${c.action.padEnd(9)} ${(sub ?? c.reason).padEnd(28)} ${file}`);
    if (dry || !sub) continue;
    mkdirSync(join(OUT, sub), { recursive: true });
    let dest = join(OUT, sub, name);
    if (existsSync(dest)) dest = dest.replace(/\.pdf$/i, `-${(e.sha256 ?? "x").slice(0, 8)}.pdf`);
    renameSync(src, dest);
    index.push({ fichier: `${sub}/${dest.split(/[\\/]/).pop()}`, examen: c.exam ?? null, examens: c.exams ?? null, matiere: c.subject ?? null, annee: c.year ?? null, sequence: c.sequence ?? null, statut: c.action, raison: c.reason ?? null, source: e.from ?? e.url });
  }
  if (!dry) {
    mkdirSync(OUT, { recursive: true });
    for (const row of index) linkSeries(row);
    index.sort((a, b) => a.fichier.localeCompare(b.fichier));
    writeFileSync(indexPath, JSON.stringify(index, null, 2));
    const rows = index.map((r) => `| ${(r.examens ?? [r.examen]).filter(Boolean).join(", ") || "—"} | ${r.matiere ?? "—"} | ${r.annee ?? "—"} | ${r.statut} | \`${r.fichier}\` |`);
    writeFileSync(join(OUT, "index.md"), `# Épreuves classées\n\nGénéré par \`npm run pdf:classer\`. Usage interne : ne pas publier.\n\n| Examen | Matière | Année | Statut | Fichier |\n|---|---|---|---|---|\n${rows.join("\n")}\n`);
  }
  console.log("\nBilan :", JSON.stringify(counts), dry ? "(essai, rien déplacé)" : `→ ${OUT}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
