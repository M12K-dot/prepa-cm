// Épreuves de séquence du sous-système anglophone : Form 3, Form 4, Form 5 (GCE O Level) et Lower Sixth (GCE A Level).
// Les séquences francophones (CEP, 4e→Tle) et FORM_5/LOWER_6 MATH sont déjà couvertes ailleurs ; ce fichier comble les
// couples classe×matière anglophones restants. Format APC compact (A ressources, B compétences), texte, 100 % original.
// ÉLIGIBILITÉ : chaque block.topic est une notion dont examCodes contient le code de classe visé (vérifié au seed).
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { mockMinutes } from "./mock-format.mts";

type Qs = PaperBlock["questions"];
const B = (topic: string, titleFr: string, titleEn: string, questions: Qs, stemFr = "", stemEn = ""): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, questions });

const partA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie A – Évaluation des ressources (${pts} points)`, titleEn: `Part A – Assessment of resources (${pts} marks)`, blocks });
const partB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie B – Évaluation des compétences (${pts} points)`, titleEn: `Part B – Assessment of competences (${pts} marks)`, blocks });

const CLASSES: Record<string, [string, string]> = {
  FORM_3: ["Form 3", "Form 3"], FORM_4: ["Form 4", "Form 4"], FORM_5: ["Form 5", "Form 5"], LOWER_6: ["Lower Sixth", "Lower Sixth"],
};
const SUBJ: Record<string, [string, string]> = {
  MATH: ["Mathématiques", "Mathematics"], PHY: ["Physique", "Physics"], CHI: ["Chimie", "Chemistry"], SVT: ["Biologie", "Biology"],
  INFO: ["Informatique", "Computer science"], ANG: ["Anglais", "English"], FR: ["Français", "French"], GEO: ["Géographie", "Geography"],
  HIST: ["Histoire", "History"], ECM: ["Citoyenneté", "Citizenship"], PHILO: ["Philosophie", "Philosophy"],
};

// Grille d'auto-évaluation standard pour la production (partie B).
const grid = (a: number, b: number): [string, string, string, number][] => [
  ["pert", "Pertinence de la réponse", "Relevance of the answer", a],
  ["langue", "Correction et présentation", "Accuracy and presentation", b],
];

const qn = (part: PaperPart) => part.blocks.flatMap((b) => b.questions).length;
const seq = (cls: string, subject: string, k: number, parts: PaperPart[]): PaperSeed =>
  paper({
    id: `seq-${cls.toLowerCase()}-${subject.toLowerCase()}-s${k}`, exam: cls, subject, kind: "SEQUENCE", sequence: k,
    durationMin: mockMinutes(cls, subject, qn(parts[0]), parts[1] ? qn(parts[1]) : 0),
    titleFr: `${SUBJ[subject][0]} ${CLASSES[cls][0]} – Épreuve de la séquence ${k}`,
    titleEn: `${SUBJ[subject][1]} ${CLASSES[cls][1]} – Sequence ${k} test`,
    parts,
  });

