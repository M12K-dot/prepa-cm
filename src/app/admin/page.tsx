import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { formatXaf } from "@/lib/format";
import { db } from "@/lib/db";
import { revenueStats, reviewQueue } from "@/server/admin";
import { requireRole } from "@/server/session";
import { PlanForm } from "./forms";

export const dynamic = "force-dynamic";

const CARD = "rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line";

export default async function AdminPage() {
  const { locale } = await requireRole("ADMIN");
  const [s, review, plans, t, b] = await Promise.all([
    revenueStats(),
    reviewQueue(),
    db.plan.findMany({ orderBy: { sortOrder: "asc" } }),
    getTranslations("admin"),
    getTranslations("billing"),
  ]);
  const max = Math.max(1, ...s.months.map((m) => m.revenue));
  const month = (d: Date) => new Intl.DateTimeFormat(locale, { month: "short", timeZone: "Africa/Douala" }).format(d);
  const date = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Douala" }).format(d);
  const name = (code: string) => { const p = plans.find((x) => x.code === code); return p ? (locale === "en" ? p.nameEn : p.nameFr) : code; };
  const trend = s.lastMonth ? Math.round(((s.thisMonth - s.lastMonth) / s.lastMonth) * 100) : null;

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>

      <section aria-labelledby="rev" className="mt-4 grid gap-4 md:grid-cols-3">
        <h2 id="rev" className="sr-only">{t("revenueTitle")}</h2>
        <div className={`${CARD} md:col-span-1 border-l-4 border-brand`}>
          <p className="text-sm text-muted">{t("thisMonth")}</p>
          <p className="font-display text-3xl font-bold">{formatXaf(s.thisMonth)}</p>
          <p className="text-sm text-muted">
            {t("lastMonth")} : {formatXaf(s.lastMonth)}
            {trend != null && <span className={trend >= 0 ? "text-brand" : "text-red-600"}> ({trend >= 0 ? "+" : ""}{trend} %)</span>}
          </p>
          <p className="mt-3 text-sm">{t("pending", { n: s.pending })}</p>
          <p className="text-sm">{t("failed", { n: s.failed30d })}</p>
        </div>
        <figure className={`${CARD} md:col-span-2`}>
          <figcaption className="text-sm text-muted">{t("months")}</figcaption>
          <ol className="mt-3 flex h-40 items-end gap-3">
            {s.months.map((m) => (
              <li key={m.start.toISOString()} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs text-muted">{m.revenue ? formatXaf(m.revenue) : ""}</span>
                <span className="w-full rounded-t bg-brand" style={{ height: `${Math.max(2, (m.revenue / max) * 100)}%` }} aria-label={`${month(m.start)} : ${formatXaf(m.revenue)}`} />
                <span className="text-xs">{month(m.start)}</span>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <section className={`${CARD} mt-4`} aria-labelledby="byplan">
        <h2 id="byplan" className="font-bold">{t("byPlan")}</h2>
        <div className="mt-2 overflow-x-auto"><table className="w-full text-left text-sm">
          <thead className="text-muted"><tr><th className="py-1">{t("plan")}</th><th className="text-right">{t("revenue")}</th><th className="text-right">{t("payments")}</th><th className="text-right">{t("subscribers")}</th></tr></thead>
          <tbody>
            {s.byPlan.map((p) => (
              <tr key={p.planCode} className="border-t border-line">
                <td className="py-1">{name(p.planCode)}</td><td className="text-right">{formatXaf(p.revenue)}</td><td className="text-right">{p.payments}</td><td className="text-right">{p.activeSubscribers}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className={CARD} aria-labelledby="users">
          <h2 id="users" className="font-bold">{t("usersTitle")}</h2>
          <p>{t("students", { n: s.users.students })}</p>
          <p>{t("parents", { n: s.users.parents })}</p>
          <p>{t("new30d", { n: s.users.new30d })}</p>
        </section>
        <section className={CARD} aria-labelledby="prices">
          <h2 id="prices" className="font-bold">{t("pricesTitle")}</h2>
          <p className="mt-1 text-sm text-muted">{t("plansHelp")}</p>
        </section>
      </div>

      <section className="mt-4 space-y-3" aria-label={t("pricesTitle")}>
        {plans.map((p) => <PlanForm key={p.code} plan={p} />)}
      </section>

      <section className={`${CARD} mt-4 border-l-4 border-amber-500`} aria-labelledby="review">
        <h2 id="review" className="font-bold">{t("reviewTitle")}</h2>
        {review.deadJobs.length > 0 && (
          <p className="mt-1 text-sm font-semibold text-red-600"><Link href="/admin/supervision" className="underline">{t("deadLink", { n: review.deadJobs.length })}</Link></p>
        )}
        {review.issues.length === 0 ? (
          <p className="text-sm text-muted">{t("reviewNone")}</p>
        ) : (
          <ul className="mt-2 space-y-1 text-sm">
            {review.issues.map((i) => (
              <li key={i.id}>{date(i.at)} · {t(i.action === "payment_underpaid" ? "underpaid" : "mismatch")} · <span className="font-mono">{i.reference}</span></li>
            ))}
          </ul>
        )}
      </section>

      <section className={`${CARD} mt-4 overflow-x-auto`} aria-labelledby="recent">
        <h2 id="recent" className="font-bold">{t("recentTitle")}</h2>
        <table className="mt-2 w-full text-left text-sm">
          <thead className="text-muted"><tr><th className="py-1">{t("date")}</th><th>{t("email")}</th><th>{t("plan")}</th><th>{t("reference")}</th><th className="text-right">{t("amount")}</th><th className="text-right">{t("status")}</th></tr></thead>
          <tbody>
            {s.recent.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="py-1">{date(p.createdAt)}</td><td>{p.email}</td><td>{name(p.planCode)}</td><td className="font-mono text-xs">{p.reference}</td>
                <td className="text-right">{formatXaf(p.amount)}</td><td className="text-right">{b(p.status as "PENDING" | "SUCCESS" | "FAILED")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
