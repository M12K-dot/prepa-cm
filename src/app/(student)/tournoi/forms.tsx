"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { btn } from "@/lib/ui";
import type { TournamentSubject } from "@/server/tournament";
import { createTournamentAction, joinTournamentAction } from "./actions";

const INPUT = "mt-1 w-full rounded-lg border border-line bg-surface p-3 text-ink";

export function CreateTournamentForm({ subjects }: { subjects: TournamentSubject[] }) {
  const t = useTranslations("tournoi");
  const [state, action, pending] = useActionState(createTournamentAction, undefined);
  if (subjects.length === 0) return <p className="mt-2 text-muted">{t("noSubjects")}</p>;
  return (
    <form action={action} className="mt-4 grid gap-4">
      <label>{t("subject")}
        <select name="subjectCode" required className={INPUT} defaultValue={subjects[0].code}>
          {subjects.map((s) => <option key={s.code} value={s.code}>{s.name}</option>)}
        </select>
      </label>
      {state?.error && <p role="alert" className="text-red-600">{t(`errors.${state.error}`)}</p>}
      <button disabled={pending} className={btn("primary")}>{t("create")}</button>
    </form>
  );
}

export function JoinTournamentForm({ defaultCode = "" }: { defaultCode?: string }) {
  const t = useTranslations("tournoi");
  const [state, action, pending] = useActionState(joinTournamentAction, undefined);
  return (
    <form action={action} className="mt-4 grid gap-3">
      <label>{t("code")}
        <input name="code" required maxLength={32} defaultValue={defaultCode} autoCapitalize="characters" autoComplete="off" className={`${INPUT} font-mono uppercase tracking-widest`} />
      </label>
      {state?.error && <p role="alert" className="text-red-600">{t(`errors.${state.error}`)}</p>}
      <button disabled={pending} className={btn("primary")}>{t("joinBtn")}</button>
    </form>
  );
}
