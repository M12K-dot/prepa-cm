import { NextResponse } from "next/server";
import { getLocale } from "next-intl/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { log } from "@/lib/log";
import { rateLimit } from "@/lib/rate-limit";
import { OfflineNotAllowed, syncAttempts, syncSchema } from "@/server/sync";

const MAX_BODY = 32_000;

// Envoi des réponses faites hors ligne (file locale du téléphone).
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: userId }, select: { deletedAt: true, suspendedAt: true } });
  if (!user || user.deletedAt || user.suspendedAt) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`sync:user:${userId}`, 30, 600)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const raw = await req.text();
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "bad_payload" }, { status: 400 });
  }
  const input = syncSchema.safeParse(body);
  if (!input.success) return NextResponse.json({ error: "bad_payload" }, { status: 400 });
  try {
    return NextResponse.json({ results: await syncAttempts(userId, input.data, (await getLocale()) === "en" ? "en" : "fr") });
  } catch (e) {
    if (e instanceof OfflineNotAllowed) return NextResponse.json({ error: "offline_not_in_plan" }, { status: 403 });
    log.error("sync_failed", { userId, error: e });
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
