import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { rateLimit } from "@/lib/rate-limit";
import { formationJobView } from "@/server/formation";

// Sondage de l'avancement d'un job de formation (toutes les ~2,5 s côté client).
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`formation-poll:user:${userId}`, 120, 60)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const { id } = await params;
  const view = await formationJobView(userId, id);
  if (!view) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return NextResponse.json(view);
}
