"use client";

// Micro pendant l'épreuve blanche : enregistrement par tranches d'1 min (chaque tranche = fichier complet),
// envoyées à /api/mock-audio. Le micro est demandé UNE fois pour toute l'épreuve et gardé pendant la pause
// (pas de seconde demande d'accès au play). Seul l'enregistrement s'arrête en pause. Refus ou coupure → incident « micOff ».
import { useEffect, useRef, useState } from "react";
import { reportIntegrityAction } from "../../actions";

const SEGMENT_MS = 60_000;
const BITRATE = 16_000; // ~120 Ko/min, assez pour la voix
const TYPES = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/webm", "audio/mp4"];

export type MicState = "starting" | "on" | "denied" | "unsupported";

export function useExamMic(attemptId: string, active: boolean): MicState {
  const [state, setState] = useState<MicState>("starting");
  const streamRef = useRef<MediaStream | null>(null);
  const seq = useRef(0);

  // Accès micro demandé une seule fois pour toute l'épreuve ; le flux est gardé jusqu'au démontage.
  useEffect(() => {
    if (typeof MediaRecorder === "undefined" || !navigator.mediaDevices?.getUserMedia) { setState("unsupported"); return; }
    let cancelled = false;
    const micOff = () => { setState("denied"); void reportIntegrityAction(attemptId, "micOff").catch(() => undefined); };
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false } }).then(
      (s) => {
        if (cancelled) { s.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = s;
        s.getAudioTracks()[0]?.addEventListener("ended", micOff);
        setState("on");
      },
      micOff,
    );
    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, [attemptId]);

  // Enregistre par tranches d'1 min uniquement hors pause. La pause arrête l'enregistrement mais garde le flux.
  useEffect(() => {
    const stream = streamRef.current;
    if (!active || state !== "on" || !stream) return;
    const mime = TYPES.find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
    const seqKey = `mic-seq:${attemptId}`;
    seq.current = Number(localStorage.getItem(seqKey) ?? 0);
    let recorder: MediaRecorder | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let stopped = false;

    const upload = (blob: Blob) => {
      if (!blob.size) return;
      const n = seq.current++;
      localStorage.setItem(seqKey, String(seq.current));
      void fetch(`/api/mock-audio?attempt=${encodeURIComponent(attemptId)}&seq=${n}`, { method: "POST", body: blob, headers: { "Content-Type": blob.type || mime || "audio/webm" } }).catch(() => undefined);
    };
    // Un enregistreur par tranche : stop() rend un fichier lisible seul, puis on repart.
    const segment = () => {
      if (stopped) return;
      recorder = new MediaRecorder(stream, { ...(mime ? { mimeType: mime } : {}), audioBitsPerSecond: BITRATE });
      recorder.ondataavailable = (e) => upload(e.data);
      recorder.onstop = () => { if (!stopped) segment(); };
      recorder.start();
      timer = setTimeout(() => { if (recorder?.state === "recording") recorder.stop(); }, SEGMENT_MS);
    };
    segment();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      if (recorder?.state === "recording") recorder.stop(); // envoie la dernière tranche
    };
  }, [active, state, attemptId]);

  return state;
}
