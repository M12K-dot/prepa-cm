// Monétisation de bout en bout, SasPay simulé (aucun appel réseau, aucun débit réel).
// Prérequis : base migrée et seed chargé (npm run db:seed).
import { createHmac, randomUUID } from "node:crypto";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { RateLimitError } from "@/lib/rate-limit";
import { assertExerciseQuota, currentPlan, QuotaError } from "@/server/billing";
import { startMock, submitMock } from "@/server/mock";
import { handleWebhook, periodEnd, reconcilePending, startCheckout, verifyPayment } from "@/server/payment";

it("une formule de 30 jours dure 1 mois calendaire", () => {
  expect(periodEnd(new Date("2027-01-31T10:00:00Z"), 30).toISOString()).toBe("2027-02-28T10:00:00.000Z");
  expect(periodEnd(new Date("2026-12-06T10:00:00Z"), 30).toISOString()).toBe("2027-01-06T10:00:00.000Z");
  expect(periodEnd(new Date("2026-12-06T10:00:00Z"), 7).toISOString()).toBe("2026-12-13T10:00:00.000Z");
});

const SECRET = "whsec_test_local";
const PHONE = "+237677000000";

// Faux SasPay : la création renvoie PENDING, /verify/ renvoie l'état réglé par le test.
let remote: { status: string; amount?: string } = { status: "PENDING" };
let counter = 0;
const fakeFetch = vi.fn(async (url: string) => {
  if (url.endsWith("/payments/softpay/")) return Response.json({ success: true, data: { id: `sp_${++counter}_${randomUUID()}`, status: "PENDING" } });
  const id = /payments\/([^/]+)\/verify/.exec(url)?.[1] ?? "";
  return Response.json({ success: true, data: { id: decodeURIComponent(id), currency: "XAF", ...remote } });
});

function signed(body: object): [string, string, string] {
  const raw = JSON.stringify(body);
  const ts = String(Math.floor(Date.now() / 1000));
  return [raw, createHmac("sha256", SECRET).update(`${ts}.${raw}`).digest("hex"), ts];
}

