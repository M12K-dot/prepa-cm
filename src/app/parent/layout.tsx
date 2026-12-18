import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { signOut } from "@/auth";
import { BrandMark } from "@/components/brand-mark";
import { DeviceReporter } from "@/components/device-reporter";
import { LangSwitch } from "@/components/lang-switch";
import { db } from "@/lib/db";
import { requireRole } from "@/server/session";

export default async function ParentLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await requireRole("PARENT");
  const [t, a, p, me] = await Promise.all([getTranslations("nav"), getTranslations("auth"), getTranslations("parent"), db.user.findUnique({ where: { id: userId }, select: { deviceOptIn: true, name: true } })]);
  return (
    <>
      <header className="border-b border-line bg-brand/5">
        <nav aria-label="Navigation" className="mx-auto flex max-w-3xl flex-wrap items-center gap-4 p-4 text-sm">
          <Link href="/parent"><BrandMark size={24} /></Link>
          <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-on-brand">{p("space")}{me?.name ? ` · ${me.name}` : ""}</span>
          <Link href="/parent" className="hover:underline">{t("parent")}</Link>
          <Link href="/pricing" className="hover:underline">{t("pricing")}</Link>
          <Link href="/account" className="hover:underline">{t("account")}</Link>
          <span className="ml-auto flex items-center gap-3">
            <LangSwitch />
            <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
              <button className="underline">{a("logout")}</button>
            </form>
          </span>
        </nav>
      </header>
      <DeviceReporter optedIn={Boolean(me?.deviceOptIn)} />
      <main className="mx-auto max-w-3xl p-4 pb-16">{children}</main>
    </>
  );
}
