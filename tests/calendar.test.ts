// Calendrier de l'élève : validation, tri à venir / passé, compte à rebours, cloisonnement entre élèves.
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { addEvent, calendarOverview, deleteEvent, eventSchema } from "@/server/calendar";

describe("validation d'une date du calendrier", () => {
  it("accepte une séquence datée et refuse un titre vide ou une date mal formée", () => {
    expect(eventSchema.parse({ kind: "SEQUENCE", title: "  Séquence 2 – Maths ", date: "2027-01-20" })).toMatchObject({ title: "Séquence 2 – Maths", date: new Date("2027-01-20T00:00:00Z") });
    expect(eventSchema.safeParse({ kind: "SEQUENCE", title: " ", date: "2027-01-20" }).success).toBe(false);
    expect(eventSchema.safeParse({ kind: "EXAM", title: "BEPC", date: "20/01/2027" }).success).toBe(false);
    expect(eventSchema.safeParse({ kind: "PARTY", title: "x", date: "2027-01-20" }).success).toBe(false);
  });
});

describe.skipIf(!process.env.DATABASE_URL)("calendrier de l'élève", () => {
  const ids: string[] = [];
  const newUser = async () => {
    const u = await db.user.create({ data: { email: `cal-${randomUUID()}@prepa.test`, consentAt: new Date() } });
    ids.push(u.id);
    return u.id;
  };
  afterAll(async () => { await db.user.deleteMany({ where: { id: { in: ids } } }); });

  it("trie les dates, compte les jours et sépare le passé", async () => {
    const userId = await newUser();
    const now = new Date("2027-01-10T12:00:00Z");
    await addEvent(userId, eventSchema.parse({ kind: "EXAM", title: "BEPC", date: "2027-05-31" }));
    await addEvent(userId, eventSchema.parse({ kind: "SEQUENCE", title: "Séquence 3", date: "2027-01-20" }));
    await addEvent(userId, eventSchema.parse({ kind: "SEQUENCE", title: "Séquence 2", date: "2026-11-20" }));
    const o = await calendarOverview(userId, now);
    expect(o.upcoming.map((e) => [e.title, e.daysLeft])).toEqual([["Séquence 3", 10], ["BEPC", 141]]);
    expect(o.past.map((e) => e.title)).toEqual(["Séquence 2"]);
  });

  it("n'efface pas la date d'un autre élève", async () => {
    const [owner, other] = [await newUser(), await newUser()];
    const e = await addEvent(owner, eventSchema.parse({ kind: "OTHER", title: "Révision", date: "2027-02-01" }));
    expect(await deleteEvent(other, e.id)).toBe(false);
    expect(await deleteEvent(owner, e.id)).toBe(true);
  });
});
