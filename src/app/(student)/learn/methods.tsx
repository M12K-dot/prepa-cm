"use client";

// Méthodes actives : Feynman (« explique avec tes mots ») et situation-problème / sujet type examen.
import { useState } from "react";
import { useTranslations } from "next-intl";
import { RichText } from "@/components/rich-text";

const CARD = "rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line";
const GHOST = "rounded-lg border border-brand px-3 py-1.5 text-sm font-medium text-brand hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-ring";
const MIN_CHARS = 40;

export type TeachbackBlock = { prompt: string; model: string; checklist: string[] };

export function Teachback({ b }: { b: TeachbackBlock }) {
  const t = useTranslations("learn");
  const [text, setText] = useState("");
  const [shown, setShown] = useState(false);
  const [ticks, setTicks] = useState<boolean[]>(() => b.checklist.map(() => false));
  const score = ticks.filter(Boolean).length;
  return (
    <section className={`${CARD} border-l-4 border-fuchsia-500`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-fuchsia-700">{t("teachback")}</p>
      <label className="mt-1 block font-bold" htmlFor="teachback">{b.prompt}</label>
      <textarea id="teachback" value={text} onChange={(e) => setText(e.target.value)} rows={5} maxLength={3000} placeholder={t("teachbackPlaceholder")}
        className="mt-2 w-full rounded-lg border border-line bg-surface p-3 text-sm text-ink placeholder:text-muted" />
      {!shown ? (
        <button type="button" disabled={text.trim().length < MIN_CHARS} onClick={() => setShown(true)} className={`${GHOST} mt-2 disabled:opacity-40`}>{t("teachbackCompare")}</button>
      ) : (
        <div className="mt-3 space-y-3">
          <div className="rounded-xl bg-fuchsia-500/10 p-4 ring-1 ring-fuchsia-500/20"><p className="font-semibold">{t("teachbackModel")}</p><RichText md={b.model} className="mt-1 text-sm" /></div>
          <fieldset>
            <legend className="text-sm font-semibold">{t("teachbackCheck")}</legend>
            {b.checklist.map((c, i) => (
              <label key={i} className="mt-1 flex items-start gap-2 text-sm">
                <input type="checkbox" checked={ticks[i]} onChange={() => setTicks(ticks.map((v, j) => (j === i ? !v : v)))} className="mt-1 accent-fuchsia-700" />{c}
              </label>
            ))}
          </fieldset>
          <p className="text-sm font-semibold" aria-live="polite">{score === b.checklist.length ? t("teachbackAll") : t("teachbackScore", { n: score, total: b.checklist.length })}</p>
        </div>
      )}
    </section>
  );
}

type Pair = { left: string; right: string };
export type MatchBlock = { title: string; md?: string; pairs: Pair[] };

// Appariement : l'élève choisit un élément de gauche puis son correspondant à droite (colonne droite mélangée), puis vérifie.
export function Match({ b }: { b: MatchBlock }) {
  const t = useTranslations("learn");
  // Ordre de la colonne droite figé au montage : index de la paire d'origine, mélangé.
  const [rights] = useState(() => b.pairs.map((_, i) => i).sort(() => Math.random() - 0.5));
  const [sel, setSel] = useState<number | null>(null);
  const [links, setLinks] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const linkedRights = new Set(Object.values(links));
  const all = Object.keys(links).length === b.pairs.length;
  const score = Object.entries(links).filter(([l, r]) => Number(l) === r).length;

  const pickRight = (pairIdx: number) => {
    if (sel === null || checked) return;
    // Une cible ne sert qu'une fois : on retire son ancien lien avant de la réattribuer.
    const next: Record<number, number> = {};
    for (const [l, r] of Object.entries(links)) if (r !== pairIdx && Number(l) !== sel) next[Number(l)] = r;
    next[sel] = pairIdx;
    setLinks(next);
    setSel(null);
  };

  return (
    <section className={`${CARD} border-l-4 border-fuchsia-500`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-fuchsia-700">{t("match")}</p>
      <h2 className="font-bold">{b.title}</h2>
      {b.md && <RichText md={b.md} className="mt-1" />}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <ul className="space-y-2">
          {b.pairs.map((p, i) => {
            const right = i in links ? b.pairs[links[i]].right : null;
            const state = checked ? (links[i] === i ? "ok" : "ko") : sel === i ? "sel" : right ? "set" : "";
            return (
              <li key={i}>
                <button type="button" disabled={checked} aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)}
                  className={`w-full rounded-lg border p-2 text-left text-sm ${state === "sel" ? "border-brand bg-brand/10" : state === "ok" ? "border-brand/50 bg-brand/10 text-brand" : state === "ko" ? "border-rose-400 bg-rose-500/10 text-rose-700 dark:text-rose-300" : "border-line bg-surface hover:bg-surface-2"}`}>
                  {p.left}
                  {right && <span className="mt-1 block text-xs text-muted">↪ {right}</span>}
                </button>
              </li>
            );
          })}
        </ul>
        <ul className="space-y-2">
          {rights.map((pairIdx) => (
            <li key={pairIdx}>
              <button type="button" disabled={checked || sel === null} onClick={() => pickRight(pairIdx)}
                className={`w-full rounded-lg border p-2 text-left text-sm ${linkedRights.has(pairIdx) ? "border-line bg-surface-2 text-muted" : "border-line bg-surface hover:bg-surface-2"}`}>
                {b.pairs[pairIdx].right}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex items-center gap-3">
        {!checked ? (
          <button type="button" disabled={!all} onClick={() => setChecked(true)} className={`${GHOST} disabled:opacity-40`}>{t("matchCheck")}</button>
        ) : (
          <button type="button" onClick={() => { setChecked(false); setLinks({}); setSel(null); }} className={GHOST}>{t("matchRetry")}</button>
        )}
        {checked && <p className="text-sm font-semibold" aria-live="polite">{score === b.pairs.length ? t("matchAll") : t("matchScore", { n: score, total: b.pairs.length })}</p>}
      </div>
    </section>
  );
}

type Task = { prompt: string; points?: number; hint?: string; answer: string };
export type ProblemBlock = { style: "situation" | "exam"; title: string; source?: string; situation: string; svg?: string; alt?: string; tasks: Task[] };

function ProblemTask({ task, n }: { task: Task; n: number }) {
  const t = useTranslations("learn");
  const [hint, setHint] = useState(false);
  const [answer, setAnswer] = useState(false);
  const [self, setSelf] = useState<"" | "ok" | "partial" | "ko">("");
  return (
    <li className="rounded-xl border border-line p-4">
      <div className="flex justify-between gap-2"><p className="font-semibold">{t("problemTask", { n })}</p>{task.points && <span className="text-sm text-muted">{t("problemPoints", { n: task.points })}</span>}</div>
      <RichText md={task.prompt} className="mt-1" />
      <div className="mt-2 flex flex-wrap gap-2">
        {task.hint && !hint && <button type="button" onClick={() => setHint(true)} className={GHOST}>{t("problemHint")}</button>}
        {!answer && <button type="button" onClick={() => setAnswer(true)} className={GHOST}>{t("problemAnswer")}</button>}
      </div>
      {hint && <p className="mt-2 rounded-lg bg-sky-500/10 p-3 text-sm text-ink">{task.hint}</p>}
      {answer && (
        <div className="mt-2 rounded-lg bg-brand/10 p-3">
          <RichText md={task.answer} className="text-sm" />
          <p className="mt-2 text-sm font-semibold">{t("problemSelf")}</p>
          <div className="mt-1 flex flex-wrap gap-2 text-sm" role="radiogroup">
            {(["ok", "partial", "ko"] as const).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={self === v} onClick={() => setSelf(v)}
                className={`rounded-full px-3 py-1 ring-1 ${self === v ? "bg-brand text-on-brand ring-brand" : "ring-line"}`}>{t(`problemSelf_${v}`)}</button>
            ))}
          </div>
        </div>
      )}
    </li>
  );
}

export function Problem({ b }: { b: ProblemBlock }) {
  const t = useTranslations("learn");
  return (
    <section className={`${CARD} border-l-4 border-orange-500`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">{t(b.style === "exam" ? "problemExam" : "problemSituation")}{b.source ? ` · ${b.source}` : ""}</p>
      <h2 className="font-bold">{b.title}</h2>
      <RichText md={b.situation} className="mt-2" />
      {/* SVG rédigé en amont et validé (svgField, sans script/on…/foreignObject/href externe) : inliné pour qu'un <image href="/dc-assets/…"> interne se charge. */}
      {b.svg && <div role="img" aria-label={b.alt ?? ""} className="mt-3 [&>svg]:mx-auto [&>svg]:max-h-72 [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: b.svg }} />}
      <p className="mt-3 text-sm text-muted">{t("problemHelp")}</p>
      <ol className="mt-2 space-y-3">{b.tasks.map((task, i) => <ProblemTask key={i} task={task} n={i + 1} />)}</ol>
    </section>
  );
}
