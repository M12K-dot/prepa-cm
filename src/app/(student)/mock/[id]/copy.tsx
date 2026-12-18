"use client";

import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useExamMic } from "./mic";
import { CorrectionView } from "@/components/correction-view";
import { ExerciseField } from "@/components/exercise-field";
import type { PublicExercise } from "@/server/exercise-view";
import type { MockHeading, MockOutcome } from "@/server/mock";
import type { IntegrityKind } from "@/server/integrity";
import { finishMockAction, pauseMockAction, reportIntegrityAction, saveDraftAction, selfAssessAction } from "../../actions";

const BUTTON = "rounded-lg bg-brand px-5 py-3 font-semibold text-on-brand transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";
const SAVE_DELAY_MS = 1500;
const WARN_MS = 4000;

interface Props {
  attemptId: string;
  examCode: string;
  deadline: string; // ISO
  serverNow: string; // ISO : corrige l'heure du téléphone si elle est fausse
  exercises: PublicExercise[];
  headings: Record<string, MockHeading>;
  initial: { answers: Record<string, string>; flags: string[]; savedAt?: string };
  paused: boolean;
  pauseLeftSec: number;
}

type SaveState = "idle" | "saving" | "saved" | "local";

// Heure du serveur, recalée sur l'horloge du téléphone, rafraîchie chaque seconde.
function useServerClock(serverNow: string) {
  const [offset] = useState(() => new Date(serverNow).getTime() - Date.now());
  const [now, setNow] = useState(() => Date.now() + offset);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now() + offset), 1000);
    return () => clearInterval(id);
  }, [offset]);
  return now;
}

