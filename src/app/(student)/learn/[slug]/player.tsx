"use client";

// Lecteur de cours : reprise là où l'élève s'était arrêté, notes, surlignages, favori.
// La progression est sauvegardée en continu ; sans réseau, elle attend dans le navigateur et repart au retour de la connexion.
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { LessonView } from "@/server/learn";
import { ActivityBlock, QuizBlock } from "../activity";
import { saveProgressAction } from "../actions";
import { LessonBlock } from "../blocks";

type Patch = { lastBlock?: number; favorite?: boolean; notes?: string; highlights?: { block: number; text: string }[] };
const SAVE_DELAY_MS = 1500;
const MAX_HIGHLIGHTS = 50;

function usePersist(lessonId: string, enabled: boolean) {
  const key = `prepa-lesson:${lessonId}`;
  const pending = useRef<Patch>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flush = useCallback(async () => {
    let stored: Patch = {};
    try { stored = JSON.parse(localStorage.getItem(key) ?? "{}") as Patch; } catch { /* copie locale illisible : ignorée */ }
    const patch: Patch = { ...stored, ...pending.current };
    pending.current = {};
    if (!Object.keys(patch).length) return;
    const ok = navigator.onLine && (await saveProgressAction(lessonId, patch).catch(() => false));
    if (ok) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(patch)); // gardé pour le prochain essai
  }, [key, lessonId]);

  useEffect(() => {
    if (!enabled) return;
    void flush();
    const online = () => void flush();
    window.addEventListener("online", online);
    window.addEventListener("pagehide", online);
    return () => { window.removeEventListener("online", online); window.removeEventListener("pagehide", online); };
  }, [enabled, flush]);

  return useCallback((patch: Patch, now = false) => {
    if (!enabled) return;
    pending.current = { ...pending.current, ...patch };
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), now ? 0 : SAVE_DELAY_MS);
  }, [enabled, flush]);
}

export function LessonPlayer({ lesson, preview = false }: { lesson: LessonView; preview?: boolean }) {
  const t = useTranslations("learn");
  const save = usePersist(lesson.id, !preview);
  const [favorite, setFavorite] = useState(lesson.progress.favorite);
  const [notes, setNotes] = useState(lesson.progress.notes);
  const [highlights, setHighlights] = useState(lesson.progress.highlights);
  const [resume, setResume] = useState(!preview && lesson.progress.lastBlock > 0 && !lesson.progress.completed);
  const furthest = useRef(lesson.progress.lastBlock);

  // Bloc atteint : la reprise se fait au plus loin lu.
  useEffect(() => {
    if (preview) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const n = Number((e.target as HTMLElement).dataset.block);
        if (e.isIntersecting && n > furthest.current) { furthest.current = n; save({ lastBlock: n }); }
      }
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-block]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [preview, save]);

  const goResume = () => {
    document.querySelector(`[data-block="${lesson.progress.lastBlock}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setResume(false);
  };

  const highlight = () => {
    const sel = window.getSelection();
    const text = sel?.toString().trim().slice(0, 300);
    const node = sel?.anchorNode instanceof Element ? sel.anchorNode : sel?.anchorNode?.parentElement;
    const block = node?.closest<HTMLElement>("[data-block]")?.dataset.block;
    if (!text || block === undefined || highlights.length >= MAX_HIGHLIGHTS) return;
    const next = [...highlights, { block: Number(block), text }];
    setHighlights(next);
    save({ highlights: next }, true);
    sel?.removeAllRanges();
  };
  const unhighlight = (i: number) => {
    const next = highlights.filter((_, j) => j !== i);
    setHighlights(next);
    save({ highlights: next }, true);
  };
  const marked = new Set(highlights.map((h) => h.block));

  return (
    <>
      {resume && (
        <div className="sticky top-2 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-900 p-3 text-white shadow">
          <span>{t("resumeHere")}</span>
          <span className="flex gap-2">
            <button type="button" onClick={goResume} className="rounded-lg bg-white px-3 py-1.5 font-semibold text-emerald-900">{t("resume")}</button>
            <button type="button" onClick={() => setResume(false)} className="px-2 underline">{t("fromStart")}</button>
          </span>
        </div>
      )}

      {!preview && (
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <button type="button" aria-pressed={favorite} onClick={() => { setFavorite(!favorite); save({ favorite: !favorite }, true); }}
            className={`rounded-full px-3 py-1.5 ring-1 ${favorite ? "bg-amber-500/15 text-amber-700 ring-amber-500/40 dark:text-amber-200" : "bg-surface ring-line"}`}>
            {favorite ? `★ ${t("favorited")}` : `☆ ${t("favorite")}`}
          </button>
          <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={highlight} className="rounded-full bg-amber-500/15 px-3 py-1.5 text-amber-700 ring-1 ring-amber-500/40 dark:text-amber-200">{t("highlight")}</button>
          <a href="#notes" className="rounded-full bg-surface px-3 py-1.5 ring-1 ring-line">{t("myNotes")}</a>
          <a href="#quiz" className="rounded-full bg-surface px-3 py-1.5 ring-1 ring-line">{t("goQuiz")}</a>
        </div>
      )}

      <div className="mt-6 grid gap-5">
        {lesson.blocks.map((b, i) => (
          <div key={i} data-block={i} className={marked.has(i) ? "rounded-2xl ring-2 ring-yellow-300 ring-offset-2" : undefined}>
            {b.type === "activity" && "exercise" in b ? <ActivityBlock role={b.role as string} hint={b.hint as string} exercise={b.exercise as never} preview={preview} />
              : b.type === "quiz" && "exercises" in b ? <QuizBlock lessonId={lesson.id} exercises={b.exercises as never} preview={preview} />
              : <LessonBlock b={b} />}
          </div>
        ))}
      </div>

      {!preview && (
        <section id="notes" className="mt-8 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
          <h2 className="font-bold">{t("myNotes")}</h2>
          <label className="mt-2 block text-sm text-muted">{t("notesHelp")}
            <textarea value={notes} maxLength={5000} rows={5} onChange={(e) => { setNotes(e.target.value); save({ notes: e.target.value }); }}
              className="mt-1 w-full rounded-lg border border-line bg-surface p-3 text-base text-ink" />
          </label>
          {highlights.length > 0 && (
            <>
              <h3 className="mt-4 font-semibold">{t("highlights")}</h3>
              <ul className="mt-2 space-y-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start justify-between gap-2 rounded-lg bg-amber-500/10 p-2 text-sm">
                    <mark className="bg-transparent text-ink">« {h.text} »</mark>
                    <button type="button" onClick={() => unhighlight(i)} aria-label={t("removeHighlight")} className="shrink-0 px-1 text-muted">✕</button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
    </>
  );
}
