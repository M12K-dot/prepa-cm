// Phase 4 : suivi parent, administration, droits sur les données, synchro hors ligne, notifications.
// WhatsApp et SMS sont simulés (aucun message réel). Prérequis : base migrée et seed chargé.
import { randomBytes, randomUUID } from "node:crypto";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { RateLimitError } from "@/lib/rate-limit";
import { accountInfo, deleteAccount, exportUserData, savePhone } from "@/server/account";
import { planSchema, revenueStats, updatePlan } from "@/server/admin";
import { dispatchNotification, queueDailyReminders, smsText } from "@/server/notify";
import { childReport, InvalidParentCode, linkChild } from "@/server/parent";
import { OfflineNotAllowed, syncAttempts } from "@/server/sync";

const PHONE = "+237677000001";

describe.skipIf(!process.env.DATABASE_URL)("phase 4", () => {
  const userIds: string[] = [];
  const newUser = async (role: "STUDENT" | "PARENT" | "ADMIN" = "STUDENT") => {
    const u = await db.user.create({ data: { email: `p4-${randomUUID()}@prepa.test`, name: "Awa Ngono", role, consentAt: new Date() } });
    userIds.push(u.id);
    return u.id;
  };
  const newStudent = async () => {
    const id = await newUser();
    const code = randomBytes(5).toString("hex").toUpperCase().slice(0, 8);
    await db.studentProfile.create({ data: { userId: id, track: "CONCOURS", targetExam: "ENSP", city: "Douala", examDate: new Date(Date.now() + 60 * 86_400_000), pseudonym: `T-${randomUUID()}`, parentCode: code } });
    return { id, code };
  };
  const subscribe = (userId: string, planCode: string) =>
    db.subscription.create({ data: { userId, planCode, startsAt: new Date(Date.now() - 1000), endsAt: new Date(Date.now() + 30 * 86_400_000) } });
  const taskFor = async (userId: string) => {
    const exercise = await db.exercise.findFirstOrThrow({ where: { isDiagnostic: false } });
    const plan = await db.studyPlan.create({ data: { userId, startDate: new Date(), examDate: new Date(Date.now() + 60 * 86_400_000) } });
    return db.planTask.create({ data: { planId: plan.id, day: new Date(new Date().toISOString().slice(0, 10)), topicId: exercise.topicId, exerciseId: exercise.id } });
  };

  beforeEach(() => {
    if (!process.env.ENCRYPTION_KEY) vi.stubEnv("ENCRYPTION_KEY", randomBytes(32).toString("base64"));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });
  afterAll(async () => {
    await db.subscription.deleteMany({ where: { userId: { in: userIds } } });
    await db.payment.deleteMany({ where: { userId: { in: userIds } } });
    await db.plan.update({ where: { code: "ESSENTIEL" }, data: { priceXaf: 3000 } });
    await db.user.deleteMany({ where: { id: { in: userIds } } });
  });

  describe("suivi parent", () => {
    it("lie un enfant par son code et refuse un code inconnu", async () => {
      const parent = await newUser("PARENT");
      const child = await newStudent();
      await expect(linkChild(parent, "ZZZZ9999")).rejects.toBeInstanceOf(InvalidParentCode);
      expect(await linkChild(parent, ` ${child.code.toLowerCase()} `)).toEqual({ childId: child.id });
      await linkChild(parent, child.code); // deuxième fois : sans erreur ni doublon
      expect(await db.parentLink.count({ where: { parentId: parent } })).toBe(1);
    });

    it("résumé pour la formule gratuite, détail par notion seulement en Premium", async () => {
      const parent = await newUser("PARENT");
      const child = await newStudent();
      await linkChild(parent, child.code);
      const free = await childReport(parent, child.id, "fr");
      expect(free).toMatchObject({ detailed: false, topics: [], mocks: [] });
      expect(free!.daysToExam).toBeGreaterThan(50);
      await subscribe(child.id, "PREMIUM");
      expect((await childReport(parent, child.id, "fr"))!.detailed).toBe(true);
    });

    it("un autre parent ne voit rien", async () => {
      const child = await newStudent();
      expect(await childReport(await newUser("PARENT"), child.id, "fr")).toBeNull();
    });

    it("limite les essais de code à 10 par heure", async () => {
      const parent = await newUser("PARENT");
      for (let i = 0; i < 10; i++) await expect(linkChild(parent, `BAD${i}CODE`)).rejects.toBeInstanceOf(InvalidParentCode);
      await expect(linkChild(parent, "BADXCODE")).rejects.toBeInstanceOf(RateLimitError);
    });
  });

  describe("administration", () => {
    it("compte le revenu du mois avec le montant encaissé", async () => {
      const before = await revenueStats();
      const userId = await newUser();
      await db.payment.create({ data: { reference: `T-${randomUUID()}`, userId, planCode: "PREMIUM", amountRequested: 8000, amountPaid: 7900, status: "SUCCESS", verifiedAt: new Date() } });
      const after = await revenueStats();
      expect(after.thisMonth - before.thisMonth).toBe(7900);
      expect(after.months).toHaveLength(6);
      expect(after.byPlan.find((p) => p.planCode === "PREMIUM")!.payments).toBe(before.byPlan.find((p) => p.planCode === "PREMIUM")!.payments + 1);
    });

    it("règle une formule, la trace, garde un seul badge ; la gratuite reste gratuite", async () => {
      const admin = await newUser("ADMIN");
      const input = async (code: string) => {
        const p = await db.plan.findUniqueOrThrow({ where: { code } });
        return planSchema.parse({ ...p, extrasFr: p.extrasFr.join("\n"), extrasEn: p.extrasEn.join("\n") });
      };
      const premium = await input("PREMIUM");
      try {
        await updatePlan(admin, { ...premium, priceXaf: 9000, monthlyMockCap: 10, recommended: true, extrasFr: ["Coaching"] });
        const after = await db.plan.findUniqueOrThrow({ where: { code: "PREMIUM" } });
        expect([after.priceXaf, after.monthlyMockCap, after.extrasFr]).toEqual([9000, 10, ["Coaching"]]);
        expect(await db.plan.count({ where: { recommended: true } })).toBe(1);
        const log = await db.auditLog.findFirstOrThrow({ where: { actorId: admin, action: "plan_updated" } });
        expect(log.meta).toMatchObject({ priceFrom: premium.priceXaf, priceTo: 9000 });
        await expect(updatePlan(admin, { ...(await input("FREE")), priceXaf: 500 })).rejects.toThrow("plan_price_invalid");
        await expect(updatePlan(admin, { ...premium, priceXaf: 50 })).rejects.toThrow("plan_price_invalid");
      } finally {
        const { code, ...restore } = premium;
        await db.plan.update({ where: { code }, data: restore });
        await db.plan.update({ where: { code: "ESSENTIEL" }, data: { recommended: true } });
      }
    });
  });

  describe("données personnelles", () => {
    it("chiffre le numéro et l'exporte en clair au seul titulaire", async () => {
      const { id } = await newStudent();
      await savePhone(id, PHONE, true);
      const row = await db.user.findUniqueOrThrow({ where: { id } });
      expect(row.phoneEnc).not.toContain("677");
      expect((await accountInfo(id)).phone).toBe(PHONE);
      const data = await exportUserData(id);
      expect(data).toMatchObject({ id, phone: PHONE, remindersOptIn: true });
      expect(JSON.stringify(data)).not.toMatch(/passwordHash|phoneEnc/);
    });

    it("sans paiement : suppression totale", async () => {
      const { id } = await newStudent();
      expect(await deleteAccount(id)).toBe("deleted");
      expect(await db.user.findUnique({ where: { id } })).toBeNull();
    });

    it("avec paiement : compte anonymisé, reçu gardé sans réponse brute du prestataire", async () => {
      const { id } = await newStudent();
      await savePhone(id, PHONE, true);
      const providerPaymentId = `sp_${randomUUID()}`;
      const pay = await db.payment.create({ data: { reference: `T-${randomUUID()}`, userId: id, planCode: "ESSENTIEL", providerPaymentId, amountRequested: 3000, amountPaid: 3000, status: "SUCCESS", lastResponse: { customer: { phone: PHONE } } } });
      await db.webhookEvent.create({ data: { provider: "SASPAY", eventId: `payment.success:${providerPaymentId}:SUCCESS`, payload: { customer: { phone: PHONE } } } });
      expect(await deleteAccount(id)).toBe("anonymized");
      const u = await db.user.findUniqueOrThrow({ where: { id } });
      expect(u).toMatchObject({ name: null, phoneEnc: null, passwordHash: null, remindersOptIn: false });
      expect(u.email).toMatch(/^deleted\+/);
      expect(u.deletedAt).not.toBeNull();
      expect(await db.studentProfile.findUnique({ where: { userId: id } })).toBeNull();
      expect(await db.payment.findUniqueOrThrow({ where: { id: pay.id } })).toMatchObject({ amountPaid: 3000, lastResponse: null });
      expect(await db.webhookEvent.count({ where: { eventId: { contains: providerPaymentId } } })).toBe(0);
    });
  });

  describe("synchro hors ligne", () => {
    it("refusée sans formule hors ligne", async () => {
      const { id } = await newStudent();
      const task = await taskFor(id);
      const items = [{ taskId: task.id, clientId: randomUUID(), answer: "a", timeSpentSec: 30, answeredAt: new Date() }];
      await expect(syncAttempts(id, { items }, "fr")).rejects.toBeInstanceOf(OfflineNotAllowed);
    });

    it("rejouer le même lot ne compte qu'une fois ; l'heure future est ramenée à maintenant", async () => {
      const { id } = await newStudent();
      await subscribe(id, "ESSENTIEL");
      const task = await taskFor(id);
      const now = new Date();
      const items = [{ taskId: task.id, clientId: randomUUID(), answer: "a", timeSpentSec: 40, answeredAt: new Date(now.getTime() + 86_400_000) }];
      const first = await syncAttempts(id, { items }, "fr", now);
      const again = await syncAttempts(id, { items }, "fr", now);
      expect(first[0].ok).toBe(true);
      expect(again).toEqual(first);
      const attempts = await db.attempt.findMany({ where: { userId: id } });
      expect(attempts).toHaveLength(1);
      expect(attempts[0].answeredAt.getTime()).toBe(now.getTime());
      expect((await db.planTask.findUniqueOrThrow({ where: { id: task.id } })).status).toBe("DONE");
    });

    it("une tâche déjà faite refuse une nouvelle réponse (pas de devinette par essais)", async () => {
      const { id } = await newStudent();
      await subscribe(id, "PREMIUM");
      const task = await taskFor(id);
      const item = () => ({ taskId: task.id, clientId: randomUUID(), answer: "a", timeSpentSec: 1, answeredAt: new Date() });
      expect((await syncAttempts(id, { items: [item()] }, "fr"))[0].ok).toBe(true);
      expect((await syncAttempts(id, { items: [item()] }, "fr"))[0]).toMatchObject({ ok: false, error: "rejected" });
    });

    it("une tâche d'un autre élève est rejetée", async () => {
      const { id } = await newStudent();
      await subscribe(id, "PREMIUM");
      const other = await newStudent();
      const task = await taskFor(other.id);
      const [r] = await syncAttempts(id, { items: [{ taskId: task.id, clientId: randomUUID(), answer: "a", timeSpentSec: 1, answeredAt: new Date() }] }, "fr");
      expect(r).toMatchObject({ ok: false, error: "rejected" });
    });
  });

  describe("notifications", () => {
    it("rappel du soir : une fois par jour, seulement avec consentement", async () => {
      const yes = await newStudent();
      const no = await newStudent();
      await savePhone(yes.id, PHONE, true);
      await savePhone(no.id, PHONE, false);
      await taskFor(yes.id);
      await taskFor(no.id);
      await queueDailyReminders();
      await queueDailyReminders();
      expect(await db.notification.count({ where: { userId: yes.id, template: "daily_reminder" } })).toBe(1);
      expect(await db.notification.count({ where: { userId: no.id } })).toBe(0);
    });

    it("WhatsApp d'abord, SMS en repli, jamais deux envois", async () => {
      const { id } = await newStudent();
      await savePhone(id, PHONE, true);
      vi.stubEnv("WHATSAPP_TOKEN", "wa_test");
      vi.stubEnv("WHATSAPP_PHONE_NUMBER_ID", "123");
      vi.stubEnv("SMS_API_URL", "https://sms.example.test/send");
      vi.stubEnv("SMS_API_KEY", "sms_test");
      const calls: { url: string; body: Record<string, unknown> }[] = [];
      vi.stubGlobal("fetch", vi.fn(async (url: string, init: RequestInit) => {
        calls.push({ url, body: JSON.parse(String(init.body)) });
        return new Response("{}", { status: url.includes("graph.facebook.com") ? 500 : 200 });
      }));
      const n = await db.notification.create({ data: { userId: id, channel: "WHATSAPP", template: "payment_success", payload: { plan: "Essentiel", date: "5 janvier 2027" } } });
      expect(await dispatchNotification(n.id)).toBe("SENT");
      expect(await dispatchNotification(n.id)).toBe("skipped");
      expect(calls).toHaveLength(2);
      expect(calls[0].body).toMatchObject({ messaging_product: "whatsapp", to: "237677000001", template: { name: "prepa_payment_success", language: { code: "fr" } } });
      expect(calls[1].body).toEqual({ to: PHONE, message: smsText("payment_success", "fr", { plan: "Essentiel", date: "5 janvier 2027" }) });
      expect(await db.notification.findUniqueOrThrow({ where: { id: n.id } })).toMatchObject({ status: "SENT", channel: "SMS" });
    });

    it("sans fournisseur configuré : échec tracé, sans exception", async () => {
      const { id } = await newStudent();
      await savePhone(id, PHONE, true);
      vi.stubEnv("WHATSAPP_TOKEN", "");
      vi.stubEnv("SMS_API_URL", "");
      const n = await db.notification.create({ data: { userId: id, channel: "WHATSAPP", template: "daily_reminder", payload: { name: "Awa", count: "3" } } });
      expect(await dispatchNotification(n.id)).toBe("FAILED");
      expect((await db.notification.findUniqueOrThrow({ where: { id: n.id } })).error).toContain("not_configured");
    });
  });
});
