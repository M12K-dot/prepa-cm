"use client";

// Blocs de cours (hors activités) : explication avec reformulation à la demande, exemples pas à pas, flashcards…
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { RichText } from "@/components/rich-text";
import { Grapher, Hotspots, Lab, type GrapherBlock, type HotspotsBlock, type LabBlock } from "./lab";
import { Match, Problem, Teachback, type MatchBlock, type ProblemBlock, type TeachbackBlock } from "./methods";

type B = { type: string; [k: string]: unknown };
const s = (v: unknown) => (typeof v === "string" ? v : "");
const arr = <T,>(v: unknown) => (Array.isArray(v) ? (v as T[]) : []);

const CARD = "rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line";
const GHOST = "rounded-lg border border-brand px-3 py-1.5 text-sm font-medium text-brand hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-ring";

function Explain({ b }: { b: B }) {
  const t = useTranslations("learn");
  const [view, setView] = useState<"" | "simpler" | "more">("");
  return (
    <section className={CARD}>
      <h2 className="text-lg font-bold">{s(b.title)}</h2>
      <RichText md={s(b.md)} className="mt-2" />
      {Boolean(b.simpler || b.more) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {Boolean(b.simpler) && <button type="button" aria-expanded={view === "simpler"} onClick={() => setView(view === "simpler" ? "" : "simpler")} className={GHOST}>{t("simpler")}</button>}
          {Boolean(b.more) && <button type="button" aria-expanded={view === "more"} onClick={() => setView(view === "more" ? "" : "more")} className={GHOST}>{t("more")}</button>}
        </div>
      )}
      {view && <div className="mt-3 rounded-xl bg-sky-500/10 p-4 text-ink ring-1 ring-sky-500/20"><RichText md={s(b[view])} /></div>}
    </section>
  );
}

function Example({ b }: { b: B }) {
  const t = useTranslations("learn");
  const steps = arr<string>(b.steps);
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(!b.extra);
  if (!open) return <button type="button" onClick={() => setOpen(true)} className={GHOST}>{t("extraExample")}</button>;
  return (
    <section className={`${CARD} border-l-4 border-amber-400`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">{t("example")}</p>
      <h2 className="font-bold">{s(b.title)}</h2>
      <RichText md={s(b.statement)} className="mt-2" />
      <ol className="mt-3 list-decimal space-y-2 pl-6">{steps.slice(0, shown).map((st, i) => <li key={i}>{st}</li>)}</ol>
      {shown < steps.length ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setShown(shown + 1)} className={GHOST}>{t("nextStep", { n: shown + 1, total: steps.length })}</button>
          <button type="button" onClick={() => setShown(steps.length)} className="text-sm underline">{t("allSteps")}</button>
        </div>
      ) : (
        <p className="mt-3 rounded-lg bg-brand/10 p-3 font-semibold text-brand">{s(b.result)}</p>
      )}
    </section>
  );
}

function Flashcards({ b }: { b: B }) {
  const t = useTranslations("learn");
  const cards = arr<{ front: string; back: string }>(b.cards);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = cards[i];
  if (!card) return null;
  return (
    <section className={CARD}>
      <h2 className="font-bold">{t("flashcards")}</h2>
      <button type="button" onClick={() => setFlipped(!flipped)} aria-live="polite" className="mt-3 flex min-h-32 w-full items-center justify-center rounded-xl bg-emerald-900 p-5 text-center text-lg text-white">
        {flipped ? card.back : card.front}
      </button>
      <div className="mt-3 flex items-center justify-between text-sm">
        <button type="button" disabled={i === 0} onClick={() => { setI(i - 1); setFlipped(false); }} className="underline disabled:opacity-40">{t("previous")}</button>
        <span>{t("cardOf", { n: i + 1, total: cards.length })} · {t("tapToFlip")}</span>
        <button type="button" disabled={i === cards.length - 1} onClick={() => { setI(i + 1); setFlipped(false); }} className="underline disabled:opacity-40">{t("next")}</button>
      </div>
    </section>
  );
}

