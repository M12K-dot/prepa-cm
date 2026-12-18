-- Phase 7 : catalogue complet, notions rattachées aux examens, nouveaux types de questions, copie interactive.

-- Nouvelles filières (classes intermédiaires, GCE) et nouveaux types de questions.
ALTER TYPE "ExamTrack" ADD VALUE 'CLASSE';
ALTER TYPE "ExamTrack" ADD VALUE 'GCE_O';
ALTER TYPE "ExamTrack" ADD VALUE 'GCE_A';

ALTER TYPE "ExerciseKind" ADD VALUE 'TRUE_FALSE';
ALTER TYPE "ExerciseKind" ADD VALUE 'MULTI';
ALTER TYPE "ExerciseKind" ADD VALUE 'CLOZE';
ALTER TYPE "ExerciseKind" ADD VALUE 'MATCH';
ALTER TYPE "ExerciseKind" ADD VALUE 'ORDER';
ALTER TYPE "ExerciseKind" ADD VALUE 'ESSAY';

ALTER TABLE "Attempt" ADD COLUMN "points" DOUBLE PRECISION;
ALTER TABLE "Exam" ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Exercise" ADD COLUMN "data" JSONB,
ADD COLUMN "figure" JSONB,
ADD COLUMN "points" DOUBLE PRECISION NOT NULL DEFAULT 1;
ALTER TABLE "MockAttempt" ADD COLUMN "details" JSONB,
ADD COLUMN "draft" JSONB;

-- Notions : on passe des filières aux examens, sans perdre le rattachement existant (le seed affine ensuite).
ALTER TABLE "Topic" ADD COLUMN "examCodes" TEXT[] DEFAULT ARRAY[]::TEXT[];
UPDATE "Topic" SET "examCodes" = ARRAY(
  SELECT DISTINCT code FROM unnest("tracks") AS t(track),
  LATERAL (VALUES
    (CASE t.track WHEN 'BEPC' THEN 'BEPC' WHEN 'PROBATOIRE' THEN 'PROBATOIRE_C' WHEN 'BAC' THEN 'BAC_C' WHEN 'CONCOURS' THEN 'ENSP' END)
  ) AS m(code)
  WHERE code IS NOT NULL
);
ALTER TABLE "Topic" DROP COLUMN "tracks";
