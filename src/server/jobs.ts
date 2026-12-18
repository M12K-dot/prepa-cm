import { Prisma, type Job } from "@prisma/client";
import { db } from "@/lib/db";
import { log } from "@/lib/log";

// File de tâches en base : chaque tâche est réservée par un verrou (FOR UPDATE SKIP LOCKED + bail de 5 min),
// relancée avec un délai croissant en cas d'échec, puis classée DEAD après maxAttempts.
// Un bail expiré (crash en cours de tâche) rend la tâche de nouveau disponible.
const LEASE_MS = 5 * 60_000;
const BACKOFF_BASE_MS = 60_000;

export interface JobContext {
  attempt: number;
  final: boolean; // dernier essai : le gestionnaire peut marquer l'échec définitif
}
export type JobHandler = (payload: Prisma.JsonValue, ctx: JobContext) => Promise<void>;

export async function enqueue(name: string, payload: Prisma.InputJsonValue, opts: { runAt?: Date; maxAttempts?: number } = {}): Promise<string> {
  const job = await db.job.create({ data: { name, payload, runAt: opts.runAt ?? new Date(), maxAttempts: opts.maxAttempts ?? 3 } });
  return job.id;
}

async function claim(now: Date, limit: number): Promise<Job[]> {
  return db.$queryRaw<Job[]>`
    UPDATE "Job" SET "lockedUntil" = ${new Date(now.getTime() + LEASE_MS)}, "attempts" = "attempts" + 1
    WHERE "id" IN (
      SELECT "id" FROM "Job"
      WHERE "status" = 'QUEUED' AND "runAt" <= ${now} AND ("lockedUntil" IS NULL OR "lockedUntil" < ${now})
      ORDER BY "runAt" LIMIT ${limit}
      FOR UPDATE SKIP LOCKED
    )
    RETURNING *`;
}

export async function runDueJobs(handlers: Record<string, JobHandler>, now = new Date(), limit = 50): Promise<{ done: number; retried: number; dead: number }> {
  const jobs = await claim(now, limit);
  const out = { done: 0, retried: 0, dead: 0 };
  for (const job of jobs) {
    const handler = handlers[job.name];
    const final = job.attempts >= job.maxAttempts;
    try {
      if (!handler) throw new Error(`no_handler:${job.name}`);
      await handler(job.payload, { attempt: job.attempts, final });
      await db.job.update({ where: { id: job.id }, data: { status: "DONE", finishedAt: new Date(), lockedUntil: null, lastError: null } });
      out.done++;
    } catch (e) {
      const lastError = (e instanceof Error ? e.message : String(e)).slice(0, 300);
      if (final) {
        await db.job.update({ where: { id: job.id }, data: { status: "DEAD", finishedAt: new Date(), lockedUntil: null, lastError } });
        log.error("job_dead", { job: job.id, name: job.name, attempts: job.attempts, error: lastError });
        out.dead++;
      } else {
        const runAt = new Date(now.getTime() + BACKOFF_BASE_MS * 2 ** (job.attempts - 1));
        await db.job.update({ where: { id: job.id }, data: { runAt, lockedUntil: null, lastError } });
        log.warn("job_retry", { job: job.id, name: job.name, attempt: job.attempts, error: lastError });
        out.retried++;
      }
    }
  }
  return out;
}
