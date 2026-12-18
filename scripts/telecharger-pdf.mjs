// Téléchargeur de PDF d'épreuves à partir des liens recensés dans docs/sources (répertoire JSON + scans).
// Usage :
//   npm run pdf:telecharger                      → tous les liens de docs/sources
//   npm run pdf:telecharger -- <url|fichier>...  → seulement ces liens (un fichier = une URL par ligne, ou .md/.json)
// Options : --sans-crawl (ne lit pas les pages HTML), --max=N (N PDF au plus), --dossier=chemin
// Sortie : docs/sources/pdf/<site>/<nom>.pdf + manifest.json (reprise : un lien déjà téléchargé est sauté).
// Usage interne (préparation du contenu) : les PDF restent hors du dépôt Git et ne sont jamais redistribués.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCES = join(ROOT, "docs", "sources");
const MAX_BYTES = 60 * 1024 * 1024;
const TIMEOUT_MS = 60_000;
const HOST_DELAY_MS = 800; // politesse envers chaque site
const CONCURRENCY = 4;
const RETRIES = 2;
const MAX_LINKS_PER_PAGE = 300;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Safari/537.36";
// Liens repérés dans les scans comme publicitaires ou hors sujet.
const BLOCKED_HOSTS = ["nossairt.net", "youtube.com", "play.google.com", "facebook.com", "whatsapp.com", "t.me"];

const URL_RE = /https?:\/\/[^\s)<>"'`|\]]+/g;

export function extractUrls(text) {
  return [...new Set((text.match(URL_RE) ?? []).map((u) => u.replace(/[.,;:]+$/, "")))];
}

export function driveId(url) {
  const m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]{10,})/);
  return m?.[1] ?? null;
}

// Transforme un lien de fiche en lien de téléchargement direct quand le site a une forme connue.
export function resolveUrl(raw) {
  const url = raw.trim();
  const id = driveId(url);
  if (id) return { kind: "pdf", url: `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`, key: `drive:${id}` };
  if (/drive\.google\.com\/drive\/folders\//.test(url)) return { kind: "skip", url, key: url, reason: "dossier Drive (ouvrir et lister les fichiers à la main)" };
  const host = safeHost(url);
  if (!host) return { kind: "skip", url, key: url, reason: "URL invalide" };
  if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return { kind: "skip", url, key: url, reason: "site hors sujet" };
  if (/\.pdf(?:[?#].*)?$/i.test(url)) return { kind: "pdf", url, key: url };
  if (/\/func-(?:startdown|download)\/\d+\/?$/.test(url)) return { kind: "pdf", url, key: url }; // Remository (kamerpower)
  if (/epreuvesetcorriges\.com\/categories\/.+\/\d+-[^/]+\/download\/?$/.test(url)) return { kind: "pdf", url, key: url };
  if (/epreuvesetcorriges\.com\/categories\/.+\/\d+-[^/]+\/?$/.test(url)) return { kind: "pdf", url: `${url.replace(/\/$/, "")}/download`, key: `${url.replace(/\/$/, "")}/download` };
  return { kind: "page", url, key: url };
}

function safeHost(url) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return null; }
}

// Liens utiles d'une page HTML : PDF, Drive, fiches /download du même site.
export function extractPdfLinks(html, pageUrl) {
  const out = new Set();
  for (const m of html.matchAll(/(?:href|src|data-src)\s*=\s*["']([^"']+)["']/gi)) {
    let abs;
    try { abs = new URL(m[1].replace(/&amp;/g, "&"), pageUrl).href; } catch { continue; }
    if (resolveUrl(abs).kind === "pdf") out.add(abs);
    if (out.size >= MAX_LINKS_PER_PAGE) break;
  }
  for (const u of extractUrls(html)) if (driveId(u)) out.add(u); // liens Drive écrits en clair dans du JS
  return [...out];
}

export function safeName(name) {
  const base = name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\w.-]+/g, "-").replace(/-+/g, "-").replace(/^[-.]+|[-.]+$/g, "");
  const stem = (base.replace(/\.pdf$/i, "").replace(/[-.]+$/, "") || "document").slice(0, 120);
  return `${stem}.pdf`;
}

