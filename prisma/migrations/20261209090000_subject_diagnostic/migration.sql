-- Diagnostic par matière : chaque session porte l'examen et la matière ; épreuves blanches rangées par matière.
ALTER TABLE "DiagnosticSession" ADD COLUMN "examCode" TEXT;
ALTER TABLE "DiagnosticSession" ADD COLUMN "subjectCode" TEXT;
ALTER TABLE "MockExam" ADD COLUMN "subjectCode" TEXT;
