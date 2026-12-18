import { getTranslations } from "next-intl/server";
import { INTEGRITY_KINDS, integrityReport } from "@/server/integrity";
import { ALERT_ATTEMPTS, intrusionOverview } from "@/server/security";
import { requireRole } from "@/server/session";
import { RETENTION_DAYS, recentRecordings } from "@/server/mock-audio";
import { deleteAudioAction } from "../actions";

export const dynamic = "force-dynamic";

const fmt = (d: Date) => d.toLocaleString("fr-FR", { timeZone: "Africa/Douala", dateStyle: "short", timeStyle: "medium" });
const place = (e: { city: string | null; region: string | null; country: string | null }) => [e.city, e.region, e.country].filter(Boolean).join(", ") || "—";

// Tentatives d'intrusion des 7 derniers jours : heure, IP, lieu, appareil, compte visé. Base d'une plainte au besoin.
export default async function IntrusionsPage() {
  await requireRole("ADMIN");
  const [o, incidents, recordings, t] = await Promise.all([intrusionOverview(), integrityReport(), recentRecordings(), getTranslations("admin")]);
  const tile = "rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line";
  return (
    <>
      <h1 className="text-2xl font-bold">{t("intrusionsTitle")}</h1>
      <p className="mt-1 text-sm text-muted">{t("intrusionsHelp", { n: ALERT_ATTEMPTS })}</p>

      <section className={`mt-6 ${tile}`}>
        <h2 className="font-bold">{t("intrusionsAlerts")}</h2>
        {o.alerts.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{t("intrusionsNoAlert")}</p>
        ) : (
          <ul className="mt-3 grid gap-2">
            {o.alerts.map((a) => (
              <li key={`${a.by}:${a.value}`} className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm">
                <strong className="text-red-700 dark:text-red-300">{t(a.by === "ip" ? "intrusionsByIp" : "intrusionsByEmail")} {a.value}</strong>
                {" · "}{t("intrusionsAttempts", { n: a.attempts })}{" · "}{fmt(a.last)}
                {a.city ? ` · ${a.city}` : ""}{a.device ? ` · ${a.device}` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={`mt-6 ${tile}`}>
        <h2 className="font-bold">{t("intrusionsLog", { n: o.total })}</h2>
        {o.events.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{t("intrusionsEmpty")}</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="p-2">{t("intrusionsWhen")}</th>
                  <th className="p-2">{t("intrusionsKind")}</th>
                  <th className="p-2">{t("intrusionsTarget")}</th>
                  <th className="p-2">IP</th>
                  <th className="p-2">{t("intrusionsPlace")}</th>
                  <th className="p-2">{t("intrusionsDevice")}</th>
                </tr>
              </thead>
              <tbody>
                {o.events.map((e) => (
                  <tr key={e.id} className="border-t border-line align-top">
                    <td className="whitespace-nowrap p-2 tabular-nums">{fmt(e.createdAt)}</td>
                    <td className="p-2">{t(`intrusion_${e.kind}`)}</td>
                    <td className="p-2 break-all">{e.email ?? e.userId ?? "—"}</td>
                    <td className="p-2 tabular-nums">{e.ip ?? "—"}</td>
                    <td className="p-2">{place(e)}</td>
                    <td className="p-2" title={e.userAgent ?? undefined}>{e.device ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={`mt-6 ${tile}`}>
        <h2 className="font-bold">{t("integrityTitle")}</h2>
        <p className="mt-1 text-sm text-muted">{t("integrityHelp")}</p>
        {incidents.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{t("integrityEmpty")}</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-muted">
                <tr>
                  <th className="p-2">{t("intrusionsWhen")}</th>
                  <th className="p-2">{t("integrityStudent")}</th>
                  <th className="p-2">{t("integrityExam")}</th>
                  {INTEGRITY_KINDS.map((k) => <th key={k} className="p-2 text-right">{t(`integrity_${k}`)}</th>)}
                  <th className="p-2 text-right">{t("integrityScore")}</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map((r) => (
                  <tr key={r.id} className="border-t border-line align-top">
                    <td className="whitespace-nowrap p-2 tabular-nums">{fmt(r.startedAt)}</td>
                    <td className="p-2 break-all">{r.user.email}</td>
                    <td className="p-2">{r.mockExam.titleFr}</td>
                    {INTEGRITY_KINDS.map((k) => <td key={k} className={`p-2 text-right tabular-nums ${r.integrity[k] ? "font-bold text-red-600" : "text-muted"}`}>{r.integrity[k] ?? 0}</td>)}
                    <td className="p-2 text-right tabular-nums">{r.score == null ? "—" : `${r.score}/20`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className={`mt-6 ${tile}`}>
        <h2 className="font-bold">{t("audioTitle")}</h2>
        <p className="mt-1 text-sm text-muted">{t("audioHelp", { days: RETENTION_DAYS })}</p>
        {recordings.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{t("audioEmpty")}</p>
        ) : (
          <ul className="mt-3 grid gap-3">
            {recordings.map((r) => (
              <li key={r.id} className="rounded-lg border border-line p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span><b className="break-all">{r.user.email}</b> · {r.mockExam.titleFr} · {fmt(r.startedAt)} · {Math.round(r.chunks.reduce((n, c) => n + c.bytes, 0) / 1024)} Ko</span>
                  <form action={deleteAudioAction}>
                    <input type="hidden" name="attemptId" value={r.id} />
                    <button className="rounded border border-red-500/40 px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-500/10">{t("audioDelete")}</button>
                  </form>
                </div>
                <details className="mt-2">
                  <summary className="cursor-pointer text-muted">{r.chunks.length} × ~1 min</summary>
                  <ol className="mt-2 grid gap-2">
                    {r.chunks.map((c) => (
                      <li key={c.id} className="flex flex-wrap items-center gap-2">
                        <span className="w-16 text-xs text-muted">{t("audioPart", { n: c.seq + 1 })}</span>
                        <audio controls preload="none" src={`/api/admin/mock-audio/${c.id}`} className="h-8 max-w-full" />
                      </li>
                    ))}
                  </ol>
                </details>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
