import { z } from "zod";
import { currentPlan, QuotaError } from "./billing";
import type { Locale } from "./exercise-view";
import { answerTask } from "./plan";

const MAX_AGE_MS = 7 * 86_400_000;

// Réponses faites hors ligne, envoyées par lot à la reconnexion. clientId rend chaque envoi rejouable sans doublon.
// L'enveloppe est validée d'un bloc ; chaque réponse l'est à part, pour qu'une seule réponse abîmée ne fasse pas perdre le lot.
export const syncItemSchema = z.object({
  taskId: z.string().min(1).max(64),
  clientId: z.uuid(),
  answer: z.string().trim().min(1).max(500),
  timeSpentSec: z.number().int().min(0).max(36_000),
  answeredAt: z.coerce.date(),
});
export const syncSchema = z.object({ items: z.array(z.unknown()).min(1).max(50) });
export type SyncInput = z.infer<typeof syncSchema>;

export type SyncResult = { clientId: string; ok: true; isCorrect: boolean } | { clientId: string; ok: false; error: "quota" | "rejected" };

export class OfflineNotAllowed extends Error {}

export async function syncAttempts(userId: string, input: SyncInput, locale: Locale, now = new Date()): Promise<SyncResult[]> {
  const { plan } = await currentPlan(userId, now);
  if (!plan.offlineEnabled) throw new OfflineNotAllowed("offline_not_in_plan");
  const results: SyncResult[] = [];
  for (const raw of input.items) {
    const parsed = syncItemSchema.safeParse(raw);
    if (!parsed.success) {
      const clientId = (raw as { clientId?: unknown } | null)?.clientId;
      results.push({ clientId: typeof clientId === "string" ? clientId.slice(0, 64) : "", ok: false, error: "rejected" });
      continue;
    }
    const item = parsed.data;
    // Heure du téléphone : pas dans le futur, pas plus vieille qu'une semaine.
    const t = item.answeredAt.getTime();
    const answeredAt = new Date(Math.min(now.getTime(), Math.max(now.getTime() - MAX_AGE_MS, t)));
    try {
      const c = await answerTask(userId, { ...item, answeredAt }, locale, now);
      results.push({ clientId: item.clientId, ok: true, isCorrect: c.isCorrect });
    } catch (e) {
      results.push({ clientId: item.clientId, ok: false, error: e instanceof QuotaError ? "quota" : "rejected" });
    }
  }
  return results;
}
