"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { QuotaError } from "@/server/billing";
import type { Correction, PublicExercise } from "@/server/exercise-view";
import { answerLessonActivity, answerPractice, answerSchema, extraExercises, finishLesson, progressSchema, saveLessonProgress, type LessonOutcome } from "@/server/learn";
import { reviewFlashcard } from "@/server/revision";
import { requireUser } from "@/server/session";

const idSchema = z.string().min(1).max(64);
const codeSchema = z.string().regex(/^[A-Z0-9_.-]{2,60}$/);

export type AnswerResult = { correction?: Correction; error?: "failed" | "quota" };

// Activité d'un cours (exemples guidés, exercices, évaluation finale).
export async function answerLessonAction(input: unknown): Promise<AnswerResult> {
  const { userId } = await requireUser();
  const parsed = answerSchema.safeParse(input);
  if (!parsed.success || !parsed.data.answer.trim()) return { error: "failed" };
  try {
    return { correction: await answerLessonActivity(userId, parsed.data) };
  } catch {
    return { error: "failed" };
  }
}

export async function finishLessonAction(lessonId: unknown): Promise<{ outcome?: LessonOutcome; error?: "incomplete" | "failed" }> {
  const { userId, locale } = await requireUser();
  const id = idSchema.safeParse(lessonId);
  if (!id.success) return { error: "failed" };
  try {
    const outcome = await finishLesson(userId, id.data, locale);
    // Progression écrite : vider le cache routeur pour que la liste des cours, le plan et le tableau de bord se mettent à jour tout de suite.
    revalidatePath("/learn", "layout");
    revalidatePath("/plan");
    revalidatePath("/dashboard");
    return { outcome };
  } catch (e) {
    return { error: e instanceof Error && e.message === "quiz_incomplete" ? "incomplete" : "failed" };
  }
}

// Reprise, notes, surlignages, favori : sauvegardés en continu (le client garde une copie si le réseau tombe).
export async function saveProgressAction(lessonId: unknown, patch: unknown): Promise<boolean> {
  const { userId } = await requireUser();
  const id = idSchema.safeParse(lessonId);
  const p = progressSchema.safeParse(patch);
  if (!id.success || !p.success) return false;
  return saveLessonProgress(userId, id.data, p.data).then(() => true, () => false);
}

export async function extraExercisesAction(topicCode: unknown, difficulty: unknown): Promise<PublicExercise[]> {
  const { userId, locale } = await requireUser();
  const code = codeSchema.safeParse(topicCode);
  const d = z.number().int().min(1).max(5).safeParse(difficulty);
  if (!code.success || !d.success) return [];
  return extraExercises(userId, code.data, d.data, locale).catch(() => []);
}

// Exercice complémentaire tiré de la banque : compte dans le quota du jour.
export async function answerPracticeAction(input: unknown): Promise<AnswerResult> {
  const { userId, locale } = await requireUser();
  const parsed = answerSchema.safeParse(input);
  if (!parsed.success || !parsed.data.answer.trim()) return { error: "failed" };
  try {
    return { correction: await answerPractice(userId, parsed.data, locale) };
  } catch (e) {
    return { error: e instanceof QuotaError ? "quota" : "failed" };
  }
}

export async function reviewCardAction(cardKey: unknown, knew: unknown): Promise<boolean> {
  const { userId } = await requireUser();
  const key = z.string().max(80).safeParse(cardKey);
  if (!key.success || typeof knew !== "boolean") return false;
  return reviewFlashcard(userId, key.data, knew).then(() => true, () => false);
}
