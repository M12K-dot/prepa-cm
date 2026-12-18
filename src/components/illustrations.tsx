// Illustrations dessinées en SVG : légères (aucune image à télécharger), nettes sur tout écran, décoratives (aria-hidden).

type P = { className?: string };

const box = "h-12 w-12 shrink-0";

export function IconTarget({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <circle cx="24" cy="24" r="20" className="fill-emerald-100" />
      <circle cx="24" cy="24" r="13" className="fill-white stroke-emerald-600" strokeWidth="3" />
      <circle cx="24" cy="24" r="5" className="fill-emerald-600" />
      <path d="M24 24 L40 8" className="stroke-amber-600" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function IconCalendar({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect x="6" y="9" width="36" height="32" rx="6" className="fill-amber-100 stroke-amber-600" strokeWidth="2.5" />
      <path d="M6 18 H42" className="stroke-amber-600" strokeWidth="2.5" />
      <path d="M15 5 V12 M33 5 V12" className="stroke-amber-700" strokeWidth="3" strokeLinecap="round" />
      <path d="M15 29 l5 5 l12 -12" className="stroke-emerald-700" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function IconSteps({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect x="8" y="5" width="32" height="38" rx="5" className="fill-sky-100 stroke-sky-600" strokeWidth="2.5" />
      <path d="M14 15 l3 3 l5 -6 M14 26 l3 3 l5 -6" className="stroke-emerald-700" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M26 15 H34 M26 26 H34 M14 36 H34" className="stroke-sky-600" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconPodium({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect x="4" y="26" width="13" height="16" rx="2" className="fill-slate-300" />
      <rect x="17.5" y="17" width="13" height="25" rx="2" className="fill-amber-400" />
      <rect x="31" y="31" width="13" height="11" rx="2" className="fill-amber-700/60" />
      <path d="M24 5 l2.5 5 5.5 .8 -4 3.9 1 5.5 -5 -2.6 -5 2.6 1 -5.5 -4 -3.9 5.5 -.8Z" className="fill-amber-500" />
    </svg>
  );
}

export function IconOffline({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect x="13" y="4" width="22" height="40" rx="5" className="fill-slate-800" />
      <rect x="16" y="9" width="16" height="28" rx="2" className="fill-emerald-100" />
      <path d="M19 20 Q24 15 29 20 M21 24 Q24 21 27 24" className="stroke-slate-400" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M18 31 L30 17" className="stroke-red-500" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconParent({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <circle cx="17" cy="14" r="7" className="fill-amber-800" />
      <path d="M5 42 C5 28 29 28 29 42Z" className="fill-emerald-700" />
      <circle cx="33" cy="22" r="5.5" className="fill-amber-700" />
      <path d="M24 42 C24 31 42 31 42 42Z" className="fill-amber-500" />
    </svg>
  );
}

export function IconMoney({ className = box }: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect x="4" y="12" width="40" height="26" rx="5" className="fill-emerald-600" />
      <circle cx="24" cy="25" r="7" className="fill-emerald-200" />
      <text x="24" y="29" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-emerald-800">F</text>
      <circle cx="11" cy="25" r="2" className="fill-emerald-200" />
      <circle cx="37" cy="25" r="2" className="fill-emerald-200" />
    </svg>
  );
}
