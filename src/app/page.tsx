import Image from "next/image";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { BrandMark } from "@/components/brand-mark";
import { IconCalendar, IconMoney, IconOffline, IconParent, IconPodium, IconSteps, IconTarget } from "@/components/illustrations";
import { LangSwitch } from "@/components/lang-switch";
import { ClearOfflineCache } from "@/components/offline";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { db } from "@/lib/db";
import { SITE_URL } from "@/lib/site";

// Chiffres réels du catalogue : recalculés au plus toutes les heures.
export const revalidate = 3600;
export const metadata: Metadata = { alternates: { canonical: "/" } };

const STEPS = [
  { key: "s1", Icon: IconTarget },
  { key: "s2", Icon: IconCalendar },
  { key: "s3", Icon: IconSteps },
] as const;
const FEATURES = [
  { key: "f3", Icon: IconSteps },
  { key: "f4", Icon: IconPodium },
  { key: "f5", Icon: IconOffline },
  { key: "f6", Icon: IconParent },
] as const;
const MAX_EXAMS = 14;

async function catalog() {
  const [exercises, topics, exams] = await Promise.all([
    db.exercise.count(),
    db.topic.count(),
    db.exam.findMany({ orderBy: [{ sortOrder: "asc" }, { code: "asc" }], select: { code: true, nameFr: true, nameEn: true } }),
  ]);
  return { exercises, topics, exams };
}

// Photos libres (licence Unsplash), servies en WebP redimensionné par next/image.
function HeroPhotos({ alt }: { alt: (key: "photo1" | "photo2" | "photo3") => string }) {
  const frame = "relative overflow-hidden rounded-3xl bg-surface-2 shadow-lg ring-1 ring-line";
  return (
    <div className="grid grid-cols-[1.15fr_1fr] gap-3 sm:gap-4">
      <div className={`${frame} row-span-2 aspect-[3/4.4]`}>
        <Image src="/photos/eleve-sac-livres.jpg" alt={alt("photo1")} fill priority sizes="(min-width: 768px) 260px, 52vw" className="object-cover object-top" />
      </div>
      <div className={`${frame} aspect-[4/3.4]`}>
        <Image src="/photos/eleve-feuille.jpg" alt={alt("photo2")} fill priority sizes="(min-width: 768px) 220px, 44vw" className="object-cover" />
      </div>
      <div className={`${frame} aspect-[4/3.4]`}>
        <Image src="/photos/eleve-sourire.jpg" alt={alt("photo3")} fill sizes="(min-width: 768px) 220px, 44vw" className="object-cover object-[65%_center]" />
      </div>
    </div>
  );
}

const fmt = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);

