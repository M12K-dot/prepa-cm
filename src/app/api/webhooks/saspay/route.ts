import { NextResponse } from "next/server";
import { log } from "@/lib/log";
import { rateLimit } from "@/lib/rate-limit";
import { handleWebhook } from "@/server/payment";

const MAX_BODY = 64 * 1024;

// Sonde de disponibilité (aucun traitement).
export function GET() {
  return NextResponse.json({ ok: true });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!(await rateLimit(`webhook:ip:${ip}`, 120, 60)).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const raw = await req.text(); // corps brut : la signature porte sur les octets reçus
  if (raw.length > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
  try {
    const result = await handleWebhook(raw, req.headers.get("x-webhook-signature"), req.headers.get("x-webhook-timestamp"), req.headers.get("x-webhook-event"));
    return NextResponse.json({ ok: true, result });
  } catch (e) {
    const code = e instanceof Error ? e.message : "error";
    if (code === "bad_signature") log.warn("webhook_bad_signature", { ip });
    if (code === "bad_signature") return NextResponse.json({ error: code }, { status: 401 });
    if (code === "bad_payload") return NextResponse.json({ error: code }, { status: 400 });
    log.error("webhook_failed", { error: e });
    // 500 : SasPay renverra l'événement, le traitement est idempotent.
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
