import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { tournamentView } from "@/server/tournament";
import { requireUser } from "@/server/session";
import { TournamentGame } from "./game";

export default async function TournamentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId, locale } = await requireUser();
  const { id } = await params;
  const view = await tournamentView(userId, id, locale);
  if (!view) redirect("/tournoi");
  const t = await getTranslations("tournoi");

  return (
    <>
      <Link href="/tournoi" className="text-sm text-brand underline">{t("backToList")}</Link>
      <h1 className="mt-2 text-2xl font-bold">{view.subjectName}</h1>
      <p className="mt-1 text-sm text-muted">{t("size", { size: view.size })} · {t(`status.${view.status}`)}</p>
      <TournamentGame view={view} />
    </>
  );
}
