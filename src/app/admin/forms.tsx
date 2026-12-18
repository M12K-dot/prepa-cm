"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { PasswordInput } from "@/components/password-input";
import { CLASS_NAMES, isClassName } from "@/lib/classes";
import { createUserAction, deleteUserAction, grantPlanAction, revokePlansAction, setLevelAction, setRoleAction, suspendUserAction, updatePlanAction, type CreateUserState, type PlanState, type UserActionState } from "./actions";

const CU_INPUT = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink";

// Création d'un compte par l'admin (mot de passe provisoire). L'utilisateur complète ses infos à la première connexion.
export function CreateUserForm() {
  const t = useTranslations("admin.users");
  const [state, action, pending] = useActionState<CreateUserState, FormData>(createUserAction, undefined);
  return (
    <details className="mt-4 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line" open={Boolean(state?.error)}>
      <summary className="cursor-pointer font-semibold text-brand">{t("createTitle")}</summary>
      <form action={action} className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm">{t("createName")}</span>
          <input name="name" required minLength={2} maxLength={80} className={CU_INPUT} />
        </label>
        <label className="block">
          <span className="text-sm">{t("createEmail")}</span>
          <input name="email" type="email" required maxLength={254} autoComplete="off" className={CU_INPUT} />
        </label>
        <fieldset className="text-sm">
          <legend>{t("role")}</legend>
          <label className="mr-4"><input type="radio" name="role" value="STUDENT" defaultChecked /> {t("role_STUDENT")}</label>
          <label><input type="radio" name="role" value="PARENT" /> {t("role_PARENT")}</label>
        </fieldset>
        <label className="block">
          <span className="text-sm">{t("createPassword")}</span>
          <PasswordInput name="password" required minLength={8} maxLength={200} autoComplete="new-password" className={CU_INPUT} />
        </label>
        <p className="text-xs text-muted sm:col-span-2">{t("createHelp")}</p>
        <div className="flex items-center gap-3 sm:col-span-2">
          <button disabled={pending} className="rounded-lg bg-brand px-4 py-2 font-semibold text-on-brand transition hover:bg-brand-strong disabled:opacity-60">{t("createSubmit")}</button>
          {state?.ok && <span role="status" className="text-sm text-brand">{t("createOk")}</span>}
          {state?.error && <span role="alert" className="text-sm text-red-600">{t(`createErr_${state.error}`)}</span>}
        </div>
      </form>
    </details>
  );
}

export type PlanFields = {
  code: string; nameFr: string; nameEn: string; pitchFr: string | null; pitchEn: string | null; priceXaf: number;
  dailyExerciseCap: number | null; monthlyMockCap: number | null; offlineEnabled: boolean; parentDashboard: boolean;
  recommended: boolean; active: boolean; extrasFr: string[]; extrasEn: string[];
};

function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return <label className={`block ${wide ? "sm:col-span-2" : ""}`}><span className="text-sm font-medium">{label}</span>{children}</label>;
}

