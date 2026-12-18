# Formats des épreuves actuelles — Cameroun, sous-système francophone (APC)

Guide tiré d'un corpus de 224 fichiers texte (pdftotext) d'épreuves réelles : devoirs de classe
(4e à Tle) et examens officiels (BEPC, Probatoire, BAC ESG). Années vues : 2021-2022 à 2026-2027.
Sert à réécrire nos épreuves d'entraînement pour qu'elles ressemblent aux épreuves en cours.

Conventions :
- Les citations sont recopiées des fichiers, accents rétablis (le texte source les a cassés).
  Elles font moins de 15 mots. Le fichier source est donné entre crochets.
- « Classe » = devoir d'établissement (CL_*). « Officiel » = sujet MINESEC/OBC ou MINESEC/DECC.
- Quand une règle n'est vue que dans un ou deux fichiers, c'est dit.

## 0. Limites du corpus (à lire d'abord)

- **Officiels présents** : BEPC Maths (1 seul sujet BEPC) ; Probatoire : Maths A, SVT, Français,
  Littérature, Philo, Anglais, Histoire, Géo, ECM, Informatique ; BAC : Français, Littérature, Philo,
  Histoire, Géo, SVT (A et D), Informatique (A et C-D-E).
- **Aucun officiel** pour : PCT/Physique/Chimie, BAC Maths, BAC Anglais, Économie/Compta/Commerce,
  et aucune épreuve BEPC hors maths. Pour ces cas, le format vient des devoirs de classe seulement.
- **Absents partout** : dictée, BEPC Français, BEPC Anglais, Tle C/D Maths (les CL_TLE_MATH sont en série A).
- Beaucoup de fichiers sont des copies identiques sous plusieurs séries (ex. BAC_C/D/E/TI_FR_1).
- **Fichiers mal étiquetés** : CL_2NDE_ANG_1 est une épreuve de SVT ; PROBATOIRE_A_CG_1,
  PROBATOIRE_C_LIT_2 et PROBATOIRE_D_LIT_2 sont des « Probatoire blanc » de classe ; les fichiers
  « CG » mélangent Culture générale (= Littérature) et Droit.
- Les devoirs de classe sont **très hétérogènes** d'un établissement à l'autre (titres, barèmes,
  totaux). Les sujets officiels, eux, suivent un gabarit stable par matière. À ne pas figer :
  l'intitulé du devoir, le total de PCT (/20 ou /40), la taille de la partie B en maths de classe
  (5,5 à 10 pts), la délégation, la répartition interne de la grille SVT. Les fichiers 2021-2022
  (Collège Vogt) sont moins « APC » (« CONTRÔLE », sans partie B) que ceux de 2024-2027.

## 1. En-tête commun

### 1.1 Sujet officiel (Probatoire, BAC, BEPC)

Deux blocs en haut, puis un titre centré :

```
RÉPUBLIQUE DU CAMEROUN                 Examen : BACCALAURÉAT ESG   (ou PROBATOIRE ESG)
Paix – Travail – Patrie                Série(s) : C-D-E-TI
MINESEC                                Session : 2024
OBC                                    Durée : 2 heures
                                       Coefficient : 2
            ÉPREUVE DE PHILOSOPHIE   (ou « ÉPREUVE THÉORIQUE DE … »)
```

- BEPC : « Ministère des Enseignements Secondaires / Direction des Examens, des Concours et de la
  Certification », puis « Examen : BEPC Session : 2023 / Épreuve : Mathématiques / Durée : 2h
  Coefficient : 4 / Série : Toutes ». Pied de page « MINESEC / DECC … Page 1 sur 2 » [BEPC_MATH_1].
- Informatique officielle : en-tête bilingue (Republic of Cameroon / Peace – Work – Fatherland) et la
  phrase « Aucun document ou matériel en dehors de ceux remis aux candidats … n'est autorisé ».
- Pied de page type : `MINESEC/OBC/BACCALAURÉAT ESG/PHILOSOPHIE/SÉRIES C-D-E & TI SESSION 2023  Page 1/1`.
- Souvent une ligne de consigne générale : « Le candidat traitera obligatoirement les deux parties ».
- Pas de nom de professeur, pas de case élève, pas de délégation.

### 1.2 Devoir de classe

