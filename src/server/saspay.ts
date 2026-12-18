import { createHmac, timingSafeEqual } from "node:crypto";
import { fromSaspayAmount } from "@/lib/format";
import { getSecret } from "./settings";

// Client SasPay (Mobile Money). Clé lue côté serveur uniquement dans SASPAY_API_KEY.
// Attention : pas de bac à sable, une clé sk_test_ débite réellement. Tester avec de petits montants.
const DEFAULT_BASE = "https://api.saspay.me/api/v1";
const TIMEOUT_MS = 30_000;
export const WEBHOOK_MAX_SKEW_SEC = 5 * 60;

export class SaspayError extends Error {
  constructor(message: string, public code = "", public httpStatus = 0) {
    super(message);
  }
}

export type SaspayStatus = "PENDING" | "SUCCESS" | "FAILED";

export interface SaspayPayment {
  id: string;
  status: SaspayStatus;
  amountXaf: number | null; // montant débité renvoyé par l'API : c'est lui qu'on comptabilise
  currency: string | null;
  needsOtp: boolean;
  checkoutUrl: string | null; // page SasPay où finir le paiement, quand l'opérateur n'envoie pas de push
  raw: Record<string, unknown>;
}

// Seule une URL https est suivie : on n'envoie jamais l'élève vers un autre schéma.
export function readCheckoutUrl(raw: unknown): string | null {
  if (!raw || typeof raw !== "object") return null;
  const v = (raw as Json).checkout_url ?? (raw as Json).payment_url;
  if (typeof v !== "string") return null;
  try {
    return new URL(v).protocol === "https:" ? v : null;
  } catch {
    return null;
  }
}

type Json = Record<string, unknown>;

// Clé saisie par l'admin (écran Paiements) en priorité, sinon variable d'environnement.
async function config(): Promise<{ base: string; key: string }> {
  const key = await getSecret("SASPAY_API_KEY");
  if (!key) throw new SaspayError("SASPAY_API_KEY manquante", "missing_api_key");
  return { base: (process.env.SASPAY_API_URL || DEFAULT_BASE).replace(/\/$/, ""), key };
}

async function request(method: "GET" | "POST", path: string, body?: Json, idempotencyKey?: string): Promise<Json> {
  const { base, key } = await config();
  const headers: Record<string, string> = { Authorization: `Bearer ${key}`, Accept: "application/json" };
  if (body) headers["Content-Type"] = "application/json";
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;

  let res: Response;
  try {
    res = await fetch(base + path, { method, headers, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" });
  } catch {
    throw new SaspayError("SasPay injoignable", "network_error");
  }
  const text = await res.text();
  let parsed: unknown;
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch {
    throw new SaspayError(`Réponse SasPay illisible (HTTP ${res.status})`, "bad_response", res.status);
  }
  const obj: Json = parsed && typeof parsed === "object" ? (parsed as Json) : {};
  // Enveloppe standard { success, data, error } ; certaines routes renvoient un objet plat.
  if (obj.success === false || !res.ok) {
    const err = obj.error && typeof obj.error === "object" ? (obj.error as Json) : {};
    throw new SaspayError(`SasPay HTTP ${res.status}`, typeof err.code === "string" ? err.code : "http_error", res.status);
  }
  return obj.data && typeof obj.data === "object" ? (obj.data as Json) : obj;
}

export function mapStatus(value: unknown): SaspayStatus {
  const s = String(value ?? "").toUpperCase();
  if (["SUCCESS", "SUCCESSFUL", "SUCCEEDED", "COMPLETED", "PAID"].includes(s)) return "SUCCESS";
  if (["FAILED", "CANCELLED", "CANCELED", "EXPIRED", "REJECTED", "DECLINED"].includes(s)) return "FAILED";
  return "PENDING";
}

function readAmount(raw: Json): number | null {
  for (const k of ["amount_charged", "charged_amount", "amount"]) {
    const v = raw[k];
    if (typeof v === "string" || typeof v === "number") {
      try {
        return fromSaspayAmount(v);
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function toPayment(raw: Json): SaspayPayment {
  if (typeof raw.id !== "string" && typeof raw.id !== "number") throw new SaspayError("Paiement SasPay sans id", "bad_response");
  const status = String(raw.status ?? "").toUpperCase();
  return {
    id: String(raw.id),
    status: mapStatus(status),
    amountXaf: readAmount(raw),
    currency: typeof raw.currency === "string" ? raw.currency.toUpperCase() : null,
    needsOtp: raw.requires_otp === true || raw.otp_required === true || status.includes("OTP"),
    checkoutUrl: readCheckoutUrl(raw),
    raw,
  };
}

export interface SoftpayInput {
  amount: string; // chaîne décimale, ex. "3000.00"
  network: string; // code réseau SasPay
  phone: string; // E.164
  email: string;
  firstName: string;
  lastName: string;
  description: string;
  reference: string; // notre référence unique : sert aussi de clé d'idempotence
  returnUrl?: string; // retour après la page de paiement SasPay
}

export async function createSoftpay(input: SoftpayInput): Promise<SaspayPayment> {
  const body: Json = {
    amount: input.amount,
    currency: "XAF",
    country: "CM",
    network: input.network,
    customer: { email: input.email, first_name: input.firstName, last_name: input.lastName, phone: input.phone },
    description: input.description,
    metadata: { reference: input.reference },
    fee_charge_mode: "ADD_ON", // les frais SasPay sont payés par le client, en plus du prix
    ...(input.returnUrl ? { return_url: input.returnUrl } : {}),
  };
  return toPayment(await request("POST", "/payments/softpay/", body, input.reference));
}

export async function confirmOtp(providerId: string, otp: string): Promise<SaspayPayment> {
  return toPayment(await request("POST", `/payments/${encodeURIComponent(providerId)}/confirm-otp/`, { otp }));
}

export async function verifyRemote(providerId: string): Promise<SaspayPayment> {
  return toPayment(await request("GET", `/payments/${encodeURIComponent(providerId)}/verify/`));
}

// HMAC-SHA256 hex sur « {timestamp}.{corps brut} », en-têtes X-Webhook-Signature et X-Webhook-Timestamp.
export function verifyWebhookSignature(rawBody: string, signature: string | null, timestamp: string | null, secret: string | undefined, nowSec = Math.floor(Date.now() / 1000)): boolean {
  if (!secret || !signature || !timestamp || !/^\d{1,12}$/.test(timestamp)) return false;
  if (Math.abs(nowSec - Number(timestamp)) > WEBHOOK_MAX_SKEW_SEC) return false;
  const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest();
  const given = Buffer.from(signature.trim().toLowerCase(), "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
