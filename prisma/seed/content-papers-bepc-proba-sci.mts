// Sujets type examen (kind PAPER), campagne « multitude d'épreuves » : sciences du BEPC et du Probatoire C/D.
// Contenus 100 % originaux, bilingues (fr+en), contexte camerounais ; jamais de vrais sujets d'annales.
// Ids en -11/-12/-13 pour ne pas entrer en collision avec les sujets existants (content-papers-bepc.mts, -sci-2.mts).
// Format : partie A (évaluation des ressources, auto-corrigée) puis partie B (compétences, rédaction à grille).
import { paper, type PaperSeed, type PaperPart, type PaperBlock } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { mockMinutes } from "./mock-format.mts";

type Rub = [id: string, fr: string, en: string, points: number][];
// Grille d'auto-évaluation des tâches de compétence (partie B).
const grid = (a: number, b: number, c: number): Rub => [
  ["pert", "Pertinence : la réponse traite la tâche demandée", "Relevance: the answer addresses the task", a],
  ["concepts", "Maîtrise des concepts et exactitude", "Command of concepts and accuracy", b],
  ["coh", "Cohérence et présentation", "Coherence and presentation", c],
];

const B = (topic: string, titleFr: string, titleEn: string, stemFr: string, stemEn: string, questions: PaperBlock["questions"]): PaperBlock =>
  ({ topic, titleFr, titleEn, stemFr, stemEn, questions });
