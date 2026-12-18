"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Nav élève : une seule ligne de chips défilable sur mobile, onglet actif en surbrillance.
export function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <nav
      aria-label="Navigation"
      className="order-last -mx-4 flex w-full items-center gap-1.5 overflow-x-auto px-4 pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] md:order-none md:mx-0 md:w-auto md:min-w-0 md:flex-1 md:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {items.map(({ href, label }) => {
        const active = path === href || path.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${active ? "bg-brand text-on-brand shadow-sm" : "text-muted hover:bg-surface-2 hover:text-ink"}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
