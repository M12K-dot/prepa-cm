"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { signOut } from "@/auth";
import { toE164Cameroon } from "@/lib/format";
import { log } from "@/lib/log";
import { rateLimit, RateLimitError } from "@/lib/rate-limit";
import { accountInfo, checkPassword, deleteAccount, savePhone, setDeviceOptIn } from "@/server/account";
import { regenerateParentCode, unlinkParent } from "@/server/parent";
import { confirmPhone, startPhoneVerification } from "@/server/phone";
import { requireUser } from "@/server/session";

// Accord appareil donné ou retiré à tout moment ; retiré = relevés effacés.
export async function deviceOptInAction(form: FormData): Promise<void> {
  const { userId } = await requireUser();
  await setDeviceOptIn(userId, form.get("optIn") === "on");
  revalidatePath("/account");
}

export type PhoneState =
  | { ok?: true; pending?: { phone: string; reminders: boolean }; error?: "invalid" | "rateLimited" | "sendFailed" | "codeWrong" | "codeExpired" | "codeLocked"; verified?: true }
  | undefined;

// Numéro vide : effacé tout de suite. Même numéro déjà vérifié : seul le choix des rappels change.
// Nouveau numéro : un code est envoyé, rien n'est enregistré avant sa saisie.
export async function savePhoneAction(_prev: PhoneState, form: FormData): Promise<PhoneState> {
  const { userId, locale } = await requireUser();
  if (!(await rateLimit(`account:phone:${userId}`, 10, 3600)).ok) return { error: "rateLimited" };
  const input = z.object({ phone: z.string().trim().max(30), reminders: z.literal("on").optional() }).safeParse({ phone: form.get("phone") ?? "", reminders: form.get("reminders") ?? undefined });
  if (!input.success) return { error: "invalid" };
  const reminders = input.data.reminders === "on";
  if (!input.data.phone) {
    await savePhone(userId, null, false);
    return { ok: true };
  }
  const phone = toE164Cameroon(input.data.phone);
  if (!phone) return { error: "invalid" };
  if ((await accountInfo(userId)).phone === phone) {
    await savePhone(userId, phone, reminders);
    return { ok: true };
  }
  try {
    await startPhoneVerification(userId, phone, locale === "en" ? "en" : "fr");
  } catch (e) {
    if (e instanceof RateLimitError) return { error: "rateLimited" };
    log.warn("phone_otp_send_failed", { userId, error: e });
    return { error: "sendFailed" };
  }
  return { pending: { phone, reminders } };
}

export async function confirmPhoneAction(prev: PhoneState, form: FormData): Promise<PhoneState> {
  const { userId } = await requireUser();
  const pending = prev?.pending;
  if (!pending) return undefined;
  if (!(await rateLimit(`account:phone:confirm:${userId}`, 20, 3600)).ok) return { pending, error: "rateLimited" };
  const code = String(form.get("code") ?? "").replace(/\s/g, "").slice(0, 6);
  const result = await confirmPhone(userId, code, pending.reminders);
  if (result === "ok") {
    revalidatePath("/account");
    return { verified: true };
  }
  const error = result === "wrong" ? "codeWrong" : result === "expired" ? "codeExpired" : "codeLocked";
  return { pending, error };
}

export async function unlinkParentAction(form: FormData): Promise<void> {
  const { userId } = await requireUser();
  const parentId = z.string().min(1).max(64).safeParse(form.get("parentId"));
  if (!parentId.success) return;
  if (!(await rateLimit(`account:unlink:${userId}`, 20, 3600)).ok) return;
  await unlinkParent(userId, parentId.data);
  revalidatePath("/account");
}

export async function regenerateCodeAction(): Promise<void> {
  const { userId } = await requireUser();
  if (!(await rateLimit(`account:code:${userId}`, 5, 3600)).ok) return;
  await regenerateParentCode(userId);
  revalidatePath("/account");
}

export type DeleteState = { error?: "mismatch" | "password" | "rateLimited" } | undefined;

export async function deleteAccountAction(_prev: DeleteState, form: FormData): Promise<DeleteState> {
  const { userId } = await requireUser();
  if (!(await rateLimit(`account:delete:${userId}`, 5, 3600)).ok) return { error: "rateLimited" };
  const { email } = await accountInfo(userId);
  // Ressaisie de l'e-mail (évite l'erreur) et du mot de passe (une session oubliée ne suffit pas) : action irréversible.
  if (String(form.get("email") ?? "").trim().toLowerCase() !== email.toLowerCase()) return { error: "mismatch" };
  if (!(await checkPassword(userId, String(form.get("password") ?? "")))) return { error: "password" };
  await deleteAccount(userId);
  await signOut({ redirectTo: "/?deleted=1" });
}
