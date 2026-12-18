import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { lessonView } from "@/server/learn";
import { requireUser } from "@/server/session";
import { LessonPlayer } from "./player";

const STATE_TONE: Record<string, string> = {
  MASTERED: "bg-emerald-100 text-emerald-900 dark:bg-emerald-500/15 dark:text-emerald-200", TO_REVIEW: "bg-violet-100 text-violet-900 dark:bg-violet-500/15 dark:text-violet-200", CONSOLIDATING: "bg-sky-100 text-sky-900 dark:bg-sky-500/15 dark:text-sky-200",
  IN_PROGRESS: "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200", NOT_MASTERED: "bg-rose-100 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200", NOT_EVALUATED: "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200",
};

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { userId, locale } = await requireUser();
  const lesson = await lessonView(userId, slug.slice(0, 120), locale);
  if (!lesson) notFound();
  const [t, sk] = await Promise.all([getTranslations("learn"), getTranslations("skill")]);
  return (
    <article>
      <Link href="/learn" className="text-sm underline">← {t("backToPath")}</Link>
      <p className="mt-3 text-sm font-medium text-brand">{lesson.topicName} · {lesson.chapter}</p>
      <h1 className="text-2xl font-bold sm:text-3xl">{lesson.title}</h1>
      <p className="mt-1 text-sm text-muted">{t("duration", { min: lesson.durationMin })}{lesson.progress.quizScore !== null && ` · ${t("bestScore", { pct: Math.round(lesson.progress.quizScore * 100) })}`}</p>

      {/* shortcut: banner on every lesson while none is teacher-reviewed; gate on a reviewed flag once the review workflow runs */}
      <p role="note" className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/25">{t("unverifiedBanner")}</p>

      <section className="mt-5 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
        <h2 className="font-bold">{t("objectives")}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6">{lesson.objectives.map((o, i) => <li key={i}>{o}</li>)}</ul>
        {lesson.prerequisites.length > 0 && (
          <>
            <h2 className="mt-4 font-bold">{t("prerequisites")}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {lesson.prerequisites.map((p) => <li key={p.code} className={`rounded-full px-3 py-1 text-sm ${STATE_TONE[p.state]}`}>{p.name} · {sk(p.state)}</li>)}
            </ul>
          </>
        )}
      </section>

      <LessonPlayer lesson={lesson} />

      {(lesson.syllabus.length > 0 || lesson.sources.length > 0) && (
        <footer className="mt-8 text-sm text-muted">
          {lesson.syllabus.length > 0 && (
            <>
              <h2 className="font-semibold text-ink">{t("syllabus")}</h2>
              <ul className="mt-1 list-disc pl-6">{lesson.syllabus.map((s) => <li key={s.code}>{s.text}{!s.official && ` (${t("reconstructed")})`}</li>)}</ul>
            </>
          )}
          {lesson.sources.length > 0 && (
            <>
              <h2 className="mt-3 font-semibold text-ink">{t("sources")}</h2>
              <ul className="mt-1 list-disc pl-6">{lesson.sources.map((s, i) => <li key={i}>{s.title} — {s.author}</li>)}</ul>
            </>
          )}
          <p className="mt-3">{t("originalContent")}</p>
        </footer>
      )}
    </article>
  );
}
