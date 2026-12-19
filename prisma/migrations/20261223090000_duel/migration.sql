-- CreateEnum
CREATE TYPE "DuelMode" AS ENUM ('ASYNC', 'LIVE');

-- CreateEnum
CREATE TYPE "DuelStatus" AS ENUM ('PENDING', 'ACTIVE', 'COMPLETED', 'DECLINED', 'EXPIRED');

-- CreateTable
CREATE TABLE "Duel" (
    "id" TEXT NOT NULL,
    "mode" "DuelMode" NOT NULL,
    "examCode" TEXT NOT NULL,
    "subjectCode" TEXT NOT NULL,
    "inviteCode" TEXT NOT NULL,
    "status" "DuelStatus" NOT NULL DEFAULT 'PENDING',
    "exerciseIds" TEXT[],
    "challengerId" TEXT NOT NULL,
    "challengerAnswers" JSONB,
    "challengerScore" DOUBLE PRECISION,
    "challengerProgress" INTEGER NOT NULL DEFAULT 0,
    "challengerFinishedAt" TIMESTAMP(3),
    "opponentId" TEXT,
    "opponentAnswers" JSONB,
    "opponentScore" DOUBLE PRECISION,
    "opponentProgress" INTEGER NOT NULL DEFAULT 0,
    "opponentFinishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Duel_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Duel_inviteCode_key" ON "Duel"("inviteCode");

-- CreateIndex
CREATE INDEX "Duel_challengerId_createdAt_idx" ON "Duel"("challengerId", "createdAt");

-- CreateIndex
CREATE INDEX "Duel_opponentId_createdAt_idx" ON "Duel"("opponentId", "createdAt");

-- CreateIndex
CREATE INDEX "Duel_status_expiresAt_idx" ON "Duel"("status", "expiresAt");

-- AddForeignKey
ALTER TABLE "Duel" ADD CONSTRAINT "Duel_challengerId_fkey" FOREIGN KEY ("challengerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Duel" ADD CONSTRAINT "Duel_opponentId_fkey" FOREIGN KEY ("opponentId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

