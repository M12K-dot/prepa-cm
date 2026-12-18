// Contenus 4e, 3e et BEPC (sous-système francophone). Exercices originaux, d'après docs/sources/programmes.md.
// Chaque notion : 1 question de diagnostic + 2 exercices d'entraînement (l'index 2 sert aux épreuves blanches).
import type { TopicSeed } from "./content.mts";
import { essay, mcq, num, topic } from "./kit.mts";

const C4 = "CL_4E", C3 = "CL_3E", BEPC = "BEPC";

export const COLLEGE_TOPICS: TopicSeed[] = [
  topic("MATH.CALC_LITT", "MATH", "Calcul littéral et identités remarquables", "Algebraic expressions and special products", 3, [C4, C3, BEPC], [
    mcq({
      d: 1, diag: true,
      fr: "Développe (x + 3)².", en: "Expand (x + 3)².",
      c: [
        { fr: "x² + 9", whyFr: "Il manque le double produit 2 × x × 3 = 6x.", whyEn: "The cross term 2 × x × 3 = 6x is missing." },
        "x² + 6x + 9",
        { fr: "x² + 3x + 9", whyFr: "Le double produit vaut 2 × 3x = 6x, pas 3x.", whyEn: "The cross term is 2 × 3x = 6x, not 3x." },
        { fr: "2x + 6", whyFr: "Élever au carré n'est pas multiplier par 2.", whyEn: "Squaring is not multiplying by 2." },
      ],
      ok: 1,
      sFr: ["On applique (a + b)² = a² + 2ab + b² avec a = x et b = 3.", "(x + 3)² = x² + 2 × x × 3 + 3² = x² + 6x + 9."],
      sEn: ["Use (a + b)² = a² + 2ab + b² with a = x and b = 3.", "(x + 3)² = x² + 2 × x × 3 + 3² = x² + 6x + 9."],
    }),
    mcq({
      d: 2,
      fr: "Factorise A = 4x² − 25.", en: "Factorise A = 4x² − 25.",
      c: ["(2x − 5)(2x + 5)", "(4x − 5)(x + 5)", "(2x − 5)²", "4(x − 5)(x + 5)"],
      ok: 0,
      sFr: ["4x² = (2x)² et 25 = 5² : A est de la forme a² − b².", "a² − b² = (a − b)(a + b), donc A = (2x − 5)(2x + 5)."],
      sEn: ["4x² = (2x)² and 25 = 5²: A has the form a² − b².", "a² − b² = (a − b)(a + b), so A = (2x − 5)(2x + 5)."],
    }),
    num({
      d: 2,
      fr: "Sans calculatrice, calcule 101² en utilisant une identité remarquable.", en: "Without a calculator, compute 101² using a special product.",
      ans: 10201,
      sFr: ["101 = 100 + 1, donc 101² = (100 + 1)².", "(100 + 1)² = 100² + 2 × 100 × 1 + 1² = 10 000 + 200 + 1 = 10 201."],
      sEn: ["101 = 100 + 1, so 101² = (100 + 1)².", "(100 + 1)² = 100² + 2 × 100 × 1 + 1² = 10,000 + 200 + 1 = 10,201."],
    }),
  ]),

  topic("MATH.EQUATIONS", "MATH", "Équations, inéquations et systèmes", "Equations, inequalities and simultaneous equations", 3, [C4, C3, BEPC, "PROBATOIRE_A"], [
    num({
      d: 1, diag: true,
      fr: "Résous l'équation 3x − 7 = 2x + 5. Donne la valeur de x.", en: "Solve 3x − 7 = 2x + 5. Give the value of x.",
      ans: 12,
      sFr: ["On regroupe les x à gauche : 3x − 2x = 5 + 7.", "x = 12. Vérification : 3 × 12 − 7 = 29 et 2 × 12 + 5 = 29."],
      sEn: ["Collect the x terms on the left: 3x − 2x = 5 + 7.", "x = 12. Check: 3 × 12 − 7 = 29 and 2 × 12 + 5 = 29."],
    }),
    num({
      d: 2,
      fr: "Au marché, 2 ananas et 3 papayes coûtent 1 300 F ; 1 ananas et 2 papayes coûtent 800 F. Quel est le prix d'une papaye (en F) ?",
      en: "At the market, 2 pineapples and 3 papayas cost 1,300 F; 1 pineapple and 2 papayas cost 800 F. What is the price of one papaya (in F)?",
      ans: 300,
      sFr: ["Soit a le prix d'un ananas et p celui d'une papaye : 2a + 3p = 1 300 et a + 2p = 800.", "On multiplie la 2e équation par 2 : 2a + 4p = 1 600.", "On soustrait la 1re : p = 300 F (et a = 800 − 600 = 200 F)."],
      sEn: ["Let a be the price of a pineapple and p that of a papaya: 2a + 3p = 1,300 and a + 2p = 800.", "Multiply the 2nd equation by 2: 2a + 4p = 1,600.", "Subtract the 1st: p = 300 F (and a = 800 − 600 = 200 F)."],
    }),
    mcq({
      d: 2,
      fr: "Quelles sont les solutions de l'inéquation −2x + 4 > 10 ?", en: "What are the solutions of the inequality −2x + 4 > 10?",
      c: [
        { fr: "x > −3", whyFr: "En divisant par −2 (négatif), il faut changer le sens de l'inégalité.", whyEn: "Dividing by −2 (negative) reverses the inequality." },
        "x < −3",
        { fr: "x > 3", whyFr: "−2x > 6 donne x < −3 : le signe et le sens sont tous deux faux ici.", whyEn: "−2x > 6 gives x < −3: both the sign and the direction are wrong here." },
        "x < 7",
      ],
      ok: 1,
      sFr: ["−2x > 10 − 4, soit −2x > 6.", "On divise par −2, nombre négatif : le sens change. x < −3."],
      sEn: ["−2x > 10 − 4, i.e. −2x > 6.", "Divide by −2, a negative number: the direction flips. x < −3."],
    }),
  ]),

  topic("MATH.PYTHAGORE", "MATH", "Théorème de Pythagore", "Pythagoras' theorem", 2, [C4, C3, BEPC], [
    num({
      d: 1, diag: true,
      fr: "ABC est rectangle en A avec AB = 6 cm et AC = 8 cm. Calcule BC (en cm).", en: "ABC is right-angled at A with AB = 6 cm and AC = 8 cm. Compute BC (in cm).",
      ans: 10,
      sFr: ["BC est l'hypoténuse : BC² = AB² + AC² = 36 + 64 = 100.", "BC = √100 = 10 cm."],
      sEn: ["BC is the hypotenuse: BC² = AB² + AC² = 36 + 64 = 100.", "BC = √100 = 10 cm."],
    }),
    mcq({
      d: 2,
      fr: "Un triangle a des côtés de 5 cm, 12 cm et 13 cm. Est-il rectangle ?", en: "A triangle has sides 5 cm, 12 cm and 13 cm. Is it right-angled?",
      c: [
        { fr: "Oui, car 5² + 12² = 13²", en: "Yes, because 5² + 12² = 13²" },
        { fr: "Non, car 5 + 12 ≠ 13", en: "No, because 5 + 12 ≠ 13", whyFr: "La réciproque compare des carrés, pas des longueurs.", whyEn: "The converse compares squares, not lengths." },
        { fr: "On ne peut pas savoir sans mesurer les angles", en: "You cannot tell without measuring the angles", whyFr: "La réciproque de Pythagore suffit, avec les seules longueurs.", whyEn: "The converse of Pythagoras is enough, using lengths only." },
      ],
      ok: 0,
      sFr: ["Le plus grand côté mesure 13 cm : 13² = 169.", "5² + 12² = 25 + 144 = 169.", "L'égalité est vérifiée : d'après la réciproque de Pythagore, le triangle est rectangle (angle droit en face du côté de 13 cm)."],
      sEn: ["The longest side is 13 cm: 13² = 169.", "5² + 12² = 25 + 144 = 169.", "The equality holds: by the converse of Pythagoras, the triangle is right-angled (right angle opposite the 13 cm side)."],
    }),
    num({
      d: 3,
      fr: "Une échelle de 5 m est posée contre un mur vertical ; son pied est à 1,4 m du mur. À quelle hauteur (en m) touche-t-elle le mur ?",
      en: "A 5 m ladder leans against a vertical wall; its foot is 1.4 m from the wall. At what height (in m) does it touch the wall?",
      ans: 4.8, tol: 0.01,
      sFr: ["Le mur, le sol et l'échelle forment un triangle rectangle ; l'échelle est l'hypoténuse.", "h² = 5² − 1,4² = 25 − 1,96 = 23,04.", "h = √23,04 = 4,8 m."],
      sEn: ["The wall, the ground and the ladder form a right triangle; the ladder is the hypotenuse.", "h² = 5² − 1.4² = 25 − 1.96 = 23.04.", "h = √23.04 = 4.8 m."],
    }),
  ]),

  topic("MATH.THALES_TRIGO", "MATH", "Thalès et trigonométrie", "Intercept theorem and trigonometry", 2, [C3, BEPC], [
    num({
      d: 1, diag: true,
      fr: "Dans le triangle ABC, M ∈ [AB] et N ∈ [AC] avec (MN) // (BC). AM = 3, AB = 9 et BC = 12. Calcule MN.",
      en: "In triangle ABC, M ∈ [AB] and N ∈ [AC] with (MN) ∥ (BC). AM = 3, AB = 9 and BC = 12. Compute MN.",
      ans: 4,
      sFr: ["D'après le théorème de Thalès : AM / AB = MN / BC.", "MN = BC × AM / AB = 12 × 3 / 9 = 4."],
      sEn: ["By the intercept theorem: AM / AB = MN / BC.", "MN = BC × AM / AB = 12 × 3 / 9 = 4."],
    }),
    mcq({
      d: 2,
      fr: "Triangle rectangle en A : l'angle B mesure 30° et l'hypoténuse BC = 10 cm. Que vaut AC (côté opposé à B) ?",
      en: "Right triangle at A: angle B is 30° and the hypotenuse BC = 10 cm. What is AC (side opposite B)?",
      c: ["5 cm", "8,66 cm", "10 cm", "20 cm"],
      ok: 0,
      sFr: ["sin B = côté opposé / hypoténuse = AC / BC.", "AC = BC × sin 30° = 10 × 0,5 = 5 cm."],
      sEn: ["sin B = opposite / hypotenuse = AC / BC.", "AC = BC × sin 30° = 10 × 0.5 = 5 cm."],
    }),
    num({
      d: 3,
      fr: "Un poteau projette une ombre de 6 m quand les rayons du soleil font un angle de 45° avec le sol. Quelle est la hauteur du poteau (en m) ?",
      en: "A pole casts a 6 m shadow when the sun's rays make a 45° angle with the ground. How tall is the pole (in m)?",
      ans: 6,
      sFr: ["Le poteau, l'ombre et le rayon forment un triangle rectangle.", "tan 45° = hauteur / ombre, et tan 45° = 1.", "Hauteur = 6 × 1 = 6 m."],
      sEn: ["The pole, the shadow and the ray form a right triangle.", "tan 45° = height / shadow, and tan 45° = 1.", "Height = 6 × 1 = 6 m."],
    }),
  ]),

  topic("MATH.FONCTIONS_AFF", "MATH", "Applications affines et linéaires", "Linear and affine functions", 2, [C3, BEPC], [
    num({
      d: 1, diag: true,
      fr: "f est l'application affine f(x) = −2x + 7. Calcule f(3).", en: "f is the affine function f(x) = −2x + 7. Compute f(3).",
      ans: 1,
      sFr: ["On remplace x par 3 : f(3) = −2 × 3 + 7.", "f(3) = −6 + 7 = 1."],
      sEn: ["Replace x with 3: f(3) = −2 × 3 + 7.", "f(3) = −6 + 7 = 1."],
    }),
    num({
      d: 2,
      fr: "g est affine avec g(1) = 5 et g(4) = 14. Quel est son coefficient directeur ?", en: "g is affine with g(1) = 5 and g(4) = 14. What is its slope?",
      ans: 3,
      sFr: ["Coefficient a = (g(4) − g(1)) / (4 − 1).", "a = (14 − 5) / 3 = 3."],
      sEn: ["Slope a = (g(4) − g(1)) / (4 − 1).", "a = (14 − 5) / 3 = 3."],
    }),
    num({
      d: 2,
      fr: "Un taxi-moto demande 200 F de prise en charge plus 150 F par kilomètre. Combien de kilomètres a-t-on parcourus pour payer 1 100 F ?",
      en: "A motorbike taxi charges a 200 F base fare plus 150 F per kilometre. How many kilometres were travelled for a 1,100 F fare?",
      ans: 6,
      sFr: ["Prix p(x) = 150x + 200 (application affine).", "150x + 200 = 1 100, donc 150x = 900.", "x = 6 km."],
      sEn: ["Fare p(x) = 150x + 200 (affine function).", "150x + 200 = 1,100, so 150x = 900.", "x = 6 km."],
    }),
  ]),

  topic("MATH.STATS", "MATH", "Statistiques", "Statistics", 2, [C4, C3, BEPC, "PROBATOIRE_A", "BAC_A", "CL_2NDE"], [
    num({
      d: 1, diag: true,
      fr: "Notes d'un élève : 8, 12, 15, 9 et 11. Calcule la moyenne.", en: "A student's marks: 8, 12, 15, 9 and 11. Compute the mean.",
      ans: 11,
      sFr: ["Somme : 8 + 12 + 15 + 9 + 11 = 55.", "Moyenne = 55 / 5 = 11."],
      sEn: ["Sum: 8 + 12 + 15 + 9 + 11 = 55.", "Mean = 55 / 5 = 11."],
    }),
    num({
      d: 2,
      fr: "Dans une classe, 10 élèves ont 8, 6 élèves ont 12 et 4 élèves ont 15. Calcule la moyenne de la classe.",
      en: "In a class, 10 students got 8, 6 students got 12 and 4 students got 15. Compute the class mean.",
      ans: 10.6, tol: 0.001,
      sFr: ["Moyenne pondérée par les effectifs : (10 × 8 + 6 × 12 + 4 × 15) / (10 + 6 + 4).", "(80 + 72 + 60) / 20 = 212 / 20 = 10,6."],
      sEn: ["Weighted mean: (10 × 8 + 6 × 12 + 4 × 15) / (10 + 6 + 4).", "(80 + 72 + 60) / 20 = 212 / 20 = 10.6."],
    }),
    num({
      d: 2,
      fr: "Série rangée : 3, 5, 7, 8, 10, 12. Quelle est la médiane ?", en: "Ordered data: 3, 5, 7, 8, 10, 12. What is the median?",
      ans: 7.5, tol: 0.001,
      sFr: ["Il y a 6 valeurs (nombre pair) : la médiane est la moyenne des 3e et 4e valeurs.", "(7 + 8) / 2 = 7,5."],
      sEn: ["There are 6 values (even count): the median is the mean of the 3rd and 4th values.", "(7 + 8) / 2 = 7.5."],
    }),
  ]),

  topic("PHY.ELEC_BASE", "PHY", "Circuit électrique, loi d'Ohm et puissance", "Circuits, Ohm's law and power", 2, [C4, C3, BEPC], [
    num({
      d: 1, diag: true,
      fr: "Un résistor de 220 Ω est traversé par un courant de 0,05 A. Quelle est la tension à ses bornes (en V) ?",
      en: "A 220 Ω resistor carries a current of 0.05 A. What is the voltage across it (in V)?",
      ans: 11,
      sFr: ["Loi d'Ohm : U = R × I.", "U = 220 × 0,05 = 11 V."],
      sEn: ["Ohm's law: U = R × I.", "U = 220 × 0.05 = 11 V."],
    }),
    num({
      d: 2,
      fr: "Une lampe porte l'indication 220 V – 60 W. Quelle intensité la traverse en fonctionnement normal (en A, arrondi au centième) ?",
      en: "A lamp is rated 220 V – 60 W. What current flows through it in normal use (in A, to two decimal places)?",
      ans: 0.27, tol: 0.02,
      sFr: ["P = U × I, donc I = P / U.", "I = 60 / 220 ≈ 0,27 A."],
      sEn: ["P = U × I, so I = P / U.", "I = 60 / 220 ≈ 0.27 A."],
    }),
    num({
      d: 3,
      fr: "Un fer à repasser de 1 000 W fonctionne 30 minutes. Quelle énergie consomme-t-il, en kWh ?", en: "A 1,000 W iron runs for 30 minutes. How much energy does it use, in kWh?",
      ans: 0.5, tol: 0.001,
      sFr: ["E = P × t avec P = 1 kW et t = 0,5 h.", "E = 1 × 0,5 = 0,5 kWh."],
      sEn: ["E = P × t with P = 1 kW and t = 0.5 h.", "E = 1 × 0.5 = 0.5 kWh."],
    }),
  ]),

  topic("PHY.FORCES_MVT", "PHY", "Mouvement, vitesse, poids et masse", "Motion, speed, weight and mass", 2, [C3, BEPC], [
    num({
      d: 1, diag: true,
      fr: "Un car relie Douala à Yaoundé (240 km) en 4 h. Quelle est sa vitesse moyenne (en km/h) ?", en: "A bus travels from Douala to Yaoundé (240 km) in 4 h. What is its average speed (in km/h)?",
      ans: 60,
      sFr: ["v = distance / durée.", "v = 240 / 4 = 60 km/h."],
      sEn: ["v = distance / time.", "v = 240 / 4 = 60 km/h."],
    }),
    num({
      d: 2,
      fr: "Quel est le poids (en N) d'un sac de riz de 25 kg sur Terre ? On prend g = 10 N/kg.", en: "What is the weight (in N) of a 25 kg bag of rice on Earth? Take g = 10 N/kg.",
      ans: 250,
      sFr: ["P = m × g.", "P = 25 × 10 = 250 N."],
      sEn: ["W = m × g.", "W = 25 × 10 = 250 N."],
    }),
    mcq({
      d: 2,
      fr: "On emporte ce sac de 25 kg sur la Lune (g = 1,6 N/kg). Que devient-il ?", en: "The 25 kg bag is taken to the Moon (g = 1.6 N/kg). What happens?",
      c: [
        { fr: "Sa masse reste 25 kg, son poids devient 40 N", en: "Its mass stays 25 kg, its weight becomes 40 N" },
        { fr: "Sa masse devient 4 kg", en: "Its mass becomes 4 kg", whyFr: "La masse (quantité de matière) ne dépend pas du lieu.", whyEn: "Mass (amount of matter) does not depend on location." },
        { fr: "Son poids reste 250 N", en: "Its weight stays 250 N", whyFr: "Le poids dépend de g, plus faible sur la Lune.", whyEn: "Weight depends on g, which is smaller on the Moon." },
      ],
      ok: 0,
      sFr: ["La masse ne change pas : 25 kg.", "Le poids change avec g : P = 25 × 1,6 = 40 N."],
      sEn: ["The mass does not change: 25 kg.", "The weight changes with g: W = 25 × 1.6 = 40 N."],
    }),
  ]),

  topic("CHI.ATOME_PH", "CHI", "Atomes, ions et solutions (pH)", "Atoms, ions and solutions (pH)", 2, [C3, BEPC, "CL_2NDE"], [
    mcq({
      d: 1, diag: true,
      fr: "Une solution a un pH de 3. Elle est :", en: "A solution has a pH of 3. It is:",
      c: [
        { fr: "acide", en: "acidic" },
        { fr: "neutre", en: "neutral", whyFr: "Une solution neutre a un pH de 7 (à 25 °C).", whyEn: "A neutral solution has a pH of 7 (at 25 °C)." },
        { fr: "basique", en: "basic", whyFr: "Une solution basique a un pH supérieur à 7.", whyEn: "A basic solution has a pH above 7." },
      ],
      ok: 0,
      sFr: ["pH < 7 : solution acide ; pH = 7 : neutre ; pH > 7 : basique.", "3 < 7, la solution est acide."],
      sEn: ["pH < 7: acidic; pH = 7: neutral; pH > 7: basic.", "3 < 7, so the solution is acidic."],
    }),
    num({
      d: 2,
      fr: "L'atome de sodium a 11 protons. Combien d'électrons possède l'ion Na⁺ ?", en: "A sodium atom has 11 protons. How many electrons does the Na⁺ ion have?",
      ans: 10,
      sFr: ["L'atome neutre a autant d'électrons que de protons : 11.", "Na⁺ a perdu un électron : 11 − 1 = 10 électrons."],
      sEn: ["A neutral atom has as many electrons as protons: 11.", "Na⁺ has lost one electron: 11 − 1 = 10 electrons."],
    }),
    mcq({
      d: 2,
      fr: "On dilue 10 fois une solution acide de pH 2 avec de l'eau pure. Le pH :", en: "An acidic solution of pH 2 is diluted 10 times with pure water. The pH:",
      c: [
        { fr: "augmente et se rapproche de 7", en: "rises towards 7" },
        { fr: "diminue", en: "falls", whyFr: "Diluer un acide le rend moins acide : le pH monte.", whyEn: "Diluting an acid makes it less acidic: the pH rises." },
        { fr: "devient supérieur à 7", en: "goes above 7", whyFr: "Avec de l'eau pure, une solution acide ne devient jamais basique.", whyEn: "With pure water, an acidic solution never becomes basic." },
      ],
      ok: 0,
      sFr: ["La dilution diminue la concentration en ions H⁺.", "La solution reste acide mais le pH augmente (environ 3 ici) sans dépasser 7."],
      sEn: ["Dilution lowers the H⁺ ion concentration.", "The solution stays acidic but its pH rises (about 3 here) without passing 7."],
    }),
  ]),

  topic("SVT.NUTRITION", "SVT", "Nutrition, digestion et respiration", "Nutrition, digestion and breathing", 2, [C4, BEPC], [
    mcq({
      d: 1, diag: true,
      fr: "Où la majorité des nutriments passent-ils dans le sang ?", en: "Where do most nutrients pass into the blood?",
      c: [
        { fr: "Dans l'intestin grêle", en: "In the small intestine" },
        { fr: "Dans l'estomac", en: "In the stomach", whyFr: "L'estomac digère ; l'absorption se fait surtout dans l'intestin grêle.", whyEn: "The stomach digests; absorption happens mainly in the small intestine." },
        { fr: "Dans la bouche", en: "In the mouth", whyFr: "La bouche commence la digestion de l'amidon, sans absorption notable.", whyEn: "The mouth starts digesting starch, with no notable absorption." },
        { fr: "Dans le gros intestin", en: "In the large intestine", whyFr: "Le gros intestin absorbe surtout de l'eau.", whyEn: "The large intestine mainly absorbs water." },
      ],
      ok: 0,
      sFr: ["Les villosités de l'intestin grêle offrent une très grande surface d'échange.", "C'est là que la plupart des nutriments passent dans le sang."],
      sEn: ["The villi of the small intestine offer a very large exchange surface.", "That is where most nutrients pass into the blood."],
    }),
    mcq({
      d: 2,
      fr: "Quel gaz le sang rejette-t-il au niveau des alvéoles pulmonaires ?", en: "Which gas does the blood release in the lung alveoli?",
      c: [{ fr: "Le dioxyde de carbone", en: "Carbon dioxide" }, { fr: "Le dioxygène", en: "Oxygen" }, { fr: "Le diazote", en: "Nitrogen" }],
      ok: 0,
      sFr: ["Dans les alvéoles, le sang capte le dioxygène de l'air.", "Il rejette le dioxyde de carbone produit par les cellules, qui est expiré."],
      sEn: ["In the alveoli, the blood takes up oxygen from the air.", "It releases the carbon dioxide made by the cells, which is breathed out."],
    }),
    essay({
      d: 2,
      fr: "Rédaction (6 à 8 lignes) : explique à un camarade pourquoi une alimentation variée (céréales, légumes, poisson ou haricots, fruits) est nécessaire à la santé.",
      en: "Short essay (6 to 8 lines): explain to a classmate why a varied diet (cereals, vegetables, fish or beans, fruit) is needed for good health.",
      rubric: [
        ["groupes", "Je cite au moins trois groupes d'aliments et leur rôle (énergie, construction, protection).", "I name at least three food groups and their role (energy, growth, protection).", 1],
        ["carence", "J'explique qu'un manque entraîne une carence ou une maladie (exemple précis).", "I explain that a shortage causes a deficiency or a disease (precise example).", 1],
        ["redac", "Mon texte est clair, organisé et sans faute grave.", "My text is clear, organised and free of major errors.", 1],
      ],
      sFr: ["Les glucides et lipides (céréales, huile) fournissent l'énergie.", "Les protides (poisson, haricots, œufs) construisent et réparent le corps.", "Les vitamines et sels minéraux (fruits, légumes) protègent ; un manque provoque des carences (anémie, scorbut…)."],
      sEn: ["Carbohydrates and fats (cereals, oil) provide energy.", "Proteins (fish, beans, eggs) build and repair the body.", "Vitamins and minerals (fruit, vegetables) protect; a shortage causes deficiencies (anaemia, scurvy…)."],
    }),
  ]),

  topic("SVT.REPRO_SANTE", "SVT", "Reproduction humaine, immunité et santé", "Human reproduction, immunity and health", 2, [C3, BEPC], [
    mcq({
      d: 1, diag: true,
      fr: "Où a lieu la fécondation chez la femme ?", en: "Where does fertilisation take place in a woman?",
      c: [
        { fr: "Dans une trompe (oviducte)", en: "In an oviduct (Fallopian tube)" },
        { fr: "Dans l'utérus", en: "In the uterus", whyFr: "L'utérus accueille l'embryon (nidation), la fécondation a lieu avant, dans la trompe.", whyEn: "The uterus receives the embryo (implantation); fertilisation happens earlier, in the tube." },
        { fr: "Dans l'ovaire", en: "In the ovary", whyFr: "L'ovaire produit l'ovule mais ne l'héberge pas lors de la fécondation.", whyEn: "The ovary produces the egg but does not host fertilisation." },
      ],
      ok: 0,
      sFr: ["L'ovule libéré par l'ovaire est capté par la trompe.", "La rencontre avec un spermatozoïde se fait dans la trompe ; l'embryon migre ensuite vers l'utérus."],
      sEn: ["The egg released by the ovary is caught by the tube.", "It meets a sperm cell in the tube; the embryo then moves to the uterus."],
    }),
    mcq({
      d: 2,
      fr: "Un vaccin protège parce qu'il :", en: "A vaccine protects because it:",
      c: [
        { fr: "prépare le système immunitaire à reconnaître un microbe", en: "trains the immune system to recognise a germ" },
        { fr: "tue directement les microbes déjà présents", en: "directly kills germs already present", whyFr: "C'est le rôle d'un antibiotique (contre les bactéries), pas d'un vaccin.", whyEn: "That is what an antibiotic does (against bacteria), not a vaccine." },
        { fr: "remplace les globules blancs", en: "replaces white blood cells", whyFr: "Le vaccin stimule les globules blancs, il ne les remplace pas.", whyEn: "A vaccine stimulates white blood cells; it does not replace them." },
      ],
      ok: 0,
      sFr: ["Le vaccin contient un microbe atténué ou un fragment inoffensif.", "L'organisme fabrique des anticorps et des cellules mémoire : au vrai contact, la réponse est rapide et forte."],
      sEn: ["A vaccine contains a weakened germ or a harmless fragment.", "The body makes antibodies and memory cells: on real contact, the response is fast and strong."],
    }),
    mcq({
      d: 2,
      fr: "Quel moyen protège à la fois des IST (dont le VIH) et d'une grossesse non désirée ?", en: "Which method protects against both STIs (including HIV) and unwanted pregnancy?",
      c: [
        { fr: "Le préservatif", en: "The condom" },
        { fr: "La pilule", en: "The pill", whyFr: "La pilule évite la grossesse mais ne protège pas des IST.", whyEn: "The pill prevents pregnancy but does not protect against STIs." },
        { fr: "Le calendrier", en: "The calendar method", whyFr: "Méthode peu fiable et sans protection contre les IST.", whyEn: "An unreliable method with no STI protection." },
      ],
      ok: 0,
      sFr: ["Le préservatif empêche le contact des liquides sexuels.", "Il est le seul moyen courant qui protège à la fois des IST et de la grossesse."],
      sEn: ["The condom prevents contact between sexual fluids.", "It is the only common method that protects against both STIs and pregnancy."],
    }),
  ]),

  topic("FR.LANGUE", "FR", "Langue française : grammaire et expression", "French language: grammar and writing", 2, [C4, C3, BEPC, "PROBATOIRE_A", "BAC_A"], [
    mcq({
      d: 1, diag: true,
      fr: "Choisis la phrase correctement orthographiée.", en: "Choose the correctly spelt French sentence.",
      c: [
        { fr: "Les mangues que j'ai achetées sont mûres." },
        { fr: "Les mangues que j'ai acheté sont mûres.", whyFr: "Avec avoir, le participe s'accorde avec le COD placé avant (« que » = les mangues, féminin pluriel).", whyEn: "With avoir, the participle agrees with a preceding direct object (que = les mangues, feminine plural)." },
        { fr: "Les mangues que j'ai achetés sont mûres.", whyFr: "« Mangues » est féminin : achetées, pas achetés.", whyEn: "Mangues is feminine: achetées, not achetés." },
      ],
      ok: 0,
      sFr: ["Le participe passé employé avec avoir s'accorde avec le COD s'il est placé avant le verbe.", "Le COD « que » reprend « les mangues » (féminin pluriel) : achetées."],
      sEn: ["A past participle used with avoir agrees with the direct object when it comes before the verb.", "The object que stands for les mangues (feminine plural): achetées."],
    }),
    mcq({
      d: 2,
      fr: "Dans « Il pleut, donc le match est reporté », le mot « donc » exprime :", en: "In « Il pleut, donc le match est reporté », the word donc expresses:",
      c: [{ fr: "la conséquence", en: "consequence" }, { fr: "la cause", en: "cause" }, { fr: "l'opposition", en: "contrast" }, { fr: "le but", en: "purpose" }],
      ok: 0,
      sFr: ["La pluie est la cause ; le report du match en est le résultat.", "« Donc » introduit ce résultat : c'est un connecteur de conséquence."],
      sEn: ["Rain is the cause; postponing the match is the result.", "Donc introduces that result: it is a connector of consequence."],
    }),
    essay({
      d: 3, points: 6,
      fr: "Rédaction (15 à 20 lignes) : raconte une journée de marché où un événement inattendu s'est produit. Ton récit sera au passé et comportera un dialogue.",
      en: "Essay (15 to 20 lines, in French): tell the story of a market day when something unexpected happened. Write in the past tense and include a dialogue.",
      rubric: [
        ["plan", "Mon récit a une situation initiale, un événement perturbateur, des péripéties et une fin.", "My story has a beginning, a disruptive event, developments and an ending.", 2],
        ["temps", "J'emploie correctement le passé simple et l'imparfait.", "I use the passé simple and imparfait correctly.", 1],
        ["dialogue", "Mon dialogue est ponctué (guillemets, tirets) et fait avancer l'histoire.", "My dialogue is punctuated (quotation marks, dashes) and moves the story on.", 1],
        ["langue", "Vocabulaire précis, phrases variées, peu de fautes d'orthographe.", "Precise vocabulary, varied sentences, few spelling mistakes.", 2],
      ],
      sFr: ["Plan conseillé : cadre (lieu, moment, personnages) à l'imparfait.", "Événement inattendu au passé simple (« Soudain… »), puis réactions et dialogue.", "Dénouement et courte réflexion finale ; relecture pour l'orthographe et les accords."],
      sEn: ["Suggested plan: setting (place, time, characters) in the imparfait.", "Unexpected event in the passé simple (« Soudain… »), then reactions and dialogue.", "Resolution and a short closing thought; proofread spelling and agreements."],
    }),
  ]),
];
