import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { BrandMark } from "./brand-mark";
import { LangSwitch } from "./lang-switch";
import { ThemeToggle } from "./theme-toggle";

// Habillage des pages publiques du catalogue (indexées par les moteurs de recherche).
export async function PublicShell({ children }: { children: React.ReactNode }) {
  const [t, c] = await Promise.all([getTranslations("app"), getTranslations("catalog")]);
  return (
    <main className="min-h-dvh bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-6 py-3">
          <Link href="/" className="text-lg"><BrandMark size={30} name={t("name")} /></Link>
          <nav aria-label="Navigation" className="flex items-center gap-2 sm:gap-3">
            <Link href="/cours" className="font-semibold hover:text-brand">{c("allCourses")}</Link>
            <Link href="/register" className="hidden whitespace-nowrap rounded-lg bg-brand px-3 py-2 font-semibold text-on-brand hover:bg-brand-strong sm:inline-block">{t("cta")}</Link>
            <LangSwitch />
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-6 py-8">{children}</div>
      <footer className="mx-auto flex max-w-5xl flex-wrap gap-4 border-t border-line px-6 py-6 text-sm text-muted">
        <Link href="/cours" className="hover:underline">{c("allCourses")}</Link>
        <Link href="/pricing" className="hover:underline">{c("pricing")}</Link>
        <Link href="/confidentialite" className="hover:underline">{t("privacy")}</Link>
        <Link href="/conditions" className="hover:underline">{t("terms")}</Link>
        <Link href="/credits" className="hover:underline">{c("credits")}</Link>
      </footer>
    </main>
  );
}