Éléments vus, ordre et forme variables : « RÉPUBLIQUE DU CAMEROUN / Paix – Travail – Patrie » ;
« MINESEC » ou « MINISTÈRE DES ENSEIGNEMENTS SECONDAIRES » (≈ 80 fichiers sur 224) ; délégation
régionale/départementale (2 fichiers seulement, ou abrégée « MINESEC/DRL/DDW ») ; établissement et
département (« LYCÉE TECHNIQUE DE MEIGANGA », « DÉPARTEMENT DE PCT ») ; « Année scolaire : 2025/2026 »
(≈ 105 fichiers) ; « Classe : 1ère D6 » ; « Durée : 2H  Coef : 2 » (parfois vides) ; « Examinateur :
M. … » ou « Professeur : … » ; titre « ÉPREUVE DE CHIMIE ».
Intitulé du devoir, sans standard : « Évaluation N° 1 » (le plus fréquent), « SÉQUENCE N°4 »,
« DS N°1 », « DEVOIR SURVEILLÉ N°5 » (3 fichiers), « Évaluation sommative N°2 », « CONTRÔLE »,
« Mini-session », « Composition de fin du deuxième trimestre », « Probatoire blanc », « Harmonised test ».

Mise en page fréquente : un tableau d'une ligne `ANNÉE SCOLAIRE | ÉVALUATION | ÉPREUVE | CLASSE | DURÉE | COEFFICIENT`.
Bloc « compétence » (≈ 30 fichiers : Mongo Beti, Montesquieu, La Prévoyance) : « Compétence visée : … » ;
« Appréciation du niveau de la compétence par le professeur : Note et appréciation » avec 0-10/20 Non
acquis (NA), 11-14 En cours d'acquisition (AE), 15-17 Compétence acquise (A), 18-20 Excellent (E) ;
ou « Cote : CTBA CBA CA CMA CNA » (La Prévoyance) ; bloc parent (noms, contact, observation, date &
signature) ; ligne élève (Noms et prénoms, Classe, N° Table). Extras facultatifs : devise de
l'établissement, verset ou mot d'encouragement final, « Cette épreuve étalée sur deux pages ».

## 2. Règles transversales

- **Deux parties** dans presque toutes les matières APC :
  « PARTIE A : ÉVALUATION DES RESSOURCES » puis « PARTIE B : ÉVALUATION DES COMPÉTENCES ».
  Lettres-humaines (philo, HG, ECM) disent plutôt « VÉRIFICATION / ÉVALUATION DE L'AGIR COMPÉTENT ».
- **Exceptions sans cette division** : Français (langue), Littérature, Anglais (sauf variante), Informatique,
  Économie / Compta / Commerce / Droit.
- **Barème** : en fin de ligne de chaque question (« 1pt », « 0,75pt ») ; pour les items répétés,
  forme « 0,5 x 4 = 2pts », « (0,5x2)=1pt », « 0,25pt x 3 », « [0,5pt x 2] ». Points en virgule
  décimale française (« 1,5 pt ») ; quelques devoirs utilisent le point (« 0.5x4 »).
- **Total** : /20 partout sauf Physique Tle C et 1ère C (/40 : 24 + 16), Anglais (4 sections × 10),
  Compta et Éco (totaux de 40 ou 60, voir § 3.10).
- **Personne grammaticale** : 1er cycle et philo/HG = tutoiement impératif (« Calcule », « Définis »,
  « Présente ») ; 2nd cycle sciences et officiels maths/info = infinitif (« Calculer », « Définir ») ;
  Français 2nd cycle = vouvoiement (« Identifiez », « Relevez »). Les deux coexistent en PCT/SVT.

## 3. Par famille de matières

### 3.1 Mathématiques

**BEPC (officiel, 2h, coef 4)** [BEPC_MATH_1] :
- PARTIE A : EVALUATION DES RESSOURCES : (10 points)
  - ACTIVITÉS NUMÉRIQUES : (5 points) — Exercice 1 (2 pts), Exercice 2 (1,5), Exercice 3 (1,5 : statistique)
  - ACTIVITÉS GÉOMÉTRIQUES : (5 points) — Exercice 1 (1,75), Exercice 2 (1,75), Exercice 3 (1,5 : solide)
- PARTIE B : EVALUATION DES COMPETENCES (10 points) : « SITUATION : » (≈ 15 lignes, un personnage,
  terrain, deux vendeurs, prix en FCFA), puis « Tâches : » 1-2-3 à 3 pts chacune, puis
  « Présentation générale : 1 point ».
- 2 à 3 questions par exercice, barème 0,25 à 1 pt ; QCM et Vrai/Faux glissés dans les exercices.
- Verbes : Calcule, Montre que, Mets sous forme de produit, Donne, Détermine, Réponds par VRAI ou FAUX.

**4e-3e (classe)** : même gabarit 10 + 10 avec « I- RESSOURCES NUMÉRIQUES (5PTS) / II- RESSOURCES
GÉOMÉTRIQUES (5PTS) » et 3 tâches de 3 pts [CL_4E_MATH_2]. Un autre lycée n'a que 3 exercices
(4 + 7 + 8) et « Présentation : 1 pt », sans partie compétences [CL_4E_MATH_1].

