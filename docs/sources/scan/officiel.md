# Scan des sources — groupe « officiel »

- **Sources couvertes** : 18 MINESEC (+ Office du Baccalauréat du Cameroun, OBC ; DECC via ses épreuves), 19 Shoracy,
  20 BrainBoost, 22 EDIJUCAM, 23 Fichier national des thèses (MINESUP). Repli web pour les programmes : sujetexa.com
  (manuels GPM), ekladata.com (copie d'un programme officiel).
- **Date** : 6 décembre 2026.
- **Volume** : environ 30 pages visitées ; 17 PDF lus (dont 9 PDF scannés lus par OCR ou à l'image) ; 26 PDF téléchargés.
- Règle : rien n'est recopié. Structures et notions sont reformulées.

## Résumé

1. **MINESEC (minesec.gov.cm)** : site **injoignable** depuis ici. La page d'accueil répond, mais `/web/index.php/fr/`,
   les liens de téléchargement `component/k2/item/download/...` et `files.minesec.gov.cm` expirent (cURL et WebFetch).
   Une recherche web montre que `files.minesec.gov.cm` héberge bien des programmes APC du 1er cycle (français 4e-3e,
   chinois 4e-3e…). Il faut donc **réessayer depuis un autre réseau**. Aucun programme de maths n'a été vu dans les résultats.
2. **OBC (officedubac.cm)** : accès **libre** (WordPress). Il publie les **textes officiels** des examens et les
   **horaires, durées et coefficients 2026** de tous les Bac et Probatoires (général et technique) et du BT. C'est la
   meilleure source sur la **nature des épreuves**. Aucun sujet ni corrigé n'y est publié.
3. Les **textes clés** de l'enseignement général (2nd cycle) datent tous du 17 mars 2022 :
   - arrêté 91/22 : définition des séries ;
   - arrêté 92/22 : matières, horaires hebdomadaires et coefficients par classe (2nde → Tle) ;
   - arrêté 93/22 : nature des épreuves du Probatoire (complété par l'arrêté 182/24 du 25 avril 2024 pour la série AC) ;
   - arrêté 94/22 : nature des épreuves du Bac.

   Seul le PDF du 92/22 est en ligne (scan), avec le 91/22. Les PDF des 93/22 et 94/22 n'ont pas été trouvés. Leurs
   effets sont visibles dans les grilles d'horaires 2026.
4. **Séries réelles du général** : A1, A2, A3, A4, A5, ABI (A4 bilingue), C, D, E, TI, SH (Sciences humaines) et AC
   (Arts cinématographiques). **SH, AC et ABI n'ont pas de code dans l'appli.**
5. **BEPC** : c'est la **DECC** (MINESEC) qui l'organise, pas l'OBC. Aucun texte DECC n'est en ligne. La structure est
   connue par l'épreuve de maths 2023 (voir le tableau). Un mémoire de l'ENS cite deux textes, que je n'ai pas pu
   ouvrir (dicames.online bloque le téléchargement automatisé) :
   - arrêté 419/14/MINESEC/IGE du 9 décembre 2014 : programmes et guides de maths 4e-3e ;
   - arrêté 26/18/MINESEC/IGE/DECC du 7 février 2018 : structure de l'épreuve de maths du BEPC.
6. **Programmes par chapitre** : **aucun programme officiel de maths, PCT ou SVT n'est accessible en ligne**. Le seul
   programme officiel lu est celui d'**Histoire 4e-3e**, par une copie sur ekladata. Pour les maths, j'ai utilisé à la place la
   collection **GPM** (« Grandprofs de maths »). Ce sont des manuels écrits par des enseignants, qui disent suivre
   l'APC : ce n'est **pas un texte officiel**.

## Section par source

### 18. MINESEC — https://www.minesec.gov.cm/
- **Accès** : bloqué ou mort depuis ce réseau. La page d'accueil répond (choix FR/EN). Toutes les pages internes et
  `files.minesec.gov.cm` dépassent le délai, y compris en http et sans `www`.
- **Visible via la recherche web** : des programmes APC du 1er cycle en PDF (`files.minesec.gov.cm/2k/...`,
  `/2n/...`), un programme de SES du 2nd cycle (2015) et un programme de commerce (2013) dans `component/k2/item/download/`.
- **À faire** : réessayer depuis un réseau camerounais ou plus tard. Fichiers ciblés :
  - `programmeFr1erelangue4em3eme.pdf` (programme de français 4e-3e) ;
  - l'équivalent pour les maths, la PCT et les SVTEEHB 4e-3e.

### 18b. Office du Baccalauréat du Cameroun (OBC) — https://officedubac.cm/
- **Accès** : libre. Rubriques utiles :
  - `/textes/` : textes de l'enseignement général ;
  - `/textes-portant-organisation-des-examens-bp-industriels-et-bep-et-baccalaureat-af-f-ci-et-bt/` ;
  - `/textes-portant-organisation-des-examens-pb-af-f-et-de-bt-industriels/` ;
  - `/examen-esg/` et `/examens-estp/` : horaires 2026, mémentos et consignes.
- **Contenu** : textes réglementaires (décrets 95/035 et 97/040 sur les Bac, arrêtés de 1995 sur les Probatoires,
  arrêtés 2022, textes sur l'EPS, l'informatique, l'ECM et la série TI) ; sommaires des textes par examen ; horaires de
  passage 2026 (général, STT, industriel, BT, BP) ; calendrier des examens 2026 ; mémentos des acteurs d'examen.
- **Pas de sujets ni de corrigés.**
- **Calendrier 2026** (décision commune MINESEC, GCE Board, OBC, DECC) :
  - examens du MINESEC/DECC : CAP industriels et CAP STF (écrits du 1er au 5 juin), BEPC et BEPC bilingue (juin),
    concours d'entrée en 2nde technique, CAPIET, CAPIEMP, ENIET et ENIEG ;
  - examens du GCE Board : O et A Levels ;
  - examens de l'OBC : Bac et Probatoire A, ABI, C, D, E, SH et TI ; Bac AF et F ; BT ; Bac et BT STT ; BP et BEP.
  - dates des épreuves écrites : Bac général à partir du 25 mai 2026 ; Probatoire général à partir du 8 juin 2026.

### 19. Shoracy — https://shoracy.com/fr
- **Accès** : libre (vitrine). Les contenus passent par l'appli iOS/Android ou par le web, avec un compte.
- **Contenu** : anciens sujets de **CC et d'examens universitaires**, avec corrigés proposés et quiz. On les cherche par
  université, faculté, département, semestre et niveau. Le site annonce plus de 3 200 utilisateurs et plus de 750 cours.
  C'est l'ancien « NdeTek Papers ».
- **Hors périmètre** : enseignement supérieur uniquement. Rien n'a été téléchargé.

### 20. BrainBoost — https://mybrainboostapp.com/
- **Accès** : appli (Next.js et Android). Il faut un compte pour voir le catalogue.
- **Contenu** : place de marché d'anciens sujets, université et secondaire. Les mots-clés du site citent les past papers
  GCE, BAC et BEPC. Les **sujets se consultent gratuitement**. Les **corrigés sont payants à l'unité**, par
  MTN Mobile Money ou Orange Money (prix en XAF fixés par les vendeurs).
- **Non scanné** : connexion requise. Aucun compte n'a été créé.

### 22. EDIJUCAM — https://www.edijucam.com/fr/epreuve-corriges/
- **Accès** : libre. Le corrigé se trouve derrière « Voir l'épreuve et le corrigé ». Le site a aussi un lien « Connexion ».
- **Contenu** : **une seule épreuve** au catalogue, un rattrapage L1 de droit des personnes (Université de Dschang,
  2006). Le reste du site porte sur le droit (textes, jurisprudence, thèses).
- **Hors périmètre** : universitaire.

### 23. Fichier national des thèses (MINESUP) — https://minesup.gov.cm/theses
- **Accès** : libre (Odoo). La page redirige vers `/en/theses`.
- **Contenu** : base des thèses et mémoires des universités d'État. On filtre par type, date de soutenance,
  université (Dschang, Douala, Yaoundé 1 et 2, Maroua, Garoua, Ngaoundéré, Bamenda, Buea, Bertoua, Ebolowa), faculté
  et département. Chaque fiche donne les métadonnées et le jury.
- **Hors périmètre** : aucune épreuve d'examen.

## Nature des épreuves — grilles officielles OBC, session 2026

Source : grilles « Horaires, durées et coefficients des épreuves » de l'OBC, signées le 18 mars 2026, lues à l'image.
Elles appliquent les arrêtés 93/22 (Probatoire) et 94/22 (Bac).

### BAC général (épreuves écrites, durée et coefficient)

| Épreuve | C | D | E | TI | A1-A5 |
|---|---|---|---|---|---|
| Maths | 4 h / 7 | 4 h / 4 | 4 h / 6 | 4 h / 4 | 2 h / 2 (A3, A4 seulement) |
| Physique | théorique 4 h / 3, pratique 1 h / 1 | théorique 3 h / 2 | 3 h / 3 | 2 h / 2 | — |
| Chimie | théorique 3 h / 1,5, pratique 1 h / 0,5 | théorique 3 h / 1,5, pratique 1 h / 0,5 | théorique 3 h / 2 | 2 h / 2 | — |
| SVTEEHB | 2 h / 2 | théorique 4 h / 4, pratique 2 h / 2 | — | 2 h / 2 | Sciences 1 h / 1 |
| Littérature ou culture générale | 3 h / 2 | 3 h / 2 | 3 h / 2 | 3 h / 2 | 4 h / 3 |
| Philosophie | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 | A4 : 4 h / 4 ; A1, A2, A3, A5 : 3 h / 3 |
| Langue française | 2 h / 1 | 2 h / 1 | 2 h / 1 | 2 h / 1 | 2 h / 2 |
| Anglais | 2 h / 3 | 2 h / 3 | 2 h / 3 | 2 h / 3 | 3 h / 4 |
| ECM | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 |
| Géographie | 2 h / 1 | 2 h / 1 | — | 2 h / 2 | 2 h / 2 |
| Histoire | — | — | — | — | 2 h / 2 |
| Informatique | 2 h / 2 | 2 h / 2 | 2 h / 2 | — | 1 h 30 / 2 |
| EPS théorique | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 |

Remarques :
- En C, D, E et TI, le candidat compose soit en français (littérature ou culture générale, et langue française), soit en
  philosophie.
- **Série E**, épreuves propres : dessin et technologie des systèmes mécaniques, 6 h / 6 (1 h de lecture et 5 h de
  traitement) ; fabrication des éléments mécaniques, 4 h / 4 (pratique : technologie et analyse de fabrication 1 h / 1,
  TP de câblage 1 h / 1, TP de fabrication 2 h / 2).
- **Série TI**, épreuves propres : informatique pratique (rapport de stage, 25 min / 2), réseaux-internet-sécurité
  2 h / 2, systèmes d'information 2 h / 3, programmation 3 h / 3.
- **Séries A**, autres épreuves : langue vivante II 3 h / 3 ; langue vivante III (A5) 3 h / 3 ; grec (A1) 3 h / 3 ;
  latin (A1, A2) 3 h / 3 et latin (A3) 3 h / 4.
- **ABI** : intensive English 3 h 40 / 3 ; citizenship education ; oral communication 20 min.
- Épreuves facultatives : TP d'informatique (35 min), éducation artistique, langues et cultures nationales, travail
  manuel, langues anciennes (1 h chacune). Un candidat sans note d'EPS est refusé.

### PROBATOIRE général (épreuves écrites, durée et coefficient)

| Épreuve | C | D | E | TI | A1-A5 |
|---|---|---|---|---|---|
| Maths | 3 h / 6 | 3 h / 4 | 3 h / 5 | 3 h / 4 | 2 h / 2 (A3, A4 seulement) |
| Physique | 3 h / 4 | 2 h / 2 | 3 h / 3 | 2 h / 2 | — |
| Chimie | 2 h / 2 | 2 h / 2 | 2 h / 2 | 1 h / 1 | — |
| SVTEEHB | 2 h / 2 | 4 h / 6 | — | 2 h / 2 | Sciences 1 h / 1 |
| Littérature ou culture générale | 3 h / 2 | 3 h / 2 | 3 h / 2 | 3 h / 2 | 4 h / 3 |
| Langue française | 2 h / 1 | 2 h / 1 | 2 h / 1 | 2 h / 1 | 2 h / 2 |
| Philosophie | 2 h / 1 | 2 h / 1 | 2 h / 1 | 2 h / 1 | A1, A2, A3 : 2 h / 2 ; A4, A5 : 3 h / 3 |
| Histoire | 2 h / 1 | 2 h / 1 | — | 2 h / 1 | 2 h / 2 |
| Anglais | 2 h / 3 | 2 h / 3 | 2 h / 3 | 2 h / 3 | 2 h / 4 |
| ECM | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 |
| Informatique | 2 h / 2 | 2 h / 2 | 2 h / 2 | pratique 1 h / 2 | 1 h 30 / 2 |
| EPS théorique | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 | 2 h / 2 |

Remarques :
- **Séries A** : géographie 2 h / 2 (A1, A2, A4, A5). Les séries C, D, E et TI n'ont pas de géographie au Probatoire.
- **Série TI** : algorithme et programmation 3 h / 3, maintenance et multimédia 2 h / 2, systèmes d'information 2 h / 3.
- **Série E** : dessin et technologie des systèmes mécaniques 6 h / 6 ; fabrication des éléments mécaniques 4 h / 4.

### BAC technique tertiaire (STT, OBC 2026)

Le document couvre les séries ACA, ACC, CG, FIG et SES, et les BT ESF, Tourisme (AAT, AV) et Hôtellerie (CU, HE, RB).
Deux séries ont été lues en détail :

- **BAC CG** :
  - enseignement général : français 3 h / 2, ECM 2 h / 2, philosophie 3 h / 2, histoire ou géographie 2 h / 1,
    EPS écrite 2 h / 2, anglais 3 h / 2, maths générales 2 h / 2 ;
  - épreuves professionnelles écrites : sciences économiques et juridiques 4 h / 4, maths appliquées 2 h / 2,
    comptabilité de management 4 h / 5, finance d'entreprise 4 h / 5 ;
  - pratique : comptabilité et gestion assistées par ordinateur, 35 min / 2.
- **BAC ACA** :
  - enseignement général : même tronc, sans les maths, avec l'anglais à 3 h / 3 ;
  - épreuves professionnelles écrites : organisation du travail administratif 2 h / 2, sciences économiques et
    juridiques 4 h / 4, outils et techniques de communication 3 h / 3, travaux d'application et de synthèse 5 h / 5 ;
  - pratiques : rédaction 2 h / 2, logiciels 1 h / 2, recherche documentaire ou téléphonie 20 min / 1.

## Tableau de couverture

| code examen | matière | années | nb PDF lus | source(s) | structure | notions évaluées |
|---|---|---|---|---|---|---|
| BEPC | Mathématiques | 2023 | 1 | sujetexa (copie d'un sujet MINESEC/DECC) | 2 h, coef 4, toutes séries. Partie A, évaluation des ressources (10 pts) : activités numériques sur 5 pts (3 exercices dont un QCM) et activités géométriques sur 5 pts (3 exercices dont un vrai/faux). Partie B, évaluation des compétences (10 pts) : une situation de vie, 3 tâches de 3 pts, plus la présentation | fractions, radicaux, factorisation, fraction rationnelle (condition d'existence), statistiques groupées (histogramme, classe modale, moyenne) ; coordonnées d'un vecteur, équation de droite, perpendicularité ; réciproque de Thalès, tangente, homothétie ; réduction d'un cône ; situation : PGCD (espacement de poteaux), comparaison de deux tarifs (inéquation), partage d'une surface |
| BAC_C | toutes matières (grille) | 2026 | 1 | OBC | voir le tableau BAC : maths 4 h / 7, physique théorique et pratique, chimie théorique et pratique | — (grille sans sujets) |
| BAC_D | toutes matières (grille) | 2026 | 1 | OBC | maths 4 h / 4, SVTEEHB théorique 4 h / 4 et pratique 2 h / 2 | — |
| BAC_E | toutes matières (grille) | 2026 | 2 | OBC | maths 4 h / 6, dessin technique 6 h / 6, fabrication mécanique 4 h / 4 avec pratiques | — |
| BAC_TI | toutes matières (grille) | 2026 | 1 | OBC | maths 4 h / 4, programmation 3 h / 3, systèmes d'information 2 h / 3, stage oral 25 min / 2 | — |
| BAC_A | toutes matières (grille) | 2026 | 1 | OBC | littérature 4 h / 3, philosophie 4 h / 4 (A4) ou 3 h / 3, maths 2 h / 2 (A3, A4) | — |
| PROBATOIRE_C | grille | 2026 | 1 | OBC | maths 3 h / 6, physique 3 h / 4, chimie 2 h / 2 | — |
| PROBATOIRE_D | grille | 2026 | 1 | OBC | maths 3 h / 4, SVTEEHB 4 h / 6 | — |
| PROBATOIRE_E | grille | 2026 | 2 | OBC | maths 3 h / 5, dessin technique 6 h / 6, fabrication 4 h / 4 | — |
| PROBATOIRE_TI | grille | 2026 | 1 | OBC | maths 3 h / 4, algorithme et programmation 3 h / 3, informatique pratique 1 h / 2 | — |
| PROBATOIRE_A | grille | 2026 | 1 | OBC | littérature 4 h / 3, anglais 2 h / 4, maths 2 h / 2 (A3, A4) | — |
| BAC_TECH (STT : CG, ACA) | grille | 2026 | 1 | OBC | voir la section STT | — |
| BAC_C, BAC_D, PROBATOIRE_C, PROBATOIRE_D, PROBATOIRE_E | coefficients en classe | 2022 | 1 | arrêté 92/22 (scan, OCR peu lisible) | horaires hebdomadaires et coefficients par classe et par série ; exemple lisible : maths en série E, 5 en 2nde puis 6 en 1ère et en Tle | — |
| hors catalogue | Bac et Probatoire SH, ABI, AC | 2026 | 2 | OBC | les séries existent et ont leurs grilles (SH, ABI) ; AC ajoutée au Probatoire par l'arrêté 182/24 | — |

Non couverts : CAP, BT industriel et BEPC hors maths. Leurs grilles sont en ligne à l'OBC mais n'ont pas été lues :
`PROB-DE-BT-IND`, `Brevet-de-TECH-HORAE0001`, `BAC-AF-ET-F-HORAIRE`, `PROB-AF-ET-F-HORAIRE`. Le CAP relève de la DECC,
qui ne publie rien en ligne.

## Vérification de `docs/sources/programmes.md`

Sources de contrôle :
- **GPM**, manuels d'enseignants qui suivent l'APC (non officiels) : 4e (2021), 3e (3e édition, 2020-2021),
  2nde C (2022), 1ère CE (2024), Tle CE (2024), Tle D (2020-2021) ;
- **programme officiel d'Histoire 4e-3e** (copie sur ekladata) ;
- **grilles de l'OBC 2026**.

### Confirmé
- **Maths 4e** : relatifs et rationnels, puissances, calcul littéral (développement et factorisation), équations,
  proportionnalité, statistiques, droites remarquables et droite des milieux, triangle rectangle, translations,
  pyramide et cône, repérage.
- **Maths 3e** : racines carrées, calcul littéral, équations et inéquations, systèmes, applications affines et linéaires,
  statistiques, Thalès et sa réciproque, trigonométrie du triangle rectangle, angles inscrits et polygones réguliers,
  vecteurs, coordonnées et distance.
- **Maths 2nde C** : équations et inéquations, généralités sur les fonctions, angles orientés et trigonométrie,
  vecteurs, transformations, droites et cercles, géométrie dans l'espace, statistiques.
- **Maths 1ère C** : barycentre (avec lignes de niveau), trigonométrie, dérivation, suites, dénombrement, arcs capables,
  orthogonalité dans l'espace.
- **Maths Tle C** : divisibilité, PGCD et PPCM, nombres complexes, similitudes directes, isométries, coniques, primitives
  et intégrales, exponentielle et logarithme, équations différentielles, suites, probabilités, statistiques.
- **Maths Tle D** : complexes, primitives et intégrales, ln et exp, suites, probabilités.
- **Histoire 3e** (programme officiel, 4 modules) : les impérialismes, les crises et guerres du XXe siècle, la
  décolonisation et le Tiers Monde, puis l'histoire du Cameroun de 1884 à 1990. La ligne « guerres mondiales,
  Cameroun sous tutelle » est **juste mais incomplète**.
- **Histoire 4e** (programme officiel) : le monde du XVIe au XIXe siècle, en 4 modules (traite négrière, mouvements de
  populations en Afrique, regroupements politiques africains au XIXe siècle, Europe des XVIIIe et XIXe siècles). La
  ligne « temps modernes, révolutions, Cameroun précolonial » est **approximative**.
- **Note de statut** : la remarque « minesec.gov.cm ne publie que les grilles horaires » est **fausse**. Le MINESEC
  publie des programmes sur `files.minesec.gov.cm`, mais ce serveur était inaccessible pendant ce scan.

### À corriger ou compléter
- **Maths 4e** : ajouter l'**arithmétique** (facteurs premiers, PGCD, PPCM), l'écriture scientifique, la troncature et
  l'arrondi, les vecteurs et leur addition, les distances et le cercle, les droites et plans de l'espace. Le
  **cosinus d'un angle aigu** n'apparaît pas en 4e dans GPM : il est en 3e (non confirmé).
- **Maths 3e** :
  - ajouter l'**arithmétique** (algorithme d'Euclide, PGCD et PPCM), les **fractions rationnelles**, les intervalles et
    encadrements, la tangente, la multiplication d'un vecteur par un réel, les équations de droite et la position
    relative de deux droites, les **homothéties** ;
  - remplacer « translation et rotation » par **homothétie**, ce que confirme aussi le BEPC 2023 ;
  - remplacer « sphère et sections » par **section d'une pyramide ou d'un cône par un plan parallèle à la base** ;
    la sphère n'apparaît pas.
- **Maths 1ère C (CE)** : ajouter l'**introduction à la théorie des graphes**, la géométrie analytique du plan et de
  l'espace, les sphères et les systèmes d'équations.
- **Maths Tle C (CE)** : ajouter les **espaces vectoriels réels**. Les « courbes paramétrées » ne sont pas vues dans
  GPM (non confirmé).
- **Maths Tle D** : ajouter la **théorie des graphes**, qui figure dans GPM Tle D.
- **Séries** : le 2nd cycle général compte aussi les séries **SH**, **ABI** et **AC**. Elles sont absentes du fichier et
  des codes de l'appli.
- **Informatique** : c'est une épreuve écrite de Bac et de Probatoire dans toutes les séries générales (coefficient 2).
  En TI, elle se décline en programmation, systèmes d'information et réseaux.
- Non vérifiables faute de programme en ligne : PCT, SVTEEHB, français, anglais et géographie, de la 4e à la Tle.
  L'anglophone (GCE) est hors de ce groupe.

## Liens PDF lus

- https://officedubac.cm/wp-content/uploads/2026/05/BAGN-ET-PBGN.pdf (sommaire des textes Bac et Probatoire ESG, OCR)
- https://officedubac.cm/wp-content/uploads/2026/05/ARRETE.pdf (arrêté 182/24, épreuves AC au Probatoire, OCR)
- https://officedubac.cm/wp-content/uploads/2025/03/Arrete-n-92-22.pdf (coefficients par classe, OCR partiel)
- https://officedubac.cm/wp-content/uploads/2026/04/HORAIRES-DE-PASSAGE-BAGN-2026.pdf (Bac général 2026)
- https://officedubac.cm/wp-content/uploads/2026/04/HORAIRE-DE-PASSAGE-PBGN-2026.pdf (Probatoire général 2026)
- https://officedubac.cm/wp-content/uploads/2026/04/BAC-ET-BT-STT.pdf (Bac et BT STT 2026)
- https://officedubac.cm/wp-content/uploads/2025/12/2026-CALENDRIER_EXAMENS.pdf (calendrier 2026)
- https://sujetexa.com/wp-content/uploads/2023/06/MATHS-BEPC-2023.pdf (BEPC maths 2023)
- https://sujetexa.com/wp-content/uploads/2022/08/GPM-4ieme-2021.pdf
- https://sujetexa.com/wp-content/uploads/2023/08/gpm-3ème-edition-3ème.pdf
- https://sujetexa.com/wp-content/uploads/2022/08/GPM-2nd-C-2022.pdf
- https://sujetexa.com/wp-content/uploads/2024/11/GPM-1ère-CE-.pdf
- https://sujetexa.com/wp-content/uploads/2024/11/GPM-Tle-CE-.pdf
- https://sujetexa.com/wp-content/uploads/2022/10/GPM-Tle-D-3e-edition-2020-2021.pdf
- https://ekladata.com/82jYnXL9LTDQq4BN_CpOSr0x-M0/Histoire-4eme-et-3eme.pdf (programme officiel d'Histoire 4e-3e, copie)

Téléchargés sans être lus en détail : `PB-ACA-ACC-CG.pdf`, `BAC-AF-ET-F.pdf`, `PB-AF-F.pdf`, `STT.pdf`,
`SOMMAIRE-BP-INDU-P.pdf` (sommaires de textes), `PROB-DE-BT-IND_rotated.pdf` et
`Brevet-de-TECH-HORAE0001_rotated.pdf` (grilles BT industriel), `Arrete-n-91-22.pdf`.
