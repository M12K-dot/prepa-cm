"use client";

// Double codage interactif : graphique manipulable (curseurs → courbes) et schéma / carte à repères cliquables.
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { RichText } from "@/components/rich-text";
import { evalExpr, parseExpr, type Expr } from "@/lib/expr";

const CARD = "rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line";
const COLORS = ["#047857", "#b45309", "#1d4ed8"];
const W = 320, H = 220, PAD = 28, SAMPLES = 240;

type Param = { name: string; label: string; unit?: string; min: number; max: number; step: number; value: number };
type Plot = { xMin: number; xMax: number; yMin: number; yMax: number; xLabel?: string; yLabel?: string; curves: { expr: string; label?: string }[] };
type Output = { label: string; expr: string; unit?: string; digits?: number };
export type LabBlock = { title: string; md?: string; caption?: string; params: Param[]; plot?: Plot; outputs?: Output[] };

const safeParse = (src: string): Expr | null => { try { return parseExpr(src); } catch { return null; } };
const fmt = (v: number, digits = 2, locale = "fr") => (Number.isFinite(v) ? v.toLocaleString(locale, { maximumFractionDigits: digits }) : "—");

function curvePath(e: Expr, vars: Record<string, number>, p: Plot): string {
  const sx = (x: number) => PAD + ((x - p.xMin) / (p.xMax - p.xMin)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - p.yMin) / (p.yMax - p.yMin)) * (H - 2 * PAD);
  const span = p.yMax - p.yMin;
  let d = "", pen = false;
  for (let i = 0; i <= SAMPLES; i++) {
    const x = p.xMin + ((p.xMax - p.xMin) * i) / SAMPLES;
    const y = evalExpr(e, { ...vars, x });
    // Hors du cadre (asymptote, valeur interdite) : on lève le crayon.
    if (!Number.isFinite(y) || y < p.yMin - span || y > p.yMax + span) { pen = false; continue; }
    d += `${pen ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`;
    pen = true;
  }
  return d;
}

function Axes({ p }: { p: Plot }) {
  const sx = (x: number) => PAD + ((x - p.xMin) / (p.xMax - p.xMin)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - p.yMin) / (p.yMax - p.yMin)) * (H - 2 * PAD);
  const x0 = p.xMin <= 0 && p.xMax >= 0 ? sx(0) : PAD;
  const y0 = p.yMin <= 0 && p.yMax >= 0 ? sy(0) : H - PAD;
  return (
    <g fontSize="9" fill="#475569">
      <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} fill="#f8fafc" stroke="#e2e8f0" />
      <line x1={PAD} x2={W - PAD} y1={y0} y2={y0} stroke="#64748b" />
      <line x1={x0} x2={x0} y1={PAD} y2={H - PAD} stroke="#64748b" />
      <text x={PAD} y={H - 8}>{p.xMin}</text>
      <text x={W - PAD} y={H - 8} textAnchor="end">{p.xMax}</text>
      <text x={4} y={H - PAD}>{p.yMin}</text>
      <text x={4} y={PAD + 8}>{p.yMax}</text>
      {p.xLabel && <text x={W - PAD} y={y0 - 4} textAnchor="end">{p.xLabel}</text>}
      {p.yLabel && <text x={x0 + 4} y={PAD - 6}>{p.yLabel}</text>}
    </g>
  );
}

