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
];
