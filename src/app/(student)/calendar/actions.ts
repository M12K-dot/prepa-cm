"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { addEvent, deleteEvent, eventSchema, TooManyEvents } from "@/server/calendar";
import { requireUser } from "@/server/session";

export async function addEventAction(form: FormData): Promise<void> {
  const { userId } = await requireUser();
  const parsed = eventSchema.safeParse({ kind: form.get("kind"), title: form.get("title"), date: form.get("date") });
  if (!parsed.success) redirect("/calendar?error=invalid");
  try {
    await addEvent(userId, parsed.data);
  } catch (e) {
    if (e instanceof TooManyEvents) redirect("/calendar?error=full");
    throw e;
  }
  revalidatePath("/calendar");
  redirect("/calendar");
}

export async function deleteEventAction(form: FormData): Promise<void> {
  const { userId } = await requireUser();
  const id = z.string().min(1).max(64).safeParse(form.get("id"));
  if (id.success) await deleteEvent(userId, id.data);
  revalidatePath("/calendar");
}
