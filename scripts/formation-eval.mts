// Banc d'éval du moteur "formation sur épreuve" par le VRAI pipeline de prod : rendu PDF -> image
// -> OCR tesseract (comme une photo déposée) -> detectSubject + matchTopics. Mesure la justesse
// de détection de matière contre le dossier docs/sources/epreuves/<EXAMEN>/<MATIERE>/ (vérité terrain).
// Lancer : node --env-file=.env --import tsx ./scripts/formation-eval.mts [parPaquet] [maxTotal] [pages]
import { readdirSync, mkdirSync, existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getDocumentProxy, renderPageAsImage } from "unpdf";
import { db } from "../src/lib/db";
import { matchTopics, detectSubject, MATCH_RULES, type TopicDoc } from "../src/lib/formation";
import { ocrImages } from "../src/server/ocr";

const ROOT = join(process.cwd(), "docs/sources/epreuves");
const PER_SUBJECT = Number(process.argv[2] ?? 2);
const MAX_TOTAL = Number(process.argv[3] ?? 60);
const PAGES = Number(process.argv[4] ?? 1); // pages rendues par PDF (l'en-tête suffit pour la matière)

const docCache = new Map<string, TopicDoc[]>();
async function docsForExam(exam: string): Promise<TopicDoc[]> {
  const hit = docCache.get(exam);
  if (hit) return hit;
  const topics = await db.topic.findMany({
    where: { examCodes: { has: exam } },
    select: { code: true, subjectCode: true, weight: true, nameFr: true, nameEn: true, lessons: { where: { status: "PUBLISHED" }, select: { title: true, chapter: true, objectives: true } } },
  });
  const docs: TopicDoc[] = topics.map((t) => ({
    code: t.code, subjectCode: t.subjectCode, weight: t.weight,
    text: [t.nameFr, t.nameEn, ...t.lessons.map((l) => `${l.title} ${l.chapter} ${((l.objectives as string[] | null) ?? []).join(" ")}`)].join(" "),
  }));
  docCache.set(exam, docs);
  return docs;
}

const canvasImport = () => import("@napi-rs/canvas");

// Cache OCR disque : l'OCR est lent, on le réutilise entre réglages successifs du moteur.
const CACHE = join(tmpdir(), "prepa-formation-ocr");
mkdirSync(CACHE, { recursive: true });

async function ocrPdf(path: string): Promise<string> {
  const key = join(CACHE, `${createHash("sha1").update(`${path}#${PAGES}`).digest("hex")}.txt`);
  if (existsSync(key)) return readFile(key, "utf8");
  const data = new Uint8Array(await readFile(path));
  const pdf = await getDocumentProxy(data.slice()); // pdfjs s'approprie le buffer : copie dédiée
  const pages = Math.min(PAGES, pdf.numPages);
  const imgs: Buffer[] = [];
  for (let p = 1; p <= pages; p++) {
    const png = await renderPageAsImage(data.slice(), p, { scale: 2, canvasImport });
    imgs.push(Buffer.from(png as ArrayBuffer));
  }
  const text = await ocrImages(imgs);
  await writeFile(key, text, "utf8");
  return text;
}

const dirs = (p: string) => { try { return readdirSync(p, { withFileTypes: true }); } catch { return []; } };

interface Row { exam: string; subject: string; file: string; detected: string | null; served: string | null; head: string }

async function main() {
  const rows: Row[] = [];
  let total = 0;
  outer: for (const exam of dirs(ROOT).filter((d) => d.isDirectory())) {
    const docs = await docsForExam(exam.name);
    if (docs.length === 0) continue;
    for (const subj of dirs(join(ROOT, exam.name)).filter((d) => d.isDirectory())) {
      // On exclut les corrigés : l'élève photographie son épreuve (avec en-tête), pas un corrigé.
      const pdfs = dirs(join(ROOT, exam.name, subj.name)).filter((f) => f.name.toLowerCase().endsWith(".pdf") && !/corrig/i.test(f.name)).slice(0, PER_SUBJECT);
      for (const f of pdfs) {
        if (total >= MAX_TOTAL) break outer;
        total += 1;
        let text = "";
        try { text = await ocrPdf(join(ROOT, exam.name, subj.name, f.name)); } catch (e) { console.error("skip", f.name, String(e).slice(0, 80)); continue; }
        const detected = detectSubject(text);
        const served = matchTopics(docs, text, MATCH_RULES, detected)[0]?.subjectCode ?? (detected ? matchTopics(docs, text)[0]?.subjectCode ?? null : null);
        rows.push({ exam: exam.name, subject: subj.name, file: f.name, detected, served, head: text.replace(/\s+/g, " ").slice(0, 160) });
        process.stderr.write(detected === subj.name ? "." : "x");
      }
    }
  }

  const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "—");
  const detOk = rows.filter((r) => r.detected === r.subject).length;
  const servedOk = rows.filter((r) => r.served === r.subject).length;
  console.log(`\n\nPDF OCRisés : ${rows.length} (${PAGES} page(s) chacun)`);
  console.log(`Détection matière correcte : ${detOk}/${rows.length} (${pct(detOk, rows.length)})`);
  console.log(`Matière servie correcte    : ${servedOk}/${rows.length} (${pct(servedOk, rows.length)})`);

  const miss = rows.filter((r) => r.detected !== r.subject);
  console.log(`\nÉchecs de détection, ${miss.length} :`);
  for (const r of miss) console.log(`  ${r.exam}/${r.subject} → détecté=${r.detected ?? "∅"} servi=${r.served ?? "∅"}\n     OCR: ${r.head}`);
  await db.$disconnect();
}

main();
