import { describe, expect, it } from "vitest";
import { ALERT_ATTEMPTS, alertsOf, deviceLabel } from "@/server/security";

const at = (min: number, ip: string | null, email: string | null = null) => ({ createdAt: new Date(Date.UTC(2026, 11, 6, 10, min)), ip, email, city: "Douala", device: null });

describe("alertsOf", () => {
  it("alerte dès 5 tentatives en 15 minutes depuis une même IP", () => {
    const events = Array.from({ length: ALERT_ATTEMPTS }, (_, i) => at(i * 3, "1.2.3.4"));
    expect(alertsOf(events)).toMatchObject([{ by: "ip", value: "1.2.3.4", attempts: 5 }]);
  });

  it("ignore des tentatives trop espacées", () => {
    const events = Array.from({ length: ALERT_ATTEMPTS }, (_, i) => at(i * 5, "1.2.3.4")); // 20 min d'écart total
    expect(alertsOf(events)).toEqual([]);
  });

  it("alerte aussi sur un compte visé depuis plusieurs IP", () => {
    const events = Array.from({ length: ALERT_ATTEMPTS }, (_, i) => at(i, `10.0.0.${i}`, "eleve@prepa.test"));
    expect(alertsOf(events)).toMatchObject([{ by: "email", value: "eleve@prepa.test" }]);
  });
});

it("deviceLabel lit un téléphone Android", () => {
  expect(deviceLabel("Mozilla/5.0 (Linux; Android 13; SM-A145F) AppleWebKit/537.36 Chrome/120.0 Mobile Safari/537.36")).toMatch(/Android/);
});
