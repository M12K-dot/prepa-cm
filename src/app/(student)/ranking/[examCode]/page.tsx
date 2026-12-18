import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { examRanking } from "@/server/mock";
import { requireUser } from "@/server/session";

export default async function RankingPage({ params }: { params: Promise<{ examCode: string }> }) {
  const { examCode } = await params;
  const { userId, locale } = await requireUser();
  const exam = await db.exam.findUnique({ where: { code: examCode.slice(0, 40) } });
  if (!exam) notFound();
  const [t, ranking] = await Promise.all([getTranslations("ranking"), examRanking(exam.code, userId)]);
  return (
    <>
      <h1 className="text-2xl font-bold">{t("title", { exam: locale === "en" ? exam.nameEn : exam.nameFr })}</h1>
      <p className="mt-1 text-muted">{t("intro")}</p>
      <p className="mt-4 rounded-xl bg-brand/10 p-4 font-semibold text-brand ring-1 ring-brand/20">
        {ranking.me ? t("me", { rank: ranking.me.rank, total: ranking.total, pct: ranking.me.percentile }) : t("none")}
      </p>
      <div className="mt-6 overflow-x-auto"><table className="w-full overflow-hidden rounded-xl bg-surface text-left shadow-sm ring-1 ring-line">
        <thead className="bg-surface-2 text-sm">
          <tr><th className="p-3">{t("rank")}</th><th className="p-3">{t("pseudo")}</th><th className="p-3 text-right">{t("score")}</th></tr>
        </thead>
        <tbody>
          {ranking.top.map((r) => (
            <tr key={`${r.rank}-${r.pseudonym}`} className={r.userId === "me" ? "bg-brand/10 font-semibold" : "border-t border-line"}>
              <td className="p-3 tabular-nums">{r.rank}</td>
              <td className="p-3">{r.pseudonym} {r.userId === "me" && t("you")}</td>
              <td className="p-3 text-right tabular-nums">{r.score.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </>
  );
}
