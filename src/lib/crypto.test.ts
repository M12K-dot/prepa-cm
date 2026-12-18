import { randomBytes } from "node:crypto";
import { beforeAll, describe, expect, it } from "vitest";
import { decrypt, encrypt } from "./crypto";

describe("chiffrement AES-GCM", () => {
  beforeAll(() => {
    process.env.ENCRYPTION_KEY = randomBytes(32).toString("base64");
  });
  it("aller-retour", () => {
    const c = encrypt("+237677123456");
    expect(c).not.toContain("677");
    expect(decrypt(c)).toBe("+237677123456");
  });
  it("IV aléatoire : deux chiffrements différents", () => expect(encrypt("x")).not.toBe(encrypt("x")));
  it("détecte une altération", () => {
    const [iv, tag, data] = encrypt("secret").split(".");
    const tampered = [iv, tag, Buffer.from("autre").toString("base64url")].join(".");
    expect(() => decrypt(tampered)).toThrow();
    expect(data).toBeTruthy();
  });
});
