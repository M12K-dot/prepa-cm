import bcrypt from "bcryptjs";
import { z } from "zod";
import type { Prisma, Role } from "@prisma/client";
import { isClassName } from "@/lib/classes";
import { db } from "@/lib/db";

// Gestion des comptes par l'admin : liste avec niveau, coupure d'accès, formule offerte ou retirée.
// Chaque changement laisse une trace dans le journal d'audit.

export const USERS_PAGE_SIZE = 25;
const MAX_GRANT_DAYS = 366;

export const userFilterSchema = z.object({
  q: z.string().trim().max(120).optional().default(""),
  role: z.enum(["ALL", "STUDENT", "PARENT", "ADMIN"]).optional().default("ALL"),
  status: z.enum(["ALL", "ACTIVE", "SUSPENDED"]).optional().default("ALL"),
  page: z.coerce.number().int().min(1).max(10_000).optional().default(1),
});
export type UserFilter = z.infer<typeof userFilterSchema>;

export interface AdminUserRow {
  id: string;
  email: string;
  name: string | null;
  role: Role;
  createdAt: Date;
  suspendedAt: Date | null;
  className: string | null;
  series: string | null;
  targetExam: string | null;
  plan: { code: string; endsAt: Date; paid: boolean } | null;
  mastery: number | null; // moyenne 0..1 sur les notions travaillées
  topicsWorked: number;
  lastActivity: Date | null;
}

export async function listUsers(filter: UserFilter, now = new Date()): Promise<{ rows: AdminUserRow[]; total: number }> {
  const where: Prisma.UserWhereInput = {
    deletedAt: null,
    ...(filter.role !== "ALL" && { role: filter.role }),
    ...(filter.status === "SUSPENDED" && { suspendedAt: { not: null } }),
    ...(filter.status === "ACTIVE" && { suspendedAt: null }),
    ...(filter.q && {
      OR: [
        { email: { contains: filter.q, mode: "insensitive" } },
        { name: { contains: filter.q, mode: "insensitive" } },
        { profile: { pseudonym: { contains: filter.q, mode: "insensitive" } } },
      ],
    }),
  };
  const [total, users] = await Promise.all([
    db.user.count({ where }),
    db.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (filter.page - 1) * USERS_PAGE_SIZE,
      take: USERS_PAGE_SIZE,
      select: {
        id: true, email: true, name: true, role: true, createdAt: true, suspendedAt: true,
        profile: { select: { className: true, series: true, targetExam: true } },
        subscriptions: {
          where: { status: "ACTIVE", startsAt: { lte: now }, endsAt: { gt: now } },
          orderBy: [{ plan: { sortOrder: "desc" } }, { endsAt: "desc" }],
          take: 1,
          select: { planCode: true, endsAt: true, paymentId: true },
        },
      },
    }),
  ]);
  const ids = users.map((u) => u.id);
  const [mastery, activity] = await Promise.all([
    db.mastery.groupBy({ by: ["userId"], where: { userId: { in: ids } }, _avg: { score: true }, _count: { _all: true } }),
    db.attempt.groupBy({ by: ["userId"], where: { userId: { in: ids } }, _max: { answeredAt: true } }),
  ]);
  const masteryOf = new Map(mastery.map((m) => [m.userId, m]));
  const lastOf = new Map(activity.map((a) => [a.userId, a._max.answeredAt]));
  const rows = users.map((u) => {
    const m = masteryOf.get(u.id);
    const sub = u.subscriptions[0];
    return {
      id: u.id, email: u.email, name: u.name, role: u.role, createdAt: u.createdAt, suspendedAt: u.suspendedAt,
      className: u.profile?.className ?? null, series: u.profile?.series ?? null, targetExam: u.profile?.targetExam ?? null,
      plan: sub ? { code: sub.planCode, endsAt: sub.endsAt, paid: sub.paymentId != null } : null,
      mastery: m?._avg.score ?? null,
      topicsWorked: m?._count._all ?? 0,
      lastActivity: lastOf.get(u.id) ?? null,
    };
  });
  return { rows, total };
}

export class AdminUserError extends Error {
  constructor(readonly code: "not_found" | "self" | "admin_target" | "plan_unknown" | "email_taken" | "no_profile" | "exam_unknown") {
    super(code);
  }
}

// Un admin ne peut ni se couper lui-même ni couper un autre admin : on ne perd jamais tout accès à l'administration.
async function editableTarget(adminId: string, userId: string) {
  if (adminId === userId) throw new AdminUserError("self");
  const user = await db.user.findUnique({ where: { id: userId }, select: { id: true, role: true, deletedAt: true, suspendedAt: true } });
  if (!user || user.deletedAt) throw new AdminUserError("not_found");
  return user;
}

export async function setSuspended(adminId: string, userId: string, suspend: boolean, now = new Date()): Promise<void> {
  const user = await editableTarget(adminId, userId);
  if (suspend && user.role === "ADMIN") throw new AdminUserError("admin_target");
  if (Boolean(user.suspendedAt) === suspend) return;
  await db.$transaction([
    db.user.update({ where: { id: userId }, data: { suspendedAt: suspend ? now : null } }),
    db.auditLog.create({ data: { actorId: adminId, action: suspend ? "user_suspended" : "user_restored", target: userId } }),
  ]);
}