// ═══════════════════════════════ FORM 3 (GCE O Level, 1re année) ═══════════════════════════════
const FORM3: PaperSeed[] = [
  // ─── Mathematics ───
  seq("FORM_3", "MATH", 1, [
    partA(12, [
      B("GO.MATH.NUMBERS", "Exercise 1 – Numbers and operations (12 marks)", "Exercise 1 – Numbers and operations (12 marks)", [
        num({ d: 1, points: 4, fr: "Calcule 3/4 + 2/5 et donne le résultat décimal.", en: "Work out 3/4 + 2/5 and give the decimal result.", ans: 1.15,
          sFr: ["Même dénominateur 20 : 15/20 + 8/20 = 23/20 = 1,15."], sEn: ["Common denominator 20: 15/20 + 8/20 = 23/20 = 1.15."] }),
        num({ d: 2, points: 4, fr: "Un article coûte 2 500 FCFA. Après une remise de 20 %, quel est le prix payé ?", en: "An item costs 2,500 FCFA. After a 20% discount, what is the price paid?", ans: 2000,
          sFr: ["Remise = 20 % × 2 500 = 500.", "Prix = 2 500 − 500 = 2 000 FCFA."], sEn: ["Discount = 20% × 2,500 = 500.", "Price = 2,500 − 500 = 2,000 FCFA."] }),
        mcq({ d: 1, points: 4, fr: "L'écriture en pourcentage de 3/4 est :", en: "As a percentage, 3/4 is:", c: ["75 %", "34 %", "43 %", "0,75 %"], ok: 0,
          sFr: ["3/4 = 0,75 = 75 %."], sEn: ["3/4 = 0.75 = 75%."] }),
      ]),
    ]),
    partB(8, [
      B("GO.MATH.SETS", "Compétence – Ensembles (8 points)", "Competence – Sets (8 marks)", [
        essay({ d: 2, fr: "Dans une classe de 40 élèves, 25 font du football, 18 font du basket et 10 font les deux. Explique, avec un diagramme de Venn, comment trouver le nombre d'élèves qui ne font aucun des deux.",
          en: "In a class of 40 pupils, 25 play football, 18 play basketball and 10 play both. Using a Venn diagram, explain how to find the number who play neither.",
          rubric: grid(5, 3), sFr: ["Football seul 15, basket seul 8, les deux 10 → 33 ; aucun = 40 − 33 = 7."], sEn: ["Football only 15, basket only 8, both 10 → 33; neither = 40 − 33 = 7."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "MATH", 2, [
    partA(12, [
      B("GO.MATH.ALGEBRA", "Exercise 1 – Algebra (12 marks)", "Exercise 1 – Algebra (12 marks)", [
        num({ d: 2, points: 6, fr: "Résous l'équation 3x − 7 = 11.", en: "Solve the equation 3x − 7 = 11.", ans: 6,
          sFr: ["3x = 18, donc x = 6."], sEn: ["3x = 18, so x = 6."] }),
        mcq({ d: 2, points: 6, fr: "La factorisation de 6a + 9 est :", en: "The factorisation of 6a + 9 is:", c: ["3(2a + 3)", "6(a + 9)", "3(2a + 9)", "9(a + 6)"], ok: 0,
          sFr: ["Facteur commun 3 : 3(2a + 3)."], sEn: ["Common factor 3: 3(2a + 3)."] }),
      ]),
    ]),
    partB(8, [
      B("GO.MATH.GEOM_TRIG", "Compétence – Géométrie et trigonométrie (8 points)", "Competence – Geometry and trigonometry (8 marks)", [
        essay({ d: 2, fr: "Un triangle rectangle a des côtés de l'angle droit mesurant 3 cm et 4 cm. Explique comment calculer l'hypoténuse, puis donne sa valeur.",
          en: "A right-angled triangle has the two shorter sides 3 cm and 4 cm. Explain how to find the hypotenuse, then give its value.",
          rubric: grid(5, 3), sFr: ["Théorème de Pythagore : h² = 3² + 4² = 25 ; h = 5 cm."], sEn: ["Pythagoras: h² = 3² + 4² = 25; h = 5 cm."] }),
      ]),
    ]),
  ]),
  // ─── Physics ───
  seq("FORM_3", "PHY", 1, [
    partA(12, [
      B("GO.PHY.MEASURE", "Exercise 1 – Measurement (12 marks)", "Exercise 1 – Measurement (12 marks)", [
        mcq({ d: 1, points: 6, fr: "L'unité SI de la longueur est :", en: "The SI unit of length is:", c: ["le mètre", "le kilogramme", "la seconde", "le litre"], ok: 0,
          sFr: ["La longueur se mesure en mètres (m)."], sEn: ["Length is measured in metres (m)."] }),
        num({ d: 2, points: 6, fr: "Une plaque rectangulaire mesure 8 cm sur 5 cm. Quelle est son aire, en cm² ?", en: "A rectangular plate is 8 cm by 5 cm. What is its area, in cm²?", ans: 40,
          sFr: ["Aire = longueur × largeur = 8 × 5 = 40 cm²."], sEn: ["Area = length × width = 8 × 5 = 40 cm²."] }),
      ]),
    ]),
    partB(8, [
      B("GO.PHY.FORCES_ENERGY", "Compétence – Forces et énergie (8 points)", "Competence – Forces and energy (8 marks)", [
        essay({ d: 2, fr: "Un porteur au marché soulève un sac de riz. Explique la différence entre masse et poids, et indique l'unité de chacun.",
          en: "A porter at the market lifts a bag of rice. Explain the difference between mass and weight, and give the unit of each.",
          rubric: grid(5, 3), sFr: ["Masse = quantité de matière (kg) ; poids = force de gravité (N), P = m·g."], sEn: ["Mass = amount of matter (kg); weight = gravitational force (N), W = m·g."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "PHY", 2, [
    partA(12, [
      B("GO.PHY.ELEC", "Exercise 1 – Electricity (12 marks)", "Exercise 1 – Electricity (12 marks)", [
        num({ d: 2, points: 6, fr: "Une lampe traversée par un courant de 0,5 A sous 12 V. Quelle est sa résistance, en ohms ?", en: "A lamp carries a current of 0.5 A at 12 V. What is its resistance, in ohms?", ans: 24,
          sFr: ["Loi d'Ohm : R = U / I = 12 / 0,5 = 24 Ω."], sEn: ["Ohm's law: R = V / I = 12 / 0.5 = 24 Ω."] }),
        tf({ d: 1, points: 6, fr: "Dans un circuit en série, le courant est le même partout.", en: "In a series circuit, the current is the same everywhere.", ok: true,
          sFr: ["Vrai : un seul chemin, donc même intensité partout."], sEn: ["True: a single path, so the same current everywhere."] }),
      ]),
    ]),
    partB(8, [
      B("GO.PHY.FORCES_ENERGY", "Compétence – Énergie (8 points)", "Competence – Energy (8 marks)", [
        essay({ d: 2, fr: "Cite deux sources d'énergie utilisées au Cameroun et explique pour chacune si elle est renouvelable ou non.",
          en: "Name two energy sources used in Cameroon and explain for each whether it is renewable or not.",
          rubric: grid(5, 3), sFr: ["Ex. : hydroélectricité (renouvelable), pétrole (non renouvelable)."], sEn: ["E.g. hydroelectricity (renewable), petroleum (non-renewable)."] }),
      ]),
    ]),
  ]),
  // ─── Chemistry (une seule notion éligible en Form 3 : GO.CHEM.ATOMS) ───
  seq("FORM_3", "CHI", 1, [
    partA(12, [
      B("GO.CHEM.ATOMS", "Exercise 1 – Atoms (12 marks)", "Exercise 1 – Atoms (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Les particules de charge négative dans un atome sont :", en: "The negatively charged particles in an atom are:", c: ["les électrons", "les protons", "les neutrons", "les ions"], ok: 0,
          sFr: ["Les électrons portent une charge négative."], sEn: ["Electrons carry a negative charge."] }),
        num({ d: 2, points: 6, fr: "Un atome a 11 protons et 12 neutrons. Quel est son nombre de masse ?", en: "An atom has 11 protons and 12 neutrons. What is its mass number?", ans: 23,
          sFr: ["Nombre de masse = protons + neutrons = 11 + 12 = 23."], sEn: ["Mass number = protons + neutrons = 11 + 12 = 23."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CHEM.ATOMS", "Compétence – Structure atomique (8 points)", "Competence – Atomic structure (8 marks)", [
        essay({ d: 2, fr: "Explique pourquoi un atome est électriquement neutre, en te servant du nombre de protons et d'électrons.",
          en: "Explain why an atom is electrically neutral, using the number of protons and electrons.",
          rubric: grid(5, 3), sFr: ["Protons (+) = électrons (−) en nombre, donc charges se compensent."], sEn: ["Protons (+) equal electrons (−) in number, so charges cancel."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "CHI", 2, [
    partA(12, [
      B("GO.CHEM.ATOMS", "Exercise 1 – Elements and symbols (12 marks)", "Exercise 1 – Elements and symbols (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le symbole chimique de l'oxygène est :", en: "The chemical symbol of oxygen is:", c: ["O", "Ox", "Og", "O₂"], ok: 0,
          sFr: ["L'oxygène a pour symbole O."], sEn: ["Oxygen has the symbol O."] }),
        tf({ d: 1, points: 6, fr: "Les isotopes d'un élément ont le même nombre de protons.", en: "Isotopes of an element have the same number of protons.", ok: true,
          sFr: ["Vrai : ils diffèrent seulement par le nombre de neutrons."], sEn: ["True: they differ only in the number of neutrons."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CHEM.ATOMS", "Compétence – Configuration (8 points)", "Competence – Electron shells (8 marks)", [
        essay({ d: 2, fr: "L'atome de magnésium a 12 électrons. Explique comment ils se répartissent sur les couches (2, 8, 2).",
          en: "A magnesium atom has 12 electrons. Explain how they fill the shells (2, 8, 2).",
          rubric: grid(5, 3), sFr: ["Couche 1 : 2 ; couche 2 : 8 ; couche 3 : 2 (reste)."], sEn: ["Shell 1: 2; shell 2: 8; shell 3: 2 (remainder)."] }),
      ]),
    ]),
  ]),
  // ─── Biology ───
  seq("FORM_3", "SVT", 1, [
    partA(12, [
      B("GO.BIO.CELLS", "Exercise 1 – The cell (12 marks)", "Exercise 1 – The cell (12 marks)", [
        mcq({ d: 1, points: 6, fr: "La partie de la cellule qui contrôle ses activités est :", en: "The part of the cell that controls its activities is:", c: ["le noyau", "la membrane", "le cytoplasme", "la vacuole"], ok: 0,
          sFr: ["Le noyau contient l'information et dirige la cellule."], sEn: ["The nucleus holds the information and directs the cell."] }),
        tf({ d: 1, points: 6, fr: "Seules les cellules végétales possèdent une paroi cellulaire.", en: "Only plant cells have a cell wall.", ok: true,
          sFr: ["Vrai : la paroi est absente des cellules animales."], sEn: ["True: the wall is absent in animal cells."] }),
      ]),
    ]),
    partB(8, [
      B("GO.BIO.DIGESTION", "Compétence – Digestion (8 points)", "Competence – Digestion (8 marks)", [
        essay({ d: 2, fr: "Après un repas de couscous de maïs, explique le trajet des aliments de la bouche à l'estomac et le rôle de la mastication.",
          en: "After a maize-couscous meal, explain the path of food from mouth to stomach and the role of chewing.",
          rubric: grid(5, 3), sFr: ["Bouche → œsophage → estomac ; mastication broie et mélange à la salive."], sEn: ["Mouth → oesophagus → stomach; chewing grinds and mixes with saliva."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "SVT", 2, [
    partA(12, [
      B("GO.BIO.ECOLOGY", "Exercise 1 – Ecology (12 marks)", "Exercise 1 – Ecology (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Dans une chaîne alimentaire, les plantes vertes sont des :", en: "In a food chain, green plants are:", c: ["producteurs", "consommateurs", "décomposeurs", "prédateurs"], ok: 0,
          sFr: ["Les plantes fabriquent leur matière : ce sont des producteurs."], sEn: ["Plants make their own food: they are producers."] }),
        tf({ d: 1, points: 6, fr: "Les décomposeurs recyclent la matière des organismes morts.", en: "Decomposers recycle matter from dead organisms.", ok: true,
          sFr: ["Vrai : champignons et bactéries renvoient les éléments au sol."], sEn: ["True: fungi and bacteria return elements to the soil."] }),
      ]),
    ]),
    partB(8, [
      B("PG.BIO.CLASSIFICATION", "Compétence – Classification (8 points)", "Competence – Classification (8 marks)", [
        essay({ d: 2, fr: "Explique pourquoi la classification des êtres vivants en groupes est utile aux scientifiques. Donne un exemple.",
          en: "Explain why classifying living things into groups is useful to scientists. Give one example.",
          rubric: grid(5, 3), sFr: ["Elle organise la diversité et facilite l'étude ; ex. : mammifères regroupés par caractères communs."], sEn: ["It organises diversity and eases study; e.g. mammals grouped by shared features."] }),
      ]),
    ]),
  ]),
  // ─── Computer science ───
  seq("FORM_3", "INFO", 1, [
    partA(12, [
      B("GO.CS.HARDWARE", "Exercise 1 – Hardware (12 marks)", "Exercise 1 – Hardware (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Un périphérique de sortie est :", en: "An output device is:", c: ["l'imprimante", "le clavier", "la souris", "le scanner"], ok: 0,
          sFr: ["L'imprimante sort l'information : périphérique de sortie."], sEn: ["A printer gives out information: an output device."] }),
        mcq({ d: 2, points: 6, fr: "La mémoire qui perd son contenu à l'extinction est :", en: "The memory that loses its content when switched off is:", c: ["la RAM", "la ROM", "le disque dur", "la clé USB"], ok: 0,
          sFr: ["La RAM est volatile."], sEn: ["RAM is volatile."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CS.ALGO", "Compétence – Algorithmes (8 points)", "Competence – Algorithms (8 marks)", [
        essay({ d: 2, fr: "Écris en langage simple les étapes d'un algorithme qui calcule la moyenne de trois notes.",
          en: "Write, in plain language, the steps of an algorithm that computes the average of three marks.",
          rubric: grid(5, 3), sFr: ["Lire les 3 notes → faire la somme → diviser par 3 → afficher le résultat."], sEn: ["Read the 3 marks → add them → divide by 3 → display the result."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "INFO", 2, [
    partA(12, [
      B("GO.ICT.SPREADSHEET", "Exercise 1 – Spreadsheets (12 marks)", "Exercise 1 – Spreadsheets (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Dans un tableur, une formule commence par :", en: "In a spreadsheet, a formula begins with:", c: ["=", "+", "#", "@"], ok: 0,
          sFr: ["Le signe = indique une formule."], sEn: ["The = sign marks a formula."] }),
        mcq({ d: 2, points: 6, fr: "La fonction qui additionne une plage de cellules est :", en: "The function that adds a range of cells is:", c: ["SOMME / SUM", "MOYENNE / AVERAGE", "MAX", "SI / IF"], ok: 0,
          sFr: ["SOMME (SUM) additionne la plage."], sEn: ["SUM adds the range."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ICT.DOCS", "Compétence – Traitement de texte (8 points)", "Competence – Word processing (8 marks)", [
        essay({ d: 2, fr: "Explique trois étapes pour mettre en forme le titre d'un devoir dans un traitement de texte (gras, centré, taille).",
          en: "Explain three steps to format the title of an assignment in a word processor (bold, centred, size).",
          rubric: grid(5, 3), sFr: ["Sélectionner le titre → appliquer gras → centrer → augmenter la taille."], sEn: ["Select the title → apply bold → centre it → increase the size."] }),
      ]),
    ]),
  ]),
  // ─── English ───
  seq("FORM_3", "ANG", 1, [
    partA(12, [
      B("GO.ANG.TENSES", "Exercise 1 – Tenses (12 marks)", "Exercise 1 – Tenses (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Choose the correct form: « She ___ to school every day. »", en: "Choose the correct form: « She ___ to school every day. »", c: ["goes", "go", "going", "gone"], ok: 0,
          sFr: ["Présent simple, 3e personne : goes."], sEn: ["Present simple, third person: goes."] }),
        mcq({ d: 2, points: 6, fr: "Past tense of « buy »:", en: "Past tense of « buy »:", c: ["bought", "buyed", "buy", "buying"], ok: 0,
          sFr: ["Verbe irrégulier : bought."], sEn: ["Irregular verb: bought."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ANG.COMPREHENSION", "Competence – Comprehension (8 marks)", "Competence – Comprehension (8 marks)", [
        essay({ d: 2, fr: "Read: « Ngwe walked to the farm at dawn to plant maize before the rains. » In two sentences, say who did what and when.",
          en: "Read: « Ngwe walked to the farm at dawn to plant maize before the rains. » In two sentences, say who did what and when.",
          rubric: grid(4, 4), sFr: ["Ngwe went to the farm at dawn; he planted maize before the rains."], sEn: ["Ngwe went to the farm at dawn; he planted maize before the rains."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "ANG", 2, [
    partA(12, [
      B("GO.ANG.PREPOSITIONS", "Exercise 1 – Prepositions (12 marks)", "Exercise 1 – Prepositions (12 marks)", [
        mcq({ d: 1, points: 6, fr: "The book is ___ the table.", en: "The book is ___ the table.", c: ["on", "in", "at", "of"], ok: 0,
          sFr: ["On a surface: on."], sEn: ["On a surface: on."] }),
        mcq({ d: 2, points: 6, fr: "We arrive ___ Douala ___ Monday.", en: "We arrive ___ Douala ___ Monday.", c: ["in / on", "at / in", "on / at", "to / of"], ok: 0,
          sFr: ["in Douala (ville), on Monday (jour)."], sEn: ["in Douala (city), on Monday (day)."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ANG.VOCAB", "Competence – Vocabulary (8 marks)", "Competence – Vocabulary (8 marks)", [
        essay({ d: 2, fr: "Write two sentences about your village market, using at least four words for things sold there.",
          en: "Write two sentences about your village market, using at least four words for things sold there.",
          rubric: grid(4, 4), sFr: ["Ex. : « At the market we buy plantains, fish, tomatoes and salt. »"], sEn: ["E.g. « At the market we buy plantains, fish, tomatoes and salt. »"] }),
      ]),
    ]),
  ]),
  // ─── French (LV) ───
  seq("FORM_3", "FR", 1, [
    partA(12, [
      B("GO.FR.TEMPS", "Exercice 1 – Les temps (12 points)", "Exercise 1 – Verb tenses (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Conjugue « manger » au présent avec « nous » :", en: "Conjugate « manger » (to eat) in the present with « nous »:", c: ["nous mangeons", "nous mangons", "nous mangeent", "nous manger"], ok: 0,
          sFr: ["Verbe en -ger : nous mangeons (on garde le e)."], sEn: ["-ger verb: nous mangeons (keep the e)."] }),
        mcq({ d: 2, points: 6, fr: "« Hier, j'___ au marché. »", en: "« Hier, j'___ au marché. » (Yesterday I went to the market.)", c: ["suis allé", "vais", "irai", "aller"], ok: 0,
          sFr: ["Passé composé : je suis allé."], sEn: ["Perfect tense: je suis allé."] }),
      ]),
    ]),
    partB(8, [
      B("GO.FR.ACCORDS", "Compétence – Les accords (8 points)", "Competence – Agreement (8 marks)", [
        essay({ d: 2, fr: "Écris deux phrases décrivant « les grandes maisons blanches » et explique l'accord de l'adjectif.",
          en: "Write two sentences describing « les grandes maisons blanches » (the big white houses) and explain the adjective agreement.",
          rubric: grid(4, 4), sFr: ["« maisons » est féminin pluriel : grandes, blanches prennent -s et -e."], sEn: ["« maisons » is feminine plural: grandes, blanches take -e and -s."] }),
      ]),
    ]),
  ]),
  seq("FORM_3", "FR", 2, [
    partA(12, [
      B("GO.FR.VOCAB", "Exercice 1 – Vocabulaire (12 points)", "Exercise 1 – Vocabulary (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le contraire de « rapide » est :", en: "The opposite of « rapide » (fast) is:", c: ["lent", "vite", "long", "haut"], ok: 0,
          sFr: ["Le contraire de rapide est lent."], sEn: ["The opposite of fast is slow (lent)."] }),
        mcq({ d: 2, points: 6, fr: "« Un troupeau » désigne un groupe de :", en: "« Un troupeau » (a herd) is a group of:", c: ["animaux", "arbres", "maisons", "voitures"], ok: 0,
          sFr: ["Un troupeau est un groupe d'animaux."], sEn: ["A herd is a group of animals."] }),
      ]),
    ]),
    partB(8, [
      B("GO.FR.PRONOMS", "Compétence – Les pronoms (8 points)", "Competence – Pronouns (8 marks)", [
        essay({ d: 2, fr: "Réécris « Paul prend le livre » en remplaçant « le livre » par un pronom, et explique ton choix.",
          en: "Rewrite « Paul prend le livre » replacing « le livre » with a pronoun, and explain your choice.",
          rubric: grid(4, 4), sFr: ["« Paul le prend » : « le » remplace le COD masculin singulier."], sEn: ["« Paul le prend »: « le » replaces the masculine singular direct object."] }),
      ]),
    ]),
  ]),
];

// ═══════════════════════════════ FORM 4 (GCE O Level, 2e année) ═══════════════════════════════
const FORM4: PaperSeed[] = [
  // ─── Mathematics ───
  seq("FORM_4", "MATH", 1, [
    partA(12, [
      B("GO.MATH.PERCENT", "Exercise 1 – Percentages (12 marks)", "Exercise 1 – Percentages (12 marks)", [
        num({ d: 2, points: 6, fr: "Un commerçant achète à 4 000 FCFA et revend avec 25 % de bénéfice. Prix de vente, en FCFA ?", en: "A trader buys at 4,000 FCFA and sells at 25% profit. Selling price, in FCFA?", ans: 5000,
          sFr: ["Bénéfice = 25 % × 4 000 = 1 000 ; vente = 5 000 FCFA."], sEn: ["Profit = 25% × 4,000 = 1,000; selling price = 5,000 FCFA."] }),
        num({ d: 2, points: 6, fr: "Une population passe de 200 à 260 habitants. Quel est le pourcentage d'augmentation ?", en: "A population rises from 200 to 260. What is the percentage increase?", ans: 30,
          sFr: ["Hausse = 60 ; 60/200 = 0,30 = 30 %."], sEn: ["Increase = 60; 60/200 = 0.30 = 30%."] }),
      ]),
    ]),
    partB(8, [
      B("GO.MATH.NUMBERS", "Competence – Numbers (8 marks)", "Competence – Numbers (8 marks)", [
        essay({ d: 2, fr: "Explique comment répartir 36 000 FCFA entre trois frères dans le rapport 2 : 3 : 4, puis donne les trois parts.",
          en: "Explain how to share 36,000 FCFA among three brothers in the ratio 2 : 3 : 4, then give the three shares.",
          rubric: grid(5, 3), sFr: ["9 parts ; 1 part = 4 000 → 8 000, 12 000, 16 000 FCFA."], sEn: ["9 parts; 1 part = 4,000 → 8,000, 12,000, 16,000 FCFA."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "MATH", 2, [
    partA(12, [
      B("GO.AMATH.QUAD", "Exercise 1 – Quadratics (12 marks)", "Exercise 1 – Quadratics (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Les solutions de x² − 5x + 6 = 0 sont :", en: "The roots of x² − 5x + 6 = 0 are:", c: ["2 et 3", "1 et 6", "−2 et −3", "5 et 6"], ok: 0,
          sFr: ["(x − 2)(x − 3) = 0 → x = 2 ou 3."], sEn: ["(x − 2)(x − 3) = 0 → x = 2 or 3."] }),
        num({ d: 2, points: 6, fr: "Pour x² − 5x + 6, calcule la somme des racines.", en: "For x² − 5x + 6, compute the sum of the roots.", ans: 5,
          sFr: ["Somme = −b/a = 5."], sEn: ["Sum = −b/a = 5."] }),
      ]),
    ]),
    partB(8, [
      B("GO.MATH.ALGEBRA", "Competence – Algebra (8 marks)", "Competence – Algebra (8 marks)", [
        essay({ d: 2, fr: "La somme de deux nombres est 20 et leur différence 6. Explique comment poser un système et trouver les deux nombres.",
          en: "Two numbers add to 20 and differ by 6. Explain how to set up a system and find the two numbers.",
          rubric: grid(5, 3), sFr: ["x + y = 20, x − y = 6 → x = 13, y = 7."], sEn: ["x + y = 20, x − y = 6 → x = 13, y = 7."] }),
      ]),
    ]),
  ]),
  // ─── Physics ───
  seq("FORM_4", "PHY", 1, [
    partA(12, [
      B("GO.PHY.MOTION", "Exercise 1 – Motion (12 marks)", "Exercise 1 – Motion (12 marks)", [
        num({ d: 2, points: 6, fr: "Un taxi parcourt 90 km en 1,5 h. Quelle est sa vitesse moyenne, en km/h ?", en: "A taxi covers 90 km in 1.5 h. What is its average speed, in km/h?", ans: 60,
          sFr: ["v = d/t = 90/1,5 = 60 km/h."], sEn: ["v = d/t = 90/1.5 = 60 km/h."] }),
        mcq({ d: 1, points: 6, fr: "L'accélération se mesure en :", en: "Acceleration is measured in:", c: ["m/s²", "m/s", "m", "s"], ok: 0,
          sFr: ["Variation de vitesse par seconde : m/s²."], sEn: ["Change of speed per second: m/s²."] }),
      ]),
    ]),
    partB(8, [
      B("GO.PHY.FORCES_ENERGY", "Competence – Forces (8 marks)", "Competence – Forces (8 marks)", [
        essay({ d: 2, fr: "Un élève pousse une caisse qui n'avance pas. Explique, avec la notion de forces, pourquoi la caisse reste immobile.",
          en: "A pupil pushes a crate that does not move. Using forces, explain why the crate stays still.",
          rubric: grid(5, 3), sFr: ["La force de frottement équilibre la poussée : forces égales et opposées."], sEn: ["Friction balances the push: equal and opposite forces."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "PHY", 2, [
    partA(12, [
      B("GO.PHY.WAVES", "Exercise 1 – Waves (12 marks)", "Exercise 1 – Waves (12 marks)", [
        mcq({ d: 2, points: 6, fr: "La vitesse du son dans l'air est d'environ :", en: "The speed of sound in air is about:", c: ["340 m/s", "3 × 10⁸ m/s", "34 m/s", "1 000 km/s"], ok: 0,
          sFr: ["≈ 340 m/s dans l'air."], sEn: ["≈ 340 m/s in air."] }),
        num({ d: 2, points: 6, fr: "Une onde de fréquence 5 Hz et de longueur d'onde 2 m a quelle vitesse, en m/s ?", en: "A wave of frequency 5 Hz and wavelength 2 m has what speed, in m/s?", ans: 10,
          sFr: ["v = f × λ = 5 × 2 = 10 m/s."], sEn: ["v = f × λ = 5 × 2 = 10 m/s."] }),
      ]),
    ]),
    partB(8, [
      B("GO.PHY.ELEC", "Competence – Electricity (8 marks)", "Competence – Electricity (8 marks)", [
        essay({ d: 2, fr: "Explique pourquoi les appareils d'une maison sont branchés en dérivation plutôt qu'en série.",
          en: "Explain why household appliances are wired in parallel rather than in series.",
          rubric: grid(5, 3), sFr: ["Chacun reçoit la pleine tension et fonctionne indépendamment."], sEn: ["Each gets the full voltage and works independently."] }),
      ]),
    ]),
  ]),
  // ─── Biology ───
  seq("FORM_4", "SVT", 1, [
    partA(12, [
      B("GO.BIO.PLANTS", "Exercise 1 – Plant nutrition (12 marks)", "Exercise 1 – Plant nutrition (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le gaz absorbé par les feuilles pour la photosynthèse est :", en: "The gas taken in by leaves for photosynthesis is:", c: ["le dioxyde de carbone", "l'oxygène", "l'azote", "l'hydrogène"], ok: 0,
          sFr: ["Les feuilles absorbent le CO₂."], sEn: ["Leaves take in CO₂."] }),
        tf({ d: 1, points: 6, fr: "La photosynthèse a besoin de lumière.", en: "Photosynthesis needs light.", ok: true,
          sFr: ["Vrai : la lumière fournit l'énergie."], sEn: ["True: light supplies the energy."] }),
      ]),
    ]),
    partB(8, [
      B("GO.BIO.DIGESTION", "Competence – Digestion (8 marks)", "Competence – Digestion (8 marks)", [
        essay({ d: 2, fr: "Explique le rôle des enzymes dans la digestion, avec un exemple d'aliment transformé.",
          en: "Explain the role of enzymes in digestion, with an example of a food they break down.",
          rubric: grid(5, 3), sFr: ["Les enzymes découpent les gros nutriments ; ex. amylase → amidon en sucres."], sEn: ["Enzymes split large nutrients; e.g. amylase → starch into sugars."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "SVT", 2, [
    partA(12, [
      B("GO.HBIO.CIRCULATION", "Exercise 1 – Circulation (12 marks)", "Exercise 1 – Circulation (12 marks)", [
        mcq({ d: 1, points: 6, fr: "L'organe qui pompe le sang est :", en: "The organ that pumps blood is:", c: ["le cœur", "le foie", "le poumon", "le rein"], ok: 0,
          sFr: ["Le cœur pompe le sang."], sEn: ["The heart pumps blood."] }),
        mcq({ d: 2, points: 6, fr: "Les vaisseaux qui ramènent le sang au cœur sont :", en: "The vessels that return blood to the heart are:", c: ["les veines", "les artères", "les capillaires", "les nerfs"], ok: 0,
          sFr: ["Les veines ramènent le sang au cœur."], sEn: ["Veins return blood to the heart."] }),
      ]),
    ]),
    partB(8, [
      B("GO.BIO.ECOLOGY", "Competence – Ecology (8 marks)", "Competence – Ecology (8 marks)", [
        essay({ d: 2, fr: "Explique une conséquence de la déforestation autour d'une ville camerounaise et une mesure pour la limiter.",
          en: "Explain one effect of deforestation near a Cameroonian town and one measure to limit it.",
          rubric: grid(5, 3), sFr: ["Ex. : érosion des sols ; mesure : reboisement."], sEn: ["E.g. soil erosion; measure: reforestation."] }),
      ]),
    ]),
  ]),
  // ─── Computer science ───
  seq("FORM_4", "INFO", 1, [
    partA(12, [
      B("GO.CS.NUMBERS", "Exercise 1 – Number systems (12 marks)", "Exercise 1 – Number systems (12 marks)", [
        num({ d: 2, points: 6, fr: "Convertis le binaire 1011 en décimal.", en: "Convert binary 1011 to decimal.", ans: 11,
          sFr: ["8 + 0 + 2 + 1 = 11."], sEn: ["8 + 0 + 2 + 1 = 11."] }),
        mcq({ d: 1, points: 6, fr: "Un octet (byte) contient :", en: "One byte contains:", c: ["8 bits", "4 bits", "16 bits", "2 bits"], ok: 0,
          sFr: ["1 octet = 8 bits."], sEn: ["1 byte = 8 bits."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CS.LOGIC", "Competence – Logic gates (8 marks)", "Competence – Logic gates (8 marks)", [
        essay({ d: 2, fr: "Explique le fonctionnement de la porte logique ET (AND) et donne sa sortie pour les entrées 1 et 0.",
          en: "Explain how the AND gate works and give its output for inputs 1 and 0.",
          rubric: grid(5, 3), sFr: ["Sortie 1 seulement si toutes les entrées sont 1 ; ici 1 AND 0 = 0."], sEn: ["Output 1 only if all inputs are 1; here 1 AND 0 = 0."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "INFO", 2, [
    partA(12, [
      B("GO.CS.ALGO", "Exercise 1 – Algorithms (12 marks)", "Exercise 1 – Algorithms (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Une structure qui répète des instructions est :", en: "A structure that repeats instructions is:", c: ["une boucle", "une condition", "une variable", "un commentaire"], ok: 0,
          sFr: ["Une boucle répète des instructions."], sEn: ["A loop repeats instructions."] }),
        tf({ d: 1, points: 6, fr: "Un organigramme (flowchart) représente les étapes d'un algorithme.", en: "A flowchart represents the steps of an algorithm.", ok: true,
          sFr: ["Vrai : il montre le déroulement par des symboles."], sEn: ["True: it shows the flow with symbols."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ICT.WEB_DB", "Competence – Web and databases (8 marks)", "Competence – Web and databases (8 marks)", [
        essay({ d: 2, fr: "Explique ce qu'est une base de données et donne un exemple d'usage dans une école.",
          en: "Explain what a database is and give one example of its use in a school.",
          rubric: grid(5, 3), sFr: ["Ensemble organisé de données ; ex. : liste des élèves et leurs notes."], sEn: ["An organised set of data; e.g. the list of pupils and their marks."] }),
      ]),
    ]),
  ]),
  // ─── English ───
  seq("FORM_4", "ANG", 1, [
    partA(12, [
      B("GO.ANG.TENSES", "Exercise 1 – Tenses (12 marks)", "Exercise 1 – Tenses (12 marks)", [
        mcq({ d: 2, points: 6, fr: "« By the time we arrived, the match ___ already started. »", en: "« By the time we arrived, the match ___ already started. »", c: ["had", "have", "has", "having"], ok: 0,
          sFr: ["Plus-que-parfait anglais : had started."], sEn: ["Past perfect: had started."] }),
        mcq({ d: 2, points: 6, fr: "Passive of « The farmer plants maize »:", en: "Passive of « The farmer plants maize »:", c: ["Maize is planted by the farmer", "Maize plants the farmer", "The farmer is planted", "Maize planted maize"], ok: 0,
          sFr: ["Forme passive : Maize is planted by the farmer."], sEn: ["Passive: Maize is planted by the farmer."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ANG.DIRECTED", "Competence – Directed writing (8 marks)", "Competence – Directed writing (8 marks)", [
        essay({ d: 2, fr: "Write a short note (two sentences) to your friend inviting him to a football match on Saturday.",
          en: "Write a short note (two sentences) to your friend inviting him to a football match on Saturday.",
          rubric: grid(4, 4), sFr: ["Invitation claire + date/lieu, phrases correctes."], sEn: ["Clear invitation + date/place, correct sentences."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "ANG", 2, [
    partA(12, [
      B("GO.ANG.COMPOSITION", "Exercise 1 – Composition skills (12 marks)", "Exercise 1 – Composition skills (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Which word best joins two contrasting ideas?", en: "Which word best joins two contrasting ideas?", c: ["however", "because", "so", "and"], ok: 0,
          sFr: ["« however » marque le contraste."], sEn: ["« however » shows contrast."] }),
        mcq({ d: 2, points: 6, fr: "A paragraph should begin with a:", en: "A paragraph should begin with a:", c: ["topic sentence", "conclusion", "list", "question mark"], ok: 0,
          sFr: ["La phrase-sujet ouvre le paragraphe."], sEn: ["The topic sentence opens the paragraph."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ANG.COMPREHENSION", "Competence – Comprehension (8 marks)", "Competence – Comprehension (8 marks)", [
        essay({ d: 2, fr: "Read: « Despite the heavy rains, the pupils reached school on time. » In your own words, explain what happened and why it is surprising.",
          en: "Read: « Despite the heavy rains, the pupils reached school on time. » In your own words, explain what happened and why it is surprising.",
          rubric: grid(4, 4), sFr: ["Les élèves sont arrivés à l'heure malgré la pluie."], sEn: ["The pupils arrived on time even though it rained heavily."] }),
      ]),
    ]),
  ]),
  // ─── French (LV) ───
  seq("FORM_4", "FR", 1, [
    partA(12, [
      B("GO.FR.TEMPS", "Exercice 1 – Les temps (12 points)", "Exercise 1 – Verb tenses (12 marks)", [
        mcq({ d: 2, points: 6, fr: "« Quand il pleuvait, nous ___ à la maison. »", en: "« Quand il pleuvait, nous ___ à la maison. »", c: ["restions", "restons", "resterons", "rester"], ok: 0,
          sFr: ["Imparfait : nous restions."], sEn: ["Imperfect: nous restions."] }),
        mcq({ d: 2, points: 6, fr: "Mets au futur : « Demain, je ___ mes devoirs. » (finir)", en: "Put into future: « Demain, je ___ mes devoirs. » (finir)", c: ["finirai", "finis", "finissais", "finir"], ok: 0,
          sFr: ["Futur simple : je finirai."], sEn: ["Simple future: je finirai."] }),
      ]),
    ]),
    partB(8, [
      B("GO.FR.TRADUCTION", "Compétence – Traduction (8 points)", "Competence – Translation (8 marks)", [
        essay({ d: 2, fr: "Traduis en français : « The children are playing in the yard. » et explique le temps utilisé.",
          en: "Translate into French: « The children are playing in the yard. » and explain the tense used.",
          rubric: grid(4, 4), sFr: ["« Les enfants jouent dans la cour. » — présent."], sEn: ["« Les enfants jouent dans la cour. » — present tense."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "FR", 2, [
    partA(12, [
      B("GO.FR.ACCORDS", "Exercice 1 – Les accords (12 points)", "Exercise 1 – Agreement (12 marks)", [
        mcq({ d: 2, points: 6, fr: "« Les fleurs sont ___. » (beau)", en: "« Les fleurs sont ___. » (beau)", c: ["belles", "beaux", "beau", "belle"], ok: 0,
          sFr: ["Féminin pluriel : belles."], sEn: ["Feminine plural: belles."] }),
        mcq({ d: 2, points: 6, fr: "« Elle s'est ___. » (laver)", en: "« Elle s'est ___. » (laver)", c: ["lavée", "lavé", "lavés", "laver"], ok: 0,
          sFr: ["Accord avec le sujet féminin : lavée."], sEn: ["Agreement with the feminine subject: lavée."] }),
      ]),
    ]),
    partB(8, [
      B("GO.FR.REDACTION", "Compétence – Rédaction (8 points)", "Competence – Composition (8 marks)", [
        essay({ d: 2, fr: "Rédige trois phrases pour raconter ta journée d'hier au collège.",
          en: "Write three sentences telling about your day yesterday at school.",
          rubric: grid(4, 4), sFr: ["Passé composé/imparfait, trois actions reliées."], sEn: ["Use past tenses, three linked actions."] }),
      ]),
    ]),
  ]),
  // ─── History ───
  seq("FORM_4", "HIST", 1, [
    partA(12, [
      B("GO.HIST.GERMAN", "Exercise 1 – German Kamerun (12 marks)", "Exercise 1 – German Kamerun (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le traité germano-douala a été signé en :", en: "The German–Douala treaty was signed in:", c: ["1884", "1960", "1916", "1945"], ok: 0,
          sFr: ["1884 : début de la colonisation allemande."], sEn: ["1884: start of German rule."] }),
        tf({ d: 2, points: 6, fr: "Les Allemands ont développé les plantations dans le Mont Cameroun.", en: "The Germans developed plantations around Mount Cameroon.", ok: true,
          sFr: ["Vrai : grandes plantations (bananes, cacao)."], sEn: ["True: large plantations (bananas, cocoa)."] }),
      ]),
    ]),
    partB(8, [
      B("GO.HIST.COLONIAL_AFRICA", "Competence – Colonial Africa (8 marks)", "Competence – Colonial Africa (8 marks)", [
        essay({ d: 2, fr: "Explique deux raisons qui ont poussé les puissances européennes à coloniser l'Afrique au XIXe siècle.",
          en: "Explain two reasons that drove European powers to colonise Africa in the 19th century.",
          rubric: grid(5, 3), sFr: ["Ex. : matières premières, débouchés commerciaux."], sEn: ["E.g. raw materials, trade markets."] }),
      ]),
    ]),
  ]),
  seq("FORM_4", "HIST", 2, [
    partA(12, [
      B("GO.HIST.MANDATE", "Exercise 1 – The Mandate (12 marks)", "Exercise 1 – The Mandate (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Après 1916, le Cameroun fut partagé entre :", en: "After 1916, Cameroon was shared between:", c: ["la France et la Grande-Bretagne", "l'Allemagne et la France", "le Nigeria et le Tchad", "la Belgique et le Portugal"], ok: 0,
          sFr: ["Partage franco-britannique sous mandat de la SDN."], sEn: ["French and British share under the League of Nations."] }),
        tf({ d: 1, points: 6, fr: "Le mandat était contrôlé par la Société des Nations.", en: "The mandate was supervised by the League of Nations.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GO.HIST.GERMAN", "Competence – German legacy (8 marks)", "Competence – German legacy (8 marks)", [
        essay({ d: 2, fr: "Cite deux réalisations laissées par l'administration allemande au Cameroun et dis en quoi elles ont marqué le pays.",
          en: "Name two works left by the German administration in Cameroon and say how they marked the country.",
          rubric: grid(5, 3), sFr: ["Ex. : chemin de fer, plantations — structures encore visibles."], sEn: ["E.g. railway, plantations — structures still visible."] }),
      ]),
    ]),
  ]),
];

// ═══════════════════════════════ FORM 5 (GCE O Level, 3e année ; MATH déjà couvert) ═══════════════════════════════
const FORM5: PaperSeed[] = [
  // ─── Physics ───
  seq("FORM_5", "PHY", 1, [
    partA(12, [
      B("GO.PHY.MAGNET", "Exercise 1 – Magnetism (12 marks)", "Exercise 1 – Magnetism (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Deux pôles magnétiques identiques :", en: "Two like magnetic poles:", c: ["se repoussent", "s'attirent", "ne font rien", "fondent"], ok: 0,
          sFr: ["Pôles identiques se repoussent."], sEn: ["Like poles repel."] }),
        tf({ d: 2, points: 6, fr: "Un courant électrique crée un champ magnétique.", en: "An electric current creates a magnetic field.", ok: true,
          sFr: ["Vrai : principe de l'électroaimant."], sEn: ["True: the electromagnet principle."] }),
      ]),
    ]),
    partB(8, [
      B("GO.PHY.ELEC", "Competence – Electricity (8 marks)", "Competence – Electricity (8 marks)", [
        essay({ d: 2, fr: "Explique le rôle d'un fusible dans une installation domestique.",
          en: "Explain the role of a fuse in a household installation.",
          rubric: grid(5, 3), sFr: ["Il fond si l'intensité est trop forte, coupant le circuit et protégeant les appareils."], sEn: ["It melts if the current is too high, breaking the circuit and protecting the devices."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "PHY", 2, [
    partA(12, [
      B("GO.PHY.ATOMIC", "Exercise 1 – Atomic physics (12 marks)", "Exercise 1 – Atomic physics (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le rayonnement émis par un noyau instable traduit :", en: "Radiation from an unstable nucleus shows:", c: ["la radioactivité", "la réfraction", "l'induction", "la diffraction"], ok: 0,
          sFr: ["Un noyau instable est radioactif."], sEn: ["An unstable nucleus is radioactive."] }),
        tf({ d: 2, points: 6, fr: "La période radioactive (demi-vie) est le temps pour que la moitié des noyaux se désintègrent.", en: "The half-life is the time for half of the nuclei to decay.", ok: true,
          sFr: ["Vrai, par définition."], sEn: ["True, by definition."] }),
      ]),
    ]),
    partB(8, [
      B("GO.PHY.WAVES", "Competence – Waves (8 marks)", "Competence – Waves (8 marks)", [
        essay({ d: 2, fr: "Explique pourquoi on voit l'éclair avant d'entendre le tonnerre lors d'un orage.",
          en: "Explain why we see lightning before we hear thunder during a storm.",
          rubric: grid(5, 3), sFr: ["La lumière va bien plus vite que le son."], sEn: ["Light travels far faster than sound."] }),
      ]),
    ]),
  ]),
  // ─── Chemistry ───
  seq("FORM_5", "CHI", 1, [
    partA(12, [
      B("GO.CHEM.MOLE", "Exercise 1 – The mole (12 marks)", "Exercise 1 – The mole (12 marks)", [
        num({ d: 2, points: 6, fr: "Combien de moles dans 36 g d'eau (M = 18 g/mol) ?", en: "How many moles in 36 g of water (M = 18 g/mol)?", ans: 2,
          sFr: ["n = m/M = 36/18 = 2 mol."], sEn: ["n = m/M = 36/18 = 2 mol."] }),
        mcq({ d: 1, points: 6, fr: "Le nombre d'Avogadro vaut environ :", en: "Avogadro's number is about:", c: ["6 × 10²³", "6 × 10⁻²³", "3 × 10⁸", "1 000"], ok: 0,
          sFr: ["≈ 6,02 × 10²³ entités par mole."], sEn: ["≈ 6.02 × 10²³ entities per mole."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CHEM.ACIDS", "Competence – Acids and bases (8 marks)", "Competence – Acids and bases (8 marks)", [
        essay({ d: 2, fr: "Explique comment distinguer un acide d'une base avec du papier tournesol.",
          en: "Explain how to tell an acid from a base using litmus paper.",
          rubric: grid(5, 3), sFr: ["Acide rougit le tournesol bleu ; base bleuit le tournesol rouge."], sEn: ["Acid turns blue litmus red; base turns red litmus blue."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "CHI", 2, [
    partA(12, [
      B("GO.CHEM.REDOX", "Exercise 1 – Redox (12 marks)", "Exercise 1 – Redox (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Lors d'une oxydation, une espèce :", en: "During oxidation, a species:", c: ["perd des électrons", "gagne des électrons", "gagne des protons", "ne change pas"], ok: 0,
          sFr: ["Oxydation = perte d'électrons."], sEn: ["Oxidation = loss of electrons."] }),
        tf({ d: 2, points: 6, fr: "La rouille du fer est un phénomène d'oxydation.", en: "The rusting of iron is an oxidation process.", ok: true,
          sFr: ["Vrai : le fer réagit avec l'oxygène."], sEn: ["True: iron reacts with oxygen."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CHEM.ORGANIC", "Competence – Organic chemistry (8 marks)", "Competence – Organic chemistry (8 marks)", [
        essay({ d: 2, fr: "Explique ce qu'est un hydrocarbure et donne un exemple utilisé comme combustible au Cameroun.",
          en: "Explain what a hydrocarbon is and give one example used as fuel in Cameroon.",
          rubric: grid(5, 3), sFr: ["Composé de carbone et d'hydrogène ; ex. : le gaz butane."], sEn: ["A compound of carbon and hydrogen; e.g. butane gas."] }),
      ]),
    ]),
  ]),
  // ─── Biology ───
  seq("FORM_5", "SVT", 1, [
    partA(12, [
      B("GO.BIO.COORD", "Exercise 1 – Coordination (12 marks)", "Exercise 1 – Coordination (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le centre qui coordonne les actions du corps est :", en: "The centre that coordinates body actions is:", c: ["le cerveau", "le cœur", "l'estomac", "le foie"], ok: 0,
          sFr: ["Le cerveau coordonne les actions."], sEn: ["The brain coordinates actions."] }),
        tf({ d: 2, points: 6, fr: "Un réflexe est une réaction rapide et involontaire.", en: "A reflex is a fast, involuntary reaction.", ok: true,
          sFr: ["Vrai : ex. retirer la main d'une flamme."], sEn: ["True: e.g. pulling the hand from a flame."] }),
      ]),
    ]),
    partB(8, [
      B("GO.HBIO.HEALTH", "Competence – Health (8 marks)", "Competence – Health (8 marks)", [
        essay({ d: 2, fr: "Explique deux moyens de prévenir le paludisme dans un quartier camerounais.",
          en: "Explain two ways to prevent malaria in a Cameroonian neighbourhood.",
          rubric: grid(5, 3), sFr: ["Moustiquaire imprégnée ; éliminer les eaux stagnantes."], sEn: ["Treated bed nets; remove stagnant water."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "SVT", 2, [
    partA(12, [
      B("PG.BIO.GENETICS", "Exercise 1 – Genetics (12 marks)", "Exercise 1 – Genetics (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le support de l'information génétique est :", en: "The carrier of genetic information is:", c: ["l'ADN", "l'ATP", "le glucose", "l'eau"], ok: 0,
          sFr: ["L'ADN porte l'information génétique."], sEn: ["DNA carries the genetic information."] }),
        tf({ d: 2, points: 6, fr: "Un enfant reçoit des gènes de ses deux parents.", en: "A child receives genes from both parents.", ok: true,
          sFr: ["Vrai : moitié du père, moitié de la mère."], sEn: ["True: half from the father, half from the mother."] }),
      ]),
    ]),
    partB(8, [
      B("PG.BIO.VARIATION", "Competence – Variation (8 marks)", "Competence – Variation (8 marks)", [
        essay({ d: 2, fr: "Explique la différence entre variation héréditaire et variation due au milieu, avec un exemple de chaque.",
          en: "Explain the difference between inherited variation and variation due to the environment, with one example of each.",
          rubric: grid(5, 3), sFr: ["Héréditaire : couleur des yeux ; milieu : cicatrice."], sEn: ["Inherited: eye colour; environmental: a scar."] }),
      ]),
    ]),
  ]),
  // ─── Computer science ───
  seq("FORM_5", "INFO", 1, [
    partA(12, [
      B("GO.CS.SYSTEMS", "Exercise 1 – Systems (12 marks)", "Exercise 1 – Systems (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le logiciel qui gère les ressources de l'ordinateur est :", en: "The software that manages the computer's resources is:", c: ["le système d'exploitation", "le navigateur", "le tableur", "l'antivirus"], ok: 0,
          sFr: ["Le système d'exploitation (OS) gère les ressources."], sEn: ["The operating system manages the resources."] }),
        mcq({ d: 2, points: 6, fr: "Un exemple de logiciel malveillant est :", en: "An example of malicious software is:", c: ["un virus", "un fichier texte", "une imprimante", "un écran"], ok: 0,
          sFr: ["Un virus est un logiciel malveillant."], sEn: ["A virus is malicious software."] }),
      ]),
    ]),
    partB(8, [
      B("GO.CS.ALGO", "Competence – Algorithms (8 marks)", "Competence – Algorithms (8 marks)", [
        essay({ d: 2, fr: "Décris les étapes d'un algorithme qui vérifie si un nombre est pair ou impair.",
          en: "Describe the steps of an algorithm that checks whether a number is even or odd.",
          rubric: grid(5, 3), sFr: ["Lire n → reste de n/2 ; si 0 pair, sinon impair."], sEn: ["Read n → remainder of n/2; if 0 even, else odd."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "INFO", 2, [
    partA(12, [
      B("GO.ICT.WEB_DB", "Exercise 1 – Web and databases (12 marks)", "Exercise 1 – Web and databases (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Une adresse de site web commence souvent par :", en: "A website address often begins with:", c: ["https://", "C:\\", "mailto", "#include"], ok: 0,
          sFr: ["Les sites web utilisent https://."], sEn: ["Websites use https://."] }),
        mcq({ d: 2, points: 6, fr: "Dans une base de données, une ligne d'une table est :", en: "In a database, one row of a table is:", c: ["un enregistrement", "un champ", "une requête", "un formulaire"], ok: 0,
          sFr: ["Une ligne = un enregistrement."], sEn: ["A row = a record."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ICT.SPREADSHEET", "Competence – Spreadsheets (8 marks)", "Competence – Spreadsheets (8 marks)", [
        essay({ d: 2, fr: "Explique comment calculer la moyenne de la classe à partir d'une colonne de notes dans un tableur.",
          en: "Explain how to compute the class average from a column of marks in a spreadsheet.",
          rubric: grid(5, 3), sFr: ["Utiliser =MOYENNE(plage) sur la colonne des notes."], sEn: ["Use =AVERAGE(range) over the marks column."] }),
      ]),
    ]),
  ]),
  // ─── English ───
  seq("FORM_5", "ANG", 1, [
    partA(12, [
      B("GO.ANG.COMPOSITION", "Exercise 1 – Composition (12 marks)", "Exercise 1 – Composition (12 marks)", [
        mcq({ d: 1, points: 6, fr: "A formal letter should end with:", en: "A formal letter should end with:", c: ["Yours faithfully", "See you", "Bye", "Cheers"], ok: 0,
          sFr: ["Formule formelle : Yours faithfully."], sEn: ["Formal closing: Yours faithfully."] }),
        mcq({ d: 2, points: 6, fr: "Which sentence is correct?", en: "Which sentence is correct?", c: ["He doesn't like fufu.", "He don't likes fufu.", "He not like fufu.", "He no like fufu."], ok: 0,
          sFr: ["Négation correcte : doesn't like."], sEn: ["Correct negative: doesn't like."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ANG.COMPREHENSION", "Competence – Comprehension (8 marks)", "Competence – Comprehension (8 marks)", [
        essay({ d: 2, fr: "Read: « Although the farm was far, Mami sold all her plantains by noon. » Explain in your own words what happened.",
          en: "Read: « Although the farm was far, Mami sold all her plantains by noon. » Explain in your own words what happened.",
          rubric: grid(4, 4), sFr: ["Malgré la distance, Mami a tout vendu avant midi."], sEn: ["Despite the distance, Mami sold everything before noon."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "ANG", 2, [
    partA(12, [
      B("GO.ANG.TENSES", "Exercise 1 – Tenses (12 marks)", "Exercise 1 – Tenses (12 marks)", [
        mcq({ d: 2, points: 6, fr: "« If it rains, we ___ at home. »", en: "« If it rains, we ___ at home. »", c: ["will stay", "stayed", "would stayed", "staying"], ok: 0,
          sFr: ["Conditionnel type 1 : will stay."], sEn: ["First conditional: will stay."] }),
        mcq({ d: 2, points: 6, fr: "Reported: She said, « I am tired. » →", en: "Reported: She said, « I am tired. » →", c: ["She said she was tired.", "She said I am tired.", "She say she is tired.", "She said she is tired."], ok: 0,
          sFr: ["Discours indirect : was tired."], sEn: ["Reported speech: was tired."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ANG.VOCAB", "Competence – Vocabulary (8 marks)", "Competence – Vocabulary (8 marks)", [
        essay({ d: 2, fr: "Use four words linked to farming in two correct sentences about your family's farm.",
          en: "Use four words linked to farming in two correct sentences about your family's farm.",
          rubric: grid(4, 4), sFr: ["Ex. : hoe, seeds, harvest, soil dans des phrases correctes."], sEn: ["E.g. hoe, seeds, harvest, soil in correct sentences."] }),
      ]),
    ]),
  ]),
  // ─── Geography ───
  seq("FORM_5", "GEO", 1, [
    partA(12, [
      B("GO.GEO.CLIMATE", "Exercise 1 – Climate (12 marks)", "Exercise 1 – Climate (12 marks)", [
        mcq({ d: 1, points: 6, fr: "L'instrument qui mesure la pluviométrie est :", en: "The instrument that measures rainfall is:", c: ["le pluviomètre", "le thermomètre", "le baromètre", "l'anémomètre"], ok: 0,
          sFr: ["Le pluviomètre mesure la pluie."], sEn: ["A rain gauge measures rainfall."] }),
        tf({ d: 2, points: 6, fr: "Le Sud du Cameroun a un climat plus humide que l'Extrême-Nord.", en: "Southern Cameroon has a wetter climate than the Far North.", ok: true,
          sFr: ["Vrai : climat équatorial au Sud, sahélien au Nord."], sEn: ["True: equatorial south, Sahelian north."] }),
      ]),
    ]),
    partB(8, [
      B("GO.GEO.CAMEROON", "Competence – Cameroon (8 marks)", "Competence – Cameroon (8 marks)", [
        essay({ d: 2, fr: "Explique deux atouts qui font du Cameroun « l'Afrique en miniature » sur le plan géographique.",
          en: "Explain two features that make Cameroon « Africa in miniature » geographically.",
          rubric: grid(5, 3), sFr: ["Ex. : diversité des reliefs et des climats."], sEn: ["E.g. variety of relief and of climates."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "GEO", 2, [
    partA(12, [
      B("GO.GEO.DEVELOPMENT", "Exercise 1 – Development (12 marks)", "Exercise 1 – Development (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Un indicateur de développement d'un pays est :", en: "One indicator of a country's development is:", c: ["le taux d'alphabétisation", "la couleur du drapeau", "le nombre de langues", "la forme du pays"], ok: 0,
          sFr: ["L'alphabétisation mesure le développement humain."], sEn: ["Literacy measures human development."] }),
        tf({ d: 2, points: 6, fr: "Les infrastructures de transport favorisent le développement économique.", en: "Transport infrastructure supports economic development.", ok: true,
          sFr: ["Vrai : routes et ports facilitent les échanges."], sEn: ["True: roads and ports ease trade."] }),
      ]),
    ]),
    partB(8, [
      B("GO.GEO.MAP_READING", "Competence – Map reading (8 marks)", "Competence – Map reading (8 marks)", [
        essay({ d: 2, fr: "Explique à quoi sert l'échelle d'une carte et comment convertir 3 cm sur la carte en distance réelle à l'échelle 1/100 000.",
          en: "Explain what a map scale is for and how to convert 3 cm on the map to the real distance at scale 1:100,000.",
          rubric: grid(5, 3), sFr: ["3 cm × 100 000 = 300 000 cm = 3 km."], sEn: ["3 cm × 100,000 = 300,000 cm = 3 km."] }),
      ]),
    ]),
  ]),
  // ─── History ───
  seq("FORM_5", "HIST", 1, [
    partA(12, [
      B("GO.HIST.NATIONALISM", "Exercise 1 – Nationalism (12 marks)", "Exercise 1 – Nationalism (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le mouvement nationaliste qui réclamait l'indépendance du Cameroun était :", en: "The nationalist movement that demanded Cameroon's independence was:", c: ["l'UPC", "la SDN", "l'ONU", "la CEMAC"], ok: 0,
          sFr: ["L'UPC militait pour l'indépendance et la réunification."], sEn: ["The UPC campaigned for independence and reunification."] }),
        tf({ d: 2, points: 6, fr: "Le nationalisme africain s'est renforcé après la Seconde Guerre mondiale.", en: "African nationalism grew stronger after the Second World War.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GO.HIST.REUNIFICATION", "Competence – Reunification (8 marks)", "Competence – Reunification (8 marks)", [
        essay({ d: 2, fr: "Explique en quoi la réunification de 1961 a été une étape importante pour le Cameroun.",
          en: "Explain how the 1961 reunification was an important step for Cameroon.",
          rubric: grid(5, 3), sFr: ["Union des parties francophone et anglophone en un même État."], sEn: ["It joined the French- and English-speaking parts into one state."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "HIST", 2, [
    partA(12, [
      B("GO.HIST.UNITARY", "Exercise 1 – The unitary state (12 marks)", "Exercise 1 – The unitary state (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le passage de la fédération à l'État unitaire a eu lieu en :", en: "The change from federation to a unitary state happened in:", c: ["1972", "1884", "1990", "2008"], ok: 0,
          sFr: ["1972 : référendum pour l'État unitaire."], sEn: ["1972: referendum for the unitary state."] }),
        tf({ d: 1, points: 6, fr: "L'État unitaire remplace le système fédéral de 1961.", en: "The unitary state replaced the 1961 federal system.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GO.HIST.MANDATE", "Competence – The Mandate (8 marks)", "Competence – The Mandate (8 marks)", [
        essay({ d: 2, fr: "Explique la différence entre le Cameroun sous mandat britannique et le Cameroun sous mandat français.",
          en: "Explain the difference between British- and French-mandated Cameroon.",
          rubric: grid(5, 3), sFr: ["Administrations, langues et systèmes éducatifs distincts."], sEn: ["Different administrations, languages and school systems."] }),
      ]),
    ]),
  ]),
  // ─── Citizenship ───
  seq("FORM_5", "ECM", 1, [
    partA(12, [
      B("GO.ECM.INSTITUTIONS", "Exercise 1 – Institutions (12 marks)", "Exercise 1 – Institutions (12 marks)", [
        mcq({ d: 1, points: 6, fr: "Le chef de l'État camerounais est :", en: "The head of state of Cameroon is the:", c: ["le Président de la République", "le maire", "le gouverneur", "le préfet"], ok: 0,
          sFr: ["Le Président de la République dirige l'État."], sEn: ["The President of the Republic leads the state."] }),
        mcq({ d: 2, points: 6, fr: "Le pouvoir qui vote les lois est le pouvoir :", en: "The power that passes laws is the:", c: ["législatif", "exécutif", "judiciaire", "militaire"], ok: 0,
          sFr: ["Le pouvoir législatif (Parlement) vote les lois."], sEn: ["The legislative power (Parliament) passes laws."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ECM.RIGHTS", "Competence – Rights (8 marks)", "Competence – Rights (8 marks)", [
        essay({ d: 2, fr: "Cite deux droits et deux devoirs d'un élève citoyen, et explique pourquoi les deux vont ensemble.",
          en: "Name two rights and two duties of a pupil as a citizen, and explain why the two go together.",
          rubric: grid(5, 3), sFr: ["Ex. : droit à l'éducation / devoir de respecter l'école."], sEn: ["E.g. the right to education / the duty to respect the school."] }),
      ]),
    ]),
  ]),
  seq("FORM_5", "ECM", 2, [
    partA(12, [
      B("GO.ECM.SOCIAL_ILLS", "Exercise 1 – Social ills (12 marks)", "Exercise 1 – Social ills (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Un fléau social qui menace la jeunesse est :", en: "A social ill that threatens the youth is:", c: ["la toxicomanie", "la lecture", "le sport", "l'épargne"], ok: 0,
          sFr: ["La toxicomanie est un fléau social."], sEn: ["Drug abuse is a social ill."] }),
        tf({ d: 1, points: 6, fr: "La corruption nuit au développement d'un pays.", en: "Corruption harms a country's development.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GO.ECM.SYMBOLS", "Competence – National symbols (8 marks)", "Competence – National symbols (8 marks)", [
        essay({ d: 2, fr: "Cite deux symboles nationaux du Cameroun et explique ce que chacun représente.",
          en: "Name two national symbols of Cameroon and explain what each stands for.",
          rubric: grid(5, 3), sFr: ["Ex. : le drapeau (unité), l'hymne (patriotisme)."], sEn: ["E.g. the flag (unity), the anthem (patriotism)."] }),
      ]),
    ]),
  ]),
];

// ═══════════════════════════════ LOWER SIXTH (GCE A Level ; MATH 1–3 déjà couvert → 4–6 ici) ═══════════════════════════════
const LOWER6: PaperSeed[] = [
  // ─── Mathematics (compléter séquences 4, 5, 6) ───
  seq("LOWER_6", "MATH", 4, [
    partA(12, [
      B("GA.MATH.LOG_EXP", "Exercise 1 – Logarithms and exponentials (12 marks)", "Exercise 1 – Logarithms and exponentials (12 marks)", [
        num({ d: 2, points: 6, fr: "Calcule log₁₀(1000).", en: "Evaluate log₁₀(1000).", ans: 3,
          sFr: ["1000 = 10³, donc log = 3."], sEn: ["1000 = 10³, so log = 3."] }),
        mcq({ d: 3, points: 6, fr: "La solution de eˣ = 1 est :", en: "The solution of eˣ = 1 is:", c: ["x = 0", "x = 1", "x = e", "x = ln 1 = e"], ok: 0,
          sFr: ["e⁰ = 1, donc x = 0."], sEn: ["e⁰ = 1, so x = 0."] }),
      ]),
    ]),
    partB(8, [
      B("GA.MATH.INTEGRATION", "Competence – Integration (8 marks)", "Competence – Integration (8 marks)", [
        essay({ d: 3, fr: "Explique comment calculer l'intégrale de f(x) = 2x entre 0 et 3, et donne la valeur.",
          en: "Explain how to evaluate the integral of f(x) = 2x from 0 to 3, and give the value.",
          rubric: grid(5, 3), sFr: ["∫2x dx = x² ; [x²]₀³ = 9 − 0 = 9."], sEn: ["∫2x dx = x²; [x²]₀³ = 9 − 0 = 9."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "MATH", 5, [
    partA(12, [
      B("GA.MATH.COMPLEX", "Exercise 1 – Complex numbers (12 marks)", "Exercise 1 – Complex numbers (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le module de z = 3 + 4i est :", en: "The modulus of z = 3 + 4i is:", c: ["5", "7", "25", "1"], ok: 0,
          sFr: ["|z| = √(3² + 4²) = √25 = 5."], sEn: ["|z| = √(3² + 4²) = √25 = 5."] }),
        num({ d: 2, points: 6, fr: "Donne la partie réelle de (2 + 3i) + (4 − i).", en: "Give the real part of (2 + 3i) + (4 − i).", ans: 6,
          sFr: ["Réelle : 2 + 4 = 6."], sEn: ["Real part: 2 + 4 = 6."] }),
      ]),
    ]),
    partB(8, [
      B("GA.MATH.MATRICES", "Competence – Matrices (8 marks)", "Competence – Matrices (8 marks)", [
        essay({ d: 3, fr: "Explique comment calculer le déterminant de la matrice [[2, 1], [3, 4]] et donne sa valeur.",
          en: "Explain how to find the determinant of the matrix [[2, 1], [3, 4]] and give its value.",
          rubric: grid(5, 3), sFr: ["dét = 2×4 − 1×3 = 8 − 3 = 5."], sEn: ["det = 2×4 − 1×3 = 8 − 3 = 5."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "MATH", 6, [
    partA(12, [
      B("GA.MATH.PROBABILITY", "Exercise 1 – Probability (12 marks)", "Exercise 1 – Probability (12 marks)", [
        num({ d: 2, points: 6, fr: "On lance un dé équilibré. Quelle est la probabilité d'obtenir un nombre pair (réponse décimale) ?", en: "A fair die is rolled. What is the probability of an even number (decimal answer)?", ans: 0.5,
          sFr: ["3 cas favorables sur 6 : 0,5."], sEn: ["3 favourable out of 6: 0.5."] }),
        mcq({ d: 2, points: 6, fr: "La somme des probabilités de tous les résultats vaut :", en: "The sum of the probabilities of all outcomes equals:", c: ["1", "0", "100", "6"], ok: 0,
          sFr: ["La somme vaut toujours 1."], sEn: ["The sum is always 1."] }),
      ]),
    ]),
    partB(8, [
      B("GA.MATH.STATS_DATA", "Competence – Statistics (8 marks)", "Competence – Statistics (8 marks)", [
        essay({ d: 2, fr: "Explique comment calculer la moyenne des notes 8, 12, 10, 14, 16 et donne le résultat.",
          en: "Explain how to compute the mean of the marks 8, 12, 10, 14, 16 and give the result.",
          rubric: grid(5, 3), sFr: ["Somme 60 ÷ 5 = 12."], sEn: ["Sum 60 ÷ 5 = 12."] }),
      ]),
    ]),
  ]),
  // ─── Physics ───
  seq("LOWER_6", "PHY", 1, [
    partA(12, [
      B("GA.PHY.DIMENSIONS", "Exercise 1 – Dimensions (12 marks)", "Exercise 1 – Dimensions (12 marks)", [
        mcq({ d: 2, points: 6, fr: "La dimension de la vitesse est :", en: "The dimension of speed is:", c: ["L·T⁻¹", "L·T", "M·L·T⁻²", "L²"], ok: 0,
          sFr: ["Vitesse = longueur/temps : L·T⁻¹."], sEn: ["Speed = length/time: L·T⁻¹."] }),
        tf({ d: 2, points: 6, fr: "L'analyse dimensionnelle permet de vérifier l'homogénéité d'une formule.", en: "Dimensional analysis checks whether a formula is homogeneous.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GA.PHY.CIRCUITS", "Competence – Circuits (8 marks)", "Competence – Circuits (8 marks)", [
        essay({ d: 3, fr: "Deux résistances de 4 Ω et 6 Ω sont en série sous 20 V. Explique comment trouver l'intensité du courant.",
          en: "Two resistors of 4 Ω and 6 Ω are in series across 20 V. Explain how to find the current.",
          rubric: grid(5, 3), sFr: ["R = 10 Ω ; I = U/R = 20/10 = 2 A."], sEn: ["R = 10 Ω; I = V/R = 20/10 = 2 A."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "PHY", 2, [
    partA(12, [
      B("GA.PHY.THERMAL", "Exercise 1 – Thermal physics (12 marks)", "Exercise 1 – Thermal physics (12 marks)", [
        mcq({ d: 2, points: 6, fr: "La quantité de chaleur Q est donnée par :", en: "The heat Q is given by:", c: ["Q = m·c·ΔT", "Q = m·g·h", "Q = U·I", "Q = ½mv²"], ok: 0,
          sFr: ["Q = m·c·ΔT (chaleur sensible)."], sEn: ["Q = m·c·ΔT (sensible heat)."] }),
        tf({ d: 2, points: 6, fr: "La chaleur passe spontanément du corps chaud vers le corps froid.", en: "Heat flows spontaneously from the hot body to the cold body.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GA.PHY.ELECTROSTATICS", "Competence – Electrostatics (8 marks)", "Competence – Electrostatics (8 marks)", [
        essay({ d: 3, fr: "Explique la loi de Coulomb et dis comment la force varie si on double la distance entre deux charges.",
          en: "Explain Coulomb's law and say how the force changes if the distance between two charges is doubled.",
          rubric: grid(5, 3), sFr: ["F ∝ 1/d² ; doubler d divise la force par 4."], sEn: ["F ∝ 1/d²; doubling d divides the force by 4."] }),
      ]),
    ]),
  ]),
  // ─── Chemistry ───
  seq("LOWER_6", "CHI", 1, [
    partA(12, [
      B("GA.CHI.ENERGETICS", "Exercise 1 – Energetics (12 marks)", "Exercise 1 – Energetics (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Une réaction qui libère de la chaleur est :", en: "A reaction that releases heat is:", c: ["exothermique", "endothermique", "neutre", "catalytique"], ok: 0,
          sFr: ["Libère de la chaleur : exothermique."], sEn: ["Releases heat: exothermic."] }),
        tf({ d: 2, points: 6, fr: "Pour une réaction exothermique, ΔH est négatif.", en: "For an exothermic reaction, ΔH is negative.", ok: true,
          sFr: ["Vrai : ΔH < 0."], sEn: ["True: ΔH < 0."] }),
      ]),
    ]),
    partB(8, [
      B("GA.CHI.KINETICS", "Competence – Kinetics (8 marks)", "Competence – Kinetics (8 marks)", [
        essay({ d: 3, fr: "Explique deux facteurs qui augmentent la vitesse d'une réaction chimique.",
          en: "Explain two factors that increase the rate of a chemical reaction.",
          rubric: grid(5, 3), sFr: ["Ex. : température plus élevée, surface de contact plus grande."], sEn: ["E.g. higher temperature, larger surface area."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "CHI", 2, [
    partA(12, [
      B("GA.CHI.ACIDS_BUFFERS", "Exercise 1 – Acids and buffers (12 marks)", "Exercise 1 – Acids and buffers (12 marks)", [
        num({ d: 3, points: 6, fr: "Une solution a [H⁺] = 10⁻³ mol/L. Quel est son pH ?", en: "A solution has [H⁺] = 10⁻³ mol/L. What is its pH?", ans: 3,
          sFr: ["pH = −log[H⁺] = 3."], sEn: ["pH = −log[H⁺] = 3."] }),
        mcq({ d: 2, points: 6, fr: "Une solution de pH 3 est :", en: "A solution of pH 3 is:", c: ["acide", "basique", "neutre", "saturée"], ok: 0,
          sFr: ["pH < 7 : acide."], sEn: ["pH < 7: acidic."] }),
      ]),
    ]),
    partB(8, [
      B("GA.CHI.ORGANIC", "Competence – Organic chemistry (8 marks)", "Competence – Organic chemistry (8 marks)", [
        essay({ d: 3, fr: "Explique ce qu'est un groupe fonctionnel et donne celui des alcools.",
          en: "Explain what a functional group is and give the one for alcohols.",
          rubric: grid(5, 3), sFr: ["Partie réactive d'une molécule ; alcools : −OH."], sEn: ["The reactive part of a molecule; alcohols: −OH."] }),
      ]),
    ]),
  ]),
  // ─── Biology ───
  seq("LOWER_6", "SVT", 1, [
    partA(12, [
      B("GA.SVT.DNA", "Exercise 1 – DNA (12 marks)", "Exercise 1 – DNA (12 marks)", [
        mcq({ d: 2, points: 6, fr: "La base azotée qui s'apparie avec l'adénine dans l'ADN est :", en: "The base that pairs with adenine in DNA is:", c: ["la thymine", "la guanine", "la cytosine", "l'uracile"], ok: 0,
          sFr: ["A s'apparie avec T."], sEn: ["A pairs with T."] }),
        tf({ d: 2, points: 6, fr: "L'ADN a une structure en double hélice.", en: "DNA has a double-helix structure.", ok: true,
          sFr: ["Vrai."], sEn: ["True."] }),
      ]),
    ]),
    partB(8, [
      B("GA.SVT.PHOTOSYNTHESIS", "Competence – Photosynthesis (8 marks)", "Competence – Photosynthesis (8 marks)", [
        essay({ d: 3, fr: "Écris l'équation-bilan de la photosynthèse et indique où elle se déroule dans la cellule.",
          en: "Write the overall equation of photosynthesis and say where it takes place in the cell.",
          rubric: grid(5, 3), sFr: ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, dans les chloroplastes."], sEn: ["6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, in the chloroplasts."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "SVT", 2, [
    partA(12, [
      B("GA.SVT.NERVE", "Exercise 1 – Nervous system (12 marks)", "Exercise 1 – Nervous system (12 marks)", [
        mcq({ d: 2, points: 6, fr: "La cellule de base du système nerveux est :", en: "The basic cell of the nervous system is:", c: ["le neurone", "l'hématie", "l'ostéocyte", "le gamète"], ok: 0,
          sFr: ["Le neurone transmet l'influx nerveux."], sEn: ["The neurone carries the nerve impulse."] }),
        tf({ d: 2, points: 6, fr: "Le message nerveux est de nature électrique.", en: "The nerve message is electrical in nature.", ok: true,
          sFr: ["Vrai : influx électrique le long de l'axone."], sEn: ["True: an electrical impulse along the axon."] }),
      ]),
    ]),
    partB(8, [
      B("GA.SVT.HOMEOSTASIS", "Competence – Homeostasis (8 marks)", "Competence – Homeostasis (8 marks)", [
        essay({ d: 3, fr: "Explique comment le corps régule la glycémie après un repas riche en sucre.",
          en: "Explain how the body regulates blood sugar after a meal rich in sugar.",
          rubric: grid(5, 3), sFr: ["L'insuline fait baisser la glycémie en stockant le glucose."], sEn: ["Insulin lowers blood sugar by storing glucose."] }),
      ]),
    ]),
  ]),
  // ─── Computer science ───
  seq("LOWER_6", "INFO", 1, [
    partA(12, [
      B("GA.INFO.DATA_STRUCT", "Exercise 1 – Data structures (12 marks)", "Exercise 1 – Data structures (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Une structure « dernier entré, premier sorti » (LIFO) est :", en: "A « last in, first out » (LIFO) structure is:", c: ["une pile", "une file", "un tableau", "un arbre"], ok: 0,
          sFr: ["La pile (stack) est LIFO."], sEn: ["A stack is LIFO."] }),
        mcq({ d: 2, points: 6, fr: "Une file d'attente (queue) fonctionne en :", en: "A queue works as:", c: ["FIFO", "LIFO", "aléatoire", "trié"], ok: 0,
          sFr: ["File : premier entré, premier sorti (FIFO)."], sEn: ["Queue: first in, first out (FIFO)."] }),
      ]),
    ]),
    partB(8, [
      B("GA.INFO.PROGRAMMING", "Competence – Programming (8 marks)", "Competence – Programming (8 marks)", [
        essay({ d: 3, fr: "Décris un algorithme avec une boucle qui additionne les entiers de 1 à 10.",
          en: "Describe an algorithm with a loop that adds the integers from 1 to 10.",
          rubric: grid(5, 3), sFr: ["somme=0 ; pour i de 1 à 10 : somme=somme+i ; afficher somme (55)."], sEn: ["sum=0; for i from 1 to 10: sum=sum+i; display sum (55)."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "INFO", 2, [
    partA(12, [
      B("GA.INFO.DATABASES", "Exercise 1 – Databases (12 marks)", "Exercise 1 – Databases (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le langage d'interrogation des bases de données relationnelles est :", en: "The query language for relational databases is:", c: ["SQL", "HTML", "CSS", "HTTP"], ok: 0,
          sFr: ["SQL interroge les bases relationnelles."], sEn: ["SQL queries relational databases."] }),
        mcq({ d: 2, points: 6, fr: "Une clé primaire sert à :", en: "A primary key is used to:", c: ["identifier chaque enregistrement de façon unique", "colorer la table", "trier les colonnes", "supprimer la base"], ok: 0,
          sFr: ["La clé primaire identifie chaque enregistrement."], sEn: ["A primary key uniquely identifies each record."] }),
      ]),
    ]),
    partB(8, [
      B("GA.INFO.ICT_NETWORKS", "Competence – Networks (8 marks)", "Competence – Networks (8 marks)", [
        essay({ d: 3, fr: "Explique la différence entre un réseau local (LAN) et Internet.",
          en: "Explain the difference between a local area network (LAN) and the Internet.",
          rubric: grid(5, 3), sFr: ["LAN : réseau limité (école) ; Internet : réseau mondial de réseaux."], sEn: ["LAN: a limited network (a school); the Internet: a global network of networks."] }),
      ]),
    ]),
  ]),
  // ─── English ───
  seq("LOWER_6", "ANG", 1, [
    partA(12, [
      B("GA.ANG.GRAMMAR", "Exercise 1 – Advanced grammar (12 marks)", "Exercise 1 – Advanced grammar (12 marks)", [
        mcq({ d: 2, points: 6, fr: "« Had I known, I ___ have come. »", en: "« Had I known, I ___ have come. »", c: ["would", "will", "shall", "did"], ok: 0,
          sFr: ["Conditionnel passé : would have come."], sEn: ["Third conditional: would have come."] }),
        mcq({ d: 2, points: 6, fr: "Choose the correct relative pronoun: « The man ___ car was stolen called the police. »", en: "Choose the correct relative pronoun: « The man ___ car was stolen called the police. »", c: ["whose", "who", "which", "whom"], ok: 0,
          sFr: ["Possession : whose."], sEn: ["Possession: whose."] }),
      ]),
    ]),
    partB(8, [
      B("GA.ANG.SUMMARY", "Competence – Summary (8 marks)", "Competence – Summary (8 marks)", [
        essay({ d: 3, fr: "Read: « Many young people in the cities leave the farms, yet agriculture still feeds the nation and offers jobs. » Summarise the main idea in one sentence.",
          en: "Read: « Many young people in the cities leave the farms, yet agriculture still feeds the nation and offers jobs. » Summarise the main idea in one sentence.",
          rubric: grid(4, 4), sFr: ["Malgré l'exode des jeunes, l'agriculture reste nourricière et pourvoyeuse d'emplois."], sEn: ["Despite youth leaving, farming still feeds the nation and provides jobs."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "ANG", 2, [
    partA(12, [
      B("GA.ANG.VOCAB", "Exercise 1 – Vocabulary (12 marks)", "Exercise 1 – Vocabulary (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Choose the word closest in meaning to « abundant »:", en: "Choose the word closest in meaning to « abundant »:", c: ["plentiful", "scarce", "empty", "small"], ok: 0,
          sFr: ["« abundant » ≈ plentiful."], sEn: ["« abundant » ≈ plentiful."] }),
        mcq({ d: 2, points: 6, fr: "The opposite of « temporary » is:", en: "The opposite of « temporary » is:", c: ["permanent", "short", "quick", "modern"], ok: 0,
          sFr: ["Contraire : permanent."], sEn: ["Opposite: permanent."] }),
      ]),
    ]),
    partB(8, [
      B("GA.ANG.COMPOSITION", "Competence – Composition (8 marks)", "Competence – Composition (8 marks)", [
        essay({ d: 3, fr: "Write a short introduction (two to three sentences) for an essay on the importance of education in Cameroon.",
          en: "Write a short introduction (two to three sentences) for an essay on the importance of education in Cameroon.",
          rubric: grid(4, 4), sFr: ["Accroche + idée directrice claires, phrases correctes."], sEn: ["Clear hook + thesis, correct sentences."] }),
      ]),
    ]),
  ]),
  // ─── Philosophy ───
  seq("LOWER_6", "PHILO", 1, [
    partA(12, [
      B("GA.PHILO.PROP_LOGIC", "Exercise 1 – Propositional logic (12 marks)", "Exercise 1 – Propositional logic (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Une proposition qui est toujours vraie est :", en: "A proposition that is always true is:", c: ["une tautologie", "une contradiction", "une contingence", "une question"], ok: 0,
          sFr: ["Toujours vraie : une tautologie."], sEn: ["Always true: a tautology."] }),
        tf({ d: 2, points: 6, fr: "La conjonction « p ET q » est vraie seulement si p et q sont vraies.", en: "The conjunction « p AND q » is true only if both p and q are true.", ok: true,
          sFr: ["Vrai, par définition du ET logique."], sEn: ["True, by the definition of logical AND."] }),
      ]),
    ]),
    partB(8, [
      B("GA.PHILO.SYLLOGISM", "Competence – Syllogism (8 marks)", "Competence – Syllogism (8 marks)", [
        essay({ d: 3, fr: "Construis un syllogisme valide à partir de « Tous les hommes sont mortels » et explique sa structure.",
          en: "Build a valid syllogism from « All men are mortal » and explain its structure.",
          rubric: grid(5, 3), sFr: ["Majeure, mineure (Socrate est un homme), conclusion (Socrate est mortel)."], sEn: ["Major, minor (Socrates is a man), conclusion (Socrates is mortal)."] }),
      ]),
    ]),
  ]),
  seq("LOWER_6", "PHILO", 2, [
    partA(12, [
      B("GA.PHILO.ANCIENT", "Exercise 1 – Ancient philosophy (12 marks)", "Exercise 1 – Ancient philosophy (12 marks)", [
        mcq({ d: 2, points: 6, fr: "Le philosophe grec connu pour sa méthode du questionnement est :", en: "The Greek philosopher known for his method of questioning is:", c: ["Socrate", "Pythagore", "Thalès", "Euclide"], ok: 0,
          sFr: ["Socrate et la maïeutique."], sEn: ["Socrates and the Socratic method."] }),
        tf({ d: 2, points: 6, fr: "Pour Platon, le monde sensible n'est qu'une image du monde des Idées.", en: "For Plato, the sensible world is only an image of the world of Forms.", ok: true,
          sFr: ["Vrai : théorie des Idées."], sEn: ["True: the theory of Forms."] }),
      ]),
    ]),
    partB(8, [
      B("GA.PHILO.AFRICAN", "Competence – African philosophy (8 marks)", "Competence – African philosophy (8 marks)", [
        essay({ d: 3, fr: "Explique l'idée d'« ubuntu » et en quoi elle éclaire la vie en communauté.",
          en: "Explain the idea of « ubuntu » and how it sheds light on community life.",
          rubric: grid(5, 3), sFr: ["« Je suis parce que nous sommes » : l'individu existe par la communauté."], sEn: ["« I am because we are »: the individual exists through the community."] }),
      ]),
    ]),
  ]),
];

export const PAPERS_SEQ_EXTRA: PaperSeed[] = [...FORM3, ...FORM4, ...FORM5, ...LOWER6];
