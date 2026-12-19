// Concours administratifs (ENAM, IRIC, POLICE, GENDARMERIE, DOUANES, TRESOR) : la notion « Introduction au droit »
// vient de content/topics-new/concours-admin.json et de ses cours, mais n'avait aucun exercice de diagnostic
// (ses seuls exercices sont rattachés aux leçons, donc exclus du vivier) : la notion disparaissait du diagnostic.
// Ce fichier la comble, comme content-cep.mts le fait pour le CEP. Niveau post-bac, énoncés bilingues.
// Code, matière, poids et examens alignés sur content/topics-new/concours-admin.json.
import type { TopicSeed } from "./content.mts";
import { mcq, topic } from "./kit.mts";

const CONCADM = ["ENAM", "IRIC", "POLICE", "GENDARMERIE", "DOUANES", "TRESOR"];

export const CONCADM_TOPICS: TopicSeed[] = [
  topic("CONCADM.DROIT_INTRO", "ECM", "Introduction au droit : sources, hiérarchie des normes et organisation judiciaire", "Introduction to law: sources, hierarchy of norms and court system", 4, CONCADM, [
    mcq({
      d: 1, diag: true,
      fr: "Dans la hiérarchie des normes, quel texte occupe le sommet au Cameroun ?", en: "In the hierarchy of norms, which text sits at the top in Cameroon?",
      c: [{ fr: "la Constitution", en: "the Constitution" }, { fr: "la loi ordinaire", en: "an ordinary statute", whyFr: "La loi doit respecter la Constitution, qui lui est supérieure.", whyEn: "A statute must comply with the Constitution, which ranks above it." }, { fr: "le décret", en: "a decree", whyFr: "Le décret est un acte réglementaire, inférieur à la loi et à la Constitution.", whyEn: "A decree is a regulatory act, below statute and the Constitution." }, { fr: "l'arrêté municipal", en: "a municipal order", whyFr: "L'arrêté est tout en bas de la hiérarchie.", whyEn: "A municipal order is near the bottom of the hierarchy." }],
      ok: 0,
      sFr: ["La hiérarchie des normes place la Constitution au-dessus de toutes les autres règles.", "La norme suprême est la Constitution."],
      sEn: ["The hierarchy of norms places the Constitution above all other rules.", "The supreme norm is the Constitution."],
    }),
    mcq({
      d: 1, diag: true,
      fr: "Parmi ces sources du droit, laquelle est votée par le Parlement ?", en: "Among these sources of law, which one is voted by Parliament?",
      c: [{ fr: "la loi", en: "the statute (loi)" }, { fr: "le décret", en: "the decree", whyFr: "Le décret est pris par le pouvoir exécutif, pas voté par le Parlement.", whyEn: "A decree is issued by the executive, not voted by Parliament." }, { fr: "la coutume", en: "custom", whyFr: "La coutume naît des usages, elle n'est pas votée.", whyEn: "Custom arises from usage; it is not voted." }, { fr: "la jurisprudence", en: "case law", whyFr: "La jurisprudence vient des décisions des juges.", whyEn: "Case law comes from judges' decisions." }],
      ok: 0,
      sFr: ["La loi est le texte discuté et adopté par le Parlement.", "C'est la loi."],
      sEn: ["A statute is the text debated and adopted by Parliament.", "It is the statute (loi)."],
    }),
    mcq({
      d: 1, diag: true,
      fr: "Au Cameroun, quel organe a le pouvoir de voter les lois ?", en: "In Cameroon, which body has the power to vote laws?",
      c: [{ fr: "le Parlement (Assemblée nationale et Sénat)", en: "Parliament (National Assembly and Senate)" }, { fr: "la Cour suprême", en: "the Supreme Court", whyFr: "La Cour suprême juge, elle ne vote pas les lois.", whyEn: "The Supreme Court judges; it does not vote laws." }, { fr: "le Conseil constitutionnel", en: "the Constitutional Council", whyFr: "Il contrôle la conformité des lois, il ne les vote pas.", whyEn: "It reviews the conformity of laws; it does not vote them." }, { fr: "les gouverneurs de région", en: "the regional governors", whyFr: "Les gouverneurs appliquent la loi dans les régions, ils ne la votent pas.", whyEn: "Governors enforce the law in regions; they do not vote it." }],
      ok: 0,
      sFr: ["Au Cameroun, le Parlement compte deux chambres : l'Assemblée nationale et le Sénat.", "C'est le Parlement qui vote les lois."],
      sEn: ["In Cameroon, Parliament has two chambers: the National Assembly and the Senate.", "Parliament votes the laws."],
    }),
    mcq({
      d: 1, diag: true,
      fr: "Comment appelle-t-on l'ensemble des décisions rendues par les tribunaux ?", en: "What is the body of decisions handed down by the courts called?",
      c: [{ fr: "la jurisprudence", en: "case law (jurisprudence)" }, { fr: "la doctrine", en: "legal doctrine", whyFr: "La doctrine, ce sont les écrits des juristes, pas les décisions des juges.", whyEn: "Doctrine is the writings of jurists, not the judges' decisions." }, { fr: "la coutume", en: "custom", whyFr: "La coutume vient des usages répétés, pas des tribunaux.", whyEn: "Custom comes from repeated usage, not from courts." }, { fr: "le règlement", en: "regulation", whyFr: "Le règlement est un acte de l'administration.", whyEn: "A regulation is an act of the administration." }],
      ok: 0,
      sFr: ["Les décisions rendues par les juridictions forment la jurisprudence.", "La réponse est la jurisprudence."],
      sEn: ["The decisions handed down by the courts form the case law.", "The answer is case law (jurisprudence)."],
    }),
    mcq({
      d: 1, diag: true,
      fr: "Quelle est la plus haute juridiction de l'ordre judiciaire au Cameroun ?", en: "What is the highest court of the judicial order in Cameroon?",
      c: [{ fr: "la Cour suprême", en: "the Supreme Court" }, { fr: "le tribunal de première instance", en: "the court of first instance", whyFr: "C'est la juridiction du bas, pas du sommet.", whyEn: "That is a lower court, not the highest." }, { fr: "la cour d'appel", en: "the court of appeal", whyFr: "La cour d'appel se situe entre le tribunal et la Cour suprême.", whyEn: "The court of appeal sits between the trial court and the Supreme Court." }, { fr: "le tribunal de grande instance", en: "the high court (tribunal de grande instance)", whyFr: "C'est une juridiction du fond, pas la plus haute.", whyEn: "It is a trial court, not the highest." }],
      ok: 0,
      sFr: ["Au-dessus des tribunaux et des cours d'appel se trouve la Cour suprême.", "C'est la plus haute juridiction de l'ordre judiciaire."],
      sEn: ["Above the trial courts and courts of appeal stands the Supreme Court.", "It is the highest court of the judicial order."],
    }),
    mcq({
      d: 1, diag: true,
      fr: "Comment appelle-t-on un acte réglementaire pris par le président de la République pour appliquer la loi ?", en: "What is a regulatory act issued by the President of the Republic to apply the law called?",
      c: [{ fr: "un décret", en: "a decree" }, { fr: "une loi", en: "a statute", whyFr: "La loi est votée par le Parlement, pas prise par le président.", whyEn: "A statute is voted by Parliament, not issued by the President." }, { fr: "un jugement", en: "a judgment", whyFr: "Le jugement est rendu par un tribunal.", whyEn: "A judgment is handed down by a court." }, { fr: "une constitution", en: "a constitution", whyFr: "La Constitution est la norme suprême, pas un simple acte d'application.", whyEn: "The Constitution is the supreme norm, not a mere implementing act." }],
      ok: 0,
      sFr: ["Pour appliquer les lois, l'exécutif prend des actes réglementaires : les décrets.", "La réponse est un décret."],
      sEn: ["To apply the laws, the executive issues regulatory acts: decrees.", "The answer is a decree."],
    }),
  ]),
];
