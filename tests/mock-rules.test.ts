// Épreuves : séquences limitées à la classe de l'élève, corrigé caché pour les questions non traitées.
import { describe, expect, it } from "vitest";
import { CLASS_NAMES } from "@/lib/classes";
import { hideIfUnanswered } from "@/server/exercise-view";
import { classFromText, redoTargets, sequenceClasses, type RedoCandidate } from "@/server/mock";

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

describe("rotation « Refaire » d'un sujet figé", () => {
  const m = (id: string, lastDoneAt: number | null, over: Partial<RedoCandidate> = {}): RedoCandidate =>
    ({ id, examCode: "BAC_C", subjectCode: "MATH", kind: "PAPER", lastDoneAt, ...over });

  it("préfère un sujet jamais fait au sujet déjà rendu", () => {
    const r = redoTargets([m("p1", 100), m("p2", null)]);
    expect(r.get("p1")).toBe("p2"); // jamais fait passe devant
    expect(r.get("p2")).toBe("p1");
  });

  it("entre sujets tous faits, renvoie le moins récemment fait", () => {
    const r = redoTargets([m("p1", 300), m("p2", 100), m("p3", 200)]);
    expect(r.get("p1")).toBe("p2"); // le plus ancien des autres
    expect(r.get("p3")).toBe("p2");
    expect(r.get("p2")).toBe("p3"); // p2 exclu de ses propres candidats
  });

  it("seul de son groupe : refait le même", () => {
    const r = redoTargets([m("solo", 100)]);
    expect(r.get("solo")).toBe("solo");
  });

  it("ne mélange pas matières, examens ni types différents", () => {
    const r = redoTargets([m("math", 100), m("phys", null, { subjectCode: "PHY" })]);
    expect(r.get("math")).toBe("math"); // seul PAPER MATH BAC_C
    expect(r.get("phys")).toBe("phys");
  });

  it("ignore les épreuves par matière (SUBJECT), qui tirent déjà des questions neuves", () => {
    const r = redoTargets([m("s1", 100, { kind: "SUBJECT" }), m("s2", null, { kind: "SUBJECT" })]);
    expect(r.has("s1")).toBe(false);
    expect(r.has("s2")).toBe(false);
  });
});

describe("corrigé d'une question non traitée", () => {
  it("cache la réponse attendue et les étapes", () => {
    const c = hideIfUnanswered({ isCorrect: false, given: "", correctLabel: "12", whyWrong: null, steps: ["a", "b"], points: 0, maxPoints: 2 });
    expect(c).toMatchObject({ unanswered: true, correctLabel: "", steps: [], maxPoints: 2 });
  });
});
