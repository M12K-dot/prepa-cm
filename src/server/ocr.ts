import { createWorker } from "tesseract.js";

// Lecture OCR des photos d'épreuve (français + anglais). Déterministe, aucun LLM.
// shortcut: tesseract.js télécharge le cœur WASM et les données de langue depuis un CDN au 1er appel ;
// bundler/pré-télécharger (langPath local) quand on veut une prod hors-ligne et des démarrages plus rapides.
export async function ocrImages(images: Buffer[]): Promise<string> {
  const worker = await createWorker("fra+eng");
  try {
    const parts: string[] = [];
    for (const img of images) {
      const { data } = await worker.recognize(img);
      parts.push(data.text);
    }
    return parts.join("\n");
  } finally {
    await worker.terminate();
  }
}
