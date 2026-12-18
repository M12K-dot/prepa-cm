"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { href: string; label: string };

// Onglets de l'administration ; l'onglet actif est marqué aria-current.
export function AdminTabs({ tabs }: { tabs: Tab[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Administration" className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-0 px-4 text-sm">
      {tabs.map((tab) => {
        const active = path === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap border-b-2 py-2.5 font-semibold ${active ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"}`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
