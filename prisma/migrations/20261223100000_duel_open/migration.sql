-- AlterTable
ALTER TABLE "Duel" ADD COLUMN     "open" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE INDEX "Duel_open_status_subjectCode_mode_idx" ON "Duel"("open", "status", "subjectCode", "mode");

