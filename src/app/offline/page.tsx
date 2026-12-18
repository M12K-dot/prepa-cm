import Link from "next/link";
import { getTranslations } from "next-intl/server";

// Page de repli du service worker quand la page demandée n'a jamais été ouverte.
export default async function OfflinePage() {
  const t = await getTranslations("offline");
  return (
    <main className="mx-auto max-w-md p-6 text-center">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="mt-3 text-muted">{t("body")}</p>
      <Link href="/plan" className="mt-6 inline-block font-semibold text-brand underline">{t("back")}</Link>
    </main>
  );
}