describe.skipIf(!process.env.DATABASE_URL)("paiement SasPay et limites d'usage", () => {
  const userIds: string[] = [];
  const newUser = async () => {
    const u = await db.user.create({ data: { email: `pay-${randomUUID()}@prepa.test`, name: "Awa Ngono", consentAt: new Date() } });
    userIds.push(u.id);
    return u.id;
  };

  beforeEach(() => {
    remote = { status: "PENDING" };
    vi.stubEnv("SASPAY_API_KEY", "sk_test_local");
    vi.stubEnv("SASPAY_WEBHOOK_SECRET", SECRET);
    vi.stubGlobal("fetch", fakeFetch);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });
  afterAll(async () => {
    await db.subscription.deleteMany({ where: { userId: { in: userIds } } });
    await db.payment.deleteMany({ where: { userId: { in: userIds } } });
    await db.user.deleteMany({ where: { id: { in: userIds } } });
  });

  it("reste en attente jusqu'à vérification, puis active l'abonnement une seule fois", async () => {
    const userId = await newUser();
    const p = await startCheckout(userId, { planCode: "ESSENTIEL", phone: PHONE, network: "MTN_MOMO" });
    expect(p).toMatchObject({ status: "PENDING", amountRequested: 3000 });
    expect(p.reference).toMatch(/^PCM-/);

    // Le client n'a pas encore validé : rien n'est activé.
    expect((await verifyPayment(p.id)).status).toBe("PENDING");
    expect((await currentPlan(userId)).plan.code).toBe("FREE");

    remote = { status: "SUCCESS", amount: "3000.00" };
    const ok = await verifyPayment(p.id);
    expect(ok).toMatchObject({ status: "SUCCESS", amountPaid: 3000 });
    const { plan, endsAt } = await currentPlan(userId);
    expect(plan.code).toBe("ESSENTIEL");
    const days = Math.round((endsAt!.getTime() - Date.now()) / 86_400_000);
    expect(days).toBeGreaterThanOrEqual(28); // 1 mois calendaire
    expect(days).toBeLessThanOrEqual(31);

    // Deuxième vérification et webhook rejoué : toujours un seul abonnement.
    await verifyPayment(p.id);
    const event = { event: "payment.success", data: { id: p.providerPaymentId, status: "SUCCESS" } };
    expect(await handleWebhook(...signed(event))).toBe("processed");
    expect(await handleWebhook(...signed(event))).toBe("duplicate");
    expect(await db.subscription.count({ where: { userId } })).toBe(1);

    // Formule payante : la limite gratuite de 3 exercices ne s'applique plus.
    await expect(assertExerciseQuota(userId)).resolves.toBeUndefined();
  });

  it("n'active pas d'abonnement si le montant débité est inférieur au prix", async () => {
    const userId = await newUser();
    const p = await startCheckout(userId, { planCode: "ESSENTIEL", phone: PHONE, network: "ORANGE_MONEY" });
    remote = { status: "SUCCESS", amount: "2000.00" };
    expect(await verifyPayment(p.id)).toMatchObject({ status: "SUCCESS", amountPaid: 2000 });
    expect(await db.subscription.count({ where: { userId } })).toBe(0);
    expect(await db.auditLog.count({ where: { action: "payment_underpaid", target: p.id } })).toBe(1);
  });

  it("marque l'échec renvoyé par SasPay", async () => {
    const userId = await newUser();
    const p = await startCheckout(userId, { planCode: "PREMIUM", phone: PHONE, network: "MTN_MOMO" });
    remote = { status: "CANCELLED" };
    expect((await verifyPayment(p.id)).status).toBe("FAILED");
    expect((await currentPlan(userId)).plan.code).toBe("FREE");
  });

  it("refuse un webhook mal signé", async () => {
    const [raw, , ts] = signed({ event: "payment.success", data: { id: "sp_x" } });
    await expect(handleWebhook(raw, "00".repeat(32), ts)).rejects.toThrow("bad_signature");
  });

  it("acquitte la sonde webhook.test de SasPay sans signature ni traitement", async () => {
    expect(await handleWebhook(JSON.stringify({ event: "webhook.test" }), null, null)).toBe("test");
    expect(await handleWebhook("{}", null, null, "webhook.test")).toBe("test");
  });

  it("le rapprochement classe en échec les paiements en attente depuis plus de 48 h", async () => {
    const userId = await newUser();
    const p = await startCheckout(userId, { planCode: "ESSENTIEL", phone: PHONE, network: "MTN_MOMO" });
    await db.payment.update({ where: { id: p.id }, data: { createdAt: new Date(Date.now() - 3 * 86_400_000) } });
    const r = await reconcilePending();
    expect(r.expired).toBeGreaterThanOrEqual(1);
    expect((await db.payment.findUniqueOrThrow({ where: { id: p.id } })).status).toBe("FAILED");
  });

  it("un paiement validé tard sur le téléphone est vérifié avant d'être classé en échec", async () => {
    const userId = await newUser();
    const p = await startCheckout(userId, { planCode: "ESSENTIEL", phone: PHONE, network: "MTN_MOMO" });
    await db.payment.update({ where: { id: p.id }, data: { createdAt: new Date(Date.now() - 3 * 86_400_000) } });
    remote = { status: "SUCCESS", amount: "3000.00" };
    await reconcilePending();
    expect((await db.payment.findUniqueOrThrow({ where: { id: p.id } })).status).toBe("SUCCESS");
    expect((await currentPlan(userId)).plan.code).toBe("ESSENTIEL");
  });

  it("limite les tentatives de paiement à 5 par heure", async () => {
    const userId = await newUser();
    for (let i = 0; i < 5; i++) await startCheckout(userId, { planCode: "ESSENTIEL", phone: PHONE, network: "MTN_MOMO" });
    await expect(startCheckout(userId, { planCode: "ESSENTIEL", phone: PHONE, network: "MTN_MOMO" })).rejects.toBeInstanceOf(RateLimitError);
  });

  it("formule gratuite : 3 exercices par jour et 1 épreuve blanche par mois", async () => {
    const userId = await newUser();
    const exercise = await db.exercise.findFirstOrThrow();
    await db.attempt.createMany({
      data: [1, 2, 3].map(() => ({ clientId: randomUUID(), userId, exerciseId: exercise.id, context: "PLAN" as const, answer: "x", isCorrect: false, timeSpentSec: 10, answeredAt: new Date() })),
    });
    await expect(assertExerciseQuota(userId)).rejects.toBeInstanceOf(QuotaError);

    const first = await startMock(userId, "mock-ensp-1", "fr");
    await submitMock(userId, first.attemptId, {}, "fr");
    await expect(startMock(userId, "mock-ensp-1", "fr")).rejects.toBeInstanceOf(QuotaError);
  });
});
