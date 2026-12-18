import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { log } from "@/lib/log";

export const dynamic = "force-dynamic";

// Sonde de disponibilité (UptimeRobot, Better Stack…) : 200 si la base répond, 503 sinon. Aucune donnée exposée.
export async function GET() {
  const started = Date.now();
  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, dbMs: Date.now() - started }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    log.error("health_db_down", { error: e });
    return NextResponse.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
