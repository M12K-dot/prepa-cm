"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createDuel, declineDuel, DuelError, findMatch, joinDuel, submitDuel, type DuelOutcome } from "@/server/duel";
import { requireUser } from "@/server/session";

const idSchema = z.string().min(1).max(64);

export type DuelErrorKey = "generic" | "notFound" | "ownDuel" | "taken" | "unavailable" | "expired" | "rateLimited" | "noContent" | "noProfile";

// Message de DuelError → clé i18n duel.errors.*
function errorKey(e: unknown): DuelErrorKey {
  const m = e instanceof DuelError ? e.message : "";
  switch (m) {
    case "no_profile": return "noProfile";
    case "no_content": return "noContent";
    case "rate_limited": return "rateLimited";
    case "not_found": return "notFound";
    case "own_duel": return "ownDuel";
    case "taken": return "taken";
    case "unavailable": return "unavailable";
    case "expired": return "expired";
    default: return "generic";
  }
}

export type CreateDuelState = { error?: DuelErrorKey } | undefined;

// Réponses envoyées sous la forme « a:<exerciseId> » = valeur (comme le diagnostic).
function answersFrom(form: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of form) if (k.startsWith("a:") && typeof v === "string" && k.length <= 66) out[k.slice(2)] = v.slice(0, 6000);
  return out;
}

export async function createDuelAction(_prev: CreateDuelState, form: FormData): Promise<CreateDuelState> {
  const { userId } = await requireUser();
  const input = z.object({ mode: z.enum(["ASYNC", "LIVE"]), subjectCode: idSchema }).safeParse({ mode: form.get("mode"), subjectCode: form.get("subjectCode") });
  if (!input.success) return { error: "generic" };
  let duelId: string;
  try {
    duelId = (await createDuel(userId, input.data)).id;
  } catch (e) {
    return { error: errorKey(e) };
  }
  redirect(`/duel/${duelId}`);
}

// Matching : attribue un adversaire en ligne qui correspond, ou crée un défi ouvert en attente.
export async function findMatchAction(_prev: CreateDuelState, form: FormData): Promise<CreateDuelState> {
  const { userId } = await requireUser();
  const input = z.object({ mode: z.enum(["ASYNC", "LIVE"]), subjectCode: idSchema }).safeParse({ mode: form.get("mode"), subjectCode: form.get("subjectCode") });
  if (!input.success) return { error: "generic" };
  let duelId: string;
  try {
    duelId = (await findMatch(userId, input.data)).id;
  } catch (e) {
    return { error: errorKey(e) };
  }
  redirect(`/duel/${duelId}`);
}

export type JoinDuelState = { error?: DuelErrorKey } | undefined;

export async function joinDuelAction(_prev: JoinDuelState, form: FormData): Promise<JoinDuelState> {
  const { userId } = await requireUser();
  const code = z.string().min(1).max(32).safeParse(form.get("code"));
  if (!code.success) return { error: "notFound" };
  let duelId: string;
  try {
    duelId = (await joinDuel(userId, code.data)).id;
  } catch (e) {
    return { error: errorKey(e) };
  }
  redirect(`/duel/${duelId}`);
}

export async function declineDuelAction(form: FormData): Promise<void> {
  const { userId } = await requireUser();
  const code = z.string().min(1).max(32).safeParse(form.get("code"));
  if (!code.success) return;
  await declineDuel(userId, code.data);
  revalidatePath("/duel");
}

export type DuelSubmitState = { outcome?: DuelOutcome; error?: true } | undefined;

export async function submitDuelAction(_prev: DuelSubmitState, form: FormData): Promise<DuelSubmitState> {
  const { userId, locale } = await requireUser();
  const duelId = idSchema.safeParse(form.get("duelId"));
  if (!duelId.success) return { error: true };
  try {
    const outcome = await submitDuel(userId, duelId.data, answersFrom(form), locale);
    revalidatePath(`/duel/${duelId.data}`);
    revalidatePath("/duel");
    return { outcome };
  } catch {
    return { error: true };
  }
}
