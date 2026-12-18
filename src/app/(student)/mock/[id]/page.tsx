import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import { QuotaNotice } from "@/components/quota-notice";
import { QuotaError } from "@/server/billing";
import { startMock } from "@/server/mock";
import { requireUser } from "@/server/session";
import { MockCopy } from "./copy";

export default async function MockPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { userId, locale } = await requireUser();
  const mock = await db.mockExam.findUnique({ where: { id: id.slice(0, 64) } });
  if (!mock) notFound();
  const t = await getTranslations("mock");
  let started: Awaited<ReturnType<typeof startMock>>;
  try {
    started = await startMock(userId, mock.id, locale);
  } catch (e) {
    if (e instanceof QuotaError) return <QuotaNotice kind="mock" />;
    throw e;
  }
  return (
    <>
      <h1 className="text-2xl font-bold">{locale === "en" ? mock.titleEn : mock.titleFr}</h1>
      <p className="text-muted">{t("intro", { min: started.durationMin, n: started.exercises.length })}</p>
      <MockCopy
        attemptId={started.attemptId}
        examCode={mock.examCode}
        deadline={started.deadline.toISOString()}
        serverNow={new Date().toISOString()}
        exercises={started.exercises}
        headings={started.headings}
        initial={started.draft}
        paused={started.paused}
        pauseLeftSec={started.pauseLeftSec}
      />
    </>
  );
}
