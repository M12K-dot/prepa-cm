import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { formatXaf } from "@/lib/format";
import { currentPlan, usage } from "@/server/billing";
import { paymentHistory } from "@/server/payment";
import { requireUser } from "@/server/session";

export default async function BillingPage() {
  const { userId, locale } = await requireUser();
  const [{ plan, endsAt }, used, payments, t] = await Promise.all([currentPlan(userId), usage(userId), paymentHistory(userId), getTranslations("billing")]);
  const date = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Africa/Douala" }).format(d);
  const cap = (n: number | null) => (n == null ? t("unlimited") : n);

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <section className="mt-4 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
        <p className="text-lg font-semibold">{t("current", { plan: locale === "en" ? plan.nameEn : plan.nameFr })}</p>
        {endsAt && <p className="text-muted">{t("until", { date: date(endsAt) })}</p>}
        <p className="mt-2">{t("usageToday", { used: used.exercisesToday, cap: cap(plan.dailyExerciseCap) })}</p>
        <p>{t("usageMonth", { used: used.mocksThisMonth, cap: cap(plan.monthlyMockCap) })}</p>
        <Link href="/pricing" className="mt-3 inline-block font-semibold text-brand underline">{t("change")}</Link>
      </section>

      <h2 className="mt-8 text-xl font-bold">{t("history")}</h2>
      {payments.length === 0 ? (
        <p className="mt-2 text-muted">{t("empty")}</p>
      ) : (
        <div className="mt-2 overflow-x-auto"><table className="w-full text-left text-sm">
          <thead className="text-muted">
            <tr><th className="py-2">{t("date")}</th><th>{t("plan")}</th><th className="text-right">{t("amount")}</th><th className="text-right">{t("status")}</th></tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td className="py-2"><Link href={`/billing/${p.id}`} className="text-brand underline">{date(p.createdAt)}</Link></td>
                <td>{locale === "en" ? p.plan.nameEn : p.plan.nameFr}</td>
                <td className="text-right">{formatXaf(p.amountPaid ?? p.amountRequested)}</td>
                <td className="text-right">{t(p.status)}</td>
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </>
  );
}
