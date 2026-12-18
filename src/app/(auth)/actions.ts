"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { z } from "zod";
import { auth, signIn, signOut } from "@/auth";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";

const authErrorOf = (code?: string) => (code === "rate_limited" ? "rateLimited" : code === "suspended" ? "suspended" : "credentials");

export type FormState = { error?: "invalid" | "consent" | "exists" | "credentials" | "rateLimited" | "suspended"; fields?: string[] } | undefined;

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(8).max(200),
  role: z.enum(["STUDENT", "PARENT"]),
  consent: z.literal("on"),
});

async function clientIp(): Promise<string> {
  return (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

export async function registerAction(_prev: FormState, form: FormData): Promise<FormState> {
  const raw = Object.fromEntries(form);
  if (raw.consent !== "on") return { error: "consent" };
  const parsed = registerSchema.safeParse(raw);
  // Champs fautifs renvoyés pour que l'élève sache quoi corriger.
  if (!parsed.success) return { error: "invalid", fields: [...new Set(parsed.error.issues.map((i) => String(i.path[0])))] };
  if (!(await rateLimit(`register:ip:${await clientIp()}`, 10, 3600)).ok) return { error: "rateLimited" };

  const { name, email, password, role } = parsed.data;
  if (await db.user.findUnique({ where: { email } })) return { error: "exists" };
  await db.user.create({
    data: { name, email, role, passwordHash: await bcrypt.hash(password, 12), consentAt: new Date(), deviceOptIn: raw.deviceOptIn === "on", locale: (await headers()).get("accept-language")?.startsWith("en") ? "en" : "fr" },
  });
  return loginAction(undefined, form);
}

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  try {
    await signIn("credentials", { email: form.get("email"), password: form.get("password"), redirectTo: "/dashboard" });
  } catch (e) {
    if (e instanceof AuthError) return { error: authErrorOf((e as AuthError & { code?: string }).code) };
    throw e; // redirection Next.js
  }
}

// Sans case à cocher : un nouveau compte Google donne ses infos et son consentement à l'étape /consent (requireUser y renvoie).
// Toute session ouverte est fermée avant : sinon Auth.js rattache le compte Google au compte déjà connecté (ex. l'admin).
export async function googleAction(): Promise<void> {
  if ((await auth())?.user) await signOut({ redirect: false });
  await signIn("google", { redirectTo: "/dashboard" });
}

const completeSchema = z.object({
  name: z.string().trim().min(2).max(80),
  role: z.enum(["STUDENT", "PARENT"]),
  consent: z.literal("on"),
});

// Premier passage d'un compte Google ou créé par l'admin : nom, rôle et consentement.
// Le rôle choisi ne s'applique jamais à un compte admin.
export async function consentAction(_prev: FormState, form: FormData): Promise<FormState> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const parsed = completeSchema.safeParse({ name: form.get("name"), role: form.get("role"), consent: form.get("consent") ?? undefined });
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => String(i.path[0])))];
    return fields.length === 1 && fields[0] === "consent" ? { error: "consent" } : { error: "invalid", fields };
  }
  const user = await db.user.findUnique({ where: { id: session.user.id }, select: { role: true, consentAt: true, deletedAt: true } });
  if (!user || user.deletedAt) redirect("/login");
  if (!user.consentAt) {
    await db.user.update({
      where: { id: session.user.id },
      data: { name: parsed.data.name, consentAt: new Date(), deviceOptIn: form.get("deviceOptIn") === "on", ...(user.role !== "ADMIN" && { role: parsed.data.role }) },
    });
  }
  redirect("/dashboard");
}

export async function setLocaleAction(form: FormData): Promise<void> {
  const locale = form.get("locale") === "en" ? "en" : "fr";
  const { cookies } = await import("next/headers");
  (await cookies()).set("locale", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
}
