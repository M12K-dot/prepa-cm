import { describe, it, expect } from "vitest";
import { terms, matchTopics, MATCH_RULES, type TopicDoc } from "./formation";

describe("terms", () => {
  it("normalise, enlève accents, mots vides et nombres seuls", () => {
    const t = terms("Résoudre l'équation du second degré : 2x + 5 = 0 (4 points)");
    expect(t.has("resoudre")).toBe(true);
    expect(t.has("equation")).toBe(true);
    expect(t.has("second")).toBe(true);
    expect(t.has("degre")).toBe(true);
    expect(t.has("les")).toBe(false); // mot vide
    expect(t.has("points")).toBe(false); // mot vide (habillage d'épreuve)
    expect(t.has("2")).toBe(false); // nombre seul
  });

  it("écarte les tokens trop courts", () => {
    expect(terms("x y de la a").size).toBe(0);
  });
});

const DOCS: TopicDoc[] = [
  { code: "MATH.SECOND_DEGRE", subjectCode: "MATH", weight: 3, text: "Équation du second degré, discriminant, racines, parabole, factorisation" },
  { code: "MATH.VECTEURS", subjectCode: "MATH", weight: 2, text: "Vecteurs du plan, coordonnées, produit scalaire, colinéarité" },
  { code: "SVT.CELLULE", subjectCode: "SVT", weight: 2, text: "La cellule, membrane, noyau, mitochondrie, respiration cellulaire" },
];

describe("matchTopics", () => {
  it("classe la bonne notion en tête", () => {
    const paper = "Résoudre l'équation du second degré. Calculer le discriminant puis les racines.";
    const m = matchTopics(DOCS, paper);
    expect(m[0].code).toBe("MATH.SECOND_DEGRE");
    expect(m[0].score).toBe(1); // meilleur = 1 après normalisation
    expect(m[0].hits).toBeGreaterThanOrEqual(MATCH_RULES.minHits);
  });

  it("écarte une notion qui partage moins de minHits termes", () => {
    const paper = "Étudier la cellule : membrane, noyau, mitochondrie.";
    const m = matchTopics(DOCS, paper);
    expect(m.map((x) => x.code)).toContain("SVT.CELLULE");
    expect(m.map((x) => x.code)).not.toContain("MATH.VECTEURS"); // 0 terme commun
  });

  it("renvoie vide quand le texte est hors programme", () => {
    expect(matchTopics(DOCS, "lorem ipsum dolor sit amet consectetur")).toEqual([]);
  });

  it("renvoie vide sans texte ou sans notion", () => {
    expect(matchTopics(DOCS, "")).toEqual([]);
    expect(matchTopics([], "équation second degré discriminant")).toEqual([]);
  });

  it("limite au nombre maximum de notions", () => {
    const many: TopicDoc[] = Array.from({ length: 20 }, (_, i) => ({
      code: `T${i}`, subjectCode: "MATH", weight: 1, text: "equation racine discriminant parabole",
    }));
    expect(matchTopics(many, "equation racine discriminant").length).toBeLessThanOrEqual(MATCH_RULES.maxTopics);
  });
});
