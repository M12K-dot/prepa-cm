import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { log } from "@/lib/log";
import { rateLimit } from "@/lib/rate-limit";
import { AudioRefused, MAX_CHUNK_BYTES, saveAudioChunk } from "@/server/mock-audio";

// Tranche audio (~1 min) envoyée pendant une épreuve blanche : ?attempt=<id>&seq=<n>, corps = audio brut.
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const user = await db.user.findUnique({ where: { id: userId }, select: { deletedAt: true, suspendedAt: true } });
  if (!user || user.deletedAt || user.suspendedAt) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!(await rateLimit(`audio:user:${userId}`, 30, 600)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const url = new URL(req.url);
  const attemptId = url.searchParams.get("attempt") ?? "";
  const seq = Number(url.searchParams.get("seq"));
  const mime = (req.headers.get("content-type") ?? "").slice(0, 80);
  if (!/^[a-z0-9]{10,40}$/i.test(attemptId)) return NextResponse.json({ error: "bad_payload" }, { status: 400 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_CHUNK_BYTES) return NextResponse.json({ error: "too_large" }, { status: 413 });

  const data = new Uint8Array(await req.arrayBuffer());
  try {
    await saveAudioChunk(userId, attemptId, seq, mime, data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    if (e instanceof AudioRefused) return NextResponse.json({ error: e.message }, { status: 400 });
    log.error("mock_audio_save_failed", { attemptId, seq });
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