function Proof({ b }: { b: B }) {
  const t = useTranslations("learn");
  return (
    <details className={CARD}>
      <summary className="cursor-pointer font-semibold">{t("proof")} : {s(b.title)}</summary>
      <RichText md={s(b.md)} className="mt-3" />
    </details>
  );
}

export function LessonBlock({ b }: { b: B }) {
  const t = useTranslations("learn");
  const locale = useLocale();
  switch (b.type) {
    case "intro":
      return <section className="rounded-2xl bg-brand/10 p-5 text-ink ring-1 ring-brand/20"><RichText md={s(b.md)} /></section>;
    case "explain":
      return <Explain b={b} />;
    case "definition":
      return (
        <section className={`${CARD} border-l-4 border-sky-500`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">{t("definition")}</p>
          <h2 className="font-bold">{s(b.term)}</h2>
          <RichText md={s(b.md)} className="mt-1" />
        </section>
      );
    case "rule":
      return (
        <section className={`${CARD} border-l-4 border-violet-500`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-700">{t(`rule_${s(b.kind)}`)}</p>
          <h2 className="font-bold">{s(b.title)}</h2>
          <RichText md={s(b.md)} className="mt-1" />
        </section>
      );
    case "formula":
      return (
        <section className={CARD}>
          <p className="text-sm font-semibold text-muted">{s(b.label)}</p>
          <p className="mt-2 overflow-x-auto rounded-lg bg-surface-2 p-3 text-center font-mono text-lg">{s(b.expr)}</p>
          {Boolean(b.md) && <RichText md={s(b.md)} className="mt-2 text-sm" />}
        </section>
      );
    case "method":
      return (
        <section className={CARD}>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">{t("method")}</p>
          <h2 className="font-bold">{s(b.title)}</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-6">{arr<string>(b.steps).map((st, i) => <li key={i}>{st}</li>)}</ol>
        </section>
      );
    case "proof":
      return <Proof b={b} />;
    case "example":
      return <Example b={b} />;
    case "figure":
      return (
        <figure className={CARD}>
          {/* SVG rédigé en amont et validé (svgField, sans script/on…/foreignObject/href externe) : inliné pour qu'un <image href="/dc-assets/…"> interne se charge. */}
          <div role="img" aria-label={s(b.alt)} className="[&>svg]:mx-auto [&>svg]:max-h-80 [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: String(b.svg) }} />
          {Boolean(b.caption) && <figcaption className="mt-2 text-center text-sm text-muted">{s(b.caption)}</figcaption>}
        </figure>
      );
    case "lab":
      return <Lab b={b as unknown as LabBlock} locale={locale} />;
    case "grapher":
      return <Grapher b={b as unknown as GrapherBlock} locale={locale} />;
    case "match":
      return <Match b={b as unknown as MatchBlock} />;
    case "hotspots":
      return <Hotspots b={b as unknown as HotspotsBlock} />;
    case "teachback":
      return <Teachback b={b as unknown as TeachbackBlock} />;
    case "problem":
      return <Problem b={b as unknown as ProblemBlock} />;
    case "timeline":
      return (
        <section className={CARD}>
          <h2 className="font-bold">{s(b.title)}</h2>
          <ol className="mt-3 border-l-2 border-brand/30 pl-4">
            {arr<{ when: string; label: string }>(b.events).map((e, i) => (
              <li key={i} className="mb-3"><span className="font-semibold text-brand">{e.when}</span> — {e.label}</li>
            ))}
          </ol>
        </section>
      );
    case "mistake":
      return (
        <section className={`${CARD} border-l-4 border-rose-400`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-rose-700">{t("mistake")}</p>
          <p className="mt-1"><span className="font-semibold text-rose-700">✗</span> {s(b.wrong)}</p>
          <p className="mt-2 text-sm text-muted">{s(b.why)}</p>
          <p className="mt-2"><span className="font-semibold text-emerald-700">✓</span> {s(b.right)}</p>
        </section>
      );
    case "summary":
      return (
        <section className={`${CARD} border-l-4 border-amber-400`}>
          <h2 className="font-bold">{t("summary")}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-6">{arr<string>(b.points).map((p, i) => <li key={i}>{p}</li>)}</ul>
        </section>
      );
    case "flashcards":
      return <Flashcards b={b} />;
    default:
      return null;
  }
}
