"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { btn } from "@/lib/ui";

// Dépôt des photos d'épreuve → POST multipart → redirection vers la page de suivi du job.
export function FormationUpload() {
  const t = useTranslations("formation");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (files.length === 0) {
      setError(t("error.empty"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const fd = new FormData();
      for (const f of files) fd.append("files", f);
      const res = await fetch("/api/formation/upload", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { jobId?: string; error?: string };
      if (!res.ok || !data.jobId) {
        setError(t(`error.${data.error ?? "server"}`));
        setBusy(false);
        return;
      }
      router.push(`/formation/${data.jobId}`);
    } catch {
      setError(t("error.server"));
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 rounded-2xl bg-surface p-5 ring-1 ring-line">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
      />
      <button type="button" className={btn("outline", "md")} onClick={() => inputRef.current?.click()}>
        {t("pick")}
      </button>
      <p className="mt-2 text-sm text-muted">{t("pickHint")}</p>
      <p className="mt-1 text-sm font-medium">{t("selected", { count: files.length })}</p>
      {error && <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
      <button type="button" disabled={busy || files.length === 0} className={`${btn("primary", "md")} mt-4`} onClick={submit}>
        {busy ? t("sending") : t("send")}
      </button>
    </div>
  );
}
