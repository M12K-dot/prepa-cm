import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { btn } from "@/lib/ui";
import { listMocks, redoTargets, sequenceClasses } from "@/server/mock";
import { requireUser } from "@/server/session";

type Mock = Awaited<ReturnType<typeof listMocks>>[number];

// Trois rayons : sujets type examen, épreuves de séquence de la classe, entraînement par matière (rangé par matière).
const SHELVES = ["PAPER", "SEQUENCE", "SUBJECT"] as const;

export default async function MockListPage() {
  const { userId, locale } = await requireUser();
  const profile = await db.studentProfile.findUnique({ where: { userId } });
  if (!profile?.targetExam) redirect("/onboarding");
  const [t, r, mocks] = await Promise.all([getTranslations("mock"), getTranslations("nav"), listMocks(profile.targetExam, sequenceClasses(profile.targetExam, profile.className, profile.track))]);
  // Meilleure note de l'élève par épreuve rendue : les épreuves pas encore faites passent devant.
  const done = await db.mockAttempt.groupBy({ by: ["mockExamId"], where: { userId, submittedAt: { not: null }, mockExamId: { in: mocks.map((m) => m.id) } }, _max: { score: true, submittedAt: true } });
  const best = new Map(done.map((d) => [d.mockExamId, d._max.score ?? 0]));
  // « Refaire » un ancien sujet figé renvoie vers un autre sujet du même examen + matière + type non encore fait.
  const lastDone = new Map(done.map((d) => [d.mockExamId, d._max.submittedAt?.getTime() ?? null]));
  const redo = redoTargets(mocks.map((m) => ({ id: m.id, examCode: m.examCode, subjectCode: m.subjectCode, kind: m.kind, lastDoneAt: lastDone.get(m.id) ?? null })));
  const codes = [...new Set(mocks.flatMap((m) => (m.subjectCode ? [m.subjectCode] : [])))];
  const subjects = await db.subject.findMany({ where: { code: { in: codes } } });
  const nameOf = new Map(subjects.map((s) => [s.code, locale === "en" ? s.nameEn : s.nameFr]));
  const bySubject = (items: Mock[]) =>
    [...codes.map((c) => ({ key: c, name: nameOf.get(c) ?? c })).sort((a, b) => a.name.localeCompare(b.name)), { key: null, name: t("mixed") }]
      .map((g) => ({ ...g, items: items.filter((m) => (m.subjectCode ?? null) === g.key).sort((a, b) => Number(best.has(a.id)) - Number(best.has(b.id))) }))
      .filter((g) => g.items.length > 0);
  const duration = (min: number) => (min >= 60 ? t("hours", { h: Math.floor(min / 60), m: String(min % 60).padStart(2, "0") }) : t("duration", { min }));

  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      {mocks.length === 0 && <p className="mt-6 text-muted">{t("none")}</p>}
      {SHELVES.map((kind) => {
        const items = mocks.filter((m) => m.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} className="mt-10 rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-line">
            <h2 className="flex items-center gap-2 text-xl font-bold"><span className="h-6 w-1.5 rounded-full bg-brand" />{t(`shelf_${kind}`)}</h2>
            <p className="mt-1 text-sm text-muted">{t(`shelfHelp_${kind}`)}</p>
            {bySubject(items).map((g) => (
              <div key={g.key ?? "mixed"} className="mt-5">
                <h3 className="font-semibold text-ink">{g.name}</h3>
                <ul className="mt-2 grid gap-3">
                  {g.items.map((m) => (
                    <li key={m.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-2 p-4 ring-1 ring-line">
                      <span className="min-w-0">
                        <span className="font-medium">{locale === "en" ? m.titleEn : m.titleFr}</span>
                        <span className="ml-2 text-sm text-muted">{duration(m.durationMin)}</span>
                        {best.has(m.id) && <span className="ml-2 rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">{t("doneBest", { score: best.get(m.id)! })}</span>}
                      </span>
                      <Link href={`/mock/${best.has(m.id) ? (redo.get(m.id) ?? m.id) : m.id}`} className={btn(best.has(m.id) ? "outline" : "primary", "sm")}>{best.has(m.id) ? t("redo") : t("start")}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        );
      })}
      <Link href={`/ranking/${profile.targetExam}`} className="mt-8 inline-block font-semibold text-brand underline">{r("ranking")}</Link>
    </>
  );
}
