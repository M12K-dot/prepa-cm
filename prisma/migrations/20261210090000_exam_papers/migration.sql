-- Sujets type examen et épreuves de séquence : épreuves structurées (parties, énoncés communs), questions hors banque.
ALTER TYPE "ExerciseSource" ADD VALUE 'PAPER';
ALTER TABLE "MockExam" ADD COLUMN "kind" TEXT NOT NULL DEFAULT 'SUBJECT';
ALTER TABLE "MockExam" ADD COLUMN "sequence" INTEGER;
ALTER TABLE "MockExam" ADD COLUMN "sections" JSONB;
