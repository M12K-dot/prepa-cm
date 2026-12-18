import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("app");
  const description = `${t("tagline")} ${t("seoDescription")}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${t("name")} — ${t("seoTitle")}`, template: `%s | ${t("name")}` },
    description,
    keywords: t("seoKeywords").split(","),
    applicationName: t("name"),
    openGraph: { type: "website", siteName: t("name"), locale: "fr_CM", alternateLocale: ["en_CM"], title: `${t("name")} — ${t("seoTitle")}`, description },
    twitter: { card: "summary_large_image", title: `${t("name")} — ${t("seoTitle")}`, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    category: "education",
    // Jeton public de la Search Console (preuve de propriété du domaine pour l'écran de consentement Google).
    verification: { google: "mRkBh1421lRU9I_fgxtwo9EpNk6kKww6S-_TPIF6UmY" },
  };
}

export const viewport: Viewport = { themeColor: "#047857", width: "device-width", initialScale: 1 };

// Deux polices variables latines, auto-hébergées et mises en cache par le service worker :
// titres à caractère (Bricolage Grotesque), texte courant très lisible sur petit écran (Plus Jakarta Sans).
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-body-face", display: "swap" });

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Anti-flash : applique le thème sombre avant le premier rendu si l'élève l'a choisi. Défaut clair. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink antialiased">
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
