import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import type { Plan } from "@prisma/client";
import { auth } from "@/auth";
import { BrandMark } from "@/components/brand-mark";
import { LangSwitch } from "@/components/lang-switch";
import { formatXaf } from "@/lib/format";
import { currentPlan, listPlans } from "@/server/billing";

// Habillage par niveau : bandeau de couleur, du plus simple au plus complet.
const TIER: Record<string, { band: string; card: string; name: string; button: string }> = {
  FREE: { band: "bg-slate-300", card: "bg-surface text-ink ring-1 ring-line", name: "text-muted", button: "border-2 border-brand text-brand hover:bg-surface-2" },
  ESSENTIEL: { band: "bg-gradient-to-r from-amber-300 to-amber-500", card: "bg-surface text-ink ring-2 ring-amber-400", name: "text-amber-600 dark:text-amber-400", button: "bg-amber-400 text-amber-950 hover:bg-amber-300" },
  PREMIUM: { band: "bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200", card: "bg-slate-950 text-white ring-1 ring-amber-300/40", name: "text-amber-300", button: "bg-gradient-to-r from-amber-300 to-amber-400 text-slate-950 hover:from-amber-200 hover:to-amber-300" },
};

type Row = { key: string; value: (p: Plan) => boolean | string };

function Check({ on, dark }: { on: boolean; dark: boolean }) {
  return on ? (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-5 w-5 shrink-0 ${dark ? "text-amber-300" : "text-brand"}`}><path d="M4 10.5 8 14.5 16 5.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`h-5 w-5 shrink-0 ${dark ? "text-slate-600" : "text-muted/50"}`}><path d="M5 10h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
  );
}

export default async function PricingPage() {
  const [session, plans, locale, t, app] = await Promise.all([auth(), listPlans(), getLocale(), getTranslations("pricing"), getTranslations("app")]);
  const current = session?.user ? (await currentPlan(session.user.id)).plan.code : null;
  const always = () => true;
  const rows: Row[] = [
    { key: "diagnostic", value: always },
    { key: "plan", value: always },
    { key: "corrections", value: always },
    { key: "ranking", value: always },
    { key: "exercises", value: (p) => (p.dailyExerciseCap == null ? t("unlimited") : p.dailyExerciseCap > 0 && t("perDay", { n: p.dailyExerciseCap })) },
    { key: "mocks", value: (p) => (p.monthlyMockCap == null ? t("unlimited") : p.monthlyMockCap > 0 && t("perMonthN", { n: p.monthlyMockCap })) },
    { key: "offline", value: (p) => p.offlineEnabled },
    { key: "parent", value: (p) => p.parentDashboard },
  ];

  return (
    <main className="min-h-screen bg-bg">
      <div className="bg-slate-950 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.25),transparent_60%)] pb-40 text-white">
        <div className="mx-auto max-w-5xl px-6 pt-6">
          <header className="flex items-center justify-between">
            <Link href="/" className="text-lg"><BrandMark size={28} name={app("name")} light /></Link>
            <LangSwitch />
          </header>
          <h1 className="mt-12 text-center text-4xl font-bold sm:text-5xl">{t("title")}</h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-300">{t("subtitle")}</p>
        </div>
      </div>

      <ul className="mx-auto -mt-32 grid max-w-5xl gap-6 px-6 md:grid-cols-3 md:items-start">
        {plans.map((p) => {
          const tier = TIER[p.code] ?? TIER.FREE;
          const dark = p.code === "PREMIUM";
          const name = locale === "en" ? p.nameEn : p.nameFr;
          const isCurrent = current === p.code;
          const pitch = (locale === "en" ? p.pitchEn : p.pitchFr) ?? (t.has(`pitch_${p.code}`) ? t(`pitch_${p.code}`) : "");
          const extras = locale === "en" ? p.extrasEn : p.extrasFr;
          return (
            <li key={p.code} className={`relative flex flex-col overflow-hidden rounded-3xl transition ${tier.card} ${p.recommended ? "shadow-xl ring-2 ring-amber-400 md:-translate-y-3" : ""}`}>
              <div className={`h-2 ${tier.band}`} />
              {p.recommended && (
                <p className="absolute right-4 top-5 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-950">{t("recommended")}</p>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h2 className={`font-display text-2xl font-bold ${tier.name}`}>{name}</h2>
                {pitch && <p className={`mt-1 text-sm ${dark ? "text-slate-300" : "text-muted"}`}>{pitch}</p>}
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold tabular-nums">{p.priceXaf === 0 ? t("free") : formatXaf(p.priceXaf)}</span>
                  {p.priceXaf > 0 && <span className={dark ? "text-slate-400" : "text-muted"}>{t("month")}</span>}
                </p>

                <div className="mt-6">
                  {isCurrent ? (
                    <p className={`rounded-xl p-3 text-center font-semibold ${dark ? "bg-white/10 text-amber-200" : "bg-brand/10 text-brand"}`}>{t("current")}</p>
                  ) : p.priceXaf === 0 ? (
                    !session?.user && <Link href="/register" className={`block rounded-xl p-3 text-center font-semibold ${tier.button}`}>{t("start")}</Link>
                  ) : (
                    <Link href={`/checkout/${p.code}`} className={`block rounded-xl p-3 text-center font-bold shadow-sm ${tier.button}`}>{t("choose", { plan: name })}</Link>
                  )}
                </div>

                <ul className={`mt-6 grid gap-3 border-t pt-5 text-sm ${dark ? "border-white/10" : "border-line"}`}>
                  {rows.map((r) => {
                    const v = r.value(p);
                    const on = v !== false;
                    return (
                      <li key={r.key} className={`flex items-start gap-2 ${on ? "" : dark ? "text-slate-500" : "text-muted"}`}>
                        <Check on={on} dark={dark} />
                        <span>
                          {t(`row_${r.key}`)}
                          {typeof v === "string" && <strong className="block font-semibold">{v}</strong>}
                          {!on && <span className="sr-only"> : {t("no")}</span>}
                        </span>
                      </li>
                    );
                  })}
                  {extras.map((x) => (
                    <li key={x} className="flex items-start gap-2 font-medium"><Check on dark={dark} /><span>{x}</span></li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mx-auto max-w-5xl px-6 py-10 text-center text-sm text-muted">{t("noRenew")}</p>
    </main>
  );
}
