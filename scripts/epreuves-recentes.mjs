// Liste les épreuves récentes d'epreuvesetcorriges.com (Cameroun) : séquences francophones (4e → Tle),
// séquences anglophones (Form 3 → Upper Sixth, rubrique racine) et examens officiels (BEPC, Probatoire, BAC, CAP, BTS).
// Garde tout ce qui date de l'année --depuis (défaut 2022 : réforme récente des programmes) ou après.
// Écrit docs/sources/epreuves-recentes.txt (une fiche par ligne).
// Usage : npm run pdf:recentes [-- --depuis=2022 --par=N]
//   puis : npm run pdf:telecharger -- docs/sources/epreuves-recentes.txt --sans-crawl && npm run pdf:classer
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { norm, subjectOf } from "./classer-pdf.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "docs", "sources", "epreuves-recentes.txt");
const SITE = "https://epreuvesetcorriges.com";
const BASE = `${SITE}/categories/cameroun`;
// Rubriques parcourues ; "" = racine (là où le site range les séquences anglophones).
const SECTIONS = ["colleges/4eme", "colleges/3eme", "colleges/seconde", "colleges/premiere", "colleges/terminale", "", "examens/bepc", "examens/probatoire", "examens/bac", "examens/cap", "examens/bts"];
const PAGE_STEP = 10; // la rubrique avance de 10 fiches par page (les pages se chevauchent)
const DELAY_MS = 700;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36";
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const SINCE = Number(arg("depuis")) || 2022;
const PER_KEY = Number(arg("par")) || Infinity;
// Langues, matières et classes hors catalogue.
const SKIP = /allemand|espagnol|german|spanish|chinois|\beps\b|education-physique|physical-education|sport|travail-manuel|manual-labour|langues-nationales|arabe|latin|religio|form-[12]\b|class-[1-6]\b|6eme|5eme|\bcm[12]\b|\bce[12]\b/;
const PAPER = /sequen|evaluation|devoir|controle|composition|trimestre|examen|examination|mock|test|bepc|probatoire|\bbac\b|\bcap\b|\bbts\b|concours/;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Série dans le titre : « tle-c », « terminale-a4 », « premiere-d », « 2nde-c », « seconde-a »…
export function seriesOf(slug) {
  const m = slug.match(/(?:tle|terminale|premiere|1ere|seconde|2nde)-(a\d?|c|d|e|ti)(?:-|$)/);
  return m ? m[1].toUpperCase() : "";
}

// Année la plus récente citée dans le titre (« 2023-2024 » → 2024, « october-2026 » → 2026).
export function yearOf(slug) {
  const ys = (slug.match(/(?<!\d)20[0-3]\d(?!\d)/g) ?? []).map(Number);
  return ys.length ? Math.max(...ys) : null;
}

const levelOf = (slug) => slug.match(/form-[345]|lower-six|upper-six/)?.[0] ?? "";

export function parseFiche(href, section) {
  const m = href.match(/\/(\d+)-([^/"]+)$/);
  if (!m) return null;
  const slug = norm(m[2]);
  if (SKIP.test(slug) || !PAPER.test(slug)) return null;
  const subject = subjectOf(slug);
  if (!subject) return null;
  const level = section ? section.split("/")[1] : levelOf(slug);
  if (!level) return null; // racine : seules les classes anglophones utiles sont gardées
  const series = ["seconde", "premiere", "terminale"].includes(level) ? seriesOf(slug) : "";
  return { id: Number(m[1]), url: `${SITE}${href}`, level, series, subject, year: yearOf(slug) };
}

async function listSection(section) {
  const seen = new Map();
  const prefix = section ? `/categories/cameroun/${section}/` : "/categories/cameroun/";
  const hrefRe = new RegExp(`href="(${prefix.replace(/\//g, "\\/")}\\d+-[^"/]+)"`, "g");
  for (let start = 0, empty = 0; empty < 2; start += PAGE_STEP) {
    let html = "";
    try {
      const res = await fetch(`${BASE}${section ? `/${section}` : ""}?start=${start}`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(30_000) });
      html = res.ok ? await res.text() : "";
    } catch (e) {
      console.warn(`  ${section || "racine"} start=${start} : ${e.message}`);
    }
    const before = seen.size;
    for (const [, href] of html.matchAll(hrefRe)) seen.set(href, parseFiche(href, section)); // null = vue mais hors besoin
    empty = seen.size === before ? empty + 1 : 0;
    if (start % 500 === 0) console.log(`  ${section || "racine"} : start=${start}, ${seen.size} fiches vues`);
    await sleep(DELAY_MS);
  }
  return [...seen.values()].filter(Boolean);
}

// Sans année dans le titre : gardée si elle a été publiée après la première fiche datée de SINCE ou plus.
export function recent(fiches, since = SINCE) {
  const dated = fiches.filter((f) => f.year && f.year >= since).map((f) => f.id);
  const minId = dated.length ? Math.min(...dated) : Infinity;
  return fiches.filter((f) => (f.year ? f.year >= since : f.id >= minId));
}

async function main() {
  const picked = [];
  for (const section of SECTIONS) {
    const all = recent(await listSection(section)).sort((a, b) => b.id - a.id);
    const perKey = new Map();
    for (const f of all) {
      const key = `${f.level}|${f.series}|${f.subject}`;
      const n = perKey.get(key) ?? 0;
      if (n < PER_KEY) {
        perKey.set(key, n + 1);
        picked.push(f);
      }
    }
    console.log(`${section || "racine (anglophone)"} : ${all.length} épreuves depuis ${SINCE}, ${[...perKey.values()].reduce((s, n) => s + n, 0)} retenues`);
    writeFileSync(OUT, picked.map((f) => f.url).join("\n") + "\n"); // écrit au fil de l'eau
  }
  console.log(`${picked.length} fiches → ${OUT}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