const clock = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(sec).padStart(2, "0")}`;
};

// Copie d'épreuve : sujet complet, réponses sur la copie, chrono, « à revoir », navigation,
// sauvegarde automatique (serveur + appareil) et envoi automatique quand le temps est écoulé.
export function MockCopy({ attemptId, examCode, deadline, serverNow, exercises, headings, initial, paused: pausedAtLoad, pauseLeftSec }: Props) {
  const m = useTranslations("mock");
  const c = useTranslations("common");
  const storageKey = `mock-draft:${attemptId}`;
  const [answers, setAnswers] = useState(initial.answers);
  const [flags, setFlags] = useState(() => new Set(initial.flags));
  const [save, setSave] = useState<SaveState>("idle");
  const [outcome, setOutcome] = useState<MockOutcome | null>(null);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();
  const now = useServerClock(serverNow);
  // Pendant la pause le chrono est figé (frozen = temps restant) et le sujet est masqué.
  const [clockState, setClockState] = useState(() => {
    const end = new Date(deadline).getTime(), at = new Date(serverNow).getTime();
    return { deadline: end, paused: pausedAtLoad, frozen: end - at, pauseEnd: at + pauseLeftSec * 1000, pauseLeft: pauseLeftSec };
  });
  const [toggling, setToggling] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const paused = clockState.paused;
  const left = Math.max(0, paused ? clockState.frozen : clockState.deadline - now);
  const mic = useExamMic(attemptId, !outcome && !paused);
  const pauseLeftMs = Math.max(0, clockState.pauseEnd - now);

  const togglePause = useCallback(async (pause: boolean) => {
    setToggling(true);
    const res = await pauseMockAction(attemptId, pause).catch(() => null);
    setToggling(false);
    if (!res) return setError(true);
    const at = nowRef.current;
    const end = new Date(res.deadline).getTime();
    setError(false);
    setClockState({ deadline: end, paused: res.paused, frozen: end - at, pauseEnd: at + res.pauseLeftSec * 1000, pauseLeft: res.pauseLeftSec });
  }, [attemptId]);
  const nowRef = useRef(now);
  useEffect(() => {
    nowRef.current = now;
  }, [now]);

  // Crédit de pause épuisé : l'épreuve reprend toute seule.
  useEffect(() => {
    if (paused && pauseLeftMs === 0 && !toggling) void togglePause(false);
  }, [paused, pauseLeftMs, toggling, togglePause]);

  // Pas de sortie sans pause ni copie rendue : rechargement et fermeture demandent confirmation,
  // les liens de l'appli sont bloqués et proposent pause ou rendu. Au retour, la même copie reprend.
  useEffect(() => {
    if (paused || outcome) return;
    const onUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || a.getAttribute("href")?.startsWith("#")) return;
      e.preventDefault();
      e.stopPropagation();
      setLeaving(true);
    };
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [paused, outcome]);
  // Copie de travail personnel : pas de collage (texte venu d'une IA ou d'ailleurs), pas de copie du sujet.
  // Sorties de l'onglet et « Impr. écran » sont notées pour l'admin (une capture ne peut pas être empêchée).
  const [warned, setWarned] = useState(false);
  useEffect(() => {
    if (paused || outcome) return;
    let away = false;
    let hide: ReturnType<typeof setTimeout> | undefined;
    const report = (kind: IntegrityKind) => void reportIntegrityAction(attemptId, kind).catch(() => undefined);
    const block = (kind: IntegrityKind) => (e: Event) => {
      e.preventDefault();
      report(kind);
      setWarned(true);
      clearTimeout(hide);
      hide = setTimeout(() => setWarned(false), WARN_MS);
    };
    const onPaste = block("paste"), onCopy = block("copy");
    const onLeave = () => {
      if (away) return;
      away = true;
      report("away");
    };
    const onBack = () => { if (document.visibilityState === "visible") away = false; };
    const onKey = (e: KeyboardEvent) => { if (e.key === "PrintScreen") report("printScreen"); };
    const onVisibility = () => (document.visibilityState === "hidden" ? onLeave() : onBack());
    const listeners: [EventTarget, string, EventListener][] = [
      [document, "paste", onPaste], [document, "drop", onPaste], [document, "copy", onCopy], [document, "cut", onCopy],
      [document, "contextmenu", (e) => e.preventDefault()], [document, "visibilitychange", onVisibility],
      [window, "blur", onLeave], [window, "focus", onBack], [window, "keyup", onKey as EventListener],
    ];
    for (const [t, type, fn] of listeners) t.addEventListener(type, fn, true);
    return () => {
      clearTimeout(hide);
      for (const [t, type, fn] of listeners) t.removeEventListener(type, fn, true);
    };
  }, [paused, outcome, attemptId]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sent = useRef(false);
  const latest = useRef({ answers, flags });
  useEffect(() => {
    latest.current = { answers, flags };
  }, [answers, flags]);

  // Copie plus récente gardée sur l'appareil (coupure réseau) : elle l'emporte sur celle du serveur.
  useEffect(() => {
    try {
      const local = JSON.parse(localStorage.getItem(storageKey) ?? "null") as (Props["initial"] & { savedAt: string }) | null;
      if (local && (!initial.savedAt || local.savedAt > initial.savedAt)) {
        setAnswers(local.answers);
        setFlags(new Set(local.flags));
      }
    } catch {
      /* stockage indisponible : on garde la copie du serveur */
    }
  }, [storageKey, initial.savedAt]);

  const persist = useCallback(() => {
    const draft = { answers: latest.current.answers, flags: [...latest.current.flags] };
    try {
      localStorage.setItem(storageKey, JSON.stringify({ ...draft, savedAt: new Date().toISOString() }));
    } catch {
      /* stockage plein ou interdit */
    }
    setSave("saving");
    saveDraftAction(attemptId, draft).then(
      (ok) => setSave(ok ? "saved" : "local"),
      () => setSave("local"),
    );
  }, [attemptId, storageKey]);

  const schedule = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(persist, SAVE_DELAY_MS);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const setAnswer = (id: string, v: string) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    schedule();
  };
  const toggleFlag = (id: string) => {
    setFlags((f) => {
      const next = new Set(f);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    schedule();
  };

  const submit = useCallback(() => {
    if (sent.current) return;
    sent.current = true;
    if (timer.current) clearTimeout(timer.current);
    setError(false);
    startTransition(async () => {
      const res = await finishMockAction(attemptId, latest.current.answers);
      if (res.outcome) {
        setOutcome(res.outcome);
        try { localStorage.removeItem(storageKey); } catch { /* rien à nettoyer */ }
        window.scrollTo({ top: 0 });
      } else {
        sent.current = false;
        setError(true);
      }
    });
  }, [attemptId, storageKey]);

  // Temps écoulé : la copie part toute seule.
  useEffect(() => {
    if (left === 0 && !outcome) submit();
  }, [left, outcome, submit]);

  if (outcome) return <Results outcome={outcome} examCode={examCode} />;

  const answered = (id: string) => Boolean(answers[id]?.trim());
  const missing = exercises.filter((e) => !answered(e.id)).length;
  const onSubmit = () => {
    if (missing > 0 && !window.confirm(m("confirmMissing", { n: missing }))) return;
    submit();
  };
  const urgent = left < 5 * 60_000;
  // Format officiel : partie A (ressources) puis partie B (rédaction ou situation-problème), annoncées si l'épreuve a les deux.
  const firstB = exercises.findIndex((e) => e.kind === "ESSAY");
  const structured = Object.keys(headings).length > 0;
  const part = (i: number) =>
    structured ? (headings[exercises[i].id]?.part ?? null) : firstB > 0 && i === 0 ? m("partA") : firstB > 0 && i === firstB ? m("partB") : null;

  return (
    <div className="mt-4">
      <p className="mb-2 text-xs text-muted">{m("integrityNote")}</p>
      <p role="status" className={`mb-2 rounded-lg px-3 py-2 text-xs ${mic === "denied" ? "bg-red-500/10 font-semibold text-red-700 dark:text-red-300" : "bg-sky-500/10 text-sky-800 dark:text-sky-200"}`}>
        {mic === "on" && <span className="mr-1 font-semibold text-red-600">● {m("micOn")} ·</span>}
        {mic === "denied" ? m("micDenied") : m("micNotice")}
      </p>
      <div className="sticky top-0 z-10 -mx-4 border-b border-line bg-bg/95 px-4 py-2 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p role="timer" aria-live="off" className={`font-display text-2xl font-bold tabular-nums ${urgent ? "text-red-600" : "text-ink"}`}>{clock(left)}</p>
          <p className="text-xs text-muted" aria-live="polite">{save === "idle" ? "" : m(`save_${save}`)}</p>
          <div className="flex gap-2">
            {!paused && (
              <button type="button" onClick={() => void togglePause(true)} disabled={toggling || pending || clockState.pauseLeft <= 0} className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-2 disabled:opacity-50">
                {m("pause")}
              </button>
            )}
            <button type="button" onClick={onSubmit} disabled={pending || paused} className={`${BUTTON} px-3 py-2 text-sm`}>{pending ? m("sending") : m("submitNow")}</button>
          </div>
        </div>
        {warned && <p role="alert" className="mt-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-700 dark:text-red-300">{m("noPaste")}</p>}
        {leaving && !paused && (
          <div role="alertdialog" aria-labelledby="leave-title" className="mt-2 rounded-lg border border-amber-400 bg-amber-500/10 p-3">
            <p id="leave-title" className="font-semibold text-amber-800 dark:text-amber-200">{m("leaveTitle")}</p>
            <p className="text-sm text-amber-800 dark:text-amber-200">{m("leaveHelp")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" onClick={() => { setLeaving(false); void togglePause(true); }} disabled={toggling || clockState.pauseLeft <= 0} className="rounded-lg border border-line bg-surface px-3 py-2 text-sm font-semibold disabled:opacity-50">{m("pause")}</button>
              <button type="button" onClick={() => { setLeaving(false); onSubmit(); }} className={`${BUTTON} px-3 py-2 text-sm`}>{m("submitNow")}</button>
              <button type="button" onClick={() => setLeaving(false)} className="px-3 py-2 text-sm underline">{m("stay")}</button>
            </div>
          </div>
        )}
        {paused ? (
          <div className="mt-3 rounded-xl bg-slate-900 p-6 text-center text-white dark:bg-black/40 dark:ring-1 dark:ring-line">
            <p className="font-display text-xl font-bold">{m("pausedTitle")}</p>
            <p className="mt-1 text-sm text-slate-300">{m("pauseLeft", { time: clock(pauseLeftMs) })}</p>
            <button type="button" onClick={() => void togglePause(false)} disabled={toggling} className={`${BUTTON} mt-4`}>{m("resume")}</button>
          </div>
        ) : (
        <nav aria-label={m("nav")} className="mt-2 flex flex-wrap gap-1.5">
          {exercises.map((e, i) => (
            <a
              key={e.id}
              href={`#q-${e.id}`}
              aria-label={m("goTo", { n: i + 1 })}
              className={`grid h-8 min-w-8 place-items-center rounded-md border px-1 text-sm font-semibold ${answered(e.id) ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-muted"} ${flags.has(e.id) ? "ring-2 ring-amber-500 ring-offset-1 ring-offset-bg" : ""}`}
            >
              {i + 1}
            </a>
          ))}
        </nav>
        )}
      </div>

      {!paused && (<>
      <ol className="mt-4 grid gap-5">
        {exercises.map((ex, i) => (
          <li key={ex.id} id={`q-${ex.id}`} className={`scroll-mt-32 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line ${flags.has(ex.id) ? "ring-2 ring-amber-400" : ""}`}>
            {part(i) && <h2 className="mb-3 border-b border-line pb-2 font-display text-lg font-bold text-brand">{part(i)}</h2>}
            {headings[ex.id]?.block && (
              <div className="mb-3 rounded-lg bg-surface-2 p-3">
                <h3 className="font-semibold">{headings[ex.id]!.block!.title}</h3>
                {headings[ex.id]!.block!.stem && <p className="mt-1 whitespace-pre-line text-ink">{headings[ex.id]!.block!.stem}</p>}
                {headings[ex.id]!.block!.figure && (
                  // eslint-disable-next-line @next/next/no-img-element -- figure SVG en data URI, pas d'optimisation d'image utile
                  <img src={headings[ex.id]!.block!.figure!.src} alt={headings[ex.id]!.block!.figure!.alt} className="mx-auto mt-2 h-auto max-h-72 w-full max-w-md rounded-lg border border-line bg-surface" />
                )}
              </div>
            )}
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-muted">{m("question", { n: i + 1 })} · {m("points", { n: ex.points })}</p>
              <button type="button" onClick={() => toggleFlag(ex.id)} aria-pressed={flags.has(ex.id)} className={`rounded-full border px-3 py-1 text-xs font-semibold ${flags.has(ex.id) ? "border-amber-500 bg-amber-500/10 text-amber-800 dark:text-amber-200" : "border-line text-muted"}`}>
                {flags.has(ex.id) ? m("flagged") : m("flag")}
              </button>
            </div>
            <p className="mt-2 whitespace-pre-line font-medium">{ex.prompt}</p>
            <ExerciseField exercise={ex} placeholder={c("numberPlaceholder")} value={answers[ex.id] ?? ""} onChange={(v) => setAnswer(ex.id, v)} disabled={pending} />
          </li>
        ))}
      </ol>

      {error && <p role="alert" className="mt-4 text-red-600">{c("error")}</p>}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={onSubmit} disabled={pending} className={BUTTON}>{pending ? m("sending") : m("submit")}</button>
        {missing > 0 && <span className="text-sm text-muted">{m("missing", { n: missing })}</span>}
      </div>
      </>)}
    </div>
  );
}

