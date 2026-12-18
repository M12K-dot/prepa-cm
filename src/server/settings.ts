import { z } from "zod";
import { db } from "@/lib/db";
import { decrypt, encrypt } from "@/lib/crypto";

// Clés de paiement saisies par l'admin depuis l'écran, chiffrées en base.
// La valeur en base prime ; sinon on retombe sur la variable d'environnement du même nom.
export const SECRET_KEYS = ["SASPAY_API_KEY", "SASPAY_WEBHOOK_SECRET"] as const;
export type SecretKey = (typeof SECRET_KEYS)[number];

export const secretSchema = z.object({
  key: z.enum(SECRET_KEYS),
  value: z.string().trim().min(8).max(500).regex(/^\S+$/),
});

export async function getSecret(key: SecretKey): Promise<string | undefined> {
  const row = await db.appSetting.findUnique({ where: { key } });
  if (row) return decrypt(row.value);
  return process.env[key] || undefined;
}

export async function setSecret(adminId: string, input: z.infer<typeof secretSchema>): Promise<void> {
  const value = encrypt(input.value);
  await db.$transaction([
    db.appSetting.upsert({ where: { key: input.key }, create: { key: input.key, value, updatedBy: adminId }, update: { value, updatedBy: adminId } }),
    // Jamais la valeur dans le journal : seulement quelle clé a changé.
    db.auditLog.create({ data: { actorId: adminId, action: "secret_updated", target: input.key } }),
  ]);
}

export type SecretStatus = { key: SecretKey; source: "screen" | "env" | "none"; hint: string; updatedAt: Date | null };

// État affichable sans révéler la clé : provenance et 4 derniers caractères.
export async function secretStatuses(): Promise<SecretStatus[]> {
  const rows = await db.appSetting.findMany({ where: { key: { in: [...SECRET_KEYS] } } });
  return SECRET_KEYS.map((key) => {
    const row = rows.find((r) => r.key === key);
    const plain = row ? decrypt(row.value) : process.env[key];
    return { key, source: row ? "screen" : plain ? "env" : "none", hint: plain ? `…${plain.slice(-4)}` : "", updatedAt: row?.updatedAt ?? null };
  });
}
