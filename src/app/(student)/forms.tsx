"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CorrectionView } from "@/components/correction-view";
import { ExerciseField } from "@/components/exercise-field";
import { queueAnswer } from "@/components/offline";
import { QuotaNotice } from "@/components/quota-notice";
import { CLASS_NAMES } from "@/lib/classes";
import type { PublicExercise } from "@/server/exercise-view";
import { answerTaskAction, saveProfileAction, submitDiagnosticAction } from "./actions";

const BUTTON = "rounded-lg bg-brand px-5 py-3 font-semibold text-on-brand transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";
const INPUT = "mt-1 w-full rounded-lg border border-line bg-surface p-3 text-ink";

// Temps passé : mesuré côté client, envoyé avec la réponse.
function useElapsed() {
  const started = useRef(0);
  return {
    onFocusStart: () => { if (!started.current) started.current = Date.now(); },
    stamp: (form: HTMLFormElement) => {
      const input = form.elements.namedItem("timeSpentSec") as HTMLInputElement;
      input.value = String(started.current ? Math.round((Date.now() - started.current) / 1000) : 0);
    },
  };
}

type ExamOption = { code: string; name: string; group: string; ready: boolean };

export function OnboardingForm({ exams }: { exams: ExamOption[] }) {
  const t = useTranslations("onboarding");
  const groups = [...new Set(exams.map((e) => e.group))];
  const [state, action, pending] = useActionState(saveProfileAction, undefined);
  return (
    <form action={action} className="mt-6 grid gap-4">
      <label>{t("exam")}
        <select name="targetExam" required className={INPUT} defaultValue="ENSP">
          {groups.map((g) => (
            <optgroup key={g} label={t(`group_${g}`)}>
              {exams.filter((e) => e.group === g).map((e) => <option key={e.code} value={e.code}>{e.ready ? e.name : `${e.name} (${t("soon")})`}</option>)}
            </optgroup>
          ))}
        </select>
        <span className="mt-1 block text-sm text-muted">{t("soonHelp")}</span>
      </label>
      <label>{t("className")}
        <select name="className" defaultValue="" className={INPUT}>
          <option value="">—</option>
          {CLASS_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label>{t("city")}<input name="city" required minLength={2} maxLength={60} autoComplete="address-level2" className={INPUT} /></label>
      <label>{t("examDate")}<input name="examDate" type="date" className={INPUT} /></label>
      {state?.error && <p role="alert" className="text-red-600">{t("invalid")}</p>}
      <button disabled={pending} className={BUTTON}>{t("submit")}</button>
    </form>
  );
}

export function DiagnosticForm({ sessionId, exercises }: { sessionId: string; exercises: PublicExercise[] }) {
  const t = useTranslations("diagnostic");
  const c = useTranslations("common");
  const [state, action, pending] = useActionState(submitDiagnosticAction, undefined);
  const clock = useElapsed();

  if (state?.outcome) {
    return (
      <section className="mt-6">
        <p className="text-xl font-bold">{t("score", { correct: state.outcome.correct, total: state.outcome.total })}</p>
        {state.outcome.corrections.map((cr) => <CorrectionView key={cr.exerciseId} correction={cr} prompt={cr.prompt} />)}
        <Link href="/diagnostic" className={`${BUTTON} mt-6 inline-block`}>{t("seeMap")}</Link>
      </section>
    );
  }
  return (
    <form action={action} onFocus={clock.onFocusStart} onSubmit={(e) => clock.stamp(e.currentTarget)} className="mt-6 grid gap-6">
      <input type="hidden" name="sessionId" value={sessionId} />
      <input type="hidden" name="timeSpentSec" defaultValue="0" />
      {exercises.map((ex, i) => (
        <div key={ex.id} className="rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
          <p className="text-sm text-muted">{t("question", { n: i + 1, total: exercises.length })}</p>
          <p className="mt-1 font-medium">{ex.prompt}</p>
          <ExerciseField exercise={ex} name={`a:${ex.id}`} placeholder={c("numberPlaceholder")} />
        </div>
      ))}
      {state?.error && <p role="alert" className="text-red-600">{t("expired")}</p>}
      <button disabled={pending} className={BUTTON}>{t("submit")}</button>
    </form>
  );
}

interface PracticeProps {
  taskId: string;
  clientId: string;
  exercise: PublicExercise;
  offlineUserId?: string; // présent si la formule inclut le mode hors ligne
}

export function PracticeForm({ taskId, clientId, exercise, offlineUserId }: PracticeProps) {
  const c = useTranslations("common");
  const p = useTranslations("practice");
  const o = useTranslations("offline");
  const [state, action, pending] = useActionState(answerTaskAction, undefined);
  const [savedOffline, setSavedOffline] = useState(false);
  const clock = useElapsed();

  // Sans réseau : la réponse part dans la file locale au lieu du serveur (même clientId, donc pas de doublon).
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    clock.stamp(e.currentTarget);
    if (!offlineUserId || navigator.onLine) return;
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const answer = String(f.get("answer") ?? "").trim();
    if (!answer) return;
    queueAnswer(offlineUserId, { taskId, clientId, answer: answer.slice(0, 500), timeSpentSec: Number(f.get("timeSpentSec")) || 0, answeredAt: new Date().toISOString() });
    setSavedOffline(true);
  };

  if (savedOffline) {
    return (
      <>
        <p role="status" className="mt-4 rounded-lg bg-amber-500/10 p-4 text-amber-800 ring-1 ring-amber-500/20 dark:text-amber-200">{o("saved")}</p>
        <Link href="/plan" className={`${BUTTON} mt-6 inline-block`}>{p("backToPlan")}</Link>
      </>
    );
  }
  return (
    <>
      <form action={action} onFocus={clock.onFocusStart} onSubmit={onSubmit} className="mt-4">
        <input type="hidden" name="taskId" value={taskId} />
        <input type="hidden" name="clientId" value={clientId} />
        <input type="hidden" name="timeSpentSec" defaultValue="0" />
        <p className="font-medium">{exercise.prompt}</p>
        <ExerciseField exercise={exercise} name="answer" placeholder={c("numberPlaceholder")} disabled={Boolean(state?.correction)} />
        {state?.error === "failed" && <p role="alert" className="mt-2 text-red-600">{c("error")}</p>}
        {state?.error === "quota" && <QuotaNotice kind="exercise" />}
        {!state?.correction && <button disabled={pending} className={`${BUTTON} mt-4`}>{c("submit")}</button>}
      </form>
      {state?.correction && (
        <>
          <CorrectionView correction={state.correction} />
          <Link href="/plan" className={`${BUTTON} mt-6 inline-block`}>{p("backToPlan")}</Link>
        </>
      )}
    </>
  );
}