function Results({ outcome, examCode }: { outcome: MockOutcome; examCode: string }) {
  const m = useTranslations("mock");
  // Chaque auto-évaluation met à jour la note, les points et le nombre de rédactions restantes.
  const [total, setTotal] = useState({ score: outcome.score, points: outcome.points, pending: outcome.pendingEssays });
  const onAssessed = (res: { score: number; points: number }) => setTotal((t) => ({ ...res, pending: t.pending - 1 }));
  return (
    <section className="mt-6">
      <p className="font-display text-3xl font-bold">{m("score", { score: total.score })}</p>
      <p className="text-muted">{m("pointsTotal", { points: total.points, max: outcome.maxPoints })}</p>
      {outcome.late && <p className="mt-1 text-amber-600 dark:text-amber-400">{m("late")}</p>}
      {total.pending > 0 && <p className="mt-2 rounded-lg bg-amber-500/10 p-3 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">{m("essayPending", { n: total.pending })}</p>}
      {outcome.weakTopics.length > 0 && (
        <div className="mt-4 rounded-xl border border-brand/20 bg-brand/10 p-4">
          <p className="font-semibold text-brand">{m("weakTitle")}</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {outcome.weakTopics.map((w) => <li key={w.id} className="rounded-full bg-surface px-3 py-1 text-sm text-brand shadow-sm ring-1 ring-brand/20">{w.name}</li>)}
          </ul>
          <p className="mt-2 text-sm text-brand">{outcome.addedToPlan > 0 ? m("addedToPlan", { n: outcome.addedToPlan }) : m("noPlan")}</p>
          <Link href="/plan" className="mt-2 inline-block text-sm font-semibold underline">{m("openPlan")}</Link>
        </div>
      )}
      {outcome.corrections.map((cr) => (
        <div key={cr.exerciseId}>
          <CorrectionView correction={cr} prompt={cr.prompt} />
          {cr.rubric && <SelfAssess attemptId={outcome.attemptId} exerciseId={cr.exerciseId} rubric={cr.rubric} max={cr.maxPoints ?? 0} onScore={onAssessed} />}
        </div>
      ))}
      <Link href={`/ranking/${examCode}`} className={`${BUTTON} mt-6 inline-block`}>{m("ranking")}</Link>
    </section>
  );
}

