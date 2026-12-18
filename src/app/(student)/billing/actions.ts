"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { toE164Cameroon } from "@/lib/format";
import { enforceRateLimit, RateLimitError } from "@/lib/rate-limit";
import { checkoutUrlOf, confirmPaymentOtp, ownPayment, startCheckout, verifyPayment } from "@/server/payment";
import { requireUser } from "@/server/session";

export type CheckoutState = { error?: "invalid" | "error" | "rateLimited" } | undefined;

const idSchema = z.string().min(1).max(64);
const checkoutSchema = z.object({
  planCode: z.string().min(1).max(32),
  phone: z.string().max(30),
  network: z.enum(["ORANGE_MONEY", "MTN_MOMO"]),
  consent: z.literal("on"), // consentement explicite au débit
});

export async function checkoutAction(_prev: CheckoutState, form: FormData): Promise<CheckoutState> {
  const { userId } = await requireUser();
  const input = checkoutSchema.safeParse(Object.fromEntries(form));
  const phone = input.success ? toE164Cameroon(input.data.phone) : null;
  if (!input.success || !phone) return { error: "invalid" };
  let paymentId: string;
  let checkoutUrl: string | null;
  try {
    const payment = await startCheckout(userId, { planCode: input.data.planCode, network: input.data.network, phone });
    paymentId = payment.id;
    checkoutUrl = payment.status === "PENDING" ? checkoutUrlOf(payment) : null;
  } catch (e) {
    return { error: e instanceof RateLimitError ? "rateLimited" : "error" };
  }
  // Certains opérateurs passent par une page SasPay au lieu d'une demande sur le téléphone.
  redirect(checkoutUrl ?? `/billing/${paymentId}`);
}

export type PaymentState = { error?: "otp" | "error" | "rateLimited"; pending?: true } | undefined;

export async function verifyPaymentAction(_prev: PaymentState, form: FormData): Promise<PaymentState> {
  const { userId } = await requireUser();
  const id = idSchema.safeParse(form.get("paymentId"));
  if (!id.success) return { error: "error" };
  try {
    await enforceRateLimit(`verify:user:${userId}`, 20, 600);
    const own = await ownPayment(userId, id.data);
    if (!own) return { error: "error" };
    if ((await verifyPayment(own.id)).status === "PENDING") return { pending: true };
  } catch (e) {
    return { error: e instanceof RateLimitError ? "rateLimited" : "error" };
  }
  redirect(`/billing/${id.data}`);
}

export async function confirmOtpAction(_prev: PaymentState, form: FormData): Promise<PaymentState> {
  const { userId } = await requireUser();
  const input = z.object({ paymentId: idSchema, otp: z.string().trim().regex(/^\d{4,8}$/) }).safeParse(Object.fromEntries(form));
  if (!input.success) return { error: "otp" };
  try {
    if ((await confirmPaymentOtp(userId, input.data.paymentId, input.data.otp)).status === "PENDING") return { pending: true };
  } catch (e) {
    if (e instanceof RateLimitError) return { error: "rateLimited" };
    return { error: e instanceof Error && e.message === "otp_rejected" ? "otp" : "error" };
  }
  redirect(`/billing/${input.data.paymentId}`);
}
