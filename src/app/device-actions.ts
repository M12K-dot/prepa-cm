"use server";

import { headers } from "next/headers";
import { auth } from "@/auth";
import { deviceSchema, recordDevice } from "@/server/devices";

const decode = (v: string | null) => {
  if (!v) return null;
  try {
    return decodeURIComponent(v).slice(0, 80);
  } catch {
    return null;
  }
};

// Relevé envoyé par DeviceReporter. Ignoré sans session ou sans accord (vérifié dans recordDevice).
export async function reportDeviceAction(input: unknown): Promise<boolean> {
  const session = await auth();
  const userId = session?.user?.id;
  const parsed = deviceSchema.safeParse(input);
  if (!userId || !parsed.success) return false;
  const h = await headers();
  return recordDevice(userId, parsed.data, { country: decode(h.get("x-vercel-ip-country")), region: decode(h.get("x-vercel-ip-country-region")), city: decode(h.get("x-vercel-ip-city")) });
}
