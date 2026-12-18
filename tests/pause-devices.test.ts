// Pause d'une épreuve (chrono rendu, plafond) et relevés d'appareil (accord obligatoire, marque, un par jour).
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { brandOf, browserOf, osOf, recordDevice } from "@/server/devices";
import { MAX_PAUSE_SEC, setMockPause, startMock } from "@/server/mock";

describe("marque, système et navigateur", () => {
  it("reconnaît les téléphones courants au Cameroun", () => {
    expect(brandOf("SM-A125F", "")).toBe("Samsung");
    expect(brandOf("TECNO KG5", "")).toBe("Tecno");
    expect(brandOf("Infinix X6511", "")).toBe("Infinix");
    expect(brandOf(undefined, "Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X)")).toBe("Apple");
    expect(brandOf("K", "Mozilla/5.0 (Linux; Android 10; K)")).toBeNull();
  });
  it("lit le système et le navigateur", () => {
    expect(osOf({ platform: "Android", platformVersion: "13.0.0", ua: "" })).toBe("Android 13");
    expect(osOf({ ua: "Mozilla/5.0 (Linux; Android 10; K) Chrome/120" })).toBe("Android 10");
    expect(browserOf("Mozilla/5.0 (Linux; Android 10; K) Chrome/120.0 Mobile Safari/537.36")).toBe("Chrome 120");
    expect(browserOf("Mozilla/5.0 Opera Mini/45.1")).toBe("Opera Mini 45");
  });
});

describe.skipIf(!process.env.DATABASE_URL)("pause d'épreuve et relevés", () => {
  const ids: string[] = [];
  const newUser = async (deviceOptIn = false) => {
    const u = await db.user.create({ data: { email: `pause-${randomUUID()}@prepa.test`, consentAt: new Date(), deviceOptIn } });
    ids.push(u.id);
    return u.id;
  };
  afterAll(async () => {
    await db.user.deleteMany({ where: { id: { in: ids } } });
  });

  it("arrête le chrono pendant la pause, dans la limite du plafond", async () => {
    const userId = await newUser();
    const t0 = new Date();
    const started = await startMock(userId, "mock-demo-ensp", "fr", t0);
    const p = await setMockPause(userId, started.attemptId, true, t0);
    expect(p.paused).toBe(true);
    // 5 minutes de pause : la fin recule de 5 minutes.
    const r = await setMockPause(userId, started.attemptId, false, new Date(t0.getTime() + 5 * 60_000));
    expect(r.paused).toBe(false);
    expect(r.deadline.getTime() - started.deadline.getTime()).toBe(5 * 60_000);
    expect(r.pauseLeftSec).toBe(MAX_PAUSE_SEC - 5 * 60);
    // Pause trop longue : seul le plafond est rendu.
    const t1 = new Date(t0.getTime() + 6 * 60_000);
    await setMockPause(userId, started.attemptId, true, t1);
    const capped = await setMockPause(userId, started.attemptId, false, new Date(t1.getTime() + 25 * 60_000));
    expect(capped.deadline.getTime() - started.deadline.getTime()).toBe(MAX_PAUSE_SEC * 1000);
    expect(capped.pauseLeftSec).toBe(0);
    // Recharger la page reprend la même copie.
    expect((await startMock(userId, "mock-demo-ensp", "fr", t1)).attemptId).toBe(started.attemptId);
  });

  it("audience non nominative sans accord, modèle et position seulement avec accord, un par jour", async () => {
    const input = { ua: "Mozilla/5.0 (Linux; Android 13; SM-A135F) Chrome/120.0 Mobile", model: "SM-A135F", lat: 4.05123, lng: 9.76789, connection: "3g" as const };
    // Sans accord : relevé enregistré mais ni modèle précis ni position.
    const anon = await newUser(false);
    expect(await recordDevice(anon, input, { city: "Douala" })).toBe(true);
    expect(await recordDevice(anon, input, { city: "Douala" })).toBe(false); // un par jour et par appareil
    expect(await db.deviceSnapshot.findFirstOrThrow({ where: { userId: anon } })).toMatchObject({ brand: null, os: "Android 13", city: "Douala", model: null, lat: null, lng: null, deviceType: "mobile" });
    // Avec accord : modèle et position gardés.
    const userId = await newUser(true);
    expect(await recordDevice(userId, input, { city: "Douala" })).toBe(true);
    expect(await recordDevice(userId, input, { city: "Douala" })).toBe(false);
    expect(await db.deviceSnapshot.findFirstOrThrow({ where: { userId } })).toMatchObject({ brand: "Samsung", os: "Android 13", city: "Douala", model: "SM-A135F", lat: 4.05, lng: 9.77, deviceType: "mobile" });
  });
});
