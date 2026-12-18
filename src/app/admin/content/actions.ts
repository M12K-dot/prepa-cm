"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { lessonFilterSchema, publishFiltered, saveEditedLesson, transitionLesson, transitionSchema } from "@/server/content-admin";
import { requireRole } from "@/server/session";

export type TransitionState = { ok?: true; error?: "invalid" | "refused" } | undefined;

// Passage d'un statut à l'autre (vérification, validation pédagogique, publication…), noté dans le journal d'audit.
export async function transitionAction(_prev: TransitionState, form: FormData): Promise<TransitionState> {
  const { userId } = await requireRole("ADMIN");
  const input = transitionSchema.safeParse({ lessonId: form.get("lessonId"), to: form.get("to"), note: form.get("note") || undefined });
  if (!input.success) return { error: "invalid" };
  try {
    await transitionLesson(userId, input.data);
  } catch {
    return { error: "refused" };
  }
  revalidatePath("/admin/content", "layout");
  revalidatePath("/learn", "layout");
  return { ok: true };
}

// Publie d'un coup les leçons du filtre en cours qui ne sont pas encore publiées.
export async function publishFilteredAction(form: FormData): Promise<void> {
  const { userId } = await requireRole("ADMIN");
  const filter = lessonFilterSchema.safeParse({ status: form.get("status") || undefined, exam: form.get("exam") || undefined, subject: form.get("subject") || undefined });
  if (!filter.success) return;
  await publishFiltered(userId, filter.data);
  revalidatePath("/admin/content", "layout");
  revalidatePath("/learn", "layout");
}

export type EditState = { ok?: true; errors?: string[] } | undefined;

export async function saveLessonAction(_prev: EditState, form: FormData): Promise<EditState> {
  const { userId } = await requireRole("ADMIN");
  const id = z.string().min(1).max(64).safeParse(form.get("lessonId"));
  const json = z.string().min(2).max(400_000).safeParse(form.get("json"));
  if (!id.success || !json.success) return { errors: ["Formulaire invalide"] };
  const { errors } = await saveEditedLesson(userId, id.data, json.data);
  if (errors.length) return { errors };
  revalidatePath("/admin/content", "layout");
  revalidatePath("/learn", "layout");
  return { ok: true };
}
