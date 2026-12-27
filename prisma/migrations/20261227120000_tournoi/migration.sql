-- CreateEnum
CREATE TYPE "TournamentStatus" AS ENUM ('PENDING', 'ACTIVE', 'COMPLETED', 'EXPIRED');

-- CreateTable
CREATE TABLE "Tournament" (
    "id" TEXT NOT NULL,
    "examCode" TEXT NOT NULL,
    "subjectCode" TEXT NOT NULL,
    "inviteCode" TEXT NOT NULL,
    "open" BOOLEAN NOT NULL DEFAULT true,
    "status" "TournamentStatus" NOT NULL DEFAULT 'PENDING',
    "size" INTEGER NOT NULL DEFAULT 8,
    "seed" TEXT NOT NULL,
    "exerciseIds" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "creatorId" TEXT NOT NULL,

    CONSTRAINT "Tournament_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TournamentSeat" (
    "tournamentId" TEXT NOT NULL,
    "index" INTEGER NOT NULL,
    "userId" TEXT,
    "scores" JSONB,
    "answers" JSONB,

    CONSTRAINT "TournamentSeat_pkey" PRIMARY KEY ("tournamentId","index")
);

-- CreateIndex
CREATE UNIQUE INDEX "Tournament_inviteCode_key" ON "Tournament"("inviteCode");

-- CreateIndex
CREATE INDEX "Tournament_creatorId_createdAt_idx" ON "Tournament"("creatorId", "createdAt");

-- CreateIndex
CREATE INDEX "Tournament_status_expiresAt_idx" ON "Tournament"("status", "expiresAt");

-- CreateIndex
CREATE INDEX "Tournament_open_status_subjectCode_idx" ON "Tournament"("open", "status", "subjectCode");

-- CreateIndex
CREATE INDEX "TournamentSeat_userId_idx" ON "TournamentSeat"("userId");

-- AddForeignKey
ALTER TABLE "Tournament" ADD CONSTRAINT "Tournament_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentSeat" ADD CONSTRAINT "TournamentSeat_tournamentId_fkey" FOREIGN KEY ("tournamentId") REFERENCES "Tournament"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TournamentSeat" ADD CONSTRAINT "TournamentSeat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

