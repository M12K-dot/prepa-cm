import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { sitemapEntries } from "@/server/catalog";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { exams, lessons } = await sitemapEntries();
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/cours`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/pricing`, changeFrequency: "monthly", priority: 0.6 },
    ...exams.map((code) => ({ url: `${SITE_URL}/cours/${encodeURIComponent(code)}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...lessons.map((l) => ({ url: `${SITE_URL}/lecon/${l.slug}`, lastModified: l.updatedAt, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
