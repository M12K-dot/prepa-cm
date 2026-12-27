// Sujets type GCE supplémentaires (Cameroon GCE Board), O Level et A Level, pour atteindre ≥ 3 sujets PAPER par
// couple matière × niveau. Mêmes conventions que content-papers-gce.mts / content-papers-gce-2.mts : Paper 1 (QCM,
// 1 point/question) et Paper 2 (questions structurées à grille). Contenus 100 % originaux, rédigés en anglais puis
// traduits, contexte camerounais. Les codes de notion (block.topic) proviennent des fichiers content-gce-*.mts.
// Identifiants : paper-gce_o-<matière>-N / paper-gce_a-<matière>-N, N au-delà des numéros déjà pris.
import { paper, type PaperSeed, type PaperBlock, type PaperPart } from "./paper-kit.mts";
import { mcq, num, tf, essay, type C } from "./kit.mts";
import type { ExerciseSeed } from "./content.mts";
import { mockMinutes } from "./mock-format.mts";

type Q = ExerciseSeed;
type Rubric = [string, string, string, number][];
const w = (en: string, fr: string): C => ({ en, fr });
// QCM de Paper 1 : 1 point, corrigé en une étape.
const m = (d: number, en: string, fr: string, c: C[], ok: number, sEn: string, sFr: string): Q =>
  mcq({ d, en, fr, c, ok, sEn: [sEn], sFr: [sFr], points: 1 });
// Sous-questions de Paper 2.
const mc = (points: number, d: number, en: string, fr: string, c: C[], ok: number, sEn: string[], sFr: string[]): Q =>
  mcq({ d, en, fr, c, ok, sEn, sFr, points });
const n = (points: number, d: number, en: string, fr: string, ans: number | string, sEn: string[], sFr: string[], tol?: number): Q =>
  num({ d, en, fr, ans, tol, sEn, sFr, points });
const t = (points: number, d: number, en: string, fr: string, ok: boolean, sEn: string[], sFr: string[]): Q =>
  tf({ d, en, fr, ok, sEn, sFr, points });
const es = (d: number, en: string, fr: string, rubric: Rubric, sEn: string[], sFr: string[]): Q =>
  essay({ d, en, fr, rubric, sEn, sFr });
// Grilles de notation des réponses rédigées.
const sci = (a: number, b: number, c: number): Rubric => [
  ["facts", "Points scientifiques exacts", "Correct scientific points", a],
  ["terms", "Vocabulaire scientifique juste", "Correct scientific vocabulary", b],
  ["clar", "Clarté et organisation", "Clarity and organisation", c],
];
const eco = (a: number, b: number, c: number): Rubric => [
  ["pert", "Pertinence des points développés", "Relevance of the points developed", a],
  ["concepts", "Maîtrise des concepts", "Command of the concepts", b],
  ["coh", "Cohérence, exemples et présentation", "Coherence, examples and presentation", c],
];
// Grille générique des dissertations et commentaires de lettres (langues, lettres, sciences humaines).
const ess = (a: number, b: number, c: number): Rubric => [
  ["content", "Contenu et arguments pertinents", "Relevant content and arguments", a],
  ["lang", "Langue, vocabulaire et exactitude", "Language, vocabulary and accuracy", b],
  ["org", "Organisation et présentation", "Organisation and presentation", c],
];

const B = (topic: string, titleEn: string, titleFr: string, stemEn: string, stemFr: string, questions: Q[]): PaperBlock =>
  ({ topic, titleEn, titleFr, stemEn, stemFr, questions });
const P = (titleEn: string, titleFr: string, blocks: PaperBlock[]): PaperPart => ({ titleEn, titleFr, blocks });
const p1 = (marks: number, blocks: PaperBlock[]) =>
  P(`Paper 1 – ${marks} multiple-choice questions, answer ALL (${marks} marks)`, `Paper 1 – ${marks} questions à choix multiple, toutes obligatoires (${marks} points)`, blocks);
const p2 = (blocks: PaperBlock[]) =>
  P("Paper 2 – structured questions, answer ALL", "Paper 2 – questions structurées, toutes obligatoires", blocks);
const dur = (exam: string, subject: string, nMcq: number, nStruct: number) => mockMinutes(exam, subject, nMcq, nStruct);

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  GCE ORDINARY LEVEL
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════

// ─── Mathematics 0570 (sujet 3, complément) ─────────────────────────────────────────────────────────────────────
const O_MATH: PaperSeed[] = [
  paper({
    id: "paper-gce_o-math-3", exam: "GCE_O", subject: "MATH", kind: "PAPER", durationMin: dur("GCE_O", "MATH", 16, 0),
    titleEn: "GCE O Level – Mathematics (0570) Paper 1, model paper 3", titleFr: "GCE O Level – Mathématiques (0570) Paper 1, sujet type 3",
    parts: [p1(16, [
      B("GO.MATH.NUMBERS", "Numbers (4 marks)", "Nombres (4 points)", "", "", [
        m(1, "Express 45 as a percentage of 180.", "Exprime 45 en pourcentage de 180.", ["25 %", "40 %", "35 %", "45 %"], 0,
          "45 / 180 = 0.25 = 25 %.", "45 / 180 = 0,25 = 25 %."),
        m(1, "Write 3/8 as a decimal.", "Écris 3/8 en nombre décimal.", ["0.375", "0.38", "0.35", "0.83"], 0,
          "3 ÷ 8 = 0.375.", "3 ÷ 8 = 0,375."),
        m(2, "Evaluate 2.5 × 10⁴ + 7 × 10³.", "Calcule 2,5 × 10⁴ + 7 × 10³.", ["3.2 × 10⁴", "9.5 × 10⁴", "3.2 × 10³", "2.57 × 10⁴"], 0,
          "25 000 + 7 000 = 32 000 = 3.2 × 10⁴.", "25 000 + 7 000 = 32 000 = 3,2 × 10⁴."),
        m(1, "A trader buys a bag of rice for 18 000 FCFA and sells it for 21 600 FCFA. Find the percentage profit.", "Un commerçant achète un sac de riz 18 000 FCFA et le revend 21 600 FCFA. Calcule le pourcentage de bénéfice.", ["20 %", "18 %", "16 %", "25 %"], 0,
          "Profit 3 600 / 18 000 = 0.20 = 20 %.", "Bénéfice 3 600 / 18 000 = 0,20 = 20 %."),
      ]),
      B("GO.MATH.ALGEBRA", "Algebra (4 marks)", "Algèbre (4 points)", "", "", [
        m(1, "Expand (x − 4)(x + 4).", "Développe (x − 4)(x + 4).", ["x² − 16", "x² + 16", "x² − 8x + 16", "x² − 8"], 0,
          "Difference of two squares: x² − 16.", "Différence de deux carrés : x² − 16."),
        m(2, "Make r the subject of C = 2πr.", "Exprime r en fonction de C dans C = 2πr.", ["r = C / (2π)", "r = 2πC", "r = C / π", "r = 2π / C"], 0,
          "Divide both sides by 2π.", "On divise les deux membres par 2π."),
        m(1, "Solve 5 − 2x = 11.", "Résous 5 − 2x = 11.", ["x = −3", "x = 3", "x = 8", "x = −8"], 0,
          "−2x = 6, so x = −3.", "−2x = 6, donc x = −3."),
        m(1, "Simplify 3a + 2b − a + 4b.", "Réduis 3a + 2b − a + 4b.", ["2a + 6b", "4a + 6b", "2a + 2b", "3a + 8b"], 0,
          "(3a − a) + (2b + 4b) = 2a + 6b.", "(3a − a) + (2b + 4b) = 2a + 6b."),
      ]),
      B("GO.MATH.GEOM_TRIG", "Geometry and trigonometry (4 marks)", "Géométrie et trigonométrie (4 points)", "", "", [
        m(1, "The angles of a triangle are in the ratio 2 : 3 : 4. Find the largest angle.", "Les angles d'un triangle sont dans le rapport 2 : 3 : 4. Calcule le plus grand angle.", ["80°", "40°", "60°", "90°"], 0,
          "Total 9 parts = 180°, so one part = 20°; largest = 4 × 20° = 80°.", "9 parts = 180°, donc une part = 20° ; le plus grand = 4 × 20° = 80°."),
        m(1, "Find sin 30°.", "Donne sin 30°.", ["0.5", "0.866", "1", "0.577"], 0,
          "sin 30° = 1/2 = 0.5.", "sin 30° = 1/2 = 0,5."),
        m(2, "A right-angled triangle has legs 5 cm and 12 cm. Find the hypotenuse.", "Un triangle rectangle a des côtés de l'angle droit de 5 cm et 12 cm. Calcule l'hypoténuse.", ["13 cm", "17 cm", "√119 cm", "7 cm"], 0,
          "√(25 + 144) = √169 = 13 cm.", "√(25 + 144) = √169 = 13 cm."),
        m(1, "How many lines of symmetry does a square have?", "Combien d'axes de symétrie possède un carré ?", ["4", "2", "1", "8"], 0,
          "A square has 4 lines of symmetry.", "Un carré a 4 axes de symétrie."),
      ]),
      B("GO.MATH.STATS_PROB", "Statistics and probability (4 marks)", "Statistiques et probabilités (4 points)", "", "", [
        m(1, "Find the mode of 5, 3, 7, 3, 9, 3, 6.", "Donne le mode de 5, 3, 7, 3, 9, 3, 6.", ["3", "5", "6", "7"], 0,
          "3 appears three times, more than any other value.", "3 apparaît trois fois, plus que toute autre valeur."),
        m(1, "Find the range of 12, 7, 20, 15, 9.", "Donne l'étendue de 12, 7, 20, 15, 9.", ["13", "20", "11", "7"], 0,
          "Range = 20 − 7 = 13.", "Étendue = 20 − 7 = 13."),
        m(1, "A fair die is rolled once. Find P(an even number).", "On lance un dé équilibré une fois. Calcule P(nombre pair).", ["1/2", "1/3", "2/3", "1/6"], 0,
          "Even results {2, 4, 6}: 3/6 = 1/2.", "Résultats pairs {2, 4, 6} : 3/6 = 1/2."),
        m(2, "The mean of four numbers is 15. Three of them are 12, 18 and 11. Find the fourth.", "La moyenne de quatre nombres est 15. Trois d'entre eux sont 12, 18 et 11. Trouve le quatrième.", ["19", "17", "15", "21"], 0,
          "Total = 60; 60 − (12 + 18 + 11) = 60 − 41 = 19.", "Total = 60 ; 60 − (12 + 18 + 11) = 60 − 41 = 19."),
      ]),
    ])],
  }),
];

// ─── Physics 0580 (sujet 3, complément) ──────────────────────────────────────────────────────────────────────────
const O_PHY: PaperSeed[] = [
  paper({
    id: "paper-gce_o-phy-3", exam: "GCE_O", subject: "PHY", kind: "PAPER", durationMin: dur("GCE_O", "PHY", 16, 0),
    titleEn: "GCE O Level – Physics (0580) Paper 1, model paper 3", titleFr: "GCE O Level – Physique (0580) Paper 1, sujet type 3",
    parts: [p1(16, [
      B("GO.PHY.MEASURE", "Measurement (4 marks)", "Mesures (4 points)", "", "", [
        m(1, "What is the SI unit of force?", "Quelle est l'unité SI de la force ?", ["newton", "joule", "watt", "pascal"], 0,
          "Force is measured in newtons (N).", "La force se mesure en newtons (N)."),
        m(1, "Which instrument measures the external diameter of a pipe most precisely?", "Quel instrument mesure le plus précisément le diamètre extérieur d'un tuyau ?", ["vernier calipers", "metre rule", "measuring cylinder", "protractor"], 0,
          "Vernier calipers read to 0.1 mm or better.", "Le pied à coulisse lit au 0,1 mm ou mieux."),
        m(2, "A block of mass 600 g has a volume of 200 cm³. Find its density in g/cm³.", "Un bloc de 600 g a un volume de 200 cm³. Calcule sa masse volumique en g/cm³.", ["3", "0.33", "120 000", "800"], 0,
          "Density = mass / volume = 600 / 200 = 3 g/cm³.", "Masse volumique = masse / volume = 600 / 200 = 3 g/cm³."),
        m(1, "How many seconds are there in 1.5 hours?", "Combien de secondes y a-t-il dans 1,5 heure ?", ["5400", "90", "3600", "9000"], 0,
          "1.5 × 3600 = 5400 s.", "1,5 × 3600 = 5400 s."),
      ]),
      B("GO.PHY.MOTION", "Motion (4 marks)", "Mouvement (4 points)", "", "", [
        m(1, "A car travels 150 km in 2 hours. Find its average speed.", "Une voiture parcourt 150 km en 2 heures. Calcule sa vitesse moyenne.", ["75 km/h", "300 km/h", "150 km/h", "50 km/h"], 0,
          "Speed = distance / time = 150 / 2 = 75 km/h.", "Vitesse = distance / temps = 150 / 2 = 75 km/h."),
        m(2, "A body starts from rest and reaches 20 m/s in 5 s. Find its acceleration.", "Un corps part du repos et atteint 20 m/s en 5 s. Calcule son accélération.", ["4 m/s²", "100 m/s²", "0.25 m/s²", "15 m/s²"], 0,
          "a = (v − u) / t = 20 / 5 = 4 m/s².", "a = (v − u) / t = 20 / 5 = 4 m/s²."),
        m(1, "On a distance–time graph, a horizontal line shows that the body is:", "Sur un graphe distance–temps, une droite horizontale montre que le corps est :", ["at rest", "accelerating", "decelerating", "moving at constant speed"], 0,
          "No change of distance over time means the body is stationary.", "La distance ne change pas : le corps est immobile."),
        m(1, "What is the approximate value of g near the Earth's surface?", "Quelle est la valeur approximative de g près de la surface de la Terre ?", ["10 m/s²", "1 m/s²", "100 m/s²", "0.1 m/s²"], 0,
          "g ≈ 9.8 ≈ 10 m/s².", "g ≈ 9,8 ≈ 10 m/s²."),
      ]),
      B("GO.PHY.FORCES_ENERGY", "Forces and energy (4 marks)", "Forces et énergie (4 points)", "", "", [
        m(2, "A force of 50 N moves a crate 4 m in the direction of the force. Find the work done.", "Une force de 50 N déplace une caisse de 4 m dans sa direction. Calcule le travail effectué.", ["200 J", "12.5 J", "54 J", "200 N"], 0,
          "W = F × d = 50 × 4 = 200 J.", "W = F × d = 50 × 4 = 200 J."),
        m(1, "Which of these is a form of stored (potential) energy?", "Laquelle est une forme d'énergie stockée (potentielle) ?", ["water held behind a dam", "a moving car", "sound from a drum", "sunlight"], 0,
          "Water held high has gravitational potential energy.", "L'eau retenue en hauteur a une énergie potentielle de pesanteur."),
        m(1, "Find the weight of a 5 kg bag of cement (g = 10 N/kg).", "Calcule le poids d'un sac de ciment de 5 kg (g = 10 N/kg).", ["50 N", "5 N", "0.5 N", "15 N"], 0,
          "W = mg = 5 × 10 = 50 N.", "W = mg = 5 × 10 = 50 N."),
        m(1, "The turning effect of a force about a pivot is called its:", "L'effet de rotation d'une force autour d'un pivot s'appelle son :", ["moment", "power", "pressure", "impulse"], 0,
          "Moment = force × perpendicular distance.", "Moment = force × distance perpendiculaire."),
      ]),
      B("GO.PHY.ELEC", "Electricity (4 marks)", "Électricité (4 points)", "", "", [
        m(2, "A current of 2 A flows through a 6 Ω resistor. Find the voltage across it.", "Un courant de 2 A traverse une résistance de 6 Ω. Calcule la tension à ses bornes.", ["12 V", "3 V", "8 V", "4 V"], 0,
          "V = IR = 2 × 6 = 12 V.", "V = IR = 2 × 6 = 12 V."),
        m(1, "What is the SI unit of electric charge?", "Quelle est l'unité SI de la charge électrique ?", ["coulomb", "ampere", "volt", "ohm"], 0,
          "Charge is measured in coulombs (C).", "La charge se mesure en coulombs (C)."),
        m(1, "In a series circuit, the current is:", "Dans un circuit série, le courant est :", ["the same at every point", "largest near the battery", "shared between components", "zero in the wires"], 0,
          "Series current is the same throughout.", "En série, le courant est le même partout."),
        m(1, "A lamp is rated 60 W. How much energy does it use in 1 minute?", "Une lampe porte l'indication 60 W. Quelle énergie consomme-t-elle en 1 minute ?", ["3600 J", "60 J", "1 J", "3600 W"], 0,
          "E = P × t = 60 × 60 = 3600 J.", "E = P × t = 60 × 60 = 3600 J."),
      ]),
    ])],
  }),
];

// ─── Chemistry 0515 (sujet 3, complément) ────────────────────────────────────────────────────────────────────────
const O_CHI: PaperSeed[] = [
  paper({
    id: "paper-gce_o-chi-3", exam: "GCE_O", subject: "CHI", kind: "PAPER", durationMin: dur("GCE_O", "CHI", 16, 0),
    titleEn: "GCE O Level – Chemistry (0515) Paper 1, model paper 3", titleFr: "GCE O Level – Chimie (0515) Paper 1, sujet type 3",
    parts: [p1(16, [
      B("GO.CHEM.ATOMS", "Atoms (4 marks)", "Atomes (4 points)", "", "", [
        m(1, "How many protons are in an atom of sodium (Na, atomic number 11)?", "Combien de protons contient un atome de sodium (Na, numéro atomique 11) ?", ["11", "23", "12", "1"], 0,
          "Atomic number = number of protons = 11.", "Le numéro atomique = nombre de protons = 11."),
        m(1, "Isotopes of an element have the same number of:", "Les isotopes d'un élément ont le même nombre de :", ["protons", "neutrons", "nucleons", "electrons and neutrons"], 0,
          "Isotopes differ only in neutron number; protons are equal.", "Les isotopes diffèrent par les neutrons ; même nombre de protons."),
        m(2, "An atom has electron arrangement 2, 8, 6. Which group of the Periodic Table is it in?", "Un atome a la structure électronique 2, 8, 6. À quel groupe du tableau périodique appartient-il ?", ["Group VI", "Group II", "Group VIII", "Group IV"], 0,
          "6 outer electrons means Group VI.", "6 électrons externes : groupe VI."),
        m(1, "The particles in the nucleus are:", "Les particules du noyau sont :", ["protons and neutrons", "protons and electrons", "neutrons only", "electrons only"], 0,
          "The nucleus contains protons and neutrons.", "Le noyau contient protons et neutrons."),
      ]),
      B("GO.CHEM.BONDING", "Bonding (4 marks)", "Liaisons (4 points)", "", "", [
        m(1, "The bond in sodium chloride (NaCl) is:", "La liaison dans le chlorure de sodium (NaCl) est :", ["ionic", "covalent", "metallic", "hydrogen"], 0,
          "A metal with a non-metal transfers electrons: ionic.", "Un métal avec un non-métal transfère des électrons : ionique."),
        m(1, "The formula of magnesium oxide is:", "La formule de l'oxyde de magnésium est :", ["MgO", "Mg₂O", "MgO₂", "Mg₂O₃"], 0,
          "Mg²⁺ with O²⁻ gives MgO.", "Mg²⁺ avec O²⁻ donne MgO."),
        m(2, "Which substance conducts electricity when molten but not when solid?", "Quelle substance conduit le courant à l'état fondu mais pas à l'état solide ?", ["sodium chloride", "copper", "graphite", "candle wax"], 0,
          "Molten ionic solids conduct; the solid does not (ions fixed).", "Un solide ionique fondu conduit ; solide, non (ions fixés)."),
        m(1, "Diamond is hard because its carbon atoms are held by:", "Le diamant est dur car ses atomes de carbone sont liés par :", ["strong covalent bonds", "ionic bonds", "weak forces", "metallic bonds"], 0,
          "A giant covalent structure makes diamond very hard.", "Une structure covalente géante rend le diamant très dur."),
      ]),
      B("GO.CHEM.ACIDS", "Acids, bases and salts (4 marks)", "Acides, bases et sels (4 points)", "", "", [
        m(1, "What colour does blue litmus turn in an acid?", "De quelle couleur devient le tournesol bleu dans un acide ?", ["red", "blue", "green", "colourless"], 0,
          "Acids turn blue litmus red.", "Les acides font rougir le tournesol bleu."),
        m(1, "A solution of pH 2 is:", "Une solution de pH 2 est :", ["strongly acidic", "neutral", "weakly basic", "strongly basic"], 0,
          "pH below 7 is acidic; pH 2 is strongly acidic.", "pH inférieur à 7 : acide ; pH 2 : fortement acide."),
        m(2, "Which gas is given off when hydrochloric acid reacts with zinc?", "Quel gaz se dégage quand l'acide chlorhydrique réagit avec le zinc ?", ["hydrogen", "oxygen", "carbon dioxide", "chlorine"], 0,
          "Acid + reactive metal → salt + hydrogen.", "Acide + métal réactif → sel + hydrogène."),
        m(1, "The reaction of an acid with a base to form salt and water is called:", "La réaction d'un acide avec une base donnant un sel et de l'eau s'appelle :", ["neutralisation", "oxidation", "combustion", "electrolysis"], 0,
          "Acid + base → salt + water is neutralisation.", "Acide + base → sel + eau : neutralisation."),
      ]),
      B("GO.CHEM.MOLE", "The mole (4 marks)", "La mole (4 points)", "", "", [
        m(2, "Find the relative formula mass of water, H₂O. (H = 1, O = 16.)", "Calcule la masse molaire relative de l'eau, H₂O. (H = 1, O = 16.)", ["18", "16", "17", "34"], 0,
          "2 × 1 + 16 = 18.", "2 × 1 + 16 = 18."),
        m(2, "How many moles are in 44 g of carbon dioxide, CO₂? (C = 12, O = 16.)", "Combien de moles y a-t-il dans 44 g de dioxyde de carbone, CO₂ ? (C = 12, O = 16.)", ["1", "2", "0.5", "44"], 0,
          "M(CO₂) = 12 + 32 = 44 g/mol; 44 / 44 = 1 mol.", "M(CO₂) = 12 + 32 = 44 g/mol ; 44 / 44 = 1 mol."),
        m(1, "The number of particles in one mole (Avogadro's number) is about:", "Le nombre de particules dans une mole (nombre d'Avogadro) vaut environ :", ["6 × 10²³", "6 × 10¹²", "3 × 10⁸", "1 × 10⁶"], 0,
          "Avogadro's number ≈ 6.02 × 10²³.", "Nombre d'Avogadro ≈ 6,02 × 10²³."),
        m(1, "What volume does 1 mole of any gas occupy at s.t.p.?", "Quel volume occupe 1 mole de gaz quelconque dans les CNTP ?", ["22.4 dm³", "1 dm³", "24 g", "18 dm³"], 0,
          "The molar gas volume at s.t.p. is 22.4 dm³.", "Le volume molaire aux CNTP est 22,4 dm³."),
      ]),
    ])],
  }),
];

// ─── Biology 0510 (sujet 3, complément) ──────────────────────────────────────────────────────────────────────────
const O_SVT: PaperSeed[] = [
  paper({
    id: "paper-gce_o-svt-3", exam: "GCE_O", subject: "SVT", kind: "PAPER", durationMin: dur("GCE_O", "SVT", 16, 0),
    titleEn: "GCE O Level – Biology (0510) Paper 1, model paper 3", titleFr: "GCE O Level – Biologie (0510) Paper 1, sujet type 3",
    parts: [p1(16, [
      B("GO.BIO.CELLS", "Cells (4 marks)", "Cellules (4 points)", "", "", [
        m(1, "Which structure controls what enters and leaves an animal cell?", "Quelle structure contrôle ce qui entre et sort d'une cellule animale ?", ["cell membrane", "cell wall", "nucleus", "vacuole"], 0,
          "The cell membrane is partially permeable and controls exchange.", "La membrane cellulaire, partiellement perméable, contrôle les échanges."),
        m(1, "Which part is found in a plant cell but not in an animal cell?", "Quelle partie se trouve dans une cellule végétale mais pas dans une cellule animale ?", ["chloroplast", "nucleus", "cytoplasm", "cell membrane"], 0,
          "Chloroplasts (and a cell wall) are features of plant cells.", "Les chloroplastes (et la paroi) sont propres aux cellules végétales."),
        m(2, "The movement of water across a partially permeable membrane is called:", "Le passage de l'eau à travers une membrane partiellement perméable s'appelle :", ["osmosis", "diffusion", "active transport", "transpiration"], 0,
          "Water moving across such a membrane is osmosis.", "L'eau traversant une telle membrane : osmose."),
        m(1, "The site of respiration in a cell is the:", "Le siège de la respiration dans une cellule est :", ["mitochondrion", "ribosome", "nucleus", "vacuole"], 0,
          "Mitochondria release energy by respiration.", "Les mitochondries libèrent l'énergie par la respiration."),
      ]),
      B("GO.BIO.PLANTS", "Plants (4 marks)", "Plantes (4 points)", "", "", [
        m(1, "Which gas do plants take in for photosynthesis?", "Quel gaz les plantes absorbent-elles pour la photosynthèse ?", ["carbon dioxide", "oxygen", "nitrogen", "hydrogen"], 0,
          "Photosynthesis uses carbon dioxide.", "La photosynthèse utilise le dioxyde de carbone."),
        m(1, "Chlorophyll is important because it:", "La chlorophylle est importante car elle :", ["absorbs light energy", "stores starch", "transports water", "fixes nitrogen"], 0,
          "Chlorophyll traps light energy for photosynthesis.", "La chlorophylle capte l'énergie lumineuse pour la photosynthèse."),
        m(2, "Which part of a cassava plant anchors it and absorbs water?", "Quelle partie d'un plant de manioc le fixe et absorbe l'eau ?", ["roots", "leaves", "flowers", "stem"], 0,
          "Roots anchor the plant and absorb water and minerals.", "Les racines fixent la plante et absorbent eau et sels minéraux."),
        m(1, "The loss of water vapour from leaves is called:", "La perte de vapeur d'eau par les feuilles s'appelle :", ["transpiration", "respiration", "germination", "pollination"], 0,
          "Water vapour leaving the leaves is transpiration.", "La vapeur d'eau quittant les feuilles : transpiration."),
      ]),
      B("GO.BIO.DIGESTION", "Nutrition and digestion (4 marks)", "Nutrition et digestion (4 points)", "", "", [
        m(1, "Which food class gives the most energy per gram?", "Quelle classe d'aliments fournit le plus d'énergie par gramme ?", ["fats", "proteins", "carbohydrates", "vitamins"], 0,
          "Fats provide about twice the energy of carbohydrates.", "Les lipides fournissent environ deux fois l'énergie des glucides."),
        m(1, "The enzyme amylase digests:", "L'enzyme amylase digère :", ["starch", "protein", "fat", "vitamins"], 0,
          "Amylase breaks starch into sugars.", "L'amylase décompose l'amidon en sucres."),
        m(2, "Where is most digested food absorbed?", "Où la plupart des nutriments digérés sont-ils absorbés ?", ["small intestine", "stomach", "large intestine", "mouth"], 0,
          "The villi of the small intestine absorb digested food.", "Les villosités de l'intestin grêle absorbent les nutriments."),
        m(1, "Which disease results from a lack of protein in the diet?", "Quelle maladie résulte d'un manque de protéines dans l'alimentation ?", ["kwashiorkor", "scurvy", "rickets", "anaemia"], 0,
          "Protein deficiency causes kwashiorkor.", "Le manque de protéines provoque le kwashiorkor."),
      ]),
      B("GO.BIO.ECOLOGY", "Ecology (4 marks)", "Écologie (4 points)", "", "", [
        m(1, "In a food chain, green plants are the:", "Dans une chaîne alimentaire, les plantes vertes sont les :", ["producers", "primary consumers", "decomposers", "predators"], 0,
          "Plants make their own food, so they are producers.", "Les plantes fabriquent leur nourriture : ce sont les producteurs."),
        m(2, "Which organisms break down dead matter and recycle nutrients?", "Quels organismes décomposent la matière morte et recyclent les nutriments ?", ["bacteria and fungi", "grasshoppers", "lions", "frogs"], 0,
          "Bacteria and fungi are decomposers.", "Bactéries et champignons sont des décomposeurs."),
        m(1, "Cutting down forests without replanting is called:", "Abattre les forêts sans replanter s'appelle :", ["deforestation", "afforestation", "pollination", "irrigation"], 0,
          "Removing forest cover is deforestation.", "Supprimer le couvert forestier : déforestation."),
        m(1, "The gas released by plants during photosynthesis is:", "Le gaz libéré par les plantes pendant la photosynthèse est :", ["oxygen", "carbon dioxide", "methane", "nitrogen"], 0,
          "Photosynthesis releases oxygen.", "La photosynthèse libère de l'oxygène."),
      ]),
    ])],
  }),
];

