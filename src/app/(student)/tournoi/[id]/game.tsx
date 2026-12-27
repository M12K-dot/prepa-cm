"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { CorrectionView } from "@/components/correction-view";
import { ExerciseField } from "@/components/exercise-field";
import { btn } from "@/lib/ui";
import type { BracketMatchView, MatchSideView, SeatView, TournamentView } from "@/server/tournament";
import { startTournamentAction, submitTournamentRoundAction } from "../actions";

const PANEL = "mt-6 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line";

interface PollState {
  status: TournamentView["status"];
  playRound: number | null;
  waiting: boolean;
  eliminated: boolean;
  champion: boolean;
  filled: number;
}

// Sondage de l'état toutes les 2 s ; le client recharge quand l'état change (salon lancé, adversaire terminé, tour suivant).
function usePoll(id: string, enabled: boolean, onState: (s: PollState) => void) {
  const cb = useRef(onState);
  cb.current = onState;
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    const tick = async () => {
      try {
        const res = await fetch(`/api/tournoi/${id}/poll`, { cache: "no-store" });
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

export function TournamentGame({ view }: { view: TournamentView }) {
  const t = useTranslations("tournoi");
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [state, action, pending] = useActionState(submitTournamentRoundAction, undefined);
  const submitted = Boolean(state?.outcome);
  const progress = Object.values(answers).filter((v) => v && v.trim()).length;

  // Signature de l'état connu : dès qu'elle bouge au sondage, on recharge pour afficher la phase réelle.
  const sig = useRef<string | null>(null);
  const pollEnabled = view.phase === "lobby" || view.phase === "wait" || submitted;
  const onState = useCallback((s: PollState) => {
    const next = `${s.status}|${s.playRound}|${s.waiting}|${s.eliminated}|${s.champion}|${s.filled}`;
    if (sig.current !== null && sig.current !== next) router.refresh();
    sig.current = next;
  }, [router]);
  usePoll(view.id, pollEnabled, onState);

  const inviteLink = typeof window !== "undefined" && view.inviteCode ? `${window.location.origin}/tournoi?code=${view.inviteCode}` : "";

  // ── Tournoi clos (expiré) ──
  if (view.phase === "closed") {
    return (
      <div className={PANEL}>
        <p className="font-medium">{view.status === "EXPIRED" ? t("expiredNote") : t("closed")}</p>
        <Link href="/tournoi" className={`${btn("primary")} mt-4 inline-block`}>{t("backToList")}</Link>
      </div>
    );
  }

  // ── Salon : places tenues par des bots ; le créateur lance quand il veut ──
  if (view.phase === "lobby") {
    return (
      <div className={PANEL}>
        <h2 className="text-lg font-bold">{t("lobbyTitle")}</h2>
        <p className="mt-2 text-muted">{view.isCreator ? t("lobbyWaitCreator") : t("lobbyWaitPlayer")}</p>
        <Seats seats={view.seats} />
        {view.isCreator && (
          <form action={startTournamentAction} className="mt-4">
            <input type="hidden" name="tournamentId" value={view.id} />
            <button className={btn("primary")}>{t("start")}</button>
          </form>
        )}
        {view.inviteCode && <InviteShare code={view.inviteCode} link={inviteLink} />}
      </div>
    );
  }

  // ── Après l'envoi de mes réponses d'un tour ──
  if (submitted) {
    const outcome = state!.outcome!;
    return (
      <div className="mt-6">
        <div className={PANEL}>
          <h2 className="text-lg font-bold">{t("waitTitle")}</h2>
          <p className="mt-1 text-xl font-bold">{t("roundScore", { score: outcome.score, total: outcome.total })}</p>
          <button onClick={() => router.refresh()} className={`${btn("primary")} mt-4`}>{t("next")}</button>
        </div>
        {outcome.corrections.map((c) => <CorrectionView key={c.exerciseId} correction={c} prompt={c.prompt} />)}
      </div>
    );
  }

  // ── Résultat : champion ou éliminé ──
  if (view.phase === "result") {
    const banner = view.champion ? t("youWon") : t("eliminated");
    const tone = view.champion ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200" : "bg-red-500/10 text-red-800 dark:text-red-200";
    return (
      <div className="mt-6">
        <div className={`rounded-xl p-6 text-center ring-1 ring-line ${tone}`}>
          <p className="text-2xl font-bold">{banner}</p>
          {view.championName && <p className="mt-2 text-lg">{t("champion", { name: view.championName })}</p>}
        </div>
        <Bracket view={view} />
        <Link href="/tournoi" className={`${btn("primary")} mt-6 inline-block`}>{t("backToList")}</Link>
      </div>
    );
  }

  // ── Attente d'un adversaire humain ──
  if (view.phase === "wait") {
    return (
      <div className="mt-6">
        <div className={PANEL}>
          <h2 className="text-lg font-bold">{t("waitTitle")}</h2>
          <p className="mt-2 text-muted">{t("waitOpponent")}</p>
        </div>
        <Bracket view={view} />
      </div>
    );
  }

  // ── Jeu : répondre aux questions du tour ──
  return (
    <form action={action} className="mt-6 grid gap-6">
      <input type="hidden" name="tournamentId" value={view.id} />
      <input type="hidden" name="round" value={view.playRound ?? 0} />
      {Object.entries(answers).map(([id, v]) => <input key={id} type="hidden" name={`a:${id}`} value={v} />)}
      <div className={PANEL}>
        <p className="font-medium">{t("roundTitle", { n: view.roundIndex, total: view.rounds })}</p>
        <p className="mt-1 text-sm text-muted">{progress} / {view.roundTotal}</p>
      </div>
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

function Seats({ seats }: { seats: SeatView[] }) {
  const t = useTranslations("tournoi");
  return (
    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
      {seats.map((s) => (
        <li key={s.index} className={`rounded-lg px-3 py-2 text-sm ring-1 ${s.isMe ? "bg-brand/10 ring-brand font-semibold" : "bg-surface-2 ring-line"}`}>
          {s.isMe ? t("you") : s.name}
        </li>
      ))}
    </ul>
  );
}

function InviteShare({ code, link }: { code: string; link: string }) {
  const t = useTranslations("tournoi");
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

// Côté d'un match : nom + score, gagnant mis en avant.
function Side({ side }: { side: MatchSideView }) {
  const t = useTranslations("tournoi");
  const name = side.name ?? t("bye");
  return (
    <div className={`flex items-center justify-between gap-2 rounded px-2 py-1 ${side.won ? "bg-emerald-500/10 font-semibold" : ""} ${side.isMe ? "ring-1 ring-brand" : ""}`}>
      <span className="truncate">{name}</span>
      <span className="tabular-nums text-muted">{side.score ?? "·"}</span>
    </div>
  );
}

function Bracket({ view }: { view: TournamentView }) {
  const t = useTranslations("tournoi");
  const rounds = Array.from({ length: view.rounds }, (_, r) => view.bracket.filter((m) => m.round === r));
  return (
    <div className={PANEL}>
      <h3 className="font-bold">{t("bracketTitle")}</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-3">
        {rounds.map((matches, r) => (
          <div key={r} className="grid content-start gap-3">
            <p className="text-xs font-semibold uppercase text-muted">{t("roundName", { n: r + 1 })}</p>
            {matches.map((m: BracketMatchView) => (
              <div key={m.slot} className="grid gap-1 rounded-lg bg-surface-2 p-2 ring-1 ring-line">
                <Side side={m.a} />
                <Side side={m.b} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
