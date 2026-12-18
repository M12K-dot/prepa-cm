-- Cours structurés, sources, programme officiel, progression de leçon et révision des flashcards.
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT', 'TO_CHECK', 'IN_REVIEW', 'VALIDATED', 'PUBLISHED', 'NEEDS_UPDATE');

-- La table Lesson n'a jamais été remplie : on la recrée au nouveau format.
DROP TABLE "Lesson";
CREATE TABLE "Lesson" (
    "id" TEXT NOT NULL,
    "topicId" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'fr',
    "title" TEXT NOT NULL,
    "chapter" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 1,
    "level" TEXT NOT NULL,
    "series" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "examCodes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
    "durationMin" INTEGER NOT NULL DEFAULT 30,
    "objectives" JSONB NOT NULL,
    "competences" JSONB NOT NULL,
    "prerequisites" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "syllabusRefs" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "sourceIds" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "blocks" JSONB NOT NULL,
    "contentHash" TEXT NOT NULL,
    "reviewNote" TEXT,
    "publishedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Lesson_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "Lesson_slug_key" ON "Lesson"("slug");
CREATE INDEX "Lesson_topicId_status_order_idx" ON "Lesson"("topicId", "status", "order");
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Topic" ADD COLUMN "prereqCodes" TEXT[] DEFAULT ARRAY[]::TEXT[];

ALTER TABLE "Exercise" ADD COLUMN "hint" TEXT,
ADD COLUMN "lessonId" TEXT,
ADD COLUMN "lessonRole" TEXT;
CREATE INDEX "Exercise_lessonId_idx" ON "Exercise"("lessonId");
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "Source" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "chapter" TEXT,
    "type" TEXT NOT NULL,
    "consultedAt" TIMESTAMP(3) NOT NULL,
    "reliability" TEXT NOT NULL,
    "terms" TEXT NOT NULL,
    CONSTRAINT "Source_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "SyllabusItem" (
    "code" TEXT NOT NULL,
    "syllabusId" TEXT NOT NULL,
    "locale" TEXT NOT NULL,
    "examCodes" TEXT[],
    "subjectCode" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "chapter" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "topicCodes" TEXT[],
    "official" BOOLEAN NOT NULL,
    "sourceIds" TEXT[],
    CONSTRAINT "SyllabusItem_pkey" PRIMARY KEY ("code")
);

CREATE TABLE "LessonProgress" (
    "userId" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "lastBlock" INTEGER NOT NULL DEFAULT 0,
    "completedAt" TIMESTAMP(3),
    "quizScore" DOUBLE PRECISION,
    "favorite" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT NOT NULL DEFAULT '',
    "highlights" JSONB NOT NULL DEFAULT '[]',
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "LessonProgress_pkey" PRIMARY KEY ("userId","lessonId")
);
CREATE INDEX "LessonProgress_userId_updatedAt_idx" ON "LessonProgress"("userId", "updatedAt");
ALTER TABLE "LessonProgress" ADD CONSTRAINT "LessonProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonProgress" ADD CONSTRAINT "LessonProgress_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "CardReview" (
    "userId" TEXT NOT NULL,
    "cardKey" TEXT NOT NULL,
    "lessonId" TEXT NOT NULL,
    "reps" INTEGER NOT NULL DEFAULT 0,
    "ease" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    "intervalDays" INTEGER NOT NULL DEFAULT 0,
    "dueAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "CardReview_pkey" PRIMARY KEY ("userId","cardKey")
);
CREATE INDEX "CardReview_userId_dueAt_idx" ON "CardReview"("userId", "dueAt");
ALTER TABLE "CardReview" ADD CONSTRAINT "CardReview_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;