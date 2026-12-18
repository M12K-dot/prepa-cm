import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { BrandMark } from "@/components/brand-mark";
import { LangSwitch } from "@/components/lang-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { formatPhone } from "@/lib/format";
import { accountInfo, hasPassword } from "@/server/account";
import { parentsOf } from "@/server/parent";
import { requireUser } from "@/server/session";
import { deviceOptInAction, regenerateCodeAction, unlinkParentAction } from "./actions";
import { DeleteForm, PhoneForm } from "./forms";

const CARD = "mt-6 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line";

export default async function AccountPage() {
  const { userId, locale } = await requireUser();
  const [info, parents, needsPassword, t, n] = await Promise.all([accountInfo(userId), parentsOf(userId), hasPassword(userId), getTranslations("account"), getTranslations("nav")]);
  return (
    <main className="mx-auto max-w-3xl p-4 pb-16">
      <header className="flex items-center justify-between gap-3">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-ink">
          <BrandMark size={24} /><span aria-hidden>←</span> {n("plan")}
        </Link>
        <span className="flex items-center gap-2"><LangSwitch /><ThemeToggle /></span>
      </header>
      <h1 className="mt-6 text-2xl font-bold">{t("title")}</h1>
      <p className="text-muted">{info.name} · {info.email}</p>
      {info.consentAt && <p className="text-sm text-muted">{t("consentAt", { date: new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Africa/Douala" }).format(info.consentAt) })}</p>}

      {info.profile && (
        <section className={CARD} aria-labelledby="parent-code">
          <h2 id="parent-code" className="font-bold">{t("parentTitle")}</h2>
          <p className="mt-1 text-sm text-muted">{t("parentHelp")}</p>
          <p className="mt-2 font-mono text-2xl tracking-widest">{info.profile.parentCode}</p>
          <form action={regenerateCodeAction} className="mt-2">
            <button className="text-sm font-semibold text-brand underline">{t("regenerate")}</button>
            <p className="text-xs text-muted">{t("regenerateHelp")}</p>
          </form>
          <h3 className="mt-4 font-semibold">{t("parentsTitle")}</h3>
          {parents.length === 0 ? (
            <p className="text-sm text-muted">{t("parentsNone")}</p>
          ) : (
            <ul className="mt-1 divide-y divide-line">
              {parents.map(({ parent }) => (
                <li key={parent.id} className="flex items-center justify-between py-2 text-sm">
                  <span>{parent.name ?? parent.email.replace(/^(.).*@/, "$1…@")}</span>
                  <form action={unlinkParentAction}>
                    <input type="hidden" name="parentId" value={parent.id} />
                    <button className="font-semibold text-red-600 underline">{t("unlink")}</button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className={CARD} aria-labelledby="phone-title">
        <h2 id="phone-title" className="font-bold">{t("phoneTitle")}</h2>
        <PhoneForm phone={info.phone ? formatPhone(info.phone) : ""} reminders={info.remindersOptIn} />
      </section>

      <section className={CARD} aria-labelledby="data-title">
        <h2 id="data-title" className="font-bold">{t("dataTitle")}</h2>
        <p className="mt-1 text-sm text-muted">{t("dataHelp")}</p>
        <a href="/api/account/export" download className="mt-3 inline-block font-semibold text-brand underline">{t("export")}</a>
        <form action={deviceOptInAction} className="mt-4 border-t border-line pt-3">
          <p className="text-sm text-muted">{info.deviceOptIn ? t("deviceOn") : t("deviceOff")}</p>
          {!info.deviceOptIn && <input type="hidden" name="optIn" value="on" />}
          <button className="mt-1 text-sm font-semibold text-brand underline">{info.deviceOptIn ? t("deviceStop") : t("deviceStart")}</button>
        </form>
      </section>

      <section className={`${CARD} border border-red-500/30`} aria-labelledby="delete-title">
        <h2 id="delete-title" className="font-bold text-red-600">{t("deleteTitle")}</h2>
        <p className="mt-1 text-sm text-muted">{t("deleteHelp")}</p>
        <DeleteForm needsPassword={needsPassword} />
      </section>
      <Link href="/dashboard" className="mt-6 inline-block font-semibold text-brand underline">{n("plan")}</Link>
    </main>
  );
}
