"use client";

// Activités du cours, évaluation finale, suite adaptée et exercices complémentaires.
import { useRef, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CorrectionView } from "@/components/correction-view";
import { ExerciseField } from "@/components/exercise-field";
import { QuotaNotice } from "@/components/quota-notice";
import type { Correction, PublicExercise } from "@/server/exercise-view";
import type { LessonOutcome } from "@/server/learn";
import { answerLessonAction, answerPracticeAction, extraExercisesAction, finishLessonAction, type AnswerResult } from "./actions";

export const BUTTON = "rounded-lg bg-brand px-5 py-3 font-semibold text-on-brand transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";

type Submit = (input: { exerciseId: string; answer: string; clientId: string; timeSpentSec: number }) => Promise<AnswerResult>;

// Une question : indice à la demande, réponse, correction détaillée. « Réessayer » repart avec un nouvel identifiant.
function Question({ exercise, hint, submit, label, preview, onCorrected }: {
  exercise: PublicExercise; hint?: string | null; submit: Submit; label?: string; preview?: boolean; onCorrected?: (c: Correction) => void;
}) {
  const t = useTranslations("learn");
  const c = useTranslations("common");
  const [answer, setAnswer] = useState("");
  const [round, setRound] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [pending, setPending] = useState(false);
  const started = useRef(0);
  const clientId = useRef<string>("");

  const send = async () => {
    if (!answer.trim() || pending) return;
    clientId.current ||= crypto.randomUUID();
    setPending(true);
    const res = await submit({ exerciseId: exercise.id, answer, clientId: clientId.current, timeSpentSec: started.current ? Math.round((Date.now() - started.current) / 1000) : 0 }).catch((): AnswerResult => ({ error: "failed" }));
    setPending(false);
    setResult(res);
    if (res.correction) onCorrected?.(res.correction);
  };
  const retry = () => { setResult(null); setAnswer(""); setRound(round + 1); clientId.current = ""; started.current = 0; };

  return (
    <div className="rounded-xl bg-surface p-4 ring-1 ring-line" onFocus={() => { if (!started.current) started.current = Date.now(); }}>
      {label && <p className="text-sm text-muted">{label}</p>}
      <p className="whitespace-pre-line font-medium">{exercise.prompt}</p>
      <ExerciseField key={round} exercise={exercise} placeholder={c("numberPlaceholder")} value={answer} onChange={setAnswer} disabled={Boolean(result?.correction) || preview} />
      {hint && !result?.correction && (
        <div className="mt-2">
          <button type="button" onClick={() => setShowHint(!showHint)} aria-expanded={showHint} className="text-sm font-medium text-sky-600 underline dark:text-sky-400">{t("hint")}</button>
          {showHint && <p className="mt-1 rounded-lg bg-sky-500/10 p-3 text-sm text-ink">{hint}</p>}
        </div>
      )}
      {result?.error === "failed" && <p role="alert" className="mt-2 text-red-600">{t("sendFailed")}</p>}
      {result?.error === "quota" && <QuotaNotice kind="exercise" />}
      {!preview && !result?.correction && <button type="button" onClick={send} disabled={pending || !answer.trim()} className={`${BUTTON} mt-3`}>{pending ? t("sending") : c("submit")}</button>}
      {result?.correction && (
        <>
          <CorrectionView correction={result.correction} />
          {!result.correction.isCorrect && <button type="button" onClick={retry} className="mt-2 text-sm font-medium underline">{t("retry")}</button>}
        </>
      )}
    </div>
  );
}

export function ActivityBlock({ role, hint, exercise, preview }: { role: string; hint: string; exercise: PublicExercise; preview?: boolean }) {
  const t = useTranslations("learn");
  return (
    <section className="rounded-2xl bg-brand/5 p-4 ring-1 ring-brand/15">

      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand">{t(`role_${role}`)} · {t("level", { d: exercise.difficulty })}</p>
      <Question exercise={exercise} hint={hint} submit={answerLessonAction} preview={preview} />
    </section>
  );
}

// Exercice raté à refaire depuis l'espace de révision : activité de cours ou exercice de la banque.
export function RedoQuestion({ exercise, fromLesson }: { exercise: PublicExercise; fromLesson: boolean }) {
  return <Question exercise={exercise} submit={fromLesson ? answerLessonAction : answerPracticeAction} />;
}

type QuizItem =PublicExercise & { hint: string | null };

