-- Formation sur épreuve déposée (feature premium, sans IA) : quota, job OCR+correspondance, photos déposées.

-- CreateEnum
CREATE TYPE "FormationStatus" AS ENUM ('PENDING', 'READING', 'MATCHING', 'READY', 'FAILED');

-- AlterTable
ALTER TABLE "Plan" ADD COLUMN "monthlyFormationCap" INTEGER;

-- CreateTable
CREATE TABLE "FormationJob" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "FormationStatus" NOT NULL DEFAULT 'PENDING',
    "result" JSONB,
    "error" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FormationJob_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UploadedPaper" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "mime" TEXT NOT NULL,
    "data" BYTEA NOT NULL,
    "bytes" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UploadedPaper_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "FormationJob_userId_createdAt_idx" ON "FormationJob"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "UploadedPaper_userId_createdAt_idx" ON "UploadedPaper"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "UploadedPaper_jobId_idx" ON "UploadedPaper"("jobId");

-- AddForeignKey
ALTER TABLE "FormationJob" ADD CONSTRAINT "FormationJob_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UploadedPaper" ADD CONSTRAINT "UploadedPaper_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UploadedPaper" ADD CONSTRAINT "UploadedPaper_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "FormationJob"("id") ON DELETE CASCADE ON UPDATE CASCADE;
