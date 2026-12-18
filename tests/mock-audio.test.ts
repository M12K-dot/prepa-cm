// Micro des épreuves : seul l'élève de la copie envoie, pas après le rendu (+5 min), purge à 30 jours. Prérequis : base migrée et seed chargé.
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { AudioRefused, audioByAttempt, purgeOldAudio, saveAudioChunk } from "@/server/mock-audio";

describe.skipIf(!process.env.DATABASE_URL)("micro des épreuves", () => {
  const users: string[] = [];
  afterAll(async () => { await db.user.deleteMany({ where: { id: { in: users } } }); });

  it("stocke les tranches de l'élève et refuse les autres", async () => {
    const exam = await db.mockExam.findFirstOrThrow({ select: { id: true } });
    const mk = async () => (await db.user.create({ data: { email: `mic-${randomUUID()}@prepa.test`, name: "Élève", role: "STUDENT", consentAt: new Date() } })).id;
    const [owner, other] = [await mk(), await mk()];
    users.push(owner, other);
    const attempt = await db.mockAttempt.create({ data: { userId: owner, mockExamId: exam.id } });
    const audio = new Uint8Array([1, 2, 3, 4]);

    await saveAudioChunk(owner, attempt.id, 0, "audio/webm;codecs=opus", audio);
    await saveAudioChunk(owner, attempt.id, 1, "audio/webm", audio);
    expect((await audioByAttempt([attempt.id])).get(attempt.id)?.map((c) => c.seq)).toEqual([0, 1]);

    await expect(saveAudioChunk(other, attempt.id, 2, "audio/webm", audio)).rejects.toBeInstanceOf(AudioRefused);
    await expect(saveAudioChunk(owner, attempt.id, 2, "text/html", audio)).rejects.toBeInstanceOf(AudioRefused);
    await expect(saveAudioChunk(owner, attempt.id, -1, "audio/webm", audio)).rejects.toBeInstanceOf(AudioRefused);

    await db.mockAttempt.update({ where: { id: attempt.id }, data: { submittedAt: new Date(Date.now() - 10 * 60_000) } });
    await expect(saveAudioChunk(owner, attempt.id, 3, "audio/webm", audio)).rejects.toBeInstanceOf(AudioRefused);

    await purgeOldAudio(new Date(Date.now() + 31 * 86_400_000));
    expect((await audioByAttempt([attempt.id])).get(attempt.id)).toBeUndefined();
  });
});
