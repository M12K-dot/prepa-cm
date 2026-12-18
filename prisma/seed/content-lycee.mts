// Contenus 2nde, 1ère (Probatoire) et Terminale (BAC) hors notions de démonstration de content.mts.
// Exercices originaux, d'après docs/sources/programmes.md. 1 diagnostic + 2 entraînements par notion.
import type { TopicSeed } from "./content.mts";
import { essay, mcq, num, tf, topic } from "./kit.mts";

const P_SCI = ["PROBATOIRE_C", "PROBATOIRE_D", "PROBATOIRE_E", "PROBATOIRE_TI"];
const P_CE = ["PROBATOIRE_C", "PROBATOIRE_E"];
const S2 = "CL_2NDE", S1 = "CL_1ERE", TLE = "CL_TLE";

export const LYCEE_TOPICS: TopicSeed[] = [
  topic("MATH.SECOND_DEGRE", "MATH", "Équations du second degré", "Quadratic equations", 3, [S2, S1, ...P_SCI], [
    num({
      d: 1, diag: true,
      fr: "Calcule le discriminant Δ de x² − 5x + 6 = 0.", en: "Compute the discriminant Δ of x² − 5x + 6 = 0.",
      ans: 1,
      sFr: ["Δ = b² − 4ac avec a = 1, b = −5, c = 6.", "Δ = 25 − 24 = 1."],
      sEn: ["Δ = b² − 4ac with a = 1, b = −5, c = 6.", "Δ = 25 − 24 = 1."],
    }),
    mcq({
      d: 2,
      fr: "Quelles sont les solutions de 2x² − 3x − 2 = 0 ?", en: "What are the solutions of 2x² − 3x − 2 = 0?",
      c: ["x = 2 ou x = −1/2", "x = −2 ou x = 1/2", "x = 1 ou x = −2", { fr: "Pas de solution réelle", en: "No real solution", whyFr: "Δ = 9 + 16 = 25 > 0 : deux solutions.", whyEn: "Δ = 9 + 16 = 25 > 0: two solutions." }],
      ok: 0,
      sFr: ["Δ = (−3)² − 4 × 2 × (−2) = 9 + 16 = 25, √Δ = 5.", "x₁ = (3 + 5) / 4 = 2 et x₂ = (3 − 5) / 4 = −1/2."],
      sEn: ["Δ = (−3)² − 4 × 2 × (−2) = 9 + 16 = 25, √Δ = 5.", "x₁ = (3 + 5) / 4 = 2 and x₂ = (3 − 5) / 4 = −1/2."],
    }),
    num({
      d: 3,
      fr: "Pour quelle valeur de m l'équation x² + 4x + m = 0 a-t-elle une solution double ?", en: "For which value of m does x² + 4x + m = 0 have a repeated root?",
      ans: 4,
      sFr: ["Solution double ⇔ Δ = 0.", "Δ = 16 − 4m = 0, donc m = 4 (solution double x = −2)."],
      sEn: ["Repeated root ⇔ Δ = 0.", "Δ = 16 − 4m = 0, so m = 4 (repeated root x = −2)."],
    }),
  ]),

  topic("MATH.VECT_BARY", "MATH", "Vecteurs et barycentre", "Vectors and barycentres", 2, [S2, S1, ...P_CE], [
    num({
      d: 1, diag: true,
      fr: "A(1 ; 2) et B(5 ; −4). Quelle est l'abscisse du milieu I de [AB] ?", en: "A(1, 2) and B(5, −4). What is the x-coordinate of the midpoint I of [AB]?",
      ans: 3,
      sFr: ["x_I = (x_A + x_B) / 2.", "x_I = (1 + 5) / 2 = 3 (et y_I = −1)."],
      sEn: ["x_I = (x_A + x_B) / 2.", "x_I = (1 + 5) / 2 = 3 (and y_I = −1)."],
    }),
    num({
      d: 2,
      fr: "G est le barycentre de (A ; 1) et (B ; 3) avec A(0 ; 0) et B(8 ; 4). Calcule l'abscisse de G.", en: "G is the barycentre of (A, 1) and (B, 3) with A(0, 0) and B(8, 4). Compute the x-coordinate of G.",
      ans: 6,
      sFr: ["x_G = (1 × x_A + 3 × x_B) / (1 + 3).", "x_G = (0 + 24) / 4 = 6."],
      sEn: ["x_G = (1 × x_A + 3 × x_B) / (1 + 3).", "x_G = (0 + 24) / 4 = 6."],
    }),
    num({
      d: 2,
      fr: "Calcule la norme du vecteur u(3 ; −4).", en: "Compute the norm of the vector u(3, −4).",
      ans: 5,
      sFr: ["‖u‖ = √(x² + y²).", "‖u‖ = √(9 + 16) = √25 = 5."],
      sEn: ["‖u‖ = √(x² + y²).", "‖u‖ = √(9 + 16) = √25 = 5."],
    }),
  ]),

  topic("MATH.TRIGO", "MATH", "Trigonométrie", "Trigonometry", 2, [S2, S1, ...P_SCI], [
    mcq({
      d: 1, diag: true,
      fr: "Que vaut cos(π/3) ?", en: "What is cos(π/3)?",
      c: ["1/2", "√3/2", "√2/2", "0"],
      ok: 0,
      sFr: ["π/3 rad = 60°.", "Sur le cercle trigonométrique, cos 60° = 1/2."],
      sEn: ["π/3 rad = 60°.", "On the unit circle, cos 60° = 1/2."],
    }),
    num({
      d: 2,
      fr: "On sait que sin x = 0,6 et que x ∈ [0 ; π/2]. Calcule cos x.", en: "Given sin x = 0.6 and x ∈ [0, π/2], compute cos x.",
      ans: 0.8, tol: 0.001,
      sFr: ["cos² x + sin² x = 1, donc cos² x = 1 − 0,36 = 0,64.", "x ∈ [0 ; π/2] donc cos x ≥ 0 : cos x = 0,8."],
      sEn: ["cos² x + sin² x = 1, so cos² x = 1 − 0.36 = 0.64.", "x ∈ [0, π/2] so cos x ≥ 0: cos x = 0.8."],
    }),
    tf({
      d: 2,
      fr: "Vrai ou faux : pour tout réel x, cos(x + π) = −cos x.", en: "True or false: for every real x, cos(x + π) = −cos x.",
      ok: true,
      sFr: ["Ajouter π revient à prendre le point diamétralement opposé sur le cercle.", "Ses coordonnées sont opposées : cos(x + π) = −cos x. C'est vrai."],
      sEn: ["Adding π gives the diametrically opposite point on the circle.", "Its coordinates are opposite: cos(x + π) = −cos x. True."],
    }),
  ]),

  topic("MATH.PROD_SCAL", "MATH", "Produit scalaire", "Dot product", 2, [S1, ...P_CE], [
    num({
      d: 1, diag: true,
      fr: "Calcule le produit scalaire de u(2 ; 3) et v(4 ; −1).", en: "Compute the dot product of u(2, 3) and v(4, −1).",
      ans: 5,
      sFr: ["u · v = xx' + yy'.", "u · v = 2 × 4 + 3 × (−1) = 8 − 3 = 5."],
      sEn: ["u · v = xx' + yy'.", "u · v = 2 × 4 + 3 × (−1) = 8 − 3 = 5."],
    }),
    num({
      d: 2,
      fr: "Pour quelle valeur de a les vecteurs u(a ; 2) et v(3 ; −6) sont-ils orthogonaux ?", en: "For which value of a are u(a, 2) and v(3, −6) orthogonal?",
      ans: 4,
      sFr: ["Orthogonaux ⇔ u · v = 0.", "3a − 12 = 0, donc a = 4."],
      sEn: ["Orthogonal ⇔ u · v = 0.", "3a − 12 = 0, so a = 4."],
    }),
    num({
      d: 3,
      fr: "‖u‖ = 4, ‖v‖ = 5 et l'angle (u, v) mesure 60°. Calcule u · v.", en: "‖u‖ = 4, ‖v‖ = 5 and the angle (u, v) is 60°. Compute u · v.",
      ans: 10,
      sFr: ["u · v = ‖u‖ × ‖v‖ × cos(u, v).", "u · v = 4 × 5 × 1/2 = 10."],
      sEn: ["u · v = ‖u‖ × ‖v‖ × cos(u, v).", "u · v = 4 × 5 × 1/2 = 10."],
    }),
  ]),

  topic("MATH.DERIV1", "MATH", "Dérivées et sens de variation", "Derivatives and monotonicity", 3, [S1, ...P_SCI], [
    mcq({
      d: 1, diag: true,
      fr: "Quelle est la dérivée de f(x) = x³ − 4x + 1 ?", en: "What is the derivative of f(x) = x³ − 4x + 1?",
      c: ["3x² − 4", { fr: "3x² − 4x", whyFr: "La dérivée de −4x est −4, pas −4x.", whyEn: "The derivative of −4x is −4, not −4x." }, "x² − 4", { fr: "3x² − 4 + 1", whyFr: "La dérivée d'une constante est 0.", whyEn: "The derivative of a constant is 0." }],
      ok: 0,
      sFr: ["(xⁿ)' = n xⁿ⁻¹, (ax)' = a, (constante)' = 0.", "f'(x) = 3x² − 4."],
      sEn: ["(xⁿ)' = n xⁿ⁻¹, (ax)' = a, (constant)' = 0.", "f'(x) = 3x² − 4."],
    }),
    num({
      d: 2,
      fr: "f(x) = x² − 6x + 2. En quelle valeur de x f atteint-elle son minimum ?", en: "f(x) = x² − 6x + 2. At which x does f reach its minimum?",
      ans: 3,
      sFr: ["f'(x) = 2x − 6, qui s'annule en x = 3.", "f' < 0 avant 3 et f' > 0 après : f est minimale en x = 3."],
      sEn: ["f'(x) = 2x − 6, which is zero at x = 3.", "f' < 0 before 3 and f' > 0 after: f is minimal at x = 3."],
    }),
    num({
      d: 3,
      fr: "Donne le coefficient directeur de la tangente à la courbe de f(x) = x² + 1/x au point d'abscisse 1.", en: "Give the slope of the tangent to the curve of f(x) = x² + 1/x at x = 1.",
      ans: 1,
      sFr: ["f'(x) = 2x − 1/x².", "f'(1) = 2 − 1 = 1 : la tangente a pour coefficient directeur 1."],
      sEn: ["f'(x) = 2x − 1/x².", "f'(1) = 2 − 1 = 1: the tangent has slope 1."],
    }),
  ]),

  topic("MATH.SUITES1", "MATH", "Suites arithmétiques et géométriques", "Arithmetic and geometric sequences", 2, [S1, ...P_SCI, "PROBATOIRE_A", "BAC_A"], [
    num({
      d: 1, diag: true,
      fr: "(uₙ) est arithmétique avec u₀ = 4 et r = 5. Calcule u₁₀.", en: "(uₙ) is arithmetic with u₀ = 4 and r = 5. Compute u₁₀.",
      ans: 54,
      sFr: ["uₙ = u₀ + n r.", "u₁₀ = 4 + 10 × 5 = 54."],
      sEn: ["uₙ = u₀ + n r.", "u₁₀ = 4 + 10 × 5 = 54."],
    }),
    num({
      d: 2,
      fr: "Une tontine double la mise chaque mois : 1 000 F le 1er mois, 2 000 F le 2e, etc. Combien est versé au total sur 5 mois (en F) ?",
      en: "A savings scheme doubles the contribution each month: 1,000 F in month 1, 2,000 F in month 2, and so on. What is the total paid over 5 months (in F)?",
      ans: 31000,
      sFr: ["Suite géométrique de premier terme 1 000 et de raison 2.", "Somme = 1 000 × (2⁵ − 1) / (2 − 1) = 1 000 × 31 = 31 000 F."],
      sEn: ["Geometric sequence with first term 1,000 and ratio 2.", "Sum = 1,000 × (2⁵ − 1) / (2 − 1) = 1,000 × 31 = 31,000 F."],
    }),
    num({
      d: 2,
      fr: "Une population de 20 000 habitants augmente de 5 % par an. Combien d'habitants après 2 ans ?", en: "A town of 20,000 people grows by 5% a year. How many people after 2 years?",
      ans: 22050,
      sFr: ["Chaque année, on multiplie par 1,05 : suite géométrique de raison 1,05.", "20 000 × 1,05² = 20 000 × 1,1025 = 22 050."],
      sEn: ["Each year, multiply by 1.05: geometric sequence with ratio 1.05.", "20,000 × 1.05² = 20,000 × 1.1025 = 22,050."],
    }),
  ]),

  topic("MATH.DENOMBR", "MATH", "Dénombrement et probabilités simples", "Counting and basic probability", 2, [S1, ...P_SCI, "PROBATOIRE_A", "BAC_A", "CL_2NDE"], [
    num({
      d: 1, diag: true,
      fr: "De combien de façons peut-on choisir un délégué et un adjoint (deux personnes différentes) dans une classe de 30 élèves ?",
      en: "In how many ways can a class of 30 choose a representative and a deputy (two different people)?",
      ans: 870,
      sFr: ["L'ordre compte (délégué puis adjoint) : arrangements de 2 parmi 30.", "30 × 29 = 870."],
      sEn: ["Order matters (representative then deputy): arrangements of 2 out of 30.", "30 × 29 = 870."],
    }),
    num({
      d: 2,
      fr: "Combien de groupes de 3 élèves peut-on former dans une équipe de 6 ?", en: "How many groups of 3 students can be formed from a team of 6?",
      ans: 20,
      sFr: ["L'ordre ne compte pas : combinaisons C(6, 3).", "C(6, 3) = (6 × 5 × 4) / (3 × 2 × 1) = 20."],
      sEn: ["Order does not matter: combinations C(6, 3).", "C(6, 3) = (6 × 5 × 4) / (3 × 2 × 1) = 20."],
    }),
    num({
      d: 2,
      fr: "On lance deux dés équilibrés. Quelle est la probabilité d'obtenir une somme égale à 7 ? (fraction ou décimal)", en: "Two fair dice are rolled. What is the probability that the sum is 7? (fraction or decimal)",
      ans: 1 / 6, tol: 0.01,
      sFr: ["36 issues équiprobables.", "Somme 7 : (1;6), (2;5), (3;4), (4;3), (5;2), (6;1), soit 6 issues.", "p = 6/36 = 1/6."],
      sEn: ["36 equally likely outcomes.", "Sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1), i.e. 6 outcomes.", "p = 6/36 = 1/6."],
    }),
  ]),

  topic("PHY.CINEMATIQUE", "PHY", "Cinématique et forces", "Kinematics and forces", 2, [S2, ...P_SCI], [
    num({
      d: 1, diag: true,
      fr: "Une voiture passe de 0 à 20 m/s en 8 s, avec une accélération constante. Calcule cette accélération (en m/s²).", en: "A car goes from 0 to 20 m/s in 8 s with constant acceleration. Compute the acceleration (in m/s²).",
      ans: 2.5, tol: 0.001,
      sFr: ["a = Δv / Δt.", "a = 20 / 8 = 2,5 m/s²."],
      sEn: ["a = Δv / Δt.", "a = 20 / 8 = 2.5 m/s²."],
    }),
    num({
      d: 2,
      fr: "Quelle distance (en m) parcourt cette voiture pendant ces 8 s ?", en: "What distance (in m) does the car cover during those 8 s?",
      ans: 80,
      sFr: ["Mouvement uniformément accéléré depuis le repos : d = ½ a t².", "d = ½ × 2,5 × 64 = 80 m."],
      sEn: ["Uniformly accelerated motion from rest: d = ½ a t².", "d = ½ × 2.5 × 64 = 80 m."],
    }),
    mcq({
      d: 2,
      fr: "Un livre est posé immobile sur une table. Que peut-on dire des forces qui s'exercent sur lui ?", en: "A book lies still on a table. What can be said about the forces acting on it?",
      c: [
        { fr: "Le poids et la réaction de la table se compensent", en: "Its weight and the table's reaction cancel out" },
        { fr: "Aucune force ne s'exerce sur lui", en: "No force acts on it", whyFr: "Le poids s'exerce toujours ; il est compensé, pas absent.", whyEn: "Weight always acts; it is balanced, not absent." },
        { fr: "Le poids l'emporte sur la réaction", en: "Its weight is larger than the reaction", whyFr: "Le livre accélérerait alors vers le bas.", whyEn: "The book would then accelerate downwards." },
      ],
      ok: 0,
      sFr: ["Le livre est au repos : d'après le principe d'inertie, la somme des forces est nulle.", "Le poids (vers le bas) et la réaction de la table (vers le haut) ont même valeur."],
      sEn: ["The book is at rest: by the principle of inertia, the net force is zero.", "Weight (down) and the table's reaction (up) have the same size."],
    }),
  ]),

  topic("PHY.ENERGIE", "PHY", "Travail, énergie cinétique et potentielle", "Work, kinetic and potential energy", 2, [S1, ...P_SCI], [
    num({
      d: 1, diag: true,
      fr: "Calcule l'énergie cinétique (en J) d'une moto de 150 kg roulant à 10 m/s.", en: "Compute the kinetic energy (in J) of a 150 kg motorbike moving at 10 m/s.",
      ans: 7500,
      sFr: ["Ec = ½ m v².", "Ec = ½ × 150 × 100 = 7 500 J."],
      sEn: ["KE = ½ m v².", "KE = ½ × 150 × 100 = 7,500 J."],
    }),
    num({
      d: 2,
      fr: "Une mangue tombe d'une branche à 5 m de hauteur, sans frottement. Avec quelle vitesse (en m/s) touche-t-elle le sol ? g = 10 m/s².", en: "A mango falls from a branch 5 m high, with no friction. At what speed (in m/s) does it hit the ground? g = 10 m/s².",
      ans: 10,
      sFr: ["Conservation de l'énergie mécanique : m g h = ½ m v².", "v = √(2 g h) = √(2 × 10 × 5) = √100 = 10 m/s."],
      sEn: ["Conservation of mechanical energy: m g h = ½ m v².", "v = √(2 g h) = √(2 × 10 × 5) = √100 = 10 m/s."],
    }),
    num({
      d: 2,
      fr: "Un ouvrier pousse une brouette avec une force de 200 N, parallèle au déplacement, sur 15 m. Quel travail (en J) fournit-il ?", en: "A worker pushes a wheelbarrow with a 200 N force, parallel to the motion, over 15 m. How much work (in J) does he do?",
      ans: 3000,
      sFr: ["W = F × d × cos α, avec α = 0 donc cos α = 1.", "W = 200 × 15 = 3 000 J."],
      sEn: ["W = F × d × cos α, with α = 0 so cos α = 1.", "W = 200 × 15 = 3,000 J."],
    }),
  ]),

  topic("PHY.OPTIQUE", "PHY", "Optique : réflexion, réfraction, lentilles", "Optics: reflection, refraction, lenses", 1, [S2, "CL_3E"], [
    num({
      d: 1, diag: true,
      fr: "Un rayon arrive sur un miroir plan avec un angle d'incidence de 35°. Quel est l'angle de réflexion (en degrés) ?", en: "A ray hits a plane mirror at an angle of incidence of 35°. What is the angle of reflection (in degrees)?",
      ans: 35,
      sFr: ["Loi de la réflexion : angle de réflexion = angle d'incidence.", "Il vaut 35°."],
      sEn: ["Law of reflection: angle of reflection = angle of incidence.", "It is 35°."],
    }),
    num({
      d: 2,
      fr: "Une lentille convergente a une distance focale de 20 cm. Quelle est sa vergence (en dioptries) ?", en: "A converging lens has a focal length of 20 cm. What is its power (in dioptres)?",
      ans: 5,
      sFr: ["C = 1 / f avec f en mètres : f = 0,20 m.", "C = 1 / 0,20 = 5 δ."],
      sEn: ["P = 1 / f with f in metres: f = 0.20 m.", "P = 1 / 0.20 = 5 D."],
    }),
    mcq({
      d: 2,
      fr: "Un rayon passe de l'air (n = 1) dans l'eau (n = 1,33). Il :", en: "A ray passes from air (n = 1) into water (n = 1.33). It:",
      c: [
        { fr: "se rapproche de la normale", en: "bends towards the normal" },
        { fr: "s'écarte de la normale", en: "bends away from the normal", whyFr: "C'est le cas quand on passe vers un milieu moins réfringent.", whyEn: "That happens when going into a less refractive medium." },
        { fr: "n'est pas dévié", en: "is not deviated", whyFr: "Seul un rayon arrivant perpendiculairement n'est pas dévié.", whyEn: "Only a ray arriving perpendicularly is undeviated." },
      ],
      ok: 0,
      sFr: ["n₁ sin i₁ = n₂ sin i₂ avec n₂ > n₁.", "Donc sin i₂ < sin i₁ : le rayon se rapproche de la normale."],
      sEn: ["n₁ sin i₁ = n₂ sin i₂ with n₂ > n₁.", "So sin i₂ < sin i₁: the ray bends towards the normal."],
    }),
  ]),

  topic("PHY.NUCLEAIRE", "PHY", "Radioactivité", "Radioactivity", 1, [TLE, "BAC_C", "BAC_D", "BAC_E"], [
    num({
      d: 1, diag: true,
      fr: "Un échantillon radioactif a une demi-vie de 8 jours. Quelle fraction des noyaux reste-t-il après 24 jours ? (fraction ou décimal)", en: "A radioactive sample has a half-life of 8 days. What fraction of the nuclei remains after 24 days? (fraction or decimal)",
      ans: 0.125, tol: 0.001,
      sFr: ["24 jours = 3 demi-vies.", "Fraction restante = (1/2)³ = 1/8 = 0,125."],
      sEn: ["24 days = 3 half-lives.", "Remaining fraction = (1/2)³ = 1/8 = 0.125."],
    }),
    mcq({
      d: 2,
      fr: "Lors d'une désintégration α, le noyau père perd :", en: "In an alpha decay, the parent nucleus loses:",
      c: [
        { fr: "2 protons et 2 neutrons", en: "2 protons and 2 neutrons" },
        { fr: "1 électron", en: "1 electron", whyFr: "C'est l'émission β⁻ (un neutron devient proton).", whyEn: "That is β⁻ emission (a neutron becomes a proton)." },
        { fr: "seulement de l'énergie", en: "only energy", whyFr: "C'est l'émission γ, qui accompagne souvent les autres.", whyEn: "That is γ emission, which often accompanies the others." },
      ],
      ok: 0,
      sFr: ["La particule α est un noyau d'hélium ⁴₂He.", "Le noyau fils a donc A − 4 nucléons et Z − 2 protons."],
      sEn: ["An alpha particle is a helium nucleus ⁴₂He.", "The daughter nucleus therefore has A − 4 nucleons and Z − 2 protons."],
    }),
    num({
      d: 3,
      fr: "²³⁸₉₂U se désintègre par émission α. Quel est le numéro atomique Z du noyau fils ?", en: "²³⁸₉₂U decays by alpha emission. What is the atomic number Z of the daughter nucleus?",
      ans: 90,
      sFr: ["Conservation du nombre de charge : 92 = Z + 2.", "Z = 90 (thorium, A = 234)."],
      sEn: ["Conservation of charge number: 92 = Z + 2.", "Z = 90 (thorium, A = 234)."],
    }),
  ]),

  topic("CHI.MOLE", "CHI", "Mole, masse molaire et concentration", "Moles, molar mass and concentration", 2, [S2, ...P_SCI, "FMSB", "FASA"], [
    num({
      d: 1, diag: true,
      fr: "Calcule la masse molaire de l'eau H₂O (en g/mol). H = 1 ; O = 16.", en: "Compute the molar mass of water H₂O (in g/mol). H = 1; O = 16.",
      ans: 18,
      sFr: ["M(H₂O) = 2 × M(H) + M(O).", "M = 2 × 1 + 16 = 18 g/mol."],
      sEn: ["M(H₂O) = 2 × M(H) + M(O).", "M = 2 × 1 + 16 = 18 g/mol."],
    }),
    num({
      d: 2,
      fr: "Combien de moles y a-t-il dans 11,7 g de sel NaCl ? Na = 23 ; Cl = 35,5.", en: "How many moles are there in 11.7 g of salt NaCl? Na = 23; Cl = 35.5.",
      ans: 0.2, tol: 0.001,
      sFr: ["M(NaCl) = 23 + 35,5 = 58,5 g/mol.", "n = m / M = 11,7 / 58,5 = 0,2 mol."],
      sEn: ["M(NaCl) = 23 + 35.5 = 58.5 g/mol.", "n = m / M = 11.7 / 58.5 = 0.2 mol."],
    }),
    num({
      d: 2,
      fr: "On dissout 0,2 mol de NaCl dans de l'eau pour obtenir 500 mL de solution. Quelle est la concentration molaire (en mol/L) ?", en: "0.2 mol of NaCl is dissolved in water to make 500 mL of solution. What is the molar concentration (in mol/L)?",
      ans: 0.4, tol: 0.001,
      sFr: ["C = n / V avec V = 0,500 L.", "C = 0,2 / 0,5 = 0,4 mol/L."],
      sEn: ["C = n / V with V = 0.500 L.", "C = 0.2 / 0.5 = 0.4 mol/L."],
    }),
  ]),

  topic("CHI.ORGANIQUE", "CHI", "Chimie organique : hydrocarbures et fonctions", "Organic chemistry: hydrocarbons and functional groups", 2, [S1, TLE, "PROBATOIRE_C", "PROBATOIRE_D", "BAC_C", "BAC_D", "FMSB"], [
    mcq({
      d: 1, diag: true,
      fr: "Quelle est la formule brute du propane, un alcane à 3 atomes de carbone ?", en: "What is the molecular formula of propane, a 3-carbon alkane?",
      c: ["C₃H₈", { fr: "C₃H₆", whyFr: "C₃H₆ est le propène (une double liaison), de formule CₙH₂ₙ.", whyEn: "C₃H₆ is propene (one double bond), formula CₙH₂ₙ." }, "C₃H₄", "C₂H₆"],
      ok: 0,
      sFr: ["Les alcanes ont pour formule CₙH₂ₙ₊₂.", "Avec n = 3 : C₃H₈."],
      sEn: ["Alkanes have the formula CₙH₂ₙ₊₂.", "With n = 3: C₃H₈."],
    }),
    mcq({
      d: 2,
      fr: "Quel groupe caractéristique possède l'éthanol CH₃–CH₂–OH ?", en: "Which functional group does ethanol CH₃–CH₂–OH have?",
      c: [{ fr: "Hydroxyle (alcool)", en: "Hydroxyl (alcohol)" }, { fr: "Carboxyle (acide)", en: "Carboxyl (acid)" }, { fr: "Carbonyle (cétone)", en: "Carbonyl (ketone)" }, { fr: "Amine", en: "Amine" }],
      ok: 0,
      sFr: ["Le groupe –OH porté par un carbone tétraédrique est le groupe hydroxyle.", "L'éthanol est donc un alcool."],
      sEn: ["The –OH group on a tetrahedral carbon is the hydroxyl group.", "Ethanol is therefore an alcohol."],
    }),
    num({
      d: 3,
      fr: "Combustion complète du méthane : CH₄ + 2 O₂ → CO₂ + 2 H₂O. Combien de moles de dioxygène faut-il pour brûler 3 mol de méthane ?", en: "Complete combustion of methane: CH₄ + 2 O₂ → CO₂ + 2 H₂O. How many moles of oxygen are needed to burn 3 mol of methane?",
      ans: 6,
      sFr: ["D'après l'équation, 1 mol de CH₄ réagit avec 2 mol de O₂.", "Pour 3 mol de CH₄ : 3 × 2 = 6 mol de O₂."],
      sEn: ["From the equation, 1 mol of CH₄ reacts with 2 mol of O₂.", "For 3 mol of CH₄: 3 × 2 = 6 mol of O₂."],
    }),
  ]),

  topic("CHI.REDOX", "CHI", "Oxydoréduction", "Redox reactions", 1, [S1, ...P_SCI], [
    mcq({
      d: 1, diag: true,
      fr: "Dans la réaction Zn + Cu²⁺ → Zn²⁺ + Cu, quelle espèce est oxydée ?", en: "In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, which species is oxidised?",
      c: ["Zn", { fr: "Cu²⁺", whyFr: "Cu²⁺ gagne des électrons : il est réduit.", whyEn: "Cu²⁺ gains electrons: it is reduced." }, "Cu", "Zn²⁺"],
      ok: 0,
      sFr: ["Zn → Zn²⁺ + 2 e⁻ : le zinc perd des électrons.", "Perdre des électrons, c'est être oxydé : Zn est oxydé (c'est le réducteur)."],
      sEn: ["Zn → Zn²⁺ + 2 e⁻: zinc loses electrons.", "Losing electrons is oxidation: Zn is oxidised (it is the reducing agent)."],
    }),
    tf({
      d: 2,
      fr: "Vrai ou faux : un oxydant est une espèce capable de capter des électrons.", en: "True or false: an oxidising agent is a species able to gain electrons.",
      ok: true,
      sFr: ["Un oxydant capte des électrons ; un réducteur en cède.", "L'affirmation est vraie."],
      sEn: ["An oxidising agent gains electrons; a reducing agent gives them up.", "The statement is true."],
    }),
    num({
      d: 2,
      fr: "Dans la demi-équation Fe³⁺ + e⁻ → Fe²⁺, combien de moles d'électrons faut-il pour réduire 0,5 mol d'ions Fe³⁺ ?", en: "In the half-equation Fe³⁺ + e⁻ → Fe²⁺, how many moles of electrons are needed to reduce 0.5 mol of Fe³⁺?",
      ans: 0.5, tol: 0.001,
      sFr: ["Un électron par ion Fe³⁺.", "0,5 mol d'ions demandent 0,5 mol d'électrons."],
      sEn: ["One electron per Fe³⁺ ion.", "0.5 mol of ions need 0.5 mol of electrons."],
    }),
  ]),

  topic("SVT.CELLULE", "SVT", "La cellule et la photosynthèse", "The cell and photosynthesis", 2, [S2, "FASA"], [
    mcq({
      d: 1, diag: true,
      fr: "Quel organite est présent dans une cellule végétale chlorophyllienne mais absent d'une cellule animale ?", en: "Which organelle is found in a green plant cell but not in an animal cell?",
      c: [{ fr: "Le chloroplaste", en: "The chloroplast" }, { fr: "Le noyau", en: "The nucleus" }, { fr: "La mitochondrie", en: "The mitochondrion" }, { fr: "La membrane plasmique", en: "The cell membrane" }],
      ok: 0,
      sFr: ["Noyau, mitochondries et membrane existent dans les deux types de cellules.", "Le chloroplaste, siège de la photosynthèse, est propre aux cellules végétales chlorophylliennes."],
      sEn: ["The nucleus, mitochondria and membrane exist in both cell types.", "The chloroplast, where photosynthesis happens, is specific to green plant cells."],
    }),
    mcq({
      d: 2,
      fr: "Au cours de la photosynthèse, la plante absorbe :", en: "During photosynthesis, the plant takes in:",
      c: [
        { fr: "du CO₂ et de l'eau, et rejette du O₂", en: "CO₂ and water, and releases O₂" },
        { fr: "du O₂, et rejette du CO₂", en: "O₂, and releases CO₂", whyFr: "C'est la respiration, qui a lieu jour et nuit.", whyEn: "That is respiration, which happens day and night." },
        { fr: "du glucose, et rejette de l'eau", en: "glucose, and releases water", whyFr: "Le glucose est produit par la photosynthèse, pas absorbé.", whyEn: "Glucose is made by photosynthesis, not absorbed." },
      ],
      ok: 0,
      sFr: ["Bilan : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, grâce à l'énergie lumineuse.", "La plante absorbe CO₂ et eau, et rejette du dioxygène."],
      sEn: ["Overall: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, powered by light.", "The plant takes in CO₂ and water and releases oxygen."],
    }),
    tf({
      d: 1,
      fr: "Vrai ou faux : les plantes ne respirent que la nuit.", en: "True or false: plants only respire at night.",
      ok: false,
      sFr: ["La respiration a lieu en permanence, jour et nuit, dans toutes les cellules vivantes.", "Le jour, la photosynthèse la masque mais ne la remplace pas : c'est faux."],
      sEn: ["Respiration goes on all the time, day and night, in every living cell.", "In daylight, photosynthesis hides it but does not replace it: false."],
    }),
  ]),

  topic("SVT.IMMUNO", "SVT", "Immunologie", "Immunology", 2, [S1, TLE, "PROBATOIRE_D", "BAC_D", "FMSB"], [
    mcq({
      d: 1, diag: true,
      fr: "Quelles cellules produisent les anticorps ?", en: "Which cells produce antibodies?",
      c: [
        { fr: "Les plasmocytes (issus des lymphocytes B)", en: "Plasma cells (from B lymphocytes)" },
        { fr: "Les lymphocytes T cytotoxiques", en: "Cytotoxic T lymphocytes", whyFr: "Ils détruisent les cellules infectées, sans produire d'anticorps.", whyEn: "They destroy infected cells but do not make antibodies." },
        { fr: "Les globules rouges", en: "Red blood cells", whyFr: "Ils transportent le dioxygène.", whyEn: "They carry oxygen." },
      ],
      ok: 0,
      sFr: ["Activés par un antigène, les lymphocytes B se multiplient et se différencient en plasmocytes.", "Les plasmocytes sécrètent les anticorps spécifiques de cet antigène."],
      sEn: ["When activated by an antigen, B lymphocytes multiply and become plasma cells.", "Plasma cells secrete antibodies specific to that antigen."],
    }),
    mcq({
      d: 2,
      fr: "Le VIH affaiblit l'immunité surtout parce qu'il détruit :", en: "HIV weakens immunity mainly because it destroys:",
      c: [{ fr: "les lymphocytes T4 (CD4)", en: "T4 (CD4) lymphocytes" }, { fr: "les globules rouges", en: "red blood cells" }, { fr: "les plaquettes", en: "platelets" }],
      ok: 0,
      sFr: ["Les LT4 coordonnent les réponses immunitaires (ils activent LB et LT cytotoxiques).", "Leur destruction progressive laisse l'organisme sans défense face aux maladies opportunistes (SIDA)."],
      sEn: ["T4 cells coordinate immune responses (they activate B cells and cytotoxic T cells).", "Their gradual destruction leaves the body defenceless against opportunistic diseases (AIDS)."],
    }),
    essay({
      d: 3,
      fr: "Rédaction : compare la réponse immunitaire lors d'un premier contact avec un antigène et lors d'un second contact. Explique le principe de la vaccination.",
      en: "Essay: compare the immune response at a first contact with an antigen and at a second contact. Explain how vaccination works.",
      rubric: [
        ["primaire", "Je décris la réponse primaire : lente, faible, avec production de cellules mémoire.", "I describe the primary response: slow, weak, producing memory cells.", 1],
        ["secondaire", "Je décris la réponse secondaire : rapide, intense, durable.", "I describe the secondary response: fast, strong, long-lasting.", 1],
        ["vaccin", "J'explique que le vaccin provoque la réponse primaire sans la maladie.", "I explain that a vaccine triggers the primary response without the disease.", 1],
        ["redac", "Mon texte est structuré (introduction, développement, conclusion).", "My text is structured (introduction, body, conclusion).", 1],
      ],
      sFr: ["Premier contact : réponse primaire, délai de plusieurs jours, peu d'anticorps, formation de cellules mémoire.", "Second contact : les cellules mémoire réagissent vite ; beaucoup d'anticorps, en quelques jours.", "Le vaccin (antigène inoffensif) déclenche la réponse primaire : au vrai contact, la réponse secondaire protège."],
      sEn: ["First contact: primary response, several days' delay, few antibodies, memory cells formed.", "Second contact: memory cells react quickly; many antibodies within days.", "A vaccine (harmless antigen) triggers the primary response: on real contact, the secondary response protects."],
    }),
  ]),

  topic("SVT.GENETIQUE", "SVT", "Génétique et hérédité", "Genetics and heredity", 3, [TLE, "BAC_D", "FMSB", "FASA"], [
    num({
      d: 1, diag: true,
      fr: "On croise deux plantes hétérozygotes Aa (A dominant). Quel pourcentage des descendants présente le caractère récessif ?", en: "Two heterozygous plants Aa are crossed (A dominant). What percentage of the offspring show the recessive trait?",
      ans: 25,
      sFr: ["Échiquier de croisement : AA, Aa, Aa, aa.", "Seul aa montre le caractère récessif : 1 sur 4, soit 25 %."],
      sEn: ["Punnett square: AA, Aa, Aa, aa.", "Only aa shows the recessive trait: 1 in 4, i.e. 25%."],
    }),
    mcq({
      d: 2,
      fr: "Une cellule humaine possède 46 chromosomes. Combien en possède un spermatozoïde ?", en: "A human cell has 46 chromosomes. How many does a sperm cell have?",
      c: ["23", { fr: "46", whyFr: "La méiose divise par deux le nombre de chromosomes des gamètes.", whyEn: "Meiosis halves the number of chromosomes in gametes." }, "92", "22"],
      ok: 0,
      sFr: ["Les gamètes sont formés par méiose et sont haploïdes (n).", "n = 46 / 2 = 23 chromosomes."],
      sEn: ["Gametes are made by meiosis and are haploid (n).", "n = 46 / 2 = 23 chromosomes."],
    }),
    mcq({
      d: 3,
      fr: "Deux parents sains ont un enfant atteint d'une maladie génétique. L'allèle responsable est très probablement :", en: "Two healthy parents have a child with a genetic disease. The allele responsible is most likely:",
      c: [
        { fr: "récessif, et les deux parents sont porteurs", en: "recessive, and both parents are carriers" },
        { fr: "dominant", en: "dominant", whyFr: "Un parent au moins serait alors malade.", whyEn: "At least one parent would then be affected." },
        { fr: "absent chez les parents", en: "absent in the parents", whyFr: "L'enfant reçoit ses allèles de ses parents (hors mutation nouvelle, rare).", whyEn: "The child inherits alleles from the parents (apart from a rare new mutation)." },
      ],
      ok: 0,
      sFr: ["Les parents sont sains mais transmettent la maladie : ils portent l'allèle sans l'exprimer.", "L'allèle est donc récessif ; chaque parent est hétérozygote et l'enfant est homozygote récessif."],
      sEn: ["The parents are healthy but pass on the disease: they carry the allele without expressing it.", "So the allele is recessive; each parent is heterozygous and the child is homozygous recessive."],
    }),
  ]),

  topic("SVT.NERF", "SVT", "Système nerveux et message nerveux", "Nervous system and nerve impulses", 1, [S1, TLE, "PROBATOIRE_D", "BAC_D"], [
    mcq({
      d: 1, diag: true,
      fr: "Dans le réflexe rotulien (coup sur le genou), quel organe traite l'information ?", en: "In the knee-jerk reflex, which organ processes the information?",
      c: [{ fr: "La moelle épinière", en: "The spinal cord" }, { fr: "Le cerveau", en: "The brain", whyFr: "Un réflexe ne passe pas par le cerveau, d'où sa rapidité.", whyEn: "A reflex does not go through the brain, which is why it is fast." }, { fr: "Le muscle", en: "The muscle" }],
      ok: 0,
      sFr: ["Arc réflexe : récepteur → neurone sensitif → moelle épinière → neurone moteur → muscle.", "Le centre nerveux du réflexe rotulien est la moelle épinière."],
      sEn: ["Reflex arc: receptor → sensory neuron → spinal cord → motor neuron → muscle.", "The nerve centre of the knee-jerk reflex is the spinal cord."],
    }),
    mcq({
      d: 2,
      fr: "Au niveau d'une synapse, le message nerveux est transmis par :", en: "At a synapse, the nerve message is passed on by:",
      c: [{ fr: "un neurotransmetteur chimique", en: "a chemical neurotransmitter" }, { fr: "le sang", en: "the blood" }, { fr: "un contact direct des membranes", en: "direct contact between membranes" }],
      ok: 0,
      sFr: ["L'arrivée du potentiel d'action libère un neurotransmetteur (ex. acétylcholine) dans la fente synaptique.", "Il se fixe sur des récepteurs du neurone suivant et y déclenche un nouveau message."],
      sEn: ["The arriving action potential releases a neurotransmitter (e.g. acetylcholine) into the synaptic cleft.", "It binds to receptors on the next neuron and triggers a new message there."],
    }),
    num({
      d: 2,
      fr: "Un message nerveux se propage à 50 m/s le long d'un nerf de 1 m. Combien de millisecondes met-il ?", en: "A nerve impulse travels at 50 m/s along a 1 m nerve. How many milliseconds does it take?",
      ans: 20,
      sFr: ["t = d / v = 1 / 50 = 0,02 s.", "0,02 s = 20 ms."],
      sEn: ["t = d / v = 1 / 50 = 0.02 s.", "0.02 s = 20 ms."],
    }),
  ]),

  topic("INFO.ALGO", "INFO", "Algorithmique et programmation", "Algorithms and programming", 2, [S2, S1, TLE, "PROBATOIRE_TI", "BAC_TI"], [
    num({
      d: 1, diag: true,
      fr: "Après l'algorithme « x ← 3 ; y ← x + 2 ; x ← y × 2 », que vaut x ?", en: "After the algorithm « x ← 3; y ← x + 2; x ← y × 2 », what is x?",
      ans: 10,
      sFr: ["x = 3, puis y = 3 + 2 = 5.", "x reçoit y × 2 = 10."],
      sEn: ["x = 3, then y = 3 + 2 = 5.", "x becomes y × 2 = 10."],
    }),
    num({
      d: 2,
      fr: "Que vaut s après « s ← 0 ; pour i de 1 à 5 : s ← s + i » ?", en: "What is s after « s ← 0; for i from 1 to 5: s ← s + i »?",
      ans: 15,
      sFr: ["La boucle ajoute 1, 2, 3, 4 et 5 à s.", "s = 1 + 2 + 3 + 4 + 5 = 15."],
      sEn: ["The loop adds 1, 2, 3, 4 and 5 to s.", "s = 1 + 2 + 3 + 4 + 5 = 15."],
    }),
    num({
      d: 3,
      fr: "Écris 13 en binaire puis donne le nombre de chiffres « 1 » de cette écriture.", en: "Write 13 in binary, then give the number of « 1 » digits in it.",
      ans: 3,
      sFr: ["13 = 8 + 4 + 1 = 1×2³ + 1×2² + 0×2¹ + 1×2⁰.", "13 s'écrit 1101 en binaire : il contient trois chiffres 1."],
      sEn: ["13 = 8 + 4 + 1 = 1×2³ + 1×2² + 0×2¹ + 1×2⁰.", "13 is 1101 in binary: it has three 1 digits."],
    }),
  ]),

  topic("PHILO.METHODE", "PHILO", "Philosophie : notions et dissertation", "Philosophy: concepts and essay writing", 2, [TLE, "BAC_A", "BAC_C", "BAC_D", "BAC_E", "BAC_TI", "ENS_LETTRES"], [
    mcq({
      d: 1, diag: true,
      fr: "Dans une dissertation de philosophie, la problématique sert à :", en: "In a philosophy essay, the problem statement (problématique) is used to:",
      c: [
        { fr: "formuler la tension ou le paradoxe que soulève le sujet", en: "state the tension or paradox raised by the question" },
        { fr: "résumer la vie de l'auteur étudié", en: "summarise the life of the author studied", whyFr: "La biographie n'est pas l'objet de la dissertation.", whyEn: "Biography is not the purpose of the essay." },
        { fr: "donner directement la réponse au sujet", en: "give the answer to the question straight away", whyFr: "La réponse vient en conclusion, après l'examen des thèses.", whyEn: "The answer comes in the conclusion, after examining the positions." },
      ],
      ok: 0,
      sFr: ["L'introduction analyse les termes du sujet puis dégage un problème.", "La problématique pose ce problème sous forme de question, que le développement examine."],
      sEn: ["The introduction analyses the terms of the question and draws out a problem.", "The problématique states that problem as a question, which the body then examines."],
    }),
    mcq({
      d: 2,
      fr: "« Agir conformément au devoir, même contre son intérêt » relève surtout de quelle notion ?", en: "« Acting according to duty, even against one's interest » belongs mainly to which concept?",
      c: [{ fr: "La morale", en: "Morality" }, { fr: "L'art", en: "Art" }, { fr: "Le langage", en: "Language" }, { fr: "La technique", en: "Technology" }],
      ok: 0,
      sFr: ["Le devoir est une obligation que la conscience s'impose.", "C'est une question morale (par exemple chez Kant, l'action par devoir)."],
      sEn: ["Duty is an obligation imposed by one's conscience.", "It is a moral question (for example in Kant, acting from duty)."],
    }),
    essay({
      d: 3, points: 8,
      fr: "Dissertation (plan détaillé) : « Le travail n'est-il qu'une contrainte ? »", en: "Essay (detailed outline): « Is work nothing but a constraint? »",
      rubric: [
        ["intro", "Mon introduction définit « travail » et « contrainte » et pose une problématique.", "My introduction defines work and constraint and states a problem.", 2],
        ["these", "Une partie montre en quoi le travail est contrainte (nécessité, pénibilité, aliénation).", "One part shows how work is a constraint (necessity, hardship, alienation).", 2],
        ["antithese", "Une partie montre que le travail libère ou réalise l'homme (transformation de la nature, de soi, lien social).", "One part shows that work frees or fulfils people (shaping nature and oneself, social bonds).", 2],
        ["exemples", "Chaque argument s'appuie sur un exemple ou une référence, et je conclus en répondant au sujet.", "Each argument rests on an example or reference, and my conclusion answers the question.", 2],
      ],
      sFr: ["Introduction : le travail comme activité de transformation ; la contrainte comme ce qui s'impose à nous. Problème : subi ou choisi ?", "I. Le travail est d'abord une nécessité vitale et peut aliéner (travail répétitif, exploitation).", "II. Mais il transforme la nature et l'homme lui-même ; il donne une place dans la société.", "Conclusion : le travail est contrainte à l'origine, mais il peut devenir condition de liberté selon ses conditions."],
      sEn: ["Introduction: work as transforming activity; constraint as what is imposed on us. Problem: endured or chosen?", "I. Work is first a vital necessity and can alienate (repetitive work, exploitation).", "II. But it transforms nature and people themselves; it gives a place in society.", "Conclusion: work starts as a constraint but can become a condition of freedom, depending on its conditions."],
    }),
  ]),
];
