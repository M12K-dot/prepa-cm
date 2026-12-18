import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { publicExams } from "@/server/catalog";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const c = await getTranslations("catalog");
  return { title: c("title"), description: c("intro"), alternates: { canonical: "/cours" }, openGraph: { title: c("title"), description: c("intro"), url: "/cours" } };
}

export default async function CoursPage() {
  const [c, locale, exams] = await Promise.all([getTranslations("catalog"), getLocale(), publicExams()]);
  const name = (e: { nameFr: string; nameEn: string }) => (locale === "en" ? e.nameEn : e.nameFr);
  return (
    <PublicShell>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">{c("title")}</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">{c("intro")}</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {exams.map((e) => (
          <li key={e.code}>
            <Link href={`/cours/${encodeURIComponent(e.code)}`} className="block rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line transition hover:ring-brand">
              <h2 className="font-display text-lg font-bold">{name(e)}</h2>
              <p className="mt-1 text-sm text-muted">{c("lessons", { n: e.lessons })}</p>
            </Link>
          </li>
        ))}
      </ul>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", name: c("title"), itemListElement: exams.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: name(e), url: `${SITE_URL}/cours/${encodeURIComponent(e.code)}` })) }} />
    </PublicShell>
  );
}
