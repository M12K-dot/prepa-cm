-- AlterTable
ALTER TABLE "User" ADD COLUMN     "deletedAt" TIMESTAMP(3),
ADD COLUMN     "remindersOptIn" BOOLEAN NOT NULL DEFAULT false;

