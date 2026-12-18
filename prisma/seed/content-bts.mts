// BTS (Brevet de technicien supérieur) : une question de diagnostic par notion du tronc commun et des spécialités.
// Les 8 notions BTS et leurs cours viennent de content/topics-new/bts.json et content/lessons/bts-*/,
// mais aucune n'avait d'exercice `isDiagnostic` : le diagnostic de chaque filière BTS était donc vide.
// Partagées entre filières, ces 8 notions couvrent les 19 BTS. Codes, matières, poids et examCodes alignés sur bts.json.
import type { TopicSeed } from "./content.mts";
import { mcq, topic } from "./kit.mts";

// Toutes les filières BTS (tronc commun) : anglais et expression.
const ALL = ["BTS", "BTS_CGE", "BTS_GLT", "BTS_BQF", "BTS_ACC", "BTS_GRH", "BTS_SD", "BTS_COM", "BTS_ASR", "BTS_CI", "BTS_GL", "BTS_RT", "BTS_ELT", "BTS_EL", "BTS_MIP", "BTS_MAVA", "BTS_GC", "BTS_FC", "BTS_MECA", "BTS_IAA"];
// Filières avec mathématiques appliquées (toutes sauf secrétariat et communication).
const MATHS = ["BTS", "BTS_CGE", "BTS_GLT", "BTS_BQF", "BTS_ACC", "BTS_GRH", "BTS_ASR", "BTS_CI", "BTS_GL", "BTS_RT", "BTS_ELT", "BTS_EL", "BTS_MIP", "BTS_MAVA", "BTS_GC", "BTS_FC", "BTS_MECA", "BTS_IAA"];