const pA = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie A – Évaluation des ressources (${pts} points)`, titleEn: `Part A – Assessment of resources (${pts} marks)`, blocks });
const pB = (pts: number, blocks: PaperBlock[]): PaperPart =>
  ({ titleFr: `Partie B – Évaluation des compétences (${pts} points)`, titleEn: `Part B – Assessment of competences (${pts} marks)`, blocks });

// Fabrique un sujet : nbA/nbB = nombre d'exercices des parties A et B (pour mockMinutes).
const mk = (exam: string, subject: string, n: number, nbA: number, nbB: number, titleFr: string, titleEn: string, parts: PaperPart[]): PaperSeed =>
  paper({ id: `paper-${exam.toLowerCase()}-${subject.toLowerCase()}-${n}`, exam, subject, kind: "PAPER", durationMin: mockMinutes(exam, subject, nbA, nbB), titleFr, titleEn, parts });

export const PAPERS_BEPC_PROBA_SCI: PaperSeed[] = [
  // ═══════════════════════════ BEPC – MATHÉMATIQUES ═══════════════════════════
  mk("BEPC", "MATH", 11, 1, 1, "BEPC – Mathématiques, sujet type n° 11", "BEPC – Mathematics, model paper 11", [
    pA(15, [
      B("FM.RADICAUX", "Exercice 1 – Activités numériques (15 points)", "Exercise 1 – Numerical activities (15 marks)",
        "Toutes les réponses doivent être justifiées.", "All answers must be justified.", [
        num({ d: 1, points: 3, fr: "1° Écris sous la forme a√5 : √45 + √20 − √5. Donne a.", en: "1° Write as a√5: √45 + √20 − √5. Give a.", ans: 4,
          sFr: ["√45 = 3√5, √20 = 2√5.", "3√5 + 2√5 − √5 = 4√5."], sEn: ["√45 = 3√5, √20 = 2√5.", "3√5 + 2√5 − √5 = 4√5."] }),
        num({ d: 2, points: 3, fr: "2° Un commerçant de Mokolo achète un sac de riz à 18 000 FCFA et le revend à 22 500 FCFA. Donne le pourcentage de bénéfice.", en: "2° A trader in Mokolo buys a bag of rice for 18,000 FCFA and resells it for 22,500 FCFA. Give the profit percentage.", ans: 25,
          sFr: ["Bénéfice = 22 500 − 18 000 = 4 500 FCFA.", "4 500 / 18 000 = 0,25 = 25 %."], sEn: ["Profit = 22,500 − 18,000 = 4,500 FCFA.", "4,500 / 18,000 = 0.25 = 25%."] }),
        mcq({ d: 2, points: 3, fr: "3° Le PGCD de 84 et 126 est :", en: "3° The GCD of 84 and 126 is:", c: ["42", "21", "14", "252"], ok: 0,
          sFr: ["84 = 2²·3·7, 126 = 2·3²·7.", "PGCD = 2·3·7 = 42."], sEn: ["84 = 2²·3·7, 126 = 2·3²·7.", "GCD = 2·3·7 = 42."] }),
        num({ d: 2, points: 3, fr: "4° Développe et réduis (x − 5)² − (x − 5)(x + 2). Le résultat est de la forme −7x + k. Donne k.", en: "4° Expand and simplify (x − 5)² − (x − 5)(x + 2). The result has the form −7x + k. Give k.", ans: 35,
          sFr: ["Facteur commun (x − 5) : (x − 5)[(x − 5) − (x + 2)] = (x − 5)(−7).", "= −7x + 35, donc k = 35."], sEn: ["Common factor (x − 5): (x − 5)[(x − 5) − (x + 2)] = (x − 5)(−7).", "= −7x + 35, so k = 35."] }),
        tf({ d: 1, points: 3, fr: "5° Le nombre 2,5 × 10³ est égal à 2 500.", en: "5° The number 2.5 × 10³ equals 2,500.", ok: true,
          sFr: ["2,5 × 1000 = 2 500."], sEn: ["2.5 × 1000 = 2,500."] }),
      ]),
    ]),
    pB(5, [
      B("FM.SITUATION_BEPC", "Exercice 2 – Situation de vie (5 points)", "Exercise 2 – Real-life situation (5 marks)",
        "Pour clôturer un champ rectangulaire de 40 m sur 25 m à Bafoussam, une famille pose du grillage à 1 500 FCFA le mètre et laisse une ouverture de 3 m.",
        "To fence a rectangular field of 40 m by 25 m in Bafoussam, a family lays fencing at 1,500 FCFA per metre and leaves a 3 m opening.", [
        essay({ d: 2, points: 5, fr: "Détermine la longueur de grillage nécessaire puis le coût total, et présente clairement ta démarche.", en: "Work out the length of fencing needed and the total cost, presenting your method clearly.",
          rubric: grid(2, 2, 1),
          sFr: ["Périmètre = 2 × (40 + 25) = 130 m ; grillage = 130 − 3 = 127 m.", "Coût = 127 × 1 500 = 190 500 FCFA."],
          sEn: ["Perimeter = 2 × (40 + 25) = 130 m; fencing = 130 − 3 = 127 m.", "Cost = 127 × 1,500 = 190,500 FCFA."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "MATH", 12, 1, 1, "BEPC – Mathématiques, sujet type n° 12", "BEPC – Mathematics, model paper 12", [
    pA(15, [
      B("MATH.EQUATIONS", "Exercice 1 – Équations et repère (15 points)", "Exercise 1 – Equations and coordinates (15 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Résous 3(x − 2) = 5x + 4. Donne x.", en: "1° Solve 3(x − 2) = 5x + 4. Give x.", ans: -5,
          sFr: ["3x − 6 = 5x + 4 → −2x = 10.", "x = −5."], sEn: ["3x − 6 = 5x + 4 → −2x = 10.", "x = −5."] }),
        num({ d: 2, points: 4, fr: "2° Dans un repère orthonormé, A(1 ; 2) et B(4 ; 6). Calcule AB.", en: "2° In an orthonormal frame, A(1; 2) and B(4; 6). Calculate AB.", ans: 5,
          sFr: ["AB² = (4 − 1)² + (6 − 2)² = 9 + 16 = 25.", "AB = 5."], sEn: ["AB² = (4 − 1)² + (6 − 2)² = 9 + 16 = 25.", "AB = 5."] }),
        mcq({ d: 2, points: 4, fr: "3° La droite passant par A(1 ; 2) et B(4 ; 6) a pour coefficient directeur :", en: "3° The line through A(1; 2) and B(4; 6) has slope:", c: ["4/3", "3/4", "2", "4"], ok: 0,
          sFr: ["a = (6 − 2)/(4 − 1) = 4/3."], sEn: ["a = (6 − 2)/(4 − 1) = 4/3."] }),
        tf({ d: 2, points: 3, fr: "4° Le point C(7 ; 10) appartient à la droite (AB) précédente.", en: "4° Point C(7; 10) lies on the line (AB) above.", ok: true,
          sFr: ["Équation : y = (4/3)(x − 1) + 2. En x = 7 : (4/3)(6) + 2 = 8 + 2 = 10. Vrai."], sEn: ["Equation: y = (4/3)(x − 1) + 2. At x = 7: (4/3)(6) + 2 = 8 + 2 = 10. True."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.STATS", "Exercice 2 – Statistique (5 points)", "Exercise 2 – Statistics (5 marks)",
        "Les notes sur 20 d'une classe de 3e au CES de Nkongsamba sont : 8, 12, 12, 15, 10, 12, 18, 9, 12, 14.",
        "The marks out of 20 of a Form 4 class at Nkongsamba are: 8, 12, 12, 15, 10, 12, 18, 9, 12, 14.", [
        essay({ d: 2, points: 5, fr: "Détermine le mode, la moyenne et l'étendue de cette série, en détaillant tes calculs.", en: "Find the mode, mean and range of this series, showing your calculations.",
          rubric: grid(1, 3, 1),
          sFr: ["Mode = 12 (quatre fois). Somme = 122, moyenne = 12,2.", "Étendue = 18 − 8 = 10."],
          sEn: ["Mode = 12 (four times). Sum = 122, mean = 12.2.", "Range = 18 − 8 = 10."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "MATH", 13, 1, 1, "BEPC – Mathématiques, sujet type n° 13", "BEPC – Mathematics, model paper 13", [
    pA(15, [
      B("MATH.THALES_TRIGO", "Exercice 1 – Géométrie (15 points)", "Exercise 1 – Geometry (15 marks)",
        "Un triangle ABC rectangle en A a AB = 6 cm et AC = 8 cm.", "Triangle ABC right-angled at A has AB = 6 cm and AC = 8 cm.", [
        num({ d: 1, points: 4, fr: "1° Calcule BC en cm.", en: "1° Calculate BC in cm.", ans: 10,
          sFr: ["BC² = 6² + 8² = 100.", "BC = 10 cm."], sEn: ["BC² = 6² + 8² = 100.", "BC = 10 cm."] }),
        num({ d: 2, points: 4, fr: "2° Calcule cos(ABC) sous forme décimale.", en: "2° Calculate cos(ABC) as a decimal.", ans: 0.6,
          sFr: ["cos(ABC) = AB/BC = 6/10 = 0,6."], sEn: ["cos(ABC) = AB/BC = 6/10 = 0.6."] }),
        num({ d: 2, points: 4, fr: "3° M sur [AB] et N sur [AC] avec AM = 3 cm, (MN) // (BC). Calcule MN.", en: "3° M on [AB] and N on [AC] with AM = 3 cm, (MN) // (BC). Calculate MN.", ans: 5,
          sFr: ["AM/AB = 3/6 = 0,5, donc MN = 0,5 × BC = 0,5 × 10.", "MN = 5 cm."], sEn: ["AM/AB = 3/6 = 0.5, so MN = 0.5 × BC = 0.5 × 10.", "MN = 5 cm."] }),
        tf({ d: 1, points: 3, fr: "4° L'aire du triangle ABC vaut 24 cm².", en: "4° The area of triangle ABC is 24 cm².", ok: true,
          sFr: ["Aire = (AB × AC)/2 = (6 × 8)/2 = 24 cm²."], sEn: ["Area = (AB × AC)/2 = (6 × 8)/2 = 24 cm²."] }),
      ]),
    ]),
    pB(5, [
      B("FM.PYRAMIDE_CONE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un artisan de Foumban fabrique un entonnoir en forme de cône de révolution de rayon 7 cm et de hauteur 24 cm (on prend π ≈ 3,14).",
        "A craftsman in Foumban makes a funnel shaped like a cone of revolution with radius 7 cm and height 24 cm (take π ≈ 3.14).", [
        essay({ d: 3, points: 5, fr: "Calcule le volume de l'entonnoir en cm³, puis la longueur de sa génératrice, en justifiant.", en: "Calculate the volume of the funnel in cm³, then the length of its slant height, with justification.",
          rubric: grid(1, 3, 1),
          sFr: ["Volume = (1/3)πr²h = (1/3)(3,14)(49)(24) ≈ 1 230,9 cm³.", "Génératrice g = √(7² + 24²) = √625 = 25 cm."],
          sEn: ["Volume = (1/3)πr²h = (1/3)(3.14)(49)(24) ≈ 1,230.9 cm³.", "Slant height g = √(7² + 24²) = √625 = 25 cm."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – PCT (Physique-Chimie-Technologie) ═══════════════════════════
  mk("BEPC", "PHY", 11, 1, 1, "BEPC – PCT, sujet type n° 11", "BEPC – Physics-Chemistry-Technology, model paper 11", [
    pA(15, [
      B("FS.PHY.ENERGIE_ELEC", "Exercice 1 – Électricité (15 points)", "Exercise 1 – Electricity (15 marks)",
        "Une lampe porte l'indication « 12 V ; 24 W » et fonctionne normalement.", "A lamp is marked “12 V; 24 W” and operates normally.", [
        num({ d: 1, points: 4, fr: "1° Calcule l'intensité du courant traversant la lampe, en ampères.", en: "1° Calculate the current through the lamp, in amperes.", ans: 2,
          sFr: ["I = P/U = 24/12.", "I = 2 A."], sEn: ["I = P/U = 24/12.", "I = 2 A."] }),
        num({ d: 2, points: 4, fr: "2° Calcule la résistance de la lampe en ohms.", en: "2° Calculate the resistance of the lamp in ohms.", ans: 6,
          sFr: ["R = U/I = 12/2.", "R = 6 Ω."], sEn: ["R = U/I = 12/2.", "R = 6 Ω."] }),
        num({ d: 2, points: 4, fr: "3° La lampe fonctionne 3 h. Calcule l'énergie consommée en Wh.", en: "3° The lamp runs for 3 h. Calculate the energy used in Wh.", ans: 72,
          sFr: ["E = P × t = 24 × 3.", "E = 72 Wh."], sEn: ["E = P × t = 24 × 3.", "E = 72 Wh."] }),
        mcq({ d: 1, points: 3, fr: "4° Dans un circuit série, l'intensité est :", en: "4° In a series circuit, the current is:", c: ["la même en tout point", "plus grande près du générateur", "nulle dans la lampe", "variable"], ok: 0,
          sFr: ["En série, l'intensité est identique en tout point du circuit."], sEn: ["In series, the current is the same everywhere in the circuit."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.ATOME_PH", "Exercice 2 – Chimie : l'atome et le pH (5 points)", "Exercise 2 – Chemistry: atom and pH (5 marks)",
        "L'eau de javel vendue au marché de Mvog-Mbi est basique ; le jus de citron est acide.",
        "The bleach sold at Mvog-Mbi market is basic; lemon juice is acidic.", [
        essay({ d: 2, points: 5, fr: "Rappelle l'échelle de pH, classe ces deux produits et explique le danger de mélanger des produits ménagers.", en: "Recall the pH scale, classify these two products and explain the danger of mixing household products.",
          rubric: grid(2, 2, 1),
          sFr: ["pH de 0 à 14 : acide si pH < 7, neutre à 7, basique si pH > 7.", "Citron acide (pH ≈ 2-3), javel basique (pH ≈ 11) ; mélanger javel et acide dégage du dichlore toxique."],
          sEn: ["pH from 0 to 14: acidic if pH < 7, neutral at 7, basic if pH > 7.", "Lemon is acidic (pH ≈ 2-3), bleach basic (pH ≈ 11); mixing bleach and acid releases toxic chlorine gas."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "PHY", 12, 1, 1, "BEPC – PCT, sujet type n° 12", "BEPC – Physics-Chemistry-Technology, model paper 12", [
    pA(15, [
      B("PF.PHY.MACHINES_SIMPLES", "Exercice 1 – Machines simples (15 points)", "Exercise 1 – Simple machines (15 marks)",
        "Un ouvrier soulève une charge de 60 kg à l'aide d'un levier (g = 10 N/kg).", "A worker lifts a 60 kg load with a lever (g = 10 N/kg).", [
        num({ d: 1, points: 4, fr: "1° Calcule le poids de la charge en newtons.", en: "1° Calculate the weight of the load in newtons.", ans: 600,
          sFr: ["P = m × g = 60 × 10.", "P = 600 N."], sEn: ["P = m × g = 60 × 10.", "P = 600 N."] }),
        num({ d: 2, points: 4, fr: "2° Le bras de la charge est 50 cm, celui de la force 200 cm. Calcule la force motrice en N (levier équilibré).", en: "2° The load arm is 50 cm, the effort arm 200 cm. Calculate the effort force in N (balanced lever).", ans: 150,
          sFr: ["F × 200 = 600 × 50 → F = 30 000/200.", "F = 150 N."], sEn: ["F × 200 = 600 × 50 → F = 30,000/200.", "F = 150 N."] }),
        num({ d: 2, points: 4, fr: "3° Il monte ensuite la charge de 2 m. Calcule le travail du poids en joules.", en: "3° He then raises the load by 2 m. Calculate the work of the weight in joules.", ans: 1200,
          sFr: ["W = P × h = 600 × 2.", "W = 1 200 J."], sEn: ["W = P × h = 600 × 2.", "W = 1,200 J."] }),
        tf({ d: 2, points: 3, fr: "4° Un levier permet de réduire la force à fournir mais pas le travail à effectuer.", en: "4° A lever reduces the force needed but not the work to be done.", ok: true,
          sFr: ["Le levier ne crée pas d'énergie : il échange force et déplacement, le travail reste le même (aux frottements près)."], sEn: ["A lever creates no energy: it trades force for displacement, work stays the same (ignoring friction)."] }),
      ]),
    ]),
    pB(5, [
      B("FS.CHI.METAUX", "Exercice 2 – Les métaux (5 points)", "Exercise 2 – Metals (5 marks)",
        "Les portails en fer des maisons de Garoua rouillent vite en saison des pluies.",
        "The iron gates of houses in Garoua rust quickly in the rainy season.", [
        essay({ d: 2, points: 5, fr: "Explique le phénomène de rouille, nomme les deux éléments en cause et propose deux moyens de protéger le fer.", en: "Explain rusting, name the two elements involved and suggest two ways to protect iron.",
          rubric: grid(2, 2, 1),
          sFr: ["La rouille est l'oxydation du fer par le dioxygène en présence d'eau (humidité).", "Protection : peinture, galvanisation (couche de zinc), graissage ou acier inoxydable."],
          sEn: ["Rust is the oxidation of iron by oxygen in the presence of water (moisture).", "Protection: paint, galvanising (zinc layer), greasing or stainless steel."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "PHY", 13, 1, 1, "BEPC – PCT, sujet type n° 13", "BEPC – Physics-Chemistry-Technology, model paper 13", [
    pA(15, [
      B("PF.PHY.ALTERNATIF_3E", "Exercice 1 – Courant alternatif (15 points)", "Exercise 1 – Alternating current (15 marks)",
        "Le secteur domestique au Cameroun délivre une tension alternative de valeur efficace 220 V et de fréquence 50 Hz.",
        "The mains supply in Cameroon delivers an alternating voltage of RMS value 220 V and frequency 50 Hz.", [
        num({ d: 2, points: 4, fr: "1° Calcule la période de ce courant en millisecondes.", en: "1° Calculate the period of this current in milliseconds.", ans: 20,
          sFr: ["T = 1/f = 1/50 = 0,02 s.", "T = 20 ms."], sEn: ["T = 1/f = 1/50 = 0.02 s.", "T = 20 ms."] }),
        mcq({ d: 2, points: 4, fr: "2° La valeur maximale (amplitude) de cette tension est environ :", en: "2° The maximum (peak) value of this voltage is about:", c: ["311 V", "220 V", "440 V", "156 V"], ok: 0,
          sFr: ["Umax = Ueff × √2 = 220 × 1,414 ≈ 311 V."], sEn: ["Umax = Urms × √2 = 220 × 1.414 ≈ 311 V."] }),
        tf({ d: 1, points: 4, fr: "3° Un courant alternatif change périodiquement de sens.", en: "3° An alternating current periodically reverses direction.", ok: true,
          sFr: ["C'est la définition du courant alternatif : son sens s'inverse à chaque demi-période."], sEn: ["That is the definition of alternating current: it reverses each half-period."] }),
        mcq({ d: 1, points: 3, fr: "4° L'appareil qui mesure une tension est :", en: "4° The instrument that measures a voltage is:", c: ["le voltmètre", "l'ampèremètre", "le thermomètre", "la balance"], ok: 0,
          sFr: ["Le voltmètre, branché en dérivation, mesure la tension."], sEn: ["The voltmeter, connected in parallel, measures voltage."] }),
      ]),
    ]),
    pB(5, [
      B("PF.CHI.PETROLE_PLASTIQUES", "Exercice 2 – Pétrole et plastiques (5 points)", "Exercise 2 – Oil and plastics (5 marks)",
        "La raffinerie de Limbe (SONARA) sépare les produits du pétrole brut ; les sachets plastiques encombrent les rues.",
        "The Limbe refinery (SONARA) separates crude-oil products; plastic bags clog the streets.", [
        essay({ d: 2, points: 5, fr: "Nomme la technique de séparation des produits pétroliers, cite deux produits obtenus et explique un impact des plastiques sur l'environnement.", en: "Name the technique used to separate petroleum products, cite two products obtained and explain one environmental impact of plastics.",
          rubric: grid(2, 2, 1),
          sFr: ["La distillation fractionnée sépare selon les températures d'ébullition.", "Produits : essence, gazole, kérosène, bitume. Les plastiques non biodégradables bouchent les caniveaux et polluent les sols."],
          sEn: ["Fractional distillation separates by boiling points.", "Products: petrol, diesel, kerosene, bitumen. Non-biodegradable plastics block drains and pollute soils."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – SVT ═══════════════════════════
  mk("BEPC", "SVT", 11, 1, 1, "BEPC – SVT, sujet type n° 11", "BEPC – Biology & Earth sciences, model paper 11", [
    pA(15, [
      B("FS.SVT.CIRCULATION", "Exercice 1 – Circulation sanguine (15 points)", "Exercise 1 – Blood circulation (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Le sang riche en dioxygène est transporté par :", en: "1° Oxygen-rich blood is carried by:", c: ["les artères (sauf l'artère pulmonaire)", "les veines caves", "les capillaires des poumons uniquement", "le tube digestif"], ok: 0,
          sFr: ["Les artères partent du cœur ; elles portent du sang oxygéné, sauf l'artère pulmonaire."], sEn: ["Arteries leave the heart carrying oxygenated blood, except the pulmonary artery."] }),
        tf({ d: 2, points: 4, fr: "2° Le cœur humain possède quatre cavités.", en: "2° The human heart has four chambers.", ok: true,
          sFr: ["Deux oreillettes et deux ventricules : quatre cavités."], sEn: ["Two atria and two ventricles: four chambers."] }),
        num({ d: 2, points: 4, fr: "3° Un cœur bat 75 fois par minute. Combien de battements en une heure ?", en: "3° A heart beats 75 times per minute. How many beats in one hour?", ans: 4500,
          sFr: ["75 × 60 = 4 500 battements."], sEn: ["75 × 60 = 4,500 beats."] }),
        mcq({ d: 2, points: 3, fr: "4° Le groupe sanguin donneur universel est :", en: "4° The universal donor blood group is:", c: ["O−", "AB+", "A+", "B−"], ok: 0,
          sFr: ["O− ne porte ni antigène A, ni B, ni rhésus : donneur universel."], sEn: ["O− carries no A, B or Rhesus antigen: universal donor."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.MICROBIO", "Exercice 2 – Microbes et hygiène (5 points)", "Exercise 2 – Microbes and hygiene (5 marks)",
        "Pendant une épidémie de choléra à Douala, le chef de quartier sensibilise les habitants.",
        "During a cholera outbreak in Douala, the neighbourhood head sensitises residents.", [
        essay({ d: 2, points: 5, fr: "Explique comment le choléra se transmet et propose trois mesures d'hygiène pour s'en protéger.", en: "Explain how cholera is transmitted and suggest three hygiene measures to prevent it.",
          rubric: grid(2, 2, 1),
          sFr: ["Le choléra (bactérie) se transmet par l'eau et les aliments souillés par les matières fécales.", "Mesures : boire de l'eau potable/bouillie, se laver les mains au savon, bien cuire les aliments, assainir les latrines."],
          sEn: ["Cholera (a bacterium) spreads through water and food soiled by faeces.", "Measures: drink safe/boiled water, wash hands with soap, cook food well, keep latrines clean."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "SVT", 12, 1, 1, "BEPC – SVT, sujet type n° 12", "BEPC – Biology & Earth sciences, model paper 12", [
    pA(15, [
      B("FS.SVT.ECOLOGIE", "Exercice 1 – Écologie (15 points)", "Exercise 1 – Ecology (15 marks)",
        "Dans la forêt de Korup, on observe : herbes → antilopes → panthères.", "In Korup forest one observes: grass → antelopes → leopards.", [
        mcq({ d: 1, points: 4, fr: "1° Dans cette chaîne, les herbes sont :", en: "1° In this chain, the grasses are:", c: ["des producteurs", "des consommateurs", "des décomposeurs", "des prédateurs"], ok: 0,
          sFr: ["Les végétaux chlorophylliens produisent leur matière : producteurs."], sEn: ["Green plants make their own matter: producers."] }),
        mcq({ d: 2, points: 4, fr: "2° Les panthères sont des consommateurs :", en: "2° Leopards are consumers of:", c: ["secondaires", "primaires", "tertiaires", "producteurs"], ok: 0,
          sFr: ["Antilope = consommateur primaire ; panthère qui la mange = consommateur secondaire."], sEn: ["Antelope = primary consumer; the leopard that eats it = secondary consumer."] }),
        tf({ d: 2, points: 4, fr: "3° La disparition des antilopes menacerait la survie des panthères.", en: "3° The disappearance of antelopes would threaten the leopards' survival.", ok: true,
          sFr: ["Les panthères dépendent des antilopes comme source de nourriture : rupture de la chaîne."], sEn: ["Leopards depend on antelopes for food: the chain breaks."] }),
        mcq({ d: 1, points: 3, fr: "4° Les êtres qui décomposent les cadavres sont :", en: "4° The organisms that decompose dead bodies are:", c: ["les champignons et bactéries", "les antilopes", "les herbes", "les panthères"], ok: 0,
          sFr: ["Champignons et bactéries décomposeurs recyclent la matière organique."], sEn: ["Decomposer fungi and bacteria recycle organic matter."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.SOLS_ROCHES", "Exercice 2 – Sols et roches (5 points)", "Exercise 2 – Soils and rocks (5 marks)",
        "Les sols volcaniques du mont Cameroun sont réputés très fertiles pour les cultures.",
        "The volcanic soils of Mount Cameroon are known to be very fertile for crops.", [
        essay({ d: 2, points: 5, fr: "Explique l'origine de ces sols volcaniques et deux raisons de leur fertilité, puis cite une mesure de conservation du sol.", en: "Explain the origin of these volcanic soils and two reasons for their fertility, then cite one soil-conservation measure.",
          rubric: grid(2, 2, 1),
          sFr: ["Ils proviennent de l'altération des laves refroidies du volcan.", "Riches en minéraux (potassium, phosphore) et en matière organique. Conservation : reboisement, cultures en terrasses, jachère."],
          sEn: ["They come from the weathering of cooled volcanic lava.", "Rich in minerals (potassium, phosphorus) and organic matter. Conservation: reforestation, terrace farming, fallowing."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "SVT", 13, 1, 1, "BEPC – SVT, sujet type n° 13", "BEPC – Biology & Earth sciences, model paper 13", [
    pA(15, [
      B("SVT.REPRO_SANTE", "Exercice 1 – Reproduction et santé (15 points)", "Exercise 1 – Reproduction and health (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° La cellule reproductrice femelle est :", en: "1° The female reproductive cell is:", c: ["l'ovule", "le spermatozoïde", "le zygote", "le placenta"], ok: 0,
          sFr: ["L'ovule est le gamète femelle ; le spermatozoïde est le gamète mâle."], sEn: ["The ovum is the female gamete; the sperm is the male gamete."] }),
        tf({ d: 2, points: 4, fr: "2° La fécondation est la rencontre d'un ovule et d'un spermatozoïde.", en: "2° Fertilisation is the meeting of an ovum and a sperm.", ok: true,
          sFr: ["La fécondation forme la cellule-œuf (zygote)."], sEn: ["Fertilisation forms the egg cell (zygote)."] }),
        num({ d: 2, points: 4, fr: "3° La grossesse humaine dure environ 9 mois. Combien de semaines (1 mois ≈ 4 semaines) ?", en: "3° Human pregnancy lasts about 9 months. How many weeks (1 month ≈ 4 weeks)?", ans: 36,
          sFr: ["9 × 4 = 36 semaines (environ)."], sEn: ["9 × 4 = 36 weeks (approximately)."] }),
        mcq({ d: 2, points: 3, fr: "4° Une IST d'origine virale est :", en: "4° A virus-caused STI is:", c: ["le VIH/SIDA", "la syphilis", "la gonococcie", "la candidose"], ok: 0,
          sFr: ["Le VIH est un virus ; syphilis et gonococcie sont bactériennes."], sEn: ["HIV is a virus; syphilis and gonorrhoea are bacterial."] }),
      ]),
    ]),
    pB(5, [
      B("FX.SVT.IST_4E", "Exercice 2 – Prévention des IST (5 points)", "Exercise 2 – STI prevention (5 marks)",
        "Un club de santé d'un lycée de Bamenda prépare une causerie sur les infections sexuellement transmissibles.",
        "A health club in a Bamenda secondary school is preparing a talk on sexually transmitted infections.", [
        essay({ d: 2, points: 5, fr: "Cite deux modes de transmission des IST et propose trois moyens de prévention adaptés aux jeunes.", en: "Cite two ways STIs are transmitted and suggest three prevention methods suited to young people.",
          rubric: grid(2, 2, 1),
          sFr: ["Transmission : rapports sexuels non protégés, sang contaminé, de la mère à l'enfant.", "Prévention : abstinence/fidélité, préservatif, dépistage, éviter objets tranchants partagés."],
          sEn: ["Transmission: unprotected sex, contaminated blood, mother to child.", "Prevention: abstinence/faithfulness, condoms, screening, avoid sharing sharp objects."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – INFORMATIQUE ═══════════════════════════
  mk("BEPC", "INFO", 11, 1, 1, "BEPC – Informatique, sujet type n° 11", "BEPC – Computer science, model paper 11", [
    pA(15, [
      B("FS.INFO.ARCHI", "Exercice 1 – Architecture de l'ordinateur (15 points)", "Exercise 1 – Computer architecture (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Le « cerveau » de l'ordinateur qui exécute les instructions est :", en: "1° The computer's “brain” that executes instructions is:", c: ["le processeur (CPU)", "l'écran", "le disque dur", "le clavier"], ok: 0,
          sFr: ["Le processeur (CPU) traite les instructions."], sEn: ["The processor (CPU) processes instructions."] }),
        mcq({ d: 2, points: 4, fr: "2° La mémoire vive (RAM) est :", en: "2° The random-access memory (RAM) is:", c: ["volatile : elle perd ses données à l'extinction", "permanente", "un périphérique de sortie", "un logiciel"], ok: 0,
          sFr: ["La RAM est volatile : son contenu disparaît quand on éteint."], sEn: ["RAM is volatile: its content is lost when powered off."] }),
        mcq({ d: 1, points: 4, fr: "3° Un périphérique de sortie est :", en: "3° An output device is:", c: ["l'imprimante", "la souris", "le clavier", "le scanner"], ok: 0,
          sFr: ["L'imprimante restitue l'information : périphérique de sortie."], sEn: ["A printer outputs information: output device."] }),
        num({ d: 2, points: 3, fr: "4° Un disque a une capacité de 500 Go. Combien de fichiers de 2 Go peut-il contenir ?", en: "4° A disk has 500 GB. How many 2 GB files can it hold?", ans: 250,
          sFr: ["500 / 2 = 250 fichiers."], sEn: ["500 / 2 = 250 files."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CITOYEN", "Exercice 2 – Citoyenneté numérique (5 points)", "Exercise 2 – Digital citizenship (5 marks)",
        "Un élève reçoit sur les réseaux sociaux un message lui promettant de l'argent s'il envoie son code de transfert mobile.",
        "A pupil receives a social-media message promising money if they send their mobile-money code.", [
        essay({ d: 2, points: 5, fr: "Identifie le danger, explique pourquoi il ne faut pas répondre, et donne deux règles de sécurité en ligne.", en: "Identify the danger, explain why not to reply, and give two online-safety rules.",
          rubric: grid(2, 2, 1),
          sFr: ["C'est une arnaque (hameçonnage) visant à voler son argent mobile.", "Ne jamais partager ses codes ; vérifier la source, utiliser un mot de passe fort, ne pas cliquer sur des liens douteux."],
          sEn: ["It is a scam (phishing) aiming to steal mobile money.", "Never share codes; check the source, use a strong password, do not click suspicious links."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "INFO", 12, 1, 1, "BEPC – Informatique, sujet type n° 12", "BEPC – Computer science, model paper 12", [
    pA(15, [
      B("FS.INFO.CODAGE", "Exercice 1 – Codage de l'information (15 points)", "Exercise 1 – Data coding (15 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Convertis le nombre binaire 1010 en décimal.", en: "1° Convert the binary number 1010 to decimal.", ans: 10,
          sFr: ["1010₂ = 8 + 0 + 2 + 0 = 10."], sEn: ["1010₂ = 8 + 0 + 2 + 0 = 10."] }),
        num({ d: 2, points: 4, fr: "2° Combien de bits y a-t-il dans un octet ?", en: "2° How many bits are there in a byte?", ans: 8,
          sFr: ["Un octet = 8 bits."], sEn: ["One byte = 8 bits."] }),
        mcq({ d: 1, points: 4, fr: "3° Dans un ordinateur, l'information est codée en :", en: "3° In a computer, information is coded in:", c: ["système binaire (0 et 1)", "chiffres romains", "base 10 uniquement", "lettres"], ok: 0,
          sFr: ["Les ordinateurs utilisent le binaire (0 et 1)."], sEn: ["Computers use binary (0 and 1)."] }),
        num({ d: 2, points: 3, fr: "4° Convertis 13 (décimal) en binaire ; donne le résultat lu comme nombre décimal (ex. 1101 → 1101).", en: "4° Convert 13 (decimal) to binary; give the result read as a decimal number (e.g. 1101 → 1101).", ans: 1101,
          sFr: ["13 = 8 + 4 + 1 = 1101₂."], sEn: ["13 = 8 + 4 + 1 = 1101₂."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Algorithmique (5 points)", "Exercise 2 – Algorithmics (5 marks)",
        "On veut un algorithme qui lit deux nombres a et b et affiche le plus grand.",
        "We want an algorithm that reads two numbers a and b and prints the larger one.", [
        essay({ d: 2, points: 5, fr: "Écris en pseudo-code un algorithme lisant a et b et affichant le plus grand des deux.", en: "Write in pseudocode an algorithm that reads a and b and prints the larger of the two.",
          rubric: grid(1, 3, 1),
          sFr: ["Lire a, b ; Si a > b Alors Écrire(a) Sinon Écrire(b) FinSi.", "Les deux cas (a > b et a ≤ b) doivent être traités."],
          sEn: ["Read a, b; If a > b Then Print(a) Else Print(b) EndIf.", "Both cases (a > b and a ≤ b) must be handled."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "INFO", 13, 1, 1, "BEPC – Informatique, sujet type n° 13", "BEPC – Computer science, model paper 13", [
    pA(15, [
      B("FS.INFO.PROG", "Exercice 1 – Logiciels et programmation (15 points)", "Exercise 1 – Software and programming (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Un logiciel de traitement de texte est :", en: "1° A word-processing software is:", c: ["un logiciel d'application", "un système d'exploitation", "un périphérique", "un virus"], ok: 0,
          sFr: ["Le traitement de texte est un logiciel d'application."], sEn: ["A word processor is an application software."] }),
        mcq({ d: 2, points: 4, fr: "2° Le système d'exploitation sert à :", en: "2° An operating system is used to:", c: ["gérer les ressources de l'ordinateur", "imprimer uniquement", "surfer sur internet", "stocker l'électricité"], ok: 0,
          sFr: ["Le système d'exploitation (ex. Windows, Linux) gère matériel et logiciels."], sEn: ["The operating system (e.g. Windows, Linux) manages hardware and software."] }),
        mcq({ d: 2, points: 4, fr: "3° L'extension d'un fichier image est souvent :", en: "3° An image file extension is often:", c: [".jpg", ".exe", ".mp3", ".docx"], ok: 0,
          sFr: [".jpg (ou .png) désigne une image ; .mp3 un son ; .docx un document texte."], sEn: [".jpg (or .png) is an image; .mp3 is sound; .docx a text document."] }),
        tf({ d: 1, points: 3, fr: "4° Il faut toujours sauvegarder son travail régulièrement.", en: "4° One should always save work regularly.", ok: true,
          sFr: ["En cas de coupure de courant, le travail non sauvegardé est perdu."], sEn: ["In a power cut, unsaved work is lost."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.ARCHI", "Exercice 2 – Entretien du matériel (5 points)", "Exercise 2 – Hardware maintenance (5 marks)",
        "La salle informatique d'un collège de Bertoua subit des coupures de courant fréquentes.",
        "The computer room of a school in Bertoua suffers frequent power cuts.", [
        essay({ d: 2, points: 5, fr: "Explique un risque des coupures pour les ordinateurs et propose deux mesures de protection du matériel.", en: "Explain one risk power cuts pose to computers and suggest two measures to protect the equipment.",
          rubric: grid(2, 2, 1),
          sFr: ["Les coupures brutales peuvent endommager le disque et faire perdre les données.", "Protection : onduleur (UPS), régulateur de tension, éteindre proprement, sauvegardes régulières."],
          sEn: ["Sudden cuts can damage the disk and lose data.", "Protection: a UPS, voltage regulator, proper shutdown, regular backups."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE C – MATHÉMATIQUES ═══════════════════════════
  mk("PROBATOIRE_C", "MATH", 11, 1, 1, "Probatoire C – Mathématiques, sujet type n° 11", "Probatoire C – Mathematics, model paper 11", [
    pA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (15 points)", "Exercise 1 – Quadratics (15 marks)",
        "On considère le polynôme P(x) = 2x² − 7x + 3.", "Consider the polynomial P(x) = 2x² − 7x + 3.", [
        num({ d: 2, points: 4, fr: "1° Calcule le discriminant Δ de P.", en: "1° Calculate the discriminant Δ of P.", ans: 25,
          sFr: ["Δ = b² − 4ac = 49 − 24 = 25."], sEn: ["Δ = b² − 4ac = 49 − 24 = 25."] }),
        num({ d: 2, points: 4, fr: "2° Donne la plus grande racine de P.", en: "2° Give the larger root of P.", ans: 3,
          sFr: ["x = (7 ± 5)/4 → 3 ou 1/2.", "La plus grande est 3."], sEn: ["x = (7 ± 5)/4 → 3 or 1/2.", "The larger is 3."] }),
        mcq({ d: 2, points: 4, fr: "3° La forme factorisée de P est :", en: "3° The factorised form of P is:", c: ["2(x − 3)(x − 1/2)", "(x − 3)(x − 1/2)", "2(x + 3)(x + 1/2)", "(2x − 3)(x − 1)"], ok: 0,
          sFr: ["P = a(x − x₁)(x − x₂) = 2(x − 3)(x − 1/2)."], sEn: ["P = a(x − x₁)(x − x₂) = 2(x − 3)(x − 1/2)."] }),
        tf({ d: 2, points: 3, fr: "4° La somme des racines de P vaut 7/2.", en: "4° The sum of the roots of P is 7/2.", ok: true,
          sFr: ["Somme = −b/a = 7/2 (= 3 + 1/2)."], sEn: ["Sum = −b/a = 7/2 (= 3 + 1/2)."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.DENOMBR", "Exercice 2 – Dénombrement (5 points)", "Exercise 2 – Counting (5 marks)",
        "Un comité de 3 élèves doit être choisi parmi 5 filles et 4 garçons d'un lycée de Yaoundé.",
        "A committee of 3 pupils is to be chosen from 5 girls and 4 boys of a Yaoundé secondary school.", [
        essay({ d: 2, points: 5, fr: "Détermine le nombre de comités possibles, puis le nombre de comités comptant exactement 2 filles, en justifiant.", en: "Find the number of possible committees, then the number with exactly 2 girls, with justification.",
          rubric: grid(1, 3, 1),
          sFr: ["Total = C(9,3) = 84 comités.", "Exactement 2 filles : C(5,2) × C(4,1) = 10 × 4 = 40."],
          sEn: ["Total = C(9,3) = 84 committees.", "Exactly 2 girls: C(5,2) × C(4,1) = 10 × 4 = 40."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "MATH", 12, 1, 1, "Probatoire C – Mathématiques, sujet type n° 12", "Probatoire C – Mathematics, model paper 12", [
    pA(15, [
      B("FM.SYSTEMES_PL", "Exercice 1 – Systèmes linéaires (15 points)", "Exercise 1 – Linear systems (15 marks)",
        "On donne le système : 2x + y = 7 et x − y = 2.", "Given the system: 2x + y = 7 and x − y = 2.", [
        num({ d: 2, points: 5, fr: "1° Résous le système et donne la valeur de x.", en: "1° Solve the system and give x.", ans: 3,
          sFr: ["Addition : 3x = 9 → x = 3."], sEn: ["Adding: 3x = 9 → x = 3."] }),
        num({ d: 2, points: 5, fr: "2° Donne la valeur de y.", en: "2° Give the value of y.", ans: 1,
          sFr: ["x − y = 2 → 3 − y = 2 → y = 1."], sEn: ["x − y = 2 → 3 − y = 2 → y = 1."] }),
        tf({ d: 2, points: 5, fr: "3° Le couple (3 ; 1) vérifie 2x + y = 7.", en: "3° The pair (3; 1) satisfies 2x + y = 7.", ok: true,
          sFr: ["2(3) + 1 = 7. Vrai."], sEn: ["2(3) + 1 = 7. True."] }),
      ]),
    ]),
    pB(5, [
      B("FM.EQ_TRIGO", "Exercice 2 – Trigonométrie (5 points)", "Exercise 2 – Trigonometry (5 marks)",
        "Résoudre dans [0 ; 2π[ l'équation 2cos x − 1 = 0.", "Solve in [0; 2π[ the equation 2cos x − 1 = 0.", [
        essay({ d: 2, points: 5, fr: "Résous l'équation 2cos x − 1 = 0 sur [0 ; 2π[ et place les solutions sur le cercle trigonométrique.", en: "Solve 2cos x − 1 = 0 on [0; 2π[ and place the solutions on the unit circle.",
          rubric: grid(1, 3, 1),
          sFr: ["cos x = 1/2 → x = π/3 ou x = −π/3 ≡ 5π/3.", "Solutions sur [0 ; 2π[ : π/3 et 5π/3."],
          sEn: ["cos x = 1/2 → x = π/3 or x = −π/3 ≡ 5π/3.", "Solutions on [0; 2π[: π/3 and 5π/3."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "MATH", 13, 1, 1, "Probatoire C – Mathématiques, sujet type n° 13", "Probatoire C – Mathematics, model paper 13", [
    pA(15, [
      B("MATH.VECT_BARY", "Exercice 1 – Vecteurs et barycentre (15 points)", "Exercise 1 – Vectors and barycentre (15 marks)",
        "Dans le plan, A, B, C sont trois points. G est le barycentre de (A,1),(B,1),(C,1).",
        "In the plane, A, B, C are three points. G is the barycentre of (A,1),(B,1),(C,1).", [
        mcq({ d: 1, points: 5, fr: "1° Le barycentre G de poids égaux est :", en: "1° The equal-weight barycentre G is:", c: ["le centre de gravité (isobarycentre) du triangle", "le milieu de [AB]", "le sommet A", "hors du plan"], ok: 0,
          sFr: ["Avec des poids égaux, G est l'isobarycentre (centre de gravité) du triangle."], sEn: ["With equal weights, G is the centroid of the triangle."] }),
        tf({ d: 2, points: 5, fr: "2° On a vec(GA) + vec(GB) + vec(GC) = vec(0).", en: "2° We have vec(GA) + vec(GB) + vec(GC) = vec(0).", ok: true,
          sFr: ["Propriété caractéristique de l'isobarycentre de trois points."], sEn: ["Characteristic property of the centroid of three points."] }),
        num({ d: 2, points: 5, fr: "3° A(0;0), B(6;0), C(0;6). Donne l'abscisse de G.", en: "3° A(0;0), B(6;0), C(0;6). Give the x-coordinate of G.", ans: 2,
          sFr: ["x_G = (0 + 6 + 0)/3 = 2."], sEn: ["x_G = (0 + 6 + 0)/3 = 2."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.SECOND_DEGRE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un planteur de Mbalmayo clôture un enclos rectangulaire contre un mur ; il dispose de 40 m de grillage pour les trois côtés et veut l'aire maximale.",
        "A farmer in Mbalmayo fences a rectangular pen against a wall; he has 40 m of fencing for the three sides and wants the maximum area.", [
        essay({ d: 3, points: 5, fr: "En notant x la largeur, exprime l'aire en fonction de x, puis trouve x donnant l'aire maximale.", en: "Letting x be the width, express the area in terms of x, then find x giving the maximum area.",
          rubric: grid(1, 3, 1),
          sFr: ["Longueur = 40 − 2x ; aire A(x) = x(40 − 2x) = −2x² + 40x.", "Maximum au sommet x = −b/2a = 40/4 = 10 m (aire 200 m²)."],
          sEn: ["Length = 40 − 2x; area A(x) = x(40 − 2x) = −2x² + 40x.", "Maximum at vertex x = −b/2a = 40/4 = 10 m (area 200 m²)."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE C – PHYSIQUE ═══════════════════════════
  mk("PROBATOIRE_C", "PHY", 11, 1, 1, "Probatoire C – Physique, sujet type n° 11", "Probatoire C – Physics, model paper 11", [
    pA(15, [
      B("PHY.ENERGIE", "Exercice 1 – Travail et énergie (15 points)", "Exercise 1 – Work and energy (15 marks)",
        "Une caisse de masse 20 kg est tirée sur 5 m par une force horizontale de 80 N (g = 10 N/kg).",
        "A 20 kg crate is pulled 5 m by a horizontal force of 80 N (g = 10 N/kg).", [
        num({ d: 1, points: 5, fr: "1° Calcule le travail de la force en joules.", en: "1° Calculate the work of the force in joules.", ans: 400,
          sFr: ["W = F × d = 80 × 5.", "W = 400 J."], sEn: ["W = F × d = 80 × 5.", "W = 400 J."] }),
        num({ d: 2, points: 5, fr: "2° La caisse est ensuite soulevée de 2 m. Calcule l'énergie potentielle acquise en joules.", en: "2° The crate is then lifted 2 m. Calculate the potential energy gained in joules.", ans: 400,
          sFr: ["Ep = m·g·h = 20 × 10 × 2.", "Ep = 400 J."], sEn: ["Ep = m·g·h = 20 × 10 × 2.", "Ep = 400 J."] }),
        mcq({ d: 2, points: 5, fr: "3° L'unité de puissance dans le Système International est :", en: "3° The SI unit of power is:", c: ["le watt (W)", "le joule (J)", "le newton (N)", "le pascal (Pa)"], ok: 0,
          sFr: ["La puissance se mesure en watts (1 W = 1 J/s)."], sEn: ["Power is measured in watts (1 W = 1 J/s)."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CALORIMETRIE", "Exercice 2 – Calorimétrie (5 points)", "Exercise 2 – Calorimetry (5 marks)",
        "On chauffe 2 kg d'eau de 25 °C à 75 °C (capacité thermique de l'eau c = 4 200 J/kg/°C).",
        "2 kg of water is heated from 25 °C to 75 °C (specific heat of water c = 4,200 J/kg/°C).", [
        essay({ d: 2, points: 5, fr: "Calcule la quantité de chaleur nécessaire, en détaillant la formule et l'application numérique.", en: "Calculate the heat required, detailing the formula and numerical application.",
          rubric: grid(1, 3, 1),
          sFr: ["Q = m·c·ΔT, avec ΔT = 75 − 25 = 50 °C.", "Q = 2 × 4 200 × 50 = 420 000 J = 420 kJ."],
          sEn: ["Q = m·c·ΔT, with ΔT = 75 − 25 = 50 °C.", "Q = 2 × 4,200 × 50 = 420,000 J = 420 kJ."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "PHY", 12, 1, 1, "Probatoire C – Physique, sujet type n° 12", "Probatoire C – Physics, model paper 12", [
    pA(15, [
      B("FS.PHY.CHAMP_ELEC", "Exercice 1 – Champ électrique (15 points)", "Exercise 1 – Electric field (15 marks)",
        "Deux plaques parallèles distantes de 2 cm sont soumises à une tension de 600 V.",
        "Two parallel plates 2 cm apart are subject to a voltage of 600 V.", [
        num({ d: 2, points: 5, fr: "1° Calcule l'intensité du champ électrique uniforme en V/m.", en: "1° Calculate the uniform electric field in V/m.", ans: 30000,
          sFr: ["E = U/d = 600 / 0,02.", "E = 30 000 V/m."], sEn: ["E = U/d = 600 / 0.02.", "E = 30,000 V/m."] }),
        num({ d: 2, points: 5, fr: "2° Une charge q = 2 × 10⁻⁶ C est placée dans ce champ. Calcule la force en newtons.", en: "2° A charge q = 2 × 10⁻⁶ C is placed in this field. Calculate the force in newtons.", ans: 0.06,
          sFr: ["F = qE = 2 × 10⁻⁶ × 30 000.", "F = 0,06 N."], sEn: ["F = qE = 2 × 10⁻⁶ × 30,000.", "F = 0.06 N."] }),
        mcq({ d: 1, points: 5, fr: "3° Le champ électrique entre deux plaques planes est dirigé :", en: "3° The field between two flat plates points:", c: ["de la plaque + vers la plaque −", "de − vers +", "dans tous les sens", "nul partout"], ok: 0,
          sFr: ["Par convention, E va de la plaque positive vers la négative."], sEn: ["By convention, E goes from the positive plate to the negative."] }),
      ]),
    ]),
    pB(5, [
      B("FX.PHY.LENTILLES", "Exercice 2 – Lentilles (5 points)", "Exercise 2 – Lenses (5 marks)",
        "Un objet est placé à 30 cm d'une lentille convergente de distance focale 10 cm.",
        "An object is placed 30 cm from a converging lens of focal length 10 cm.", [
        essay({ d: 3, points: 5, fr: "À l'aide de la relation de conjugaison 1/OA' − 1/OA = 1/f, calcule la position de l'image puis le grandissement.", en: "Using 1/OA' − 1/OA = 1/f, calculate the image position then the magnification.",
          rubric: grid(1, 3, 1),
          sFr: ["Avec OA = −30 et f = 10 : 1/OA' = 1/10 + 1/(−30) = 2/30, OA' = 15 cm.", "Grandissement γ = OA'/OA = 15/(−30) = −0,5 (image réelle, renversée, réduite)."],
          sEn: ["With OA = −30 and f = 10: 1/OA' = 1/10 + 1/(−30) = 2/30, OA' = 15 cm.", "Magnification γ = OA'/OA = 15/(−30) = −0.5 (real, inverted, reduced image)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "PHY", 13, 1, 1, "Probatoire C – Physique, sujet type n° 13", "Probatoire C – Physics, model paper 13", [
    pA(15, [
      B("PHY.ENERGIE", "Exercice 1 – Énergie électrique (15 points)", "Exercise 1 – Electrical energy (15 marks)",
        "Un chauffe-eau de 2 000 W fonctionne 1 h 30 ; le kWh est facturé 79 FCFA par ENEO.",
        "A 2,000 W water heater runs for 1 h 30; the kWh is billed at 79 FCFA by ENEO.", [
        num({ d: 2, points: 5, fr: "1° Calcule l'énergie consommée en kWh.", en: "1° Calculate the energy used in kWh.", ans: 3,
          sFr: ["E = P × t = 2 kW × 1,5 h.", "E = 3 kWh."], sEn: ["E = P × t = 2 kW × 1.5 h.", "E = 3 kWh."] }),
        num({ d: 2, points: 5, fr: "2° Calcule le coût de ce fonctionnement en FCFA.", en: "2° Calculate the cost of this operation in FCFA.", ans: 237,
          sFr: ["Coût = 3 × 79.", "Coût = 237 FCFA."], sEn: ["Cost = 3 × 79.", "Cost = 237 FCFA."] }),
        tf({ d: 1, points: 5, fr: "3° 1 kWh est l'énergie d'un appareil de 1 kW en 1 heure.", en: "3° 1 kWh is the energy of a 1 kW device in 1 hour.", ok: true,
          sFr: ["Par définition, 1 kWh = 1 kW × 1 h."], sEn: ["By definition, 1 kWh = 1 kW × 1 h."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CALORIMETRIE", "Exercice 2 – Changement d'état (5 points)", "Exercise 2 – Change of state (5 marks)",
        "On veut faire fondre 500 g de glace à 0 °C (chaleur latente de fusion Lf = 334 000 J/kg).",
        "We want to melt 500 g of ice at 0 °C (latent heat of fusion Lf = 334,000 J/kg).", [
        essay({ d: 2, points: 5, fr: "Calcule la chaleur nécessaire à la fusion, et explique pourquoi la température reste à 0 °C pendant la fonte.", en: "Calculate the heat needed for melting, and explain why the temperature stays at 0 °C during melting.",
          rubric: grid(1, 3, 1),
          sFr: ["Q = m·Lf = 0,5 × 334 000 = 167 000 J.", "Pendant un changement d'état, la chaleur sert à défaire la structure solide, pas à élever la température."],
          sEn: ["Q = m·Lf = 0.5 × 334,000 = 167,000 J.", "During a change of state, heat breaks the solid structure rather than raising temperature."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE C – CHIMIE ═══════════════════════════
  mk("PROBATOIRE_C", "CHI", 11, 1, 1, "Probatoire C – Chimie, sujet type n° 11", "Probatoire C – Chemistry, model paper 11", [
    pA(15, [
      B("CHI.MOLE", "Exercice 1 – La mole (15 points)", "Exercise 1 – The mole (15 marks)",
        "On dispose de 36 g d'eau (M(H₂O) = 18 g/mol ; nombre d'Avogadro N = 6,02 × 10²³/mol).",
        "We have 36 g of water (M(H₂O) = 18 g/mol; Avogadro number N = 6.02 × 10²³/mol).", [
        num({ d: 1, points: 5, fr: "1° Calcule la quantité de matière en mol.", en: "1° Calculate the amount of substance in mol.", ans: 2,
          sFr: ["n = m/M = 36/18.", "n = 2 mol."], sEn: ["n = m/M = 36/18.", "n = 2 mol."] }),
        mcq({ d: 2, points: 5, fr: "2° Le nombre de molécules d'eau correspondant est :", en: "2° The number of water molecules is:", c: ["1,204 × 10²⁴", "6,02 × 10²³", "3,01 × 10²³", "2 × 10²³"], ok: 0,
          sFr: ["N_molécules = n × N = 2 × 6,02 × 10²³ = 1,204 × 10²⁴."], sEn: ["N_molecules = n × N = 2 × 6.02 × 10²³ = 1.204 × 10²⁴."] }),
        num({ d: 2, points: 5, fr: "3° Quel volume (en L) occupent 3 mol d'un gaz dans les CNTP (Vm = 22,4 L/mol) ?", en: "3° What volume (in L) do 3 mol of gas occupy at STP (Vm = 22.4 L/mol)?", ans: 67.2,
          sFr: ["V = n × Vm = 3 × 22,4.", "V = 67,2 L."], sEn: ["V = n × Vm = 3 × 22.4.", "V = 67.2 L."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.REDOX", "Exercice 2 – Oxydoréduction (5 points)", "Exercise 2 – Redox (5 marks)",
        "On plonge une lame de zinc dans une solution de sulfate de cuivre : la lame se recouvre de cuivre.",
        "A zinc strip is dipped in copper sulfate solution: the strip becomes coated with copper.", [
        essay({ d: 2, points: 5, fr: "Écris les demi-équations électroniques, identifie l'oxydant et le réducteur, et donne l'équation bilan.", en: "Write the electron half-equations, identify the oxidant and reductant, and give the overall equation.",
          rubric: grid(1, 3, 1),
          sFr: ["Zn → Zn²⁺ + 2e⁻ (oxydation, Zn réducteur) ; Cu²⁺ + 2e⁻ → Cu (réduction, Cu²⁺ oxydant).", "Bilan : Zn + Cu²⁺ → Zn²⁺ + Cu."],
          sEn: ["Zn → Zn²⁺ + 2e⁻ (oxidation, Zn reductant); Cu²⁺ + 2e⁻ → Cu (reduction, Cu²⁺ oxidant).", "Overall: Zn + Cu²⁺ → Zn²⁺ + Cu."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "CHI", 12, 1, 1, "Probatoire C – Chimie, sujet type n° 12", "Probatoire C – Chemistry, model paper 12", [
    pA(15, [
      B("FS.CHI.DOSAGE", "Exercice 1 – Dosage acide-base (15 points)", "Exercise 1 – Acid-base titration (15 marks)",
        "On dose 20 mL d'acide chlorhydrique par de la soude à 0,1 mol/L ; l'équivalence est atteinte pour 15 mL de soude.",
        "20 mL of hydrochloric acid is titrated with 0.1 mol/L sodium hydroxide; equivalence is reached at 15 mL of base.", [
        num({ d: 2, points: 5, fr: "1° Calcule la quantité de matière de soude versée à l'équivalence, en mmol.", en: "1° Calculate the amount of base added at equivalence, in mmol.", ans: 1.5,
          sFr: ["n = C × V = 0,1 × 0,015 = 1,5 × 10⁻³ mol = 1,5 mmol."], sEn: ["n = C × V = 0.1 × 0.015 = 1.5 × 10⁻³ mol = 1.5 mmol."] }),
        num({ d: 2, points: 5, fr: "2° À l'équivalence n(acide) = n(base). Calcule la concentration de l'acide en mol/L.", en: "2° At equivalence n(acid) = n(base). Calculate the acid concentration in mol/L.", ans: 0.075,
          sFr: ["C_a = n/V_a = 1,5 × 10⁻³ / 0,020 = 0,075 mol/L."], sEn: ["C_a = n/V_a = 1.5 × 10⁻³ / 0.020 = 0.075 mol/L."] }),
        mcq({ d: 1, points: 5, fr: "3° À l'équivalence d'un dosage acide fort–base forte, le pH est :", en: "3° At the equivalence of a strong acid–strong base titration, the pH is:", c: ["égal à 7", "inférieur à 7", "supérieur à 10", "nul"], ok: 0,
          sFr: ["Acide fort + base forte : à l'équivalence pH = 7 (à 25 °C)."], sEn: ["Strong acid + strong base: at equivalence pH = 7 (at 25 °C)."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.ORGANIQUE", "Exercice 2 – Chimie organique (5 points)", "Exercise 2 – Organic chemistry (5 marks)",
        "L'éthanol (C₂H₅OH) est obtenu par fermentation du jus de canne à sucre.",
        "Ethanol (C₂H₅OH) is obtained by fermentation of sugar-cane juice.", [
        essay({ d: 2, points: 5, fr: "Donne la famille chimique de l'éthanol, son groupe caractéristique, et écris l'équation de sa combustion complète.", en: "Give the chemical family of ethanol, its functional group, and write the equation for its complete combustion.",
          rubric: grid(1, 3, 1),
          sFr: ["Éthanol : un alcool, groupe hydroxyle –OH.", "Combustion : C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O."],
          sEn: ["Ethanol: an alcohol, hydroxyl group –OH.", "Combustion: C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "CHI", 13, 1, 1, "Probatoire C – Chimie, sujet type n° 13", "Probatoire C – Chemistry, model paper 13", [
    pA(15, [
      B("FS.CHI.PILES", "Exercice 1 – Piles électrochimiques (15 points)", "Exercise 1 – Electrochemical cells (15 marks)",
        "On réalise la pile Daniell : électrode de zinc et électrode de cuivre reliées par un pont salin.",
        "A Daniell cell is set up: a zinc electrode and a copper electrode linked by a salt bridge.", [
        mcq({ d: 2, points: 5, fr: "1° Dans la pile Daniell, l'électrode de zinc est :", en: "1° In the Daniell cell, the zinc electrode is:", c: ["le pôle négatif (anode)", "le pôle positif (cathode)", "neutre", "isolante"], ok: 0,
          sFr: ["Le zinc s'oxyde (anode) : c'est le pôle négatif."], sEn: ["Zinc is oxidised (anode): it is the negative pole."] }),
        mcq({ d: 2, points: 5, fr: "2° Le pont salin sert à :", en: "2° The salt bridge serves to:", c: ["assurer la neutralité électrique des solutions", "produire de la lumière", "chauffer la pile", "arrêter le courant"], ok: 0,
          sFr: ["Le pont salin ferme le circuit et équilibre les charges des solutions."], sEn: ["The salt bridge closes the circuit and balances the solutions' charges."] }),
        tf({ d: 1, points: 5, fr: "3° Une pile transforme de l'énergie chimique en énergie électrique.", en: "3° A cell converts chemical energy into electrical energy.", ok: true,
          sFr: ["C'est le principe de la pile : la réaction d'oxydoréduction fournit un courant."], sEn: ["That is the cell's principle: the redox reaction supplies a current."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.MOLE", "Exercice 2 – Concentration (5 points)", "Exercise 2 – Concentration (5 marks)",
        "On dissout 20 g de sel de cuisine (NaCl, M = 58,5 g/mol) dans de l'eau pour obtenir 500 mL de solution.",
        "20 g of table salt (NaCl, M = 58.5 g/mol) is dissolved in water to make 500 mL of solution.", [
        essay({ d: 2, points: 5, fr: "Calcule la concentration molaire de la solution en mol/L, en détaillant les étapes.", en: "Calculate the molar concentration of the solution in mol/L, showing the steps.",
          rubric: grid(1, 3, 1),
          sFr: ["n = m/M = 20/58,5 ≈ 0,342 mol.", "C = n/V = 0,342/0,5 ≈ 0,68 mol/L."],
          sEn: ["n = m/M = 20/58.5 ≈ 0.342 mol.", "C = n/V = 0.342/0.5 ≈ 0.68 mol/L."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE C – INFORMATIQUE ═══════════════════════════
  mk("PROBATOIRE_C", "INFO", 11, 1, 1, "Probatoire C – Informatique, sujet type n° 11", "Probatoire C – Computer science, model paper 11", [
    pA(15, [
      B("FS.INFO.PROG", "Exercice 1 – Algorithmique (15 points)", "Exercise 1 – Algorithmics (15 marks)",
        "On considère l'algorithme : s ← 0 ; Pour i de 1 à 5 Faire s ← s + i FinPour.",
        "Consider the algorithm: s ← 0; For i from 1 to 5 Do s ← s + i EndFor.", [
        num({ d: 2, points: 5, fr: "1° Quelle est la valeur finale de s ?", en: "1° What is the final value of s?", ans: 15,
          sFr: ["s = 1 + 2 + 3 + 4 + 5 = 15."], sEn: ["s = 1 + 2 + 3 + 4 + 5 = 15."] }),
        mcq({ d: 2, points: 5, fr: "2° Combien de fois la boucle « Pour » s'exécute-t-elle ?", en: "2° How many times does the For loop run?", c: ["5 fois", "4 fois", "6 fois", "1 fois"], ok: 0,
          sFr: ["De 1 à 5 inclus : 5 itérations."], sEn: ["From 1 to 5 inclusive: 5 iterations."] }),
        mcq({ d: 2, points: 5, fr: "3° La variable i dans cette boucle est :", en: "3° The variable i in this loop is:", c: ["un compteur", "une constante", "un résultat affiché", "un périphérique"], ok: 0,
          sFr: ["i compte les tours de boucle : c'est un compteur."], sEn: ["i counts the loop passes: a counter."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.TABLEUR", "Exercice 2 – Tableur (5 points)", "Exercise 2 – Spreadsheet (5 marks)",
        "Dans un tableur, les notes de 4 élèves sont en B2:B5 ; on veut la moyenne en B6.",
        "In a spreadsheet, four pupils' marks are in B2:B5; we want the average in B6.", [
        essay({ d: 2, points: 5, fr: "Donne la formule de la moyenne à saisir en B6 et explique à quoi sert la recopie vers le bas d'une formule.", en: "Give the average formula to enter in B6 and explain what filling a formula downwards is for.",
          rubric: grid(1, 3, 1),
          sFr: ["En B6 : =MOYENNE(B2:B5).", "La recopie vers le bas applique la même formule aux lignes suivantes en adaptant les références relatives."],
          sEn: ["In B6: =AVERAGE(B2:B5).", "Filling down applies the same formula to the next rows, adjusting relative references."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "INFO", 12, 1, 1, "Probatoire C – Informatique, sujet type n° 12", "Probatoire C – Computer science, model paper 12", [
    pA(15, [
      B("FS.INFO.CODAGE", "Exercice 1 – Systèmes de numération (15 points)", "Exercise 1 – Number systems (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Convertis 1 Ko en octets (1 Ko = 1024 octets).", en: "1° Convert 1 KB to bytes (1 KB = 1024 bytes).", ans: 1024,
          sFr: ["1 Ko = 1024 octets."], sEn: ["1 KB = 1024 bytes."] }),
        num({ d: 2, points: 5, fr: "2° Convertis le binaire 11111 en décimal.", en: "2° Convert binary 11111 to decimal.", ans: 31,
          sFr: ["11111₂ = 16 + 8 + 4 + 2 + 1 = 31."], sEn: ["11111₂ = 16 + 8 + 4 + 2 + 1 = 31."] }),
        mcq({ d: 2, points: 5, fr: "3° La base hexadécimale utilise :", en: "3° The hexadecimal base uses:", c: ["16 symboles (0-9 et A-F)", "2 symboles", "8 symboles", "10 symboles"], ok: 0,
          sFr: ["Hexadécimal = base 16 : 0-9 puis A, B, C, D, E, F."], sEn: ["Hexadecimal = base 16: 0-9 then A, B, C, D, E, F."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Programmation (5 points)", "Exercise 2 – Programming (5 marks)",
        "On veut un algorithme qui lit un entier n et affiche « pair » ou « impair ».",
        "We want an algorithm that reads an integer n and prints “even” or “odd”.", [
        essay({ d: 2, points: 5, fr: "Écris en pseudo-code l'algorithme testant la parité de n (indication : utiliser le reste de la division par 2).", en: "Write in pseudocode the algorithm testing the parity of n (hint: use the remainder of division by 2).",
          rubric: grid(1, 3, 1),
          sFr: ["Lire n ; Si n mod 2 = 0 Alors Écrire(\"pair\") Sinon Écrire(\"impair\") FinSi.", "mod donne le reste : reste nul ⇒ pair."],
          sEn: ["Read n; If n mod 2 = 0 Then Print(\"even\") Else Print(\"odd\") EndIf.", "mod gives the remainder: zero remainder ⇒ even."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_C", "INFO", 13, 1, 1, "Probatoire C – Informatique, sujet type n° 13", "Probatoire C – Computer science, model paper 13", [
    pA(15, [
      B("FS.INFO.CITOYEN", "Exercice 1 – Réseaux et citoyenneté (15 points)", "Exercise 1 – Networks and citizenship (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° Le réseau mondial reliant les ordinateurs est :", en: "1° The worldwide network linking computers is:", c: ["Internet", "un tableur", "un virus", "une imprimante"], ok: 0,
          sFr: ["Internet est le réseau mondial."], sEn: ["Internet is the worldwide network."] }),
        mcq({ d: 2, points: 5, fr: "2° Un mot de passe sûr doit :", en: "2° A strong password should:", c: ["mélanger lettres, chiffres et symboles", "être « 1234 »", "être ton nom", "être partagé"], ok: 0,
          sFr: ["Un bon mot de passe est long et mêle lettres, chiffres et symboles."], sEn: ["A good password is long and mixes letters, digits and symbols."] }),
        mcq({ d: 2, points: 5, fr: "3° Le téléchargement illégal d'œuvres protégées est :", en: "3° Illegal downloading of protected works is:", c: ["une atteinte au droit d'auteur", "autorisé partout", "sans risque", "obligatoire"], ok: 0,
          sFr: ["Copier sans autorisation viole le droit d'auteur."], sEn: ["Copying without permission violates copyright."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CITOYEN", "Exercice 2 – Usage responsable (5 points)", "Exercise 2 – Responsible use (5 marks)",
        "Un élève passe plusieurs heures par nuit sur les réseaux sociaux et ses notes baissent.",
        "A pupil spends several hours a night on social media and their grades are dropping.", [
        essay({ d: 2, points: 5, fr: "Explique deux effets négatifs d'un usage excessif des écrans et propose deux bonnes pratiques.", en: "Explain two negative effects of excessive screen use and suggest two good practices.",
          rubric: grid(2, 2, 1),
          sFr: ["Effets : fatigue, manque de sommeil, baisse de concentration et des résultats.", "Pratiques : limiter le temps d'écran, éteindre la nuit, prioriser les révisions, activités hors ligne."],
          sEn: ["Effects: tiredness, lack of sleep, lower concentration and results.", "Practices: limit screen time, switch off at night, prioritise revision, offline activities."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE D – MATHÉMATIQUES ═══════════════════════════
  mk("PROBATOIRE_D", "MATH", 11, 1, 1, "Probatoire D – Mathématiques, sujet type n° 11", "Probatoire D – Mathematics, model paper 11", [
    pA(15, [
      B("MATH.DERIV1", "Exercice 1 – Dérivation (15 points)", "Exercise 1 – Differentiation (15 marks)",
        "Soit f(x) = x² − 4x + 3 définie sur ℝ.", "Let f(x) = x² − 4x + 3 defined on ℝ.", [
        mcq({ d: 2, points: 5, fr: "1° La dérivée f '(x) est :", en: "1° The derivative f '(x) is:", c: ["2x − 4", "x − 4", "2x + 3", "x² − 4"], ok: 0,
          sFr: ["f '(x) = 2x − 4."], sEn: ["f '(x) = 2x − 4."] }),
        num({ d: 2, points: 5, fr: "2° Donne l'abscisse x du minimum de f.", en: "2° Give the x-coordinate of the minimum of f.", ans: 2,
          sFr: ["f '(x) = 0 → 2x − 4 = 0 → x = 2."], sEn: ["f '(x) = 0 → 2x − 4 = 0 → x = 2."] }),
        num({ d: 2, points: 5, fr: "3° Calcule la valeur minimale f(2).", en: "3° Calculate the minimum value f(2).", ans: -1,
          sFr: ["f(2) = 4 − 8 + 3 = −1."], sEn: ["f(2) = 4 − 8 + 3 = −1."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.SUITES1", "Exercice 2 – Suites (5 points)", "Exercise 2 – Sequences (5 marks)",
        "Une suite arithmétique a pour premier terme u₀ = 5 et raison r = 3.",
        "An arithmetic sequence has first term u₀ = 5 and common difference r = 3.", [
        essay({ d: 2, points: 5, fr: "Donne l'expression de uₙ, calcule u₁₀, puis la somme u₀ + u₁ + … + u₁₀.", en: "Give the formula for uₙ, calculate u₁₀, then the sum u₀ + u₁ + … + u₁₀.",
          rubric: grid(1, 3, 1),
          sFr: ["uₙ = 5 + 3n ; u₁₀ = 5 + 30 = 35.", "Somme (11 termes) = 11 × (u₀ + u₁₀)/2 = 11 × 40/2 = 220."],
          sEn: ["uₙ = 5 + 3n; u₁₀ = 5 + 30 = 35.", "Sum (11 terms) = 11 × (u₀ + u₁₀)/2 = 11 × 40/2 = 220."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "MATH", 12, 1, 1, "Probatoire D – Mathématiques, sujet type n° 12", "Probatoire D – Mathematics, model paper 12", [
    pA(15, [
      B("FM.FONC_RAT", "Exercice 1 – Fonctions (15 points)", "Exercise 1 – Functions (15 marks)",
        "Soit g(x) = (x + 1)/(x − 2).", "Let g(x) = (x + 1)/(x − 2).", [
        num({ d: 2, points: 5, fr: "1° Donne la valeur interdite de g.", en: "1° Give the forbidden value of g.", ans: 2,
          sFr: ["Le dénominateur x − 2 doit être non nul : x ≠ 2."], sEn: ["Denominator x − 2 must be non-zero: x ≠ 2."] }),
        num({ d: 2, points: 5, fr: "2° Calcule g(3).", en: "2° Calculate g(3).", ans: 4,
          sFr: ["g(3) = (3 + 1)/(3 − 2) = 4/1 = 4."], sEn: ["g(3) = (3 + 1)/(3 − 2) = 4/1 = 4."] }),
        mcq({ d: 2, points: 5, fr: "3° Quand x tend vers +∞, g(x) tend vers :", en: "3° As x tends to +∞, g(x) tends to:", c: ["1", "0", "+∞", "2"], ok: 0,
          sFr: ["Le quotient des termes de plus haut degré est x/x = 1."], sEn: ["The ratio of leading terms is x/x = 1."] }),
      ]),
    ]),
    pB(5, [
      B("FM.GRAPHES", "Exercice 2 – Graphes (5 points)", "Exercise 2 – Graphs (5 marks)",
        "Cinq villes A, B, C, D, E sont reliées par des routes ; on note les liaisons : A-B, A-C, B-C, C-D, D-E.",
        "Five towns A, B, C, D, E are linked by roads: A-B, A-C, B-C, C-D, D-E.", [
        essay({ d: 2, points: 5, fr: "Donne le nombre d'arêtes du graphe, le degré du sommet C, et dis si le graphe est connexe en justifiant.", en: "Give the number of edges of the graph, the degree of vertex C, and state whether the graph is connected, with justification.",
          rubric: grid(1, 3, 1),
          sFr: ["5 arêtes ; degré de C = 3 (C-A, C-B, C-D).", "Connexe : on peut relier tout sommet à tout autre (ex. E-D-C-A-B)."],
          sEn: ["5 edges; degree of C = 3 (C-A, C-B, C-D).", "Connected: any vertex reaches any other (e.g. E-D-C-A-B)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "MATH", 13, 1, 1, "Probatoire D – Mathématiques, sujet type n° 13", "Probatoire D – Mathematics, model paper 13", [
    pA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (15 points)", "Exercise 1 – Quadratics (15 marks)",
        "Soit h(x) = x² − 5x + 6.", "Let h(x) = x² − 5x + 6.", [
        num({ d: 2, points: 5, fr: "1° Calcule le discriminant.", en: "1° Calculate the discriminant.", ans: 1,
          sFr: ["Δ = 25 − 24 = 1."], sEn: ["Δ = 25 − 24 = 1."] }),
        num({ d: 2, points: 5, fr: "2° Donne la plus petite racine.", en: "2° Give the smaller root.", ans: 2,
          sFr: ["x = (5 ± 1)/2 → 3 ou 2 ; la plus petite est 2."], sEn: ["x = (5 ± 1)/2 → 3 or 2; the smaller is 2."] }),
        tf({ d: 2, points: 5, fr: "3° Le produit des racines vaut 6.", en: "3° The product of the roots is 6.", ok: true,
          sFr: ["Produit = c/a = 6 (= 2 × 3)."], sEn: ["Product = c/a = 6 (= 2 × 3)."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.DERIV1", "Exercice 2 – Étude d'une fonction (5 points)", "Exercise 2 – Study of a function (5 marks)",
        "Un fabricant de savon à Douala modélise son bénéfice (en milliers de FCFA) par B(x) = −x² + 60x − 500, où x est le nombre de lots vendus.",
        "A soap maker in Douala models profit (in thousands FCFA) by B(x) = −x² + 60x − 500, where x is the number of batches sold.", [
        essay({ d: 3, points: 5, fr: "Calcule B'(x), trouve le nombre de lots donnant le bénéfice maximal et ce bénéfice.", en: "Calculate B'(x), find the number of batches giving maximum profit and that profit.",
          rubric: grid(1, 3, 1),
          sFr: ["B'(x) = −2x + 60 = 0 → x = 30 lots.", "B(30) = −900 + 1800 − 500 = 400, soit 400 000 FCFA."],
          sEn: ["B'(x) = −2x + 60 = 0 → x = 30 batches.", "B(30) = −900 + 1800 − 500 = 400, i.e. 400,000 FCFA."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE D – PHYSIQUE ═══════════════════════════
  mk("PROBATOIRE_D", "PHY", 11, 1, 1, "Probatoire D – Physique, sujet type n° 11", "Probatoire D – Physics, model paper 11", [
    pA(15, [
      B("PHY.CINEMATIQUE", "Exercice 1 – Cinématique (15 points)", "Exercise 1 – Kinematics (15 marks)",
        "Un taxi roule sur l'axe lourd Douala-Yaoundé à la vitesse constante de 90 km/h.",
        "A taxi travels on the Douala-Yaoundé highway at a constant speed of 90 km/h.", [
        num({ d: 1, points: 5, fr: "1° Convertis cette vitesse en m/s.", en: "1° Convert this speed to m/s.", ans: 25,
          sFr: ["90 km/h = 90/3,6 = 25 m/s."], sEn: ["90 km/h = 90/3.6 = 25 m/s."] }),
        num({ d: 2, points: 5, fr: "2° Quelle distance parcourt-il en 2 minutes, en mètres ?", en: "2° How far does it travel in 2 minutes, in metres?", ans: 3000,
          sFr: ["d = v × t = 25 × 120.", "d = 3 000 m."], sEn: ["d = v × t = 25 × 120.", "d = 3,000 m."] }),
        mcq({ d: 2, points: 5, fr: "3° Un mouvement à vitesse constante en ligne droite est :", en: "3° Motion at constant speed in a straight line is:", c: ["rectiligne uniforme", "rectiligne uniformément varié", "circulaire", "au repos"], ok: 0,
          sFr: ["Vitesse constante + ligne droite = mouvement rectiligne uniforme."], sEn: ["Constant speed + straight line = uniform rectilinear motion."] }),
      ]),
    ]),
    pB(5, [
      B("PHY.ENERGIE", "Exercice 2 – Énergie mécanique (5 points)", "Exercise 2 – Mechanical energy (5 marks)",
        "Une pierre de 0,5 kg tombe d'un pont de 20 m de haut (g = 10 N/kg, sans frottement).",
        "A 0.5 kg stone falls from a 20 m high bridge (g = 10 N/kg, no friction).", [
        essay({ d: 2, points: 5, fr: "Calcule l'énergie potentielle au départ et la vitesse d'arrivée au sol par conservation de l'énergie.", en: "Calculate the initial potential energy and the arrival speed using conservation of energy.",
          rubric: grid(1, 3, 1),
          sFr: ["Ep = m·g·h = 0,5 × 10 × 20 = 100 J.", "Ec = Ep au sol : (1/2)mv² = 100 → v² = 400 → v = 20 m/s."],
          sEn: ["Ep = m·g·h = 0.5 × 10 × 20 = 100 J.", "Ec = Ep at ground: (1/2)mv² = 100 → v² = 400 → v = 20 m/s."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "PHY", 12, 1, 1, "Probatoire D – Physique, sujet type n° 12", "Probatoire D – Physics, model paper 12", [
    pA(15, [
      B("FS.PHY.CHAMP_MAG", "Exercice 1 – Champ magnétique (15 points)", "Exercise 1 – Magnetic field (15 marks)",
        "Un conducteur rectiligne de 20 cm, parcouru par un courant de 4 A, est placé perpendiculairement à un champ magnétique de 0,5 T.",
        "A straight 20 cm conductor carrying a 4 A current is placed perpendicular to a 0.5 T magnetic field.", [
        num({ d: 2, points: 5, fr: "1° Calcule la force de Laplace en newtons (F = B·I·L).", en: "1° Calculate the Laplace force in newtons (F = B·I·L).", ans: 0.4,
          sFr: ["F = B·I·L = 0,5 × 4 × 0,2.", "F = 0,4 N."], sEn: ["F = B·I·L = 0.5 × 4 × 0.2.", "F = 0.4 N."] }),
        mcq({ d: 1, points: 5, fr: "2° L'unité du champ magnétique est :", en: "2° The unit of magnetic field is:", c: ["le tesla (T)", "le volt (V)", "l'ampère (A)", "le watt (W)"], ok: 0,
          sFr: ["Le champ magnétique se mesure en teslas."], sEn: ["Magnetic field is measured in teslas."] }),
        tf({ d: 2, points: 5, fr: "3° La règle de la main droite donne le sens de la force de Laplace.", en: "3° The right-hand rule gives the direction of the Laplace force.", ok: true,
          sFr: ["Les règles des trois doigts (ou main droite) donnent le sens de F."], sEn: ["The three-finger (or right-hand) rules give the direction of F."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.INDUCTION", "Exercice 2 – Induction (5 points)", "Exercise 2 – Induction (5 marks)",
        "On approche un aimant d'une bobine reliée à un galvanomètre : l'aiguille dévie.",
        "A magnet is brought near a coil linked to a galvanometer: the needle deflects.", [
        essay({ d: 2, points: 5, fr: "Nomme le phénomène observé, explique pourquoi l'aiguille revient à zéro quand l'aimant s'arrête, et cite une application.", en: "Name the observed phenomenon, explain why the needle returns to zero when the magnet stops, and cite one application.",
          rubric: grid(2, 2, 1),
          sFr: ["C'est l'induction électromagnétique : la variation du champ crée un courant induit.", "Aimant immobile ⇒ flux constant ⇒ pas de courant. Application : alternateur, dynamo."],
          sEn: ["It is electromagnetic induction: the changing field creates an induced current.", "Still magnet ⇒ constant flux ⇒ no current. Application: alternator, dynamo."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "PHY", 13, 1, 1, "Probatoire D – Physique, sujet type n° 13", "Probatoire D – Physics, model paper 13", [
    pA(15, [
      B("PHY.ENERGIE", "Exercice 1 – Puissance et rendement (15 points)", "Exercise 1 – Power and efficiency (15 marks)",
        "Un moteur reçoit une puissance électrique de 500 W et fournit une puissance mécanique utile de 400 W.",
        "A motor receives 500 W of electrical power and delivers 400 W of useful mechanical power.", [
        num({ d: 2, points: 5, fr: "1° Calcule le rendement du moteur en pourcentage.", en: "1° Calculate the motor's efficiency in percent.", ans: 80,
          sFr: ["η = Putile/Preçue = 400/500 = 0,8 = 80 %."], sEn: ["η = Puseful/Preceived = 400/500 = 0.8 = 80%."] }),
        num({ d: 2, points: 5, fr: "2° Quelle puissance est perdue (chaleur) en watts ?", en: "2° What power is lost (as heat) in watts?", ans: 100,
          sFr: ["Perte = 500 − 400 = 100 W."], sEn: ["Loss = 500 − 400 = 100 W."] }),
        tf({ d: 1, points: 5, fr: "3° Le rendement d'une machine réelle est toujours inférieur à 100 %.", en: "3° The efficiency of a real machine is always below 100%.", ok: true,
          sFr: ["Des pertes (frottement, chaleur) existent toujours : η < 100 %."], sEn: ["Losses (friction, heat) always exist: η < 100%."] }),
      ]),
    ]),
    pB(5, [
      B("PHY.CINEMATIQUE", "Exercice 2 – Mouvement varié (5 points)", "Exercise 2 – Varied motion (5 marks)",
        "Une moto démarre et atteint 72 km/h en 8 s, en accélérant uniformément.",
        "A motorbike starts and reaches 72 km/h in 8 s, accelerating uniformly.", [
        essay({ d: 2, points: 5, fr: "Convertis la vitesse finale en m/s, calcule l'accélération, puis la distance parcourue.", en: "Convert the final speed to m/s, calculate the acceleration, then the distance covered.",
          rubric: grid(1, 3, 1),
          sFr: ["72 km/h = 20 m/s ; a = Δv/Δt = 20/8 = 2,5 m/s².", "d = (1/2)a·t² = 0,5 × 2,5 × 64 = 80 m."],
          sEn: ["72 km/h = 20 m/s; a = Δv/Δt = 20/8 = 2.5 m/s².", "d = (1/2)a·t² = 0.5 × 2.5 × 64 = 80 m."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE D – CHIMIE ═══════════════════════════
  mk("PROBATOIRE_D", "CHI", 11, 1, 1, "Probatoire D – Chimie, sujet type n° 11", "Probatoire D – Chemistry, model paper 11", [
    pA(15, [
      B("FS.CHI.ALCOOLS", "Exercice 1 – Les alcools (15 points)", "Exercise 1 – Alcohols (15 marks)",
        "On étudie le propan-1-ol, de formule CH₃–CH₂–CH₂–OH.", "We study propan-1-ol, formula CH₃–CH₂–CH₂–OH.", [
        mcq({ d: 2, points: 5, fr: "1° La classe de cet alcool est :", en: "1° The class of this alcohol is:", c: ["primaire", "secondaire", "tertiaire", "aromatique"], ok: 0,
          sFr: ["Le carbone portant –OH est lié à un seul autre carbone : alcool primaire."], sEn: ["The carbon bearing –OH is bonded to only one other carbon: primary alcohol."] }),
        mcq({ d: 2, points: 5, fr: "2° L'oxydation ménagée d'un alcool primaire donne d'abord :", en: "2° The mild oxidation of a primary alcohol first gives:", c: ["un aldéhyde", "une cétone", "un ester", "un alcane"], ok: 0,
          sFr: ["Alcool primaire → aldéhyde (puis acide carboxylique)."], sEn: ["Primary alcohol → aldehyde (then carboxylic acid)."] }),
        num({ d: 2, points: 5, fr: "3° Calcule la masse molaire du propan-1-ol C₃H₈O (C=12, H=1, O=16), en g/mol.", en: "3° Calculate the molar mass of propan-1-ol C₃H₈O (C=12, H=1, O=16), in g/mol.", ans: 60,
          sFr: ["M = 3×12 + 8×1 + 16 = 36 + 8 + 16 = 60 g/mol."], sEn: ["M = 3×12 + 8×1 + 16 = 36 + 8 + 16 = 60 g/mol."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.ORGANIQUE", "Exercice 2 – Estérification (5 points)", "Exercise 2 – Esterification (5 marks)",
        "On fait réagir l'acide éthanoïque avec l'éthanol pour obtenir un arôme (ester).",
        "Ethanoic acid reacts with ethanol to form a fragrance (ester).", [
        essay({ d: 2, points: 5, fr: "Écris l'équation de l'estérification, nomme l'ester formé et cite deux caractéristiques de cette réaction.", en: "Write the esterification equation, name the ester formed and cite two features of this reaction.",
          rubric: grid(1, 3, 1),
          sFr: ["CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O ; ester = éthanoate d'éthyle.", "Réaction lente, limitée (équilibre) et athermique."],
          sEn: ["CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O; ester = ethyl ethanoate.", "The reaction is slow, limited (equilibrium) and athermic."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "CHI", 12, 1, 1, "Probatoire D – Chimie, sujet type n° 12", "Probatoire D – Chemistry, model paper 12", [
    pA(15, [
      B("CHI.REDOX", "Exercice 1 – Oxydoréduction (15 points)", "Exercise 1 – Redox (15 marks)",
        "On considère les couples Fe²⁺/Fe et Cu²⁺/Cu.", "Consider the couples Fe²⁺/Fe and Cu²⁺/Cu.", [
        mcq({ d: 2, points: 5, fr: "1° Dans Fe²⁺/Fe, l'oxydant est :", en: "1° In Fe²⁺/Fe, the oxidant is:", c: ["Fe²⁺", "Fe", "les électrons", "l'eau"], ok: 0,
          sFr: ["L'oxydant capte des électrons : c'est Fe²⁺."], sEn: ["The oxidant gains electrons: it is Fe²⁺."] }),
        tf({ d: 2, points: 5, fr: "2° Une oxydation est une perte d'électrons.", en: "2° An oxidation is a loss of electrons.", ok: true,
          sFr: ["Oxydation = perte d'électrons ; réduction = gain."], sEn: ["Oxidation = loss of electrons; reduction = gain."] }),
        num({ d: 2, points: 5, fr: "3° Équilibre Fe + Cu²⁺ → Fe²⁺ + Cu : combien d'électrons sont échangés par atome de fer ?", en: "3° Balance Fe + Cu²⁺ → Fe²⁺ + Cu: how many electrons are exchanged per iron atom?", ans: 2,
          sFr: ["Fe → Fe²⁺ + 2e⁻ : 2 électrons."], sEn: ["Fe → Fe²⁺ + 2e⁻: 2 electrons."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.MOLE", "Exercice 2 – Réaction et quantités (5 points)", "Exercise 2 – Reaction and amounts (5 marks)",
        "On brûle 4 g de carbone (M = 12 g/mol) selon C + O₂ → CO₂.",
        "4 g of carbon (M = 12 g/mol) is burnt according to C + O₂ → CO₂.", [
        essay({ d: 2, points: 5, fr: "Calcule la quantité de carbone, puis le volume de CO₂ formé dans les CNTP (Vm = 22,4 L/mol).", en: "Calculate the amount of carbon, then the volume of CO₂ formed at STP (Vm = 22.4 L/mol).",
          rubric: grid(1, 3, 1),
          sFr: ["n(C) = 4/12 ≈ 0,333 mol ; d'après l'équation n(CO₂) = n(C).", "V(CO₂) = 0,333 × 22,4 ≈ 7,47 L."],
          sEn: ["n(C) = 4/12 ≈ 0.333 mol; from the equation n(CO₂) = n(C).", "V(CO₂) = 0.333 × 22.4 ≈ 7.47 L."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "CHI", 13, 1, 1, "Probatoire D – Chimie, sujet type n° 13", "Probatoire D – Chemistry, model paper 13", [
    pA(15, [
      B("FS.CHI.DOSAGE", "Exercice 1 – Dosage (15 points)", "Exercise 1 – Titration (15 marks)",
        "On dose 25 mL de vinaigre (acide éthanoïque) par de la soude à 0,5 mol/L ; l'équivalence est à 20 mL.",
        "25 mL of vinegar (ethanoic acid) is titrated with 0.5 mol/L sodium hydroxide; equivalence at 20 mL.", [
        num({ d: 2, points: 5, fr: "1° Calcule la quantité de soude versée à l'équivalence en mmol.", en: "1° Calculate the amount of base added at equivalence in mmol.", ans: 10,
          sFr: ["n = C × V = 0,5 × 0,020 = 0,01 mol = 10 mmol."], sEn: ["n = C × V = 0.5 × 0.020 = 0.01 mol = 10 mmol."] }),
        num({ d: 2, points: 5, fr: "2° Déduis la concentration de l'acide en mol/L.", en: "2° Deduce the acid concentration in mol/L.", ans: 0.4,
          sFr: ["C_a = n/V_a = 0,01/0,025 = 0,4 mol/L."], sEn: ["C_a = n/V_a = 0.01/0.025 = 0.4 mol/L."] }),
        mcq({ d: 1, points: 5, fr: "3° L'indicateur coloré change de teinte :", en: "3° The colour indicator changes hue:", c: ["à l'équivalence", "au début", "jamais", "après évaporation"], ok: 0,
          sFr: ["Le virage de l'indicateur repère l'équivalence."], sEn: ["The indicator's turn marks the equivalence."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.REDOX", "Exercice 2 – Pile (5 points)", "Exercise 2 – Cell (5 marks)",
        "On associe les couples Zn²⁺/Zn et Ag⁺/Ag dans une pile.",
        "The couples Zn²⁺/Zn and Ag⁺/Ag are combined in a cell.", [
        essay({ d: 3, points: 5, fr: "Sachant que l'argent est le métal le plus « noble », indique le pôle positif, écris l'équation de fonctionnement et le sens des électrons.", en: "Given that silver is the more “noble” metal, state the positive pole, write the operating equation and the electron direction.",
          rubric: grid(1, 3, 1),
          sFr: ["Ag⁺/Ag est l'oxydant le plus fort : l'argent est le pôle +. Zn s'oxyde (pôle −).", "Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag ; les électrons vont du zinc vers l'argent dans le circuit."],
          sEn: ["Ag⁺/Ag is the stronger oxidant: silver is the + pole. Zn is oxidised (− pole).", "Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag; electrons flow from zinc to silver in the circuit."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE D – SVT ═══════════════════════════
  mk("PROBATOIRE_D", "SVT", 11, 1, 1, "Probatoire D – SVT, sujet type n° 11", "Probatoire D – Biology, model paper 11", [
    pA(15, [
      B("FS.SVT.DIGESTION", "Exercice 1 – Digestion (15 points)", "Exercise 1 – Digestion (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° L'enzyme qui digère l'amidon dans la bouche est :", en: "1° The enzyme that digests starch in the mouth is:", c: ["l'amylase salivaire", "la pepsine", "la lipase", "l'insuline"], ok: 0,
          sFr: ["L'amylase salivaire (ptyaline) transforme l'amidon en maltose."], sEn: ["Salivary amylase (ptyalin) turns starch into maltose."] }),
        mcq({ d: 2, points: 5, fr: "2° L'absorption des nutriments se fait principalement dans :", en: "2° Nutrient absorption occurs mainly in:", c: ["l'intestin grêle", "l'estomac", "la bouche", "le gros intestin"], ok: 0,
          sFr: ["L'intestin grêle, grâce aux villosités, absorbe les nutriments."], sEn: ["The small intestine, via its villi, absorbs nutrients."] }),
        tf({ d: 2, points: 5, fr: "3° Les enzymes digestives sont des catalyseurs biologiques.", en: "3° Digestive enzymes are biological catalysts.", ok: true,
          sFr: ["Les enzymes accélèrent les réactions sans être consommées : catalyseurs."], sEn: ["Enzymes speed up reactions without being consumed: catalysts."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.PHOTOSYNTHESE", "Exercice 2 – Photosynthèse (5 points)", "Exercise 2 – Photosynthesis (5 marks)",
        "Une plantation de cacao à la périphérie de Yaoundé pousse mieux avec un bon ensoleillement.",
        "A cocoa plantation near Yaoundé grows better with good sunshine.", [
        essay({ d: 2, points: 5, fr: "Écris le bilan de la photosynthèse, cite les conditions nécessaires et son rôle dans la production d'oxygène.", en: "Write the photosynthesis equation, cite the required conditions and its role in producing oxygen.",
          rubric: grid(1, 3, 1),
          sFr: ["CO₂ + eau --(lumière, chlorophylle)--> glucose + dioxygène.", "Conditions : lumière, chlorophylle, CO₂, eau. Elle libère l'O₂ que nous respirons."],
          sEn: ["CO₂ + water --(light, chlorophyll)--> glucose + oxygen.", "Conditions: light, chlorophyll, CO₂, water. It releases the O₂ we breathe."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "SVT", 12, 1, 1, "Probatoire D – SVT, sujet type n° 12", "Probatoire D – Biology, model paper 12", [
    pA(15, [
      B("SVT.NERF", "Exercice 1 – Système nerveux (15 points)", "Exercise 1 – Nervous system (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° La cellule de base du système nerveux est :", en: "1° The basic cell of the nervous system is:", c: ["le neurone", "le globule rouge", "l'hépatocyte", "l'ovule"], ok: 0,
          sFr: ["Le neurone transmet le message nerveux."], sEn: ["The neuron transmits the nerve message."] }),
        mcq({ d: 2, points: 5, fr: "2° Le centre nerveux qui commande les mouvements volontaires est :", en: "2° The nerve centre controlling voluntary movements is:", c: ["le cerveau", "l'estomac", "le cœur", "le rein"], ok: 0,
          sFr: ["Le cerveau commande les mouvements volontaires."], sEn: ["The brain controls voluntary movements."] }),
        tf({ d: 2, points: 5, fr: "3° Un réflexe est une réponse rapide et involontaire.", en: "3° A reflex is a fast, involuntary response.", ok: true,
          sFr: ["Le réflexe (ex. retrait de la main) est rapide et involontaire."], sEn: ["A reflex (e.g. hand withdrawal) is fast and involuntary."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.RESPI_FERM", "Exercice 2 – Respiration et fermentation (5 points)", "Exercise 2 – Respiration and fermentation (5 marks)",
        "Dans une boulangerie de Yaoundé, la pâte à pain lève grâce à la levure.",
        "In a Yaoundé bakery, bread dough rises thanks to yeast.", [
        essay({ d: 2, points: 5, fr: "Explique la fermentation réalisée par la levure, écris son bilan simplifié et compare-la brièvement à la respiration.", en: "Explain the fermentation carried out by yeast, write its simplified equation and briefly compare it with respiration.",
          rubric: grid(2, 2, 1),
          sFr: ["Fermentation alcoolique : glucose → éthanol + CO₂ (le CO₂ fait lever la pâte), sans dioxygène.", "La respiration utilise l'O₂ et libère beaucoup plus d'énergie (glucose + O₂ → CO₂ + eau)."],
          sEn: ["Alcoholic fermentation: glucose → ethanol + CO₂ (CO₂ raises the dough), without oxygen.", "Respiration uses O₂ and releases far more energy (glucose + O₂ → CO₂ + water)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "SVT", 13, 1, 1, "Probatoire D – SVT, sujet type n° 13", "Probatoire D – Biology, model paper 13", [
    pA(15, [
      B("FS.SVT.PHOTOSYNTHESE", "Exercice 1 – Nutrition des plantes (15 points)", "Exercise 1 – Plant nutrition (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° Le gaz absorbé par les plantes pour la photosynthèse est :", en: "1° The gas absorbed by plants for photosynthesis is:", c: ["le dioxyde de carbone", "le dioxygène", "l'azote", "l'hélium"], ok: 0,
          sFr: ["Les plantes absorbent le CO₂ pour la photosynthèse."], sEn: ["Plants absorb CO₂ for photosynthesis."] }),
        mcq({ d: 2, points: 5, fr: "2° La sève brute circule :", en: "2° The raw sap flows:", c: ["des racines vers les feuilles", "des feuilles vers les racines", "dans l'air", "dans le sol seulement"], ok: 0,
          sFr: ["La sève brute (eau + sels) monte des racines vers les feuilles."], sEn: ["Raw sap (water + salts) rises from roots to leaves."] }),
        tf({ d: 2, points: 5, fr: "3° La photosynthèse se déroule surtout le jour.", en: "3° Photosynthesis occurs mainly during the day.", ok: true,
          sFr: ["Elle nécessite la lumière : elle a lieu surtout le jour."], sEn: ["It needs light: it occurs mainly during the day."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.DIGESTION", "Exercice 2 – Équilibre alimentaire (5 points)", "Exercise 2 – Balanced diet (5 marks)",
        "De nombreux enfants au Cameroun souffrent de carences par manque d'aliments variés.",
        "Many children in Cameroon suffer deficiencies from a lack of varied food.", [
        essay({ d: 2, points: 5, fr: "Cite les trois grands groupes d'aliments avec un exemple local, et explique pourquoi un repas doit être équilibré.", en: "Cite the three main food groups with a local example, and explain why a meal should be balanced.",
          rubric: grid(2, 2, 1),
          sFr: ["Bâtisseurs (protéines : poisson, haricot), énergétiques (glucides/lipides : manioc, huile), protecteurs (vitamines : légumes, fruits).", "Un repas équilibré apporte tous les nutriments et évite carences et maladies."],
          sEn: ["Builders (proteins: fish, beans), energy foods (carbs/fats: cassava, oil), protectors (vitamins: vegetables, fruit).", "A balanced meal supplies all nutrients and prevents deficiencies and illness."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – CHIMIE ═══════════════════════════
  // Note : au BEPC la chimie fait partie de la PCT (code PHY). Couple BEPC/CHI ajouté à la demande ; réutilise des codes chimie existants.
  mk("BEPC", "CHI", 11, 1, 1, "BEPC – Chimie, sujet type n° 11", "BEPC – Chemistry, model paper 11", [
    pA(15, [
      B("CHI.ATOME_PH", "Exercice 1 – L'atome et le pH (15 points)", "Exercise 1 – Atom and pH (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Un atome est électriquement :", en: "1° An atom is electrically:", c: ["neutre", "positif", "négatif", "variable"], ok: 0,
          sFr: ["L'atome a autant de protons (+) que d'électrons (−) : il est neutre."], sEn: ["An atom has as many protons (+) as electrons (−): it is neutral."] }),
        mcq({ d: 2, points: 4, fr: "2° Une solution de pH = 3 est :", en: "2° A solution of pH = 3 is:", c: ["acide", "neutre", "basique", "salée"], ok: 0,
          sFr: ["pH < 7 → solution acide."], sEn: ["pH < 7 → acidic solution."] }),
        num({ d: 2, points: 4, fr: "3° Un atome de carbone a 6 protons et 6 neutrons. Donne son nombre de masse A.", en: "3° A carbon atom has 6 protons and 6 neutrons. Give its mass number A.", ans: 12,
          sFr: ["A = protons + neutrons = 6 + 6 = 12."], sEn: ["A = protons + neutrons = 6 + 6 = 12."] }),
        tf({ d: 1, points: 3, fr: "4° L'eau pure a un pH égal à 7.", en: "4° Pure water has a pH of 7.", ok: true,
          sFr: ["L'eau pure est neutre : pH = 7 à 25 °C."], sEn: ["Pure water is neutral: pH = 7 at 25 °C."] }),
      ]),
    ]),
    pB(5, [
      B("FS.CHI.METAUX", "Exercice 2 – Les métaux (5 points)", "Exercise 2 – Metals (5 marks)",
        "Un soudeur de Douala manipule du fer, du cuivre et de l'aluminium.", "A welder in Douala handles iron, copper and aluminium.", [
        essay({ d: 2, points: 5, fr: "Cite deux propriétés communes des métaux et explique pourquoi le cuivre est utilisé dans les fils électriques.", en: "Cite two common properties of metals and explain why copper is used in electrical wires.",
          rubric: grid(2, 2, 1),
          sFr: ["Métaux : conducteurs de chaleur et d'électricité, malléables, brillants.", "Le cuivre est un excellent conducteur électrique et se tréfile facilement."],
          sEn: ["Metals: conduct heat and electricity, malleable, shiny.", "Copper is an excellent electrical conductor and is easily drawn into wire."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "CHI", 12, 1, 1, "BEPC – Chimie, sujet type n° 12", "BEPC – Chemistry, model paper 12", [
    pA(15, [
      B("FS.CHI.METAUX", "Exercice 1 – Corrosion et métaux (15 points)", "Exercise 1 – Corrosion and metals (15 marks)", "", "", [
        mcq({ d: 2, points: 4, fr: "1° La rouille résulte de l'action sur le fer de :", en: "1° Rust results from the action on iron of:", c: ["dioxygène et eau", "azote seul", "dioxyde de carbone", "lumière seule"], ok: 0,
          sFr: ["Le fer s'oxyde au contact du dioxygène en présence d'eau."], sEn: ["Iron oxidises with oxygen in the presence of water."] }),
        tf({ d: 1, points: 4, fr: "2° L'or ne rouille pas.", en: "2° Gold does not rust.", ok: true,
          sFr: ["L'or est un métal noble, très peu réactif : il ne s'oxyde pas à l'air."], sEn: ["Gold is a noble, very unreactive metal: it does not oxidise in air."] }),
        mcq({ d: 2, points: 4, fr: "3° Recouvrir le fer d'une couche de zinc s'appelle :", en: "3° Coating iron with a layer of zinc is called:", c: ["la galvanisation", "la distillation", "la combustion", "la fusion"], ok: 0,
          sFr: ["La galvanisation protège le fer par une couche de zinc."], sEn: ["Galvanising protects iron with a zinc layer."] }),
        num({ d: 2, points: 3, fr: "4° Une plaque de zinc de masse 65 g correspond à 1 mol (M(Zn) = 65 g/mol). Combien de moles dans 130 g ?", en: "4° A zinc plate of 65 g is 1 mol (M(Zn) = 65 g/mol). How many moles in 130 g?", ans: 2,
          sFr: ["n = m/M = 130/65 = 2 mol."], sEn: ["n = m/M = 130/65 = 2 mol."] }),
      ]),
    ]),
    pB(5, [
      B("PF.CHI.PETROLE_PLASTIQUES", "Exercice 2 – Pétrole (5 points)", "Exercise 2 – Petroleum (5 marks)",
        "La SONARA à Limbe transforme le pétrole brut en plusieurs produits.", "SONARA in Limbe turns crude oil into several products.", [
        essay({ d: 2, points: 5, fr: "Nomme la technique de séparation utilisée et cite trois produits pétroliers avec un usage pour chacun.", en: "Name the separation technique used and cite three petroleum products with one use each.",
          rubric: grid(2, 2, 1),
          sFr: ["Distillation fractionnée (selon les températures d'ébullition).", "Essence (voitures), gazole (camions/groupes), kérosène (avions), bitume (routes), gaz (cuisine)."],
          sEn: ["Fractional distillation (by boiling points).", "Petrol (cars), diesel (trucks/generators), kerosene (planes), bitumen (roads), gas (cooking)."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "CHI", 13, 1, 1, "BEPC – Chimie, sujet type n° 13", "BEPC – Chemistry, model paper 13", [
    pA(15, [
      B("PF.CHI.PETROLE_PLASTIQUES", "Exercice 1 – Hydrocarbures et plastiques (15 points)", "Exercise 1 – Hydrocarbons and plastics (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Le méthane CH₄ est :", en: "1° Methane CH₄ is:", c: ["un hydrocarbure", "un métal", "un acide", "un sel"], ok: 0,
          sFr: ["Le méthane ne contient que du carbone et de l'hydrogène : hydrocarbure."], sEn: ["Methane contains only carbon and hydrogen: a hydrocarbon."] }),
        num({ d: 2, points: 4, fr: "2° Combustion complète : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Combien de moles d'O₂ pour 3 mol de CH₄ ?", en: "2° Complete combustion: CH₄ + 2 O₂ → CO₂ + 2 H₂O. How many moles of O₂ for 3 mol of CH₄?", ans: 6,
          sFr: ["Rapport 1 CH₄ : 2 O₂, donc 3 × 2 = 6 mol d'O₂."], sEn: ["Ratio 1 CH₄ : 2 O₂, so 3 × 2 = 6 mol of O₂."] }),
        tf({ d: 2, points: 4, fr: "3° Les sachets plastiques se décomposent rapidement dans la nature.", en: "3° Plastic bags decompose quickly in nature.", ok: false,
          sFr: ["Faux : les plastiques sont non biodégradables et persistent des dizaines d'années."], sEn: ["False: plastics are non-biodegradable and persist for decades."] }),
        mcq({ d: 1, points: 3, fr: "4° Pour réduire la pollution plastique, il faut :", en: "4° To reduce plastic pollution, one should:", c: ["recycler et réutiliser", "brûler en ville", "jeter dans les caniveaux", "enfouir n'importe où"], ok: 0,
          sFr: ["Recycler et réutiliser limitent les déchets plastiques."], sEn: ["Recycling and reusing limit plastic waste."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.ATOME_PH", "Exercice 2 – Acides et bases au quotidien (5 points)", "Exercise 2 – Everyday acids and bases (5 marks)",
        "Au marché, on trouve du vinaigre (acide), de la cendre (basique) et du sel.", "At the market one finds vinegar (acidic), ash (basic) and salt.", [
        essay({ d: 2, points: 5, fr: "Classe ces produits sur l'échelle de pH et explique comment un indicateur coloré (ex. jus de chou/BBT) permet de les distinguer.", en: "Classify these products on the pH scale and explain how a colour indicator (e.g. cabbage juice/BTB) tells them apart.",
          rubric: grid(2, 2, 1),
          sFr: ["Vinaigre acide (pH < 7), sel neutre (≈ 7), cendre basique (> 7).", "Un indicateur change de couleur selon le pH : il vire différemment en milieu acide, neutre ou basique."],
          sEn: ["Vinegar acidic (pH < 7), salt neutral (≈ 7), ash basic (> 7).", "An indicator changes colour with pH: it turns differently in acidic, neutral or basic media."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – ANGLAIS ═══════════════════════════
  mk("BEPC", "ANG", 11, 1, 1, "BEPC – Anglais, sujet type n° 11", "BEPC – English, model paper 11", [
    pA(15, [
      B("FL.ANG.TENSES", "Section A – Grammar and tenses (15 marks)", "Section A – Grammar and tenses (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Choisis la bonne forme : “Every morning, Ngono ___ to school in Ebolowa.”", en: "1° Choose the correct form: “Every morning, Ngono ___ to school in Ebolowa.”", c: ["goes", "go", "going", "gone"], ok: 0,
          sFr: ["Présent simple, 3e personne du singulier : goes."], sEn: ["Simple present, third person singular: goes."] }),
        mcq({ d: 2, points: 4, fr: "2° “Yesterday, the pupils ___ a football match.”", en: "2° “Yesterday, the pupils ___ a football match.”", c: ["played", "play", "will play", "plays"], ok: 0,
          sFr: ["“Yesterday” → prétérit : played."], sEn: ["“Yesterday” → simple past: played."] }),
        mcq({ d: 2, points: 4, fr: "3° “Look! It ___ right now in Buea.”", en: "3° “Look! It ___ right now in Buea.”", c: ["is raining", "rains", "rained", "rain"], ok: 0,
          sFr: ["“right now” → présent continu : is raining."], sEn: ["“right now” → present continuous: is raining."] }),
        tf({ d: 1, points: 3, fr: "4° “She have a new book” est une phrase correcte.", en: "4° “She have a new book” is a correct sentence.", ok: false,
          sFr: ["Faux : avec “she”, il faut “has” → “She has a new book.”"], sEn: ["False: with “she”, use “has” → “She has a new book.”"] }),
      ]),
    ]),
    pB(5, [
      B("FL.ANG.COMPOSITION", "Section B – Composition (5 marks)", "Section B – Composition (5 marks)",
        "Write a short paragraph (about 60 words).", "Write a short paragraph (about 60 words).", [
        essay({ d: 2, points: 5, fr: "Rédige en anglais un paragraphe (≈ 60 mots) décrivant une journée au marché de ta ville.", en: "Write a paragraph (about 60 words) in English describing a day at the market in your town.",
          rubric: grid(2, 2, 1),
          sFr: ["Attendu : phrases correctes au présent, vocabulaire du marché, idées organisées.", "Ex. : “On Saturdays, I go to the market with my mother. We buy tomatoes, fish and plantains…”"],
          sEn: ["Expected: correct present-tense sentences, market vocabulary, organised ideas.", "E.g.: “On Saturdays, I go to the market with my mother. We buy tomatoes, fish and plantains…”"] }),
      ]),
    ]),
  ]),
  mk("BEPC", "ANG", 12, 1, 1, "BEPC – Anglais, sujet type n° 12", "BEPC – English, model paper 12", [
    pA(15, [
      B("FL.ANG.STRUCTURES", "Section A – Structures and vocabulary (15 marks)", "Section A – Structures and vocabulary (15 marks)", "", "", [
        mcq({ d: 2, points: 4, fr: "1° Complète : “If it rains, we ___ at home.”", en: "1° Complete: “If it rains, we ___ at home.”", c: ["will stay", "stayed", "staying", "stays"], ok: 0,
          sFr: ["Conditionnel de type 1 : if + présent, will + base verbale."], sEn: ["First conditional: if + present, will + base verb."] }),
        mcq({ d: 2, points: 4, fr: "2° Choisis le comparatif : “A lorry is ___ than a bicycle.”", en: "2° Choose the comparative: “A lorry is ___ than a bicycle.”", c: ["bigger", "big", "biggest", "more big"], ok: 0,
          sFr: ["Comparatif court : big → bigger."], sEn: ["Short comparative: big → bigger."] }),
        mcq({ d: 1, points: 4, fr: "3° Le contraire de “expensive” est :", en: "3° The opposite of “expensive” is:", c: ["cheap", "costly", "dear", "high"], ok: 0,
          sFr: ["expensive (cher) ↔ cheap (bon marché)."], sEn: ["expensive ↔ cheap."] }),
        tf({ d: 2, points: 3, fr: "4° Dans “She is taller than me”, “taller” est un comparatif de supériorité.", en: "4° In “She is taller than me”, “taller” is a comparative of superiority.", ok: true,
          sFr: ["tall → taller : comparatif de supériorité."], sEn: ["tall → taller: comparative of superiority."] }),
      ]),
    ]),
    pB(5, [
      B("FL.ANG.COMPOSITION", "Section B – Letter writing (5 marks)", "Section B – Letter writing (5 marks)",
        "Write a short friendly letter (about 70 words).", "Write a short friendly letter (about 70 words).", [
        essay({ d: 2, points: 5, fr: "Écris en anglais une courte lettre amicale (≈ 70 mots) à un(e) ami(e) pour l'inviter à passer les vacances chez toi.", en: "Write a short friendly letter (about 70 words) in English inviting a friend to spend the holidays at your home.",
          rubric: grid(2, 2, 1),
          sFr: ["Attendu : en-tête (Dear…), corps clair, formule de clôture (Yours…).", "Vocabulaire des vacances, phrases correctes, ton amical."],
          sEn: ["Expected: greeting (Dear…), clear body, closing (Yours…).", "Holiday vocabulary, correct sentences, friendly tone."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "ANG", 13, 1, 1, "BEPC – Anglais, sujet type n° 13", "BEPC – English, model paper 13", [
    pA(15, [
      B("FL.ANG.READING", "Section A – Reading comprehension (15 marks)", "Section A – Reading comprehension (15 marks)",
        "Read the text: “Many young people in Cameroon use mobile phones to learn. With the internet, a pupil in Maroua can read the same lessons as one in Kribi. But too much screen time can harm their eyes and sleep.”",
        "Read the text: “Many young people in Cameroon use mobile phones to learn. With the internet, a pupil in Maroua can read the same lessons as one in Kribi. But too much screen time can harm their eyes and sleep.”", [
        mcq({ d: 1, points: 4, fr: "1° What do young people use to learn, according to the text?", en: "1° What do young people use to learn, according to the text?", c: ["mobile phones", "cars", "radios only", "nothing"], ok: 0,
          sFr: ["Le texte dit “use mobile phones to learn”."], sEn: ["The text says “use mobile phones to learn”."] }),
        tf({ d: 2, points: 4, fr: "2° According to the text, screen time has no effect on health.", en: "2° According to the text, screen time has no effect on health.", ok: false,
          sFr: ["Faux : “too much screen time can harm their eyes and sleep”."], sEn: ["False: “too much screen time can harm their eyes and sleep”."] }),
        mcq({ d: 2, points: 4, fr: "3° “harm” in the text means:", en: "3° “harm” in the text means:", c: ["damage", "help", "clean", "buy"], ok: 0,
          sFr: ["“harm” = nuire / endommager."], sEn: ["“harm” = to damage."] }),
        mcq({ d: 2, points: 3, fr: "4° Two towns named in the text are:", en: "4° Two towns named in the text are:", c: ["Maroua and Kribi", "Douala and Paris", "Lagos and Buea", "Maroua and Lagos"], ok: 0,
          sFr: ["Le texte cite Maroua et Kribi."], sEn: ["The text names Maroua and Kribi."] }),
      ]),
    ]),
    pB(5, [
      B("FL.ANG.COMPOSITION", "Section B – Composition (5 marks)", "Section B – Composition (5 marks)",
        "Give your opinion (about 60 words).", "Give your opinion (about 60 words).", [
        essay({ d: 2, points: 5, fr: "En anglais (≈ 60 mots), donne ton opinion : les téléphones portables aident-ils ou nuisent-ils aux élèves ?", en: "In English (about 60 words), give your opinion: do mobile phones help or harm pupils?",
          rubric: grid(2, 2, 1),
          sFr: ["Attendu : une opinion claire, deux arguments, phrases correctes.", "Ex. : “In my opinion, phones help pupils because… However, …”"],
          sEn: ["Expected: a clear opinion, two arguments, correct sentences.", "E.g.: “In my opinion, phones help pupils because… However, …”"] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – HISTOIRE ═══════════════════════════
  mk("BEPC", "HIST", 11, 1, 1, "BEPC – Histoire, sujet type n° 11", "BEPC – History, model paper 11", [
    pA(15, [
      B("FH.HIST.CAM_ALLEMAND", "Exercice 1 – Le Cameroun allemand (15 points)", "Exercise 1 – German Cameroon (15 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° En quelle année le traité germano-douala est-il signé (le Cameroun devient protectorat allemand) ?", en: "1° In what year was the German-Douala treaty signed (Cameroon becomes a German protectorate)?", ans: 1884,
          sFr: ["Le traité est signé le 12 juillet 1884."], sEn: ["The treaty was signed on 12 July 1884."] }),
        mcq({ d: 1, points: 4, fr: "2° La puissance coloniale au Cameroun en 1884 est :", en: "2° The colonial power in Cameroon in 1884 is:", c: ["l'Allemagne", "la France", "l'Angleterre", "le Portugal"], ok: 0,
          sFr: ["Le Cameroun devient protectorat allemand (Kamerun)."], sEn: ["Cameroon became a German protectorate (Kamerun)."] }),
        tf({ d: 2, points: 4, fr: "3° Les Allemands ont développé des plantations et des voies ferrées au Cameroun.", en: "3° The Germans developed plantations and railways in Cameroon.", ok: true,
          sFr: ["Plantations (cacao, bananes) et chemins de fer figurent parmi les réalisations allemandes."], sEn: ["Plantations (cocoa, bananas) and railways are among the German works."] }),
        mcq({ d: 2, points: 3, fr: "4° L'exploitation allemande reposait surtout sur :", en: "4° German exploitation relied mainly on:", c: ["le travail forcé des populations", "le tourisme", "l'industrie lourde locale", "l'importation de main-d'œuvre européenne"], ok: 0,
          sFr: ["Le travail forcé (portage, plantations) a marqué la colonisation allemande."], sEn: ["Forced labour (porterage, plantations) marked German colonisation."] }),
      ]),
    ]),
    pB(5, [
      B("FH.HIST.IMPERIALISME", "Exercice 2 – L'impérialisme (5 points)", "Exercise 2 – Imperialism (5 marks)",
        "La Conférence de Berlin (1884-1885) organise le partage de l'Afrique.", "The Berlin Conference (1884-1885) organised the partition of Africa.", [
        essay({ d: 2, points: 5, fr: "Explique en quelques phrases les causes de l'impérialisme européen en Afrique et une conséquence pour les peuples africains.", en: "Explain in a few sentences the causes of European imperialism in Africa and one consequence for African peoples.",
          rubric: grid(2, 2, 1),
          sFr: ["Causes : recherche de matières premières, débouchés, rivalités entre puissances, prestige.", "Conséquence : perte de souveraineté, frontières artificielles, exploitation des populations."],
          sEn: ["Causes: raw materials, markets, rivalries between powers, prestige.", "Consequence: loss of sovereignty, artificial borders, exploitation of peoples."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "HIST", 12, 1, 1, "BEPC – Histoire, sujet type n° 12", "BEPC – History, model paper 12", [
    pA(15, [
      B("FH.HIST.GUERRES_MONDIALES", "Exercice 1 – Les guerres mondiales (15 points)", "Exercise 1 – The world wars (15 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° En quelle année commence la Première Guerre mondiale ?", en: "1° In what year did the First World War begin?", ans: 1914,
          sFr: ["La Première Guerre mondiale commence en 1914."], sEn: ["The First World War began in 1914."] }),
        num({ d: 1, points: 4, fr: "2° En quelle année se termine la Seconde Guerre mondiale ?", en: "2° In what year did the Second World War end?", ans: 1945,
          sFr: ["La Seconde Guerre mondiale se termine en 1945."], sEn: ["The Second World War ended in 1945."] }),
        mcq({ d: 2, points: 4, fr: "3° Après la défaite allemande de 1918, le Cameroun est placé sous :", en: "3° After the German defeat of 1918, Cameroon was placed under:", c: ["mandat franco-britannique (SDN)", "indépendance immédiate", "protectorat belge", "administration américaine"], ok: 0,
          sFr: ["Le Cameroun est partagé en mandats français et britannique par la SDN."], sEn: ["Cameroon was split into French and British mandates by the League of Nations."] }),
        tf({ d: 2, points: 3, fr: "4° Des tirailleurs africains ont participé aux deux guerres mondiales.", en: "4° African riflemen took part in both world wars.", ok: true,
          sFr: ["Les tirailleurs (dont des Camerounais) ont combattu aux côtés des puissances coloniales."], sEn: ["Riflemen (including Cameroonians) fought alongside the colonial powers."] }),
      ]),
    ]),
    pB(5, [
      B("PF.HIST.CRISE_1929", "Exercice 2 – La crise de 1929 (5 points)", "Exercise 2 – The 1929 crisis (5 marks)",
        "En 1929, une grave crise économique frappe le monde depuis les États-Unis.", "In 1929, a severe economic crisis struck the world, starting in the United States.", [
        essay({ d: 2, points: 5, fr: "Explique brièvement l'origine de la crise de 1929 et une conséquence pour les colonies africaines.", en: "Briefly explain the origin of the 1929 crisis and one consequence for the African colonies.",
          rubric: grid(2, 2, 1),
          sFr: ["Origine : krach boursier de Wall Street (octobre 1929), surproduction, faillites bancaires.", "Conséquence : chute des prix des matières premières, baisse des revenus des colonies, chômage."],
          sEn: ["Origin: Wall Street crash (October 1929), overproduction, bank failures.", "Consequence: falling raw-material prices, lower colonial incomes, unemployment."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "HIST", 13, 1, 1, "BEPC – Histoire, sujet type n° 13", "BEPC – History, model paper 13", [
    pA(15, [
      B("FH.HIST.DECOLONISATION", "Exercice 1 – La décolonisation (15 points)", "Exercise 1 – Decolonisation (15 marks)", "", "", [
        num({ d: 1, points: 4, fr: "1° En quelle année le Cameroun sous administration française devient-il indépendant ?", en: "1° In what year did French-administered Cameroon become independent?", ans: 1960,
          sFr: ["L'indépendance est proclamée le 1er janvier 1960."], sEn: ["Independence was proclaimed on 1 January 1960."] }),
        mcq({ d: 2, points: 4, fr: "2° La réunification d'une partie du Cameroun britannique avec le Cameroun indépendant a lieu en :", en: "2° The reunification of part of British Cameroon with independent Cameroon took place in:", c: ["1961", "1950", "1972", "1984"], ok: 0,
          sFr: ["Le référendum de 1961 conduit à la réunification."], sEn: ["The 1961 referendum led to reunification."] }),
        tf({ d: 2, points: 4, fr: "3° La décolonisation de l'Afrique s'est faite principalement après la Seconde Guerre mondiale.", en: "3° The decolonisation of Africa happened mainly after the Second World War.", ok: true,
          sFr: ["La vague d'indépendances africaines date surtout des années 1950-1960."], sEn: ["The wave of African independence dates mainly from the 1950s-1960s."] }),
        mcq({ d: 2, points: 3, fr: "4° Un facteur de la décolonisation est :", en: "4° One factor of decolonisation is:", c: ["la montée des mouvements nationalistes", "le renforcement des empires", "la baisse de la population", "l'absence de revendications"], ok: 0,
          sFr: ["Les mouvements nationalistes ont réclamé l'indépendance."], sEn: ["Nationalist movements demanded independence."] }),
      ]),
    ]),
    pB(5, [
      B("FH.HIST.NATIONALISME", "Exercice 2 – Le nationalisme camerounais (5 points)", "Exercise 2 – Cameroonian nationalism (5 marks)",
        "Des mouvements nationalistes ont lutté pour l'indépendance du Cameroun.", "Nationalist movements fought for the independence of Cameroon.", [
        essay({ d: 2, points: 5, fr: "Explique ce qu'est le nationalisme et cite deux moyens utilisés par les mouvements pour réclamer l'indépendance.", en: "Explain what nationalism is and cite two means used by movements to demand independence.",
          rubric: grid(2, 2, 1),
          sFr: ["Nationalisme : volonté d'un peuple de se gouverner lui-même, d'avoir sa souveraineté.", "Moyens : partis politiques, grèves, manifestations, revendications auprès de l'ONU."],
          sEn: ["Nationalism: a people's will to govern itself and hold its sovereignty.", "Means: political parties, strikes, demonstrations, petitions to the UN."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – GÉOGRAPHIE ═══════════════════════════
  mk("BEPC", "GEO", 11, 1, 1, "BEPC – Géographie, sujet type n° 11", "BEPC – Geography, model paper 11", [
    pA(15, [
      B("FH.GEO.CAM_RELIEF", "Exercice 1 – Le relief du Cameroun (15 points)", "Exercise 1 – Relief of Cameroon (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Le point culminant du Cameroun est :", en: "1° The highest point of Cameroon is:", c: ["le mont Cameroun", "le mont Oku", "les monts Mandara", "le plateau de l'Adamaoua"], ok: 0,
          sFr: ["Le mont Cameroun (≈ 4 100 m) est le plus haut sommet."], sEn: ["Mount Cameroon (≈ 4,100 m) is the highest peak."] }),
        tf({ d: 2, points: 4, fr: "2° Le mont Cameroun est un volcan encore actif.", en: "2° Mount Cameroon is a still-active volcano.", ok: true,
          sFr: ["Le mont Cameroun est un volcan actif (éruptions récentes)."], sEn: ["Mount Cameroon is an active volcano (recent eruptions)."] }),
        mcq({ d: 2, points: 4, fr: "3° Le plateau central du Cameroun est appelé :", en: "3° The central plateau of Cameroon is called:", c: ["l'Adamaoua", "le Sahel", "le Mayombe", "le Ténéré"], ok: 0,
          sFr: ["Le plateau de l'Adamaoua sépare le Nord du Sud."], sEn: ["The Adamawa plateau separates the North from the South."] }),
        mcq({ d: 1, points: 3, fr: "4° Une plaine côtière du Cameroun se situe :", en: "4° A coastal plain of Cameroon lies:", c: ["au bord de l'océan Atlantique", "au bord du lac Tchad uniquement", "en altitude", "dans le désert"], ok: 0,
          sFr: ["La plaine côtière borde l'océan Atlantique (Douala, Kribi)."], sEn: ["The coastal plain borders the Atlantic Ocean (Douala, Kribi)."] }),
      ]),
    ]),
    pB(5, [
      B("FH.GEO.CAM_CLIMAT", "Exercice 2 – Le climat (5 points)", "Exercise 2 – Climate (5 marks)",
        "Le Cameroun est appelé « Afrique en miniature » pour la variété de ses climats.", "Cameroon is called “Africa in miniature” for the variety of its climates.", [
        essay({ d: 2, points: 5, fr: "Cite deux grands domaines climatiques du Cameroun et explique l'influence du climat sur les activités agricoles.", en: "Cite two major climatic zones of Cameroon and explain the climate's influence on farming.",
          rubric: grid(2, 2, 1),
          sFr: ["Climat équatorial humide au Sud (forêt), climat tropical/sahélien au Nord (savane).", "Au Sud : cultures de cacao, café ; au Nord : coton, mil, élevage selon les pluies."],
          sEn: ["Humid equatorial climate in the South (forest), tropical/Sahelian in the North (savanna).", "South: cocoa, coffee; North: cotton, millet, livestock depending on rainfall."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "GEO", 12, 1, 1, "BEPC – Géographie, sujet type n° 12", "BEPC – Geography, model paper 12", [
    pA(15, [
      B("FH.GEO.POPULATION", "Exercice 1 – La population (15 points)", "Exercise 1 – Population (15 marks)", "", "", [
        num({ d: 2, points: 4, fr: "1° Une ville compte 500 000 habitants sur 250 km². Calcule la densité en hab/km².", en: "1° A town has 500,000 inhabitants over 250 km². Calculate the density in inhabitants/km².", ans: 2000,
          sFr: ["Densité = population/surface = 500 000/250 = 2 000 hab/km²."], sEn: ["Density = population/area = 500,000/250 = 2,000 inh/km²."] }),
        mcq({ d: 1, points: 4, fr: "2° La population du Cameroun est caractérisée par :", en: "2° The population of Cameroon is characterised by:", c: ["une forte jeunesse", "un vieillissement marqué", "une baisse rapide", "une majorité d'étrangers"], ok: 0,
          sFr: ["La population camerounaise est très jeune (forte natalité)."], sEn: ["Cameroon's population is very young (high birth rate)."] }),
        tf({ d: 2, points: 4, fr: "3° L'exode rural est le déplacement des populations des campagnes vers les villes.", en: "3° Rural exodus is the movement of people from the countryside to the towns.", ok: true,
          sFr: ["Exode rural = départ des campagnes vers les villes."], sEn: ["Rural exodus = movement from countryside to towns."] }),
        mcq({ d: 2, points: 3, fr: "4° Deux grandes métropoles du Cameroun sont :", en: "4° Two major cities of Cameroon are:", c: ["Douala et Yaoundé", "Kribi et Limbe", "Garoua et Buea", "Bafia et Mora"], ok: 0,
          sFr: ["Douala (économique) et Yaoundé (capitale politique)."], sEn: ["Douala (economic) and Yaoundé (political capital)."] }),
      ]),
    ]),
    pB(5, [
      B("FH.GEO.CAM_ECONOMIE", "Exercice 2 – L'économie (5 points)", "Exercise 2 – The economy (5 marks)",
        "L'économie camerounaise repose sur l'agriculture, les services et quelques industries.", "Cameroon's economy relies on farming, services and some industries.", [
        essay({ d: 2, points: 5, fr: "Cite deux produits d'exportation du Cameroun et explique pourquoi dépendre des matières premières fragilise l'économie.", en: "Cite two Cameroonian export products and explain why depending on raw materials weakens the economy.",
          rubric: grid(2, 2, 1),
          sFr: ["Exportations : pétrole, cacao, café, banane, bois, coton.", "Les prix des matières premières varient beaucoup : une baisse réduit les revenus de l'État."],
          sEn: ["Exports: oil, cocoa, coffee, banana, timber, cotton.", "Raw-material prices swing a lot: a drop cuts state revenue."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "GEO", 13, 1, 1, "BEPC – Géographie, sujet type n° 13", "BEPC – Geography, model paper 13", [
    pA(15, [
      B("FH.GEO.CEMAC", "Exercice 1 – La CEMAC (15 points)", "Exercise 1 – CEMAC (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° La CEMAC est une organisation :", en: "1° CEMAC is an organisation of:", c: ["d'intégration économique régionale", "militaire mondiale", "sportive", "religieuse"], ok: 0,
          sFr: ["CEMAC = Communauté Économique et Monétaire de l'Afrique Centrale."], sEn: ["CEMAC = Economic and Monetary Community of Central Africa."] }),
        mcq({ d: 2, points: 4, fr: "2° La monnaie commune de la CEMAC est :", en: "2° The common currency of CEMAC is:", c: ["le franc CFA", "l'euro", "le dollar", "le naira"], ok: 0,
          sFr: ["Les pays de la CEMAC utilisent le franc CFA."], sEn: ["CEMAC countries use the CFA franc."] }),
        tf({ d: 2, points: 4, fr: "3° Le Cameroun est membre de la CEMAC.", en: "3° Cameroon is a member of CEMAC.", ok: true,
          sFr: ["Le Cameroun est l'un des six États membres de la CEMAC."], sEn: ["Cameroon is one of the six CEMAC member states."] }),
        mcq({ d: 2, points: 3, fr: "4° Un avantage de l'intégration régionale est :", en: "4° One advantage of regional integration is:", c: ["la libre circulation des biens et des personnes", "la fermeture des frontières", "la hausse des taxes internes", "l'isolement des pays"], ok: 0,
          sFr: ["L'intégration facilite les échanges et la circulation."], sEn: ["Integration eases trade and movement."] }),
      ]),
    ]),
    pB(5, [
      B("FH.GEO.MONDIALISATION", "Exercice 2 – La mondialisation (5 points)", "Exercise 2 – Globalisation (5 marks)",
        "La mondialisation relie les économies du monde entier par les échanges et internet.", "Globalisation links the world's economies through trade and the internet.", [
        essay({ d: 2, points: 5, fr: "Explique ce qu'est la mondialisation et cite un avantage et un inconvénient pour un pays comme le Cameroun.", en: "Explain what globalisation is and cite one advantage and one disadvantage for a country like Cameroon.",
          rubric: grid(2, 2, 1),
          sFr: ["Mondialisation : intensification des échanges de biens, services, capitaux et informations à l'échelle planétaire.", "Avantage : accès aux marchés et technologies ; inconvénient : concurrence, dépendance, pertes d'emplois locaux."],
          sEn: ["Globalisation: intensified exchange of goods, services, capital and information worldwide.", "Advantage: access to markets and technology; disadvantage: competition, dependence, local job losses."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ BEPC – ECM ═══════════════════════════
  mk("BEPC", "ECM", 11, 1, 1, "BEPC – ECM, sujet type n° 11", "BEPC – Citizenship education, model paper 11", [
    pA(15, [
      B("FH.ECM.INSTITUTIONS", "Exercice 1 – Les institutions (15 points)", "Exercise 1 – Institutions (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Le chef de l'État au Cameroun est :", en: "1° The head of State in Cameroon is:", c: ["le Président de la République", "le maire", "le gouverneur", "le préfet"], ok: 0,
          sFr: ["Le Président de la République est le chef de l'État."], sEn: ["The President of the Republic is the head of State."] }),
        mcq({ d: 2, points: 4, fr: "2° Le pouvoir qui vote les lois est :", en: "2° The power that votes laws is:", c: ["le pouvoir législatif", "le pouvoir exécutif", "le pouvoir judiciaire", "la police"], ok: 0,
          sFr: ["Le pouvoir législatif (Parlement) vote les lois."], sEn: ["The legislative power (Parliament) votes laws."] }),
        tf({ d: 2, points: 4, fr: "3° Le Parlement camerounais comprend l'Assemblée nationale et le Sénat.", en: "3° The Cameroonian Parliament includes the National Assembly and the Senate.", ok: true,
          sFr: ["Le Parlement est bicaméral : Assemblée nationale + Sénat."], sEn: ["Parliament is bicameral: National Assembly + Senate."] }),
        mcq({ d: 1, points: 3, fr: "4° La séparation des pouvoirs distingue :", en: "4° The separation of powers distinguishes:", c: ["exécutif, législatif, judiciaire", "nord, sud, est", "école, marché, hôpital", "passé, présent, futur"], ok: 0,
          sFr: ["Trois pouvoirs : exécutif, législatif, judiciaire."], sEn: ["Three powers: executive, legislative, judicial."] }),
      ]),
    ]),
    pB(5, [
      B("FH.ECM.DROITS", "Exercice 2 – Droits et devoirs (5 points)", "Exercise 2 – Rights and duties (5 marks)",
        "Tout citoyen a des droits mais aussi des devoirs envers la nation.", "Every citizen has rights but also duties towards the nation.", [
        essay({ d: 2, points: 5, fr: "Cite deux droits et deux devoirs du citoyen camerounais, et explique pourquoi les devoirs sont importants.", en: "Cite two rights and two duties of the Cameroonian citizen, and explain why duties matter.",
          rubric: grid(2, 2, 1),
          sFr: ["Droits : éducation, santé, liberté d'expression, vote. Devoirs : payer l'impôt, respecter la loi, défendre la patrie.", "Les devoirs assurent l'ordre, le vivre-ensemble et le fonctionnement de l'État."],
          sEn: ["Rights: education, health, free speech, voting. Duties: pay taxes, obey the law, defend the nation.", "Duties ensure order, living together and the functioning of the State."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "ECM", 12, 1, 1, "BEPC – ECM, sujet type n° 12", "BEPC – Citizenship education, model paper 12", [
    pA(15, [
      B("FH.ECM.ELECTIONS", "Exercice 1 – Les élections (15 points)", "Exercise 1 – Elections (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Le vote permet aux citoyens de :", en: "1° Voting allows citizens to:", c: ["choisir leurs dirigeants", "payer moins d'impôts", "quitter le pays", "changer de nom"], ok: 0,
          sFr: ["Le vote est l'expression du choix des dirigeants."], sEn: ["Voting expresses the choice of leaders."] }),
        num({ d: 2, points: 4, fr: "2° Au Cameroun, à quel âge peut-on s'inscrire pour voter ?", en: "2° In Cameroon, at what age can one register to vote?", ans: 20,
          sFr: ["L'âge requis pour voter est 20 ans."], sEn: ["The voting age is 20."] }),
        tf({ d: 2, points: 4, fr: "3° Le vote est un droit et un devoir citoyen.", en: "3° Voting is both a right and a civic duty.", ok: true,
          sFr: ["Voter est un droit civique et un devoir de participation."], sEn: ["Voting is a civic right and a duty to participate."] }),
        mcq({ d: 2, points: 3, fr: "4° Un scrutin libre et transparent exige :", en: "4° A free and fair ballot requires:", c: ["le secret du vote", "l'achat des voix", "la fraude", "l'intimidation"], ok: 0,
          sFr: ["Le secret du vote garantit la liberté de choix."], sEn: ["The secrecy of the ballot guarantees freedom of choice."] }),
      ]),
    ]),
    pB(5, [
      B("FH.ECM.DECENTRALISATION", "Exercice 2 – La décentralisation (5 points)", "Exercise 2 – Decentralisation (5 marks)",
        "La décentralisation transfère des compétences de l'État aux collectivités locales (communes, régions).", "Decentralisation transfers powers from the State to local authorities (councils, regions).", [
        essay({ d: 2, points: 5, fr: "Explique ce qu'est la décentralisation et cite deux avantages pour le développement local.", en: "Explain what decentralisation is and cite two advantages for local development.",
          rubric: grid(2, 2, 1),
          sFr: ["Décentralisation : l'État confie des pouvoirs et des moyens aux communes et régions.", "Avantages : décisions proches des besoins, participation des populations, développement local plus rapide."],
          sEn: ["Decentralisation: the State grants powers and means to councils and regions.", "Advantages: decisions close to needs, citizen participation, faster local development."] }),
      ]),
    ]),
  ]),
  mk("BEPC", "ECM", 13, 1, 1, "BEPC – ECM, sujet type n° 13", "BEPC – Citizenship education, model paper 13", [
    pA(15, [
      B("FH.ECM.ENVIRONNEMENT", "Exercice 1 – Citoyen et environnement (15 points)", "Exercise 1 – Citizen and environment (15 marks)", "", "", [
        mcq({ d: 1, points: 4, fr: "1° Jeter les ordures dans les caniveaux provoque :", en: "1° Throwing rubbish into drains causes:", c: ["des inondations", "plus de propreté", "la baisse du paludisme", "rien"], ok: 0,
          sFr: ["Les caniveaux bouchés débordent : inondations."], sEn: ["Blocked drains overflow: flooding."] }),
        tf({ d: 2, points: 4, fr: "2° Protéger l'environnement est un devoir de chaque citoyen.", en: "2° Protecting the environment is every citizen's duty.", ok: true,
          sFr: ["La protection de l'environnement est un devoir civique."], sEn: ["Protecting the environment is a civic duty."] }),
        mcq({ d: 2, points: 4, fr: "3° Une action citoyenne pour l'environnement est :", en: "3° One civic action for the environment is:", c: ["planter des arbres et trier les déchets", "brûler les forêts", "polluer les rivières", "gaspiller l'eau"], ok: 0,
          sFr: ["Reboisement et tri des déchets protègent l'environnement."], sEn: ["Tree planting and waste sorting protect the environment."] }),
        mcq({ d: 1, points: 3, fr: "4° Le paludisme est favorisé par :", en: "4° Malaria is favoured by:", c: ["les eaux stagnantes", "l'air pur", "le sport", "la lecture"], ok: 0,
          sFr: ["Les eaux stagnantes abritent les larves de moustiques."], sEn: ["Stagnant water harbours mosquito larvae."] }),
      ]),
    ]),
    pB(5, [
      B("FH.ECM.DROITS", "Exercice 2 – Vivre ensemble (5 points)", "Exercise 2 – Living together (5 marks)",
        "Le Cameroun compte de nombreuses ethnies, langues et religions.", "Cameroon has many ethnic groups, languages and religions.", [
        essay({ d: 2, points: 5, fr: "Explique l'importance du respect de la diversité et cite deux comportements qui favorisent la paix et le vivre-ensemble.", en: "Explain the importance of respecting diversity and cite two behaviours that foster peace and living together.",
          rubric: grid(2, 2, 1),
          sFr: ["Le respect de la diversité évite les conflits et renforce l'unité nationale.", "Comportements : tolérance, dialogue, entraide, refus des discours de haine et du tribalisme."],
          sEn: ["Respecting diversity avoids conflict and strengthens national unity.", "Behaviours: tolerance, dialogue, mutual aid, rejecting hate speech and tribalism."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE D – INFORMATIQUE ═══════════════════════════
  mk("PROBATOIRE_D", "INFO", 11, 1, 1, "Probatoire D – Informatique, sujet type n° 11", "Probatoire D – Computer science, model paper 11", [
    pA(15, [
      B("FS.INFO.BDD", "Exercice 1 – Bases de données (15 points)", "Exercise 1 – Databases (15 marks)",
        "Une base de données gère les élèves d'un lycée avec la table Eleve(matricule, nom, classe, moyenne).",
        "A database manages a school's pupils with the table Pupil(id, name, class, average).", [
        mcq({ d: 2, points: 5, fr: "1° La clé primaire de la table Eleve est :", en: "1° The primary key of the Pupil table is:", c: ["le matricule", "le nom", "la classe", "la moyenne"], ok: 0,
          sFr: ["Le matricule identifie chaque élève de façon unique : clé primaire."], sEn: ["The id uniquely identifies each pupil: primary key."] }),
        mcq({ d: 2, points: 5, fr: "2° Le langage d'interrogation des bases de données relationnelles est :", en: "2° The query language for relational databases is:", c: ["SQL", "HTML", "Python", "CSS"], ok: 0,
          sFr: ["SQL (Structured Query Language) interroge les bases relationnelles."], sEn: ["SQL (Structured Query Language) queries relational databases."] }),
        tf({ d: 2, points: 5, fr: "3° Une clé primaire peut prendre la même valeur pour deux lignes différentes.", en: "3° A primary key can take the same value for two different rows.", ok: false,
          sFr: ["Faux : une clé primaire est unique pour chaque ligne."], sEn: ["False: a primary key is unique for each row."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Algorithmique (5 points)", "Exercise 2 – Algorithmics (5 marks)",
        "On veut la moyenne de N notes lues au clavier.", "We want the average of N marks read from the keyboard.", [
        essay({ d: 2, points: 5, fr: "Écris en pseudo-code un algorithme lisant N notes, calculant et affichant leur moyenne.", en: "Write in pseudocode an algorithm reading N marks, computing and printing their average.",
          rubric: grid(1, 3, 1),
          sFr: ["Lire N ; s ← 0 ; Pour i de 1 à N : Lire note ; s ← s + note FinPour.", "moyenne ← s/N ; Écrire(moyenne)."],
          sEn: ["Read N; s ← 0; For i from 1 to N: Read mark; s ← s + mark EndFor.", "average ← s/N; Print(average)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "INFO", 12, 1, 1, "Probatoire D – Informatique, sujet type n° 12", "Probatoire D – Computer science, model paper 12", [
    pA(15, [
      B("FS.INFO.ARCHI", "Exercice 1 – Architecture et systèmes (15 points)", "Exercise 1 – Architecture and systems (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° L'unité centrale contient notamment :", en: "1° The system unit contains notably:", c: ["le processeur et la mémoire", "l'écran et le clavier", "l'imprimante", "le réseau internet"], ok: 0,
          sFr: ["L'unité centrale abrite processeur, mémoire, disque, carte mère."], sEn: ["The system unit houses CPU, memory, disk, motherboard."] }),
        num({ d: 2, points: 5, fr: "2° Un fichier pèse 4 Mo. Combien de ces fichiers tiennent sur une clé de 2 Go (1 Go = 1024 Mo) ?", en: "2° A file is 4 MB. How many fit on a 2 GB key (1 GB = 1024 MB)?", ans: 512,
          sFr: ["2 Go = 2048 Mo ; 2048/4 = 512 fichiers."], sEn: ["2 GB = 2048 MB; 2048/4 = 512 files."] }),
        mcq({ d: 2, points: 5, fr: "3° Linux et Windows sont des :", en: "3° Linux and Windows are:", c: ["systèmes d'exploitation", "tableurs", "navigateurs", "imprimantes"], ok: 0,
          sFr: ["Ce sont des systèmes d'exploitation."], sEn: ["They are operating systems."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CITOYEN", "Exercice 2 – Sécurité informatique (5 points)", "Exercise 2 – Computer security (5 marks)",
        "Les cyberattaques et les virus menacent les données des utilisateurs.", "Cyberattacks and viruses threaten users' data.", [
        essay({ d: 2, points: 5, fr: "Définis un virus informatique et propose trois mesures pour protéger un ordinateur et ses données.", en: "Define a computer virus and suggest three measures to protect a computer and its data.",
          rubric: grid(2, 2, 1),
          sFr: ["Un virus est un programme malveillant qui se propage et endommage les fichiers.", "Protection : antivirus à jour, mots de passe forts, sauvegardes, ne pas ouvrir de pièces jointes douteuses."],
          sEn: ["A virus is a malicious program that spreads and damages files.", "Protection: updated antivirus, strong passwords, backups, do not open suspicious attachments."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "INFO", 13, 1, 1, "Probatoire D – Informatique, sujet type n° 13", "Probatoire D – Computer science, model paper 13", [
    pA(15, [
      B("FS.INFO.CODAGE", "Exercice 1 – Codage et numération (15 points)", "Exercise 1 – Coding and numbering (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Convertis le binaire 101101 en décimal.", en: "1° Convert binary 101101 to decimal.", ans: 45,
          sFr: ["101101₂ = 32 + 8 + 4 + 1 = 45."], sEn: ["101101₂ = 32 + 8 + 4 + 1 = 45."] }),
        num({ d: 2, points: 5, fr: "2° Combien d'octets dans 2 Ko (1 Ko = 1024 octets) ?", en: "2° How many bytes in 2 KB (1 KB = 1024 bytes)?", ans: 2048,
          sFr: ["2 × 1024 = 2048 octets."], sEn: ["2 × 1024 = 2048 bytes."] }),
        mcq({ d: 2, points: 5, fr: "3° Le code ASCII sert à coder :", en: "3° The ASCII code is used to encode:", c: ["les caractères", "les images animées", "les sons 3D", "les odeurs"], ok: 0,
          sFr: ["ASCII associe un nombre à chaque caractère (lettre, chiffre, symbole)."], sEn: ["ASCII maps a number to each character (letter, digit, symbol)."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Programmation (5 points)", "Exercise 2 – Programming (5 marks)",
        "On veut compter combien de nombres d'une liste de N entiers sont positifs.", "We want to count how many numbers in a list of N integers are positive.", [
        essay({ d: 2, points: 5, fr: "Écris en pseudo-code un algorithme qui lit N entiers et affiche combien sont strictement positifs.", en: "Write in pseudocode an algorithm reading N integers and printing how many are strictly positive.",
          rubric: grid(1, 3, 1),
          sFr: ["c ← 0 ; Pour i de 1 à N : Lire x ; Si x > 0 Alors c ← c + 1 FinSi FinPour.", "Écrire(c)."],
          sEn: ["c ← 0; For i from 1 to N: Read x; If x > 0 Then c ← c + 1 EndIf EndFor.", "Print(c)."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE E – MATHÉMATIQUES / PHYSIQUE / CHIMIE ═══════════════════════════
  mk("PROBATOIRE_E", "MATH", 11, 1, 1, "Probatoire E – Mathématiques, sujet type n° 11", "Probatoire E – Mathematics, model paper 11", [
    pA(15, [
      B("MATH.DERIV1", "Exercice 1 – Dérivation (15 points)", "Exercise 1 – Differentiation (15 marks)",
        "Soit f(x) = 2x² − 8x + 5.", "Let f(x) = 2x² − 8x + 5.", [
        mcq({ d: 2, points: 5, fr: "1° La dérivée f '(x) est :", en: "1° The derivative f '(x) is:", c: ["4x − 8", "2x − 8", "4x + 5", "2x² − 8"], ok: 0,
          sFr: ["f '(x) = 4x − 8."], sEn: ["f '(x) = 4x − 8."] }),
        num({ d: 2, points: 5, fr: "2° Donne l'abscisse du minimum.", en: "2° Give the x-coordinate of the minimum.", ans: 2,
          sFr: ["f '(x) = 0 → 4x − 8 = 0 → x = 2."], sEn: ["f '(x) = 0 → 4x − 8 = 0 → x = 2."] }),
        num({ d: 2, points: 5, fr: "3° Calcule f(2).", en: "3° Calculate f(2).", ans: -3,
          sFr: ["f(2) = 8 − 16 + 5 = −3."], sEn: ["f(2) = 8 − 16 + 5 = −3."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.SUITES1", "Exercice 2 – Suites (5 points)", "Exercise 2 – Sequences (5 marks)",
        "Une suite géométrique a pour premier terme v₀ = 2 et raison q = 3.", "A geometric sequence has first term v₀ = 2 and ratio q = 3.", [
        essay({ d: 2, points: 5, fr: "Donne l'expression de vₙ, calcule v₄ et la somme v₀ + v₁ + v₂ + v₃ + v₄.", en: "Give the formula for vₙ, calculate v₄ and the sum v₀ + v₁ + v₂ + v₃ + v₄.",
          rubric: grid(1, 3, 1),
          sFr: ["vₙ = 2 × 3ⁿ ; v₄ = 2 × 81 = 162.", "Somme = 2 × (3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242."],
          sEn: ["vₙ = 2 × 3ⁿ; v₄ = 2 × 81 = 162.", "Sum = 2 × (3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "MATH", 12, 1, 1, "Probatoire E – Mathématiques, sujet type n° 12", "Probatoire E – Mathematics, model paper 12", [
    pA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (15 points)", "Exercise 1 – Quadratics (15 marks)",
        "Soit P(x) = x² − 6x + 8.", "Let P(x) = x² − 6x + 8.", [
        num({ d: 2, points: 5, fr: "1° Calcule le discriminant.", en: "1° Calculate the discriminant.", ans: 4,
          sFr: ["Δ = 36 − 32 = 4."], sEn: ["Δ = 36 − 32 = 4."] }),
        num({ d: 2, points: 5, fr: "2° Donne la plus grande racine.", en: "2° Give the larger root.", ans: 4,
          sFr: ["x = (6 ± 2)/2 → 4 ou 2 ; la plus grande est 4."], sEn: ["x = (6 ± 2)/2 → 4 or 2; the larger is 4."] }),
        tf({ d: 1, points: 5, fr: "3° La somme des racines vaut 6.", en: "3° The sum of the roots is 6.", ok: true,
          sFr: ["Somme = −b/a = 6 (= 4 + 2)."], sEn: ["Sum = −b/a = 6 (= 4 + 2)."] }),
      ]),
    ]),
    pB(5, [
      B("FM.SYSTEMES_PL", "Exercice 2 – Système (5 points)", "Exercise 2 – System (5 marks)",
        "Un menuisier d'Ebolowa vend 3 tables et 2 chaises pour 46 000 FCFA, puis 1 table et 4 chaises pour 32 000 FCFA.",
        "A carpenter in Ebolowa sells 3 tables and 2 chairs for 46,000 FCFA, then 1 table and 4 chairs for 32,000 FCFA.", [
        essay({ d: 2, points: 5, fr: "Pose le système, résous-le et donne le prix d'une table et d'une chaise.", en: "Set up the system, solve it and give the price of one table and one chair.",
          rubric: grid(1, 3, 1),
          sFr: ["3t + 2c = 46000 ; t + 4c = 32000. De la 2e : t = 32000 − 4c.", "3(32000 − 4c) + 2c = 46000 → 96000 − 10c = 46000 → c = 5000, t = 12000."],
          sEn: ["3t + 2c = 46000; t + 4c = 32000. From 2nd: t = 32000 − 4c.", "3(32000 − 4c) + 2c = 46000 → 96000 − 10c = 46000 → c = 5000, t = 12000."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "MATH", 13, 1, 1, "Probatoire E – Mathématiques, sujet type n° 13", "Probatoire E – Mathematics, model paper 13", [
    pA(15, [
      B("FM.FONC_RAT", "Exercice 1 – Fonctions (15 points)", "Exercise 1 – Functions (15 marks)",
        "Soit h(x) = (2x − 1)/(x + 3).", "Let h(x) = (2x − 1)/(x + 3).", [
        num({ d: 2, points: 5, fr: "1° Donne la valeur interdite.", en: "1° Give the forbidden value.", ans: -3,
          sFr: ["x + 3 ≠ 0 → x ≠ −3."], sEn: ["x + 3 ≠ 0 → x ≠ −3."] }),
        num({ d: 2, points: 5, fr: "2° Calcule h(2).", en: "2° Calculate h(2).", ans: 0.6,
          sFr: ["h(2) = (4 − 1)/(2 + 3) = 3/5 = 0,6."], sEn: ["h(2) = (4 − 1)/(2 + 3) = 3/5 = 0.6."] }),
        mcq({ d: 2, points: 5, fr: "3° Quand x → +∞, h(x) tend vers :", en: "3° As x → +∞, h(x) tends to:", c: ["2", "0", "1", "+∞"], ok: 0,
          sFr: ["Rapport des termes dominants 2x/x = 2."], sEn: ["Ratio of leading terms 2x/x = 2."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.DENOMBR", "Exercice 2 – Dénombrement (5 points)", "Exercise 2 – Counting (5 marks)",
        "On forme des codes de 2 lettres distinctes choisies parmi A, B, C, D.", "Codes of 2 distinct letters are formed from A, B, C, D.", [
        essay({ d: 2, points: 5, fr: "Combien de codes de 2 lettres distinctes où l'ordre compte peut-on former ? Et si l'ordre ne compte pas ?", en: "How many 2-distinct-letter codes where order matters can be formed? And if order does not matter?",
          rubric: grid(1, 3, 1),
          sFr: ["Ordre compte (arrangements) : A(4,2) = 4 × 3 = 12.", "Ordre ne compte pas (combinaisons) : C(4,2) = 6."],
          sEn: ["Order matters (arrangements): A(4,2) = 4 × 3 = 12.", "Order does not matter (combinations): C(4,2) = 6."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "PHY", 11, 1, 1, "Probatoire E – Physique, sujet type n° 11", "Probatoire E – Physics, model paper 11", [
    pA(15, [
      B("PHY.CINEMATIQUE", "Exercice 1 – Cinématique (15 points)", "Exercise 1 – Kinematics (15 marks)",
        "Une voiture accélère uniformément de 0 à 108 km/h en 10 s.", "A car accelerates uniformly from 0 to 108 km/h in 10 s.", [
        num({ d: 1, points: 5, fr: "1° Convertis 108 km/h en m/s.", en: "1° Convert 108 km/h to m/s.", ans: 30,
          sFr: ["108/3,6 = 30 m/s."], sEn: ["108/3.6 = 30 m/s."] }),
        num({ d: 2, points: 5, fr: "2° Calcule l'accélération en m/s².", en: "2° Calculate the acceleration in m/s².", ans: 3,
          sFr: ["a = Δv/Δt = 30/10 = 3 m/s²."], sEn: ["a = Δv/Δt = 30/10 = 3 m/s²."] }),
        num({ d: 2, points: 5, fr: "3° Calcule la distance parcourue en 10 s.", en: "3° Calculate the distance covered in 10 s.", ans: 150,
          sFr: ["d = (1/2)a·t² = 0,5 × 3 × 100 = 150 m."], sEn: ["d = (1/2)a·t² = 0.5 × 3 × 100 = 150 m."] }),
      ]),
    ]),
    pB(5, [
      B("PHY.ENERGIE", "Exercice 2 – Énergie cinétique (5 points)", "Exercise 2 – Kinetic energy (5 marks)",
        "Un camion de 2 000 kg roule à 72 km/h sur l'axe Yaoundé-Bafia.", "A 2,000 kg truck travels at 72 km/h on the Yaoundé-Bafia road.", [
        essay({ d: 2, points: 5, fr: "Convertis la vitesse en m/s puis calcule l'énergie cinétique du camion en détaillant.", en: "Convert the speed to m/s then calculate the truck's kinetic energy, showing your work.",
          rubric: grid(1, 3, 1),
          sFr: ["72 km/h = 20 m/s.", "Ec = (1/2)mv² = 0,5 × 2000 × 400 = 400 000 J = 400 kJ."],
          sEn: ["72 km/h = 20 m/s.", "Ec = (1/2)mv² = 0.5 × 2000 × 400 = 400,000 J = 400 kJ."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "PHY", 12, 1, 1, "Probatoire E – Physique, sujet type n° 12", "Probatoire E – Physics, model paper 12", [
    pA(15, [
      B("FS.PHY.CHAMP_ELEC", "Exercice 1 – Électrostatique (15 points)", "Exercise 1 – Electrostatics (15 marks)",
        "Deux plaques distantes de 5 cm sont soumises à 1 000 V.", "Two plates 5 cm apart are subject to 1,000 V.", [
        num({ d: 2, points: 5, fr: "1° Calcule le champ électrique en V/m.", en: "1° Calculate the electric field in V/m.", ans: 20000,
          sFr: ["E = U/d = 1000/0,05 = 20 000 V/m."], sEn: ["E = U/d = 1000/0.05 = 20,000 V/m."] }),
        num({ d: 2, points: 5, fr: "2° Force sur une charge q = 5 × 10⁻⁶ C (F = qE), en N.", en: "2° Force on a charge q = 5 × 10⁻⁶ C (F = qE), in N.", ans: 0.1,
          sFr: ["F = 5 × 10⁻⁶ × 20 000 = 0,1 N."], sEn: ["F = 5 × 10⁻⁶ × 20,000 = 0.1 N."] }),
        mcq({ d: 1, points: 5, fr: "3° Deux charges de même signe :", en: "3° Two charges of the same sign:", c: ["se repoussent", "s'attirent", "ne font rien", "fusionnent"], ok: 0,
          sFr: ["Mêmes signes → répulsion ; signes opposés → attraction."], sEn: ["Same signs → repulsion; opposite signs → attraction."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CALORIMETRIE", "Exercice 2 – Calorimétrie (5 points)", "Exercise 2 – Calorimetry (5 marks)",
        "On chauffe 1,5 kg d'eau de 20 °C à 100 °C (c = 4 200 J/kg/°C).", "1.5 kg of water is heated from 20 °C to 100 °C (c = 4,200 J/kg/°C).", [
        essay({ d: 2, points: 5, fr: "Calcule la quantité de chaleur nécessaire, en détaillant la formule et le calcul.", en: "Calculate the heat required, detailing the formula and the calculation.",
          rubric: grid(1, 3, 1),
          sFr: ["Q = m·c·ΔT, ΔT = 80 °C.", "Q = 1,5 × 4200 × 80 = 504 000 J = 504 kJ."],
          sEn: ["Q = m·c·ΔT, ΔT = 80 °C.", "Q = 1.5 × 4200 × 80 = 504,000 J = 504 kJ."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "PHY", 13, 1, 1, "Probatoire E – Physique, sujet type n° 13", "Probatoire E – Physics, model paper 13", [
    pA(15, [
      B("PHY.ENERGIE", "Exercice 1 – Énergie électrique (15 points)", "Exercise 1 – Electrical energy (15 marks)",
        "Un atelier de menuiserie utilise une scie de 1 500 W pendant 4 h ; le kWh coûte 79 FCFA.",
        "A carpentry workshop uses a 1,500 W saw for 4 h; the kWh costs 79 FCFA.", [
        num({ d: 2, points: 5, fr: "1° Calcule l'énergie consommée en kWh.", en: "1° Calculate the energy used in kWh.", ans: 6,
          sFr: ["E = 1,5 kW × 4 h = 6 kWh."], sEn: ["E = 1.5 kW × 4 h = 6 kWh."] }),
        num({ d: 2, points: 5, fr: "2° Calcule le coût en FCFA.", en: "2° Calculate the cost in FCFA.", ans: 474,
          sFr: ["6 × 79 = 474 FCFA."], sEn: ["6 × 79 = 474 FCFA."] }),
        mcq({ d: 1, points: 5, fr: "3° La puissance électrique se calcule par :", en: "3° Electrical power is calculated by:", c: ["P = U × I", "P = U + I", "P = U/I", "P = U − I"], ok: 0,
          sFr: ["P = U × I (tension × intensité)."], sEn: ["P = U × I (voltage × current)."] }),
      ]),
    ]),
    pB(5, [
      B("FX.PHY.LENTILLES", "Exercice 2 – Lentilles (5 points)", "Exercise 2 – Lenses (5 marks)",
        "Un objet est à 20 cm d'une lentille convergente de focale 10 cm.", "An object is 20 cm from a converging lens of focal length 10 cm.", [
        essay({ d: 3, points: 5, fr: "Avec 1/OA' − 1/OA = 1/f, calcule la position de l'image et le grandissement.", en: "With 1/OA' − 1/OA = 1/f, calculate the image position and the magnification.",
          rubric: grid(1, 3, 1),
          sFr: ["OA = −20, f = 10 : 1/OA' = 1/10 + 1/(−20) = 1/20, OA' = 20 cm.", "γ = OA'/OA = 20/(−20) = −1 (image réelle, renversée, même taille)."],
          sEn: ["OA = −20, f = 10: 1/OA' = 1/10 + 1/(−20) = 1/20, OA' = 20 cm.", "γ = OA'/OA = 20/(−20) = −1 (real, inverted, same size)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "CHI", 11, 1, 1, "Probatoire E – Chimie, sujet type n° 11", "Probatoire E – Chemistry, model paper 11", [
    pA(15, [
      B("CHI.MOLE", "Exercice 1 – La mole (15 points)", "Exercise 1 – The mole (15 marks)",
        "On dispose de 88 g de dioxyde de carbone CO₂ (M = 44 g/mol).", "We have 88 g of carbon dioxide CO₂ (M = 44 g/mol).", [
        num({ d: 1, points: 5, fr: "1° Calcule la quantité de matière en mol.", en: "1° Calculate the amount in mol.", ans: 2,
          sFr: ["n = 88/44 = 2 mol."], sEn: ["n = 88/44 = 2 mol."] }),
        num({ d: 2, points: 5, fr: "2° Volume occupé par 2 mol dans les CNTP (Vm = 22,4 L/mol) ?", en: "2° Volume of 2 mol at STP (Vm = 22.4 L/mol)?", ans: 44.8,
          sFr: ["V = 2 × 22,4 = 44,8 L."], sEn: ["V = 2 × 22.4 = 44.8 L."] }),
        mcq({ d: 2, points: 5, fr: "3° La masse molaire de l'eau H₂O (H=1, O=16) est :", en: "3° The molar mass of water H₂O (H=1, O=16) is:", c: ["18 g/mol", "16 g/mol", "20 g/mol", "2 g/mol"], ok: 0,
          sFr: ["M = 2×1 + 16 = 18 g/mol."], sEn: ["M = 2×1 + 16 = 18 g/mol."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.REDOX", "Exercice 2 – Oxydoréduction (5 points)", "Exercise 2 – Redox (5 marks)",
        "Une lame de fer est plongée dans une solution de sulfate de cuivre.", "An iron strip is dipped in copper sulfate solution.", [
        essay({ d: 2, points: 5, fr: "Écris les demi-équations, l'équation bilan et identifie l'oxydant.", en: "Write the half-equations, the overall equation and identify the oxidant.",
          rubric: grid(1, 3, 1),
          sFr: ["Fe → Fe²⁺ + 2e⁻ ; Cu²⁺ + 2e⁻ → Cu.", "Bilan : Fe + Cu²⁺ → Fe²⁺ + Cu ; oxydant = Cu²⁺."],
          sEn: ["Fe → Fe²⁺ + 2e⁻; Cu²⁺ + 2e⁻ → Cu.", "Overall: Fe + Cu²⁺ → Fe²⁺ + Cu; oxidant = Cu²⁺."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "CHI", 12, 1, 1, "Probatoire E – Chimie, sujet type n° 12", "Probatoire E – Chemistry, model paper 12", [
    pA(15, [
      B("FS.CHI.DOSAGE", "Exercice 1 – Dosage (15 points)", "Exercise 1 – Titration (15 marks)",
        "On dose 10 mL d'acide chlorhydrique par de la soude à 0,2 mol/L ; équivalence à 12 mL.",
        "10 mL of hydrochloric acid is titrated with 0.2 mol/L base; equivalence at 12 mL.", [
        num({ d: 2, points: 5, fr: "1° Quantité de soude à l'équivalence en mmol ?", en: "1° Amount of base at equivalence in mmol?", ans: 2.4,
          sFr: ["n = 0,2 × 0,012 = 2,4 × 10⁻³ mol = 2,4 mmol."], sEn: ["n = 0.2 × 0.012 = 2.4 × 10⁻³ mol = 2.4 mmol."] }),
        num({ d: 2, points: 5, fr: "2° Concentration de l'acide en mol/L ?", en: "2° Acid concentration in mol/L?", ans: 0.24,
          sFr: ["C_a = 2,4 × 10⁻³ / 0,010 = 0,24 mol/L."], sEn: ["C_a = 2.4 × 10⁻³ / 0.010 = 0.24 mol/L."] }),
        tf({ d: 1, points: 5, fr: "3° À l'équivalence, acide et base ont réagi en proportions stœchiométriques.", en: "3° At equivalence, acid and base have reacted in stoichiometric proportions.", ok: true,
          sFr: ["C'est la définition de l'équivalence."], sEn: ["That is the definition of equivalence."] }),
      ]),
    ]),
    pB(5, [
      B("FS.CHI.ALCOOLS", "Exercice 2 – Les alcools (5 points)", "Exercise 2 – Alcohols (5 marks)",
        "L'éthanol C₂H₅OH, obtenu par fermentation du jus de canne, sert de combustible et d'antiseptique.", "Ethanol C₂H₅OH, obtained by fermenting cane juice, is used as a fuel and an antiseptic.", [
        essay({ d: 2, points: 5, fr: "Donne la famille et le groupe caractéristique de l'éthanol, puis écris l'équation de sa combustion complète.", en: "Give the family and functional group of ethanol, then write the equation of its complete combustion.",
          rubric: grid(1, 3, 1),
          sFr: ["Éthanol : un alcool, groupe caractéristique hydroxyle –OH porté par un atome de carbone.", "Combustion complète : C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O."],
          sEn: ["Ethanol: an alcohol, functional group hydroxyl –OH carried by a carbon atom.", "Complete combustion: C₂H₅OH + 3 O₂ → 2 CO₂ + 3 H₂O."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "CHI", 13, 1, 1, "Probatoire E – Chimie, sujet type n° 13", "Probatoire E – Chemistry, model paper 13", [
    pA(15, [
      B("FS.CHI.PILES", "Exercice 1 – Piles (15 points)", "Exercise 1 – Cells (15 marks)",
        "On considère une pile zinc-cuivre.", "Consider a zinc-copper cell.", [
        mcq({ d: 2, points: 5, fr: "1° Le pôle négatif de la pile est :", en: "1° The negative pole of the cell is:", c: ["le zinc", "le cuivre", "le pont salin", "la solution"], ok: 0,
          sFr: ["Le zinc s'oxyde (anode) : pôle négatif."], sEn: ["Zinc is oxidised (anode): negative pole."] }),
        tf({ d: 1, points: 5, fr: "2° Une pile convertit l'énergie chimique en énergie électrique.", en: "2° A cell converts chemical energy into electrical energy.", ok: true,
          sFr: ["C'est le principe de la pile."], sEn: ["That is the cell's principle."] }),
        mcq({ d: 2, points: 5, fr: "3° Le sens conventionnel du courant va :", en: "3° The conventional current flows:", c: ["du + vers le − dans le circuit extérieur", "du − vers le +", "dans les deux sens", "nul"], ok: 0,
          sFr: ["Par convention, le courant sort du pôle +."], sEn: ["By convention, current leaves the + pole."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.MOLE", "Exercice 2 – Concentration (5 points)", "Exercise 2 – Concentration (5 marks)",
        "On dissout 4 g d'hydroxyde de sodium NaOH (M = 40 g/mol) dans 250 mL d'eau.", "4 g of sodium hydroxide NaOH (M = 40 g/mol) is dissolved in 250 mL of water.", [
        essay({ d: 2, points: 5, fr: "Calcule la concentration molaire de la solution en mol/L.", en: "Calculate the molar concentration of the solution in mol/L.",
          rubric: grid(1, 3, 1),
          sFr: ["n = 4/40 = 0,1 mol.", "C = n/V = 0,1/0,25 = 0,4 mol/L."],
          sEn: ["n = 4/40 = 0.1 mol.", "C = n/V = 0.1/0.25 = 0.4 mol/L."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE TI – MATHÉMATIQUES / PHYSIQUE / INFORMATIQUE ═══════════════════════════
  mk("PROBATOIRE_TI", "MATH", 11, 1, 1, "Probatoire TI – Mathématiques, sujet type n° 11", "Probatoire TI – Mathematics, model paper 11", [
    pA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (15 points)", "Exercise 1 – Quadratics (15 marks)",
        "Soit Q(x) = x² − 7x + 10.", "Let Q(x) = x² − 7x + 10.", [
        num({ d: 2, points: 5, fr: "1° Calcule le discriminant.", en: "1° Calculate the discriminant.", ans: 9,
          sFr: ["Δ = 49 − 40 = 9."], sEn: ["Δ = 49 − 40 = 9."] }),
        num({ d: 2, points: 5, fr: "2° Donne la plus grande racine.", en: "2° Give the larger root.", ans: 5,
          sFr: ["x = (7 ± 3)/2 → 5 ou 2."], sEn: ["x = (7 ± 3)/2 → 5 or 2."] }),
        tf({ d: 1, points: 5, fr: "3° Le produit des racines vaut 10.", en: "3° The product of the roots is 10.", ok: true,
          sFr: ["Produit = c/a = 10 (= 5 × 2)."], sEn: ["Product = c/a = 10 (= 5 × 2)."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.DERIV1", "Exercice 2 – Optimisation (5 points)", "Exercise 2 – Optimisation (5 marks)",
        "Une start-up de Douala modélise son bénéfice (milliers FCFA) par B(x) = −2x² + 40x − 120, x = nombre d'applications vendues.",
        "A Douala start-up models profit (thousands FCFA) by B(x) = −2x² + 40x − 120, x = number of apps sold.", [
        essay({ d: 3, points: 5, fr: "Calcule B'(x), trouve x maximisant le bénéfice et ce bénéfice.", en: "Calculate B'(x), find x maximising profit and that profit.",
          rubric: grid(1, 3, 1),
          sFr: ["B'(x) = −4x + 40 = 0 → x = 10.", "B(10) = −200 + 400 − 120 = 80, soit 80 000 FCFA."],
          sEn: ["B'(x) = −4x + 40 = 0 → x = 10.", "B(10) = −200 + 400 − 120 = 80, i.e. 80,000 FCFA."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "MATH", 12, 1, 1, "Probatoire TI – Mathématiques, sujet type n° 12", "Probatoire TI – Mathematics, model paper 12", [
    pA(15, [
      B("MATH.SUITES1", "Exercice 1 – Suites (15 points)", "Exercise 1 – Sequences (15 marks)",
        "Une suite arithmétique a u₁ = 7 et raison r = 4.", "An arithmetic sequence has u₁ = 7 and common difference r = 4.", [
        num({ d: 2, points: 5, fr: "1° Calcule u₅.", en: "1° Calculate u₅.", ans: 23,
          sFr: ["uₙ = u₁ + (n−1)r ; u₅ = 7 + 4×4 = 23."], sEn: ["uₙ = u₁ + (n−1)r; u₅ = 7 + 4×4 = 23."] }),
        num({ d: 2, points: 5, fr: "2° Calcule la somme u₁ + … + u₅.", en: "2° Calculate the sum u₁ + … + u₅.", ans: 75,
          sFr: ["S = 5 × (u₁ + u₅)/2 = 5 × 30/2 = 75."], sEn: ["S = 5 × (u₁ + u₅)/2 = 5 × 30/2 = 75."] }),
        mcq({ d: 1, points: 5, fr: "3° Une suite arithmétique a un terme qui augmente de :", en: "3° An arithmetic sequence increases by:", c: ["une raison constante", "un facteur constant", "un carré", "rien"], ok: 0,
          sFr: ["On ajoute la raison r à chaque terme."], sEn: ["We add the common difference r to each term."] }),
      ]),
    ]),
    pB(5, [
      B("FM.GRAPHES", "Exercice 2 – Graphes (5 points)", "Exercise 2 – Graphs (5 marks)",
        "Un réseau informatique relie 4 serveurs : S1-S2, S2-S3, S3-S4, S1-S4, S1-S3.",
        "A computer network links 4 servers: S1-S2, S2-S3, S3-S4, S1-S4, S1-S3.", [
        essay({ d: 2, points: 5, fr: "Donne le nombre d'arêtes, le degré de S1, et dis si le graphe est connexe.", en: "Give the number of edges, the degree of S1, and state whether the graph is connected.",
          rubric: grid(1, 3, 1),
          sFr: ["5 arêtes ; degré de S1 = 3 (S1-S2, S1-S4, S1-S3).", "Connexe : chaque serveur est joignable (ex. S2-S1-S3-S4)."],
          sEn: ["5 edges; degree of S1 = 3 (S1-S2, S1-S4, S1-S3).", "Connected: every server is reachable (e.g. S2-S1-S3-S4)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "MATH", 13, 1, 1, "Probatoire TI – Mathématiques, sujet type n° 13", "Probatoire TI – Mathematics, model paper 13", [
    pA(15, [
      B("MATH.DENOMBR", "Exercice 1 – Dénombrement (15 points)", "Exercise 1 – Counting (15 marks)",
        "Un mot de passe est formé de 3 chiffres distincts choisis parmi 0-9.", "A password is made of 3 distinct digits chosen from 0-9.", [
        num({ d: 2, points: 5, fr: "1° Combien de mots de passe (l'ordre compte) ?", en: "1° How many passwords (order matters)?", ans: 720,
          sFr: ["A(10,3) = 10 × 9 × 8 = 720."], sEn: ["A(10,3) = 10 × 9 × 8 = 720."] }),
        num({ d: 2, points: 5, fr: "2° Combien de choix de 3 chiffres distincts si l'ordre ne compte pas ?", en: "2° How many choices of 3 distinct digits if order does not matter?", ans: 120,
          sFr: ["C(10,3) = 720/6 = 120."], sEn: ["C(10,3) = 720/6 = 120."] }),
        mcq({ d: 2, points: 5, fr: "3° Si les chiffres peuvent se répéter, le nombre de codes de 3 chiffres est :", en: "3° If digits may repeat, the number of 3-digit codes is:", c: ["1000", "720", "120", "30"], ok: 0,
          sFr: ["10 × 10 × 10 = 1000."], sEn: ["10 × 10 × 10 = 1000."] }),
      ]),
    ]),
    pB(5, [
      B("FM.SYSTEMES_PL", "Exercice 2 – Système (5 points)", "Exercise 2 – System (5 marks)",
        "Un cybercafé facture 2 heures de connexion et 1 impression pour 700 FCFA, et 1 heure et 3 impressions pour 650 FCFA.",
        "A cybercafé charges 2 hours of connection and 1 printout for 700 FCFA, and 1 hour and 3 printouts for 650 FCFA.", [
        essay({ d: 2, points: 5, fr: "Pose le système (h = prix de l'heure, p = prix d'une impression), résous-le et donne h et p.", en: "Set up the system (h = hourly price, p = price of one printout), solve it and give h and p.",
          rubric: grid(1, 3, 1),
          sFr: ["2h + p = 700 ; h + 3p = 650. De la 1re : p = 700 − 2h.", "h + 3(700 − 2h) = 650 → 2100 − 5h = 650 → h = 290, p = 120."],
          sEn: ["2h + p = 700; h + 3p = 650. From 1st: p = 700 − 2h.", "h + 3(700 − 2h) = 650 → 2100 − 5h = 650 → h = 290, p = 120."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "PHY", 11, 1, 1, "Probatoire TI – Physique, sujet type n° 11", "Probatoire TI – Physics, model paper 11", [
    pA(15, [
      B("PHY.ENERGIE", "Exercice 1 – Énergie électrique (15 points)", "Exercise 1 – Electrical energy (15 marks)",
        "Un ordinateur de bureau consomme 250 W et fonctionne 6 h par jour.", "A desktop computer uses 250 W and runs 6 h a day.", [
        num({ d: 2, points: 5, fr: "1° Énergie consommée par jour en Wh ?", en: "1° Energy used per day in Wh?", ans: 1500,
          sFr: ["E = 250 × 6 = 1500 Wh."], sEn: ["E = 250 × 6 = 1500 Wh."] }),
        num({ d: 2, points: 5, fr: "2° En kWh par jour ?", en: "2° In kWh per day?", ans: 1.5,
          sFr: ["1500 Wh = 1,5 kWh."], sEn: ["1500 Wh = 1.5 kWh."] }),
        mcq({ d: 1, points: 5, fr: "3° Un onduleur (UPS) sert à :", en: "3° A UPS is used to:", c: ["fournir du courant lors d'une coupure", "augmenter la vitesse du CPU", "imprimer", "refroidir la pièce"], ok: 0,
          sFr: ["L'onduleur alimente l'appareil pendant une coupure et protège les données."], sEn: ["A UPS powers the device during an outage and protects data."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CHAMP_MAG", "Exercice 2 – Champ magnétique (5 points)", "Exercise 2 – Magnetic field (5 marks)",
        "Un conducteur de 0,5 m parcouru par 2 A est dans un champ de 0,4 T perpendiculaire.", "A 0.5 m conductor carrying 2 A is in a perpendicular 0.4 T field.", [
        essay({ d: 2, points: 5, fr: "Calcule la force de Laplace (F = B·I·L) et nomme un appareil utilisant cet effet.", en: "Calculate the Laplace force (F = B·I·L) and name a device using this effect.",
          rubric: grid(1, 3, 1),
          sFr: ["F = 0,4 × 2 × 0,5 = 0,4 N.", "Le moteur électrique utilise la force de Laplace."],
          sEn: ["F = 0.4 × 2 × 0.5 = 0.4 N.", "The electric motor uses the Laplace force."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "PHY", 12, 1, 1, "Probatoire TI – Physique, sujet type n° 12", "Probatoire TI – Physics, model paper 12", [
    pA(15, [
      B("FS.PHY.CHAMP_ELEC", "Exercice 1 – Électricité (15 points)", "Exercise 1 – Electricity (15 marks)",
        "Un circuit comporte un résistor de 100 Ω sous une tension de 20 V.", "A circuit has a 100 Ω resistor under a voltage of 20 V.", [
        num({ d: 1, points: 5, fr: "1° Calcule l'intensité en ampères (loi d'Ohm).", en: "1° Calculate the current in amperes (Ohm's law).", ans: 0.2,
          sFr: ["I = U/R = 20/100 = 0,2 A."], sEn: ["I = U/R = 20/100 = 0.2 A."] }),
        num({ d: 2, points: 5, fr: "2° Calcule la puissance dissipée en watts.", en: "2° Calculate the power dissipated in watts.", ans: 4,
          sFr: ["P = U × I = 20 × 0,2 = 4 W."], sEn: ["P = U × I = 20 × 0.2 = 4 W."] }),
        mcq({ d: 1, points: 5, fr: "3° La loi d'Ohm s'écrit :", en: "3° Ohm's law is written:", c: ["U = R × I", "U = R + I", "U = R/I", "U = I/R"], ok: 0,
          sFr: ["U = R × I."], sEn: ["U = R × I."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.INDUCTION", "Exercice 2 – Induction (5 points)", "Exercise 2 – Induction (5 marks)",
        "On déplace un aimant près d'une bobine reliée à un voltmètre.", "A magnet is moved near a coil linked to a voltmeter.", [
        essay({ d: 2, points: 5, fr: "Nomme le phénomène, explique quand une tension apparaît et cite une application en informatique/électronique.", en: "Name the phenomenon, explain when a voltage appears and cite an application in computing/electronics.",
          rubric: grid(2, 2, 1),
          sFr: ["Induction électromagnétique : une tension apparaît quand le flux magnétique varie (aimant en mouvement).", "Application : alimentations (transformateurs), disques durs, chargeurs par induction."],
          sEn: ["Electromagnetic induction: a voltage appears when the magnetic flux varies (moving magnet).", "Application: power supplies (transformers), hard disks, induction chargers."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "PHY", 13, 1, 1, "Probatoire TI – Physique, sujet type n° 13", "Probatoire TI – Physics, model paper 13", [
    pA(15, [
      B("PHY.CINEMATIQUE", "Exercice 1 – Cinématique (15 points)", "Exercise 1 – Kinematics (15 marks)",
        "Un robot se déplace en ligne droite à vitesse constante de 0,5 m/s.", "A robot moves in a straight line at a constant speed of 0.5 m/s.", [
        num({ d: 1, points: 5, fr: "1° Distance parcourue en 2 minutes, en mètres ?", en: "1° Distance covered in 2 minutes, in metres?", ans: 60,
          sFr: ["d = v × t = 0,5 × 120 = 60 m."], sEn: ["d = v × t = 0.5 × 120 = 60 m."] }),
        num({ d: 2, points: 5, fr: "2° Temps pour parcourir 15 m, en secondes ?", en: "2° Time to cover 15 m, in seconds?", ans: 30,
          sFr: ["t = d/v = 15/0,5 = 30 s."], sEn: ["t = d/v = 15/0.5 = 30 s."] }),
        mcq({ d: 1, points: 5, fr: "3° À vitesse constante, la distance est :", en: "3° At constant speed, distance is:", c: ["proportionnelle au temps", "constante", "nulle", "décroissante"], ok: 0,
          sFr: ["d = v·t : proportionnelle au temps."], sEn: ["d = v·t: proportional to time."] }),
      ]),
    ]),
    pB(5, [
      B("PHY.ENERGIE", "Exercice 2 – Puissance et rendement (5 points)", "Exercise 2 – Power and efficiency (5 marks)",
        "Un chargeur reçoit 100 W et fournit 85 W à la batterie.", "A charger receives 100 W and delivers 85 W to the battery.", [
        essay({ d: 2, points: 5, fr: "Calcule le rendement en pourcentage et la puissance perdue, puis explique où va l'énergie perdue.", en: "Calculate the efficiency in percent and the power lost, then explain where the lost energy goes.",
          rubric: grid(1, 3, 1),
          sFr: ["η = 85/100 = 85 % ; perte = 100 − 85 = 15 W.", "L'énergie perdue est dissipée sous forme de chaleur."],
          sEn: ["η = 85/100 = 85%; loss = 100 − 85 = 15 W.", "The lost energy is dissipated as heat."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "INFO", 11, 1, 1, "Probatoire TI – Informatique, sujet type n° 11", "Probatoire TI – Computer science, model paper 11", [
    pA(15, [
      B("FS.INFO.PROG", "Exercice 1 – Algorithmique (15 points)", "Exercise 1 – Algorithmics (15 marks)",
        "On considère : s ← 0 ; Pour i de 1 à 4 Faire s ← s + i × i FinPour.", "Consider: s ← 0; For i from 1 to 4 Do s ← s + i × i EndFor.", [
        num({ d: 2, points: 5, fr: "1° Valeur finale de s ?", en: "1° Final value of s?", ans: 30,
          sFr: ["s = 1 + 4 + 9 + 16 = 30."], sEn: ["s = 1 + 4 + 9 + 16 = 30."] }),
        mcq({ d: 2, points: 5, fr: "2° Une boucle « Tant que » s'arrête quand :", en: "2° A While loop stops when:", c: ["la condition devient fausse", "la condition devient vraie", "jamais", "après un tour"], ok: 0,
          sFr: ["La boucle « Tant que » continue tant que la condition est vraie."], sEn: ["A While loop continues while the condition is true."] }),
        mcq({ d: 1, points: 5, fr: "3° Une variable sert à :", en: "3° A variable is used to:", c: ["stocker une valeur", "éteindre l'ordinateur", "imprimer", "nettoyer l'écran"], ok: 0,
          sFr: ["Une variable mémorise une valeur en mémoire."], sEn: ["A variable stores a value in memory."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Programmation (5 points)", "Exercise 2 – Programming (5 marks)",
        "On veut calculer la factorielle d'un entier n (n! = 1 × 2 × … × n).", "We want to compute the factorial of an integer n (n! = 1 × 2 × … × n).", [
        essay({ d: 3, points: 5, fr: "Écris en pseudo-code un algorithme lisant n et affichant n!.", en: "Write in pseudocode an algorithm reading n and printing n!.",
          rubric: grid(1, 3, 1),
          sFr: ["Lire n ; f ← 1 ; Pour i de 1 à n : f ← f × i FinPour.", "Écrire(f). (0! = 1 si n = 0.)"],
          sEn: ["Read n; f ← 1; For i from 1 to n: f ← f × i EndFor.", "Print(f). (0! = 1 if n = 0.)"] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "INFO", 12, 1, 1, "Probatoire TI – Informatique, sujet type n° 12", "Probatoire TI – Computer science, model paper 12", [
    pA(15, [
      B("FS.INFO.BDD", "Exercice 1 – Bases de données (15 points)", "Exercise 1 – Databases (15 marks)",
        "Une boutique gère ses produits avec la table Produit(ref, designation, prix, stock).",
        "A shop manages its products with the table Product(ref, name, price, stock).", [
        mcq({ d: 2, points: 5, fr: "1° La clé primaire de la table Produit est :", en: "1° The primary key of the Product table is:", c: ["ref", "designation", "prix", "stock"], ok: 0,
          sFr: ["La référence identifie chaque produit de façon unique."], sEn: ["The ref uniquely identifies each product."] }),
        mcq({ d: 2, points: 5, fr: "2° Pour afficher tous les produits en rupture (stock = 0), on utilise en SQL :", en: "2° To show all out-of-stock products (stock = 0), SQL uses:", c: ["SELECT ... WHERE stock = 0", "DELETE ...", "CREATE TABLE ...", "PRINT ..."], ok: 0,
          sFr: ["SELECT avec une clause WHERE filtre les lignes."], sEn: ["SELECT with a WHERE clause filters rows."] }),
        tf({ d: 1, points: 5, fr: "3° Une base de données relationnelle organise les données en tables.", en: "3° A relational database organises data in tables.", ok: true,
          sFr: ["Les données sont rangées en tables (lignes/colonnes)."], sEn: ["Data is organised in tables (rows/columns)."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CITOYEN", "Exercice 2 – Protection des données (5 points)", "Exercise 2 – Data protection (5 marks)",
        "Une boutique en ligne camerounaise collecte les noms et numéros de ses clients.", "A Cameroonian online shop collects its customers' names and numbers.", [
        essay({ d: 2, points: 5, fr: "Explique pourquoi protéger les données personnelles des clients et cite deux mesures de sécurité.", en: "Explain why to protect customers' personal data and cite two security measures.",
          rubric: grid(2, 2, 1),
          sFr: ["Les données personnelles doivent rester confidentielles (vie privée, risque de fraude).", "Mesures : mots de passe/chiffrement, accès limité, sauvegardes, ne pas revendre les données."],
          sEn: ["Personal data must stay confidential (privacy, fraud risk).", "Measures: passwords/encryption, limited access, backups, no reselling of data."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "INFO", 13, 1, 1, "Probatoire TI – Informatique, sujet type n° 13", "Probatoire TI – Computer science, model paper 13", [
    pA(15, [
      B("FS.INFO.CODAGE", "Exercice 1 – Numération (15 points)", "Exercise 1 – Numbering (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Convertis le binaire 11001 en décimal.", en: "1° Convert binary 11001 to decimal.", ans: 25,
          sFr: ["11001₂ = 16 + 8 + 1 = 25."], sEn: ["11001₂ = 16 + 8 + 1 = 25."] }),
        num({ d: 2, points: 5, fr: "2° Convertis 20 (décimal) en binaire ; lis le résultat comme un nombre décimal.", en: "2° Convert 20 (decimal) to binary; read the result as a decimal number.", ans: 10100,
          sFr: ["20 = 16 + 4 = 10100₂."], sEn: ["20 = 16 + 4 = 10100₂."] }),
        mcq({ d: 2, points: 5, fr: "3° En hexadécimal, le nombre décimal 15 s'écrit :", en: "3° In hexadecimal, the decimal number 15 is written:", c: ["F", "10", "15", "E"], ok: 0,
          sFr: ["En base 16, 15 = F."], sEn: ["In base 16, 15 = F."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.ARCHI", "Exercice 2 – Réseaux (5 points)", "Exercise 2 – Networks (5 marks)",
        "Un lycée veut relier 20 ordinateurs pour partager internet et une imprimante.", "A school wants to link 20 computers to share internet and a printer.", [
        essay({ d: 2, points: 5, fr: "Nomme le type de réseau adapté (échelle d'un bâtiment) et cite deux avantages de la mise en réseau.", en: "Name the suitable network type (building scale) and cite two advantages of networking.",
          rubric: grid(2, 2, 1),
          sFr: ["Un réseau local (LAN) convient à l'échelle d'un bâtiment.", "Avantages : partage de ressources (imprimante, fichiers, internet), communication rapide, économies."],
          sEn: ["A local area network (LAN) suits a building scale.", "Advantages: resource sharing (printer, files, internet), fast communication, cost savings."] }),
      ]),
    ]),
  ]),
];
