import { z } from "zod";
import { db } from "@/lib/db";

// Relevés d'appareil : statistiques d'audience non nominatives pour tous les utilisateurs connectés
// (type d'appareil, système, navigateur, réseau, ville approx. via IP). Le modèle précis du téléphone et
// la position ne sont gardés que si l'utilisateur a coché l'accord (User.deviceOptIn). Jamais vendu ni partagé.

export const deviceSchema = z.object({
  model: z.string().trim().max(60).optional(),
  platform: z.string().trim().max(30).optional(),
  platformVersion: z.string().trim().max(20).optional(),
  ua: z.string().max(400),
  mobile: z.boolean().optional(),
  screen: z.string().regex(/^\d{2,5}x\d{2,5}$/).optional(),
  language: z.string().max(20).optional(),
  timezone: z.string().max(60).optional(),
  connection: z.enum(["slow-2g", "2g", "3g", "4g"]).optional(),
  lat: z.number().min(-90).max(90).optional(),
  lng: z.number().min(-180).max(180).optional(),
});
export type DeviceInput = z.infer<typeof deviceSchema>;

// Préfixes de modèles Android courants au Cameroun → marque.
const BRANDS: [RegExp, string][] = [
  [/^SM-|samsung|galaxy/i, "Samsung"],
  [/^TECNO|^(KA|KB|KC|KD|KE|KF|KG|KH|KI|KJ|LC|LD|LE|LF|LG|LH|BD|BE|BF|BG|CK|CL|CM)\d/i, "Tecno"],
  [/^Infinix|^X\d{3,4}[A-Z]?$/i, "Infinix"],
  [/^itel|^(A|L|P|S|W)\d{3,4}[A-Z]?$/i, "itel"],
  [/redmi|xiaomi|poco|^M\d{4}|^\d{4,}[A-Z]{2,}/i, "Xiaomi"],
  [/iphone|ipad/i, "Apple"],
  [/huawei|^(ELE|VOG|MAR|JNY|ANA|NOH)-/i, "Huawei"],
  [/^(CPH|RMX)\d|oppo|realme/i, "Oppo / Realme"],
  [/^V\d{4}|vivo/i, "Vivo"],
  [/nokia|^TA-\d/i, "Nokia"],
  [/^moto|motorola|^XT\d/i, "Motorola"],
  [/pixel/i, "Google"],
];

export function brandOf(model: string | undefined, ua: string): string | null {
  for (const [re, brand] of BRANDS) if ((model && re.test(model)) || re.test(ua)) return brand;
  return null;
}

export function osOf(input: Pick<DeviceInput, "platform" | "platformVersion" | "ua">): string | null {
  const v = input.platformVersion ? ` ${input.platformVersion.split(".")[0]}` : "";
  if (input.platform && input.platform !== "Unknown") return `${input.platform}${v}`;
  // Du plus précis au plus vague : « Linux » apparaît aussi dans les agents Android.
  for (const re of [/Android \d+/, /iPhone OS \d+/, /Windows NT [\d.]+/, /Mac OS X [\d_]+/, /CrOS/, /Linux/]) {
    const m = input.ua.match(re);
    if (m) return m[0].replace("iPhone OS", "iOS").replace(/_/g, ".");
  }
  return null;
}

const BROWSER_NAMES: Record<string, string> = { OPR: "Opera", SamsungBrowser: "Samsung Internet", UCBrowser: "UC Browser", Edg: "Edge", Version: "Safari" };

export function browserOf(ua: string): string | null {
  const m = ua.match(/(OPR|Opera Mini|SamsungBrowser|UCBrowser|Edg|Firefox|Chrome|Version(?=.*Safari))\/\d+/);
  if (!m) return null;
  const [name, ver] = m[0].split("/");
  return `${BROWSER_NAMES[name] ?? name} ${ver}`;
}

const round2 = (n: number | undefined) => (n === undefined ? null : Math.round(n * 100) / 100); // ~1 km : jamais l'adresse exacte
const DAY_MS = 24 * 3600 * 1000;

