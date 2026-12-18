import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { auth, signOut } from "@/auth";
import { db } from "@/lib/db";
import { hasCompletedDiagnostic } from "@/server/diagnostic";

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  // Élève : on l'envoie à l'étape suivante de son parcours (profil → diagnostic → plan).
  if (session.user.role === "STUDENT") {
    const profile = await db.studentProfile.findUnique({ where: { userId: session.user.id }, select: { userId: true } });
    redirect(!profile ? "/onboarding" : (await hasCompletedDiagnostic(session.user.id)) ? "/plan" : "/diagnostic");
  }
  if (session.user.role === "PARENT") redirect("/parent");
  if (session.user.role === "ADMIN") redirect("/admin");
  const [t, a] = await Promise.all([getTranslations("dashboard"), getTranslations("auth")]);

  return (
    <main className="mx-auto max-w-3xl p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}>
          <button className="text-sm text-muted underline transition hover:text-ink">{a("logout")}</button>
        </form>
      </header>
      <p className="mt-6 text-lg">{t("hello", { name: session.user.name ?? session.user.email ?? "" })}</p>
      <p className="mt-2 text-muted">{t("nextStep")}</p>
    </main>
  );
}
