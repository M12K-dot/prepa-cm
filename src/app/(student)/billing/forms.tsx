"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { checkoutAction, confirmOtpAction, verifyPaymentAction } from "./actions";

const BUTTON = "rounded-lg bg-brand px-5 py-3 font-semibold text-on-brand transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";
const INPUT = "mt-1 w-full rounded-lg border border-line bg-surface p-3 text-ink";
const NETWORKS = ["ORANGE_MONEY", "MTN_MOMO"] as const;

export function CheckoutForm({ planCode, price }: { planCode: string; price: string }) {
  const t = useTranslations("checkout");
  const [state, action, pending] = useActionState(checkoutAction, undefined);
  return (
    <form action={action} className="mt-6 grid gap-4">
      <input type="hidden" name="planCode" value={planCode} />
      <fieldset className="grid gap-2">
        <legend className="font-medium">{t("network")}</legend>
        {NETWORKS.map((n, i) => (
          <label key={n} className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-surface p-3 has-[:checked]:border-brand has-[:checked]:bg-brand/10">
            <input type="radio" name="network" value={n} required defaultChecked={i === 0} className="accent-emerald-700" />
            {t(n)}
          </label>
        ))}
      </fieldset>
      <label>{t("phone")}
        <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" maxLength={30} placeholder={t("phoneHint")} className={INPUT} />
      </label>
      <label className="flex items-start gap-3">
        <input type="checkbox" name="consent" required className="mt-1 accent-emerald-700" />
        <span>{t("consent", { price })}</span>
      </label>
      {state?.error && <p role="alert" className="text-red-600">{t(state.error)}</p>}
      <button disabled={pending} className={BUTTON}>{t("submit", { price })}</button>
    </form>
  );
}

export function PaymentActions({ paymentId, needsOtp }: { paymentId: string; needsOtp: boolean }) {
  const t = useTranslations("payment");
  const [vState, verify, verifying] = useActionState(verifyPaymentAction, undefined);
  const [oState, confirm, confirming] = useActionState(confirmOtpAction, undefined);
  const state = oState ?? vState;
  const message = state?.error === "otp" ? t("otpError") : state?.error ? t(state.error) : state?.pending ? t("stillPending") : null;
  return (
    <div className="mt-6 grid gap-6">
      {needsOtp && (
        <form action={confirm} className="grid gap-2">
          <input type="hidden" name="paymentId" value={paymentId} />
          <label>{t("otp")}
            <input name="otp" required inputMode="numeric" autoComplete="one-time-code" pattern="\d{4,8}" maxLength={8} className={INPUT} />
          </label>
          <button disabled={confirming} className={BUTTON}>{t("otpSubmit")}</button>
        </form>
      )}
      <form action={verify}>
        <input type="hidden" name="paymentId" value={paymentId} />
        <button disabled={verifying} className={BUTTON}>{t("check")}</button>
      </form>
      {message && <p role="status" className="text-amber-800">{message}</p>}
    </div>
  );
}
