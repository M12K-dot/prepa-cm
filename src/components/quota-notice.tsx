import Link from "next/link";
import { useTranslations } from "next-intl";

// Limite de la formule atteinte : message + lien vers les formules. Utilisable côté serveur et client.
export function QuotaNotice({ kind }: { kind: "exercise" | "mock" | "formation" }) {
  const t = useTranslations("quota");
  return (
    <div role="alert" className="mt-4 rounded-lg bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">
      <p>{t(kind)}</p>
      <Link href="/pricing" className="mt-2 inline-block font-semibold text-brand underline">{t("upgrade")}</Link>
    </div>
  );
}
