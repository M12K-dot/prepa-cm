import { randomUUID } from "node:crypto";
import { Prisma, type Payment } from "@prisma/client";
import { z } from "zod";
import { db } from "@/lib/db";
import { toSaspayAmount } from "@/lib/format";
import { enforceRateLimit } from "@/lib/rate-limit";
import { queueNotification } from "./notify";
import { kickJobs } from "./worker";
import { log } from "@/lib/log";
import * as saspay from "./saspay";
import { getSecret } from "./settings";

// shortcut: codes réseau Cameroun supposés, à confirmer dans le tableau de bord SasPay avant la mise en production.
export const NETWORKS = { ORANGE_MONEY: "orange_cm", MTN_MOMO: "mtn_cm" } as const;
export type Network = keyof typeof NETWORKS;

const DAY_MS = 86_400_000;
const PENDING_TTL_MS = 2 * DAY_MS; // au-delà, un paiement jamais confirmé est classé en échec

// Une formule de 30 jours est vendue « 1 mois » : elle dure un mois calendaire (le 31 janvier mène au 28 ou 29 février).
export function periodEnd(start: Date, periodDays: number): Date {
  if (periodDays % 30 !== 0) return new Date(start.getTime() + periodDays * DAY_MS);
  const end = new Date(start);
  const day = end.getUTCDate();
  end.setUTCDate(1);
  end.setUTCMonth(end.getUTCMonth() + periodDays / 30);
  const lastDay = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0)).getUTCDate();
  end.setUTCDate(Math.min(day, lastDay));
  return end;
}

export interface CheckoutInput {
  planCode: string;
  phone: string; // E.164, déjà validé ; jamais stocké en clair
  network: Network;
}

// Domaine de production fourni par Vercel ; absent en local, SasPay n'exige alors pas de retour pour le Mobile Money.
function appUrl(path: string): string | undefined {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return host ? `https://${host}${path}` : undefined;
}

// Page SasPay où l'élève finit le paiement, si l'opérateur n'envoie pas de demande sur le téléphone.
export const checkoutUrlOf = (p: Pick<Payment, "lastResponse">): string | null => saspay.readCheckoutUrl(p.lastResponse);

export async function startCheckout(userId: string, input: CheckoutInput): Promise<Payment> {
  await enforceRateLimit(`pay:user:${userId}`, 5, 3600);
  const plan = await db.plan.findFirst({ where: { code: input.planCode, active: true, priceXaf: { gt: 0 } } });
  if (!plan) throw new Error("plan_not_found");
  const user = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { email: true, name: true } });
  const [firstName, ...rest] = (user.name ?? "Eleve").trim().split(/\s+/);

  const reference = `PCM-${randomUUID()}`;
  const payment = await db.payment.create({ data: { reference, userId, planCode: plan.code, network: input.network, amountRequested: plan.priceXaf } });
  try {
    const remote = await saspay.createSoftpay({
      amount: toSaspayAmount(plan.priceXaf),
      network: NETWORKS[input.network],
      phone: input.phone,
      email: user.email,
      firstName,
      lastName: rest.join(" ") || firstName,
      description: `Prepa CM ${plan.nameFr}`,
      reference,
      returnUrl: appUrl(`/billing/${payment.id}`),
    });
    // Le statut reste PENDING tant que /verify/ n'a pas confirmé, même si la création annonce un succès.
    return await db.payment.update({
      where: { id: payment.id },
      data: { providerPaymentId: remote.id, needsOtp: remote.needsOtp, lastResponse: remote.raw as Prisma.InputJsonValue, ...(remote.status === "FAILED" ? { status: "FAILED" } : {}) },
    });
  } catch (e) {
    const code = e instanceof saspay.SaspayError ? e.code : "unknown";
    log.error("payment_create_failed", { paymentId: payment.id, code, error: e });
    await db.payment.update({ where: { id: payment.id }, data: { status: "FAILED", lastResponse: { error: code } } });
    throw new Error("provider_error");
  }
}

export async function ownPayment(userId: string, paymentId: string) {
  return db.payment.findFirst({ where: { id: paymentId, userId }, include: { plan: true, subscription: true } });
}

