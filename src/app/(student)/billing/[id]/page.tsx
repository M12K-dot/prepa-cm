import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { formatXaf } from "@/lib/format";
import { checkoutUrlOf, ownPayment } from "@/server/payment";
import { requireUser } from "@/server/session";
import { PaymentActions } from "../forms";

export default async function PaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { userId, locale } = await requireUser();
  const payment = await ownPayment(userId, id.slice(0, 64));
  if (!payment) notFound();
  const t = await getTranslations("payment");
  const plan = locale === "en" ? payment.plan.nameEn : payment.plan.nameFr;
  const checkoutUrl = checkoutUrlOf(payment);
  const date = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Africa/Douala" }).format(d);

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title", { plan })}</h1>
      <p className="text-sm text-muted">{t("reference", { ref: payment.reference })}</p>
      {payment.status === "PENDING" && (
        <>
          <p className="mt-4">{t("pending")}</p>
          {checkoutUrl && (
            <a href={checkoutUrl} rel="noopener noreferrer" className="mt-4 inline-block rounded-lg bg-brand px-4 py-2 font-semibold text-on-brand transition hover:bg-brand-strong">
              {t("finish")}
            </a>
          )}
          <PaymentActions paymentId={payment.id} needsOtp={payment.needsOtp} />
        </>
      )}
      {payment.status === "SUCCESS" && payment.subscription && (
        <p role="status" className="mt-4 rounded-lg bg-brand/10 p-4 font-semibold text-brand ring-1 ring-brand/20">{t("success", { plan, date: date(payment.subscription.endsAt) })}</p>
      )}
      {payment.status === "SUCCESS" && !payment.subscription && (
        <p role="status" className="mt-4 rounded-lg bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">{t("underpaid", { paid: formatXaf(payment.amountPaid ?? 0) })}</p>
      )}
      {payment.status === "FAILED" && (
        <>
          <p role="alert" className="mt-4 rounded-lg bg-red-500/10 p-4 text-red-700 ring-1 ring-red-500/20 dark:text-red-300">{t("failed")}</p>
          <Link href={`/checkout/${payment.planCode}`} className="mt-4 inline-block underline">{t("retry")}</Link>
        </>
      )}
    </>
  );
}
