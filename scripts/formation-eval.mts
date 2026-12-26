// Banc d'éval du moteur de correspondance "formation sur épreuve" contre de vrais sujets PDF.
// docs/sources/epreuves/<EXAMEN>/<MATIERE>/*.pdf → le dossier donne la matière attendue (vérité terrain).
// On extrait le texte (couche texte du PDF ; les scannés sans texte sont ignorés), on lance matchTopics
// sur les notions de cet examen, et on mesure si une notion de la BONNE matière sort en top-1 / top-3.
// Lancer : node --env-file=.env --import tsx ./scripts/formation-eval.mts [parPaquet] [maxTotal]
import { readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { extractText, getDocumentProxy } from "unpdf";
import { db } from "../src/lib/db";
import { matchTopics, MATCH_RULES, type TopicDoc } from "../src/lib/formation";

const ROOT = join(process.cwd(), "docs/sources/epreuves");
const PER_SUBJECT = Number(process.argv[2] ?? 4); // PDF échantillonnés par (examen, matière)
const MAX_TOTAL = Number(process.argv[3] ?? 200); // plafond global pour borner la durée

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

async function pdfText(path: string): Promise<string> {
  const pdf = await getDocumentProxy(new Uint8Array(await readFile(path)));
  const { text } = await extractText(pdf, { mergePages: true });
  return Array.isArray(text) ? text.join("\n") : text;
}

const dirs = (p: string) => { try { return readdirSync(p, { withFileTypes: true }); } catch { return []; } };

interface Row { exam: string; subject: string; file: string; usable: boolean; hit1: boolean; hit3: boolean; got: string }

async function main() {
  const rows: Row[] = [];
  let total = 0;
  outer: for (const exam of dirs(ROOT).filter((d) => d.isDirectory())) {
    const docs = await docsForExam(exam.name);
    if (docs.length === 0) continue;
    for (const subj of dirs(join(ROOT, exam.name)).filter((d) => d.isDirectory())) {
      const pdfs = dirs(join(ROOT, exam.name, subj.name)).filter((f) => f.name.toLowerCase().endsWith(".pdf")).slice(0, PER_SUBJECT);
      for (const f of pdfs) {
        if (total >= MAX_TOTAL) break outer;
        total += 1;
        let text = "";
        try { text = await pdfText(join(ROOT, exam.name, subj.name, f.name)); } catch { /* PDF illisible */ }
        const usable = text.trim().length >= MATCH_RULES.minTextChars;
        if (!usable) { rows.push({ exam: exam.name, subject: subj.name, file: f.name, usable: false, hit1: false, hit3: false, got: "" }); continue; }
        const m = matchTopics(docs, text);
        const top = m.slice(0, 3).map((x) => x.subjectCode);
        rows.push({ exam: exam.name, subject: subj.name, file: f.name, usable: true, hit1: top[0] === subj.name, hit3: top.includes(subj.name), got: top.join(",") || "∅" });
      }
    }
  }

  const usable = rows.filter((r) => r.usable);
  const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "—");
  console.log(`\nPDF testés : ${rows.length} | couche texte exploitable : ${usable.length} (${pct(usable.length, rows.length)}) | scannés/illisibles ignorés : ${rows.length - usable.length}`);
  console.log(`Top-1 bonne matière : ${usable.filter((r) => r.hit1).length}/${usable.length} (${pct(usable.filter((r) => r.hit1).length, usable.length)})`);
  console.log(`Top-3 bonne matière : ${usable.filter((r) => r.hit3).length}/${usable.length} (${pct(usable.filter((r) => r.hit3).length, usable.length)})`);

  const byMiss = usable.filter((r) => !r.hit3);
  console.log(`\nÉchecs (bonne matière hors top-3), ${byMiss.length} :`);
  for (const r of byMiss.slice(0, 25)) console.log(`  ${r.exam}/${r.subject} → [${r.got}]  ${r.file.slice(0, 50)}`);
  await db.$disconnect();
}

main();
