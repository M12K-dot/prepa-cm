// Contrôle des fichiers de cours (content/**) avant chargement : schéma, renvois croisés et règles pédagogiques.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { z } from "zod";
import { lessonProblems, lessonSchema, newTopicSchema, sourceSchema, syllabusSchema, type Lesson, type NewTopic, type Source, type Syllabus } from "./lesson-content.ts";

export type ContentBundle = { lessons: { file: string; lesson: Lesson }[]; sources: Source[]; syllabi: Syllabus[]; topics: NewTopic[] };
type Referential = { exams: { code: string }[]; topics: { code: string }[] };

function jsonFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? jsonFiles(p) : name.endsWith(".json") ? [p] : [];
  });
}

function parseFile<T>(file: string, schema: z.ZodType<T>, root: string, errors: string[]): T | null {
  const where = relative(root, file);
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    errors.push(`${where} : JSON illisible (${(e as Error).message})`);
    return null;
  }
  const r = schema.safeParse(raw);
  if (!r.success) {
    for (const i of r.error.issues.slice(0, 8)) errors.push(`${where} : ${i.path.join(".") || "(racine)"} — ${i.message}`);
    return null;
  }
  return r.data;
}

// root = dossier content/ ; referential = exams et topics existants (content/_referentiel.json, exporté de la base).
export function checkContent(root: string, referential: Referential): { errors: string[]; bundle: ContentBundle } {
  const errors: string[] = [];
  const many = <T>(sub: string, schema: z.ZodType<T>) => jsonFiles(join(root, sub)).flatMap((f) => {
    const v = parseFile(f, z.array(schema), root, errors);
    return v ?? [];
  });
  const sources = many("sources", sourceSchema);
  const topics = many("topics-new", newTopicSchema);
  const syllabi = jsonFiles(join(root, "syllabus")).flatMap((f) => parseFile(f, syllabusSchema, root, errors) ?? []);
  const lessons = jsonFiles(join(root, "lessons")).flatMap((file) => {
    const lesson = parseFile(file, lessonSchema, root, errors);
    return lesson ? [{ file: relative(root, file), lesson }] : [];
  });

  const examCodes = new Set(referential.exams.map((e) => e.code));
  const topicCodes = new Set([...referential.topics.map((t) => t.code), ...topics.map((t) => t.code)]);
  const sourceIds = new Set<string>();
  for (const s of sources) {
    if (sourceIds.has(s.id)) errors.push(`source ${s.id} : id en double`);
    sourceIds.add(s.id);
  }
  for (const t of topics) for (const e of t.examCodes) if (!examCodes.has(e) && e !== "CEP") errors.push(`notion ${t.code} : examen inconnu ${e}`);
  const itemCodes = new Set<string>();
  for (const s of syllabi) {
    for (const id of s.sourceIds) if (!sourceIds.has(id)) errors.push(`programme ${s.id} : source inconnue ${id}`);
    for (const c of s.chapters) for (const it of c.items) {
      if (itemCodes.has(it.code)) errors.push(`programme ${s.id} : élément ${it.code} en double`);
      itemCodes.add(it.code);
      for (const tc of it.topicCodes) if (!topicCodes.has(tc)) errors.push(`programme ${s.id} : élément ${it.code} renvoie à une notion inconnue ${tc}`);
    }
  }
  const slugs = new Set<string>();
  for (const { file, lesson: l } of lessons) {
    const at = (m: string) => errors.push(`${file} : ${m}`);
    if (slugs.has(l.slug)) at(`slug ${l.slug} en double`);
    slugs.add(l.slug);
    if (!topicCodes.has(l.topicCode)) at(`notion inconnue ${l.topicCode}`);
    for (const p of l.prerequisites) if (!topicCodes.has(p)) at(`prérequis inconnu ${p}`);
    for (const e of l.exams) if (!examCodes.has(e) && e !== "CEP") at(`examen inconnu ${e}`);
    for (const s of l.sources) if (!sourceIds.has(s)) at(`source inconnue ${s}`);
    for (const r of l.syllabusRefs) if (!itemCodes.has(r)) at(`élément de programme inconnu ${r}`);
    for (const p of lessonProblems(l)) at(p);
  }
  return { errors, bundle: { lessons, sources, syllabi, topics } };
}

export function loadReferential(root: string): Referential {
  return JSON.parse(readFileSync(join(root, "_referentiel.json"), "utf8")) as Referential;
}
