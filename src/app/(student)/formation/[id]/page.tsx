import { notFound } from "next/navigation";
import { requireUser } from "@/server/session";
import { formationJobView } from "@/server/formation";
import { FormationJobView } from "../formation-job";

export default async function FormationJobPage({ params }: { params: Promise<{ id: string }> }) {
  const { userId } = await requireUser();
  const { id } = await params;
  const view = await formationJobView(userId, id);
  if (!view) notFound();
  return <FormationJobView initial={view} />;
}
