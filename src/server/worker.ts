import { after } from "next/server";
import { db } from "@/lib/db";
import { log } from "@/lib/log";
import { runDueJobs, type JobHandler } from "./jobs";
import { dispatchNotification, NOTIFICATION_JOB } from "./notify";

// Registre des gestionnaires : séparé de jobs.ts pour éviter l'import circulaire notify -> jobs -> notify.
const HANDLERS: Record<string, JobHandler> = {
  [NOTIFICATION_JOB]: async (payload, { final }) => {
    const id = (payload as { id?: unknown } | null)?.id;
    if (typeof id !== "string") throw new Error("bad_payload");
    await dispatchNotification(id, new Date(), { final });
  },
};

export function runJobs(now = new Date(), limit = 50) {
  return runDueJobs(HANDLERS, now, limit);
}

// Lance la file après la réponse HTTP (Vercel garde la fonction en vie). Hors requête (tests, scripts) : rien,
// le cron quotidien rattrape.
export function kickJobs(): void {
  try {
    after(async () => {
      try {
        await runJobs();
      } catch (e) {
        log.error("jobs_kick_failed", { error: e });
      }
    });
  } catch {
    // after() hors contexte de requête : volontairement ignoré
  }
}

const DAY = 86_400_000;

// Ménage quotidien : limites de débit expirées, tâches terminées, codes OTP périmés.
export async function cleanup(now = new Date()) {
  const [rateLimits, done, dead, otps] = await db.$transaction([
    db.rateLimit.deleteMany({ where: { resetAt: { lt: new Date(now.getTime() - DAY) } } }),
    db.job.deleteMany({ where: { status: "DONE", finishedAt: { lt: new Date(now.getTime() - 30 * DAY) } } }),
    db.job.deleteMany({ where: { status: "DEAD", finishedAt: { lt: new Date(now.getTime() - 90 * DAY) } } }),
    db.user.updateMany({
      where: { phoneOtpExpiresAt: { lt: now } },
      data: { phoneOtpHash: null, phoneOtpExpiresAt: null, phoneOtpTries: 0, phonePendingEnc: null },
    }),
  ]);
  return { rateLimits: rateLimits.count, jobsDone: done.count, jobsDead: dead.count, otps: otps.count };
}
