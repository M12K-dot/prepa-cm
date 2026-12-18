import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { requireRole } from "@/server/session";
import { listUsers, userFilterSchema, USERS_PAGE_SIZE, type UserFilter } from "@/server/users-admin";
import { CreateUserForm, LevelForm, UserActions } from "../forms";

export const dynamic = "force-dynamic";

const FIELD = "rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink";

export default async function UsersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const { userId: adminId, locale } = await requireRole("ADMIN");
  const raw = await searchParams;
  const parsed = userFilterSchema.safeParse(raw);
  const filter: UserFilter = parsed.success ? parsed.data : userFilterSchema.parse({});
  const [{ rows, total }, plans, exams, t] = await Promise.all([
    listUsers(filter),
    db.plan.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" }, select: { code: true, nameFr: true, nameEn: true, priceXaf: true } }),
    db.exam.findMany({ orderBy: [{ sortOrder: "asc" }, { code: "asc" }], select: { code: true, nameFr: true, nameEn: true } }),
    getTranslations("admin.users"),
  ]);
  const planName = (code: string) => { const p = plans.find((x) => x.code === code); return p ? (locale === "en" ? p.nameEn : p.nameFr) : code; };
  const examName = new Map(exams.map((e) => [e.code, locale === "en" ? e.nameEn : e.nameFr]));
  const examOptions = exams.map((e) => ({ code: e.code, name: locale === "en" ? e.nameEn : e.nameFr }));
  const paidPlans = plans.filter((p) => p.priceXaf > 0).map((p) => ({ code: p.code, name: locale === "en" ? p.nameEn : p.nameFr }));
  const date = (d: Date) => new Intl.DateTimeFormat(locale, { dateStyle: "short", timeZone: "Africa/Douala" }).format(d);
  const pages = Math.max(1, Math.ceil(total / USERS_PAGE_SIZE));
  const pageHref = (page: number) => `/admin/users?${new URLSearchParams({ q: filter.q, role: filter.role, status: filter.status, page: String(page) })}`;

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <CreateUserForm />
      <form method="get" className="mt-4 flex flex-wrap items-end gap-3 rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line">
        <label className="block grow">
          <span className="text-sm">{t("search")}</span>
          <input name="q" defaultValue={filter.q} maxLength={120} placeholder={t("searchHint")} className={`${FIELD} block w-full`} />
        </label>
        <label className="block">
          <span className="text-sm">{t("role")}</span>
          <select name="role" defaultValue={filter.role} className={`${FIELD} block`}>
            {(["ALL", "STUDENT", "PARENT", "ADMIN"] as const).map((r) => <option key={r} value={r}>{t(`role_${r}`)}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm">{t("status")}</span>
          <select name="status" defaultValue={filter.status} className={`${FIELD} block`}>
            {(["ALL", "ACTIVE", "SUSPENDED"] as const).map((s) => <option key={s} value={s}>{t(`status_${s}`)}</option>)}
          </select>
        </label>
        <button className="rounded-lg bg-brand px-4 py-2 font-semibold text-on-brand transition hover:bg-brand-strong">{t("filter")}</button>
      </form>

      <p className="mt-3 text-sm text-muted">{t("count", { n: total })}</p>

      <ul className="mt-2 space-y-3">
        {rows.map((u) => (
          <li key={u.id} className={`rounded-xl bg-surface p-4 shadow-sm ring-1 ring-line ${u.suspendedAt ? "border-l-4 border-red-600" : ""}`}>
            <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
              <div className="min-w-0">
                <p className="truncate font-semibold">{u.name ?? "—"}</p>
                <p className="truncate text-sm text-muted">{u.email}</p>
                <p className="mt-1 text-xs text-muted">
                  {t(`role_${u.role}`)} · {t("since", { date: date(u.createdAt) })}
                  {u.suspendedAt && <span className="ml-1 font-semibold text-red-600">· {t("suspendedOn", { date: date(u.suspendedAt) })}</span>}
                </p>
              </div>
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-muted">{t("level")}</dt>
                <dd>{[u.className, u.series].filter(Boolean).join(" ") || "—"}</dd>
                <dt className="text-muted">{t("target")}</dt>
                <dd>{u.targetExam ? examName.get(u.targetExam) ?? u.targetExam : "—"}</dd>
                <dt className="text-muted">{t("mastery")}</dt>
                <dd>{u.mastery == null ? t("noActivity") : t("masteryValue", { pct: Math.round(u.mastery * 100), n: u.topicsWorked })}</dd>
                <dt className="text-muted">{t("lastActivity")}</dt>
                <dd>{u.lastActivity ? date(u.lastActivity) : "—"}</dd>
                <dt className="text-muted">{t("plan")}</dt>
                <dd>{u.plan ? t("planValue", { name: planName(u.plan.code), date: date(u.plan.endsAt), kind: u.plan.paid ? t("paid") : t("offered") }) : t("free")}</dd>
                {u.role === "STUDENT" && u.targetExam && (
                  <dd className="col-span-2 mt-1">
                    <LevelForm userId={u.id} targetExam={u.targetExam} className={u.className ?? ""} exams={examOptions} />
                  </dd>
                )}
              </dl>
              {u.id !== adminId && u.role !== "ADMIN" ? (
                <UserActions userId={u.id} role={u.role as "STUDENT" | "PARENT"} suspended={Boolean(u.suspendedAt)} canSuspend hasPlan={Boolean(u.plan)} plans={paidPlans} />
              ) : (
                <p className="text-sm text-muted">{t("adminLocked")}</p>
              )}
            </div>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav aria-label={t("pagination")} className="mt-4 flex items-center gap-3 text-sm">
          {filter.page > 1 && <Link className="underline" href={pageHref(filter.page - 1)}>{t("prev")}</Link>}
          <span>{t("page", { page: filter.page, pages })}</span>
          {filter.page < pages && <Link className="underline" href={pageHref(filter.page + 1)}>{t("next")}</Link>}
        </nav>
      )}
    </>
  );
}
