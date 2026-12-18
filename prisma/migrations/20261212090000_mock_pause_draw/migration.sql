-- Copie d'épreuve : questions tirées pour la copie, pause (chrono arrêté).
ALTER TABLE "MockAttempt" ADD COLUMN "exerciseIds" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "MockAttempt" ADD COLUMN "pausedAt" TIMESTAMP(3);
ALTER TABLE "MockAttempt" ADD COLUMN "pausedSec" INTEGER NOT NULL DEFAULT 0;
