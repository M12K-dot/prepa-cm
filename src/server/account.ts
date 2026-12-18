import bcrypt from "bcryptjs";
import { decrypt, encrypt } from "@/lib/crypto";
import { db } from "@/lib/db";

// Droits sur les données personnelles (loi camerounaise, RGPD) : consulter, exporter, supprimer.

export async function accountInfo(userId: string) {
  const { phoneEnc, phonePendingEnc, ...user } = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: { name: true, email: true, role: true, phoneEnc: true, phonePendingEnc: true, remindersOptIn: true, deviceOptIn: true, consentAt: true, profile: { select: { parentCode: true, pseudonym: true } } },
  });
  return { ...user, phone: phoneEnc ? decrypt(phoneEnc) : null, phonePending: phonePendingEnc ? decrypt(phonePendingEnc) : null };
}

// phone en E.164 déjà vérifié par code (voir phone.ts) ; null = effacer le numéro (et donc les rappels).
export async function savePhone(userId: string, phone: string | null, remindersOptIn: boolean): Promise<void> {
  await db.user.update({
    where: { id: userId },
    data: { phoneEnc: phone ? encrypt(phone) : null, remindersOptIn: phone ? remindersOptIn : false },
  });
}

// Accord appareil retiré : les relevés déjà faits sont effacés aussitôt.
export async function setDeviceOptIn(userId: string, optIn: boolean): Promise<void> {
  await db.$transaction([
    db.user.update({ where: { id: userId }, data: { deviceOptIn: optIn } }),
    ...(optIn ? [] : [db.deviceSnapshot.deleteMany({ where: { userId } })]),
  ]);
}

// Compte avec mot de passe : il est redemandé avant une action irréversible. Compte Google seul : pas de mot de passe.
export async function checkPassword(userId: string, password: string): Promise<boolean> {
  const { passwordHash } = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { passwordHash: true } });
  if (!passwordHash) return true;
  return password.length > 0 && password.length <= 200 && bcrypt.compare(password, passwordHash);
}

export async function hasPassword(userId: string): Promise<boolean> {
  return !!(await db.user.findUniqueOrThrow({ where: { id: userId }, select: { passwordHash: true } })).passwordHash;
}

// Export complet et lisible par une machine (JSON). Ni mot de passe haché ni jeton.
export async function exportUserData(userId: string) {
  const { phoneEnc, ...user } = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: {
      id: true, email: true, name: true, role: true, locale: true, phoneEnc: true, consentAt: true, marketingOptIn: true, remindersOptIn: true, deviceOptIn: true, createdAt: true,
      profile: true,
      childrenLinks: { select: { childId: true, createdAt: true } },
      parentLinks: { select: { parentId: true, createdAt: true } },
      diagnostics: { select: { id: true, status: true, result: true, startedAt: true, completedAt: true } },
      attempts: { select: { exerciseId: true, context: true, answer: true, isCorrect: true, timeSpentSec: true, answeredAt: true } },
      masteries: { select: { topic: { select: { code: true } }, score: true, reps: true, dueAt: true } },
      plans: { select: { startDate: true, examDate: true, perDay: true, active: true, tasks: { select: { day: true, status: true, topic: { select: { code: true } } } } } },
      mockAttempts: { select: { mockExamId: true, score: true, startedAt: true, submittedAt: true } },
      subscriptions: { select: { planCode: true, status: true, startsAt: true, endsAt: true } },
      payments: { select: { reference: true, planCode: true, network: true, amountRequested: true, amountPaid: true, status: true, createdAt: true, verifiedAt: true } },
      notifications: { select: { channel: true, template: true, status: true, createdAt: true, sentAt: true } },
      events: { select: { kind: true, title: true, date: true, createdAt: true } },
      devices: { select: { createdAt: true, brand: true, model: true, os: true, browser: true, deviceType: true, screen: true, language: true, timezone: true, connection: true, country: true, region: true, city: true, lat: true, lng: true } },
    },
  });
  return { exportedAt: new Date().toISOString(), ...user, phone: phoneEnc ? decrypt(phoneEnc) : null };
}

// Sans paiement : effacement total. Avec paiements : la pièce comptable reste (conservation légale),
// rattachée à un compte anonymisé ; profil, réponses, plans, notifications et réponse brute du prestataire sont effacés.
export async function deleteAccount(userId: string, now = new Date()): Promise<"deleted" | "anonymized"> {
  if ((await db.payment.count({ where: { userId } })) === 0) {
    await db.$transaction([
      db.auditLog.create({ data: { action: "account_deleted", meta: { mode: "deleted" } } }),
      db.user.delete({ where: { id: userId } }),
    ]);
    return "deleted";
  }
  const where = { userId };
  const [user, providerIds] = await Promise.all([
    db.user.findUniqueOrThrow({ where: { id: userId }, select: { email: true } }),
    db.payment.findMany({ where: { userId, providerPaymentId: { not: null } }, select: { providerPaymentId: true } }),
  ]);
  await db.$transaction([
    // Webhooks bruts du prestataire (peuvent contenir numéro ou e-mail) : eventId = « type:idPaiement:statut ».
    ...providerIds.map(({ providerPaymentId }) => db.webhookEvent.deleteMany({ where: { provider: "SASPAY", eventId: { contains: `:${providerPaymentId}:` } } })),
    db.verificationToken.deleteMany({ where: { identifier: user.email } }),
    db.account.deleteMany({ where }),
    db.session.deleteMany({ where }),
    db.studentProfile.deleteMany({ where }),
    db.parentLink.deleteMany({ where: { OR: [{ parentId: userId }, { childId: userId }] } }),
    db.diagnosticSession.deleteMany({ where }),
    db.attempt.deleteMany({ where }),
    db.mastery.deleteMany({ where }),
    db.studyPlan.deleteMany({ where }),
    db.mockAttempt.deleteMany({ where }),
    db.notification.deleteMany({ where }),
    db.studentEvent.deleteMany({ where }),
    db.deviceSnapshot.deleteMany({ where }),
    db.$executeRaw`UPDATE "Payment" SET "lastResponse" = NULL WHERE "userId" = ${userId}`,
    db.user.update({
      where: { id: userId },
      data: { email: `deleted+${userId}@invalid.local`, name: null, image: null, passwordHash: null, emailVerified: null, phoneEnc: null, phonePendingEnc: null, phoneOtpHash: null, phoneOtpExpiresAt: null, consentAt: null, marketingOptIn: false, remindersOptIn: false, deviceOptIn: false, deletedAt: now },
    }),
    db.auditLog.create({ data: { actorId: userId, action: "account_deleted", meta: { mode: "anonymized" } } }),
  ]);
  return "anonymized";
}
