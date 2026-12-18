import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { getLocale } from "next-intl/server";
import { BrandMark } from "@/components/brand-mark";
import { LangSwitch } from "@/components/lang-switch";

export const metadata: Metadata = { title: "Crédits & licences — Prépa CM" };

// Attributions des images de double codage : CC BY et CC BY-SA imposent auteur + licence visibles ; CC BY-SA impose aussi le partage sous la même licence.
type Credit = { file: string; title: string; sourceUrl?: string; author: string; license: string; licenseUrl?: string; notes?: string };

function loadCredits(): Credit[] {
  try {
    const data: unknown = JSON.parse(readFileSync(join(process.cwd(), "public", "dc-assets", "CREDITS.json"), "utf8"));
    if (!Array.isArray(data)) return [];
    return (data as Credit[]).filter((c) => c && typeof c.title === "string" && typeof c.author === "string" && typeof c.license === "string");
  } catch {
    return [];
  }
}

// Seuls http/https sont rendus cliquables (les champs viennent d'un fichier de données curé).
const safeUrl = (url?: string) => (url && /^https?:\/\//.test(url) ? url : undefined);
const shareAlike = (license: string) => /by-sa|share.?alike/i.test(license);

export default async function CreditsPage() {
  const en = (await getLocale()) === "en";
  const credits = loadCredits();
  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="flex items-center justify-between">
        <Link href="/" aria-label={en ? "Home" : "Accueil"}><BrandMark size={28} /></Link>
        <LangSwitch />
      </header>
      <article className="mt-8 space-y-6 leading-relaxed">
        <h1 className="text-3xl font-bold">{en ? "Credits & licences" : "Crédits & licences"}</h1>
        <p className="text-muted">
          {en
            ? "The diagrams and illustrations below are reused in Prépa CM lessons under their respective licences. Each image keeps its author and licence as required; works under CC BY-SA are shared under the same licence."
            : "Les schémas et illustrations ci-dessous sont réutilisés dans les leçons de Prépa CM sous leurs licences respectives. Chaque image conserve son auteur et sa licence comme l'exige la licence ; les œuvres sous CC BY-SA sont partagées sous la même licence."}
        </p>
        {credits.length === 0 ? (
          <p className="text-muted">{en ? "No image to credit yet." : "Aucune image à créditer pour le moment."}</p>
        ) : (
          <ul className="space-y-3">
            {credits.map((c) => {
              const src = safeUrl(c.sourceUrl);
              const lic = safeUrl(c.licenseUrl);
              return (
                <li key={c.file} className="rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
                  <p className="font-semibold">
                    {src ? <a href={src} target="_blank" rel="noopener noreferrer" className="text-brand underline">{c.title}</a> : c.title}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {en ? "By " : "Par "}{c.author} ·{" "}
                    {lic ? <a href={lic} target="_blank" rel="noopener noreferrer" className="text-brand underline">{c.license}</a> : c.license}
                  </p>
                  {shareAlike(c.license) && (
                    <p className="mt-1 text-xs text-muted">{en ? "Shared under the same licence (ShareAlike)." : "Partagé sous la même licence (partage dans les mêmes conditions)."}</p>
                  )}
                  {c.notes && <p className="mt-1 text-xs text-muted">{c.notes}</p>}
                </li>
              );
            })}
          </ul>
        )}
      </article>
    </main>
  );
}
