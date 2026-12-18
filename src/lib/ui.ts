// Classes de bouton unifiées pour tout le site. À poser sur un <button> ou un <Link> :
// même langage visuel partout, piloté par les jetons de thème (clair/sombre).
type Variant = "primary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60";

const SIZES: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5",
};

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brand text-on-brand shadow-sm hover:bg-brand-strong dark:shadow-[0_8px_30px_-12px_var(--glow)]",
  outline: "border border-brand bg-surface text-brand hover:bg-surface-2",
  ghost: "text-ink hover:bg-surface-2",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export function btn(variant: Variant = "primary", size: Size = "md"): string {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]}`;
}
