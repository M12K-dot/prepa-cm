import type { Role } from "@prisma/client";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import type { Locale } from "./exercise-view";
import { recordSecurityEvent } from "./security";

// Toute page ou action connectée passe par ici : pas de session, pas d'accès.
// Le jeton JWT survit à la suppression du compte : on vérifie donc que le compte existe encore.
export async function requireUser(): Promise<{ userId: string; role: Role; locale: Locale }> {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const user = await db.user.findUnique({ where: { id: session.user.id }, select: { deletedAt: true, suspendedAt: true, role: true, consentAt: true } });
  if (!user || user.deletedAt) redirect("/login");
  // Accès coupé par un admin : la session encore valide ne donne plus rien.
  if (user.suspendedAt) redirect("/login?suspended=1");
  // Nouveau compte Google : consentement explicite demandé une fois avant tout accès.
  if (!user.consentAt) redirect("/consent");
  const locale = (await getLocale()) === "en" ? "en" : "fr";
  return { userId: session.user.id, role: user.role, locale };
}

// Layout et page appellent tous deux requireRole : une seule ligne de journal par requête.
const logAdminDenied = cache(async (userId: string) => recordSecurityEvent("ADMIN_DENIED", await headers(), { userId }));

// Espaces parent et admin : un autre rôle est renvoyé vers son propre tableau de bord.
export async function requireRole(role: Role): Promise<{ userId: string; locale: Locale }> {
  const u = await requireUser();
  if (u.role !== role) {
    // Un élève ou un parent sur une page admin : tentative notée dans « Intrusions ».
    if (role === "ADMIN") await logAdminDenied(u.userId);
    redirect("/dashboard");
  }
  return u;
}
