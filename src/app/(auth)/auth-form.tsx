"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/brand-mark";
import { PasswordInput } from "@/components/password-input";
import { ThemeToggle } from "@/components/theme-toggle";
import { btn } from "@/lib/ui";
import { consentAction, googleAction, loginAction, registerAction, type FormState } from "./actions";

interface Props {
  mode: "login" | "register";
  googleEnabled: boolean;
}

const input = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-base text-ink placeholder:text-muted focus:outline-2 focus:outline-ring";

export function AuthForm({ mode, googleEnabled }: Props) {
  const t = useTranslations("auth");
  const a = useTranslations("app");
  const [state, action, pending] = useActionState<FormState, FormData>(mode === "login" ? loginAction : registerAction, undefined);

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center p-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="inline-block"><BrandMark size={32} /></Link>
        <ThemeToggle />
      </div>
      <div className="rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-line">
        <h1 className="mb-6 text-2xl font-bold">{t(mode)}</h1>
        <form action={action} className="space-y-4">
          {mode === "register" && (
            <>
              <label className="block">
                <span className="text-sm text-muted">{t("name")}</span>
                <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={input} />
              </label>
              <fieldset>
                <legend className="text-sm text-muted">{t("role")}</legend>
                <label className="mr-4"><input type="radio" name="role" value="STUDENT" defaultChecked /> {t("roleStudent")}</label>
                <label><input type="radio" name="role" value="PARENT" /> {t("roleParent")}</label>
              </fieldset>
            </>
          )}
          <label className="block">
            <span className="text-sm text-muted">{t("email")}</span>
            <input name="email" type="email" required autoComplete="email" className={input} />
          </label>
          <label className="block">
            <span className="text-sm text-muted">{t("password")}</span>
            <PasswordInput name="password" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} className={input} />
          </label>
          {mode === "register" && (
            <label className="flex gap-2 text-sm">
              <input type="checkbox" name="consent" required className="mt-1" />
              <span>
                {t("consent")}{" "}
                <Link href="/confidentialite" target="_blank" className="text-brand underline">{a("privacy")}</Link> ·{" "}
                <Link href="/conditions" target="_blank" className="text-brand underline">{a("terms")}</Link>
              </span>
            </label>
          )}
          {mode === "register" && <DeviceOptIn />}
          {state?.error && (
            <p role="alert" className="text-sm text-red-600">
              {t(`errors.${state.error}`)}
              {state.fields?.length ? ` (${state.fields.map((f) => t(f === "name" || f === "email" || f === "password" || f === "role" ? f : "consentShort")).join(", ")})` : ""}
            </p>
          )}
          <button disabled={pending} className={`${btn("primary")} w-full`}>
            {t(mode)}
          </button>
        </form>

        {googleEnabled && (
          <form action={googleAction} className="mt-6 space-y-3 border-t border-line pt-6">
            <p className="text-center text-sm text-muted">{t("or")}</p>
            <button className={`${btn("outline")} w-full`}>{t("google")}</button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-muted">
          {mode === "login" ? t("noAccount") : t("hasAccount")}{" "}
          <Link href={mode === "login" ? "/register" : "/login"} className="font-semibold text-brand underline">
            {t(mode === "login" ? "register" : "login")}
          </Link>
        </p>
      </div>
    </main>
  );
}

// Après Google (ou un compte créé par l'admin) : l'utilisateur confirme son nom, choisit élève ou parent et consent.
export function CompleteAccountForm({ defaultName, isAdmin }: { defaultName: string; isAdmin: boolean }) {
  const t = useTranslations("auth");
  const a = useTranslations("app");
  const [state, action, pending] = useActionState<FormState, FormData>(consentAction, undefined);
  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="text-sm text-muted">{t("name")}</span>
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" defaultValue={defaultName} className={input} />
      </label>
      {isAdmin ? (
        <input type="hidden" name="role" value="STUDENT" />
      ) : (
        <fieldset>
          <legend className="text-sm text-muted">{t("role")}</legend>
          <label className="mr-4"><input type="radio" name="role" value="STUDENT" defaultChecked /> {t("roleStudent")}</label>
          <label><input type="radio" name="role" value="PARENT" /> {t("roleParent")}</label>
        </fieldset>
      )}
      <label className="flex gap-2 text-sm">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          {t("consent")}{" "}
          <Link href="/confidentialite" target="_blank" className="text-brand underline">{a("privacy")}</Link> ·{" "}
          <Link href="/conditions" target="_blank" className="text-brand underline">{a("terms")}</Link>
        </span>
      </label>
      <DeviceOptIn />
      {state?.error && <p role="alert" className="text-sm text-red-600">{t(`errors.${state.error}`)}</p>}
      <button disabled={pending} className={`${btn("primary")} w-full`}>{t("consentContinue")}</button>
    </form>
  );
}

// Accord facultatif, non coché par défaut : refuser ne bloque rien.
function DeviceOptIn() {
  const t = useTranslations("auth");
  return (
    <label className="flex gap-2 text-sm text-muted">
      <input type="checkbox" name="deviceOptIn" className="mt-1" />
      <span>{t("deviceOptIn")}</span>
    </label>
  );
}
