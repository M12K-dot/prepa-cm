import { z } from "zod";
import { db } from "@/lib/db";
import { dayInDouala, daysBetween } from "@/lib/learning";

export const MAX_EVENTS = 100;

// Repères de l'année scolaire 2026-2027 (MINESEC). Indicatifs : chaque établissement fixe ses dates de séquence.
// Rentrée le 7 sept. 2026 ; deux séquences par trimestre. Source : décision commune MINEDUB/MINESEC, presse (sept.-oct. 2026).
export const SCHOOL_YEAR = [
  { key: "t1", from: "2026-09-07", to: "2026-12-11", sequences: [1, 2] },
  { key: "t2", from: "2027-01-04", to: "2027-04-02", sequences: [3, 4] },
  { key: "t3", from: "2027-04-12", to: "2027-06-11", sequences: [5, 6] },
] as const;

export const eventSchema = z.object({
  kind: z.enum(["EXAM", "SEQUENCE", "OTHER"]),
  title: z.string().trim().min(1).max(80),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).transform((d) => new Date(`${d}T00:00:00.000Z`)).refine((d) => !Number.isNaN(d.getTime()) && d.getUTCFullYear() >= 2020 && d.getUTCFullYear() <= 2100),
});
export type EventInput = z.output<typeof eventSchema>;

export class TooManyEvents extends Error {}

export async function addEvent(userId: string, input: EventInput) {
  if ((await db.studentEvent.count({ where: { userId } })) >= MAX_EVENTS) throw new TooManyEvents();
  return db.studentEvent.create({ data: { userId, ...input } });
}

// deleteMany filtré par userId : un élève ne peut pas effacer la date d'un autre.
export async function deleteEvent(userId: string, id: string): Promise<boolean> {
  return (await db.studentEvent.deleteMany({ where: { id, userId } })).count > 0;
}

// Dates à venir (et du jour) de l'élève, plus la date officielle de son examen cible.
export async function calendarOverview(userId: string, now = new Date()) {
  const today = dayInDouala(now);
  const [events, profile] = await Promise.all([
    db.studentEvent.findMany({ where: { userId }, orderBy: [{ date: "asc" }, { createdAt: "asc" }] }),
    db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true, examDate: true } }),
  ]);
  const exam = profile?.targetExam ? await db.exam.findUnique({ where: { code: profile.targetExam }, select: { code: true, nameFr: true, nameEn: true, date: true } }) : null;
  const withDays = <T extends { date: Date }>(e: T) => ({ ...e, daysLeft: daysBetween(today, e.date) });
  return {
    upcoming: events.filter((e) => e.date >= today).map(withDays),
    past: events.filter((e) => e.date < today).reverse(),
    official: exam?.date ? withDays({ ...exam, date: exam.date }) : null,
    profileDate: profile?.examDate ?? null,
  };
}
