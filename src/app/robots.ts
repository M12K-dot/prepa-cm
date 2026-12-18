import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Espaces privés (compte, paiement, administration) : rien à indexer.
const PRIVATE = ["/admin", "/api/", "/account", "/billing", "/calendar", "/checkout", "/consent", "/dashboard", "/diagnostic", "/learn", "/mock", "/offline", "/onboarding", "/parent", "/plan", "/practice", "/ranking", "/revision"];
// Moteurs de recherche et assistants IA explicitement accueillis : le catalogue public doit pouvoir être cité.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot", "meta-externalagent", "DuckAssistBot", "MistralAI-User"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: PRIVATE }, ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