**2nde-1ère / Probatoire** :
- Officiel Probatoire A (2h, coef 2) : « L'épreuve comporte deux parties indépendantes réparties sur
  deux pages. » PARTIE A (13 points) : 3 exercices (4 ; 3,5 ; 5,5) ; PARTIE B (7 points) : « Situation : »
  M. POKA, 3 problèmes FCFA enchaînés, « Tâches : » 3 × 2,25 pts, « Présentation : 0,25 pt »
  [PROBATOIRE_A_MATH_1].
- Classe : Partie A ≈ 14-14,5 pts, Partie B ≈ 5,5-7 pts, « Présentation : 1 pt » [CL_2NDE_MATH_1/2].
  Séries techniques (1ère F) : « deux exercices et un problème » avec QCM de 10 items à 0,5 pt [CL_1ERE_MATH_2].
- Verbes à l'infinitif : Calculer, Résoudre dans IR, Étudier le signe, Dresser le tableau de
  variations, En déduire, Tracer.
- Tâches parfois en question directe : « Quel est le montant déboursé par M. POKA… ? ».

**Tle (classe, séries A seulement)** : Partie A 14 pts + Partie B 7 pts, 3 tâches de 1,5 à 2,5 pts ;
exercice signalé « (Extrait BACC A4) » [CL_TLE_MATH_3]. Pas de grille de critères en maths.
Pas de BAC maths ni de Tle C/D dans le corpus.

Exemples : « PARTIE B : EVALUATION DES COMPETENCES (10 points) » [BEPC_MATH_1] ; « Pour chacune des questions suivantes, choisir la bonne réponse parmi les quatre proposées » [PROBATOIRE_A_MATH_1] ; « Tâche 1 : Déterminer le budget nécessaire pour la clôture de la maison de Maxwell. » [CL_TLE_MATH_3]

### 3.2 PCT / Physique / Chimie (classe seulement)

**4e-3e (PCT)** :
- Partie A ressources 10 ou 12 pts : « Exercice 1 : Évaluation des savoirs (essentiels) », « Exercice 2 :
  Évaluation des savoir-faire » ou « Application des savoirs », parfois « Exercice 3 : Utilisation des
  savoirs » (3 × 4 pts) [CL_3E_PHY_2, CL_4E_PHY_1].
- Partie B compétences 8 ou 10 pts : « Situation-problème », « Compétences évaluées : … »,
  puis « TÂCHE 1 : … (4 pts) » suivie de « Consignes » numérotées (sans points), « TÂCHE 2 (6 pts) »
  [CL_4E_PHY_1] ; ou 3 questions numérotées à 2-3 pts [CL_3E_PHY_2].
- Exercice 1 type : Définis (0,5 x 3), Complète les phrases (0,25 x 6), Réponds par vrai ou faux (0,25 x 4).

**2nde-1ère (Physique ou Chimie séparées)** :
- PARTIE A : ÉVALUATION DES RESSOURCES (12 points) = Ex 1 Vérification des savoirs (4) + Ex 2 Application
  des savoirs (4) + Ex 3 Utilisation des savoirs (4).
