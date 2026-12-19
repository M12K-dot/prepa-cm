import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { duelView } from "@/server/duel";
import { requireUser } from "@/server/session";
import { DuelGame } from "./game";

export default async function DuelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId, locale } = await requireUser();
  const { id } = await params;
  const view = await duelView(userId, id, locale);
  if (!view) redirect("/duel");
  const t = await getTranslations("duel");

  return (
    <>
      <Link href="/duel" className="text-sm text-brand underline">{t("backToList")}</Link>
      <h1 className="mt-2 text-2xl font-bold">{view.subjectName}</h1>
      <p className="mt-1 text-sm text-muted">{view.mode === "LIVE" ? t("modeLive") : t("modeAsync")} · {view.opponent.name ? t("vs", { name: view.opponent.name }) : t("vsPending")}</p>
      <DuelGame view={view} />
    </>
  );
}
