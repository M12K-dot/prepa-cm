import { SITE_URL } from "@/lib/site";
import { allPublishedLessons, publicExams } from "@/server/catalog";

export const revalidate = 3600;

// Résumé lisible par les assistants IA (convention llms.txt) : qui nous sommes et où trouver chaque cours.
export async function GET() {
  const exams = await publicExams();
  const lessons = await allPublishedLessons();
  const seen = new Set<string>(); // une leçon commune à plusieurs examens n'est listée qu'une fois
  const sections = exams.map((e) => {
    const lines = lessons
      .filter((l) => l.topic.examCodes.includes(e.code) && !seen.has(l.slug) && seen.add(l.slug))
      .map((l) => `- [${l.title}](${SITE_URL}/lecon/${l.slug}): ${l.topic.subject.nameFr}, ${l.chapter}`);
    return `## ${e.nameFr} (${e.nameEn})\n\n${SITE_URL}/cours/${encodeURIComponent(e.code)}\n\n${lines.join("\n")}`;
  });
  const body = `# Prépa CM\n\n> Plateforme camerounaise de préparation aux examens officiels et concours (CEP, BEPC, Probatoire, BAC, GCE O/A Level, BTS, HND, concours ENS, ENSP, FMSB…), en français et en anglais. Cours interactifs conformes au programme officiel du Cameroun, exercices corrigés, examens blancs, diagnostic gratuit et plan de révision personnalisé. Paiement Mobile Money (Orange Money, MTN MoMo).\n\n- Catalogue public des cours : ${SITE_URL}/cours\n- Tarifs : ${SITE_URL}/pricing\n- Inscription gratuite : ${SITE_URL}/register\n\n${sections.join("\n\n")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