export default async function Home() {
  const [t, h, n, a, locale, c, k] = await Promise.all([getTranslations("app"), getTranslations("home"), getTranslations("nav"), getTranslations("auth"), getLocale(), catalog().catch(() => null), getTranslations("catalog")]);
  const cta = "inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 font-semibold text-on-brand shadow-sm transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:shadow-[0_8px_40px_-12px_var(--glow)]";
  const cta2 = "inline-flex items-center justify-center gap-2 rounded-xl border border-brand bg-surface px-6 py-3.5 font-semibold text-brand transition hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
  return (
    <main className="min-h-dvh overflow-x-hidden bg-bg text-ink">
      <ClearOfflineCache />

      <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <span className="text-lg"><BrandMark size={32} name={t("name")} nameClassName="sr-only sm:not-sr-only" /></span>
          <nav aria-label="Navigation" className="flex items-center gap-2 sm:gap-3">
            <Link href="/cours" className="hidden font-semibold text-ink hover:text-brand sm:inline">{k("allCourses")}</Link>
            <Link href="/pricing" className="hidden font-semibold text-ink hover:text-brand sm:inline">{n("pricing")}</Link>
            <Link href="/login" className="whitespace-nowrap rounded-lg border border-brand bg-surface px-3 py-2 font-semibold text-brand transition hover:bg-surface-2 focus-visible:outline-2">{a("login")}</Link>
            <LangSwitch />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 -top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl dark:bg-brand/20" />
          <div className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <section className="grid items-center gap-10 py-12 md:grid-cols-[1.1fr_1fr] md:py-20">
            <div className="reveal">
              <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-sm font-semibold text-brand ring-1 ring-line">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />{h("kicker")}
              </p>
              <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-6xl">{t("tagline")}</h1>
              <p className="mt-5 max-w-xl text-lg text-muted">{h("lead")}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/register" className={cta}>{t("cta")}</Link>
                <Link href="/pricing" className={cta2}>{n("pricing")}</Link>
              </div>
              <p className="mt-3 text-sm text-muted">{h("reassure")}</p>
            </div>
            <div className="relative reveal reveal-2">
              <HeroPhotos alt={(k) => h(k)} />
              {c && (
                <div className="absolute -bottom-5 -left-3 rounded-2xl bg-surface px-4 py-3 shadow-xl ring-1 ring-line sm:-left-5">
                  <p className="font-display text-2xl font-bold tabular-nums text-brand">{fmt(c.exercises, locale)}</p>
                  <p className="text-xs text-muted">{h("statExercises")}</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {c && (
          <section aria-label={h("statsLabel")} className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { v: c.exercises, l: h("statExercises") },
              { v: c.topics, l: h("statTopics") },
              { v: c.exams.length, l: h("statExams") },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-surface p-4 text-center shadow-sm ring-1 ring-line sm:p-5">
                <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-accent" />
                <dt className="sr-only">{s.l}</dt>
                <dd className="font-display text-3xl font-bold tabular-nums text-brand sm:text-4xl">{fmt(s.v, locale)}</dd>
                <dd className="mt-1 text-sm text-muted">{s.l}</dd>
              </div>
            ))}
          </section>
        )}

        <section className="py-14">
          <h2 className="text-2xl font-bold sm:text-3xl">{h("howTitle")}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ key, Icon }, i) => (
              <li key={key} className="group relative rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:shadow-md">
                <span className="absolute right-5 top-4 font-display text-5xl font-bold text-line">{i + 1}</span>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface-2 ring-1 ring-line"><Icon /></span>
                <h3 className="mt-4 text-lg font-bold">{h(`${key}Title`)}</h3>
                <p className="mt-1 text-muted">{h(`${key}Body`)}</p>
              </li>
            ))}
          </ol>
        </section>

        {c && c.exams.length > 0 && (
          <section className="relative overflow-hidden rounded-3xl bg-brand px-6 py-10 text-on-brand ring-1 ring-line sm:px-10 dark:bg-surface dark:text-ink dark:shadow-[0_0_80px_-30px_var(--glow)]">
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 hidden h-64 w-64 rounded-full bg-brand/30 blur-3xl dark:block" />
            <h2 className="text-2xl font-bold sm:text-3xl">{h("examsTitle")}</h2>
            <p className="mt-2 opacity-90">{h("examsBody")}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.exams.slice(0, MAX_EXAMS).map((e) => (
                <li key={e.code} className="rounded-full bg-black/10 px-3 py-1.5 text-sm font-semibold dark:bg-surface-2 dark:ring-1 dark:ring-line">{locale === "en" ? e.nameEn : e.nameFr}</li>
              ))}
              <li><Link href="/cours" className="block rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-on-accent hover:opacity-90">{c.exams.length > MAX_EXAMS ? h("examsMore", { n: c.exams.length - MAX_EXAMS }) : k("allCourses")}</Link></li>
            </ul>
          </section>
        )}

        <section className="py-14">
          <h2 className="text-2xl font-bold sm:text-3xl">{h("featuresTitle")}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {FEATURES.map(({ key, Icon }) => (
              <li key={key} className="flex gap-4 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-2 ring-1 ring-line"><Icon /></span>
                <div>
                  <h3 className="font-bold">{h(`${key}Title`)}</h3>
                  <p className="mt-1 text-muted">{h(`${key}Body`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col items-center gap-6 rounded-3xl bg-accent px-6 py-10 text-center text-on-accent ring-1 ring-line sm:flex-row sm:text-left">
          <IconMoney className="h-16 w-16 shrink-0" />
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{h("payTitle")}</h2>
            <p className="mt-1 opacity-90">{h("payBody")}</p>
          </div>
          <Link href="/pricing" className="whitespace-nowrap rounded-xl bg-ink px-5 py-3 font-semibold text-bg transition hover:opacity-90">{h("payCta")}</Link>
        </section>

        <section className="my-14 grid items-center gap-8 overflow-hidden rounded-3xl bg-surface shadow-sm ring-1 ring-line md:grid-cols-2">
          <div className="relative aspect-[3/2] md:aspect-auto md:h-full md:min-h-72">
            <Image src="/photos/eleves-ecrivent.jpg" alt={h("photo4")} fill sizes="(min-width: 768px) 512px, 100vw" className="object-cover" />
          </div>
          <div className="px-6 pb-10 text-center md:py-10 md:pr-10 md:text-left">
            <h2 className="text-3xl font-bold">{h("finalTitle")}</h2>
            <p className="mt-2 text-muted">{h("finalBody")}</p>
            <Link href="/register" className={`${cta} mt-6`}>{t("cta")}</Link>
          </div>
        </section>

        <footer className="flex flex-wrap gap-4 border-t border-line py-6 text-sm text-muted">
          <Link href="/cours" className="hover:text-ink hover:underline">{k("allCourses")}</Link>
          <Link href="/confidentialite" className="hover:text-ink hover:underline">{t("privacy")}</Link>
          <Link href="/conditions" className="hover:text-ink hover:underline">{t("terms")}</Link>
        </footer>
      </div>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "EducationalOrganization", "@id": `${SITE_URL}/#org`, name: t("name"), url: SITE_URL, logo: `${SITE_URL}/icon.svg`, description: t("seoDescription"), areaServed: { "@type": "Country", name: "Cameroun" }, knowsLanguage: ["fr", "en"] },
          { "@type": "WebSite", "@id": `${SITE_URL}/#site`, name: t("name"), url: SITE_URL, inLanguage: ["fr-CM", "en-CM"], publisher: { "@id": `${SITE_URL}/#org` } },
          ...(c ? [{ "@type": "ItemList", name: t("seoTitle"), itemListElement: c.exams.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.nameFr, url: `${SITE_URL}/cours/${encodeURIComponent(e.code)}` })) }] : []),
        ],
      }} />
    </main>
  );
}
