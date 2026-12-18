"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

// Frontière d'erreur des pages : message traduit, jamais le détail technique (le serveur journalise l'erreur et son digest).
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  return (
    <main className="mx-auto max-w-md p-6 text-center">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-2 text-muted">{t("body")}</p>
      <div className="mt-6 flex justify-center gap-4">
        <button onClick={reset} className="rounded-lg bg-brand px-5 py-3 font-semibold text-on-brand transition hover:bg-brand-strong">{t("retry")}</button>
        <Link href="/" className="px-5 py-3 underline">{t("home")}</Link>
      </div>
    </main>
  );
}
