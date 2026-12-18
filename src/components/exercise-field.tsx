"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import type { PublicExercise } from "@/server/exercise-view";

interface Props {
  exercise: PublicExercise;
  name?: string; // formulaire classique : la réponse part dans ce champ
  placeholder: string;
  disabled?: boolean;
  value?: string; // mode contrôlé (copie interactive)
  onChange?: (value: string) => void;
}

const BOX = "flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-surface p-3 has-[:checked]:border-brand has-[:checked]:bg-brand/10";
const FIELD = "w-full rounded-lg border border-line bg-surface p-3 text-ink";

const SYMBOLS = ["√", "π", "²", "³", "×", "÷", "±", "≤", "≥", "≠", "≈", "∞", "°", "∈", "ℝ", "∅", "{", "}", "[", "]", ";", "⇔", "⇒", "α", "Δ"];
type TextEl = HTMLInputElement | HTMLTextAreaElement;

// Barre de symboles : insère au curseur du dernier champ texte touché (trous, rédaction).
function SymbolBar({ target, disabled }: { target: React.RefObject<{ el: TextEl; set: (v: string) => void } | null>; disabled?: boolean }) {
  const t = useTranslations("common");
  const insert = (sym: string) => {
    const cur = target.current;
    if (!cur) return;
    const { el, set } = cur;
    const start = el.selectionStart ?? el.value.length, end = el.selectionEnd ?? start;
    const next = (el.value.slice(0, start) + sym + el.value.slice(end)).slice(0, el.maxLength > 0 ? el.maxLength : undefined);
    set(next);
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start + sym.length, start + sym.length); });
  };
  if (disabled) return null;
  return (
    <div role="toolbar" aria-label={t("symbols")} className="mt-2 flex flex-wrap gap-1">
      {SYMBOLS.map((s) => (
        <button key={s} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(s)}
          className="min-w-8 rounded border border-line bg-surface px-2 py-1 font-mono text-sm hover:bg-surface-2">{s}</button>
      ))}
    </div>
  );
}

