// Charge les cours préparés (content/**) en base : notions nouvelles, sources, programme officiel, leçons et leurs activités.
// Lancement : npx tsx prisma/seed/lessons.mts (idempotent ; appelé aussi par npm run db:seed).
// Une leçon invalide est ignorée (message), les autres sont chargées. Le statut fixé par l'admin n'est jamais écrasé,
// sauf si le fichier change après validation (la leçon repasse « à vérifier ») ou si le fichier est marqué PUBLISHED (publication).
import { join } from "node:path";
import { PrismaClient, type ContentStatus } from "@prisma/client";
import { checkContent } from "../../src/lib/content-check.ts";
import { ADMIN_HASH_PREFIX, lessonHash, writeLesson } from "../../src/lib/lesson-store.ts";

const ROOT = join(process.cwd(), "content");
const VALIDATED: ContentStatus[] = ["VALIDATED", "PUBLISHED"];

export async function seedLessons(db: PrismaClient): Promise<{ loaded: number; skipped: string[] }> {
  const [exams, dbTopics] = await Promise.all([db.exam.findMany({ select: { code: true } }), db.topic.findMany({ select: { code: true } })]);
  const { errors, bundle } = checkContent(ROOT, { exams, topics: dbTopics });

  for (const t of bundle.topics) {
    const data = { subjectCode: t.subjectCode, nameFr: t.nameFr, nameEn: t.nameEn, examCodes: t.examCodes, weight: t.weight };
    await db.topic.upsert({ where: { code: t.code }, update: data, create: { code: t.code, ...data } });
  }
  for (const s of bundle.sources) {
    const data = { ...s, chapter: s.chapter ?? null, consultedAt: new Date(`${s.consultedAt}T00:00:00Z`) };
    await db.source.upsert({ where: { id: s.id }, update: data, create: data });
  }
  for (const sy of bundle.syllabi) for (const c of sy.chapters) for (const it of c.items) {
    const data = { syllabusId: sy.id, locale: sy.locale, examCodes: sy.exams, subjectCode: sy.subject, level: sy.level, chapter: c.title, text: it.text, topicCodes: it.topicCodes, official: sy.official, sourceIds: sy.sourceIds };
    await db.syllabusItem.upsert({ where: { code: it.code }, update: data, create: { code: it.code, ...data } });
  }

  const topicId = new Map((await db.topic.findMany({ select: { id: true, code: true } })).map((t) => [t.code, t.id]));
  const skipped: string[] = [];
  let loaded = 0;
  const prereqs = new Map<string, Set<string>>();
  for (const { file, lesson } of bundle.lessons) {
    if (errors.some((e) => e.startsWith(`${file} :`))) { skipped.push(file); continue; }
    const tId = topicId.get(lesson.topicCode)!;
    const hash = lessonHash(lesson);
    const existing = await db.lesson.findUnique({ where: { slug: lesson.slug }, select: { id: true, status: true, contentHash: true } });
    if (existing?.contentHash.startsWith(ADMIN_HASH_PREFIX)) { skipped.push(`${file} (modifiée dans l'admin)`); continue; }
    const changed = existing && existing.contentHash !== hash;
    const reopen = Boolean(changed && VALIDATED.includes(existing.status));
    // Fichier marqué PUBLISHED = contenu validé par le relecteur : il publie la leçon (sauf « à mettre à jour » sans changement).
    const publish = lesson.status === "PUBLISHED" && (!existing || changed || existing.status !== "NEEDS_UPDATE");
    const status: ContentStatus = publish ? "PUBLISHED" : !existing ? lesson.status : reopen ? "TO_CHECK" : existing.status;
    const extra = publish ? (existing?.status === "PUBLISHED" ? {} : { publishedAt: new Date() }) : reopen ? { publishedAt: null } : {};
    // shortcut: leçon identique (même hash, même statut) non réécrite, sinon le build dépasse 20 min ; SEED_FORCE=1 force la réécriture si le format stocké change.
    const unchanged = existing && !changed && status === existing.status && Object.keys(extra).length === 0 && !process.env.SEED_FORCE;
    // Chemin rapide : contenu identique (même hash), seul le statut change (ex. passage en PUBLISHED). On évite de réécrire blocs/activités (coûteux sur le pooler), ce qui faisait dépasser la limite de build.
    if (!unchanged) {
      if (existing && !changed && !process.env.SEED_FORCE) await db.lesson.update({ where: { id: existing.id }, data: { status, ...extra } });
      else await writeLesson(db, lesson, tId, status, hash, extra);
    }
    const set = prereqs.get(lesson.topicCode) ?? new Set<string>();
    for (const p of lesson.prerequisites) if (p !== lesson.topicCode) set.add(p);
    prereqs.set(lesson.topicCode, set);
    loaded++;
  }
  // Prérequis d'une notion = union des prérequis de ses cours (sert au moteur adaptatif).
  for (const [code, set] of prereqs) await db.topic.update({ where: { code }, data: { prereqCodes: [...set].sort() } });
  for (const e of errors) console.warn(`cours ignoré — ${e}`);
  return { loaded, skipped };
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("prisma/seed/lessons.mts")) {
  const db = new PrismaClient();
  seedLessons(db)
    .then((r) => console.log(`${r.loaded} leçon(s) chargée(s), ${r.skipped.length} ignorée(s)`))
    .catch((e) => { console.error(e); process.exitCode = 1; })
    .finally(() => db.$disconnect());
}
