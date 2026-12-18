"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { PasswordInput } from "@/components/password-input";
import { confirmPhoneAction, deleteAccountAction, savePhoneAction, type PhoneState } from "./actions";

const INPUT = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-base text-ink focus:outline-2 focus:outline-ring";
const BUTTON = "rounded-lg bg-brand px-5 py-3 font-semibold text-on-brand transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";

// Deux étapes dans un même formulaire : numéro, puis code reçu par SMS/WhatsApp.
async function phoneStep(prev: PhoneState, form: FormData): Promise<PhoneState> {
  return form.get("step") === "confirm" ? confirmPhoneAction(prev, form) : savePhoneAction(prev, form);
}

const PHONE_ERRORS = { invalid: "invalidPhone", rateLimited: "rateLimited", sendFailed: "sendFailed", codeWrong: "codeWrong", codeExpired: "codeExpired", codeLocked: "codeLocked" } as const;

export function PhoneForm({ phone, reminders }: { phone: string; reminders: boolean }) {
  const t = useTranslations("account");
  const [state, action, pending] = useActionState(phoneStep, undefined);
  const error = state?.error && <p role="alert" className="text-red-600">{t(PHONE_ERRORS[state.error])}</p>;
  if (state?.pending) {
    return (
      <form action={action} className="mt-3 space-y-3">
        <input type="hidden" name="step" value="confirm" />
        <p role="status" className="text-sm text-muted">{t("codeSent", { phone: state.pending.phone })}</p>
        <label className="block">
          <span className="text-sm">{t("code")}</span>
          <input name="code" required inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} className={INPUT} />
        </label>
        {error}
        <button disabled={pending} className={BUTTON}>{t("confirm")}</button>
      </form>
    );
  }
  return (
    <form action={action} className="mt-3 space-y-3">
      <label className="block">
        <span className="text-sm">{t("phone")}</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={30} defaultValue={phone} className={INPUT} aria-describedby="phone-help" />
      </label>
      <p id="phone-help" className="text-sm text-muted">{t("phoneHelp")} {t("removePhone")}</p>
      <label className="flex gap-2 text-sm">
        <input type="checkbox" name="reminders" defaultChecked={reminders} className="mt-1" />
        <span>{t("reminders")}</span>
      </label>
      {(state?.ok || state?.verified) && <p role="status" className="text-brand">{t(state.verified ? "verified" : "saved")}</p>}
      {error}
      <button disabled={pending} className={BUTTON}>{t("save")}</button>
    </form>
  );
}

export function DeleteForm({ needsPassword }: { needsPassword: boolean }) {
  const t = useTranslations("account");
  const [state, action, pending] = useActionState(deleteAccountAction, undefined);
  return (
    <form action={action} className="mt-3 space-y-3">
      <label className="block">
        <span className="text-sm">{t("deleteConfirm")}</span>
        <input name="email" type="email" required autoComplete="off" className={INPUT} />
      </label>
      {needsPassword && (
        <label className="block">
          <span className="text-sm">{t("deletePassword")}</span>
          <PasswordInput name="password" required autoComplete="current-password" maxLength={200} className={INPUT} />
        </label>
      )}
      {state?.error && <p role="alert" className="text-red-600">{t(state.error === "password" ? "deletePasswordWrong" : state.error === "rateLimited" ? "rateLimited" : "deleteMismatch")}</p>}
      <button disabled={pending} className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700 focus-visible:outline-2 disabled:opacity-60">{t("delete")}</button>
    </form>
  );
}
