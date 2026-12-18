// Épreuves : séquences limitées à la classe de l'élève, corrigé caché pour les questions non traitées.
import { describe, expect, it } from "vitest";
import { CLASS_NAMES } from "@/lib/classes";
import { hideIfUnanswered } from "@/server/exercise-view";
import { classFromText, sequenceClasses } from "@/server/mock";

describe("épreuves de séquence", () => {
  it("ne propose que la classe déclarée", () => {
    expect(sequenceClasses("BEPC", "4e", "BEPC")).toEqual(["CL_4E"]);
    expect(sequenceClasses("PROBATOIRE_C", "1ère C", "PROBATOIRE")).toEqual(["CL_1ERE"]);
  });
  it("sans classe : celle de l'année d'examen", () => {
    expect(sequenceClasses("PROBATOIRE_C", null, "PROBATOIRE")).toEqual(["CL_1ERE"]);
    expect(sequenceClasses("BEPC", "", "BEPC")).toEqual(["CL_3E"]);
  });
  it("reconnaît chaque classe de la liste qui a des séquences", () => {
    for (const c of ["4e", "3e", "2nde C", "1ère D", "Tle A", "Form 4", "Lower Sixth"] as const) {
      expect(CLASS_NAMES).toContain(c);
      expect(classFromText(c)).toHaveLength(1);
    }
  });
});

describe("corrigé d'une question non traitée", () => {
  it("cache la réponse attendue et les étapes", () => {
    const c = hideIfUnanswered({ isCorrect: false, given: "", correctLabel: "12", whyWrong: null, steps: ["a", "b"], points: 0, maxPoints: 2 });
    expect(c).toMatchObject({ unanswered: true, correctLabel: "", steps: [], maxPoints: 2 });
  });
});
