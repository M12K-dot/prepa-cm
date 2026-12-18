import type { CSSProperties } from "react";
import type { UptimeMonitor, UptimeState } from "@/server/monitoring";

// Pièces graphiques de la supervision : SVG purs rendus côté serveur, animés en CSS (désactivés si l'utilisateur réduit les animations).

const DAY_MS = 86_400_000;
const TIMELINE_DAYS = 30;
const RING_R = 30;
const RING_LEN = 2 * Math.PI * RING_R;
const LATENCY_MAX_MS = 2000;

export type Tone = "ok" | "warn" | "bad" | "idle";
export const TONE_TEXT: Record<Tone, string> = { ok: "text-emerald-400", warn: "text-amber-400", bad: "text-rose-400", idle: "text-slate-400" };
const TONE_STROKE: Record<Tone, string> = { ok: "stroke-emerald-400", warn: "stroke-amber-400", bad: "stroke-rose-500", idle: "stroke-slate-500" };
const TONE_BG: Record<Tone, string> = { ok: "bg-emerald-400", warn: "bg-amber-400", bad: "bg-rose-500", idle: "bg-slate-500" };

export const stateTone = (s: UptimeState): Tone => (s === "up" ? "ok" : s === "down" ? "bad" : "idle");
const uptimeTone = (pct: number | null): Tone => (pct == null ? "idle" : pct >= 99.5 ? "ok" : pct >= 98 ? "warn" : "bad");
const latencyTone = (ms: number): Tone => (ms < 600 ? "ok" : ms < 1200 ? "warn" : "bad");

// Orbe d'état : un cœur coloré et un halo qui pulse tant que l'état n'est pas neutre.
export function StatusOrb({ tone, size = 72 }: { tone: Tone; size?: number }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      {tone !== "idle" && <span className={`absolute inset-0 rounded-full opacity-40 motion-safe:animate-ping ${TONE_BG[tone]}`} />}
      <span className={`absolute inset-[18%] rounded-full shadow-[0_0_32px_currentColor] ${TONE_BG[tone]} ${TONE_TEXT[tone]}`} />
    </span>
  );
}

// Anneau de disponibilité : l'arc se remplit au chargement jusqu'au pourcentage.
export function UptimeRing({ pct, label }: { pct: number | null; label: string }) {
  const tone = uptimeTone(pct);
  const offset = RING_LEN * (1 - (pct ?? 0) / 100);
  const style = { "--ring-len": RING_LEN, "--ring-off": offset } as CSSProperties;
  const shown = pct == null ? "—" : pct >= 99.995 ? "100" : pct.toFixed(pct >= 99 ? 2 : 1);
  return (
    <figure className="flex flex-col items-center gap-1">
      <div className="relative h-20 w-20">
        <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90" role="img" aria-label={`${label} : ${shown} %`}>
          <circle cx="40" cy="40" r={RING_R} className="fill-none stroke-white/10" strokeWidth="7" />
          <circle cx="40" cy="40" r={RING_R} strokeWidth="7" strokeLinecap="round" style={style}
            className={`fill-none ${TONE_STROKE[tone]} [stroke-dasharray:var(--ring-len)] [stroke-dashoffset:var(--ring-off)] motion-safe:animate-[ring-fill_1.4s_cubic-bezier(.16,1,.3,1)]`} />
        </svg>
        <span className={`absolute inset-0 grid place-items-center font-mono text-sm font-bold ${TONE_TEXT[tone]}`} aria-hidden="true">{shown}</span>
      </div>
      <figcaption className="text-xs uppercase tracking-widest text-slate-400">{label}</figcaption>
    </figure>
  );
}

// Barre de latence : se déploie de gauche à droite, échelle 0 → 2 s.
export function LatencyBar({ ms, label }: { ms: number | null; label: string }) {
  const tone = ms == null ? "idle" : latencyTone(ms);
  const width = ms == null ? 0 : Math.min(100, (ms / LATENCY_MAX_MS) * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs uppercase tracking-widest text-slate-400">
        <span>{label}</span>
        <span className={`font-mono text-base normal-case tracking-normal ${TONE_TEXT[tone]}`}>{ms == null ? "—" : `${ms} ms`}</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
        <div className={`h-full origin-left rounded-full motion-safe:animate-[bar-grow_1.2s_cubic-bezier(.16,1,.3,1)] ${TONE_BG[tone]}`} style={{ width: `${Math.max(width, 2)}%` }} />
      </div>
    </div>
  );
}

type UptimeEvent = UptimeMonitor["events"][number];

// Frise des 30 derniers jours : chaque panne est un bloc rouge, sa largeur suit sa durée.
export function IncidentStrip({ events, now, label, emptyLabel, describe }: {
  events: UptimeEvent[]; now: number; label: string; emptyLabel: string; describe: (e: UptimeEvent) => string;
}) {
  const span = TIMELINE_DAYS * DAY_MS;
  const downs = events.filter((e) => e.kind === "down" && now - e.at.getTime() < span);
  const x = (t: number) => Math.max(0, Math.min(100, 100 - ((now - t) / span) * 100));
  return (
    <div>
      <div className="flex items-baseline justify-between text-xs uppercase tracking-widest text-slate-400">
        <span>{label}</span>
        {downs.length === 0 && <span className="normal-case tracking-normal text-emerald-400">{emptyLabel}</span>}
      </div>
      <div className="relative mt-1 h-6 overflow-hidden rounded-md bg-emerald-400/15">
        {Array.from({ length: TIMELINE_DAYS - 1 }, (_, i) => (
          <span key={i} className="absolute inset-y-0 w-px bg-white/5" style={{ left: `${((i + 1) / TIMELINE_DAYS) * 100}%` }} aria-hidden="true" />
        ))}
        {downs.map((e) => {
          const start = e.at.getTime();
          const left = x(start);
          const right = x(start + e.durationS * 1000);
          return (
            <span key={start} title={describe(e)}
              className="absolute inset-y-0 bg-rose-500 shadow-[0_0_12px_rgb(244_63_94)] motion-safe:animate-[rise_.6s_ease-out_both]"
              style={{ left: `${left}%`, width: `max(3px, ${right - left}%)` }} />
          );
        })}
        <span className="absolute inset-y-0 right-0 w-0.5 bg-white/70 motion-safe:animate-pulse" aria-hidden="true" />
      </div>
      {downs.length > 0 && <ul className="sr-only">{downs.map((e) => <li key={e.at.getTime()}>{describe(e)}</li>)}</ul>}
    </div>
  );
}

// Tuile chiffrée : grand nombre, petite étiquette, teinte selon la gravité.
export function MetricTile({ value, label, tone, delay = 0 }: { value: string; label: string; tone: Tone; delay?: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 motion-safe:animate-[rise_.6s_ease-out_both]" style={{ animationDelay: `${delay}ms` }}>
      <p className={`font-mono text-3xl font-bold ${TONE_TEXT[tone]}`}>
        {tone === "bad" && <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-rose-500 align-middle motion-safe:animate-pulse" aria-hidden="true" />}
        {value}
      </p>
      <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">{label}</p>
    </div>
  );
}
