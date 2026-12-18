import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { SKILL_STATES } from "@/lib/adaptive";
import { childReport, isOnline } from "@/server/parent";
import { requireRole } from "@/server/session";

const CARD = "rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line";
const LEVEL_COLOR = { GAP: "bg-red-100 text-red-900 dark:bg-red-500/15 dark:text-red-200", FRAGILE: "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200", ACQUIRED: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200" } as const;
const SKILL_TONE: Record<string, string> = {
  MASTERED: "bg-emerald-500", TO_REVIEW: "bg-violet-500", CONSOLIDATING: "bg-sky-500", IN_PROGRESS: "bg-amber-400", NOT_MASTERED: "bg-rose-500", NOT_EVALUATED: "bg-slate-300",
};
const ADVICE_TONE: Record<string, string> = {
  inactive: "bg-rose-50 text-rose-900 ring-rose-200 dark:bg-rose-500/10 dark:text-rose-200 dark:ring-rose-500/25", neverActive: "bg-sky-50 text-sky-900 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:ring-sky-500/25", lowAccuracy: "bg-amber-50 text-amber-900 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/25", lateReviews: "bg-violet-50 text-violet-900 ring-violet-200 dark:bg-violet-500/10 dark:text-violet-200 dark:ring-violet-500/25",
  noPlan: "bg-sky-50 text-sky-900 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:ring-sky-500/25", examSoon: "bg-amber-50 text-amber-900 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/25", fewLessons: "bg-sky-50 text-sky-900 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-200 dark:ring-sky-500/25", steady: "bg-emerald-50 text-emerald-900 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/25",
};

export default async function ChildPage({ params }: { params: Promise<{ childId: string }> }) {
  const { childId } = await params;
  const { userId, locale } = await requireRole("PARENT");
  const report = await childReport(userId, childId.slice(0, 64), locale);
  if (!report) notFound();
  const [t, sk] = await Promise.all([getTranslations("parent"), getTranslations("skill")]);
  const { week, plan } = report;
  const pct = week.answered ? Math.round((week.correct / week.answered) * 100) : 0;
  const date = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "Africa/Douala" }).format(d);
  const short = (d: Date) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "Africa/Douala" }).format(d);
  const maxWeek = Math.max(1, ...report.trend.map((w) => w.answered));
  const skillTotal = Object.values(report.skills).reduce((a, b) => a + b, 0) || 1;

  return (
    <>
      <Link href="/parent" className="text-sm underline">← {t("title")}</Link>
      <header className="mt-3 rounded-3xl bg-gradient-to-br from-brand/10 to-accent/10 p-6 ring-1 ring-line">
        <h1 className="text-2xl font-bold sm:text-3xl">{report.name}{isOnline(report.onlineAt) && <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-brand/15 px-2.5 py-1 align-middle text-sm font-semibold text-brand"><span className="h-2 w-2 rounded-full bg-brand" />{t("online")}</span>}</h1>
        {report.targetExam && <p className="text-muted">{t("target", { exam: report.targetExam })}</p>}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label={t("statDays")} value={report.daysToExam ?? "—"} />
          <Stat label={t("statAnswered")} value={week.answered} />
          <Stat label={t("statAccuracy")} value={`${pct} %`} />
          <Stat label={t("statLast")} value={report.lastActiveAt ? short(report.lastActiveAt) : "—"} />
        </div>
      </header>

      <section className="mt-5 grid gap-2" aria-labelledby="advice-h">
        <h2 id="advice-h" className="sr-only">{t("adviceTitle")}</h2>
        {report.advice.map((a, i) => (
          <p key={i} role={a.key === "inactive" ? "alert" : undefined} className={`rounded-xl p-4 ring-1 ${ADVICE_TONE[a.key]}`}>
            <b>{t(`adviceTitle_${a.key}`)}</b> {t(`advice_${a.key}`, a as unknown as Record<string, number>)}
          </p>
        ))}
      </section>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <section className={CARD} aria-labelledby="trend-h">
          <h2 id="trend-h" className="font-bold">{t("trendTitle")}</h2>
          <div className="mt-4 flex h-36 items-end gap-2" role="img" aria-label={report.trend.map((w) => t("trendLabel", { date: short(w.weekStart), n: w.answered, ok: w.correct, min: w.minutes })).join(" ; ")}>
            {report.trend.map((w, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div className="flex w-full flex-col justify-end overflow-hidden rounded-t bg-surface-2" style={{ height: `${Math.max(4, (w.answered / maxWeek) * 100)}%` }}>
                  <div className="bg-brand" style={{ height: `${w.answered ? (w.correct / w.answered) * 100 : 0}%` }} />
                </div>
                <span className="text-[10px] text-muted">{short(w.weekStart)}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{t("trendLegend")}</p>
          <ul className="mt-3 grid grid-cols-2 gap-1 text-sm">
            <li>{t("activeDays", { n: week.activeDays })}</li>
            <li>{t("minutes", { n: week.minutes })}</li>
          </ul>
        </section>

        <section className={CARD} aria-labelledby="lessons-h">
          <h2 id="lessons-h" className="font-bold">{t("lessonsTitle")}</h2>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <Mini label={t("lessonsDone")} value={report.lessons.completed} />
            <Mini label={t("lessonsStarted")} value={report.lessons.inProgress} />
            <Mini label={t("lateReviews")} value={report.lateReviews + report.dueCards} tone={report.lateReviews + report.dueCards ? "text-violet-700 dark:text-violet-300" : undefined} />
          </div>
          {report.lessons.recent.length > 0 ? (
            <ul className="mt-4 divide-y divide-line text-sm">
              {report.lessons.recent.map((l, i) => (
                <li key={i} className="flex justify-between gap-2 py-2">
                  <span>{l.title}</span>
                  <span className="shrink-0 text-muted">{l.completedAt ? t("lessonDone", { date: short(l.completedAt) }) : t("lessonOngoing")}{l.quizScore !== null && ` · ${Math.round(l.quizScore * 100)} %`}</span>
                </li>
              ))}
            </ul>
          ) : <p className="mt-3 text-sm text-muted">{t("noLessons")}</p>}
        </section>

        <section className={CARD} aria-labelledby="skills-h">
          <h2 id="skills-h" className="font-bold">{t("skillsTitle")}</h2>
          <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-surface-2">
            {SKILL_STATES.map((s) => report.skills[s] > 0 && <span key={s} className={SKILL_TONE[s]} style={{ width: `${(report.skills[s] / skillTotal) * 100}%` }} />)}
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-1 text-sm">
            {SKILL_STATES.map((s) => <li key={s} className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${SKILL_TONE[s]}`} />{sk(s)} : <b>{report.skills[s]}</b></li>)}
          </ul>
          {report.detailed && report.mastered.length > 0 && (
            <>
              <h3 className="mt-4 text-sm font-semibold">{t("masteredTitle")}</h3>
              <ul className="mt-1 flex flex-wrap gap-1.5">{report.mastered.map((m) => <li key={m} className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs text-brand ring-1 ring-brand/20">{m}</li>)}</ul>
            </>
          )}
        </section>

        <section className={CARD} aria-labelledby="plan">
          <h2 id="plan" className="font-bold">{t("planTitle")}</h2>
          {plan ? (
            <>
              <p className="mt-1">{t("planProgress", { done: plan.done, total: plan.total })}</p>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-surface-2" role="presentation">
                <div className="h-full bg-brand" style={{ width: `${plan.total ? Math.round((plan.done / plan.total) * 100) : 0}%` }} />
              </div>
            </>
          ) : (
            <p className="mt-1 text-muted">{t("noPlan")}</p>
          )}
        </section>
      </div>

      {report.detailed ? (
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className={CARD} aria-labelledby="topics">
            <h2 id="topics" className="font-bold">{t("topicsTitle")}</h2>
            <ul className="mt-2 grid gap-2">
              {report.topics.map((tp) => (
                <li key={tp.topicId} className="flex items-center justify-between gap-2 text-sm">
                  <span>{tp.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${LEVEL_COLOR[tp.level]}`}>{t(tp.level)}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className={CARD} aria-labelledby="mocks">
            <h2 id="mocks" className="font-bold">{t("mocksTitle")}</h2>
            {report.mocks.length === 0 ? <p className="mt-1 text-muted">{t("noMocks")}</p> : (
              <ul className="mt-2 grid gap-1 text-sm">
                {report.mocks.map((m, i) => <li key={i}>{date(m.at)} — {t("mockRow", { title: m.title, score: m.score })}</li>)}
              </ul>
            )}
          </section>
        </div>
      ) : (
        <p className="mt-5 rounded-2xl bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">
          {t("premium")} <Link href="/pricing" className="font-semibold text-brand underline">{t("seePricing")}</Link>
        </p>
      )}
    </>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl bg-surface/80 p-3 shadow-sm ring-1 ring-line">
      <p className="text-2xl font-bold tabular-nums text-brand">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function Mini({ label, value, tone }: { label: string; value: number; tone?: string }) {
  return (
    <div className="rounded-xl bg-surface-2 p-2">
      <p className={`text-xl font-bold tabular-nums ${tone ?? ""}`}>{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
