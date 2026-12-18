"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { secretSchema, setSecret } from "@/server/settings";
import { deleteAttemptAudio } from "@/server/mock-audio";
import { z } from "zod";
import { planSchema, updatePlan } from "@/server/admin";
import { retryDeadJob } from "@/server/monitoring";
import { requireRole } from "@/server/session";
import { kickJobs } from "@/server/worker";
import { AdminUserError, createUserByAdmin, createUserSchema, deleteUser, grantPlan, grantSchema, levelSchema, revokePlans, roleSchema, setStudentLevel, setSuspended, setUserRole } from "@/server/users-admin";

export type CreateUserState = { ok?: true; error?: "invalid" | "email_taken"; fields?: string[] } | undefined;

// Crée un compte élève ou parent avec un mot de passe provisoire donné par l'admin.
export async function createUserAction(_prev: CreateUserState, form: FormData): Promise<CreateUserState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const input = createUserSchema.safeParse({ name: form.get("name"), email: form.get("email"), role: form.get("role"), password: form.get("password") });
  if (!input.success) return { error: "invalid", fields: [...new Set(input.error.issues.map((i) => String(i.path[0])))] };
  try {
    await createUserByAdmin(adminId, input.data);
  } catch (e) {
    if (e instanceof AdminUserError && e.code === "email_taken") return { error: "email_taken" };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: true };
}

export type PlanState = { ok?: true; error?: "invalid" | "price"; fields?: string[] } | undefined;

// Réglage complet d'une formule : noms, accroche, prix, limites, options, avantages en plus, visibilité.
export async function updatePlanAction(_prev: PlanState, form: FormData): Promise<PlanState> {
  const { userId } = await requireRole("ADMIN");
  const on = (k: string) => form.get(k) === "on";
  const input = planSchema.safeParse({
    code: form.get("code"), nameFr: form.get("nameFr"), nameEn: form.get("nameEn"), pitchFr: form.get("pitchFr"), pitchEn: form.get("pitchEn"),
    priceXaf: form.get("priceXaf"), dailyExerciseCap: form.get("dailyExerciseCap"), monthlyMockCap: form.get("monthlyMockCap"),
    offlineEnabled: on("offlineEnabled"), parentDashboard: on("parentDashboard"), recommended: on("recommended"), active: on("active"),
    extrasFr: form.get("extrasFr") ?? "", extrasEn: form.get("extrasEn") ?? "",
  });
  if (!input.success) return { error: "invalid", fields: [...new Set(input.error.issues.map((i) => String(i.path[0])))] };
  try {
    await updatePlan(userId, input.data);
  } catch (e) {
    if (e instanceof Error && e.message === "plan_price_invalid") return { error: "price" };
    throw e;
  }
  revalidatePath("/admin", "layout");
  revalidatePath("/pricing");
  revalidatePath("/");
  return { ok: true };
}

const jobIdSchema = z.string().min(1).max(64);

// Relance une tâche DEAD puis lance la file tout de suite (après la réponse).
export async function retryJobAction(form: FormData): Promise<void> {
  const { userId } = await requireRole("ADMIN");
  const id = jobIdSchema.safeParse(form.get("jobId"));
  if (!id.success) return;
  if (await retryDeadJob(userId, id.data)) kickJobs();
  revalidatePath("/admin", "layout");
}

// Enregistre une clé SasPay saisie à l'écran : active tout de suite, sans redéploiement.
export async function saveSecretAction(form: FormData): Promise<void> {
  const { userId } = await requireRole("ADMIN");
  const input = secretSchema.safeParse({ key: form.get("key"), value: form.get("value") });
  if (!input.success) redirect("/admin/payments?error=1");
  await setSecret(userId, input.data);
  revalidatePath("/admin/payments");
  redirect("/admin/payments?ok=1");
}

// Supprime tout l'enregistrement micro d'une copie (sinon effacé seul après 30 jours).
export async function deleteAudioAction(form: FormData): Promise<void> {
  const { userId } = await requireRole("ADMIN");
  const id = jobIdSchema.safeParse(form.get("attemptId"));
  if (!id.success) return;
  await deleteAttemptAudio(userId, id.data);
  revalidatePath("/admin/intrusions");
}

const userIdSchema = z.string().min(1).max(64);

export type UserActionState = { ok?: "suspended" | "restored" | "granted" | "revoked" | "level" | "deleted" | "role"; error?: AdminUserError["code"] | "invalid" } | undefined;

// Supprime un compte (soft-delete) : accès coupé, le compte disparaît des listes.
export async function deleteUserAction(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const id = userIdSchema.safeParse(form.get("userId"));
  if (!id.success) return { error: "invalid" };
  try {
    await deleteUser(adminId, id.data);
  } catch (e) {
    if (e instanceof AdminUserError) return { error: e.code };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: "deleted" };
}

// Bascule le rôle d'un compte entre élève et parent.
export async function setRoleAction(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const input = roleSchema.safeParse({ userId: form.get("userId"), role: form.get("role") });
  if (!input.success) return { error: "invalid" };
  try {
    await setUserRole(adminId, input.data);
  } catch (e) {
    if (e instanceof AdminUserError) return { error: e.code };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: "role" };
}

// Coupe ou rétablit l'accès d'un compte. La session ouverte de l'élève tombe à sa prochaine page.
export async function suspendUserAction(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const id = userIdSchema.safeParse(form.get("userId"));
  if (!id.success) return { error: "invalid" };
  const suspend = form.get("suspend") === "1";
  try {
    await setSuspended(adminId, id.data, suspend);
  } catch (e) {
    if (e instanceof AdminUserError) return { error: e.code };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: suspend ? "suspended" : "restored" };
}

// Donne une formule payante pour N jours, sans paiement (formule offerte).
export async function grantPlanAction(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const input = grantSchema.safeParse({ userId: form.get("userId"), planCode: form.get("planCode"), days: form.get("days") });
  if (!input.success) return { error: "invalid" };
  try {
    await grantPlan(adminId, input.data);
  } catch (e) {
    if (e instanceof AdminUserError) return { error: e.code };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: "granted" };
}

// Retire toutes les formules en cours : l'élève repasse en formule gratuite.
export async function revokePlansAction(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const id = userIdSchema.safeParse(form.get("userId"));
  if (!id.success) return { error: "invalid" };
  try {
    await revokePlans(adminId, id.data);
  } catch (e) {
    if (e instanceof AdminUserError) return { error: e.code };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: "revoked" };
}

// Corrige la classe et l'examen visé (niveau) d'un élève.
export async function setLevelAction(_prev: UserActionState, form: FormData): Promise<UserActionState> {
  const { userId: adminId } = await requireRole("ADMIN");
  const input = levelSchema.safeParse({ userId: form.get("userId"), targetExam: form.get("targetExam"), className: form.get("className") ?? "" });
  if (!input.success) return { error: "invalid" };
  try {
    await setStudentLevel(adminId, input.data);
  } catch (e) {
    if (e instanceof AdminUserError) return { error: e.code };
    throw e;
  }
  revalidatePath("/admin/users");
  return { ok: "level" };
}
