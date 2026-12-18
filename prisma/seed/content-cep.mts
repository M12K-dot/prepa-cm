// CEP (Certificat d'études primaires, CM2) : une question de diagnostic par notion du programme.
// Les notions CEP et leurs cours viennent de content/topics-new/cep.json et content/lessons/cep/*,
// mais aucune n'avait d'exercice de diagnostic : le diagnostic CEP était donc vide. Ce fichier le comble.
// Niveau CM2, énoncés simples et bilingues. Codes, matières et poids alignés sur content/topics-new/cep.json.
import type { TopicSeed } from "./content.mts";
import { mcq, topic } from "./kit.mts";

const CEP = ["CEP"];

export const CEP_TOPICS: TopicSeed[] = [
  topic("CEP.MATH_NUMERATION", "MATH", "Numération : grands nombres et nombres décimaux (CM2)", "Place value: large numbers and decimals (primary)", 4, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Dans le nombre 4 758, quel est le chiffre des centaines ?", en: "In the number 4,758, which digit is in the hundreds place?",
      c: ["7", { fr: "4", en: "4", whyFr: "4 est le chiffre des milliers.", whyEn: "4 is the thousands digit." }, { fr: "5", en: "5", whyFr: "5 est le chiffre des dizaines.", whyEn: "5 is the tens digit." }, { fr: "8", en: "8", whyFr: "8 est le chiffre des unités.", whyEn: "8 is the units digit." }],
      ok: 0,
      sFr: ["On lit de droite à gauche : unités (8), dizaines (5), centaines (7).", "Le chiffre des centaines est 7."],
      sEn: ["Read right to left: units (8), tens (5), hundreds (7).", "The hundreds digit is 7."],
    }),
  ]),
  topic("CEP.MATH_FRACTIONS", "MATH", "Fractions (CM2)", "Fractions (primary)", 4, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Quelle fraction est égale à 1/2 ?", en: "Which fraction is equal to 1/2?",
      c: ["2/4", { fr: "1/3", en: "1/3", whyFr: "1/3 est plus petit que 1/2.", whyEn: "1/3 is smaller than 1/2." }, { fr: "2/3", en: "2/3", whyFr: "2/3 est plus grand que 1/2.", whyEn: "2/3 is larger than 1/2." }, { fr: "3/4", en: "3/4", whyFr: "3/4 est plus grand que 1/2.", whyEn: "3/4 is larger than 1/2." }],
      ok: 0,
      sFr: ["On divise le haut et le bas de 2/4 par 2.", "2/4 = 1/2."],
      sEn: ["Divide the top and bottom of 2/4 by 2.", "2/4 = 1/2."],
    }),
  ]),
  topic("CEP.MATH_MESURES", "MATH", "Mesures de longueur, de masse et de capacité (CM2)", "Measures of length, mass and capacity (primary)", 4, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Combien de centimètres y a-t-il dans 1 mètre ?", en: "How many centimetres are there in 1 metre?",
      c: ["100", { fr: "10", en: "10", whyFr: "10 cm = 1 décimètre, pas 1 mètre.", whyEn: "10 cm = 1 decimetre, not 1 metre." }, { fr: "1 000", en: "1,000", whyFr: "1 000 mm = 1 mètre, mais on demande des cm.", whyEn: "1,000 mm = 1 metre, but the question asks for cm." }, { fr: "60", en: "60", whyFr: "60 est une mesure de temps, pas de longueur.", whyEn: "60 is a time measure, not length." }],
      ok: 0,
      sFr: ["1 mètre = 100 centimètres.", "La réponse est 100."],
      sEn: ["1 metre = 100 centimetres.", "The answer is 100."],
    }),
  ]),
  topic("CEP.MATH_GEOMETRIE", "MATH", "Géométrie : périmètres et aires des figures usuelles (CM2)", "Geometry: perimeters and areas of common shapes (primary)", 4, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Quel est le périmètre d'un carré de 5 cm de côté ?", en: "What is the perimeter of a square with 5 cm sides?",
      c: ["20 cm", { fr: "10 cm", en: "10 cm", whyFr: "10 cm, c'est seulement deux côtés.", whyEn: "10 cm is only two sides." }, { fr: "25 cm", en: "25 cm", whyFr: "25 cm², c'est l'aire, pas le périmètre.", whyEn: "25 cm² is the area, not the perimeter." }, { fr: "15 cm", en: "15 cm", whyFr: "15 cm, c'est seulement trois côtés.", whyEn: "15 cm is only three sides." }],
      ok: 0,
      sFr: ["Le périmètre d'un carré = côté × 4.", "5 × 4 = 20 cm."],
      sEn: ["The perimeter of a square = side × 4.", "5 × 4 = 20 cm."],
    }),
  ]),
  topic("CEP.MATH_PROBLEMES", "MATH", "Problèmes de la vie courante : achat, vente, bénéfice, perte (CM2)", "Everyday problems: buying, selling, profit and loss (primary)", 5, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Un cahier coûte 150 F. Combien coûtent 4 cahiers ?", en: "A notebook costs 150 F. How much do 4 notebooks cost?",
      c: ["600 F", { fr: "450 F", en: "450 F", whyFr: "450 F, c'est le prix de 3 cahiers.", whyEn: "450 F is the price of 3 notebooks." }, { fr: "154 F", en: "154 F", whyFr: "Il faut multiplier par 4, pas ajouter 4.", whyEn: "Multiply by 4, do not add 4." }, { fr: "1 500 F", en: "1,500 F", whyFr: "C'est le prix de 10 cahiers.", whyEn: "That is the price of 10 notebooks." }],
      ok: 0,
      sFr: ["4 cahiers coûtent 150 × 4.", "150 × 4 = 600 F."],
      sEn: ["4 notebooks cost 150 × 4.", "150 × 4 = 600 F."],
    }),
  ]),
  topic("CEP.FR_GRAMMAIRE", "FR", "Grammaire : classes de mots et accords (CM2)", "French grammar: word classes and agreement (primary)", 4, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Dans la phrase « Le chat noir dort », quel mot est un adjectif ?", en: "In the sentence « Le chat noir dort » (The black cat sleeps), which word is an adjective?",
      c: [{ fr: "noir", en: "noir (black)" }, { fr: "chat", en: "chat (cat)", whyFr: "« chat » est un nom.", whyEn: "« chat » is a noun." }, { fr: "dort", en: "dort (sleeps)", whyFr: "« dort » est un verbe.", whyEn: "« dort » is a verb." }, { fr: "Le", en: "Le (the)", whyFr: "« Le » est un article.", whyEn: "« Le » is an article." }],
      ok: 0,
      sFr: ["L'adjectif donne une qualité au nom.", "« noir » décrit « chat » : c'est un adjectif."],
      sEn: ["An adjective describes the noun.", "« noir » describes « chat »: it is an adjective."],
    }),
  ]),
  topic("CEP.FR_CONJUGAISON", "FR", "Conjugaison : présent, imparfait, futur, passé composé (CM2)", "French verb tenses (primary)", 4, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Conjugue le verbe « manger » au présent avec « nous ».", en: "Conjugate the verb « manger » (to eat) in the present tense with « nous » (we).",
      c: [{ fr: "nous mangeons", en: "nous mangeons" }, { fr: "nous mangons", en: "nous mangons", whyFr: "Il manque le « e » qui garde le son [j].", whyEn: "The « e » that keeps the soft sound is missing." }, { fr: "nous mange", en: "nous mange", whyFr: "« nous » demande la terminaison -ons.", whyEn: "« nous » takes the -ons ending." }, { fr: "nous mangez", en: "nous mangez", whyFr: "-ez va avec « vous ».", whyEn: "-ez goes with « vous »." }],
      ok: 0,
      sFr: ["Verbe en -ger : avec « nous », on garde le « e » avant -ons.", "« nous mangeons »."],
      sEn: ["Verb ending in -ger: with « nous », keep the « e » before -ons.", "« nous mangeons »."],
    }),
  ]),
  topic("CEP.FR_PRODUCTION", "FR", "Production d'écrits et dictée (CM2)", "Writing and dictation (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Quel signe termine une phrase déclarative (qui raconte quelque chose) ?", en: "Which mark ends a declarative sentence (one that states something)?",
      c: [{ fr: "le point « . »", en: "the full stop « . »" }, { fr: "le point d'interrogation « ? »", en: "the question mark « ? »", whyFr: "Il termine une question.", whyEn: "It ends a question." }, { fr: "le point d'exclamation « ! »", en: "the exclamation mark « ! »", whyFr: "Il marque un cri ou une émotion.", whyEn: "It marks a shout or emotion." }, { fr: "la virgule « , »", en: "the comma « , »", whyFr: "Elle marque une petite pause, elle ne termine pas la phrase.", whyEn: "It marks a short pause, it does not end the sentence." }],
      ok: 0,
      sFr: ["Une phrase déclarative se termine par un point.", "Le signe est « . »."],
      sEn: ["A declarative sentence ends with a full stop.", "The mark is « . »."],
    }),
  ]),
  topic("CEP.SCI_SANTE", "SVT", "Sciences : santé et hygiène, le paludisme (CM2)", "Science: health, hygiene and malaria (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Le paludisme est transmis à l'homme par la piqûre de quel animal ?", en: "Malaria is passed to humans by the bite of which animal?",
      c: [{ fr: "le moustique (anophèle)", en: "the mosquito (anopheles)" }, { fr: "la mouche", en: "the fly", whyFr: "La mouche ne transmet pas le paludisme.", whyEn: "The fly does not transmit malaria." }, { fr: "le chat", en: "the cat", whyFr: "Le chat ne transmet pas le paludisme.", whyEn: "The cat does not transmit malaria." }, { fr: "le poisson", en: "the fish", whyFr: "Le poisson ne pique pas.", whyEn: "A fish does not bite people." }],
      ok: 0,
      sFr: ["Le paludisme est dû à un parasite transmis par la piqûre du moustique anophèle femelle.", "On s'en protège en dormant sous une moustiquaire."],
      sEn: ["Malaria is caused by a parasite spread by the bite of the female anopheles mosquito.", "You protect yourself by sleeping under a mosquito net."],
    }),
  ]),
  topic("CEP.SCI_CORPS", "SVT", "Sciences : le corps humain et ses fonctions (CM2)", "Science: the human body (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Quel organe permet de respirer ?", en: "Which organ lets us breathe?",
      c: [{ fr: "les poumons", en: "the lungs" }, { fr: "le cœur", en: "the heart", whyFr: "Le cœur fait circuler le sang.", whyEn: "The heart pumps the blood." }, { fr: "l'estomac", en: "the stomach", whyFr: "L'estomac sert à digérer.", whyEn: "The stomach digests food." }, { fr: "le foie", en: "the liver", whyFr: "Le foie nettoie le sang, il ne respire pas.", whyEn: "The liver cleans the blood, it does not breathe." }],
      ok: 0,
      sFr: ["Les poumons font entrer l'air et prennent l'oxygène.", "L'organe de la respiration est les poumons."],
      sEn: ["The lungs take in air and absorb oxygen.", "The breathing organ is the lungs."],
    }),
  ]),
  topic("CEP.SCI_ENVIRONNEMENT", "SVT", "Sciences : environnement, eau et matière (CM2)", "Science: environment, water and matter (primary)", 2, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "La glace est de l'eau à quel état ?", en: "Ice is water in which state?",
      c: [{ fr: "solide", en: "solid" }, { fr: "liquide", en: "liquid", whyFr: "L'eau liquide coule, la glace est dure.", whyEn: "Liquid water flows; ice is hard." }, { fr: "gazeux", en: "gas", whyFr: "L'état gazeux de l'eau est la vapeur.", whyEn: "The gas state of water is steam." }, { fr: "la vapeur", en: "steam", whyFr: "La vapeur est l'état gazeux, pas la glace.", whyEn: "Steam is the gas state, not ice." }],
      ok: 0,
      sFr: ["L'eau a trois états : solide, liquide, gazeux.", "La glace est de l'eau à l'état solide."],
      sEn: ["Water has three states: solid, liquid, gas.", "Ice is water in the solid state."],
    }),
  ]),
  topic("CEP.ECM_SYMBOLES", "ECM", "Éducation civique : les symboles et les institutions du Cameroun (CM2)", "Civics: symbols and institutions of Cameroon (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Combien d'étoiles y a-t-il sur le drapeau du Cameroun ?", en: "How many stars are there on the flag of Cameroon?",
      c: [{ fr: "une seule", en: "just one" }, { fr: "deux", en: "two", whyFr: "Le drapeau n'a qu'une étoile.", whyEn: "The flag has only one star." }, { fr: "trois", en: "three", whyFr: "Le drapeau a trois bandes, mais une seule étoile.", whyEn: "The flag has three stripes, but only one star." }, { fr: "cinq", en: "five", whyFr: "Le drapeau n'a qu'une étoile.", whyEn: "The flag has only one star." }],
      ok: 0,
      sFr: ["Le drapeau camerounais est vert, rouge, jaune, avec une étoile d'or au centre.", "Il y a une seule étoile."],
      sEn: ["The flag of Cameroon is green, red and yellow, with a gold star in the centre.", "There is only one star."],
    }),
  ]),
  topic("CEP.ECM_CITOYEN", "ECM", "Éducation civique : droits et devoirs de l'enfant et du citoyen (CM2)", "Civics: rights and duties (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Quel est un devoir de l'enfant ?", en: "Which of these is a duty of a child?",
      c: [{ fr: "aller à l'école et étudier", en: "go to school and study" }, { fr: "désobéir à ses parents", en: "disobey their parents", whyFr: "C'est le contraire d'un devoir.", whyEn: "That is the opposite of a duty." }, { fr: "abîmer les biens publics", en: "damage public property", whyFr: "Il faut respecter les biens publics.", whyEn: "Public property must be respected." }, { fr: "ne jamais aider à la maison", en: "never help at home", whyFr: "Aider fait partie des devoirs.", whyEn: "Helping is part of one's duties." }],
      ok: 0,
      sFr: ["L'enfant a des droits (être protégé, soigné, éduqué) et des devoirs.", "Aller à l'école et étudier est un devoir."],
      sEn: ["A child has rights (to be protected, cared for, educated) and duties.", "Going to school and studying is a duty."],
    }),
  ]),
  topic("CEP.HIST_CAMEROUN", "HIST", "Histoire du Cameroun : colonisation, indépendance, réunification (CM2)", "History of Cameroon (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "En quelle année le Cameroun sous administration française est-il devenu indépendant ?", en: "In which year did French-administered Cameroon become independent?",
      c: ["1960", { fr: "1884", en: "1884", whyFr: "1884, c'est le début de la colonisation allemande.", whyEn: "1884 is the start of German colonisation." }, { fr: "1972", en: "1972", whyFr: "1972, c'est la création de l'État unitaire.", whyEn: "1972 is when the unitary state was created." }, { fr: "2000", en: "2000", whyFr: "L'indépendance est bien plus ancienne.", whyEn: "Independence is much older than that." }],
      ok: 0,
      sFr: ["Le Cameroun sous administration française devient indépendant le 1er janvier 1960.", "La réunification avec la partie anglophone a lieu en 1961."],
      sEn: ["French-administered Cameroon became independent on 1 January 1960.", "Reunification with the English-speaking part took place in 1961."],
    }),
  ]),
  topic("CEP.GEO_CAMEROUN", "GEO", "Géographie du Cameroun : régions, relief, climat, activités (CM2)", "Geography of Cameroon (primary)", 3, CEP, [
    mcq({
      d: 1, diag: true,
      fr: "Combien de régions administratives compte le Cameroun ?", en: "How many administrative regions does Cameroon have?",
      c: ["10", { fr: "5", en: "5", whyFr: "Le Cameroun a deux fois plus de régions.", whyEn: "Cameroon has twice as many regions." }, { fr: "8", en: "8", whyFr: "Il y en a 10, pas 8.", whyEn: "There are 10, not 8." }, { fr: "12", en: "12", whyFr: "Il y en a 10.", whyEn: "There are 10." }],
      ok: 0,
      sFr: ["Le Cameroun est divisé en 10 régions.", "La réponse est 10."],
      sEn: ["Cameroon is divided into 10 regions.", "The answer is 10."],
    }),
  ]),
];