export async function confirmPaymentOtp(userId: string, paymentId: string, otp: string): Promise<Payment> {
  await enforceRateLimit(`otp:pay:${paymentId}`, 5, 900);
  await enforceRateLimit(`otp:user:${userId}`, 10, 3600);
  const p = await db.payment.findFirst({ where: { id: paymentId, userId, status: "PENDING" } });
  if (!p?.providerPaymentId) throw new Error("payment_not_found");
  try {
    await saspay.confirmOtp(p.providerPaymentId, otp);
  } catch {
    throw new Error("otp_rejected");
  }
  return verifyPayment(p.id);
}

// Vérifie le statut réel chez SasPay et active l'abonnement une seule fois.
export async function verifyPayment(paymentId: string, now = new Date()): Promise<Payment> {
  const p = await db.payment.findUniqueOrThrow({ where: { id: paymentId } });
  if (p.status !== "PENDING" || !p.providerPaymentId) return p;

  const remote = await saspay.verifyRemote(p.providerPaymentId);
  const raw = remote.raw as Prisma.InputJsonValue;
  if (remote.id !== p.providerPaymentId || (remote.currency && remote.currency !== "XAF")) {
    await db.auditLog.create({ data: { action: "payment_mismatch", target: p.id, meta: { remoteId: remote.id, currency: remote.currency } } });
    return p;
  }
  if (remote.status === "PENDING") return db.payment.update({ where: { id: p.id }, data: { lastResponse: raw, needsOtp: p.needsOtp || remote.needsOtp } });
  if (remote.status === "FAILED") {
    await db.payment.updateMany({ where: { id: p.id, status: "PENDING" }, data: { status: "FAILED", verifiedAt: now, lastResponse: raw } });
    return db.payment.findUniqueOrThrow({ where: { id: p.id } });
  }

  // SUCCESS : on comptabilise le montant renvoyé par l'API, pas celui demandé.
  const amountPaid = remote.amountXaf ?? p.amountRequested;
  const activated = await db.$transaction(async (tx) => {
    // Seul le premier appel passe de PENDING à SUCCESS : webhook et vérification manuelle ne créent pas deux abonnements.
    const claimed = await tx.payment.updateMany({ where: { id: p.id, status: "PENDING" }, data: { status: "SUCCESS", amountPaid, verifiedAt: now, lastResponse: raw } });
    if (claimed.count === 0) return null;
    if (amountPaid < p.amountRequested) {
      await tx.auditLog.create({ data: { actorId: p.userId, action: "payment_underpaid", target: p.id, meta: { amountPaid, amountRequested: p.amountRequested } } });
      return null;
    }
    const plan = await tx.plan.findUniqueOrThrow({ where: { code: p.planCode } });
    // Même formule déjà active : on prolonge à la suite. Autre formule : elle démarre tout de suite.
    const same = await tx.subscription.findFirst({ where: { userId: p.userId, planCode: p.planCode, status: "ACTIVE", endsAt: { gt: now } }, orderBy: { endsAt: "desc" } });
    const startsAt = same?.endsAt ?? now;
    const sub = await tx.subscription.create({ data: { userId: p.userId, planCode: p.planCode, paymentId: p.id, startsAt, endsAt: periodEnd(startsAt, plan.periodDays) } });
    await tx.auditLog.create({ data: { actorId: p.userId, action: "subscription_activated", target: p.id, meta: { planCode: p.planCode, amountPaid } } });
    return { plan, endsAt: sub.endsAt };
  });
  if (activated) await confirmByWhatsApp(p.userId, activated.plan, activated.endsAt);
  return db.payment.findUniqueOrThrow({ where: { id: p.id } });
}

// Confirmation au client (WhatsApp, SMS en repli). Ne bloque jamais l'activation : un échec reste tracé dans Notification.
async function confirmByWhatsApp(userId: string, plan: { nameFr: string; nameEn: string }, endsAt: Date): Promise<void> {
  try {
    const user = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { locale: true } });
    const en = user.locale === "en";
    const date = new Intl.DateTimeFormat(en ? "en" : "fr", { dateStyle: "long", timeZone: "Africa/Douala" }).format(endsAt);
    const id = await queueNotification(userId, "payment_success", { plan: en ? plan.nameEn : plan.nameFr, date });
    if (id) kickJobs();
  } catch (e) {
    // le paiement est déjà enregistré : l'échec de notification est seulement journalisé
    log.warn("payment_notify_failed", { userId, error: e });
  }
}

