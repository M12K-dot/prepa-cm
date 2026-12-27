import type { Channel } from "@prisma/client";
import { createTranslator } from "next-intl";
import { decrypt } from "@/lib/crypto";
import { db } from "@/lib/db";
import { dayInDouala } from "@/lib/learning";
import { dayStartDouala } from "./billing";
import { enqueue } from "./jobs";
import fr from "../../messages/fr.json";
import en from "../../messages/en.json";

// WhatsApp Cloud API d'abord (modèles approuvés dans Meta Business), SMS en repli si WhatsApp échoue.
const GRAPH_URL = "https://graph.facebook.com/v21.0";
const TIMEOUT_MS = 15_000;

// Nom du modèle WhatsApp → paramètres attendus, dans l'ordre {{1}}, {{2}}…
export const TEMPLATES = {
  daily_reminder: ["name", "count"],
  payment_success: ["plan", "date"],
  phone_otp: ["code"],
  duel_result: ["opponent", "score"],
  tournament_result: ["subject"],
} as const;
export type Template = keyof typeof TEMPLATES;
type Params = Record<string, string>;

const MESSAGES = { fr, en };

export class NotifyError extends Error {}

async function post(url: string, token: string, body: unknown): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  // Le corps d'erreur n'est pas recopié : il peut contenir le numéro du destinataire.
  if (!res.ok) throw new NotifyError(`http_${res.status}`);
}

export async function sendWhatsApp(to: string, template: Template, locale: "fr" | "en", params: Params): Promise<void> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) throw new NotifyError("whatsapp_not_configured");
  await post(`${GRAPH_URL}/${encodeURIComponent(phoneId)}/messages`, token, {
    messaging_product: "whatsapp",
    to: to.replace(/^\+/, ""),
    type: "template",
    template: {
      name: `prepa_${template}`,
      language: { code: locale },
      components: [{ type: "body", parameters: TEMPLATES[template].map((k) => ({ type: "text", text: params[k] ?? "" })) }],
    },
  });
}

// Passerelle SMS générique : POST { to, message } avec la clé en Bearer. À adapter au fournisseur retenu.
export async function sendSms(to: string, text: string): Promise<void> {
  const url = process.env.SMS_API_URL;
  const key = process.env.SMS_API_KEY;
  if (!url || !key) throw new NotifyError("sms_not_configured");
  await post(url, key, { to, message: text });
}

export function smsText(template: Template, locale: "fr" | "en", params: Params): string {
  const t = createTranslator({ locale, messages: MESSAGES[locale], namespace: "notify" });
  return t(template, params);
}

export async function queueNotification(userId: string, template: Template, params: Params): Promise<string | null> {
  const user = await db.user.findUnique({ where: { id: userId }, select: { phoneEnc: true, deletedAt: true } });
  if (!user?.phoneEnc || user.deletedAt) return null; // pas de numéro vérifié : rien à envoyer
  const n = await db.notification.create({ data: { userId, channel: "WHATSAPP", template, payload: params } });
  await enqueue(NOTIFICATION_JOB, { id: n.id });
  return n.id;
}

export const NOTIFICATION_JOB = "notification.send";

// Envoie une notification en file. Appelée par la file de tâches, qui garantit un seul envoi à la fois par tâche.
// Échec avant le dernier essai : l'erreur est notée et levée (nouvel essai plus tard). Dernier essai : FAILED.
export async function dispatchNotification(id: string, now = new Date(), { final = true } = {}): Promise<"SENT" | "FAILED" | "skipped"> {
  const n = await db.notification.findUnique({ where: { id }, include: { user: { select: { phoneEnc: true, locale: true } } } });
  if (!n || n.status !== "QUEUED") return "skipped";
  const template = n.template as Template;
  const params = (n.payload ?? {}) as Params;
  const locale = n.user.locale === "en" ? "en" : "fr";
  const fail = async (error: string, permanent: boolean) => {
    await db.notification.update({ where: { id }, data: { error, ...(permanent ? { status: "FAILED" as const } : {}) } });
    if (!permanent) throw new NotifyError(error);
    return "FAILED" as const;
  };
  if (!n.user.phoneEnc || !(template in TEMPLATES)) return fail("no_phone_or_template", true);
  const to = decrypt(n.user.phoneEnc);
  let channel: Channel = "WHATSAPP";
  try {
    await sendWhatsApp(to, template, locale, params);
  } catch (waError) {
    channel = "SMS";
    try {
      await sendSms(to, smsText(template, locale, params));
    } catch (smsError) {
      return fail(`whatsapp:${(waError as Error).message};sms:${(smsError as Error).message}`.slice(0, 200), final);
    }
  }
  await db.notification.update({ where: { id }, data: { status: "SENT", channel, error: null, sentAt: now } });
  return "SENT";
}

// Rappel du soir : élèves ayant accepté les rappels, avec des exercices non faits aujourd'hui, un seul rappel par jour.
export async function queueDailyReminders(now = new Date()): Promise<number> {
  const today = dayInDouala(now);
  const dayStart = dayStartDouala(now);
  const users = await db.user.findMany({
    where: {
      remindersOptIn: true,
      phoneEnc: { not: null },
      deletedAt: null,
      plans: { some: { active: true, tasks: { some: { day: today, status: "TODO" } } } },
      notifications: { none: { template: "daily_reminder", createdAt: { gte: dayStart } } },
    },
    select: { id: true, name: true, plans: { where: { active: true }, select: { _count: { select: { tasks: { where: { day: today, status: "TODO" } } } } } } },
    take: 5000,
  });
  for (const u of users) {
    const count = u.plans.reduce((s, p) => s + p._count.tasks, 0);
    await queueNotification(u.id, "daily_reminder", { name: (u.name ?? "").split(" ")[0], count: String(count) });
  }
  return users.length;
}
