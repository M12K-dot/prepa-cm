import { NextResponse } from "next/server";
import { cronAuthorized } from "@/lib/cron-auth";
import { log } from "@/lib/log";
import { queueDailyReminders } from "@/server/notify";
import { runJobs } from "@/server/worker";

// Chaque soir (vercel.json, 16 h 07 UTC = 17 h 07 à Douala) : rappels du jour puis exécution de la file de tâches.
export async function GET(req: Request) {
  if (!cronAuthorized(req.headers.get("authorization"))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const queued = await queueDailyReminders();
  const jobs = await runJobs(new Date(), 500);
  log.info("cron_notify", { queued, ...jobs });
  return NextResponse.json({ queued, ...jobs });
}
