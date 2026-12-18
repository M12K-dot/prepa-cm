import { getLocale, getTranslations } from "next-intl/server";
import { setLocaleAction } from "@/app/(auth)/actions";

export async function LangSwitch() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("app")]);
  return (
    <form action={setLocaleAction}>
      <input type="hidden" name="locale" value={locale === "fr" ? "en" : "fr"} />
      <button className="text-sm underline">{t("switchLang")}</button>
    </form>
  );
}
