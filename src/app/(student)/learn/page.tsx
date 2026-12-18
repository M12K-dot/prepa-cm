import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { SkillState } from "@/lib/adaptive";
import { learningPath } from "@/server/learn";
import { requireUser } from "@/server/session";
import { btn } from "@/lib/ui";

const STATES: SkillState[] = ["TO_REVIEW", "NOT_MASTERED", "IN_PROGRESS", "CONSOLIDATING", "MASTERED", "NOT_EVALUATED"];
const TONE: Record<SkillState, string> = {
  MASTERED: "bg-emerald-500", TO_REVIEW: "bg-violet-500", CONSOLIDATING: "bg-sky-500", IN_PROGRESS: "bg-amber-400", NOT_MASTERED: "bg-rose-500", NOT_EVALUATED: "bg-slate-300",
};
const REASON_TONE: Record<string, string> = {
  PREREQUISITE: "bg-rose-50 text-rose-900 dark:bg-rose-500/10 dark:text-rose-200", GAP: "bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200", REVIEW: "bg-violet-50 text-violet-900 dark:bg-violet-500/10 dark:text-violet-200", CONTINUE: "bg-sky-50 text-sky-900 dark:bg-sky-500/10 dark:text-sky-200", DISCOVER: "bg-slate-50 text-slate-800 dark:bg-white/5 dark:text-slate-200",
};

export default async function LearnPage() {
  const { userId, locale } = await requireUser();
  const path = await learningPath(userId, locale);
  if (!path) redirect("/onboarding");
  const [t, sk] = await Promise.all([getTranslations("learn"), getTranslations("skill")]);
  const counts = STATES.map((s) => ({ s, n: path.skills.filter((k) => k.state === s).length }));
  const total = path.skills.length || 1;
  const evaluated = path.skills.some((k) => k.state !== "NOT_EVALUATED");

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-1 text-muted">{path.daysToExam !== null ? t("subtitleDays", { days: path.daysToExam }) : t("subtitle")}</p>

      <section aria-labelledby="skills-h" className="mt-6 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
        <h2 id="skills-h" className="font-bold">{t("skillsTitle", { n: path.skills.length })}</h2>
        <div className="mt-3 flex h-3 overflow-hidden rounded-full" role="img" aria-label={counts.map((c) => `${sk(c.s)} : ${c.n}`).join(", ")}>
          {counts.map((c) => c.n > 0 && <span key={c.s} className={TONE[c.s]} style={{ width: `${(c.n / total) * 100}%` }} />)}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {counts.map((c) => <li key={c.s} className="flex items-center gap-1.5"><span className={`h-2.5 w-2.5 rounded-full ${TONE[c.s]}`} />{sk(c.s)} : <b>{c.n}</b></li>)}
        </ul>
        {!evaluated && <p className="mt-3 text-sm">{t("noDiagnostic")} <Link href="/diagnostic" className="font-semibold text-brand underline">{t("takeDiagnostic")}</Link></p>}
      </section>

      <section aria-labelledby="path-h" className="mt-6">
        <h2 id="path-h" className="text-lg font-bold">{t("pathTitle")}</h2>
        {path.lessonsAvailable === 0 ? (
          <p className="mt-2 rounded-xl bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">{t("noLessons")}</p>
        ) : path.steps.length === 0 ? (
          <p className="mt-2 rounded-xl bg-brand/10 p-4 font-medium text-brand ring-1 ring-brand/20">{t("allMastered")}</p>
        ) : (
          <ol className="mt-3 grid gap-3">
            {path.steps.map((s, i) => (
              <li key={`${s.topicCode}-${i}`} className="flex gap-3 rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-line">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-on-brand">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${REASON_TONE[s.reason]}`}>
                    {s.forTopicName ? t("reason_PREREQUISITE_for", { topic: s.forTopicName }) : t(`reason_${s.reason}`)}
                  </p>
                  <p className="mt-1 font-semibold">{s.lesson?.title ?? s.topicName}</p>
                  <p className="text-sm text-muted">{s.topicName} · {sk(s.state)}{s.lesson && ` · ${t("duration", { min: s.lesson.durationMin })}`}</p>
                </div>
                {s.lesson && <Link href={`/learn/${s.lesson.slug}`} className={`${btn("primary", "sm")} self-center`}>{t("open")}</Link>}
              </li>
            ))}
          </ol>
        )}
        <p className="mt-3 text-sm text-muted">{t("pathHelp")}</p>
      </section>

      <section aria-labelledby="by-subject" className="mt-8">
        <h2 id="by-subject" className="text-lg font-bold">{t("bySubject")}</h2>
        <div className="mt-3 grid gap-2">
          {[...new Map(path.skills.map((k) => [k.subjectCode, k.subjectName]))].map(([subject, subjectName]) => (
            <details key={subject} className="rounded-xl bg-surface p-4 ring-1 ring-line">
              <summary className="cursor-pointer font-semibold">{subjectName}</summary>
              <ul className="mt-2 grid gap-1 text-sm">
                {path.skills.filter((k) => k.subjectCode === subject).map((k) => (
                  <li key={k.code} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${TONE[k.state]}`} />{k.name}</span>
                    <span className="shrink-0 text-muted">{sk(k.state)}{k.score !== null && ` · ${Math.round(k.score * 100)} %`}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
