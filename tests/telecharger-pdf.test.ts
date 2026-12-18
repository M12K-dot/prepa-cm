import { describe, expect, it } from "vitest";
import { driveId, extractPdfLinks, extractUrls, nextHop, resolveUrl, safeName } from "../scripts/telecharger-pdf.mjs";

describe("téléchargeur de PDF", () => {
  it("transforme un lien Drive en téléchargement direct", () => {
    expect(driveId("https://drive.google.com/file/d/1AJ3kNYfZq0aKfhJ3GJ0iqXwfay_sjNqL/view")).toBe("1AJ3kNYfZq0aKfhJ3GJ0iqXwfay_sjNqL");
    expect(driveId("https://drive.google.com/uc?export=download&id=1AJ3kNYfZq0aKfhJ3GJ0")).toBe("1AJ3kNYfZq0aKfhJ3GJ0");
    expect(resolveUrl("https://drive.google.com/file/d/1AJ3kNYfZq0aKfhJ3GJ0/view").url).toContain("drive.usercontent.google.com/download?id=1AJ3kNYfZq0aKfhJ3GJ0");
  });

  it("ajoute /download aux fiches epreuvesetcorriges et garde les liens déjà directs", () => {
    const fiche = "https://epreuvesetcorriges.com/categories/cameroun/examens/bac/27013-epreuve-bac-2022-mathematiques-serie-f-cameroun";
    expect(resolveUrl(fiche)).toMatchObject({ kind: "pdf", url: `${fiche}/download` });
    expect(resolveUrl(`${fiche}/download`)).toMatchObject({ kind: "pdf", url: `${fiche}/download` });
  });

  it("classe PDF, pages, dossiers Drive et sites hors sujet", () => {
    expect(resolveUrl("https://officedubac.cm/wp-content/uploads/2026/04/BAC-ET-BT-STT.pdf").kind).toBe("pdf");
    expect(resolveUrl("https://kamerpower.com/epreuves/concours/cm/").kind).toBe("page");
    expect(resolveUrl("https://drive.google.com/drive/folders/abc").kind).toBe("skip");
    expect(resolveUrl("https://www.youtube.com/watch?v=x").kind).toBe("skip");
  });

  it("extrait les liens PDF d'une page et les URL d'un texte", () => {
    const html = `<a href="/f/sujet.pdf">a</a><a href="/autre">b</a><script>u="https://drive.google.com/file/d/1AJ3kNYfZq0aKfhJ3GJ0/view"</script>`;
    expect(extractPdfLinks(html, "https://site.cm/page/")).toEqual(["https://site.cm/f/sujet.pdf", "https://drive.google.com/file/d/1AJ3kNYfZq0aKfhJ3GJ0/view"]);
    expect(extractUrls("voir https://a.cm/x.pdf, et (https://b.cm/y).")).toEqual(["https://a.cm/x.pdf", "https://b.cm/y"]);
  });

  it("suit la page intermédiaire de kamerpower", () => {
    expect(resolveUrl("https://kamerpower.com/epreuves/func-startdown/187/").kind).toBe("pdf");
    const html = `<a href="https://kamerpower.com/epreuves/func-download/187/chk,958ee5/no_html,1/">ok</a>`;
    expect(nextHop(html)).toBe("https://kamerpower.com/epreuves/func-download/187/chk,958ee5/no_html,1/");
    expect(nextHop("<a href='/autre.pdf'>")).toBeNull();
  });

  it("produit des noms de fichier sûrs", () => {
    expect(safeName("Épreuve BAC 2023 / Maths?.PDF")).toBe("Epreuve-BAC-2023-Maths.pdf");
    expect(safeName("../..")).toBe("document.pdf");
  });
});
