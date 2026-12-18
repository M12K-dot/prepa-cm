import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { childReport, childrenOf, isOnline } from "@/server/parent";
import { requireRole } from "@/server/session";
import { LinkChildForm } from "./forms";

export default async function ParentHome() {
  const { userId, locale } = await requireRole("PARENT");
  const [links, t] = await Promise.all([childrenOf(userId), getTranslations("parent")]);
  const reports = await Promise.all(links.map(({ child }) => childReport(userId, child.id, locale)));
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">{t("title")}</h1>
      {links.length === 0 ? (
        <p className="mt-2 text-muted">{t("empty")}</p>
      ) : (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {links.map(({ child }, i) => {
            const r = reports[i];
            const alert = r?.advice.find((a) => a.key !== "steady");
            const pct = r?.week.answered ? Math.round((r.week.correct / r.week.answered) * 100) : 0;
            return (
              <li key={child.id} className="rounded-2xl bg-gradient-to-br from-brand/10 to-accent/10 p-5 shadow-sm ring-1 ring-line">
                <p className="text-lg font-bold">{child.name}{isOnline(child.lastSeenAt) && <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-brand/15 px-2 py-0.5 align-middle text-xs font-semibold text-brand"><span className="h-2 w-2 rounded-full bg-brand" />{t("online")}</span>}</p>
                {child.profile?.targetExam && <p className="text-sm text-muted">{t("target", { exam: child.profile.targetExam })}</p>}
                {r && (
                  <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-surface/80 p-2"><dt className="text-xs text-muted">{t("statDays")}</dt><dd className="text-xl font-bold tabular-nums text-brand">{r.daysToExam ?? "—"}</dd></div>
                    <div className="rounded-xl bg-surface/80 p-2"><dt className="text-xs text-muted">{t("statAnswered")}</dt><dd className="text-xl font-bold tabular-nums text-brand">{r.week.answered}</dd></div>
                    <div className="rounded-xl bg-surface/80 p-2"><dt className="text-xs text-muted">{t("statAccuracy")}</dt><dd className="text-xl font-bold tabular-nums text-brand">{pct} %</dd></div>
                  </dl>
                )}
                {alert && <p className={`mt-3 rounded-lg p-2 text-sm ${alert.key === "inactive" ? "bg-rose-100 text-rose-900 dark:bg-rose-500/10 dark:text-rose-200" : "bg-amber-100 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"}`}><b>{t(`adviceTitle_${alert.key}`)}</b> {t(`advice_${alert.key}`, alert as unknown as Record<string, number>)}</p>}
                <Link href={`/parent/${child.id}`} className="mt-3 inline-block font-semibold text-brand underline">{t("see")}</Link>
              </li>
            );
          })}
        </ul>
      )}
      <section className="mt-8 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line" aria-labelledby="link-title">
        <h2 id="link-title" className="font-bold">{t("linkTitle")}</h2>
        <LinkChildForm />
      </section>
    </>
  );
}