// Suppression d'un compte par l'admin (soft-delete) : accès coupé et données personnelles conservées
// (le compte disparaît des listes ; ses traces de paiement restent pour la comptabilité).
export async function deleteUser(adminId: string, userId: string, now = new Date()): Promise<void> {
  const user = await editableTarget(adminId, userId);
  if (user.role === "ADMIN") throw new AdminUserError("admin_target");
  await db.$transaction([
    db.user.update({ where: { id: userId }, data: { deletedAt: now, suspendedAt: user.suspendedAt ?? now } }),
    db.auditLog.create({ data: { actorId: adminId, action: "user_deleted", target: userId } }),
  ]);
}

export const roleSchema = z.object({ userId: z.string().min(1).max(64), role: z.enum(["STUDENT", "PARENT"]) });

// Bascule élève ⇄ parent. Un ancien profil élève reste en base (ignoré côté parent) ; un nouvel élève
// sans profil est renvoyé vers /onboarding à sa prochaine connexion. On ne touche jamais au rôle ADMIN.
export async function setUserRole(adminId: string, input: z.infer<typeof roleSchema>): Promise<void> {
  const user = await editableTarget(adminId, input.userId);
  if (user.role === "ADMIN") throw new AdminUserError("admin_target");
  if (user.role === input.role) return;
  await db.$transaction([
    db.user.update({ where: { id: input.userId }, data: { role: input.role } }),
    db.auditLog.create({ data: { actorId: adminId, action: "user_role_changed", target: input.userId, meta: { from: user.role, to: input.role } } }),
  ]);
}

export const grantSchema = z.object({
  userId: z.string().min(1).max(64),
  planCode: z.string().min(2).max(32),
  days: z.coerce.number().int().min(1).max(MAX_GRANT_DAYS),
});

// Formule offerte : un abonnement sans paiement, qui s'ajoute aux autres ; la formule la plus haute l'emporte.
export async function grantPlan(adminId: string, input: z.infer<typeof grantSchema>, now = new Date()): Promise<void> {
  await editableTarget(adminId, input.userId);
  const plan = await db.plan.findUnique({ where: { code: input.planCode }, select: { code: true, priceXaf: true } });
  if (!plan || plan.priceXaf === 0) throw new AdminUserError("plan_unknown");
  const endsAt = new Date(now.getTime() + input.days * 86_400_000);
  await db.$transaction([
    db.subscription.create({ data: { userId: input.userId, planCode: plan.code, status: "ACTIVE", startsAt: now, endsAt } }),
    db.auditLog.create({ data: { actorId: adminId, action: "plan_granted", target: input.userId, meta: { planCode: plan.code, days: input.days } } }),
  ]);
}

export const levelSchema = z.object({
  userId: z.string().min(1).max(64),
  targetExam: z.string().min(2).max(40),
  className: z.string().trim().refine((v) => v === "" || isClassName(v)).optional().default(""),
});

// Classe et niveau d'un élève corrigés par l'admin : l'examen visé fixe le sous-système, la série et la date d'examen.
export async function setStudentLevel(adminId: string, input: z.infer<typeof levelSchema>): Promise<void> {
  await editableTarget(adminId, input.userId);
  const [profile, exam] = await Promise.all([
    db.studentProfile.findUnique({ where: { userId: input.userId }, select: { targetExam: true, className: true } }),
    db.exam.findUnique({ where: { code: input.targetExam }, select: { code: true, track: true, series: true, date: true } }),
  ]);
  if (!profile) throw new AdminUserError("no_profile");
  if (!exam) throw new AdminUserError("exam_unknown");
  const className = input.className || null;
  await db.$transaction([
    db.studentProfile.update({ where: { userId: input.userId }, data: { targetExam: exam.code, track: exam.track, series: exam.series, className, examDate: exam.date } }),
    db.auditLog.create({ data: { actorId: adminId, action: "student_level_changed", target: input.userId, meta: { from: { targetExam: profile.targetExam, className: profile.className }, to: { targetExam: exam.code, className } } } }),
  ]);
}

export const createUserSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().email().max(254),
  role: z.enum(["STUDENT", "PARENT"]),
  password: z.string().min(8).max(200),
});

// Compte créé par l'admin (ex. élève sans smartphone inscrit au guichet). Pas de consentement à sa place :
// à la première connexion, l'utilisateur complète ses infos et consent lui-même (/consent).
export async function createUserByAdmin(adminId: string, input: z.infer<typeof createUserSchema>): Promise<string> {
  if (await db.user.findUnique({ where: { email: input.email }, select: { id: true } })) throw new AdminUserError("email_taken");
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await db.$transaction(async (tx) => {
    const created = await tx.user.create({ data: { name: input.name, email: input.email, role: input.role, passwordHash } });
    await tx.auditLog.create({ data: { actorId: adminId, action: "user_created_by_admin", target: created.id, meta: { role: input.role } } });
    return created;
  });
  return user.id;
}

// Retire toutes les formules en cours, payées ou offertes : l'élève repasse en formule gratuite.
export async function revokePlans(adminId: string, userId: string, now = new Date()): Promise<number> {
  await editableTarget(adminId, userId);
  const [res] = await db.$transaction([
    db.subscription.updateMany({ where: { userId, status: "ACTIVE", endsAt: { gt: now } }, data: { status: "CANCELLED" } }),
    db.auditLog.create({ data: { actorId: adminId, action: "plans_revoked", target: userId } }),
  ]);
  return res.count;
}
