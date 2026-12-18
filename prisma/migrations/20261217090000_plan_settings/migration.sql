-- Formules réglées par l'admin : accroche, avantages en plus, badge « Recommandé ».
ALTER TABLE "Plan" ADD COLUMN "pitchFr" TEXT;
ALTER TABLE "Plan" ADD COLUMN "pitchEn" TEXT;
ALTER TABLE "Plan" ADD COLUMN "extrasFr" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Plan" ADD COLUMN "extrasEn" TEXT[] DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Plan" ADD COLUMN "recommended" BOOLEAN NOT NULL DEFAULT false;
UPDATE "Plan" SET "recommended" = true WHERE "code" = 'ESSENTIEL';
