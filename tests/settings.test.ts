// Clés SasPay saisies à l'écran : chiffrées en base, prioritaires sur l'env, jamais dans le journal. Prérequis : base migrée.
import { randomBytes, randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { getSecret, secretSchema, secretStatuses, setSecret } from "@/server/settings";

describe.skipIf(!process.env.DATABASE_URL)("réglages : clés de paiement", () => {
  process.env.ENCRYPTION_KEY ||= randomBytes(32).toString("base64");
  const KEY = "SASPAY_WEBHOOK_SECRET" as const;
  let adminId = "";
  let before: { value: string; updatedBy: string | null } | null = null;

  afterAll(async () => {
    await db.appSetting.deleteMany({ where: { key: KEY } });
    if (before) await db.appSetting.create({ data: { key: KEY, ...before } });
    await db.auditLog.deleteMany({ where: { actorId: adminId } });
    await db.user.deleteMany({ where: { id: adminId } });
  });

  it("enregistre chiffré, prime sur l'env et masque la valeur", async () => {
    before = await db.appSetting.findUnique({ where: { key: KEY }, select: { value: true, updatedBy: true } });
    adminId = (await db.user.create({ data: { email: `set-${randomUUID()}@prepa.test`, name: "Admin", role: "ADMIN", consentAt: new Date() } })).id;
    process.env[KEY] = "valeur-env-ignoree";
    await setSecret(adminId, secretSchema.parse({ key: KEY, value: "whsec_essai_1234" }));
    const row = await db.appSetting.findUniqueOrThrow({ where: { key: KEY } });
    expect(row.value).not.toContain("whsec_essai");
    expect(await getSecret(KEY)).toBe("whsec_essai_1234");
    expect((await secretStatuses()).find((s) => s.key === KEY)).toMatchObject({ source: "screen", hint: "…1234" });
    const log = await db.auditLog.findFirstOrThrow({ where: { actorId: adminId, action: "secret_updated" } });
    expect(JSON.stringify(log)).not.toContain("whsec_essai");
    delete process.env[KEY];
  });

  it("refuse une clé vide, courte ou avec espaces", () => {
    expect(secretSchema.safeParse({ key: KEY, value: "court" }).success).toBe(false);
    expect(secretSchema.safeParse({ key: KEY, value: "avec espace 123" }).success).toBe(false);
    expect(secretSchema.safeParse({ key: "AUTRE", value: "abcdefghij" }).success).toBe(false);
  });
});