const webhookSchema = z.object({
  event: z.string().max(64).optional(),
  type: z.string().max(64).optional(),
  data: z.object({ id: z.union([z.string().max(128), z.number()]), status: z.string().max(32).optional() }).loose(),
});

export type WebhookResult = "processed" | "duplicate" | "ignored" | "test" | "unconfigured";

const TEST_EVENT = "webhook.test";

function isTestEvent(rawBody: string, eventHeader: string | null): boolean {
  if (eventHeader === TEST_EVENT) return true;
  try {
    const j = JSON.parse(rawBody) as { event?: unknown; type?: unknown };
    return j?.event === TEST_EVENT || j?.type === TEST_EVENT;
  } catch {
    return false;
  }
}

// Le webhook ne sert que de signal : le statut vient toujours de /verify/.
export async function handleWebhook(rawBody: string, signature: string | null, timestamp: string | null, eventHeader: string | null = null): Promise<WebhookResult> {
  // SasPay sonde l'URL à la création, avant que le secret soit saisi ici : on acquitte sans rien traiter.
  if (isTestEvent(rawBody, eventHeader)) return "test";
  const secret = await getSecret("SASPAY_WEBHOOK_SECRET");
  // Pas encore de secret saisi (SasPay le génère à la création du webhook) : on acquitte sans rien traiter.
  if (!secret) return "unconfigured";
  if (!saspay.verifyWebhookSignature(rawBody, signature, timestamp, secret)) throw new Error("bad_signature");
  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    throw new Error("bad_payload");
  }
  const parsed = webhookSchema.safeParse(json);
  if (!parsed.success) throw new Error("bad_payload");
  const { data } = parsed.data;
  const providerId = String(data.id);
  const eventId = `${parsed.data.event ?? parsed.data.type ?? "event"}:${providerId}:${data.status ?? ""}`;

  try {
    await db.webhookEvent.create({ data: { provider: "SASPAY", eventId, payload: json as Prisma.InputJsonValue } });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return "duplicate";
    throw e;
  }
  const payment = await db.payment.findUnique({ where: { providerPaymentId: providerId } });
  if (payment) await verifyPayment(payment.id);
  await db.webhookEvent.update({ where: { provider_eventId: { provider: "SASPAY", eventId } }, data: { processedAt: new Date() } });
  return payment ? "processed" : "ignored";
}

// Rapprochement quotidien : revérifie les paiements en attente, classe en échec les trop anciens.
export async function reconcilePending(now = new Date()): Promise<{ checked: number; expired: number; errors: number }> {
  // Jamais transmis à SasPay : échec après 1 h.
  const orphans = await db.payment.updateMany({
    where: { status: "PENDING", providerPaymentId: null, createdAt: { lt: new Date(now.getTime() - 3_600_000) } },
    data: { status: "FAILED", verifiedAt: now },
  });
  const pending = await db.payment.findMany({ where: { status: "PENDING", providerPaymentId: { not: null }, createdAt: { lt: new Date(now.getTime() - 5 * 60_000) } }, select: { id: true }, take: 200 });
  let errors = 0;
  for (const { id } of pending) {
    try {
      await verifyPayment(id, now);
    } catch (e) {
      log.warn("payment_reconcile_failed", { paymentId: id, error: e });
      errors += 1; // un paiement en erreur n'arrête pas les autres ; il sera repris au prochain passage
    }
  }
  // Vérifié d'abord (un client peut valider tard sur son téléphone), puis classé en échec s'il est toujours en attente après 48 h.
  const stale = await db.payment.updateMany({
    where: { status: "PENDING", createdAt: { lt: new Date(now.getTime() - PENDING_TTL_MS) } },
    data: { status: "FAILED", verifiedAt: now },
  });
  return { checked: pending.length, expired: orphans.count + stale.count, errors };
}

export function paymentHistory(userId: string) {
  return db.payment.findMany({ where: { userId }, include: { plan: true }, orderBy: { createdAt: "desc" }, take: 50 });
}
