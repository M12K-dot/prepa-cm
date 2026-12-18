import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { publicExam } from "@/server/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic"; // la locale vient d'un cookie (pas de segment [locale]) : lecture par requête, incompatible avec la génération ISR → DYNAMIC_SERVER_USAGE

type Props = { params: Promise<{ exam: string }> };

async function load(params: Props["params"]) {
  const { exam } = await params;
  return publicExam(decodeURIComponent(exam).slice(0, 40));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [data, c, locale] = await Promise.all([load(params), getTranslations("catalog"), getLocale()]);
  if (!data) return {};
  const exam = locale === "en" ? data.exam.nameEn : data.exam.nameFr;
  const title = c("examTitle", { exam });
  const description = c("examIntro", { exam, n: data.lessons.length });
  return { title, description, alternates: { canonical: `/cours/${encodeURIComponent(data.exam.code)}` }, openGraph: { title, description, url: `/cours/${encodeURIComponent(data.exam.code)}` } };
}

export default async function ExamPage({ params }: Props) {
  const [data, c, locale] = await Promise.all([load(params), getTranslations("catalog"), getLocale()]);
  if (!data || data.lessons.length === 0) notFound();
  const en = locale === "en";
  const exam = en ? data.exam.nameEn : data.exam.nameFr;
  const bySubject = new Map<string, { name: string; lessons: typeof data.lessons }>();
  for (const l of data.lessons) {
    const s = l.topic.subject;
    const group = bySubject.get(s.code) ?? { name: en ? s.nameEn : s.nameFr, lessons: [] };
    group.lessons.push(l);
    bySubject.set(s.code, group);
  }
  const url = `${SITE_URL}/cours/${encodeURIComponent(data.exam.code)}`;
  return (
    <PublicShell>
      <nav aria-label="Fil d'Ariane" className="text-sm text-muted"><Link href="/" className="hover:underline">{c("breadcrumbHome")}</Link> / <Link href="/cours" className="hover:underline">{c("allCourses")}</Link> / {exam}</nav>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{c("examTitle", { exam })}</h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">{c("examIntro", { exam, n: data.lessons.length })}</p>
      {[...bySubject.values()].map((g) => (
        <section key={g.name} className="mt-8">
          <h2 className="font-display text-2xl font-bold">{g.name}</h2>
          <ul className="mt-3 divide-y divide-line rounded-2xl bg-surface ring-1 ring-line">
            {g.lessons.map((l) => (
              <li key={l.slug}>
                <Link href={`/lecon/${l.slug}`} className="block px-5 py-3 hover:bg-surface-2">
                  <span className="font-semibold">{l.title}</span>
                  <span className="block text-sm text-muted">{l.chapter} · {l.durationMin} min</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: c("breadcrumbHome"), item: SITE_URL }, { "@type": "ListItem", position: 2, name: c("allCourses"), item: `${SITE_URL}/cours` }, { "@type": "ListItem", position: 3, name: exam, item: url }] },
          { "@type": "ItemList", name: c("examTitle", { exam }), itemListElement: data.lessons.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/lecon/${l.slug}`, name: l.title })) },
        ],
      }} />
    </PublicShell>
  );
}
