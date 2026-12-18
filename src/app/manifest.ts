import type { MetadataRoute } from "next";

// Manifeste PWA : icônes Android / « Ajouter à l'écran d'accueil » (générées depuis le symbole Marches).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Prépa CM",
    short_name: "Prépa CM",
    description: "Diagnostic, plan de révision et épreuves blanches : BEPC, Probatoire, BAC, Concours, GCE.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#FAFAF9",
    theme_color: "#047857",
    lang: "fr",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