function safeJson<T>(raw: string, fallback: T): T {
  try {
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

// Champ de réponse pour tous les types de questions. La réponse est toujours une chaîne
// (identifiants séparés par des virgules, ou JSON pour les trous et les paires), comme côté correction.
export function ExerciseField({ exercise: ex, name, placeholder, disabled, value, onChange }: Props) {
  const t = useTranslations("common");
  const [inner, setInner] = useState("");
  const focused = useRef<{ el: TextEl; set: (v: string) => void } | null>(null);
  const current = value ?? inner;
  const set = (v: string) => {
    setInner(v);
    onChange?.(v);
  };
  // Les champs natifs ne portent le nom que pour QCM / numérique (validation « required ») ; sinon champ caché.
  const native = ex.kind === "MCQ" || ex.kind === "NUMERIC";
  const radioName = name ?? `q-${ex.id}`;

  return (
    <div className="mt-3">
      {ex.figure && (
        // eslint-disable-next-line @next/next/no-img-element -- figure SVG en data URI, pas d'optimisation d'image utile
        <img src={ex.figure.src} alt={ex.figure.alt} className="mx-auto mb-3 h-auto max-h-72 w-full max-w-md rounded-lg border border-line bg-surface" />
      )}
      {name && !native && <input type="hidden" name={name} value={current} />}
      {control()}
    </div>
  );

  function control() {
    switch (ex.kind) {
      case "MCQ":
        return (
          <fieldset className="grid gap-2" disabled={disabled}>
            <legend className="sr-only">{ex.prompt}</legend>
            {ex.choices.map((c) => (
              <label key={c.id} className={BOX}>
                <input type="radio" name={radioName} value={c.id} required={Boolean(name)} checked={value === undefined ? undefined : current === c.id} onChange={() => set(c.id)} className="accent-emerald-700" />
                <span>{c.label}</span>
              </label>
            ))}
          </fieldset>
        );
      case "NUMERIC":
        return (
          <input
            name={name}
            required={Boolean(name)}
            disabled={disabled}
            value={value === undefined ? undefined : current}
            onChange={(e) => set(e.target.value)}
            inputMode="decimal"
            autoComplete="off"
            maxLength={50}
            placeholder={placeholder}
            aria-label={ex.prompt}
            className={FIELD}
          />
        );
      case "TRUE_FALSE":
        return (
          <fieldset className="grid grid-cols-2 gap-2" disabled={disabled}>
            <legend className="sr-only">{ex.prompt}</legend>
            {(["true", "false"] as const).map((v) => (
              <label key={v} className={BOX}>
                <input type="radio" name={`tf-${radioName}`} checked={current === v} onChange={() => set(v)} className="accent-emerald-700" />
                <span>{t(v === "true" ? "true" : "false")}</span>
              </label>
            ))}
          </fieldset>
        );
      case "MULTI": {
        const picked = new Set(current.split(",").filter(Boolean));
        const toggle = (id: string) => {
          const next = new Set(picked);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          set(ex.choices.map((c) => c.id).filter((x) => next.has(x)).join(","));
        };
        return (
          <fieldset className="grid gap-2" disabled={disabled}>
            <legend className="mb-1 text-sm text-muted">{t("multiHint")}</legend>
            {ex.choices.map((c) => (
              <label key={c.id} className={BOX}>
                <input type="checkbox" checked={picked.has(c.id)} onChange={() => toggle(c.id)} className="accent-emerald-700" />
                <span>{c.label}</span>
              </label>
            ))}
          </fieldset>
        );
      }
      case "CLOZE": {
        const vals = safeJson<string[]>(current, []);
        const setBlank = (i: number, v: string) => {
          const next = Array.from({ length: ex.blanks }, (_, j) => (j === i ? v : vals[j] ?? ""));
          set(next.some((x) => x.trim()) ? JSON.stringify(next) : "");
        };
        return (
          <>
            <div className="grid gap-2 sm:grid-cols-2">
              {Array.from({ length: ex.blanks }, (_, i) => (
                <label key={i} className="flex items-center gap-2">
                  <span className="w-8 shrink-0 font-semibold text-muted">[{i + 1}]</span>
                  <input value={vals[i] ?? ""} onChange={(e) => setBlank(i, e.target.value)} onFocus={(e) => { focused.current = { el: e.currentTarget, set: (v) => setBlank(i, v) }; }}
                    disabled={disabled} maxLength={80} autoComplete="off" aria-label={t("blank", { n: i + 1 })} className={FIELD} />
                </label>
              ))}
            </div>
            <SymbolBar target={focused} disabled={disabled} />
          </>
        );
      }
      case "MATCH": {
        const map = safeJson<Record<string, string>>(current, {});
        const setPair = (left: string, right: string) => {
          const next = { ...map, [left]: right };
          if (!right) delete next[left];
          set(Object.keys(next).length ? JSON.stringify(next) : "");
        };
        return (
          <div className="grid gap-2">
            {ex.items.map((l) => (
              <label key={l.id} className="grid items-center gap-2 rounded-lg border border-line bg-surface p-3 sm:grid-cols-2">
                <span>{l.label}</span>
                <select value={map[l.id] ?? ""} onChange={(e) => setPair(l.id, e.target.value)} disabled={disabled} className={FIELD}>
                  <option value="">{t("pick")}</option>
                  {ex.targets.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
                </select>
              </label>
            ))}
          </div>
        );
      }
      case "ORDER": {
        const order = current ? current.split(",") : ex.items.map((i) => i.id);
        const byId = new Map(ex.items.map((i) => [i.id, i.label]));
        const move = (i: number, d: -1 | 1) => {
          const next = [...order];
          [next[i], next[i + d]] = [next[i + d], next[i]];
          set(next.join(","));
        };
        return (
          <>
            <p className="mb-1 text-sm text-muted">{current ? t("orderDone") : t("orderHint")}</p>
            <ol className="grid gap-2">
              {order.map((id, i) => (
                <li key={id} className="flex items-center gap-2 rounded-lg border border-line bg-surface p-2">
                  <span className="w-6 text-center font-semibold text-muted">{i + 1}</span>
                  <span className="flex-1">{byId.get(id)}</span>
                  <button type="button" onClick={() => move(i, -1)} disabled={disabled || i === 0} aria-label={t("moveUp")} className="rounded border border-line px-2 py-1 disabled:opacity-30">↑</button>
                  <button type="button" onClick={() => move(i, 1)} disabled={disabled || i === order.length - 1} aria-label={t("moveDown")} className="rounded border border-line px-2 py-1 disabled:opacity-30">↓</button>
                </li>
              ))}
            </ol>
            {!current && !disabled && (
              <button type="button" onClick={() => set(order.join(","))} className="mt-2 text-sm font-semibold text-brand underline">{t("orderKeep")}</button>
            )}
          </>
        );
      }
      case "ESSAY":
        return (
          <>
            {ex.rubric.length > 0 && (
              <details className="mb-2 text-sm text-muted">
                <summary className="cursor-pointer">{t("rubric")}</summary>
                <ul className="mt-1 list-disc pl-5">
                  {ex.rubric.map((r) => <li key={r.id}>{r.label} ({t("pts", { n: r.points })})</li>)}
                </ul>
              </details>
            )}
            <textarea value={current} onChange={(e) => set(e.target.value)} onFocus={(e) => { focused.current = { el: e.currentTarget, set }; }} disabled={disabled} rows={10} maxLength={6000} aria-label={ex.prompt} className={`${FIELD} font-[inherit]`} />
            <SymbolBar target={focused} disabled={disabled} />
            <p className="text-right text-xs text-muted">{t("chars", { n: current.length, max: 6000 })}</p>
          </>
        );
    }
  }
}