export function Lab({ b, locale }: { b: LabBlock; locale: string }) {
  const t = useTranslations("learn");
  const [vals, setVals] = useState<Record<string, number>>(() => Object.fromEntries(b.params.map((p) => [p.name, p.value])));
  const curves = useMemo(() => (b.plot?.curves ?? []).map((c) => ({ ...c, e: safeParse(c.expr) })), [b.plot]);
  const outputs = useMemo(() => (b.outputs ?? []).map((o) => ({ ...o, e: safeParse(o.expr) })), [b.outputs]);
  return (
    <section className={`${CARD} border-l-4 border-emerald-500`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">{t("lab")}</p>
      <h2 className="font-bold">{b.title}</h2>
      {b.md && <RichText md={b.md} className="mt-1" />}
      {b.plot && (
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={b.caption ?? b.title} className="mt-3 w-full max-w-lg">
          <Axes p={b.plot} />
          {curves.map((c, i) => c.e && <path key={i} d={curvePath(c.e, vals, b.plot!)} fill="none" stroke={COLORS[i]} strokeWidth="2" />)}
        </svg>
      )}
      {curves.some((c) => c.label) && (
        <ul className="mt-1 flex flex-wrap gap-3 text-xs">
          {curves.map((c, i) => c.label && <li key={i} className="flex items-center gap-1"><span className="inline-block h-1 w-4 rounded" style={{ background: COLORS[i] }} />{c.label}</li>)}
        </ul>
      )}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {b.params.map((p) => (
          <label key={p.name} className="block text-sm">
            <span className="flex justify-between"><span>{p.label}</span><b className="tabular-nums">{fmt(vals[p.name], 4, locale)}{p.unit ? ` ${p.unit}` : ""}</b></span>
            <input type="range" min={p.min} max={p.max} step={p.step} value={vals[p.name]} onChange={(e) => setVals({ ...vals, [p.name]: Number(e.target.value) })} className="mt-1 w-full accent-emerald-700" />
          </label>
        ))}
      </div>
      {outputs.length > 0 && (
        <dl className="mt-3 grid gap-2 rounded-xl bg-brand/10 p-3 text-sm sm:grid-cols-2" aria-live="polite">
          {outputs.map((o, i) => (
            <div key={i} className="flex justify-between gap-2"><dt>{o.label}</dt><dd className="font-semibold tabular-nums">{o.e ? fmt(evalExpr(o.e, vals), o.digits ?? 2, locale) : "—"}{o.unit ? ` ${o.unit}` : ""}</dd></div>
          ))}
        </dl>
      )}
      {b.caption && <p className="mt-2 text-sm text-muted">{b.caption}</p>}
      <button type="button" onClick={() => setVals(Object.fromEntries(b.params.map((p) => [p.name, p.value])))} className="mt-2 text-sm underline">{t("labReset")}</button>
    </section>
  );
}

export type GrapherBlock = { title: string; md?: string; fx: string; xMin: number; xMax: number; yMin: number; yMax: number; showZeros?: boolean; showAsymptotes?: boolean };

// Zéros (changements de signe) et asymptotes verticales (sauts ou valeurs non finies) de f sur l'intervalle.
function analyze(e: Expr, p: Plot): { zeros: number[]; asymptotes: number[] } {
  const N = 480, jump = (p.yMax - p.yMin) * 4;
  const zeros: number[] = [], asymptotes: number[] = [];
  let px = p.xMin, py = evalExpr(e, { x: p.xMin });
  for (let i = 1; i <= N; i++) {
    const x = p.xMin + ((p.xMax - p.xMin) * i) / N, y = evalExpr(e, { x });
    const pf = Number.isFinite(py), yf = Number.isFinite(y);
    if (pf && yf) {
      if (py !== 0 && y !== 0 && (py < 0) !== (y < 0) && Math.abs(y - py) < jump) zeros.push(px - py * (x - px) / (y - py));
      else if (y === 0) zeros.push(x);
      else if (Math.abs(y - py) > jump) asymptotes.push((px + x) / 2);
    } else if (pf !== yf) asymptotes.push(pf ? x : px);
    px = x; py = y;
  }
  return { zeros: zeros.slice(0, 12), asymptotes: asymptotes.slice(0, 8) };
}

export function Grapher({ b, locale }: { b: GrapherBlock; locale: string }) {
  const t = useTranslations("learn");
  const [fx, setFx] = useState(b.fx);
  const plot: Plot = { xMin: b.xMin, xMax: b.xMax, yMin: b.yMin, yMax: b.yMax, xLabel: "x", yLabel: "y", curves: [{ expr: fx }] };
  const e = useMemo(() => safeParse(fx), [fx]);
  const marks = useMemo(() => (e ? analyze(e, plot) : { zeros: [], asymptotes: [] }), [e, b.xMin, b.xMax, b.yMin, b.yMax]);
  const sx = (x: number) => PAD + ((x - b.xMin) / (b.xMax - b.xMin)) * (W - 2 * PAD);
  const sy = (y: number) => H - PAD - ((y - b.yMin) / (b.yMax - b.yMin)) * (H - 2 * PAD);
  const y0 = Math.min(H - PAD, Math.max(PAD, sy(0)));
  return (
    <section className={`${CARD} border-l-4 border-emerald-500`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">{t("grapher")}</p>
      <h2 className="font-bold">{b.title}</h2>
      {b.md && <RichText md={b.md} className="mt-1" />}
      <label className="mt-3 block text-sm">
        <span className="font-mono">f(x) =</span>
        <input value={fx} onChange={(ev) => setFx(ev.target.value)} spellCheck={false} maxLength={300}
          className="ml-2 w-56 max-w-full rounded-lg border border-line bg-surface px-2 py-1 font-mono text-sm text-ink" />
      </label>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${t("grapher")} : f(x) = ${fx}`} className="mt-3 w-full max-w-lg">
        <Axes p={plot} />
        {b.showAsymptotes !== false && marks.asymptotes.map((x, i) => <line key={`a${i}`} x1={sx(x)} x2={sx(x)} y1={PAD} y2={H - PAD} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />)}
        {e && <path d={curvePath(e, {}, plot)} fill="none" stroke={COLORS[0]} strokeWidth="2" />}
        {b.showZeros !== false && marks.zeros.map((x, i) => <circle key={`z${i}`} cx={sx(x)} cy={y0} r="3.5" fill="#b45309" />)}
      </svg>
      {!e && <p className="mt-1 text-sm text-rose-600 dark:text-rose-400">{t("grapherInvalid")}</p>}
      {e && (b.showZeros !== false || b.showAsymptotes !== false) && (
        <p className="mt-1 text-xs text-muted">
          {b.showZeros !== false && <>{t("grapherZeros", { n: marks.zeros.length })}{marks.zeros.length > 0 ? ` : ${marks.zeros.map((x) => fmt(x, 2, locale)).join(", ")}` : ""}. </>}
          {b.showAsymptotes !== false && <>{t("grapherAsymptotes", { n: marks.asymptotes.length })}{marks.asymptotes.length > 0 ? ` : x = ${marks.asymptotes.map((x) => fmt(x, 2, locale)).join(", ")}` : ""}.</>}
        </p>
      )}
      <button type="button" onClick={() => setFx(b.fx)} className="mt-2 text-sm underline">{t("labReset")}</button>
    </section>
  );
}

type Point = { x: number; y: number; label: string; md: string };
export type HotspotsBlock = { title: string; svg: string; alt: string; points: Point[] };

export function Hotspots({ b }: { b: HotspotsBlock }) {
  const t = useTranslations("learn");
  const [open, setOpen] = useState<number | null>(null);
  const [quiz, setQuiz] = useState<{ order: number[]; i: number; score: number; last: boolean | null } | null>(null);
  const target = quiz && quiz.i < quiz.order.length ? quiz.order[quiz.i] : null;

  const startQuiz = () => {
    const order = b.points.map((_, i) => i).sort(() => Math.random() - 0.5);
    setOpen(null);
    setQuiz({ order, i: 0, score: 0, last: null });
  };
  const pick = (i: number) => {
    if (!quiz || target === null) { setOpen(open === i ? null : i); return; }
    const ok = i === target;
    setQuiz({ ...quiz, i: quiz.i + 1, score: quiz.score + (ok ? 1 : 0), last: ok });
  };

  return (
    <section className={`${CARD} border-l-4 border-sky-500`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-sky-600 dark:text-sky-400">{t("hotspots")}</p>
      <h2 className="font-bold">{b.title}</h2>
      <div className="relative mx-auto mt-3 w-full max-w-lg">
        {/* SVG rédigé en amont (contenu auteur validé : commence par <svg, sans script/foreignObject/onclick/lien externe).
            Inliné dans le DOM — et non en <img src="data:…"> — pour qu'un <image href="/dc-assets/…"> interne se charge (un data-URI bloque les images externes). */}
        <div role="img" aria-label={b.alt} className="[&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: b.svg }} />
        {b.points.map((p, i) => (
          <button key={i} type="button" onClick={() => pick(i)} aria-label={quiz && target !== null ? t("hotspotN", { n: i + 1 }) : p.label}
            className={`absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold text-white shadow ring-2 ring-white ${open === i ? "bg-amber-600" : "bg-sky-700"}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}>{i + 1}</button>
        ))}
      </div>
      {quiz ? (
        <div className="mt-3 rounded-xl bg-sky-500/10 p-3 text-sm" aria-live="polite">
          {quiz.last !== null && <p className={quiz.last ? "text-brand" : "text-rose-600 dark:text-rose-400"}>{quiz.last ? t("hotspotRight") : t("hotspotWrong", { label: b.points[quiz.order[quiz.i - 1]].label, n: quiz.order[quiz.i - 1] + 1 })}</p>}
          {target !== null
            ? <p className="mt-1 font-semibold">{t("hotspotFind", { label: b.points[target].label })}</p>
            : <p className="mt-1 font-semibold">{t("hotspotScore", { n: quiz.score, total: b.points.length })} <button type="button" onClick={() => setQuiz(null)} className="ml-2 underline">{t("hotspotExplore")}</button></p>}
        </div>
      ) : (
        <>
          {open !== null && <div className="mt-3 rounded-xl bg-sky-500/10 p-3"><p className="font-semibold">{open + 1}. {b.points[open].label}</p><RichText md={b.points[open].md} className="mt-1 text-sm" /></div>}
          <p className="mt-2 text-sm text-muted">{t("hotspotHelp")} <button type="button" onClick={startQuiz} className="underline">{t("hotspotTest")}</button></p>
        </>
      )}
    </section>
  );
}
