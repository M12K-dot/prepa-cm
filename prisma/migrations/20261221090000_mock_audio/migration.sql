-- Enregistrement micro des épreuves blanches (supprimé après 30 jours)
CREATE TABLE "MockAudio" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "seq" INTEGER NOT NULL,
    "mime" TEXT NOT NULL,
    "data" BYTEA NOT NULL,
    "bytes" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "MockAudio_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "MockAudio_attemptId_seq_key" ON "MockAudio"("attemptId", "seq");
CREATE INDEX "MockAudio_createdAt_idx" ON "MockAudio"("createdAt");
ALTER TABLE "MockAudio" ADD CONSTRAINT "MockAudio_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "MockAttempt"("id") ON DELETE CASCADE ON UPDATE CASCADE;