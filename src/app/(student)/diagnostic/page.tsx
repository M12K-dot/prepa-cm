import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { diagnosticSubjects, masteryMap, startDiagnostic, type DiagnosticSubject } from "@/server/diagnostic";
import { requireUser } from "@/server/session";
import { btn } from "@/lib/ui";
import { generatePlanAction } from "../actions";
import { DiagnosticForm } from "../forms";

const LEVEL_STYLE = { GAP: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-200", FRAGILE: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200", ACQUIRED: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200" } as const;

const STATUS_STYLE = { TODO: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200", IN_PROGRESS: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200", DONE: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200" } as const;

export default async function DiagnosticPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const { userId, locale } = await requireUser();
  const profile = await db.studentProfile.findUnique({ where: { userId }, select: { targetExam: true } });
  if (!profile?.targetExam) redirect("/onboarding");
  const [t, l, subjects, { subject }] = await Promise.all([
    getTranslations("diagnostic"),
    getTranslations("levels"),
    diagnosticSubjects(userId, profile.targetExam, locale),
    searchParams,
  ]);

  if (subjects.length === 0) {
    const exam = await db.exam.findUnique({ where: { code: profile.targetExam } });
    const name = exam ? (locale === "en" ? exam.nameEn : exam.nameFr) : "";
    return (
      <>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p className="mt-4 rounded-xl bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">{t("noContent", { exam: name })}</p>
        <Link href="/onboarding" className="mt-4 inline-block font-semibold text-brand underline">{t("changeExam")}</Link>
      </>
    );
  }

  // Matière choisie (code vérifié contre la liste de l'examen) : le diagnostic de cette matière.
  const chosen = subjects.find((s) => s.code === subject);
  if (chosen) {
    const { sessionId, exercises } = await startDiagnostic(userId, locale, chosen.code);
    return (
      <>
        <Link href="/diagnostic" className="text-sm text-brand underline">{t("backToSubjects")}</Link>
        <h1 className="mt-2 text-2xl font-bold">{t("subjectTitle", { subject: chosen.name })}</h1>
        <p className="mt-2 text-muted">{t("intro")}</p>
        <DiagnosticForm sessionId={sessionId} exercises={exercises} />
      </>
    );
  }

  const note = (s: DiagnosticSubject) => (s.total ? Math.round(((s.correct ?? 0) / s.total) * 200) / 10 : 0);
  const label = (s: DiagnosticSubject) => (s.status === "DONE" ? t("done", { note: note(s), correct: s.correct ?? 0, total: s.total ?? 0 }) : t(s.status === "TODO" ? "todo" : "inProgress"));
  // Matières restantes d'abord (en cours, puis à faire), les matières faites ensuite, avec « Refaire » (nouvelles questions).
  const RANK = { IN_PROGRESS: 0, TODO: 1, DONE: 2 } as const;
  const ordered = [...subjects].sort((a, b) => RANK[a.status] - RANK[b.status]);
  const remaining = subjects.filter((s) => s.status !== "DONE").length;
  const anyDone = remaining < subjects.length;
  const subjectList = (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-2 text-muted">{remaining ? t("remaining", { n: remaining }) : t("allDone")}</p>
      <ul className="mt-6 grid gap-3">
        {ordered.map((s) => (
          <li key={s.code} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
            <span>
              <span className="font-medium">{s.name}</span>
              <span className="ml-2 text-sm text-muted">{t("questions", { n: s.topics })}</span>
            </span>
            <span className="flex items-center gap-3">
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${STATUS_STYLE[s.status]}`}>{label(s)}</span>
              {s.status === "DONE" ? (
                <Link href={`/diagnostic?subject=${s.code}`} className={btn("outline", "sm")}>{t("redo")}</Link>
              ) : (
                <Link href={`/diagnostic?subject=${s.code}`} className={btn("primary", "sm")}>{t(s.status === "TODO" ? "start" : "resume")}</Link>
              )}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
  if (!anyDone) return subjectList;

  const [map, hasPlan] = await Promise.all([masteryMap(userId, locale), db.studyPlan.count({ where: { userId, active: true } })]);
  return (
    <>
      {subjectList}
      <h2 className="mt-10 text-xl font-bold">{t("mapTitle")}</h2>
      <p className="mt-2 text-muted">{t("mapIntro")}</p>
      <ul className="mt-6 divide-y divide-line rounded-xl bg-surface shadow-sm ring-1 ring-line">
        {map.map((m) => (
          <li key={m.topicId} className="flex items-center justify-between gap-3 p-3">
            <span>{m.name}</span>
            <span className="flex items-center gap-3">
              <span className="w-10 text-right text-sm tabular-nums text-muted">{Math.round(m.score * 100)}%</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${LEVEL_STYLE[m.level]}`}>{l(m.level)}</span>
            </span>
          </li>
        ))}
      </ul>
      {hasPlan === 0 && (
        <form action={generatePlanAction} className="mt-6">
          <button className={btn("primary")}>{t("makePlan")}</button>
        </form>
      )}
    </>
  );
}
