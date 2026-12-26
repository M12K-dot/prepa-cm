import { NextResponse, after } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { log } from "@/lib/log";
import { rateLimit } from "@/lib/rate-limit";
import { QuotaError } from "@/server/billing";
import { createFormationJob, runFormationJob, FormationRefused, MAX_TOTAL_BYTES, type UploadFile } from "@/server/formation";

// L'OCR + la correspondance tournent en arrière-plan ; on laisse de la marge.
export const maxDuration = 300;

// Dépôt d'une épreuve (photos) → crée un job de formation et lance le traitement en arrière-plan.
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: userId }, select: { deletedAt: true, suspendedAt: true } });
  if (!user || user.deletedAt || user.suspendedAt) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`formation:user:${userId}`, 10, 3600)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_TOTAL_BYTES + 100_000) return NextResponse.json({ error: "too_large" }, { status: 413 });

  let files: UploadFile[];
  try {
    const form = await req.formData();
    const parts = form.getAll("files").filter((f): f is File => f instanceof File);
    files = await Promise.all(parts.map(async (f) => ({ mime: f.type, bytes: new Uint8Array(await f.arrayBuffer()) })));
  } catch {
    return NextResponse.json({ error: "bad_payload" }, { status: 400 });
  }

  try {
    const jobId = await createFormationJob(userId, files);
    after(() => runFormationJob(jobId));
    return NextResponse.json({ jobId });
  } catch (e) {
    if (e instanceof QuotaError) return NextResponse.json({ error: e.message }, { status: 402 });
    if (e instanceof FormationRefused) return NextResponse.json({ error: e.message }, { status: 400 });
    log.error("formation_create_failed", { userId });
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