function fileNameFor(res, finalUrl, fallback) {
  const cd = res.headers.get("content-disposition") ?? "";
  const star = cd.match(/filename\*=(?:UTF-8'')?([^;]+)/i);
  const plain = cd.match(/filename="?([^";]+)"?/i);
  if (star) return safeName(decodeURIComponent(star[1].replace(/"/g, "")));
  if (plain) return safeName(plain[1]);
  const last = basename(new URL(finalUrl).pathname);
  if (extname(last).toLowerCase() === ".pdf") return safeName(decodeURIComponent(last));
  return safeName(fallback);
}

const lastHit = new Map();
async function politeFetch(url) {
  const host = safeHost(url) ?? "";
  const wait = (lastHit.get(host) ?? 0) + HOST_DELAY_MS - Date.now();
  lastHit.set(host, Date.now() + Math.max(wait, 0));
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  let lastErr;
  for (let i = 0; i <= RETRIES; i++) {
    try {
      const res = await fetch(url, { headers: { "user-agent": UA, accept: "application/pdf,text/html;q=0.9,*/*;q=0.8" }, redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (res.status >= 500 || res.status === 429) throw new Error(`HTTP ${res.status}`);
      return res;
    } catch (e) {
      lastErr = e;
      // Un certificat expiré ne se répare pas en réessayant (et on ne contourne pas TLS).
      if (/CERT|SELF_SIGNED/.test(e?.cause?.code ?? "")) break;
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
  }
  throw lastErr;
}

function errText(e) {
  const cause = e?.cause?.code ?? e?.cause?.message;
  return cause ? `${e.message} (${cause})` : String(e?.message ?? e);
}

async function readCapped(res) {
  const len = Number(res.headers.get("content-length") ?? 0);
  if (len > MAX_BYTES) throw new Error(`trop gros (${len} octets)`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > MAX_BYTES) throw new Error(`trop gros (${buf.length} octets)`);
  return buf;
}

// Collecte les liens : arguments (URL ou fichiers) ou, par défaut, tout docs/sources.
function collectInputs(args) {
  const files = [];
  const urls = [];
  for (const a of args) {
    if (/^https?:\/\//.test(a)) urls.push(a);
    else if (existsSync(a)) files.push(a);
    else console.warn(`ignoré (ni URL ni fichier) : ${a}`);
  }
  if (!args.length) {
    for (const dir of [SOURCES, join(SOURCES, "scan")]) {
      for (const f of readdirSync(dir)) if (/\.(md|json)$/.test(f)) files.push(join(dir, f));
    }
  }
  for (const f of files) urls.push(...extractUrls(readFileSync(f, "utf8")));
  return [...new Set(urls)];
}

function parseFlags(argv) {
  const flags = { crawl: true, max: Infinity, out: join(SOURCES, "pdf") };
  const rest = [];
  for (const a of argv) {
    if (a === "--sans-crawl") flags.crawl = false;
    else if (a.startsWith("--max=")) flags.max = Number(a.slice(6)) || Infinity;
    else if (a.startsWith("--dossier=")) flags.out = a.slice(10);
    else rest.push(a);
  }
  return { flags, rest };
}

async function pool(items, worker) {
  let i = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (i < items.length) await worker(items[i++]);
  }));
}

async function crawlPages(pages, pdfs, manifest) {
  console.log(`Lecture de ${pages.length} pages pour y trouver des PDF…`);
  await pool(pages, async (p) => {
    try {
      const res = await politeFetch(p.url);
      const type = res.headers.get("content-type") ?? "";
      if (type.includes("pdf")) { pdfs.set(p.key, { kind: "pdf", url: p.url, key: p.key, from: null }); return; }
      if (!res.ok || !type.includes("html")) { manifest[p.key] = { status: "page-erreur", error: `HTTP ${res.status} ${type}`, at: new Date().toISOString() }; return; }
      const links = extractPdfLinks(await res.text(), res.url);
      for (const l of links) { const r = resolveUrl(l); if (!pdfs.has(r.key)) pdfs.set(r.key, { ...r, from: p.url }); }
      console.log(`  ${String(links.length).padStart(3)} lien(s) PDF  ${p.url}`);
    } catch (e) {
      manifest[p.key] = { status: "page-erreur", error: errText(e), at: new Date().toISOString() };
      console.log(`  échec page  ${p.url} : ${errText(e)}`);
    }
  });
}

// Page intermédiaire de téléchargement (Remository/kamerpower : startdown → func-download/<id>/chk,<jeton>/).
export function nextHop(html) {
  return html.match(/https?:\/\/[^"'\s]+\/func-download\/\d+\/chk,[0-9a-f]+\/[^"'\s]*/i)?.[0] ?? null;
}

async function downloadOne(p, out, byHash) {
  const entry = { url: p.url, from: p.from, at: new Date().toISOString() };
  try {
    let res = await politeFetch(p.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let buf = await readCapped(res);
    const hop = buf.subarray(0, 5).toString("latin1") !== "%PDF-" && nextHop(buf.toString("utf8"));
    if (hop) {
      res = await politeFetch(hop);
      if (!res.ok) throw new Error(`HTTP ${res.status} (page intermédiaire)`);
      buf = await readCapped(res);
    }
    if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") {
      return { ...entry, status: "pas-un-pdf", error: `reçu ${res.headers.get("content-type") ?? "?"} (page de connexion, d'avertissement ou lien mort)` };
    }
    const sha256 = createHash("sha256").update(buf).digest("hex");
    if (byHash.has(sha256)) return { ...entry, status: "ok", doublon: true, file: byHash.get(sha256), sha256, bytes: buf.length };
    const host = (safeHost(p.from ?? p.url) ?? "divers").replace(/^drive\.usercontent\.google\.com$/, "google-drive");
    const dir = join(out, host);
    mkdirSync(dir, { recursive: true });
    let name = fileNameFor(res, res.url, p.key.replace(/^drive:/, "drive-"));
    if (existsSync(join(dir, name))) name = name.replace(/\.pdf$/, `-${sha256.slice(0, 8)}.pdf`);
    writeFileSync(join(dir, name), buf);
    const rel = `${host}/${name}`;
    byHash.set(sha256, rel);
    return { ...entry, status: "ok", file: rel, sha256, bytes: buf.length };
  } catch (e) {
    return { ...entry, status: "erreur", error: errText(e) };
  }
}

async function main() {
  const { flags, rest } = parseFlags(process.argv.slice(2));
  mkdirSync(flags.out, { recursive: true });
  const manifestPath = join(flags.out, "manifest.json");
  const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
  const save = () => writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  const byHash = new Map(Object.values(manifest).filter((m) => m.sha256 && !m.doublon).map((m) => [m.sha256, m.file]));

  const inputs = collectInputs(rest).map(resolveUrl);
  const pdfs = new Map(inputs.filter((r) => r.kind === "pdf").map((r) => [r.key, { ...r, from: null }]));
  const pages = inputs.filter((r) => r.kind === "page");
  if (flags.crawl && pages.length) { await crawlPages(pages, pdfs, manifest); save(); }

  const todo = [...pdfs.values()].filter((p) => manifest[p.key]?.status !== "ok").slice(0, flags.max);
  console.log(`${pdfs.size} PDF repérés, ${pdfs.size - todo.length} déjà présents ou hors limite, ${todo.length} à télécharger.`);
  const stats = { ok: 0, doublon: 0, erreur: 0, "pas-un-pdf": 0 };
  let done = 0;
  await pool(todo, async (p) => {
    const entry = await downloadOne(p, flags.out, byHash);
    manifest[p.key] = entry;
    stats[entry.doublon ? "doublon" : entry.status]++;
    console.log(`[${++done}/${todo.length}] ${entry.status}${entry.doublon ? " (doublon)" : ""}  ${entry.file ?? entry.error}  ← ${p.url}`);
    if (done % 10 === 0) save();
  });
  save();

  const skipped = inputs.filter((r) => r.kind === "skip");
  console.log("\nBilan :", JSON.stringify(stats));
  if (skipped.length) console.log(`${skipped.length} lien(s) sautés :`, [...new Set(skipped.map((s) => s.reason))].join(" ; "));
  console.log(`Dossier : ${flags.out}\nManifeste : ${manifestPath}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
