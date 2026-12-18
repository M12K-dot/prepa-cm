import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { revisionSpace } from "@/server/revision";
import { requireUser } from "@/server/session";
import { RedoQuestion } from "../learn/activity";
import { CardSession } from "./cards";

const BOX = "rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line";

export default async function RevisionPage() {
  const { userId, locale } = await requireUser();
  const [r, t, sk] = await Promise.all([revisionSpace(userId, locale), getTranslations("revision"), getTranslations("skill")]);
  const maxWeek = Math.max(1, ...r.history.map((w) => w.answered));
  const fmt = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "short", timeZone: "Africa/Douala" });
  const nothingYet = r.recentLessons.length === 0 && r.errors.length === 0 && r.toReview.length === 0 && r.toConsolidate.length === 0;

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-1 text-muted">{t("subtitle")}</p>
      {nothingYet && <p className="mt-4 rounded-xl bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">{t("empty")} <Link href="/learn" className="font-semibold text-brand underline">{t("startLearning")}</Link></p>}

      <div className="mt-6 grid gap-5">
        <section className={BOX} aria-labelledby="cards-h">
          <h2 id="cards-h" className="font-bold">{t("cardsTitle", { n: r.dueCards.length })}</h2>
          {r.dueCards.length > 0 ? <div className="mt-3"><CardSession cards={r.dueCards} /></div>
            : <p className="mt-2 text-sm text-muted">{r.cardsTotal > 0 ? t("noDueCards") : t("noCards")}</p>}
        </section>

        {(r.toReview.length > 0 || r.toConsolidate.length > 0) && (
          <section className={BOX} aria-labelledby="skills-h">
            <h2 id="skills-h" className="font-bold">{t("skillsTitle")}</h2>
            {r.toReview.length > 0 && <SkillList title={t("toReview")} items={r.toReview.map((s) => ({ ...s, label: `${sk(s.state)} · ${t("dueOn", { date: fmt.format(s.dueAt) })}` }))} />}
            {r.toConsolidate.length > 0 && <SkillList title={t("toConsolidate")} items={r.toConsolidate.map((s) => ({ ...s, label: `${sk(s.state)} · ${Math.round(s.score * 100)} %` }))} />}
            <Link href="/learn" className="mt-3 inline-block text-sm font-semibold text-brand underline">{t("openPath")}</Link>
          </section>
        )}

        {r.errors.length > 0 && (
          <section className={BOX} aria-labelledby="err-h">
            <h2 id="err-h" className="font-bold">{t("errorsTitle", { n: r.errors.length })}</h2>
            <p className="text-sm text-muted">{t("errorsHelp")}</p>
            <div className="mt-3 grid gap-3">
              {r.errors.map((e) => (
                <div key={e.exercise.id}>
                  <p className="mb-1 text-xs text-muted">{e.topicName} · {fmt.format(e.attemptAt)}{e.lessonSlug && <> · <Link href={`/learn/${e.lessonSlug}`} className="text-brand underline">{t("seeLesson")}</Link></>}</p>
                  <RedoQuestion exercise={e.exercise} fromLesson={Boolean(e.lessonSlug)} />
                </div>
              ))}
            </div>
          </section>
        )}

        {r.memo.length > 0 && (
          <section className={BOX} aria-labelledby="memo-h">
            <h2 id="memo-h" className="font-bold">{t("memoTitle")}</h2>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {r.memo.map((m, i) => (
                <div key={i} className="rounded-xl bg-surface-2 p-3">
                  <dt className="text-sm font-semibold">{m.title} <span className="font-normal text-muted">· {m.lessonTitle}</span></dt>
                  <dd className={m.kind === "formula" ? "mt-1 font-mono" : "mt-1 text-sm"}>{m.body}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {r.recentLessons.length > 0 && (
          <section className={BOX} aria-labelledby="recent-h">
            <h2 id="recent-h" className="font-bold">{t("recentTitle")}</h2>
            <ul className="mt-2 divide-y divide-line">
              {r.recentLessons.map((l) => (
                <li key={l.slug} className="flex items-center justify-between gap-2 py-2">
                  <Link href={`/learn/${l.slug}`} className="text-brand underline">{l.title}</Link>
                  <span className="shrink-0 text-sm text-muted">{l.completed ? t("completed") : t("inProgress")}{l.quizScore !== null && ` · ${Math.round(l.quizScore * 100)} %`}</span>
                </li>
              ))}
            </ul>
            {r.favorites.length > 0 && (
              <>
                <h3 className="mt-4 font-semibold">★ {t("favorites")}</h3>
                <ul className="mt-1 flex flex-wrap gap-2">{r.favorites.map((f) => <li key={f.slug}><Link href={`/learn/${f.slug}`} className="rounded-full bg-amber-500/10 px-3 py-1 text-sm text-amber-800 ring-1 ring-amber-500/30 dark:text-amber-200">{f.title}</Link></li>)}</ul>
              </>
            )}
          </section>
        )}

        {r.notes.length > 0 && (
          <section className={BOX} aria-labelledby="notes-h">
            <h2 id="notes-h" className="font-bold">{t("notesTitle")}</h2>
            {r.notes.map((n) => (
              <div key={n.slug} className="mt-3">
                <Link href={`/learn/${n.slug}#notes`} className="text-sm font-semibold text-brand underline">{n.title}</Link>
                <p className="mt-1 whitespace-pre-line rounded-lg bg-amber-500/10 p-3 text-sm text-ink">{n.notes}</p>
              </div>
            ))}
          </section>
        )}

        <section className={BOX} aria-labelledby="hist-h">
          <h2 id="hist-h" className="font-bold">{t("historyTitle")}</h2>
          <div className="mt-4 flex h-32 items-end gap-2" role="img" aria-label={r.history.map((w) => t("weekLabel", { date: fmt.format(w.weekStart), n: w.answered, ok: w.correct })).join(" ; ")}>
            {r.history.map((w, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <div className="flex w-full flex-col justify-end overflow-hidden rounded-t bg-surface-2" style={{ height: `${Math.max(4, (w.answered / maxWeek) * 100)}%` }}>
                  <div className="bg-brand" style={{ height: `${w.answered ? (w.correct / w.answered) * 100 : 0}%` }} />
                </div>
                <span className="text-[10px] text-muted">{fmt.format(w.weekStart)}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{t("historyLegend")}</p>
        </section>
      </div>
    </>
  );
}

function SkillList({ title, items }: { title: string; items: { code: string; name: string; label: string }[] }) {
  return (
    <>
      <h3 className="mt-3 text-sm font-semibold text-muted">{title}</h3>
      <ul className="mt-1 grid gap-1 text-sm">
        {items.map((s) => <li key={s.code} className="flex justify-between gap-2"><span>{s.name}</span><span className="shrink-0 text-muted">{s.label}</span></li>)}
      </ul>
    </>
  );
}
