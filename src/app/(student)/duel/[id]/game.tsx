"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { CorrectionView } from "@/components/correction-view";
import { ExerciseField } from "@/components/exercise-field";
import { btn } from "@/lib/ui";
import type { DuelView } from "@/server/duel";
import { submitDuelAction } from "../actions";

const PANEL = "mt-6 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line";

interface PollState {
  status: DuelView["status"];
  meFinished: boolean;
  opponentFinished: boolean;
  opponentProgress: number;
  total: number;
}

// Barre de progression (mode LIVE).
function ProgressBar({ label, done, total }: { label: string; done: number; total: number }) {
  return (
    <div className="mt-2">
      <p className="text-sm text-muted">{label}</p>
      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface-2">
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
      </div>
    </div>
  );
}

// Sondage de l'état du duel toutes les 2 s ; renvoie aussi MA progression au serveur.
function usePoll(id: string, progress: number, enabled: boolean, onState: (s: PollState) => void) {
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const cb = useRef(onState);
  cb.current = onState;
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    const tick = async () => {
      try {
        const res = await fetch(`/api/duel/${id}/poll?p=${progressRef.current}`, { cache: "no-store" });
        if (res.ok && alive) cb.current((await res.json()) as PollState);
      } catch {
        /* réseau capricieux : on réessaie au tick suivant */
      }
    };
    tick();
    const timer = setInterval(tick, 2000);
    return () => { alive = false; clearInterval(timer); };
  }, [id, enabled]);
}

export function DuelGame({ view }: { view: DuelView }) {
  const t = useTranslations("duel");
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState(submitDuelAction, undefined);
  const [oppProgress, setOppProgress] = useState(view.opponent.progress);
  const [oppDone, setOppDone] = useState(view.opponent.finished);

  const progress = Object.values(answers).filter((v) => v && v.trim()).length;
  const submitted = Boolean(state?.outcome);

  // Quand sonder : salon, attente, et jeu LIVE ; aussi après l'envoi tant que l'adversaire n'a pas fini.
  const pollEnabled = view.phase === "lobby" || view.phase === "wait" || (view.phase === "play" && view.mode === "LIVE") || (submitted && !oppDone);

  const onState = useCallback((s: PollState) => {
    setOppProgress(s.opponentProgress);
    setOppDone(s.opponentFinished);
    // Le salon devient actif, ou l'attente devient terminée : on recharge pour passer à la phase suivante.
    if ((view.phase === "lobby" && s.status === "ACTIVE") || (view.phase === "wait" && s.status === "COMPLETED")) router.refresh();
  }, [view.phase, router]);

  usePoll(view.id, progress, pollEnabled, onState);

  const inviteLink = typeof window !== "undefined" && view.inviteCode ? `${window.location.origin}/duel?code=${view.inviteCode}` : "";

  // ── Défi clos (refusé ou expiré) ──
  if (view.phase === "closed") {
    return (
      <div className={PANEL}>
        <p className="font-medium">{view.status === "EXPIRED" ? t("expiredNote") : t("closed")}</p>
        <Link href="/duel" className={`${btn("primary")} mt-4 inline-block`}>{t("backToList")}</Link>
      </div>
    );
  }

  // ── Salon LIVE : le défieur attend un adversaire ──
  if (view.phase === "lobby") {
    return (
      <div className={PANEL}>
        <h2 className="text-lg font-bold">{t("lobbyTitle")}</h2>
        <p className="mt-2 text-muted">{t("lobbyWait")}</p>
        {view.inviteCode && <InviteShare code={view.inviteCode} link={inviteLink} />}
      </div>
    );
  }

  // ── Résultat (les deux ont fini) ──
  if (view.phase === "result") return <Result view={view} />;

  // ── Après l'envoi de MES réponses, ou phase « attente » au rechargement ──
  if (submitted || view.phase === "wait") {
    const score = state?.outcome?.score ?? view.me.score ?? 0;
    const total = state?.outcome?.total ?? view.total;
    return (
      <div className="mt-6">
        <div className={PANEL}>
          <h2 className="text-lg font-bold">{t("waitTitle")}</h2>
          <p className="mt-1 text-xl font-bold">{t("waitScore", { score, total })}</p>
          {oppDone ? (
            <Link href={`/duel/${view.id}`} onClick={() => router.refresh()} className={`${btn("primary")} mt-4 inline-block`}>{t("seeResult")}</Link>
          ) : (
            <p className="mt-2 text-muted">{t("waitOpponent", { name: view.opponent.name ?? t("anon") })}</p>
          )}
        </div>
        {state?.outcome?.corrections.map((c) => <CorrectionView key={c.exerciseId} correction={c} prompt={c.prompt} />)}
      </div>
    );
  }

  // ── Jeu : répondre aux questions ──
  return (
    <form action={action} className="mt-6 grid gap-6">
      <input type="hidden" name="duelId" value={view.id} />
      {Object.entries(answers).map(([id, v]) => <input key={id} type="hidden" name={`a:${id}`} value={v} />)}
      {view.mode === "LIVE" && (
        <div className={PANEL}>
          <ProgressBar label={t("you")} done={progress} total={view.total} />
          <ProgressBar label={view.opponent.name ?? t("anon")} done={oppProgress} total={view.total} />
        </div>
      )}
      {view.exercises.map((ex, i) => (
        <div key={ex.id} className="rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
          <p className="text-sm text-muted">{t("question", { n: i + 1, total: view.exercises.length })}</p>
          <p className="mt-1 font-medium">{ex.prompt}</p>
          <ExerciseField exercise={ex} placeholder="" value={answers[ex.id] ?? ""} onChange={(v) => setAnswers((a) => ({ ...a, [ex.id]: v }))} />
        </div>
      ))}
      {state?.error && <p role="alert" className="text-red-600">{t("errors.generic")}</p>}
      <button disabled={pending} className={btn("primary")}>{t("submit")}</button>
    </form>
  );
}

function InviteShare({ code, link }: { code: string; link: string }) {
  const t = useTranslations("duel");
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link || code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible : l'élève copie le code à la main */
    }
  };
  return (
    <div className="mt-4">
      <p className="text-sm text-muted">{t("share")}</p>
      <p className="mt-1 select-all font-mono text-2xl font-bold tracking-widest">{code}</p>
      <button type="button" onClick={copy} className={`${btn("outline", "sm")} mt-3`}>{copied ? t("copied") : t("copy")}</button>
    </div>
  );
}

function Result({ view }: { view: DuelView }) {
  const t = useTranslations("duel");
  const banner = view.winner === "draw" ? t("draw") : view.winner === view.role ? t("won") : t("lost");
  const tone = view.winner === "draw"
    ? "bg-amber-500/10 text-amber-800 dark:text-amber-200"
    : view.winner === view.role
      ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
      : "bg-red-500/10 text-red-800 dark:text-red-200";
  return (
    <div className="mt-6">
      <div className={`rounded-xl p-6 text-center ring-1 ring-line ${tone}`}>
        <p className="text-2xl font-bold">{banner}</p>
        <p className="mt-2 text-lg">
          {t("scoreLine", { me: view.me.name ?? t("you"), meScore: view.me.score ?? 0, opponent: view.opponent.name ?? t("anon"), opponentScore: view.opponent.score ?? 0 })}
        </p>
      </div>
      <Link href="/duel" className={`${btn("primary")} mt-6 inline-block`}>{t("backToList")}</Link>
    </div>
  );
}
