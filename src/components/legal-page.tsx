import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { LangSwitch } from "@/components/lang-switch";

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

// Contact affiché dans les documents légaux : variable d'environnement, sinon renvoi vers « Mon compte ».
export const contactLine = (locale: string) => {
  const email = process.env.CONTACT_EMAIL;
  if (email) return locale === "en" ? `Contact: ${email}.` : `Contact : ${email}.`;
  return locale === "en"
    ? "Contact: from the « My account » page once signed in."
    : "Contact : depuis la page « Mon compte » une fois connecté.";
};

export function LegalPage({ doc, homeLabel }: { doc: LegalDoc; homeLabel: string }) {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="flex items-center justify-between">
        <Link href="/" aria-label={homeLabel}><BrandMark size={28} /></Link>
        <LangSwitch />
      </header>
      <article className="mt-8 space-y-6 leading-relaxed">
        <h1 className="text-3xl font-bold">{doc.title}</h1>
        <p className="text-sm text-muted">{doc.updated}</p>
        <p>{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.title} className="space-y-2">
            <h2 className="text-xl font-bold">{s.title}</h2>
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
      </article>
    </main>
  );
}
