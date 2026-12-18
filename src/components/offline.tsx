"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

// File locale des réponses faites sans réseau, une par compte (téléphone partagé en famille).
export interface QueuedAnswer {
  taskId: string;
  clientId: string;
  answer: string;
  timeSpentSec: number;
  answeredAt: string;
}

const key = (userId: string) => `prepa-queue:${userId}`;
const MAX_QUEUE = 50;

function readQueue(userId: string): QueuedAnswer[] {
  try {
    return JSON.parse(localStorage.getItem(key(userId)) ?? "[]") as QueuedAnswer[];
  } catch {
    return [];
  }
}

export function queueAnswer(userId: string, item: QueuedAnswer): void {
  const rest = readQueue(userId).filter((q) => q.clientId !== item.clientId);
  localStorage.setItem(key(userId), JSON.stringify([...rest, item].slice(-MAX_QUEUE)));
  window.dispatchEvent(new Event("prepa-queue"));
}

const SYNC_BATCH = 50; // = maximum accepté par /api/sync

type SyncOutcome = { sent: number; correct: number; rejected: number } | null;

async function flush(userId: string): Promise<SyncOutcome> {
  const items = readQueue(userId).slice(0, SYNC_BATCH); // le reste part au prochain passage
  if (items.length === 0 || !navigator.onLine) return null;
  const res = await fetch("/api/sync", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) });
  if (res.status === 403 || res.status === 400) {
    // Formule sans hors ligne ou enveloppe illisible : inutile de réessayer indéfiniment.
    localStorage.removeItem(key(userId));
    return { sent: 0, correct: 0, rejected: items.length };
  }
  if (!res.ok) return null; // réseau ou serveur : on réessaiera
  const { results } = (await res.json()) as { results: { clientId: string; ok: boolean; isCorrect?: boolean }[] };
  const done = new Set(results.map((r) => r.clientId));
  localStorage.setItem(key(userId), JSON.stringify(readQueue(userId).filter((q) => !done.has(q.clientId))));
  return { sent: results.filter((r) => r.ok).length, correct: results.filter((r) => r.isCorrect).length, rejected: results.filter((r) => !r.ok).length };
}

// Dans l'espace élève : enregistre le service worker et vide la file dès que le réseau revient.
export function OfflineSync({ userId }: { userId: string }) {
  const t = useTranslations("offline");
  const [pending, setPending] = useState(0);
  const [outcome, setOutcome] = useState<SyncOutcome>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register("/sw.js").catch(() => {});
    const refresh = () => setPending(readQueue(userId).length);
    const sync = () => flush(userId).then((o) => { if (o) setOutcome(o); refresh(); }).catch(refresh);
    refresh();
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("prepa-queue", refresh);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("prepa-queue", refresh);
    };
  }, [userId]);

  if (!pending && !outcome) return null;
  return (
    <div role="status" className="mx-auto max-w-3xl px-4 pt-3 text-sm">
      {pending > 0 && <p className="rounded-lg bg-amber-50 p-3 text-amber-900">{t("pending", { n: pending })}</p>}
      {outcome && outcome.sent > 0 && <p className="rounded-lg bg-emerald-50 p-3 text-emerald-900">{t("synced", { n: outcome.sent, correct: outcome.correct })}</p>}
      {outcome && outcome.rejected > 0 && <p className="mt-1 rounded-lg bg-red-50 p-3 text-red-900">{t("rejected", { n: outcome.rejected })}</p>}
    </div>
  );
}

// Sur le plan : demande au service worker de garder les exercices du soir pour les faire sans réseau.
export function WarmOffline({ urls }: { urls: string[] }) {
  const joined = urls.join("|");
  useEffect(() => {
    if (!("serviceWorker" in navigator) || !joined) return;
    navigator.serviceWorker.ready.then((reg) => reg.active?.postMessage({ type: "warm", urls: joined.split("|") })).catch(() => {});
  }, [joined]);
  return null;
}

// Page de connexion / accueil déconnecté : efface les pages en cache de la session précédente.
export function ClearOfflineCache() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.getRegistration().then((reg) => reg?.active?.postMessage({ type: "clear" })).catch(() => {});
  }, []);
  return null;
}
