// Phase 5 : file de tâches, vérification du téléphone, liens parent, suppression, quotas concurrents, journal, synchro.
// Aucun message réel : WhatsApp et SMS sont simulés. Prérequis : base migrée et seed chargé.
import { randomBytes, randomInt, randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { db } from "@/lib/db";
import { redact } from "@/lib/log";
import { RateLimitError } from "@/lib/rate-limit";
import { checkPassword, savePhone } from "@/server/account";
import { QuotaError } from "@/server/billing";
import { enqueue, runDueJobs } from "@/server/jobs";
import { queueNotification } from "@/server/notify";
import { linkChild, parentsOf, regenerateParentCode, unlinkParent, InvalidParentCode } from "@/server/parent";
import { confirmPhone, OTP_MAX_TRIES, startPhoneVerification } from "@/server/phone";
import { answerTask } from "@/server/plan";
import { syncAttempts } from "@/server/sync";
import { cleanup, runJobs } from "@/server/worker";

// Les tâches de test sont datées de l'an 2000 : la file des autres fichiers de test (datée d'aujourd'hui) n'est pas touchée.
const PAST = new Date("2000-01-01T00:00:00Z");
const at = (min: number) => new Date(PAST.getTime() + min * 60_000);
const PHONE = "+237677000002";
// Numéro neuf à chaque appel : la limite d'envois par numéro survit d'une exécution à l'autre.
const freshPhone = () => `+2376${String(randomInt(0, 100_000_000)).padStart(8, "0")}`;

describe.skipIf(!process.env.DATABASE_URL)("phase 5", () => {
  const userIds: string[] = [];
  const jobNames: string[] = [];
  const newUser = async (role: "STUDENT" | "PARENT" = "STUDENT", passwordHash?: string) => {
    const u = await db.user.create({ data: { email: `p5-${randomUUID()}@prepa.test`, name: "Awa Ngono", role, consentAt: new Date(), passwordHash } });
    userIds.push(u.id);
    return u.id;
  };
  const newStudent = async () => {
    const id = await newUser();
    const code = randomBytes(5).toString("hex").toUpperCase().slice(0, 8);
    await db.studentProfile.create({ data: { userId: id, track: "CONCOURS", targetExam: "ENSP", city: "Douala", examDate: new Date(Date.now() + 60 * 86_400_000), pseudonym: `T-${randomUUID()}`, parentCode: code } });
    return { id, code };
  };
  const tasksFor = async (userId: string, n: number) => {
    const exercises = await db.exercise.findMany({ where: { isDiagnostic: false }, take: n });
    const plan = await db.studyPlan.create({ data: { userId, startDate: new Date(), examDate: new Date(Date.now() + 60 * 86_400_000) } });
    const day = new Date(new Date().toISOString().slice(0, 10));
    return Promise.all(exercises.map((ex) => db.planTask.create({ data: { planId: plan.id, day, topicId: ex.topicId, exerciseId: ex.id } })));
  };
  const jobName = () => {
    const name = `test.${randomUUID()}`;
    jobNames.push(name);
    return name;
  };

  beforeEach(() => {
    if (!process.env.ENCRYPTION_KEY) vi.stubEnv("ENCRYPTION_KEY", randomBytes(32).toString("base64"));
    if (!process.env.AUTH_SECRET) vi.stubEnv("AUTH_SECRET", randomBytes(32).toString("base64"));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });
  afterAll(async () => {
    await db.job.deleteMany({ where: { name: { in: jobNames } } });
    await db.subscription.deleteMany({ where: { userId: { in: userIds } } });
    await db.user.deleteMany({ where: { id: { in: userIds } } });
  });

  describe("file de tâches", () => {
    it("réessaie avec un délai croissant puis classe DEAD après le dernier essai", async () => {
      const name = jobName();
      const id = await enqueue(name, { n: 1 }, { runAt: PAST, maxAttempts: 2 });
      const seen: boolean[] = [];
      const handlers = { [name]: async (_p: unknown, { final }: { final: boolean }) => { seen.push(final); throw new Error("boom"); } };

      expect(await runDueJobs(handlers, at(1))).toMatchObject({ retried: 1, dead: 0 });
      const retried = await db.job.findUniqueOrThrow({ where: { id } });
      expect(retried).toMatchObject({ status: "QUEUED", attempts: 1, lastError: "boom" });
      expect(retried.runAt.getTime()).toBe(at(2).getTime()); // +1 min au premier échec

      expect(await runDueJobs(handlers, at(1))).toMatchObject({ retried: 0, dead: 0 }); // pas encore dû
      expect(await runDueJobs(handlers, at(3))).toMatchObject({ dead: 1 });
      expect(await db.job.findUniqueOrThrow({ where: { id } })).toMatchObject({ status: "DEAD", attempts: 2 });
      expect(seen).toEqual([false, true]);
    });

    it("une tâche réservée n'est pas reprise avant la fin du bail", async () => {
      const name = jobName();
      const id = await enqueue(name, {}, { runAt: PAST });
      await db.job.update({ where: { id }, data: { lockedUntil: at(5) } }); // un autre exécutant la tient
      let runs = 0;
      const handlers = { [name]: async () => { runs++; } };
      await runDueJobs(handlers, at(1));
      expect(runs).toBe(0);
      await runDueJobs(handlers, at(6)); // bail expiré (exécutant mort) : reprise
      expect(runs).toBe(1);
      expect(await db.job.findUniqueOrThrow({ where: { id } })).toMatchObject({ status: "DONE" });
    });

    it("une notification passe par la file et n'est envoyée qu'une fois", async () => {
      const { id } = await newStudent();
      await savePhone(id, PHONE, true);
      vi.stubEnv("WHATSAPP_TOKEN", "wa_test");
      vi.stubEnv("WHATSAPP_PHONE_NUMBER_ID", "123");
      const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
      vi.stubGlobal("fetch", fetchMock);
      const nId = await queueNotification(id, "daily_reminder", { name: "Awa", count: "3" });
      const job = await db.job.findFirstOrThrow({ where: { name: "notification.send", payload: { equals: { id: nId } } } });
      await db.job.update({ where: { id: job.id }, data: { runAt: PAST } }); // isolée des autres tâches
      await runJobs(at(1));
      await runJobs(at(100));
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(await db.notification.findUniqueOrThrow({ where: { id: nId! } })).toMatchObject({ status: "SENT", channel: "WHATSAPP" });
      expect(await db.job.findUniqueOrThrow({ where: { id: job.id } })).toMatchObject({ status: "DONE" });
      await db.job.delete({ where: { id: job.id } });
    });

    it("le ménage efface les codes expirés et les vieilles tâches", async () => {
      const id = await newUser();
      await db.user.update({ where: { id }, data: { phoneOtpHash: "x", phoneOtpExpiresAt: new Date(Date.now() - 1000), phonePendingEnc: "x" } });
      const name = jobName();
      const old = await enqueue(name, {}, { runAt: PAST });
      await db.job.update({ where: { id: old }, data: { status: "DONE", finishedAt: PAST } });
      await cleanup();
      expect(await db.user.findUniqueOrThrow({ where: { id } })).toMatchObject({ phoneOtpHash: null, phonePendingEnc: null });
      expect(await db.job.findUnique({ where: { id: old } })).toBeNull();
    });
  });

  describe("vérification du téléphone", () => {
    const capture = () => {
      const sent: { to: string; code: string }[] = [];
      return { sent, send: async (to: string, code: string) => { sent.push({ to, code }); } };
    };

    it("le numéro n'est enregistré qu'après le bon code", async () => {
      const id = await newUser();
      const { sent, send } = capture();
      await startPhoneVerification(id, freshPhone(), "fr", send);
      expect(sent).toHaveLength(1);
      expect(sent[0].code).toMatch(/^\d{6}$/);
      const pending = await db.user.findUniqueOrThrow({ where: { id } });
      expect(pending.phoneEnc).toBeNull();
      expect(pending.phoneOtpHash).not.toContain(sent[0].code); // jamais stocké en clair

      const wrong = sent[0].code === "000000" ? "111111" : "000000";
      expect(await confirmPhone(id, wrong, true)).toBe("wrong");
      expect(await confirmPhone(id, sent[0].code, true)).toBe("ok");
      const done = await db.user.findUniqueOrThrow({ where: { id } });
      expect(done.phoneEnc).not.toBeNull();
      expect(done).toMatchObject({ remindersOptIn: true, phoneOtpHash: null, phonePendingEnc: null });
      expect(await confirmPhone(id, sent[0].code, true)).toBe("expired"); // code à usage unique
    });

    it(`bloque après ${OTP_MAX_TRIES} essais et refuse un code expiré`, async () => {
      const id = await newUser();
      const { sent, send } = capture();
      await startPhoneVerification(id, freshPhone(), "fr", send);
      const wrong = sent[0].code === "000000" ? "111111" : "000000";
      const results = [];
      for (let i = 0; i < OTP_MAX_TRIES; i++) results.push(await confirmPhone(id, wrong, false));
      expect(results.at(-1)).toBe("locked");
      expect(await confirmPhone(id, sent[0].code, false)).toBe("locked"); // même le bon code
      expect((await db.user.findUniqueOrThrow({ where: { id } })).phoneEnc).toBeNull();

      const other = await newUser();
      const c2 = capture();
      await startPhoneVerification(other, freshPhone(), "fr", c2.send);
      expect(await confirmPhone(other, c2.sent[0].code, false, new Date(Date.now() + 11 * 60_000))).toBe("expired");
    });

    it("limite les envois de code par compte", async () => {
      const id = await newUser();
      const { send } = capture();
      for (let i = 0; i < 3; i++) await startPhoneVerification(id, freshPhone(), "fr", send);
      await expect(startPhoneVerification(id, freshPhone(), "fr", send)).rejects.toBeInstanceOf(RateLimitError);
    });
  });

  describe("liens parent côté élève", () => {
    it("l'élève voit, retire un parent et change son code", async () => {
      const parent = await newUser("PARENT");
      const child = await newStudent();
      await linkChild(parent, child.code);
      expect((await parentsOf(child.id)).map((p) => p.parent.id)).toEqual([parent]);
      expect(await unlinkParent(child.id, parent)).toBe(true);
      expect(await parentsOf(child.id)).toHaveLength(0);

      const fresh = await regenerateParentCode(child.id);
      expect(fresh).not.toBe(child.code);
      await expect(linkChild(parent, child.code)).rejects.toBeInstanceOf(InvalidParentCode);
      await linkChild(parent, fresh);
      expect(await parentsOf(child.id)).toHaveLength(1);
    });
  });

  describe("suppression du compte", () => {
    it("redemande le mot de passe s'il y en a un", async () => {
      const withPw = await newUser("STUDENT", await bcrypt.hash("Bon-Mot-2027", 4));
      expect(await checkPassword(withPw, "")).toBe(false);
      expect(await checkPassword(withPw, "mauvais")).toBe(false);
      expect(await checkPassword(withPw, "Bon-Mot-2027")).toBe(true);
      const googleOnly = await newUser();
      expect(await checkPassword(googleOnly, "")).toBe(true);
    });
  });

  describe("quotas sous requêtes simultanées", () => {
    it("formule gratuite : jamais plus de 3 exercices par jour, même en rafale", async () => {
      const { id } = await newStudent();
      const tasks = await tasksFor(id, 6);
      const results = await Promise.allSettled(tasks.map((t) => answerTask(id, { taskId: t.id, clientId: randomUUID(), answer: "1", timeSpentSec: 30 }, "fr")));
      expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(3);
      expect(results.filter((r) => r.status === "rejected" && r.reason instanceof QuotaError)).toHaveLength(3);
      expect(await db.attempt.count({ where: { userId: id } })).toBe(3);
    });

    it("une même tâche envoyée deux fois en même temps n'est comptée qu'une fois", async () => {
      const { id } = await newStudent();
      const [task] = await tasksFor(id, 1);
      const results = await Promise.allSettled([1, 2].map(() => answerTask(id, { taskId: task.id, clientId: randomUUID(), answer: "1", timeSpentSec: 30 }, "fr")));
      expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
      expect(await db.attempt.count({ where: { userId: id } })).toBe(1);
    });
  });

  describe("synchro hors ligne", () => {
    it("une réponse abîmée est rejetée seule, le reste du lot passe", async () => {
      const { id } = await newStudent();
      await db.subscription.create({ data: { userId: id, planCode: "ESSENTIEL", startsAt: new Date(Date.now() - 1000), endsAt: new Date(Date.now() + 86_400_000) } });
      const [task] = await tasksFor(id, 1);
      const good = { taskId: task.id, clientId: randomUUID(), answer: "1", timeSpentSec: 30, answeredAt: new Date().toISOString() };
      const bad = { taskId: task.id, clientId: randomUUID(), answer: "", timeSpentSec: -5, answeredAt: "pas une date" };
      const results = await syncAttempts(id, { items: [bad, good] }, "fr");
      expect(results[0]).toEqual({ clientId: bad.clientId, ok: false, error: "rejected" });
      expect(results[1]).toMatchObject({ clientId: good.clientId, ok: true });
    });
  });

  describe("journal", () => {
    it("masque les données personnelles", () => {
      const out = redact({ phone: PHONE, email: "a@b.cm", note: "appel du +237677000002 pour awa@prepa.test", nested: { otpCode: "123456", ok: 1 } });
      expect(out).toEqual({ phone: "[redacted]", email: "[redacted]", note: "appel du [phone] pour [email]", nested: { otpCode: "[redacted]", ok: 1 } });
    });
  });
});
