// Sujets type examen (kind PAPER), campagne « multitude d'épreuves » : compléments scientifiques du Probatoire
// E, TI et D. Contenus 100 % originaux, bilingues (fr+en), contexte camerounais ; jamais de vrais sujets d'annales.
// Ids en -21/-22/-23 pour ne pas entrer en collision avec les sujets existants (-1, -11/-12/-13).
// Éligibilité vérifiée : chaque code `topic` appartient à une notion dont examCodes contient réellement l'examen visé
// (sinon maîtrise orpheline). Couple PROBATOIRE_E/SVT sauté : aucune notion SVT au programme de la série E.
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

export const PAPERS_SCI_COMPLEMENTS: PaperSeed[] = [
  // ═══════════════════════════ PROBATOIRE E – MATHÉMATIQUES ═══════════════════════════
  mk("PROBATOIRE_E", "MATH", 21, 1, 1, "Probatoire E – Mathématiques, sujet type n° 21", "Probatoire E – Mathematics, model paper 21", [
    pA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (15 points)", "Exercise 1 – Quadratics (15 marks)", "Justifie chaque réponse.", "Justify every answer.", [
        num({ d: 2, points: 5, fr: "1° On donne x² − 7x + 12 = 0. Donne la plus grande racine.", en: "1° Given x² − 7x + 12 = 0, give the larger root.", ans: 4,
          sFr: ["Δ = 49 − 48 = 1.", "x = (7 ± 1)/2 → 4 et 3 ; la plus grande est 4."], sEn: ["Δ = 49 − 48 = 1.", "x = (7 ± 1)/2 → 4 and 3; larger is 4."] }),
        num({ d: 2, points: 5, fr: "2° Pour x² − 7x + 12, donne la somme des racines.", en: "2° For x² − 7x + 12, give the sum of the roots.", ans: 7,
          sFr: ["Somme = −b/a = 7."], sEn: ["Sum = −b/a = 7."] }),
        mcq({ d: 2, points: 5, fr: "3° Le discriminant de 2x² + 3x + 5 vaut :", en: "3° The discriminant of 2x² + 3x + 5 is:", c: ["−31", "31", "49", "9"], ok: 0,
          sFr: ["Δ = 9 − 40 = −31 : pas de racine réelle."], sEn: ["Δ = 9 − 40 = −31: no real root."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.DERIV1", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Une coopérative de Dschang vend x sacs de pommes de terre ; son bénéfice est B(x) = −x² + 60x − 500 (en milliers de FCFA).",
        "A cooperative in Dschang sells x bags of potatoes; its profit is B(x) = −x² + 60x − 500 (in thousands of FCFA).", [
        essay({ d: 2, points: 5, fr: "Détermine, par la dérivée, le nombre de sacs qui maximise le bénéfice et la valeur de ce bénéfice.", en: "Using the derivative, find the number of bags that maximises profit and the value of that profit.",
          rubric: grid(2, 2, 1),
          sFr: ["B'(x) = −2x + 60 = 0 → x = 30 sacs.", "B(30) = −900 + 1800 − 500 = 400 (soit 400 000 FCFA)."],
          sEn: ["B'(x) = −2x + 60 = 0 → x = 30 bags.", "B(30) = −900 + 1800 − 500 = 400 (i.e. 400,000 FCFA)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "MATH", 22, 1, 1, "Probatoire E – Mathématiques, sujet type n° 22", "Probatoire E – Mathematics, model paper 22", [
    pA(15, [
      B("FM.POLYNOMES", "Exercice 1 – Polynômes (15 points)", "Exercise 1 – Polynomials (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° P(x) = x³ − 2x² − 5x + 6. Vérifie que 1 est racine : donne P(1).", en: "1° P(x) = x³ − 2x² − 5x + 6. Check x = 1 is a root: give P(1).", ans: 0,
          sFr: ["1 − 2 − 5 + 6 = 0."], sEn: ["1 − 2 − 5 + 6 = 0."] }),
        num({ d: 3, points: 5, fr: "2° P se factorise (x − 1)(x² + ax − 6). Donne a.", en: "2° P factorises as (x − 1)(x² + ax − 6). Give a.", ans: -1,
          sFr: ["Terme en x² : a − 1 = −2 → a = −1."], sEn: ["x² coefficient: a − 1 = −2 → a = −1."] }),
        mcq({ d: 2, points: 5, fr: "3° Les racines de x² − x − 6 sont :", en: "3° The roots of x² − x − 6 are:", c: ["3 et −2", "−3 et 2", "6 et −1", "2 et 3"], ok: 0,
          sFr: ["Δ = 1 + 24 = 25 ; x = (1 ± 5)/2 → 3 et −2."], sEn: ["Δ = 1 + 24 = 25; x = (1 ± 5)/2 → 3 and −2."] }),
      ]),
    ]),
    pB(5, [
      B("FM.SYSTEMES_PL", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Au marché de Mokolo, 2 régimes de banane et 3 ananas coûtent 4 600 FCFA ; 1 régime et 2 ananas coûtent 2 400 FCFA.",
        "At Mokolo market, 2 bunches of banana and 3 pineapples cost 4,600 FCFA; 1 bunch and 2 pineapples cost 2,400 FCFA.", [
        essay({ d: 2, points: 5, fr: "Pose le système et détermine le prix d'un régime et celui d'un ananas.", en: "Set up the system and find the price of one bunch and one pineapple.",
          rubric: grid(2, 2, 1),
          sFr: ["2b + 3a = 4600 ; b + 2a = 2400 → b = 2400 − 2a.", "2(2400 − 2a) + 3a = 4600 → 4800 − a = 4600 → a = 200, b = 2000."],
          sEn: ["2b + 3a = 4600; b + 2a = 2400 → b = 2400 − 2a.", "2(2400 − 2a) + 3a = 4600 → 4800 − a = 4600 → a = 200, b = 2000."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "MATH", 23, 1, 1, "Probatoire E – Mathématiques, sujet type n° 23", "Probatoire E – Mathematics, model paper 23", [
    pA(15, [
      B("MATH.TRIGO", "Exercice 1 – Trigonométrie (15 points)", "Exercise 1 – Trigonometry (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° cos(60°) vaut :", en: "1° cos(60°) equals:", c: ["1/2", "√3/2", "√2/2", "1"], ok: 0,
          sFr: ["cos 60° = 1/2."], sEn: ["cos 60° = 1/2."] }),
        num({ d: 2, points: 5, fr: "2° Dans un triangle rectangle, un angle a pour sinus 0,6 et l'hypoténuse mesure 10 cm. Donne le côté opposé (cm).", en: "2° In a right triangle, an angle has sine 0.6 and the hypotenuse is 10 cm. Give the opposite side (cm).", ans: 6,
          sFr: ["opposé = sin × hypoténuse = 0,6 × 10 = 6 cm."], sEn: ["opposite = sin × hyp = 0.6 × 10 = 6 cm."] }),
        tf({ d: 2, points: 5, fr: "3° Pour tout x, cos²x + sin²x = 1.", en: "3° For any x, cos²x + sin²x = 1.", ok: true,
          sFr: ["Identité fondamentale."], sEn: ["Fundamental identity."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.PROD_SCAL", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Dans un repère orthonormé, un drone de surveillance part de A(1 ; 2) vers B(5 ; 5) puis vers C(2 ; 6).",
        "In an orthonormal frame, a survey drone goes from A(1, 2) to B(5, 5) then to C(2, 6).", [
        essay({ d: 2, points: 5, fr: "Calcule le produit scalaire AB·AC et déduis si l'angle en A est aigu, droit ou obtus.", en: "Compute the dot product AB·AC and state whether angle A is acute, right or obtuse.",
          rubric: grid(2, 2, 1),
          sFr: ["AB(4 ; 3), AC(1 ; 4).", "AB·AC = 4 + 12 = 16 > 0 → angle aigu."],
          sEn: ["AB(4, 3), AC(1, 4).", "AB·AC = 4 + 12 = 16 > 0 → acute angle."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE E – PHYSIQUE ═══════════════════════════
  mk("PROBATOIRE_E", "PHY", 21, 1, 1, "Probatoire E – Physique, sujet type n° 21", "Probatoire E – Physics, model paper 21", [
    pA(15, [
      B("PHY.CINEMATIQUE", "Exercice 1 – Cinématique (15 points)", "Exercise 1 – Kinematics (15 marks)", "g = 10 m/s².", "g = 10 m/s².", [
        num({ d: 2, points: 5, fr: "1° Une moto à Garoua passe de 0 à 20 m/s en 5 s. Donne l'accélération (m/s²).", en: "1° A motorbike in Garoua goes from 0 to 20 m/s in 5 s. Give the acceleration (m/s²).", ans: 4,
          sFr: ["a = Δv/Δt = 20/5 = 4 m/s²."], sEn: ["a = Δv/Δt = 20/5 = 4 m/s²."] }),
        num({ d: 2, points: 5, fr: "2° Un objet tombe sans vitesse initiale pendant 2 s. Donne la distance parcourue (m).", en: "2° An object falls from rest for 2 s. Give the distance (m).", ans: 20,
          sFr: ["d = ½gt² = ½ × 10 × 4 = 20 m."], sEn: ["d = ½gt² = ½ × 10 × 4 = 20 m."] }),
        mcq({ d: 1, points: 5, fr: "3° Un mouvement rectiligne uniforme a une accélération :", en: "3° Uniform rectilinear motion has an acceleration that is:", c: ["nulle", "constante non nulle", "croissante", "négative"], ok: 0,
          sFr: ["Vitesse constante → a = 0."], sEn: ["Constant speed → a = 0."] }),
      ]),
    ]),
    pB(5, [
      B("PHY.ENERGIE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un sac de ciment de 50 kg est hissé à 6 m de haut sur un chantier à Douala (g = 10 m/s²).",
        "A 50 kg cement bag is hoisted 6 m up on a building site in Douala (g = 10 m/s²).", [
        essay({ d: 2, points: 5, fr: "Calcule l'énergie potentielle gagnée, puis le travail minimal de la force de levage.", en: "Compute the potential energy gained, then the minimum work of the lifting force.",
          rubric: grid(2, 2, 1),
          sFr: ["Ep = mgh = 50 × 10 × 6 = 3000 J.", "Travail minimal = 3000 J (= ΔEp)."],
          sEn: ["Ep = mgh = 50 × 10 × 6 = 3000 J.", "Minimum work = 3000 J (= ΔEp)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "PHY", 22, 1, 1, "Probatoire E – Physique, sujet type n° 22", "Probatoire E – Physics, model paper 22", [
    pA(15, [
      B("FS.PHY.CHAMP_ELEC", "Exercice 1 – Champ électrique (15 points)", "Exercise 1 – Electric field (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Une charge subit une force de 6 N dans un champ de 2000 V/m. Donne la charge (en mC).", en: "1° A charge feels a 6 N force in a 2000 V/m field. Give the charge (in mC).", ans: 3,
          sFr: ["q = F/E = 6/2000 = 3×10⁻³ C = 3 mC."], sEn: ["q = F/E = 6/2000 = 3×10⁻³ C = 3 mC."] }),
        num({ d: 2, points: 5, fr: "2° Deux plaques distantes de 0,02 m sous 100 V. Donne le champ (V/m).", en: "2° Two plates 0.02 m apart under 100 V. Give the field (V/m).", ans: 5000,
          sFr: ["E = U/d = 100/0,02 = 5000 V/m."], sEn: ["E = U/d = 100/0.02 = 5000 V/m."] }),
        tf({ d: 1, points: 5, fr: "3° Les lignes de champ électrique vont du − vers le +.", en: "3° Electric field lines go from − to +.", ok: false,
          sFr: ["Elles vont du + vers le −."], sEn: ["They go from + to −."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CHAMP_MAG", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un fil rectiligne de 0,5 m, parcouru par 4 A, est placé perpendiculairement à un champ magnétique de 0,2 T dans un atelier de Limbe.",
        "A 0.5 m straight wire carrying 4 A is placed perpendicular to a 0.2 T magnetic field in a Limbe workshop.", [
        essay({ d: 2, points: 5, fr: "Calcule la force de Laplace sur le fil et indique comment déterminer son sens.", en: "Compute the Laplace force on the wire and say how to find its direction.",
          rubric: grid(2, 2, 1),
          sFr: ["F = BIL = 0,2 × 4 × 0,5 = 0,4 N.", "Sens : règle de la main droite (ou des trois doigts)."],
          sEn: ["F = BIL = 0.2 × 4 × 0.5 = 0.4 N.", "Direction: right-hand (three-finger) rule."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "PHY", 23, 1, 1, "Probatoire E – Physique, sujet type n° 23", "Probatoire E – Physics, model paper 23", [
    pA(15, [
      B("FS.PHY.INDUCTION", "Exercice 1 – Induction (15 points)", "Exercise 1 – Induction (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Un flux varie de 0,8 Wb en 0,4 s dans une spire. Donne la f.é.m. induite (V).", en: "1° A flux changes by 0.8 Wb in 0.4 s in one turn. Give the induced e.m.f. (V).", ans: 2,
          sFr: ["e = ΔΦ/Δt = 0,8/0,4 = 2 V."], sEn: ["e = ΔΦ/Δt = 0.8/0.4 = 2 V."] }),
        mcq({ d: 2, points: 5, fr: "2° La loi de Lenz indique que le courant induit s'oppose :", en: "2° Lenz's law states the induced current opposes:", c: ["à la variation du flux", "à la résistance", "à la tension", "au champ terrestre"], ok: 0,
          sFr: ["Il s'oppose à la cause qui lui donne naissance : la variation de flux."], sEn: ["It opposes its cause: the flux change."] }),
        num({ d: 2, points: 5, fr: "3° Une bobine de 50 spires, chaque f.é.m. 2 V. Donne la f.é.m. totale (V).", en: "3° A 50-turn coil, 2 V per turn. Give the total e.m.f. (V).", ans: 100,
          sFr: ["e = N × e₁ = 50 × 2 = 100 V."], sEn: ["e = N × e₁ = 50 × 2 = 100 V."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CALORIMETRIE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Pour préparer du thé, on chauffe 0,5 kg d'eau de 25 °C à 75 °C (c = 4200 J/kg·°C).",
        "To make tea, 0.5 kg of water is heated from 25 °C to 75 °C (c = 4200 J/kg·°C).", [
        essay({ d: 2, points: 5, fr: "Calcule la quantité de chaleur nécessaire et explique ce qu'on néglige dans ce calcul.", en: "Compute the heat required and state what the calculation neglects.",
          rubric: grid(2, 2, 1),
          sFr: ["Q = mcΔθ = 0,5 × 4200 × 50 = 105 000 J.", "On néglige les pertes vers l'air et le récipient."],
          sEn: ["Q = mcΔθ = 0.5 × 4200 × 50 = 105,000 J.", "Losses to air and the container are neglected."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE E – CHIMIE ═══════════════════════════
  mk("PROBATOIRE_E", "CHI", 21, 1, 1, "Probatoire E – Chimie, sujet type n° 21", "Probatoire E – Chemistry, model paper 21", [
    pA(15, [
      B("CHI.MOLE", "Exercice 1 – La mole (15 points)", "Exercise 1 – The mole (15 marks)", "Masses molaires : H = 1, O = 16, C = 12, Na = 23, Cl = 35,5 g/mol.", "Molar masses: H = 1, O = 16, C = 12, Na = 23, Cl = 35.5 g/mol.", [
        num({ d: 2, points: 5, fr: "1° Donne la masse molaire de l'eau H₂O (g/mol).", en: "1° Give the molar mass of water H₂O (g/mol).", ans: 18,
          sFr: ["2×1 + 16 = 18 g/mol."], sEn: ["2×1 + 16 = 18 g/mol."] }),
        num({ d: 2, points: 5, fr: "2° Combien de moles dans 117 g de NaCl ?", en: "2° How many moles in 117 g of NaCl?", ans: 2,
          sFr: ["M(NaCl) = 58,5 ; n = 117/58,5 = 2 mol."], sEn: ["M(NaCl) = 58.5; n = 117/58.5 = 2 mol."] }),
        num({ d: 2, points: 5, fr: "3° Donne le nombre de molécules dans 0,5 mol (×10²³, Na = 6×10²³).", en: "3° Give the number of molecules in 0.5 mol (×10²³, Na = 6×10²³).", ans: 3,
          sFr: ["N = 0,5 × 6×10²³ = 3×10²³."], sEn: ["N = 0.5 × 6×10²³ = 3×10²³."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.REDOX", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "On plonge une lame de fer dans une solution de sulfate de cuivre ; un dépôt rouge se forme et la lame rouille moins.",
        "An iron blade is dipped in copper sulfate solution; a red deposit forms and the blade rusts less.", [
        essay({ d: 2, points: 5, fr: "Identifie l'oxydant et le réducteur, puis écris la demi-équation de réduction du cuivre.", en: "Identify the oxidant and reductant, then write the reduction half-equation for copper.",
          rubric: grid(2, 2, 1),
          sFr: ["Fe est le réducteur (s'oxyde), Cu²⁺ l'oxydant.", "Cu²⁺ + 2e⁻ → Cu."],
          sEn: ["Fe is the reductant (oxidised), Cu²⁺ the oxidant.", "Cu²⁺ + 2e⁻ → Cu."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "CHI", 22, 1, 1, "Probatoire E – Chimie, sujet type n° 22", "Probatoire E – Chemistry, model paper 22", [
    pA(15, [
      B("FS.CHI.DOSAGE", "Exercice 1 – Dosage acide-base (15 points)", "Exercise 1 – Acid-base titration (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° On dose 20 mL d'acide par NaOH 0,1 mol/L ; équivalence à 15 mL. Donne n(NaOH) versé (mmol).", en: "1° 20 mL of acid is titrated with 0.1 mol/L NaOH; equivalence at 15 mL. Give n(NaOH) added (mmol).", ans: 1.5,
          sFr: ["n = C×V = 0,1 × 0,015 = 1,5×10⁻³ mol = 1,5 mmol."], sEn: ["n = C×V = 0.1 × 0.015 = 1.5×10⁻³ mol = 1.5 mmol."] }),
        num({ d: 2, points: 5, fr: "2° Pour un acide fort, donne sa concentration (mol/L).", en: "2° For a strong monoacid, give its concentration (mol/L).", ans: 0.075,
          sFr: ["À l'équivalence n(acide) = n(base) = 1,5 mmol ; C = 1,5×10⁻³/0,02 = 0,075 mol/L."], sEn: ["At equivalence n(acid) = n(base) = 1.5 mmol; C = 1.5×10⁻³/0.02 = 0.075 mol/L."] }),
        mcq({ d: 1, points: 5, fr: "3° À l'équivalence d'un acide fort / base forte, le pH vaut environ :", en: "3° At the equivalence of a strong acid / strong base, the pH is about:", c: ["7", "2", "12", "4"], ok: 0,
          sFr: ["pH ≈ 7."], sEn: ["pH ≈ 7."] }),
      ]),
    ]),
    pB(5, [
      B("FS.CHI.PILES", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Une pile Daniell est montée avec les couples Zn²⁺/Zn et Cu²⁺/Cu dans un lycée de Bamenda.",
        "A Daniell cell is built with the Zn²⁺/Zn and Cu²⁺/Cu couples in a Bamenda school.", [
        essay({ d: 2, points: 5, fr: "Indique quelle électrode est la borne négative et écris l'équation à cette électrode.", en: "State which electrode is the negative terminal and write the equation there.",
          rubric: grid(2, 2, 1),
          sFr: ["Le zinc (plus réducteur) est l'anode = borne −.", "Zn → Zn²⁺ + 2e⁻."],
          sEn: ["Zinc (more reducing) is the anode = negative terminal.", "Zn → Zn²⁺ + 2e⁻."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "CHI", 23, 1, 1, "Probatoire E – Chimie, sujet type n° 23", "Probatoire E – Chemistry, model paper 23", [
    pA(15, [
      B("FS.CHI.ALCOOLS", "Exercice 1 – Alcools (15 points)", "Exercise 1 – Alcohols (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° La formule de l'éthanol est :", en: "1° The formula of ethanol is:", c: ["C₂H₅OH", "CH₃OH", "C₂H₆", "CH₃COOH"], ok: 0,
          sFr: ["Éthanol : C₂H₅OH."], sEn: ["Ethanol: C₂H₅OH."] }),
        mcq({ d: 2, points: 5, fr: "2° L'oxydation ménagée d'un alcool primaire donne d'abord :", en: "2° Mild oxidation of a primary alcohol first gives:", c: ["un aldéhyde", "une cétone", "un ester", "un alcane"], ok: 0,
          sFr: ["Primaire → aldéhyde puis acide carboxylique."], sEn: ["Primary → aldehyde then carboxylic acid."] }),
        tf({ d: 1, points: 5, fr: "3° La fermentation du jus de canne peut produire de l'éthanol.", en: "3° Fermentation of cane juice can produce ethanol.", ok: true,
          sFr: ["Les sucres fermentent en éthanol et CO₂."], sEn: ["Sugars ferment into ethanol and CO₂."] }),
      ]),
    ]),
    pB(5, [
      B("PF.CHI.AROMATIQUES", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Le benzène (C₆H₆) est un composé aromatique de base de l'industrie chimique.",
        "Benzene (C₆H₆) is a basic aromatic compound in the chemical industry.", [
        essay({ d: 2, points: 5, fr: "Décris la structure du cycle benzénique et explique pourquoi il privilégie la substitution plutôt que l'addition.", en: "Describe the benzene ring structure and explain why it favours substitution over addition.",
          rubric: grid(2, 2, 1),
          sFr: ["Cycle plan à 6 carbones, électrons délocalisés (aromaticité).", "La stabilité du cycle est conservée par substitution, pas par addition."],
          sEn: ["Planar 6-carbon ring, delocalised electrons (aromaticity).", "Substitution preserves ring stability; addition would break it."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE E – INFORMATIQUE ═══════════════════════════
  mk("PROBATOIRE_E", "INFO", 21, 1, 1, "Probatoire E – Informatique, sujet type n° 21", "Probatoire E – Computer science, model paper 21", [
    pA(15, [
      B("FS.INFO.ARCHI", "Exercice 1 – Architecture (15 points)", "Exercise 1 – Architecture (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° Le composant qui exécute les instructions est :", en: "1° The component that executes instructions is:", c: ["le processeur (CPU)", "le disque dur", "l'écran", "l'imprimante"], ok: 0,
          sFr: ["Le CPU exécute les instructions."], sEn: ["The CPU executes instructions."] }),
        num({ d: 2, points: 5, fr: "2° Combien d'octets dans 2 Kio (1 Kio = 1024 o) ?", en: "2° How many bytes in 2 KiB (1 KiB = 1024 B)?", ans: 2048,
          sFr: ["2 × 1024 = 2048 octets."], sEn: ["2 × 1024 = 2048 bytes."] }),
        mcq({ d: 1, points: 5, fr: "3° La mémoire vive (RAM) est :", en: "3° RAM is:", c: ["volatile", "permanente", "optique", "mécanique"], ok: 0,
          sFr: ["La RAM perd son contenu hors tension : volatile."], sEn: ["RAM loses content when powered off: volatile."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CODAGE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un élève doit convertir des nombres pour configurer une adresse réseau locale.",
        "A student must convert numbers to configure a local network address.", [
        essay({ d: 2, points: 5, fr: "Convertis 13 en binaire puis 1011₂ en décimal, en montrant la méthode.", en: "Convert 13 to binary then 1011₂ to decimal, showing the method.",
          rubric: grid(2, 2, 1),
          sFr: ["13 = 1101₂ (8+4+0+1).", "1011₂ = 8+0+2+1 = 11."],
          sEn: ["13 = 1101₂ (8+4+0+1).", "1011₂ = 8+0+2+1 = 11."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "INFO", 22, 1, 1, "Probatoire E – Informatique, sujet type n° 22", "Probatoire E – Computer science, model paper 22", [
    pA(15, [
      B("FS.INFO.TABLEUR", "Exercice 1 – Tableur (15 points)", "Exercise 1 – Spreadsheet (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° Dans un tableur, une formule commence par :", en: "1° In a spreadsheet, a formula starts with:", c: ["=", "+", "#", "@"], ok: 0,
          sFr: ["Une formule commence par =."], sEn: ["A formula starts with =."] }),
        mcq({ d: 2, points: 5, fr: "2° =SOMME(A1:A3) avec A1=10, A2=20, A3=30 affiche :", en: "2° =SUM(A1:A3) with A1=10, A2=20, A3=30 shows:", c: ["60", "30", "10", "3"], ok: 0,
          sFr: ["10+20+30 = 60."], sEn: ["10+20+30 = 60."] }),
        mcq({ d: 2, points: 5, fr: "3° Pour figer une cellule lors d'une recopie, on écrit :", en: "3° To lock a cell when copying, you write:", c: ["$A$1", "A1", "A:1", "!A1"], ok: 0,
          sFr: ["Référence absolue : $A$1."], sEn: ["Absolute reference: $A$1."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.BDD", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Une école de Yaoundé gère ses élèves dans une table Eleve(matricule, nom, classe).",
        "A Yaoundé school manages its pupils in a table Pupil(id, name, class).", [
        essay({ d: 2, points: 5, fr: "Indique quel champ est la clé primaire et pourquoi, puis donne un exemple de requête de sélection des élèves d'une classe.", en: "State which field is the primary key and why, then give an example query selecting pupils of one class.",
          rubric: grid(2, 2, 1),
          sFr: ["matricule : identifiant unique de chaque élève.", "SELECT nom FROM Eleve WHERE classe = '1ʳᵉ E'."],
          sEn: ["id: unique identifier of each pupil.", "SELECT name FROM Pupil WHERE class = '1st E'."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_E", "INFO", 23, 1, 1, "Probatoire E – Informatique, sujet type n° 23", "Probatoire E – Computer science, model paper 23", [
    pA(15, [
      B("FS.INFO.RESEAUX", "Exercice 1 – Réseaux (15 points)", "Exercise 1 – Networks (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° Le protocole du Web est :", en: "1° The Web protocol is:", c: ["HTTP", "SMTP", "FTP", "ARP"], ok: 0,
          sFr: ["Le Web utilise HTTP/HTTPS."], sEn: ["The Web uses HTTP/HTTPS."] }),
        mcq({ d: 2, points: 5, fr: "2° Un réseau limité à un bâtiment est un :", en: "2° A network limited to one building is a:", c: ["LAN", "WAN", "MAN", "VPN"], ok: 0,
          sFr: ["Local Area Network = LAN."], sEn: ["Local Area Network = LAN."] }),
        tf({ d: 2, points: 5, fr: "3° Une adresse IP identifie une machine sur un réseau.", en: "3° An IP address identifies a machine on a network.", ok: true,
          sFr: ["Oui, l'IP identifie l'hôte."], sEn: ["Yes, the IP identifies the host."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "On veut un programme qui calcule la moyenne de N notes saisies.",
        "We want a program that computes the average of N entered marks.", [
        essay({ d: 2, points: 5, fr: "Écris l'algorithme (ou le code C) qui lit N notes, calcule et affiche la moyenne.", en: "Write the algorithm (or C code) that reads N marks, computes and prints the average.",
          rubric: grid(2, 2, 1),
          sFr: ["Lire N ; somme ← 0 ; pour i de 1 à N : lire note, somme ← somme + note.", "moyenne ← somme / N ; afficher moyenne."],
          sEn: ["Read N; sum ← 0; for i from 1 to N: read mark, sum ← sum + mark.", "mean ← sum / N; print mean."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE TI – MATHÉMATIQUES ═══════════════════════════
  mk("PROBATOIRE_TI", "MATH", 21, 1, 1, "Probatoire TI – Mathématiques, sujet type n° 21", "Probatoire TI – Mathematics, model paper 21", [
    pA(15, [
      B("MATH.SECOND_DEGRE", "Exercice 1 – Second degré (15 points)", "Exercise 1 – Quadratics (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Résous x² − 5x + 6 = 0 ; donne la plus petite racine.", en: "1° Solve x² − 5x + 6 = 0; give the smaller root.", ans: 2,
          sFr: ["Δ = 25 − 24 = 1 ; x = (5 ± 1)/2 → 3 et 2."], sEn: ["Δ = 25 − 24 = 1; x = (5 ± 1)/2 → 3 and 2."] }),
        num({ d: 2, points: 5, fr: "2° Donne le produit des racines de x² − 5x + 6.", en: "2° Give the product of the roots of x² − 5x + 6.", ans: 6,
          sFr: ["Produit = c/a = 6."], sEn: ["Product = c/a = 6."] }),
        tf({ d: 1, points: 5, fr: "3° Si Δ < 0, l'équation du second degré n'a pas de racine réelle.", en: "3° If Δ < 0, the quadratic has no real root.", ok: true,
          sFr: ["Δ < 0 → aucune racine réelle."], sEn: ["Δ < 0 → no real root."] }),
      ]),
    ]),
    pB(5, [
      B("FM.GRAPHES", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un réseau relie 4 serveurs A, B, C, D ; les liaisons existantes sont A-B, B-C, C-D, A-C.",
        "A network links 4 servers A, B, C, D; existing links are A-B, B-C, C-D, A-C.", [
        essay({ d: 2, points: 5, fr: "Représente le graphe, donne le degré de chaque sommet et dis si le graphe est connexe.", en: "Draw the graph, give the degree of each vertex and say whether the graph is connected.",
          rubric: grid(2, 2, 1),
          sFr: ["Degrés : A=2, B=2, C=3, D=1.", "Tout sommet est atteignable → graphe connexe."],
          sEn: ["Degrees: A=2, B=2, C=3, D=1.", "Every vertex is reachable → connected graph."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "MATH", 22, 1, 1, "Probatoire TI – Mathématiques, sujet type n° 22", "Probatoire TI – Mathematics, model paper 22", [
    pA(15, [
      B("FM.POLYNOMES", "Exercice 1 – Polynômes (15 points)", "Exercise 1 – Polynomials (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° P(x) = 2x² − 3x − 2. Donne P(2).", en: "1° P(x) = 2x² − 3x − 2. Give P(2).", ans: 0,
          sFr: ["8 − 6 − 2 = 0."], sEn: ["8 − 6 − 2 = 0."] }),
        mcq({ d: 2, points: 5, fr: "2° Les racines de 2x² − 3x − 2 sont :", en: "2° The roots of 2x² − 3x − 2 are:", c: ["2 et −1/2", "−2 et 1/2", "1 et −2", "2 et 1"], ok: 0,
          sFr: ["Δ = 9 + 16 = 25 ; x = (3 ± 5)/4 → 2 et −1/2."], sEn: ["Δ = 9 + 16 = 25; x = (3 ± 5)/4 → 2 and −1/2."] }),
        num({ d: 2, points: 5, fr: "3° Donne la somme des racines de 2x² − 3x − 2.", en: "3° Give the sum of the roots of 2x² − 3x − 2.", ans: 1.5,
          sFr: ["Somme = −b/a = 3/2 = 1,5."], sEn: ["Sum = −b/a = 3/2 = 1.5."] }),
      ]),
    ]),
    pB(5, [
      B("FM.SYSTEMES_PL", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un cybercafé de Buea facture 200 FCFA la connexion plus 25 FCFA la minute. Pour deux clients : l'un paie 700 FCFA, l'autre 1 200 FCFA.",
        "A Buea cybercafé charges 200 FCFA connection plus 25 FCFA per minute. Two clients pay 700 and 1,200 FCFA.", [
        essay({ d: 2, points: 5, fr: "Détermine la durée (en minutes) de chaque connexion.", en: "Find each connection's duration (in minutes).",
          rubric: grid(2, 2, 1),
          sFr: ["200 + 25t = 700 → t = 20 min.", "200 + 25t = 1200 → t = 40 min."],
          sEn: ["200 + 25t = 700 → t = 20 min.", "200 + 25t = 1200 → t = 40 min."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "MATH", 23, 1, 1, "Probatoire TI – Mathématiques, sujet type n° 23", "Probatoire TI – Mathematics, model paper 23", [
    pA(15, [
      B("MATH.TRIGO", "Exercice 1 – Trigonométrie (15 points)", "Exercise 1 – Trigonometry (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° sin(30°) vaut :", en: "1° sin(30°) equals:", c: ["1/2", "√3/2", "√2/2", "1"], ok: 0,
          sFr: ["sin 30° = 1/2."], sEn: ["sin 30° = 1/2."] }),
        num({ d: 2, points: 5, fr: "2° Convertis 180° en radians (donne le coefficient de π).", en: "2° Convert 180° to radians (give the coefficient of π).", ans: 1,
          sFr: ["180° = π rad → coefficient 1."], sEn: ["180° = π rad → coefficient 1."] }),
        tf({ d: 2, points: 5, fr: "3° tan(45°) = 1.", en: "3° tan(45°) = 1.", ok: true,
          sFr: ["tan 45° = sin/cos = 1."], sEn: ["tan 45° = sin/cos = 1."] }),
      ]),
    ]),
    pB(5, [
      B("MATH.DERIV1", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "La consommation d'un serveur est modélisée par f(x) = x² − 8x + 20 (en watts, x en centaines de requêtes).",
        "A server's consumption is modelled by f(x) = x² − 8x + 20 (in watts, x in hundreds of requests).", [
        essay({ d: 2, points: 5, fr: "Calcule f'(x) et détermine la valeur de x qui minimise la consommation.", en: "Compute f'(x) and find the x that minimises consumption.",
          rubric: grid(2, 2, 1),
          sFr: ["f'(x) = 2x − 8.", "2x − 8 = 0 → x = 4 (minimum)."],
          sEn: ["f'(x) = 2x − 8.", "2x − 8 = 0 → x = 4 (minimum)."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE TI – PHYSIQUE ═══════════════════════════
  mk("PROBATOIRE_TI", "PHY", 21, 1, 1, "Probatoire TI – Physique, sujet type n° 21", "Probatoire TI – Physics, model paper 21", [
    pA(15, [
      B("PHY.CINEMATIQUE", "Exercice 1 – Cinématique (15 points)", "Exercise 1 – Kinematics (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Un train parcourt 240 km en 3 h. Donne la vitesse moyenne (km/h).", en: "1° A train covers 240 km in 3 h. Give the average speed (km/h).", ans: 80,
          sFr: ["v = d/t = 240/3 = 80 km/h."], sEn: ["v = d/t = 240/3 = 80 km/h."] }),
        num({ d: 2, points: 5, fr: "2° Convertis 72 km/h en m/s.", en: "2° Convert 72 km/h to m/s.", ans: 20,
          sFr: ["72 / 3,6 = 20 m/s."], sEn: ["72 / 3.6 = 20 m/s."] }),
        tf({ d: 1, points: 5, fr: "3° L'accélération d'un mouvement uniformément accéléré est constante.", en: "3° The acceleration of a uniformly accelerated motion is constant.", ok: true,
          sFr: ["Oui, par définition."], sEn: ["Yes, by definition."] }),
      ]),
    ]),
    pB(5, [
      B("PHY.ENERGIE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un onduleur de 500 W alimente un poste informatique pendant 2 h dans un bureau d'Ebolowa.",
        "A 500 W inverter powers a workstation for 2 h in an Ebolowa office.", [
        essay({ d: 2, points: 5, fr: "Calcule l'énergie consommée en joules puis en kWh.", en: "Compute the energy used in joules then in kWh.",
          rubric: grid(2, 2, 1),
          sFr: ["E = P×t = 500 × (2×3600) = 3 600 000 J.", "= 500 W × 2 h = 1000 Wh = 1 kWh."],
          sEn: ["E = P×t = 500 × (2×3600) = 3,600,000 J.", "= 500 W × 2 h = 1000 Wh = 1 kWh."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "PHY", 22, 1, 1, "Probatoire TI – Physique, sujet type n° 22", "Probatoire TI – Physics, model paper 22", [
    pA(15, [
      B("FS.PHY.CHAMP_ELEC", "Exercice 1 – Électricité (15 points)", "Exercise 1 – Electricity (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Un conducteur de résistance 20 Ω sous 12 V. Donne l'intensité (A).", en: "1° A 20 Ω conductor under 12 V. Give the current (A).", ans: 0.6,
          sFr: ["I = U/R = 12/20 = 0,6 A."], sEn: ["I = U/R = 12/20 = 0.6 A."] }),
        num({ d: 2, points: 5, fr: "2° Donne la puissance dissipée par cette résistance (W).", en: "2° Give the power dissipated by this resistor (W).", ans: 7.2,
          sFr: ["P = UI = 12 × 0,6 = 7,2 W."], sEn: ["P = UI = 12 × 0.6 = 7.2 W."] }),
        mcq({ d: 1, points: 5, fr: "3° L'unité de la résistance est :", en: "3° The unit of resistance is:", c: ["l'ohm (Ω)", "le volt", "l'ampère", "le watt"], ok: 0,
          sFr: ["La résistance se mesure en ohms."], sEn: ["Resistance is measured in ohms."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CHAMP_MAG", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un disque dur utilise un champ magnétique pour stocker des données.",
        "A hard disk uses a magnetic field to store data.", [
        essay({ d: 2, points: 5, fr: "Explique comment une bobine crée un champ magnétique et nomme un facteur qui augmente ce champ.", en: "Explain how a coil creates a magnetic field and name one factor that increases it.",
          rubric: grid(2, 2, 1),
          sFr: ["Un courant dans la bobine crée un champ (règle du bonhomme d'Ampère).", "Augmenter le nombre de spires ou l'intensité augmente B."],
          sEn: ["A current in the coil creates a field (Ampère's rule).", "More turns or higher current increases B."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "PHY", 23, 1, 1, "Probatoire TI – Physique, sujet type n° 23", "Probatoire TI – Physics, model paper 23", [
    pA(15, [
      B("FS.PHY.INDUCTION", "Exercice 1 – Induction (15 points)", "Exercise 1 – Induction (15 marks)", "", "", [
        num({ d: 2, points: 5, fr: "1° Un flux passe de 0 à 0,6 Wb en 0,3 s. Donne la f.é.m. (V).", en: "1° A flux rises from 0 to 0.6 Wb in 0.3 s. Give the e.m.f. (V).", ans: 2,
          sFr: ["e = ΔΦ/Δt = 0,6/0,3 = 2 V."], sEn: ["e = ΔΦ/Δt = 0.6/0.3 = 2 V."] }),
        tf({ d: 1, points: 5, fr: "2° Un aimant immobile dans une bobine crée un courant induit.", en: "2° A motionless magnet in a coil creates an induced current.", ok: false,
          sFr: ["Sans variation de flux, pas de courant induit."], sEn: ["No flux change → no induced current."] }),
        mcq({ d: 2, points: 5, fr: "3° Un alternateur convertit l'énergie :", en: "3° An alternator converts energy:", c: ["mécanique en électrique", "électrique en chimique", "thermique en mécanique", "lumineuse en électrique"], ok: 0,
          sFr: ["Il transforme l'énergie mécanique en énergie électrique."], sEn: ["It converts mechanical energy into electrical energy."] }),
      ]),
    ]),
    pB(5, [
      B("FS.PHY.CALORIMETRIE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un processeur dissipe 60 W et doit être refroidi ; on fait circuler 0,1 kg d'eau (c = 4200 J/kg·°C) qui s'échauffe de 10 °C.",
        "A processor dissipates 60 W and must be cooled; 0.1 kg of water (c = 4200 J/kg·°C) flows and warms by 10 °C.", [
        essay({ d: 2, points: 5, fr: "Calcule la chaleur absorbée par cette eau et le temps correspondant à 60 W.", en: "Compute the heat absorbed by this water and the matching time at 60 W.",
          rubric: grid(2, 2, 1),
          sFr: ["Q = mcΔθ = 0,1 × 4200 × 10 = 4200 J.", "t = Q/P = 4200/60 = 70 s."],
          sEn: ["Q = mcΔθ = 0.1 × 4200 × 10 = 4200 J.", "t = Q/P = 4200/60 = 70 s."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE TI – CHIMIE ═══════════════════════════
  mk("PROBATOIRE_TI", "CHI", 21, 1, 1, "Probatoire TI – Chimie, sujet type n° 21", "Probatoire TI – Chemistry, model paper 21", [
    pA(15, [
      B("CHI.MOLE", "Exercice 1 – La mole (15 points)", "Exercise 1 – The mole (15 marks)", "C = 12, O = 16, H = 1 g/mol.", "C = 12, O = 16, H = 1 g/mol.", [
        num({ d: 2, points: 5, fr: "1° Donne la masse molaire du dioxyde de carbone CO₂ (g/mol).", en: "1° Give the molar mass of carbon dioxide CO₂ (g/mol).", ans: 44,
          sFr: ["12 + 2×16 = 44 g/mol."], sEn: ["12 + 2×16 = 44 g/mol."] }),
        num({ d: 2, points: 5, fr: "2° Combien de moles dans 88 g de CO₂ ?", en: "2° How many moles in 88 g of CO₂?", ans: 2,
          sFr: ["n = 88/44 = 2 mol."], sEn: ["n = 88/44 = 2 mol."] }),
        num({ d: 2, points: 5, fr: "3° Donne le volume de 2 mol de gaz à 22,4 L/mol (L).", en: "3° Give the volume of 2 mol of gas at 22.4 L/mol (L).", ans: 44.8,
          sFr: ["V = 2 × 22,4 = 44,8 L."], sEn: ["V = 2 × 22.4 = 44.8 L."] }),
      ]),
    ]),
    pB(5, [
      B("CHI.REDOX", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "La corrosion du fer d'un pylône de télécommunication est un phénomène d'oxydo-réduction.",
        "The corrosion of iron on a telecom pylon is an oxidation-reduction process.", [
        essay({ d: 2, points: 5, fr: "Écris la demi-équation d'oxydation du fer en Fe²⁺ et propose un moyen de protéger le pylône.", en: "Write the half-equation for iron oxidation to Fe²⁺ and suggest a way to protect the pylon.",
          rubric: grid(2, 2, 1),
          sFr: ["Fe → Fe²⁺ + 2e⁻.", "Protection : peinture, galvanisation (zinc) ou anode sacrificielle."],
          sEn: ["Fe → Fe²⁺ + 2e⁻.", "Protection: paint, galvanising (zinc) or a sacrificial anode."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "CHI", 22, 1, 1, "Probatoire TI – Chimie, sujet type n° 22", "Probatoire TI – Chemistry, model paper 22", [
    pA(15, [
      B("FX.CHI.TI_ORGANIQUE", "Exercice 1 – Chimie organique (15 points)", "Exercise 1 – Organic chemistry (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° La formule du méthane est :", en: "1° The formula of methane is:", c: ["CH₄", "C₂H₆", "CH₃OH", "CO₂"], ok: 0,
          sFr: ["Méthane : CH₄."], sEn: ["Methane: CH₄."] }),
        mcq({ d: 2, points: 5, fr: "2° Une molécule avec une double liaison C=C est :", en: "2° A molecule with a C=C double bond is:", c: ["un alcène", "un alcane", "un alcool", "un acide"], ok: 0,
          sFr: ["Double liaison C=C → alcène."], sEn: ["C=C double bond → alkene."] }),
        tf({ d: 1, points: 5, fr: "3° Les plastiques courants sont des polymères organiques.", en: "3° Common plastics are organic polymers.", ok: true,
          sFr: ["Oui (polyéthylène, PVC…)."], sEn: ["Yes (polyethylene, PVC…)."] }),
      ]),
    ]),
    pB(5, [
      B("FX.CHI.TI_ELECTROCHIMIE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un atelier de Nkongsamba réalise un nickelage par électrolyse d'une pièce métallique.",
        "A Nkongsamba workshop nickel-plates a metal part by electrolysis.", [
        essay({ d: 2, points: 5, fr: "Indique à quelle électrode se dépose le métal et pourquoi, puis cite une application industrielle de l'électrolyse.", en: "State at which electrode the metal deposits and why, then give one industrial use of electrolysis.",
          rubric: grid(2, 2, 1),
          sFr: ["Le métal se dépose à la cathode (réduction des cations).", "Applications : galvanoplastie, production d'aluminium, purification du cuivre."],
          sEn: ["The metal deposits at the cathode (cation reduction).", "Uses: electroplating, aluminium production, copper refining."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "CHI", 23, 1, 1, "Probatoire TI – Chimie, sujet type n° 23", "Probatoire TI – Chemistry, model paper 23", [
    pA(15, [
      B("CHI.MOLE", "Exercice 1 – Quantités de matière (15 points)", "Exercise 1 – Amounts of substance (15 marks)", "Na = 6×10²³ /mol.", "Na = 6×10²³ /mol.", [
        num({ d: 2, points: 5, fr: "1° Combien d'atomes dans 3 mol (×10²³) ?", en: "1° How many atoms in 3 mol (×10²³)?", ans: 18,
          sFr: ["N = 3 × 6×10²³ = 18×10²³."], sEn: ["N = 3 × 6×10²³ = 18×10²³."] }),
        num({ d: 2, points: 5, fr: "2° Une solution de 0,5 L à 2 mol/L contient combien de moles ?", en: "2° A 0.5 L solution at 2 mol/L contains how many moles?", ans: 1,
          sFr: ["n = C×V = 2 × 0,5 = 1 mol."], sEn: ["n = C×V = 2 × 0.5 = 1 mol."] }),
        tf({ d: 1, points: 5, fr: "3° La concentration molaire s'exprime en mol/L.", en: "3° Molar concentration is expressed in mol/L.", ok: true,
          sFr: ["Oui, mol/L (ou mol·L⁻¹)."], sEn: ["Yes, mol/L (or mol·L⁻¹)."] }),
      ]),
    ]),
    pB(5, [
      B("FX.CHI.TI_ORGANIQUE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "La combustion complète du méthane CH₄ alimente une plaque de cuisson au gaz.",
        "Complete combustion of methane CH₄ fuels a gas cooker.", [
        essay({ d: 2, points: 5, fr: "Écris et équilibre l'équation de combustion complète du méthane dans le dioxygène.", en: "Write and balance the equation of complete combustion of methane in oxygen.",
          rubric: grid(2, 2, 1),
          sFr: ["CH₄ + 2O₂ → CO₂ + 2H₂O.", "Vérif : C(1=1), H(4=4), O(4=4)."],
          sEn: ["CH₄ + 2O₂ → CO₂ + 2H₂O.", "Check: C(1=1), H(4=4), O(4=4)."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE TI – SVT ═══════════════════════════
  mk("PROBATOIRE_TI", "SVT", 21, 1, 1, "Probatoire TI – SVT, sujet type n° 21", "Probatoire TI – Biology & Earth science, model paper 21", [
    pA(15, [
      B("FS.SVT.TECTONIQUE", "Exercice 1 – Tectonique (15 points)", "Exercise 1 – Plate tectonics (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° La couche externe rigide de la Terre est :", en: "1° The rigid outer layer of the Earth is:", c: ["la lithosphère", "le noyau", "l'asthénosphère", "la croûte liquide"], ok: 0,
          sFr: ["Lithosphère : croûte + manteau supérieur rigide."], sEn: ["Lithosphere: crust + rigid upper mantle."] }),
        tf({ d: 2, points: 5, fr: "2° Les séismes se concentrent surtout aux frontières de plaques.", en: "2° Earthquakes concentrate mostly at plate boundaries.", ok: true,
          sFr: ["Oui, aux limites des plaques."], sEn: ["Yes, at plate boundaries."] }),
        mcq({ d: 2, points: 5, fr: "3° Le mont Cameroun est un relief d'origine :", en: "3° Mount Cameroon is a landform of origin:", c: ["volcanique", "sédimentaire", "glaciaire", "éolienne"], ok: 0,
          sFr: ["C'est un volcan actif."], sEn: ["It is an active volcano."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.DIGESTION", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Après un repas de bâton de manioc, des enzymes digèrent l'amidon dans le tube digestif.",
        "After a cassava-stick meal, enzymes digest starch in the digestive tract.", [
        essay({ d: 2, points: 5, fr: "Nomme l'enzyme salivaire qui attaque l'amidon et indique le produit final de sa digestion.", en: "Name the salivary enzyme that attacks starch and state the final product of its digestion.",
          rubric: grid(2, 2, 1),
          sFr: ["L'amylase salivaire découpe l'amidon.", "Produit final : glucose (via maltose)."],
          sEn: ["Salivary amylase breaks down starch.", "Final product: glucose (via maltose)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "SVT", 22, 1, 1, "Probatoire TI – SVT, sujet type n° 22", "Probatoire TI – Biology & Earth science, model paper 22", [
    pA(15, [
      B("FS.SVT.RESPI_FERM", "Exercice 1 – Respiration et fermentation (15 points)", "Exercise 1 – Respiration and fermentation (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° La respiration cellulaire utilise :", en: "1° Cellular respiration uses:", c: ["du dioxygène", "du dioxyde de carbone", "de l'azote", "de l'hydrogène seul"], ok: 0,
          sFr: ["Elle consomme du dioxygène."], sEn: ["It consumes oxygen."] }),
        tf({ d: 2, points: 5, fr: "2° La fermentation se fait en l'absence de dioxygène.", en: "2° Fermentation occurs in the absence of oxygen.", ok: true,
          sFr: ["Oui, voie anaérobie."], sEn: ["Yes, an anaerobic pathway."] }),
        mcq({ d: 2, points: 5, fr: "3° La fabrication du bil-bil (bière de mil) repose sur :", en: "3° Making bil-bil (millet beer) relies on:", c: ["la fermentation", "la photosynthèse", "la digestion", "la respiration aérobie"], ok: 0,
          sFr: ["Les levures fermentent les sucres du mil."], sEn: ["Yeasts ferment the millet sugars."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.TECTONIQUE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Une secousse est ressentie dans la région de l'Ouest ; les sismographes enregistrent l'onde.",
        "A tremor is felt in the West region; seismographs record the wave.", [
        essay({ d: 2, points: 5, fr: "Explique le lien entre mouvement des plaques et séisme, et cite un moyen de réduire les risques pour les habitations.", en: "Explain the link between plate movement and earthquakes, and give one way to reduce risk for buildings.",
          rubric: grid(2, 2, 1),
          sFr: ["Les contraintes accumulées aux frontières se libèrent brutalement → séisme.", "Réduction : constructions parasismiques, respect des normes."],
          sEn: ["Stresses built up at boundaries release suddenly → earthquake.", "Reduction: earthquake-resistant construction, code compliance."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "SVT", 23, 1, 1, "Probatoire TI – SVT, sujet type n° 23", "Probatoire TI – Biology & Earth science, model paper 23", [
    pA(15, [
      B("FS.SVT.DIGESTION", "Exercice 1 – Digestion (15 points)", "Exercise 1 – Digestion (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° L'absorption des nutriments se fait surtout dans :", en: "1° Nutrient absorption happens mostly in:", c: ["l'intestin grêle", "l'estomac", "le gros intestin", "la bouche"], ok: 0,
          sFr: ["L'intestin grêle (villosités)."], sEn: ["The small intestine (villi)."] }),
        tf({ d: 2, points: 5, fr: "2° Les protéines sont digérées en acides aminés.", en: "2° Proteins are digested into amino acids.", ok: true,
          sFr: ["Oui, par les protéases."], sEn: ["Yes, by proteases."] }),
        mcq({ d: 2, points: 5, fr: "3° La bile, qui facilite la digestion des graisses, est produite par :", en: "3° Bile, which helps fat digestion, is produced by:", c: ["le foie", "le pancréas", "l'estomac", "les reins"], ok: 0,
          sFr: ["Le foie produit la bile (stockée dans la vésicule)."], sEn: ["The liver produces bile (stored in the gallbladder)."] }),
      ]),
    ]),
    pB(5, [
      B("FS.SVT.RESPI_FERM", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un boulanger de Maroua laisse reposer sa pâte avec de la levure ; elle gonfle.",
        "A Maroua baker lets dough rest with yeast; it rises.", [
        essay({ d: 2, points: 5, fr: "Explique quel gaz fait gonfler la pâte et par quel processus la levure le produit.", en: "Explain which gas makes the dough rise and by what process the yeast produces it.",
          rubric: grid(2, 2, 1),
          sFr: ["Le dioxyde de carbone (CO₂) fait gonfler la pâte.", "La levure produit ce CO₂ par fermentation des sucres."],
          sEn: ["Carbon dioxide (CO₂) makes the dough rise.", "Yeast produces this CO₂ by fermenting sugars."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE TI – INFORMATIQUE ═══════════════════════════
  mk("PROBATOIRE_TI", "INFO", 21, 1, 1, "Probatoire TI – Informatique, sujet type n° 21", "Probatoire TI – Computer science, model paper 21", [
    pA(15, [
      B("INFO.ALGO", "Exercice 1 – Algorithmique (15 points)", "Exercise 1 – Algorithms (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° Une structure qui répète des instructions est :", en: "1° A structure that repeats instructions is:", c: ["une boucle", "une affectation", "un commentaire", "une constante"], ok: 0,
          sFr: ["Une boucle (pour, tant que) répète."], sEn: ["A loop (for, while) repeats."] }),
        num({ d: 2, points: 5, fr: "2° « pour i de 1 à 5 : s ← s + i » avec s = 0 au départ. Donne s final.", en: "2° 'for i from 1 to 5: s ← s + i' with s = 0 initially. Give final s.", ans: 15,
          sFr: ["1+2+3+4+5 = 15."], sEn: ["1+2+3+4+5 = 15."] }),
        tf({ d: 1, points: 5, fr: "3° Une variable peut changer de valeur pendant l'exécution.", en: "3° A variable can change value during execution.", ok: true,
          sFr: ["Oui, par affectation."], sEn: ["Yes, by assignment."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "On veut un programme qui dit si un entier saisi est pair ou impair.",
        "We want a program that says whether an entered integer is even or odd.", [
        essay({ d: 2, points: 5, fr: "Écris l'algorithme (ou le code C) qui lit n et affiche « pair » ou « impair ».", en: "Write the algorithm (or C code) that reads n and prints 'even' or 'odd'.",
          rubric: grid(2, 2, 1),
          sFr: ["Lire n ; si n mod 2 = 0 alors afficher « pair »", "sinon afficher « impair »."],
          sEn: ["Read n; if n mod 2 = 0 then print 'even'", "else print 'odd'."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "INFO", 22, 1, 1, "Probatoire TI – Informatique, sujet type n° 22", "Probatoire TI – Computer science, model paper 22", [
    pA(15, [
      B("FS.INFO.ARCHI", "Exercice 1 – Architecture (15 points)", "Exercise 1 – Architecture (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° Le logiciel qui gère le matériel et les programmes est :", en: "1° The software that manages hardware and programs is:", c: ["le système d'exploitation", "le tableur", "le navigateur", "l'antivirus"], ok: 0,
          sFr: ["Le système d'exploitation (OS)."], sEn: ["The operating system (OS)."] }),
        num({ d: 2, points: 5, fr: "2° Combien de bits dans un octet ?", en: "2° How many bits in a byte?", ans: 8,
          sFr: ["1 octet = 8 bits."], sEn: ["1 byte = 8 bits."] }),
        mcq({ d: 2, points: 5, fr: "3° Un périphérique de sortie est :", en: "3° An output device is:", c: ["l'imprimante", "le clavier", "la souris", "le micro"], ok: 0,
          sFr: ["L'imprimante produit une sortie."], sEn: ["The printer produces output."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CODAGE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Pour un projet d'affichage, un élève doit coder des couleurs et des nombres en binaire.",
        "For a display project, a student must code colours and numbers in binary.", [
        essay({ d: 2, points: 5, fr: "Convertis 25 en binaire puis 10110₂ en décimal, en détaillant.", en: "Convert 25 to binary then 10110₂ to decimal, with detail.",
          rubric: grid(2, 2, 1),
          sFr: ["25 = 11001₂ (16+8+0+0+1).", "10110₂ = 16+0+4+2+0 = 22."],
          sEn: ["25 = 11001₂ (16+8+0+0+1).", "10110₂ = 16+0+4+2+0 = 22."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_TI", "INFO", 23, 1, 1, "Probatoire TI – Informatique, sujet type n° 23", "Probatoire TI – Computer science, model paper 23", [
    pA(15, [
      B("FS.INFO.BDD", "Exercice 1 – Bases de données (15 points)", "Exercise 1 – Databases (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° Dans une base, une ligne d'une table est :", en: "1° In a database, a row of a table is:", c: ["un enregistrement", "un champ", "une clé étrangère", "une requête"], ok: 0,
          sFr: ["Une ligne = un enregistrement (tuple)."], sEn: ["A row = a record (tuple)."] }),
        mcq({ d: 2, points: 5, fr: "2° Le mot-clé SQL pour lire des données est :", en: "2° The SQL keyword to read data is:", c: ["SELECT", "DELETE", "DROP", "UPDATE"], ok: 0,
          sFr: ["SELECT lit des données."], sEn: ["SELECT reads data."] }),
        tf({ d: 2, points: 5, fr: "3° Une clé primaire doit être unique.", en: "3° A primary key must be unique.", ok: true,
          sFr: ["Oui, elle identifie de façon unique chaque enregistrement."], sEn: ["Yes, it uniquely identifies each record."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.WEB", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Une association de Kribi veut une page web présentant ses activités.",
        "A Kribi association wants a web page presenting its activities.", [
        essay({ d: 2, points: 5, fr: "Cite le langage de structure d'une page web et celui de sa mise en forme, et donne la balise d'un titre principal.", en: "Name the web page structure language and the styling language, and give the main-heading tag.",
          rubric: grid(2, 2, 1),
          sFr: ["Structure : HTML ; mise en forme : CSS.", "Titre principal : <h1>…</h1>."],
          sEn: ["Structure: HTML; styling: CSS.", "Main heading: <h1>…</h1>."] }),
      ]),
    ]),
  ]),

  // ═══════════════════════════ PROBATOIRE D – INFORMATIQUE ═══════════════════════════
  mk("PROBATOIRE_D", "INFO", 21, 1, 1, "Probatoire D – Informatique, sujet type n° 21", "Probatoire D – Computer science, model paper 21", [
    pA(15, [
      B("FS.INFO.ARCHI", "Exercice 1 – Architecture (15 points)", "Exercise 1 – Architecture (15 marks)", "", "", [
        mcq({ d: 1, points: 5, fr: "1° La mémoire morte qui conserve les données est :", en: "1° The read-only memory that keeps data is:", c: ["la ROM", "la RAM", "le cache", "le registre"], ok: 0,
          sFr: ["La ROM est non volatile."], sEn: ["ROM is non-volatile."] }),
        num({ d: 2, points: 5, fr: "2° Combien de Kio dans 1 Mio (1 Mio = 1024 Kio) ?", en: "2° How many KiB in 1 MiB (1 MiB = 1024 KiB)?", ans: 1024,
          sFr: ["1 Mio = 1024 Kio."], sEn: ["1 MiB = 1024 KiB."] }),
        mcq({ d: 2, points: 5, fr: "3° Un périphérique d'entrée est :", en: "3° An input device is:", c: ["le clavier", "l'écran", "l'imprimante", "le haut-parleur"], ok: 0,
          sFr: ["Le clavier sert à entrer des données."], sEn: ["The keyboard is used to input data."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.CODAGE", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un élève doit comprendre comment les nombres sont stockés en machine.",
        "A student must understand how numbers are stored in a machine.", [
        essay({ d: 2, points: 5, fr: "Convertis 19 en binaire puis 1100₂ en décimal, en montrant la méthode.", en: "Convert 19 to binary then 1100₂ to decimal, showing the method.",
          rubric: grid(2, 2, 1),
          sFr: ["19 = 10011₂ (16+0+0+2+1).", "1100₂ = 8+4+0+0 = 12."],
          sEn: ["19 = 10011₂ (16+0+0+2+1).", "1100₂ = 8+4+0+0 = 12."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "INFO", 22, 1, 1, "Probatoire D – Informatique, sujet type n° 22", "Probatoire D – Computer science, model paper 22", [
    pA(15, [
      B("FS.INFO.TABLEUR", "Exercice 1 – Tableur (15 points)", "Exercise 1 – Spreadsheet (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° =MOYENNE(B1:B4) calcule :", en: "1° =AVERAGE(B1:B4) computes:", c: ["la moyenne des cellules", "la somme", "le maximum", "le nombre de cellules"], ok: 0,
          sFr: ["MOYENNE donne la moyenne arithmétique."], sEn: ["AVERAGE gives the arithmetic mean."] }),
        num({ d: 2, points: 5, fr: "2° =MAX(4;9;2;7) renvoie :", en: "2° =MAX(4,9,2,7) returns:", ans: 9,
          sFr: ["Le plus grand est 9."], sEn: ["The largest is 9."] }),
        mcq({ d: 2, points: 5, fr: "3° Pour compter les cellules non vides, on utilise :", en: "3° To count non-empty cells, you use:", c: ["NBVAL", "SOMME", "SI", "MIN"], ok: 0,
          sFr: ["NBVAL compte les cellules non vides."], sEn: ["COUNTA counts non-empty cells."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.BDD", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "Un dispensaire de Bertoua enregistre ses patients dans une table Patient(id, nom, age, village).",
        "A Bertoua health centre records its patients in a table Patient(id, name, age, village).", [
        essay({ d: 2, points: 5, fr: "Donne la requête qui sélectionne les noms des patients de plus de 60 ans, et dis quel champ sert de clé primaire.", en: "Give the query selecting names of patients over 60, and state which field is the primary key.",
          rubric: grid(2, 2, 1),
          sFr: ["SELECT nom FROM Patient WHERE age > 60.", "Clé primaire : id (identifiant unique)."],
          sEn: ["SELECT name FROM Patient WHERE age > 60.", "Primary key: id (unique identifier)."] }),
      ]),
    ]),
  ]),
  mk("PROBATOIRE_D", "INFO", 23, 1, 1, "Probatoire D – Informatique, sujet type n° 23", "Probatoire D – Computer science, model paper 23", [
    pA(15, [
      B("FS.INFO.RESEAUX", "Exercice 1 – Réseaux (15 points)", "Exercise 1 – Networks (15 marks)", "", "", [
        mcq({ d: 2, points: 5, fr: "1° Le protocole d'envoi d'e-mails est :", en: "1° The protocol for sending e-mail is:", c: ["SMTP", "HTTP", "DNS", "ICMP"], ok: 0,
          sFr: ["SMTP envoie les courriels."], sEn: ["SMTP sends e-mail."] }),
        mcq({ d: 2, points: 5, fr: "2° Le service qui traduit un nom de domaine en adresse IP est :", en: "2° The service translating a domain name to an IP address is:", c: ["le DNS", "le FTP", "le HTML", "le CPU"], ok: 0,
          sFr: ["Le DNS fait la résolution de noms."], sEn: ["DNS performs name resolution."] }),
        tf({ d: 1, points: 5, fr: "3° Internet est un réseau de réseaux.", en: "3° The Internet is a network of networks.", ok: true,
          sFr: ["Oui, interconnexion mondiale de réseaux."], sEn: ["Yes, a worldwide interconnection of networks."] }),
      ]),
    ]),
    pB(5, [
      B("FS.INFO.PROG", "Exercice 2 – Situation (5 points)", "Exercise 2 – Situation (5 marks)",
        "On veut un programme qui affiche la table de multiplication d'un nombre n jusqu'à 10.",
        "We want a program that prints the multiplication table of a number n up to 10.", [
        essay({ d: 2, points: 5, fr: "Écris l'algorithme (ou le code C) avec une boucle qui affiche n×1 jusqu'à n×10.", en: "Write the algorithm (or C code) with a loop printing n×1 up to n×10.",
          rubric: grid(2, 2, 1),
          sFr: ["Lire n ; pour i de 1 à 10 :", "afficher n × i."],
          sEn: ["Read n; for i from 1 to 10:", "print n × i."] }),
      ]),
    ]),
  ]),
];
