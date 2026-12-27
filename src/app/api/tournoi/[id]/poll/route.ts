import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { pollTournament } from "@/server/tournament";

export const dynamic = "force-dynamic"; // état lu en temps réel, jamais mis en cache

// Sondage de l'état d'un tournoi (salon et attente d'un adversaire humain) : ~1 appel toutes les 2 s par joueur.
// Pas de WebSocket (Vercel sans processus permanent, réseau camerounais fragile) : simple lecture en base.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: userId }, select: { deletedAt: true, suspendedAt: true } });
  if (!user || user.deletedAt || user.suspendedAt) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`tournament:poll:${userId}`, 120, 60)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const { id } = await params;
  const state = await pollTournament(userId, id);
  if (!state) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(state);
}
