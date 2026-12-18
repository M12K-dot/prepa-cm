import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { decrypt, encrypt } from "@/lib/crypto";
import { db } from "@/lib/db";
import { log } from "@/lib/log";
import { enforceRateLimit } from "@/lib/rate-limit";
import { NotifyError, sendSms, sendWhatsApp, smsText } from "./notify";

// Vérification du numéro par code à 6 chiffres : un numéro n'est enregistré (et ne reçoit de rappels) qu'une fois prouvé.
const OTP_TTL_MS = 10 * 60_000;
export const OTP_MAX_TRIES = 5;

export type OtpSender = (to: string, code: string, locale: "fr" | "en") => Promise<void>;

function secret(): string {
  const s = process.env.OTP_SECRET || process.env.AUTH_SECRET;
  if (!s) throw new Error("OTP_SECRET ou AUTH_SECRET manquante");
  return s;
}

// Le code n'est jamais stocké en clair : seulement son HMAC, lié à l'utilisateur et au numéro.
function hashCode(userId: string, phone: string, code: string): string {
  return createHmac("sha256", secret()).update(`${userId}:${phone}:${code}`).digest("hex");
}

// SMS d'abord (immédiat, sans modèle à faire approuver), WhatsApp en repli.
const defaultSender: OtpSender = async (to, code, locale) => {
  try {
    await sendSms(to, smsText("phone_otp", locale, { code }));
  } catch (smsError) {
    try {
      await sendWhatsApp(to, "phone_otp", locale, { code });
    } catch (waError) {
      if (process.env.NODE_ENV === "development") {
        log.info("dev_phone_code", { devCode: code }); // développement sans fournisseur uniquement
        return;
      }
      throw new NotifyError(`sms:${(smsError as Error).message};whatsapp:${(waError as Error).message}`);
    }
  }
};

export async function startPhoneVerification(userId: string, phone: string, locale: "fr" | "en", send: OtpSender = defaultSender, now = new Date()): Promise<void> {
  await enforceRateLimit(`otp:phone:user:${userId}`, 3, 3600);
  await enforceRateLimit(`otp:phone:num:${phone}`, 3, 3600);
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db.user.update({
    where: { id: userId },
    data: { phonePendingEnc: encrypt(phone), phoneOtpHash: hashCode(userId, phone, code), phoneOtpExpiresAt: new Date(now.getTime() + OTP_TTL_MS), phoneOtpTries: 0 },
  });
  await send(phone, code, locale);
}

export type ConfirmResult = "ok" | "wrong" | "expired" | "locked";

export async function confirmPhone(userId: string, code: string, remindersOptIn: boolean, now = new Date()): Promise<ConfirmResult> {
  const u = await db.user.findUniqueOrThrow({ where: { id: userId }, select: { phonePendingEnc: true, phoneOtpHash: true, phoneOtpExpiresAt: true, phoneOtpTries: true } });
  if (!u.phonePendingEnc || !u.phoneOtpHash || !u.phoneOtpExpiresAt || u.phoneOtpExpiresAt < now) return "expired";
  if (u.phoneOtpTries >= OTP_MAX_TRIES) return "locked";
  // Essai compté avant la comparaison : deux envois simultanés ne contournent pas la limite.
  const counted = await db.user.updateMany({ where: { id: userId, phoneOtpTries: u.phoneOtpTries }, data: { phoneOtpTries: { increment: 1 } } });
  if (counted.count === 0) return "wrong";
  const phone = decrypt(u.phonePendingEnc);
  const expected = Buffer.from(u.phoneOtpHash, "hex");
  const given = Buffer.from(hashCode(userId, phone, /^\d{6}$/.test(code) ? code : "x"), "hex");
  if (!timingSafeEqual(expected, given)) return u.phoneOtpTries + 1 >= OTP_MAX_TRIES ? "locked" : "wrong";
  await db.user.update({
    where: { id: userId },
    data: { phoneEnc: u.phonePendingEnc, remindersOptIn, phonePendingEnc: null, phoneOtpHash: null, phoneOtpExpiresAt: null, phoneOtpTries: 0 },
  });
  return "ok";
}
