"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { btn } from "@/lib/ui";
import { linkChildAction } from "./actions";

export function LinkChildForm() {
  const t = useTranslations("parent");
  const [state, action, pending] = useActionState(linkChildAction, undefined);
  return (
    <form action={action} className="mt-3 flex flex-wrap items-end gap-3">
      <label className="block grow">
        <span className="text-sm">{t("code")}</span>
        <input name="code" required minLength={4} maxLength={20} autoComplete="off" autoCapitalize="characters" aria-describedby="code-help"
          className="w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono text-base uppercase tracking-widest text-ink focus:outline-2 focus:outline-ring" />
      </label>
      <button disabled={pending} className={btn("primary")}>{t("link")}</button>
      <p id="code-help" className="w-full text-sm text-muted">{t("codeHelp")}</p>
      {state?.error && <p role="alert" className="w-full text-red-600">{t(state.error === "rateLimited" ? "rateLimited" : "invalidCode")}</p>}
    </form>
  );
}