export interface IpGeo {
  country?: string | null;
  region?: string | null;
  city?: string | null;
}

// Enregistre un relevé si l'accord est donné, au plus un par jour pour un même appareil. Renvoie true si enregistré.
export async function recordDevice(userId: string, input: DeviceInput, geo: IpGeo, now = new Date()): Promise<boolean> {
  const user = await db.user.findUnique({ where: { id: userId }, select: { deviceOptIn: true, deletedAt: true } });
  if (!user || user.deletedAt) return false;
  // Sans accord : audience non nominative uniquement (ni modèle précis, ni position).
  const model = user.deviceOptIn ? input.model || null : null;
  const brand = brandOf(user.deviceOptIn ? input.model : undefined, input.ua);
  const os = osOf(input);
  const recent = await db.deviceSnapshot.findFirst({ where: { userId, model, os, createdAt: { gt: new Date(now.getTime() - DAY_MS) } }, select: { id: true } });
  if (recent) return false;
  const deviceType = /iPad|Tablet/i.test(input.ua) ? "tablet" : input.mobile || /Mobi|Android/i.test(input.ua) ? "mobile" : "desktop";
  await db.deviceSnapshot.create({
    data: {
      userId, brand, model, os, browser: browserOf(input.ua), deviceType,
      screen: input.screen ?? null, language: input.language ?? null, timezone: input.timezone ?? null, connection: input.connection ?? null,
      country: geo.country ?? null, region: geo.region ?? null, city: geo.city ?? null,
      lat: user.deviceOptIn ? round2(input.lat) : null, lng: user.deviceOptIn ? round2(input.lng) : null, createdAt: now,
    },
  });
  return true;
}

const FIELDS = ["brand", "os", "browser", "deviceType", "connection", "city", "region", "screen"] as const;
type Field = (typeof FIELDS)[number];

export interface AudienceStats {
  users: number;
  optedIn: number;
  devices: number;
  by: Record<Field, { label: string; count: number }[]>;
  points: { lat: number; lng: number; count: number }[];
}

// Vue de l'admin : chaque appareil compte une fois (son relevé le plus récent), par nombre d'utilisateurs distincts.
export async function audienceStats(): Promise<AudienceStats> {
  const [users, optedIn, rows] = await Promise.all([
    db.user.count({ where: { deletedAt: null } }),
    db.user.count({ where: { deletedAt: null, deviceOptIn: true } }),
    db.deviceSnapshot.findMany({ where: { user: { deletedAt: null } }, orderBy: { createdAt: "desc" }, take: 20_000 }),
  ]);
  const latest = new Map<string, (typeof rows)[number]>();
  for (const r of rows) {
    const key = `${r.userId}|${r.model}|${r.os}`;
    if (!latest.has(key)) latest.set(key, r);
  }
  const list = [...latest.values()];
  const by = Object.fromEntries(
    FIELDS.map((f) => {
      const counts = new Map<string, Set<string>>();
      for (const r of list) {
        const v = r[f] ?? "?";
        if (!counts.has(v)) counts.set(v, new Set());
        counts.get(v)!.add(r.userId);
      }
      return [f, [...counts].map(([label, s]) => ({ label, count: s.size })).sort((a, b) => b.count - a.count).slice(0, 12)];
    }),
  ) as AudienceStats["by"];
  const grid = new Map<string, { lat: number; lng: number; users: Set<string> }>();
  for (const r of list) {
    if (r.lat === null || r.lng === null) continue;
    const lat = Math.round(r.lat * 10) / 10, lng = Math.round(r.lng * 10) / 10; // carrés d'environ 11 km dans la vue
    const k = `${lat},${lng}`;
    if (!grid.has(k)) grid.set(k, { lat, lng, users: new Set() });
    grid.get(k)!.users.add(r.userId);
  }
  return { users, optedIn, devices: list.length, by, points: [...grid.values()].map((g) => ({ lat: g.lat, lng: g.lng, count: g.users.size })) };
}
