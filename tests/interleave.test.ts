// Entraînement mélangé : alterne les matières, garde la notion la plus faible de chacune en premier.
import { describe, expect, it } from "vitest";
import { interleave } from "@/server/plan";

describe("interleave", () => {
  it("alterne les matières dans l'ordre de faiblesse", () => {
    const items = [
      { id: 1, subject: "MATH" }, { id: 2, subject: "MATH" }, { id: 3, subject: "PC" },
      { id: 4, subject: "SVT" }, { id: 5, subject: "PC" },
    ];
    expect(interleave(items, 4).map((i) => i.id)).toEqual([1, 3, 4, 2]);
    expect(interleave(items, 10)).toHaveLength(5);
    expect(interleave([], 4)).toEqual([]);
  });
});
