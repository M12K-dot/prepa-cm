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

export const PAPERS_GCE_EXTRA: PaperSeed[] = [
  ...O_MATH, ...O_PHY, ...O_CHI, ...O_SVT, ...O_ANG, ...O_ECO,
  ...A_MATH, ...A_PHY, ...A_CHI, ...A_SVT,
];
