import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { signOut } from "@/auth";
import { BrandMark } from "@/components/brand-mark";
import { NavLinks } from "./nav-links";
import { LangSwitch } from "@/components/lang-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { DeviceReporter } from "@/components/device-reporter";
import { Calculator } from "@/components/calculator";
import { OfflineSync } from "@/components/offline";
import { db } from "@/lib/db";
import { requireUser } from "@/server/session";

const NAV = [
  { key: "plan", href: "/plan" },
  { key: "learn", href: "/learn" },
  { key: "revision", href: "/revision" },
  { key: "duel", href: "/duel" },
  { key: "diagnostic", href: "/diagnostic" },
  { key: "mock", href: "/mock" },
  { key: "formation", href: "/formation" },
  { key: "calendar", href: "/calendar" },
  { key: "billing", href: "/billing" },
  { key: "account", href: "/account" },
] as const;

export default async function StudentLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await requireUser();
  // Présence : chaque page élève marque « vu maintenant » pour le voyant « en ligne » du parent.
  const [t, a, me] = await Promise.all([getTranslations("nav"), getTranslations("auth"), db.user.update({ where: { id: userId }, data: { lastSeenAt: new Date() }, select: { deviceOptIn: true } })]);
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-2.5">
          <Link href="/plan" className="shrink-0" aria-label={t("plan")}><BrandMark size={24} /></Link>
          <NavLinks items={NAV.map(({ key, href }) => ({ href, label: t(key) }))} />
          <span className="flex shrink-0 items-center gap-2">
            <LangSwitch />
            <ThemeToggle />
            <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
              <button className="rounded-lg px-2 py-1.5 text-sm font-medium text-muted transition hover:text-ink hover:underline">{a("logout")}</button>
            </form>
          </span>
        </div>
      </header>
      <OfflineSync userId={userId} />
      <DeviceReporter optedIn={Boolean(me?.deviceOptIn)} />
      <main className="mx-auto max-w-3xl p-4 pb-16">{children}</main>
      <Calculator />
    </>
  );
}
