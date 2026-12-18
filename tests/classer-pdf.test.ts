import { describe, expect, it } from "vitest";
import { classify, sequenceOf, seriesList } from "../scripts/classer-pdf.mjs";
import { parseFiche, recent } from "../scripts/epreuves-recentes.mjs";

describe("tri des PDF par examen et matière", () => {
  it("range un sujet national par examen, série et matière", () => {
    expect(classify("epreuvesetcorriges.com/SUJET-BAC-2024-MATHEMATIQUES-SERIE-D-TI.pdf")).toMatchObject({ action: "garder", exam: "BAC_D", subject: "MATH", year: "2024" });
    expect(classify("x/EPREUVE-PROBATOIRE-2024-MATHEMATIQUES-D-TI.pdf")).toMatchObject({ exam: "PROBATOIRE_D", subject: "MATH" });
    expect(classify("x/SUJET-BAC-2024-ANGLAIS-SERIE-A1-A2-A3-A4-A5.pdf")).toMatchObject({ exam: "BAC_A", subject: "ANG" });
    expect(classify("x/EPREUVE-BAC-2022-MATHEMATIQUES-SERIE-F-CAMEROUN.pdf")).toMatchObject({ exam: "BAC_TECH", subject: "MATH" });
    expect(classify("x/SVTEEHB-BEPC-2026-a-Cameroun-PDF.pdf")).toMatchObject({ exam: "BEPC", subject: "SVT" });
  });

  it("reconnaît GCE, concours et ENS sciences / lettres", () => {
    expect(classify("google-drive/OL-2023-MATHEMATICS-2-Copy.pdf")).toMatchObject({ exam: "GCE_O", subject: "MATH" });
    expect(classify("google-drive/AL-2023-CHEMISTRY-2-Copy_free.pdf")).toMatchObject({ exam: "GCE_A", subject: "CHI" });
    expect(classify("google-drive/EPREUVE-MEDECINE-2013-BIOLOGIE-CHIMIE-PHYSIQUE.pdf")).toMatchObject({ exam: "FMSB", subject: "MULTI" });
    expect(classify("google-drive/DA-mo-BORD_ENS_Philosophie_Langue_Cycle-1.pdf")).toMatchObject({ exam: "ENS_LETTRES", subject: "PHILO" });
    expect(classify("google-drive/DA-mo-BORD_FINAL_MATHS_INFO_ENS_CYCLE1.pdf")).toMatchObject({ exam: "ENS_SCIENCES", subject: "MATH" });
  });

  it("écarte l'administratif, les classes avant la 4e et le post-licence", () => {
    expect(classify("minesup.gov.cm/BTS-2019_Journalisme.pdf").action).toBe("ecarter");
    expect(classify("camgceb.org/2026-GCE-OL-Results.pdf").action).toBe("ecarter");
    expect(classify("x/English-Language-Form-1-a-First-Sequence.pdf").action).toBe("ecarter");
    expect(classify("google-drive/DA-mo-BORD_ENS_PHILOSOPHIE_CYCLE_2.pdf").action).toBe("ecarter");
  });

  it("met les programmes à part et signale ce qui manque", () => {
    expect(classify("sujetexa.com/GPM-Tle-D-3e-edition-2020-2021.pdf")).toMatchObject({ action: "programme", exam: "CL_TLE" });
    expect(classify("google-drive/ENSTP_MENG-2013.pdf")).toMatchObject({ action: "verifier", exam: "ENSTP" });
  });

  it("prend l'examen dans le texte quand le nom ne le donne pas, et ignore un texte illisible", () => {
    const ucac = "Université Catholique concours Logique et mathématiques ".repeat(8);
    expect(classify("google-drive/mathematiques-1999.pdf", ucac, "INJS_or_x_maths")).toMatchObject({ exam: "UCAC_ICAM", subject: "MATH" });
    expect(classify("x/French-2010.pdf", "z = O-EæU Jx eg- gendarm", "")).toMatchObject({ action: "verifier", exam: null, subject: "FR" });
  });

  it("donne un sujet commun à toutes ses séries", () => {
    expect(seriesList("PROBATOIRE", "x-probatoire-2024-anglais-a-c-d-e")).toEqual(["PROBATOIRE_A", "PROBATOIRE_C", "PROBATOIRE_D", "PROBATOIRE_E"]);
    expect(seriesList("BAC", "x-bac-2022-maths-serie-f")).toEqual(["BAC_TECH"]);
  });

  it("prend la classe d'une séquence dans l'URL de sa fiche", () => {
    const page = "https://epreuvesetcorriges.com/categories/cameroun/colleges/terminale/43787-x";
    expect(classify("x/Epreuve-de-maths-tle-d-sequence-1.pdf", "", page)).toMatchObject({ action: "garder", exam: "CL_TLE", subject: "MATH", sequence: 1 });
  });

  it("lit le numéro de séquence (1 à 6), en chiffre ou en toutes lettres", () => {
    expect(sequenceOf("x-seq-3-physique")).toBe(3);
    expect(sequenceOf("x-deuxieme-sequence-svt")).toBe(2);
    expect(sequenceOf("x-sequence-12")).toBeNull();
    expect(sequenceOf("bac-2024-maths")).toBeNull();
  });
});

describe("épreuves récentes (séquences francophones et anglophones, examens)", () => {
  it("lit classe, série, matière et année d'une fiche et écarte les langues hors catalogue", () => {
    const fiche = "/categories/cameroun/colleges/terminale/43787-epreuve-de-mathematiques-terminale-d-lycee-bilingue-de-maroua-sequence-1-2026-2027";
    expect(parseFiche(fiche, "colleges/terminale")).toMatchObject({ id: 43787, level: "terminale", series: "D", subject: "MATH", year: 2027 });
    expect(parseFiche("/categories/cameroun/colleges/premiere/40000-epreuve-d-espagnol-premiere-a4-sequence-2", "colleges/premiere")).toBeNull();
    expect(parseFiche("/categories/cameroun/colleges/3eme/40001-epreuve-de-svt-3eme-sequence-3", "colleges/3eme")).toMatchObject({ series: "", subject: "SVT", year: null });
  });

  it("garde les Form 3 à Upper Sixth de la rubrique racine, pas les Form 1-2", () => {
    expect(parseFiche("/categories/cameroun/43892-biology-form-4-first-sequence-evaluation-montesquieu-october-2026-pdf", "")).toMatchObject({ level: "form-4", subject: "SVT", year: 2026 });
    expect(parseFiche("/categories/cameroun/43743-citizenship-education-examination-form-1-montesquieu-first-sequence-october-2026", "")).toBeNull();
  });

  it("ne garde que les épreuves depuis l'année donnée ; sans année, celles publiées après la première datée", () => {
    const f = (id: number, year: number | null) => ({ id, year });
    expect(recent([f(100, 2019), f(200, 2022), f(150, null), f(250, null), f(300, 2025)], 2022).map((x: { id: number }) => x.id)).toEqual([200, 250, 300]);
  });
});
