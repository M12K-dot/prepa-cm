import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];

// Langue : cookie « locale », sinon en-tête Accept-Language, sinon français.
export default getRequestConfig(async () => {
  const fromCookie = (await cookies()).get("locale")?.value;
  const fromHeader = (await headers()).get("accept-language")?.slice(0, 2);
  const pick = [fromCookie, fromHeader].find((l): l is Locale => LOCALES.includes(l as Locale)) ?? "fr";
  return { locale: pick, messages: (await import(`../../messages/${pick}.json`)).default };
});
