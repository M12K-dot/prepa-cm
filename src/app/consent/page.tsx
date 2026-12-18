import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { BrandMark } from "@/components/brand-mark";
import { CompleteAccountForm } from "../(auth)/auth-form";

// Étape obligatoire au premier passage d'un compte Google ou créé par l'admin : infos et consentement explicite.
export default async function ConsentPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const user = await db.user.findUnique({ where: { id: session.user.id }, select: { consentAt: true, deletedAt: true, suspendedAt: true, name: true, role: true } });
  if (!user || user.deletedAt) redirect("/login");
  if (user.suspendedAt) redirect("/login?suspended=1");
  if (user.consentAt) redirect("/dashboard");
  const t = await getTranslations("auth");
  return (
    <main className="mx-auto max-w-md p-6">
      <BrandMark size={32} />
      <h1 className="mt-6 text-2xl font-bold">{t("consentTitle")}</h1>
      <p className="mt-1 text-sm text-muted">{t("completeHelp")}</p>
      <CompleteAccountForm defaultName={user.name ?? ""} isAdmin={user.role === "ADMIN"} />
    </main>
  );
}
