import { getTranslations } from "next-intl/server";
import { googleEnabled } from "@/auth";
import { ClearOfflineCache } from "@/components/offline";
import { AuthForm } from "../auth-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ suspended?: string }> }) {
  const [{ suspended }, t] = await Promise.all([searchParams, getTranslations("auth.errors")]);
  return (
    <>
      <ClearOfflineCache />
      {suspended && <p role="alert" className="mx-auto mt-6 max-w-md rounded-lg bg-red-50 p-3 text-sm text-red-800 dark:bg-red-500/10 dark:text-red-200">{t("suspended")}</p>}
      <AuthForm mode="login" googleEnabled={googleEnabled} />
    </>
  );
}
