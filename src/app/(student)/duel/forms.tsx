"use client";

import { useActionState, useEffect, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { btn } from "@/lib/ui";
import type { DuelSubject } from "@/server/duel";
import { createDuelAction, findMatchAction, joinDuelAction } from "./actions";

const INPUT = "mt-1 w-full rounded-lg border border-line bg-surface p-3 text-ink";

function SubjectModeFields({ subjects }: { subjects: DuelSubject[] }) {
  const t = useTranslations("duel");
  return (
    <>
      <label>{t("subject")}
        <select name="subjectCode" required className={INPUT} defaultValue={subjects[0].code}>
          {subjects.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
        </select>
      </label>
      <fieldset className="grid gap-2">
        <legend className="font-medium">{t("mode")}</legend>
        <label className="flex items-start gap-3 rounded-lg border border-line bg-surface p-3 has-[:checked]:border-brand has-[:checked]:bg-brand/10">
          <input type="radio" name="mode" value="ASYNC" defaultChecked className="mt-1" />
          <span><span className="font-medium">{t("modeAsync")}</span><span className="block text-sm text-muted">{t("modeAsyncHelp")}</span></span>
        </label>
        <label className="flex items-start gap-3 rounded-lg border border-line bg-surface p-3 has-[:checked]:border-brand has-[:checked]:bg-brand/10">
          <input type="radio" name="mode" value="LIVE" className="mt-1" />
          <span><span className="font-medium">{t("modeLive")}</span><span className="block text-sm text-muted">{t("modeLiveHelp")}</span></span>
        </label>
      </fieldset>
    </>
  );
}

// File d'attente visible : sonde le nombre de joueurs en ligne pour les conditions choisies (~1x/4s).
function useQueueCount(subjectCode: string, mode: string, enabled: boolean): number | null {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    if (!enabled || !subjectCode) return;
    let alive = true;
    setCount(null);
    const tick = async () => {
      try {
        const res = await fetch(`/api/duel/queue?mode=${mode}&subject=${encodeURIComponent(subjectCode)}`, { cache: "no-store" });
        if (res.ok && alive) setCount(((await res.json()) as { count: number }).count);
      } catch {
        /* réseau capricieux : on réessaie au tick suivant */
      }
    };
    tick();
    const timer = setInterval(tick, 4000);
    return () => { alive = false; clearInterval(timer); };
  }, [subjectCode, mode, enabled]);
  return count;
}

// Matching : trouve un adversaire en ligne qui remplit les conditions, sinon met l'élève en attente.
export function MatchForm({ subjects }: { subjects: DuelSubject[] }) {
  const t = useTranslations("duel");
  const [state, action, pending] = useActionState(findMatchAction, undefined);
  const [query, setQuery] = useState({ subjectCode: subjects[0]?.code ?? "", mode: "ASYNC" });
  const count = useQueueCount(query.subjectCode, query.mode, subjects.length > 0);
  if (subjects.length === 0) return <p className="mt-2 text-muted">{t("noSubjects")}</p>;
  // Les champs restent non contrôlés : on relit le formulaire à chaque changement pour sonder la bonne file.
  const onChange = (e: FormEvent<HTMLFormElement>) => {
    const f = new FormData(e.currentTarget);
    setQuery({ subjectCode: String(f.get("subjectCode") ?? ""), mode: String(f.get("mode") ?? "ASYNC") });
  };
  return (
    <form action={action} onChange={onChange} className="mt-4 grid gap-4">
      <SubjectModeFields subjects={subjects} />
      <p className="text-sm text-muted" aria-live="polite">{count === null ? t("queueLoading") : t("queue", { count })}</p>
      {state?.error && <p role="alert" className="text-red-600">{t(`errors.${state.error}`)}</p>}
      <button disabled={pending} className={btn("primary")}>{t("matchFind")}</button>
    </form>
  );
}

export function CreateDuelForm({ subjects }: { subjects: DuelSubject[] }) {
  const t = useTranslations("duel");
  const [state, action, pending] = useActionState(createDuelAction, undefined);
  if (subjects.length === 0) return <p className="mt-2 text-muted">{t("noSubjects")}</p>;
  return (
    <form action={action} className="mt-4 grid gap-4">
      <SubjectModeFields subjects={subjects} />
      {state?.error && <p role="alert" className="text-red-600">{t(`errors.${state.error}`)}</p>}
      <button disabled={pending} className={btn("primary")}>{t("create")}</button>
    </form>
  );
}

export function JoinDuelForm({ defaultCode = "" }: { defaultCode?: string }) {
  const t = useTranslations("duel");
  const [state, action, pending] = useActionState(joinDuelAction, undefined);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <label>{t("code")}
        <input name="code" required maxLength={32} defaultValue={defaultCode} autoCapitalize="characters" autoComplete="off" className={`${INPUT} font-mono uppercase tracking-widest`} />
      </label>
      {state?.error && <p role="alert" className="text-red-600">{t(`errors.${state.error}`)}</p>}
      <button disabled={pending} className={btn("primary")}>{t("joinBtn")}</button>
    </form>
  );
}
