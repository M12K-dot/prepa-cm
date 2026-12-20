import { NextResponse } from "next/server";
import type { DuelMode } from "@prisma/client";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { waitingCount } from "@/server/duel";

export const dynamic = "force-dynamic"; // compteur temps réel, jamais mis en cache

// File d'attente du matching : nombre de joueurs en ligne pour les conditions choisies. Sondé ~1x/4s.
// Pas de WebSocket (Vercel sans processus permanent) : simple comptage en base, comme /api/duel/[id]/poll.
export async function GET(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: userId }, select: { deletedAt: true, suspendedAt: true } });
  if (!user || user.deletedAt || user.suspendedAt) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`duel:queue:${userId}`, 60, 60)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const q = new URL(req.url).searchParams;
  const mode = q.get("mode");
  const subjectCode = q.get("subject") ?? "";
  if ((mode !== "ASYNC" && mode !== "LIVE") || !subjectCode) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const count = await waitingCount(userId, { mode: mode as DuelMode, subjectCode });
  return NextResponse.json({ count });
}
