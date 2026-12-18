import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { WarmOffline } from "@/components/offline";
import { currentPlan } from "@/server/billing";
import { hasCompletedDiagnostic } from "@/server/diagnostic";
import { getTonight, planOverview } from "@/server/plan";
import { requireUser } from "@/server/session";
import { btn } from "@/lib/ui";
import { generatePlanAction, mixedTasksAction, moreTasksAction } from "../actions";

export default async function PlanPage() {
  const { userId, locale } = await requireUser();
  const t = await getTranslations("plan");
  const overview = await planOverview(userId, locale);
  if (!overview) {
    if (!(await hasCompletedDiagnostic(userId))) redirect("/diagnostic");
    return (
      <form action={generatePlanAction}>
        <p>{t("noPlan")}</p>
        <button className={`${btn("primary")} mt-4`}>{t("makePlan")}</button>
      </form>
    );
  }
  const [tonight, { plan }] = await Promise.all([getTonight(userId, locale), currentPlan(userId)]);
  const day = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
  const pct = overview.total ? Math.round((overview.done / overview.total) * 100) : 0;

  return (
    <>
      {plan.offlineEnabled && <WarmOffline urls={tonight.filter((x) => x.status !== "DONE").map((x) => `/practice/${x.taskId}`)} />}
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-1 font-display text-3xl font-bold text-brand">{t("daysLeft", { days: overview.daysLeft })}</p>
      <div className="mt-3 h-2 rounded-full bg-surface-2" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-2 rounded-full bg-brand" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-sm text-muted">{t("progress", { done: overview.done, total: overview.total })}</p>

      <h2 className="mt-8 text-lg font-bold">{t("tonight")}</h2>
      {tonight.length === 0 && <p className="mt-2 text-muted">{t("noTask")}</p>}
      <ul className="mt-3 grid gap-3">
        {tonight.map((task) => (
          <li key={task.taskId} className="flex items-center justify-between rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
            <span className="font-medium">{task.topicName}</span>
            {task.status === "DONE" ? (
              <span className="text-sm font-semibold text-brand">✓ {t("done")}</span>
            ) : (
              <Link href={`/practice/${task.taskId}`} className={btn("primary", "sm")}>{t("start")}</Link>
            )}
          </li>
        ))}
      </ul>
      {plan.dailyExerciseCap == null && (
        <form action={moreTasksAction} className="mt-3">
          <button className={btn("outline", "sm")}>{t("moreTasks")}</button>
          <p className="mt-1 text-xs text-muted">{t("moreTasksHint")}</p>
        </form>
      )}
      <form action={mixedTasksAction} className="mt-3">
        <button className={btn("outline", "sm")}>🔀 {t("mixedTasks")}</button>
        <p className="mt-1 text-xs text-muted">{t("mixedTasksHint")}</p>
      </form>

      <h2 className="mt-8 text-lg font-bold">{t("upcoming")}</h2>
      <ul className="mt-3 grid gap-1 text-sm">
        {overview.upcoming.map((d) => (
          <li key={d.day.toISOString()} className="flex gap-3">
            <span className="w-24 shrink-0 text-muted">{day.format(d.day)}</span>
            <span>{d.topics.join(" · ")}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
