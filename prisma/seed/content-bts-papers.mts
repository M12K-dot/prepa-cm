// Épreuves blanches BTS : une par filière (19 filières), couvrant les matières réellement évaluées.
// Les seules notions BTS du catalogue sont les 8 notions communes/spécialités de content-bts.mts
// (anglais, expression, maths appliquées, + algorithmique, compta SYSCOHADA, machines électriques,
// logistique, mercatique). Chaque filière compose ses notions disponibles (celles dont examCodes la contient).
// Questions professionnelles, bilingues, non diagnostiques, réutilisées entre filières (ids uniques par épreuve).
import { paper, type PaperSeed, type PaperBlock } from "./paper-kit.mts";
import { mcq, num } from "./kit.mts";

// Un exercice = une notion + une question. Réutilisé tel quel entre filières (lecture seule).
const BLOCK: Record<string, PaperBlock> = {
  ANGLAIS: {
    topic: "BTS.ANGLAIS", titleFr: "Anglais professionnel (5 points)", titleEn: "Business English (5 points)", stemFr: "", stemEn: "",
    questions: [mcq({ d: 2, points: 5, fr: "Dans un courriel professionnel formel, quelle formule de politesse finale est correcte ?", en: "In a formal business email, which closing is correct?",
      c: ["Yours faithfully,", { fr: "See ya,", en: "See ya,", whyFr: "Registre familier, à éviter.", whyEn: "Informal register, avoid it." }, { fr: "Lol,", en: "Lol,", whyFr: "Argot, jamais dans un courriel pro.", whyEn: "Slang, never in a business email." }, { fr: "Bye bye,", en: "Bye bye,", whyFr: "Trop familier.", whyEn: "Too informal." }],
      ok: 0, sFr: ["« Yours faithfully » est la clôture formelle standard.", "C'est la bonne réponse."], sEn: ["« Yours faithfully » is the standard formal closing.", "That is the answer."] })],
  },
  EXPRESSION: {
    topic: "BTS.EXPRESSION", titleFr: "Culture générale et expression (5 points)", titleEn: "General culture and expression (5 points)", stemFr: "", stemEn: "",
    questions: [mcq({ d: 1, points: 5, fr: "Quel document résume les décisions et échanges d'une réunion ?", en: "Which document summarises the decisions and discussions of a meeting?",
      c: [{ fr: "le compte rendu", en: "the minutes / report" }, { fr: "la facture", en: "the invoice", whyFr: "La facture réclame un paiement.", whyEn: "An invoice requests payment." }, { fr: "le bon de commande", en: "the purchase order", whyFr: "Le bon de commande sert à commander.", whyEn: "A purchase order is used to order goods." }, { fr: "le curriculum vitae", en: "the CV", whyFr: "Le CV présente un candidat.", whyEn: "A CV presents a job candidate." }],
      ok: 0, sFr: ["Le compte rendu rapporte ce qui a été dit et décidé.", "C'est le compte rendu."], sEn: ["The minutes report what was said and decided.", "It is the minutes."] })],
  },
  MATHS_APP: {
    topic: "BTS.MATHS_APP", titleFr: "Mathématiques appliquées (5 points)", titleEn: "Applied mathematics (5 points)", stemFr: "", stemEn: "",
    questions: [num({ d: 2, points: 5, fr: "Calcule la moyenne des trois valeurs : 10, 20 et 30.", en: "Compute the mean of the three values: 10, 20 and 30.",
      ans: 20, sFr: ["Moyenne = somme ÷ nombre de valeurs.", "(10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20."], sEn: ["Mean = sum ÷ number of values.", "(10 + 20 + 30) ÷ 3 = 60 ÷ 3 = 20."] })],
  },
  ALGO: {
    topic: "BTS.ALGO", titleFr: "Algorithmique et programmation (5 points)", titleEn: "Algorithms and programming (5 points)", stemFr: "", stemEn: "",
    questions: [mcq({ d: 2, points: 5, fr: "Quelle structure répète des instructions tant qu'une condition reste vraie ?", en: "Which structure repeats instructions while a condition stays true?",
      c: [{ fr: "la boucle « tant que » (while)", en: "the « while » loop" }, { fr: "la condition « si » (if)", en: "the « if » condition", whyFr: "« si » exécute une seule fois selon la condition.", whyEn: "« if » runs once depending on the condition." }, { fr: "la variable", en: "the variable", whyFr: "Une variable stocke une valeur, elle ne répète rien.", whyEn: "A variable stores a value, it does not repeat." }, { fr: "le commentaire", en: "the comment", whyFr: "Un commentaire n'est pas exécuté.", whyEn: "A comment is not executed." }],
      ok: 0, sFr: ["La boucle « tant que » répète tant que la condition est vraie.", "C'est la boucle while."], sEn: ["The « while » loop repeats as long as the condition is true.", "It is the while loop."] })],
  },
  COMPTA: {
    topic: "BTS.COMPTA_SYSCOHADA", titleFr: "Comptabilité SYSCOHADA (5 points)", titleEn: "SYSCOHADA accounting (5 points)", stemFr: "", stemEn: "",
    questions: [mcq({ d: 2, points: 5, fr: "Dans le bilan, une dette envers un fournisseur figure…", en: "On the balance sheet, a debt owed to a supplier appears…",
      c: [{ fr: "au passif", en: "on the liabilities side" }, { fr: "à l'actif", en: "on the assets side", whyFr: "L'actif regroupe ce que possède l'entreprise.", whyEn: "Assets are what the company owns." }, { fr: "en produit du compte de résultat", en: "as income in the income statement", whyFr: "Une dette n'est pas un produit.", whyEn: "A debt is not income." }, { fr: "hors bilan", en: "off balance sheet", whyFr: "Une dette fournisseur figure bien au bilan.", whyEn: "A supplier debt does appear on the balance sheet." }],
      ok: 0, sFr: ["Le passif regroupe les ressources et les dettes.", "La dette fournisseur est au passif."], sEn: ["Liabilities group resources and debts.", "A supplier debt is on the liabilities side."] })],
  },
  ELT_MACHINES: {
    topic: "BTS.ELT_MACHINES", titleFr: "Machines et installations électriques (5 points)", titleEn: "Electrical machines and installations (5 points)", stemFr: "", stemEn: "",
    questions: [num({ d: 2, points: 5, fr: "Loi d'Ohm : une résistance de 4 Ω est sous une tension de 12 V. Quelle est l'intensité, en ampères ?", en: "Ohm's law: a 4 Ω resistor is under 12 V. What is the current, in amperes?",
      ans: 3, sFr: ["Loi d'Ohm : I = U ÷ R.", "I = 12 ÷ 4 = 3 A."], sEn: ["Ohm's law: I = U ÷ R.", "I = 12 ÷ 4 = 3 A."] })],
  },
  LOGISTIQUE: {
    topic: "BTS.LOGISTIQUE", titleFr: "Gestion des stocks et logistique (5 points)", titleEn: "Stock and logistics management (5 points)", stemFr: "", stemEn: "",
    questions: [num({ d: 1, points: 5, fr: "Stock initial : 100 unités. Entrées : 50. Sorties : 30. Quel est le stock final ?", en: "Opening stock: 100 units. Inflows: 50. Outflows: 30. What is the closing stock?",
      ans: 120, sFr: ["Stock final = stock initial + entrées − sorties.", "100 + 50 − 30 = 120 unités."], sEn: ["Closing stock = opening + inflows − outflows.", "100 + 50 − 30 = 120 units."] })],
  },
  MARKETING: {
    topic: "BTS.MARKETING", titleFr: "Mercatique et démarche commerciale (5 points)", titleEn: "Marketing and sales approach (5 points)", stemFr: "", stemEn: "",
    questions: [mcq({ d: 2, points: 5, fr: "Les 4P du marketing-mix sont Produit, Prix, Distribution (Place) et…", en: "The 4 Ps of the marketing mix are Product, Price, Place and…",
      c: [{ fr: "Promotion (Communication)", en: "Promotion" }, { fr: "Profit", en: "Profit", whyFr: "Le profit est un résultat, pas un « P » du mix.", whyEn: "Profit is an outcome, not a mix « P »." }, { fr: "Personnel", en: "People", whyFr: "C'est un « P » du marketing des services, pas des 4P de base.", whyEn: "That belongs to the services mix, not the basic 4 Ps." }, { fr: "Processus", en: "Process", whyFr: "C'est aussi un « P » des services, pas des 4P de base.", whyEn: "Also a services « P », not the basic 4 Ps." }],
      ok: 0, sFr: ["Les 4P : Produit, Prix, Place (distribution), Promotion.", "Le quatrième est la Promotion."], sEn: ["The 4 Ps: Product, Price, Place, Promotion.", "The fourth is Promotion."] })],
  },
};