export const BTS_TOPICS: TopicSeed[] = [
  topic("BTS.ANGLAIS", "ANG", "Anglais professionnel (business English)", "Professional English (business English)", 2, ALL, [
    mcq({
      d: 1, diag: true,
      fr: "Dans un e-mail professionnel formel en anglais (sans le nom du destinataire), quelle formule finale est correcte ?", en: "In a formal professional email (recipient's name unknown), which closing is correct?",
      c: [{ fr: "Yours faithfully,", en: "Yours faithfully," }, { fr: "Cheers,", en: "Cheers,", whyFr: "« Cheers » est familier.", whyEn: "'Cheers' is informal." }, { fr: "See you,", en: "See you,", whyFr: "Trop familier pour un courrier formel.", whyEn: "Too informal for a formal letter." }, { fr: "Bye,", en: "Bye,", whyFr: "Familier, à éviter.", whyEn: "Informal, avoid it." }],
      ok: 0,
      sFr: ["Lettre formelle sans le nom du destinataire : on termine par « Yours faithfully ».", "Avec le nom, on écrit « Yours sincerely »."],
      sEn: ["Formal letter without the recipient's name: end with 'Yours faithfully'.", "With the name, use 'Yours sincerely'."],
    }),
  ]),
  topic("BTS.EXPRESSION", "EXPR", "Culture générale et expression (communication professionnelle)", "General knowledge and professional writing", 3, ALL, [
    mcq({
      d: 1, diag: true,
      fr: "Dans une synthèse de documents, que doit faire le candidat ?", en: "In a document synthesis, what must the candidate do?",
      c: [{ fr: "Confronter les documents de façon objective, sans donner son opinion", en: "Compare the documents objectively, without giving a personal opinion" }, { fr: "Donner surtout son avis personnel", en: "Mainly give a personal opinion", whyFr: "La synthèse est objective ; l'avis relève de l'écriture personnelle.", whyEn: "A synthesis is objective; opinion belongs to the separate personal essay." }, { fr: "Résumer un seul document", en: "Summarise a single document", whyFr: "La synthèse croise plusieurs documents.", whyEn: "A synthesis combines several documents." }, { fr: "Recopier les passages des textes", en: "Copy passages from the texts", whyFr: "Il faut reformuler, pas recopier.", whyEn: "You must reformulate, not copy." }],
      ok: 0,
      sFr: ["La synthèse confronte plusieurs documents de manière objective et organisée.", "L'opinion personnelle n'y a pas sa place."],
      sEn: ["A synthesis objectively and methodically combines several documents.", "Personal opinion has no place in it."],
    }),
  ]),
  topic("BTS.MATHS_APP", "MATH", "Mathématiques et statistiques appliquées", "Applied mathematics and statistics", 2, MATHS, [
    mcq({
      d: 1, diag: true,
      fr: "Quelle est la moyenne de la série 4, 6, 8 ?", en: "What is the mean of the data set 4, 6, 8?",
      c: ["6", { fr: "18", en: "18", whyFr: "18 est la somme, pas la moyenne.", whyEn: "18 is the sum, not the mean." }, { fr: "8", en: "8", whyFr: "8 est la plus grande valeur.", whyEn: "8 is the largest value." }, { fr: "3", en: "3", whyFr: "3 est le nombre de valeurs.", whyEn: "3 is the number of values." }],
      ok: 0,
      sFr: ["Moyenne = somme ÷ effectif = (4 + 6 + 8) ÷ 3.", "18 ÷ 3 = 6."],
      sEn: ["Mean = sum ÷ count = (4 + 6 + 8) ÷ 3.", "18 ÷ 3 = 6."],
    }),
  ]),
  topic("BTS.ALGO", "INFO", "Algorithmique et programmation", "Algorithms and programming", 3, ["BTS_GL", "BTS_RT"], [
    mcq({
      d: 1, diag: true,
      fr: "Dans un algorithme, quelle structure répète des instructions tant qu'une condition reste vraie ?", en: "In an algorithm, which structure repeats instructions while a condition stays true?",
      c: [{ fr: "La boucle « tant que » (while)", en: "The « while » loop" }, { fr: "Le test « si… alors » (if)", en: "The « if… then » test", whyFr: "Le test choisit un chemin une fois, il ne répète pas.", whyEn: "A test picks a path once; it does not repeat." }, { fr: "L'affectation (←)", en: "Assignment (←)", whyFr: "L'affectation range une valeur dans une variable.", whyEn: "Assignment stores a value in a variable." }, { fr: "La déclaration de variable", en: "A variable declaration", whyFr: "Elle réserve une case mémoire, elle ne répète rien.", whyEn: "It reserves memory; it repeats nothing." }],
      ok: 0,
      sFr: ["La boucle « tant que » répète le bloc tant que la condition est vraie.", "C'est une structure itérative (répétitive)."],
      sEn: ["The « while » loop repeats the block as long as the condition is true.", "It is an iterative (repeating) structure."],
    }),
  ]),
  topic("BTS.COMPTA_SYSCOHADA", "COMPTA", "Comptabilité générale SYSCOHADA révisé", "SYSCOHADA (revised) financial accounting", 3, ["BTS_CGE", "BTS_BQF"], [
    mcq({
      d: 1, diag: true,
      fr: "En comptabilité SYSCOHADA, une augmentation d'un compte d'actif s'enregistre…", en: "Under SYSCOHADA accounting, an increase in an asset account is recorded…",
      c: [{ fr: "au débit", en: "as a debit" }, { fr: "au crédit", en: "as a credit", whyFr: "Le crédit enregistre une baisse d'actif ou une hausse de passif.", whyEn: "A credit records a fall in an asset or a rise in a liability." }, { fr: "comme une charge", en: "as an expense", whyFr: "Une charge n'est pas un actif.", whyEn: "An expense is not an asset." }, { fr: "hors du journal", en: "outside the journal", whyFr: "Toute opération passe d'abord au journal.", whyEn: "Every transaction is first recorded in the journal." }],
      ok: 0,
      sFr: ["Les comptes d'actif augmentent au débit et diminuent au crédit.", "Une augmentation d'actif se met donc au débit."],
      sEn: ["Asset accounts increase on the debit side and decrease on the credit side.", "So an asset increase is a debit."],
    }),
  ]),
  topic("BTS.ELT_MACHINES", "ELEC", "Machines électriques et installations industrielles", "Electrical machines and industrial installations", 3, ["BTS_ELT", "BTS_EL", "BTS_MECA"], [
    mcq({
      d: 1, diag: true,
      fr: "Quelle machine électrique est la plus répandue dans l'industrie pour entraîner les équipements, grâce à sa robustesse ?", en: "Which electrical machine is the most common in industry for driving equipment, thanks to its ruggedness?",
      c: [{ fr: "Le moteur asynchrone triphasé", en: "The three-phase induction (asynchronous) motor" }, { fr: "La machine à courant continu", en: "The DC machine", whyFr: "Précise mais moins robuste et plus coûteuse à entretenir (balais).", whyEn: "Precise but less rugged and costlier to maintain (brushes)." }, { fr: "Le moteur pas-à-pas", en: "The stepper motor", whyFr: "Réservé au positionnement précis, faible puissance.", whyEn: "Used for precise positioning, low power." }, { fr: "L'alternateur", en: "The alternator", whyFr: "C'est un générateur, pas un moteur d'entraînement.", whyEn: "It is a generator, not a drive motor." }],
      ok: 0,
      sFr: ["Le moteur asynchrone triphasé est robuste, peu coûteux et sans balais.", "C'est le plus utilisé en entraînement industriel."],
      sEn: ["The three-phase induction motor is rugged, cheap and brushless.", "It is the most used in industrial drives."],
    }),
  ]),
  topic("BTS.LOGISTIQUE", "LOG", "Gestion des stocks et de la chaîne logistique", "Inventory and supply-chain management", 3, ["BTS_GLT", "BTS_CI"], [
    mcq({
      d: 1, diag: true,
      fr: "À quoi sert le stock de sécurité ?", en: "What is the purpose of safety stock?",
      c: [{ fr: "Éviter la rupture de stock en cas d'imprévu", en: "Avoid a stockout when something unexpected happens" }, { fr: "Stocker le maximum possible", en: "Store as much as possible", whyFr: "Le sur-stock coûte cher et n'est pas le but.", whyEn: "Overstocking is costly and not the goal." }, { fr: "Vendre plus vite", en: "Sell faster", whyFr: "Le stock de sécurité ne concerne pas la vitesse de vente.", whyEn: "Safety stock is not about sales speed." }, { fr: "Supprimer les commandes", en: "Remove orders", whyFr: "Il complète les commandes, il ne les supprime pas.", whyEn: "It supplements orders; it does not remove them." }],
      ok: 0,
      sFr: ["Le stock de sécurité est une réserve minimale.", "Il protège contre les retards de livraison et les hausses de demande."],
      sEn: ["Safety stock is a minimum reserve.", "It protects against delivery delays and demand spikes."],
    }),
  ]),
  topic("BTS.MARKETING", "MERCA", "Mercatique et démarche commerciale", "Marketing and the sales approach", 3, ["BTS_ACC", "BTS_CI", "BTS_COM"], [
    mcq({
      d: 1, diag: true,
      fr: "Que désignent les « 4P » du marketing-mix ?", en: "What are the « 4Ps » of the marketing mix?",
      c: [{ fr: "Produit, Prix, Place (distribution), Promotion (communication)", en: "Product, Price, Place, Promotion" }, { fr: "Produit, Profit, Personnel, Publicité", en: "Product, Profit, People, Publicity", whyFr: "Ce ne sont pas les 4P classiques.", whyEn: "These are not the classic 4Ps." }, { fr: "Prix, Promotion, Profit, Part de marché", en: "Price, Promotion, Profit, Market share", whyFr: "Profit et part de marché ne sont pas des P du mix.", whyEn: "Profit and market share are not mix Ps." }, { fr: "Produit, Public, Presse, Prix", en: "Product, Public, Press, Price", whyFr: "Public et presse ne font pas partie des 4P.", whyEn: "Public and press are not among the 4Ps." }],
      ok: 0,
      sFr: ["Le marketing-mix repose sur 4 leviers : Produit, Prix, Place (distribution), Promotion (communication).", "Ce sont les 4P."],
      sEn: ["The marketing mix has 4 levers: Product, Price, Place, Promotion.", "These are the 4Ps."],
    }),
  ]),
];
