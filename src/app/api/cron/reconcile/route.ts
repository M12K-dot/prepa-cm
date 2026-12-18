import { NextResponse } from "next/server";
import { cronAuthorized } from "@/lib/cron-auth";
import { log } from "@/lib/log";
import { purgeOldAudio } from "@/server/mock-audio";
import { reconcilePending } from "@/server/payment";
import { cleanup, runJobs } from "@/server/worker";

// Appelé chaque jour par Vercel Cron (vercel.json) : paiements en attente, tâches en retard, ménage.
export async function GET(req: Request) {
  if (!cronAuthorized(req.headers.get("authorization"))) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const payments = await reconcilePending();
  const jobs = await runJobs(new Date(), 500);
  const cleaned = await cleanup();
  const audioPurged = await purgeOldAudio();
  log.info("cron_reconcile", { payments, jobs, cleaned, audioPurged });
  return NextResponse.json({ ...payments, jobs, cleaned, audioPurged });
}
