import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { audioChunk } from "@/server/mock-audio";

// Lecture d'une tranche audio d'épreuve : admin seulement, jamais mise en cache.
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = (await auth())?.user?.id;
  const me = userId ? await db.user.findUnique({ where: { id: userId }, select: { role: true, deletedAt: true, suspendedAt: true } }) : null;
  if (!me || me.role !== "ADMIN" || me.deletedAt || me.suspendedAt) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const { id } = await params;
  if (!/^[a-z0-9]{10,40}$/i.test(id)) return NextResponse.json({ error: "bad_id" }, { status: 400 });
  const chunk = await audioChunk(id);
  if (!chunk) return NextResponse.json({ error: "not_found" }, { status: 404 });
  return new NextResponse(new Uint8Array(chunk.data), { headers: { "Content-Type": chunk.mime, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}
