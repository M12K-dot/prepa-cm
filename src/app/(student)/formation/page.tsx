import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { currentPlan } from "@/server/billing";
import { listFormationJobs } from "@/server/formation";
import { requireUser } from "@/server/session";
import { QuotaNotice } from "@/components/quota-notice";
import { FormationUpload } from "./formation-upload";

export default async function FormationPage() {
  const { userId, locale } = await requireUser();
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  if (!profile?.targetExam) redirect("/onboarding");
  const t = await getTranslations("formation");
  const { plan } = await currentPlan(userId);
  const premium = plan.code !== "FREE";
  const jobs = premium ? await listFormationJobs(userId) : [];

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-2 text-muted">{t("intro")}</p>

      {!premium ? (
        <QuotaNotice kind="formation" />
      ) : (
        <>
          <FormationUpload />
          <section className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-bold"><span className="h-6 w-1.5 rounded-full bg-brand" />{t("history")}</h2>
            {jobs.length === 0 ? (
              <p className="mt-3 text-muted">{t("historyEmpty")}</p>
            ) : (
              <ul className="mt-3 grid gap-2">
                {jobs.map((j) => (
                  <li key={j.id}>
                    <Link href={`/formation/${j.id}`} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface-2 p-3 ring-1 ring-line hover:ring-brand/40">
                      <span className="text-sm text-muted">{new Date(j.createdAt).toLocaleString(locale)}</span>
                      <span className="text-sm font-medium">
                        {j.status === "READY" ? t("addedToPlan", { count: j.result?.addedToPlan ?? 0 }) : j.status === "FAILED" ? t(`error.${j.error ?? "server"}`) : t("processing")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </>
  );
}
