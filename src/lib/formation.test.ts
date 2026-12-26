import { describe, it, expect } from "vitest";
import { terms, matchTopics, detectSubject, confidenceScore, MATCH_RULES, type TopicDoc, type TopicMatch } from "./formation";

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

  it("restreint à la matière détectée avec onlySubject", () => {
    const paper = "équation second degré discriminant cellule membrane noyau mitochondrie";
    const m = matchTopics(DOCS, paper, MATCH_RULES, "SVT");
    expect(m.every((x) => x.subjectCode === "SVT")).toBe(true);
    expect(m[0].code).toBe("SVT.CELLULE");
  });
});

describe("detectSubject", () => {
  it("lit la matière dans le titre « ÉPREUVE DE X »", () => {
    expect(detectSubject("OFFICE DU BACCALAUREAT\nÉPREUVE DE CHIMIE\nSérie D Coefficient 2")).toBe("CHI");
    expect(detectSubject("Épreuve de Géographie — série A")).toBe("GEO");
    expect(detectSubject("ÉPREUVE DE PHILOSOPHIE")).toBe("PHILO");
  });

  it("ne confond pas un mot générique du corps avec le titre", () => {
    // « commerce » dans le corps ne doit pas coiffer le titre Géographie
    expect(detectSubject("ÉPREUVE DE GÉOGRAPHIE\nLes échanges de commerce transfrontalier...")).toBe("GEO");
  });

  it("reconnaît les variantes et l'anglais", () => {
    expect(detectSubject("Epreuve d'anglais")).toBe("ANG");
    expect(detectSubject("SUBJECT: MATHEMATICS")).toBe("MATH");
    expect(detectSubject("Épreuve de SVT (sciences de la vie et de la Terre)")).toBe("SVT");
  });

  it("renvoie null quand aucune matière n'est nommée", () => {
    expect(detectSubject("Unknown Title about:blank Exercice 1 : préparation d'une solution")).toBeNull();
  });
});

describe("confidenceScore", () => {
  const m = (hits: number): TopicMatch => ({ code: "T", subjectCode: "MATH", score: 1, hits });

  it("renvoie 0 sans aucune notion", () => {
    expect(confidenceScore(true, [], 1000)).toBe(0);
  });

  it("matière détectée + notion forte + bon OCR ⇒ score élevé", () => {
    expect(confidenceScore(true, [m(8)], 600)).toBe(100); // 45 + 35 + 20
  });

  it("matière non détectée pèse moins que détectée, à notions égales", () => {
    const withSubject = confidenceScore(true, [m(4)], 600);
    const without = confidenceScore(false, [m(4)], 600);
    expect(withSubject).toBeGreaterThan(without);
    expect(without).toBe(withSubject - 45);
  });

  it("borne chaque signal : notion et OCR saturent, pas de dépassement de 100", () => {
    expect(confidenceScore(true, [m(50)], 10000)).toBe(100);
  });

  it("OCR très court abaisse la confiance", () => {
    expect(confidenceScore(true, [m(8)], 60)).toBe(82); // 45 + 35 + 2
  });
});
