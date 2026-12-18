"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { QuotaError } from "@/server/billing";
import { submitDiagnostic, type DiagnosticOutcome } from "@/server/diagnostic";
import type { Correction } from "@/server/exercise-view";
import { integrityKind, recordIntegrity } from "@/server/integrity";
import { draftSchema, saveDraft, selfAssessEssay, setMockPause, submitMock, type MockOutcome } from "@/server/mock";
import { addMixedTasks, addTonightTasks, answerTask, generatePlan } from "@/server/plan";
import { profileSchema, saveProfile } from "@/server/profile";
import { requireUser } from "@/server/session";

const idSchema = z.string().min(1).max(64);
const secondsSchema = z.coerce.number().int().min(0).max(36_000);

// Réponses envoyées sous la forme « a:<exerciseId> » = valeur.
function answersFrom(form: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of form) if (k.startsWith("a:") && typeof v === "string" && k.length <= 66) out[k.slice(2)] = v.slice(0, 500);
  return out;
}

export type ProfileState = { error?: "invalid" } | undefined;

export async function saveProfileAction(_prev: ProfileState, form: FormData): Promise<ProfileState> {
  const { userId } = await requireUser();
  const parsed = profileSchema.safeParse({
    targetExam: form.get("targetExam"),
    className: form.get("className") || undefined,
    city: form.get("city"),
    examDate: form.get("examDate") || undefined,
  });
  if (!parsed.success) return { error: "invalid" };
  try {
    await saveProfile(userId, parsed.data);
  } catch {
    return { error: "invalid" };
  }
  redirect("/diagnostic");
}

export type DiagnosticState = { outcome?: DiagnosticOutcome; error?: "expired" } | undefined;

export async function submitDiagnosticAction(_prev: DiagnosticState, form: FormData): Promise<DiagnosticState> {
  const { userId, locale } = await requireUser();
  const sessionId = idSchema.safeParse(form.get("sessionId"));
  const seconds = secondsSchema.safeParse(form.get("timeSpentSec"));
  if (!sessionId.success || !seconds.success) return { error: "expired" };
  try {
    const outcome = await submitDiagnostic(userId, sessionId.data, answersFrom(form), seconds.data, locale);
    // Diagnostic terminé : vider le cache routeur pour que le tableau de bord et le plan reflètent l'état tout de suite.
    revalidatePath("/dashboard");
    revalidatePath("/plan");
    return { outcome };
  } catch {
    return { error: "expired" };
  }
}

export async function generatePlanAction(): Promise<void> {
  const { userId } = await requireUser();
  await generatePlan(userId);
  redirect("/plan");
}

// Premium : d'autres exercices ce soir, sans limite.
export async function moreTasksAction(): Promise<void> {
  const { userId } = await requireUser();
  await addTonightTasks(userId);
  revalidatePath("/plan");
}

// Entraînement mélangé : une notion faible par matière, en alternance.
export async function mixedTasksAction(): Promise<void> {
  const { userId } = await requireUser();
  await addMixedTasks(userId);
  revalidatePath("/plan");
}

export type PracticeState = { correction?: Correction; error?: "failed" | "quota" } | undefined;

export async function answerTaskAction(_prev: PracticeState, form: FormData): Promise<PracticeState> {
  const { userId, locale } = await requireUser();
  const input = z
    .object({ taskId: idSchema, clientId: z.uuid(), answer: z.string().trim().min(1).max(500), timeSpentSec: secondsSchema })
    .safeParse(Object.fromEntries(form));
  if (!input.success) return { error: "failed" };
  try {
    const correction = await answerTask(userId, input.data, locale);
    // Exercice du plan répondu : vider le cache routeur pour que le plan et le tableau de bord se mettent à jour tout de suite.
    revalidatePath("/plan");
    revalidatePath("/dashboard");
    return { correction };
  } catch (e) {
    return { error: e instanceof QuotaError ? "quota" : "failed" };
  }
}

export type MockState = { outcome?: MockOutcome; error?: true };

const answersSchema = z.record(z.string().max(64), z.string().max(6000));

// Sauvegarde automatique de la copie en cours (appelée par la copie, sans formulaire).
export async function saveDraftAction(attemptId: unknown, draft: unknown): Promise<boolean> {
  const { userId } = await requireUser();
  const id = idSchema.safeParse(attemptId);
  const d = draftSchema.safeParse(draft);
  if (!id.success || !d.success) return false;
  return saveDraft(userId, id.data, d.data);
}

export async function finishMockAction(attemptId: unknown, answers: unknown): Promise<MockState> {
  const { userId, locale } = await requireUser();
  const id = idSchema.safeParse(attemptId);
  const a = answersSchema.safeParse(answers);
  if (!id.success || !a.success) return { error: true };
  try {
    return { outcome: await submitMock(userId, id.data, a.data, locale) };
  } catch {
    return { error: true };
  }
}

// Incident pendant l'épreuve (collage, copie, sortie d'onglet, capture) : noté pour l'admin.
export async function reportIntegrityAction(attemptId: unknown, kind: unknown): Promise<boolean> {
  const { userId } = await requireUser();
  const id = idSchema.safeParse(attemptId);
  const k = integrityKind.safeParse(kind);
  if (!id.success || !k.success) return false;
  return recordIntegrity(userId, id.data, k.data).catch(() => false);
}

// Pause ou reprise de la copie : renvoie la nouvelle heure de fin, ou null si refusé (temps écoulé, copie rendue).
export async function pauseMockAction(attemptId: unknown, pause: unknown): Promise<{ deadline: string; paused: boolean; pauseLeftSec: number } | null> {
  const { userId } = await requireUser();
  const id = idSchema.safeParse(attemptId);
  if (!id.success || typeof pause !== "boolean") return null;
  try {
    const res = await setMockPause(userId, id.data, pause);
    return { ...res, deadline: res.deadline.toISOString() };
  } catch {
    return null;
  }
}

export async function selfAssessAction(attemptId: unknown, exerciseId: unknown, checked: unknown): Promise<{ score?: number; points?: number }> {
  const { userId } = await requireUser();
  const input = z.object({ attemptId: idSchema, exerciseId: idSchema, checked: z.array(z.string().max(32)).max(30) }).safeParse({ attemptId, exerciseId, checked });
  if (!input.success) return {};
  try {
    return await selfAssessEssay(userId, input.data.attemptId, input.data.exerciseId, input.data.checked);
  } catch {
    return {};
  }
}