export function QuizBlock({ lessonId, exercises, preview }: { lessonId: string; exercises: QuizItem[]; preview?: boolean }) {
  const t = useTranslations("learn");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [finishing, setFinishing] = useState(false);
  const [outcome, setOutcome] = useState<LessonOutcome | null>(null);
  const [error, setError] = useState<"" | "incomplete" | "failed">("");
  const answered = Object.keys(done).length;

  const finish = async () => {
    setFinishing(true);
    const res = await finishLessonAction(lessonId).catch(() => ({ error: "failed" as const, outcome: undefined }));
    setFinishing(false);
    if (res.outcome) setOutcome(res.outcome);
    else setError(res.error ?? "failed");
  };

  return (
    <section id="quiz" className="rounded-2xl bg-surface p-5 shadow-sm ring-2 ring-brand">
      <h2 className="text-lg font-bold">{t("quizTitle")}</h2>
      <p className="text-sm text-muted">{t("quizHelp", { total: exercises.length })}</p>
      <div className="mt-4 grid gap-4">
        {exercises.map((ex, i) => (
          <Question key={ex.id} exercise={ex} hint={null} submit={answerLessonAction} preview={preview} label={t("question", { n: i + 1, total: exercises.length })}
            onCorrected={(c) => setDone((d) => ({ ...d, [ex.id]: c.isCorrect }))} />
        ))}
      </div>
      {!preview && !outcome && (
        <div className="mt-5">
          <p className="text-sm text-muted" aria-live="polite">{t("answeredOf", { n: answered, total: exercises.length })}</p>
          <button type="button" onClick={finish} disabled={finishing || answered < exercises.length} className={`${BUTTON} mt-2`}>{t("finish")}</button>
          {error && <p role="alert" className="mt-2 text-red-600">{t(error === "incomplete" ? "incomplete" : "sendFailed")}</p>}
        </div>
      )}
      {outcome && <Outcome outcome={outcome} />}
    </section>
  );
}

function Outcome({ outcome }: { outcome: LessonOutcome }) {
  const t = useTranslations("learn");
  const pct = Math.round(outcome.score * 100);
  return (
    <div className="mt-6 rounded-xl bg-surface-2 p-5" role="status">
      <p className={`text-2xl font-bold ${outcome.passed ? "text-brand" : "text-amber-600 dark:text-amber-400"}`}>{t(outcome.passed ? "passed" : "notYet", { pct })}</p>
      <h3 className="mt-4 font-semibold">{t("whatNext")}</h3>
      <ul className="mt-2 space-y-2">
        {outcome.remedies.map((r) => <li key={r} className="flex gap-2"><span aria-hidden>→</span><span>{t(`remedy_${r}`)}</span></li>)}
      </ul>
      {outcome.prerequisites.length > 0 && (
        <div className="mt-4">
          <p className="font-semibold">{t("reviewFirst")}</p>
          <ul className="mt-1 list-disc pl-6">
            {outcome.prerequisites.map((p) => <li key={p.code}>{p.lessonSlug ? <Link href={`/learn/${p.lessonSlug}`} className="underline">{p.name}</Link> : p.name}</li>)}
          </ul>
        </div>
      )}
      <ExtraPractice topicCode={outcome.topicCode} difficulty={outcome.difficulty} />
      <div className="mt-5 flex flex-wrap gap-3">
        {outcome.next?.lesson && <Link href={`/learn/${outcome.next.lesson.slug}`} className={BUTTON}>{t("nextLesson", { title: outcome.next.lesson.title })}</Link>}
        <Link href="/revision" className="rounded-lg border border-line px-5 py-3 font-semibold transition hover:bg-surface-2">{t("toRevision")}</Link>
      </div>
    </div>
  );
}

// Exercices de la banque au niveau visé : plus simples après un échec, plus difficiles après une réussite nette.
function ExtraPractice({ topicCode, difficulty }: { topicCode: string; difficulty: number }) {
  const t = useTranslations("learn");
  const [list, setList] = useState<PublicExercise[] | null>(null);
  const [loading, setLoading] = useState(false);
  const load = async () => {
    setLoading(true);
    setList(await extraExercisesAction(topicCode, difficulty).catch(() => []));
    setLoading(false);
  };
  if (!list) return <button type="button" onClick={load} disabled={loading} className="mt-4 rounded-lg border border-brand px-4 py-2 font-medium text-brand transition hover:bg-surface-2">{t("extraExercises", { d: difficulty })}</button>;
  if (list.length === 0) return <p className="mt-4 text-sm text-muted">{t("noExtra")}</p>;
  return (
    <div className="mt-4 grid gap-3">
      <p className="font-semibold">{t("extraTitle")}</p>
      {list.map((ex) => <Question key={ex.id} exercise={ex} submit={answerPracticeAction} />)}
    </div>
  );
}
