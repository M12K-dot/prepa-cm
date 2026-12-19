import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { duelSubjects, listDuels, type DuelSummary } from "@/server/duel";
import { requireUser } from "@/server/session";
import { CreateDuelForm, JoinDuelForm, MatchForm } from "./forms";

const STATUS_STYLE = {
  PENDING: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200",
  ACTIVE: "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-200",
  COMPLETED: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200",
  DECLINED: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
  EXPIRED: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
} as const;

export default async function DuelPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { userId, locale } = await requireUser();
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  if (!profile?.targetExam) redirect("/onboarding");
  const [t, subjects, duels, { code }] = await Promise.all([
    getTranslations("duel"),
    duelSubjects(profile.targetExam, locale),
    listDuels(userId, locale),
    searchParams,
  ]);

  const score = (d: DuelSummary) => (d.status === "COMPLETED" ? ` ${d.meScore ?? 0}–${d.opponentScore ?? 0}` : "");

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-2 text-muted">{t("intro")}</p>

      <section className="mt-8 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
        <h2 className="text-lg font-bold">{t("match")}</h2>
        <p className="mt-1 text-sm text-muted">{t("matchHelp")}</p>
        <MatchForm subjects={subjects} />
      </section>

      <section className="mt-6 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
        <h2 className="text-lg font-bold">{t("newTitle")}</h2>
        <p className="mt-1 text-sm text-muted">{t("newHelp")}</p>
        <CreateDuelForm subjects={subjects} />
      </section>

      <section className="mt-6 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
        <h2 className="text-lg font-bold">{t("join")}</h2>
        <p className="mt-1 text-sm text-muted">{t("joinHelp")}</p>
        <JoinDuelForm defaultCode={code ?? ""} />
      </section>

      <h2 className="mt-10 text-xl font-bold">{t("myDuels")}</h2>
      {duels.length === 0 ? (
        <p className="mt-2 text-muted">{t("noDuels")}</p>
      ) : (
        <ul className="mt-4 grid gap-3">
          {duels.map((d) => (
            <li key={d.id}>
              <Link href={`/duel/${d.id}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line transition hover:ring-brand">
                <span>
                  <span className="font-medium">{d.subjectName}</span>
                  <span className="ml-2 text-xs font-semibold uppercase text-muted">{d.mode === "LIVE" ? t("live") : t("modeAsync")}</span>
                  <span className="block text-sm text-muted">{d.opponentName ? t("vs", { name: d.opponentName }) : t("vsPending")}</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[d.status]}`}>{t(`status.${d.status}`)}{score(d)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
