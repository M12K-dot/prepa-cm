// Écran Paiements : l'admin colle ses clés SasPay, actives dès l'enregistrement.
import { headers } from "next/headers";
import { getTranslations } from "next-intl/server";
import { requireRole } from "@/server/session";
import { secretStatuses } from "@/server/settings";
import { saveSecretAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function PaymentsSettingsPage({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  await requireRole("ADMIN");
  const t = await getTranslations("adminPay");
  const [statuses, sp, h] = await Promise.all([secretStatuses(), searchParams, headers()]);
  const webhookUrl = `https://${h.get("host") ?? "prepa-cm.vercel.app"}/api/webhooks/saspay`;
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="text-sm text-muted">{t("intro")}</p>
      {sp.ok && <p role="status" className="rounded-lg bg-brand/10 p-3 font-semibold text-brand ring-1 ring-brand/20">{t("saved")}</p>}
      {sp.error && <p role="alert" className="rounded-lg bg-rose-500/10 p-3 font-semibold text-rose-700 ring-1 ring-rose-500/20 dark:text-rose-300">{t("invalid")}</p>}
      {statuses.map((s) => (
        <form key={s.key} action={saveSecretAction} className="rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
          <input type="hidden" name="key" value={s.key} />
          <label className="block font-semibold" htmlFor={s.key}>{t(`label_${s.key}`)}</label>
          <p className="mt-1 text-sm text-muted">{t(`help_${s.key}`, { url: webhookUrl })}</p>
          <p className="mt-2 text-sm">
            {s.source === "none" ? <span className="font-semibold text-rose-600">{t(s.key === "SASPAY_API_KEY" ? "missing" : "missingOptional")}</span> : <span className="text-brand">{t(s.source === "screen" ? "activeScreen" : "activeEnv", { hint: s.hint })}</span>}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <input id={s.key} name="value" type="password" required minLength={8} maxLength={500} autoComplete="off" spellCheck={false} placeholder={t("placeholder")} className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-sm text-ink" />
            <button type="submit" className="rounded-lg bg-brand px-4 py-2 font-semibold text-on-brand transition hover:bg-brand-strong">{t("save")}</button>
          </div>
        </form>
      ))}
      <p className="text-xs text-muted">{t("warning")}</p>
    </div>
  );
}
