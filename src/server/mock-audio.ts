import { db } from "@/lib/db";

// Micro des épreuves blanches : l'élève est prévenu au début de l'épreuve, l'audio part par tranches
// d'environ 1 min vers la base. L'admin écoute ou supprime ; tout est effacé après RETENTION_DAYS.
export const RETENTION_DAYS = 30;
export const MAX_CHUNK_BYTES = 1024 * 1024; // ~1 min d'Opus à faible débit tient en ~100 Ko
export const MAX_SEQ = 600; // 10 h d'épreuve au plus
const LATE_UPLOAD_MS = 5 * 60_000; // la dernière tranche peut arriver juste après le rendu
const MIME = /^audio\/(webm|ogg|mp4)(;\s*codecs=[\w.,"]+)?$/;

export class AudioRefused extends Error {}

export async function saveAudioChunk(userId: string, attemptId: string, seq: number, mime: string, data: Uint8Array, now = new Date()): Promise<void> {
  if (!Number.isInteger(seq) || seq < 0 || seq > MAX_SEQ) throw new AudioRefused("seq");
  if (!MIME.test(mime)) throw new AudioRefused("mime");
  if (data.byteLength === 0 || data.byteLength > MAX_CHUNK_BYTES) throw new AudioRefused("size");
  const attempt = await db.mockAttempt.findFirst({ where: { id: attemptId, userId }, select: { submittedAt: true } });
  if (!attempt) throw new AudioRefused("attempt");
  if (attempt.submittedAt && now.getTime() - attempt.submittedAt.getTime() > LATE_UPLOAD_MS) throw new AudioRefused("closed");
  const bytes = Buffer.from(data);
  await db.mockAudio.upsert({
    where: { attemptId_seq: { attemptId, seq } },
    create: { attemptId, seq, mime, data: bytes, bytes: bytes.byteLength },
    update: { mime, data: bytes, bytes: bytes.byteLength },
  });
}

type ChunkInfo = { id: string; seq: number; bytes: number; createdAt: Date };

// Résumé par copie pour l'admin : tranches et taille, sans charger l'audio.
export async function audioByAttempt(attemptIds: string[]): Promise<Map<string, ChunkInfo[]>> {
  const map = new Map<string, ChunkInfo[]>();
  if (!attemptIds.length) return map;
  const rows = await db.mockAudio.findMany({ where: { attemptId: { in: attemptIds } }, orderBy: [{ attemptId: "asc" }, { seq: "asc" }], select: { id: true, attemptId: true, seq: true, bytes: true, createdAt: true } });
  for (const { attemptId, ...r } of rows) map.set(attemptId, [...(map.get(attemptId) ?? []), r]);
  return map;
}

// Copies enregistrées, les plus récentes d'abord, avec leurs tranches (sans l'audio).
export async function recentRecordings(limit = 50) {
  const attempts = await db.mockAttempt.findMany({
    where: { audio: { some: {} } }, orderBy: { startedAt: "desc" }, take: limit,
    select: { id: true, startedAt: true, user: { select: { email: true } }, mockExam: { select: { titleFr: true } } },
  });
  const chunks = await audioByAttempt(attempts.map((a) => a.id));
  return attempts.map((a) => ({ ...a, chunks: chunks.get(a.id) ?? [] }));
}

export const audioChunk =(id: string) => db.mockAudio.findUnique({ where: { id }, select: { data: true, mime: true } });

export async function deleteAttemptAudio(adminId: string, attemptId: string): Promise<number> {
  const [{ count }] = await db.$transaction([
    db.mockAudio.deleteMany({ where: { attemptId } }),
    db.auditLog.create({ data: { actorId: adminId, action: "mock_audio_deleted", target: attemptId } }),
  ]);
  return count;
}

export async function purgeOldAudio(now = new Date()): Promise<number> {
  const { count } = await db.mockAudio.deleteMany({ where: { createdAt: { lt: new Date(now.getTime() - RETENTION_DAYS * 86_400_000) } } });
  return count;
}
