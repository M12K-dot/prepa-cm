import { getTranslations } from "next-intl/server";
import { calendarOverview, SCHOOL_YEAR } from "@/server/calendar";
import { requireUser } from "@/server/session";
import { btn } from "@/lib/ui";
import { addEventAction, deleteEventAction } from "./actions";

const INPUT = "mt-1 w-full rounded-lg border border-line bg-surface p-3 text-ink";
const KINDS = ["EXAM", "SEQUENCE", "OTHER"] as const;

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { userId, locale } = await requireUser();
  const [t, { error }, overview] = await Promise.all([getTranslations("calendar"), searchParams, calendarOverview(userId)]);
  const fmt = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const short = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" });
  const when = (days: number) => (days === 0 ? t("today") : t("inDays", { days }));
  const { official } = overview;

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-1 text-muted">{t("intro")}</p>

      {official && (
        <section className="mt-6 rounded-xl bg-brand/10 p-4 ring-1 ring-brand/20">
          <h2 className="font-semibold">{t("official", { exam: locale === "en" ? official.nameEn : official.nameFr })}</h2>
          <p className="mt-1">
            {fmt.format(official.date)} · <strong>{official.daysLeft >= 0 ? when(official.daysLeft) : t("past")}</strong>
          </p>
          <p className="mt-1 text-xs text-muted">{t("officialNote")}</p>
        </section>
      )}

      <h2 className="mt-8 text-lg font-bold">{t("mine")}</h2>
      {overview.upcoming.length === 0 && <p className="mt-2 text-muted">{t("empty")}</p>}
      <ul className="mt-3 grid gap-2">
        {overview.upcoming.map((e) => (
          <li key={e.id} className="flex items-center gap-3 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
            <span className="flex-1">
              <span className="block text-xs font-semibold uppercase text-brand">{t(`kind_${e.kind}`)}</span>
              <span className="font-medium">{e.title}</span>
              <span className="block text-sm text-muted">{fmt.format(e.date)} · {when(e.daysLeft)}</span>
            </span>
            <form action={deleteEventAction}>
              <input type="hidden" name="id" value={e.id} />
              <button className="text-sm text-red-600 underline" aria-label={t("deleteLabel", { title: e.title })}>{t("delete")}</button>
            </form>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-lg font-bold">{t("add")}</h2>
      {error && <p role="alert" className="mt-2 text-red-600">{t(error === "full" ? "errorFull" : "errorInvalid")}</p>}
      <form action={addEventAction} className="mt-3 grid gap-3 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line sm:grid-cols-2">
        <label>{t("kind")}
          <select name="kind" className={INPUT} defaultValue="SEQUENCE">
            {KINDS.map((k) => <option key={k} value={k}>{t(`kind_${k}`)}</option>)}
          </select>
        </label>
        <label>{t("date")}<input name="date" type="date" required className={INPUT} /></label>
        <label className="sm:col-span-2">{t("what")}<input name="title" required maxLength={80} placeholder={t("whatPlaceholder")} className={INPUT} /></label>
        <button className={`${btn("primary")} sm:col-span-2`}>{t("save")}</button>
      </form>

      <h2 className="mt-8 text-lg font-bold">{t("yearTitle")}</h2>
      <p className="mt-1 text-sm text-muted">{t("yearNote")}</p>
      <ul className="mt-3 grid gap-1 text-sm">
        {SCHOOL_YEAR.map((term) => (
          <li key={term.key} className="flex gap-3">
            <span className="w-40 shrink-0 text-muted">{short.format(new Date(`${term.from}T00:00:00Z`))} – {short.format(new Date(`${term.to}T00:00:00Z`))}</span>
            <span>{t(`term_${term.key}`)} · {t("sequences", { a: term.sequences[0], b: term.sequences[1] })}</span>
          </li>
        ))}
      </ul>

      {overview.past.length > 0 && (
        <>
          <h2 className="mt-8 text-lg font-bold">{t("pastTitle")}</h2>
          <ul className="mt-2 grid gap-1 text-sm text-muted">
            {overview.past.map((e) => <li key={e.id}>{short.format(e.date)} · {t(`kind_${e.kind}`)} · {e.title}</li>)}
          </ul>
        </>
      )}
    </>
  );
}