// Tout ce qu'offre une formule : l'admin règle chaque ligne de la carte publique.
export function PlanForm({ plan }: { plan: PlanFields }) {
  const t = useTranslations("admin.plans");
  const [state, action, pending] = useActionState<PlanState, FormData>(updatePlanAction, undefined);
  const free = plan.priceXaf === 0;
  return (
    <details className="rounded-xl border border-line bg-surface p-4 shadow-sm" open={Boolean(state?.error)}>
      <summary className="flex cursor-pointer flex-wrap items-center gap-2 font-semibold">
        {plan.nameFr} <span className="text-sm font-normal text-muted">· {free ? t("free") : `${plan.priceXaf} FCFA`}</span>
        {plan.recommended && <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs text-amber-700 dark:text-amber-300">{t("recommended")}</span>}
        {!plan.active && <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted">{t("hidden")}</span>}
      </summary>
      <form action={action} className="mt-4 grid gap-3 sm:grid-cols-2">
        <input type="hidden" name="code" value={plan.code} />
        <Field label={t("nameFr")}><input name="nameFr" required minLength={2} maxLength={40} defaultValue={plan.nameFr} className={CU_INPUT} /></Field>
        <Field label={t("nameEn")}><input name="nameEn" required minLength={2} maxLength={40} defaultValue={plan.nameEn} className={CU_INPUT} /></Field>
        <Field label={t("pitchFr")}><input name="pitchFr" maxLength={120} defaultValue={plan.pitchFr ?? ""} className={CU_INPUT} /></Field>
        <Field label={t("pitchEn")}><input name="pitchEn" maxLength={120} defaultValue={plan.pitchEn ?? ""} className={CU_INPUT} /></Field>
        <Field label={t("price")}>
          <input name="priceXaf" type="number" inputMode="numeric" min={free ? 0 : 100} max={free ? 0 : 1000000} step={1} required readOnly={free} defaultValue={plan.priceXaf} className={CU_INPUT} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t("dailyCap")}><input name="dailyExerciseCap" type="number" inputMode="numeric" min={0} max={1000} placeholder="∞" defaultValue={plan.dailyExerciseCap ?? ""} className={CU_INPUT} /></Field>
          <Field label={t("mockCap")}><input name="monthlyMockCap" type="number" inputMode="numeric" min={0} max={1000} placeholder="∞" defaultValue={plan.monthlyMockCap ?? ""} className={CU_INPUT} /></Field>
        </div>
        <p className="text-xs text-muted sm:col-span-2">{t("capHelp")}</p>
        <fieldset className="flex flex-wrap gap-x-5 gap-y-2 text-sm sm:col-span-2">
          <legend className="sr-only">{t("options")}</legend>
          <label><input type="checkbox" name="offlineEnabled" defaultChecked={plan.offlineEnabled} /> {t("offline")}</label>
          <label><input type="checkbox" name="parentDashboard" defaultChecked={plan.parentDashboard} /> {t("parent")}</label>
          <label><input type="checkbox" name="recommended" defaultChecked={plan.recommended} /> {t("recommended")}</label>
          <label><input type="checkbox" name="active" defaultChecked={plan.active} disabled={free} /> {t("active")}</label>
          {free && <input type="hidden" name="active" value="on" />}
        </fieldset>
        <Field label={t("extrasFr")}><textarea name="extrasFr" rows={3} defaultValue={plan.extrasFr.join("\n")} className={CU_INPUT} /></Field>
        <Field label={t("extrasEn")}><textarea name="extrasEn" rows={3} defaultValue={plan.extrasEn.join("\n")} className={CU_INPUT} /></Field>
        <p className="text-xs text-muted sm:col-span-2">{t("extrasHelp")}</p>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <button disabled={pending} className="rounded-lg bg-brand px-4 py-2 font-semibold text-on-brand transition hover:bg-brand-strong disabled:opacity-60">{t("save")}</button>
          {state?.ok && <span role="status" className="text-sm text-brand">{t("saved")}</span>}
          {state?.error && <span role="alert" className="text-sm text-red-600">{t(`err_${state.error}`)}</span>}
        </div>
      </form>
    </details>
  );
}

const BTN = "rounded-lg px-3 py-1.5 text-sm font-semibold disabled:opacity-60";

function UserFeedback({ state }: { state: UserActionState }) {
  const t = useTranslations("admin.users");
  if (state?.ok) return <span role="status" className="text-sm text-brand">{t(`ok_${state.ok}`)}</span>;
  if (state?.error) return <span role="alert" className="text-sm text-red-600">{t(`err_${state.error}`)}</span>;
  return null;
}

// Classe et examen visé d'un élève, corrigés par l'admin.
export function LevelForm({ userId, targetExam, className, exams }: {
  userId: string; targetExam: string; className: string; exams: { code: string; name: string }[];
}) {
  const t = useTranslations("admin.users");
  const [state, action, pending] = useActionState(setLevelAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="userId" value={userId} />
      <label className="sr-only" htmlFor={`exam-${userId}`}>{t("target")}</label>
      <select id={`exam-${userId}`} name="targetExam" defaultValue={targetExam} required className="max-w-48 rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink">
        {exams.map((e) => <option key={e.code} value={e.code}>{e.name}</option>)}
      </select>
      <label className="sr-only" htmlFor={`class-${userId}`}>{t("className")}</label>
      <select id={`class-${userId}`} name="className" defaultValue={isClassName(className) ? className : ""} className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink">
        <option value="">{className && !isClassName(className) ? `${className} ?` : "—"}</option>
        {CLASS_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <button disabled={pending} className={`${BTN} bg-sky-600 text-white hover:bg-sky-700`}>{t("saveLevel")}</button>
      <UserFeedback state={state} />
    </form>
  );
}

// Actions d'une ligne : couper ou rétablir l'accès, offrir une formule, retirer les formules en cours.
export function UserActions({ userId, role, suspended, canSuspend, hasPlan, plans }: {
  userId: string; role: "STUDENT" | "PARENT"; suspended: boolean; canSuspend: boolean; hasPlan: boolean; plans: { code: string; name: string }[];
}) {
  const t = useTranslations("admin.users");
  const [sState, suspend, sPending] = useActionState(suspendUserAction, undefined);
  const [gState, grant, gPending] = useActionState(grantPlanAction, undefined);
  const [rState, revoke, rPending] = useActionState(revokePlansAction, undefined);
  const [roState, setRole, roPending] = useActionState(setRoleAction, undefined);
  const [dState, remove, dPending] = useActionState(deleteUserAction, undefined);
  const otherRole = role === "STUDENT" ? "PARENT" : "STUDENT";
  return (
    <div className="flex flex-col gap-2">
      <form action={setRole} onSubmit={(e) => { if (!confirm(t("confirmRole", { role: t(`role_${otherRole}`) }))) e.preventDefault(); }} className="flex items-center gap-2">
        <input type="hidden" name="userId" value={userId} />
        <input type="hidden" name="role" value={otherRole} />
        <button disabled={roPending} className={`${BTN} border border-line hover:bg-surface-2`}>{t("makeRole", { role: t(`role_${otherRole}`) })}</button>
        <UserFeedback state={roState} />
      </form>
      {canSuspend && (
        <form action={suspend} onSubmit={(e) => { if (!suspended && !confirm(t("confirmSuspend"))) e.preventDefault(); }} className="flex items-center gap-2">
          <input type="hidden" name="userId" value={userId} />
          <input type="hidden" name="suspend" value={suspended ? "0" : "1"} />
          <button disabled={sPending} className={`${BTN} ${suspended ? "bg-brand text-on-brand hover:bg-brand-strong" : "bg-red-600 text-white hover:bg-red-700"}`}>
            {suspended ? t("restore") : t("suspend")}
          </button>
          <UserFeedback state={sState} />
        </form>
      )}
      <form action={grant} className="flex flex-wrap items-center gap-2">
        <input type="hidden" name="userId" value={userId} />
        <label className="sr-only" htmlFor={`plan-${userId}`}>{t("plan")}</label>
        <select id={`plan-${userId}`} name="planCode" required className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink">
          {plans.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
        </select>
        <label className="sr-only" htmlFor={`days-${userId}`}>{t("days")}</label>
        <input id={`days-${userId}`} name="days" type="number" inputMode="numeric" min={1} max={366} defaultValue={30} required
          className="w-20 rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink" />
        <span className="text-sm text-muted">{t("daysShort")}</span>
        <button disabled={gPending} className={`${BTN} bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600`}>{t("grant")}</button>
        <UserFeedback state={gState} />
      </form>
      {hasPlan && (
        <form action={revoke} onSubmit={(e) => { if (!confirm(t("confirmRevoke"))) e.preventDefault(); }} className="flex items-center gap-2">
          <input type="hidden" name="userId" value={userId} />
          <button disabled={rPending} className={`${BTN} border border-line hover:bg-surface-2`}>{t("revoke")}</button>
          <UserFeedback state={rState} />
        </form>
      )}
      <form action={remove} onSubmit={(e) => { if (!confirm(t("confirmDelete"))) e.preventDefault(); }} className="flex items-center gap-2">
        <input type="hidden" name="userId" value={userId} />
        <button disabled={dPending} className={`${BTN} border border-red-500/40 text-red-600 hover:bg-red-500/10`}>{t("delete")}</button>
        <UserFeedback state={dState} />
      </form>
    </div>
  );
}