// Notions évaluées par filière (celles dont examCodes contient la filière, d'après content-bts.mts).
const FILIERE: Record<string, { subject: string; topics: (keyof typeof BLOCK)[] }> = {
  BTS_CGE: { subject: "COMPTA", topics: ["COMPTA", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_BQF: { subject: "COMPTA", topics: ["COMPTA", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_GLT: { subject: "LOG", topics: ["LOGISTIQUE", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_ACC: { subject: "MERCA", topics: ["MARKETING", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_COM: { subject: "MERCA", topics: ["MARKETING", "EXPRESSION", "ANGLAIS"] },
  BTS_CI: { subject: "MERCA", topics: ["MARKETING", "LOGISTIQUE", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_GL: { subject: "INFO", topics: ["ALGO", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_RT: { subject: "INFO", topics: ["ALGO", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_ELT: { subject: "ELEC", topics: ["ELT_MACHINES", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_EL: { subject: "ELEC", topics: ["ELT_MACHINES", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_MECA: { subject: "ELEC", topics: ["ELT_MACHINES", "MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_GRH: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_ASR: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_MIP: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_MAVA: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_GC: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_FC: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_IAA: { subject: "EXPR", topics: ["MATHS_APP", "EXPRESSION", "ANGLAIS"] },
  BTS_SD: { subject: "EXPR", topics: ["EXPRESSION", "ANGLAIS"] },
};

export const PAPERS_BTS: PaperSeed[] = Object.entries(FILIERE).map(([code, { subject, topics }]) =>
  paper({
    id: `paper-${code.toLowerCase()}-1`, exam: code, subject, kind: "PAPER", durationMin: 120,
    titleFr: `BTS ${code.replace("BTS_", "")} – Épreuve blanche n°1`, titleEn: `BTS ${code.replace("BTS_", "")} – Mock exam 1`,
    parts: [{ titleFr: "Épreuve blanche (matières de l'examen)", titleEn: "Mock exam (exam subjects)", blocks: topics.map((k) => BLOCK[k]) }],
  }),
);
