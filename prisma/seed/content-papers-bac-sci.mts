// Sujets type examen (kind PAPER) pour les séries scientifiques des BAC généraux (C, D, E, TI), matières scientifiques
// MATH, PHY, CHI, SVT, INFO. Objectif : offrir plusieurs sujets d'entraînement par couple matière × série (au moins
// trois), en complément de content-papers-sci.mts. Contenus 100 % originaux, bilingues (fr + en), contexte camerounais ;
// aucun énoncé d'annale réelle n'est recopié. Durées calculées par mockMinutes (format officiel BAC).
import { paper, type PaperSeed } from "./paper-kit.mts";
import { mcq, num, tf, essay } from "./kit.mts";
import { mockMinutes } from "./mock-format.mts";

// Grille des tâches de compétence : pertinence, maîtrise des concepts, cohérence et présentation.
const crit = (a: number, b: number, c: number): [string, string, string, number][] => [
  ["pertinence", "Pertinence : la réponse traite la tâche demandée", "Relevance: the answer addresses the task", a],
  ["concepts", "Maîtrise des concepts et exactitude des calculs", "Command of concepts and accurate calculations", b],
  ["coherence", "Cohérence et présentation", "Coherence and presentation", c],
];

export const PAPERS_BAC_SCI: PaperSeed[] = [
  // ═══════════════════════════════ BAC C ═══════════════════════════════
  // ───────────────────────────── BAC C – Mathématiques, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_c-math-3",
    exam: "BAC_C",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Mathématiques, sujet type n° 3",
    titleEn: "Baccalaureate C – Mathematics, model paper no. 3",
    durationMin: mockMinutes("BAC_C", "MATH", 9, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "MATH.DERIVATION",
            titleFr: "Exercice 1 – Étude de fonction (4 points)",
            titleEn: "Exercise 1 – Study of a function (4 marks)",
            stemFr: "On considère la fonction f définie sur ℝ par f(x) = 2x³ − 3x² − 12x + 5.",
            stemEn: "Consider the function f defined on ℝ by f(x) = 2x³ − 3x² − 12x + 5.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Résolvez f ′(x) = 0 et donnez la plus grande solution.", en: "1° Solve f ′(x) = 0 and give the larger solution.", ans: 2, sFr: ["f ′(x) = 6x² − 6x − 12 = 6(x² − x − 2) = 6(x − 2)(x + 1).", "Les solutions sont −1 et 2 ; la plus grande est 2."], sEn: ["f ′(x) = 6x² − 6x − 12 = 6(x² − x − 2) = 6(x − 2)(x + 1).", "The solutions are −1 and 2; the larger is 2."] }),
              mcq({ d: 2, points: 1, fr: "2° Quel est le sens de variation de f sur ]−1 ; 2[ ?", en: "2° How does f vary on ]−1; 2[?", c: [{ fr: "Décroissante", en: "Decreasing" }, { fr: "Croissante", en: "Increasing" }, { fr: "Constante", en: "Constant" }, { fr: "Non monotone", en: "Not monotonic" }], ok: 0, sFr: ["Sur ]−1 ; 2[, (x − 2)(x + 1) < 0 donc f ′(x) < 0.", "f est donc décroissante sur cet intervalle."], sEn: ["On ]−1; 2[, (x − 2)(x + 1) < 0 so f ′(x) < 0.", "Hence f is decreasing on this interval."] }),
              num({ d: 2, points: 1, fr: "3° Calculez le minimum local de f (valeur f(2)).", en: "3° Compute the local minimum of f (the value f(2)).", ans: -15, sFr: ["f(2) = 2·8 − 3·4 − 24 + 5 = 16 − 12 − 24 + 5.", "f(2) = −15."], sEn: ["f(2) = 2·8 − 3·4 − 24 + 5 = 16 − 12 − 24 + 5.", "f(2) = −15."] }),
              tf({ d: 2, points: 1, fr: "4° Vrai ou faux : f admet un maximum local égal à 12 en x = −1.", en: "4° True or false: f has a local maximum equal to 12 at x = −1.", ok: true, sFr: ["f(−1) = −2 − 3 + 12 + 5 = 12 et f ′ change de + à − en −1.", "C'est bien un maximum local égal à 12 : vrai."], sEn: ["f(−1) = −2 − 3 + 12 + 5 = 12 and f ′ changes from + to − at −1.", "It is a local maximum equal to 12: true."] }),
            ],
          },
          {
            topic: "MATH.PROBA",
            titleFr: "Exercice 2 – Probabilités (4 points)",
            titleEn: "Exercise 2 – Probability (4 marks)",
            stemFr: "Une urne contient 4 boules vertes et 6 boules rouges, indiscernables au toucher. On tire simultanément 3 boules de l'urne.",
            stemEn: "An urn holds 4 green balls and 6 red balls, indistinguishable by touch. Three balls are drawn simultaneously from the urn.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Combien de tirages de 3 boules sont possibles ?", en: "1° How many draws of 3 balls are possible?", ans: 120, sFr: ["C(10 ; 3) = (10·9·8)/(3·2·1) = 720/6.", "Il y a 120 tirages possibles."], sEn: ["C(10; 3) = (10·9·8)/(3·2·1) = 720/6.", "There are 120 possible draws."] }),
              num({ d: 2, points: 1.5, fr: "2° Probabilité d'obtenir exactement 2 boules vertes (à 10⁻³ près).", en: "2° Probability of getting exactly 2 green balls (to 10⁻³).", ans: 0.3, tol: 0.001, sFr: ["C(4 ; 2)·C(6 ; 1) = 6 × 6 = 36 tirages favorables.", "p = 36/120 = 0,3."], sEn: ["C(4; 2)·C(6; 1) = 6 × 6 = 36 favourable draws.", "p = 36/120 = 0.3."] }),
              num({ d: 2, points: 1.5, fr: "3° Probabilité d'obtenir au moins une boule verte (à 10⁻³ près).", en: "3° Probability of getting at least one green ball (to 10⁻³).", ans: 0.833, tol: 0.001, sFr: ["P(aucune verte) = C(6 ; 3)/120 = 20/120 = 1/6.", "P(au moins une) = 1 − 1/6 = 5/6 ≈ 0,833."], sEn: ["P(no green) = C(6; 3)/120 = 20/120 = 1/6.", "P(at least one) = 1 − 1/6 = 5/6 ≈ 0.833."] }),
            ],
          },
          {
            topic: "MATH.SUITES",
            titleFr: "Exercice 3 – Suites numériques (5 points)",
            titleEn: "Exercise 3 – Sequences (5 marks)",
            stemFr: "Soit (uₙ) la suite définie par u₀ = 5 et uₙ₊₁ = 3uₙ − 4 pour tout entier naturel n. On pose vₙ = uₙ − 2.",
            stemEn: "Let (uₙ) be defined by u₀ = 5 and uₙ₊₁ = 3uₙ − 4 for every natural number n. Let vₙ = uₙ − 2.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez u₁.", en: "1° Compute u₁.", ans: 11, sFr: ["u₁ = 3 × 5 − 4 = 15 − 4.", "u₁ = 11."], sEn: ["u₁ = 3 × 5 − 4 = 15 − 4.", "u₁ = 11."] }),
              num({ d: 2, points: 1, fr: "2° La suite (vₙ) est géométrique. Donnez sa raison.", en: "2° The sequence (vₙ) is geometric. Give its common ratio.", ans: 3, sFr: ["vₙ₊₁ = uₙ₊₁ − 2 = 3uₙ − 6 = 3(uₙ − 2) = 3vₙ.", "La raison est 3."], sEn: ["vₙ₊₁ = uₙ₊₁ − 2 = 3uₙ − 6 = 3(uₙ − 2) = 3vₙ.", "The ratio is 3."] }),
              num({ d: 2, points: 1.5, fr: "3° On admet que vₙ = 3ⁿ⁺¹. Calculez u₅.", en: "3° We admit that vₙ = 3ⁿ⁺¹. Compute u₅.", ans: 731, sFr: ["v₀ = u₀ − 2 = 3 donc vₙ = 3 × 3ⁿ = 3ⁿ⁺¹.", "u₅ = v₅ + 2 = 3⁶ + 2 = 729 + 2 = 731."], sEn: ["v₀ = u₀ − 2 = 3 so vₙ = 3 × 3ⁿ = 3ⁿ⁺¹.", "u₅ = v₅ + 2 = 3⁶ + 2 = 729 + 2 = 731."] }),
              num({ d: 3, points: 1.5, fr: "4° Avec vₙ = 3ⁿ⁺¹, calculez S = u₀ + u₁ + u₂ + u₃ + u₄.", en: "4° With vₙ = 3ⁿ⁺¹, compute S = u₀ + u₁ + u₂ + u₃ + u₄.", ans: 373, sFr: ["S = (v₀ + … + v₄) + 5 × 2 ; v₀ + … + v₄ = 3 + 9 + 27 + 81 + 243 = 363.", "S = 363 + 10 = 373."], sEn: ["S = (v₀ + … + v₄) + 5 × 2; v₀ + … + v₄ = 3 + 9 + 27 + 81 + 243 = 363.", "S = 363 + 10 = 373."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.LN",
            titleFr: "Situation – Le bénéfice d'une coopérative de cacao à Mbalmayo (7 points)",
            titleEn: "Situation – The profit of a cocoa cooperative in Mbalmayo (7 marks)",
            stemFr: "Une coopérative de Mbalmayo estime que son bénéfice, en millions de FCFA, pour x tonnes de cacao vendues (0 ≤ x ≤ 30) est B(x) = 20 ln(x + 1) − 2x. Le gérant cherche la quantité qui rend le bénéfice maximal.",
            stemEn: "A cooperative in Mbalmayo estimates its profit, in millions of FCFA, for x tonnes of cocoa sold (0 ≤ x ≤ 30) as B(x) = 20 ln(x + 1) − 2x. The manager looks for the quantity that maximises the profit.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : déterminez la quantité x qui annule B ′(x).", en: "Task 1: find the quantity x for which B ′(x) = 0.", ans: 9, sFr: ["B ′(x) = 20/(x + 1) − 2.", "B ′(x) = 0 ⇔ x + 1 = 10 ⇔ x = 9 tonnes."], sEn: ["B ′(x) = 20/(x + 1) − 2.", "B ′(x) = 0 ⇔ x + 1 = 10 ⇔ x = 9 tonnes."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez le bénéfice maximal B(9), en millions de FCFA (à 0,05 près).", en: "Task 2: compute the maximum profit B(9), in millions of FCFA (to 0.05).", ans: 28.05, tol: 0.05, sFr: ["B(9) = 20 ln(10) − 18.", "B(9) ≈ 20 × 2,302 6 − 18 ≈ 28,05 millions de FCFA."], sEn: ["B(9) = 20 ln(10) − 18.", "B(9) ≈ 20 × 2.302 6 − 18 ≈ 28.05 million FCFA."] }),
              essay({ d: 2, fr: "Tâche 3 : la coopérative peut-elle vendre 20 tonnes sans faire de perte ? Justifiez par un calcul et conseillez le gérant.", en: "Task 3: can the cooperative sell 20 tonnes without a loss? Justify with a calculation and advise the manager.", rubric: crit(1, 1, 0.5), sFr: ["B(20) = 20 ln(21) − 40 ≈ 20 × 3,044 5 − 40 ≈ 20,89 > 0 : il n'y a pas de perte.", "Mais 20,89 < 28,05 : le bénéfice y est plus faible qu'en x = 9.", "Conseil : vendre environ 9 tonnes pour maximiser le bénéfice."], sEn: ["B(20) = 20 ln(21) − 40 ≈ 20 × 3.044 5 − 40 ≈ 20.89 > 0: there is no loss.", "But 20.89 < 28.05: the profit there is lower than at x = 9.", "Advice: sell about 9 tonnes to maximise the profit."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Physique, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_c-phy-2",
    exam: "BAC_C",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Physique, sujet type n° 2",
    titleEn: "Baccalaureate C – Physics, model paper no. 2",
    durationMin: mockMinutes("BAC_C", "PHY", 9, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "PHY.MECANIQUE",
            titleFr: "Exercice 1 – Mouvement d'un projectile (5 points)",
            titleEn: "Exercise 1 – Projectile motion (5 marks)",
            stemFr: "Depuis le bord d'une table de hauteur h = 1,25 m, un élève lance une bille horizontalement avec une vitesse v₀ = 3 m/s. On prend g = 10 m/s² et on néglige les frottements.",
            stemEn: "From the edge of a table of height h = 1.25 m, a student throws a marble horizontally at speed v₀ = 3 m/s. Take g = 10 m/s² and neglect friction.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez la durée de chute de la bille, en secondes.", en: "1° Compute the fall time of the marble, in seconds.", ans: 0.5, sFr: ["h = ½ g t² ⇒ t = √(2h/g) = √(2 × 1,25/10).", "t = √0,25 = 0,5 s."], sEn: ["h = ½ g t² ⇒ t = √(2h/g) = √(2 × 1.25/10).", "t = √0.25 = 0.5 s."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez la portée horizontale, en mètres.", en: "2° Compute the horizontal range, in metres.", ans: 1.5, sFr: ["x = v₀ t = 3 × 0,5.", "x = 1,5 m."], sEn: ["x = v₀ t = 3 × 0.5.", "x = 1.5 m."] }),
              num({ d: 2, points: 2, fr: "3° Calculez la vitesse verticale à l'instant de l'impact, en m/s.", en: "3° Compute the vertical speed at the instant of impact, in m/s.", ans: 5, sFr: ["v_y = g t = 10 × 0,5.", "v_y = 5 m/s."], sEn: ["v_y = g t = 10 × 0.5.", "v_y = 5 m/s."] }),
            ],
          },
          {
            topic: "FS.PHY.ALTERNATIF",
            titleFr: "Exercice 2 – Courant alternatif (5 points)",
            titleEn: "Exercise 2 – Alternating current (5 marks)",
            stemFr: "Un dipôle (R, L) série est alimenté par une tension sinusoïdale de fréquence f = 50 Hz. On donne L = 0,1 H et R = 20 Ω. On prend π ≈ 3,14.",
            stemEn: "A series (R, L) dipole is supplied by a sinusoidal voltage of frequency f = 50 Hz. Take L = 0.1 H and R = 20 Ω, with π ≈ 3.14.",
            questions: [
              num({ d: 1, points: 1, fr: "1° Calculez la période T de la tension, en secondes.", en: "1° Compute the period T of the voltage, in seconds.", ans: 0.02, sFr: ["T = 1/f = 1/50.", "T = 0,02 s."], sEn: ["T = 1/f = 1/50.", "T = 0.02 s."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la pulsation ω, en rad/s.", en: "2° Compute the angular frequency ω, in rad/s.", ans: 314, tol: 1, sFr: ["ω = 2πf = 2 × 3,14 × 50.", "ω = 314 rad/s."], sEn: ["ω = 2πf = 2 × 3.14 × 50.", "ω = 314 rad/s."] }),
              num({ d: 2, points: 2, fr: "3° Calculez la réactance inductive L·ω, en ohms (à 0,1 près).", en: "3° Compute the inductive reactance L·ω, in ohms (to 0.1).", ans: 31.4, tol: 0.1, sFr: ["X_L = L ω = 0,1 × 314.", "X_L = 31,4 Ω."], sEn: ["X_L = L ω = 0.1 × 314.", "X_L = 31.4 Ω."] }),
            ],
          },
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Exercice 3 – Désintégration radioactive (4 points)",
            titleEn: "Exercise 3 – Radioactive decay (4 marks)",
            stemFr: "Un échantillon contient un noyau radioactif de demi-vie T = 8 jours. À l'instant t = 0, l'activité vaut A₀ = 400 Bq.",
            stemEn: "A sample contains a radioactive nucleus with half-life T = 8 days. At t = 0, its activity is A₀ = 400 Bq.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Quelle est l'activité après 16 jours, en Bq ?", en: "1° What is the activity after 16 days, in Bq?", ans: 100, sFr: ["16 jours = 2 demi-vies, donc A = A₀/2² = 400/4.", "A = 100 Bq."], sEn: ["16 days = 2 half-lives, so A = A₀/2² = 400/4.", "A = 100 Bq."] }),
              num({ d: 2, points: 1.5, fr: "2° Combien de demi-vies faut-il pour que l'activité atteigne 25 Bq ?", en: "2° How many half-lives are needed for the activity to reach 25 Bq?", ans: 4, sFr: ["A₀/2ⁿ = 25 ⇔ 2ⁿ = 400/25 = 16.", "2⁴ = 16, donc n = 4 demi-vies."], sEn: ["A₀/2ⁿ = 25 ⇔ 2ⁿ = 400/25 = 16.", "2⁴ = 16, so n = 4 half-lives."] }),
              tf({ d: 2, points: 1, fr: "3° Vrai ou faux : la constante radioactive λ vérifie λ = ln(2)/T.", en: "3° True or false: the decay constant λ satisfies λ = ln(2)/T.", ok: true, sFr: ["Par définition de la demi-vie, N₀ e^(−λT) = N₀/2.", "Donc λT = ln 2 et λ = ln(2)/T : vrai."], sEn: ["By definition of half-life, N₀ e^(−λT) = N₀/2.", "So λT = ln 2 and λ = ln(2)/T: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "FS.PHY.GRAVITATION",
            titleFr: "Situation – Un satellite de télécommunications pour le Cameroun (6 points)",
            titleEn: "Situation – A telecommunications satellite for Cameroon (6 marks)",
            stemFr: "Un satellite décrit une orbite circulaire autour de la Terre à l'altitude h. On donne la constante G = 6,67 × 10⁻¹¹ S.I., la masse de la Terre M = 6,0 × 10²⁴ kg et son rayon R = 6 400 km. Un ingénieur de Yaoundé veut vérifier la période d'un satellite placé à h = 600 km.",
            stemEn: "A satellite follows a circular orbit around the Earth at altitude h. Take G = 6.67 × 10⁻¹¹ SI, the Earth's mass M = 6.0 × 10²⁴ kg and radius R = 6,400 km. An engineer in Yaoundé wants to check the period of a satellite at h = 600 km.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez le rayon r de l'orbite, en mètres.", en: "Task 1: compute the orbit radius r, in metres.", ans: 7000000, sFr: ["r = R + h = 6 400 + 600 = 7 000 km.", "r = 7 000 × 10³ = 7,0 × 10⁶ m."], sEn: ["r = R + h = 6,400 + 600 = 7,000 km.", "r = 7,000 × 10³ = 7.0 × 10⁶ m."] }),
              num({ d: 3, points: 2, fr: "Tâche 2 : calculez la vitesse orbitale v = √(GM/r), en km/s (à 0,1 près).", en: "Task 2: compute the orbital speed v = √(GM/r), in km/s (to 0.1).", ans: 7.6, tol: 0.2, sFr: ["GM/r = 6,67×10⁻¹¹ × 6,0×10²⁴ / 7,0×10⁶ ≈ 5,72×10⁷.", "v = √(5,72×10⁷) ≈ 7 560 m/s ≈ 7,6 km/s."], sEn: ["GM/r = 6.67×10⁻¹¹ × 6.0×10²⁴ / 7.0×10⁶ ≈ 5.72×10⁷.", "v = √(5.72×10⁷) ≈ 7,560 m/s ≈ 7.6 km/s."] }),
              essay({ d: 2, fr: "Tâche 3 : un satellite géostationnaire doit avoir une période de 24 h. Celui placé à 600 km convient-il pour une diffusion fixe sur le Cameroun ? Argumentez.", en: "Task 3: a geostationary satellite must have a 24 h period. Is the one at 600 km suitable for fixed broadcasting over Cameroon? Argue.", rubric: crit(1, 0.5, 0), sFr: ["À 600 km, la période T = 2πr/v ≈ 2 × 3,14 × 7,0×10⁶ / 7 560 ≈ 5 800 s ≈ 1,6 h, bien loin de 24 h.", "Un satellite géostationnaire est à environ 36 000 km d'altitude.", "Conclusion : le satellite à 600 km n'est pas géostationnaire ; il défile dans le ciel et ne convient pas à une antenne fixe."], sEn: ["At 600 km, T = 2πr/v ≈ 2 × 3.14 × 7.0×10⁶ / 7,560 ≈ 5,800 s ≈ 1.6 h, far from 24 h.", "A geostationary satellite sits at about 36,000 km altitude.", "Conclusion: the 600 km satellite is not geostationary; it moves across the sky and is unsuitable for a fixed dish."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Physique, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_c-phy-3",
    exam: "BAC_C",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Physique, sujet type n° 3",
    titleEn: "Baccalaureate C – Physics, model paper no. 3",
    durationMin: mockMinutes("BAC_C", "PHY", 9, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Exercice 1 – Dipôle RC (5 points)",
            titleEn: "Exercise 1 – RC dipole (5 marks)",
            stemFr: "On charge un condensateur de capacité C = 100 μF à travers un conducteur ohmique R = 2 kΩ, sous une tension continue E = 12 V. On note τ la constante de temps du circuit.",
            stemEn: "A capacitor of capacitance C = 100 μF is charged through a resistor R = 2 kΩ under a constant voltage E = 12 V. Let τ be the circuit time constant.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez la constante de temps τ = RC, en secondes.", en: "1° Compute the time constant τ = RC, in seconds.", ans: 0.2, sFr: ["τ = R C = 2 000 × 100×10⁻⁶.", "τ = 0,2 s."], sEn: ["τ = R C = 2,000 × 100×10⁻⁶.", "τ = 0.2 s."] }),
              num({ d: 2, points: 2, fr: "2° Quelle est la charge finale du condensateur Q = C·E, en coulombs ?", en: "2° What is the final charge Q = C·E of the capacitor, in coulombs?", ans: 0.0012, tol: 0.00001, sFr: ["Q = C E = 100×10⁻⁶ × 12.", "Q = 1,2×10⁻³ C."], sEn: ["Q = C E = 100×10⁻⁶ × 12.", "Q = 1.2×10⁻³ C."] }),
              mcq({ d: 2, points: 1.5, fr: "3° Au bout d'une durée égale à 5τ, on considère que le condensateur est :", en: "3° After a time equal to 5τ, the capacitor is considered to be:", c: [{ fr: "Pratiquement chargé", en: "Practically charged" }, { fr: "À la moitié de sa charge", en: "At half its charge" }, { fr: "Déchargé", en: "Discharged" }, { fr: "À 37 % de sa charge", en: "At 37% of its charge" }], ok: 0, sFr: ["u_C(t) = E(1 − e^(−t/τ)) ; en t = 5τ, e⁻⁵ ≈ 0,007.", "u_C ≈ 0,993 E : le condensateur est pratiquement chargé."], sEn: ["u_C(t) = E(1 − e^(−t/τ)); at t = 5τ, e⁻⁵ ≈ 0.007.", "u_C ≈ 0.993 E: the capacitor is practically charged."] }),
            ],
          },
          {
            topic: "FS.PHY.OSC_MECA",
            titleFr: "Exercice 2 – Oscillateur mécanique (5 points)",
            titleEn: "Exercise 2 – Mechanical oscillator (5 marks)",
            stemFr: "Un solide de masse m = 0,2 kg est accroché à un ressort de raideur k = 20 N/m et oscille sans frottement sur un plan horizontal. On prend π ≈ 3,14.",
            stemEn: "A body of mass m = 0.2 kg is attached to a spring of stiffness k = 20 N/m and oscillates without friction on a horizontal plane. Take π ≈ 3.14.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la pulsation propre ω₀ = √(k/m), en rad/s.", en: "1° Compute the natural angular frequency ω₀ = √(k/m), in rad/s.", ans: 10, sFr: ["ω₀ = √(20/0,2) = √100.", "ω₀ = 10 rad/s."], sEn: ["ω₀ = √(20/0.2) = √100.", "ω₀ = 10 rad/s."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la période propre T₀ = 2π/ω₀, en secondes (à 0,01 près).", en: "2° Compute the natural period T₀ = 2π/ω₀, in seconds (to 0.01).", ans: 0.63, tol: 0.01, sFr: ["T₀ = 2π/ω₀ = 2 × 3,14 / 10.", "T₀ ≈ 0,63 s."], sEn: ["T₀ = 2π/ω₀ = 2 × 3.14 / 10.", "T₀ ≈ 0.63 s."] }),
              tf({ d: 2, points: 1, fr: "3° Vrai ou faux : si l'on multiplie la masse par 4, la période double.", en: "3° True or false: multiplying the mass by 4 doubles the period.", ok: true, sFr: ["T₀ = 2π√(m/k) ; avec 4m, T₀ est multipliée par √4 = 2.", "La période double : vrai."], sEn: ["T₀ = 2π√(m/k); with 4m, T₀ is multiplied by √4 = 2.", "The period doubles: true."] }),
            ],
          },
          {
            topic: "FS.PHY.PHOTON",
            titleFr: "Exercice 3 – Effet photoélectrique (4 points)",
            titleEn: "Exercise 3 – Photoelectric effect (4 marks)",
            stemFr: "Une cellule photoélectrique au césium a une énergie d'extraction W₀ = 3,0×10⁻¹⁹ J. On éclaire la cathode avec une lumière dont les photons ont une énergie E = 5,0×10⁻¹⁹ J. On donne h = 6,6×10⁻³⁴ J·s.",
            stemEn: "A caesium photocell has a work function W₀ = 3.0×10⁻¹⁹ J. The cathode is lit with light whose photons carry energy E = 5.0×10⁻¹⁹ J. Take h = 6.6×10⁻³⁴ J·s.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez l'énergie cinétique maximale des électrons émis, en J.", en: "1° Compute the maximum kinetic energy of the emitted electrons, in J.", ans: 2e-19, tol: 1e-21, sFr: ["E_c = E − W₀ = 5,0×10⁻¹⁹ − 3,0×10⁻¹⁹.", "E_c = 2,0×10⁻¹⁹ J."], sEn: ["E_c = E − W₀ = 5.0×10⁻¹⁹ − 3.0×10⁻¹⁹.", "E_c = 2.0×10⁻¹⁹ J."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la fréquence seuil ν₀ = W₀/h, en Hz (à 10¹² près).", en: "2° Compute the threshold frequency ν₀ = W₀/h, in Hz (to 10¹²).", ans: 4.5e14, tol: 1e13, sFr: ["ν₀ = W₀/h = 3,0×10⁻¹⁹ / 6,6×10⁻³⁴.", "ν₀ ≈ 4,5×10¹⁴ Hz."], sEn: ["ν₀ = W₀/h = 3.0×10⁻¹⁹ / 6.6×10⁻³⁴.", "ν₀ ≈ 4.5×10¹⁴ Hz."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Situation – L'onduleur d'un cybercafé à Bafoussam (6 points)",
            titleEn: "Situation – The inverter of a cybercafé in Bafoussam (6 marks)",
            stemFr: "Un cybercafé de Bafoussam utilise une batterie de 12 V couplée à un onduleur. Les ordinateurs consomment une puissance totale P = 480 W. La batterie stocke une énergie de 1 200 Wh. Le gérant veut savoir combien de temps il peut travailler pendant une coupure.",
            stemEn: "A cybercafé in Bafoussam uses a 12 V battery with an inverter. The computers draw a total power P = 480 W. The battery stores 1,200 Wh of energy. The manager wants to know how long he can work during an outage.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez l'autonomie théorique de la batterie, en heures.", en: "Task 1: compute the theoretical battery autonomy, in hours.", ans: 2.5, sFr: ["Autonomie = énergie / puissance = 1 200 / 480.", "Autonomie = 2,5 h."], sEn: ["Autonomy = energy / power = 1,200 / 480.", "Autonomy = 2.5 h."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez le courant débité par la batterie I = P/U, en ampères.", en: "Task 2: compute the current drawn from the battery I = P/U, in amperes.", ans: 40, sFr: ["I = P/U = 480 / 12.", "I = 40 A."], sEn: ["I = P/U = 480 / 12.", "I = 40 A."] }),
              essay({ d: 2, fr: "Tâche 3 : le rendement réel de l'onduleur est de 80 %. L'autonomie suffit-elle pour une coupure de 3 h ? Argumentez et proposez une solution.", en: "Task 3: the real inverter efficiency is 80%. Is the autonomy enough for a 3 h outage? Argue and propose a solution.", rubric: crit(1, 0.5, 0), sFr: ["Avec 80 % de rendement, l'énergie utile est 1 200 × 0,8 = 960 Wh.", "Autonomie réelle = 960 / 480 = 2 h < 3 h : insuffisant.", "Solution : ajouter une seconde batterie, ou réduire le nombre de postes allumés pendant la coupure."], sEn: ["With 80% efficiency, the usable energy is 1,200 × 0.8 = 960 Wh.", "Real autonomy = 960 / 480 = 2 h < 3 h: not enough.", "Solution: add a second battery, or reduce the number of running stations during the outage."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Chimie, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_c-chi-2",
    exam: "BAC_C",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Chimie, sujet type n° 2",
    titleEn: "Baccalaureate C – Chemistry, model paper no. 2",
    durationMin: mockMinutes("BAC_C", "CHI", 8, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "CHI.ACIDE_BASE",
            titleFr: "Exercice 1 – Acides et bases (5 points)",
            titleEn: "Exercise 1 – Acids and bases (5 marks)",
            stemFr: "On dispose d'une solution d'acide chlorhydrique de concentration C = 10⁻² mol/L. On rappelle qu'à 25 °C, le produit ionique de l'eau est Kₑ = 10⁻¹⁴.",
            stemEn: "A hydrochloric acid solution has concentration C = 10⁻² mol/L. Recall that at 25 °C the ionic product of water is Kₑ = 10⁻¹⁴.",
            questions: [
              num({ d: 1, points: 2, fr: "1° L'acide chlorhydrique est un acide fort. Calculez le pH de la solution.", en: "1° Hydrochloric acid is a strong acid. Compute the pH of the solution.", ans: 2, sFr: ["Acide fort : [H₃O⁺] = C = 10⁻² mol/L.", "pH = −log(10⁻²) = 2."], sEn: ["Strong acid: [H₃O⁺] = C = 10⁻² mol/L.", "pH = −log(10⁻²) = 2."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez la concentration en ions hydroxyde [HO⁻], en mol/L.", en: "2° Compute the hydroxide concentration [HO⁻], in mol/L.", ans: 1e-12, tol: 1e-14, sFr: ["[HO⁻] = Kₑ/[H₃O⁺] = 10⁻¹⁴/10⁻².", "[HO⁻] = 10⁻¹² mol/L."], sEn: ["[HO⁻] = Kₑ/[H₃O⁺] = 10⁻¹⁴/10⁻².", "[HO⁻] = 10⁻¹² mol/L."] }),
              tf({ d: 2, points: 1.5, fr: "3° Vrai ou faux : si on dilue 10 fois cette solution, son pH devient 3.", en: "3° True or false: diluting this solution 10 times makes its pH 3.", ok: true, sFr: ["Dilution 10× : C devient 10⁻³ mol/L = [H₃O⁺].", "pH = −log(10⁻³) = 3 : vrai."], sEn: ["10× dilution: C becomes 10⁻³ mol/L = [H₃O⁺].", "pH = −log(10⁻³) = 3: true."] }),
            ],
          },
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Exercice 2 – Dosage acido-basique (5 points)",
            titleEn: "Exercise 2 – Acid–base titration (5 marks)",
            stemFr: "On dose V_a = 20 mL d'une solution d'acide éthanoïque par une solution de soude (Na⁺ + HO⁻) de concentration C_b = 0,1 mol/L. L'équivalence est atteinte pour V_b = 15 mL.",
            stemEn: "20 mL (V_a) of an ethanoic acid solution is titrated with a sodium hydroxide solution (Na⁺ + HO⁻) of concentration C_b = 0.1 mol/L. Equivalence is reached at V_b = 15 mL.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la quantité de matière d'acide dosée, en mmol.", en: "1° Compute the amount of acid titrated, in mmol.", ans: 1.5, sFr: ["À l'équivalence, n_acide = n_base = C_b V_b = 0,1 × 15.", "n = 1,5 mmol."], sEn: ["At equivalence, n_acid = n_base = C_b V_b = 0.1 × 15.", "n = 1.5 mmol."] }),
              num({ d: 2, points: 2, fr: "2° Déduisez-en la concentration C_a de l'acide, en mol/L.", en: "2° Deduce the acid concentration C_a, in mol/L.", ans: 0.075, tol: 0.001, sFr: ["C_a = n/V_a = 1,5 mmol / 20 mL.", "C_a = 0,075 mol/L."], sEn: ["C_a = n/V_a = 1.5 mmol / 20 mL.", "C_a = 0.075 mol/L."] }),
              mcq({ d: 2, points: 1, fr: "3° À l'équivalence, le pH du mélange est :", en: "3° At equivalence, the pH of the mixture is:", c: [{ fr: "Supérieur à 7 (basique)", en: "Above 7 (basic)" }, { fr: "Égal à 7", en: "Equal to 7" }, { fr: "Inférieur à 7 (acide)", en: "Below 7 (acidic)" }, { fr: "Égal à 0", en: "Equal to 0" }], ok: 0, sFr: ["Acide faible dosé par base forte : à l'équivalence, il reste l'ion éthanoate (base faible).", "Le pH est supérieur à 7."], sEn: ["Weak acid titrated by strong base: at equivalence the ethanoate ion (a weak base) remains.", "The pH is above 7."] }),
            ],
          },
          {
            topic: "FS.CHI.ESTERS",
            titleFr: "Exercice 3 – Estérification (4 points)",
            titleEn: "Exercise 3 – Esterification (4 marks)",
            stemFr: "On fait réagir de l'acide éthanoïque CH₃COOH avec de l'éthanol C₂H₅OH en présence d'acide sulfurique. Masses molaires (g/mol) : acide 60, éthanol 46.",
            stemEn: "Ethanoic acid CH₃COOH reacts with ethanol C₂H₅OH in the presence of sulfuric acid. Molar masses (g/mol): acid 60, ethanol 46.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quel ester se forme et quel est l'autre produit ?", en: "1° Which ester forms and what is the other product?", c: [{ fr: "Éthanoate d'éthyle + eau", en: "Ethyl ethanoate + water" }, { fr: "Éthanoate d'éthyle + dihydrogène", en: "Ethyl ethanoate + hydrogen" }, { fr: "Méthanoate d'éthyle + eau", en: "Ethyl methanoate + water" }, { fr: "Éthanol + acide", en: "Ethanol + acid" }], ok: 0, sFr: ["CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.", "L'ester est l'éthanoate d'éthyle, et il se forme de l'eau."], sEn: ["CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.", "The ester is ethyl ethanoate and water is produced."] }),
              tf({ d: 2, points: 1.5, fr: "2° Vrai ou faux : l'estérification est une réaction limitée (équilibre).", en: "2° True or false: esterification is a limited (equilibrium) reaction.", ok: true, sFr: ["L'estérification s'accompagne de l'hydrolyse inverse.", "La réaction est limitée et aboutit à un équilibre : vrai."], sEn: ["Esterification is accompanied by the reverse hydrolysis.", "The reaction is limited and reaches equilibrium: true."] }),
              num({ d: 2, points: 1, fr: "3° Quelle masse d'acide, en grammes, correspond à 0,5 mol ?", en: "3° What mass of acid, in grams, corresponds to 0.5 mol?", ans: 30, sFr: ["m = n M = 0,5 × 60.", "m = 30 g."], sEn: ["m = n M = 0.5 × 60.", "m = 30 g."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Situation – Le contrôle d'un vinaigre au marché Mokolo (6 points)",
            titleEn: "Situation – Checking a vinegar at Mokolo market (6 marks)",
            stemFr: "Un commerçant du marché Mokolo vend un vinaigre annoncé à « 6° » (6 g d'acide éthanoïque pour 100 g de vinaigre). Un technicien dilue 10 fois le vinaigre, en dose 10 mL par de la soude à 0,10 mol/L et trouve l'équivalence à 10 mL. On prend la masse molaire de l'acide M = 60 g/mol et la masse volumique du vinaigre ρ = 1,0 g/mL.",
            stemEn: "A trader at Mokolo market sells a vinegar labelled \"6°\" (6 g of ethanoic acid per 100 g of vinegar). A technician dilutes the vinegar 10 times, titrates 10 mL with 0.10 mol/L sodium hydroxide and finds equivalence at 10 mL. Take the acid molar mass M = 60 g/mol and the vinegar density ρ = 1.0 g/mL.",
            questions: [
              num({ d: 2, points: 2, fr: "Tâche 1 : calculez la concentration de l'acide dans le vinaigre dilué, en mol/L.", en: "Task 1: compute the acid concentration in the diluted vinegar, in mol/L.", ans: 0.1, tol: 0.001, sFr: ["À l'équivalence : C_dil × 10 = 0,10 × 10.", "C_dil = 0,10 mol/L."], sEn: ["At equivalence: C_dil × 10 = 0.10 × 10.", "C_dil = 0.10 mol/L."] }),
              num({ d: 3, points: 2, fr: "Tâche 2 : déduisez le degré réel du vinaigre (g d'acide pour 100 g).", en: "Task 2: deduce the real degree of the vinegar (g of acid per 100 g).", ans: 6, tol: 0.1, sFr: ["Vinaigre non dilué : C = 10 × 0,10 = 1,0 mol/L.", "Masse d'acide par litre = 1,0 × 60 = 60 g ; or 1 L ≈ 1 000 g, donc 6 g pour 100 g : degré ≈ 6°."], sEn: ["Undiluted vinegar: C = 10 × 0.10 = 1.0 mol/L.", "Acid mass per litre = 1.0 × 60 = 60 g; since 1 L ≈ 1,000 g, that is 6 g per 100 g: degree ≈ 6°."] }),
              essay({ d: 2, fr: "Tâche 3 : l'étiquette « 6° » est-elle conforme ? Rédigez une courte conclusion pour le service de contrôle.", en: "Task 3: is the \"6°\" label accurate? Write a short conclusion for the inspection service.", rubric: crit(1, 0.5, 0.5), sFr: ["Le degré mesuré (≈ 6°) correspond à la valeur annoncée sur l'étiquette.", "L'incertitude de lecture de la burette (≈ 0,1 mL) ne change pas la conclusion.", "Conclusion : le vinaigre est conforme à son étiquetage."], sEn: ["The measured degree (≈ 6°) matches the labelled value.", "The burette reading uncertainty (≈ 0.1 mL) does not change the conclusion.", "Conclusion: the vinegar matches its labelling."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Chimie, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_c-chi-3",
    exam: "BAC_C",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Chimie, sujet type n° 3",
    titleEn: "Baccalaureate C – Chemistry, model paper no. 3",
    durationMin: mockMinutes("BAC_C", "CHI", 8, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "FS.CHI.CINETIQUE",
            titleFr: "Exercice 1 – Cinétique chimique (5 points)",
            titleEn: "Exercise 1 – Chemical kinetics (5 marks)",
            stemFr: "On suit la décomposition de l'eau oxygénée H₂O₂. Sa concentration suit [H₂O₂] = 80 × 0,5^(t/10) en mmol/L, avec t en minutes.",
            stemEn: "The decomposition of hydrogen peroxide H₂O₂ is followed. Its concentration is [H₂O₂] = 80 × 0.5^(t/10) in mmol/L, with t in minutes.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Quelle est la concentration initiale, en mmol/L ?", en: "1° What is the initial concentration, in mmol/L?", ans: 80, sFr: ["À t = 0 : [H₂O₂] = 80 × 0,5⁰ = 80 × 1.", "[H₂O₂]₀ = 80 mmol/L."], sEn: ["At t = 0: [H₂O₂] = 80 × 0.5⁰ = 80 × 1.", "[H₂O₂]₀ = 80 mmol/L."] }),
              num({ d: 2, points: 2, fr: "2° Quel est le temps de demi-réaction t½, en minutes ?", en: "2° What is the half-reaction time t½, in minutes?", ans: 10, sFr: ["[H₂O₂] = 40 = 80 × 0,5^(t/10) ⇔ 0,5^(t/10) = 0,5.", "t/10 = 1, donc t½ = 10 min."], sEn: ["[H₂O₂] = 40 = 80 × 0.5^(t/10) ⇔ 0.5^(t/10) = 0.5.", "t/10 = 1, so t½ = 10 min."] }),
              num({ d: 2, points: 1.5, fr: "3° Quelle est la concentration à t = 20 min, en mmol/L ?", en: "3° What is the concentration at t = 20 min, in mmol/L?", ans: 20, sFr: ["[H₂O₂] = 80 × 0,5² = 80 × 0,25.", "[H₂O₂] = 20 mmol/L."], sEn: ["[H₂O₂] = 80 × 0.5² = 80 × 0.25.", "[H₂O₂] = 20 mmol/L."] }),
            ],
          },
          {
            topic: "FS.CHI.PILES",
            titleFr: "Exercice 2 – Piles électrochimiques (5 points)",
            titleEn: "Exercise 2 – Electrochemical cells (5 marks)",
            stemFr: "On réalise une pile Daniell : une lame de zinc dans une solution de Zn²⁺ et une lame de cuivre dans une solution de Cu²⁺, reliées par un pont salin. On donne les potentiels standards E°(Cu²⁺/Cu) = 0,34 V et E°(Zn²⁺/Zn) = −0,76 V.",
            stemEn: "A Daniell cell is built: a zinc plate in a Zn²⁺ solution and a copper plate in a Cu²⁺ solution, linked by a salt bridge. Standard potentials are E°(Cu²⁺/Cu) = 0.34 V and E°(Zn²⁺/Zn) = −0.76 V.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la force électromotrice standard de la pile, en volts.", en: "1° Compute the standard emf of the cell, in volts.", ans: 1.1, tol: 0.01, sFr: ["e = E°(cathode) − E°(anode) = 0,34 − (−0,76).", "e = 1,10 V."], sEn: ["e = E°(cathode) − E°(anode) = 0.34 − (−0.76).", "e = 1.10 V."] }),
              mcq({ d: 2, points: 2, fr: "2° Quelle électrode est le pôle négatif (anode) ?", en: "2° Which electrode is the negative pole (anode)?", c: [{ fr: "Le zinc", en: "The zinc" }, { fr: "Le cuivre", en: "The copper" }, { fr: "Le pont salin", en: "The salt bridge" }, { fr: "Aucune", en: "Neither" }], ok: 0, sFr: ["Le couple de potentiel le plus faible (Zn²⁺/Zn) s'oxyde : Zn → Zn²⁺ + 2e⁻.", "Le zinc est l'anode, pôle négatif."], sEn: ["The lower-potential couple (Zn²⁺/Zn) is oxidised: Zn → Zn²⁺ + 2e⁻.", "Zinc is the anode, the negative pole."] }),
              tf({ d: 2, points: 1, fr: "3° Vrai ou faux : dans le circuit extérieur, les électrons vont du zinc vers le cuivre.", en: "3° True or false: in the external circuit, electrons flow from zinc to copper.", ok: true, sFr: ["Le zinc libère des électrons qui circulent vers le cuivre (cathode).", "Vrai."], sEn: ["Zinc releases electrons that travel to the copper (cathode).", "True."] }),
            ],
          },
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Exercice 3 – Chimie organique (4 points)",
            titleEn: "Exercise 3 – Organic chemistry (4 marks)",
            stemFr: "On étudie l'alcane de formule brute C₄H₁₀ et l'alcène C₃H₆.",
            stemEn: "Consider the alkane with formula C₄H₁₀ and the alkene C₃H₆.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Combien d'isomères de chaîne possède le butane C₄H₁₀ ?", en: "1° How many chain isomers does butane C₄H₁₀ have?", ans: 2, sFr: ["Butane (chaîne droite) et 2-méthylpropane (isobutane).", "Il y a 2 isomères."], sEn: ["Butane (straight chain) and 2-methylpropane (isobutane).", "There are 2 isomers."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Quelle réaction caractérise l'alcène C₃H₆ (propène) ?", en: "2° Which reaction characterises the alkene C₃H₆ (propene)?", c: [{ fr: "Addition (ex. du dibrome)", en: "Addition (e.g. of dibromine)" }, { fr: "Substitution", en: "Substitution" }, { fr: "Estérification", en: "Esterification" }, { fr: "Saponification", en: "Saponification" }], ok: 0, sFr: ["La double liaison C=C permet une réaction d'addition.", "Le propène décolore l'eau de brome par addition."], sEn: ["The C=C double bond allows an addition reaction.", "Propene decolourises bromine water by addition."] }),
              tf({ d: 2, points: 1, fr: "3° Vrai ou faux : l'alcane C₄H₁₀ réagit surtout par substitution avec le dichlore sous lumière.", en: "3° True or false: the alkane C₄H₁₀ mainly reacts by substitution with dichlorine under light.", ok: true, sFr: ["Les alcanes, saturés, subissent une substitution radicalaire avec Cl₂ sous lumière.", "Vrai."], sEn: ["Alkanes, being saturated, undergo radical substitution with Cl₂ under light.", "True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "FS.CHI.CINETIQUE",
            titleFr: "Situation – La conservation du jus de bissap à Garoua (6 points)",
            titleEn: "Situation – Keeping bissap juice in Garoua (6 marks)",
            stemFr: "Une productrice de jus de bissap à Garoua observe que la dégradation de la vitamine C de son jus double de vitesse à chaque hausse de 10 °C. À 20 °C, le jus perd la moitié de sa vitamine C en 8 jours. Elle hésite à stocker le jus à 30 °C faute de réfrigérateur fiable.",
            stemEn: "A bissap juice maker in Garoua notices that the vitamin C degradation doubles in rate for every 10 °C rise. At 20 °C the juice loses half its vitamin C in 8 days. She is unsure about storing the juice at 30 °C without a reliable fridge.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : à 30 °C, en combien de jours le jus perd-il la moitié de sa vitamine C ?", en: "Task 1: at 30 °C, in how many days does the juice lose half its vitamin C?", ans: 4, sFr: ["La vitesse double, donc le temps de demi-dégradation est divisé par 2.", "t½(30 °C) = 8/2 = 4 jours."], sEn: ["The rate doubles, so the half-degradation time is halved.", "t½(30 °C) = 8/2 = 4 days."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : à 10 °C, en combien de jours le jus perd-il la moitié de sa vitamine C ?", en: "Task 2: at 10 °C, in how many days does the juice lose half its vitamin C?", ans: 16, sFr: ["La vitesse est divisée par 2 quand la température baisse de 10 °C.", "t½(10 °C) = 8 × 2 = 16 jours."], sEn: ["The rate is halved when the temperature drops by 10 °C.", "t½(10 °C) = 8 × 2 = 16 days."] }),
              essay({ d: 2, fr: "Tâche 3 : pour garder le jus consommable le plus longtemps, quelle température conseiller ? Justifiez par la cinétique et un argument pratique.", en: "Task 3: to keep the juice drinkable longest, which temperature should she use? Justify with kinetics and a practical argument.", rubric: crit(0.5, 0.5, 0.5), sFr: ["Plus la température est basse, plus la dégradation est lente (16 jours à 10 °C contre 4 à 30 °C).", "Conseiller le stockage au frais (environ 10 °C).", "À défaut de réfrigérateur fiable, vendre le jus rapidement ou utiliser un récipient en terre cuite humide pour abaisser la température."], sEn: ["The lower the temperature, the slower the degradation (16 days at 10 °C versus 4 at 30 °C).", "Advise cool storage (about 10 °C).", "Without a reliable fridge, sell the juice quickly or use a damp clay pot to lower the temperature."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Informatique, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_c-info-2",
    exam: "BAC_C",
    subject: "INFO",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Informatique, sujet type n° 2",
    titleEn: "Baccalaureate C – Computer science, model paper no. 2",
    durationMin: mockMinutes("BAC_C", "INFO", 9, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (15 points)",
        titleEn: "Part A – Assessment of resources (15 marks)",
        blocks: [
          {
            topic: "FS.INFO.ARCHI",
            titleFr: "Exercice 1 – Architecture et codage (5 points)",
            titleEn: "Exercise 1 – Architecture and encoding (5 marks)",
            stemFr: "On s'intéresse au codage des nombres et aux unités de mémoire d'un ordinateur.",
            stemEn: "We study number encoding and the memory units of a computer.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Convertissez le nombre binaire 1011 en base 10.", en: "1° Convert the binary number 1011 to base 10.", ans: 11, sFr: ["1011₂ = 1×8 + 0×4 + 1×2 + 1×1.", "= 8 + 2 + 1 = 11."], sEn: ["1011₂ = 1×8 + 0×4 + 1×2 + 1×1.", "= 8 + 2 + 1 = 11."] }),
              num({ d: 2, points: 1.5, fr: "2° Combien d'octets y a-t-il dans 1 kibioctet (Kio) ?", en: "2° How many bytes are in 1 kibibyte (KiB)?", ans: 1024, sFr: ["1 Kio = 2¹⁰ octets.", "= 1 024 octets."], sEn: ["1 KiB = 2¹⁰ bytes.", "= 1,024 bytes."] }),
              mcq({ d: 2, points: 2, fr: "3° Combien de valeurs différentes code-t-on sur 1 octet (8 bits) ?", en: "3° How many distinct values can 1 byte (8 bits) encode?", c: ["256", "128", "512", "255"], ok: 0, sFr: ["Sur 8 bits : 2⁸ combinaisons.", "= 256 valeurs (de 0 à 255)."], sEn: ["With 8 bits: 2⁸ combinations.", "= 256 values (0 to 255)."] }),
            ],
          },
          {
            topic: "FS.INFO.PROG",
            titleFr: "Exercice 2 – Algorithmique (6 points)",
            titleEn: "Exercise 2 – Algorithmics (6 marks)",
            stemFr: "On considère l'algorithme suivant : S ← 0 ; Pour i de 1 à 5 faire S ← S + i × i ; FinPour ; Afficher S.",
            stemEn: "Consider the algorithm: S ← 0; For i from 1 to 5 do S ← S + i × i; EndFor; Display S.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Quelle valeur affiche cet algorithme ?", en: "1° What value does this algorithm display?", ans: 55, sFr: ["S = 1 + 4 + 9 + 16 + 25.", "S = 55."], sEn: ["S = 1 + 4 + 9 + 16 + 25.", "S = 55."] }),
              mcq({ d: 2, points: 2, fr: "2° Que calcule cet algorithme de façon générale (pour i de 1 à n) ?", en: "2° What does this algorithm compute in general (for i from 1 to n)?", c: [{ fr: "La somme des carrés de 1 à n", en: "The sum of squares from 1 to n" }, { fr: "La somme de 1 à n", en: "The sum from 1 to n" }, { fr: "Le produit de 1 à n", en: "The product from 1 to n" }, { fr: "Le carré de n", en: "The square of n" }], ok: 0, sFr: ["À chaque tour on ajoute i × i = i².", "L'algorithme calcule 1² + 2² + … + n²."], sEn: ["Each pass adds i × i = i².", "The algorithm computes 1² + 2² + … + n²."] }),
              num({ d: 3, points: 2, fr: "3° Combien de fois l'instruction S ← S + i × i est-elle exécutée ?", en: "3° How many times is the statement S ← S + i × i executed?", ans: 5, sFr: ["La boucle va de 1 à 5 inclus.", "L'instruction est exécutée 5 fois."], sEn: ["The loop runs from 1 to 5 inclusive.", "The statement runs 5 times."] }),
            ],
          },
          {
            topic: "FS.INFO.BDD",
            titleFr: "Exercice 3 – Bases de données (4 points)",
            titleEn: "Exercise 3 – Databases (4 marks)",
            stemFr: "Un lycée de Yaoundé gère ses élèves dans une table ELEVE(matricule, nom, classe, moyenne).",
            stemEn: "A school in Yaoundé manages its students in a table ELEVE(id, name, class, average).",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quel champ sert naturellement de clé primaire ?", en: "1° Which field naturally serves as the primary key?", c: [{ fr: "matricule", en: "id" }, { fr: "nom", en: "name" }, { fr: "classe", en: "class" }, { fr: "moyenne", en: "average" }], ok: 0, sFr: ["La clé primaire identifie chaque élève de façon unique.", "Le matricule est unique pour chaque élève."], sEn: ["The primary key uniquely identifies each student.", "The id is unique for each student."] }),
              mcq({ d: 2, points: 2.5, fr: "2° Quelle requête SQL sélectionne les élèves ayant une moyenne ≥ 10 ?", en: "2° Which SQL query selects students whose average is ≥ 10?", c: [{ fr: "SELECT * FROM ELEVE WHERE moyenne >= 10", en: "SELECT * FROM ELEVE WHERE average >= 10" }, { fr: "SELECT moyenne FROM ELEVE", en: "SELECT average FROM ELEVE" }, { fr: "DELETE FROM ELEVE WHERE moyenne >= 10", en: "DELETE FROM ELEVE WHERE average >= 10" }, { fr: "UPDATE ELEVE SET moyenne = 10", en: "UPDATE ELEVE SET average = 10" }], ok: 0, sFr: ["SELECT ... WHERE filtre les lignes selon une condition.", "La condition moyenne >= 10 garde les élèves admissibles."], sEn: ["SELECT ... WHERE filters rows by a condition.", "The condition average >= 10 keeps the passing students."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (5 points)",
        titleEn: "Part B – Assessment of skills (5 marks)",
        blocks: [
          {
            topic: "FS.INFO.PROG",
            titleFr: "Situation – Le classement des notes d'un contrôle (5 points)",
            titleEn: "Situation – Ranking the marks of a test (5 marks)",
            stemFr: "Un enseignant de Buea veut écrire un algorithme qui lit les notes de 30 élèves et calcule la moyenne de la classe ainsi que le nombre d'élèves ayant la moyenne (≥ 10).",
            stemEn: "A teacher in Buea wants an algorithm that reads the marks of 30 students and computes the class average and the number of students who pass (≥ 10).",
            questions: [
              essay({ d: 2, points: 3, fr: "Tâche 1 : écrivez en pseudo-code l'algorithme qui lit 30 notes, calcule et affiche la moyenne de la classe.", en: "Task 1: write pseudo-code reading 30 marks and computing then displaying the class average.", rubric: [["lecture", "La boucle lit bien les 30 notes", "The loop reads all 30 marks", 1], ["somme", "La somme est cumulée correctement", "The sum is accumulated correctly", 1], ["moyenne", "La moyenne = somme / 30 est affichée", "The average = sum / 30 is displayed", 1]], sFr: ["S ← 0", "Pour i de 1 à 30 faire : Lire note ; S ← S + note ; FinPour", "moyenne ← S / 30 ; Afficher moyenne"], sEn: ["S ← 0", "For i from 1 to 30 do: Read mark; S ← S + mark; EndFor", "average ← S / 30; Display average"] }),
              essay({ d: 2, points: 2, fr: "Tâche 2 : complétez l'algorithme pour compter et afficher le nombre d'élèves ayant la moyenne (note ≥ 10).", en: "Task 2: extend the algorithm to count and display the number of students who pass (mark ≥ 10).", rubric: [["compteur", "Un compteur est initialisé et affiché", "A counter is initialised and displayed", 1], ["condition", "Le test note ≥ 10 incrémente le compteur", "The test mark ≥ 10 increments the counter", 1]], sFr: ["Ajouter avant la boucle : nb ← 0", "Dans la boucle, après la lecture : Si note ≥ 10 alors nb ← nb + 1 FinSi", "Après la boucle : Afficher nb"], sEn: ["Add before the loop: nb ← 0", "In the loop, after reading: If mark ≥ 10 then nb ← nb + 1 EndIf", "After the loop: Display nb"] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC C – Informatique, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_c-info-3",
    exam: "BAC_C",
    subject: "INFO",
    kind: "PAPER",
    titleFr: "Baccalauréat C – Informatique, sujet type n° 3",
    titleEn: "Baccalaureate C – Computer science, model paper no. 3",
    durationMin: mockMinutes("BAC_C", "INFO", 8, 1),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (15 points)",
        titleEn: "Part A – Assessment of resources (15 marks)",
        blocks: [
          {
            topic: "FS.INFO.RESEAUX",
            titleFr: "Exercice 1 – Réseaux (5 points)",
            titleEn: "Exercise 1 – Networks (5 marks)",
            stemFr: "Un cybercafé relie ses postes par un réseau local. On s'intéresse aux adresses et aux débits.",
            stemEn: "A cybercafé links its machines over a local network. We look at addresses and data rates.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Que signifie l'adresse IP d'une machine ?", en: "1° What does a machine's IP address represent?", c: [{ fr: "Son identifiant sur le réseau", en: "Its identifier on the network" }, { fr: "La marque de la machine", en: "The machine brand" }, { fr: "Le nom de l'utilisateur", en: "The user's name" }, { fr: "La taille du disque", en: "The disk size" }], ok: 0, sFr: ["L'adresse IP identifie une machine sur un réseau.", "Elle permet d'acheminer les données vers la bonne machine."], sEn: ["The IP address identifies a machine on a network.", "It routes data to the correct machine."] }),
              num({ d: 2, points: 2, fr: "2° Un fichier de 12 Mo est transféré à 3 Mo/s. Combien de secondes dure le transfert ?", en: "2° A 12 MB file is transferred at 3 MB/s. How many seconds does it take?", ans: 4, sFr: ["Durée = taille / débit = 12 / 3.", "= 4 s."], sEn: ["Time = size / rate = 12 / 3.", "= 4 s."] }),
              mcq({ d: 2, points: 1.5, fr: "3° Quel équipement relie plusieurs postes dans un réseau local filaire ?", en: "3° Which device connects several machines in a wired local network?", c: [{ fr: "Un commutateur (switch)", en: "A switch" }, { fr: "Un écran", en: "A monitor" }, { fr: "Une imprimante", en: "A printer" }, { fr: "Un clavier", en: "A keyboard" }], ok: 0, sFr: ["Le commutateur relie les machines et aiguille les trames.", "C'est l'équipement central d'un réseau local filaire."], sEn: ["The switch links machines and forwards frames.", "It is the central device of a wired LAN."] }),
            ],
          },
          {
            topic: "FS.INFO.PROG",
            titleFr: "Exercice 2 – Algorithmique (6 points)",
            titleEn: "Exercise 2 – Algorithmics (6 marks)",
            stemFr: "On considère l'algorithme : n ← 20 ; c ← 0 ; Tant que n > 1 faire : n ← n ÷ 2 (division entière) ; c ← c + 1 ; FinTantque ; Afficher c.",
            stemEn: "Consider the algorithm: n ← 20; c ← 0; While n > 1 do: n ← n ÷ 2 (integer division); c ← c + 1; EndWhile; Display c.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Quelle valeur de c affiche l'algorithme pour n = 20 ?", en: "1° What value of c does the algorithm display for n = 20?", ans: 4, sFr: ["20 → 10 → 5 → 2 → 1 : quatre divisions entières.", "c = 4."], sEn: ["20 → 10 → 5 → 2 → 1: four integer divisions.", "c = 4."] }),
              mcq({ d: 3, points: 3, fr: "2° Que calcule approximativement c pour une valeur n quelconque ?", en: "2° What does c approximately compute for an arbitrary n?", c: [{ fr: "La partie entière de log₂(n)", en: "The integer part of log₂(n)" }, { fr: "n divisé par 2", en: "n divided by 2" }, { fr: "La racine carrée de n", en: "The square root of n" }, { fr: "n fois 2", en: "n times 2" }], ok: 0, sFr: ["On divise n par 2 jusqu'à atteindre 1 : le nombre de divisions est ⌊log₂ n⌋.", "Pour n = 20, ⌊log₂ 20⌋ = 4."], sEn: ["We halve n until reaching 1: the number of divisions is ⌊log₂ n⌋.", "For n = 20, ⌊log₂ 20⌋ = 4."] }),
            ],
          },
          {
            topic: "FS.INFO.BDD",
            titleFr: "Exercice 3 – Bases de données (4 points)",
            titleEn: "Exercise 3 – Databases (4 marks)",
            stemFr: "Une bibliothèque scolaire gère ses prêts avec deux tables : LIVRE(code, titre, auteur) et PRET(code, matricule_eleve, date).",
            stemEn: "A school library manages loans with two tables: BOOK(code, title, author) and LOAN(code, student_id, date).",
            questions: [
              mcq({ d: 2, points: 2, fr: "1° Comment relie-t-on les tables LIVRE et PRET ?", en: "1° How are the tables BOOK and LOAN linked?", c: [{ fr: "Par le champ code (clé étrangère dans PRET)", en: "By the field code (foreign key in LOAN)" }, { fr: "Par le titre", en: "By the title" }, { fr: "Par la date", en: "By the date" }, { fr: "Elles ne sont pas reliables", en: "They cannot be linked" }], ok: 0, sFr: ["Le champ code de PRET renvoie au code de LIVRE.", "C'est une clé étrangère qui relie les deux tables."], sEn: ["The code field in LOAN refers to the code in BOOK.", "It is a foreign key linking the two tables."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : une clé étrangère peut apparaître plusieurs fois dans la table PRET.", en: "2° True or false: a foreign key may appear several times in the LOAN table.", ok: true, sFr: ["Un même livre peut être prêté plusieurs fois.", "La clé étrangère code peut donc se répéter dans PRET : vrai."], sEn: ["The same book can be loaned several times.", "So the foreign key code may repeat in LOAN: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (5 points)",
        titleEn: "Part B – Assessment of skills (5 marks)",
        blocks: [
          {
            topic: "FS.INFO.PROG",
            titleFr: "Situation – La recherche du plus grand d'une liste (5 points)",
            titleEn: "Situation – Finding the largest value in a list (5 marks)",
            stemFr: "Un club informatique de Ngaoundéré veut un algorithme qui trouve la note la plus élevée parmi les 30 notes d'un contrôle, puis indique si cette note dépasse 18.",
            stemEn: "A computer club in Ngaoundéré wants an algorithm that finds the highest mark among 30 test marks, then states whether it exceeds 18.",
            questions: [
              essay({ d: 2, points: 3, fr: "Tâche 1 : écrivez en pseudo-code l'algorithme qui lit 30 notes et affiche la plus grande.", en: "Task 1: write pseudo-code reading 30 marks and displaying the largest.", rubric: [["init", "Le maximum est initialisé avec la première note", "The maximum is initialised with the first mark", 1], ["comparaison", "Chaque note est comparée au maximum courant", "Each mark is compared with the current maximum", 1], ["affichage", "Le maximum final est affiché", "The final maximum is displayed", 1]], sFr: ["Lire note ; max ← note", "Pour i de 2 à 30 faire : Lire note ; Si note > max alors max ← note FinSi ; FinPour", "Afficher max"], sEn: ["Read mark; max ← mark", "For i from 2 to 30 do: Read mark; If mark > max then max ← mark EndIf; EndFor", "Display max"] }),
              essay({ d: 2, points: 2, fr: "Tâche 2 : complétez pour afficher « Excellent » si la plus grande note dépasse 18, sinon « Bien ».", en: "Task 2: extend to display \"Excellent\" if the largest mark exceeds 18, otherwise \"Good\".", rubric: [["test", "Le test max > 18 est correct", "The test max > 18 is correct", 1], ["sorties", "Les deux messages sont affichés selon le cas", "Both messages are shown as appropriate", 1]], sFr: ["Après la boucle : Si max > 18 alors Afficher « Excellent »", "Sinon Afficher « Bien » FinSi"], sEn: ["After the loop: If max > 18 then Display \"Excellent\"", "Else Display \"Good\" EndIf"] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC E ═══════════════════════════════
  // ───────────────────────────── BAC E – Mathématiques, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_e-math-2",
    exam: "BAC_E",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Mathématiques, sujet type n° 2",
    titleEn: "Baccalaureate E – Mathematics, model paper no. 2",
    durationMin: mockMinutes("BAC_E", "MATH", 8, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "MATH.DERIVATION",
            titleFr: "Exercice 1 – Trinôme et dérivée (4 points)",
            titleEn: "Exercise 1 – Quadratic and derivative (4 marks)",
            stemFr: "Soit la fonction f définie sur ℝ par f(x) = x² − 4x + 3.",
            stemEn: "Let f be defined on ℝ by f(x) = x² − 4x + 3.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Donnez l'abscisse du sommet de la parabole (solution de f ′(x) = 0).", en: "1° Give the x-coordinate of the parabola's vertex (solution of f ′(x) = 0).", ans: 2, sFr: ["f ′(x) = 2x − 4.", "f ′(x) = 0 ⇔ x = 2."], sEn: ["f ′(x) = 2x − 4.", "f ′(x) = 0 ⇔ x = 2."] }),
              num({ d: 1, points: 1.5, fr: "2° Calculez le minimum de f (valeur f(2)).", en: "2° Compute the minimum of f (the value f(2)).", ans: -1, sFr: ["f(2) = 4 − 8 + 3.", "f(2) = −1."], sEn: ["f(2) = 4 − 8 + 3.", "f(2) = −1."] }),
              tf({ d: 2, points: 1, fr: "3° Vrai ou faux : les racines de f sont 1 et 3.", en: "3° True or false: the roots of f are 1 and 3.", ok: true, sFr: ["f(x) = (x − 1)(x − 3).", "Les racines sont 1 et 3 : vrai."], sEn: ["f(x) = (x − 1)(x − 3).", "The roots are 1 and 3: true."] }),
            ],
          },
          {
            topic: "MATH.INTEGRALES",
            titleFr: "Exercice 2 – Calcul intégral (4 points)",
            titleEn: "Exercise 2 – Integration (4 marks)",
            stemFr: "On calcule deux intégrales.",
            stemEn: "Two integrals are computed.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez I = ∫₀² (2x + 1) dx.", en: "1° Compute I = ∫₀² (2x + 1) dx.", ans: 6, sFr: ["I = [x² + x]₀² = (4 + 2) − 0.", "I = 6."], sEn: ["I = [x² + x]₀² = (4 + 2) − 0.", "I = 6."] }),
              num({ d: 2, points: 2, fr: "2° Calculez J = ∫₁ᵉ (1/x) dx.", en: "2° Compute J = ∫₁ᵉ (1/x) dx.", ans: 1, sFr: ["J = [ln x]₁ᵉ = ln e − ln 1.", "J = 1 − 0 = 1."], sEn: ["J = [ln x]₁ᵉ = ln e − ln 1.", "J = 1 − 0 = 1."] }),
            ],
          },
          {
            topic: "FM.ESP_VECT",
            titleFr: "Exercice 3 – Vecteurs de l'espace (5 points)",
            titleEn: "Exercise 3 – Vectors in space (5 marks)",
            stemFr: "Dans un repère orthonormé de l'espace, on donne les vecteurs u(1 ; 2 ; −1) et v(2 ; −1 ; 0).",
            stemEn: "In an orthonormal frame of space, consider the vectors u(1; 2; −1) and v(2; −1; 0).",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez le produit scalaire u · v.", en: "1° Compute the scalar product u · v.", ans: 0, sFr: ["u · v = 1×2 + 2×(−1) + (−1)×0.", "u · v = 2 − 2 + 0 = 0."], sEn: ["u · v = 1×2 + 2×(−1) + (−1)×0.", "u · v = 2 − 2 + 0 = 0."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Que peut-on dire des vecteurs u et v ?", en: "2° What can be said about u and v?", c: [{ fr: "Ils sont orthogonaux", en: "They are orthogonal" }, { fr: "Ils sont colinéaires", en: "They are collinear" }, { fr: "Ils sont égaux", en: "They are equal" }, { fr: "Ils sont opposés", en: "They are opposite" }], ok: 0, sFr: ["Leur produit scalaire est nul.", "Deux vecteurs non nuls de produit scalaire nul sont orthogonaux."], sEn: ["Their scalar product is zero.", "Two non-zero vectors with zero scalar product are orthogonal."] }),
              num({ d: 2, points: 1.5, fr: "3° Calculez la norme ‖u‖ (à 0,01 près).", en: "3° Compute the norm ‖u‖ (to 0.01).", ans: 2.449, tol: 0.01, sFr: ["‖u‖ = √(1² + 2² + (−1)²) = √6.", "‖u‖ ≈ 2,449."], sEn: ["‖u‖ = √(1² + 2² + (−1)²) = √6.", "‖u‖ ≈ 2.449."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.CONIQUES",
            titleFr: "Situation – L'antenne parabolique d'un installateur à Dschang (7 points)",
            titleEn: "Situation – The satellite dish of an installer in Dschang (7 marks)",
            stemFr: "La section d'une antenne parabolique est la parabole d'équation y = x²/4 (x et y en mètres). Pour une parabole y = x²/(4p), le foyer est le point de coordonnées (0 ; p). Un installateur de Dschang doit y fixer le récepteur.",
            stemEn: "The cross-section of a satellite dish is the parabola y = x²/4 (x and y in metres). For a parabola y = x²/(4p), the focus is the point (0; p). An installer in Dschang must fix the receiver there.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : déterminez la distance focale p, en mètres.", en: "Task 1: find the focal distance p, in metres.", ans: 1, sFr: ["y = x²/4 = x²/(4p) ⇒ 4p = 4.", "p = 1 m."], sEn: ["y = x²/4 = x²/(4p) ⇒ 4p = 4.", "p = 1 m."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : à la hauteur du foyer (y = 1), calculez la largeur de l'antenne, en mètres.", en: "Task 2: at the height of the focus (y = 1), compute the width of the dish, in metres.", ans: 4, sFr: ["y = 1 ⇒ x²/4 = 1 ⇒ x² = 4 ⇒ x = ±2.", "La largeur est 2 − (−2) = 4 m."], sEn: ["y = 1 ⇒ x²/4 = 1 ⇒ x² = 4 ⇒ x = ±2.", "The width is 2 − (−2) = 4 m."] }),
              essay({ d: 2, fr: "Tâche 3 : où placer exactement le récepteur et pourquoi ? Justifiez par la propriété de la parabole.", en: "Task 3: where exactly should the receiver be placed and why? Justify using the parabola property.", rubric: crit(1, 1, 0.5), sFr: ["Le récepteur se place au foyer, en (0 ; 1), soit 1 m au-dessus du sommet.", "Tous les rayons parallèles à l'axe se réfléchissent en passant par le foyer : le signal y est concentré.", "Placer le récepteur ailleurs disperserait le signal et dégraderait la réception."], sEn: ["The receiver goes at the focus, at (0; 1), i.e. 1 m above the vertex.", "All rays parallel to the axis reflect through the focus: the signal concentrates there.", "Placing the receiver elsewhere would scatter the signal and worsen reception."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC E – Mathématiques, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_e-math-3",
    exam: "BAC_E",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Mathématiques, sujet type n° 3",
    titleEn: "Baccalaureate E – Mathematics, model paper no. 3",
    durationMin: mockMinutes("BAC_E", "MATH", 7, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "MATH.COMPLEXES",
            titleFr: "Exercice 1 – Nombres complexes (5 points)",
            titleEn: "Exercise 1 – Complex numbers (5 marks)",
            stemFr: "On considère le nombre complexe z = 1 + i√3.",
            stemEn: "Consider the complex number z = 1 + i√3.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez le module |z|.", en: "1° Compute the modulus |z|.", ans: 2, sFr: ["|z| = √(1² + (√3)²) = √(1 + 3).", "|z| = √4 = 2."], sEn: ["|z| = √(1² + (√3)²) = √(1 + 3).", "|z| = √4 = 2."] }),
              num({ d: 2, points: 1.5, fr: "2° Donnez un argument de z, en degrés.", en: "2° Give an argument of z, in degrees.", ans: 60, sFr: ["cos θ = 1/2 et sin θ = √3/2.", "θ = 60°."], sEn: ["cos θ = 1/2 and sin θ = √3/2.", "θ = 60°."] }),
              num({ d: 3, points: 2, fr: "3° Calculez la partie réelle de z³.", en: "3° Compute the real part of z³.", ans: -8, sFr: ["z = 2 e^(iπ/3) donc z³ = 8 e^(iπ) = −8.", "La partie réelle de z³ est −8."], sEn: ["z = 2 e^(iπ/3) so z³ = 8 e^(iπ) = −8.", "The real part of z³ is −8."] }),
            ],
          },
          {
            topic: "MATH.SUITES",
            titleFr: "Exercice 2 – Suite arithmétique (4 points)",
            titleEn: "Exercise 2 – Arithmetic sequence (4 marks)",
            stemFr: "Soit (uₙ) la suite arithmétique de premier terme u₀ = 3 et de raison r = 2.",
            stemEn: "Let (uₙ) be the arithmetic sequence with first term u₀ = 3 and common difference r = 2.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez u₁₀.", en: "1° Compute u₁₀.", ans: 23, sFr: ["uₙ = u₀ + n r = 3 + 2n.", "u₁₀ = 3 + 20 = 23."], sEn: ["uₙ = u₀ + n r = 3 + 2n.", "u₁₀ = 3 + 20 = 23."] }),
              num({ d: 2, points: 2.5, fr: "2° Calculez S = u₀ + u₁ + … + u₁₀.", en: "2° Compute S = u₀ + u₁ + … + u₁₀.", ans: 143, sFr: ["S = 11 × (u₀ + u₁₀)/2 = 11 × (3 + 23)/2.", "S = 11 × 13 = 143."], sEn: ["S = 11 × (u₀ + u₁₀)/2 = 11 × (3 + 23)/2.", "S = 11 × 13 = 143."] }),
            ],
          },
          {
            topic: "FM.STATS2",
            titleFr: "Exercice 3 – Statistiques (4 points)",
            titleEn: "Exercise 3 – Statistics (4 marks)",
            stemFr: "On relève les notes d'une classe : 8, 10, 12, 14 et 16, d'effectifs respectifs 2, 3, 5, 6 et 4.",
            stemEn: "The marks of a class are recorded: 8, 10, 12, 14 and 16, with respective frequencies 2, 3, 5, 6 and 4.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez l'effectif total N.", en: "1° Compute the total frequency N.", ans: 20, sFr: ["N = 2 + 3 + 5 + 6 + 4.", "N = 20."], sEn: ["N = 2 + 3 + 5 + 6 + 4.", "N = 20."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la note moyenne de la classe (à 0,01 près).", en: "2° Compute the class mean mark (to 0.01).", ans: 12.7, tol: 0.01, sFr: ["Σ = 8·2 + 10·3 + 12·5 + 14·6 + 16·4 = 16 + 30 + 60 + 84 + 64 = 254.", "Moyenne = 254/20 = 12,7."], sEn: ["Σ = 8·2 + 10·3 + 12·5 + 14·6 + 16·4 = 16 + 30 + 60 + 84 + 64 = 254.", "Mean = 254/20 = 12.7."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.GRAPHES",
            titleFr: "Situation – La tournée d'un livreur à Yaoundé (7 points)",
            titleEn: "Situation – A delivery round in Yaoundé (7 marks)",
            stemFr: "Un livreur de Yaoundé dessert cinq points A, B, C, D, E. Les routes et leurs longueurs (en km) sont : A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 3. Il part de A et doit atteindre E.",
            stemEn: "A deliverer in Yaoundé serves five points A, B, C, D, E. The roads and their lengths (in km) are: A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 3. He starts at A and must reach E.",
            questions: [
              num({ d: 3, points: 3, fr: "Tâche 1 : calculez la longueur du plus court chemin de A à E, en km.", en: "Task 1: compute the length of the shortest path from A to E, in km.", ans: 11, sFr: ["A→C = 2, puis C→B = 1 (total 3), puis B→D = 5 (total 8), puis D→E = 3.", "Chemin A–C–B–D–E = 2 + 1 + 5 + 3 = 11 km, plus court que A–C–E = 12 et A–B–D–E = 12."], sEn: ["A→C = 2, then C→B = 1 (total 3), then B→D = 5 (total 8), then D→E = 3.", "Path A–C–B–D–E = 2 + 1 + 5 + 3 = 11 km, shorter than A–C–E = 12 and A–B–D–E = 12."] }),
              essay({ d: 3, fr: "Tâche 2 : décrivez la méthode utilisée pour trouver ce chemin et donnez l'itinéraire conseillé au livreur.", en: "Task 2: describe the method used to find this path and give the route to advise the deliverer.", rubric: crit(1.5, 1.5, 1), sFr: ["On compare les longueurs cumulées de proche en proche (algorithme du plus court chemin).", "On retient à chaque sommet la plus petite distance depuis A.", "Itinéraire conseillé : A → C → B → D → E, soit 11 km."], sEn: ["Compare the cumulative lengths step by step (shortest-path algorithm).", "Keep, at each vertex, the smallest distance from A.", "Advised route: A → C → B → D → E, i.e. 11 km."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC TI ═══════════════════════════════
  // ───────────────────────────── BAC TI – Mathématiques, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_ti-math-2",
    exam: "BAC_TI",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Mathématiques, sujet type n° 2",
    titleEn: "Baccalaureate TI – Mathematics, model paper no. 2",
    durationMin: mockMinutes("BAC_TI", "MATH", 8, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FM.STATS2",
            titleFr: "Exercice 1 – Série statistique double (5 points)",
            titleEn: "Exercise 1 – Bivariate series (5 marks)",
            stemFr: "Une start-up suit son nombre d'abonnés y (en milliers) sur 5 ans : (1 ; 10), (2 ; 12), (3 ; 15), (4 ; 17) et (5 ; 21).",
            stemEn: "A start-up tracks its number of subscribers y (in thousands) over 5 years: (1; 10), (2; 12), (3; 15), (4; 17) and (5; 21).",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez la moyenne x̄ des années.", en: "1° Compute the mean x̄ of the years.", ans: 3, sFr: ["x̄ = (1 + 2 + 3 + 4 + 5)/5 = 15/5.", "x̄ = 3."], sEn: ["x̄ = (1 + 2 + 3 + 4 + 5)/5 = 15/5.", "x̄ = 3."] }),
              num({ d: 1, points: 1.5, fr: "2° Calculez la moyenne ȳ des abonnés.", en: "2° Compute the mean ȳ of the subscribers.", ans: 15, sFr: ["ȳ = (10 + 12 + 15 + 17 + 21)/5 = 75/5.", "ȳ = 15."], sEn: ["ȳ = (10 + 12 + 15 + 17 + 21)/5 = 75/5.", "ȳ = 15."] }),
              mcq({ d: 2, points: 2, fr: "3° Le point moyen G du nuage a pour coordonnées :", en: "3° The mean point G of the scatter has coordinates:", c: ["(3 ; 15)", "(15 ; 3)", "(3 ; 3)", "(5 ; 21)"], ok: 0, sFr: ["G a pour coordonnées (x̄ ; ȳ).", "G = (3 ; 15)."], sEn: ["G has coordinates (x̄; ȳ).", "G = (3; 15)."] }),
            ],
          },
          {
            topic: "MATH.PROBA",
            titleFr: "Exercice 2 – Probabilités (4 points)",
            titleEn: "Exercise 2 – Probability (4 marks)",
            stemFr: "Un sac contient 5 jetons numérotés de 1 à 5. On tire simultanément 2 jetons.",
            stemEn: "A bag holds 5 tokens numbered 1 to 5. Two tokens are drawn simultaneously.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Combien de tirages de 2 jetons sont possibles ?", en: "1° How many draws of 2 tokens are possible?", ans: 10, sFr: ["C(5 ; 2) = (5·4)/(2·1).", "= 10 tirages."], sEn: ["C(5; 2) = (5·4)/(2·1).", "= 10 draws."] }),
              num({ d: 2, points: 2.5, fr: "2° Probabilité que la somme des deux numéros soit paire (à 10⁻³ près).", en: "2° Probability that the sum of the two numbers is even (to 10⁻³).", ans: 0.4, tol: 0.001, sFr: ["Somme paire = deux pairs {2 ; 4} (1 cas) ou deux impairs {1 ; 3 ; 5} (C(3 ; 2) = 3 cas), soit 4 cas.", "p = 4/10 = 0,4."], sEn: ["Even sum = two evens {2; 4} (1 case) or two odds {1; 3; 5} (C(3; 2) = 3 cases), so 4 cases.", "p = 4/10 = 0.4."] }),
            ],
          },
          {
            topic: "MATH.DERIVATION",
            titleFr: "Exercice 3 – Dérivée et extrema (4 points)",
            titleEn: "Exercise 3 – Derivative and extrema (4 marks)",
            stemFr: "Soit f définie sur ℝ par f(x) = x³ − 3x.",
            stemEn: "Let f be defined on ℝ by f(x) = x³ − 3x.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Résolvez f ′(x) = 0 et donnez la plus grande solution.", en: "1° Solve f ′(x) = 0 and give the larger solution.", ans: 1, sFr: ["f ′(x) = 3x² − 3 = 3(x − 1)(x + 1).", "Les solutions sont −1 et 1 ; la plus grande est 1."], sEn: ["f ′(x) = 3x² − 3 = 3(x − 1)(x + 1).", "The solutions are −1 and 1; the larger is 1."] }),
              num({ d: 2, points: 2.5, fr: "2° Calculez le minimum local de f (valeur f(1)).", en: "2° Compute the local minimum of f (the value f(1)).", ans: -2, sFr: ["f(1) = 1 − 3.", "f(1) = −2."], sEn: ["f(1) = 1 − 3.", "f(1) = −2."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.EXP",
            titleFr: "Situation – La croissance des abonnés d'un opérateur (7 points)",
            titleEn: "Situation – Subscriber growth for an operator (7 marks)",
            stemFr: "Un opérateur de téléphonie estime son nombre d'abonnés (en milliers) à N(t) = 50 e^(0,1t), où t est le nombre de mois écoulés. Le service marketing annonce 100 000 abonnés d'ici 6 mois.",
            stemEn: "A phone operator estimates its number of subscribers (in thousands) as N(t) = 50 e^(0.1t), where t is the number of months elapsed. Marketing announces 100,000 subscribers within 6 months.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : quel est le nombre d'abonnés au départ (t = 0), en milliers ?", en: "Task 1: what is the initial number of subscribers (t = 0), in thousands?", ans: 50, sFr: ["N(0) = 50 e⁰ = 50 × 1.", "N(0) = 50 milliers, soit 50 000 abonnés."], sEn: ["N(0) = 50 e⁰ = 50 × 1.", "N(0) = 50 thousand, i.e. 50,000 subscribers."] }),
              num({ d: 3, points: 2, fr: "Tâche 2 : au bout de combien de mois le nombre d'abonnés double-t-il ? (à 0,01 près)", en: "Task 2: after how many months does the number of subscribers double? (to 0.01)", ans: 6.93, tol: 0.01, sFr: ["50 e^(0,1t) = 100 ⇔ e^(0,1t) = 2 ⇔ 0,1t = ln 2.", "t = 10 ln 2 ≈ 6,93 mois."], sEn: ["50 e^(0.1t) = 100 ⇔ e^(0.1t) = 2 ⇔ 0.1t = ln 2.", "t = 10 ln 2 ≈ 6.93 months."] }),
              essay({ d: 2, fr: "Tâche 3 : l'annonce de 100 000 abonnés en 6 mois est-elle réaliste ? Justifiez par un calcul.", en: "Task 3: is the claim of 100,000 subscribers in 6 months realistic? Justify with a calculation.", rubric: crit(1, 1, 0.5), sFr: ["N(6) = 50 e^(0,6) ≈ 50 × 1,822 ≈ 91,1 milliers, soit environ 91 100 abonnés.", "C'est inférieur à 100 000 : l'objectif n'est pas atteint en 6 mois.", "Il faut environ 6,93 mois (≈ 7 mois) pour doubler : l'annonce est un peu optimiste."], sEn: ["N(6) = 50 e^(0.6) ≈ 50 × 1.822 ≈ 91.1 thousand, i.e. about 91,100 subscribers.", "That is below 100,000: the target is not met in 6 months.", "Doubling takes about 6.93 months (≈ 7 months): the claim is slightly optimistic."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC TI – Mathématiques, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_ti-math-3",
    exam: "BAC_TI",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Mathématiques, sujet type n° 3",
    titleEn: "Baccalaureate TI – Mathematics, model paper no. 3",
    durationMin: mockMinutes("BAC_TI", "MATH", 7, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "MATH.INTEGRALES",
            titleFr: "Exercice 1 – Calcul intégral (5 points)",
            titleEn: "Exercise 1 – Integration (5 marks)",
            stemFr: "On calcule trois intégrales définies.",
            stemEn: "Three definite integrals are computed.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez ∫₀³ (x + 2) dx.", en: "1° Compute ∫₀³ (x + 2) dx.", ans: 10.5, sFr: ["∫₀³ (x + 2) dx = [x²/2 + 2x]₀³ = 4,5 + 6.", "= 10,5."], sEn: ["∫₀³ (x + 2) dx = [x²/2 + 2x]₀³ = 4.5 + 6.", "= 10.5."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez ∫₀¹ eˣ dx (à 0,01 près).", en: "2° Compute ∫₀¹ eˣ dx (to 0.01).", ans: 1.718, tol: 0.01, sFr: ["∫₀¹ eˣ dx = [eˣ]₀¹ = e − 1.", "≈ 1,718."], sEn: ["∫₀¹ eˣ dx = [eˣ]₀¹ = e − 1.", "≈ 1.718."] }),
              num({ d: 2, points: 1.5, fr: "3° Calculez l'aire sous la courbe y = x² entre x = 0 et x = 3.", en: "3° Compute the area under y = x² between x = 0 and x = 3.", ans: 9, sFr: ["Aire = ∫₀³ x² dx = [x³/3]₀³ = 27/3.", "= 9."], sEn: ["Area = ∫₀³ x² dx = [x³/3]₀³ = 27/3.", "= 9."] }),
            ],
          },
          {
            topic: "FM.ESPACE_TLE",
            titleFr: "Exercice 2 – Géométrie dans l'espace (4 points)",
            titleEn: "Exercise 2 – Geometry in space (4 marks)",
            stemFr: "Dans un repère orthonormé de l'espace, on donne les points A(1 ; 0 ; 2) et B(3 ; 2 ; 2).",
            stemEn: "In an orthonormal frame of space, consider the points A(1; 0; 2) and B(3; 2; 2).",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez la distance AB (à 0,01 près).", en: "1° Compute the distance AB (to 0.01).", ans: 2.828, tol: 0.01, sFr: ["AB = √((3−1)² + (2−0)² + (2−2)²) = √(4 + 4 + 0).", "AB = √8 = 2√2 ≈ 2,828."], sEn: ["AB = √((3−1)² + (2−0)² + (2−2)²) = √(4 + 4 + 0).", "AB = √8 = 2√2 ≈ 2.828."] }),
              num({ d: 2, points: 2, fr: "2° Donnez la cote (coordonnée z) du milieu I de [AB].", en: "2° Give the z-coordinate of the midpoint I of [AB].", ans: 2, sFr: ["z_I = (z_A + z_B)/2 = (2 + 2)/2.", "z_I = 2."], sEn: ["z_I = (z_A + z_B)/2 = (2 + 2)/2.", "z_I = 2."] }),
            ],
          },
          {
            topic: "MATH.SUITES",
            titleFr: "Exercice 3 – Suite géométrique (4 points)",
            titleEn: "Exercise 3 – Geometric sequence (4 marks)",
            stemFr: "Soit (uₙ) la suite géométrique de premier terme u₀ = 2 et de raison q = 3.",
            stemEn: "Let (uₙ) be the geometric sequence with first term u₀ = 2 and ratio q = 3.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez u₄.", en: "1° Compute u₄.", ans: 162, sFr: ["uₙ = u₀ qⁿ = 2 × 3ⁿ.", "u₄ = 2 × 81 = 162."], sEn: ["uₙ = u₀ qⁿ = 2 × 3ⁿ.", "u₄ = 2 × 81 = 162."] }),
              num({ d: 2, points: 2, fr: "2° Calculez S = u₀ + u₁ + u₂ + u₃ + u₄.", en: "2° Compute S = u₀ + u₁ + u₂ + u₃ + u₄.", ans: 242, sFr: ["S = u₀ (q⁵ − 1)/(q − 1) = 2 × (243 − 1)/2.", "S = 242."], sEn: ["S = u₀ (q⁵ − 1)/(q − 1) = 2 × (243 − 1)/2.", "S = 242."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.LN",
            titleFr: "Situation – Le niveau sonore d'un atelier à Douala (7 points)",
            titleEn: "Situation – The noise level of a workshop in Douala (7 marks)",
            stemFr: "Le niveau sonore est L = 10 log(I/I₀) en décibels (dB), avec I₀ = 10⁻¹² W/m². Un atelier de menuiserie de Douala a une intensité sonore I = 10⁻⁴ W/m². Le seuil de risque pour l'oreille est fixé à 85 dB.",
            stemEn: "The noise level is L = 10 log(I/I₀) in decibels (dB), with I₀ = 10⁻¹² W/m². A carpentry workshop in Douala has sound intensity I = 10⁻⁴ W/m². The ear-risk threshold is set at 85 dB.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez le niveau sonore L de l'atelier, en dB.", en: "Task 1: compute the workshop noise level L, in dB.", ans: 80, sFr: ["L = 10 log(10⁻⁴/10⁻¹²) = 10 log(10⁸).", "L = 10 × 8 = 80 dB."], sEn: ["L = 10 log(10⁻⁴/10⁻¹²) = 10 log(10⁸).", "L = 10 × 8 = 80 dB."] }),
              num({ d: 3, points: 2, fr: "Tâche 2 : si l'intensité sonore double, de combien augmente L, en dB (à 0,1 près) ?", en: "Task 2: if the sound intensity doubles, by how much does L increase, in dB (to 0.1)?", ans: 3, tol: 0.1, sFr: ["ΔL = 10 log(2I/I) = 10 log 2.", "ΔL ≈ 3,0 dB."], sEn: ["ΔL = 10 log(2I/I) = 10 log 2.", "ΔL ≈ 3.0 dB."] }),
              essay({ d: 2, fr: "Tâche 3 : l'atelier dépasse-t-il le seuil de risque ? Que se passe-t-il si l'on ajoute une seconde machine identique ? Conseillez le menuisier.", en: "Task 3: does the workshop exceed the risk threshold? What happens if a second identical machine is added? Advise the carpenter.", rubric: crit(1, 1, 0.5), sFr: ["80 dB < 85 dB : l'atelier est sous le seuil, mais proche.", "Une seconde machine identique double l'intensité, donc L ≈ 83 dB, toujours sous 85 dB mais la marge se réduit.", "Conseil : prévoir des protections auditives dès l'ajout de nouvelles machines."], sEn: ["80 dB < 85 dB: the workshop is below the threshold, but close.", "A second identical machine doubles the intensity, so L ≈ 83 dB, still below 85 dB but with a smaller margin.", "Advice: plan for hearing protection as soon as more machines are added."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC D ═══════════════════════════════
  // ───────────────────────────── BAC D – Mathématiques, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_d-math-3",
    exam: "BAC_D",
    subject: "MATH",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Mathématiques, sujet type n° 3",
    titleEn: "Baccalaureate D – Mathematics, model paper no. 3",
    durationMin: mockMinutes("BAC_D", "MATH", 8, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FM.EXP",
            titleFr: "Exercice 1 – Fonction exponentielle (4 points)",
            titleEn: "Exercise 1 – Exponential function (4 marks)",
            stemFr: "Soit f définie sur ℝ par f(x) = eˣ − x.",
            stemEn: "Let f be defined on ℝ by f(x) = eˣ − x.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Résolvez f ′(x) = 0.", en: "1° Solve f ′(x) = 0.", ans: 0, sFr: ["f ′(x) = eˣ − 1.", "f ′(x) = 0 ⇔ eˣ = 1 ⇔ x = 0."], sEn: ["f ′(x) = eˣ − 1.", "f ′(x) = 0 ⇔ eˣ = 1 ⇔ x = 0."] }),
              num({ d: 2, points: 2, fr: "2° Calculez le minimum de f (valeur f(0)).", en: "2° Compute the minimum of f (the value f(0)).", ans: 1, sFr: ["f(0) = e⁰ − 0 = 1 − 0.", "f(0) = 1."], sEn: ["f(0) = e⁰ − 0 = 1 − 0.", "f(0) = 1."] }),
            ],
          },
          {
            topic: "MATH.PROBA",
            titleFr: "Exercice 2 – Probabilités conditionnelles (5 points)",
            titleEn: "Exercise 2 – Conditional probability (5 marks)",
            stemFr: "Dans un troupeau, 20 % des vaches sont malades. Un test est positif pour 90 % des vaches malades et pour 10 % des vaches saines.",
            stemEn: "In a herd, 20% of the cows are sick. A test is positive for 90% of the sick cows and for 10% of the healthy cows.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la probabilité qu'une vache soit malade ET testée positive.", en: "1° Compute the probability that a cow is sick AND tests positive.", ans: 0.18, tol: 0.001, sFr: ["P = P(malade) × P(positif | malade) = 0,20 × 0,90.", "P = 0,18."], sEn: ["P = P(sick) × P(positive | sick) = 0.20 × 0.90.", "P = 0.18."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez la probabilité qu'une vache soit testée positive.", en: "2° Compute the probability that a cow tests positive.", ans: 0.26, tol: 0.001, sFr: ["P(positif) = 0,20×0,90 + 0,80×0,10 = 0,18 + 0,08.", "P(positif) = 0,26."], sEn: ["P(positive) = 0.20×0.90 + 0.80×0.10 = 0.18 + 0.08.", "P(positive) = 0.26."] }),
              num({ d: 3, points: 1.5, fr: "3° Une vache est positive. Quelle est la probabilité qu'elle soit malade (à 10⁻³ près) ?", en: "3° A cow tests positive. What is the probability it is sick (to 10⁻³)?", ans: 0.692, tol: 0.001, sFr: ["P(malade | positif) = 0,18 / 0,26.", "≈ 0,692."], sEn: ["P(sick | positive) = 0.18 / 0.26.", "≈ 0.692."] }),
            ],
          },
          {
            topic: "FM.STATS2",
            titleFr: "Exercice 3 – Statistiques à deux variables (4 points)",
            titleEn: "Exercise 3 – Bivariate statistics (4 marks)",
            stemFr: "Une entreprise relève ses dépenses de publicité x et ses ventes y (en millions de FCFA) : (1 ; 3), (2 ; 5), (3 ; 6) et (4 ; 8).",
            stemEn: "A company records its advertising spend x and its sales y (in million FCFA): (1; 3), (2; 5), (3; 6) and (4; 8).",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez la moyenne x̄.", en: "1° Compute the mean x̄.", ans: 2.5, sFr: ["x̄ = (1 + 2 + 3 + 4)/4 = 10/4.", "x̄ = 2,5."], sEn: ["x̄ = (1 + 2 + 3 + 4)/4 = 10/4.", "x̄ = 2.5."] }),
              num({ d: 1, points: 1.5, fr: "2° Calculez la moyenne ȳ.", en: "2° Compute the mean ȳ.", ans: 5.5, sFr: ["ȳ = (3 + 5 + 6 + 8)/4 = 22/4.", "ȳ = 5,5."], sEn: ["ȳ = (3 + 5 + 6 + 8)/4 = 22/4.", "ȳ = 5.5."] }),
              mcq({ d: 2, points: 1, fr: "3° La corrélation entre x et y est :", en: "3° The correlation between x and y is:", c: [{ fr: "Positive", en: "Positive" }, { fr: "Négative", en: "Negative" }, { fr: "Nulle", en: "Zero" }, { fr: "Impossible à dire", en: "Impossible to tell" }], ok: 0, sFr: ["Quand x augmente, y augmente aussi.", "La corrélation est positive."], sEn: ["As x increases, y also increases.", "The correlation is positive."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FM.LN",
            titleFr: "Situation – Le refroidissement d'un four de boulangerie à Maroua (7 points)",
            titleEn: "Situation – Cooling a bakery oven in Maroua (7 marks)",
            stemFr: "Après l'arrêt du four d'une boulangerie de Maroua, sa température (en °C) suit θ(t) = 25 + 175 e^(−0,05t), t en minutes. Le boulanger veut enfourner une nouvelle pâte dès que la température descend à 60 °C.",
            stemEn: "After a Maroua bakery oven is switched off, its temperature (in °C) follows θ(t) = 25 + 175 e^(−0.05t), t in minutes. The baker wants to load a new dough as soon as the temperature drops to 60 °C.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : quelle est la température du four à l'arrêt (t = 0), en °C ?", en: "Task 1: what is the oven temperature at switch-off (t = 0), in °C?", ans: 200, sFr: ["θ(0) = 25 + 175 e⁰ = 25 + 175.", "θ(0) = 200 °C."], sEn: ["θ(0) = 25 + 175 e⁰ = 25 + 175.", "θ(0) = 200 °C."] }),
              num({ d: 3, points: 2, fr: "Tâche 2 : au bout de combien de minutes la température atteint-elle 60 °C (à 0,1 près) ?", en: "Task 2: after how many minutes does the temperature reach 60 °C (to 0.1)?", ans: 32.19, tol: 0.1, sFr: ["60 = 25 + 175 e^(−0,05t) ⇔ 35 = 175 e^(−0,05t) ⇔ e^(−0,05t) = 0,2.", "−0,05t = ln 0,2 ⇒ t = 20 ln 5 ≈ 32,19 min."], sEn: ["60 = 25 + 175 e^(−0.05t) ⇔ 35 = 175 e^(−0.05t) ⇔ e^(−0.05t) = 0.2.", "−0.05t = ln 0.2 ⇒ t = 20 ln 5 ≈ 32.19 min."] }),
              essay({ d: 2, fr: "Tâche 3 : le boulanger peut-il enfourner après 30 min ? Justifiez par un calcul et conseillez-le.", en: "Task 3: can the baker load the oven after 30 min? Justify with a calculation and advise him.", rubric: crit(1, 1, 0.5), sFr: ["θ(30) = 25 + 175 e^(−1,5) ≈ 25 + 175 × 0,223 ≈ 64 °C.", "64 °C > 60 °C : la pâte risque de cuire trop vite.", "Conseil : attendre environ 32 min pour atteindre 60 °C."], sEn: ["θ(30) = 25 + 175 e^(−1.5) ≈ 25 + 175 × 0.223 ≈ 64 °C.", "64 °C > 60 °C: the dough risks cooking too fast.", "Advice: wait about 32 min to reach 60 °C."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Physique, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_d-phy-2",
    exam: "BAC_D",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Physique, sujet type n° 2",
    titleEn: "Baccalaureate D – Physics, model paper no. 2",
    durationMin: mockMinutes("BAC_D", "PHY", 8, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "PHY.MECANIQUE",
            titleFr: "Exercice 1 – Mouvement rectiligne (5 points)",
            titleEn: "Exercise 1 – Rectilinear motion (5 marks)",
            stemFr: "Un chariot part du repos et descend un plan incliné avec une accélération constante a = 2 m/s².",
            stemEn: "A cart starts from rest and goes down an incline with constant acceleration a = 2 m/s².",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez sa vitesse après 3 s, en m/s.", en: "1° Compute its speed after 3 s, in m/s.", ans: 6, sFr: ["v = a t = 2 × 3.", "v = 6 m/s."], sEn: ["v = a t = 2 × 3.", "v = 6 m/s."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez la distance parcourue en 3 s, en mètres.", en: "2° Compute the distance covered in 3 s, in metres.", ans: 9, sFr: ["d = ½ a t² = ½ × 2 × 3².", "d = 9 m."], sEn: ["d = ½ a t² = ½ × 2 × 3².", "d = 9 m."] }),
              tf({ d: 2, points: 2, fr: "3° Vrai ou faux : le mouvement est uniformément accéléré.", en: "3° True or false: the motion is uniformly accelerated.", ok: true, sFr: ["L'accélération est constante et non nulle.", "Le mouvement est donc uniformément accéléré : vrai."], sEn: ["The acceleration is constant and non-zero.", "So the motion is uniformly accelerated: true."] }),
            ],
          },
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Exercice 2 – Loi d'Ohm et puissance (5 points)",
            titleEn: "Exercise 2 – Ohm's law and power (5 marks)",
            stemFr: "Un conducteur ohmique de résistance R = 50 Ω est soumis à une tension continue U = 10 V.",
            stemEn: "A resistor R = 50 Ω is subjected to a constant voltage U = 10 V.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez l'intensité I qui le traverse, en ampères.", en: "1° Compute the current I through it, in amperes.", ans: 0.2, sFr: ["I = U/R = 10/50.", "I = 0,2 A."], sEn: ["I = U/R = 10/50.", "I = 0.2 A."] }),
              num({ d: 2, points: 1.5, fr: "2° Calculez la puissance dissipée P = U·I, en watts.", en: "2° Compute the dissipated power P = U·I, in watts.", ans: 2, sFr: ["P = U I = 10 × 0,2.", "P = 2 W."], sEn: ["P = U I = 10 × 0.2.", "P = 2 W."] }),
              num({ d: 2, points: 2, fr: "3° Calculez l'énergie dissipée en 1 heure, en joules.", en: "3° Compute the energy dissipated in 1 hour, in joules.", ans: 7200, sFr: ["E = P t = 2 × 3 600.", "E = 7 200 J."], sEn: ["E = P t = 2 × 3,600.", "E = 7,200 J."] }),
            ],
          },
          {
            topic: "FS.PHY.OSC_MECA",
            titleFr: "Exercice 3 – Pendule simple (4 points)",
            titleEn: "Exercise 3 – Simple pendulum (4 marks)",
            stemFr: "Un pendule simple de longueur L = 1 m oscille avec de petites amplitudes. On prend g = 10 m/s² et π ≈ 3,14.",
            stemEn: "A simple pendulum of length L = 1 m oscillates with small amplitudes. Take g = 10 m/s² and π ≈ 3.14.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la période T = 2π√(L/g), en secondes (à 0,02 près).", en: "1° Compute the period T = 2π√(L/g), in seconds (to 0.02).", ans: 1.99, tol: 0.02, sFr: ["T = 2π√(1/10) = 2 × 3,14 × 0,316.", "T ≈ 1,99 s."], sEn: ["T = 2π√(1/10) = 2 × 3.14 × 0.316.", "T ≈ 1.99 s."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : la période d'un pendule simple ne dépend pas de la masse.", en: "2° True or false: the period of a simple pendulum does not depend on the mass.", ok: true, sFr: ["T = 2π√(L/g) ne contient pas la masse.", "La période est indépendante de la masse : vrai."], sEn: ["T = 2π√(L/g) does not contain the mass.", "The period is independent of the mass: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Situation – La médecine nucléaire à l'hôpital de Yaoundé (6 points)",
            titleEn: "Situation – Nuclear medicine at the Yaoundé hospital (6 marks)",
            stemFr: "En imagerie médicale, on utilise le technétium 99m, de demi-vie T = 6 h. À 8 h, on injecte à un patient une activité A₀ = 800 MBq.",
            stemEn: "In medical imaging, technetium-99m with half-life T = 6 h is used. At 8 a.m., a patient receives an activity A₀ = 800 MBq.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : quelle est l'activité à 14 h, en MBq ?", en: "Task 1: what is the activity at 2 p.m., in MBq?", ans: 400, sFr: ["De 8 h à 14 h : 6 h = 1 demi-vie.", "A = A₀/2 = 800/2 = 400 MBq."], sEn: ["From 8 a.m. to 2 p.m.: 6 h = 1 half-life.", "A = A₀/2 = 800/2 = 400 MBq."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : quelle est l'activité à 20 h, en MBq ?", en: "Task 2: what is the activity at 8 p.m., in MBq?", ans: 200, sFr: ["De 8 h à 20 h : 12 h = 2 demi-vies.", "A = A₀/2² = 800/4 = 200 MBq."], sEn: ["From 8 a.m. to 8 p.m.: 12 h = 2 half-lives.", "A = A₀/2² = 800/4 = 200 MBq."] }),
              essay({ d: 2, fr: "Tâche 3 : pourquoi préfère-t-on un radioélément de courte demi-vie en médecine ? Argumentez.", en: "Task 3: why is a short-half-life radioelement preferred in medicine? Argue.", rubric: crit(1, 0.5, 0), sFr: ["L'activité chute rapidement, ce qui limite l'exposition du patient aux rayonnements.", "Le produit disparaît vite de l'organisme après l'examen.", "Conclusion : une courte demi-vie réduit le risque pour la santé du patient."], sEn: ["The activity falls quickly, limiting the patient's radiation exposure.", "The product leaves the body soon after the examination.", "Conclusion: a short half-life reduces the health risk to the patient."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Physique, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_d-phy-3",
    exam: "BAC_D",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Physique, sujet type n° 3",
    titleEn: "Baccalaureate D – Physics, model paper no. 3",
    durationMin: mockMinutes("BAC_D", "PHY", 8, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "FS.PHY.ALTERNATIF",
            titleFr: "Exercice 1 – Transformateur (5 points)",
            titleEn: "Exercise 1 – Transformer (5 marks)",
            stemFr: "Un transformateur abaisseur idéal possède un primaire de N₁ = 1 000 spires sous U₁ = 220 V et doit délivrer U₂ = 22 V au secondaire.",
            stemEn: "An ideal step-down transformer has a primary of N₁ = 1,000 turns under U₁ = 220 V and must deliver U₂ = 22 V at the secondary.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez le nombre de spires N₂ du secondaire.", en: "1° Compute the number of turns N₂ of the secondary.", ans: 100, sFr: ["U₂/U₁ = N₂/N₁ ⇒ N₂ = N₁ × U₂/U₁ = 1 000 × 22/220.", "N₂ = 100 spires."], sEn: ["U₂/U₁ = N₂/N₁ ⇒ N₂ = N₁ × U₂/U₁ = 1,000 × 22/220.", "N₂ = 100 turns."] }),
              num({ d: 2, points: 1.5, fr: "2° Pour une puissance P = 44 W au secondaire, calculez I₂ = P/U₂, en ampères.", en: "2° For a power P = 44 W at the secondary, compute I₂ = P/U₂, in amperes.", ans: 2, sFr: ["I₂ = P/U₂ = 44/22.", "I₂ = 2 A."], sEn: ["I₂ = P/U₂ = 44/22.", "I₂ = 2 A."] }),
              tf({ d: 2, points: 1.5, fr: "3° Vrai ou faux : un transformateur fonctionne en courant continu.", en: "3° True or false: a transformer works with direct current.", ok: false, sFr: ["Le transformateur a besoin d'un flux variable, donc d'un courant alternatif.", "En courant continu, il ne fonctionne pas : faux."], sEn: ["A transformer needs a varying flux, so an alternating current.", "With direct current it does not work: false."] }),
            ],
          },
          {
            topic: "FS.PHY.GRAVITATION",
            titleFr: "Exercice 2 – Poids et gravitation (5 points)",
            titleEn: "Exercise 2 – Weight and gravitation (5 marks)",
            stemFr: "On considère un astronaute de masse m = 60 kg. On donne g_Terre = 10 N/kg et g_Lune = 1,6 N/kg.",
            stemEn: "Consider an astronaut of mass m = 60 kg. Take g_Earth = 10 N/kg and g_Moon = 1.6 N/kg.",
            questions: [
              num({ d: 1, points: 2, fr: "1° Calculez son poids sur la Terre, en newtons.", en: "1° Compute his weight on Earth, in newtons.", ans: 600, sFr: ["P = m g = 60 × 10.", "P = 600 N."], sEn: ["P = m g = 60 × 10.", "P = 600 N."] }),
              num({ d: 1, points: 1.5, fr: "2° Calculez son poids sur la Lune, en newtons.", en: "2° Compute his weight on the Moon, in newtons.", ans: 96, sFr: ["P = m g_Lune = 60 × 1,6.", "P = 96 N."], sEn: ["P = m g_Moon = 60 × 1.6.", "P = 96 N."] }),
              tf({ d: 2, points: 1.5, fr: "3° Vrai ou faux : la masse de l'astronaute est la même sur la Terre et sur la Lune.", en: "3° True or false: the astronaut's mass is the same on Earth and on the Moon.", ok: true, sFr: ["La masse est une grandeur invariable ; seul le poids change.", "Vrai."], sEn: ["Mass is an invariant quantity; only weight changes.", "True."] }),
            ],
          },
          {
            topic: "FS.PHY.PHOTON",
            titleFr: "Exercice 3 – Énergie d'un photon (4 points)",
            titleEn: "Exercise 3 – Photon energy (4 marks)",
            stemFr: "On étudie une lumière de longueur d'onde λ = 500 nm. On donne c = 3×10⁸ m/s et h = 6,6×10⁻³⁴ J·s.",
            stemEn: "Light of wavelength λ = 500 nm is studied. Take c = 3×10⁸ m/s and h = 6.6×10⁻³⁴ J·s.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez l'énergie d'un photon E = hc/λ, en joules.", en: "1° Compute the energy of a photon E = hc/λ, in joules.", ans: 3.96e-19, tol: 1e-21, sFr: ["E = hc/λ = (6,6×10⁻³⁴ × 3×10⁸) / (500×10⁻⁹).", "E = 3,96×10⁻¹⁹ J."], sEn: ["E = hc/λ = (6.6×10⁻³⁴ × 3×10⁸) / (500×10⁻⁹).", "E = 3.96×10⁻¹⁹ J."] }),
              mcq({ d: 2, points: 2, fr: "2° Un photon de plus courte longueur d'onde transporte une énergie :", en: "2° A photon of shorter wavelength carries an energy that is:", c: [{ fr: "Plus grande", en: "Larger" }, { fr: "Plus petite", en: "Smaller" }, { fr: "Identique", en: "The same" }, { fr: "Nulle", en: "Zero" }], ok: 0, sFr: ["E = hc/λ : l'énergie est inversement proportionnelle à λ.", "Une plus courte longueur d'onde donne une énergie plus grande."], sEn: ["E = hc/λ: energy is inversely proportional to λ.", "A shorter wavelength gives a larger energy."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Situation – La facture d'électricité d'une famille à Bafia (6 points)",
            titleEn: "Situation – A family's electricity bill in Bafia (6 marks)",
            stemFr: "Une famille de Bafia utilise 5 lampes de 60 W, allumées 5 heures par jour. Le prix du kilowattheure est de 80 FCFA.",
            stemEn: "A family in Bafia uses 5 lamps of 60 W, on for 5 hours a day. The price of a kilowatt-hour is 80 FCFA.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez l'énergie consommée par jour, en kWh.", en: "Task 1: compute the energy used per day, in kWh.", ans: 1.5, sFr: ["Puissance totale = 5 × 60 = 300 W ; énergie = 300 × 5 = 1 500 Wh.", "= 1,5 kWh."], sEn: ["Total power = 5 × 60 = 300 W; energy = 300 × 5 = 1,500 Wh.", "= 1.5 kWh."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez le coût pour 30 jours, en FCFA.", en: "Task 2: compute the cost for 30 days, in FCFA.", ans: 3600, sFr: ["Énergie mensuelle = 1,5 × 30 = 45 kWh.", "Coût = 45 × 80 = 3 600 FCFA."], sEn: ["Monthly energy = 1.5 × 30 = 45 kWh.", "Cost = 45 × 80 = 3,600 FCFA."] }),
              essay({ d: 2, fr: "Tâche 3 : en remplaçant les lampes par des LED de 10 W, quelle économie mensuelle réalise-t-on ? Justifiez.", en: "Task 3: replacing the lamps with 10 W LEDs, what monthly saving is achieved? Justify.", rubric: crit(1, 0.5, 0), sFr: ["Avec les LED : 5 × 10 × 5 = 250 Wh/jour = 0,25 kWh ; coût mensuel = 0,25 × 30 × 80 = 600 FCFA.", "Économie = 3 600 − 600 = 3 000 FCFA par mois.", "Conclusion : les LED divisent la facture d'éclairage par 6."], sEn: ["With LEDs: 5 × 10 × 5 = 250 Wh/day = 0.25 kWh; monthly cost = 0.25 × 30 × 80 = 600 FCFA.", "Saving = 3,600 − 600 = 3,000 FCFA per month.", "Conclusion: LEDs cut the lighting bill by a factor of 6."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Chimie, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_d-chi-2",
    exam: "BAC_D",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Chimie, sujet type n° 2",
    titleEn: "Baccalaureate D – Chemistry, model paper no. 2",
    durationMin: mockMinutes("BAC_D", "CHI", 8, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "FS.CHI.ALCOOLS",
            titleFr: "Exercice 1 – Oxydation des alcools (5 points)",
            titleEn: "Exercise 1 – Oxidation of alcohols (5 marks)",
            stemFr: "On étudie l'oxydation ménagée de l'éthanol CH₃CH₂OH.",
            stemEn: "We study the mild oxidation of ethanol CH₃CH₂OH.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quelle est la classe de l'éthanol ?", en: "1° What is the class of ethanol?", c: [{ fr: "Alcool primaire", en: "Primary alcohol" }, { fr: "Alcool secondaire", en: "Secondary alcohol" }, { fr: "Alcool tertiaire", en: "Tertiary alcohol" }, { fr: "Phénol", en: "Phenol" }], ok: 0, sFr: ["Le carbone portant −OH est lié à un seul autre carbone.", "L'éthanol est un alcool primaire."], sEn: ["The carbon bearing −OH is bonded to only one other carbon.", "Ethanol is a primary alcohol."] }),
              mcq({ d: 2, points: 2, fr: "2° L'oxydation ménagée d'un alcool primaire donne successivement :", en: "2° The mild oxidation of a primary alcohol gives in turn:", c: [{ fr: "Un aldéhyde puis un acide carboxylique", en: "An aldehyde then a carboxylic acid" }, { fr: "Une cétone", en: "A ketone" }, { fr: "Un ester", en: "An ester" }, { fr: "Un alcane", en: "An alkane" }], ok: 0, sFr: ["Un alcool primaire s'oxyde d'abord en aldéhyde, puis en acide carboxylique.", "Ici : éthanal puis acide éthanoïque."], sEn: ["A primary alcohol oxidises first to an aldehyde, then to a carboxylic acid.", "Here: ethanal then ethanoic acid."] }),
              tf({ d: 2, points: 1.5, fr: "3° Vrai ou faux : un alcool tertiaire ne subit pas d'oxydation ménagée.", en: "3° True or false: a tertiary alcohol does not undergo mild oxidation.", ok: true, sFr: ["Le carbone portant −OH d'un alcool tertiaire ne porte pas d'hydrogène.", "Il n'y a pas d'oxydation ménagée : vrai."], sEn: ["The −OH carbon of a tertiary alcohol bears no hydrogen.", "There is no mild oxidation: true."] }),
            ],
          },
          {
            topic: "CHI.ACIDE_BASE",
            titleFr: "Exercice 2 – pH d'une base forte (4 points)",
            titleEn: "Exercise 2 – pH of a strong base (4 marks)",
            stemFr: "On considère une solution de soude (Na⁺ + HO⁻) de concentration C = 10⁻³ mol/L. À 25 °C, Kₑ = 10⁻¹⁴.",
            stemEn: "Consider a sodium hydroxide solution (Na⁺ + HO⁻) of concentration C = 10⁻³ mol/L. At 25 °C, Kₑ = 10⁻¹⁴.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez le pH de la solution.", en: "1° Compute the pH of the solution.", ans: 11, sFr: ["[HO⁻] = 10⁻³ donc [H₃O⁺] = 10⁻¹⁴/10⁻³ = 10⁻¹¹.", "pH = −log(10⁻¹¹) = 11."], sEn: ["[HO⁻] = 10⁻³ so [H₃O⁺] = 10⁻¹⁴/10⁻³ = 10⁻¹¹.", "pH = −log(10⁻¹¹) = 11."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : une base forte est totalement dissociée dans l'eau.", en: "2° True or false: a strong base is fully dissociated in water.", ok: true, sFr: ["Une base forte réagit totalement avec l'eau.", "Elle est totalement dissociée : vrai."], sEn: ["A strong base reacts completely with water.", "It is fully dissociated: true."] }),
            ],
          },
          {
            topic: "FS.CHI.ESTERS",
            titleFr: "Exercice 3 – Hydrolyse et saponification (5 points)",
            titleEn: "Exercise 3 – Hydrolysis and saponification (5 marks)",
            stemFr: "On s'intéresse aux réactions des esters avec l'eau et avec la soude.",
            stemEn: "We consider the reactions of esters with water and with sodium hydroxide.",
            questions: [
              mcq({ d: 2, points: 2.5, fr: "1° La saponification d'un ester par la soude produit :", en: "1° The saponification of an ester by sodium hydroxide produces:", c: [{ fr: "Un alcool et un ion carboxylate (savon)", en: "An alcohol and a carboxylate ion (soap)" }, { fr: "Un ester et de l'eau", en: "An ester and water" }, { fr: "Un alcane et du dihydrogène", en: "An alkane and hydrogen" }, { fr: "Deux alcools", en: "Two alcohols" }], ok: 0, sFr: ["Ester + HO⁻ → ion carboxylate + alcool.", "L'ion carboxylate à longue chaîne est un savon."], sEn: ["Ester + HO⁻ → carboxylate ion + alcohol.", "The long-chain carboxylate ion is a soap."] }),
              tf({ d: 2, points: 2.5, fr: "2° Vrai ou faux : la saponification est une réaction totale (non limitée).", en: "2° True or false: saponification is a total (non-limited) reaction.", ok: true, sFr: ["Contrairement à l'hydrolyse, la saponification est totale.", "Vrai."], sEn: ["Unlike hydrolysis, saponification is total.", "True."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Situation – Le contrôle d'un acide au laboratoire de Limbe (6 points)",
            titleEn: "Situation – Checking an acid at the Limbe laboratory (6 marks)",
            stemFr: "Un laborantin de Limbe dose V_a = 20 mL d'une solution d'acide chlorhydrique par de la soude de concentration C_b = 0,1 mol/L. L'équivalence est atteinte pour V_b = 18 mL.",
            stemEn: "A technician in Limbe titrates V_a = 20 mL of a hydrochloric acid solution with sodium hydroxide of concentration C_b = 0.1 mol/L. Equivalence is reached at V_b = 18 mL.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez la quantité de matière d'acide, en mmol.", en: "Task 1: compute the amount of acid, in mmol.", ans: 1.8, sFr: ["n = C_b V_b = 0,1 × 18.", "n = 1,8 mmol."], sEn: ["n = C_b V_b = 0.1 × 18.", "n = 1.8 mmol."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez la concentration C_a de l'acide, en mol/L.", en: "Task 2: compute the acid concentration C_a, in mol/L.", ans: 0.09, tol: 0.001, sFr: ["C_a = n/V_a = 1,8 mmol / 20 mL.", "C_a = 0,09 mol/L."], sEn: ["C_a = n/V_a = 1.8 mmol / 20 mL.", "C_a = 0.09 mol/L."] }),
              essay({ d: 2, fr: "Tâche 3 : quel est le pH à l'équivalence et quel indicateur coloré choisir ? Justifiez.", en: "Task 3: what is the pH at equivalence and which indicator should be chosen? Justify.", rubric: crit(1, 0.5, 0), sFr: ["HCl est un acide fort dosé par une base forte : à l'équivalence, pH = 7 (neutre).", "On choisit un indicateur virant vers 7, comme le bleu de bromothymol.", "Conclusion : l'équivalence se repère au virage du bleu de bromothymol."], sEn: ["HCl is a strong acid titrated by a strong base: at equivalence, pH = 7 (neutral).", "Choose an indicator changing colour near 7, such as bromothymol blue.", "Conclusion: equivalence is marked by the bromothymol blue colour change."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – Chimie, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_d-chi-3",
    exam: "BAC_D",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat D – Chimie, sujet type n° 3",
    titleEn: "Baccalaureate D – Chemistry, model paper no. 3",
    durationMin: mockMinutes("BAC_D", "CHI", 7, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "FS.CHI.AMINES_AA",
            titleFr: "Exercice 1 – Acides aminés (5 points)",
            titleEn: "Exercise 1 – Amino acids (5 marks)",
            stemFr: "On étudie la structure et les propriétés des acides α-aminés, constituants des protéines.",
            stemEn: "We study the structure and properties of α-amino acids, the building blocks of proteins.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quelles fonctions un acide α-aminé possède-t-il ?", en: "1° Which functional groups does an α-amino acid have?", c: [{ fr: "Une amine −NH₂ et un acide carboxylique −COOH", en: "An amine −NH₂ and a carboxylic acid −COOH" }, { fr: "Deux amines", en: "Two amines" }, { fr: "Un alcool et un aldéhyde", en: "An alcohol and an aldehyde" }, { fr: "Un ester et une cétone", en: "An ester and a ketone" }], ok: 0, sFr: ["Un acide α-aminé porte sur le même carbone −NH₂ et −COOH.", "Il a donc une fonction amine et une fonction acide carboxylique."], sEn: ["An α-amino acid bears −NH₂ and −COOH on the same carbon.", "So it has an amine and a carboxylic acid group."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : en solution, un acide aminé peut exister sous forme de zwitterion (amphion).", en: "2° True or false: in solution, an amino acid can exist as a zwitterion.", ok: true, sFr: ["Le −COOH cède un H⁺ au −NH₂ : −COO⁻ et −NH₃⁺.", "C'est l'amphion (zwitterion) : vrai."], sEn: ["The −COOH gives an H⁺ to the −NH₂: −COO⁻ and −NH₃⁺.", "This is the zwitterion: true."] }),
              mcq({ d: 2, points: 1.5, fr: "3° La liaison entre deux acides aminés s'appelle :", en: "3° The bond between two amino acids is called:", c: [{ fr: "Liaison peptidique", en: "Peptide bond" }, { fr: "Liaison ester", en: "Ester bond" }, { fr: "Liaison ionique", en: "Ionic bond" }, { fr: "Liaison hydrogène", en: "Hydrogen bond" }], ok: 0, sFr: ["La fonction acide de l'un réagit avec l'amine de l'autre.", "Il se forme une liaison peptidique (amide)."], sEn: ["The acid group of one reacts with the amine of the other.", "A peptide (amide) bond forms."] }),
            ],
          },
          {
            topic: "PF.CHI.TAMPONS",
            titleFr: "Exercice 2 – Solutions tampons (4 points)",
            titleEn: "Exercise 2 – Buffer solutions (4 marks)",
            stemFr: "On s'intéresse aux propriétés d'une solution tampon.",
            stemEn: "We consider the properties of a buffer solution.",
            questions: [
              mcq({ d: 2, points: 2, fr: "1° Une solution tampon a pour propriété de :", en: "1° A buffer solution has the property of:", c: [{ fr: "Maintenir un pH ~constant malgré l'ajout modéré d'acide ou de base", en: "Keeping a ~constant pH despite moderate addition of acid or base" }, { fr: "Augmenter fortement le pH", en: "Strongly raising the pH" }, { fr: "Supprimer tous les ions H₃O⁺", en: "Removing all H₃O⁺ ions" }, { fr: "Conduire à pH = 0", en: "Leading to pH = 0" }], ok: 0, sFr: ["Un tampon résiste aux variations de pH.", "Son pH reste quasi constant lors d'ajouts modérés."], sEn: ["A buffer resists pH changes.", "Its pH stays almost constant under moderate additions."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : un mélange d'un acide faible et de sa base conjuguée forme un tampon.", en: "2° True or false: a mixture of a weak acid and its conjugate base forms a buffer.", ok: true, sFr: ["Le couple acide faible / base conjuguée amortit les variations de pH.", "C'est bien un tampon : vrai."], sEn: ["The weak-acid / conjugate-base couple damps pH changes.", "It is indeed a buffer: true."] }),
            ],
          },
          {
            topic: "FS.CHI.PILES",
            titleFr: "Exercice 3 – Quantité d'électricité (5 points)",
            titleEn: "Exercise 3 – Quantity of electricity (5 marks)",
            stemFr: "Une pile de force électromotrice E = 1,5 V débite un courant d'intensité I = 0,3 A pendant 10 minutes.",
            stemEn: "A cell with emf E = 1.5 V delivers a current I = 0.3 A for 10 minutes.",
            questions: [
              num({ d: 2, points: 2.5, fr: "1° Calculez la quantité d'électricité Q = I·t débitée, en coulombs.", en: "1° Compute the quantity of electricity Q = I·t delivered, in coulombs.", ans: 180, sFr: ["Q = I t = 0,3 × (10 × 60).", "Q = 0,3 × 600 = 180 C."], sEn: ["Q = I t = 0.3 × (10 × 60).", "Q = 0.3 × 600 = 180 C."] }),
              num({ d: 2, points: 2.5, fr: "2° Calculez l'énergie électrique fournie E_él = E·I·t, en joules.", en: "2° Compute the electrical energy supplied E_el = E·I·t, in joules.", ans: 270, sFr: ["E_él = E Q = 1,5 × 180.", "E_él = 270 J."], sEn: ["E_el = E Q = 1.5 × 180.", "E_el = 270 J."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Situation – L'identification d'un alcool au laboratoire (6 points)",
            titleEn: "Situation – Identifying an alcohol in the laboratory (6 marks)",
            stemFr: "Un élève de Bertoua étudie un composé A de formule C₃H₈O. Par oxydation ménagée, A donne un composé qui réagit avec la 2,4-DNPH (groupe carbonyle) mais pas avec la liqueur de Fehling.",
            stemEn: "A student in Bertoua studies a compound A with formula C₃H₈O. By mild oxidation, A gives a compound that reacts with 2,4-DNPH (carbonyl group) but not with Fehling's solution.",
            questions: [
              mcq({ d: 2, points: 2, fr: "Tâche 1 : de quelle classe d'alcool s'agit-il ?", en: "Task 1: which class of alcohol is it?", c: [{ fr: "Secondaire (oxydé en cétone)", en: "Secondary (oxidised to a ketone)" }, { fr: "Primaire (oxydé en aldéhyde)", en: "Primary (oxidised to an aldehyde)" }, { fr: "Tertiaire (non oxydable)", en: "Tertiary (non-oxidisable)" }, { fr: "Aucune de ces réponses", en: "None of these" }], ok: 0, sFr: ["Le produit réagit avec la DNPH (carbonyle) mais pas avec Fehling (pas d'aldéhyde).", "C'est donc une cétone : A est un alcool secondaire."], sEn: ["The product reacts with DNPH (carbonyl) but not with Fehling (no aldehyde).", "So it is a ketone: A is a secondary alcohol."] }),
              essay({ d: 2, points: 4, fr: "Tâche 2 : nommez A, donnez sa formule semi-développée et justifiez à l'aide du produit d'oxydation.", en: "Task 2: name A, give its condensed structural formula and justify using the oxidation product.", rubric: [["identite", "A est identifié comme le propan-2-ol", "A is identified as propan-2-ol", 1.5], ["formule", "La formule semi-développée CH₃−CHOH−CH₃ est correcte", "The formula CH₃−CHOH−CH₃ is correct", 1.5], ["justif", "La justification par la cétone (propanone) est claire", "The justification via the ketone (propanone) is clear", 1]], sFr: ["A est le propan-2-ol, de formule CH₃−CHOH−CH₃.", "Son oxydation ménagée donne la propanone CH₃−CO−CH₃, une cétone.", "La cétone réagit avec la DNPH mais pas avec Fehling, ce qui confirme un alcool secondaire."], sEn: ["A is propan-2-ol, formula CH₃−CHOH−CH₃.", "Its mild oxidation gives propanone CH₃−CO−CH₃, a ketone.", "The ketone reacts with DNPH but not with Fehling, confirming a secondary alcohol."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – SVT, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_d-svt-2",
    exam: "BAC_D",
    subject: "SVT",
    kind: "PAPER",
    titleFr: "Baccalauréat D – SVT, sujet type n° 2",
    titleEn: "Baccalaureate D – Biology, model paper no. 2",
    durationMin: mockMinutes("BAC_D", "SVT", 8, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "SVT.IMMUNO",
            titleFr: "Exercice 1 – Immunologie (5 points)",
            titleEn: "Exercise 1 – Immunology (5 marks)",
            stemFr: "On s'intéresse aux défenses spécifiques de l'organisme.",
            stemEn: "We consider the body's specific defences.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Quelles cellules assurent l'immunité spécifique ?", en: "1° Which cells provide specific immunity?", c: [{ fr: "Les lymphocytes", en: "The lymphocytes" }, { fr: "Les globules rouges", en: "The red blood cells" }, { fr: "Les plaquettes", en: "The platelets" }, { fr: "Les neurones", en: "The neurons" }], ok: 0, sFr: ["L'immunité spécifique repose sur les lymphocytes B et T.", "Les lymphocytes reconnaissent un antigène précis."], sEn: ["Specific immunity relies on B and T lymphocytes.", "Lymphocytes recognise a specific antigen."] }),
              mcq({ d: 2, points: 2, fr: "2° Les anticorps sont produits par :", en: "2° Antibodies are produced by:", c: [{ fr: "Les lymphocytes B (plasmocytes)", en: "The B lymphocytes (plasma cells)" }, { fr: "Les lymphocytes T8", en: "The T8 lymphocytes" }, { fr: "Les hématies", en: "The red cells" }, { fr: "Les neurones", en: "The neurons" }], ok: 0, sFr: ["Les lymphocytes B se différencient en plasmocytes.", "Les plasmocytes sécrètent les anticorps."], sEn: ["B lymphocytes differentiate into plasma cells.", "Plasma cells secrete the antibodies."] }),
              tf({ d: 2, points: 1.5, fr: "3° Vrai ou faux : un vaccin provoque une immunité active.", en: "3° True or false: a vaccine triggers active immunity.", ok: true, sFr: ["Le vaccin fait produire par l'organisme ses propres anticorps.", "C'est une immunité active : vrai."], sEn: ["The vaccine makes the body produce its own antibodies.", "This is active immunity: true."] }),
            ],
          },
          {
            topic: "SVT.GENETIQUE",
            titleFr: "Exercice 2 – Monohybridisme (5 points)",
            titleEn: "Exercise 2 – Monohybrid cross (5 marks)",
            stemFr: "On croise deux plants de haricot hétérozygotes Aa (l'allèle A, graine lisse, domine l'allèle a, graine ridée).",
            stemEn: "Two heterozygous bean plants Aa are crossed (allele A, smooth seed, dominates allele a, wrinkled seed).",
            questions: [
              num({ d: 2, points: 2, fr: "1° Proportion de descendants à graine lisse (phénotype dominant) ?", en: "1° Proportion of offspring with smooth seed (dominant phenotype)?", ans: 0.75, tol: 0.001, sFr: ["Aa × Aa donne 1 AA : 2 Aa : 1 aa.", "Lisses = 3/4 = 0,75."], sEn: ["Aa × Aa gives 1 AA : 2 Aa : 1 aa.", "Smooth = 3/4 = 0.75."] }),
              num({ d: 2, points: 1.5, fr: "2° Proportion de descendants à graine ridée (aa) ?", en: "2° Proportion of offspring with wrinkled seed (aa)?", ans: 0.25, tol: 0.001, sFr: ["Le génotype aa a une probabilité 1/4.", "Ridées = 0,25."], sEn: ["The genotype aa has probability 1/4.", "Wrinkled = 0.25."] }),
              num({ d: 2, points: 1.5, fr: "3° Proportion d'hétérozygotes Aa parmi les descendants ?", en: "3° Proportion of heterozygotes Aa among the offspring?", ans: 0.5, tol: 0.001, sFr: ["Les Aa représentent 2/4 des descendants.", "= 0,5."], sEn: ["The Aa make up 2/4 of the offspring.", "= 0.5."] }),
            ],
          },
          {
            topic: "FS.SVT.GLYCEMIE",
            titleFr: "Exercice 3 – Régulation de la glycémie (4 points)",
            titleEn: "Exercise 3 – Blood sugar regulation (4 marks)",
            stemFr: "On étudie les hormones qui contrôlent le taux de glucose dans le sang.",
            stemEn: "We study the hormones that control the blood glucose level.",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Quelle hormone fait baisser la glycémie ?", en: "1° Which hormone lowers blood sugar?", c: [{ fr: "L'insuline", en: "Insulin" }, { fr: "Le glucagon", en: "Glucagon" }, { fr: "L'adrénaline", en: "Adrenaline" }, { fr: "La testostérone", en: "Testosterone" }], ok: 0, sFr: ["L'insuline, sécrétée par le pancréas, favorise le stockage du glucose.", "Elle fait baisser la glycémie."], sEn: ["Insulin, secreted by the pancreas, promotes glucose storage.", "It lowers blood sugar."] }),
              mcq({ d: 2, points: 2, fr: "2° Quelle hormone fait monter la glycémie ?", en: "2° Which hormone raises blood sugar?", c: [{ fr: "Le glucagon", en: "Glucagon" }, { fr: "L'insuline", en: "Insulin" }, { fr: "La mélatonine", en: "Melatonin" }, { fr: "L'ocytocine", en: "Oxytocin" }], ok: 0, sFr: ["Le glucagon libère le glucose stocké dans le foie.", "Il fait monter la glycémie."], sEn: ["Glucagon releases glucose stored in the liver.", "It raises blood sugar."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "FS.SVT.ECOLOGIE",
            titleFr: "Situation – Une chaîne alimentaire près de Kribi (6 points)",
            titleEn: "Situation – A food chain near Kribi (6 marks)",
            stemFr: "Dans une forêt près de Kribi, on observe la chaîne alimentaire : herbe → criquet → grenouille → serpent. Les habitants capturent massivement les grenouilles pour les vendre.",
            stemEn: "In a forest near Kribi, the food chain is: grass → grasshopper → frog → snake. Locals catch frogs in large numbers to sell them.",
            questions: [
              mcq({ d: 1, points: 2, fr: "Tâche 1 : dans cette chaîne, la grenouille est un :", en: "Task 1: in this chain, the frog is a:", c: [{ fr: "Consommateur secondaire", en: "Secondary consumer" }, { fr: "Producteur", en: "Producer" }, { fr: "Consommateur primaire", en: "Primary consumer" }, { fr: "Décomposeur", en: "Decomposer" }], ok: 0, sFr: ["La grenouille mange le criquet, qui est un consommateur primaire.", "La grenouille est donc un consommateur secondaire."], sEn: ["The frog eats the grasshopper, a primary consumer.", "So the frog is a secondary consumer."] }),
              essay({ d: 2, points: 4, fr: "Tâche 2 : expliquez les conséquences de la disparition des grenouilles sur la chaîne, puis proposez une mesure de protection.", en: "Task 2: explain the consequences of the frogs disappearing on the chain, then propose a protection measure.", rubric: [["criquets", "L'augmentation des criquets (ravageurs) est expliquée", "The rise of grasshoppers (pests) is explained", 1.5], ["serpents", "La raréfaction des serpents (prédateurs) est expliquée", "The decline of snakes (predators) is explained", 1.5], ["mesure", "Une mesure de protection pertinente est proposée", "A relevant protection measure is proposed", 1]], sFr: ["Sans grenouilles, les criquets se multiplient et ravagent les cultures d'herbe.", "Les serpents, privés de proies, se raréfient à leur tour : l'équilibre est rompu.", "Mesure : réglementer ou limiter la capture des grenouilles (quotas, périodes de repos)."], sEn: ["Without frogs, grasshoppers multiply and ravage the grass crops.", "Snakes, deprived of prey, also become scarce: the balance breaks.", "Measure: regulate or limit frog catching (quotas, closed seasons)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC D – SVT, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_d-svt-3",
    exam: "BAC_D",
    subject: "SVT",
    kind: "PAPER",
    titleFr: "Baccalauréat D – SVT, sujet type n° 3",
    titleEn: "Baccalaureate D – Biology, model paper no. 3",
    durationMin: mockMinutes("BAC_D", "SVT", 8, 2),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (14 points)",
        titleEn: "Part A – Assessment of resources (14 marks)",
        blocks: [
          {
            topic: "SVT.GENETIQUE",
            titleFr: "Exercice 1 – Groupes sanguins (5 points)",
            titleEn: "Exercise 1 – Blood groups (5 marks)",
            stemFr: "On étudie l'hérédité du système sanguin ABO.",
            stemEn: "We study the inheritance of the ABO blood system.",
            questions: [
              mcq({ d: 2, points: 2, fr: "1° Dans le système ABO, les allèles A et B sont :", en: "1° In the ABO system, alleles A and B are:", c: [{ fr: "Codominants (et dominants sur O)", en: "Codominant (and dominant over O)" }, { fr: "Récessifs", en: "Recessive" }, { fr: "Dominés par O", en: "Dominated by O" }, { fr: "Identiques", en: "Identical" }], ok: 0, sFr: ["A et B s'expriment ensemble (groupe AB) : ils sont codominants.", "Tous deux dominent l'allèle O."], sEn: ["A and B express together (group AB): they are codominant.", "Both dominate the O allele."] }),
              mcq({ d: 2, points: 1.5, fr: "2° Des parents de groupes A et B peuvent-ils avoir un enfant de groupe O ?", en: "2° Can parents of groups A and B have a group O child?", c: [{ fr: "Oui, si chacun porte un allèle O", en: "Yes, if each carries an O allele" }, { fr: "Non, jamais", en: "No, never" }, { fr: "Oui, toujours", en: "Yes, always" }, { fr: "Seulement si l'un est O", en: "Only if one is O" }], ok: 0, sFr: ["Si les parents sont AO et BO, l'enfant peut recevoir O de chacun.", "Génotype OO : groupe O possible."], sEn: ["If the parents are AO and BO, the child can get O from each.", "Genotype OO: group O is possible."] }),
              tf({ d: 2, points: 1.5, fr: "3° Vrai ou faux : le gène du système ABO possède trois allèles (A, B, O).", en: "3° True or false: the ABO gene has three alleles (A, B, O).", ok: true, sFr: ["Le système ABO est gouverné par trois allèles A, B et O.", "Vrai (allélie multiple)."], sEn: ["The ABO system is governed by three alleles A, B and O.", "True (multiple allelism)."] }),
            ],
          },
          {
            topic: "SVT.IMMUNO",
            titleFr: "Exercice 2 – VIH et immunité (5 points)",
            titleEn: "Exercise 2 – HIV and immunity (5 marks)",
            stemFr: "On s'intéresse à l'action du VIH sur le système immunitaire.",
            stemEn: "We consider the action of HIV on the immune system.",
            questions: [
              mcq({ d: 1, points: 1.5, fr: "1° Le VIH détruit principalement :", en: "1° HIV mainly destroys:", c: [{ fr: "Les lymphocytes T4 (CD4)", en: "The T4 (CD4) lymphocytes" }, { fr: "Les globules rouges", en: "The red blood cells" }, { fr: "Les neurones", en: "The neurons" }, { fr: "Les plaquettes", en: "The platelets" }], ok: 0, sFr: ["Le VIH infecte et détruit les lymphocytes T4 (CD4).", "L'immunité s'effondre peu à peu."], sEn: ["HIV infects and destroys the T4 (CD4) lymphocytes.", "Immunity gradually collapses."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : la séropositivité signifie la présence d'anticorps anti-VIH dans le sang.", en: "2° True or false: being seropositive means anti-HIV antibodies are present in the blood.", ok: true, sFr: ["Le test de séropositivité détecte les anticorps dirigés contre le VIH.", "Vrai."], sEn: ["The seropositivity test detects antibodies against HIV.", "True."] }),
              mcq({ d: 2, points: 1.5, fr: "3° Quelle est une défense non spécifique immédiate ?", en: "3° Which is an immediate non-specific defence?", c: [{ fr: "La phagocytose", en: "Phagocytosis" }, { fr: "La production d'anticorps", en: "Antibody production" }, { fr: "La mémoire immunitaire", en: "Immune memory" }, { fr: "La vaccination", en: "Vaccination" }], ok: 0, sFr: ["La phagocytose agit tout de suite, sans reconnaissance d'un antigène précis.", "C'est une défense non spécifique."], sEn: ["Phagocytosis acts at once, without recognising a specific antigen.", "It is a non-specific defence."] }),
            ],
          },
          {
            topic: "FS.SVT.ECOLOGIE",
            titleFr: "Exercice 3 – Écosystème (4 points)",
            titleEn: "Exercise 3 – Ecosystem (4 marks)",
            stemFr: "On s'intéresse à la structure d'un écosystème.",
            stemEn: "We consider the structure of an ecosystem.",
            questions: [
              mcq({ d: 1, points: 2, fr: "1° Un écosystème est formé de :", en: "1° An ecosystem is made of:", c: [{ fr: "Un biotope et une biocénose", en: "A biotope and a biocenosis" }, { fr: "Uniquement des animaux", en: "Only animals" }, { fr: "Uniquement des végétaux", en: "Only plants" }, { fr: "Uniquement du sol", en: "Only soil" }], ok: 0, sFr: ["Le biotope est le milieu physique, la biocénose l'ensemble des êtres vivants.", "Les deux forment l'écosystème."], sEn: ["The biotope is the physical environment, the biocenosis the living beings.", "Both make up the ecosystem."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : les décomposeurs recyclent la matière organique morte.", en: "2° True or false: decomposers recycle dead organic matter.", ok: true, sFr: ["Bactéries et champignons transforment la matière morte en sels minéraux.", "Ils recyclent la matière : vrai."], sEn: ["Bacteria and fungi turn dead matter into mineral salts.", "They recycle matter: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (6 points)",
        titleEn: "Part B – Assessment of skills (6 marks)",
        blocks: [
          {
            topic: "FS.SVT.GLYCEMIE",
            titleFr: "Situation – Le suivi d'un patient diabétique à Bamenda (6 points)",
            titleEn: "Situation – Monitoring a diabetic patient in Bamenda (6 marks)",
            stemFr: "Un patient de Bamenda présente une glycémie à jeun de 1,8 g/L. La glycémie normale à jeun est comprise entre 0,7 et 1,1 g/L.",
            stemEn: "A patient in Bamenda has a fasting blood sugar of 1.8 g/L. Normal fasting blood sugar is between 0.7 and 1.1 g/L.",
            questions: [
              mcq({ d: 1, points: 2, fr: "Tâche 1 : ce patient présente une :", en: "Task 1: this patient shows:", c: [{ fr: "Hyperglycémie", en: "Hyperglycaemia" }, { fr: "Hypoglycémie", en: "Hypoglycaemia" }, { fr: "Glycémie normale", en: "Normal blood sugar" }, { fr: "Anémie", en: "Anaemia" }], ok: 0, sFr: ["1,8 g/L est bien au-dessus de la limite haute de 1,1 g/L.", "C'est une hyperglycémie."], sEn: ["1.8 g/L is well above the upper limit of 1.1 g/L.", "This is hyperglycaemia."] }),
              essay({ d: 2, points: 4, fr: "Tâche 2 : expliquez le rôle de l'insuline dans la régulation de la glycémie, puis donnez deux conseils au patient.", en: "Task 2: explain the role of insulin in blood sugar regulation, then give two pieces of advice to the patient.", rubric: [["insuline", "Le rôle hypoglycémiant de l'insuline est expliqué", "The blood-sugar-lowering role of insulin is explained", 2], ["conseils", "Deux conseils pertinents (régime, suivi médical) sont donnés", "Two relevant pieces of advice (diet, medical follow-up) are given", 2]], sFr: ["L'insuline, sécrétée par le pancréas, fait entrer le glucose dans les cellules et le stocke : elle abaisse la glycémie.", "Chez ce patient, l'insuline est insuffisante ou mal utilisée (diabète).", "Conseils : suivre un régime pauvre en sucres rapides et consulter régulièrement un médecin pour le suivi et le traitement."], sEn: ["Insulin, secreted by the pancreas, moves glucose into cells and stores it: it lowers blood sugar.", "In this patient, insulin is insufficient or poorly used (diabetes).", "Advice: follow a diet low in fast sugars and see a doctor regularly for follow-up and treatment."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC E – Physique ═══════════════════════════════
  // ───────────────────────────── BAC E – Physique, sujet 1 ─────────────────────────────
  paper({
    id: "paper-bac_e-phy-1",
    exam: "BAC_E",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Physique, sujet type n° 1",
    titleEn: "Baccalaureate E – Physics, model paper no. 1",
    durationMin: mockMinutes("BAC_E", "PHY", 8, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "PHY.MECANIQUE",
            titleFr: "Exercice 1 – Chute libre (4 points)",
            titleEn: "Exercise 1 – Free fall (4 marks)",
            stemFr: "Une bille est lâchée sans vitesse initiale d'une hauteur h = 20 m. On prend g = 10 m/s² et on néglige les frottements.",
            stemEn: "A ball is released without initial velocity from a height h = 20 m. Take g = 10 m/s² and neglect friction.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez la durée de la chute, en secondes.", en: "1° Compute the duration of the fall, in seconds.", ans: 2, sFr: ["h = ½ g t² ⇒ t = √(2h/g) = √(40/10).", "t = √4 = 2 s."], sEn: ["h = ½ g t² ⇒ t = √(2h/g) = √(40/10).", "t = √4 = 2 s."] }),
              num({ d: 1, points: 1.5, fr: "2° Calculez la vitesse à l'arrivée au sol, en m/s.", en: "2° Compute the speed on reaching the ground, in m/s.", ans: 20, sFr: ["v = g t = 10 × 2.", "v = 20 m/s."], sEn: ["v = g t = 10 × 2.", "v = 20 m/s."] }),
              tf({ d: 2, points: 1, fr: "3° Vrai ou faux : pour une bille de masse 0,5 kg, l'énergie cinétique à l'arrivée vaut 100 J.", en: "3° True or false: for a 0.5 kg ball, the kinetic energy on arrival is 100 J.", ok: true, sFr: ["Ec = ½ m v² = ½ × 0,5 × 20².", "Ec = ½ × 0,5 × 400 = 100 J : vrai."], sEn: ["Ec = ½ m v² = ½ × 0.5 × 20².", "Ec = ½ × 0.5 × 400 = 100 J: true."] }),
            ],
          },
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Exercice 2 – Circuit en série (4 points)",
            titleEn: "Exercise 2 – Series circuit (4 marks)",
            stemFr: "Deux résistors R₁ = 4 Ω et R₂ = 6 Ω sont associés en série sous une tension U = 20 V.",
            stemEn: "Two resistors R₁ = 4 Ω and R₂ = 6 Ω are connected in series under a voltage U = 20 V.",
            questions: [
              num({ d: 1, points: 1.5, fr: "1° Calculez la résistance équivalente, en ohms.", en: "1° Compute the equivalent resistance, in ohms.", ans: 10, sFr: ["En série, R = R₁ + R₂ = 4 + 6.", "R = 10 Ω."], sEn: ["In series, R = R₁ + R₂ = 4 + 6.", "R = 10 Ω."] }),
              num({ d: 1, points: 1.5, fr: "2° Calculez l'intensité du courant, en ampères.", en: "2° Compute the current, in amperes.", ans: 2, sFr: ["I = U / R = 20 / 10.", "I = 2 A."], sEn: ["I = U / R = 20 / 10.", "I = 2 A."] }),
              mcq({ d: 2, points: 1, fr: "3° Quelle est la puissance totale dissipée ?", en: "3° What is the total power dissipated?", c: [{ fr: "40 W", en: "40 W" }, { fr: "10 W", en: "10 W" }, { fr: "22 W", en: "22 W" }, { fr: "200 W", en: "200 W" }], ok: 0, sFr: ["P = U I = 20 × 2.", "P = 40 W."], sEn: ["P = U I = 20 × 2.", "P = 40 W."] }),
            ],
          },
          {
            topic: "FS.PHY.OSC_MECA",
            titleFr: "Exercice 3 – Pendule simple (5 points)",
            titleEn: "Exercise 3 – Simple pendulum (5 marks)",
            stemFr: "Un pendule simple a une longueur L = 1 m. On prend g = 10 m/s².",
            stemEn: "A simple pendulum has length L = 1 m. Take g = 10 m/s².",
            questions: [
              num({ d: 2, points: 2.5, fr: "1° Calculez la période des petites oscillations, en secondes (à 0,01 près).", en: "1° Compute the period of small oscillations, in seconds (to 0.01).", ans: 1.99, tol: 0.01, sFr: ["T = 2π √(L/g) = 2π √(1/10).", "T ≈ 2π × 0,3162 ≈ 1,99 s."], sEn: ["T = 2π √(L/g) = 2π √(1/10).", "T ≈ 2π × 0.3162 ≈ 1.99 s."] }),
              mcq({ d: 2, points: 2.5, fr: "2° Si l'on quadruple la longueur L, la période est :", en: "2° If the length L is quadrupled, the period is:", c: [{ fr: "multipliée par 2", en: "multiplied by 2" }, { fr: "multipliée par 4", en: "multiplied by 4" }, { fr: "inchangée", en: "unchanged" }, { fr: "divisée par 2", en: "divided by 2" }], ok: 0, sFr: ["T est proportionnelle à √L.", "√4 = 2, donc la période est multipliée par 2."], sEn: ["T is proportional to √L.", "√4 = 2, so the period is multiplied by 2."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.PHY.GRAVITATION",
            titleFr: "Situation – Poids d'un colis sur la Lune (7 points)",
            titleEn: "Situation – Weight of a parcel on the Moon (7 marks)",
            stemFr: "Un technicien pèse un colis de masse m = 60 kg. On prend l'intensité de la pesanteur g = 10 N/kg sur Terre et g = 1,6 N/kg sur la Lune.",
            stemEn: "A technician weighs a parcel of mass m = 60 kg. Take the gravitational field g = 10 N/kg on Earth and g = 1.6 N/kg on the Moon.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : calculez le poids du colis sur la Terre, en newtons.", en: "Task 1: compute the weight of the parcel on Earth, in newtons.", ans: 600, sFr: ["P = m g = 60 × 10.", "P = 600 N."], sEn: ["P = m g = 60 × 10.", "P = 600 N."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez le poids du même colis sur la Lune, en newtons.", en: "Task 2: compute the weight of the same parcel on the Moon, in newtons.", ans: 96, sFr: ["P = m g = 60 × 1,6.", "P = 96 N."], sEn: ["P = m g = 60 × 1.6.", "P = 96 N."] }),
              essay({ d: 2, fr: "Tâche 3 : la masse du colis a-t-elle changé entre la Terre et la Lune ? Expliquez la différence entre masse et poids.", en: "Task 3: has the mass of the parcel changed between Earth and the Moon? Explain the difference between mass and weight.", rubric: crit(1, 1, 0.5), sFr: ["La masse (60 kg) est la même partout : c'est une quantité de matière.", "Le poids dépend de g : il vaut 600 N sur Terre et 96 N sur la Lune.", "Le poids diffère car g est plus faible sur la Lune."], sEn: ["The mass (60 kg) is the same everywhere: it is a quantity of matter.", "The weight depends on g: 600 N on Earth and 96 N on the Moon.", "The weight differs because g is smaller on the Moon."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC E – Physique, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_e-phy-2",
    exam: "BAC_E",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Physique, sujet type n° 2",
    titleEn: "Baccalaureate E – Physics, model paper no. 2",
    durationMin: mockMinutes("BAC_E", "PHY", 6, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Exercice 1 – Radioactivité (7 points)",
            titleEn: "Exercise 1 – Radioactivity (7 marks)",
            stemFr: "On étudie le noyau d'uranium ²³⁸U, de numéro atomique Z = 92, et sa désintégration.",
            stemEn: "We study the uranium nucleus ²³⁸U, with atomic number Z = 92, and its decay.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Donnez le nombre de neutrons du noyau ²³⁸U.", en: "1° Give the number of neutrons in the ²³⁸U nucleus.", ans: 146, sFr: ["N = A − Z = 238 − 92.", "N = 146 neutrons."], sEn: ["N = A − Z = 238 − 92.", "N = 146 neutrons."] }),
              num({ d: 2, points: 2.5, fr: "2° Après 3 demi-vies, quelle fraction de l'échantillon initial reste-t-il (à 0,001 près) ?", en: "2° After 3 half-lives, what fraction of the initial sample remains (to 0.001)?", ans: 0.125, tol: 0.001, sFr: ["Fraction restante = (1/2)³.", "(1/2)³ = 1/8 = 0,125."], sEn: ["Remaining fraction = (1/2)³.", "(1/2)³ = 1/8 = 0.125."] }),
              tf({ d: 2, points: 2, fr: "3° Vrai ou faux : dans une désintégration β⁻, un neutron se transforme en proton.", en: "3° True or false: in a β⁻ decay, a neutron turns into a proton.", ok: true, sFr: ["La désintégration β⁻ émet un électron.", "Un neutron se transforme en proton : vrai."], sEn: ["β⁻ decay emits an electron.", "A neutron turns into a proton: true."] }),
            ],
          },
          {
            topic: "FS.PHY.ALTERNATIF",
            titleFr: "Exercice 2 – Courant alternatif (6 points)",
            titleEn: "Exercise 2 – Alternating current (6 marks)",
            stemFr: "Le secteur délivre une tension sinusoïdale de valeur efficace U = 220 V et de fréquence f = 50 Hz.",
            stemEn: "The mains delivers a sinusoidal voltage of rms value U = 220 V and frequency f = 50 Hz.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la valeur maximale de la tension, en volts (à 1 près).", en: "1° Compute the peak voltage, in volts (to 1).", ans: 311, tol: 1, sFr: ["U_max = U √2 = 220 × 1,414.", "U_max ≈ 311 V."], sEn: ["U_max = U √2 = 220 × 1.414.", "U_max ≈ 311 V."] }),
              num({ d: 1, points: 2, fr: "2° Calculez la période de la tension, en secondes.", en: "2° Compute the period of the voltage, in seconds.", ans: 0.02, sFr: ["T = 1 / f = 1 / 50.", "T = 0,02 s."], sEn: ["T = 1 / f = 1 / 50.", "T = 0.02 s."] }),
              num({ d: 2, points: 2, fr: "3° Calculez la pulsation ω, en rad/s (à 1 près).", en: "3° Compute the angular frequency ω, in rad/s (to 1).", ans: 314, tol: 1, sFr: ["ω = 2π f = 2π × 50.", "ω ≈ 314 rad/s."], sEn: ["ω = 2π f = 2π × 50.", "ω ≈ 314 rad/s."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Situation – Installation électrique à Douala (7 points)",
            titleEn: "Situation – Electrical installation in Douala (7 marks)",
            stemFr: "Une maison de Douala est alimentée sous U = 220 V. Un salon comporte 5 ampoules identiques de 60 W chacune.",
            stemEn: "A house in Douala is supplied at U = 220 V. A living room has 5 identical bulbs of 60 W each.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : calculez l'intensité totale appelée par les 5 ampoules, en ampères (à 0,01 près).", en: "Task 1: compute the total current drawn by the 5 bulbs, in amperes (to 0.01).", ans: 1.36, tol: 0.01, sFr: ["Puissance totale P = 5 × 60 = 300 W.", "I = P / U = 300 / 220 ≈ 1,36 A."], sEn: ["Total power P = 5 × 60 = 300 W.", "I = P / U = 300 / 220 ≈ 1.36 A."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez l'énergie consommée en 4 heures, en kWh.", en: "Task 2: compute the energy consumed in 4 hours, in kWh.", ans: 1.2, sFr: ["E = P × t = 300 W × 4 h = 1200 Wh.", "E = 1,2 kWh."], sEn: ["E = P × t = 300 W × 4 h = 1200 Wh.", "E = 1.2 kWh."] }),
              essay({ d: 2, fr: "Tâche 3 : proposez une manière de réduire la consommation du salon sans perdre d'éclairage, et justifiez.", en: "Task 3: propose a way to reduce the living room's consumption without losing light, and justify it.", rubric: crit(1, 1, 0.5), sFr: ["Remplacer les ampoules à incandescence par des LED de même flux lumineux.", "Une LED donne le même éclairage pour une puissance bien plus faible.", "La consommation (en kWh) et la facture baissent."], sEn: ["Replace incandescent bulbs with LEDs of the same light output.", "An LED gives the same lighting for a much lower power.", "Consumption (in kWh) and the bill fall."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC E – Physique, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_e-phy-3",
    exam: "BAC_E",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Physique, sujet type n° 3",
    titleEn: "Baccalaureate E – Physics, model paper no. 3",
    durationMin: mockMinutes("BAC_E", "PHY", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FS.PHY.PHOTON",
            titleFr: "Exercice 1 – Énergie d'un photon (6 points)",
            titleEn: "Exercise 1 – Energy of a photon (6 marks)",
            stemFr: "Une lumière a une fréquence f = 5 × 10¹⁴ Hz. On prend la constante de Planck h = 6,63 × 10⁻³⁴ J·s.",
            stemEn: "A light has a frequency f = 5 × 10¹⁴ Hz. Take Planck's constant h = 6.63 × 10⁻³⁴ J·s.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez l'énergie d'un photon, en 10⁻¹⁹ J (à 0,02 près).", en: "1° Compute the energy of a photon, in 10⁻¹⁹ J (to 0.02).", ans: 3.32, tol: 0.02, sFr: ["E = h f = 6,63 × 10⁻³⁴ × 5 × 10¹⁴.", "E = 3,315 × 10⁻¹⁹ J ≈ 3,32 × 10⁻¹⁹ J."], sEn: ["E = h f = 6.63 × 10⁻³⁴ × 5 × 10¹⁴.", "E = 3.315 × 10⁻¹⁹ J ≈ 3.32 × 10⁻¹⁹ J."] }),
              mcq({ d: 2, points: 3, fr: "2° L'effet photoélectrique met en évidence :", en: "2° The photoelectric effect reveals:", c: [{ fr: "l'aspect corpusculaire de la lumière", en: "the particle aspect of light" }, { fr: "l'aspect uniquement ondulatoire", en: "a purely wave aspect" }, { fr: "la masse du photon", en: "the mass of the photon" }, { fr: "la charge du photon", en: "the charge of the photon" }], ok: 0, sFr: ["Les électrons sont arrachés par des photons d'énergie E = h f.", "Cela met en évidence l'aspect corpusculaire de la lumière."], sEn: ["Electrons are ejected by photons of energy E = h f.", "This reveals the particle aspect of light."] }),
            ],
          },
          {
            topic: "PHY.MECANIQUE",
            titleFr: "Exercice 2 – Travail et énergie (7 points)",
            titleEn: "Exercise 2 – Work and energy (7 marks)",
            stemFr: "Un objet de masse m = 2 kg est soulevé verticalement de h = 3 m, puis lancé à la vitesse v = 5 m/s. On prend g = 10 m/s².",
            stemEn: "An object of mass m = 2 kg is lifted vertically by h = 3 m, then thrown at speed v = 5 m/s. Take g = 10 m/s².",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Calculez le travail du poids lors de la montée, en joules.", en: "1° Compute the work of the weight during the rise, in joules.", ans: -60, sFr: ["Le poids s'oppose à la montée : W = − m g h = − 2 × 10 × 3.", "W = − 60 J."], sEn: ["The weight opposes the rise: W = − m g h = − 2 × 10 × 3.", "W = − 60 J."] }),
              num({ d: 1, points: 2.5, fr: "2° Calculez l'énergie cinétique de l'objet à 5 m/s, en joules.", en: "2° Compute the kinetic energy of the object at 5 m/s, in joules.", ans: 25, sFr: ["Ec = ½ m v² = ½ × 2 × 5².", "Ec = ½ × 2 × 25 = 25 J."], sEn: ["Ec = ½ m v² = ½ × 2 × 5².", "Ec = ½ × 2 × 25 = 25 J."] }),
              tf({ d: 2, points: 2, fr: "3° Vrai ou faux : en l'absence de frottements, l'énergie mécanique se conserve.", en: "3° True or false: in the absence of friction, the mechanical energy is conserved.", ok: true, sFr: ["Sans frottements, aucune énergie n'est dissipée.", "L'énergie mécanique se conserve : vrai."], sEn: ["Without friction, no energy is dissipated.", "Mechanical energy is conserved: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.PHY.OSC_MECA",
            titleFr: "Situation – Un oscillateur masse-ressort (7 points)",
            titleEn: "Situation – A mass-spring oscillator (7 marks)",
            stemFr: "Un atelier teste un oscillateur formé d'un ressort de raideur k = 40 N/m et d'une masse m = 0,1 kg.",
            stemEn: "A workshop tests an oscillator made of a spring of stiffness k = 40 N/m and a mass m = 0.1 kg.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez la pulsation propre ω, en rad/s.", en: "Task 1: compute the natural angular frequency ω, in rad/s.", ans: 20, sFr: ["ω = √(k/m) = √(40 / 0,1) = √400.", "ω = 20 rad/s."], sEn: ["ω = √(k/m) = √(40 / 0.1) = √400.", "ω = 20 rad/s."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez la période des oscillations, en secondes (à 0,01 près).", en: "Task 2: compute the period of the oscillations, in seconds (to 0.01).", ans: 0.31, tol: 0.01, sFr: ["T = 2π / ω = 2π / 20.", "T ≈ 0,31 s."], sEn: ["T = 2π / ω = 2π / 20.", "T ≈ 0.31 s."] }),
              essay({ d: 2, fr: "Tâche 3 : la période dépend-elle de l'amplitude du mouvement ? Expliquez ce qu'il faut changer pour doubler la période.", en: "Task 3: does the period depend on the amplitude of the motion? Explain what to change to double the period.", rubric: crit(1, 1, 0.5), sFr: ["Pour un oscillateur harmonique, la période ne dépend pas de l'amplitude.", "T = 2π √(m/k) dépend de m et de k.", "Pour doubler T, il faut multiplier la masse par 4 (ou diviser k par 4)."], sEn: ["For a harmonic oscillator, the period does not depend on the amplitude.", "T = 2π √(m/k) depends on m and k.", "To double T, multiply the mass by 4 (or divide k by 4)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC E – Chimie ═══════════════════════════════
  // ───────────────────────────── BAC E – Chimie, sujet 1 ─────────────────────────────
  paper({
    id: "paper-bac_e-chi-1",
    exam: "BAC_E",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Chimie, sujet type n° 1",
    titleEn: "Baccalaureate E – Chemistry, model paper no. 1",
    durationMin: mockMinutes("BAC_E", "CHI", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "CHI.ACIDE_BASE",
            titleFr: "Exercice 1 – pH d'une solution (7 points)",
            titleEn: "Exercise 1 – pH of a solution (7 marks)",
            stemFr: "On dispose de deux solutions : la solution S₁ de concentration [H₃O⁺] = 10⁻³ mol/L et la solution S₂ de concentration [H₃O⁺] = 10⁻⁵ mol/L.",
            stemEn: "Two solutions are available: solution S₁ with [H₃O⁺] = 10⁻³ mol/L and solution S₂ with [H₃O⁺] = 10⁻⁵ mol/L.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Calculez le pH de la solution S₁.", en: "1° Compute the pH of solution S₁.", ans: 3, sFr: ["pH = − log [H₃O⁺] = − log 10⁻³.", "pH = 3."], sEn: ["pH = − log [H₃O⁺] = − log 10⁻³.", "pH = 3."] }),
              num({ d: 1, points: 2.5, fr: "2° Calculez le pH de la solution S₂.", en: "2° Compute the pH of solution S₂.", ans: 5, sFr: ["pH = − log 10⁻⁵.", "pH = 5."], sEn: ["pH = − log 10⁻⁵.", "pH = 5."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : la solution S₂, de pH = 5, est acide.", en: "3° True or false: solution S₂, with pH = 5, is acidic.", ok: true, sFr: ["pH = 5 < 7.", "La solution est acide : vrai."], sEn: ["pH = 5 < 7.", "The solution is acidic: true."] }),
            ],
          },
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Exercice 2 – Dosage acide-base (6 points)",
            titleEn: "Exercise 2 – Acid-base titration (6 marks)",
            stemFr: "On dose un volume Va d'acide chlorhydrique de concentration Ca par une solution de soude de concentration Cb = 0,1 mol/L. L'équivalence est atteinte pour Vb = 20 mL versés, avec Va = 10 mL.",
            stemEn: "A volume Va of hydrochloric acid of concentration Ca is titrated by a sodium hydroxide solution of concentration Cb = 0.1 mol/L. Equivalence is reached for Vb = 20 mL added, with Va = 10 mL.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez la concentration Ca de l'acide, en mol/L.", en: "1° Compute the concentration Ca of the acid, in mol/L.", ans: 0.2, sFr: ["À l'équivalence, Ca Va = Cb Vb.", "Ca = Cb Vb / Va = 0,1 × 20 / 10 = 0,2 mol/L."], sEn: ["At equivalence, Ca Va = Cb Vb.", "Ca = Cb Vb / Va = 0.1 × 20 / 10 = 0.2 mol/L."] }),
              num({ d: 2, points: 3, fr: "2° Calculez la quantité de soude versée à l'équivalence, en mmol.", en: "2° Compute the amount of sodium hydroxide added at equivalence, in mmol.", ans: 2, sFr: ["n = Cb Vb = 0,1 × 0,020 = 0,002 mol.", "n = 2 mmol."], sEn: ["n = Cb Vb = 0.1 × 0.020 = 0.002 mol.", "n = 2 mmol."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "CHI.ACIDE_BASE",
            titleFr: "Situation – Contrôle d'un jus de fruit à Yaoundé (7 points)",
            titleEn: "Situation – Checking a fruit juice in Yaoundé (7 marks)",
            stemFr: "Un laboratoire de Yaoundé mesure le pH d'un jus de fruit et trouve pH = 3.",
            stemEn: "A laboratory in Yaoundé measures the pH of a fruit juice and finds pH = 3.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : déduisez-en la concentration [H₃O⁺] du jus, en mol/L (à 0,0001 près).", en: "Task 1: deduce the concentration [H₃O⁺] of the juice, in mol/L (to 0.0001).", ans: 0.001, tol: 0.0001, sFr: ["[H₃O⁺] = 10^(−pH) = 10⁻³.", "[H₃O⁺] = 0,001 mol/L."], sEn: ["[H₃O⁺] = 10^(−pH) = 10⁻³.", "[H₃O⁺] = 0.001 mol/L."] }),
              mcq({ d: 1, points: 2, fr: "Tâche 2 : ce jus est :", en: "Task 2: this juice is:", c: [{ fr: "acide", en: "acidic" }, { fr: "basique", en: "basic" }, { fr: "neutre", en: "neutral" }, { fr: "salé", en: "salty" }], ok: 0, sFr: ["pH = 3 < 7.", "Le jus est acide."], sEn: ["pH = 3 < 7.", "The juice is acidic."] }),
              essay({ d: 2, fr: "Tâche 3 : expliquez comment on pourrait rendre ce jus moins acide et quel contrôle refaire ensuite.", en: "Task 3: explain how to make this juice less acidic and what check to repeat afterwards.", rubric: crit(1, 1, 0.5), sFr: ["On ajoute une base faible (par exemple du bicarbonate) en petite quantité.", "Cela consomme des ions H₃O⁺ et fait monter le pH.", "On remesure le pH pour vérifier qu'il se rapproche de 7 sans dépasser."], sEn: ["Add a small amount of a weak base (for example bicarbonate).", "This consumes H₃O⁺ ions and raises the pH.", "Measure the pH again to check it moves towards 7 without overshooting."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC E – Chimie, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_e-chi-2",
    exam: "BAC_E",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Chimie, sujet type n° 2",
    titleEn: "Baccalaureate E – Chemistry, model paper no. 2",
    durationMin: mockMinutes("BAC_E", "CHI", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Exercice 1 – Les alcanes (7 points)",
            titleEn: "Exercise 1 – Alkanes (7 marks)",
            stemFr: "Les alcanes ont pour formule générale CₙH₂ₙ₊₂. On prend les masses molaires atomiques C = 12 g/mol et H = 1 g/mol.",
            stemEn: "Alkanes have the general formula CₙH₂ₙ₊₂. Take the atomic molar masses C = 12 g/mol and H = 1 g/mol.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Donnez le nombre d'atomes d'hydrogène dans l'alcane à 4 atomes de carbone.", en: "1° Give the number of hydrogen atoms in the alkane with 4 carbon atoms.", ans: 10, sFr: ["Pour n = 4 : 2n + 2 = 2 × 4 + 2.", "Il y a 10 atomes d'hydrogène."], sEn: ["For n = 4: 2n + 2 = 2 × 4 + 2.", "There are 10 hydrogen atoms."] }),
              mcq({ d: 2, points: 2.5, fr: "2° Quelle est la formule brute du butane ?", en: "2° What is the molecular formula of butane?", c: [{ fr: "C₄H₁₀", en: "C₄H₁₀" }, { fr: "C₄H₈", en: "C₄H₈" }, { fr: "C₄H₆", en: "C₄H₆" }, { fr: "C₅H₁₂", en: "C₅H₁₂" }], ok: 0, sFr: ["n = 4, 2n + 2 = 10.", "La formule est C₄H₁₀."], sEn: ["n = 4, 2n + 2 = 10.", "The formula is C₄H₁₀."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : les alcanes sont des hydrocarbures saturés.", en: "3° True or false: alkanes are saturated hydrocarbons.", ok: true, sFr: ["Les alcanes ne comportent que des liaisons simples.", "Ils sont saturés : vrai."], sEn: ["Alkanes contain only single bonds.", "They are saturated: true."] }),
            ],
          },
          {
            topic: "FS.CHI.ESTERS",
            titleFr: "Exercice 2 – Estérification (6 points)",
            titleEn: "Exercise 2 – Esterification (6 marks)",
            stemFr: "On réalise la réaction entre un acide carboxylique et un alcool. On prend C = 12, H = 1, O = 16 g/mol.",
            stemEn: "A reaction is carried out between a carboxylic acid and an alcohol. Take C = 12, H = 1, O = 16 g/mol.",
            questions: [
              mcq({ d: 1, points: 3, fr: "1° La réaction d'estérification produit un ester et :", en: "1° The esterification reaction produces an ester and:", c: [{ fr: "de l'eau", en: "water" }, { fr: "du dioxygène", en: "dioxygen" }, { fr: "du dihydrogène", en: "dihydrogen" }, { fr: "un sel", en: "a salt" }], ok: 0, sFr: ["Acide + alcool → ester + eau.", "La réaction produit de l'eau."], sEn: ["Acid + alcohol → ester + water.", "The reaction produces water."] }),
              num({ d: 2, points: 3, fr: "2° Calculez la masse molaire de l'éthanoate d'éthyle CH₃COOC₂H₅ (C₄H₈O₂), en g/mol.", en: "2° Compute the molar mass of ethyl ethanoate CH₃COOC₂H₅ (C₄H₈O₂), in g/mol.", ans: 88, sFr: ["M = 4×12 + 8×1 + 2×16 = 48 + 8 + 32.", "M = 88 g/mol."], sEn: ["M = 4×12 + 8×1 + 2×16 = 48 + 8 + 32.", "M = 88 g/mol."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.CHI.ALCOOLS",
            titleFr: "Situation – Production d'éthanol par fermentation (7 points)",
            titleEn: "Situation – Ethanol production by fermentation (7 marks)",
            stemFr: "Une petite unité de Bafia produit de l'éthanol C₂H₆O par fermentation. On prend C = 12, H = 1, O = 16 g/mol.",
            stemEn: "A small plant in Bafia produces ethanol C₂H₆O by fermentation. Take C = 12, H = 1, O = 16 g/mol.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : calculez la masse molaire de l'éthanol, en g/mol.", en: "Task 1: compute the molar mass of ethanol, in g/mol.", ans: 46, sFr: ["M = 2×12 + 6×1 + 16 = 24 + 6 + 16.", "M = 46 g/mol."], sEn: ["M = 2×12 + 6×1 + 16 = 24 + 6 + 16.", "M = 46 g/mol."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : quelle quantité de matière contient un échantillon de 92 g d'éthanol, en mol ?", en: "Task 2: how many moles are there in a 92 g sample of ethanol?", ans: 2, sFr: ["n = m / M = 92 / 46.", "n = 2 mol."], sEn: ["n = m / M = 92 / 46.", "n = 2 mol."] }),
              essay({ d: 2, fr: "Tâche 3 : citez un usage de cet éthanol et une précaution de sécurité lors de son stockage. Justifiez.", en: "Task 3: give one use of this ethanol and one safety precaution for its storage. Justify.", rubric: crit(1, 1, 0.5), sFr: ["Usage : combustible, désinfectant ou solvant.", "L'éthanol est très inflammable.", "Précaution : le stocker loin de toute flamme ou source de chaleur, dans un récipient fermé."], sEn: ["Use: fuel, disinfectant or solvent.", "Ethanol is highly flammable.", "Precaution: store it away from any flame or heat source, in a closed container."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC E – Chimie, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_e-chi-3",
    exam: "BAC_E",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat E – Chimie, sujet type n° 3",
    titleEn: "Baccalaureate E – Chemistry, model paper no. 3",
    durationMin: mockMinutes("BAC_E", "CHI", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FS.CHI.CINETIQUE",
            titleFr: "Exercice 1 – Vitesse de réaction (7 points)",
            titleEn: "Exercise 1 – Reaction rate (7 marks)",
            stemFr: "Au cours d'une réaction, la concentration d'un réactif passe de 0,10 mol/L à 0,06 mol/L en 20 s.",
            stemEn: "During a reaction, the concentration of a reactant falls from 0.10 mol/L to 0.06 mol/L in 20 s.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez la vitesse moyenne de disparition du réactif, en mol/L/s (à 0,0001 près).", en: "1° Compute the average rate of disappearance of the reactant, in mol/L/s (to 0.0001).", ans: 0.002, tol: 0.0001, sFr: ["v = |Δ[R]| / Δt = (0,10 − 0,06) / 20.", "v = 0,04 / 20 = 0,002 mol/L/s."], sEn: ["v = |Δ[R]| / Δt = (0.10 − 0.06) / 20.", "v = 0.04 / 20 = 0.002 mol/L/s."] }),
              tf({ d: 1, points: 2, fr: "2° Vrai ou faux : élever la température accélère en général une réaction.", en: "2° True or false: raising the temperature generally speeds up a reaction.", ok: true, sFr: ["La température est un facteur cinétique.", "Elle augmente la vitesse : vrai."], sEn: ["Temperature is a kinetic factor.", "It increases the rate: true."] }),
              mcq({ d: 2, points: 2, fr: "3° Un catalyseur :", en: "3° A catalyst:", c: [{ fr: "accélère la réaction sans être consommé", en: "speeds up the reaction without being consumed" }, { fr: "est consommé totalement", en: "is fully consumed" }, { fr: "ralentit la réaction", en: "slows the reaction" }, { fr: "change les produits formés", en: "changes the products formed" }], ok: 0, sFr: ["Le catalyseur abaisse l'énergie d'activation.", "Il accélère la réaction et se retrouve intact à la fin."], sEn: ["The catalyst lowers the activation energy.", "It speeds up the reaction and is recovered intact."] }),
            ],
          },
          {
            topic: "FS.CHI.PILES",
            titleFr: "Exercice 2 – Pile Daniell (6 points)",
            titleEn: "Exercise 2 – Daniell cell (6 marks)",
            stemFr: "On considère la pile Daniell cuivre-zinc. Les potentiels standard sont E°(Cu²⁺/Cu) = 0,34 V et E°(Zn²⁺/Zn) = − 0,76 V.",
            stemEn: "Consider the copper-zinc Daniell cell. The standard potentials are E°(Cu²⁺/Cu) = 0.34 V and E°(Zn²⁺/Zn) = − 0.76 V.",
            questions: [
              mcq({ d: 2, points: 3, fr: "1° Dans cette pile, l'électrode de zinc est :", en: "1° In this cell, the zinc electrode is:", c: [{ fr: "l'anode (pôle −)", en: "the anode (− terminal)" }, { fr: "la cathode (pôle +)", en: "the cathode (+ terminal)" }, { fr: "neutre", en: "neutral" }, { fr: "un isolant", en: "an insulator" }], ok: 0, sFr: ["Le zinc a le potentiel le plus faible : il s'oxyde.", "C'est l'anode, pôle négatif."], sEn: ["Zinc has the lower potential: it is oxidised.", "It is the anode, the negative terminal."] }),
              num({ d: 2, points: 3, fr: "2° Calculez la force électromotrice de la pile, en volts (à 0,01 près).", en: "2° Compute the electromotive force of the cell, in volts (to 0.01).", ans: 1.1, tol: 0.01, sFr: ["e = E°(Cu) − E°(Zn) = 0,34 − (− 0,76).", "e = 1,10 V."], sEn: ["e = E°(Cu) − E°(Zn) = 0.34 − (− 0.76).", "e = 1.10 V."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.CHI.CINETIQUE",
            titleFr: "Situation – Conservation des aliments à Bafoussam (7 points)",
            titleEn: "Situation – Food preservation in Bafoussam (7 marks)",
            stemFr: "Un commerçant de Bafoussam range ses denrées au réfrigérateur. On admet qu'une baisse de 10 °C divise par 2 la vitesse d'altération.",
            stemEn: "A trader in Bafoussam stores his goods in the fridge. Assume that a drop of 10 °C halves the rate of spoilage.",
            questions: [
              mcq({ d: 1, points: 2, fr: "Tâche 1 : réfrigérer ralentit l'altération parce que le froid :", en: "Task 1: refrigeration slows spoilage because cold:", c: [{ fr: "ralentit les réactions chimiques", en: "slows chemical reactions" }, { fr: "supprime les réactifs", en: "removes the reactants" }, { fr: "ajoute un catalyseur", en: "adds a catalyst" }, { fr: "augmente la pression", en: "raises the pressure" }], ok: 0, sFr: ["La température est un facteur cinétique.", "Le froid ralentit les réactions d'altération."], sEn: ["Temperature is a kinetic factor.", "Cold slows the spoilage reactions."] }),
              num({ d: 2, points: 2.5, fr: "Tâche 2 : en passant de 40 °C à 20 °C, par combien la vitesse d'altération est-elle divisée ?", en: "Task 2: going from 40 °C to 20 °C, by what factor is the spoilage rate divided?", ans: 4, sFr: ["Une baisse de 20 °C = deux baisses de 10 °C.", "La vitesse est divisée par 2 × 2 = 4."], sEn: ["A 20 °C drop = two 10 °C drops.", "The rate is divided by 2 × 2 = 4."] }),
              essay({ d: 2, fr: "Tâche 3 : donnez deux autres moyens de ralentir l'altération des aliments et justifiez par un facteur cinétique.", en: "Task 3: give two other ways to slow food spoilage and justify with a kinetic factor.", rubric: crit(1, 1, 0.5), sFr: ["Sécher les aliments (retirer l'eau) réduit les réactifs disponibles.", "Les conserver sous vide limite le contact avec le dioxygène de l'air.", "Dans les deux cas, on agit sur un facteur cinétique pour ralentir la réaction."], sEn: ["Drying food (removing water) reduces the available reactants.", "Vacuum storage limits contact with the oxygen of the air.", "In both cases, a kinetic factor is used to slow the reaction."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC TI – Physique ═══════════════════════════════
  // ───────────────────────────── BAC TI – Physique, sujet 1 ─────────────────────────────
  paper({
    id: "paper-bac_ti-phy-1",
    exam: "BAC_TI",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Physique, sujet type n° 1",
    titleEn: "Baccalaureate TI – Physics, model paper no. 1",
    durationMin: mockMinutes("BAC_TI", "PHY", 6, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Exercice 1 – Résistances en parallèle (7 points)",
            titleEn: "Exercise 1 – Resistors in parallel (7 marks)",
            stemFr: "Deux résistors R₁ = 3 Ω et R₂ = 6 Ω sont associés en parallèle sous une tension U = 12 V.",
            stemEn: "Two resistors R₁ = 3 Ω and R₂ = 6 Ω are connected in parallel under a voltage U = 12 V.",
            questions: [
              num({ d: 2, points: 2.5, fr: "1° Calculez la résistance équivalente, en ohms.", en: "1° Compute the equivalent resistance, in ohms.", ans: 2, sFr: ["R = (R₁ R₂) / (R₁ + R₂) = (3 × 6) / (3 + 6) = 18 / 9.", "R = 2 Ω."], sEn: ["R = (R₁ R₂) / (R₁ + R₂) = (3 × 6) / (3 + 6) = 18 / 9.", "R = 2 Ω."] }),
              num({ d: 1, points: 2.5, fr: "2° Calculez l'intensité totale du courant, en ampères.", en: "2° Compute the total current, in amperes.", ans: 6, sFr: ["I = U / R = 12 / 2.", "I = 6 A."], sEn: ["I = U / R = 12 / 2.", "I = 6 A."] }),
              mcq({ d: 1, points: 2, fr: "3° L'unité de la résistance électrique est :", en: "3° The unit of electrical resistance is:", c: [{ fr: "l'ohm (Ω)", en: "the ohm (Ω)" }, { fr: "le volt (V)", en: "the volt (V)" }, { fr: "l'ampère (A)", en: "the ampere (A)" }, { fr: "le watt (W)", en: "the watt (W)" }], ok: 0, sFr: ["La résistance se mesure en ohms.", "Symbole Ω."], sEn: ["Resistance is measured in ohms.", "Symbol Ω."] }),
            ],
          },
          {
            topic: "FS.PHY.ALTERNATIF",
            titleFr: "Exercice 2 – Tension du secteur (6 points)",
            titleEn: "Exercise 2 – Mains voltage (6 marks)",
            stemFr: "Le secteur fournit une tension sinusoïdale de valeur maximale U_max = 311 V et de fréquence f = 50 Hz.",
            stemEn: "The mains supplies a sinusoidal voltage of peak value U_max = 311 V and frequency f = 50 Hz.",
            questions: [
              num({ d: 2, points: 2, fr: "1° Calculez la valeur efficace de la tension, en volts (à 1 près).", en: "1° Compute the rms value of the voltage, in volts (to 1).", ans: 220, tol: 1, sFr: ["U = U_max / √2 = 311 / 1,414.", "U ≈ 220 V."], sEn: ["U = U_max / √2 = 311 / 1.414.", "U ≈ 220 V."] }),
              num({ d: 2, points: 2, fr: "2° Calculez la pulsation ω, en rad/s (à 1 près).", en: "2° Compute the angular frequency ω, in rad/s (to 1).", ans: 314, tol: 1, sFr: ["ω = 2π f = 2π × 50.", "ω ≈ 314 rad/s."], sEn: ["ω = 2π f = 2π × 50.", "ω ≈ 314 rad/s."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : le courant distribué par le secteur au Cameroun est alternatif.", en: "3° True or false: the current distributed by the mains in Cameroon is alternating.", ok: true, sFr: ["Le secteur fournit une tension sinusoïdale à 50 Hz.", "Le courant est alternatif : vrai."], sEn: ["The mains supplies a sinusoidal voltage at 50 Hz.", "The current is alternating: true."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "PHY.ELECTRICITE",
            titleFr: "Situation – Alimentation d'une salle informatique (7 points)",
            titleEn: "Situation – Powering a computer room (7 marks)",
            stemFr: "Une salle informatique de Yaoundé comporte 10 ordinateurs identiques de 200 W chacun, alimentés sous U = 220 V.",
            stemEn: "A computer room in Yaoundé has 10 identical computers of 200 W each, supplied at U = 220 V.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : calculez la puissance totale appelée par les 10 ordinateurs, en kW.", en: "Task 1: compute the total power drawn by the 10 computers, in kW.", ans: 2, sFr: ["P = 10 × 200 = 2000 W.", "P = 2 kW."], sEn: ["P = 10 × 200 = 2000 W.", "P = 2 kW."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez l'intensité totale du courant, en ampères (à 0,01 près).", en: "Task 2: compute the total current, in amperes (to 0.01).", ans: 9.09, tol: 0.01, sFr: ["I = P / U = 2000 / 220.", "I ≈ 9,09 A."], sEn: ["I = P / U = 2000 / 220.", "I ≈ 9.09 A."] }),
              essay({ d: 2, fr: "Tâche 3 : proposez un calibre de disjoncteur adapté à cette salle et justifiez votre choix.", en: "Task 3: propose a suitable circuit-breaker rating for this room and justify your choice.", rubric: crit(1, 1, 0.5), sFr: ["L'intensité en service est d'environ 9 A.", "On choisit un disjoncteur de calibre supérieur, par exemple 16 A.", "Il doit dépasser l'intensité normale mais couper en cas de surcharge, pour protéger l'installation."], sEn: ["The operating current is about 9 A.", "Choose a breaker with a higher rating, for example 16 A.", "It must exceed the normal current but trip on overload, to protect the installation."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC TI – Physique, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_ti-phy-2",
    exam: "BAC_TI",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Physique, sujet type n° 2",
    titleEn: "Baccalaureate TI – Physics, model paper no. 2",
    durationMin: mockMinutes("BAC_TI", "PHY", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "PHY.MECANIQUE",
            titleFr: "Exercice 1 – Mouvements (7 points)",
            titleEn: "Exercise 1 – Motions (7 marks)",
            stemFr: "Un mobile se déplace sur une route rectiligne. Dans une première phase il roule à vitesse constante v = 15 m/s.",
            stemEn: "A vehicle moves on a straight road. In a first phase it travels at constant speed v = 15 m/s.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Calculez la distance parcourue en 8 s à vitesse constante, en mètres.", en: "1° Compute the distance covered in 8 s at constant speed, in metres.", ans: 120, sFr: ["d = v t = 15 × 8.", "d = 120 m."], sEn: ["d = v t = 15 × 8.", "d = 120 m."] }),
              num({ d: 2, points: 2.5, fr: "2° Dans une seconde phase, la vitesse passe de 0 à 20 m/s en 4 s. Calculez l'accélération, en m/s².", en: "2° In a second phase, the speed goes from 0 to 20 m/s in 4 s. Compute the acceleration, in m/s².", ans: 5, sFr: ["a = Δv / Δt = (20 − 0) / 4.", "a = 5 m/s²."], sEn: ["a = Δv / Δt = (20 − 0) / 4.", "a = 5 m/s²."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : dans un mouvement rectiligne uniforme, la vitesse est constante.", en: "3° True or false: in a uniform rectilinear motion, the speed is constant.", ok: true, sFr: ["« Uniforme » signifie vitesse constante.", "Vrai."], sEn: ["\"Uniform\" means constant speed.", "True."] }),
            ],
          },
          {
            topic: "FS.PHY.OSC_MECA",
            titleFr: "Exercice 2 – Oscillateur (6 points)",
            titleEn: "Exercise 2 – Oscillator (6 marks)",
            stemFr: "Un oscillateur effectue f = 2 oscillations par seconde.",
            stemEn: "An oscillator performs f = 2 oscillations per second.",
            questions: [
              num({ d: 1, points: 3, fr: "1° Calculez la période des oscillations, en secondes.", en: "1° Compute the period of the oscillations, in seconds.", ans: 0.5, sFr: ["T = 1 / f = 1 / 2.", "T = 0,5 s."], sEn: ["T = 1 / f = 1 / 2.", "T = 0.5 s."] }),
              mcq({ d: 2, points: 3, fr: "2° La période d'un pendule simple dépend de :", en: "2° The period of a simple pendulum depends on:", c: [{ fr: "la longueur et la pesanteur g", en: "the length and the gravity g" }, { fr: "la masse seulement", en: "the mass only" }, { fr: "l'amplitude seulement", en: "the amplitude only" }, { fr: "la couleur du fil", en: "the colour of the string" }], ok: 0, sFr: ["T = 2π √(L/g).", "Elle dépend de la longueur L et de g."], sEn: ["T = 2π √(L/g).", "It depends on the length L and on g."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.PHY.GRAVITATION",
            titleFr: "Situation – Un satellite de télécommunication (7 points)",
            titleEn: "Situation – A telecommunications satellite (7 marks)",
            stemFr: "Un satellite géostationnaire sert aux télécommunications : il reste fixe au-dessus d'un même point de l'équateur et sa période de révolution est de 24 heures.",
            stemEn: "A geostationary satellite is used for telecommunications: it stays fixed above a point of the equator and its orbital period is 24 hours.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : exprimez la période de révolution du satellite en secondes.", en: "Task 1: express the satellite's orbital period in seconds.", ans: 86400, sFr: ["T = 24 h = 24 × 3600 s.", "T = 86 400 s."], sEn: ["T = 24 h = 24 × 3600 s.", "T = 86 400 s."] }),
              mcq({ d: 2, points: 2, fr: "Tâche 2 : l'altitude d'un satellite géostationnaire est voisine de :", en: "Task 2: the altitude of a geostationary satellite is close to:", c: [{ fr: "36 000 km", en: "36,000 km" }, { fr: "360 km", en: "360 km" }, { fr: "3 600 km", en: "3,600 km" }, { fr: "3 600 000 km", en: "3,600,000 km" }], ok: 0, sFr: ["Un satellite géostationnaire orbite à environ 36 000 km d'altitude.", "C'est la valeur qui donne une période de 24 h."], sEn: ["A geostationary satellite orbits at about 36,000 km altitude.", "This is the value giving a 24 h period."] }),
              essay({ d: 2, fr: "Tâche 3 : expliquez pourquoi un satellite géostationnaire est adapté à la retransmission de la télévision.", en: "Task 3: explain why a geostationary satellite is suited to television broadcasting.", rubric: crit(1, 1, 0.5), sFr: ["Il reste fixe par rapport à un point de la Terre.", "Les antennes au sol peuvent donc rester pointées vers lui sans suivi.", "La liaison avec la zone couverte est permanente."], sEn: ["It stays fixed relative to a point on Earth.", "Ground antennas can therefore stay pointed at it without tracking.", "The link with the covered area is permanent."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC TI – Physique, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_ti-phy-3",
    exam: "BAC_TI",
    subject: "PHY",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Physique, sujet type n° 3",
    titleEn: "Baccalaureate TI – Physics, model paper no. 3",
    durationMin: mockMinutes("BAC_TI", "PHY", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Exercice 1 – Noyaux et rayonnements (7 points)",
            titleEn: "Exercise 1 – Nuclei and radiation (7 marks)",
            stemFr: "On étudie le noyau de cobalt ⁶⁰Co, de numéro atomique Z = 27, utilisé comme source de rayonnement.",
            stemEn: "We study the cobalt nucleus ⁶⁰Co, with atomic number Z = 27, used as a radiation source.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Donnez le nombre de neutrons du noyau ⁶⁰Co.", en: "1° Give the number of neutrons in the ⁶⁰Co nucleus.", ans: 33, sFr: ["N = A − Z = 60 − 27.", "N = 33 neutrons."], sEn: ["N = A − Z = 60 − 27.", "N = 33 neutrons."] }),
              tf({ d: 2, points: 2, fr: "2° Vrai ou faux : la fission nucléaire libère de l'énergie.", en: "2° True or false: nuclear fission releases energy.", ok: true, sFr: ["La fission d'un noyau lourd dégage une grande énergie.", "Vrai."], sEn: ["The fission of a heavy nucleus releases a large energy.", "True."] }),
              mcq({ d: 2, points: 2.5, fr: "3° Parmi les rayonnements α, β et γ, le plus pénétrant est :", en: "3° Among α, β and γ radiation, the most penetrating is:", c: [{ fr: "le rayonnement γ", en: "γ radiation" }, { fr: "le rayonnement α", en: "α radiation" }, { fr: "le rayonnement β", en: "β radiation" }, { fr: "ils sont équivalents", en: "they are equivalent" }], ok: 0, sFr: ["Le rayonnement γ traverse de grandes épaisseurs de matière.", "C'est le plus pénétrant."], sEn: ["γ radiation passes through large thicknesses of matter.", "It is the most penetrating."] }),
            ],
          },
          {
            topic: "FS.PHY.PHOTON",
            titleFr: "Exercice 2 – Photon et longueur d'onde (6 points)",
            titleEn: "Exercise 2 – Photon and wavelength (6 marks)",
            stemFr: "Une lumière a une fréquence f = 6 × 10¹⁴ Hz. On prend h = 6,63 × 10⁻³⁴ J·s et la célérité c = 3 × 10⁸ m/s.",
            stemEn: "A light has a frequency f = 6 × 10¹⁴ Hz. Take h = 6.63 × 10⁻³⁴ J·s and the speed c = 3 × 10⁸ m/s.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez l'énergie d'un photon, en 10⁻¹⁹ J (à 0,02 près).", en: "1° Compute the energy of a photon, in 10⁻¹⁹ J (to 0.02).", ans: 3.98, tol: 0.02, sFr: ["E = h f = 6,63 × 10⁻³⁴ × 6 × 10¹⁴.", "E = 3,978 × 10⁻¹⁹ J ≈ 3,98 × 10⁻¹⁹ J."], sEn: ["E = h f = 6.63 × 10⁻³⁴ × 6 × 10¹⁴.", "E = 3.978 × 10⁻¹⁹ J ≈ 3.98 × 10⁻¹⁹ J."] }),
              num({ d: 2, points: 3, fr: "2° Calculez la longueur d'onde de cette lumière, en nm.", en: "2° Compute the wavelength of this light, in nm.", ans: 500, sFr: ["λ = c / f = 3 × 10⁸ / 6 × 10¹⁴ = 5 × 10⁻⁷ m.", "λ = 500 nm."], sEn: ["λ = c / f = 3 × 10⁸ / 6 × 10¹⁴ = 5 × 10⁻⁷ m.", "λ = 500 nm."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "PHY.NUCLEAIRE",
            titleFr: "Situation – Un traceur radioactif en médecine (7 points)",
            titleEn: "Situation – A radioactive tracer in medicine (7 marks)",
            stemFr: "Un hôpital de Yaoundé utilise un traceur radioactif de demi-vie 8 jours.",
            stemEn: "A hospital in Yaoundé uses a radioactive tracer with a half-life of 8 days.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : après 2 demi-vies, quelle fraction du traceur reste-t-il (à 0,001 près) ?", en: "Task 1: after 2 half-lives, what fraction of the tracer remains (to 0.001)?", ans: 0.25, tol: 0.001, sFr: ["Fraction = (1/2)² = 1/4.", "Il reste 0,25 du traceur."], sEn: ["Fraction = (1/2)² = 1/4.", "0.25 of the tracer remains."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : au bout de 24 jours, quelle fraction du traceur reste-t-il (à 0,001 près) ?", en: "Task 2: after 24 days, what fraction of the tracer remains (to 0.001)?", ans: 0.125, tol: 0.001, sFr: ["24 jours = 3 demi-vies.", "Fraction = (1/2)³ = 1/8 = 0,125."], sEn: ["24 days = 3 half-lives.", "Fraction = (1/2)³ = 1/8 = 0.125."] }),
              essay({ d: 2, fr: "Tâche 3 : pourquoi choisit-on un traceur de demi-vie courte pour un examen médical ? Justifiez.", en: "Task 3: why choose a tracer with a short half-life for a medical examination? Justify.", rubric: crit(1, 1, 0.5), sFr: ["Une demi-vie courte fait disparaître vite la radioactivité dans le corps.", "Le patient est donc exposé moins longtemps.", "Cela limite les risques tout en permettant l'examen."], sEn: ["A short half-life makes the radioactivity in the body disappear quickly.", "The patient is therefore exposed for a shorter time.", "This limits the risks while still allowing the examination."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ═══════════════════════════════ BAC TI – Chimie ═══════════════════════════════
  // ───────────────────────────── BAC TI – Chimie, sujet 1 ─────────────────────────────
  paper({
    id: "paper-bac_ti-chi-1",
    exam: "BAC_TI",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Chimie, sujet type n° 1",
    titleEn: "Baccalaureate TI – Chemistry, model paper no. 1",
    durationMin: mockMinutes("BAC_TI", "CHI", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "CHI.ACIDE_BASE",
            titleFr: "Exercice 1 – pH et produit ionique de l'eau (7 points)",
            titleEn: "Exercise 1 – pH and ionic product of water (7 marks)",
            stemFr: "Une solution a une concentration [H₃O⁺] = 10⁻² mol/L. On se place à 25 °C, où le produit ionique de l'eau donne pH + pOH = 14.",
            stemEn: "A solution has [H₃O⁺] = 10⁻² mol/L. We work at 25 °C, where the ionic product of water gives pH + pOH = 14.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Calculez le pH de la solution.", en: "1° Compute the pH of the solution.", ans: 2, sFr: ["pH = − log 10⁻².", "pH = 2."], sEn: ["pH = − log 10⁻².", "pH = 2."] }),
              num({ d: 2, points: 2.5, fr: "2° Déduisez-en le pOH de la solution.", en: "2° Deduce the pOH of the solution.", ans: 12, sFr: ["pOH = 14 − pH = 14 − 2.", "pOH = 12."], sEn: ["pOH = 14 − pH = 14 − 2.", "pOH = 12."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : à 25 °C, pH + pOH = 14.", en: "3° True or false: at 25 °C, pH + pOH = 14.", ok: true, sFr: ["Le produit ionique de l'eau vaut 10⁻¹⁴ à 25 °C.", "Donc pH + pOH = 14 : vrai."], sEn: ["The ionic product of water is 10⁻¹⁴ at 25 °C.", "So pH + pOH = 14: true."] }),
            ],
          },
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Exercice 2 – Dosage (6 points)",
            titleEn: "Exercise 2 – Titration (6 marks)",
            stemFr: "On dose Va = 15 mL d'un acide de concentration Ca = 0,1 mol/L par une base de concentration Cb = 0,15 mol/L.",
            stemEn: "A volume Va = 15 mL of an acid of concentration Ca = 0.1 mol/L is titrated by a base of concentration Cb = 0.15 mol/L.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez le volume de base versé à l'équivalence, en mL.", en: "1° Compute the volume of base added at equivalence, in mL.", ans: 10, sFr: ["À l'équivalence, Ca Va = Cb Vb ⇒ Vb = Ca Va / Cb.", "Vb = 0,1 × 15 / 0,15 = 10 mL."], sEn: ["At equivalence, Ca Va = Cb Vb ⇒ Vb = Ca Va / Cb.", "Vb = 0.1 × 15 / 0.15 = 10 mL."] }),
              num({ d: 2, points: 3, fr: "2° Calculez la quantité de matière d'acide dosée, en mmol.", en: "2° Compute the amount of acid titrated, in mmol.", ans: 1.5, sFr: ["n = Ca Va = 0,1 × 0,015 = 0,0015 mol.", "n = 1,5 mmol."], sEn: ["n = Ca Va = 0.1 × 0.015 = 0.0015 mol.", "n = 1.5 mmol."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.CHI.DOSAGE",
            titleFr: "Situation – Contrôle d'une eau industrielle à Edéa (7 points)",
            titleEn: "Situation – Checking an industrial water in Edéa (7 marks)",
            stemFr: "Un technicien d'Edéa dose l'acidité d'une eau. Il dose Va = 20 mL d'eau par une base de concentration Cb = 0,1 mol/L ; l'équivalence est atteinte pour Vb = 12 mL.",
            stemEn: "A technician in Edéa titrates the acidity of a water. He titrates Va = 20 mL of water with a base of concentration Cb = 0.1 mol/L; equivalence is reached for Vb = 12 mL.",
            questions: [
              num({ d: 2, points: 2.5, fr: "Tâche 1 : calculez la concentration en acide de l'eau, en mol/L.", en: "Task 1: compute the acid concentration of the water, in mol/L.", ans: 0.06, sFr: ["Ca Va = Cb Vb ⇒ Ca = Cb Vb / Va.", "Ca = 0,1 × 12 / 20 = 0,06 mol/L."], sEn: ["Ca Va = Cb Vb ⇒ Ca = Cb Vb / Va.", "Ca = 0.1 × 12 / 20 = 0.06 mol/L."] }),
              mcq({ d: 2, points: 2, fr: "Tâche 2 : comment repère-t-on l'équivalence lors de ce dosage ?", en: "Task 2: how is equivalence detected during this titration?", c: [{ fr: "par le virage d'un indicateur coloré", en: "by the colour change of an indicator" }, { fr: "par un dégagement de gaz", en: "by a gas release" }, { fr: "par un changement de température de 50 °C", en: "by a 50 °C temperature change" }, { fr: "par la formation d'un précipité métallique", en: "by a metallic precipitate" }], ok: 0, sFr: ["Un indicateur coloré change de teinte à l'équivalence.", "On peut aussi suivre le pH avec un pH-mètre."], sEn: ["An indicator changes colour at equivalence.", "One can also follow the pH with a pH-meter."] }),
              essay({ d: 2, fr: "Tâche 3 : l'eau est jugée trop acide. Proposez une action et indiquez le contrôle à refaire. Justifiez.", en: "Task 3: the water is judged too acidic. Propose an action and state the check to repeat. Justify.", rubric: crit(1, 1, 0.5), sFr: ["On ajoute une base (par exemple de la chaux) en quantité contrôlée pour neutraliser l'acidité.", "On refait le dosage pour mesurer la nouvelle concentration en acide.", "On s'assure que l'eau respecte la norme avant de la rejeter ou de l'utiliser."], sEn: ["Add a base (for example lime) in a controlled amount to neutralise the acidity.", "Repeat the titration to measure the new acid concentration.", "Check that the water meets the standard before discharging or using it."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC TI – Chimie, sujet 2 ─────────────────────────────
  paper({
    id: "paper-bac_ti-chi-2",
    exam: "BAC_TI",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Chimie, sujet type n° 2",
    titleEn: "Baccalaureate TI – Chemistry, model paper no. 2",
    durationMin: mockMinutes("BAC_TI", "CHI", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Exercice 1 – Chimie organique (7 points)",
            titleEn: "Exercise 1 – Organic chemistry (7 marks)",
            stemFr: "On étudie quelques composés organiques simples. On prend C = 12, H = 1 g/mol.",
            stemEn: "We study a few simple organic compounds. Take C = 12, H = 1 g/mol.",
            questions: [
              num({ d: 1, points: 2.5, fr: "1° Calculez la masse molaire du méthane CH₄, en g/mol.", en: "1° Compute the molar mass of methane CH₄, in g/mol.", ans: 16, sFr: ["M = 12 + 4×1 = 12 + 4.", "M = 16 g/mol."], sEn: ["M = 12 + 4×1 = 12 + 4.", "M = 16 g/mol."] }),
              mcq({ d: 2, points: 2.5, fr: "2° Le groupe caractéristique —OH est celui :", en: "2° The characteristic group —OH is that of:", c: [{ fr: "des alcools", en: "alcohols" }, { fr: "des acides carboxyliques", en: "carboxylic acids" }, { fr: "des alcanes", en: "alkanes" }, { fr: "des esters", en: "esters" }], ok: 0, sFr: ["Le groupe hydroxyle —OH caractérise la famille des alcools.", "Exemple : l'éthanol C₂H₅OH."], sEn: ["The hydroxyl group —OH characterises the alcohol family.", "Example: ethanol C₂H₅OH."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : l'éthène (éthylène) est un alcène.", en: "3° True or false: ethene (ethylene) is an alkene.", ok: true, sFr: ["L'éthène C₂H₄ possède une double liaison C=C.", "C'est un alcène : vrai."], sEn: ["Ethene C₂H₄ has a C=C double bond.", "It is an alkene: true."] }),
            ],
          },
          {
            topic: "FS.CHI.ESTERS",
            titleFr: "Exercice 2 – Acide et estérification (6 points)",
            titleEn: "Exercise 2 – Acid and esterification (6 marks)",
            stemFr: "On s'intéresse à l'acide éthanoïque CH₃COOH et à sa réaction d'estérification. On prend C = 12, H = 1, O = 16 g/mol.",
            stemEn: "We look at ethanoic acid CH₃COOH and its esterification reaction. Take C = 12, H = 1, O = 16 g/mol.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez la masse molaire de l'acide éthanoïque (C₂H₄O₂), en g/mol.", en: "1° Compute the molar mass of ethanoic acid (C₂H₄O₂), in g/mol.", ans: 60, sFr: ["M = 2×12 + 4×1 + 2×16 = 24 + 4 + 32.", "M = 60 g/mol."], sEn: ["M = 2×12 + 4×1 + 2×16 = 24 + 4 + 32.", "M = 60 g/mol."] }),
              mcq({ d: 2, points: 3, fr: "2° La réaction d'estérification est :", en: "2° The esterification reaction is:", c: [{ fr: "lente et limitée (équilibre)", en: "slow and limited (equilibrium)" }, { fr: "rapide et totale", en: "fast and complete" }, { fr: "explosive", en: "explosive" }, { fr: "impossible", en: "impossible" }], ok: 0, sFr: ["L'estérification n'est pas totale : elle atteint un équilibre.", "Elle est de plus lente à température ambiante."], sEn: ["Esterification is not complete: it reaches an equilibrium.", "It is also slow at room temperature."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "CHI.ORGANIQUE",
            titleFr: "Situation – Identification d'un gaz combustible (7 points)",
            titleEn: "Situation – Identifying a fuel gas (7 marks)",
            stemFr: "Un technicien analyse le propane C₃H₈ utilisé en bouteille de gaz à Garoua. On prend C = 12, H = 1 g/mol.",
            stemEn: "A technician analyses the propane C₃H₈ used in gas bottles in Garoua. Take C = 12, H = 1 g/mol.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : donnez le nombre d'atomes d'hydrogène dans une molécule de propane.", en: "Task 1: give the number of hydrogen atoms in a propane molecule.", ans: 8, sFr: ["Le propane est l'alcane à 3 carbones : CₙH₂ₙ₊₂ avec n = 3.", "2×3 + 2 = 8 atomes d'hydrogène."], sEn: ["Propane is the 3-carbon alkane: CₙH₂ₙ₊₂ with n = 3.", "2×3 + 2 = 8 hydrogen atoms."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez la masse molaire du propane, en g/mol.", en: "Task 2: compute the molar mass of propane, in g/mol.", ans: 44, sFr: ["M = 3×12 + 8×1 = 36 + 8.", "M = 44 g/mol."], sEn: ["M = 3×12 + 8×1 = 36 + 8.", "M = 44 g/mol."] }),
              essay({ d: 2, fr: "Tâche 3 : écrivez en mots ce qui se forme lors de la combustion complète du propane et donnez une précaution d'usage.", en: "Task 3: describe in words what forms in the complete combustion of propane and give a usage precaution.", rubric: crit(1, 1, 0.5), sFr: ["La combustion complète du propane produit du dioxyde de carbone et de l'eau.", "Elle dégage de la chaleur, d'où son usage comme combustible.", "Précaution : assurer une bonne ventilation pour éviter une combustion incomplète (monoxyde de carbone toxique)."], sEn: ["The complete combustion of propane produces carbon dioxide and water.", "It releases heat, hence its use as a fuel.", "Precaution: ensure good ventilation to avoid incomplete combustion (toxic carbon monoxide)."] }),
            ],
          },
        ],
      },
    ],
  }),

  // ───────────────────────────── BAC TI – Chimie, sujet 3 ─────────────────────────────
  paper({
    id: "paper-bac_ti-chi-3",
    exam: "BAC_TI",
    subject: "CHI",
    kind: "PAPER",
    titleFr: "Baccalauréat TI – Chimie, sujet type n° 3",
    titleEn: "Baccalaureate TI – Chemistry, model paper no. 3",
    durationMin: mockMinutes("BAC_TI", "CHI", 5, 3),
    parts: [
      {
        titleFr: "Partie A – Évaluation des ressources (13 points)",
        titleEn: "Part A – Assessment of resources (13 marks)",
        blocks: [
          {
            topic: "FS.CHI.PILES",
            titleFr: "Exercice 1 – Piles électrochimiques (7 points)",
            titleEn: "Exercise 1 – Electrochemical cells (7 marks)",
            stemFr: "On considère une pile Daniell cuivre-zinc. Les potentiels standard sont E°(Cu²⁺/Cu) = 0,34 V et E°(Zn²⁺/Zn) = − 0,76 V.",
            stemEn: "Consider a copper-zinc Daniell cell. The standard potentials are E°(Cu²⁺/Cu) = 0.34 V and E°(Zn²⁺/Zn) = − 0.76 V.",
            questions: [
              mcq({ d: 2, points: 2.5, fr: "1° Dans une pile, l'oxydation a lieu à :", en: "1° In a cell, oxidation takes place at:", c: [{ fr: "l'anode", en: "the anode" }, { fr: "la cathode", en: "the cathode" }, { fr: "le pont salin", en: "the salt bridge" }, { fr: "aucune électrode", en: "no electrode" }], ok: 0, sFr: ["Par définition, l'oxydation se produit à l'anode.", "C'est le pôle négatif d'une pile."], sEn: ["By definition, oxidation occurs at the anode.", "It is the negative terminal of a cell."] }),
              num({ d: 2, points: 2.5, fr: "2° Calculez la force électromotrice de la pile Daniell, en volts (à 0,01 près).", en: "2° Compute the electromotive force of the Daniell cell, in volts (to 0.01).", ans: 1.1, tol: 0.01, sFr: ["e = E°(Cu) − E°(Zn) = 0,34 − (− 0,76).", "e = 1,10 V."], sEn: ["e = E°(Cu) − E°(Zn) = 0.34 − (− 0.76).", "e = 1.10 V."] }),
              tf({ d: 1, points: 2, fr: "3° Vrai ou faux : une pile convertit de l'énergie chimique en énergie électrique.", en: "3° True or false: a cell converts chemical energy into electrical energy.", ok: true, sFr: ["Les réactions d'oxydoréduction fournissent le courant.", "La pile convertit l'énergie chimique en énergie électrique : vrai."], sEn: ["The redox reactions provide the current.", "The cell converts chemical energy into electrical energy: true."] }),
            ],
          },
          {
            topic: "FS.CHI.CINETIQUE",
            titleFr: "Exercice 2 – Vitesse de réaction (6 points)",
            titleEn: "Exercise 2 – Reaction rate (6 marks)",
            stemFr: "Lors d'une réaction, la concentration d'un réactif A passe de 0,20 mol/L à 0,14 mol/L en 30 s.",
            stemEn: "During a reaction, the concentration of a reactant A falls from 0.20 mol/L to 0.14 mol/L in 30 s.",
            questions: [
              num({ d: 2, points: 3, fr: "1° Calculez la vitesse moyenne de disparition de A, en mol/L/s (à 0,0001 près).", en: "1° Compute the average rate of disappearance of A, in mol/L/s (to 0.0001).", ans: 0.002, tol: 0.0001, sFr: ["v = |Δ[A]| / Δt = (0,20 − 0,14) / 30.", "v = 0,06 / 30 = 0,002 mol/L/s."], sEn: ["v = |Δ[A]| / Δt = (0.20 − 0.14) / 30.", "v = 0.06 / 30 = 0.002 mol/L/s."] }),
              mcq({ d: 1, points: 3, fr: "2° L'ajout d'un catalyseur adapté :", en: "2° Adding a suitable catalyst:", c: [{ fr: "augmente la vitesse de la réaction", en: "increases the reaction rate" }, { fr: "diminue la vitesse de la réaction", en: "decreases the reaction rate" }, { fr: "modifie les produits formés", en: "changes the products formed" }, { fr: "n'a aucun effet", en: "has no effect" }], ok: 0, sFr: ["Un catalyseur abaisse l'énergie d'activation.", "Il augmente la vitesse de la réaction."], sEn: ["A catalyst lowers the activation energy.", "It increases the reaction rate."] }),
            ],
          },
        ],
      },
      {
        titleFr: "Partie B – Évaluation des compétences (7 points)",
        titleEn: "Part B – Assessment of skills (7 marks)",
        blocks: [
          {
            topic: "FS.CHI.PILES",
            titleFr: "Situation – Autonomie de la batterie d'un appareil (7 points)",
            titleEn: "Situation – Battery life of a device (7 marks)",
            stemFr: "La batterie d'un appareil a une capacité de 2000 mAh (soit 2 Ah) et une tension de 3,7 V. L'appareil consomme un courant de 0,5 A.",
            stemEn: "A device's battery has a capacity of 2000 mAh (i.e. 2 Ah) and a voltage of 3.7 V. The device draws a current of 0.5 A.",
            questions: [
              num({ d: 1, points: 2.5, fr: "Tâche 1 : calculez l'autonomie de l'appareil, en heures.", en: "Task 1: compute the device's running time, in hours.", ans: 4, sFr: ["Durée = capacité / courant = 2 Ah / 0,5 A.", "Durée = 4 h."], sEn: ["Time = capacity / current = 2 Ah / 0.5 A.", "Time = 4 h."] }),
              num({ d: 2, points: 2, fr: "Tâche 2 : calculez l'énergie stockée dans la batterie, en Wh (à 0,01 près).", en: "Task 2: compute the energy stored in the battery, in Wh (to 0.01).", ans: 7.4, tol: 0.01, sFr: ["E = capacité × tension = 2 Ah × 3,7 V.", "E = 7,4 Wh."], sEn: ["E = capacity × voltage = 2 Ah × 3.7 V.", "E = 7.4 Wh."] }),
              essay({ d: 2, fr: "Tâche 3 : proposez deux moyens d'augmenter l'autonomie de l'appareil et justifiez.", en: "Task 3: propose two ways to increase the device's running time and justify.", rubric: crit(1, 1, 0.5), sFr: ["Réduire le courant consommé (baisser la luminosité, couper les fonctions inutiles) fait durer la charge plus longtemps.", "Utiliser une batterie de plus grande capacité (plus de mAh) stocke plus d'énergie.", "Dans les deux cas, le rapport capacité / courant augmente, donc l'autonomie augmente."], sEn: ["Reducing the current drawn (lowering brightness, turning off unused features) makes the charge last longer.", "Using a higher-capacity battery (more mAh) stores more energy.", "In both cases, the capacity / current ratio rises, so the running time increases."] }),
            ],
          },
        ],
      },
    ],
  }),
];
