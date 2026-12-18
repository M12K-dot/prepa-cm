// Intitulés des sujets au format APC actuel (docs/formats-epreuves-actuelles.md) : seuls les titres changent.
import { describe, expect, it } from "vitest";
import { currentFormat } from "../prisma/seed/paper-format.mts";
import type { PaperSeed } from "../prisma/seed/paper-kit.mts";

type Question = PaperSeed["parts"][0]["blocks"][0]["questions"][0];
const q = (points: number) => ({ kind: "NUMERIC", difficulty: 1, promptFr: "q", promptEn: "q", answer: "1", points }) as Question;
const block = (titleFr: string, titleEn: string, points = 4) => ({ topic: "T", titleFr, titleEn, stemFr: "", stemEn: "", questions: [q(points)] });
const paper = (subject: string): PaperSeed => ({
  id: "p", exam: "CL_1ERE", subject, kind: "SEQUENCE", sequence: 1, titleFr: "t", titleEn: "t", durationMin: 120,
  parts: [
    { titleFr: "Partie A – Évaluation des ressources (12 points)", titleEn: "Part A", blocks: [1, 2, 3].map((n) => block(`Exercice ${n} – Optique (4 points)`, `Exercise ${n} – Optics (4 marks)`)) },
    { titleFr: "Partie B – Évaluation des compétences (8 points)", titleEn: "Part B", blocks: [block("Situation – Le jus de Mme Mbe (8 points)", "Situation – Mrs Mbe's juice (8 marks)", 8)] },
  ],
});

describe("format APC actuel des sujets", () => {
  it("renomme parties, exercices de PCT et situations sans toucher aux questions", () => {
    const p = currentFormat(paper("PHY"));
    expect(p.parts.map((x) => x.titleFr)).toEqual(["PARTIE A : ÉVALUATION DES RESSOURCES (12 points)", "PARTIE B : ÉVALUATION DES COMPÉTENCES (8 points)"]);
    expect(p.parts[0].blocks.map((b) => b.titleFr)).toEqual([
      "Exercice 1 : Vérification des savoirs – Optique (4 points)",
      "Exercice 2 : Application des savoirs – Optique (4 points)",
      "Exercice 3 : Utilisation des savoirs – Optique (4 points)",
    ]);
    expect(p.parts[1].blocks[0].titleFr).toBe("Situation problème : Le jus de Mme Mbe (8 points)");
    expect(p.parts[1].blocks[0].titleEn).toBe("Problem situation: Mrs Mbe's juice (8 marks)");
    expect(p.parts[1].blocks[0].questions).toEqual(paper("PHY").parts[1].blocks[0].questions);
  });

  it("parle d'agir compétent en histoire-géographie, ECM et philosophie, et laisse les autres rubriques", () => {
    expect(currentFormat(paper("HIST")).parts[1].titleFr).toBe("PARTIE B : ÉVALUATION DE L'AGIR COMPÉTENT (8 points)");
    expect(currentFormat(paper("MATH")).parts[0].blocks[0].titleFr).toBe("Exercice 1 – Optique (4 points)");
    const fr = { ...paper("FR"), parts: [{ titleFr: "Section A – Grammaire", titleEn: "Section A", blocks: [] }] };
    expect(currentFormat(fr).parts[0].titleFr).toBe("Section A – Grammaire");
  });
});
