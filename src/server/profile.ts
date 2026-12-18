import { randomInt } from "node:crypto";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { isClassName } from "@/lib/classes";
import { db } from "@/lib/db";

const ANIMALS = ["Lion", "Aigle", "Panthere", "Gazelle", "Elephant", "Faucon", "Buffle", "Guepard", "Hippo", "Girafe", "Zebre", "Okapi"];
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans 0/O/1/I

export const randomCode = (n: number) => Array.from({ length: n }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join("");
export const newPseudonym = () => `${ANIMALS[randomInt(ANIMALS.length)]}-${randomCode(4)}`;

export const profileSchema = z.object({
  targetExam: z.string().min(2).max(40),
  className: z.string().trim().refine(isClassName).optional(),
  city: z.string().trim().min(2).max(60),
  examDate: z.coerce.date().optional(),
});
export type ProfileInput = z.infer<typeof profileSchema>;

// Tout le catalogue est proposé ; « ready » dit si le diagnostic de l'examen a déjà du contenu.
export async function availableExams() {
  const [exams, topics] = await Promise.all([
    db.exam.findMany({ orderBy: [{ sortOrder: "asc" }, { code: "asc" }] }),
    db.topic.findMany({ where: { exercises: { some: { isDiagnostic: true } } }, select: { examCodes: true } }),
  ]);
  const ready = new Set(topics.flatMap((t) => t.examCodes));
  return exams.map((e) => ({ ...e, ready: ready.has(e.code) }));
}

export async function saveProfile(userId: string, input: ProfileInput) {
  const exam = await db.exam.findUnique({ where: { code: input.targetExam } });
  if (!exam) throw new Error("unknown_exam");
  const data = { track: exam.track, series: exam.series, className: input.className, targetExam: exam.code, city: input.city, examDate: input.examDate ?? exam.date };
  for (let i = 0; i < 5; i++) {
    try {
      return await db.studentProfile.upsert({ where: { userId }, update: data, create: { userId, ...data, pseudonym: newPseudonym(), parentCode: randomCode(8) } });
    } catch (e) {
      // collision de pseudonyme ou de code parent : on retente avec de nouveaux tirages
      if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")) throw e;
    }
  }
  throw new Error("pseudonym_exhausted");
}
