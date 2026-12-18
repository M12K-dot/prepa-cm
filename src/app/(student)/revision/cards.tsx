"use client";

// Séance de flashcards : l'élève retourne la carte puis dit s'il savait ; la carte revient selon la répétition espacée.
import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type { DueCard } from "@/server/revision";
import { reviewCardAction } from "../learn/actions";

export function CardSession({ cards }: { cards: DueCard[] }) {
  const t = useTranslations("revision");
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [failed, setFailed] = useState(false);
  const card = cards[i];

  if (!card) {
    return <p role="status" className="rounded-xl bg-brand/10 p-4 text-brand ring-1 ring-brand/20">{t("cardsDone", { known, total: cards.length })}</p>;
  }
  const answer = async (knew: boolean) => {
    const ok = await reviewCardAction(card.cardKey, knew).catch(() => false);
    setFailed(!ok);
    if (knew) setKnown(known + 1);
    setFlipped(false);
    setI(i + 1);
  };
  return (
    <div>
      <p className="text-sm text-muted">{t("cardOf", { n: i + 1, total: cards.length })} · <Link href={`/learn/${card.lessonSlug}`} className="text-brand underline">{card.lessonTitle}</Link>{card.isNew && ` · ${t("newCard")}`}</p>
      <button type="button" onClick={() => setFlipped(!flipped)} aria-live="polite" className="mt-2 flex min-h-36 w-full items-center justify-center rounded-2xl bg-emerald-900 p-6 text-center text-lg text-white shadow">
        {flipped ? card.back : card.front}
      </button>
      {flipped ? (
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button type="button" onClick={() => answer(false)} className="rounded-lg bg-rose-500/15 px-4 py-3 font-semibold text-rose-700 dark:text-rose-300">{t("forgot")}</button>
          <button type="button" onClick={() => answer(true)} className="rounded-lg bg-brand/15 px-4 py-3 font-semibold text-brand">{t("knew")}</button>
        </div>
      ) : (
        <p className="mt-2 text-center text-sm text-muted">{t("tapToFlip")}</p>
      )}
      {failed && <p role="alert" className="mt-2 text-sm text-red-600">{t("saveFailed")}</p>}
    </div>
  );
}
