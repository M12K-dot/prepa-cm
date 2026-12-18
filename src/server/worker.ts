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
// Durées de rétention (RGPD / minimisation, public mineur) : au-delà, la donnée personnelle non nécessaire est supprimée.
const RETAIN_NOTIFICATIONS = 90 * DAY;
const RETAIN_EVENTS = 180 * DAY; // events de sécurité + relevés d'appareil (IP, agent, empreinte)
const RETAIN_AUDIT = 365 * DAY;

// Ménage quotidien : limites de débit expirées, tâches terminées, codes OTP périmés, sessions et jetons expirés,
// puis purge de rétention (notifications, events de sécurité, relevés d'appareil, journal d'audit).
export async function cleanup(now = new Date()) {
  const at = (ms: number) => new Date(now.getTime() - ms);
  const [rateLimits, done, dead, otps, sessions, tokens, notifications, events, devices, audit] = await db.$transaction([
    db.rateLimit.deleteMany({ where: { resetAt: { lt: at(DAY) } } }),
    db.job.deleteMany({ where: { status: "DONE", finishedAt: { lt: at(30 * DAY) } } }),
    db.job.deleteMany({ where: { status: "DEAD", finishedAt: { lt: at(90 * DAY) } } }),
    db.user.updateMany({
      where: { phoneOtpExpiresAt: { lt: now } },
      data: { phoneOtpHash: null, phoneOtpExpiresAt: null, phoneOtpTries: 0, phonePendingEnc: null },
    }),
    db.session.deleteMany({ where: { expires: { lt: now } } }),
    db.verificationToken.deleteMany({ where: { expires: { lt: now } } }),
    db.notification.deleteMany({ where: { createdAt: { lt: at(RETAIN_NOTIFICATIONS) } } }),
    db.securityEvent.deleteMany({ where: { createdAt: { lt: at(RETAIN_EVENTS) } } }),
    db.deviceSnapshot.deleteMany({ where: { createdAt: { lt: at(RETAIN_EVENTS) } } }),
    db.auditLog.deleteMany({ where: { createdAt: { lt: at(RETAIN_AUDIT) } } }),
  ]);
  return {
    rateLimits: rateLimits.count, jobsDone: done.count, jobsDead: dead.count, otps: otps.count,
    sessions: sessions.count, tokens: tokens.count, notifications: notifications.count,
    securityEvents: events.count, devices: devices.count, audit: audit.count,
  };
}
