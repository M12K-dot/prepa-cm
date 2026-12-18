import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { PublicShell } from "@/components/public-shell";
import { RichText } from "@/components/rich-text";
import { publicLesson, strings } from "@/server/catalog";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic"; // la locale vient d'un cookie (pas de segment [locale]) : lecture par requête, incompatible avec la génération ISR → DYNAMIC_SERVER_USAGE

type Props = { params: Promise<{ slug: string }> };
type Explain = { title: string; md: string };
const PREVIEW_BLOCKS = 2; // le reste du cours (exemples, activités, quiz) demande un compte

async function load(params: Props["params"]) {
  const { slug } = await params;
  return publicLesson(slug.slice(0, 120));
}

function previewOf(blocks: unknown): Explain[] {
  if (!Array.isArray(blocks)) return [];
  return blocks
    .filter((b): b is { type: string; title?: unknown; md?: unknown } => typeof b === "object" && b !== null && (b as { type?: unknown }).type === "explain")
    .map((b) => ({ title: typeof b.title === "string" ? b.title : "", md: typeof b.md === "string" ? b.md : "" }))
    .filter((b) => b.md)
    .slice(0, PREVIEW_BLOCKS);
}

const plain = (md: string) => md.replace(/[*#>`_]/g, "").replace(/\s+/g, " ").trim();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await load(params);
  if (!l) return {};
  const names = l.exams.map((e) => (l.locale === "en" ? e.nameEn : e.nameFr));
  const exams = names.length > 2 ? `${names.slice(0, 2).join(", ")}…` : names.join(", "); // titre court pour les résultats de recherche
  const objectives = strings(l.objectives);
  const description = (objectives.length ? objectives.map((o) => o.replace(/[.\s]+$/, "")).join(". ") + "." : plain(previewOf(l.blocks)[0]?.md ?? l.chapter)).slice(0, 155);
  return {
    title: `${l.title} — ${exams || l.chapter} (Cameroun)`,
    description,
    alternates: { canonical: `/lecon/${l.slug}` },
    openGraph: { type: "article", title: l.title, description, url: `/lecon/${l.slug}` },
  };
}

export default async function LessonPreviewPage({ params }: Props) {
  const [l, c, locale] = await Promise.all([load(params), getTranslations("catalog"), getLocale()]);
  if (!l) notFound();
  const en = locale === "en";
  const subject = en ? l.topic.subject.nameEn : l.topic.subject.nameFr;
  const objectives = strings(l.objectives);
  const competences = strings(l.competences);
  const preview = previewOf(l.blocks);
  const url = `${SITE_URL}/lecon/${l.slug}`;
  const firstExam = l.exams[0];
  return (
    <PublicShell>
      <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
        <Link href="/cours" className="hover:underline">{c("allCourses")}</Link>
        {firstExam && <> / <Link href={`/cours/${encodeURIComponent(firstExam.code)}`} className="hover:underline">{en ? firstExam.nameEn : firstExam.nameFr}</Link></>}
      </nav>
      <article lang={l.locale} className="mt-2">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{l.title}</h1>
        <p className="mt-2 text-muted">{c("lessonMeta", { subject, chapter: l.chapter, min: l.durationMin })}</p>
        <p role="note" className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/25">{c("unverifiedBanner")}</p>
        {l.exams.length > 0 && (
          <p className="mt-2 text-sm">{c("forExams")} : {l.exams.map((e, i) => <span key={e.code}>{i > 0 && ", "}<Link href={`/cours/${encodeURIComponent(e.code)}`} className="font-semibold text-brand hover:underline">{en ? e.nameEn : e.nameFr}</Link></span>)}</p>
        )}
        {objectives.length > 0 && (
          <section className="mt-6">
            <h2 className="font-display text-xl font-bold">{c("objectives")}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6">{objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>
        )}
        {competences.length > 0 && (
          <section className="mt-6">
            <h2 className="font-display text-xl font-bold">{c("competences")}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-6">{competences.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>
        )}
        {preview.length > 0 && (
          <section className="mt-8 space-y-4">
            <h2 className="font-display text-xl font-bold">{c("preview")}</h2>
            {preview.map((b, i) => (
              <div key={i} className="rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
                {b.title && <h3 className="text-lg font-bold">{b.title}</h3>}
                <RichText md={b.md} className="mt-2" />
              </div>
            ))}
          </section>
        )}
      </article>
      <section className="mt-10 rounded-3xl bg-brand p-6 text-on-brand sm:p-8">
        <h2 className="font-display text-2xl font-bold">{c("continue")}</h2>
        <p className="mt-2 opacity-90">{c("continueBody")}</p>
        <Link href="/register" className="mt-4 inline-block rounded-xl bg-white px-5 py-3 font-semibold text-emerald-800 hover:bg-emerald-50">{c("continue")}</Link>
      </section>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "LearningResource",
            name: l.title,
            url,
            inLanguage: l.locale,
            learningResourceType: "Lesson",
            educationalLevel: l.level,
            timeRequired: `PT${l.durationMin}M`,
            teaches: objectives,
            about: { "@type": "Thing", name: subject },
            educationalAlignment: l.exams.map((e) => ({ "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: e.nameFr })),
            isAccessibleForFree: true,
            dateModified: l.updatedAt.toISOString(),
            provider: { "@type": "EducationalOrganization", name: "Prépa CM", url: SITE_URL },
          },
          { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: c("allCourses"), item: `${SITE_URL}/cours` }, ...(firstExam ? [{ "@type": "ListItem", position: 2, name: firstExam.nameFr, item: `${SITE_URL}/cours/${encodeURIComponent(firstExam.code)}` }] : []), { "@type": "ListItem", position: firstExam ? 3 : 2, name: l.title, item: url }] },
        ],
      }} />
    </PublicShell>
  );
}
