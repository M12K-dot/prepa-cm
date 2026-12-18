// Adresse publique canonique : domaine de production Vercel, ou la variable explicite si un domaine propre est branché.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://prepa-cm.vercel.app")).replace(/\/$/, "");
