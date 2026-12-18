import { getTranslations } from "next-intl/server";
import { audienceStats, type AudienceStats } from "@/server/devices";
import { requireRole } from "@/server/session";

export const dynamic = "force-dynamic";

// Cadre du Cameroun pour la carte des positions (sans fond de carte externe).
const BOX = { latMin: 1.6, latMax: 13.1, lngMin: 8.4, lngMax: 16.2 };
const MAP_W = 300;
const MAP_H = Math.round((MAP_W * (BOX.latMax - BOX.latMin)) / (BOX.lngMax - BOX.lngMin));
const GROUPS = ["brand", "os", "connection", "city", "region", "deviceType", "browser", "screen"] as const;
const inBox = (p: { lat: number; lng: number }) => p.lat >= BOX.latMin && p.lat <= BOX.latMax && p.lng >= BOX.lngMin && p.lng <= BOX.lngMax;

function Bars({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.count));
  return (
    <section className="rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
      <h2 className="font-bold">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-muted">—</p>
      ) : (
        <ul className="mt-3 grid gap-2">
          {rows.map((r) => (
            <li key={r.label} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-2 text-sm">
              <span className="truncate" title={r.label}>{r.label}</span>
              <span className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <span className="block h-full origin-left rounded-full bg-emerald-600 motion-safe:animate-[bar-grow_0.8s_ease-out]" style={{ width: `${(r.count / max) * 100}%` }} />
              </span>
              <span className="text-right tabular-nums text-muted">{r.count}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function PositionMap({ points, label }: { points: AudienceStats["points"]; label: string }) {
  const inside = points.filter(inBox);
  const max = Math.max(1, ...inside.map((p) => p.count));
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label={label} className="mx-auto mt-3 h-auto w-full max-w-sm rounded-lg bg-brand/10">
      {inside.map((p) => (
        <circle
          key={`${p.lat},${p.lng}`}
          cx={((p.lng - BOX.lngMin) / (BOX.lngMax - BOX.lngMin)) * MAP_W}
          cy={((BOX.latMax - p.lat) / (BOX.latMax - BOX.latMin)) * MAP_H}
          r={3 + 9 * Math.sqrt(p.count / max)}
          className="fill-emerald-700/60 stroke-emerald-900"
        >
          <title>{`${p.lat}, ${p.lng} : ${p.count}`}</title>
        </circle>
      ))}
    </svg>
  );
}

// Public touché, d'après les seuls utilisateurs qui ont donné leur accord : appareils, réseaux, villes, positions.
export default async function AudiencePage() {
  await requireRole("ADMIN");
  const [s, t] = await Promise.all([audienceStats(), getTranslations("admin")]);
  const share = s.users ? Math.round((s.optedIn / s.users) * 100) : 0;
  const outside = s.points.filter((p) => !inBox(p)).length;
  const tile = "rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line";
  return (
    <>
      <h1 className="text-2xl font-bold">{t("audienceTitle")}</h1>
      <p className="mt-1 text-sm text-muted">{t("audienceHelp")}</p>
      <div className="mt-6 grid grid-cols-3 gap-3">
        <p className={tile}><span className="block text-2xl font-bold tabular-nums">{s.users}</span><span className="text-sm text-muted">{t("audienceUsers")}</span></p>
        <p className={tile}><span className="block text-2xl font-bold tabular-nums">{s.optedIn} <span className="text-base text-muted">({share} %)</span></span><span className="text-sm text-muted">{t("audienceOptedIn")}</span></p>
        <p className={tile}><span className="block text-2xl font-bold tabular-nums">{s.devices}</span><span className="text-sm text-muted">{t("audienceDevices")}</span></p>
      </div>
      <section className={`mt-6 ${tile}`}>
        <h2 className="font-bold">{t("audienceMap")}</h2>
        <PositionMap points={s.points} label={t("audienceMap")} />
        {outside > 0 && <p className="mt-2 text-sm text-muted">{t("audienceOutside", { n: outside })}</p>}
      </section>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {GROUPS.map((g) => <Bars key={g} title={t(`audience_${g}`)} rows={s.by[g]} />)}
      </div>
    </>
  );
}
