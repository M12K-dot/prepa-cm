// Incidents pendant une épreuve : comptés sur la copie en cours de l'élève, jamais sur celle d'un autre.
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { integrityReport, integrityTotal, recordIntegrity } from "@/server/integrity";
import { startMock, submitMock } from "@/server/mock";

describe.skipIf(!process.env.DATABASE_URL)("incidents d'épreuve", () => {
  const ids: string[] = [];
  const newUser = async () => {
    const u = await db.user.create({ data: { email: `integ-${randomUUID()}@prepa.test`, consentAt: new Date() } });
    ids.push(u.id);
    return u.id;
  };
  afterAll(async () => {
    await db.user.deleteMany({ where: { id: { in: ids } } });
  });

  it("compte les incidents et les montre à l'admin", async () => {
    const userId = await newUser();
    const { attemptId } = await startMock(userId, "mock-demo-ensp", "fr");
    expect(await recordIntegrity(userId, attemptId, "paste")).toBe(true);
    await recordIntegrity(userId, attemptId, "paste");
    await recordIntegrity(userId, attemptId, "away");
    const row = (await integrityReport()).find((r) => r.id === attemptId);
    expect(row?.integrity).toMatchObject({ paste: 2, away: 1 });
    expect(integrityTotal(row?.integrity)).toBe(3);
  });

  it("refuse la copie d'un autre élève et une copie rendue", async () => {
    const owner = await newUser();
    const other = await newUser();
    const { attemptId } = await startMock(owner, "mock-demo-ensp", "fr");
    expect(await recordIntegrity(other, attemptId, "paste")).toBe(false);
    await submitMock(owner, attemptId, {}, "fr");
    expect(await recordIntegrity(owner, attemptId, "copy")).toBe(false);
  });
});
