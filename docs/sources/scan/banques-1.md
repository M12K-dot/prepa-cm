# Scan des sources — groupe « banques-1 »

- Sources : Orniformation, Épreuves et Corrigés (epreuvesetcorriges.com), CollectionBrain, Concours Cameroon (concourscameroon.com).
- Date : 2026-12-06.
- Pages visitées : environ 520 (171 pages de liste sur epreuvesetcorriges, 14 sur CollectionBrain, 274 fiches + 25 pages carrefour + 12 pages GCE sur concourscameroon, pages d'accueil).
- PDF lus : **110** (61 epreuvesetcorriges + 49 concourscameroon). 52 lus par `pdftotext`, 58 scans lus par OCR Tesseract (langue `eng` seule installée, d'où des accents perdus ; le sens reste lisible).
- Règle respectée : aucun énoncé recopié. Structures et notions décrites avec nos mots.

## 1. Accès par source

| Source | Accès | Ce qui est disponible |
|---|---|---|
| Orniformation (orniformation.com) | **Bloqué** : le certificat HTTPS a expiré. Le http redirige vers le https. WebFetch échoue aussi. Contournement TLS (`-k`) refusé par la politique de sécurité. | Rien de lu. Le site est cité comme ressource ENSP par concourscameroon. À retenter quand le certificat sera renouvelé. |
| Épreuves et Corrigés | **Libre**, sans compte. Fiche → lien `/download` → PDF direct. | Rubrique Cameroun : **1 680 épreuves d'examen** listées (BAC 596, Probatoire 694, BEPC 321, CAP 69, BTS 0). Années 2008-2026, surtout 2018-2026. Épreuves officielles (sujets nationaux 2014-2026, corrigés harmonisés nationaux 2021-2026), bacs blancs et épreuves zéro régionaux, devoirs séquentiels de la 6e à la Tle (environ 2 000 de plus). Rubrique concours générale (`348-concours-cameroun…`) non dépouillée. Autres pays présents (Bénin, Burkina, CI, Gabon…) : hors périmètre. |
| CollectionBrain | Pages libres, **PDF bloqués**. Les liens pointent vers `touslesconcours.info/repository/...`, dont le certificat HTTPS a aussi expiré. | Une page « derniers sujets du probatoire » liste **217 PDF du Probatoire, 1999-2016** : Maths A/C/D/E (50), Physique (38), SVT A/C/D (34), Histoire-Géo (27), Anglais ABCDE et E (23), ECM (19), Chimie C-D (14), Littérature/Français (12). Le reste du site : cours vidéo (maths 4e→Tle, physique, histoire), métiers, orientation, cours particuliers payants. Aucun PDF lu. |
| Concours Cameroon | **Libre**. Fiches WordPress dont les fichiers sont sur Google Drive (`uc?export=download`). Publicité intrusive (lien `nossairt.net` à ignorer). | **1 461 fichiers Drive** sur 208 fiches. Examens : BEPC (15 matières), Probatoire général (20 rubriques) et technique (23), BAC général (26) et technique, CAP (20), BTS (20), GCE O et A Level (34 matières, 2007-2023, une fiche par paper). Concours : ENSP (maths, physique, info, entrée 3e année, 2000-2006), FMSB (bio, chimie, physique, QCM), ENS Yaoundé (14 matières), ENSET (16), ENAM (8), IRIC (5), IFORD, ESSEC (5), ESSTIC (3), FASA (4), IUT (23 spécialités), EGEM, ENSPT, EAMAU, EAMAC, ENIEG/ENIET, IDE, INJS, UCAC. |

Pages données par l'utilisateur :
- `category/anciennes-epreuves/page/92/` : page de liste (EAMAU français 2016, ENS bio, ENAM langue, ENIET étude de cas, GCE…). Les fiches FMSB sont sur `faculte-de-medecine-et-des-sciences`.
- `anciennes-epreuves-francais-du-concours_5.html` (ENSAI français) : 3 PDF Drive. Le premier est un QCM bilingue de 100 questions, scan très dégradé.
- `concours-enspy-yaounde.html` : 10 liens Drive. Le premier est un communiqué MINESUP 2024/2025 (places, filières dont arts et humanités numériques), pas une épreuve.
- `category/tous-les-categories/page/12/` : liste avec le concours INJS (synthèse de texte, maths), ENSET, IUT.

## 2. Structures récurrentes observées (APC, depuis 2022 environ)

- **Sciences (maths, PCT, physique, chimie, SVTEEHB)** : Partie A « évaluation des ressources », Partie B « évaluation des compétences ».
  - Maths : A sur 15 et B sur 5 (situation de vie avec 2-3 tâches).
  - Physique et chimie au Probatoire/BAC : A sur 24 (3 exercices de 8 : vérification, application, utilisation des savoirs) et B sur 16 (situations-problèmes). Total ramené sur 20.
  - SVTEEHB : A = savoirs (QCM, QRO, exploitation de documents) + savoir-faire. B = situation-problème avec consignes notées selon une grille (pertinence de la production, maîtrise des concepts, cohérence).
- **Histoire, géographie, ECM, philosophie** : Partie 1 « vérification des ressources » sur 9 (définitions, questions de cours, texte à corriger, croquis), Partie 2 « agir compétent » sur 9 (dossier de documents + 3 tâches à 3 points), présentation sur 2.
- **Philosophie** : P1 = définitions + étude de texte (thème, problème, structure logique). P2 = dissertation en trois tâches (thèse, antithèse, synthèse), ou introduction + analyse dialectique + conclusion.
- **Langue française (Probatoire/BAC)** : texte support et 4 blocs de 5 points (communication, morphosyntaxe, sémantique/lexicologie, stylistique/rhétorique).
- **Littérature / culture générale** : un sujet au choix parmi contraction de texte + discussion, commentaire composé (série A) et dissertation littéraire.
- **Anglais (BEPC/Probatoire/BAC)** : Section A Grammar 10, B Vocabulary 10, C Reading comprehension 10, D Composition (essai argumentatif ou lettre).
- **Informatique** : 3 parties thématiques notées sur 20.
- **Technique (CAP, Probatoire F, BAC STT/F, BTS)** : dossiers indépendants sur cas d'entreprise ou d'installation, annexes à rendre avec la copie, durées longues (jusqu'à 4 h).
- **Avant l'APC** (sujets 1999-2017) : exercices + problème, QCM avec pénalité (−0,25) en SVT, restitution organisée des connaissances.
- **GCE** : Paper 1 = QCM (1 h 30). Paper 2/3 = questions structurées à 20 marks chacune, souvent avec un choix (« any five », sections A/B/C).
- **Concours** : QCM massifs (FMSB : questions numérotées à 5 choix dont « aucune réponse exacte » ; ENSAI : 100 QCM ; UCAC : suffisance des données), ou épreuves rédigées (culture générale = dissertation sur une citation, résumé-discussion, synthèse de texte).

## 3. Tableau de couverture

| code examen | matière | années | nb PDF lus | source(s) | structure | notions évaluées |
|---|---|---|---|---|---|---|
| BEPC | Mathématiques | 2026 | 1 | EC | 2 h, coef 4. A/15 (activités numériques 7,5 et géométriques 7,5, 5 exercices), B/5 (situation + tâches). | Fractions, radicaux (forme a√2), moyenne d'une série, développement et factorisation, équation produit, condition d'existence d'une fraction rationnelle, trigonométrie dans le triangle rectangle, Thalès, repère (distances, perpendicularité), translation. |
| BEPC | PCT (physique-chimie-technologie) | 2026 | 1 | EC | 2 h, coef 3. A/12 (savoirs 4 + application 8), B/8 compétences. | Coupe en dessin technique, dangers des produits pétroliers, poulies-courroie, tournevis testeur, production d'électricité au Cameroun, masse molaire et concentration massique, électrolyse de l'eau, engrenages (rapport de transmission), moteur 4 temps (cylindrée). |
| BEPC | SVTEEHB | 2026 | 1 | EC | Coef 2. A/20 (QCM, mécanismes, savoir-faire), B/20 (situation-problème, consignes et grille). | Biodiversité et gestion écoresponsable, circulation sanguine, VIH (lymphocytes T4, charge virale), anomalies chromosomiques (caryotype), hygiène et lutte contre les infections microbiennes. |
| BEPC | Étude de texte | 2026 | 1 | EC | 1 h, coef 1. Compréhension/10, langue/10. | Texte culturel (festival, peuple baka). Repérage, opinion argumentée, sens des mots en contexte, formation des mots (dérivation), champ lexical. |
| BEPC | Expression écrite | 2026 | 1 | EC | Coef 2. Un sujet sur deux au choix. Texte à dominante argumentative, paragraphes imposés (récit, exposé, interpellation). | Argumentation, plan par paragraphes, santé publique (gestes barrières, confiance dans le système de santé). |
| BEPC | ECM | 2026 | 1 | EC | 2 h, coef 2. A/9 (savoirs 5, savoir-faire 4), B/9 (situation-problème, 3 tâches à 3 points), perfectionnement 2. | Vocabulaire électoral (dépouillement, campagne, multipartisme), phases électorales, principes démocratiques, secteurs d'activité, tontine, gestion d'entreprise et fautes de gestion. |
| BEPC | Géographie | 2026 | 1 | EC | Coef 2. A/9 (définitions, questions de cours, carte), B/9 (situation, 3 tâches), présentation 2. | Tourisme, migration, mondialisation, pisciculture, localisation des cours d'eau du Cameroun (Wouri, Ntem), rôle des cours d'eau. |
| BEPC | Histoire | 2013 (env.) | 1 | CC | Ancien format : partie obligatoire /12 (définitions, questions courtes), dossier sur document. | AEF, brain-trust, tactique de la terre brûlée, peuples d'Afrique australe au XIXe siècle, résistances à la pénétration allemande, gouverneurs allemands, décolonisation, conférence de Berlin. |
| BEPC | Informatique | 2026 | 1 | EC | 1 h 30, coef 2. P1/8 (architecture + représentation de l'information), P2/5 citoyenneté numérique (texte), P3/7 algorithmique et développement logiciel. | Architecture de Von Neumann, maintenance, RISC/CISC, donnée, code ASCII 7 bits, hexadécimal, fake news et sanctions, lecture d'algorithme, cycle du logiciel. |
| BEPC | Anglais | 2026 (corrigé) | 1 | EC | 2 h, coef 3. Grammar 10, Vocabulary, Reading 5+, Composition (essai argumentatif, grille pertinence, cohérence, correction, originalité). | Temps et formes verbales, vocabulaire thématique, compréhension de texte, essai argumentatif. |
| PROBATOIRE_C (et E) | Mathématiques | 2024 | 1 | EC | 3 h, coef 6 (C) / 5 (E). A/15, B/5. | Géométrie dans l'espace (orthogonalité droite-plan et plan-plan), barycentre, lieux de points, inéquations, asymptote oblique et centre de symétrie, équations trigonométriques, suites géométriques (situation de machine/réservoir). |
| PROBATOIRE_D (et TI) | Mathématiques | 2024 | 1 | EC | 2 parties sur 2 pages. A/15, B/5. | Barycentre et lieu (cercle), polynômes du 3e degré (identification, variations, courbe), factorisation trigonométrique, équation et inéquation sur [0;2π[, statistiques (temps devant la TV), clôture d'un terrain en B. |
| PROBATOIRE_A | Mathématiques | 2024 | 1 | EC | A/13, B/7. | Dénombrement (tirages de questions), limites et dérivée d'une fonction rationnelle, problème de périmètre et clôture, pourcentages et hausses successives. |
| PROBATOIRE_C / PROBATOIRE_E | Physique | 2024 | 1 | EC | 3 h, coef C4/E3. A/24 (3 exercices de 8), B/16. | Énergie mécanique (avion, frottements), instruments optiques (puissance intrinsèque d'un microscope), lentilles minces, conservation de l'énergie. |
| PROBATOIRE_D / PROBATOIRE_TI | Physique | 2024 | 1 | EC | 2 h, coef 2. A/24, B/16. | Mesures et incertitudes, induction électromagnétique (solénoïde, flux), caractéristique d'un générateur, circuits électriques. |
| PROBATOIRE_C / D / E | Chimie | 2024 | 1 | EC | A/24 (savoirs, application, utilisation), B/16 (situation : lampe à carbure dans une grotte). | Oxydoréduction (équilibrage, piles, fém), dosage redox (ions cérium IV), stœchiométrie (carbure de calcium + eau → acétylène). |
| PROBATOIRE_D | SVTEEHB | 2024 | 1 | EC | A/20 (QCM 4, mécanismes 4, interprétation de courbes et d'expériences 12), B/20 (consignes en 12 lignes). Note ramenée sur 20. | Catabolisme (respiration, fermentation), cinétique enzymatique (pH, température, substrat), phase lumineuse de la photosynthèse (expériences de Ruben et Kamen), pollution industrielle. |
| PROBATOIRE_C / PROBATOIRE_TI | SVTEEHB | 2024 | 1 | EC | A/20 (QCM, exploitation de documents), B/20 situation-problème. | Métabolisme et activité physique, ondes sismiques et structure du globe, maladies nutritionnelles et activité physique adaptée. |
| PROBATOIRE_A | Sciences (SVT) | 2023 | 1 | EC | A/10 (QRO, documents, savoir-faire 6), B/10. | Fermentations (vin, vinaigre, protocole), génétique humaine (génotype, phénotype, conseil génétique au couple). |
| PROBATOIRE_A | SVT (ancien) | 1999 | 1 | CC | Restitution organisée des connaissances (QCM avec −0,25 par erreur) puis exercices. | Nucléotides et acides nucléiques, autotrophie, membranes et osmose, digestion et respiration. |
| PROBATOIRE_C / D / E | Informatique théorique | 2024 | 1 | EC | 2 h. 3 exercices : environnement numérique et sécurité /6, systèmes d'information /6, algorithmique /8 (C 4 + HTML/JS 4). | Point de restauration, taille d'une image (définition × profondeur), MCD et SI, algorithme et programme en C, page HTML + JavaScript. |
| PROBATOIRE_A (ABI, SH, AC) | Informatique théorique | 2024 | 1 | EC | 1 h 30, coef 2. Ex 1 /7 (environnement numérique, tableur), Ex 2 /6 (algorithmique et web), Ex 3 infographie et multimédia. | Formules de tableur (moyenne), impression, numérisation, cloud, formats de fichiers, algorithme simple, HTML. |
| PROBATOIRE_C / D / E / TI | Langue française | 2024 | 1 | EC | Texte théâtral support. Questions de communication, langue, lexique et stylistique (1 à 2 points chacune). | Situation d'énonciation, fonctions du langage, intention de communication, dénotation/connotation, champs lexicaux, figures de style, tonalité. |
| PROBATOIRE_C / D / E / TI | Littérature | 2024 | 1 | EC | Un sujet au choix : contraction de texte + discussion, ou dissertation littéraire. | Contraction (texte sur les médicaments de la rue), discussion argumentée, dissertation. |
| PROBATOIRE_C / D / E / TI | Philosophie | 2024 | 1 | EC | P1/9 (définitions 3, étude de texte 6 : thème/problème, structure logique), P2/9 dissertation (thèse, antithèse, synthèse). | Philosophie et tradition, contenu idéologique, philosophie et civilisation. |
| PROBATOIRE_C / D / E / TI | Histoire | 2024 | 1 | EC | Ressources/9 (texte à 4 erreurs à corriger), agir compétent/9 (dossier, 3 tâches). | Renaissance européenne (facteurs, sciences, inventions), émergence de l'Afrique. |
| PROBATOIRE_A | Géographie | 2024 | 1 | EC | Ressources/9 (questions 5 + travaux pratiques 4 : carte des foyers industriels), agir compétent/9. | Grands foyers industriels mondiaux, croissance démographique (causes, effets, levier de développement pour le Tiers-Monde). |
| PROBATOIRE_A / C / D / E / TI | ECM | 2024 | 1 | EC | Ressources/9, agir compétent/9 (3 tâches). | Droits de l'homme et libertés, médias au Cameroun (types, rôle, responsabilité des journalistes). |
| PROBATOIRE_A / C / D / TI | Anglais | 2023 | 1 | EC | Coef A=4, C/D/TI=3. Grammar 10 (dialogue), Vocabulary 10, Reading 10, composition. | Question tags, formes des mots, collocations civiques (élections), volontariat, addiction aux écrans. |
| PROBATOIRE_TECH (F2-F5, AMEB, TGF, MAGE) | Mathématiques | 2023 | 1 | EC | Coef 3. 2 exercices (4,75 + 4,25) + problème. | Statistiques (diamètre moyen de vis), formules trigonométriques et équations, lignes de niveau (MA² + MB²), étude de fonction. |
| PROBATOIRE_TECH (IH) | Mathématiques | 2023 | 1 | EC | 2 exercices + problème. | Système 3×3 appliqué (coûts), fonction polynôme (détermination par des points, dérivée, variations, tangente, antécédents). |
| PROBATOIRE_TECH | Mathématiques | env. 2008 | 1 | CC | Exercices courts + problème. | Transformation a·cos x + b·sin x, équation trigonométrique, longueur de courroie sur deux poulies, étude de fonction. |
| PROBATOIRE_TECH (F3) | Machines électriques | 2024 (blanc) | 1 | EC | 2 parties. Électrotechnique /14 en 3 exercices (génératrice série, transformateur, machine asynchrone). | Fém, rendement, essais à vide et en court-circuit, facteur de puissance, courants nominaux, glissement et vitesse. |
| PROBATOIRE_TECH | Mécanique appliquée | env. 2007 | 1 | CC | 2 h 15, coef 2. Dossier de 7 documents (DS, DT, DR), réponses sur documents réponses. | Étude statique et cinématique d'un mécanisme à partir d'un dessin d'ensemble. |
| PROBATOIRE_TECH (STT) | Comptabilité | 2003/2007 | 1 | CC | 4 dossiers indépendants (cabinet comptable). | Opérations courantes en inventaire intermittent, rapprochement bancaire, compte de résultat (système allégé), déclaration de TVA. |
| BAC_C (et E) | Mathématiques | 2024 | 1 | EC | A/15, B/5 (situation de pisciculture, 2 étangs). | Probabilités, équations différentielles (équation caractéristique), applications linéaires (image, plan vectoriel), intégration par parties, suites et encadrement intégral, coniques (hyperbole), similitudes et nombres complexes. |
| BAC_D (et TI) | Mathématiques | 2024 | 1 | EC | A/15, B/5 (terrain, arbres en bordure). | Nombres complexes et points, équation différentielle (solution particulière), limites et asymptotes, intégration par parties (exponentielle), statistique à deux variables (corrélation, ajustement). |
| BAC_D | Mathématiques (ancien) | 2000 | 1 | CC | Exercices + problème. | Complexes et barycentre, lignes de niveau, similitude, suites et sommes, problème financier. |
| BAC_A | Mathématiques | 2024 | 1 | EC | 2 h, coef 2. A/15, B/5. | Étude de fonction (limites, dérivée, interprétation graphique), statistique double (nuage, point moyen, droite de Mayer). |
| BAC_TECH (F, toutes spécialités) | Mathématiques | 2022 | 1 | EC | 3 h, coef 3. Exercices + problème. | Coniques (excentricité, foyers), lieux de points, suites géométriques et sommes, polynôme complexe, étude de fonction et courbes. |
| BAC_TECH (STT CG/ACC/FIG) | Mathématiques appliquées | 2021 | 1 | EC | Statistiques /8, mathématiques financières /12. | Ajustement par moindres carrés, corrélation, emprunt obligataire (tirages, amortissement), annuités constantes, durée d'un emprunt. |
| BAC_C | Physique théorique | 2024 | 1 | EC | 4 h, coef 3. A/24 (3 exercices de 8), B/16 (2 situations-problèmes de 8). | Effet photoélectrique, condensateur, mouvement rectiligne sinusoïdal, réactions nucléaires (énergie libérée), déflexion d'un électron dans un champ électrique. |
| BAC_D (et TI) | Physique théorique | 2024 | 1 | EC | 3 h, coef 2. A/24, B/16. | Phénomènes ondulatoires, tension sinusoïdale (fréquence, valeur efficace), radioactivité (activité, nombre de noyaux), interférences mécaniques. |
| BAC_C / D / E | Chimie théorique | 2024 | 1 | EC | A/24 (3 exercices de 8), B/16. | Cinétique (eau oxygénée, dosage), chimie organique (amines, esters, saponification), acides et bases. |
| BAC_C / D | Chimie pratique | 2024 | 1 | EC | 1 h, coef 0,5. Manipulation guidée (scan peu lisible). | Dosage et protocole expérimental. |
| BAC_D | SVTEEHB théorique | 2023 | 1 | EC | A/20 (savoirs 8 dont QCM 4 ; savoir-faire 12), B/20 situation-problème. | Pression osmotique, spermogramme et fécondité, FIVETE et PMA, pedigrees et risque génétique, immunologie. |
| BAC_C / BAC_TI | SVTEEHB | 2023 | 1 | EC | 2 h. A/20 (QRO, documents, savoir-faire), B/20 (consignes avec grille). | Hérédité autosomique et groupes sanguins, expériences sur l'immunité, risques environnementaux (inondations, écogestes). |
| BAC_A | Sciences | 2024 | 1 | EC | A/10 (QCM, documents, savoir-faire 6), B/10. | Santé (vitiligo, VIH/sida, prise en charge), usages et dangers d'une substance, biotechnologies. |
| BAC_A (ABI, SH, AC) | Informatique théorique | 2024 | 1 | EC | 1 h 30. P1 contenus numériques /4, P2 systèmes informatiques et humanités numériques /8, P3 SI et bases de données /8. | Tableur, traitement de texte (insérer un tableau), composants matériels, humanités numériques, entités et relations, requêtes simples. |
| BAC_C / D / E | Informatique théorique | 2023 | 1 | EC | 2 h. P1 systèmes informatiques /7, P2 SI et bases de données /7, P3 algorithmique et programmation /6. | Formules de tableur (NB.SI, SOMME), MCD (entités, identifiants, cardinalités), MLD et SQL, algorithme et programme. |
| BAC_A | Philosophie | 2024 | 1 | EC | P1/9 ressources, P2/9 dissertation en tâches (introduction et problématique, analyse dialectique, conclusion), présentation 2. | Méthode de la dissertation. Notions du programme de Tle A. |
| BAC_C / D / E / TI | Philosophie | 2023 | 1 | EC | P1/9 (définitions + texte), P2/9 (thèse, antithèse, synthèse). | Épistémologie : observation, expérimentation, science. |
| BAC_A | Langue française | 2024 | 1 | EC | Texte théâtral. Communication, morphosyntaxe, sémantique/lexicologie, stylistique (5 points chacun). | Dialogue théâtral (dot, mariage), valeurs d'emploi, figures de style, registres. |
| BAC_C / D / E / TI | Langue française | 2023 | 1 | EC | Même grille 4 × 5 points. | Énonciation, morphosyntaxe (valeur d'emploi, effet de sens), lexique, stylistique. |
| BAC_A | Littérature / culture générale | 2024 | 1 | EC | 3 sujets au choix : contraction + discussion, commentaire composé, dissertation littéraire. | Condition de la femme africaine et modernité, poésie du XXe siècle (fonction du poète). |
| BAC_A | Histoire | 2023 | 1 | EC | Coef 2. Ressources/9 (production de 15-20 lignes /5, texte à 4 erreurs /4), agir compétent/9 (dossier, 3 tâches). | Progrès scientifiques et médicaux, conflits du Proche et Moyen-Orient (question israélo-palestinienne), relations internationales. |
| BAC_A | Géographie | 2024 | 1 | EC | Ressources/9 (Cameroun touristique /5, densités /4), agir compétent/9 (3 tâches), présentation 2. | Tourisme au Cameroun, densités de population, commerce équitable (objectifs, limites, solutions). |
| BAC_A / C / D / E / TI | ECM | 2024 | 1 | EC | Ressources/9, agir compétent/9 (3 tâches). | Organisations internationales et contribution du Cameroun, coopération internationale, conflits entre États. |
| BAC_A | Anglais | 2024 | 1 | EC | 3 h, coef 4. Grammar 10, Vocabulary 10, Reading 10, composition. | Transformation de phrases, vocabulaire en contexte, compréhension (système éducatif). |
| BAC_TECH (F2 électronique) | Électronique | 2021 | 1 | EC | 5 exercices (8 + 2 + 2 + 4 + 4). | AOP réel (amplification et bande passante), électroacoustique, optoélectronique, modulation (indice), électronique de puissance (valeurs moyenne et efficace). |
| BAC_TECH (STT ACC) | Comptabilité | 2021 | 1 | EC | 3 dossiers indépendants : états financiers /16, analyse des charges /12, gestion budgétaire /12. | Compte de résultat, tableau d'exploitation différentiel, seuil de rentabilité, point mort, budgets prévisionnels. |
| BAC_TECH | Français | env. 2010 | 1 | CC | Un sujet sur trois au choix (exploitation de texte, etc.). | Texte d'essai philosophique sur la révolte. Compréhension, argumentation. |
| CAP (industriel) | Mathématiques | 2021 | 1 | EC | Exercices courts. | Calcul numérique (écriture scientifique), trigonométrie (sin, cos, tan), repère, vecteurs, orthogonalité. |
| CAP (STT) | Mathématiques | 2021 | 1 | EC | 1 h 30, coef 1. Items à 2 points. | Fractions, entiers naturels, équation produit, fonctions affines (comparaison de tarifs), volume d'un cône (verre), droite perpendiculaire. |
| CAP | Mathématiques | env. 2010 | 1 | CC | 1 h 30, coef 1. | Développement et factorisation, équation produit, radicaux, droites perpendiculaires, repère. |
| CAP (industriel) | Sciences physiques | 2020 | 1 | EC | 1 h, coef 1. A/10 (restitution 5, application 5), B/10 (situation : facture d'électricité d'une famille). | Énergie électrique et puissance, coût de la consommation annuelle, économies d'énergie. |
| CAP (électricité) | Technologie | 2020 | 1 | EC | 4 h, coef 4. 3 parties obligatoires. | Production, transport et distribution d'énergie, installations résidentielles et industrielles, machines électriques, choix du sectionneur, des fusibles, du contacteur et du relais thermique. |
| CAP (électricité) | Schéma électrique | env. 1999 | 1 | CC | Cahier des charges d'un pont roulant. | Contacteurs, capteurs de fin de course, schémas de commande et de puissance, cycle automatique. |
| CAP (industriel) | Étude de texte | 2021 | 1 | EC | 2 h, coef 2. Compréhension/4, langue/4, expression écrite/10 (grille), présentation/2. | Compréhension, grammaire (fonctions), récit structuré (situation initiale, élément perturbateur, péripéties). |
| CAP (STT ESCOM) | Pratique comptable quotidienne | 2021 | 1 | EC | Dossiers : opérations courantes /24 (facture, avoir, lettre de change, journaux), comptabilité analytique /24. | Facturation, avoir, effets de commerce, centralisation des journaux, coûts d'achat et de production, tableau de répartition. |
| BTS (CGE) | Techniques quantitatives de gestion | 2011 | 1 | CC | Durée de plusieurs heures. 5 parties indépendantes, table financière autorisée. | Emprunts indivis (taux, dette restante), mathématiques financières, statistiques et gestion. |
| BTS | Économie générale | 2005 | 1 | CC | 2 h. Texte + questions. | Concentration des entreprises, internationalisation de la production, PME. |
| BTS (Information et communication) | Expression française | 2004 | 1 | CC | 3 h. Texte support (résumé, discussion). | TIC et développement, fracture numérique. |
| GCE_O | Mathematics (paper 2) | 2023 | 1 | CC | Section A (questions courtes notées), section B (questions à points égaux). | Systèmes d'équations, logique propositionnelle, géométrie, statistiques. |
| GCE_O | Physics (paper 2) | 2023 | 1 | CC | Section 1 (1 h) + section 2 (1 h 30, choix a-b-c ou d-e-f). | Semi-conducteurs (types n et p), ondes (interférences, cuve à ondes), transformateurs. |
| GCE_O | Chemistry (paper 2) | 2023 | 1 | CC | Sections A (5 questions, 4 meilleures comptées), B (2), C (2 sur 3). | Configuration électronique, liaisons (diagrammes points-croix), séries homologues, alcools. |
| GCE_O | Biology (paper 2) | 2019 | 1 | CC | 5 questions à 20 marks, toutes obligatoires. | Composition chimique des aliments et tests (sucres réducteurs), fleur et pollinisation/fécondation, fruits, squelette et articulations. |
| GCE_O | English Language (paper 2) | 2023 | 1 | CC | Section A directed writing + section B, même livret. | Écriture guidée, composition. |
| GCE_O | Computer Science (paper 2) | 2022 | 1 | CC | 5 questions au choix, 20 marks chacune. | Codes de caractères (ASCII, Unicode…), cycle de vie et mise en place d'un SI, CPU, algèbre de Boole et circuits logiques, organigramme, logiciels d'application. |
| GCE_O | History (paper 1) | 2020 | 1 | CC | QCM, 1 h 30. | Histoire du Cameroun et de l'Afrique (QCM). |
| GCE_A | Pure Maths with Mechanics (paper 3) | 2021 | 1 | CC | Questions à points égaux, livret de formules autorisé. | Cinématique vectorielle, énergie cinétique, vitesse relative, centre de masse par intégration, équilibre d'une tige articulée. |
| GCE_A | Physics (paper 2) | 2023 | 1 | CC | 3 sections (1 h, 30 min, 1 h). | Analyse dimensionnelle, thermocouple, travail d'un gaz (thermodynamique), lasers (pompage optique, inversion de population). |
| GCE_A | Chemistry (paper 2) | 2023 | 1 | CC | 6 questions à 20 marks, à traiter dans le livret. | Liaison chimique, radioactivité (désintégration β, demi-vie), chimie physique et organique. |
| GCE_A | Biology (paper 2) | 2019 | 1 | CC | 5 questions sur 8 au choix, à points égaux. | Nutrition (chimioautotrophie), feuille de dicotylédone, pigments photosynthétiques. |
| GCE_A | Computer Science (paper 1) | 2018 | 1 | CC | QCM (code 0795). | Programme d'informatique de niveau A. |
| GCE_A | English Language (paper 1) | 2022 | 1 | CC | QCM (code 0730). | Grammaire, vocabulaire, compréhension. |
| GCE_A | French (paper 2, literature) | 2022 | 1 | CC | 3 h. 3 questions (une par section A, B, C). Barème : compréhension 8, organisation 5, langue 5, présentation 2. | Analyse d'œuvres littéraires francophones. |
| GCE_A | History (paper 3) | 2023 | 1 | CC | 4 questions (une par section). | Afrique 1800-1945 (abolition de la traite, missions chrétiennes), histoire mondiale. |
| ENSP | Mathématiques (entrée 3e année) | 2000 | 1 | CC | Problèmes longs, niveau supérieur. | Isométries du plan, fonctions de deux variables (domaines, limites), équations fonctionnelles. |
| ENSP | Physique (entrée 3e année) | 2000-2001 | 1 | CC | 3 h, sans document. | Électrostatique (disque, plan infini, théorème de Gauss, distributions volumiques), magnétostatique (spire). |
| ENSP | Informatique (entrée 3e année) | 2006 | 1 | CC | Problème de programmation en C. | Structures, pointeurs, listes chaînées (polynômes creux). |
| FMSB | Biologie | non datée | 1 | CC | QCM numérotés, 4-5 choix. | Organites (mitochondrie, ribosomes), transport membranaire, tissu osseux, muscles, squelette. |
| FMSB | Chimie | non datée | 1 | CC | QCM (questions 51 et suivantes). | Structure de l'atome, potentiel d'ionisation, nombres d'oxydation, forces intermoléculaires, équilibres gazeux (pressions partielles). |
| FMSB | Physique | non datée | 1 | CC | QCM (questions 76 et suivantes), calcul numérique. | Dynamique (traction, rampe), lentilles divergentes, équations horaires. |
| ENSAI | Français | non datée | 1 | CC | 100 QCM bilingues sur feuille optique (scan très dégradé). | Langue française (QCM). |
| ENSET | Mathématiques | non datée | 1 | CC | Exercices notés (0,75 à 1,5 points). | Probabilités (tirages simultanés, loi et espérance), suites. |
| ENS_LETTRES | Anglais (English Language) | non datée | 1 | CC | QCM type TOEFL (phrases incomplètes, A-D). | Grammaire anglaise, structure de phrase. |
| ENAM | Langue (cycle B, greffe) | 2011 | 1 | CC | Rédaction (anglais pour les anglophones). | Expression écrite argumentative (crise du football). |
| IRIC | Anglais (francophones) | env. 2005 | 1 | CC | Section A compréhension /10, puis langue. | Compréhension d'un texte géopolitique (sécurité européenne), reformulation. |
| ESSEC | Mathématiques | non datée | 1 | CC | Exercices variés. | Partie entière et continuité, équations différentielles, dérivées, images directes et réciproques, nombres complexes. |
| ESSEC | Culture générale | non datée | 1 | CC | Dissertation sur une citation (avec corrigé). | Culture africaine et gestion d'entreprise (esprit communautaire contre individualisme). |
| ESSTIC | Culture générale | non datée | 1 | CC | 3 h. Sujets au choix (développement d'une citation). | Immigration choisie ou subie, pauvreté et dignité. |
| FASA | Mathématiques | 2004-2005 | 1 | CC | Bilingue (section A en français, section B en anglais). | Probabilités (deux urnes), analyse. |
| IUT | Mathématiques (DUT) | 2006 | 1 | CC | 3 h. Exercices de 5 points, dont un QCM. | Systèmes linéaires, exponentielle et logarithme, dénombrement (arrangements, combinaisons, jury), QCM. |
| IUT | Culture générale | 2007 | 1 | CC | Texte + questions et rédaction. | Sida chez les jeunes, prévention, campagnes de l'ONU. |
| EAMAU | Français | 2016 | 1 | CC | Texte argumentatif + questions. | Peine de mort (argumentation, compréhension). |
| EAMAC | Français | non datée | 1 | CC | Résumé-discussion (plusieurs sujets). | Mondialisation (histoire du mot, enjeux). |
| UCAC_ICAM | Logique et mathématiques | 1999 | 1 | CC | 20 QCM de suffisance des données (5 choix). | Raisonnement logique, problèmes quantitatifs. |
| INJS | Synthèse de texte (STA, entrée directe) | 1997 | 1 | CC | Texte + synthèse. | Normes sociales et socialisation de l'enfant. |
| Hors catalogue | ENSPY communiqué (pas une épreuve) | 2024 | 1 | CC | Arrêté MINESUP. | Filières et places 2024/2025 (arts numériques, humanités numériques). |

Couples vus dans les catalogues mais **non lus** (disponibles) :
- BEPC : allemand, espagnol, orthographe, composition française, dessin.
- Probatoire : allemand, espagnol, langues et cultures nationales, EPS, dessin, travail manuel, séries F (F1-F8 : circuits, dessin technique), ESF.
- BAC : arabe, chinois, italien, allemand, espagnol, musique, EPS, ESF, travail manuel, physique pratique C, SVT pratique D, informatique pratique, STT (finance d'entreprise, pratique professionnelle), F2 étude de projet.
- CAP : commerce, documents commerciaux, travaux de fin d'exercice, organisation du travail administratif, dessin, entrepreneuriat, ECM, hygiène, puériculture (ESF).
- BTS : 20 matières sur concourscameroon.
- GCE : environ 30 matières, 2007-2023.
- Concours : ENS (14 matières), ENSET (16), IUT (23 spécialités), ENAM (8), IRIC (5), IFORD, EGEM, ENSPT, IDE, ENIEG/ENIET.
- Classes : devoirs séquentiels de la 4e à la Tle et Form 1-5 (EC, environ 2 000 fiches, établissements privés et publics, 2025-2026).

Aucun sujet trouvé pour : ENS_SCIENCES séparé de « ENS Yaoundé », COLTECH, IIA, EMIA, POLICE, ENSTP, ISSEA, IFORD (seulement l'arrêté 2027), HND, GCE_TVEE.

## 4. Enseignements pour l'écriture d'exercices originaux

1. Depuis 2022, tous les sujets suivent le **format APC** : ressources puis compétences (situation de vie camerounaise : terrain, étang, facture, village). L'appli doit produire les deux blocs avec ces barèmes (15/5 en maths, 24/16 en physique-chimie, 9/9/2 en sciences humaines, 20/20 en SVT).
2. Les **épreuves BTS** existent sur concourscameroon. La rubrique BTS d'epreuvesetcorriges est vide.
3. Les **GCE** suivent un format anglo-saxon distinct (paper 1 QCM, paper 2/3 structuré à 20 marks avec choix). Il faut les traiter séparément.
4. Les **concours santé et ingénieur** (FMSB, ENSAI, UCAC) sont des QCM massifs. Les écoles de gestion et de communication (ESSEC, ESSTIC, IUT, EAMAC) demandent de la culture générale rédigée.

## 5. Liens PDF lus

Les fichiers sont dans le dossier de travail `scan-banques-1` (scratchpad).

### epreuvesetcorriges.com (61 PDF, lien de téléchargement direct)
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42983-mathematiques-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42984-pct-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42985-svteehb-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42979-etude-de-texte-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42980-expression-ecrite-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42976-ecm-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42981-geographie-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42982-informatique-bepc-2026-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bepc/42878-corrige-harmonise-national-bepc-2026-anglais-cameroun-pdf/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35800-eprreuve-probatoire-2024-mathematiques-serie-c-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35798-epreuve-probatoire-2024-mathematiques-d-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35813-sujet-probatoire-2024-mathematiques-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35809-sujet-probatoire-2024-physique-serie-c-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35810-sujet-probatoire-2024-physique-serie-d-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35807-sujet-probatoire-2024-chimie-serie-c-d-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35815-sujet-probatoire-2024-svteehb-serie-d/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35839-sujet-2024-probatoire-svteehb-serie-c-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35808-sujet-probatoire-2024-informatique-theorique-serie-c-d-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35811-sujet-probatoire-2024-informatique-theorique-serie-a-abi-sh-ac/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35848-sujet-probatoire-2024-langue-francaise-serie-c-d-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35850-sujet-probatoire-2024-litterature-serie-c-d-e-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35812-sujet-probatoire-2024-philosophie-serie-c-d-e-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35846-sujet-probatoire-2024-histoire-serie-c-d-e-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35844-sujet-probatoire-2024-geographie-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35794-epreuve-probatoire-2024-ecm-serie-a-c-d-e-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/31817-epreuve-probatoire-2023-anglais-serie-a-c-d-ti-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/31736-epreuve-probatoire-2023-sciences-serie-a1-a2-a3-a4-a5-abi-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/31734-epreuve-probatoire-2023-mathematiques-serie-f2-f3-f4-f5-ameb-tgf-mage-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/31733-epreuve-probatoire-2023-mathematiques-specialite-ih-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/probatoire/35136-sujet-probatoire-blanc-2024-machines-electriques-serie-f3-mars-2024-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35609-sujet-bac-2024-mathematiques-serie-c-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35610-sujet-bac-2024-mathematiques-serie-d-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35608-sujet-bac-2024-mathematiques-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35612-sujet-bac-2024-physique-theorique-serie-c/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35613-sujet-bac-2024-physique-theorique-serie-d/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35597-sujet-bac-2024-chimie-theorique-serie-c-d-e/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35596-sujet-bac-2024-chimie-pratique-serie-c-d/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/31717-epreuve-bac-2023-svteehb-theorique-baccalaureat-serie-d-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/31746-epreuve-bac-2023-svteehb-serie-c-ti-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35604-sujet-bac-2024-informatique-theorique-serie-a-abi-sh-ac/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/31703-epreuve-bac-2023-informatique-theorique-baccalaureat-serie-c-d-e-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35611-sujet-bac-2024-philosophie-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/31711-epreuve-bac-2023-philosophie-baccalaureat-serie-c-d-e-ti-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35606-sujet-bac-2024-langue-francaise-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/31705-epreuve-bac-2023-langue-francaise-baccalaureat-serie-c-d-e-ti-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35607-sujet-bac-2024-litterature-ou-de-culture-generale-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35602-sujet-bac-2024-geographie-serie-a-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/31701-epreuve-bac-2023-histoire-baccalaureat-serie-a-abi-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35599-sujet-bac-2024-ecm-serie-a-c-d-e-ti/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35594-sujet-bac-2024-anglais-serie-a1-a2-a3-a4-a5/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/35615-sujet-bac-2024-sciences-serie-a1-a2-a3-a4-abi/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/27013-epreuve-bac-2022-mathematiques-serie-f-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/3060-electronique-baccalaureat-de-technicien-serie-f2-electronique-session-2021-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/3066-epreuve-bac-2021-comptabilite-stt-specialite-acc-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/bac/3082-epreuve-bac-2021-mathematiques-appliquees-stt-specialite-cg-acc-fig-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/cap/8410-mathematiques-cap-stt-option-toutes-session-2021-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/cap/31121-epreuve-de-mathematiques-cap-industriel-session-2021-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/cap/8413-pratique-comptable-quotidienne-cap-stt-serie-escom-session-2021-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/cap/8408-etude-de-texte-au-cap-industriel-session-2021-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/cap/4596-physique-cap-industriel2020-cameroun/download
- https://epreuvesetcorriges.com/categories/cameroun/examens/cap/4601-technologie-cap-industriel2020-cameroun/download

### concourscameroon.com (fichiers Google Drive, 49 PDF)
- FMSB_physique (anciennes-epreuves-physique-du-concours_11.html) : https://drive.google.com/uc?export=download&id=1inXbsvnOZdtMZyUzPlhEh6a2HiYTHTI5
- FMSB_biologie (anciennes-epreuves-biologie-du-concours_11.html) : https://drive.google.com/uc?export=download&id=1i16UlPfRQurIrVm914ZMdVAbXtSPBdfz
- FMSB_chimie (anciennes-epreuves-chimie-du-concours_11.html) : https://drive.google.com/uc?export=download&id=1J5vc2tVyL-43udmSxG6zNrXV5Xj7_xmG
- ENSP_maths (anciennes-epreuves-de-mathematique-du_13.html) : https://drive.google.com/uc?export=download&id=1sVCY20uF21j3YfzSPmkm5Tx-__1IjIEH
- ENSP_physique (anciennes-epreuves-de-physique-du_13.html) : https://drive.google.com/uc?export=download&id=19vD9FyHm8Y2ykZ149e4d4TOkfe2CL214
- ENSP_info (anciennes-epreuves-de-informatique-du.html) : https://drive.google.com/uc?export=download&id=1NgSOBFYzUWlBChLDM7EDKA-9WeSR1mo4
- ENSAI_francais (anciennes-epreuves-francais-du-concours_5.html) : https://drive.google.com/uc?export=download&id=1Ov7QFYB8AcSoEUdtCNc8fsrASBwNUCo2
- INJS_or_x_maths (anciennes-epreuves-de-mathematiques-du.html) : https://drive.google.com/uc?export=download&id=1g4KSjV4NBrV1QAxuYdM5oyfOSDso1PJa
- x_synthese (anciennes-epreuves-de-synthese-de-texte.html) : https://drive.google.com/uc?export=download&id=1XXHlvGGKHsFMBwxrI2J5hWhVo9F74Bdp
- ESSEC_maths (anciennes-epreuves-de-mathematiques-du_26.html) : https://drive.google.com/uc?export=download&id=10XvmDwMYrgrzzox_XJicS2w4EcNgshmz
- ESSEC_cg (anciennes-epreuves-culture-generale-du_38.html) : https://drive.google.com/uc?export=download&id=1fXa8xvxd0XyUGnZ27b9RxDqdTe8C7QLc
- FASA_maths (anciennes-epreuves-mathematique-du_19.html) : https://drive.google.com/uc?export=download&id=13ww9khOYaJ8fYleoH2X-DDBnr8lXk9Az
- IRIC_anglais (anciennes-epreuves-et-corriges-du_20.html) : https://drive.google.com/uc?export=download&id=1fFylZ4JVC3tfhq45AQ7gCsAPa3t5K3_h
- IUT_maths_PFTT (anciennes-epreuves-de-mathematiques.html) : https://drive.google.com/uc?export=download&id=1QJ0-9ImMhnhJyzc6_218gB3gguVX9qEh
- IUT_cg (anciennes-epreuves-de-culture-generale.html) : https://drive.google.com/uc?export=download&id=19m82utq7ppPEgmadRqGpbBYnOmMqWV89
- ESSTIC_cg (anciennes-epreuves-de-culture-generale_7.html) : https://drive.google.com/uc?export=download&id=15Ihm4Z3RxWGi6wO7EHONBcvpmaIw4NEH
- ENSET_maths (anciennes-epreuves-de-mathematique-du_22.html) : https://drive.google.com/uc?export=download&id=1XO4kTT6xL1qn3nzQDx9oc4AjIbXSx12e
- ENS_anglais (anciennes-epreuves-english-language-du.html) : https://drive.google.com/uc?export=download&id=1xw5xCLrUW9L5GUr9lpZJG0STTl5JUxyD
- ENAM_langue (anciennes-epreuves-sujet-de-langue-du-concours-enam-7.html) : https://drive.google.com/uc?export=download&id=1nfvpCyFy97YqTdx1k7EY41MtOwYR7pd7
- EAMAU_francais (ancienne-epreuves-francais-2016-eamau.html) : https://drive.google.com/uc?export=download&id=10FBx_UiRflceZg-JdJ-LZ9NDC_IsuQnc
- EAMAC_francais (anciennes-epreuves-de-francais-du-concours-eamac-11.html) : https://drive.google.com/uc?export=download&id=1E2_CzgySnuOF3lPttPXjWVSXzpHoNEt2
- PROBATECH_maths (anciennes-epreuves-de-mathematiques-au_11.html) : https://drive.google.com/uc?export=download&id=1iLmgrHPd8xFnVUuQ277EWgiNsuUzvXRp
- PROBATECH_meca (anciennes-epreuves-de-mecanique.html) : https://drive.google.com/uc?export=download&id=1H0ZxkDR1Lieu_X0LK52fbm-P7VnAySqL
- PROBATECH_compta (anciennes-epreuves-de-comptabilite-au.html) : https://drive.google.com/uc?export=download&id=1F9Ic_-y8_IxYuX4v4QwsHw0OD4Kvbwlq
- BTS_francais (anciennes-epreuves-express-francais-de.html) : https://drive.google.com/uc?export=download&id=1LoxiDSj4V3tITEhsdlrDg19_7C-qsV7Y
- BTS_TQG (anciennes-epreuves-technique.html) : https://drive.google.com/uc?export=download&id=1adUCjG1eZxG__ErYVDKF4dQGwUVYVK6X
- BTS_ecogen (anciennes-epreuves-economie-generale-de.html) : https://drive.google.com/uc?export=download&id=1UphM8T_BHFdnbwTouMY3f5ZBHBQwU4VF
- CAP_maths (anciennes-epreuves-de-mathematique-de.html) : https://drive.google.com/uc?export=download&id=1rTN7kxNXg_H7dNzERemWDYa85QWHZ6VG
- CAP_schema (anciennes-epreuves-de-schema-electrique.html) : https://drive.google.com/uc?export=download&id=1NspxGnOJxFnB2A2rS8Sza4B-XLcNkoqc
- BAC_D_maths (anciennes-epreuves-de-mathematique-au_35.html) : https://drive.google.com/uc?export=download&id=1q0sx2X6R7xdKyJoZTK8ecH9Y6PaFmsSL
- PROBA_A_svt (anciennes-epreuves-de-science-de-la-vie.html) : https://drive.google.com/uc?export=download&id=1Qe0whCE9neDVVomyq7IyBSzxRvP4S5Pi
- BEPC_histoire (anciennes-epreuves-histoire-de-lexamen.html) : https://drive.google.com/uc?export=download&id=1KJrqJznmO9HJ1mDuitwxSyR5SXxJxdqN
- BACTECH_francais (anciennes-epreuves-de-francais-au_17.html) : https://drive.google.com/uc?export=download&id=1aih299z4HaD8PVRT00bDdYppnkcDnmqp
- ENSPY_page (concours-enspy-yaounde.html) : https://drive.google.com/uc?export=download&id=15SOZcTnYRKtHzjHHAcS0_x2PAhhB3iiF
- GCE history-gce-o-level-paper-1-june-2020-pdf-download : https://drive.google.com/uc?export=download&id=1ips979moG25lRfPmDcGfSB_vZfsUvFFZ
- GCE english-language-1-gce-a-level-past-question-june-2022-pdf-download : https://drive.google.com/uc?export=download&id=1VKvL0vSAEXLupsuFC9xyefb8GRhZC5s0
- GCE french-2-gce-a-level-past-question-june-2022-pdf-download : https://drive.google.com/uc?export=download&id=10oej2-Y4tFRYWcagZJP3FqQRBaCJqkLu
- GCE mathematics-gce-o-level-paper-2-june-2023-pdf-down : https://drive.google.com/uc?export=download&id=19iAq9XsENOWT7guye675Om6qcKRvllKU
- GCE physics-gce-o-level-paper-2-june-2023-pdf-download : https://drive.google.com/uc?export=download&id=19MVCkpHnPMORHHOAcqOHk8gchuLi6k5l
- GCE chemistry-gce-o-level-paper-2-june-2023-pdf-downlo : https://drive.google.com/uc?export=download&id=1emEip43SZDfRrMKU1S8C9Q_86vIi45pf
- GCE biology-gce-ordinary-level-paper-2-june_64 : https://drive.google.com/uc?export=download&id=1Hp-_V8abDwopxw84aEwucY-Rw5xgk75F
- GCE english-language-gce-o-level-paper-2-june-2023-pdf : https://drive.google.com/uc?export=download&id=1P64w3nEWxq7cStCUs0zeTNMQQj7nRqFQ
- GCE computer-science-gce-o-level-paper-2-june-2022-pdf : https://drive.google.com/uc?export=download&id=1UT5tgfKYKtYDbDi_DEXWXCMs82xLUHOP
- GCE pure-mathematics-with-mechanics-3-gce-a-level-past : https://drive.google.com/uc?export=download&id=1WIwmRTby_nAWPFs-wAqkAI_KEZO_BgnJ
- GCE physics-2-gce-a-level-past-question-june-2023-pdf- : https://drive.google.com/uc?export=download&id=1r9IL6SNL2U2jGCESsQ-SkMakFUuwYpkI
- GCE chemistry-2-gce-a-level-past-question-june-2023-pd : https://drive.google.com/uc?export=download&id=1J5gkjUORkobyh7C9Cw-l3hN8EtQ9Kds_
- GCE biology-gce-a-level-past-question-june-2019-pdf-do : https://drive.google.com/uc?export=download&id=1WZp72krKhSA_Dcou07uoSHcmNgw7fQfy
- GCE computer-science-1-gce-a-level-past-question-june- : https://drive.google.com/uc?export=download&id=1Emx7OcGAorOYnrZz8riRB5AotHzHyZpj
- GCE history-3-gce-a-level-past-question-june-2023-pdf- : https://drive.google.com/uc?export=download&id=1J0Hjkxhcy72Sq73mA3x__0PIT-CyteVN
