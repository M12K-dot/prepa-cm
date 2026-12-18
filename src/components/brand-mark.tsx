// Logo « Marches » (docs/brand/logo-marches-symbole.svg) : symbole inline + nom en texte, pour changer le nom sans toucher au dessin.
// light : nom en blanc sur fond sombre (en-tête admin).
export function BrandMark({ size = 28, name = "Prépa CM", showName = true, light = false, nameClassName = "" }: { size?: number; name?: string; showName?: boolean; light?: boolean; nameClassName?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display font-bold ${light ? "text-white" : "text-brand"}`}>
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className="shrink-0">
        <rect width="64" height="64" rx="14" fill="#047857" />
        <path d="M15 47H27V37H39V27H47" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="47" cy="16" r="5.5" fill="#FBBF24" />
      </svg>
      {showName ? <span className={`whitespace-nowrap ${nameClassName}`}>{name}</span> : <span className="sr-only">{name}</span>}
    </span>
  );
}