- PARTIE B : ÉVALUATION DES COMPÉTENCES (8 points) = 1 ou 2 situations (4 pts chacune) ; chaque situation
  a « Tâche : » (ce qu'il faut trancher) et « Consigne : » (comment le faire) [CL_1ERE_CHI_3].
- Variante 2nde : « Savoirs /5 pts, Savoirs faire /5pts » puis compétences /10 et
  « Rédaction et présentation : (1 pt) » [CL_2NDE_CHI_1].
- 1ère C physique : 24 + 16 = 40 pts (Ex de 8 pts) [CL_1ERE_PHY_1].

**Tle** :
- Tle C physique (composition 4h) : « A. ÉVALUATION DES RESSOURCES /24 points » (3 × 8),
  « B. ÉVALUATION DES COMPÉTENCES /16 points » avec « Situation de vie 1 : 10 pts » et
  « SITUATION PROBLÈME 2 / 8 points », appuyées sur « Document 1 / Document 2 » (grille de notes EPS,
  oscillogramme) [CL_TLE_PHY_3, CL_TLE_PHY_1].
- Tle chimie (2h) : 3 exercices de 4 pts (savoirs / application / utilisation) puis un exercice de
  compétences (8 pts) : « Tâche : Prononce-toi sur … » + « Consigne : Tu schématiseras … » [CL_TLE_CHI_2].
- Données en fin d'exercice : « Données : masses molaires … ».
- Pas de grille pertinence/maîtrise/cohérence en PCT.

Situations : élève nommé (ATANGANA, Abdou, BRYAN), lieu réel (hôpital de district de Penka-Michel,
Lycée Général Leclerc, Collège Vogt), matériel du laboratoire listé, verbe final « aide », « prononce-toi »,
« caractérise ».

Exemples : « EXERCICE 1 : Vérification des savoirs. (4 points) » [CL_1ERE_CHI_3] ; « Compétences évaluées : Habiletés de la pensée et communication » [CL_1ERE_CHI_3] ; « Tâche : Prononce-toi sur la nature et le nom précis du composé » [CL_TLE_CHI_2]

### 3.3 SVT / SVTEEHB (le gabarit le plus stable)

Intitulé officiel : « ÉPREUVE DE SCIENCES DE LA VIE ET DE LA TERRE, ÉDUCATION À L'ENVIRONNEMENT,
HYGIÈNE ET BIOTECHNOLOGIE (SVTEEHB) » ; BAC A : « ÉPREUVE DE SCIENCES » (1h, coef 1).

**Gabarit /20 (4e à Tle classe, Probatoire C-TI 2h coef 2, BAC A)** :
- Partie A : ÉVALUATION DES RESSOURCES /10 pts
  - I- Évaluation des savoirs /4 pts
    - Exercice 1 : Questions à Choix Multiples (QCM) /2 pts — 4 items × 0,5 ; consigne fixe : une seule
      réponse juste, reproduire le tableau « N° de question / Réponse ».
    - Exercice 2 : Questions à Réponses Ouvertes (QRO) ou Exploitation de documents /2 pts.
  - II- Évaluation des savoir-faire et/ou savoir-être /6 pts — 1 ou 2 exercices de 3 pts, titrés par
    une capacité (« Exercice 1 : Identifier les cellules immunitaires… »), sur document.
- Partie B : ÉVALUATION DES COMPÉTENCES /10 pts
  - « Compétence(s) visée(s) / ciblée : » (ex. « Lutter contre le VIH/SIDA »).
  - « Situation-problème : » 6-12 lignes, prénom local (Tsafack, SELMA, JAMES et ODO), lieu, chiffres.
  - 3 (parfois 4) consignes de 2,5 à 4 pts. Productions demandées : texte de 8 à 15 lignes, affiche,
    slogan, prospectus, communiqué, outil de sensibilisation, menu.
  - **Grille d'évaluation** : lignes = consignes ; colonnes = Pertinence de la production /
    Maîtrise des connaissances scientifiques / Cohérence de la production. Répartition vue :
    3 pts → 1 / 1,5 / 0,5 ; 4 pts → 1 / 2,5 / 0,5 ou 1 / 2 / 1 ; 3,5 pts → 1 / 2 / 0,5 ;
    2,5 pts → 1 / 1 / 0,5. Mention « Ne rien écrire dans ce cadre » [CL_TLE_SVT_2].

**BAC D théorique (4h, coef 4)** [BAC_D_SVT_1] : Partie A /20 = Savoirs /8 (QCM « 1x4=4pts »,
Exercice 2 /4 « Description et explication des mécanismes ») + Savoir-faire /12 (2 exercices de 6 pts :
spermogramme, pedigree). La partie B est coupée dans le fichier : total probable /40, non vérifié.

Exemples : « Exercice 1 : Questions à Choix Multiples (QCM) 2 pts » [PROBATOIRE_C_SVT_1] ; « II- Évaluation des savoir-faire et/ou savoir-être » [PROBATOIRE_C_SVT_1] ; « Consigne 1 : Dans un texte de huit lignes, explique à JAMES … » [BAC_A_SVT_1]

### 3.4 Français (langue)

**4e-3e (classe)** [CL_4E_FR_1, CL_3E_FR_1] :
- « ÉTUDE DE TEXTE » : texte inédit court, cadre local (Moussa, marché de Meiganga).
- « I- COMPRÉHENSION DE TEXTE » 4,5-5 pts (4-5 questions de 1 pt).
- « II- CONNAISSANCE ET MANIEMENT DE LA LANGUE » 4-5,5 pts (style direct/indirect, homophones,
  conjugaison, comparatif ; items à 0,5 pt).
- « EXPRESSION ÉCRITE » 8-9 pts : sujet de narration ou description, « CONSIGNE : » en 3 points
  (introduction / développement / conclusion) ou longueur imposée (« en 15 ou 20 lignes »).
- « Présentation : 2pts ».
- Autre lycée : « ÉPREUVE D'ÉTUDE DE TEXTE » seule, 1h, Compréhension (10 pts) + langue [CL_3E_FR_2].
- **Pas de dictée** ni de sujet BEPC dans le corpus.

**2nde à Tle, Probatoire, BAC (« ÉPREUVE DE LANGUE FRANÇAISE », 2h, coef 1-2)** :
- Texte de 20-30 lignes d'un auteur souvent africain (Djaïli Amadou Amal, Wole Soyinka, Oyono),
  chapeau introductif en italique, référence complète.
- 4 rubriques de 5 pts : « I. COMMUNICATION », « II. MORPHOSYNTAXE », « III. SÉMANTIQUE / LEXICOLOGIE »,
  « IV. STYLISTIQUE / RHÉTORIQUE DES TEXTES ».
- Chaque rubrique = 2 questions ; chaque question = a) repérage 1,5 pt + b) interprétation 1 pt.
  Soit 8 sous-questions au total. Barème composite : « (0,5 x 3 =) 1,5 pt. ».
