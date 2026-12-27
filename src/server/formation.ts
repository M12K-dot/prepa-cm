import type { FormationStatus, Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { assertFormationQuota, lockQuota } from "./billing";
import { addTopicsToPlan } from "./plan";
import { ocrImages } from "./ocr";
import { matchTopics, detectSubject, confidenceScore, MATCH_RULES, type TopicDoc, type FormationResult, type MatchedTopicView } from "@/lib/formation";

// Dépôt : photos seulement (OCR). PDF : plus tard.
export const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_FILES = 6;
// shortcut: octets en base ~4.5MB total (limite corps de fonction Vercel) ; stockage objet / upload direct au-delà.
export const MAX_TOTAL_BYTES = 4_500_000;

export class FormationRefused extends Error {
  constructor(public kind: "files" | "mime" | "too_large" | "empty") {
    super(`formation_${kind}`);
  }
}

export interface UploadFile {
  mime: string;
  bytes: Uint8Array;
}

// Crée le job et stocke les photos, en vérifiant le quota premium dans la transaction.
export async function createFormationJob(userId: string, files: UploadFile[], now = new Date()): Promise<string> {
  if (files.length === 0) throw new FormationRefused("empty");
  if (files.length > MAX_FILES) throw new FormationRefused("files");
  if (files.some((f) => !ALLOWED_MIME.includes(f.mime as (typeof ALLOWED_MIME)[number]))) throw new FormationRefused("mime");
  if (files.reduce((s, f) => s + f.bytes.length, 0) > MAX_TOTAL_BYTES) throw new FormationRefused("too_large");

  return db.$transaction(async (tx) => {
    await lockQuota(tx, userId);
    await assertFormationQuota(userId, now, tx);
    const job = await tx.formationJob.create({ data: { userId, status: "PENDING" } });
    await tx.uploadedPaper.createMany({ data: files.map((f) => { const b = Buffer.from(f.bytes); return { userId, jobId: job.id, mime: f.mime, data: b, bytes: b.byteLength }; }) });
    return job.id;
  });
}

async function setStatus(jobId: string, status: FormationStatus): Promise<void> {
  await db.formationJob.update({ where: { id: jobId }, data: { status } });
}

// Supprime les photos dès que le traitement est fini (données de mineurs : non conservées).
async function dropPapers(jobId: string): Promise<void> {
  await db.uploadedPaper.deleteMany({ where: { jobId } });
}

async function fail(jobId: string, code: string): Promise<void> {
  await db.formationJob.update({ where: { id: jobId }, data: { status: "FAILED", error: code } });
  await dropPapers(jobId);
}

// Pipeline : OCR → correspondance notions → mini-cours + exos + ajout au plan. Déclenché en arrière-plan (after()).
// Aucun contenu d'épreuve n'est journalisé ni stocké : seulement les codes de notions repérées.
export async function runFormationJob(jobId: string, now = new Date()): Promise<void> {
  try {
    const job = await db.formationJob.findUnique({ where: { id: jobId }, include: { papers: true } });
    if (!job || job.status !== "PENDING") return;

    const profile = await db.studentProfile.findUnique({ where: { userId: job.userId }, select: { targetExam: true } });
    if (!profile?.targetExam) return void (await fail(jobId, "no_exam"));

    await setStatus(jobId, "READING");
    const text = await ocrImages(job.papers.map((p) => Buffer.from(p.data)));
    if (text.trim().length < MATCH_RULES.minTextChars) return void (await fail(jobId, "unreadable"));

    await setStatus(jobId, "MATCHING");
    const topics = await db.topic.findMany({
      where: { examCodes: { has: profile.targetExam } },
      select: {
        id: true, code: true, subjectCode: true, weight: true, nameFr: true, nameEn: true,
        lessons: { where: { status: "PUBLISHED" }, orderBy: { order: "asc" }, select: { slug: true, title: true, chapter: true, objectives: true } },
      },
    });
    if (topics.length === 0) return void (await fail(jobId, "no_match"));

    const docs: TopicDoc[] = topics.map((t) => ({
      code: t.code,
      subjectCode: t.subjectCode,
      weight: t.weight,
      text: [t.nameFr, t.nameEn, ...t.lessons.map((l) => `${l.title} ${l.chapter} ${((l.objectives as string[] | null) ?? []).join(" ")}`)].join(" "),
    }));
    // La matière annoncée en tête d'épreuve restreint les notions : on ne sert jamais une notion
    // d'une autre matière. Repli sur toutes les notions si la matière détectée n'en a aucune.
    const subject = detectSubject(text);
    let matches = matchTopics(docs, text, MATCH_RULES, subject);
    if (matches.length === 0 && subject) matches = matchTopics(docs, text);
    if (matches.length === 0) return void (await fail(jobId, "no_match"));

    const byCode = new Map(topics.map((t) => [t.code, t]));
    const matchedIds = matches.map((m) => byCode.get(m.code)!.id);
    const counts = await db.exercise.groupBy({ by: ["topicId"], where: { topicId: { in: matchedIds }, isDiagnostic: false }, _count: { _all: true } });
    const countByTopic = new Map(counts.map((c) => [c.topicId, c._count._all]));

    const matched: MatchedTopicView[] = matches.map((m) => {
      const t = byCode.get(m.code)!;
      const lesson = t.lessons[0] ?? null;
      return {
        topicCode: m.code, nameFr: t.nameFr, nameEn: t.nameEn, subjectCode: m.subjectCode, hits: m.hits,
        lessonSlug: lesson?.slug ?? null, lessonTitle: lesson?.title ?? null, exerciseCount: countByTopic.get(t.id) ?? 0,
      };
    });

    const addedToPlan = await addTopicsToPlan(job.userId, matchedIds, now);
    const result: FormationResult = { matched, addedToPlan, readChars: text.length, confidence: confidenceScore(!!subject, matches, text.length) };

    await db.formationJob.update({ where: { id: jobId }, data: { status: "READY", result: result as unknown as Prisma.InputJsonValue } });
    await dropPapers(jobId);
  } catch {
    await fail(jobId, "server").catch(() => {});
  }
}

export interface FormationJobView {
  id: string;
  status: FormationStatus;
  error: string | null;
  createdAt: string;
  result: FormationResult | null;
}

export async function formationJobView(userId: string, jobId: string): Promise<FormationJobView | null> {
  const job = await db.formationJob.findFirst({ where: { id: jobId, userId }, select: { id: true, status: true, error: true, createdAt: true, result: true } });
  if (!job) return null;
  return { id: job.id, status: job.status, error: job.error, createdAt: job.createdAt.toISOString(), result: (job.result as FormationResult | null) ?? null };
}

export async function listFormationJobs(userId: string, take = 10): Promise<FormationJobView[]> {
  const jobs = await db.formationJob.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take, select: { id: true, status: true, error: true, createdAt: true, result: true } });
  return jobs.map((j) => ({ id: j.id, status: j.status, error: j.error, createdAt: j.createdAt.toISOString(), result: (j.result as FormationResult | null) ?? null }));
}
