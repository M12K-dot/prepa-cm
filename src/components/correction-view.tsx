import { useTranslations } from "next-intl";
import type { Correction } from "@/server/exercise-view";

// Correction d'un exercice : verdict (ou points), explication de l'erreur, puis étapes.
// Rédaction : la copie de l'élève et le corrigé type, sans verdict (auto-évaluation ensuite).
export function CorrectionView({ correction, prompt }: { correction: Correction; prompt?: string }) {
  const t = useTranslations("common");
  if (correction.unanswered) {
    return (
      <div className="mt-3 rounded-lg border border-line bg-surface-2 p-4">
        {prompt && <p className="mb-2 whitespace-pre-line font-medium">{prompt}</p>}
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-semibold">{t("unanswered")}</p>
          {correction.points !== undefined && <p className="text-sm font-semibold tabular-nums">{t("scored", { n: 0, max: correction.maxPoints ?? 0 })}</p>}
        </div>
        <p className="mt-1 text-sm text-muted">{t("unansweredHint")}</p>
      </div>
    );
  }
  const essay = Boolean(correction.rubric);
  const partial = correction.points !== undefined && correction.points > 0 && !correction.isCorrect;
  const tone = essay ? "border-line bg-surface" : correction.isCorrect ? "border-brand/40 bg-brand/10" : partial ? "border-sky-400 bg-sky-500/10" : "border-amber-400 bg-amber-500/10";
  return (
    <div className={`mt-3 rounded-lg border p-4 ${tone}`}>
      {prompt && <p className="mb-2 whitespace-pre-line font-medium">{prompt}</p>}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-semibold">{essay ? t("essayTitle") : correction.isCorrect ? t("correct") : partial ? t("partial") : t("wrong")}</p>
        {correction.points !== undefined && !essay && <p className="text-sm font-semibold tabular-nums">{t("scored", { n: correction.points, max: correction.maxPoints ?? 0 })}</p>}
      </div>
      {essay ? (
        <p className="mt-2 whitespace-pre-line rounded border border-line bg-surface-2 p-3 text-sm">{correction.given || "—"}</p>
      ) : (
        !correction.isCorrect && (
          <p className="mt-1 text-sm">
            {t("yourAnswer")} : <b>{correction.given || "—"}</b> · {t("correctAnswer")} : <b>{correction.correctLabel}</b>
          </p>
        )
      )}
      {correction.whyWrong && (
        <p className="mt-2 text-sm">
          <b>{t("why")} :</b> {correction.whyWrong}
        </p>
      )}
      <p className="mt-3 text-sm font-semibold">{essay ? t("model") : t("steps")}</p>
      <ol className={`mt-1 space-y-1 text-sm ${essay ? "" : "list-decimal pl-5"}`}>
        {correction.steps.map((s, i) => (
          <li key={i} className="whitespace-pre-line">{s}</li>
        ))}
      </ol>
    </div>
  );
}