type Rubric = NonNullable<MockOutcome["corrections"][number]["rubric"]>;

function SelfAssess({ attemptId, exerciseId, rubric, max, onScore }: { attemptId: string; exerciseId: string; rubric: Rubric; max: number; onScore: (res: { score: number; points: number }) => void }) {
  const m = useTranslations("mock");
  const c = useTranslations("common");
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [done, setDone] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [pending, startTransition] = useTransition();
  const total = Math.min(max, rubric.filter((r) => checked.has(r.id)).reduce((s, r) => s + r.points, 0));
  const toggle = (id: string) => setChecked((s) => {
    const n = new Set(s);
    if (n.has(id)) n.delete(id);
    else n.add(id);
    return n;
  });

  if (done !== null) return <p role="status" className="mt-2 text-sm font-semibold text-brand">{m("selfDone", { points: done, max })}</p>;
  return (
    <fieldset className="mt-2 rounded-lg border border-line bg-surface p-4" disabled={pending}>
      <legend className="px-1 text-sm font-semibold">{m("selfTitle")}</legend>
      <p className="text-sm text-muted">{m("selfHelp")}</p>
      <div className="mt-2 grid gap-2">
        {rubric.map((r) => (
          <label key={r.id} className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1 accent-emerald-700" checked={checked.has(r.id)} onChange={() => toggle(r.id)} />
            <span>{r.label} <span className="text-muted">({c("pts", { n: r.points })})</span></span>
          </label>
        ))}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{c("error")}</p>}
      <button
        type="button"
        className={`${BUTTON} mt-3 px-4 py-2 text-sm`}
        onClick={() => startTransition(async () => {
          const res = await selfAssessAction(attemptId, exerciseId, [...checked]);
          if (res.score === undefined || res.points === undefined) setError(true);
          else {
            setDone(total);
            onScore({ score: res.score, points: res.points });
          }
        })}
      >
        {m("selfSubmit", { points: total, max })}
      </button>
    </fieldset>
  );
}
