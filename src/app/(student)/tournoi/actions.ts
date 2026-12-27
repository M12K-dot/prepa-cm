"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  createTournament,
  joinTournament,
  startTournament,
  submitTournamentRound,
  TournamentError,
  type TournamentOutcome,
} from "@/server/tournament";
import { TOURNAMENT_ROUNDS } from "@/lib/tournament-logic";
import { requireUser } from "@/server/session";

const idSchema = z.string().min(1).max(64);

export type TournamentErrorKey =
  | "generic" | "notFound" | "taken" | "full" | "unavailable" | "expired"
  | "rateLimited" | "noContent" | "noProfile" | "notYourTurn" | "forbidden";

// Message de TournamentError → clé i18n tournoi.errors.*
function errorKey(e: unknown): TournamentErrorKey {
  const m = e instanceof TournamentError ? e.message : "";
  switch (m) {
    case "no_profile": return "noProfile";
    case "no_content": return "noContent";
    case "rate_limited": return "rateLimited";
    case "not_found": return "notFound";
    case "taken": return "taken";
    case "full": return "full";
    case "unavailable": return "unavailable";
    case "expired": return "expired";
    case "not_your_turn": return "notYourTurn";
    case "already_done": return "notYourTurn";
    case "forbidden": return "forbidden";
    default: return "generic";
  }
}

export type CreateTournamentState = { error?: TournamentErrorKey } | undefined;

// Réponses envoyées sous la forme « a:<exerciseId> » = valeur (comme le duel).
function answersFrom(form: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of form) if (k.startsWith("a:") && typeof v === "string" && k.length <= 66) out[k.slice(2)] = v.slice(0, 6000);
  return out;
}

export async function createTournamentAction(_prev: CreateTournamentState, form: FormData): Promise<CreateTournamentState> {
  const { userId } = await requireUser();
  const input = z.object({ subjectCode: idSchema }).safeParse({ subjectCode: form.get("subjectCode") });
  if (!input.success) return { error: "generic" };
  let id: string;
  try {
    id = (await createTournament(userId, input.data)).id;
  } catch (e) {
    return { error: errorKey(e) };
  }
  redirect(`/tournoi/${id}`);
}

export type JoinTournamentState = { error?: TournamentErrorKey } | undefined;

export async function joinTournamentAction(_prev: JoinTournamentState, form: FormData): Promise<JoinTournamentState> {
  const { userId } = await requireUser();
  const code = z.string().min(1).max(32).safeParse(form.get("code"));
  if (!code.success) return { error: "notFound" };
  let id: string;
  try {
    id = (await joinTournament(userId, code.data)).id;
  } catch (e) {
    return { error: errorKey(e) };
  }
  redirect(`/tournoi/${id}`);
}

export async function startTournamentAction(form: FormData): Promise<void> {
  const { userId } = await requireUser();
  const id = idSchema.safeParse(form.get("tournamentId"));
  if (!id.success) return;
  try {
    await startTournament(userId, id.data);
  } catch {
    /* course/état déjà changé : la page se recharge et montre l'état réel */
  }
  revalidatePath(`/tournoi/${id.data}`);
}

export type TournamentSubmitState = { outcome?: TournamentOutcome; error?: true } | undefined;

export async function submitTournamentRoundAction(_prev: TournamentSubmitState, form: FormData): Promise<TournamentSubmitState> {
  const { userId, locale } = await requireUser();
  const parsed = z
    .object({ tournamentId: idSchema, round: z.coerce.number().int().min(0).max(TOURNAMENT_ROUNDS - 1) })
    .safeParse({ tournamentId: form.get("tournamentId"), round: form.get("round") });
  if (!parsed.success) return { error: true };
  try {
    const outcome = await submitTournamentRound(userId, parsed.data.tournamentId, parsed.data.round, answersFrom(form), locale);
    revalidatePath(`/tournoi/${parsed.data.tournamentId}`);
    revalidatePath("/tournoi");
    return { outcome };
  } catch {
    return { error: true };
  }
}
