import { randomUUID } from "node:crypto";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { currentPlan } from "@/server/billing";
import { toPublic } from "@/server/exercise-view";
import { requireUser } from "@/server/session";
import { PracticeForm } from "../../forms";

export default async function PracticePage({ params }: { params: Promise<{ taskId: string }> }) {
  const { taskId } = await params;
  const { userId, locale } = await requireUser();
  // La tâche doit appartenir à l'élève connecté.
  const task = await db.planTask.findFirst({ where: { id: taskId.slice(0, 64), plan: { userId } }, include: { exercise: true, topic: true } });
  if (!task?.exercise) notFound();
  const [t, { plan }] = await Promise.all([getTranslations("practice"), currentPlan(userId)]);
  const exercise = toPublic(task.exercise, locale);
  return (
    <>
      <h1 className="text-xl font-bold">{t("title", { topic: locale === "en" ? task.topic.nameEn : task.topic.nameFr })}</h1>
      <p className="text-sm text-slate-500">{t("difficulty", { d: exercise.difficulty })}</p>
      <PracticeForm taskId={task.id} clientId={randomUUID()} exercise={exercise} offlineUserId={plan.offlineEnabled ? userId : undefined} />
    </>
  );
}
