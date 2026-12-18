import { createHmac } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSoftpay, mapStatus, SaspayError, toPayment, verifyRemote, verifyWebhookSignature } from "@/server/saspay";

const SECRET = "whsec_test_local";
const sign = (ts: number, body: string) => createHmac("sha256", SECRET).update(`${ts}.${body}`).digest("hex");

describe("signature des webhooks SasPay", () => {
  const body = '{"event":"payment.success","data":{"id":"sp_1"}}';
  const now = 1_800_000_000;

  it("accepte une signature valide et récente", () => {
    expect(verifyWebhookSignature(body, sign(now, body), String(now), SECRET, now + 10)).toBe(true);
  });
  it("refuse un corps modifié", () => {
    expect(verifyWebhookSignature(body.replace("sp_1", "sp_2"), sign(now, body), String(now), SECRET, now)).toBe(false);
  });
  it("refuse un horodatage de plus de 5 minutes", () => {
    expect(verifyWebhookSignature(body, sign(now, body), String(now), SECRET, now + 301)).toBe(false);
  });
  it("refuse sans secret, sans en-tête ou avec une signature mal formée", () => {
    expect(verifyWebhookSignature(body, sign(now, body), String(now), undefined, now)).toBe(false);
    expect(verifyWebhookSignature(body, null, String(now), SECRET, now)).toBe(false);
    expect(verifyWebhookSignature(body, "zz", String(now), SECRET, now)).toBe(false);
    expect(verifyWebhookSignature(body, sign(now, body), "abc", SECRET, now)).toBe(false);
  });
});

describe("lecture des réponses SasPay", () => {
  it("normalise les statuts", () => {
    expect(mapStatus("successful")).toBe("SUCCESS");
    expect(mapStatus("CANCELLED")).toBe("FAILED");
    expect(mapStatus("processing")).toBe("PENDING");
    expect(mapStatus(undefined)).toBe("PENDING");
  });
  it("prend le montant débité renvoyé par l'API, en entier XAF", () => {
    expect(toPayment({ id: "sp_1", status: "SUCCESS", amount: "3000.00", amount_charged: "2950.00" }).amountXaf).toBe(2950);
    expect(toPayment({ id: 7, status: "SUCCESS", amount: 3000 }).amountXaf).toBe(3000);
    expect(toPayment({ id: "sp_1", amount: "12.50" }).amountXaf).toBeNull();
  });
  it("détecte un OTP demandé", () => {
    expect(toPayment({ id: "sp_1", status: "OTP_REQUIRED" }).needsOtp).toBe(true);
    expect(toPayment({ id: "sp_1", status: "PENDING", requires_otp: true }).needsOtp).toBe(true);
  });
  it("refuse une réponse sans id", () => {
    expect(() => toPayment({ status: "SUCCESS" })).toThrow(SaspayError);
  });
});

describe("appels HTTP", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("envoie le montant en chaîne décimale, la clé en Bearer et la référence en clé d'idempotence", async () => {
    vi.stubEnv("SASPAY_API_KEY", "sk_test_local");
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ success: true, data: { id: "sp_9", status: "PENDING" } }), { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const p = await createSoftpay({ amount: "3000.00", network: "mtn_cm", phone: "+237677123456", email: "a@b.cm", firstName: "A", lastName: "B", description: "x", reference: "PCM-1" });
    expect(p).toMatchObject({ id: "sp_9", status: "PENDING" });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toMatch(/\/payments\/softpay\/$/);
    const headers = init.headers as Record<string, string>;
    expect(headers.Authorization).toBe("Bearer sk_test_local");
    expect(headers["Idempotency-Key"]).toBe("PCM-1");
    expect(JSON.parse(String(init.body))).toMatchObject({ amount: "3000.00", currency: "XAF", country: "CM", fee_charge_mode: "ADD_ON" });
  });

  it("ne garde qu'une page de paiement https", () => {
    expect(toPayment({ id: "sp_1", checkout_url: "https://pay.saspay.me/c/abc" }).checkoutUrl).toBe("https://pay.saspay.me/c/abc");
    expect(toPayment({ id: "sp_1", checkout_url: "javascript:alert(1)" }).checkoutUrl).toBeNull();
    expect(toPayment({ id: "sp_1", checkout_url: "http://pay.saspay.me/c/abc" }).checkoutUrl).toBeNull();
    expect(toPayment({ id: "sp_1" }).checkoutUrl).toBeNull();
  });

  it("remonte une erreur métier SasPay", async () => {
    vi.stubEnv("SASPAY_API_KEY", "sk_test_local");
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ success: false, error: { code: "invalid_phone" } }), { status: 422 })));
    await expect(verifyRemote("sp_1")).rejects.toMatchObject({ code: "invalid_phone", httpStatus: 422 });
  });

  it("refuse d'appeler sans clé", async () => {
    vi.stubEnv("SASPAY_API_KEY", "");
    await expect(verifyRemote("sp_1")).rejects.toMatchObject({ code: "missing_api_key" });
  });
});
