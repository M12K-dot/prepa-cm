"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { saveLessonAction, transitionAction } from "./actions";

const BUTTON = "rounded-lg bg-brand px-4 py-2 font-semibold text-on-brand transition hover:bg-brand-strong disabled:opacity-60";

export function TransitionForm({ lessonId, targets }: { lessonId: string; targets: string[] }) {
  const t = useTranslations("contentAdmin");
  const [state, action, pending] = useActionState(transitionAction, undefined);
  if (!targets.length) return null;
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="lessonId" value={lessonId} />
      <label className="text-sm">{t("note")}
        <textarea name="note" maxLength={1000} rows={2} className="mt-1 w-full rounded-lg border border-line bg-surface p-2 text-ink" />
      </label>
      <div className="flex flex-wrap gap-2">
        {targets.map((to) => (
          <button key={to} name="to" value={to} disabled={pending} className={to === "PUBLISHED" ? BUTTON : "rounded-lg border border-line px-4 py-2 font-semibold hover:bg-surface-2 disabled:opacity-60"}>
            {t(`to_${to}`)}
          </button>
        ))}
      </div>
      {state?.ok && <p role="status" className="text-sm text-brand">{t("saved")}</p>}
      {state?.error && <p role="alert" className="text-sm text-red-600">{t("refused")}</p>}
    </form>
  );
}

export function LessonEditor({ lessonId, json }: { lessonId: string; json: string }) {
  const t = useTranslations("contentAdmin");
  const [state, action, pending] = useActionState(saveLessonAction, undefined);
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="lessonId" value={lessonId} />
      <p className="text-sm text-muted">{t("editorHelp")}</p>
      <textarea name="json" defaultValue={json} rows={24} spellCheck={false} className="w-full rounded-lg border border-line bg-surface p-3 font-mono text-xs text-ink" />
      <button disabled={pending} className={`${BUTTON} justify-self-start`}>{t("saveLesson")}</button>
      {state?.ok && <p role="status" className="text-sm text-brand">{t("lessonSaved")}</p>}
      {state?.errors && (
        <ul role="alert" className="list-disc rounded-lg bg-red-500/10 p-3 pl-8 text-sm text-red-700 dark:text-red-300">{state.errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
      )}
    </form>
  );
}
