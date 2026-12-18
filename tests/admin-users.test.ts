// Gestion des comptes par l'admin : coupure d'accès, formule offerte, retrait, garde-fous. Prérequis : base migrée et seed chargé.
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { currentPlan } from "@/server/billing";
import bcrypt from "bcryptjs";
import { AccountLinkRefused, assertLinkAllowed } from "@/lib/account-link";
import { AdminUserError, createUserByAdmin, createUserSchema, grantPlan, listUsers, revokePlans, setStudentLevel, setSuspended, userFilterSchema } from "@/server/users-admin";

describe.skipIf(!process.env.DATABASE_URL)("admin : comptes", () => {
  const ids: string[] = [];
  const newUser = async (role: "STUDENT" | "ADMIN" = "STUDENT") => {
    const u = await db.user.create({ data: { email: `adm-${randomUUID()}@prepa.test`, name: "Test Admin", role, consentAt: new Date() } });
    ids.push(u.id);
    return u;
  };
  afterAll(async () => {
    await db.auditLog.deleteMany({ where: { OR: [{ actorId: { in: ids } }, { target: { in: ids } }] } });
    await db.user.deleteMany({ where: { id: { in: ids } } });
  });

  it("coupe puis rétablit l'accès, avec trace dans le journal", async () => {
    const admin = await newUser("ADMIN");
    const student = await newUser();
    await setSuspended(admin.id, student.id, true);
    expect((await db.user.findUniqueOrThrow({ where: { id: student.id } })).suspendedAt).not.toBeNull();
    const { rows } = await listUsers(userFilterSchema.parse({ q: student.email, status: "SUSPENDED" }));
    expect(rows.map((r) => r.id)).toEqual([student.id]);
    await setSuspended(admin.id, student.id, false);
    expect((await db.user.findUniqueOrThrow({ where: { id: student.id } })).suspendedAt).toBeNull();
    const actions = (await db.auditLog.findMany({ where: { target: student.id }, orderBy: { createdAt: "asc" } })).map((a) => a.action);
    expect(actions).toEqual(["user_suspended", "user_restored"]);
  });

  it("refuse de couper son propre compte ou un autre admin", async () => {
    const admin = await newUser("ADMIN");
    const other = await newUser("ADMIN");
    await expect(setSuspended(admin.id, admin.id, true)).rejects.toMatchObject({ code: "self" });
    await expect(setSuspended(admin.id, other.id, true)).rejects.toBeInstanceOf(AdminUserError);
  });

  it("offre une formule payante puis la retire", async () => {
    const admin = await newUser("ADMIN");
    const student = await newUser();
    const paid = await db.plan.findFirstOrThrow({ where: { priceXaf: { gt: 0 }, active: true }, orderBy: { sortOrder: "desc" } });
    await grantPlan(admin.id, { userId: student.id, planCode: paid.code, days: 30 });
    expect((await currentPlan(student.id)).plan.code).toBe(paid.code);
    const { rows } = await listUsers(userFilterSchema.parse({ q: student.email }));
    expect(rows[0].plan).toMatchObject({ code: paid.code, paid: false });
    expect(await revokePlans(admin.id, student.id)).toBe(1);
    expect((await currentPlan(student.id)).plan.code).toBe("FREE");
  });

  it("crée un compte sans consentement, refuse un e-mail déjà pris", async () => {
    const admin = await newUser("ADMIN");
    const email = `cree-${randomUUID()}@prepa.test`;
    const id = await createUserByAdmin(admin.id, createUserSchema.parse({ name: "Élève Guichet", email: email.toUpperCase(), role: "STUDENT", password: "Provisoire-123" }));
    ids.push(id);
    const u = await db.user.findUniqueOrThrow({ where: { id } });
    expect(u).toMatchObject({ email, role: "STUDENT", consentAt: null });
    expect(await bcrypt.compare("Provisoire-123", u.passwordHash!)).toBe(true);
    expect(await db.auditLog.count({ where: { action: "user_created_by_admin", target: id } })).toBe(1);
    await expect(createUserByAdmin(admin.id, { name: "Doublon", email, role: "PARENT", password: "Provisoire-123" })).rejects.toMatchObject({ code: "email_taken" });
  });

  it("refuse de rattacher un Google d'un autre e-mail", async () => {
    const student = await newUser();
    const token = (claims: object) => `x.${Buffer.from(JSON.stringify(claims)).toString("base64url")}.y`;
    const account = (id_token: string) => ({ userId: student.id, type: "oidc" as const, provider: "google", providerAccountId: "1", id_token });
    await expect(assertLinkAllowed(account(token({ email: "pirate@gmail.com", email_verified: true })))).rejects.toBeInstanceOf(AccountLinkRefused);
    await expect(assertLinkAllowed(account(token({ email: student.email, email_verified: false })))).rejects.toBeInstanceOf(AccountLinkRefused);
    await expect(assertLinkAllowed(account(token({ email: student.email.toUpperCase(), email_verified: true })))).resolves.toBeUndefined();
  });

  it("change la classe et l'examen visé d'un élève, avec trace", async () => {
    const admin = await newUser("ADMIN");
    const student = await newUser();
    await expect(setStudentLevel(admin.id, { userId: student.id, targetExam: "BEPC", className: "3e" })).rejects.toMatchObject({ code: "no_profile" });
    await db.studentProfile.create({ data: { userId: student.id, track: "BEPC", className: "3e", targetExam: "BEPC", pseudonym: `lvl-${student.id}`, parentCode: `L${student.id.slice(-10)}` } });
    const exam = await db.exam.findFirstOrThrow({ where: { code: { not: "BEPC" } } });
    await setStudentLevel(admin.id, { userId: student.id, targetExam: exam.code, className: "Tle C" });
    expect(await db.studentProfile.findUniqueOrThrow({ where: { userId: student.id } })).toMatchObject({ targetExam: exam.code, track: exam.track, series: exam.series, className: "Tle C" });
    expect(await db.auditLog.count({ where: { action: "student_level_changed", target: student.id } })).toBe(1);
    await expect(setStudentLevel(admin.id, { userId: student.id, targetExam: "NOPE", className: "" })).rejects.toMatchObject({ code: "exam_unknown" });
  });

  it("refuse d'offrir la formule gratuite ou une formule inconnue", async () => {
    const admin = await newUser("ADMIN");
    const student = await newUser();
    await expect(grantPlan(admin.id, { userId: student.id, planCode: "FREE", days: 30 })).rejects.toMatchObject({ code: "plan_unknown" });
    await expect(grantPlan(admin.id, { userId: student.id, planCode: "NOPE", days: 30 })).rejects.toMatchObject({ code: "plan_unknown" });
  });
});
