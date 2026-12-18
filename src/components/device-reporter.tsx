"use client";

import { useEffect } from "react";
import { reportDeviceAction } from "@/app/device-actions";

const SENT_KEY = "device-report-day";
const GEO_TIMEOUT_MS = 8000;
const DAY_MS = 24 * 3600 * 1000;
const CONNECTIONS = ["slow-2g", "2g", "3g", "4g"];

type UAData = { mobile?: boolean; platform?: string; getHighEntropyValues?: (hints: string[]) => Promise<{ model?: string; platformVersion?: string }> };

function position(): Promise<{ lat?: number; lng?: number }> {
  if (!navigator.geolocation) return Promise.resolve({});
  return new Promise((done) =>
    navigator.geolocation.getCurrentPosition(
      (p) => done({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => done({}), // refus ou échec : on envoie le reste sans position
      { timeout: GEO_TIMEOUT_MS, maximumAge: DAY_MS, enableHighAccuracy: false },
    ),
  );
}

// Une fois par jour : statistiques d'audience non nominatives (type d'appareil, système, navigateur, écran,
// langue, fuseau, réseau, ville approximative via l'IP). Le modèle précis du téléphone et une position
// arrondie ne sont relevés que si l'utilisateur a coché l'accord (optedIn). Rien n'est lu des autres sites ni des fichiers.
export function DeviceReporter({ optedIn }: { optedIn: boolean }) {
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    try {
      if (localStorage.getItem(SENT_KEY) === today) return;
    } catch {
      /* stockage indisponible : le serveur limite de toute façon à un relevé par jour */
    }
    let cancelled = false;
    (async () => {
      const uad = (navigator as Navigator & { userAgentData?: UAData }).userAgentData;
      // Modèle précis et position : seulement avec l'accord. Sans accord, aucune invite GPS.
      const high = optedIn ? ((await uad?.getHighEntropyValues?.(["model", "platformVersion"]).catch(() => undefined)) ?? {}) : {};
      const conn = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType;
      const geo = optedIn ? await position() : {};
      if (cancelled) return;
      // Réponse reçue (enregistré ou déjà fait aujourd'hui) : on ne renvoie plus avant demain.
      const answered = await reportDeviceAction({
        ua: navigator.userAgent.slice(0, 400),
        model: high.model || undefined,
        platform: uad?.platform || undefined,
        platformVersion: high.platformVersion || undefined,
        mobile: uad?.mobile,
        screen: `${Math.round(screen.width * devicePixelRatio)}x${Math.round(screen.height * devicePixelRatio)}`,
        language: navigator.language,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        connection: conn && CONNECTIONS.includes(conn) ? conn : undefined,
        ...geo,
      }).then(() => true, () => false);
      if (!answered) return;
      try {
        localStorage.setItem(SENT_KEY, today);
      } catch {
        /* rien à retenir */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [optedIn]);
  return null;
}