// ─── English Language 0530 (sujets 3 et 4, compléments) ─────────────────────────────────────────────────────────
const O_ANG: PaperSeed[] = [
  paper({
    id: "paper-gce_o-ang-3", exam: "GCE_O", subject: "ANG", kind: "PAPER", durationMin: dur("GCE_O", "ANG", 16, 0),
    titleEn: "GCE O Level – English Language (0530) Paper 1, model paper 3", titleFr: "GCE O Level – Anglais (0530) Paper 1, sujet type 3",
    parts: [p1(16, [
      B("GO.ANG.CONCORD", "Concord (4 marks)", "Accord sujet-verbe (4 points)", "Choose the correct word to complete each sentence.", "Choisis le mot correct pour compléter chaque phrase.", [
        m(1, "Each of the students ___ a textbook.", "Each of the students ___ a textbook.", ["has", "have", "are", "having"], 0,
          "'Each' is singular, so it takes 'has'.", "« Each » est singulier, donc « has »."),
        m(1, "The team ___ winning every match this season.", "The team ___ winning every match this season.", ["is", "are", "be", "been"], 0,
          "'Team' as one unit takes the singular 'is'.", "« Team » pris comme un tout prend le singulier « is »."),
        m(2, "Neither the teacher nor the pupils ___ ready.", "Neither the teacher nor the pupils ___ ready.", ["were", "was", "is", "has"], 0,
          "With 'neither…nor', the verb agrees with the nearer subject 'pupils' (plural).", "Avec « neither…nor », le verbe s'accorde avec le sujet le plus proche, « pupils » (pluriel)."),
        m(1, "Mathematics ___ my favourite subject.", "Mathematics ___ my favourite subject.", ["is", "are", "were", "be"], 0,
          "'Mathematics' is treated as singular.", "« Mathematics » est traité comme singulier."),
      ]),
      B("GO.ANG.TENSES", "Tenses (4 marks)", "Temps verbaux (4 points)", "", "", [
        m(1, "By the time we arrived, the match ___.", "By the time we arrived, the match ___.", ["had started", "has started", "starts", "is starting"], 0,
          "Past perfect shows an action completed before another past action.", "Le past perfect marque une action achevée avant une autre action passée."),
        m(1, "She ___ in Buea since 2019.", "She ___ in Buea since 2019.", ["has lived", "lived", "lives", "is living"], 0,
          "'since' with a point in time takes the present perfect.", "« since » + date prend le present perfect."),
        m(2, "If it rains tomorrow, we ___ the trip.", "If it rains tomorrow, we ___ the trip.", ["will postpone", "would postpone", "postponed", "postpone"], 0,
          "First conditional: present in the if-clause, 'will' in the main clause.", "Conditionnel type 1 : présent après « if », « will » dans la principale."),
        m(1, "Look! The baby ___ now.", "Look! The baby ___ now.", ["is sleeping", "sleeps", "slept", "has slept"], 0,
          "'now' with an action in progress takes the present continuous.", "« now » + action en cours : present continuous."),
      ]),
      B("GO.ANG.PREPOSITIONS", "Prepositions (4 marks)", "Prépositions (4 points)", "", "", [
        m(1, "The meeting is ___ Monday.", "The meeting is ___ Monday.", ["on", "in", "at", "to"], 0,
          "Days take 'on'.", "Les jours prennent « on »."),
        m(1, "He is good ___ mathematics.", "He is good ___ mathematics.", ["at", "in", "on", "for"], 0,
          "'good at' is the fixed expression.", "« good at » est l'expression figée."),
        m(2, "She has been waiting ___ the bus ___ an hour.", "She has been waiting ___ the bus ___ an hour.", ["for … for", "at … since", "on … for", "to … in"], 0,
          "'wait for' something; 'for' a duration.", "« wait for » quelque chose ; « for » + durée."),
        m(1, "Put the books ___ the shelf.", "Put the books ___ the shelf.", ["on", "in", "at", "of"], 0,
          "A surface takes 'on'.", "Une surface prend « on »."),
      ]),
      B("GO.ANG.VOCAB", "Vocabulary (4 marks)", "Vocabulaire (4 points)", "", "", [
        m(1, "Choose the word closest in meaning to 'enormous'.", "Choisis le mot le plus proche de « enormous ».", ["huge", "tiny", "quiet", "fast"], 0,
          "'enormous' means very large = 'huge'.", "« enormous » = très grand = « huge »."),
        m(1, "Choose the opposite of 'generous'.", "Choisis le contraire de « generous ».", ["stingy", "kind", "wealthy", "polite"], 0,
          "The opposite of generous is stingy.", "Le contraire de « generous » est « stingy »."),
        m(2, "A person who studies the weather is a ___.", "A person who studies the weather is a ___.", ["meteorologist", "geologist", "biologist", "botanist"], 0,
          "A meteorologist studies the weather.", "Un météorologue étudie le temps."),
        m(1, "Choose the correctly spelt word.", "Choisis le mot correctement orthographié.", ["necessary", "neccessary", "necesary", "nessecary"], 0,
          "The correct spelling is 'necessary'.", "L'orthographe correcte est « necessary »."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-ang-4", exam: "GCE_O", subject: "ANG", kind: "PAPER", durationMin: dur("GCE_O", "ANG", 0, 4),
    titleEn: "GCE O Level – English Language (0530) Paper 2, model paper 4", titleFr: "GCE O Level – Anglais (0530) Paper 2, sujet type 4",
    parts: [p2([
      B("GO.ANG.DIRECTED", "Directed writing – informal letter (20 marks)", "Écriture dirigée – lettre informelle (20 points)",
        "Your cousin in Douala is about to sit the GCE O Level.", "Ton cousin de Douala va bientôt passer le GCE O Level.", [
        es(2, "Write a letter (about 200 words) to your cousin giving three pieces of advice on how to prepare for the examinations, and wishing them success.", "Rédige en anglais une lettre (environ 200 mots) à ton cousin, donnant trois conseils pour préparer les examens et lui souhaitant de réussir.", ess(10, 7, 3),
          ["Use an informal letter layout: address, date, greeting, body, close.", "Give three clear, developed pieces of advice.", "Keep tone warm and personal; check grammar and spelling."],
          ["Respecte la mise en forme d'une lettre informelle : adresse, date, salutation, corps, formule finale.", "Donne trois conseils clairs et développés.", "Garde un ton chaleureux ; vérifie grammaire et orthographe."]),
      ]),
      B("GO.ANG.COMPOSITION", "Composition – argumentative essay (20 marks)", "Composition – essai argumentatif (20 points)", "", "", [
        es(3, "'Mobile phones do more harm than good to secondary school students.' Write an essay (about 300 words) arguing for or against this statement.", "« Les téléphones portables font plus de mal que de bien aux élèves du secondaire. » Rédige en anglais un essai (environ 300 mots) pour ou contre cette affirmation.", ess(10, 7, 3),
          ["State your position in the introduction.", "Give at least three developed arguments with examples.", "End with a clear conclusion; vary sentence structure."],
          ["Annonce ta position dans l'introduction.", "Donne au moins trois arguments développés avec exemples.", "Termine par une conclusion nette ; varie les structures de phrases."]),
      ]),
    ])],
  }),
];

// ─── Economics 0525 (sujets 3 et 4, compléments) ─────────────────────────────────────────────────────────────────
const O_ECO: PaperSeed[] = [
  paper({
    id: "paper-gce_o-eco-3", exam: "GCE_O", subject: "ECO", kind: "PAPER", durationMin: dur("GCE_O", "ECO", 16, 0),
    titleEn: "GCE O Level – Economics (0525) Paper 1, model paper 3", titleFr: "GCE O Level – Économie (0525) Paper 1, sujet type 3",
    parts: [p1(16, [
      B("GO.ECO.BASICS", "Basic economic ideas (4 marks)", "Notions de base (4 points)", "", "", [
        m(1, "The basic economic problem arises because wants are unlimited but resources are:", "Le problème économique fondamental vient de ce que les besoins sont illimités alors que les ressources sont :", ["scarce", "free", "unlimited", "renewable"], 0,
          "Scarcity of resources forces choices.", "La rareté des ressources impose des choix."),
        m(2, "The next best alternative given up when a choice is made is the:", "La meilleure solution à laquelle on renonce en faisant un choix est le :", ["opportunity cost", "fixed cost", "marginal cost", "total cost"], 0,
          "Opportunity cost = the best forgone alternative.", "Coût d'opportunité = la meilleure solution sacrifiée."),
        m(1, "Which is a factor of production?", "Lequel est un facteur de production ?", ["labour", "money", "profit", "demand"], 0,
          "Labour is a factor of production (with land, capital, enterprise).", "Le travail est un facteur de production (avec terre, capital, entreprise)."),
        m(1, "In Cameroon, cocoa grown for sale abroad is an example of a:", "Au Cameroun, le cacao cultivé pour la vente à l'étranger est un exemple de :", ["cash crop", "subsistence crop", "free good", "capital good"], 0,
          "A crop grown to be sold is a cash crop.", "Une culture destinée à la vente est une culture de rente."),
      ]),
      B("GO.ECO.DEMAND_SUPPLY", "Demand and supply (4 marks)", "Offre et demande (4 points)", "", "", [
        m(1, "The law of demand states that, other things equal, when price rises, quantity demanded:", "La loi de la demande énonce que, toutes choses égales, quand le prix augmente, la quantité demandée :", ["falls", "rises", "stays the same", "doubles"], 0,
          "Higher price → lower quantity demanded.", "Prix plus élevé → quantité demandée plus faible."),
        m(2, "A good whose demand rises when the price of another good rises is a:", "Un bien dont la demande augmente quand le prix d'un autre bien augmente est un :", ["substitute", "complement", "inferior good", "free good"], 0,
          "Substitutes replace each other; demand shifts to the cheaper one.", "Les substituts se remplacent ; la demande va vers le moins cher."),
        m(1, "A rightward shift of the supply curve is caused by:", "Un déplacement de la courbe d'offre vers la droite est causé par :", ["lower production costs", "higher taxes", "a bad harvest", "fewer producers"], 0,
          "Lower costs make firms willing to supply more at each price.", "Des coûts plus faibles incitent à offrir plus à chaque prix."),
        m(1, "Market equilibrium occurs where:", "L'équilibre de marché se produit là où :", ["demand equals supply", "demand exceeds supply", "price is highest", "supply is zero"], 0,
          "Equilibrium is where quantity demanded = quantity supplied.", "L'équilibre : quantité demandée = quantité offerte."),
      ]),
      B("GO.ECO.MONEY_BANK", "Money and banking (4 marks)", "Monnaie et banque (4 points)", "", "", [
        m(1, "Which is NOT a function of money?", "Lequel n'est PAS une fonction de la monnaie ?", ["producing goods", "medium of exchange", "store of value", "unit of account"], 0,
          "Money does not produce goods; the others are its functions.", "La monnaie ne produit pas de biens ; les autres sont ses fonctions."),
        m(2, "A general and continuous rise in the price level is called:", "Une hausse générale et continue du niveau des prix s'appelle :", ["inflation", "deflation", "devaluation", "recession"], 0,
          "A sustained rise in prices is inflation.", "Une hausse durable des prix : inflation."),
        m(1, "The central bank of the CEMAC zone, including Cameroon, is the:", "La banque centrale de la zone CEMAC, dont le Cameroun, est la :", ["BEAC", "World Bank", "IMF", "BAD"], 0,
          "The BEAC issues the CFA franc for central Africa.", "La BEAC émet le franc CFA en Afrique centrale."),
        m(1, "Saving part of one's income means:", "Épargner une partie de son revenu signifie :", ["not spending it now", "borrowing more", "paying tax", "spending it all"], 0,
          "Saving is income not consumed now.", "L'épargne est le revenu non consommé maintenant."),
      ]),
      B("GO.ECO.PUBLIC_FIN", "Public finance (4 marks)", "Finances publiques (4 points)", "", "", [
        m(1, "A tax charged on income is a:", "Un impôt prélevé sur le revenu est un :", ["direct tax", "indirect tax", "subsidy", "tariff"], 0,
          "Income tax is paid directly by the earner: a direct tax.", "L'impôt sur le revenu est payé directement : impôt direct."),
        m(2, "VAT (value added tax) on goods is an example of a(n):", "La TVA sur les biens est un exemple de :", ["indirect tax", "direct tax", "subsidy", "grant"], 0,
          "VAT is charged on spending: an indirect tax.", "La TVA porte sur la dépense : impôt indirect."),
        m(1, "Government spending on roads and hospitals is called:", "Les dépenses de l'État pour les routes et hôpitaux s'appellent :", ["public expenditure", "private saving", "exports", "profit"], 0,
          "Spending by the state is public expenditure.", "Les dépenses de l'État : dépenses publiques."),
        m(1, "A government budget deficit means expenditure is:", "Un déficit budgétaire de l'État signifie que les dépenses sont :", ["greater than revenue", "equal to revenue", "less than revenue", "zero"], 0,
          "Deficit: spending exceeds revenue.", "Déficit : les dépenses dépassent les recettes."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-eco-4", exam: "GCE_O", subject: "ECO", kind: "PAPER", durationMin: dur("GCE_O", "ECO", 0, 3),
    titleEn: "GCE O Level – Economics (0525) Paper 2, model paper 4", titleFr: "GCE O Level – Économie (0525) Paper 2, sujet type 4",
    parts: [p2([
      B("GO.ECO.DEMAND_SUPPLY", "Question 1 – Markets (20 marks)", "Question 1 – Marchés (20 points)",
        "In a market in Bafoussam, the price of tomatoes falls sharply during the rainy season.", "Sur un marché de Bafoussam, le prix des tomates chute fortement pendant la saison des pluies.", [
        mc(2, 1, "(a) State whether this fall is mainly caused by a change in demand or in supply.", "(a) Indique si cette baisse vient surtout d'une variation de la demande ou de l'offre.", [w("Supply", "L'offre"), w("Demand", "La demande"), w("Taxes", "Les impôts"), w("Imports", "Les importations")], 0,
          ["The rainy season raises harvests, so supply increases."], ["La saison des pluies augmente les récoltes : l'offre croît."]),
        es(2, "(b) Explain, with a demand-and-supply argument, why a large harvest lowers the price of tomatoes.", "(b) Explique, à l'aide de l'offre et de la demande, pourquoi une récolte abondante fait baisser le prix des tomates.", eco(5, 4, 2),
          ["A larger harvest shifts supply to the right.", "At the old price there is a surplus, so price falls until demand equals supply."],
          ["Une récolte plus abondante déplace l'offre vers la droite.", "À l'ancien prix il y a un surplus, donc le prix baisse jusqu'à l'équilibre."]),
        es(3, "(c) Suggest and explain two things the government could do to help tomato farmers when prices fall too low.", "(c) Propose et explique deux mesures que l'État pourrait prendre pour aider les producteurs de tomates quand les prix sont trop bas.", eco(4, 2, 2),
          ["For example a guaranteed minimum price, storage or processing support.", "Explain how each measure protects farmers' income."],
          ["Par exemple un prix minimum garanti, le stockage ou la transformation.", "Explique comment chaque mesure protège le revenu des producteurs."]),
      ]),
    ])],
  }),
];

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//  GCE ADVANCED LEVEL
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════

// ─── Mathematics (sujet 3, complément) ───────────────────────────────────────────────────────────────────────────
const A_MATH: PaperSeed[] = [
  paper({
    id: "paper-gce_a-math-3", exam: "GCE_A", subject: "MATH", kind: "PAPER", durationMin: dur("GCE_A", "MATH", 12, 0),
    titleEn: "GCE A Level – Mathematics (0770) Paper 1, model paper 3", titleFr: "GCE A Level – Mathématiques (0770) Paper 1, sujet type 3",
    parts: [p1(12, [
      B("GA.MATH.COMPLEX", "Complex numbers (3 marks)", "Nombres complexes (3 points)", "", "", [
        m(2, "If z = 3 + 4i, find |z|.", "Si z = 3 + 4i, calcule |z|.", ["5", "7", "25", "1"], 0,
          "|z| = √(3² + 4²) = √25 = 5.", "|z| = √(3² + 4²) = √25 = 5."),
        m(2, "Find the real part of (2 + i)(1 − i).", "Donne la partie réelle de (2 + i)(1 − i).", ["3", "1", "−1", "2"], 0,
          "(2 + i)(1 − i) = 2 − 2i + i − i² = 3 − i; real part 3.", "(2 + i)(1 − i) = 2 − 2i + i − i² = 3 − i ; partie réelle 3."),
        m(2, "The conjugate of 5 − 2i is:", "Le conjugué de 5 − 2i est :", ["5 + 2i", "−5 + 2i", "−5 − 2i", "2 − 5i"], 0,
          "The conjugate changes the sign of the imaginary part.", "Le conjugué change le signe de la partie imaginaire."),
      ]),
      B("GA.MATH.INTEGRATION", "Integration (3 marks)", "Intégration (3 points)", "", "", [
        m(2, "Find ∫ (6x² + 2) dx.", "Calcule ∫ (6x² + 2) dx.", ["2x³ + 2x + C", "12x + C", "6x³ + 2x + C", "2x³ + C"], 0,
          "∫6x² dx = 2x³ and ∫2 dx = 2x.", "∫6x² dx = 2x³ et ∫2 dx = 2x."),
        m(2, "Evaluate ∫₀² 4x dx.", "Calcule ∫₀² 4x dx.", ["8", "4", "16", "2"], 0,
          "[2x²]₀² = 2 × 4 = 8.", "[2x²]₀² = 2 × 4 = 8."),
        m(2, "Find ∫ cos x dx.", "Calcule ∫ cos x dx.", ["sin x + C", "−sin x + C", "−cos x + C", "tan x + C"], 0,
          "The integral of cos x is sin x.", "L'intégrale de cos x est sin x."),
      ]),
      B("GA.MATH.LOG_EXP", "Logarithms and exponentials (3 marks)", "Logarithmes et exponentielles (3 points)", "", "", [
        m(1, "Evaluate log₃ 81.", "Calcule log₃ 81.", ["4", "3", "27", "9"], 0,
          "3⁴ = 81, so log₃ 81 = 4.", "3⁴ = 81, donc log₃ 81 = 4."),
        m(2, "Solve e^x = 1.", "Résous e^x = 1.", ["x = 0", "x = 1", "x = e", "x = −1"], 0,
          "e⁰ = 1, so x = 0.", "e⁰ = 1, donc x = 0."),
        m(2, "Simplify ln(e³).", "Simplifie ln(e³).", ["3", "e³", "1", "0"], 0,
          "ln(e³) = 3.", "ln(e³) = 3."),
      ]),
      B("GA.MATH.PROBABILITY", "Probability (3 marks)", "Probabilités (3 points)", "", "", [
        m(2, "Two fair coins are tossed. Find P(two heads).", "On lance deux pièces équilibrées. Calcule P(deux faces pile).", ["1/4", "1/2", "1/3", "3/4"], 0,
          "P = 1/2 × 1/2 = 1/4.", "P = 1/2 × 1/2 = 1/4."),
        m(2, "Events A and B are independent with P(A) = 0.3 and P(B) = 0.5. Find P(A ∩ B).", "A et B sont indépendants avec P(A) = 0,3 et P(B) = 0,5. Calcule P(A ∩ B).", ["0.15", "0.8", "0.2", "0.35"], 0,
          "P(A ∩ B) = P(A)P(B) = 0.15.", "P(A ∩ B) = P(A)P(B) = 0,15."),
        m(2, "A bag has 3 red and 7 blue beads. Find P(red) on one draw.", "Un sac a 3 perles rouges et 7 bleues. Calcule P(rouge) en un tirage.", ["0.3", "0.7", "0.21", "3"], 0,
          "P(red) = 3/10 = 0.3.", "P(rouge) = 3/10 = 0,3."),
      ]),
    ])],
  }),
];

// ─── Physics (sujet 3, complément) ───────────────────────────────────────────────────────────────────────────────
const A_PHY: PaperSeed[] = [
  paper({
    id: "paper-gce_a-phy-3", exam: "GCE_A", subject: "PHY", kind: "PAPER", durationMin: dur("GCE_A", "PHY", 12, 0),
    titleEn: "GCE A Level – Physics (0780) Paper 1, model paper 3", titleFr: "GCE A Level – Physique (0780) Paper 1, sujet type 3",
    parts: [p1(12, [
      B("GA.PHY.DIMENSIONS", "Units and dimensions (3 marks)", "Unités et dimensions (3 points)", "", "", [
        m(2, "The dimensions of force are:", "Les dimensions de la force sont :", ["M L T⁻²", "M L T⁻¹", "M L² T⁻²", "L T⁻²"], 0,
          "F = ma = M × L T⁻² = M L T⁻².", "F = ma = M × L T⁻² = M L T⁻²."),
        m(1, "Which is a base SI unit?", "Laquelle est une unité SI de base ?", ["kilogram", "newton", "joule", "watt"], 0,
          "The kilogram is a base unit; the others are derived.", "Le kilogramme est une unité de base ; les autres sont dérivées."),
        m(2, "The pressure 2 kPa equals:", "La pression 2 kPa vaut :", ["2000 Pa", "0.002 Pa", "200 Pa", "2 000 000 Pa"], 0,
          "1 kPa = 1000 Pa, so 2 kPa = 2000 Pa.", "1 kPa = 1000 Pa, donc 2 kPa = 2000 Pa."),
      ]),
      B("GA.PHY.GASES", "Gases (3 marks)", "Gaz (3 points)", "", "", [
        m(2, "At constant temperature, a gas of volume 4 L at 100 kPa is compressed to 2 L. Find the new pressure.", "À température constante, un gaz de 4 L à 100 kPa est comprimé à 2 L. Calcule la nouvelle pression.", ["200 kPa", "50 kPa", "400 kPa", "100 kPa"], 0,
          "Boyle's law: P₁V₁ = P₂V₂, so P₂ = 100 × 4 / 2 = 200 kPa.", "Loi de Boyle : P₁V₁ = P₂V₂, donc P₂ = 100 × 4 / 2 = 200 kPa."),
        m(1, "The absolute zero of temperature is approximately:", "Le zéro absolu de température vaut environ :", ["−273 °C", "0 °C", "100 °C", "273 °C"], 0,
          "0 K ≈ −273 °C.", "0 K ≈ −273 °C."),
        m(2, "Convert 27 °C to kelvin.", "Convertis 27 °C en kelvin.", ["300 K", "27 K", "246 K", "273 K"], 0,
          "T = 27 + 273 = 300 K.", "T = 27 + 273 = 300 K."),
      ]),
      B("GA.PHY.CIRCUITS", "Circuits (3 marks)", "Circuits (3 points)", "", "", [
        m(2, "Two 6 Ω resistors are connected in parallel. Find the combined resistance.", "Deux résistances de 6 Ω sont montées en parallèle. Calcule la résistance équivalente.", ["3 Ω", "12 Ω", "6 Ω", "1.5 Ω"], 0,
          "1/R = 1/6 + 1/6 = 2/6, so R = 3 Ω.", "1/R = 1/6 + 1/6 = 2/6, donc R = 3 Ω."),
        m(2, "A resistor dissipates power when I = 2 A and R = 5 Ω. Find the power.", "Une résistance dissipe de la puissance pour I = 2 A et R = 5 Ω. Calcule la puissance.", ["20 W", "10 W", "40 W", "2.5 W"], 0,
          "P = I²R = 4 × 5 = 20 W.", "P = I²R = 4 × 5 = 20 W."),
        m(1, "The e.m.f. of a cell is measured in:", "La f.é.m. d'une pile se mesure en :", ["volts", "amperes", "ohms", "watts"], 0,
          "E.m.f. is a voltage, measured in volts.", "La f.é.m. est une tension, en volts."),
      ]),
      B("GA.PHY.PHOTOELECTRIC", "Photoelectric effect (3 marks)", "Effet photoélectrique (3 points)", "", "", [
        m(2, "The energy of a photon is given by:", "L'énergie d'un photon est donnée par :", ["E = hf", "E = mc", "E = ½mv²", "E = IR"], 0,
          "Photon energy E = hf, with h Planck's constant.", "Énergie du photon E = hf, h constante de Planck."),
        m(2, "Photoelectrons are emitted only when the light frequency is above the:", "Des photoélectrons ne sont émis que si la fréquence de la lumière dépasse la :", ["threshold frequency", "resonant frequency", "beat frequency", "radio frequency"], 0,
          "Below the threshold frequency no electrons are emitted.", "En dessous de la fréquence seuil, aucun électron n'est émis."),
        m(1, "Increasing light intensity above the threshold increases the:", "Augmenter l'intensité lumineuse au-dessus du seuil augmente le :", ["number of photoelectrons", "charge of each electron", "threshold frequency", "work function"], 0,
          "More intensity = more photons = more photoelectrons.", "Plus d'intensité = plus de photons = plus de photoélectrons."),
      ]),
    ])],
  }),
];

// ─── Chemistry (sujet 3, complément) ─────────────────────────────────────────────────────────────────────────────
const A_CHI: PaperSeed[] = [
  paper({
    id: "paper-gce_a-chi-3", exam: "GCE_A", subject: "CHI", kind: "PAPER", durationMin: dur("GCE_A", "CHI", 12, 0),
    titleEn: "GCE A Level – Chemistry (0720) Paper 1, model paper 3", titleFr: "GCE A Level – Chimie (0720) Paper 1, sujet type 3",
    parts: [p1(12, [
      B("GA.CHI.ENERGETICS", "Energetics (3 marks)", "Énergétique (3 points)", "", "", [
        m(2, "An exothermic reaction has an enthalpy change ΔH that is:", "Une réaction exothermique a une variation d'enthalpie ΔH :", ["negative", "positive", "zero", "always 1"], 0,
          "Exothermic reactions release heat, so ΔH < 0.", "Les réactions exothermiques libèrent de la chaleur : ΔH < 0."),
        m(1, "Which process is endothermic?", "Quel processus est endothermique ?", ["melting ice", "burning wood", "neutralising acid", "condensing steam"], 0,
          "Melting absorbs heat: endothermic.", "La fusion de la glace absorbe de la chaleur : endothermique."),
        m(2, "Heat released = mcΔT. Find the heat for m = 100 g, c = 4.2 J/g°C, ΔT = 10 °C.", "Chaleur libérée = mcΔT. Calcule-la pour m = 100 g, c = 4,2 J/g°C, ΔT = 10 °C.", ["4200 J", "420 J", "42 J", "4.2 J"], 0,
          "Q = 100 × 4.2 × 10 = 4200 J.", "Q = 100 × 4,2 × 10 = 4200 J."),
      ]),
      B("GA.CHI.KINETICS", "Reaction kinetics (3 marks)", "Cinétique (3 points)", "", "", [
        m(1, "Increasing temperature generally makes a reaction:", "Augmenter la température rend généralement une réaction :", ["faster", "slower", "stop", "unchanged"], 0,
          "Higher temperature increases the rate.", "Une température plus élevée augmente la vitesse."),
        m(2, "A catalyst speeds up a reaction by:", "Un catalyseur accélère une réaction en :", ["lowering the activation energy", "raising the temperature", "increasing the amount of product", "changing ΔH"], 0,
          "A catalyst provides a lower-energy pathway.", "Un catalyseur offre un chemin de plus faible énergie."),
        m(2, "The rate of reaction between marble and acid increases if the marble is:", "La vitesse de réaction entre le marbre et l'acide augmente si le marbre est :", ["powdered", "in one large lump", "cooled", "dried"], 0,
          "Powder has more surface area, so the rate rises.", "La poudre a plus de surface : la vitesse augmente."),
      ]),
      B("GA.CHI.ACIDS_BUFFERS", "Acids and buffers (3 marks)", "Acides et tampons (3 points)", "", "", [
        m(2, "Find the pH of a solution with [H⁺] = 1 × 10⁻³ mol/dm³.", "Calcule le pH d'une solution où [H⁺] = 1 × 10⁻³ mol/dm³.", ["3", "−3", "11", "10"], 0,
          "pH = −log[H⁺] = −log(10⁻³) = 3.", "pH = −log[H⁺] = −log(10⁻³) = 3."),
        m(1, "A buffer solution resists changes in:", "Une solution tampon s'oppose aux variations de :", ["pH", "temperature", "colour", "volume"], 0,
          "Buffers keep the pH nearly constant.", "Un tampon maintient le pH presque constant."),
        m(2, "A strong acid is one that in water is:", "Un acide fort est un acide qui, dans l'eau, est :", ["fully ionised", "partly ionised", "not ionised", "neutral"], 0,
          "Strong acids ionise completely in water.", "Les acides forts s'ionisent totalement dans l'eau."),
      ]),
      B("GA.CHI.ORGANIC", "Organic chemistry (3 marks)", "Chimie organique (3 points)", "", "", [
        m(1, "The general formula of the alkanes is:", "La formule générale des alcanes est :", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], 0,
          "Alkanes: CₙH₂ₙ₊₂.", "Alcanes : CₙH₂ₙ₊₂."),
        m(2, "Which reagent distinguishes an alkene from an alkane?", "Quel réactif distingue un alcène d'un alcane ?", ["bromine water", "limewater", "litmus", "sodium chloride"], 0,
          "Alkenes decolourise bromine water; alkanes do not.", "Les alcènes décolorent l'eau de brome, pas les alcanes."),
        m(2, "Ethanol belongs to the homologous series of:", "L'éthanol appartient à la série homologue des :", ["alcohols", "alkanes", "carboxylic acids", "esters"], 0,
          "The −OH group makes ethanol an alcohol.", "Le groupe −OH fait de l'éthanol un alcool."),
      ]),
    ])],
  }),
];

// ─── Biology (sujet 3, complément) ───────────────────────────────────────────────────────────────────────────────
const A_SVT: PaperSeed[] = [
  paper({
    id: "paper-gce_a-svt-3", exam: "GCE_A", subject: "SVT", kind: "PAPER", durationMin: dur("GCE_A", "SVT", 12, 0),
    titleEn: "GCE A Level – Biology (0710) Paper 1, model paper 3", titleFr: "GCE A Level – Biologie (0710) Paper 1, sujet type 3",
    parts: [p1(12, [
      B("GA.SVT.DNA", "DNA and protein synthesis (3 marks)", "ADN et synthèse des protéines (3 points)", "", "", [
        m(1, "In DNA, adenine always pairs with:", "Dans l'ADN, l'adénine s'apparie toujours avec :", ["thymine", "guanine", "cytosine", "uracil"], 0,
          "A–T and C–G are the complementary base pairs.", "A–T et C–G sont les paires de bases complémentaires."),
        m(2, "The copying of DNA into messenger RNA is called:", "La copie de l'ADN en ARN messager s'appelle :", ["transcription", "translation", "replication", "mutation"], 0,
          "Transcription makes mRNA from a DNA template.", "La transcription produit l'ARNm à partir de l'ADN."),
        m(2, "Proteins are assembled at the:", "Les protéines sont assemblées au niveau des :", ["ribosomes", "nucleus", "mitochondria", "vacuole"], 0,
          "Ribosomes translate mRNA into protein.", "Les ribosomes traduisent l'ARNm en protéine."),
      ]),
      B("GA.SVT.PHOTOSYNTHESIS", "Photosynthesis (3 marks)", "Photosynthèse (3 points)", "", "", [
        m(1, "The light-dependent stage of photosynthesis occurs in the:", "La phase photochimique de la photosynthèse se déroule dans :", ["thylakoid membranes", "stroma", "nucleus", "mitochondria"], 0,
          "Light reactions occur in the thylakoid membranes.", "Les réactions photochimiques ont lieu dans les thylakoïdes."),
        m(2, "Which product of the light stage is used in the Calvin cycle?", "Quel produit de la phase photochimique est utilisé dans le cycle de Calvin ?", ["ATP and NADPH", "oxygen", "glucose", "water"], 0,
          "ATP and NADPH drive carbon fixation in the stroma.", "ATP et NADPH alimentent la fixation du carbone dans le stroma."),
        m(2, "The fixation of carbon dioxide takes place in the:", "La fixation du dioxyde de carbone a lieu dans :", ["stroma", "thylakoids", "cell wall", "vacuole"], 0,
          "The Calvin cycle fixes CO₂ in the stroma.", "Le cycle de Calvin fixe le CO₂ dans le stroma."),
      ]),
      B("GA.SVT.GENETICS", "Genetics (3 marks)", "Génétique (3 points)", "", "", [
        m(2, "A cross between two heterozygotes Tt × Tt gives offspring in the ratio:", "Un croisement entre deux hétérozygotes Tt × Tt donne une descendance dans le rapport :", ["3 : 1", "1 : 1", "9 : 3 : 3 : 1", "2 : 1"], 0,
          "A monohybrid cross of heterozygotes gives 3 dominant : 1 recessive.", "Un croisement monohybride d'hétérozygotes donne 3 dominants : 1 récessif."),
        m(1, "An organism with two identical alleles for a gene is:", "Un organisme ayant deux allèles identiques pour un gène est :", ["homozygous", "heterozygous", "haploid", "mutant"], 0,
          "Two identical alleles = homozygous.", "Deux allèles identiques = homozygote."),
        m(2, "Sickle-cell anaemia in some Cameroonian families is caused by a:", "La drépanocytose dans certaines familles camerounaises est causée par une :", ["gene mutation", "lack of vitamins", "bacterial infection", "poor diet"], 0,
          "A point mutation in the haemoglobin gene causes it.", "Une mutation ponctuelle du gène de l'hémoglobine en est la cause."),
      ]),
      B("GA.SVT.HOMEOSTASIS", "Homeostasis (3 marks)", "Homéostasie (3 points)", "", "", [
        m(1, "The hormone that lowers blood glucose is:", "L'hormone qui abaisse la glycémie est :", ["insulin", "glucagon", "adrenaline", "thyroxine"], 0,
          "Insulin lowers blood glucose.", "L'insuline abaisse la glycémie."),
        m(2, "Maintaining a constant internal environment is called:", "Maintenir un milieu intérieur constant s'appelle :", ["homeostasis", "photosynthesis", "respiration", "osmosis"], 0,
          "Homeostasis keeps internal conditions stable.", "L'homéostasie maintient des conditions internes stables."),
        m(2, "The organ mainly responsible for regulating water balance is the:", "L'organe principalement responsable de l'équilibre hydrique est :", ["kidney", "liver", "lung", "skin"], 0,
          "The kidneys regulate water and salt balance.", "Les reins règlent l'équilibre de l'eau et des sels."),
      ]),
    ])],
  }),
];

// ─── Geography 0565 (3 sujets) ───────────────────────────────────────────────────────────────────────────────────
const O_GEO: PaperSeed[] = [
  paper({
    id: "paper-gce_o-geo-1", exam: "GCE_O", subject: "GEO", kind: "PAPER", durationMin: dur("GCE_O", "GEO", 12, 0),
    titleEn: "GCE O Level – Geography (0565) Paper 1, model paper 1", titleFr: "GCE O Level – Géographie (0565) Paper 1, sujet type 1",
    parts: [p1(12, [
      B("GO.GEO.MAP_READING", "Map reading (4 marks)", "Lecture de carte (4 points)", "", "", [
        m(1, "On a map of scale 1 : 50 000, 2 cm represents how many kilometres on the ground?", "Sur une carte à l'échelle 1 : 50 000, 2 cm représentent combien de kilomètres sur le terrain ?", ["1 km", "2 km", "5 km", "0.5 km"], 0,
          "2 cm × 50 000 = 100 000 cm = 1 km.", "2 cm × 50 000 = 100 000 cm = 1 km."),
        m(1, "Closely spaced contour lines on a map show:", "Des courbes de niveau serrées sur une carte indiquent :", ["a steep slope", "a gentle slope", "flat land", "a river"], 0,
          "Close contours mean the land rises steeply.", "Des courbes serrées : le relief monte brusquement."),
        m(2, "A bearing is measured clockwise from:", "Un relèvement se mesure dans le sens des aiguilles d'une montre à partir du :", ["north", "south", "east", "west"], 0,
          "Bearings are measured clockwise from north.", "Les relèvements se mesurent depuis le nord, sens horaire."),
        m(1, "The symbol for a permanent river on a topographic map is usually a:", "Le symbole d'un cours d'eau permanent sur une carte topographique est généralement une :", ["solid blue line", "dashed red line", "black dotted line", "green shading"], 0,
          "A solid blue line marks a permanent river.", "Un trait bleu continu marque un cours d'eau permanent."),
      ]),
      B("GO.GEO.CLIMATE", "Climate (4 marks)", "Climat (4 points)", "", "", [
        m(1, "The instrument used to measure rainfall is the:", "L'instrument qui mesure la pluie est le :", ["rain gauge", "barometer", "thermometer", "anemometer"], 0,
          "A rain gauge measures rainfall.", "Le pluviomètre mesure la pluie."),
        m(2, "The equatorial climate of southern Cameroon is characterised by:", "Le climat équatorial du sud du Cameroun se caractérise par :", ["high rainfall all year", "a long dry season", "cold winters", "little rainfall"], 0,
          "Equatorial climate has heavy rain throughout the year.", "Le climat équatorial a de fortes pluies toute l'année."),
        m(1, "Atmospheric pressure is measured with a:", "La pression atmosphérique se mesure avec un :", ["barometer", "rain gauge", "wind vane", "hygrometer"], 0,
          "A barometer measures atmospheric pressure.", "Le baromètre mesure la pression atmosphérique."),
        m(1, "The Sahel region of the Far North has a climate that is:", "La région sahélienne de l'Extrême-Nord a un climat :", ["hot and dry", "cool and wet", "equatorial", "temperate"], 0,
          "The Sahel is hot with low rainfall.", "Le Sahel est chaud avec peu de pluie."),
      ]),
      B("GO.GEO.CAMEROON", "Geography of Cameroon (4 marks)", "Géographie du Cameroun (4 points)", "", "", [
        m(1, "The highest mountain in Cameroon is:", "La plus haute montagne du Cameroun est :", ["Mount Cameroon", "Mount Oku", "the Mandara Mountains", "Mount Bamboutos"], 0,
          "Mount Cameroon (≈ 4 100 m) is the highest.", "Le mont Cameroun (≈ 4 100 m) est le plus élevé."),
        m(2, "Which crop is a major export of the South-West Region?", "Quelle culture est une grande exportation de la région du Sud-Ouest ?", ["cocoa", "millet", "wheat", "tea only"], 0,
          "Cocoa is a leading export crop of the South-West.", "Le cacao est une grande culture d'exportation du Sud-Ouest."),
        m(1, "The main port of Cameroon is at:", "Le principal port du Cameroun se trouve à :", ["Douala", "Yaoundé", "Garoua", "Bamenda"], 0,
          "Douala is Cameroon's main port.", "Douala est le principal port du Cameroun."),
        m(1, "The River Sanaga is mainly used for:", "Le fleuve Sanaga sert surtout à :", ["hydroelectric power", "sea transport", "oil drilling", "irrigation of the Sahel"], 0,
          "The Sanaga supplies hydroelectric power (Edéa, Song Loulou).", "La Sanaga fournit de l'électricité (Édéa, Song Loulou)."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-geo-2", exam: "GCE_O", subject: "GEO", kind: "PAPER", durationMin: dur("GCE_O", "GEO", 12, 0),
    titleEn: "GCE O Level – Geography (0565) Paper 1, model paper 2", titleFr: "GCE O Level – Géographie (0565) Paper 1, sujet type 2",
    parts: [p1(12, [
      B("GO.GEO.EARTH", "The Earth (4 marks)", "La Terre (4 points)", "", "", [
        m(1, "The Earth takes about 24 hours to complete one:", "La Terre met environ 24 heures pour accomplir une :", ["rotation", "revolution around the Sun", "eclipse", "season"], 0,
          "One rotation on its axis takes about 24 hours.", "Une rotation sur son axe prend environ 24 heures."),
        m(2, "The change of seasons is caused by the Earth's:", "L'alternance des saisons est due à :", ["tilt and revolution around the Sun", "rotation only", "distance from the Moon", "shape"], 0,
          "The axial tilt plus revolution produce the seasons.", "L'inclinaison de l'axe et la révolution produisent les saisons."),
        m(1, "Lines of latitude run:", "Les lignes de latitude sont orientées :", ["east–west", "north–south", "diagonally", "vertically"], 0,
          "Parallels of latitude run east–west.", "Les parallèles de latitude vont d'est en ouest."),
        m(1, "The imaginary line at 0° latitude is the:", "La ligne imaginaire à 0° de latitude est :", ["Equator", "Greenwich meridian", "Tropic of Cancer", "Arctic Circle"], 0,
          "0° latitude is the Equator.", "0° de latitude est l'équateur."),
      ]),
      B("GO.GEO.RIVERS", "Rivers (4 marks)", "Cours d'eau (4 points)", "", "", [
        m(1, "The place where a river begins is its:", "L'endroit où un cours d'eau prend naissance est sa :", ["source", "mouth", "delta", "meander"], 0,
          "A river starts at its source.", "Un cours d'eau commence à sa source."),
        m(2, "A waterfall most often forms where a river crosses:", "Une cascade se forme le plus souvent là où un cours d'eau traverse :", ["hard rock over soft rock", "a flat plain", "a lake", "a delta"], 0,
          "Softer rock erodes faster, leaving a step of hard rock.", "La roche tendre s'érode plus vite, laissant un ressaut de roche dure."),
        m(1, "Material carried and deposited by a river is called:", "Les matériaux transportés et déposés par un cours d'eau s'appellent :", ["alluvium", "lava", "humus", "scree"], 0,
          "River deposits are alluvium.", "Les dépôts fluviaux sont des alluvions."),
        m(1, "A large area of fertile deposits at a river's mouth is a:", "Une vaste zone de dépôts fertiles à l'embouchure d'un fleuve est un :", ["delta", "plateau", "watershed", "tributary"], 0,
          "Sediment at the mouth builds a delta.", "Les sédiments à l'embouchure forment un delta."),
      ]),
      B("GO.GEO.DEVELOPMENT", "Development (4 marks)", "Développement (4 points)", "", "", [
        m(2, "A country with high income, good health care and high literacy is said to be:", "Un pays à revenu élevé, bons soins et forte alphabétisation est dit :", ["more developed", "less developed", "landlocked", "overpopulated"], 0,
          "These indicators describe a more developed country.", "Ces indicateurs décrivent un pays plus développé."),
        m(1, "Which is a renewable source of energy?", "Laquelle est une source d'énergie renouvelable ?", ["solar power", "coal", "petroleum", "natural gas"], 0,
          "Solar power is renewable.", "L'énergie solaire est renouvelable."),
        m(1, "Rapid movement of people from rural areas to towns is called:", "Le déplacement rapide des populations des campagnes vers les villes s'appelle :", ["rural–urban migration", "emigration", "immigration", "commuting"], 0,
          "Moving from countryside to town is rural–urban migration.", "Quitter la campagne pour la ville : exode rural."),
        m(1, "One problem caused by rapid urban growth is:", "Un problème causé par la croissance urbaine rapide est :", ["overcrowded housing", "empty cities", "more farmland", "lower population"], 0,
          "Fast urban growth strains housing and services.", "Une croissance urbaine rapide sature logements et services."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-geo-3", exam: "GCE_O", subject: "GEO", kind: "PAPER", durationMin: dur("GCE_O", "GEO", 0, 3),
    titleEn: "GCE O Level – Geography (0565) Paper 2, model paper 3", titleFr: "GCE O Level – Géographie (0565) Paper 2, sujet type 3",
    parts: [p2([
      B("GO.GEO.CAMEROON", "Question 1 – Agriculture in Cameroon (20 marks)", "Question 1 – Agriculture au Cameroun (20 points)",
        "Cameroon is often called 'Africa in miniature' because of its varied climate and relief.", "Le Cameroun est souvent appelé « l'Afrique en miniature » à cause de la variété de son climat et de son relief.", [
        es(2, "(a) Describe three ways in which climate influences the type of crops grown in different regions of Cameroon.", "(a) Décris trois manières dont le climat influence le type de cultures des différentes régions du Cameroun.", ess(7, 3, 2),
          ["Link equatorial south to cocoa/plantain, Sahel north to millet/sorghum, highlands to coffee/tea."],
          ["Relie le sud équatorial au cacao/plantain, le nord sahélien au mil/sorgho, les hautes terres au café/thé."]),
        es(3, "(b) Explain three problems facing farmers in Cameroon and suggest one solution for each.", "(b) Explique trois problèmes des agriculteurs camerounais et propose une solution pour chacun.", ess(6, 3, 2),
          ["For example poor roads, unstable prices, pests; give a realistic solution for each."],
          ["Par exemple mauvaises routes, prix instables, ravageurs ; donne une solution réaliste pour chacun."]),
      ]),
    ])],
  }),
];

// ─── History 0560 (3 sujets) ─────────────────────────────────────────────────────────────────────────────────────
const O_HIST: PaperSeed[] = [
  paper({
    id: "paper-gce_o-hist-1", exam: "GCE_O", subject: "HIST", kind: "PAPER", durationMin: dur("GCE_O", "HIST", 12, 0),
    titleEn: "GCE O Level – History (0560) Paper 1, model paper 1", titleFr: "GCE O Level – Histoire (0560) Paper 1, sujet type 1",
    parts: [p1(12, [
      B("GO.HIST.GERMAN", "German Kamerun (4 marks)", "Le Kamerun allemand (4 points)", "", "", [
        m(2, "In which year did Germany sign treaties annexing Kamerun?", "En quelle année l'Allemagne a-t-elle signé les traités annexant le Kamerun ?", ["1884", "1916", "1960", "1922"], 0,
          "The Germano-Duala treaty was signed in July 1884.", "Le traité germano-douala fut signé en juillet 1884."),
        m(1, "The German system of forced labour on plantations was deeply resented because it was:", "Le système allemand de travail forcé dans les plantations était très mal vécu car il était :", ["harsh and unpaid", "well paid", "voluntary", "short"], 0,
          "Forced plantation labour was harsh and poorly rewarded.", "Le travail forcé dans les plantations était dur et mal rémunéré."),
        m(1, "A lasting German legacy in Cameroon was the building of:", "Un héritage durable des Allemands au Cameroun fut la construction de :", ["roads and plantations", "universities", "an airport network", "a parliament"], 0,
          "Germans built roads, plantations and some railways.", "Les Allemands bâtirent routes, plantations et quelques voies ferrées."),
        m(1, "German rule in Kamerun ended during:", "La domination allemande au Kamerun prit fin pendant :", ["the First World War", "the Second World War", "the 1960s", "the 1884 conference"], 0,
          "Allied forces drove out the Germans during WWI (1914–1916).", "Les Alliés chassèrent les Allemands pendant la Première Guerre mondiale (1914-1916)."),
      ]),
      B("GO.HIST.MANDATE", "The Mandate period (4 marks)", "La période du mandat (4 points)", "", "", [
        m(2, "After the First World War, Kamerun was divided between:", "Après la Première Guerre mondiale, le Kamerun fut partagé entre :", ["Britain and France", "Germany and France", "Britain and Belgium", "France and Spain"], 0,
          "Britain and France administered the two mandate zones.", "La Grande-Bretagne et la France administrèrent les deux zones sous mandat."),
        m(1, "The two Cameroons were placed under the supervision of the:", "Les deux Cameroun furent placés sous la supervision de :", ["League of Nations", "United Nations only", "European Union", "African Union"], 0,
          "The League of Nations supervised the mandates (later the UN).", "La Société des Nations supervisa les mandats (puis l'ONU)."),
        m(1, "Britain administered its part of Cameroon together with:", "La Grande-Bretagne administra sa partie du Cameroun avec :", ["Nigeria", "Ghana", "Kenya", "Sudan"], 0,
          "British Cameroons was ruled as part of Nigeria.", "Le Cameroun britannique fut administré avec le Nigeria."),
        m(1, "The French governed their zone using a policy of:", "La France gouverna sa zone selon une politique :", ["direct rule (assimilation)", "indirect rule", "self-government", "federation"], 0,
          "France used direct rule and assimilation.", "La France pratiqua l'administration directe et l'assimilation."),
      ]),
      B("GO.HIST.REUNIFICATION", "Reunification (4 marks)", "La réunification (4 points)", "", "", [
        m(2, "French Cameroon became independent in:", "Le Cameroun français devint indépendant en :", ["1960", "1961", "1972", "1984"], 0,
          "French Cameroon gained independence on 1 January 1960.", "Le Cameroun français accéda à l'indépendance le 1er janvier 1960."),
        m(2, "In the 1961 plebiscite, Southern Cameroons voted to:", "Au plébiscite de 1961, le Southern Cameroons vota pour :", ["join the Republic of Cameroon", "join Nigeria", "stay British", "become fully independent"], 0,
          "Southern Cameroons chose reunification with the Republic of Cameroon.", "Le Southern Cameroons choisit la réunification avec la République du Cameroun."),
        m(1, "The first President of the reunified Cameroon was:", "Le premier président du Cameroun réunifié fut :", ["Ahmadou Ahidjo", "Paul Biya", "John Ngu Foncha", "Félix Moumié"], 0,
          "Ahmadou Ahidjo was the first President.", "Ahmadou Ahidjo fut le premier président."),
        m(1, "Reunification created, in 1961, a:", "La réunification créa, en 1961, un :", ["federal republic", "unitary state", "kingdom", "colony"], 0,
          "A federal republic of two states was formed in 1961.", "Une république fédérale de deux États fut formée en 1961."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-hist-2", exam: "GCE_O", subject: "HIST", kind: "PAPER", durationMin: dur("GCE_O", "HIST", 12, 0),
    titleEn: "GCE O Level – History (0560) Paper 1, model paper 2", titleFr: "GCE O Level – Histoire (0560) Paper 1, sujet type 2",
    parts: [p1(12, [
      B("GO.HIST.COLONIAL_AFRICA", "Colonial Africa (4 marks)", "L'Afrique coloniale (4 points)", "", "", [
        m(2, "The conference that set rules for the European partition of Africa (1884–1885) was held in:", "La conférence qui fixa les règles du partage européen de l'Afrique (1884-1885) se tint à :", ["Berlin", "London", "Paris", "Brussels"], 0,
          "The Berlin Conference of 1884–1885 regulated the 'scramble'.", "La conférence de Berlin de 1884-1885 régla le « partage »."),
        m(1, "The rapid European seizure of African territory is known as the:", "La prise rapide des territoires africains par les Européens est connue sous le nom de :", ["Scramble for Africa", "Cold War", "Renaissance", "Reformation"], 0,
          "It is called the Scramble for Africa.", "On l'appelle la « ruée vers l'Afrique »."),
        m(1, "One main European motive for colonisation was the search for:", "Un grand motif européen de colonisation fut la recherche de :", ["raw materials and markets", "religious freedom", "colder climates", "new languages"], 0,
          "Colonies supplied raw materials and markets.", "Les colonies fournissaient matières premières et débouchés."),
        m(1, "A system that governed through existing local rulers was called:", "Un système gouvernant par l'intermédiaire des chefs locaux s'appelait :", ["indirect rule", "assimilation", "apartheid", "federation"], 0,
          "Britain often used indirect rule.", "La Grande-Bretagne pratiquait souvent l'administration indirecte."),
      ]),
      B("GO.HIST.NATIONALISM", "Nationalism (4 marks)", "Le nationalisme (4 points)", "", "", [
        m(2, "The main nationalist party demanding independence and reunification in French Cameroon was the:", "Le principal parti nationaliste réclamant indépendance et réunification au Cameroun français était l'/le :", ["UPC", "UN", "RDPC", "SDF"], 0,
          "The UPC led the nationalist struggle.", "L'UPC mena la lutte nationaliste."),
        m(1, "Nationalism in Africa grew partly because of soldiers returning from:", "Le nationalisme en Afrique grandit en partie grâce aux soldats revenus de :", ["the Second World War", "the Berlin Conference", "the slave trade", "the Crusades"], 0,
          "Ex-servicemen spread new political ideas after WWII.", "Les anciens combattants répandirent de nouvelles idées après la 2de Guerre."),
        m(1, "A nationalist leader of the UPC was:", "Un dirigeant nationaliste de l'UPC fut :", ["Ruben Um Nyobè", "Paul Biya", "Lord Lugard", "Otto von Bismarck"], 0,
          "Ruben Um Nyobè was a UPC leader.", "Ruben Um Nyobè fut un dirigeant de l'UPC."),
        m(1, "Nationalists mainly demanded:", "Les nationalistes réclamaient surtout :", ["self-government and independence", "more plantations", "return to German rule", "a larger army"], 0,
          "They sought self-rule and independence.", "Ils voulaient l'autonomie et l'indépendance."),
      ]),
      B("GO.HIST.UNITARY", "The unitary state (4 marks)", "L'État unitaire (4 points)", "", "", [
        m(2, "The 1972 referendum changed Cameroon from a federation into a:", "Le référendum de 1972 transforma le Cameroun d'une fédération en un :", ["united (unitary) republic", "kingdom", "colony", "confederation"], 0,
          "1972 created the United Republic of Cameroon.", "1972 créa la République unie du Cameroun."),
        m(1, "The President who succeeded Ahidjo in 1982 was:", "Le président qui succéda à Ahidjo en 1982 fut :", ["Paul Biya", "John Ngu Foncha", "Félix Moumié", "Solomon Muna"], 0,
          "Paul Biya became President in 1982.", "Paul Biya devint président en 1982."),
        m(1, "In 1984 the country's name was changed to the:", "En 1984, le nom du pays devint la :", ["Republic of Cameroon", "United Republic of Cameroon", "Federal Republic", "Kamerun"], 0,
          "The name became the Republic of Cameroon in 1984.", "Le nom devint République du Cameroun en 1984."),
        m(1, "A multiparty system returned to Cameroon in the early:", "Le multipartisme revint au Cameroun au début des années :", ["1990s", "1960s", "1970s", "2010s"], 0,
          "Multiparty politics returned in the early 1990s.", "Le multipartisme revint au début des années 1990."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-hist-3", exam: "GCE_O", subject: "HIST", kind: "PAPER", durationMin: dur("GCE_O", "HIST", 0, 3),
    titleEn: "GCE O Level – History (0560) Paper 2, model paper 3", titleFr: "GCE O Level – Histoire (0560) Paper 2, sujet type 3",
    parts: [p2([
      B("GO.HIST.REUNIFICATION", "Question 1 – The road to reunification (20 marks)", "Question 1 – Le chemin vers la réunification (20 points)", "", "", [
        es(2, "(a) Describe the main steps that led to the reunification of Cameroon between 1959 and 1961.", "(a) Décris les principales étapes qui menèrent à la réunification du Cameroun entre 1959 et 1961.", ess(7, 3, 2),
          ["Cover French Cameroon's 1960 independence, the 1961 plebiscite in the British Cameroons, and the formation of the federation."],
          ["Aborde l'indépendance du Cameroun français en 1960, le plébiscite de 1961 au Cameroun britannique et la formation de la fédération."]),
        es(3, "(b) Explain three difficulties the new federal state faced after 1961.", "(b) Explique trois difficultés rencontrées par le nouvel État fédéral après 1961.", ess(6, 3, 2),
          ["For example two inherited administrative systems, two official languages, and uneven development."],
          ["Par exemple deux systèmes administratifs hérités, deux langues officielles, un développement inégal."]),
      ]),
    ])],
  }),
];

// ─── History (A Level, 3 sujets) ─────────────────────────────────────────────────────────────────────────────────
const A_HIST: PaperSeed[] = [
  paper({
    id: "paper-gce_a-hist-1", exam: "GCE_A", subject: "HIST", kind: "PAPER", durationMin: dur("GCE_A", "HIST", 10, 0),
    titleEn: "GCE A Level – History Paper 1, model paper 1", titleFr: "GCE A Level – Histoire Paper 1, sujet type 1",
    parts: [p1(10, [
      B("GA.HIST.CMR_1800_1884", "Cameroon before colonisation (3 marks)", "Le Cameroun avant la colonisation (3 points)", "", "", [
        m(2, "Before 1884, long-distance trade on the Cameroon coast was dominated by the:", "Avant 1884, le commerce côtier au long cours du Cameroun était dominé par les :", ["Duala middlemen", "Fulani herders", "Portuguese settlers", "German planters"], 0,
          "Duala traders acted as middlemen between the interior and Europeans.", "Les commerçants douala servaient d'intermédiaires entre l'intérieur et les Européens."),
        m(1, "The jihad of the early 19th century spread Islam in the north of Cameroon under the:", "Le djihad du début du XIXe siècle répandit l'islam au nord du Cameroun sous les :", ["Fulani (Fulbe)", "Duala", "Bamileke", "Portuguese"], 0,
          "The Fulani jihad established Islamic lamidats in the north.", "Le djihad peul établit des lamidats islamiques au nord."),
        m(1, "The main goods exchanged on the coast before colonisation included:", "Les principaux produits échangés sur la côte avant la colonisation comprenaient :", ["palm oil and ivory", "cars and oil", "wheat and tea", "cotton cloth only"], 0,
          "Palm oil, ivory and other local goods were traded.", "On échangeait huile de palme, ivoire et autres produits locaux."),
      ]),
      B("GA.HIST.MANDATE", "Mandate administration (4 marks)", "L'administration sous mandat (4 points)", "", "", [
        m(2, "A key difference between French and British rule was that the French practised:", "Une différence clé entre les administrations française et britannique était que les Français pratiquaient :", ["assimilation", "indirect rule", "self-government", "federalism"], 0,
          "France used assimilation; Britain used indirect rule.", "La France pratiquait l'assimilation ; la Grande-Bretagne l'administration indirecte."),
        m(1, "British Cameroons was administratively attached to:", "Le Cameroun britannique était rattaché administrativement au :", ["Nigeria", "Ghana", "Congo", "Chad"], 0,
          "It was ruled as part of Nigeria.", "Il était administré comme partie du Nigeria."),
        m(2, "Mandatory powers were required to report to the League of Nations through the:", "Les puissances mandataires devaient rendre compte à la Société des Nations par l'intermédiaire de la :", ["Permanent Mandates Commission", "Security Council", "World Bank", "Organisation of African Unity"], 0,
          "The Permanent Mandates Commission reviewed annual reports.", "La Commission permanente des mandats examinait les rapports annuels."),
        m(1, "Infrastructure built in French Cameroon included the:", "Les infrastructures construites au Cameroun français comprenaient le :", ["Douala–Yaoundé railway extension", "Trans-Saharan railway", "Suez Canal", "Aswan Dam"], 0,
          "France extended the railway inland from Douala.", "La France prolongea le chemin de fer depuis Douala vers l'intérieur."),
      ]),
      B("GA.HIST.CMR_SINCE_1961", "Cameroon since 1961 (3 marks)", "Le Cameroun depuis 1961 (3 points)", "", "", [
        m(2, "The 1961 federation of Cameroon was made up of:", "La fédération camerounaise de 1961 comprenait :", ["two federated states", "four states", "ten regions", "one unitary state"], 0,
          "East and West Cameroon formed the federation.", "Le Cameroun oriental et occidental formèrent la fédération."),
        m(1, "The single party for much of the post-1966 period was the:", "Le parti unique pendant une grande partie de la période après 1966 était l'/le :", ["CNU/UNC", "UPC", "SDF", "RDPC only after 1960"], 0,
          "The CNU (UNC) was the single ruling party from 1966.", "Le CNU (UNC) fut le parti unique à partir de 1966."),
        m(1, "The decentralisation and creation of regions is a feature of the constitution of:", "La décentralisation et la création des régions relèvent de la constitution de :", ["1996", "1961", "1972", "1884"], 0,
          "The 1996 constitution provided for regions and decentralisation.", "La constitution de 1996 prévoit les régions et la décentralisation."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-hist-2", exam: "GCE_A", subject: "HIST", kind: "PAPER", durationMin: dur("GCE_A", "HIST", 10, 0),
    titleEn: "GCE A Level – History Paper 1, model paper 2", titleFr: "GCE A Level – Histoire Paper 1, sujet type 2",
    parts: [p1(10, [
      B("GA.HIST.AFRICA", "Africa in the 20th century (4 marks)", "L'Afrique au XXe siècle (4 points)", "", "", [
        m(2, "The year 1960 is called the 'Year of Africa' because many colonies gained:", "L'année 1960 est appelée « l'année de l'Afrique » car de nombreuses colonies obtinrent :", ["independence", "new borders", "oil", "the vote for women only"], 0,
          "About 17 African states became independent in 1960.", "Environ 17 États africains devinrent indépendants en 1960."),
        m(1, "The Organisation of African Unity (OAU) was founded in 1963 in:", "L'Organisation de l'unité africaine (OUA) fut fondée en 1963 à :", ["Addis Ababa", "Lagos", "Dakar", "Cairo"], 0,
          "The OAU was founded in Addis Ababa.", "L'OUA fut fondée à Addis-Abeba."),
        m(2, "Pan-Africanism mainly promoted:", "Le panafricanisme promouvait surtout :", ["unity and solidarity of African peoples", "European investment", "the slave trade", "colonial borders"], 0,
          "Pan-Africanism sought the unity of African peoples.", "Le panafricanisme visait l'unité des peuples africains."),
        m(1, "The system of racial segregation in South Africa was called:", "Le système de ségrégation raciale en Afrique du Sud s'appelait :", ["apartheid", "assimilation", "mandate", "federation"], 0,
          "Apartheid was the policy of racial segregation.", "L'apartheid était la politique de ségrégation raciale."),
      ]),
      B("GA.HIST.WORLD", "The wider world (3 marks)", "Le monde (3 points)", "", "", [
        m(2, "The period of tension between the USA and the USSR after 1945 is called the:", "La période de tension entre les États-Unis et l'URSS après 1945 s'appelle la :", ["Cold War", "Scramble for Africa", "Renaissance", "Reformation"], 0,
          "The Cold War was the post-1945 superpower rivalry.", "La guerre froide fut la rivalité des superpuissances après 1945."),
        m(1, "The international body founded in 1945 to keep peace is the:", "L'organisation internationale fondée en 1945 pour maintenir la paix est l'/le :", ["United Nations", "League of Nations", "NATO", "OAU"], 0,
          "The United Nations was founded in 1945.", "L'ONU fut fondée en 1945."),
        m(1, "Decolonisation accelerated after which global conflict?", "La décolonisation s'accéléra après quel conflit mondial ?", ["the Second World War", "the First World War", "the Franco-Prussian War", "the Boer War"], 0,
          "Decolonisation accelerated after WWII.", "La décolonisation s'accéléra après la 2de Guerre mondiale."),
      ]),
      B("GA.HIST.GERMAN", "German Kamerun revisited (3 marks)", "Le Kamerun allemand (rappel) (3 points)", "", "", [
        m(1, "German economic policy in Kamerun centred on:", "La politique économique allemande au Kamerun reposait sur :", ["large plantations", "heavy industry", "banking", "tourism"], 0,
          "Plantation agriculture was central to German policy.", "L'agriculture de plantation était au cœur de la politique allemande."),
        m(2, "Resistance to German rule included the revolt of the:", "La résistance à la domination allemande comprit la révolte des :", ["Bakweri and others", "French settlers", "British traders", "League of Nations"], 0,
          "Several peoples, such as the Bakweri, resisted German rule.", "Plusieurs peuples, comme les Bakweri, résistèrent aux Allemands."),
        m(1, "German colonial rule in Kamerun lasted roughly:", "La domination coloniale allemande au Kamerun dura environ :", ["30 years", "5 years", "100 years", "1 year"], 0,
          "From 1884 to 1916 is about 30 years.", "De 1884 à 1916, soit environ 30 ans."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-hist-3", exam: "GCE_A", subject: "HIST", kind: "PAPER", durationMin: dur("GCE_A", "HIST", 0, 2),
    titleEn: "GCE A Level – History Paper 2, model paper 3", titleFr: "GCE A Level – Histoire Paper 2, sujet type 3",
    parts: [p2([
      B("GA.HIST.CMR_SINCE_1961", "Essay – nation-building in Cameroon (25 marks)", "Dissertation – construction nationale au Cameroun (25 points)", "", "", [
        es(3, "Assess the main challenges Cameroon faced in building a united nation between 1961 and 1996, and how the state responded to them.", "Apprécie les principaux défis rencontrés par le Cameroun pour bâtir une nation unie entre 1961 et 1996, et la façon dont l'État y répondit.", ess(14, 6, 5),
          ["Discuss bilingualism, the move from federation to unitary state (1972), economic integration and the 1996 constitution.", "Support each point with specific evidence and reach a reasoned judgement."],
          ["Traite du bilinguisme, du passage de la fédération à l'État unitaire (1972), de l'intégration économique et de la constitution de 1996.", "Appuie chaque point sur des faits précis et conclus par un jugement motivé."]),
      ]),
    ])],
  }),
];

// ─── Philosophy (A Level, 3 sujets) ──────────────────────────────────────────────────────────────────────────────
const A_PHILO: PaperSeed[] = [
  paper({
    id: "paper-gce_a-philo-1", exam: "GCE_A", subject: "PHILO", kind: "PAPER", durationMin: dur("GCE_A", "PHILO", 10, 0),
    titleEn: "GCE A Level – Philosophy Paper 1, model paper 1", titleFr: "GCE A Level – Philosophie Paper 1, sujet type 1",
    parts: [p1(10, [
      B("GA.PHILO.PROP_LOGIC", "Propositional logic (4 marks)", "Logique propositionnelle (4 points)", "", "", [
        m(2, "The compound statement 'p AND q' is true only when:", "La proposition composée « p ET q » n'est vraie que si :", ["both p and q are true", "at least one is true", "both are false", "p is false"], 0,
          "A conjunction is true only if both parts are true.", "Une conjonction n'est vraie que si les deux parties le sont."),
        m(1, "The negation of a true statement is:", "La négation d'une proposition vraie est :", ["false", "true", "undefined", "also true"], 0,
          "Negation reverses the truth value.", "La négation inverse la valeur de vérité."),
        m(2, "'p OR q' (inclusive) is false only when:", "« p OU q » (inclusif) n'est fausse que si :", ["both p and q are false", "both are true", "p is true", "q is true"], 0,
          "An inclusive disjunction is false only if both parts are false.", "Une disjonction inclusive n'est fausse que si les deux parties sont fausses."),
        m(1, "A statement that is always true regardless of its parts is a:", "Une proposition toujours vraie quelles que soient ses parties est une :", ["tautology", "contradiction", "contingency", "premise"], 0,
          "An always-true statement is a tautology.", "Une proposition toujours vraie est une tautologie."),
      ]),
      B("GA.PHILO.SYLLOGISM", "The syllogism (3 marks)", "Le syllogisme (3 points)", "", "", [
        m(2, "A categorical syllogism has how many terms?", "Un syllogisme catégorique comporte combien de termes ?", ["three", "two", "four", "five"], 0,
          "A valid categorical syllogism has exactly three terms.", "Un syllogisme catégorique valide a exactement trois termes."),
        m(1, "'All men are mortal; Socrates is a man; therefore Socrates is mortal.' The conclusion is:", "« Tous les hommes sont mortels ; Socrate est un homme ; donc Socrate est mortel. » La conclusion est :", ["valid", "invalid", "a premise", "a fallacy"], 0,
          "The conclusion follows validly from the premises.", "La conclusion découle valablement des prémisses."),
        m(2, "Using four terms in a syllogism produces the fallacy of:", "Employer quatre termes dans un syllogisme produit le sophisme :", ["four terms", "affirming the consequent", "composition", "circular reasoning"], 0,
          "A fourth term breaks the structure: the fallacy of four terms.", "Un quatrième terme brise la structure : sophisme des quatre termes."),
      ]),
      B("GA.PHILO.KNOWLEDGE", "Theory of knowledge (3 marks)", "Théorie de la connaissance (3 points)", "", "", [
        m(2, "The view that knowledge comes mainly from sense experience is called:", "La thèse selon laquelle la connaissance vient surtout de l'expérience sensible s'appelle l'/le :", ["empiricism", "rationalism", "scepticism", "idealism"], 0,
          "Empiricism grounds knowledge in experience.", "L'empirisme fonde la connaissance sur l'expérience."),
        m(1, "The view that reason is the main source of knowledge is called:", "La thèse selon laquelle la raison est la source principale de la connaissance s'appelle le :", ["rationalism", "empiricism", "relativism", "dogmatism"], 0,
          "Rationalism grounds knowledge in reason.", "Le rationalisme fonde la connaissance sur la raison."),
        m(1, "A classic definition analyses knowledge as justified true:", "Une définition classique analyse la connaissance comme croyance vraie et :", ["belief", "doubt", "opinion", "perception"], 0,
          "Knowledge is often defined as justified true belief.", "La connaissance est souvent définie comme croyance vraie justifiée."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-philo-2", exam: "GCE_A", subject: "PHILO", kind: "PAPER", durationMin: dur("GCE_A", "PHILO", 10, 0),
    titleEn: "GCE A Level – Philosophy Paper 1, model paper 2", titleFr: "GCE A Level – Philosophie Paper 1, sujet type 2",
    parts: [p1(10, [
      B("GA.PHILO.INFERENCE", "Inference (4 marks)", "L'inférence (4 points)", "", "", [
        m(2, "Reasoning from a general rule to a particular case is:", "Raisonner d'une règle générale vers un cas particulier est une :", ["deduction", "induction", "analogy", "abduction"], 0,
          "Deduction moves from general to particular.", "La déduction va du général au particulier."),
        m(2, "Reasoning from particular observations to a general conclusion is:", "Raisonner d'observations particulières vers une conclusion générale est une :", ["induction", "deduction", "contradiction", "negation"], 0,
          "Induction generalises from particular cases.", "L'induction généralise à partir de cas particuliers."),
        m(1, "In a valid deductive argument, if the premises are true the conclusion is:", "Dans un argument déductif valide, si les prémisses sont vraies, la conclusion est :", ["necessarily true", "probably true", "possibly false", "irrelevant"], 0,
          "Validity guarantees the conclusion if premises are true.", "La validité garantit la conclusion si les prémisses sont vraies."),
        m(1, "An argument can be valid yet have a false conclusion when:", "Un argument peut être valide tout en ayant une conclusion fausse quand :", ["a premise is false", "it has three terms", "it is deductive", "it is long"], 0,
          "Validity concerns form; a false premise can give a false conclusion.", "La validité porte sur la forme ; une prémisse fausse peut donner une conclusion fausse."),
      ]),
      B("GA.PHILO.ANCIENT", "Ancient philosophy (3 marks)", "Philosophie antique (3 points)", "", "", [
        m(2, "The method of questioning associated with Socrates is the:", "La méthode de questionnement associée à Socrate est la :", ["Socratic (maieutic) method", "scientific method", "dialectical materialism", "syllogism"], 0,
          "Socrates used questioning (maieutics) to draw out ideas.", "Socrate utilisait le questionnement (maïeutique) pour faire accoucher les idées."),
        m(1, "Plato's theory holds that true reality consists of eternal:", "La théorie de Platon soutient que la vraie réalité est faite de :", ["Forms (Ideas)", "atoms only", "sense data", "numbers of money"], 0,
          "Plato's Forms are the eternal realities.", "Les Formes (Idées) de Platon sont les réalités éternelles."),
        m(1, "Aristotle is best known in logic for developing the:", "Aristote est surtout connu en logique pour avoir développé le :", ["syllogism", "calculus", "scientific method of Newton", "social contract"], 0,
          "Aristotle systematised the syllogism.", "Aristote a systématisé le syllogisme."),
      ]),
      B("GA.PHILO.AFRICAN", "African philosophy (3 marks)", "Philosophie africaine (3 points)", "", "", [
        m(2, "The ethical idea often summarised as 'I am because we are' is:", "L'idée éthique souvent résumée par « je suis parce que nous sommes » est :", ["Ubuntu / communalism", "individualism", "scepticism", "dualism"], 0,
          "Ubuntu stresses community and shared humanity.", "L'ubuntu met l'accent sur la communauté et l'humanité partagée."),
        m(1, "A central concern of much African philosophy is the relation between the individual and the:", "Une préoccupation centrale d'une grande part de la philosophie africaine est la relation entre l'individu et la :", ["community", "stock market", "machine", "empire"], 0,
          "The individual–community relation is central.", "La relation individu–communauté est centrale."),
        m(1, "The debate on whether there is a distinctly African philosophy is part of:", "Le débat sur l'existence d'une philosophie proprement africaine relève de la :", ["metaphilosophy", "chemistry", "astronomy", "economics"], 0,
          "Questioning the nature of philosophy itself is metaphilosophy.", "Interroger la nature même de la philosophie, c'est la métaphilosophie."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-philo-3", exam: "GCE_A", subject: "PHILO", kind: "PAPER", durationMin: dur("GCE_A", "PHILO", 0, 2),
    titleEn: "GCE A Level – Philosophy Paper 2, model paper 3", titleFr: "GCE A Level – Philosophie Paper 2, sujet type 3",
    parts: [p2([
      B("GA.PHILO.KNOWLEDGE", "Essay – sources of knowledge (25 marks)", "Dissertation – les sources de la connaissance (25 points)", "", "", [
        es(3, "'All our knowledge comes from experience.' Discuss, contrasting empiricism and rationalism and defending a reasoned position.", "« Toute notre connaissance vient de l'expérience. » Discute, en opposant empirisme et rationalisme, et défends une position argumentée.", ess(14, 6, 5),
          ["Explain empiricism and rationalism clearly.", "Weigh arguments on both sides with examples, then defend a conclusion."],
          ["Expose clairement empirisme et rationalisme.", "Pèse les arguments des deux camps avec des exemples, puis défends une conclusion."]),
      ]),
    ])],
  }),
];

// ─── Literature in English 0535 (3 sujets) ──────────────────────────────────────────────────────────────────────
const O_LIT: PaperSeed[] = [
  paper({
    id: "paper-gce_o-lit-1", exam: "GCE_O", subject: "LIT", kind: "PAPER", durationMin: dur("GCE_O", "LIT", 9, 0),
    titleEn: "GCE O Level – Literature in English (0535) Paper 1, model paper 1", titleFr: "GCE O Level – Littérature anglaise (0535) Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.LIT.DEVICES", "Literary devices (3 marks)", "Procédés littéraires (3 points)", "", "", [
        m(1, "'The wind whispered through the trees' is an example of:", "« The wind whispered through the trees » est un exemple de :", ["personification", "simile", "hyperbole", "onomatopoeia"], 0,
          "Giving human action (whispering) to wind is personification.", "Attribuer une action humaine (chuchoter) au vent : personnification."),
        m(1, "'As brave as a lion' is a:", "« As brave as a lion » est une :", ["simile", "metaphor", "pun", "symbol"], 0,
          "A comparison using 'as' is a simile.", "Une comparaison avec « as » est une comparaison (simile)."),
        m(2, "The repetition of initial consonant sounds, as in 'silent sea', is called:", "La répétition des consonnes initiales, comme dans « silent sea », s'appelle :", ["alliteration", "assonance", "rhyme", "metaphor"], 0,
          "Repeated initial consonants = alliteration.", "Consonnes initiales répétées = allitération."),
      ]),
      B("GO.LIT.POETRY", "Poetry (3 marks)", "Poésie (3 points)", "", "", [
        m(1, "A group of lines forming a unit in a poem is called a:", "Un groupe de vers formant une unité dans un poème s'appelle une :", ["stanza", "chapter", "scene", "paragraph"], 0,
          "Lines grouped together form a stanza.", "Des vers groupés forment une strophe (stanza)."),
        m(2, "The regular pattern of stressed and unstressed syllables in a line is its:", "Le schéma régulier de syllabes accentuées et non accentuées d'un vers est son :", ["rhythm (metre)", "rhyme", "theme", "plot"], 0,
          "The beat pattern is the rhythm or metre.", "Le schéma de battements est le rythme (mètre)."),
        m(1, "Two lines that rhyme and are next to each other form a:", "Deux vers qui riment et se suivent forment un :", ["couplet", "sonnet", "stanza", "refrain"], 0,
          "A pair of rhyming lines is a couplet.", "Une paire de vers rimés est un distique (couplet)."),
      ]),
      B("GO.LIT.PROSE", "Prose (3 marks)", "Prose (3 points)", "", "", [
        m(1, "The time and place in which a story happens is its:", "Le temps et le lieu où se déroule un récit sont son :", ["setting", "plot", "theme", "narrator"], 0,
          "Time and place make up the setting.", "Le temps et le lieu forment le cadre (setting)."),
        m(2, "A story told using 'I' is written in the:", "Un récit raconté avec « I » est écrit à la :", ["first person", "third person", "second person", "passive voice"], 0,
          "'I' marks a first-person narrator.", "« I » marque un narrateur à la première personne."),
        m(1, "The central message or idea of a work is its:", "Le message ou l'idée centrale d'une œuvre est son :", ["theme", "setting", "title", "rhyme"], 0,
          "The underlying idea is the theme.", "L'idée sous-jacente est le thème."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-lit-2", exam: "GCE_O", subject: "LIT", kind: "PAPER", durationMin: dur("GCE_O", "LIT", 9, 0),
    titleEn: "GCE O Level – Literature in English (0535) Paper 1, model paper 2", titleFr: "GCE O Level – Littérature anglaise (0535) Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.LIT.DRAMA", "Drama (3 marks)", "Théâtre (3 points)", "", "", [
        m(1, "A long speech by one character alone on stage, revealing their thoughts, is a:", "Un long discours d'un personnage seul en scène, révélant ses pensées, est un :", ["soliloquy", "dialogue", "prologue", "epilogue"], 0,
          "A speech alone revealing inner thoughts is a soliloquy.", "Un discours seul révélant la pensée intérieure est un monologue (soliloquy)."),
        m(2, "A section of a play, usually a division of an act, is a:", "Une section d'une pièce, division d'un acte, est une :", ["scene", "stanza", "chapter", "verse"], 0,
          "An act is divided into scenes.", "Un acte se divise en scènes."),
        m(1, "The main character who opposes the hero is the:", "Le personnage principal qui s'oppose au héros est l'/le :", ["antagonist", "protagonist", "narrator", "chorus"], 0,
          "The hero's opponent is the antagonist.", "L'adversaire du héros est l'antagoniste."),
      ]),
      B("GO.LIT.MACBETH", "A set play – ambition and guilt (3 marks)", "Œuvre au programme – ambition et culpabilité (3 points)", "The questions below are about the themes a tragedy of ambition explores.", "Les questions ci-dessous portent sur les thèmes d'une tragédie de l'ambition.", [
        m(2, "In a tragedy, the hero's fatal weakness that leads to their downfall is called the:", "Dans une tragédie, le défaut fatal du héros qui cause sa chute s'appelle :", ["tragic flaw", "climax", "resolution", "subplot"], 0,
          "The flaw that causes downfall is the tragic flaw (hamartia).", "Le défaut qui cause la chute est le défaut tragique (hamartia)."),
        m(1, "Unchecked ambition in such a play most often leads to:", "L'ambition sans limite dans une telle pièce mène le plus souvent à :", ["ruin and death", "lasting happiness", "wealth and peace", "a comic ending"], 0,
          "Overreaching ambition ends in ruin in tragedy.", "L'ambition démesurée finit en ruine dans la tragédie."),
        m(1, "The emotional release an audience feels at a tragedy's end is called:", "La libération émotionnelle ressentie par le public à la fin d'une tragédie s'appelle :", ["catharsis", "climax", "irony", "satire"], 0,
          "That emotional release is catharsis.", "Cette libération émotionnelle est la catharsis."),
      ]),
      B("GO.LIT.DEVICES", "More devices (3 marks)", "Autres procédés (3 points)", "", "", [
        m(2, "Saying the opposite of what is meant, for effect, is:", "Dire le contraire de ce que l'on pense, pour l'effet, est de l'/l' :", ["irony", "alliteration", "rhyme", "metaphor"], 0,
          "Meaning the opposite of what is said is irony.", "Signifier le contraire de ce qu'on dit est de l'ironie."),
        m(1, "An exaggeration for effect, such as 'I've told you a million times', is:", "Une exagération pour l'effet, comme « I've told you a million times », est une :", ["hyperbole", "simile", "symbol", "pun"], 0,
          "Deliberate exaggeration is hyperbole.", "Une exagération volontaire est une hyperbole."),
        m(1, "An object standing for a larger idea, such as a dove for peace, is a:", "Un objet représentant une idée plus large, comme la colombe pour la paix, est un :", ["symbol", "setting", "plot", "metre"], 0,
          "A thing representing an idea is a symbol.", "Une chose représentant une idée est un symbole."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-lit-3", exam: "GCE_O", subject: "LIT", kind: "PAPER", durationMin: dur("GCE_O", "LIT", 0, 2),
    titleEn: "GCE O Level – Literature in English (0535) Paper 2, model paper 3", titleFr: "GCE O Level – Littérature anglaise (0535) Paper 2, sujet type 3",
    parts: [p2([
      B("GO.LIT.PROSE", "Essay – a novel you have studied (25 marks)", "Dissertation – un roman étudié (25 points)", "", "", [
        es(3, "Choose a novel or short story you have studied. Describe its main character and explain how that character changes in the course of the story. Support your answer with details from the text.", "Choisis un roman ou une nouvelle étudiés. Décris le personnage principal et explique comment il évolue au fil du récit. Appuie ta réponse sur des détails du texte.", ess(14, 6, 5),
          ["Name the work and author.", "Describe the character at the start, the key events that change them, and what they become.", "Quote or refer to specific moments; keep the argument organised."],
          ["Nomme l'œuvre et l'auteur.", "Décris le personnage au début, les événements clés qui le transforment, et ce qu'il devient.", "Cite ou renvoie à des moments précis ; garde un plan organisé."]),
      ]),
    ])],
  }),
];

// ─── French 0555 (langue, 3 sujets) ──────────────────────────────────────────────────────────────────────────────
const O_FR: PaperSeed[] = [
  paper({
    id: "paper-gce_o-fr-1", exam: "GCE_O", subject: "FR", kind: "PAPER", durationMin: dur("GCE_O", "FR", 9, 0),
    titleEn: "GCE O Level – French (0555) Paper 1, model paper 1", titleFr: "GCE O Level – Français (0555) Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.FR.ACCORDS", "Agreement (3 marks)", "Accords (3 points)", "Choose the correct French form.", "Choisis la forme française correcte.", [
        m(1, "Les filles sont ___ (intelligent).", "Les filles sont ___ (intelligent).", ["intelligentes", "intelligent", "intelligents", "intelligente"], 0,
          "Feminine plural: 'intelligentes'.", "Féminin pluriel : « intelligentes »."),
        m(2, "La voiture que j'ai ___ (acheter) est rouge.", "La voiture que j'ai ___ (acheter) est rouge.", ["achetée", "acheté", "achetés", "achetées"], 0,
          "The past participle agrees with the preceding direct object 'que' (= la voiture, f. sing.).", "Le participe s'accorde avec le COD antéposé « que » (= la voiture, f. sing.)."),
        m(1, "Ces livres sont ___ (nouveau).", "Ces livres sont ___ (nouveau).", ["nouveaux", "nouveau", "nouvelle", "nouvelles"], 0,
          "Masculine plural of 'nouveau' is 'nouveaux'.", "Le masculin pluriel de « nouveau » est « nouveaux »."),
      ]),
      B("GO.FR.TEMPS", "Tenses (3 marks)", "Temps verbaux (3 points)", "", "", [
        m(1, "Hier, nous ___ (manger) au restaurant.", "Hier, nous ___ (manger) au restaurant.", ["avons mangé", "mangeons", "mangerons", "mangions"], 0,
          "A completed past action uses the passé composé: 'avons mangé'.", "Une action passée achevée : passé composé « avons mangé »."),
        m(2, "Quand j'étais petit, je ___ (jouer) au football tous les jours.", "Quand j'étais petit, je ___ (jouer) au football tous les jours.", ["jouais", "ai joué", "jouerai", "joue"], 0,
          "A repeated past habit uses the imparfait: 'jouais'.", "Une habitude passée répétée : imparfait « jouais »."),
        m(1, "Demain, elle ___ (partir) à Yaoundé.", "Demain, elle ___ (partir) à Yaoundé.", ["partira", "part", "partait", "est partie"], 0,
          "A future action uses the futur simple: 'partira'.", "Une action future : futur simple « partira »."),
      ]),
      B("GO.FR.PRONOMS", "Pronouns (3 marks)", "Pronoms (3 points)", "", "", [
        m(2, "Je vois Marie. → Je ___ vois.", "Je vois Marie. → Je ___ vois.", ["la", "le", "lui", "elle"], 0,
          "A feminine direct object becomes 'la'.", "Un COD féminin devient « la »."),
        m(1, "Je parle à mon père. → Je ___ parle.", "Je parle à mon père. → Je ___ parle.", ["lui", "le", "la", "les"], 0,
          "An indirect object (à + person) becomes 'lui'.", "Un COI (à + personne) devient « lui »."),
        m(1, "Nous allons à l'école. → Nous ___ allons.", "Nous allons à l'école. → Nous ___ allons.", ["y", "en", "le", "la"], 0,
          "'à + place' is replaced by 'y'.", "« à + lieu » se remplace par « y »."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-fr-2", exam: "GCE_O", subject: "FR", kind: "PAPER", durationMin: dur("GCE_O", "FR", 9, 0),
    titleEn: "GCE O Level – French (0555) Paper 1, model paper 2", titleFr: "GCE O Level – Français (0555) Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.FR.VOCAB", "Vocabulary (3 marks)", "Vocabulaire (3 points)", "", "", [
        m(1, "Le contraire de « grand » est :", "Le contraire de « grand » est :", ["petit", "gros", "long", "haut"], 0,
          "The opposite of 'grand' is 'petit'.", "Le contraire de « grand » est « petit »."),
        m(1, "Un médecin travaille surtout à l' :", "Un médecin travaille surtout à l' :", ["hôpital", "école", "marché", "usine"], 0,
          "A doctor works mainly in a hospital.", "Un médecin travaille surtout à l'hôpital."),
        m(2, "« Il fait très chaud » décrit surtout :", "« Il fait très chaud » décrit surtout :", ["le temps", "la couleur", "le prix", "l'heure"], 0,
          "This sentence describes the weather.", "Cette phrase décrit le temps (météo)."),
      ]),
      B("GO.FR.TRADUCTION", "Translation (3 marks)", "Traduction (3 points)", "", "", [
        m(2, "Translate: 'She is going to school.'", "Traduis : « She is going to school. »", ["Elle va à l'école.", "Elle allait à l'école.", "Elle ira à l'école.", "Elle est allée à l'école."], 0,
          "Present tense: 'Elle va à l'école.'", "Présent : « Elle va à l'école. »"),
        m(1, "Translate: 'I have two brothers.'", "Traduis : « I have two brothers. »", ["J'ai deux frères.", "J'ai deux sœurs.", "Je suis deux frères.", "J'avais deux frères."], 0,
          "'I have' = 'J'ai'; 'brothers' = 'frères'.", "« I have » = « J'ai » ; « brothers » = « frères »."),
        m(1, "Translate: 'We are tired.'", "Traduis : « We are tired. »", ["Nous sommes fatigués.", "Nous avons fatigués.", "Nous étions fatigués.", "Nous serons fatigués."], 0,
          "'We are' = 'Nous sommes'.", "« We are » = « Nous sommes »."),
      ]),
      B("GO.FR.ACCORDS", "Agreement – further (3 marks)", "Accords – suite (3 points)", "", "", [
        m(1, "Une maison ___ (blanc).", "Une maison ___ (blanc).", ["blanche", "blanc", "blancs", "blanches"], 0,
          "Feminine singular of 'blanc' is 'blanche'.", "Le féminin singulier de « blanc » est « blanche »."),
        m(2, "Elles se sont ___ (laver) les mains.", "Elles se sont ___ (laver) les mains.", ["lavé", "lavées", "lavés", "lavée"], 0,
          "With a reflexive verb and a direct object placed after, the participle does not agree: 'lavé'.", "Verbe pronominal avec COD placé après : le participe ne s'accorde pas, « lavé »."),
        m(1, "Les étudiants ___ (sérieux).", "Les étudiants sont ___ (sérieux).", ["sérieux", "sérieuse", "sérieuses", "sérieus"], 0,
          "'sérieux' is unchanged in the masculine plural.", "« sérieux » est invariable au masculin pluriel."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-fr-3", exam: "GCE_O", subject: "FR", kind: "PAPER", durationMin: dur("GCE_O", "FR", 0, 2),
    titleEn: "GCE O Level – French (0555) Paper 2, model paper 3", titleFr: "GCE O Level – Français (0555) Paper 2, sujet type 3",
    parts: [p2([
      B("GO.FR.REDACTION", "Guided composition (25 marks)", "Rédaction guidée (25 points)", "", "", [
        es(3, "Rédige en français un texte d'environ 150 mots sur le sujet : « Décris une journée de marché dans ta ville. » Parle des gens, des produits vendus et de l'ambiance.", "Rédige en français un texte d'environ 150 mots sur le sujet : « Décris une journée de marché dans ta ville. » Parle des gens, des produits vendus et de l'ambiance.", ess(10, 10, 5),
          ["Write about 150 words in correct French.", "Describe the people, the goods and the atmosphere.", "Check agreement, verb tenses and spelling."],
          ["Écris environ 150 mots en français correct.", "Décris les gens, les produits et l'ambiance.", "Vérifie les accords, les temps et l'orthographe."]),
      ]),
    ])],
  }),
];

// ─── Commerce 0545 (3 sujets) ────────────────────────────────────────────────────────────────────────────────────
const O_COMM: PaperSeed[] = [
  paper({
    id: "paper-gce_o-comm-1", exam: "GCE_O", subject: "COMM", kind: "PAPER", durationMin: dur("GCE_O", "COMM", 9, 0),
    titleEn: "GCE O Level – Commerce (0545) Paper 1, model paper 1", titleFr: "GCE O Level – Commerce (0545) Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.COMM.TRADE", "Trade (3 marks)", "Le commerce (3 points)", "", "", [
        m(1, "Buying and selling of goods within one country is called:", "L'achat et la vente de biens à l'intérieur d'un même pays s'appellent :", ["home trade", "foreign trade", "barter", "import"], 0,
          "Trade within a country is home (internal) trade.", "Le commerce à l'intérieur d'un pays est le commerce intérieur."),
        m(2, "A person who buys goods in large quantities and sells to retailers is a:", "Une personne qui achète en grande quantité et revend aux détaillants est un :", ["wholesaler", "retailer", "consumer", "producer"], 0,
          "The wholesaler links producer and retailer.", "Le grossiste relie le producteur et le détaillant."),
        m(1, "Buying goods from another country is called:", "Acheter des biens d'un autre pays s'appelle :", ["importing", "exporting", "retailing", "warehousing"], 0,
          "Buying from abroad is importing.", "Acheter de l'étranger, c'est importer."),
      ]),
      B("GO.COMM.BUSINESS_UNITS", "Business units (3 marks)", "Formes d'entreprise (3 points)", "", "", [
        m(1, "A business owned and run by one person is a:", "Une entreprise détenue et dirigée par une seule personne est une :", ["sole proprietorship", "partnership", "company", "cooperative"], 0,
          "One owner = sole proprietorship.", "Un seul propriétaire = entreprise individuelle."),
        m(2, "A key advantage of a limited company over a sole trader is:", "Un grand avantage d'une société à responsabilité limitée sur l'entreprise individuelle est :", ["limited liability", "no need for capital", "no taxes", "no records"], 0,
          "Shareholders enjoy limited liability.", "Les actionnaires ont une responsabilité limitée."),
        m(1, "An organisation owned by its members to serve them, common among farmers, is a:", "Une organisation détenue par ses membres pour les servir, fréquente chez les agriculteurs, est une :", ["cooperative", "public corporation", "sole trader", "franchise"], 0,
          "Member-owned bodies are cooperatives.", "Les organisations détenues par leurs membres sont des coopératives."),
      ]),
      B("GO.COMM.BANKING", "Banking (3 marks)", "Banque (3 points)", "", "", [
        m(1, "A bank account used mainly to earn interest on savings is a:", "Un compte bancaire servant surtout à gagner des intérêts sur l'épargne est un :", ["savings account", "current account", "overdraft", "loan account"], 0,
          "A savings account earns interest.", "Un compte d'épargne rapporte des intérêts."),
        m(2, "A written order to a bank to pay a stated sum is a:", "Un ordre écrit donné à une banque de payer une somme déterminée est un :", ["cheque", "receipt", "invoice", "catalogue"], 0,
          "A cheque instructs the bank to pay.", "Un chèque ordonne à la banque de payer."),
        m(1, "Mobile money in Cameroon mainly helps people to:", "Le mobile money au Cameroun aide surtout les gens à :", ["send and receive money easily", "grow crops", "build roads", "avoid all fees"], 0,
          "Mobile money eases sending and receiving funds.", "Le mobile money facilite l'envoi et la réception d'argent."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-comm-2", exam: "GCE_O", subject: "COMM", kind: "PAPER", durationMin: dur("GCE_O", "COMM", 9, 0),
    titleEn: "GCE O Level – Commerce (0545) Paper 1, model paper 2", titleFr: "GCE O Level – Commerce (0545) Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.COMM.DOCUMENTS", "Business documents (3 marks)", "Documents commerciaux (3 points)", "", "", [
        m(2, "A document sent by a seller to request payment for goods supplied is an:", "Un document envoyé par le vendeur pour réclamer le paiement des biens fournis est une :", ["invoice", "receipt", "order", "quotation"], 0,
          "The invoice requests payment.", "La facture réclame le paiement."),
        m(1, "A document that proves payment has been made is a:", "Un document prouvant qu'un paiement a été effectué est un :", ["receipt", "invoice", "catalogue", "price list"], 0,
          "A receipt confirms payment.", "Un reçu confirme le paiement."),
        m(1, "A list a buyer sends to a seller asking for goods is an:", "Une liste qu'un acheteur envoie au vendeur pour demander des biens est un :", ["order", "invoice", "receipt", "advert"], 0,
          "The buyer sends an order.", "L'acheteur envoie un bon de commande."),
      ]),
      B("GO.COMM.DISTRIBUTION", "Distribution (3 marks)", "Distribution (3 points)", "", "", [
        m(2, "The usual chain of distribution for many goods is:", "La chaîne de distribution habituelle de nombreux biens est :", ["producer → wholesaler → retailer → consumer", "consumer → retailer → producer", "producer → consumer only", "retailer → producer → wholesaler"], 0,
          "Goods flow producer → wholesaler → retailer → consumer.", "Les biens vont producteur → grossiste → détaillant → consommateur."),
        m(1, "A shop that sells a wide range of goods in separate departments is a:", "Un magasin qui vend une large gamme de biens dans des rayons séparés est un :", ["department store", "kiosk", "market stall", "warehouse"], 0,
          "A department store has many departments.", "Un grand magasin a plusieurs rayons."),
        m(1, "Storing goods until they are needed is the function of a:", "Stocker des biens jusqu'à ce qu'on en ait besoin est la fonction d'un :", ["warehouse", "bank", "port", "school"], 0,
          "Warehousing stores goods until needed.", "L'entrepôt stocke les biens jusqu'au besoin."),
      ]),
      B("GO.COMM.INSURANCE", "Insurance (3 marks)", "Assurance (3 points)", "", "", [
        m(1, "The regular payment made to an insurer is called the:", "Le versement régulier fait à l'assureur s'appelle la :", ["premium", "dividend", "interest", "commission"], 0,
          "The payment to the insurer is the premium.", "Le versement à l'assureur est la prime."),
        m(2, "The insurance principle that you cannot gain from a loss, only be restored, is:", "Le principe d'assurance selon lequel on ne peut pas s'enrichir d'un sinistre, seulement être rétabli, est :", ["indemnity", "utmost good faith", "insurable interest", "contribution"], 0,
          "Indemnity restores the insured to the former position, no profit.", "L'indemnité rétablit l'assuré dans son état antérieur, sans profit."),
        m(1, "Insurance works by spreading the losses of a few over:", "L'assurance fonctionne en répartissant les pertes de quelques-uns sur :", ["many policyholders", "the government", "one bank", "the insured only"], 0,
          "Many premiums cover the losses of the few: pooling of risk.", "De nombreuses primes couvrent les pertes de quelques-uns : mutualisation."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-comm-3", exam: "GCE_O", subject: "COMM", kind: "PAPER", durationMin: dur("GCE_O", "COMM", 0, 2),
    titleEn: "GCE O Level – Commerce (0545) Paper 2, model paper 3", titleFr: "GCE O Level – Commerce (0545) Paper 2, sujet type 3",
    parts: [p2([
      B("GO.COMM.TRADE", "Question 1 – Wholesalers and retailers (20 marks)", "Question 1 – Grossistes et détaillants (20 points)",
        "A young trader in Douala is deciding whether to buy stock directly from a wholesaler or from a producer.", "Un jeune commerçant de Douala hésite entre acheter son stock directement chez un grossiste ou chez un producteur.", [
        es(2, "(a) State and explain three services a wholesaler provides to a small retailer.", "(a) Énonce et explique trois services qu'un grossiste rend à un petit détaillant.", eco(7, 3, 2),
          ["For example breaking bulk, giving credit, storage and transport.", "Explain how each helps the retailer."],
          ["Par exemple le fractionnement, le crédit, le stockage et le transport.", "Explique comment chacun aide le détaillant."]),
        es(2, "(b) Explain two reasons why some retailers now buy directly from producers.", "(b) Explique deux raisons pour lesquelles certains détaillants achètent désormais directement chez les producteurs.", eco(4, 2, 2),
          ["For example lower prices and fresher goods; develop each reason."],
          ["Par exemple des prix plus bas et des produits plus frais ; développe chaque raison."]),
      ]),
    ])],
  }),
];

// ─── Accounting (Principles of Accounts) 0560 (3 sujets) ─────────────────────────────────────────────────────────
const O_COMPTA: PaperSeed[] = [
  paper({
    id: "paper-gce_o-compta-1", exam: "GCE_O", subject: "COMPTA", kind: "PAPER", durationMin: dur("GCE_O", "COMPTA", 9, 0),
    titleEn: "GCE O Level – Principles of Accounts Paper 1, model paper 1", titleFr: "GCE O Level – Comptabilité Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.COMPTA.DOUBLE_ENTRY", "Double entry (3 marks)", "La partie double (3 points)", "", "", [
        m(2, "The accounting equation is:", "L'équation comptable est :", ["Assets = Capital + Liabilities", "Assets = Capital − Liabilities", "Capital = Assets + Liabilities", "Liabilities = Assets + Capital"], 0,
          "Assets = Capital + Liabilities.", "Actif = Capital + Passif (dettes)."),
        m(1, "In double entry, every debit has a matching:", "En partie double, chaque débit a un/une :", ["credit", "invoice", "receipt", "balance"], 0,
          "Each debit has an equal credit.", "Chaque débit a un crédit égal."),
        m(1, "A business buys furniture for cash. The furniture account is:", "Une entreprise achète des meubles au comptant. Le compte « mobilier » est :", ["debited", "credited", "closed", "ignored"], 0,
          "The asset (furniture) increases, so it is debited.", "L'actif (mobilier) augmente, donc on le débite."),
      ]),
      B("GO.COMPTA.STOCK", "Inventory (3 marks)", "Stocks (3 points)", "", "", [
        m(2, "Cost of goods sold = opening stock + purchases − :", "Coût des marchandises vendues = stock initial + achats − :", ["closing stock", "sales", "capital", "drawings"], 0,
          "COGS = opening stock + purchases − closing stock.", "CMV = stock initial + achats − stock final."),
        m(2, "Opening stock 20 000, purchases 80 000, closing stock 15 000 FCFA. Find cost of goods sold.", "Stock initial 20 000, achats 80 000, stock final 15 000 FCFA. Calcule le coût des marchandises vendues.", ["85 000 FCFA", "115 000 FCFA", "75 000 FCFA", "65 000 FCFA"], 0,
          "20 000 + 80 000 − 15 000 = 85 000 FCFA.", "20 000 + 80 000 − 15 000 = 85 000 FCFA."),
        m(1, "Stock (inventory) is recorded in the accounts as a(n):", "Le stock est enregistré dans les comptes comme un :", ["asset", "liability", "expense", "capital"], 0,
          "Unsold stock is a current asset.", "Le stock invendu est un actif circulant."),
      ]),
      B("GO.COMPTA.FINAL_ACCOUNTS", "Final accounts (3 marks)", "Comptes finaux (3 points)", "", "", [
        m(2, "Gross profit = sales − :", "Le bénéfice brut = ventes − :", ["cost of goods sold", "all expenses", "capital", "drawings"], 0,
          "Gross profit = sales − cost of goods sold.", "Bénéfice brut = ventes − coût des marchandises vendues."),
        m(1, "The statement showing assets, liabilities and capital at a date is the:", "L'état présentant actif, passif et capital à une date est le :", ["balance sheet", "trading account", "cash book", "journal"], 0,
          "The balance sheet lists assets, liabilities and capital.", "Le bilan présente actif, passif et capital."),
        m(1, "Net profit increases the owner's:", "Le bénéfice net augmente le/la ___ du propriétaire :", ["capital", "drawings", "liabilities", "purchases"], 0,
          "Net profit increases capital.", "Le bénéfice net augmente le capital."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-compta-2", exam: "GCE_O", subject: "COMPTA", kind: "PAPER", durationMin: dur("GCE_O", "COMPTA", 9, 0),
    titleEn: "GCE O Level – Principles of Accounts Paper 1, model paper 2", titleFr: "GCE O Level – Comptabilité Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.COMPTA.DEPRECIATION", "Depreciation (3 marks)", "Amortissement (3 points)", "", "", [
        m(2, "A machine costs 500 000 FCFA and is depreciated at 10 % per year on cost. Find one year's depreciation.", "Une machine coûte 500 000 FCFA et est amortie à 10 % par an sur le coût. Calcule l'amortissement d'une année.", ["50 000 FCFA", "5 000 FCFA", "100 000 FCFA", "45 000 FCFA"], 0,
          "10 % × 500 000 = 50 000 FCFA.", "10 % × 500 000 = 50 000 FCFA."),
        m(1, "Depreciation represents the ___ of a fixed asset:", "L'amortissement représente la ___ d'une immobilisation :", ["loss in value", "sale price", "insurance", "profit"], 0,
          "Depreciation spreads the loss in value over time.", "L'amortissement étale la perte de valeur dans le temps."),
        m(1, "Charging depreciation reduces the:", "Comptabiliser l'amortissement réduit le/la :", ["net profit", "sales", "cash received", "capital introduced"], 0,
          "Depreciation is an expense, so it lowers net profit.", "L'amortissement est une charge : il réduit le bénéfice net."),
      ]),
      B("GO.COMPTA.BANK_REC", "Bank reconciliation (3 marks)", "Rapprochement bancaire (3 points)", "", "", [
        m(2, "A cheque written but not yet presented at the bank is called:", "Un chèque émis mais pas encore présenté à la banque est dit :", ["unpresented", "dishonoured", "post-dated", "stale"], 0,
          "A cheque not yet cleared is unpresented.", "Un chèque non encore encaissé est non présenté."),
        m(1, "A bank reconciliation statement explains the difference between the cash book and the:", "Un état de rapprochement bancaire explique l'écart entre le livre de caisse et le :", ["bank statement", "invoice", "trial balance", "journal"], 0,
          "It reconciles cash book and bank statement.", "Il rapproche le livre de caisse et le relevé bancaire."),
        m(1, "Bank charges appear first in the:", "Les frais bancaires apparaissent d'abord dans le :", ["bank statement", "cash book", "balance sheet", "order book"], 0,
          "The bank records its charges before the trader does.", "La banque enregistre ses frais avant le commerçant."),
      ]),
      B("GO.COMPTA.NPO", "Non-profit organisations (3 marks)", "Organismes sans but lucratif (3 points)", "", "", [
        m(2, "The account used instead of a profit and loss account by a club is the:", "Le compte utilisé par un club à la place du compte de résultat est le :", ["income and expenditure account", "trading account", "balance sheet", "cash book"], 0,
          "Clubs prepare an income and expenditure account.", "Les clubs établissent un compte de recettes et dépenses."),
        m(1, "Money a club receives from members each year is called:", "L'argent qu'un club reçoit chaque année de ses membres s'appelle :", ["subscriptions", "dividends", "sales", "wages"], 0,
          "Members pay subscriptions.", "Les membres paient des cotisations."),
        m(1, "An excess of income over expenditure for a club is called a:", "Un excédent des recettes sur les dépenses pour un club s'appelle un :", ["surplus", "loss", "dividend", "profit"], 0,
          "For non-profits it is a surplus, not a profit.", "Pour un OSBL c'est un excédent, pas un bénéfice."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-compta-3", exam: "GCE_O", subject: "COMPTA", kind: "PAPER", durationMin: dur("GCE_O", "COMPTA", 0, 1),
    titleEn: "GCE O Level – Principles of Accounts Paper 2, model paper 3", titleFr: "GCE O Level – Comptabilité Paper 2, sujet type 3",
    parts: [p2([
      B("GO.COMPTA.FINAL_ACCOUNTS", "Question 1 – Trading account (20 marks)", "Question 1 – Compte de négoce (20 points)",
        "A shopkeeper in Limbe gives the following figures for the year (in FCFA): sales 1 200 000; opening stock 150 000; purchases 700 000; closing stock 180 000; expenses 140 000.", "Un commerçant de Limbé fournit les chiffres suivants pour l'année (en FCFA) : ventes 1 200 000 ; stock initial 150 000 ; achats 700 000 ; stock final 180 000 ; charges 140 000.", [
        n(3, 2, "(a) Find the cost of goods sold, in FCFA.", "(a) Calcule le coût des marchandises vendues, en FCFA.", 670000,
          ["COGS = 150 000 + 700 000 − 180 000.", "= 670 000 FCFA."], ["CMV = 150 000 + 700 000 − 180 000.", "= 670 000 FCFA."]),
        n(3, 2, "(b) Find the gross profit, in FCFA.", "(b) Calcule le bénéfice brut, en FCFA.", 530000,
          ["Gross profit = sales − COGS = 1 200 000 − 670 000.", "= 530 000 FCFA."], ["Bénéfice brut = ventes − CMV = 1 200 000 − 670 000.", "= 530 000 FCFA."]),
        n(3, 2, "(c) Find the net profit, in FCFA.", "(c) Calcule le bénéfice net, en FCFA.", 390000,
          ["Net profit = gross profit − expenses = 530 000 − 140 000.", "= 390 000 FCFA."], ["Bénéfice net = bénéfice brut − charges = 530 000 − 140 000.", "= 390 000 FCFA."]),
      ]),
    ])],
  }),
];

// ─── Citizenship Education (ECM) 0547 (3 sujets) ─────────────────────────────────────────────────────────────────
const O_ECM: PaperSeed[] = [
  paper({
    id: "paper-gce_o-ecm-1", exam: "GCE_O", subject: "ECM", kind: "PAPER", durationMin: dur("GCE_O", "ECM", 9, 0),
    titleEn: "GCE O Level – Citizenship Education Paper 1, model paper 1", titleFr: "GCE O Level – Éducation à la citoyenneté (ECM) Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.ECM.INSTITUTIONS", "State institutions (3 marks)", "Institutions de l'État (3 points)", "", "", [
        m(1, "The arm of government that makes laws is the:", "Le pouvoir chargé de faire les lois est le :", ["legislature", "executive", "judiciary", "army"], 0,
          "The legislature (Parliament) makes laws.", "Le législatif (Parlement) fait les lois."),
        m(2, "In Cameroon, the two houses of Parliament are the National Assembly and the:", "Au Cameroun, les deux chambres du Parlement sont l'Assemblée nationale et le :", ["Senate", "Supreme Court", "Cabinet", "Economic Council"], 0,
          "Parliament comprises the National Assembly and the Senate.", "Le Parlement comprend l'Assemblée nationale et le Sénat."),
        m(1, "The arm of government that settles disputes and applies the law is the:", "Le pouvoir qui tranche les litiges et applique la loi est le :", ["judiciary", "legislature", "executive", "press"], 0,
          "The judiciary applies the law and settles disputes.", "Le judiciaire applique la loi et tranche les litiges."),
      ]),
      B("GO.ECM.SYMBOLS", "National symbols (3 marks)", "Symboles nationaux (3 points)", "", "", [
        m(1, "The colours of the Cameroonian flag are:", "Les couleurs du drapeau camerounais sont :", ["green, red and yellow", "blue, white and red", "black, red and gold", "green, white and orange"], 0,
          "The flag is green, red and yellow with a gold star.", "Le drapeau est vert, rouge et jaune, avec une étoile dorée."),
        m(2, "The single gold star on the flag stands for:", "L'unique étoile dorée du drapeau symbolise :", ["national unity", "wealth", "the army", "agriculture"], 0,
          "The star symbolises national unity.", "L'étoile symbolise l'unité nationale."),
        m(1, "The song sung to honour the nation is the:", "Le chant entonné pour honorer la nation est l'/le :", ["national anthem", "folk song", "hymn of a church", "lullaby"], 0,
          "The national anthem honours the nation.", "L'hymne national honore la nation."),
      ]),
      B("GO.ECM.RIGHTS", "Rights and duties (3 marks)", "Droits et devoirs (3 points)", "", "", [
        m(2, "Which is a basic human right?", "Lequel est un droit humain fondamental ?", ["the right to education", "the right to avoid all taxes", "the right to break the law", "the right to disturb others"], 0,
          "Education is a recognised human right.", "L'éducation est un droit humain reconnu."),
        m(1, "A duty of every citizen is to:", "Un devoir de tout citoyen est de :", ["obey the law", "ignore elections", "avoid work", "refuse national service"], 0,
          "Obeying the law is a basic civic duty.", "Respecter la loi est un devoir civique de base."),
        m(1, "Taking part in choosing leaders by voting is a:", "Participer au choix des dirigeants par le vote est un :", ["civic right and duty", "crime", "private hobby", "tax"], 0,
          "Voting is both a right and a civic duty.", "Voter est à la fois un droit et un devoir civique."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-ecm-2", exam: "GCE_O", subject: "ECM", kind: "PAPER", durationMin: dur("GCE_O", "ECM", 9, 0),
    titleEn: "GCE O Level – Citizenship Education Paper 1, model paper 2", titleFr: "GCE O Level – Éducation à la citoyenneté (ECM) Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.ECM.SOCIAL_ILLS", "Social ills (3 marks)", "Fléaux sociaux (3 points)", "", "", [
        m(2, "The offering or taking of money to influence an official unfairly is called:", "Offrir ou prendre de l'argent pour influencer injustement un agent public s'appelle :", ["corruption", "taxation", "budgeting", "auditing"], 0,
          "Improper payment to influence officials is corruption.", "Un paiement illicite pour influencer un agent est la corruption."),
        m(1, "A major social problem linked to drug and alcohol abuse among youth is:", "Un grave problème social lié à l'abus de drogue et d'alcool chez les jeunes est :", ["addiction", "literacy", "patriotism", "savings"], 0,
          "Substance abuse leads to addiction.", "L'abus de substances mène à la dépendance."),
        m(1, "One good way for a young citizen to fight social ills is to:", "Un bon moyen pour un jeune citoyen de lutter contre les fléaux sociaux est de :", ["report and refuse them", "join them", "ignore them", "profit from them"], 0,
          "Refusing and reporting ills helps fight them.", "Refuser et signaler les fléaux aide à les combattre."),
      ]),
      B("GO.ECM.INSTITUTIONS", "Government (3 marks)", "Gouvernement (3 points)", "", "", [
        m(1, "The Head of State in Cameroon is the:", "Le chef de l'État au Cameroun est le :", ["President", "Speaker", "Mayor", "Governor"], 0,
          "The President is the Head of State.", "Le président est le chef de l'État."),
        m(2, "Local affairs of a town are managed by the:", "Les affaires locales d'une ville sont gérées par la/le :", ["council (municipality)", "Senate", "Supreme Court", "army"], 0,
          "The municipal council manages local affairs.", "Le conseil municipal gère les affaires locales."),
        m(1, "Decentralisation means transferring some powers from the central state to the:", "La décentralisation consiste à transférer certains pouvoirs de l'État central vers les :", ["regions and councils", "foreign states", "banks", "schools only"], 0,
          "Powers move to regions and councils.", "Les pouvoirs vont aux régions et aux communes."),
      ]),
      B("GO.ECM.RIGHTS", "Living together (3 marks)", "Le vivre-ensemble (3 points)", "", "", [
        m(2, "Respecting people of different tribes, religions and languages promotes:", "Respecter les personnes d'autres tribus, religions et langues favorise :", ["national integration", "conflict", "corruption", "poverty"], 0,
          "Mutual respect builds national integration.", "Le respect mutuel bâtit l'intégration nationale."),
        m(1, "Freedom of one citizen ends where it:", "La liberté d'un citoyen s'arrête là où elle :", ["harms another's rights", "begins", "is written", "is taught"], 0,
          "One's freedom stops where it harms another's rights.", "La liberté s'arrête là où elle nuit aux droits d'autrui."),
        m(1, "Peaceful settlement of disagreements is best achieved through:", "Le règlement pacifique des désaccords passe surtout par :", ["dialogue", "violence", "silence", "revenge"], 0,
          "Dialogue resolves conflict peacefully.", "Le dialogue règle les conflits de façon pacifique."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-ecm-3", exam: "GCE_O", subject: "ECM", kind: "PAPER", durationMin: dur("GCE_O", "ECM", 0, 2),
    titleEn: "GCE O Level – Citizenship Education Paper 2, model paper 3", titleFr: "GCE O Level – Éducation à la citoyenneté (ECM) Paper 2, sujet type 3",
    parts: [p2([
      B("GO.ECM.SOCIAL_ILLS", "Question 1 – Corruption (20 marks)", "Question 1 – La corruption (20 points)", "", "", [
        es(2, "(a) Explain three ways in which corruption harms the development of a country like Cameroon.", "(a) Explique trois manières dont la corruption nuit au développement d'un pays comme le Cameroun.", ess(7, 3, 2),
          ["For example wasted public funds, poor services, loss of trust; develop each."],
          ["Par exemple détournement de fonds publics, mauvais services, perte de confiance ; développe chacun."]),
        es(2, "(b) Suggest three actions citizens and the state can take to reduce corruption.", "(b) Propose trois actions que les citoyens et l'État peuvent mener pour réduire la corruption.", ess(4, 2, 2),
          ["For example anti-corruption bodies, civic education, transparency; explain each."],
          ["Par exemple organes anticorruption, éducation civique, transparence ; explique chacune."]),
      ]),
    ])],
  }),
];

// ─── Religious Studies 0570R (3 sujets) ──────────────────────────────────────────────────────────────────────────
const O_RELIG: PaperSeed[] = [
  paper({
    id: "paper-gce_o-relig-1", exam: "GCE_O", subject: "RELIG", kind: "PAPER", durationMin: dur("GCE_O", "RELIG", 9, 0),
    titleEn: "GCE O Level – Religious Studies Paper 1, model paper 1", titleFr: "GCE O Level – Études religieuses Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.RELIG.OT", "The Old Testament (3 marks)", "L'Ancien Testament (3 points)", "", "", [
        m(1, "According to the Book of Genesis, who was the first man?", "Selon le livre de la Genèse, qui fut le premier homme ?", ["Adam", "Noah", "Abraham", "Moses"], 0,
          "Genesis names Adam as the first man.", "La Genèse nomme Adam comme le premier homme."),
        m(2, "Moses is best known for leading the Israelites out of slavery in:", "Moïse est surtout connu pour avoir fait sortir les Israélites de l'esclavage en :", ["Egypt", "Babylon", "Canaan", "Rome"], 0,
          "Moses led the Exodus from Egypt.", "Moïse conduisit l'Exode hors d'Égypte."),
        m(1, "The Ten Commandments were received by Moses on Mount:", "Les Dix Commandements furent reçus par Moïse sur le mont :", ["Sinai", "Zion", "Carmel", "Olives"], 0,
          "Moses received them on Mount Sinai.", "Moïse les reçut sur le mont Sinaï."),
      ]),
      B("GO.RELIG.NT", "The New Testament (3 marks)", "Le Nouveau Testament (3 points)", "", "", [
        m(1, "Jesus was born, according to the Gospels, in the town of:", "Selon les Évangiles, Jésus est né dans la ville de :", ["Bethlehem", "Nazareth", "Jerusalem", "Jericho"], 0,
          "The Gospels place his birth in Bethlehem.", "Les Évangiles situent sa naissance à Bethléem."),
        m(2, "The first four books of the New Testament are called the:", "Les quatre premiers livres du Nouveau Testament sont appelés les :", ["Gospels", "Psalms", "Epistles", "Proverbs"], 0,
          "Matthew, Mark, Luke and John are the Gospels.", "Matthieu, Marc, Luc et Jean sont les Évangiles."),
        m(1, "A short story Jesus told to teach a moral lesson is called a:", "Un court récit raconté par Jésus pour enseigner une leçon morale s'appelle une :", ["parable", "psalm", "proverb", "law"], 0,
          "Jesus taught through parables.", "Jésus enseignait par des paraboles."),
      ]),
      B("GO.RELIG.ETHICS", "Ethics (3 marks)", "Éthique (3 points)", "", "", [
        m(2, "'Love your neighbour as yourself' teaches the value of:", "« Aime ton prochain comme toi-même » enseigne la valeur de :", ["compassion", "greed", "revenge", "pride"], 0,
          "It teaches love and compassion for others.", "Elle enseigne l'amour et la compassion pour autrui."),
        m(1, "Telling the truth and keeping promises are examples of:", "Dire la vérité et tenir ses promesses sont des exemples d' :", ["honesty", "cruelty", "laziness", "pride"], 0,
          "These show honesty.", "Ce sont des marques d'honnêteté."),
        m(1, "Helping the poor and the sick is an act of:", "Aider les pauvres et les malades est un acte de :", ["charity", "selfishness", "injustice", "pride"], 0,
          "Helping those in need is charity.", "Aider les nécessiteux est un acte de charité."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-relig-2", exam: "GCE_O", subject: "RELIG", kind: "PAPER", durationMin: dur("GCE_O", "RELIG", 9, 0),
    titleEn: "GCE O Level – Religious Studies Paper 1, model paper 2", titleFr: "GCE O Level – Études religieuses Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.RELIG.ISLAM", "Islam (3 marks)", "L'islam (3 points)", "", "", [
        m(2, "The holy book of Islam is the:", "Le livre saint de l'islam est le :", ["Qur'an", "Torah", "Gospel", "Psalter"], 0,
          "The Qur'an is the holy book of Islam.", "Le Coran est le livre saint de l'islam."),
        m(1, "Muslims face which city when they pray?", "Vers quelle ville les musulmans se tournent-ils pour prier ?", ["Mecca", "Medina", "Jerusalem", "Cairo"], 0,
          "Muslims face Mecca (the Kaaba) in prayer.", "Les musulmans se tournent vers La Mecque (la Kaaba)."),
        m(1, "The month of fasting in Islam is:", "Le mois de jeûne dans l'islam est :", ["Ramadan", "Shawwal", "Rajab", "Muharram"], 0,
          "Muslims fast during Ramadan.", "Les musulmans jeûnent pendant le ramadan."),
      ]),
      B("GO.RELIG.OT", "Old Testament figures (3 marks)", "Figures de l'Ancien Testament (3 points)", "", "", [
        m(2, "Abraham is honoured as the father of faith in Judaism, Christianity and:", "Abraham est honoré comme le père de la foi dans le judaisme, le christianisme et l' :", ["Islam", "Buddhism", "Hinduism", "none of these"], 0,
          "Abraham is revered in all three Abrahamic faiths.", "Abraham est vénéré dans les trois religions abrahamiques."),
        m(1, "The king remembered for his wisdom in the Old Testament is:", "Le roi dont on retient la sagesse dans l'Ancien Testament est :", ["Solomon", "Saul", "Herod", "Pharaoh"], 0,
          "Solomon is remembered for wisdom.", "Salomon est connu pour sa sagesse."),
        m(1, "Men who spoke God's message to the people were called:", "Les hommes qui transmettaient le message de Dieu au peuple étaient appelés :", ["prophets", "kings", "judges only", "scribes"], 0,
          "Prophets delivered God's message.", "Les prophètes transmettaient le message de Dieu."),
      ]),
      B("GO.RELIG.ETHICS", "Values in society (3 marks)", "Valeurs dans la société (3 points)", "", "", [
        m(2, "Most religions teach that quarrels should be settled through:", "La plupart des religions enseignent que les querelles doivent se régler par :", ["forgiveness and peace", "revenge", "theft", "pride"], 0,
          "Forgiveness and peacemaking are widely taught.", "Le pardon et la paix sont largement enseignés."),
        m(1, "Respecting one's parents is taught as a form of:", "Respecter ses parents est enseigné comme une forme de :", ["honour", "greed", "fear only", "pride"], 0,
          "Honouring parents is a common moral teaching.", "Honorer ses parents est un enseignement moral courant."),
        m(1, "Sharing food with a hungry neighbour shows:", "Partager sa nourriture avec un voisin affamé montre :", ["generosity", "jealousy", "laziness", "pride"], 0,
          "Sharing shows generosity.", "Partager montre de la générosité."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-relig-3", exam: "GCE_O", subject: "RELIG", kind: "PAPER", durationMin: dur("GCE_O", "RELIG", 0, 2),
    titleEn: "GCE O Level – Religious Studies Paper 2, model paper 3", titleFr: "GCE O Level – Études religieuses Paper 2, sujet type 3",
    parts: [p2([
      B("GO.RELIG.NT", "Question 1 – A parable (20 marks)", "Question 1 – Une parabole (20 points)",
        "In the parable of the Good Samaritan, a traveller is robbed and left injured, and a stranger of another group helps him.", "Dans la parabole du bon Samaritain, un voyageur est dépouillé et laissé blessé, et un étranger d'un autre groupe le secourt.", [
        es(2, "(a) Retell the main events of this parable in your own words.", "(a) Raconte avec tes propres mots les principaux événements de cette parabole.", ess(6, 2, 2),
          ["Cover the attack, those who passed by, and the Samaritan's help."],
          ["Aborde l'agression, ceux qui passent sans aider, et le secours du Samaritain."]),
        es(3, "(b) Explain two lessons this parable teaches about how people should treat one another, with an example from life in Cameroon.", "(b) Explique deux leçons de cette parabole sur la manière de traiter autrui, avec un exemple de la vie au Cameroun.", ess(6, 2, 2),
          ["For example help those in need regardless of group; show mercy."],
          ["Par exemple aider les nécessiteux sans distinction de groupe ; faire preuve de miséricorde."]),
      ]),
    ])],
  }),
];

// ─── Logic 0780L (3 sujets) ──────────────────────────────────────────────────────────────────────────────────────
const O_LOGIC: PaperSeed[] = [
  paper({
    id: "paper-gce_o-logic-1", exam: "GCE_O", subject: "LOGIC", kind: "PAPER", durationMin: dur("GCE_O", "LOGIC", 9, 0),
    titleEn: "GCE O Level – Logic Paper 1, model paper 1", titleFr: "GCE O Level – Logique Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.LOGIC.TERMS", "Terms (3 marks)", "Les termes (3 points)", "", "", [
        m(1, "In logic, a word or phrase standing for a concept is called a:", "En logique, un mot ou groupe de mots désignant un concept s'appelle un :", ["term", "premise", "fallacy", "mood"], 0,
          "A term stands for a concept.", "Un terme désigne un concept."),
        m(2, "The group of all things a term applies to is its:", "L'ensemble de toutes les choses auxquelles un terme s'applique est son :", ["extension", "intension", "negation", "quantity"], 0,
          "The set of things denoted is the extension.", "L'ensemble des choses désignées est l'extension."),
        m(1, "The set of qualities a term implies is its:", "L'ensemble des qualités qu'un terme implique est sa :", ["intension (connotation)", "extension", "quality", "figure"], 0,
          "The implied qualities form the intension.", "Les qualités impliquées forment la compréhension (intension)."),
      ]),
      B("GO.LOGIC.PROPOSITIONS", "Propositions (3 marks)", "Les propositions (3 points)", "", "", [
        m(2, "'All men are mortal' is a proposition that is universal and:", "« Tous les hommes sont mortels » est une proposition universelle et :", ["affirmative", "negative", "particular", "singular"], 0,
          "It affirms of all: universal affirmative (A).", "Elle affirme de tous : universelle affirmative (A)."),
        m(1, "'Some students are not present' is:", "« Certains étudiants ne sont pas présents » est :", ["particular negative", "universal affirmative", "universal negative", "particular affirmative"], 0,
          "'Some … not' is particular negative (O).", "« Certains … ne … pas » est particulière négative (O)."),
        m(1, "A statement that can be judged true or false is a:", "Un énoncé que l'on peut dire vrai ou faux est une :", ["proposition", "question", "command", "exclamation"], 0,
          "Only propositions bear truth values.", "Seules les propositions ont une valeur de vérité."),
      ]),
      B("GO.LOGIC.INFERENCE", "Inference (3 marks)", "L'inférence (3 points)", "", "", [
        m(2, "Reasoning from a general rule to a particular case is:", "Raisonner d'une règle générale vers un cas particulier est une :", ["deduction", "induction", "analogy", "guess"], 0,
          "General to particular is deduction.", "Du général au particulier : déduction."),
        m(1, "The statements that support a conclusion are the:", "Les énoncés qui soutiennent une conclusion sont les :", ["premises", "terms", "fallacies", "moods"], 0,
          "Premises support the conclusion.", "Les prémisses soutiennent la conclusion."),
        m(1, "An error in reasoning is called a:", "Une erreur de raisonnement s'appelle un :", ["fallacy", "premise", "term", "proof"], 0,
          "A mistake in reasoning is a fallacy.", "Une faute de raisonnement est un sophisme."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-logic-2", exam: "GCE_O", subject: "LOGIC", kind: "PAPER", durationMin: dur("GCE_O", "LOGIC", 9, 0),
    titleEn: "GCE O Level – Logic Paper 1, model paper 2", titleFr: "GCE O Level – Logique Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.LOGIC.SYLLOGISM", "The syllogism (3 marks)", "Le syllogisme (3 points)", "", "", [
        m(2, "A categorical syllogism contains exactly:", "Un syllogisme catégorique contient exactement :", ["three terms", "two terms", "four terms", "five terms"], 0,
          "Three terms: major, minor, middle.", "Trois termes : majeur, mineur, moyen."),
        m(1, "The term that appears in both premises but not the conclusion is the:", "Le terme présent dans les deux prémisses mais pas dans la conclusion est le :", ["middle term", "major term", "minor term", "predicate"], 0,
          "The linking term is the middle term.", "Le terme qui relie est le moyen terme."),
        m(2, "A syllogism with four terms commits the fallacy of:", "Un syllogisme à quatre termes commet le sophisme :", ["four terms", "composition", "equivocation only", "division"], 0,
          "Four terms breaks the structure: fallacy of four terms.", "Quatre termes brisent la structure : sophisme des quatre termes."),
      ]),
      B("GO.LOGIC.PROPOSITIONS", "Relations (3 marks)", "Relations (3 points)", "", "", [
        m(2, "On the square of opposition, A ('All S are P') and O ('Some S are not P') are:", "Sur le carré logique, A (« Tout S est P ») et O (« Quelque S n'est pas P ») sont :", ["contradictories", "contraries", "subalterns", "equivalents"], 0,
          "A and O are contradictories: they cannot both be true or both false.", "A et O sont contradictoires : ni toutes deux vraies, ni toutes deux fausses."),
        m(1, "If 'All S are P' is true, then 'Some S are P' is:", "Si « Tout S est P » est vrai, alors « Quelque S est P » est :", ["true", "false", "unknown", "meaningless"], 0,
          "The universal affirmative implies the particular affirmative.", "L'universelle affirmative implique la particulière affirmative."),
        m(1, "The negation of 'All birds fly' is:", "La négation de « Tous les oiseaux volent » est :", ["Some birds do not fly", "No birds fly", "All birds fly", "Some birds fly"], 0,
          "The contradictory of A is O: 'Some birds do not fly'.", "La contradictoire de A est O : « Quelque oiseau ne vole pas »."),
      ]),
      B("GO.LOGIC.INFERENCE", "Valid and invalid (3 marks)", "Valide et invalide (3 points)", "", "", [
        m(2, "An argument is valid if the conclusion follows ___ from the premises:", "Un argument est valide si la conclusion découle ___ des prémisses :", ["necessarily", "sometimes", "never", "by chance"], 0,
          "Validity means the conclusion follows necessarily.", "La validité signifie que la conclusion découle nécessairement."),
        m(1, "A valid argument with all true premises is:", "Un argument valide dont toutes les prémisses sont vraies est :", ["sound", "circular", "ambiguous", "false"], 0,
          "Valid + true premises = sound.", "Valide + prémisses vraies = concluant (sound)."),
        m(1, "Assuming what you set out to prove is the fallacy of:", "Supposer ce que l'on veut prouver est le sophisme de la :", ["begging the question", "four terms", "composition", "division"], 0,
          "Assuming the conclusion is begging the question.", "Supposer la conclusion, c'est la pétition de principe."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-logic-3", exam: "GCE_O", subject: "LOGIC", kind: "PAPER", durationMin: dur("GCE_O", "LOGIC", 0, 2),
    titleEn: "GCE O Level – Logic Paper 2, model paper 3", titleFr: "GCE O Level – Logique Paper 2, sujet type 3",
    parts: [p2([
      B("GO.LOGIC.SYLLOGISM", "Question 1 – Analysing a syllogism (20 marks)", "Question 1 – Analyser un syllogisme (20 points)",
        "Consider the argument: 'All teachers are patient. Some women are teachers. Therefore some women are patient.'", "Considère l'argument : « Tous les enseignants sont patients. Certaines femmes sont des enseignantes. Donc certaines femmes sont patientes. »", [
        mc(2, 1, "(a) Identify the middle term of this syllogism.", "(a) Identifie le moyen terme de ce syllogisme.", [w("teachers", "enseignants"), w("women", "femmes"), w("patient", "patients"), w("all", "tous")], 0,
          ["'teachers' appears in both premises but not the conclusion."], ["« enseignants » figure dans les deux prémisses mais pas dans la conclusion."]),
        es(2, "(b) State whether the argument is valid and explain your reasoning.", "(b) Indique si l'argument est valide et explique ton raisonnement.", ess(6, 2, 2),
          ["It is valid: the middle term links the two premises correctly, so the conclusion follows."],
          ["Il est valide : le moyen terme relie correctement les deux prémisses, donc la conclusion suit."]),
        es(2, "(c) Give one example of your own of a valid syllogism with three terms.", "(c) Donne un exemple personnel de syllogisme valide à trois termes.", ess(4, 2, 2),
          ["Any correct three-term example, e.g. 'All metals conduct; copper is a metal; so copper conducts.'"],
          ["Tout exemple correct à trois termes, p. ex. « Tous les métaux conduisent ; le cuivre est un métal ; donc le cuivre conduit. »"]),
      ]),
    ])],
  }),
];

// ─── Computer Science / ICT 0595 (3 sujets) ──────────────────────────────────────────────────────────────────────
const O_INFO: PaperSeed[] = [
  paper({
    id: "paper-gce_o-info-1", exam: "GCE_O", subject: "INFO", kind: "PAPER", durationMin: dur("GCE_O", "INFO", 9, 0),
    titleEn: "GCE O Level – Computer Science Paper 1, model paper 1", titleFr: "GCE O Level – Informatique Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.CS.HARDWARE", "Hardware (3 marks)", "Matériel (3 points)", "", "", [
        m(1, "The 'brain' of the computer that carries out instructions is the:", "Le « cerveau » de l'ordinateur qui exécute les instructions est le/la :", ["CPU", "monitor", "printer", "keyboard"], 0,
          "The CPU processes instructions.", "Le processeur (CPU) exécute les instructions."),
        m(2, "Which is an input device?", "Lequel est un périphérique d'entrée ?", ["keyboard", "monitor", "printer", "speaker"], 0,
          "A keyboard inputs data.", "Le clavier saisit des données."),
        m(1, "Data stored only while the computer is on, lost when switched off, is held in:", "Les données conservées seulement quand l'ordinateur est allumé, perdues à l'extinction, sont dans la :", ["RAM", "ROM", "hard disk", "USB key"], 0,
          "RAM is volatile memory.", "La RAM est une mémoire volatile."),
      ]),
      B("GO.CS.NUMBERS", "Number systems (3 marks)", "Systèmes de numération (3 points)", "", "", [
        m(2, "Convert the binary number 1010 to decimal.", "Convertis le nombre binaire 1010 en décimal.", ["10", "8", "12", "5"], 0,
          "8 + 0 + 2 + 0 = 10.", "8 + 0 + 2 + 0 = 10."),
        m(1, "How many bits are in one byte?", "Combien de bits y a-t-il dans un octet ?", ["8", "4", "16", "2"], 0,
          "One byte = 8 bits.", "Un octet = 8 bits."),
        m(2, "Convert decimal 6 to binary.", "Convertis le décimal 6 en binaire.", ["110", "101", "111", "011"], 0,
          "6 = 4 + 2 = 110₂.", "6 = 4 + 2 = 110₂."),
      ]),
      B("GO.CS.SYSTEMS", "Software and systems (3 marks)", "Logiciels et systèmes (3 points)", "", "", [
        m(1, "The software that manages the computer's resources is the:", "Le logiciel qui gère les ressources de l'ordinateur est le :", ["operating system", "web browser", "spreadsheet", "game"], 0,
          "The OS manages resources.", "Le système d'exploitation gère les ressources."),
        m(2, "A malicious program that copies itself and damages files is a:", "Un programme malveillant qui se copie et endommage les fichiers est un :", ["virus", "driver", "compiler", "firewall"], 0,
          "A self-copying harmful program is a virus.", "Un programme nuisible qui se copie est un virus."),
        m(1, "Software such as Word or a spreadsheet is called:", "Un logiciel comme Word ou un tableur est appelé :", ["application software", "an operating system", "hardware", "firmware"], 0,
          "Programs for user tasks are application software.", "Les programmes pour les tâches de l'utilisateur sont des logiciels d'application."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-info-2", exam: "GCE_O", subject: "INFO", kind: "PAPER", durationMin: dur("GCE_O", "INFO", 9, 0),
    titleEn: "GCE O Level – Computer Science Paper 1, model paper 2", titleFr: "GCE O Level – Informatique Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.CS.ALGO", "Algorithms (3 marks)", "Algorithmes (3 points)", "", "", [
        m(2, "A step-by-step set of instructions to solve a problem is an:", "Un ensemble ordonné d'instructions pour résoudre un problème est un :", ["algorithm", "operating system", "spreadsheet", "network"], 0,
          "An ordered set of steps is an algorithm.", "Un ensemble ordonné d'étapes est un algorithme."),
        m(1, "A diagram that uses boxes and arrows to show an algorithm is a:", "Un schéma qui utilise des cases et des flèches pour représenter un algorithme est un :", ["flowchart", "spreadsheet", "database", "browser"], 0,
          "A flowchart represents an algorithm.", "Un organigramme représente un algorithme."),
        m(2, "In programming, a part that repeats instructions is called a:", "En programmation, une partie qui répète des instructions s'appelle une :", ["loop", "variable", "constant", "file"], 0,
          "Repetition is done with a loop.", "La répétition se fait par une boucle."),
      ]),
      B("GO.CS.LOGIC", "Logic gates (3 marks)", "Portes logiques (3 points)", "", "", [
        m(2, "The output of an AND gate is 1 only when:", "La sortie d'une porte ET vaut 1 seulement quand :", ["both inputs are 1", "one input is 1", "both inputs are 0", "the output is off"], 0,
          "AND outputs 1 only if all inputs are 1.", "La porte ET sort 1 seulement si toutes les entrées valent 1."),
        m(1, "A NOT gate does what to its input?", "Une porte NON fait quoi à son entrée ?", ["inverts it", "doubles it", "adds 1", "stores it"], 0,
          "NOT inverts the input (0→1, 1→0).", "NON inverse l'entrée (0→1, 1→0)."),
        m(1, "An OR gate outputs 0 only when:", "Une porte OU sort 0 seulement quand :", ["both inputs are 0", "both inputs are 1", "one input is 1", "the gate is AND"], 0,
          "OR outputs 0 only if all inputs are 0.", "La porte OU sort 0 seulement si toutes les entrées valent 0."),
      ]),
      B("GO.ICT.WEB_DB", "The Internet and databases (3 marks)", "Internet et bases de données (3 points)", "", "", [
        m(1, "A collection of organised data stored for easy retrieval is a:", "Un ensemble de données organisées stockées pour un accès facile est une :", ["database", "browser", "printer", "virus"], 0,
          "Organised stored data is a database.", "Des données organisées et stockées forment une base de données."),
        m(2, "In a database table, a single record is usually shown as a:", "Dans une table de base de données, un enregistrement unique est généralement présenté comme une :", ["row", "column", "formula", "query"], 0,
          "A record is a row; a field is a column.", "Un enregistrement est une ligne ; un champ est une colonne."),
        m(1, "A program used to view web pages is a:", "Un programme servant à consulter des pages web est un :", ["web browser", "spreadsheet", "compiler", "scanner"], 0,
          "A web browser displays web pages.", "Un navigateur affiche les pages web."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-info-3", exam: "GCE_O", subject: "INFO", kind: "PAPER", durationMin: dur("GCE_O", "INFO", 0, 2),
    titleEn: "GCE O Level – Computer Science Paper 2, model paper 3", titleFr: "GCE O Level – Informatique Paper 2, sujet type 3",
    parts: [p2([
      B("GO.ICT.SPREADSHEET", "Question 1 – Spreadsheets (20 marks)", "Question 1 – Tableurs (20 points)",
        "A school keeps students' marks in a spreadsheet, with marks for three subjects in cells B2, C2 and D2.", "Une école enregistre les notes des élèves dans un tableur, les notes de trois matières étant dans les cellules B2, C2 et D2.", [
        mc(2, 1, "(a) Which formula adds the three marks?", "(a) Quelle formule additionne les trois notes ?", ["=SUM(B2:D2)", "=COUNT(B2:D2)", "=B2*D2", "=AVERAGE(B2)"], 0,
          ["=SUM(B2:D2) adds the range."], ["=SUM(B2:D2) additionne la plage."]),
        mc(2, 1, "(b) Which formula gives the average of the three marks?", "(b) Quelle formule donne la moyenne des trois notes ?", ["=AVERAGE(B2:D2)", "=SUM(B2:D2)", "=MAX(B2:D2)", "=COUNT(B2:D2)"], 0,
          ["=AVERAGE(B2:D2) computes the mean."], ["=AVERAGE(B2:D2) calcule la moyenne."]),
        es(2, "(c) Describe two advantages of using a spreadsheet instead of a paper register to manage marks.", "(c) Décris deux avantages du tableur par rapport à un registre papier pour gérer les notes.", ess(4, 2, 2),
          ["For example automatic calculation, easy sorting and correction, charts."],
          ["Par exemple calcul automatique, tri et correction faciles, graphiques."]),
      ]),
    ])],
  }),
];

// ─── Geology (O Level, 3 sujets) ─────────────────────────────────────────────────────────────────────────────────
const O_GEOL: PaperSeed[] = [
  paper({
    id: "paper-gce_o-geol-1", exam: "GCE_O", subject: "GEOL", kind: "PAPER", durationMin: dur("GCE_O", "GEOL", 9, 0),
    titleEn: "GCE O Level – Geology Paper 1, model paper 1", titleFr: "GCE O Level – Géologie Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.GEOL.EARTH", "The Earth (3 marks)", "La Terre (3 points)", "", "", [
        m(1, "The outermost solid layer of the Earth is the:", "La couche solide la plus externe de la Terre est la :", ["crust", "mantle", "outer core", "inner core"], 0,
          "The crust is the outer solid layer.", "La croûte est la couche solide externe."),
        m(2, "The layer beneath the crust, made of hot semi-solid rock, is the:", "La couche sous la croûte, faite de roche chaude semi-solide, est le :", ["mantle", "core", "atmosphere", "soil"], 0,
          "The mantle lies below the crust.", "Le manteau se trouve sous la croûte."),
        m(1, "Mount Cameroon is an example of a feature formed by:", "Le mont Cameroun est un exemple de relief formé par :", ["volcanic activity", "river erosion", "wind only", "glaciers"], 0,
          "Mount Cameroon is a volcano.", "Le mont Cameroun est un volcan."),
      ]),
      B("GO.GEOL.ROCKS", "Rocks (3 marks)", "Les roches (3 points)", "", "", [
        m(2, "Rocks formed from cooled molten magma are:", "Les roches formées par le refroidissement du magma fondu sont :", ["igneous", "sedimentary", "metamorphic", "organic"], 0,
          "Cooled magma forms igneous rock.", "Le magma refroidi forme une roche magmatique (ignée)."),
        m(1, "Rocks formed from layers of deposited material are:", "Les roches formées par des couches de dépôts sont :", ["sedimentary", "igneous", "volcanic", "metamorphic only"], 0,
          "Deposited layers form sedimentary rock.", "Des couches de dépôts forment une roche sédimentaire."),
        m(1, "Rocks changed by heat and pressure are:", "Les roches transformées par la chaleur et la pression sont :", ["metamorphic", "sedimentary", "igneous", "loose"], 0,
          "Heat and pressure make metamorphic rock.", "Chaleur et pression forment une roche métamorphique."),
      ]),
      B("GO.GEOL.SURFACE", "Surface processes (3 marks)", "Processus de surface (3 points)", "", "", [
        m(1, "The breaking down of rock in place by weather is called:", "La désagrégation sur place de la roche par le climat s'appelle :", ["weathering", "erosion", "deposition", "eruption"], 0,
          "In-place breakdown is weathering.", "La désagrégation sur place est l'altération (weathering)."),
        m(2, "The removal and transport of broken rock by water or wind is:", "L'enlèvement et le transport de débris rocheux par l'eau ou le vent est l'/l' :", ["erosion", "weathering", "crystallisation", "folding"], 0,
          "Transport of material is erosion.", "Le transport des matériaux est l'érosion."),
        m(1, "Fertile soil forms mainly from the weathering of:", "Un sol fertile se forme surtout par l'altération de :", ["rock", "plastic", "metal", "glass"], 0,
          "Soil comes largely from weathered rock.", "Le sol provient en grande partie de roche altérée."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-geol-2", exam: "GCE_O", subject: "GEOL", kind: "PAPER", durationMin: dur("GCE_O", "GEOL", 9, 0),
    titleEn: "GCE O Level – Geology Paper 1, model paper 2", titleFr: "GCE O Level – Géologie Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.GEOL.STRUCT", "Earth structures (3 marks)", "Structures terrestres (3 points)", "", "", [
        m(2, "A bend in rock layers caused by compression is a:", "Un pli des couches rocheuses dû à la compression est un :", ["fold", "fault", "crystal", "fossil"], 0,
          "Compression bends layers into folds.", "La compression plie les couches en plis."),
        m(1, "A crack along which rocks have moved is a:", "Une cassure le long de laquelle les roches se sont déplacées est une :", ["fault", "fold", "vein", "pore"], 0,
          "Movement along a crack is a fault.", "Un déplacement le long d'une cassure est une faille."),
        m(1, "Earthquakes are caused mainly by sudden movement along:", "Les séismes sont causés surtout par un mouvement soudain le long de :", ["faults", "rivers", "beaches", "clouds"], 0,
          "Sudden fault movement causes earthquakes.", "Un mouvement soudain de faille cause les séismes."),
      ]),
      B("GO.GEOL.ROCKS", "Minerals (3 marks)", "Minéraux (3 points)", "", "", [
        m(2, "The hardest natural mineral, used as a reference, is:", "Le minéral naturel le plus dur, pris comme référence, est le :", ["diamond", "talc", "quartz", "gypsum"], 0,
          "Diamond is the hardest on Mohs' scale (10).", "Le diamant est le plus dur sur l'échelle de Mohs (10)."),
        m(1, "Limestone reacts with dilute acid by producing:", "Le calcaire réagit avec un acide dilué en dégageant :", ["carbon dioxide", "oxygen", "hydrogen", "nitrogen"], 0,
          "Carbonate rock gives off CO₂ with acid.", "Une roche carbonatée dégage du CO₂ avec un acide."),
        m(1, "A naturally occurring solid with a definite chemical composition is a:", "Un solide naturel à composition chimique définie est un :", ["mineral", "fossil", "soil", "gas"], 0,
          "Such a solid is a mineral.", "Un tel solide est un minéral."),
      ]),
      B("GO.GEOL.SURFACE", "Water and relief (3 marks)", "Eau et relief (3 points)", "", "", [
        m(2, "Underground water held in porous rock is called:", "L'eau souterraine contenue dans une roche poreuse s'appelle :", ["groundwater", "rainwater", "seawater only", "steam"], 0,
          "Water stored in rock pores is groundwater.", "L'eau stockée dans les pores de la roche est l'eau souterraine."),
        m(1, "A valley is most often carved out by a:", "Une vallée est le plus souvent creusée par un :", ["river", "cloud", "wind only", "lake"], 0,
          "Rivers carve valleys.", "Les cours d'eau creusent les vallées."),
        m(1, "The wearing away of soil by heavy rain on bare slopes is:", "L'arrachement du sol par de fortes pluies sur des pentes nues est l' :", ["soil erosion", "deposition", "folding", "faulting"], 0,
          "Rain removing soil is soil erosion.", "La pluie qui emporte le sol est l'érosion des sols."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-geol-3", exam: "GCE_O", subject: "GEOL", kind: "PAPER", durationMin: dur("GCE_O", "GEOL", 0, 2),
    titleEn: "GCE O Level – Geology Paper 2, model paper 3", titleFr: "GCE O Level – Géologie Paper 2, sujet type 3",
    parts: [p2([
      B("GO.GEOL.ROCKS", "Question 1 – The rock cycle (20 marks)", "Question 1 – Le cycle des roches (20 points)", "", "", [
        es(2, "(a) Name the three main types of rock and explain how each is formed.", "(a) Nomme les trois grands types de roches et explique la formation de chacun.", sci(7, 3, 2),
          ["Igneous (cooled magma), sedimentary (deposited layers), metamorphic (heat and pressure)."],
          ["Magmatiques (magma refroidi), sédimentaires (couches déposées), métamorphiques (chaleur et pression)."]),
        es(2, "(b) Explain how an igneous rock can become a sedimentary rock over time.", "(b) Explique comment une roche magmatique peut devenir une roche sédimentaire avec le temps.", sci(4, 2, 2),
          ["Weathering and erosion break it into sediment, which is deposited and compacted."],
          ["L'altération et l'érosion la réduisent en sédiments, déposés puis compactés."]),
      ]),
    ])],
  }),
];

// ─── Food and Nutrition (O Level, 3 sujets) ──────────────────────────────────────────────────────────────────────
const O_NUTR: PaperSeed[] = [
  paper({
    id: "paper-gce_o-nutr-1", exam: "GCE_O", subject: "NUTR", kind: "PAPER", durationMin: dur("GCE_O", "NUTR", 9, 0),
    titleEn: "GCE O Level – Food and Nutrition Paper 1, model paper 1", titleFr: "GCE O Level – Alimentation et nutrition Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GO.NUTR.NUTRIENTS", "Nutrients (3 marks)", "Nutriments (3 points)", "", "", [
        m(1, "Which nutrient is the body's main source of energy?", "Quel nutriment est la principale source d'énergie du corps ?", ["carbohydrates", "vitamins", "minerals", "water"], 0,
          "Carbohydrates are the main energy source.", "Les glucides sont la principale source d'énergie."),
        m(2, "Which nutrient is needed mainly for growth and repair of body tissues?", "Quel nutriment sert surtout à la croissance et à la réparation des tissus ?", ["protein", "fat", "sugar", "fibre"], 0,
          "Protein builds and repairs tissue.", "Les protéines bâtissent et réparent les tissus."),
        m(1, "A good local source of protein in Cameroon is:", "Une bonne source locale de protéines au Cameroun est :", ["beans (koki)", "palm oil", "sugar", "salt"], 0,
          "Beans are a protein-rich local food.", "Les haricots sont un aliment local riche en protéines."),
      ]),
      B("GO.NUTR.MALNUTRITION", "Malnutrition (3 marks)", "Malnutrition (3 points)", "", "", [
        m(2, "A disease caused by severe lack of protein in children is:", "Une maladie causée par un grave manque de protéines chez l'enfant est le :", ["kwashiorkor", "scurvy", "goitre", "anaemia"], 0,
          "Severe protein lack causes kwashiorkor.", "Un grave manque de protéines cause le kwashiorkor."),
        m(1, "A lack of vitamin C causes:", "Un manque de vitamine C provoque le :", ["scurvy", "rickets", "night blindness", "goitre"], 0,
          "Vitamin C deficiency causes scurvy.", "La carence en vitamine C provoque le scorbut."),
        m(1, "A lack of iron in the diet can cause:", "Un manque de fer dans l'alimentation peut provoquer l' :", ["anaemia", "diabetes", "obesity", "rickets"], 0,
          "Iron deficiency causes anaemia.", "La carence en fer provoque l'anémie."),
      ]),
      B("GO.NUTR.HYGIENE", "Food hygiene (3 marks)", "Hygiène alimentaire (3 points)", "", "", [
        m(1, "Washing hands before cooking helps to prevent:", "Se laver les mains avant de cuisiner aide à éviter :", ["food contamination", "cooking", "digestion", "hunger"], 0,
          "Clean hands prevent contamination.", "Des mains propres évitent la contamination."),
        m(2, "Storing cooked food in a cool place slows the growth of:", "Conserver un plat cuit au frais ralentit la croissance des :", ["bacteria", "vitamins", "minerals", "proteins"], 0,
          "Cold storage slows bacterial growth.", "Le froid ralentit la croissance des bactéries."),
        m(1, "Boiling drinking water helps to:", "Faire bouillir l'eau de boisson permet de :", ["kill germs", "add vitamins", "add minerals", "add sugar"], 0,
          "Boiling kills harmful germs.", "L'ébullition tue les germes nuisibles."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-nutr-2", exam: "GCE_O", subject: "NUTR", kind: "PAPER", durationMin: dur("GCE_O", "NUTR", 9, 0),
    titleEn: "GCE O Level – Food and Nutrition Paper 1, model paper 2", titleFr: "GCE O Level – Alimentation et nutrition Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GO.NUTR.COOKING", "Cooking methods (3 marks)", "Méthodes de cuisson (3 points)", "", "", [
        m(2, "Which cooking method uses hot water and keeps little fat?", "Quelle méthode de cuisson utilise de l'eau chaude et garde peu de gras ?", ["boiling", "frying", "grilling", "roasting"], 0,
          "Boiling uses water and adds no fat.", "L'ébullition utilise l'eau et n'ajoute pas de gras."),
        m(1, "Overcooking vegetables in a lot of water mainly destroys:", "Trop cuire les légumes dans beaucoup d'eau détruit surtout les :", ["vitamins", "minerals only", "proteins only", "fibre only"], 0,
          "Prolonged boiling destroys heat-sensitive vitamins.", "Une cuisson prolongée détruit les vitamines sensibles à la chaleur."),
        m(1, "Frying food in oil increases its content of:", "Frire un aliment dans l'huile augmente sa teneur en :", ["fat", "water", "fibre", "vitamin C"], 0,
          "Frying adds fat (oil) to the food.", "La friture ajoute du gras (huile) à l'aliment."),
      ]),
      B("GO.NUTR.NUTRIENTS", "A balanced diet (3 marks)", "Un régime équilibré (3 points)", "", "", [
        m(2, "A balanced diet contains:", "Un régime équilibré contient :", ["all nutrients in the right amounts", "only carbohydrates", "only protein", "only water"], 0,
          "A balanced diet has all nutrients in correct proportions.", "Un régime équilibré a tous les nutriments en bonnes proportions."),
        m(1, "Fruits and vegetables are an important source of:", "Les fruits et légumes sont une source importante de :", ["vitamins and fibre", "fat only", "protein only", "salt"], 0,
          "They supply vitamins and fibre.", "Ils fournissent des vitamines et des fibres."),
        m(1, "Which drink is the healthiest to quench thirst?", "Quelle boisson est la plus saine pour étancher la soif ?", ["clean water", "sugary soda", "strong coffee", "alcohol"], 0,
          "Clean water is the healthiest choice.", "L'eau propre est le choix le plus sain."),
      ]),
      B("GO.NUTR.MALNUTRITION", "Diet and health (3 marks)", "Alimentation et santé (3 points)", "", "", [
        m(2, "Eating too much fatty and sugary food can lead to:", "Manger trop d'aliments gras et sucrés peut mener à l' :", ["obesity", "scurvy", "night blindness", "goitre"], 0,
          "Excess fat and sugar can cause obesity.", "L'excès de gras et de sucre peut causer l'obésité."),
        m(1, "A lack of iodine in the diet can cause:", "Un manque d'iode dans l'alimentation peut provoquer le :", ["goitre", "scurvy", "rickets", "anaemia"], 0,
          "Iodine deficiency causes goitre.", "La carence en iode provoque le goitre."),
        m(1, "Pregnant women especially need enough:", "Les femmes enceintes ont particulièrement besoin de :", ["iron and folate", "sugar", "salt", "fat only"], 0,
          "Iron and folate are important in pregnancy.", "Le fer et l'acide folique sont importants en grossesse."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_o-nutr-3", exam: "GCE_O", subject: "NUTR", kind: "PAPER", durationMin: dur("GCE_O", "NUTR", 0, 2),
    titleEn: "GCE O Level – Food and Nutrition Paper 2, model paper 3", titleFr: "GCE O Level – Alimentation et nutrition Paper 2, sujet type 3",
    parts: [p2([
      B("GO.NUTR.NUTRIENTS", "Question 1 – Planning a meal (20 marks)", "Question 1 – Composer un repas (20 points)",
        "A mother in Bamenda wants to prepare a balanced midday meal for her school-age children using local foods.", "Une mère de Bamenda veut préparer un repas de midi équilibré pour ses enfants d'âge scolaire avec des aliments locaux.", [
        es(2, "(a) Suggest a balanced meal and name the main nutrient each dish provides.", "(a) Propose un repas équilibré et nomme le principal nutriment apporté par chaque plat.", sci(6, 2, 2),
          ["For example a staple (energy), beans or fish (protein), vegetables (vitamins), fruit."],
          ["Par exemple un féculent (énergie), haricots ou poisson (protéines), légumes (vitamines), un fruit."]),
        es(3, "(b) Explain three ways the mother can keep the food safe and hygienic.", "(b) Explique trois façons pour la mère de garder les aliments sains et hygiéniques.", sci(4, 2, 2),
          ["For example wash hands and produce, cook thoroughly, store cooked food cool and covered."],
          ["Par exemple se laver les mains et les aliments, bien cuire, conserver au frais et couvert."]),
      ]),
    ])],
  }),
];

// ─── English Language (A Level, 3 sujets) ────────────────────────────────────────────────────────────────────────
const A_ANG: PaperSeed[] = [
  paper({
    id: "paper-gce_a-ang-1", exam: "GCE_A", subject: "ANG", kind: "PAPER", durationMin: dur("GCE_A", "ANG", 10, 0),
    titleEn: "GCE A Level – English Language Paper 1, model paper 1", titleFr: "GCE A Level – Anglais Paper 1, sujet type 1",
    parts: [p1(10, [
      B("GA.ANG.GRAMMAR", "Advanced grammar (4 marks)", "Grammaire avancée (4 points)", "", "", [
        m(2, "Choose the correct form: 'If I ___ richer, I would build a school.'", "Choisis la forme correcte : « If I ___ richer, I would build a school. »", ["were", "was", "am", "will be"], 0,
          "The second conditional uses 'were' for all persons.", "Le conditionnel type 2 emploie « were » à toutes les personnes."),
        m(2, "Identify the correctly punctuated sentence.", "Identifie la phrase correctement ponctuée.", ["He asked, \"Where are you going?\"", "He asked \"where are you going\"?", "He asked, where are you going?", "He asked; \"Where are you going\""], 0,
          "Direct speech needs a comma and quotation marks around the question.", "Le discours direct demande une virgule et des guillemets autour de la question."),
        m(1, "'Hardly ___ he arrived when the rain started.'", "« Hardly ___ he arrived when the rain started. »", ["had", "has", "did", "was"], 0,
          "Inversion after 'hardly' uses the past perfect 'had'.", "L'inversion après « hardly » emploie le plus-que-parfait « had »."),
        m(1, "Choose the sentence in the passive voice.", "Choisis la phrase à la voix passive.", ["The letter was written by Paul.", "Paul wrote the letter.", "Paul is writing a letter.", "Paul writes letters."], 0,
          "'was written by' marks the passive.", "« was written by » marque le passif."),
      ]),
      B("GA.ANG.VOCAB", "Vocabulary and register (3 marks)", "Vocabulaire et registre (3 points)", "", "", [
        m(2, "Choose the word closest in meaning to 'meticulous'.", "Choisis le mot le plus proche de « meticulous ».", ["careful", "careless", "quick", "loud"], 0,
          "'meticulous' means very careful.", "« meticulous » = très soigneux."),
        m(1, "Which word is most formal?", "Quel mot est le plus formel ?", ["commence", "start", "kick off", "get going"], 0,
          "'commence' is the formal register.", "« commence » relève du registre formel."),
        m(1, "Choose the correct word: 'Their argument had little ___ on the decision.'", "Choisis le mot correct : « Their argument had little ___ on the decision. »", ["effect", "affect", "effects", "affecting"], 0,
          "The noun is 'effect'.", "Le nom est « effect »."),
      ]),
      B("GA.ANG.SUMMARY", "Comprehension and summary (3 marks)", "Compréhension et résumé (3 points)",
        "Read this idea: 'Although social media connects people across distances, it can also spread false information quickly and harm mental health.'", "Lis cette idée : « Bien que les réseaux sociaux relient les gens à distance, ils peuvent aussi répandre vite de fausses informations et nuire à la santé mentale. »", [
        m(2, "Which statement best summarises the idea above?", "Quel énoncé résume le mieux l'idée ci-dessus ?", ["Social media has both benefits and dangers.", "Social media is entirely harmful.", "Social media only connects people.", "Social media spreads only truth."], 0,
          "The idea balances a benefit against two dangers.", "L'idée oppose un bénéfice à deux dangers."),
        m(1, "The word 'although' at the start signals that two ideas are being:", "Le mot « although » au début signale que deux idées sont :", ["contrasted", "added", "repeated", "listed in time order"], 0,
          "'Although' introduces a contrast.", "« Although » introduit un contraste."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-ang-2", exam: "GCE_A", subject: "ANG", kind: "PAPER", durationMin: dur("GCE_A", "ANG", 10, 0),
    titleEn: "GCE A Level – English Language Paper 1, model paper 2", titleFr: "GCE A Level – Anglais Paper 1, sujet type 2",
    parts: [p1(10, [
      B("GA.ANG.GRAMMAR", "Error identification (4 marks)", "Repérage d'erreurs (4 points)", "Choose the option that corrects the sentence.", "Choisis l'option qui corrige la phrase.", [
        m(2, "'Neither of the answers are correct.' The correct verb is:", "« Neither of the answers are correct. » Le verbe correct est :", ["is", "are", "were", "be"], 0,
          "'Neither' is singular: 'is'.", "« Neither » est singulier : « is »."),
        m(1, "'She is more taller than her sister.' The correct form is:", "« She is more taller than her sister. » La forme correcte est :", ["taller", "more taller", "most tall", "tallest"], 0,
          "'taller' is already comparative; drop 'more'.", "« taller » est déjà comparatif ; on enlève « more »."),
        m(1, "'I look forward to ___ from you.' The correct form is:", "« I look forward to ___ from you. » La forme correcte est :", ["hearing", "hear", "heard", "be hearing"], 0,
          "'look forward to' takes the -ing form.", "« look forward to » prend la forme en -ing."),
        m(2, "'The committee have made its decision.' The consistent correct version is:", "« The committee have made its decision. » La version cohérente correcte est :", ["The committee has made its decision.", "The committee have made their decision only", "The committee is make its decision", "The committee has made their decision"], 0,
          "Treat 'committee' as singular throughout: 'has … its'.", "Traiter « committee » comme singulier partout : « has … its »."),
      ]),
      B("GA.ANG.VOCAB", "Idiom and usage (3 marks)", "Idiomes et usage (3 points)", "", "", [
        m(2, "'To let the cat out of the bag' means to:", "« To let the cat out of the bag » signifie :", ["reveal a secret", "buy an animal", "make a mistake", "run away"], 0,
          "The idiom means to reveal a secret.", "L'idiome signifie révéler un secret."),
        m(1, "Choose the correct preposition: 'He is interested ___ chemistry.'", "Choisis la préposition correcte : « He is interested ___ chemistry. »", ["in", "on", "at", "for"], 0,
          "'interested in' is fixed.", "« interested in » est figé."),
        m(1, "Choose the word that completes: 'Her explanation was clear and ___.'", "Choisis le mot qui complète : « Her explanation was clear and ___. »", ["concise", "concisely", "conciseness", "concising"], 0,
          "An adjective is needed: 'concise'.", "Il faut un adjectif : « concise »."),
      ]),
      B("GA.ANG.SPEECH", "Speech and rhetoric (3 marks)", "Discours et rhétorique (3 points)", "", "", [
        m(2, "Repeating a phrase at the start of successive sentences for effect is:", "Répéter une expression au début de phrases successives pour l'effet est :", ["anaphora", "a simile", "a pun", "an acronym"], 0,
          "Repetition at the start of clauses is anaphora.", "La répétition en tête de propositions est l'anaphore."),
        m(1, "A speaker's trustworthiness as a means of persuasion is called:", "La crédibilité de l'orateur comme moyen de persuasion s'appelle :", ["ethos", "pathos", "logos", "irony"], 0,
          "Appeal through credibility is ethos.", "L'appel par la crédibilité est l'ethos."),
        m(1, "Persuasion through appeal to the audience's emotions is:", "La persuasion par l'appel aux émotions de l'auditoire est :", ["pathos", "ethos", "logos", "syntax"], 0,
          "Emotional appeal is pathos.", "L'appel émotionnel est le pathos."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-ang-3", exam: "GCE_A", subject: "ANG", kind: "PAPER", durationMin: dur("GCE_A", "ANG", 0, 2),
    titleEn: "GCE A Level – English Language Paper 2, model paper 3", titleFr: "GCE A Level – Anglais Paper 2, sujet type 3",
    parts: [p2([
      B("GA.ANG.COMPOSITION", "Essay (25 marks)", "Dissertation (25 points)", "", "", [
        es(3, "Write an argumentative essay (about 400 words) on the topic: 'The use of English and French as official languages is an advantage for Cameroon.' Argue for or against and support your view.", "Rédige en anglais une dissertation argumentative (environ 400 mots) sur le sujet : « L'usage de l'anglais et du français comme langues officielles est un atout pour le Cameroun. » Défends une position pour ou contre.", ess(12, 8, 5),
          ["State a clear thesis.", "Develop at least three arguments with Cameroonian examples.", "Maintain formal register and a logical structure; conclude clearly."],
          ["Énonce une thèse claire.", "Développe au moins trois arguments avec des exemples camerounais.", "Garde un registre formel et une structure logique ; conclus nettement."]),
      ]),
    ])],
  }),
];

// ─── Literature in English (A Level, 3 sujets) ───────────────────────────────────────────────────────────────────
const A_LIT: PaperSeed[] = [
  paper({
    id: "paper-gce_a-lit-1", exam: "GCE_A", subject: "LIT", kind: "PAPER", durationMin: dur("GCE_A", "LIT", 9, 0),
    titleEn: "GCE A Level – Literature in English Paper 1, model paper 1", titleFr: "GCE A Level – Littérature anglaise Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.LIT.TERMS", "Critical terms (3 marks)", "Termes critiques (3 points)", "", "", [
        m(2, "The attitude a writer takes towards their subject is the work's:", "L'attitude qu'un auteur adopte envers son sujet est le ___ de l'œuvre :", ["tone", "plot", "setting", "metre"], 0,
          "The writer's attitude is the tone.", "L'attitude de l'auteur est le ton."),
        m(1, "A recurring image or idea in a work is a:", "Une image ou idée récurrente dans une œuvre est un :", ["motif", "stanza", "couplet", "preface"], 0,
          "A recurring element is a motif.", "Un élément récurrent est un motif."),
        m(1, "Placing two contrasting ideas side by side is:", "Placer côte à côte deux idées opposées est une :", ["juxtaposition", "alliteration", "rhyme", "metre"], 0,
          "Setting contrasts side by side is juxtaposition.", "Opposer deux idées côte à côte est une juxtaposition."),
      ]),
      B("GA.LIT.POETRY", "Poetry analysis (3 marks)", "Analyse poétique (3 points)", "", "", [
        m(2, "A fourteen-line poem with a fixed rhyme scheme is a:", "Un poème de quatorze vers à schéma de rimes fixe est un :", ["sonnet", "ballad", "ode", "haiku"], 0,
          "A 14-line fixed-form poem is a sonnet.", "Un poème de 14 vers à forme fixe est un sonnet."),
        m(1, "The continuation of a sentence beyond the end of a line of verse is:", "La continuation d'une phrase au-delà de la fin d'un vers est l' :", ["enjambment", "caesura", "refrain", "rhyme"], 0,
          "Running a sentence over the line break is enjambment.", "Poursuivre la phrase au-delà du vers est l'enjambement."),
        m(1, "An extended comparison developed throughout a poem is a(n):", "Une comparaison filée développée tout au long d'un poème est une :", ["extended metaphor", "simile", "pun", "acronym"], 0,
          "A comparison sustained throughout is an extended metaphor.", "Une comparaison soutenue tout du long est une métaphore filée."),
      ]),
      B("GA.LIT.AFRICAN_DRAMA", "African drama (3 marks)", "Théâtre africain (3 points)", "", "", [
        m(2, "African drama often uses the community voice through the device of the:", "Le théâtre africain emploie souvent la voix de la communauté par le procédé du :", ["chorus", "soliloquy only", "footnote", "index"], 0,
          "A chorus can voice the community.", "Un chœur peut porter la voix de la communauté."),
        m(1, "A play that ends in the downfall of its main character is a:", "Une pièce qui se termine par la chute de son personnage principal est une :", ["tragedy", "comedy", "farce", "sonnet"], 0,
          "A downfall ending marks tragedy.", "Une fin par la chute marque la tragédie."),
        m(1, "Much African drama draws on oral tradition such as:", "Une grande part du théâtre africain puise dans la tradition orale comme :", ["proverbs and folktales", "spreadsheets", "legal codes", "road maps"], 0,
          "Proverbs and folktales feed African drama.", "Proverbes et contes nourrissent le théâtre africain."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-lit-2", exam: "GCE_A", subject: "LIT", kind: "PAPER", durationMin: dur("GCE_A", "LIT", 9, 0),
    titleEn: "GCE A Level – Literature in English Paper 1, model paper 2", titleFr: "GCE A Level – Littérature anglaise Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.LIT.1984", "The dystopian novel (3 marks)", "Le roman dystopique (3 points)", "The questions below concern a dystopian novel about a society under total surveillance.", "Les questions ci-dessous portent sur un roman dystopique décrivant une société sous surveillance totale.", [
        m(2, "A novel that imagines a frightening, oppressive future society is a:", "Un roman qui imagine une société future effrayante et oppressive est une :", ["dystopia", "utopia", "comedy", "memoir"], 0,
          "A grim imagined future is a dystopia.", "Un avenir sombre imaginé est une dystopie."),
        m(1, "Constant watching of citizens by the state is called:", "La surveillance constante des citoyens par l'État s'appelle la :", ["surveillance", "liberation", "comedy", "satire"], 0,
          "State watching of citizens is surveillance.", "La surveillance par l'État des citoyens est la surveillance."),
        m(1, "The deliberate control of language to limit thought in such a novel is a kind of:", "Le contrôle délibéré de la langue pour limiter la pensée dans un tel roman est une forme de :", ["propaganda", "poetry", "dialogue", "rhyme"], 0,
          "Controlling language to control thought is propaganda.", "Contrôler la langue pour contrôler la pensée est de la propagande."),
      ]),
      B("GA.LIT.CORIOLANUS", "Shakespearean tragedy (3 marks)", "Tragédie shakespearienne (3 points)", "", "", [
        m(2, "In a Shakespearean tragedy of pride, the hero's downfall is driven by excessive:", "Dans une tragédie shakespearienne de l'orgueil, la chute du héros est causée par un excès de :", ["pride", "humility", "patience", "kindness"], 0,
          "Excessive pride (hubris) drives the downfall.", "L'excès d'orgueil (hubris) cause la chute."),
        m(1, "A play set among the politics of ancient Rome belongs to Shakespeare's:", "Une pièce située dans la politique de la Rome antique appartient aux pièces ___ de Shakespeare :", ["Roman plays", "comedies", "sonnets", "histories of England"], 0,
          "Such a play is one of his Roman plays.", "Une telle pièce est une de ses pièces romaines."),
        m(1, "The crowd or common people in such a play are often called the:", "La foule ou le peuple dans une telle pièce sont souvent appelés les :", ["plebeians", "nobles", "senators", "soldiers"], 0,
          "The common people are the plebeians.", "Le peuple est désigné par les plébéiens."),
      ]),
      B("GA.LIT.TERMS", "Form and structure (3 marks)", "Forme et structure (3 points)", "", "", [
        m(2, "A subplot is best described as a:", "Une intrigue secondaire se décrit le mieux comme une :", ["secondary story alongside the main plot", "list of characters", "poem's rhyme scheme", "stage direction"], 0,
          "A subplot runs alongside the main plot.", "Une intrigue secondaire accompagne l'intrigue principale."),
        m(1, "The turning point of a plot is the:", "Le point de bascule d'une intrigue est le :", ["climax", "prologue", "setting", "epilogue"], 0,
          "The highest point of tension is the climax.", "Le sommet de tension est le point culminant (climax)."),
        m(1, "Hints early in a work about what will happen later are called:", "Les indices donnés tôt dans une œuvre sur ce qui arrivera plus tard sont :", ["foreshadowing", "flashback", "rhyme", "setting"], 0,
          "Early hints of later events are foreshadowing.", "Les indices précoces d'événements à venir sont une prolepse (foreshadowing)."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-lit-3", exam: "GCE_A", subject: "LIT", kind: "PAPER", durationMin: dur("GCE_A", "LIT", 0, 2),
    titleEn: "GCE A Level – Literature in English Paper 2, model paper 3", titleFr: "GCE A Level – Littérature anglaise Paper 2, sujet type 3",
    parts: [p2([
      B("GA.LIT.AFRICAN_DRAMA", "Essay – a play you have studied (25 marks)", "Dissertation – une pièce étudiée (25 points)", "", "", [
        es(3, "Choose an African play you have studied. Discuss how the playwright uses conflict to explore an important theme, supporting your answer with details from the text.", "Choisis une pièce africaine étudiée. Montre comment le dramaturge utilise le conflit pour explorer un thème important, en appuyant ta réponse sur des détails du texte.", ess(12, 8, 5),
          ["Name the play and playwright.", "Identify the central conflict and the theme it develops.", "Use specific scenes or quotations; organise the argument and conclude."],
          ["Nomme la pièce et le dramaturge.", "Identifie le conflit central et le thème qu'il développe.", "Utilise des scènes ou citations précises ; organise l'argumentation et conclus."]),
      ]),
    ])],
  }),
];

// ─── French (A Level, 3 sujets) ──────────────────────────────────────────────────────────────────────────────────
const A_FR: PaperSeed[] = [
  paper({
    id: "paper-gce_a-fr-1", exam: "GCE_A", subject: "FR", kind: "PAPER", durationMin: dur("GCE_A", "FR", 9, 0),
    titleEn: "GCE A Level – French Paper 1, model paper 1", titleFr: "GCE A Level – Français Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.FR.GRAMMAIRE", "Advanced grammar (3 marks)", "Grammaire avancée (3 points)", "Choose the correct French form.", "Choisis la forme française correcte.", [
        m(2, "Il faut que tu ___ (finir) tes devoirs.", "Il faut que tu ___ (finir) tes devoirs.", ["finisses", "finis", "finiras", "finissais"], 0,
          "'Il faut que' triggers the subjunctive: 'finisses'.", "« Il faut que » exige le subjonctif : « finisses »."),
        m(1, "Je doute qu'il ___ (venir) demain.", "Je doute qu'il ___ (venir) demain.", ["vienne", "vient", "viendra", "venait"], 0,
          "'douter que' takes the subjunctive: 'vienne'.", "« douter que » prend le subjonctif : « vienne »."),
        m(2, "Si j'avais su, je ___ (venir).", "Si j'avais su, je ___ (venir).", ["serais venu", "viendrais", "venais", "suis venu"], 0,
          "Third conditional: plus-que-parfait + conditionnel passé: 'serais venu'.", "Conditionnel passé : plus-que-parfait + conditionnel passé : « serais venu »."),
      ]),
      B("GA.FR.VERSIFICATION", "Versification (3 marks)", "Versification (3 points)", "", "", [
        m(2, "Un vers de douze syllabes s'appelle un :", "Un vers de douze syllabes s'appelle un :", ["alexandrin", "octosyllabe", "décasyllabe", "sonnet"], 0,
          "A twelve-syllable line is an alexandrine.", "Un vers de douze syllabes est un alexandrin."),
        m(1, "La répétition de sons voyelles dans un vers est une :", "La répétition de sons voyelles dans un vers est une :", ["assonance", "allitération", "césure", "rime"], 0,
          "Repeated vowel sounds form assonance.", "La répétition de voyelles forme l'assonance."),
        m(1, "La pause à l'intérieur d'un vers s'appelle la :", "La pause à l'intérieur d'un vers s'appelle la :", ["césure", "strophe", "rime", "syllabe"], 0,
          "The internal pause is the caesura.", "La pause interne est la césure."),
      ]),
      B("GA.FR.STYLISTIQUE", "Stylistics (3 marks)", "Stylistique (3 points)", "", "", [
        m(2, "« La ville dormait » attribue une action humaine à une chose : c'est une :", "« La ville dormait » attribue une action humaine à une chose : c'est une :", ["personnification", "comparaison", "litote", "hyperbole"], 0,
          "Giving human action to a thing is personification.", "Attribuer une action humaine à une chose est une personnification."),
        m(1, "« Il n'est pas méchant » pour dire « il est gentil » est une :", "« Il n'est pas méchant » pour dire « il est gentil » est une :", ["litote", "hyperbole", "métaphore", "allitération"], 0,
          "Understatement that affirms by denying the opposite is litotes.", "Affirmer en niant le contraire est une litote."),
        m(1, "Une exagération comme « mourir de rire » est une :", "Une exagération comme « mourir de rire » est une :", ["hyperbole", "litote", "césure", "assonance"], 0,
          "Deliberate exaggeration is hyperbole.", "Une exagération volontaire est une hyperbole."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-fr-2", exam: "GCE_A", subject: "FR", kind: "PAPER", durationMin: dur("GCE_A", "FR", 9, 0),
    titleEn: "GCE A Level – French Paper 1, model paper 2", titleFr: "GCE A Level – Français Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.FR.OEUVRES", "Literary works (3 marks)", "Œuvres littéraires (3 points)", "", "", [
        m(2, "Un récit en prose, long et imaginaire, aux nombreux personnages, est un :", "Un récit en prose, long et imaginaire, aux nombreux personnages, est un :", ["roman", "poème", "sonnet", "essai"], 0,
          "A long prose narrative is a novel.", "Un long récit en prose est un roman."),
        m(1, "Une pièce de théâtre qui finit mal pour le héros est une :", "Une pièce de théâtre qui finit mal pour le héros est une :", ["tragédie", "comédie", "fable", "ode"], 0,
          "A play ending in the hero's ruin is a tragedy.", "Une pièce finissant par la ruine du héros est une tragédie."),
        m(1, "L'auteur qui raconte sa propre vie écrit une :", "L'auteur qui raconte sa propre vie écrit une :", ["autobiographie", "biographie", "nouvelle", "fable"], 0,
          "Telling one's own life is autobiography.", "Raconter sa propre vie est une autobiographie."),
      ]),
      B("GA.FR.GRAMMAIRE", "Syntax (3 marks)", "Syntaxe (3 points)", "", "", [
        m(2, "Dans « Le livre que j'ai lu est intéressant », « que j'ai lu » est une :", "Dans « Le livre que j'ai lu est intéressant », « que j'ai lu » est une :", ["proposition subordonnée relative", "proposition principale", "phrase simple", "apostrophe"], 0,
          "'que j'ai lu' is a relative subordinate clause.", "« que j'ai lu » est une subordonnée relative."),
        m(1, "« Bien qu'il pleuve, nous sortons. » « Bien que » introduit une idée de :", "« Bien qu'il pleuve, nous sortons. » « Bien que » introduit une idée de :", ["concession", "cause", "but", "temps"], 0,
          "'bien que' expresses concession.", "« bien que » exprime la concession."),
        m(1, "Transforme à la voix passive : « Le chat mange la souris. »", "Transforme à la voix passive : « Le chat mange la souris. »", ["La souris est mangée par le chat.", "Le chat est mangé par la souris.", "La souris mange le chat.", "Le chat mangeait la souris."], 0,
          "Passive: object becomes subject with 'être' + participle.", "Passif : l'objet devient sujet avec « être » + participe."),
      ]),
      B("GA.FR.STYLISTIQUE", "Figures of speech (3 marks)", "Figures de style (3 points)", "", "", [
        m(2, "« Cet homme est un lion au combat » est une :", "« Cet homme est un lion au combat » est une :", ["métaphore", "comparaison", "litote", "césure"], 0,
          "An implicit comparison without 'comme' is a metaphor.", "Une comparaison implicite sans « comme » est une métaphore."),
        m(1, "« Il est fort comme un bœuf » est une :", "« Il est fort comme un bœuf » est une :", ["comparaison", "métaphore", "hyperbole", "litote"], 0,
          "A comparison with 'comme' is a simile (comparaison).", "Une comparaison avec « comme » est une comparaison."),
        m(1, "Répéter un mot en début de phrases successives est une :", "Répéter un mot en début de phrases successives est une :", ["anaphore", "assonance", "césure", "rime"], 0,
          "Repetition at the start of clauses is anaphora.", "La répétition en tête de phrases est l'anaphore."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-fr-3", exam: "GCE_A", subject: "FR", kind: "PAPER", durationMin: dur("GCE_A", "FR", 0, 2),
    titleEn: "GCE A Level – French Paper 2, model paper 3", titleFr: "GCE A Level – Français Paper 2, sujet type 3",
    parts: [p2([
      B("GA.FR.DISSERT_TRAD", "Dissertation (25 marks)", "Dissertation (25 points)", "", "", [
        es(3, "Traite le sujet suivant en français (environ 350 mots) : « La lecture des œuvres littéraires est-elle encore utile aux jeunes d'aujourd'hui ? » Développe une thèse, une antithèse et une synthèse.", "Traite le sujet suivant en français (environ 350 mots) : « La lecture des œuvres littéraires est-elle encore utile aux jeunes d'aujourd'hui ? » Développe une thèse, une antithèse et une synthèse.", ess(12, 8, 5),
          ["Write in correct, formal French, about 350 words.", "Structure: introduction, thesis, antithesis, synthesis, conclusion.", "Use literary examples and check grammar and spelling."],
          ["Écris en français correct et soutenu, environ 350 mots.", "Plan : introduction, thèse, antithèse, synthèse, conclusion.", "Appuie-toi sur des exemples littéraires ; vérifie grammaire et orthographe."]),
      ]),
    ])],
  }),
];

// ─── Economics (A Level, 3 sujets) ───────────────────────────────────────────────────────────────────────────────
const A_ECO: PaperSeed[] = [
  paper({
    id: "paper-gce_a-eco-1", exam: "GCE_A", subject: "ECO", kind: "PAPER", durationMin: dur("GCE_A", "ECO", 9, 0),
    titleEn: "GCE A Level – Economics Paper 1, model paper 1", titleFr: "GCE A Level – Économie Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.ECO.SCARCITY", "Scarcity and choice (3 marks)", "Rareté et choix (3 points)", "", "", [
        m(1, "The fundamental economic problem is one of:", "Le problème économique fondamental est celui de la :", ["scarcity", "abundance", "inflation", "unemployment"], 0,
          "Limited resources against unlimited wants: scarcity.", "Ressources limitées face à des besoins illimités : la rareté."),
        m(2, "A curve showing the maximum combinations of two goods an economy can produce is the:", "La courbe montrant les combinaisons maximales de deux biens qu'une économie peut produire est la :", ["production possibility frontier", "demand curve", "Lorenz curve", "Phillips curve"], 0,
          "That curve is the production possibility frontier (PPF).", "Cette courbe est la frontière des possibilités de production (FPP)."),
        m(1, "The value of the best alternative forgone is the:", "La valeur de la meilleure solution sacrifiée est le :", ["opportunity cost", "sunk cost", "fixed cost", "average cost"], 0,
          "It is the opportunity cost.", "C'est le coût d'opportunité."),
      ]),
      B("GA.ECO.ELASTICITY", "Elasticity (3 marks)", "Élasticité (3 points)", "", "", [
        m(2, "If a 10 % price rise cuts quantity demanded by 20 %, demand is:", "Si une hausse de prix de 10 % réduit la quantité demandée de 20 %, la demande est :", ["elastic", "inelastic", "unitary", "perfectly inelastic"], 0,
          "PED = 20/10 = 2 > 1, so demand is elastic.", "PED = 20/10 = 2 > 1, donc la demande est élastique."),
        m(1, "Demand for a good with many close substitutes tends to be:", "La demande d'un bien ayant de nombreux substituts proches tend à être :", ["elastic", "inelastic", "fixed", "zero"], 0,
          "Many substitutes make demand elastic.", "De nombreux substituts rendent la demande élastique."),
        m(1, "Demand for basic food staples tends to be:", "La demande de denrées de base tend à être :", ["inelastic", "elastic", "unitary", "negative"], 0,
          "Necessities have inelastic demand.", "Les biens de première nécessité ont une demande inélastique."),
      ]),
      B("GA.ECO.MARKETS", "Market structures (3 marks)", "Structures de marché (3 points)", "", "", [
        m(2, "A market with a single seller is a:", "Un marché avec un seul vendeur est un :", ["monopoly", "perfect competition", "oligopoly", "duopoly"], 0,
          "One seller means a monopoly.", "Un seul vendeur signifie un monopole."),
        m(1, "A market dominated by a few large firms is an:", "Un marché dominé par quelques grandes entreprises est un :", ["oligopoly", "monopoly", "perfect competition", "monopsony"], 0,
          "A few dominant firms form an oligopoly.", "Quelques firmes dominantes forment un oligopole."),
        m(1, "In perfect competition, firms are:", "En concurrence parfaite, les entreprises sont :", ["price takers", "price makers", "monopolists", "subsidised"], 0,
          "Perfectly competitive firms are price takers.", "Les entreprises en concurrence parfaite sont preneuses de prix."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-eco-2", exam: "GCE_A", subject: "ECO", kind: "PAPER", durationMin: dur("GCE_A", "ECO", 9, 0),
    titleEn: "GCE A Level – Economics Paper 1, model paper 2", titleFr: "GCE A Level – Économie Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.ECO.NATIONAL_INCOME", "National income (3 marks)", "Revenu national (3 points)", "", "", [
        m(2, "The total value of goods and services produced within a country in a year is the:", "La valeur totale des biens et services produits dans un pays en un an est le :", ["GDP", "CPI", "exchange rate", "trade deficit"], 0,
          "That total is gross domestic product (GDP).", "Ce total est le produit intérieur brut (PIB)."),
        m(1, "A sustained fall in real output and rising unemployment describe a:", "Une baisse durable de la production réelle et une hausse du chômage décrivent une :", ["recession", "boom", "surplus", "subsidy"], 0,
          "Falling output and rising unemployment mark a recession.", "Baisse de production et hausse du chômage : récession."),
        m(1, "Real GDP differs from nominal GDP because it is adjusted for:", "Le PIB réel diffère du PIB nominal car il est corrigé de :", ["inflation", "exports", "taxes", "population only"], 0,
          "Real GDP removes the effect of inflation.", "Le PIB réel retire l'effet de l'inflation."),
      ]),
      B("GA.ECO.MONEY_POLICY", "Money and policy (3 marks)", "Monnaie et politique (3 points)", "", "", [
        m(2, "To reduce inflation, a central bank usually:", "Pour réduire l'inflation, une banque centrale :", ["raises interest rates", "prints more money", "cuts taxes", "lowers interest rates"], 0,
          "Higher rates curb spending and inflation.", "Des taux plus élevés freinent la dépense et l'inflation."),
        m(1, "The use of government spending and taxation to manage the economy is:", "L'usage des dépenses publiques et des impôts pour piloter l'économie est la politique :", ["fiscal policy", "monetary policy", "trade policy", "supply policy"], 0,
          "Spending and taxation are fiscal policy.", "Dépenses et impôts relèvent de la politique budgétaire."),
        m(1, "The central bank for Cameroon and the CEMAC zone is the:", "La banque centrale du Cameroun et de la zone CEMAC est la :", ["BEAC", "IMF", "World Bank", "ECB"], 0,
          "The BEAC is the regional central bank.", "La BEAC est la banque centrale régionale."),
      ]),
      B("GA.ECO.COSTS", "Costs of production (3 marks)", "Coûts de production (3 points)", "", "", [
        m(2, "Costs that do not change with output in the short run are:", "Les coûts qui ne varient pas avec la production à court terme sont les coûts :", ["fixed costs", "variable costs", "marginal costs", "total costs"], 0,
          "Rent and salaries are fixed costs.", "Loyer et salaires sont des coûts fixes."),
        m(1, "The extra cost of producing one more unit is the:", "Le coût supplémentaire de la production d'une unité de plus est le coût :", ["marginal cost", "fixed cost", "average cost", "total cost"], 0,
          "The cost of one more unit is marginal cost.", "Le coût d'une unité de plus est le coût marginal."),
        m(1, "The fall in average cost as a firm grows larger is called:", "La baisse du coût moyen quand une entreprise grandit s'appelle les :", ["economies of scale", "diseconomies", "inflation", "elasticity"], 0,
          "Lower average cost with size is economies of scale.", "Un coût moyen plus bas avec la taille : économies d'échelle."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-eco-3", exam: "GCE_A", subject: "ECO", kind: "PAPER", durationMin: dur("GCE_A", "ECO", 0, 2),
    titleEn: "GCE A Level – Economics Paper 2, model paper 3", titleFr: "GCE A Level – Économie Paper 2, sujet type 3",
    parts: [p2([
      B("GA.ECO.MARKETS", "Essay – monopoly (25 marks)", "Dissertation – le monopole (25 points)", "", "", [
        es(3, "Discuss the advantages and disadvantages of a monopoly for consumers and for an economy such as Cameroon's, and reach a reasoned conclusion.", "Discute les avantages et inconvénients d'un monopole pour les consommateurs et pour une économie comme celle du Cameroun, et conclus de façon motivée.", eco(14, 6, 5),
          ["Explain what a monopoly is.", "Give disadvantages (higher prices, less choice) and possible advantages (economies of scale, investment).", "Use examples and conclude with a judgement."],
          ["Explique ce qu'est un monopole.", "Donne les inconvénients (prix élevés, moindre choix) et avantages possibles (économies d'échelle, investissement).", "Utilise des exemples et conclus par un jugement."]),
      ]),
    ])],
  }),
];

// ─── Geography (A Level, 3 sujets) ───────────────────────────────────────────────────────────────────────────────
const A_GEO: PaperSeed[] = [
  paper({
    id: "paper-gce_a-geo-1", exam: "GCE_A", subject: "GEO", kind: "PAPER", durationMin: dur("GCE_A", "GEO", 9, 0),
    titleEn: "GCE A Level – Geography Paper 1, model paper 1", titleFr: "GCE A Level – Géographie Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.GEO.CLIMATE", "Climatology (3 marks)", "Climatologie (3 points)", "", "", [
        m(2, "The gradual rise in average global temperatures is called:", "La hausse progressive des températures moyennes mondiales s'appelle le :", ["global warming", "erosion", "weathering", "deposition"], 0,
          "Rising global temperatures are global warming.", "La hausse des températures mondiales est le réchauffement climatique."),
        m(1, "The main cause of rainfall over the equatorial forest of Cameroon is:", "La principale cause des pluies sur la forêt équatoriale du Cameroun est la :", ["convectional uplift", "ocean currents only", "volcanic ash", "wind erosion"], 0,
          "Strong heating causes convectional rainfall.", "Un fort réchauffement provoque des pluies de convection."),
        m(1, "The gases that trap heat in the atmosphere are called:", "Les gaz qui retiennent la chaleur dans l'atmosphère sont appelés gaz à :", ["greenhouse gases", "noble gases", "inert gases", "rare gases"], 0,
          "They are greenhouse gases.", "Ce sont les gaz à effet de serre."),
      ]),
      B("GA.GEO.POPULATION", "Population (3 marks)", "Population (3 points)", "", "", [
        m(2, "The number of people per square kilometre is the population:", "Le nombre d'habitants par kilomètre carré est la ___ de population :", ["density", "growth rate", "pyramid", "migration"], 0,
          "People per km² is population density.", "Habitants par km² : la densité de population."),
        m(1, "A graph showing the age and sex structure of a population is a population:", "Un graphique montrant la structure par âge et sexe d'une population est une pyramide :", ["pyramid", "circle", "line", "flow"], 0,
          "That graph is a population pyramid.", "Ce graphique est une pyramide des âges."),
        m(1, "The movement of people from the countryside to towns is:", "Le déplacement des populations des campagnes vers les villes est l' :", ["rural–urban migration", "immigration", "emigration", "commuting"], 0,
          "It is rural–urban migration.", "C'est l'exode rural."),
      ]),
      B("GA.GEO.AGRICULTURE", "Agriculture (3 marks)", "Agriculture (3 points)", "", "", [
        m(2, "Farming mainly to feed the farmer's own family is called:", "L'agriculture destinée surtout à nourrir la famille du paysan s'appelle agriculture :", ["subsistence farming", "commercial farming", "plantation farming", "mixed farming"], 0,
          "Growing to feed one's family is subsistence farming.", "Cultiver pour nourrir sa famille est l'agriculture vivrière."),
        m(1, "Large estates growing one crop for export, such as rubber, are:", "De grands domaines cultivant une seule culture pour l'exportation, comme l'hévéa, sont des :", ["plantations", "allotments", "gardens", "ranches"], 0,
          "Single-crop export estates are plantations.", "Des domaines d'exportation en monoculture sont des plantations."),
        m(1, "Clearing land, farming, then leaving it to recover is:", "Défricher, cultiver, puis laisser la terre se reposer est la culture :", ["shifting cultivation", "irrigation", "terracing", "ranching"], 0,
          "That rotation of plots is shifting cultivation.", "Cette rotation des parcelles est la culture itinérante."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-geo-2", exam: "GCE_A", subject: "GEO", kind: "PAPER", durationMin: dur("GCE_A", "GEO", 9, 0),
    titleEn: "GCE A Level – Geography Paper 1, model paper 2", titleFr: "GCE A Level – Géographie Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.GEO.SOILS", "Soils (3 marks)", "Les sols (3 points)", "", "", [
        m(2, "The dark, fertile top layer of soil rich in decayed matter is the:", "La couche supérieure sombre et fertile du sol, riche en matière décomposée, est l' :", ["topsoil (humus-rich)", "bedrock", "subsoil", "parent rock"], 0,
          "The humus-rich upper layer is topsoil.", "La couche supérieure riche en humus est la terre arable."),
        m(1, "The red tropical soils common in Cameroon are generally:", "Les sols tropicaux rouges fréquents au Cameroun sont généralement :", ["leached and iron-rich", "very fertile everywhere", "white and sandy", "frozen"], 0,
          "Tropical red soils are leached and rich in iron oxides.", "Les sols rouges tropicaux sont lessivés et riches en oxydes de fer."),
        m(1, "Planting trees along fields to stop soil being blown or washed away is:", "Planter des arbres le long des champs pour éviter que le sol soit emporté est une pratique de :", ["soil conservation", "deforestation", "mining", "urbanisation"], 0,
          "Protecting soil this way is soil conservation.", "Protéger ainsi le sol est de la conservation des sols."),
      ]),
      B("GA.GEO.SETTLEMENT", "Settlement (3 marks)", "Peuplement (3 points)", "", "", [
        m(2, "A settlement where houses are grouped closely together is:", "Un habitat où les maisons sont regroupées les unes près des autres est :", ["nucleated", "dispersed", "linear only", "temporary"], 0,
          "Grouped houses form a nucleated settlement.", "Des maisons regroupées forment un habitat groupé."),
        m(1, "Douala and Yaoundé are examples of:", "Douala et Yaoundé sont des exemples de :", ["large urban settlements", "small villages", "nomadic camps", "farms"], 0,
          "They are major urban settlements.", "Ce sont de grandes agglomérations urbaines."),
        m(1, "The services and functions a town provides to its region make up its:", "Les services et fonctions qu'une ville offre à sa région constituent ses :", ["urban functions", "contours", "isobars", "fossils"], 0,
          "Those roles are the town's urban functions.", "Ces rôles sont les fonctions urbaines de la ville."),
      ]),
      B("GA.GEO.MAPWORK", "Map work (3 marks)", "Travail sur carte (3 points)", "", "", [
        m(2, "On a map of scale 1 : 25 000, 4 cm represents a ground distance of:", "Sur une carte à l'échelle 1 : 25 000, 4 cm représentent une distance réelle de :", ["1 km", "2 km", "100 m", "4 km"], 0,
          "4 cm × 25 000 = 100 000 cm = 1 km.", "4 cm × 25 000 = 100 000 cm = 1 km."),
        m(1, "Lines joining points of equal height on a map are:", "Les lignes reliant des points de même altitude sur une carte sont les :", ["contour lines", "isobars", "isotherms", "grid lines"], 0,
          "Equal-height lines are contours.", "Les lignes d'égale altitude sont les courbes de niveau."),
        m(1, "A six-figure grid reference locates a point to the nearest:", "Une référence de carroyage à six chiffres localise un point à :", ["100 m", "1 km", "10 km", "1 m"], 0,
          "Six figures give 100 m precision.", "Six chiffres donnent une précision de 100 m."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-geo-3", exam: "GCE_A", subject: "GEO", kind: "PAPER", durationMin: dur("GCE_A", "GEO", 0, 2),
    titleEn: "GCE A Level – Geography Paper 2, model paper 3", titleFr: "GCE A Level – Géographie Paper 2, sujet type 3",
    parts: [p2([
      B("GA.GEO.POPULATION", "Essay – urbanisation (25 marks)", "Dissertation – l'urbanisation (25 points)", "", "", [
        es(3, "Discuss the causes and consequences of rapid urbanisation in Cameroon, and suggest measures to manage its problems.", "Discute les causes et les conséquences de l'urbanisation rapide au Cameroun, et propose des mesures pour en gérer les problèmes.", ess(14, 6, 5),
          ["Causes: rural–urban migration, natural growth, jobs and services in towns.", "Consequences: pressure on housing, services, slums, traffic.", "Measures: planning, rural development, services; conclude."],
          ["Causes : exode rural, croissance naturelle, emplois et services en ville.", "Conséquences : pression sur le logement, les services, bidonvilles, embouteillages.", "Mesures : planification, développement rural, services ; conclus."]),
      ]),
    ])],
  }),
];

// ─── Religious Studies (A Level, 3 sujets) ───────────────────────────────────────────────────────────────────────
const A_RELIG: PaperSeed[] = [
  paper({
    id: "paper-gce_a-relig-1", exam: "GCE_A", subject: "RELIG", kind: "PAPER", durationMin: dur("GCE_A", "RELIG", 9, 0),
    titleEn: "GCE A Level – Religious Studies Paper 1, model paper 1", titleFr: "GCE A Level – Études religieuses Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.RELIG.OT", "Old Testament themes (3 marks)", "Thèmes de l'Ancien Testament (3 points)", "", "", [
        m(2, "A solemn agreement between God and his people in the Old Testament is called a:", "Un accord solennel entre Dieu et son peuple dans l'Ancien Testament s'appelle une :", ["covenant", "parable", "psalm", "prophecy"], 0,
          "That agreement is a covenant.", "Cet accord est une alliance."),
        m(1, "The prophets of the Old Testament mainly called the people to:", "Les prophètes de l'Ancien Testament appelaient surtout le peuple à :", ["justice and repentance", "war", "trade", "silence"], 0,
          "Prophets called for justice and repentance.", "Les prophètes appelaient à la justice et à la repentance."),
        m(1, "The first five books of the Old Testament are known as the:", "Les cinq premiers livres de l'Ancien Testament sont appelés le :", ["Pentateuch", "Gospel", "Qur'an", "Psalter"], 0,
          "They are the Pentateuch (Torah).", "Ce sont le Pentateuque (la Torah)."),
      ]),
      B("GA.RELIG.NT", "New Testament themes (3 marks)", "Thèmes du Nouveau Testament (3 points)", "", "", [
        m(2, "The central message Jesus preached is often summed up as the coming of the:", "Le message central prêché par Jésus se résume souvent par la venue du :", ["Kingdom of God", "Roman Empire", "Temple tax", "harvest"], 0,
          "Jesus preached the Kingdom of God.", "Jésus prêchait le Royaume de Dieu."),
        m(1, "The letters written by apostles to early churches are the:", "Les lettres écrites par les apôtres aux premières Églises sont les :", ["Epistles", "Gospels", "Psalms", "Proverbs"], 0,
          "Apostolic letters are the Epistles.", "Les lettres apostoliques sont les Épîtres."),
        m(1, "The spread of the early Christian church is told in the Book of:", "La diffusion de la première Église chrétienne est racontée dans le livre des :", ["Acts", "Genesis", "Revelation only", "Exodus"], 0,
          "The Acts of the Apostles tells of the church's spread.", "Les Actes des Apôtres racontent la diffusion de l'Église."),
      ]),
      B("GA.RELIG.ATR", "African traditional religion (3 marks)", "Religions traditionnelles africaines (3 points)", "", "", [
        m(2, "In African traditional religion, the departed elders who are still honoured are the:", "Dans la religion traditionnelle africaine, les aînés défunts encore honorés sont les :", ["ancestors", "strangers", "kings only", "children"], 0,
          "The honoured departed are the ancestors.", "Les défunts honorés sont les ancêtres."),
        m(1, "Most African traditional religions believe in one:", "La plupart des religions traditionnelles africaines croient en un :", ["Supreme Being", "idol only", "king", "book"], 0,
          "They believe in a Supreme Being (God).", "Elles croient en un Être suprême (Dieu)."),
        m(1, "Rituals, libations and festivals in ATR mainly serve to:", "Les rituels, libations et fêtes dans les RTA servent surtout à :", ["maintain harmony with the spiritual world", "collect taxes", "build roads", "write laws"], 0,
          "They maintain harmony with the spiritual world.", "Ils maintiennent l'harmonie avec le monde spirituel."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-relig-2", exam: "GCE_A", subject: "RELIG", kind: "PAPER", durationMin: dur("GCE_A", "RELIG", 9, 0),
    titleEn: "GCE A Level – Religious Studies Paper 1, model paper 2", titleFr: "GCE A Level – Études religieuses Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.RELIG.ISLAM", "Islam (3 marks)", "L'islam (3 points)", "", "", [
        m(2, "The five duties central to Muslim life are called the:", "Les cinq devoirs centraux de la vie musulmane sont appelés les :", ["Five Pillars", "Ten Commandments", "Beatitudes", "Psalms"], 0,
          "They are the Five Pillars of Islam.", "Ce sont les cinq piliers de l'islam."),
        m(1, "The pilgrimage to Mecca required once in a Muslim's life, if able, is the:", "Le pèlerinage à La Mecque requis une fois dans la vie, si possible, est le :", ["Hajj", "Zakat", "Sawm", "Shahada"], 0,
          "The pilgrimage is the Hajj.", "Le pèlerinage est le Hajj."),
        m(1, "Giving a fixed share of wealth to the poor in Islam is called:", "Donner une part fixe de ses biens aux pauvres en islam s'appelle la :", ["Zakat", "Salat", "Hajj", "Shahada"], 0,
          "Obligatory alms is Zakat.", "L'aumône obligatoire est la Zakat."),
      ]),
      B("GA.RELIG.NT", "Teachings of Jesus (3 marks)", "Enseignements de Jésus (3 points)", "", "", [
        m(2, "The famous teaching of Jesus beginning 'Blessed are…' is the:", "Le célèbre enseignement de Jésus commençant par « Heureux… » est :", ["Beatitudes", "Ten Commandments", "Lord's Prayer only", "Creed"], 0,
          "They are the Beatitudes.", "Ce sont les Béatitudes."),
        m(1, "Jesus summarised the law as love of God and love of:", "Jésus résuma la loi par l'amour de Dieu et l'amour du :", ["neighbour", "money", "power", "self only"], 0,
          "Love God and love your neighbour.", "Aimer Dieu et aimer son prochain."),
        m(1, "Forgiving those who wrong us is a central Christian:", "Pardonner à ceux qui nous font du tort est une ___ chrétienne centrale :", ["teaching", "tax", "festival only", "pilgrimage"], 0,
          "Forgiveness is a central Christian teaching.", "Le pardon est un enseignement chrétien central."),
      ]),
      B("GA.RELIG.ATR", "Religion and society (3 marks)", "Religion et société (3 points)", "", "", [
        m(2, "In Cameroon, Christianity, Islam and traditional religion mostly coexist through:", "Au Cameroun, christianisme, islam et religion traditionnelle coexistent surtout par :", ["mutual tolerance", "constant war", "one state religion", "a ban on worship"], 0,
          "They largely coexist through tolerance.", "Ils coexistent largement par la tolérance."),
        m(1, "A value shared by most religions that helps society is:", "Une valeur partagée par la plupart des religions et utile à la société est la :", ["honesty", "greed", "revenge", "theft"], 0,
          "Honesty is a widely shared religious value.", "L'honnêteté est une valeur religieuse largement partagée."),
        m(1, "Religious teaching can help development by encouraging:", "L'enseignement religieux peut aider au développement en encourageant :", ["hard work and solidarity", "idleness", "corruption", "conflict"], 0,
          "It can encourage hard work and solidarity.", "Il peut encourager le travail et la solidarité."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-relig-3", exam: "GCE_A", subject: "RELIG", kind: "PAPER", durationMin: dur("GCE_A", "RELIG", 0, 2),
    titleEn: "GCE A Level – Religious Studies Paper 2, model paper 3", titleFr: "GCE A Level – Études religieuses Paper 2, sujet type 3",
    parts: [p2([
      B("GA.RELIG.ATR", "Essay – religion and harmony (25 marks)", "Dissertation – religion et harmonie (25 points)", "", "", [
        es(3, "'Religion promotes peace and unity in a diverse country like Cameroon.' Discuss, considering Christianity, Islam and African traditional religion, and reach a reasoned conclusion.", "« La religion favorise la paix et l'unité dans un pays divers comme le Cameroun. » Discute en tenant compte du christianisme, de l'islam et de la religion traditionnelle africaine, et conclus de façon motivée.", ess(14, 6, 5),
          ["Explain how each tradition teaches peace and respect.", "Acknowledge where religion can be misused to divide.", "Use Cameroonian examples and conclude with a judgement."],
          ["Explique comment chaque tradition enseigne la paix et le respect.", "Reconnais que la religion peut aussi être détournée pour diviser.", "Utilise des exemples camerounais et conclus par un jugement."]),
      ]),
    ])],
  }),
];

// ─── Accounting (A Level, 3 sujets) ──────────────────────────────────────────────────────────────────────────────
const A_COMPTA: PaperSeed[] = [
  paper({
    id: "paper-gce_a-compta-1", exam: "GCE_A", subject: "COMPTA", kind: "PAPER", durationMin: dur("GCE_A", "COMPTA", 9, 0),
    titleEn: "GCE A Level – Accounting Paper 1, model paper 1", titleFr: "GCE A Level – Comptabilité Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.COMPTA.ADJUSTMENTS", "Year-end adjustments (3 marks)", "Régularisations de fin d'exercice (3 points)", "", "", [
        m(2, "Rent paid in advance at the year end is treated as a:", "Un loyer payé d'avance à la clôture est traité comme un :", ["prepaid expense (asset)", "liability", "income", "capital"], 0,
          "A prepayment is a current asset.", "Une charge payée d'avance est un actif circulant."),
        m(1, "Depreciation of equipment is recorded as a(n):", "L'amortissement du matériel est enregistré comme une :", ["expense", "asset", "income", "liability"], 0,
          "Depreciation is an expense.", "L'amortissement est une charge."),
        m(1, "Wages owing but not yet paid at the year end are a(n):", "Des salaires dus mais non encore payés à la clôture sont un :", ["accrued expense (liability)", "asset", "income", "capital"], 0,
          "An accrual owing is a current liability.", "Une charge à payer est un passif circulant."),
      ]),
      B("GA.COMPTA.RATIOS", "Accounting ratios (3 marks)", "Ratios comptables (3 points)", "", "", [
        m(2, "Current assets 600 000, current liabilities 300 000 FCFA. The current ratio is:", "Actif circulant 600 000, passif circulant 300 000 FCFA. Le ratio de liquidité générale est :", ["2 : 1", "1 : 2", "3 : 1", "1 : 1"], 0,
          "600 000 / 300 000 = 2, so 2 : 1.", "600 000 / 300 000 = 2, soit 2 : 1."),
        m(2, "Gross profit 400 000, sales 1 000 000 FCFA. The gross profit margin is:", "Bénéfice brut 400 000, ventes 1 000 000 FCFA. La marge brute est :", ["40 %", "25 %", "250 %", "60 %"], 0,
          "400 000 / 1 000 000 = 40 %.", "400 000 / 1 000 000 = 40 %."),
        m(1, "A high current ratio generally shows that a business can:", "Un ratio de liquidité élevé montre généralement que l'entreprise peut :", ["meet short-term debts", "avoid all tax", "stop trading", "ignore creditors"], 0,
          "Liquidity ratios show ability to pay short-term debts.", "Les ratios de liquidité montrent la capacité à payer les dettes à court terme."),
      ]),
      B("GA.COMPTA.COMPANY", "Company accounts (3 marks)", "Comptes de société (3 points)", "", "", [
        m(2, "The part of company profit paid to shareholders is the:", "La part du bénéfice d'une société versée aux actionnaires est le :", ["dividend", "interest", "wage", "premium"], 0,
          "Profit paid to shareholders is a dividend.", "Le bénéfice versé aux actionnaires est un dividende."),
        m(1, "A unit of ownership in a company is a:", "Une unité de propriété dans une société est une :", ["share", "loan", "invoice", "receipt"], 0,
          "Ownership is divided into shares.", "La propriété est divisée en actions."),
        m(1, "Profit kept in the company instead of being paid out is called:", "Le bénéfice conservé dans la société au lieu d'être distribué s'appelle :", ["retained earnings", "a dividend", "a dividend tax", "share capital"], 0,
          "Profit kept back is retained earnings.", "Le bénéfice conservé est le report à nouveau (bénéfices non distribués)."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-compta-2", exam: "GCE_A", subject: "COMPTA", kind: "PAPER", durationMin: dur("GCE_A", "COMPTA", 9, 0),
    titleEn: "GCE A Level – Accounting Paper 1, model paper 2", titleFr: "GCE A Level – Comptabilité Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.COMPTA.COSTING", "Costing (3 marks)", "Calcul des coûts (3 points)", "", "", [
        m(2, "Costs that change directly with the level of output are:", "Les coûts qui varient directement avec le niveau de production sont les coûts :", ["variable costs", "fixed costs", "sunk costs", "capital costs"], 0,
          "Costs rising with output are variable costs.", "Les coûts augmentant avec la production sont variables."),
        m(2, "Fixed costs 200 000 FCFA, contribution per unit 500 FCFA. Break-even output is:", "Coûts fixes 200 000 FCFA, marge sur coût variable par unité 500 FCFA. Le seuil de rentabilité est :", ["400 units", "100 units", "40 000 units", "250 units"], 0,
          "Break-even = fixed costs / contribution = 200 000 / 500 = 400.", "Seuil = coûts fixes / marge = 200 000 / 500 = 400."),
        m(1, "Contribution per unit equals selling price minus:", "La marge sur coût variable par unité est le prix de vente moins :", ["variable cost per unit", "fixed cost", "total cost", "profit"], 0,
          "Contribution = price − variable cost per unit.", "Marge = prix − coût variable unitaire."),
      ]),
      B("GA.COMPTA.BUDGETS", "Budgeting (3 marks)", "Budgets (3 points)", "", "", [
        m(2, "A budget that forecasts cash receipts and payments is a:", "Un budget qui prévoit les encaissements et décaissements est un budget de :", ["cash budget", "sales budget only", "balance sheet", "trial balance"], 0,
          "It is a cash budget.", "C'est un budget de trésorerie."),
        m(1, "The main purpose of a budget is to help a business:", "Le but principal d'un budget est d'aider l'entreprise à :", ["plan and control", "pay more tax", "ignore costs", "stop trading"], 0,
          "Budgets help planning and control.", "Les budgets servent à planifier et contrôler."),
        m(1, "A difference between budgeted and actual figures is called a:", "Un écart entre les chiffres budgétés et réels s'appelle une :", ["variance", "dividend", "margin", "premium"], 0,
          "That difference is a variance.", "Cet écart est une variance (écart budgétaire)."),
      ]),
      B("GA.COMPTA.RATIOS", "Interpreting accounts (3 marks)", "Interpréter les comptes (3 points)", "", "", [
        m(2, "Net profit 150 000, sales 1 000 000 FCFA. The net profit margin is:", "Bénéfice net 150 000, ventes 1 000 000 FCFA. La marge nette est :", ["15 %", "6.7 %", "150 %", "1.5 %"], 0,
          "150 000 / 1 000 000 = 15 %.", "150 000 / 1 000 000 = 15 %."),
        m(1, "A business is said to be liquid if it can easily pay its:", "Une entreprise est dite liquide si elle peut facilement payer ses :", ["short-term debts", "owners", "dividends only", "taxes of ten years"], 0,
          "Liquidity is the ability to meet short-term debts.", "La liquidité est la capacité à honorer les dettes à court terme."),
        m(1, "The rate of return on the owner's capital is called:", "Le taux de rendement du capital du propriétaire s'appelle le :", ["return on capital employed", "gross margin", "mark-up", "turnover"], 0,
          "It is the return on capital employed (ROCE).", "C'est la rentabilité des capitaux (ROCE)."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-compta-3", exam: "GCE_A", subject: "COMPTA", kind: "PAPER", durationMin: dur("GCE_A", "COMPTA", 0, 1),
    titleEn: "GCE A Level – Accounting Paper 2, model paper 3", titleFr: "GCE A Level – Comptabilité Paper 2, sujet type 3",
    parts: [p2([
      B("GA.COMPTA.COSTING", "Question 1 – Break-even analysis (20 marks)", "Question 1 – Seuil de rentabilité (20 points)",
        "A small workshop in Douala sells stools at 5 000 FCFA each. Variable cost per stool is 3 000 FCFA and fixed costs are 400 000 FCFA per month.", "Un petit atelier de Douala vend des tabourets à 5 000 FCFA l'unité. Le coût variable par tabouret est de 3 000 FCFA et les coûts fixes sont de 400 000 FCFA par mois.", [
        n(3, 2, "(a) Find the contribution per stool, in FCFA.", "(a) Calcule la marge sur coût variable par tabouret, en FCFA.", 2000,
          ["Contribution = 5 000 − 3 000 = 2 000 FCFA."], ["Marge = 5 000 − 3 000 = 2 000 FCFA."]),
        n(3, 2, "(b) Find the break-even quantity of stools per month.", "(b) Calcule la quantité de tabourets au seuil de rentabilité par mois.", 200,
          ["Break-even = fixed costs / contribution = 400 000 / 2 000.", "= 200 stools."], ["Seuil = coûts fixes / marge = 400 000 / 2 000.", "= 200 tabourets."]),
        n(3, 2, "(c) Find the monthly profit if 300 stools are sold, in FCFA.", "(c) Calcule le bénéfice mensuel si 300 tabourets sont vendus, en FCFA.", 200000,
          ["Profit = (300 × 2 000) − 400 000 = 600 000 − 400 000.", "= 200 000 FCFA."], ["Bénéfice = (300 × 2 000) − 400 000 = 600 000 − 400 000.", "= 200 000 FCFA."]),
      ]),
    ])],
  }),
];

// ─── Film / Media Arts (A Level, 3 sujets) ───────────────────────────────────────────────────────────────────────
const A_ART: PaperSeed[] = [
  paper({
    id: "paper-gce_a-art-1", exam: "GCE_A", subject: "ART", kind: "PAPER", durationMin: dur("GCE_A", "ART", 9, 0),
    titleEn: "GCE A Level – Film Studies Paper 1, model paper 1", titleFr: "GCE A Level – Études cinématographiques Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.ART.FILM_LANGUAGE", "Film language (3 marks)", "Langage filmique (3 points)", "", "", [
        m(2, "A shot that shows a person's face filling most of the frame is a:", "Un plan qui montre le visage d'une personne occupant la plus grande partie du cadre est un :", ["close-up", "long shot", "establishing shot", "aerial shot"], 0,
          "A face filling the frame is a close-up.", "Un visage remplissant le cadre est un gros plan."),
        m(1, "The joining together of shots to make a sequence is called:", "L'assemblage de plans pour former une séquence s'appelle le :", ["editing (montage)", "lighting", "casting", "scoring"], 0,
          "Joining shots is editing or montage.", "Assembler des plans est le montage."),
        m(1, "A shot showing a wide view to set the scene is an:", "Un plan montrant une vue large pour situer la scène est un plan :", ["establishing shot", "close-up", "insert", "reaction shot"], 0,
          "A wide scene-setting shot is an establishing shot.", "Un plan large qui situe la scène est un plan d'ensemble (establishing)."),
      ]),
      B("GA.ART.FILM_HISTORY", "Film history (3 marks)", "Histoire du cinéma (3 points)", "", "", [
        m(2, "Early cinema films had no recorded dialogue and are called:", "Les premiers films de cinéma n'avaient pas de dialogue enregistré et sont appelés films :", ["silent films", "talkies", "documentaries", "trailers"], 0,
          "Films without recorded sound are silent films.", "Les films sans son enregistré sont des films muets."),
        m(1, "A film that records real events and real people is a:", "Un film qui enregistre des événements et des personnes réels est un :", ["documentary", "cartoon", "musical", "thriller"], 0,
          "A film of real events is a documentary.", "Un film d'événements réels est un documentaire."),
        m(1, "The African film industry based in Nigeria is popularly called:", "L'industrie cinématographique africaine basée au Nigeria est populairement appelée :", ["Nollywood", "Hollywood", "Bollywood", "Dollywood"], 0,
          "Nigeria's film industry is Nollywood.", "L'industrie nigériane est Nollywood."),
      ]),
      B("GA.ART.PRODUCTION", "Production roles (3 marks)", "Métiers de la production (3 points)", "", "", [
        m(2, "The person who directs the actors and controls the artistic vision is the:", "La personne qui dirige les acteurs et maîtrise la vision artistique est le :", ["director", "editor", "composer", "caterer"], 0,
          "The director leads the artistic vision.", "Le réalisateur mène la vision artistique."),
        m(1, "The written text containing dialogue and action for a film is the:", "Le texte écrit contenant les dialogues et l'action d'un film est le :", ["script (screenplay)", "poster", "trailer", "credit"], 0,
          "The script (screenplay) holds dialogue and action.", "Le scénario contient dialogues et action."),
        m(1, "The person who operates the camera is the:", "La personne qui manœuvre la caméra est le :", ["camera operator", "editor", "composer", "usher"], 0,
          "The camera operator runs the camera.", "Le cadreur manœuvre la caméra."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-art-2", exam: "GCE_A", subject: "ART", kind: "PAPER", durationMin: dur("GCE_A", "ART", 9, 0),
    titleEn: "GCE A Level – Film Studies Paper 1, model paper 2", titleFr: "GCE A Level – Études cinématographiques Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.ART.FILM_LANGUAGE", "Sound and camera (3 marks)", "Son et caméra (3 points)", "", "", [
        m(2, "Music specially composed for a film is called the:", "La musique composée spécialement pour un film s'appelle la :", ["film score", "trailer", "subtitle", "credit"], 0,
          "Specially composed film music is the score.", "La musique composée pour un film est la bande originale (score)."),
        m(1, "Moving the camera smoothly from side to side is called a:", "Déplacer la caméra doucement de gauche à droite s'appelle un :", ["pan", "zoom", "cut", "fade"], 0,
          "A horizontal sweep is a pan.", "Un balayage horizontal est un panoramique (pan)."),
        m(1, "A gradual darkening of the image to black is a:", "Un assombrissement progressif de l'image vers le noir est un :", ["fade-out", "jump cut", "close-up", "pan"], 0,
          "Darkening to black is a fade-out.", "L'assombrissement vers le noir est un fondu au noir."),
      ]),
      B("GA.ART.FILM_HISTORY", "Genres (3 marks)", "Genres (3 points)", "", "", [
        m(2, "A film whose main aim is to make the audience laugh is a:", "Un film dont le but principal est de faire rire le public est une :", ["comedy", "tragedy", "documentary", "news report"], 0,
          "A film made to amuse is a comedy.", "Un film fait pour amuser est une comédie."),
        m(1, "A film built on suspense and danger is a:", "Un film fondé sur le suspense et le danger est un :", ["thriller", "comedy", "musical", "documentary"], 0,
          "A suspenseful film is a thriller.", "Un film à suspense est un thriller."),
        m(1, "A film that tells a story with imagined characters is a:", "Un film qui raconte une histoire avec des personnages imaginés est un film de :", ["fiction", "news", "advert", "tutorial"], 0,
          "An invented story is fiction.", "Une histoire inventée est une fiction."),
      ]),
      B("GA.ART.PRODUCTION", "Stages of production (3 marks)", "Étapes de production (3 points)", "", "", [
        m(2, "Planning, writing and casting before filming begins is the ___ stage:", "La planification, l'écriture et le casting avant le tournage constituent l'étape de :", ["pre-production", "production", "post-production", "distribution"], 0,
          "Planning before filming is pre-production.", "La préparation avant le tournage est la préproduction."),
        m(1, "Editing, adding music and effects after filming is:", "Le montage, l'ajout de musique et d'effets après le tournage est la :", ["post-production", "pre-production", "casting", "premiere"], 0,
          "Work after filming is post-production.", "Le travail après le tournage est la postproduction."),
        m(1, "A sequence of drawn images planning each shot is a:", "Une suite d'images dessinées planifiant chaque plan est un :", ["storyboard", "poster", "ticket", "credit"], 0,
          "Planned drawn shots form a storyboard.", "Des plans dessinés à l'avance forment un storyboard."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-art-3", exam: "GCE_A", subject: "ART", kind: "PAPER", durationMin: dur("GCE_A", "ART", 0, 2),
    titleEn: "GCE A Level – Film Studies Paper 2, model paper 3", titleFr: "GCE A Level – Études cinématographiques Paper 2, sujet type 3",
    parts: [p2([
      B("GA.ART.FILM_LANGUAGE", "Essay – telling a story with images (25 marks)", "Dissertation – raconter une histoire par l'image (25 points)", "", "", [
        es(3, "Explain how a director can use camera shots, editing and sound to create tension in a scene. Illustrate with examples from films you have seen, including Cameroonian or African films where possible.", "Explique comment un réalisateur peut utiliser les plans, le montage et le son pour créer de la tension dans une scène. Illustre avec des exemples de films vus, y compris des films camerounais ou africains si possible.", ess(14, 6, 5),
          ["Discuss specific techniques: close-ups, fast cutting, music and silence.", "Give concrete film examples and explain their effect on the viewer."],
          ["Traite des techniques précises : gros plans, montage rapide, musique et silence.", "Donne des exemples de films concrets et explique leur effet sur le spectateur."]),
      ]),
    ])],
  }),
];

// ─── Computer Science (A Level, 3 sujets) ────────────────────────────────────────────────────────────────────────
const A_INFO: PaperSeed[] = [
  paper({
    id: "paper-gce_a-info-1", exam: "GCE_A", subject: "INFO", kind: "PAPER", durationMin: dur("GCE_A", "INFO", 9, 0),
    titleEn: "GCE A Level – Computer Science Paper 1, model paper 1", titleFr: "GCE A Level – Informatique Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.INFO.DATA_STRUCT", "Data structures (3 marks)", "Structures de données (3 points)", "", "", [
        m(2, "A data structure where the last item added is the first removed is a:", "Une structure de données où le dernier élément ajouté est le premier retiré est une :", ["stack", "queue", "array", "tree"], 0,
          "Last-in-first-out is a stack.", "Dernier entré, premier sorti : une pile (stack)."),
        m(1, "A data structure where the first item added is the first removed is a:", "Une structure où le premier élément ajouté est le premier retiré est une :", ["queue", "stack", "tree", "graph"], 0,
          "First-in-first-out is a queue.", "Premier entré, premier sorti : une file (queue)."),
        m(1, "A fixed-size, ordered collection of items of the same type is an:", "Une collection ordonnée de taille fixe d'éléments de même type est un :", ["array", "object", "pointer", "function"], 0,
          "A fixed ordered collection is an array.", "Une collection ordonnée de taille fixe est un tableau (array)."),
      ]),
      B("GA.INFO.PROGRAMMING", "Programming (3 marks)", "Programmation (3 points)", "", "", [
        m(2, "A named store whose value can change during a program is a:", "Un espace nommé dont la valeur peut changer durant un programme est une :", ["variable", "constant", "keyword", "comment"], 0,
          "A changeable named store is a variable.", "Un espace nommé modifiable est une variable."),
        m(1, "A block of code that can be called by name to perform a task is a:", "Un bloc de code que l'on appelle par son nom pour accomplir une tâche est une :", ["function", "loop", "variable", "file"], 0,
          "A reusable named block is a function.", "Un bloc nommé réutilisable est une fonction."),
        m(2, "In most languages, 'x == 5' usually tests whether x is:", "Dans la plupart des langages, « x == 5 » teste généralement si x est :", ["equal to 5", "set to 5", "greater than 5", "a string"], 0,
          "'==' compares for equality.", "« == » teste l'égalité."),
      ]),
      B("GA.INFO.DATABASES", "Databases (3 marks)", "Bases de données (3 points)", "", "", [
        m(2, "In a relational database, a field that uniquely identifies each record is the:", "Dans une base relationnelle, un champ qui identifie de façon unique chaque enregistrement est la :", ["primary key", "foreign key", "index only", "query"], 0,
          "The unique identifier is the primary key.", "L'identifiant unique est la clé primaire."),
        m(1, "The language used to query a relational database is:", "Le langage utilisé pour interroger une base relationnelle est le :", ["SQL", "HTML", "CSS", "HTTP"], 0,
          "Relational databases are queried with SQL.", "Les bases relationnelles s'interrogent en SQL."),
        m(1, "A field in one table that links to the primary key of another is a:", "Un champ d'une table qui renvoie à la clé primaire d'une autre est une :", ["foreign key", "primary key", "record", "report"], 0,
          "The linking field is a foreign key.", "Le champ de liaison est une clé étrangère."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-info-2", exam: "GCE_A", subject: "INFO", kind: "PAPER", durationMin: dur("GCE_A", "INFO", 9, 0),
    titleEn: "GCE A Level – Computer Science Paper 1, model paper 2", titleFr: "GCE A Level – Informatique Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.INFO.ICT_NETWORKS", "Networks (3 marks)", "Réseaux (3 points)", "", "", [
        m(2, "A network covering a small area such as one school building is a:", "Un réseau couvrant une petite zone comme un bâtiment scolaire est un :", ["LAN", "WAN", "VPN only", "URL"], 0,
          "A local network is a LAN.", "Un réseau local est un LAN."),
        m(1, "The global network of interconnected networks is the:", "Le réseau mondial de réseaux interconnectés est l' :", ["Internet", "LAN", "CPU", "RAM"], 0,
          "The worldwide network is the Internet.", "Le réseau mondial est Internet."),
        m(1, "A unique address identifying a device on a network is an:", "Une adresse unique identifiant un appareil sur un réseau est une adresse :", ["IP address", "email only", "URL only", "ASCII code"], 0,
          "Devices are identified by IP addresses.", "Les appareils sont identifiés par une adresse IP."),
      ]),
      B("GA.INFO.ICT_SECURITY", "Security (3 marks)", "Sécurité (3 points)", "", "", [
        m(2, "Converting data into a coded form so others cannot read it is called:", "Transformer des données en code pour que d'autres ne puissent les lire s'appelle le :", ["encryption", "compression", "formatting", "printing"], 0,
          "Coding data so it cannot be read is encryption.", "Coder des données pour les rendre illisibles est le chiffrement."),
        m(1, "A program or hardware that filters network traffic for safety is a:", "Un programme ou matériel qui filtre le trafic réseau pour la sécurité est un :", ["firewall", "browser", "compiler", "driver"], 0,
          "A traffic filter for safety is a firewall.", "Un filtre de trafic de sécurité est un pare-feu."),
        m(1, "A fake message that tricks a user into giving passwords is called:", "Un faux message qui pousse un utilisateur à donner ses mots de passe s'appelle le :", ["phishing", "formatting", "backup", "caching"], 0,
          "Tricking users for passwords is phishing.", "Tromper les utilisateurs pour obtenir des mots de passe est l'hameçonnage."),
      ]),
      B("GA.INFO.OS_SCHEDULING", "Operating systems (3 marks)", "Systèmes d'exploitation (3 points)", "", "", [
        m(2, "Deciding which process uses the CPU next is the job of the:", "Décider quel processus utilise le CPU ensuite est le rôle de l' :", ["scheduler", "compiler", "browser", "printer driver"], 0,
          "The scheduler allocates CPU time.", "L'ordonnanceur attribue le temps CPU."),
        m(1, "Running several programs seemingly at once is called:", "Exécuter plusieurs programmes apparemment en même temps s'appelle le :", ["multitasking", "compiling", "formatting", "archiving"], 0,
          "Apparent simultaneous running is multitasking.", "L'exécution apparemment simultanée est le multitâche."),
        m(1, "Using part of the hard disk as if it were extra RAM is called:", "Utiliser une partie du disque dur comme de la RAM supplémentaire s'appelle la mémoire :", ["virtual memory", "cache only", "ROM", "register"], 0,
          "Disk used as extra RAM is virtual memory.", "Le disque utilisé comme RAM est la mémoire virtuelle."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-info-3", exam: "GCE_A", subject: "INFO", kind: "PAPER", durationMin: dur("GCE_A", "INFO", 0, 2),
    titleEn: "GCE A Level – Computer Science Paper 2, model paper 3", titleFr: "GCE A Level – Informatique Paper 2, sujet type 3",
    parts: [p2([
      B("GA.INFO.DATABASES", "Question 1 – A school database (20 marks)", "Question 1 – Une base de données scolaire (20 points)",
        "A school stores student data in a table STUDENT(student_id, name, class, date_of_birth).", "Une école stocke les données des élèves dans une table STUDENT(student_id, name, class, date_of_birth).", [
        mc(2, 1, "(a) Which field is the most suitable primary key?", "(a) Quel champ est la clé primaire la plus appropriée ?", [w("student_id", "student_id"), w("name", "name"), w("class", "class"), w("date_of_birth", "date_of_birth")], 0,
          ["student_id is unique for each student; names can repeat."], ["student_id est unique pour chaque élève ; les noms peuvent se répéter."]),
        es(2, "(b) Write, in words or SQL, how to list the names of all students in class 'Lower Sixth'.", "(b) Explique, en mots ou en SQL, comment lister les noms de tous les élèves de la classe « Lower Sixth ».", sci(4, 2, 2),
          ["SELECT name FROM STUDENT WHERE class = 'Lower Sixth';"],
          ["SELECT name FROM STUDENT WHERE class = 'Lower Sixth' ;"]),
        es(2, "(c) Explain two advantages of storing this data in a database rather than on paper.", "(c) Explique deux avantages de stocker ces données dans une base plutôt que sur papier.", sci(4, 2, 2),
          ["For example fast searching, easy updating, less duplication, backups."],
          ["Par exemple recherche rapide, mise à jour facile, moins de doublons, sauvegardes."]),
      ]),
    ])],
  }),
];

// ─── Geology (A Level, 3 sujets) ─────────────────────────────────────────────────────────────────────────────────
const A_GEOL: PaperSeed[] = [
  paper({
    id: "paper-gce_a-geol-1", exam: "GCE_A", subject: "GEOL", kind: "PAPER", durationMin: dur("GCE_A", "GEOL", 9, 0),
    titleEn: "GCE A Level – Geology Paper 1, model paper 1", titleFr: "GCE A Level – Géologie Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.GEOL.EARTH_STRUCTURE", "Earth structure (3 marks)", "Structure de la Terre (3 points)", "", "", [
        m(2, "The theory that the Earth's surface is made of moving plates is called:", "La théorie selon laquelle la surface de la Terre est faite de plaques mobiles s'appelle la tectonique des :", ["plate tectonics", "erosion", "sedimentation", "metamorphism"], 0,
          "Moving surface plates: plate tectonics.", "Des plaques de surface mobiles : la tectonique des plaques."),
        m(1, "The Earth's innermost layer, thought to be very hot and dense, is the:", "La couche la plus interne de la Terre, supposée très chaude et dense, est le :", ["core", "crust", "soil", "atmosphere"], 0,
          "The innermost layer is the core.", "La couche la plus interne est le noyau."),
        m(1, "Most earthquakes and volcanoes occur near:", "La plupart des séismes et volcans se produisent près des :", ["plate boundaries", "deserts", "lakes", "forests"], 0,
          "They cluster at plate boundaries.", "Ils se concentrent aux limites de plaques."),
      ]),
      B("GA.GEOL.MINERALS_ROCKS", "Minerals and rocks (3 marks)", "Minéraux et roches (3 points)", "", "", [
        m(2, "A coarse-grained igneous rock that cooled slowly underground is:", "Une roche magmatique à gros grains, refroidie lentement en profondeur, est le :", ["granite", "basalt", "limestone", "shale"], 0,
          "Slow deep cooling gives coarse granite.", "Un refroidissement lent en profondeur donne le granite à gros grains."),
        m(1, "The scale used to compare the hardness of minerals is the ___ scale:", "L'échelle utilisée pour comparer la dureté des minéraux est l'échelle de :", ["Mohs", "Richter", "Celsius", "pH"], 0,
          "Hardness is compared on Mohs' scale.", "La dureté se compare sur l'échelle de Mohs."),
        m(1, "Marble is formed from the metamorphism of:", "Le marbre se forme par métamorphisme du :", ["limestone", "granite", "sandstone", "coal"], 0,
          "Metamorphosed limestone gives marble.", "Le calcaire métamorphisé donne le marbre."),
      ]),
      B("GA.GEOL.DATING_FOSSILS", "Dating and fossils (3 marks)", "Datation et fossiles (3 points)", "", "", [
        m(2, "The preserved remains or traces of past life in rock are called:", "Les restes ou traces d'une vie passée conservés dans la roche sont des :", ["fossils", "crystals", "veins", "pores"], 0,
          "Preserved remains of life are fossils.", "Les restes conservés d'êtres vivants sont des fossiles."),
        m(1, "In undisturbed layers, the oldest rocks are usually at the:", "Dans des couches non perturbées, les roches les plus anciennes sont généralement :", ["bottom", "top", "middle only", "surface"], 0,
          "By superposition, oldest layers lie at the bottom.", "Par superposition, les couches les plus anciennes sont en bas."),
        m(1, "Fossils that help identify the age of a rock layer are called:", "Les fossiles qui aident à déterminer l'âge d'une couche s'appellent fossiles :", ["index fossils", "crystals", "minerals", "sediments"], 0,
          "Age-marker fossils are index fossils.", "Les fossiles repères d'âge sont des fossiles stratigraphiques."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-geol-2", exam: "GCE_A", subject: "GEOL", kind: "PAPER", durationMin: dur("GCE_A", "GEOL", 9, 0),
    titleEn: "GCE A Level – Geology Paper 1, model paper 2", titleFr: "GCE A Level – Géologie Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.GEOL.STRUCTURES", "Geological structures (3 marks)", "Structures géologiques (3 points)", "", "", [
        m(2, "An upward arch in folded rock layers is an:", "Une voûte vers le haut dans des couches plissées est un :", ["anticline", "syncline", "fault", "vein"], 0,
          "An up-fold is an anticline.", "Un pli vers le haut est un anticlinal."),
        m(1, "A downward trough in folded rock layers is a:", "Un creux vers le bas dans des couches plissées est un :", ["syncline", "anticline", "dyke", "sill"], 0,
          "A down-fold is a syncline.", "Un pli vers le bas est un synclinal."),
        m(1, "A fracture where one block has slipped down relative to another is a:", "Une cassure où un bloc a glissé vers le bas par rapport à un autre est une :", ["fault", "fold", "fossil", "crystal"], 0,
          "A slip fracture is a fault.", "Une cassure avec glissement est une faille."),
      ]),
      B("GA.GEOL.MINERALS_ROCKS", "Rock types (3 marks)", "Types de roches (3 points)", "", "", [
        m(2, "A fine-grained volcanic rock that cooled quickly at the surface is:", "Une roche volcanique à grains fins refroidie vite en surface est le :", ["basalt", "granite", "marble", "slate"], 0,
          "Fast surface cooling gives fine-grained basalt.", "Un refroidissement rapide en surface donne le basalte à grains fins."),
        m(1, "Coal is an example of a rock formed from:", "Le charbon est un exemple de roche formée à partir de :", ["plant remains", "cooled magma", "sea salt", "metal ore"], 0,
          "Coal forms from compressed plant remains.", "Le charbon se forme de restes végétaux comprimés."),
        m(1, "Sandstone is classified as a ___ rock:", "Le grès est classé comme une roche :", ["sedimentary", "igneous", "metamorphic", "volcanic"], 0,
          "Cemented sand grains form sedimentary sandstone.", "Des grains de sable cimentés forment le grès sédimentaire."),
      ]),
      B("GA.GEOL.EARTH_STRUCTURE", "Earth processes (3 marks)", "Processus terrestres (3 points)", "", "", [
        m(2, "Molten rock below the Earth's surface is called:", "La roche fondue sous la surface de la Terre s'appelle le :", ["magma", "lava", "sediment", "humus"], 0,
          "Underground molten rock is magma.", "La roche fondue sous terre est le magma."),
        m(1, "Molten rock that reaches the surface is called:", "La roche fondue qui atteint la surface s'appelle la :", ["lava", "magma", "ash only", "clay"], 0,
          "Molten rock at the surface is lava.", "La roche fondue en surface est la lave."),
        m(1, "The slow movement of plates is driven by heat in the Earth's:", "Le lent mouvement des plaques est entraîné par la chaleur du ___ terrestre :", ["mantle", "atmosphere", "crust only", "ocean"], 0,
          "Heat-driven currents in the mantle move the plates.", "Des courants de chaleur dans le manteau déplacent les plaques."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-geol-3", exam: "GCE_A", subject: "GEOL", kind: "PAPER", durationMin: dur("GCE_A", "GEOL", 0, 2),
    titleEn: "GCE A Level – Geology Paper 2, model paper 3", titleFr: "GCE A Level – Géologie Paper 2, sujet type 3",
    parts: [p2([
      B("GA.GEOL.EARTH_STRUCTURE", "Question 1 – Plate tectonics (20 marks)", "Question 1 – Tectonique des plaques (20 points)",
        "Cameroon lies along the Cameroon Volcanic Line, a chain of volcanoes including Mount Cameroon.", "Le Cameroun se situe le long de la ligne volcanique du Cameroun, une chaîne de volcans dont le mont Cameroun.", [
        es(2, "(a) Explain, using plate tectonics, how volcanoes such as Mount Cameroon are formed.", "(a) Explique, à l'aide de la tectonique des plaques, comment des volcans comme le mont Cameroun se forment.", sci(7, 3, 2),
          ["Magma rises from the mantle through weaknesses in the crust and erupts as lava."],
          ["Le magma remonte du manteau par des zones de faiblesse de la croûte et s'épanche en lave."]),
        es(2, "(b) Describe two hazards and two benefits that volcanic activity brings to nearby communities.", "(b) Décris deux dangers et deux bénéfices que l'activité volcanique apporte aux communautés voisines.", sci(4, 2, 2),
          ["Hazards: eruptions, gas, lava. Benefits: fertile soils, tourism, geothermal potential."],
          ["Dangers : éruptions, gaz, lave. Bénéfices : sols fertiles, tourisme, potentiel géothermique."]),
      ]),
    ])],
  }),
];

// ─── Food and Nutrition (A Level, 3 sujets) ──────────────────────────────────────────────────────────────────────
const A_NUTR: PaperSeed[] = [
  paper({
    id: "paper-gce_a-nutr-1", exam: "GCE_A", subject: "NUTR", kind: "PAPER", durationMin: dur("GCE_A", "NUTR", 9, 0),
    titleEn: "GCE A Level – Food and Nutrition Paper 1, model paper 1", titleFr: "GCE A Level – Alimentation et nutrition Paper 1, sujet type 1",
    parts: [p1(9, [
      B("GA.NUTR.NUTRIENTS", "Nutrients in depth (3 marks)", "Les nutriments en détail (3 points)", "", "", [
        m(2, "The building blocks that make up proteins are:", "Les éléments de base qui composent les protéines sont les :", ["amino acids", "fatty acids", "simple sugars", "minerals"], 0,
          "Proteins are made of amino acids.", "Les protéines sont faites d'acides aminés."),
        m(1, "Vitamins A, D, E and K are described as:", "Les vitamines A, D, E et K sont dites :", ["fat-soluble", "water-soluble", "minerals", "proteins"], 0,
          "A, D, E, K are fat-soluble vitamins.", "A, D, E, K sont des vitamines liposolubles."),
        m(1, "The main role of dietary fibre is to:", "Le rôle principal des fibres alimentaires est de :", ["aid digestion and bowel movement", "give most energy", "build muscle", "add vitamins"], 0,
          "Fibre aids digestion and prevents constipation.", "Les fibres facilitent la digestion et évitent la constipation."),
      ]),
      B("GA.NUTR.PROCESSING", "Food processing (3 marks)", "Transformation des aliments (3 points)", "", "", [
        m(2, "Heating milk briefly to kill harmful bacteria is called:", "Chauffer brièvement le lait pour tuer les bactéries nuisibles s'appelle la :", ["pasteurisation", "fermentation", "freezing", "drying"], 0,
          "Brief heating to kill bacteria is pasteurisation.", "Un chauffage bref pour tuer les bactéries est la pasteurisation."),
        m(1, "Drying foods such as fish or cassava preserves them by removing:", "Sécher des aliments comme le poisson ou le manioc les conserve en retirant :", ["water", "protein", "vitamins", "fat"], 0,
          "Drying removes water, slowing spoilage.", "Le séchage retire l'eau, ralentissant l'altération."),
        m(1, "Turning milk into yoghurt uses the process of:", "Transformer le lait en yaourt utilise le procédé de :", ["fermentation", "pasteurisation", "freezing", "frying"], 0,
          "Yoghurt is made by fermentation.", "Le yaourt est fabriqué par fermentation."),
      ]),
      B("GA.NUTR.MALNUTRITION", "Diet-related disorders (3 marks)", "Troubles liés à l'alimentation (3 points)", "", "", [
        m(2, "A condition of too much body fat raising health risks is:", "Un état d'excès de graisse corporelle augmentant les risques de santé est l' :", ["obesity", "scurvy", "goitre", "rickets"], 0,
          "Excess body fat is obesity.", "Un excès de graisse corporelle est l'obésité."),
        m(1, "A disease linked to chronically high blood sugar is:", "Une maladie liée à une glycémie chroniquement élevée est le :", ["diabetes", "scurvy", "goitre", "kwashiorkor"], 0,
          "High blood sugar over time is diabetes.", "Une glycémie élevée dans la durée est le diabète."),
        m(1, "A diet high in salt is linked to raised:", "Un régime riche en sel est lié à une hausse de la :", ["blood pressure", "eyesight", "height", "hearing"], 0,
          "Excess salt raises blood pressure.", "L'excès de sel élève la tension artérielle."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-nutr-2", exam: "GCE_A", subject: "NUTR", kind: "PAPER", durationMin: dur("GCE_A", "NUTR", 9, 0),
    titleEn: "GCE A Level – Food and Nutrition Paper 1, model paper 2", titleFr: "GCE A Level – Alimentation et nutrition Paper 1, sujet type 2",
    parts: [p1(9, [
      B("GA.NUTR.NUTRIENTS", "Energy and balance (3 marks)", "Énergie et équilibre (3 points)", "", "", [
        m(2, "Food energy is commonly measured in:", "L'énergie des aliments se mesure couramment en :", ["kilocalories (or kilojoules)", "litres", "grams only", "metres"], 0,
          "Food energy is measured in kcal or kJ.", "L'énergie alimentaire se mesure en kcal ou kJ."),
        m(1, "A person doing heavy manual work needs, compared with an office worker, ___ energy:", "Une personne faisant un travail physique lourd a besoin, par rapport à un employé de bureau, de ___ d'énergie :", ["more", "less", "the same", "no"], 0,
          "Harder physical work needs more energy.", "Un travail physique plus dur demande plus d'énergie."),
        m(1, "The gram-for-gram most energy-dense nutrient is:", "Le nutriment le plus dense en énergie, à masse égale, est :", ["fat", "protein", "carbohydrate", "fibre"], 0,
          "Fat provides the most energy per gram.", "Le gras fournit le plus d'énergie par gramme."),
      ]),
      B("GA.NUTR.PROCESSING", "Preservation and hygiene (3 marks)", "Conservation et hygiène (3 points)", "", "", [
        m(2, "Keeping food very cold to slow bacterial growth is:", "Garder les aliments très froids pour ralentir la croissance bactérienne est la :", ["refrigeration", "frying", "boiling", "grilling"], 0,
          "Cold storage slows bacteria: refrigeration.", "Le stockage au froid ralentit les bactéries : réfrigération."),
        m(1, "Canning preserves food mainly by heating it and sealing out:", "La mise en conserve conserve surtout en chauffant l'aliment et en l'isolant de :", ["air and microbes", "vitamins", "minerals", "colour"], 0,
          "Canning heats and seals out air and microbes.", "La conserve chauffe et isole de l'air et des microbes."),
        m(1, "Adding salt or sugar in large amounts helps preserve food by:", "Ajouter beaucoup de sel ou de sucre aide à conserver en :", ["drawing water from microbes", "adding vitamins", "adding colour", "cooling it"], 0,
          "High salt or sugar draws water from microbes, stopping growth.", "Le sel ou sucre élevé retire l'eau des microbes et stoppe leur croissance."),
      ]),
      B("GA.NUTR.MALNUTRITION", "Nutrition through life (3 marks)", "Nutrition tout au long de la vie (3 points)", "", "", [
        m(2, "Growing children especially need enough protein and ___ for strong bones:", "Les enfants en croissance ont surtout besoin d'assez de protéines et de ___ pour des os solides :", ["calcium", "salt", "sugar", "caffeine"], 0,
          "Calcium builds strong bones.", "Le calcium bâtit des os solides."),
        m(1, "Breast milk is recommended for babies because it provides nutrients and:", "Le lait maternel est recommandé pour les bébés car il fournit des nutriments et :", ["protection against infection", "caffeine", "added sugar", "salt"], 0,
          "Breast milk also gives immune protection.", "Le lait maternel apporte aussi une protection immunitaire."),
        m(1, "Older people often need diets that are lower in energy but still rich in:", "Les personnes âgées ont souvent besoin de régimes moins énergétiques mais toujours riches en :", ["vitamins and minerals", "sugar only", "fat only", "salt"], 0,
          "They need nutrient-rich but lower-energy diets.", "Il leur faut des régimes riches en nutriments mais moins énergétiques."),
      ]),
    ])],
  }),
  paper({
    id: "paper-gce_a-nutr-3", exam: "GCE_A", subject: "NUTR", kind: "PAPER", durationMin: dur("GCE_A", "NUTR", 0, 2),
    titleEn: "GCE A Level – Food and Nutrition Paper 2, model paper 3", titleFr: "GCE A Level – Alimentation et nutrition Paper 2, sujet type 3",
    parts: [p2([
      B("GA.NUTR.PROCESSING", "Question 1 – Preserving local foods (20 marks)", "Question 1 – Conserver les aliments locaux (20 points)",
        "In many parts of Cameroon, farmers harvest more fish, maize or fruit than can be eaten before it spoils.", "Dans de nombreuses régions du Cameroun, les producteurs récoltent plus de poisson, de maïs ou de fruits qu'on ne peut en consommer avant qu'ils ne s'abîment.", [
        es(2, "(a) Describe three methods of preserving local foods and explain how each slows spoilage.", "(a) Décris trois méthodes de conservation des aliments locaux et explique comment chacune ralentit l'altération.", sci(7, 3, 2),
          ["For example drying (removes water), smoking, salting, refrigeration; link each to slowing microbes."],
          ["Par exemple séchage (retire l'eau), fumage, salage, réfrigération ; relie chacune au ralentissement des microbes."]),
        es(2, "(b) Explain two benefits that good food preservation brings to a farming family's nutrition and income.", "(b) Explique deux avantages qu'une bonne conservation apporte à la nutrition et au revenu d'une famille paysanne.", sci(4, 2, 2),
          ["For example food available in the lean season, and surplus sold for income."],
          ["Par exemple des aliments disponibles en période de soudure, et un surplus vendu pour le revenu."]),
      ]),
    ])],
  }),
];

export const PAPERS_GCE_EXTRA: PaperSeed[] = [
  ...O_MATH, ...O_PHY, ...O_CHI, ...O_SVT, ...O_ANG, ...O_ECO, ...O_GEO, ...O_HIST,
  ...O_LIT, ...O_FR, ...O_COMM, ...O_COMPTA, ...O_ECM, ...O_RELIG, ...O_LOGIC, ...O_INFO,
  ...O_GEOL, ...O_NUTR,
  ...A_MATH, ...A_PHY, ...A_CHI, ...A_SVT, ...A_HIST, ...A_PHILO, ...A_ANG, ...A_LIT,
  ...A_FR, ...A_ECO, ...A_GEO, ...A_RELIG, ...A_COMPTA, ...A_ART, ...A_INFO, ...A_GEOL, ...A_NUTR,
];
