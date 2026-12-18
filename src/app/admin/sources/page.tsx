import { getTranslations } from "next-intl/server";
import repertoire from "../../../../docs/sources/repertoire-epreuves.json";
import { requireRole } from "@/server/session";

type Labels = Record<string, string>;
const ACCESS = repertoire.access_types as Labels;
const CHECK = repertoire.verification_status as Labels;
// Liens du répertoire fourni par l'équipe : seuls les https sont rendus cliquables.
const safeUrl = (url: string) => (url.startsWith("https://") ? url : undefined);

// Répertoire des sites d'épreuves : repère de format et de couverture pour rédiger les contenus.
// Les sujets et corrigés de ces sites ne sont pas recopiés sans droit de diffusion.
export default async function SourcesPage() {
  await requireRole("ADMIN");
  const t = await getTranslations("admin");
  const total = repertoire.categories.reduce((n, c) => n + c.resources.length, 0);

  return (
    <>
      <h1 className="text-2xl font-bold">{t("sourcesTitle")}</h1>
      <p className="mt-1 text-muted">{t("sourcesIntro", { n: total, date: repertoire.metadata.date })}</p>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">{t("sourcesRights")}</p>
      {repertoire.categories.map((cat) => (
        <section key={cat.id} className="mt-6" aria-labelledby={`cat-${cat.id}`}>
          <h2 id={`cat-${cat.id}`} className="text-lg font-bold">{cat.name} <span className="font-normal text-muted">({cat.resources.length})</span></h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {cat.resources.map((r) => (
              <li key={r.id} className="rounded-xl bg-surface p-3 shadow-sm ring-1 ring-line">
                <a href={safeUrl(r.url)} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline">{r.name}</a>
                <p className="mt-1 text-xs text-muted">{ACCESS[r.access] ?? r.access} · {CHECK[r.verification] ?? r.verification}</p>
                <p className="mt-2 flex flex-wrap gap-1">
                  {r.utility.map((u) => <span key={u} className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted">{u}</span>)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
