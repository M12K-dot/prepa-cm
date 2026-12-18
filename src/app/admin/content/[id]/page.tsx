import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { LessonPlayer } from "@/app/(student)/learn/[slug]/player";
import { db } from "@/lib/db";
import { lessonProblems } from "@/lib/lesson-content";
import { TRANSITIONS, editorLesson } from "@/server/content-admin";
import { lessonView } from "@/server/learn";
import { requireRole } from "@/server/session";
import { LessonEditor, TransitionForm } from "../forms";

// Fiche d'un cours : aperçu tel que l'élève le verra, contrôle automatique, circuit de validation, éditeur, historique.
export default async function ContentLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId } = await requireRole("ADMIN");
  const { id } = await params;
  const row = await db.lesson.findUnique({ where: { id: id.slice(0, 64) }, select: { id: true, slug: true, status: true, reviewNote: true, publishedAt: true, sourceIds: true } });
  if (!row) notFound();
  const [t, view, full, history, sources] = await Promise.all([
    getTranslations("contentAdmin"),
    lessonView(userId, row.slug, "fr", { preview: true }),
    editorLesson(row.id),
    db.auditLog.findMany({ where: { target: row.id, action: { in: ["lesson_status", "lesson_edited"] } }, orderBy: { createdAt: "desc" }, take: 20 }),
    db.source.findMany({ where: { id: { in: row.sourceIds } } }),
  ]);
  if (!view || !full) notFound();
  const problems = lessonProblems(full);

  return (
    <>
      <Link href="/admin/content" className="text-sm underline">← {t("title")}</Link>
      <h1 className="mt-2 text-2xl font-bold">{view.title}</h1>
      <p className="text-sm text-muted">{row.slug} · {t(`status_${row.status}`)}{row.publishedAt && ` · ${t("publishedOn", { date: row.publishedAt.toISOString().slice(0, 10) })}`}</p>

      <section className="mt-5 grid gap-4 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line md:grid-cols-2">
        <div>
          <h2 className="font-bold">{t("workflow")}</h2>
          {row.reviewNote && <p className="mt-1 rounded bg-rose-500/10 p-2 text-sm text-rose-700 dark:text-rose-300">{row.reviewNote}</p>}
          <p className={`mt-2 text-sm ${problems.length ? "text-red-600" : "text-brand"}`}>{problems.length ? t("problems", { n: problems.length }) : t("noProblems")}</p>
          {problems.length > 0 && <ul className="mt-1 list-disc pl-5 text-xs text-red-600">{problems.map((p, i) => <li key={i}>{p}</li>)}</ul>}
          <div className="mt-3"><TransitionForm lessonId={row.id} targets={TRANSITIONS[row.status].filter((s) => s !== "PUBLISHED" || problems.length === 0)} /></div>
        </div>
        <div>
          <h2 className="font-bold">{t("references")}</h2>
          {sources.length ? (
            <ul className="mt-1 grid gap-2 text-xs">
              {sources.map((s) => (
                <li key={s.id} className="rounded bg-surface-2 p-2">
                  <b>{s.title}</b> — {s.author} · {s.type} · {t("reliability")} {s.reliability} · {t("consulted")} {s.consultedAt.toISOString().slice(0, 10)}
                  <div className="break-all text-muted">{s.url}</div><div className="text-muted">{s.terms}</div>
                </li>
              ))}
            </ul>
          ) : <p className="mt-1 text-sm text-muted">{t("noSources")}</p>}
          <h2 className="mt-4 font-bold">{t("history")}</h2>
          <ul className="mt-1 text-xs text-muted">
            {history.map((h) => <li key={h.id}>{h.createdAt.toISOString().slice(0, 16).replace("T", " ")} · {h.action === "lesson_edited" ? t("edited") : `${(h.meta as { from?: string })?.from} → ${(h.meta as { to?: string })?.to}`}</li>)}
            {history.length === 0 && <li>—</li>}
          </ul>
        </div>
      </section>

      <details className="mt-5 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
        <summary className="cursor-pointer font-bold">{t("editor")}</summary>
        <div className="mt-3"><LessonEditor lessonId={row.id} json={JSON.stringify(full, null, 2)} /></div>
      </details>

      <h2 className="mt-8 text-lg font-bold">{t("preview")}</h2>
      <div className="mt-2 rounded-2xl bg-surface-2 p-4 ring-1 ring-line"><LessonPlayer lesson={view} preview /></div>
    </>
  );
}