- Formules fixes : « Soit l'énoncé : « … » », « En vous fondant sur des indices textuels précis »,
  « Quel est l'effet de sens recherché ? », « Donnez la valeur d'emploi », « En quoi cette tonalité
  est-elle conforme à l'intention de communication… ? ».
- Le gabarit de classe 2nde/Tle suit les mêmes 4 rubriques, avec un découpage des points moins régulier.

Exemples : « II- CONNAISSANCE ET MANIEMENT DE LA LANGUE 4pts » [CL_4E_FR_1] ; « En introduction, tu présenteras le lieu et le moment de l'événement. » [CL_4E_FR_1] ; « b. Quel est l'effet de sens recherché par son emploi ? 1 pt. » [BAC_C_FR_1]

### 3.5 Littérature / Culture générale (2nd cycle)

Intitulé officiel : « ÉPREUVE DE LITTÉRATURE OU DE CULTURE GÉNÉRALE ».
- **Probatoire C-D-E-TI (3h, coef 2)** : « Le candidat traitera l'un des deux sujets au choix. »
  - Sujet de type 1 : Contraction de texte et discussion — « 1. Résumé 9 pts » (« Ce texte comporte
    538 mots. Vous le résumerez en 135 mots. Une marge de 14 mots… »), « 2. Discussion 9 pts »
    (citation de l'auteur + question), « 3. Présentation 2 pts ».
  - Sujet de type 2 : Dissertation littéraire (citation + « Sur la base des œuvres lues ou étudiées… »).
- **BAC A (4h, coef 3)** : trois sujets au choix : type 1 contraction-discussion (586 → 195 mots,
  marge 20 ; « Analysez-le » ; 9 + 9 + 2), type II commentaire composé, type III dissertation.
- Ratio de réduction vu : environ 1/3 à 1/4 ; marge ≈ 10 % ; nombre de mots à indiquer à la fin.
- **Version APC des probatoires blancs de classe** : « Compétence attendue : … », puis
  « C1 : Une introduction complète (3 pts) / C2 : Un plan détaillé … (4 pts) / C3 : Une conclusion
  parfaite (3 pts) / Perfectionnement : 2 pts » pour la discussion ; dissertation en C1/C2/C3 à 6 pts
  + perfectionnement 2 pts [PROBATOIRE_C_LIT_2]. Non vu dans les sujets officiels.
- Tle classe : « Sujet de type 3 : Dissertation », 3H [CL_TLE_LIT_1].

Exemples : « Le candidat traitera l'un des deux sujets au choix. » [PROBATOIRE_C_LIT_1] ; « Ce texte comporte 538 mots. Vous le résumerez en 135 mots. » [PROBATOIRE_C_LIT_1] ; « C1 : Une introduction complète (3 pts) » [PROBATOIRE_C_LIT_2]

### 3.6 Philosophie (2nde à Tle)

**Probatoire C-D-E-TI (2h, coef 1) et BAC C-D-E-TI (2h, coef 2) : même gabarit** :
- « PREMIÈRE PARTIE : L'ÉVALUATION (ou LA VÉRIFICATION) DES RESSOURCES (09pts) »
  - Texte de 8-12 lignes, auteur souvent africain (Njoh-Mouelle, Towa) ou classique (Bachelard).
  - A1 L'évaluation des savoirs : « Définis les concepts suivants : » 3 concepts (1pt x3 = 3pts).
  - A2 L'évaluation des savoir-faire : 1ère question thème et problème philosophique (2pts) ;
    2e question thèse de l'auteur (1pt) ; 3e question structure logique (postulat-arguments-conclusion) (3pts).
- « DEUXIÈME PARTIE : L'ÉVALUATION DE L'AGIR COMPÉTENT (09pts) »
  - « Essai personnel : en te fondant sur ta culture philosophique, et dans le respect des règles de
    la logique, est-il légitime de penser avec [auteur] que « … » ? »
  - « Consigne : dans le respect de la structure d'une dissertation, rédige ton texte en deux (2)
    pages au plus » ; Première tâche : la thèse (3pts) ; Deuxième : l'antithèse (3pts) ; Troisième :
    la synthèse (3pts).
- « Présentation : 2pts » = 1 pt structure de la dissertation + 1 pt allure générale de la copie.
- **BAC A4 (4h, coef 4)** : partie 1 identique (questions absentes du fichier) ; partie 2 = sujet
  « Quelles réflexions te suggère… » ; tâches : introduction avec problématique (3) / analyse
  dialectique (3) / conclusion avec « solution personnelle et contextualisée » (3) [BAC_A_PHILO_1].
- **2nde (classe)** : A1 savoirs (définitions), A2 savoir-faire (compléter un texte, relier pensées
  et auteurs) ; partie B = une seule tâche : rédiger l'introduction (9pts) [CL_2NDE_PHILO_1].
- Tle classe (3H) : copie conforme du gabarit officiel [CL_TLE_PHILO_2].

Exemples : « Deuxième partie : La vérification de l'agir compétent (09pts) » [PROBATOIRE_C_PHILO_1] ; « Troisième question : Décline la structure logique du texte (postulat-arguments-conclusion) » [BAC_C_PHILO_1] ; « 1pt pour le respect de la structure d'une dissertation » [BAC_C_PHILO_1]

### 3.7 Anglais

Gabarit unique de la 4e au Probatoire, rédigé entièrement en anglais :
- SECTION A: GRAMMAR (10 MARKS) / SECTION B: VOCABULARY (10 MARKS) / SECTION C: READING
  COMPREHENSION (10 MARKS) / SECTION D: COMPOSITION (10 MARKS). Total 40. Consigne « Answer ALL FOUR SECTIONS ».
- Variante Tle (« Harmonised test », 2H, coef 3) : « PART ONE: EVALUATION OF RESSOURCES » (grammaire +
  vocabulaire) et « PART TWO: EVALUATION OF COMPETENCES » (lecture + composition) [CL_TLE_ANG_1].
- Sous-parties en chiffres romains ou « Task 1 / Task 2 » ; barème « (1x5=5 marks) », « (0.5x10=5 marks) ».
- Exercices types : dialogue à compléter avec verbes entre parenthèses, question tags, cloze text avec
  mots en boîte (« There are more words than you will need »), forme correcte d'un mot, lecture de
  20-30 lignes + 5 questions à 2 marks.
- Composition : paragraphe guidé (4e-3e, « Use the following guiding questions ») ; lettre ou
  « essay of 200 to 250 words » au 2nd cycle, souvent au choix entre sujets.
- Prénoms locaux dans les dialogues (Temgoua, Megne, Njoya, Hassan Nji de Foumbot).
- Coef officiel Probatoire : « A=4 CD-TI=3 ». Pas de BAC anglais dans le corpus ; la section D du
  Probatoire est coupée dans le fichier.

Exemples : « SECTION A: GRAMMAR (10 MARKS) » [PROBATOIRE_A_ANG_1] ; « Read the passage below and answer the questions that follow. » [PROBATOIRE_A_ANG_1] ; « Task 1: Complete with suitable words of your own. » [CL_TLE_ANG_1]

### 3.8 Histoire, Géographie, ECM (gabarit commun)

Toujours 9 + 9 + 2 = 20.

**1er cycle (4e-3e, classe)** :
- « PARTIE A : (LA) VÉRIFICATION DES RESSOURCES (9pts) »
  - A1 La vérification des savoirs (4-5 pts) : « Définitions : (0.5x4=2pts) » + « Questions de cours ».
  - A2 La vérification des savoir-faire (4 pts) : frise chronologique, relier par des flèches, carte à
    compléter, tableau, Vrai/Faux, classer dans l'ordre.
- « PARTIE B : (LA) VÉRIFICATION DE L'AGIR COMPÉTENT (9pts) »
  - « Situation-problème : » 1-3 lignes au tutoiement (« Dans ton village… Tu es interpellé(e) à … »).
  - Documents 1 à 3 avec « Source : … » (texte, image, tableau).
  - « Consigne : effectue les tâches suivantes : » toujours 3 tâches de 3 pts : 1- Présente le problème
    posé dans la situation ; 2- À partir des documents, relève/identifie … ; 3- Propose deux solutions
    / deux arguments.
  - Parfois cases « C 1 …… C 2 …… C 3 …… » après chaque tâche (critères non nommés) [CL_3E_GEO_1].
- « Présentation : 2 pts » ou « Perfectionnement : 2pts » selon l'établissement.

**2nd cycle, Probatoire, BAC (« PREMIÈRE / DEUXIÈME PARTIE »)** :
- PREMIÈRE PARTIE : L'ÉVALUATION DES RESSOURCES (9 pts)
  - 1) « Dans une production (cohérente) de 10 à 15 lignes [Probatoire] / 15 à 20 lignes [BAC, Tle],
    présente … » (5 pts).
  - 2) Histoire : texte avec « quatre informations erronées » : a) identifie-les (2pts) ; b) Réécris le
    texte en rétablissant la vérité historique (2pts). Géographie : « Travaux pratiques (4pts) »
    (diagramme, carte). ECM : image ou slogan, « Déduis deux attitudes … et propose deux mesures » (4 pts).
