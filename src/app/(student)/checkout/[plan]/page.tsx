import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { formatXaf } from "@/lib/format";
import { requireUser } from "@/server/session";
import { CheckoutForm } from "../../billing/forms";

export default async function CheckoutPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan: code } = await params;
  const { locale } = await requireUser();
  const plan = await db.plan.findFirst({ where: { code: code.slice(0, 32), active: true, priceXaf: { gt: 0 } } });
  if (!plan) notFound();
  const t = await getTranslations("checkout");
  const price = formatXaf(plan.priceXaf);
  return (
    <>
      <h1 className="text-2xl font-bold">{t("title", { plan: locale === "en" ? plan.nameEn : plan.nameFr })}</h1>
      <p className="mt-2 text-muted">{t("amount", { price })}</p>
      <CheckoutForm planCode={plan.code} price={price} />
    </>
  );
}
