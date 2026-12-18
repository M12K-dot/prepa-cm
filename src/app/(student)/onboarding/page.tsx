import { getTranslations } from "next-intl/server";
import { availableExams } from "@/server/profile";
import { requireUser } from "@/server/session";
import { OnboardingForm } from "../forms";

export default async function OnboardingPage() {
  const { locale } = await requireUser();
  const [t, exams] = await Promise.all([getTranslations("onboarding"), availableExams()]);
  return (
    <>
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <OnboardingForm exams={exams.map((e) => ({ code: e.code, name: locale === "en" ? e.nameEn : e.nameFr, group: e.track, ready: e.ready }))} />
    </>
  );
}