- DEUXIÈME PARTIE : L'ÉVALUATION DE L'AGIR COMPÉTENT (OU DES COMPÉTENCES) (9 pts)
  - « Thème : … » (ex. « Prévention et règlement des conflits », « La recherche de la bonne information »).
  - 3-4 documents sourcés (sites, manuels, Cameroon Tribune).
  - « Consigne (de travail) : » 1-2 phrases de contexte, puis « Rédige une production cohérente dont les
    grandes lignes reposent sur les tâches ci-après : » 3 tâches de 3 pts : Présente / Analyse ou Montre /
    Propose ou Suggère (souvent « aux dirigeants africains »).
  - « Perfectionnement : 2 pts ».
- Officiel : pas de personnage nommé, pas de grille de critères. Durée 2h, coef 1 ou 2.

Exemples : « Dans une production cohérente de 10 à 15 lignes, présente deux fondements… » [PROBATOIRE_C_HIST_1] ; « a) Ce texte contient quatre informations erronées, identifie-les 2pts » [PROBATOIRE_C_HIST_1] ; « 1-Présente le problème posé dans la situation ci-dessus. (3pts) » [CL_3E_HIST_1]

### 3.9 Informatique

Pas de division ressources/compétences. L'épreuve suit les **modules du programme**, chacun noté :
- Probatoire A (« ÉPREUVE THÉORIQUE D'INFORMATIQUE », 1h30, coef 2) : Exercice 1 : ENVIRONNEMENT
  NUMÉRIQUE ET SÉCURITÉ INFORMATIQUE /07PTS ; Exercice II : ALGORITHMIQUE ET PROGRAMMATION WEB /06PTS ;
  Exercice III : INFOGRAPHIE, MULTIMÉDIA ET USAGES SOCIOCULTURELS DU NUMÉRIQUE /07PTS.
- BAC C-D-E (2h, coef 2) : PARTIE 1 : SYSTÈMES INFORMATIQUES 7PTS ; PARTIE II : SYSTÈMES D'INFORMATION
  ET BASES DE DONNÉES 7PTS ; la suite est hors du fichier lu (probablement 6 pts).
- Classe : mêmes blocs (« 1ère PARTIE : ENVIRONNEMENT NUMÉRIQUE ET SÉCURITÉ INFORMATIQUE (6pts) »),
  ou « DEVOIR SURVEILLÉ N°5 » Tle A4 avec PRODUCTION DES CONTENUS NUMÉRIQUES 04PTS [CL_TLE_INFO_1].
- Chaque exercice part d'un mini-contexte (salle informatique du lycée, club informatique, secrétaire,
  capture d'écran de tableur ou de commande ipconfig) puis questions courtes à 0,25-1 pt.
- Verbes à l'infinitif : Définir, Citer, Donner, Nommer, Écrire la formule / la requête SQL / la
  commande HTML, Reproduire et compléter le tableau, Représenter l'algorigramme.
- Barème : « 1x3=3pts », « 0,5x2=1pt », « 0,25x3=0,75pt ».

Exemples : « Exercice 1 : ENVIRONNEMENT NUMÉRIQUE ET SÉCURITÉ INFORMATIQUE /07PTS » [PROBATOIRE_A_INFO_1] ; « Compétence évaluée : Décrire l'architecture d'un microordinateur » [CL_3E_INFO_1] ; « 3.2. Écrire la formule qui permet de calculer la moyenne annuelle » [PROBATOIRE_A_INFO_1]

### 3.10 Économie, Comptabilité, Commerce, Droit (séries SES/STT, classe seulement)

Aucun vocabulaire APC (ni « ressources », ni « compétences », ni grille).
- Économie d'entreprise / Commerce / Droit : « PREMIÈRE PARTIE : CONNAISSANCES THÉORIQUES » (8-10 pts)
  puis « DEUXIÈME PARTIE : CAS PRATIQUE » (10-12 pts) avec documents et « Travail à faire ».
  Une Tle SES note 30 + 30 = 60 [CL_TLE_ECO_1]. Questions : Définir, Établir la différence entre,
  Citer, Expliquer, Dire en quoi consiste.
- Comptabilité (« Conforme au nouveau référentiel comptable OHADA ») : mise en situation (« Vous êtes
  comptable au cabinet … »), « DOSSIER 1 : Connaissance du cours (4pts) », « DOSSIER 2 … » découpé en
  « SOUS-DOSSIER », « Annexe 1 … à rendre avec la copie », « TRAVAIL À FAIRE : ». Totaux 20, 40 ou
  plus. Mention « Document et matériel autorisés : Plan comptable OHADA et calculatrice ».
- Cas pratiques : entreprise ou personne fictive (ETS ZEDYCAM, Établissements ALIMAR à Douala,
  Sieur AMOUGOU Joseph à Yaoundé), montants en FCFA.
- Droit : « I- PARTIE THÉORIQUE : /9points », « II- CAS PRATIQUE /11points », barème « /1pt » en fin de ligne.

Exemples : « PREMIÈRE PARTIE : CONNAISSANCES THÉORIQUES 8 points » [CL_1ERE_ECO_2] ; « DEUXIÈME PARTIE : CAS PRATIQUE 12 points » [CL_1ERE_ECO_2] ; « (Conforme au nouveau référentiel comptable OHADA) » [CL_TLE_COMPTA_1]

## 4. Durées et coefficients observés (officiels)

BEPC Maths 2h coef 4 · Probatoire A Maths 2h coef 2 · Probatoire SVT (C-TI) 2h coef 2 ·
Probatoire Littérature (C-D-E-TI) 3h coef 2 · Probatoire Philo (C-D-E-TI) 2h coef 1 ·
Probatoire Histoire / Géo / ECM 2h coef 1-2 · Probatoire A Informatique 1h30 coef 2 ·
Probatoire Anglais coef A=4, CD-TI=3 · BAC A Français 2h coef 2 · BAC A4 Philo 4h coef 4 ·
BAC C-D-E-TI Philo 2h coef 2 · BAC A Littérature 4h coef 3 · BAC D SVT théorique 4h coef 4 ·
BAC A Sciences 1h coef 1 · BAC A Histoire 2h coef 2 · BAC A Géo « 1 heures » (sic) coef 2 ·
BAC C-D-E Informatique 2h coef 2. Coef du Français Probatoire/BAC C illisible dans les fichiers.
Devoirs de classe : 1h à 2h au 1er cycle, 2h à 4h au 2nd cycle (4h pour les compositions de Tle C).

## 5. Ce qu'une épreuve d'entraînement doit respecter (par ordre d'importance)

1. **Deux parties nommées** « PARTIE A : ÉVALUATION DES RESSOURCES » et « PARTIE B : ÉVALUATION DES
   COMPÉTENCES » (ou « … DE L'AGIR COMPÉTENT » en philo/HG/ECM), avec leurs points dans le titre.
   Ne pas l'appliquer en français-langue, littérature, anglais, informatique, éco-compta.
2. **Le bon partage des points par matière** : maths BEPC 10/10 ; PCT 12/8 ; SVT 10 (4+6) / 10 ;
   HG-ECM-philo 9/9 + 2 ; français 4 × 5 ; anglais 4 × 10 ; Probatoire maths A 13/7.
3. **Une situation contextualisée camerounaise** en partie B : personnage nommé, lieu, données
   chiffrées (FCFA, mètres, %), un problème clair. Puis 3 tâches/consignes numérotées et notées
   (3 × 3 pts en HG/BEPC, 3 × 2,25 au Probatoire maths, 2,5-4 pts en SVT).
4. **Le barème à droite de chaque question**, avec la forme « 0,5 x 4 = 2pts » pour les items répétés.
5. **La grille Pertinence / Maîtrise des connaissances scientifiques / Cohérence** en SVT, et seulement
   là (pas en PCT ni en maths).
6. **La ligne finale** : « Présentation : 1 pt » (maths, PCT), « Présentation : 2pts » (philo, français
   1er cycle) ou « Perfectionnement : 2 pts » (HG/ECM 2nd cycle).
7. **Les titres d'exercices APC** : « Vérification des savoirs / Application des savoirs / Utilisation
   des savoirs » (PCT), « Évaluation des savoirs / savoir-faire et/ou savoir-être » (SVT),
   « A1 La vérification des savoirs / A2 … des savoir-faire » (HG, philo).
8. **Les formules figées des officiels** : « Dans une production de 10 à 15 lignes », « quatre
   informations erronées », « postulat-arguments-conclusion », « effet de sens », « Ce texte comporte
   N mots ».
9. **L'en-tête** : officiel (République / Paix – Travail – Patrie / MINESEC / OBC + Examen, Série,
   Session, Durée, Coefficient) ou classe (établissement, année scolaire, classe, « Évaluation N° » ou
   « Séquence N° », durée, coef, examinateur). Le bloc d'appréciation de compétence (NA / AE / A / E)
   est un plus, pas une règle.
10. **La personne grammaticale** (voir § 2).
