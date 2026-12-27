"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { btn } from "@/lib/ui";
import type { FormationJobView as JobView } from "@/server/formation";

const POLL_MS = 2500;
const DONE = ["READY", "FAILED"];

// Suivi d'un job : sonde l'avancement jusqu'à READY/FAILED, puis affiche le résultat (notions, cours, exos, plan).
export function FormationJobView({ initial }: { initial: JobView }) {
  const t = useTranslations("formation");
  const locale = useLocale();
  const [job, setJob] = useState<JobView>(initial);

  useEffect(() => {
    if (DONE.includes(job.status)) return;
    const id = setInterval(async () => {
      try {
        const res = await fetch(`/api/formation/${job.id}/poll`);
        if (!res.ok) return;
        setJob((await res.json()) as JobView);
      } catch {
        /* réessaie au prochain tick */
      }
    }, POLL_MS);
    return () => clearInterval(id);
  }, [job.id, job.status]);

  if (job.status === "FAILED") {
    return (
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <p role="alert" className="mt-4 rounded-lg bg-red-500/10 p-4 text-red-700 ring-1 ring-red-500/20 dark:text-red-300">{t(`error.${job.error ?? "server"}`)}</p>
        <Link href="/formation" className={`${btn("primary", "md")} mt-4`}>{t("tryAgain")}</Link>
      </div>
    );
  }

  if (job.status !== "READY" || !job.result) {
    return (
      <div>
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-surface p-5 ring-1 ring-line">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand border-t-transparent" aria-hidden />
          <p className="font-medium">{t(`step.${job.status}`)}</p>
        </div>
      </div>
    );
  }

  const r = job.result;
  // Jobs antérieurs à ce champ : pas de confidence → pas de badge.
  const pct = typeof r.confidence === "number" ? r.confidence : null;
  const level = pct === null ? null : pct >= 70 ? "high" : pct >= 40 ? "mid" : "low";
  return (
    <div>
      <h1 className="text-2xl font-bold">{t("resultTitle")}</h1>
      <p className="mt-2 text-muted">{t("resultHint")}</p>
      {pct !== null && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-sm ring-1 ring-line">
          <span className="font-semibold">{t("confidence", { pct })}</span>
          <span className="text-muted">· {t(`confidenceLevel.${level}`)}</span>
        </p>
      )}
      <ul className="mt-6 grid gap-3">
        {r.matched.map((m) => (
          <li key={m.topicCode} className="rounded-xl bg-surface p-4 ring-1 ring-line">
            <p className="font-semibold">{locale === "en" ? m.nameEn : m.nameFr}</p>
            <p className="mt-1 text-sm text-muted">{t("exercises", { count: m.exerciseCount })}</p>
            {m.lessonSlug ? (
              <Link href={`/learn/${m.lessonSlug}`} className={`${btn("outline", "sm")} mt-3`}>{t("openLesson")}</Link>
            ) : (
              <p className="mt-3 text-sm text-muted">{t("noLesson")}</p>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-xl bg-brand/10 p-4 ring-1 ring-brand/20">
        <p className="font-medium text-brand">{t("addedToPlan", { count: r.addedToPlan })}</p>
        <Link href="/plan" className={`${btn("primary", "md")} mt-3`}>{t("goToPlan")}</Link>
      </div>
      <Link href="/formation" className="mt-6 inline-block font-semibold text-brand underline">{t("tryAgain")}</Link>
    </div>
  );
}
