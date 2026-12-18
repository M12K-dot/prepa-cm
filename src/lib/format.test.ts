import { describe, expect, it } from "vitest";
import { formatPhone, formatXaf, fromSaspayAmount, toE164Cameroon, toSaspayAmount } from "./format";

describe("XAF", () => {
  it("affiche avec espaces et FCFA", () => {
    expect(formatXaf(12500)).toBe("12 500 FCFA");
    expect(formatXaf(3000)).toBe("3 000 FCFA");
    expect(formatXaf(0)).toBe("0 FCFA");
    expect(formatXaf(16000000)).toBe("16 000 000 FCFA");
  });
  it("refuse les décimales", () => expect(() => formatXaf(12.5)).toThrow());
  it("envoie une chaîne décimale à SasPay", () => {
    expect(toSaspayAmount(2500)).toBe("2500.00");
    expect(() => toSaspayAmount(0)).toThrow();
    expect(() => toSaspayAmount(2.5)).toThrow();
  });
  it("lit le montant SasPay sans float", () => {
    expect(fromSaspayAmount("2500.00")).toBe(2500);
    expect(fromSaspayAmount(3000)).toBe(3000);
    expect(fromSaspayAmount("8000")).toBe(8000);
    expect(() => fromSaspayAmount("2500.50")).toThrow();
    expect(() => fromSaspayAmount("abc")).toThrow();
  });
});

describe("téléphone", () => {
  it("normalise en E.164", () => {
    expect(toE164Cameroon("677 12 34 56")).toBe("+237677123456");
    expect(toE164Cameroon("+237 6 77 12 34 56")).toBe("+237677123456");
    expect(toE164Cameroon("00237677123456")).toBe("+237677123456");
    expect(toE164Cameroon("237677123456")).toBe("+237677123456");
  });
  it("rejette les numéros invalides", () => {
    expect(toE164Cameroon("22212345")).toBeNull();
    expect(toE164Cameroon("+33612345678")).toBeNull();
  });
  it("formate pour l'affichage", () => expect(formatPhone("+237677123456")).toBe("+237 677 12 34 56"));
});
