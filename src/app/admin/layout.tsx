import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { signOut } from "@/auth";
import { BrandMark } from "@/components/brand-mark";
import { LangSwitch } from "@/components/lang-switch";
import { requireRole } from "@/server/session";
import { AdminTabs } from "./tabs";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole("ADMIN");
  const [t, a, ad] = await Promise.all([getTranslations("nav"), getTranslations("auth"), getTranslations("admin")]);
  return (
    <>
      <header className="border-b border-line bg-slate-900 text-white">
        <nav aria-label="Navigation" className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 p-4 text-sm">
          <Link href="/admin" className="inline-flex items-center gap-1 whitespace-nowrap font-bold"><BrandMark size={24} light /> · {t("admin")}</Link>
          <span className="ml-auto flex items-center gap-3 whitespace-nowrap">
            <LangSwitch />
            <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
              <button className="underline">{a("logout")}</button>
            </form>
          </span>
        </nav>
      </header>
      <div className="border-b border-line bg-surface">
        <AdminTabs tabs={[{ href: "/admin", label: ad("tabOverview") }, { href: "/admin/users", label: ad("tabUsers") }, { href: "/admin/payments", label: ad("tabPayments") }, { href: "/admin/content", label: ad("tabContent") }, { href: "/admin/supervision", label: ad("tabSupervision") },{ href: "/admin/audience", label: ad("tabAudience") }, { href: "/admin/intrusions", label: ad("tabIntrusions") },{ href: "/admin/sources", label: ad("tabSources") }]} />
      </div>
      <main className="mx-auto max-w-5xl p-4 pb-16">{children}</main>
    </>
  );
}
