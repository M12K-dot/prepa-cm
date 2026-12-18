import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CONTENT_STATUSES } from "@/lib/lesson-content";
import { coverage, lessonFilterSchema, listLessons, topicCoverage } from "@/server/content-admin";
import { requireRole } from "@/server/session";
import { publishFilteredAction } from "./actions";

const TONE: Record<string, string> = {
  DRAFT: "bg-surface-2 text-muted", TO_CHECK: "bg-amber-500/15 text-amber-700 dark:text-amber-300", IN_REVIEW: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  VALIDATED: "bg-violet-500/15 text-violet-700 dark:text-violet-300", PUBLISHED: "bg-brand/15 text-brand", NEEDS_UPDATE: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
};
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);

// Contenus pédagogiques : file de validation et couverture du programme par examen et matière.
export default async function ContentAdminPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireRole("ADMIN");
  const sp = await searchParams;
  const filter = lessonFilterSchema.safeParse({ status: sp.status || undefined, exam: sp.exam || undefined, subject: sp.subject || undefined });
  const f = filter.success ? filter.data : {};
  const [t, { lessons, byStatus }, cov, topics] = await Promise.all([getTranslations("contentAdmin"), listLessons(f), coverage(), topicCoverage()]);
  const toPublish = lessons.filter((l) => l.status !== "PUBLISHED" && l.status !== "DRAFT").length;
  const exams = [...new Set(cov.map((c) => c.exam).concat(topics.map((x) => x.exam)))].sort();

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-1 text-muted">{t("intro")}</p>

      <ul className="mt-4 flex flex-wrap gap-2 text-sm">
        <li><Link href="/admin/content" className={`rounded-full px-3 py-1 ring-1 ring-line ${!f.status ? "bg-slate-900 text-white dark:bg-slate-700" : "bg-surface"}`}>{t("all")}</Link></li>
        {CONTENT_STATUSES.map((s) => (
          <li key={s}><Link href={`/admin/content?status=${s}`} className={`rounded-full px-3 py-1 ${f.status === s ? "bg-slate-900 text-white dark:bg-slate-700" : TONE[s]}`}>{t(`status_${s}`)} · {byStatus[s] ?? 0}</Link></li>
        ))}
      </ul>

      <form className="mt-3 flex flex-wrap items-end gap-2 text-sm">
        {f.status && <input type="hidden" name="status" value={f.status} />}
        <label>{t("exam")}
          <select name="exam" defaultValue={f.exam ?? ""} className="ml-1 rounded border border-line bg-surface p-1.5 text-ink">
            <option value="">{t("all")}</option>
            {exams.map((e) => <option key={e} value={e}>{e}</option>)}
          </select>
        </label>
        <label>{t("subject")}<input name="subject" defaultValue={f.subject ?? ""} placeholder="MATH" maxLength={20} className="ml-1 w-24 rounded border border-line bg-surface p-1.5 uppercase text-ink" /></label>
        <button className="rounded bg-slate-900 px-3 py-1.5 text-white dark:bg-slate-700">{t("filter")}</button>
      </form>

      {toPublish > 0 && (
        <details className="mt-3 rounded-xl bg-brand/10 p-3 text-sm ring-1 ring-brand/20">
          <summary className="cursor-pointer font-semibold text-brand">{t("bulkPublish", { n: toPublish })}</summary>
          <form action={publishFilteredAction} className="mt-2 flex flex-wrap items-center gap-3">
            {f.status && <input type="hidden" name="status" value={f.status} />}
            {f.exam && <input type="hidden" name="exam" value={f.exam} />}
            {f.subject && <input type="hidden" name="subject" value={f.subject} />}
            <span>{t("bulkPublishWarn")}</span>
            <button className="rounded bg-brand px-3 py-1.5 font-semibold text-on-brand transition hover:bg-brand-strong">{t("bulkPublishConfirm")}</button>
          </form>
        </details>
      )}

      <div className="mt-4 overflow-x-auto rounded-xl bg-surface shadow-sm ring-1 ring-line">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr><th className="p-2">{t("lesson")}</th><th className="p-2">{t("topic")}</th><th className="p-2">{t("examsCol")}</th><th className="p-2">{t("statusCol")}</th><th className="p-2">{t("updated")}</th></tr>
          </thead>
          <tbody>
            {lessons.map((l) => (
              <tr key={l.id} className="border-t border-line align-top">
                <td className="p-2"><Link href={`/admin/content/${l.id}`} className="font-medium text-brand underline">{l.title}</Link><div className="text-xs text-muted">{l.slug} · {l.locale} · {t("activities", { n: l._count.activities })}{l.contentHash.startsWith("admin:") && ` · ${t("editedInAdmin")}`}</div>{l.reviewNote && <div className="mt-1 text-xs text-rose-600 dark:text-rose-400">{l.reviewNote}</div>}</td>
                <td className="p-2">{l.topic.nameFr}<div className="text-xs text-muted">{l.topic.code}</div></td>
                <td className="p-2 text-xs">{l.examCodes.join(", ")}</td>
                <td className="p-2"><span className={`rounded-full px-2 py-0.5 text-xs ${TONE[l.status]}`}>{t(`status_${l.status}`)}</span></td>
                <td className="p-2 text-xs text-muted">{l.updatedAt.toISOString().slice(0, 10)}</td>
              </tr>
            ))}
            {lessons.length === 0 && <tr><td colSpan={5} className="p-4 text-center text-muted">{t("noLessons")}</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 className="mt-10 text-xl font-bold">{t("coverageTitle")}</h2>
      <p className="mt-1 text-sm text-muted">{t("coverageHelp")}</p>
      <div className="mt-3 overflow-x-auto rounded-xl bg-surface shadow-sm ring-1 ring-line">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-left text-muted">
            <tr><th className="p-2">{t("exam")}</th><th className="p-2">{t("subject")}</th><th className="p-2">{t("items")}</th><th className="p-2">{t("published")}</th><th className="p-2">{t("inPipeline")}</th><th className="p-2">{t("needsUpdate")}</th><th className="p-2">{t("missing")}</th></tr>
          </thead>
          <tbody>
            {cov.filter((c) => !f.exam || c.exam === f.exam).map((c) => (
              <tr key={`${c.exam}-${c.subject}`} className="border-t border-line align-top">
                <td className="p-2 font-medium">{c.exam}</td>
                <td className="p-2">{c.subject}</td>
                <td className="p-2 tabular-nums">{c.items}</td>
                <td className="p-2">
                  <div className="flex items-center gap-2"><span className="tabular-nums">{c.published} ({pct(c.published, c.items)} %)</span></div>
                  <div className="mt-1 h-1.5 w-24 overflow-hidden rounded bg-surface-2"><div className="h-full bg-brand" style={{ width: `${pct(c.published, c.items)}%` }} /></div>
                </td>
                <td className="p-2 tabular-nums">{c.inPipeline}</td>
                <td className="p-2 tabular-nums">{c.needsUpdate}</td>
                <td className="p-2">
                  {c.missing.length ? (
                    <details><summary className="cursor-pointer text-rose-600 dark:text-rose-400">{c.missing.length}</summary>
                      <ul className="mt-1 list-disc pl-5 text-xs">{c.missing.map((m) => <li key={m.code}>{m.code} — {m.text}</li>)}</ul>
                    </details>
                  ) : "0"}
                </td>
              </tr>
            ))}
            {cov.length === 0 && <tr><td colSpan={7} className="p-4 text-center text-muted">{t("noSyllabus")}</td></tr>}
          </tbody>
        </table>
      </div>

      <h2 className="mt-8 text-lg font-bold">{t("topicCoverageTitle")}</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {topics.filter((x) => !f.exam || x.exam === f.exam).map((x) => (
          <li key={x.exam} className="rounded-xl bg-surface p-3 text-sm shadow-sm ring-1 ring-line">
            <div className="flex justify-between"><span className="font-medium">{x.exam}</span><span className="tabular-nums text-muted">{x.withLesson} / {x.topics}</span></div>
            <div className="mt-1 h-1.5 overflow-hidden rounded bg-surface-2"><div className="h-full bg-brand" style={{ width: `${pct(x.withLesson, x.topics)}%` }} /></div>
          </li>
        ))}
      </ul>
    </>
  );
}
