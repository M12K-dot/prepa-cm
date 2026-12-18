import { getTranslations } from "next-intl/server";
import { reviewQueue } from "@/server/admin";
import { systemHealth, uptimeStatus, type UptimeState } from "@/server/monitoring";
import { requireRole } from "@/server/session";
import { retryJobAction } from "../actions";
import { IncidentStrip, LatencyBar, MetricTile, StatusOrb, stateTone, TONE_TEXT, UptimeRing, type Tone } from "./visuals";

export const dynamic = "force-dynamic";

const DB_SLOW_MS = 300;

function duration(s: number): string {
  if (s >= 3600) return `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`;
  if (s >= 60) return `${Math.round(s / 60)} min`;
  return `${s} s`;
}

// L'état global suit la pire sonde : une panne l'emporte, puis l'attente, puis « en ligne ».
function worstState(states: UptimeState[]): UptimeState {
  if (states.includes("down")) return "down";
  if (states.length && states.every((s) => s === "up")) return "up";
  return states.includes("paused") ? "paused" : "pending";
}

// Salle de contrôle : état du site, disponibilité, latence, pannes sur 30 jours, santé interne, tâches à relancer.
export default async function SupervisionPage() {
  const { locale } = await requireRole("ADMIN");
  const [uptime, health, review, t] = await Promise.all([uptimeStatus(), systemHealth(), reviewQueue(), getTranslations("admin")]);
  const now = Date.now();
  const monitors = uptime.configured && uptime.ok ? uptime.monitors : [];
  const worst = worstState(monitors.map((m) => m.state));
  const internalTone: Tone = health.dead ? "bad" : health.overdue ? "warn" : "ok";
  const heroTone: Tone = worst === "down" ? "bad" : worst === "up" || internalTone !== "ok" ? internalTone : "idle";
  const date = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Douala" }).format(d);
  const ago = (d: Date | null) => {
    if (!d) return t("never");
    const min = Math.round((d.getTime() - now) / 60_000);
    const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto", style: "short" });
    return Math.abs(min) < 60 ? rtf.format(min, "minute") : Math.abs(min) < 1440 ? rtf.format(Math.round(min / 60), "hour") : rtf.format(Math.round(min / 1440), "day");
  };

  return (
    <div className="mt-2 overflow-hidden rounded-2xl bg-slate-950 text-white shadow-xl ring-1 ring-white/10">
      <header className="relative flex flex-wrap items-center gap-5 border-b border-white/10 bg-[radial-gradient(ellipse_at_top_left,rgb(16_185_129/0.18),transparent_60%)] p-6">
        <StatusOrb tone={heroTone} />
        <div>
          <h1 className="text-xs uppercase tracking-[0.3em] text-slate-400">{t("opsTitle")}</h1>
          <p className={`font-display text-4xl font-bold ${TONE_TEXT[heroTone]}`}>
            {worst !== "down" && (heroTone === "warn" || heroTone === "bad") ? t("hero_degraded") : t(`state_${worst}`)}
          </p>
        </div>
        {!uptime.configured && <p className="ml-auto text-sm text-slate-400">{t("uptimeMissing")}</p>}
        {uptime.configured && !uptime.ok && <p role="alert" className="ml-auto text-sm text-amber-400">{t("uptimeError")}</p>}
      </header>

      {monitors.map((m, i) => (
        <section key={m.url} aria-label={m.name} className="grid gap-6 border-b border-white/10 p-6 lg:grid-cols-[auto_1fr] motion-safe:animate-[rise_.6s_ease-out_both]" style={{ animationDelay: `${i * 120}ms` }}>
          <div>
            <p className="mb-3 flex items-center gap-2 font-semibold">
              <StatusOrb tone={stateTone(m.state)} size={14} />
              {m.name}
            </p>
            <div className="flex gap-4">
              <UptimeRing pct={m.ratios.d1} label={t("d1")} />
              <UptimeRing pct={m.ratios.d7} label={t("d7")} />
              <UptimeRing pct={m.ratios.d30} label={t("d30")} />
            </div>
          </div>
          <div className="flex flex-col justify-center gap-5">
            <LatencyBar ms={m.avgMs} label={t("latency")} />
            <IncidentStrip events={m.events} now={now} label={t("timeline30")} emptyLabel={t("noIncident")}
              describe={(e) => `${date(e.at)} · ${t("event_down")}${e.durationS > 0 ? ` · ${duration(e.durationS)}` : ""}${e.reason ? ` · ${e.reason}` : ""}`} />
          </div>
        </section>
      ))}

      <section aria-label={t("internalTitle")} className="grid grid-cols-2 gap-3 p-6 md:grid-cols-5">
        <MetricTile value={`${health.dbMs} ms`} label={t("db")} tone={health.dbMs > DB_SLOW_MS ? "warn" : "ok"} />
        <MetricTile value={String(health.queued)} label={t("queued")} tone="ok" delay={80} />
        <MetricTile value={String(health.overdue)} label={t("overdue")} tone={health.overdue ? "warn" : "ok"} delay={160} />
        <MetricTile value={String(health.dead)} label={t("dead")} tone={health.dead ? "bad" : "ok"} delay={240} />
        <MetricTile value={ago(health.lastJobDoneAt)} label={t("lastJobShort")} tone={health.lastJobDoneAt ? "ok" : "idle"} delay={320} />
      </section>

      {review.deadJobs.length > 0 && (
        <section aria-label={t("deadTitle")} className="border-t border-rose-500/30 bg-rose-500/5 p-6">
          <ul className="space-y-2 text-sm">
            {review.deadJobs.map((j) => (
              <li key={j.id} className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-rose-300">{j.name}</span>
                <span className="text-slate-400">×{j.attempts} · {j.finishedAt ? date(j.finishedAt) : "—"}</span>
                <span className="min-w-0 flex-1 truncate text-slate-500" title={j.lastError ?? undefined}>{j.lastError}</span>
                <form action={retryJobAction}>
                  <input type="hidden" name="jobId" value={j.id} />
                  <button className="rounded-lg bg-rose-500 px-3 py-1 font-semibold text-white transition hover:bg-rose-400 focus-visible:outline-2 focus-visible:outline-white">{t("retryJob")}</button>
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
