-- Calendrier de l'élève : dates d'examen, de séquence ou autres.
CREATE TYPE "EventKind" AS ENUM ('EXAM', 'SEQUENCE', 'OTHER');

CREATE TABLE "StudentEvent" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" "EventKind" NOT NULL,
    "title" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StudentEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "StudentEvent_userId_date_idx" ON "StudentEvent"("userId", "date");

ALTER TABLE "StudentEvent" ADD CONSTRAINT "StudentEvent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
