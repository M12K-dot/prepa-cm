# Scan des sources — groupe « concours »

- **Sources couvertes** : 9 Elearn Prepa · 10 WinPlus (winplus.cm/concours) · 13 Cameroon Desk Academy (CDA) ·
  14/30/31/32 et 42 MINESUP DAUQ (`/DAUQ/` et `/site/DAUQ/`) · 16 minesup.gov.cm · 15 minfopra.gov.cm ·
  27/39 cameroondesks.com · 38 t.me/s/espaceacademique.
- **Date** : 6 décembre 2026.
- **Volume** : environ 140 pages visitées, dont 105 fiches de sujets WinPlus, les listings DAUQ et l'API WordPress de
  minesup. 160 PDF téléchargés. **111 PDF lus utilement** : 52 DAUQ, 23 MINESUP 2024-2026, 34 CDA et 2 Cameroon
  Desks. 38 PDF CDA sont protégés par mot de passe, car payants. Ils n'ont pas été ouverts, et aucun mot de passe
  n'a été tenté.
- **Complète** `docs/sources/concours.md` sans le remplacer. Quand un texte officiel de 2026 contredit ce fichier, la
  ligne « Écarts » en fin de document le signale.
- **Méthode** : `pdftotext`, puis OCR Tesseract fra+eng pour les scans, qui sont presque tous les arrêtés MINESUP.
  Aucun énoncé ni corrigé n'est recopié : seuls la structure et les notions sont décrites, reformulées.
- **Légende** : « arrêté » désigne un texte officiel d'ouverture du concours ; « épreuve » désigne un sujet réel lu ;
  « fiche » désigne la description publique d'un sujet sur WinPlus.

## Sources

### 9 — Elearn Prepa (appli)
- **Accès** : appli seulement, pas de PDF accessible.
- **Disponible** : un catalogue de 12 concours :
  - IDE, FASA, FMSP, FMSB ;
  - ENSPD 1re et 3e année ;
  - ENSPM 1re et 3e année ;
  - SUP'PTIC ;
  - ENSPY 1re et 3e année ;
  - IBA 4e année.
- **Conditions** : un sujet gratuit par concours dans l'appli, puis un « pass concours » payant de 7 500 FCFA pour
  6 mois. Rien n'a été téléchargé.

### 10 — WinPlus (winplus.cm/concours)
- **Accès** : payant. Le sujet complet se lit dans une visionneuse après création d'un compte, pour 250 à 477 XAF ;
  quelques sujets sont gratuits.
- **Ce qui a été lu** : le sitemap, puis les 105 fiches publiques des sujets de concours. Chaque fiche donne la
  session, la matière, le niveau, souvent la durée et le format, et une description des notions.
- **Répartition** : 96 épreuves pour 14 concours :
  - FMSB / examen national de médecine : 33 ;
  - IUT Douala : 21 ;
  - FASA : 11 ;
  - ENSET Douala : 6 ;
  - IBAF Foumban : 5, hors catalogue ;
  - ENSPD : quelques sujets ;
  - ENS, ENSP Yaoundé, ENAM, ESSEC : 0.

### 13 — Cameroon Desk Academy (anciennes épreuves)
- **Accès** : payant, par paiement Campay de 300 à 500 FCFA par document. Certains fichiers sont des liens Google
  Drive lisibles ; les autres sont des PDF protégés par mot de passe.
- **Catalogue visible** (API WordPress) :
  - grandes écoles : ENSPY 2022 (niveaux 1 et 3), ENSPD 2019-2022, Polytechnique Maroua, IUT Douala, ENAM,
    ENS/ENSET, ESSEC, ESSTIC, EMIA, FASA, Médecine, ENSTP, ISABEE ;
  - police (gardiens de la paix, inspecteurs, officiers) et gendarmerie ;
  - douanes, NASLA, IDE/TMS, INJS/CENAJES ;
  - BTS : 242 épreuves, sessions 2018-2025.
- **PDF téléchargés** : 72. **34 lus** : médecine FR/EN, ENSTP, police (programmes et sujets), gendarmerie,
  douanes, EMIA (guides), guide ENS de culture générale, démo ESSTIC (culture générale et synthèse).
- **PDF protégés (38)** : enam 1-8, injs_1, ens 2-22, emia 2/3/4/6/8, gendarm_prepa 1-3.

### 14/30/31/32 et 42 — MINESUP DAUQ (listing Apache)
- **Accès** : libre.
- **Contenu** : un listing de 1 120 fichiers, dont 934 hors BTS. Ce sont surtout des arrêtés d'ouverture et des
  résultats de concours 2016-2019, ainsi que les textes BTS/HND.
- `/site/DAUQ/` est le même dépôt, avec en plus quelques arrêtés ENS de 2019.
- **52 PDF lus** : 1 arrêté par concours, plus les textes BTS. Il n'y a pas de sujets d'épreuves : le dépôt donne la
  structure officielle des concours, pas les énoncés.

### 16 — minesup.gov.cm
- **Accès** : libre, par l'API WordPress `index.php/wp-json/wp/v2/posts`. 583 URL de PDF ont été relevées.
- **Lu** : 33 décisions d'ouverture 2024-2026 téléchargées (ms26) ; 23 lues par OCR (m01-m15, m18, m19, m22-m27).
- **Non lus** : m16, m17, m20, m21 et m28-m33 (OCR non terminé au moment de la rédaction). Ce sont : IUT Edéa, IUT
  Fotso Victor, FMSP, FMSB Garoua, ENSTP techniciens 2024, BTS/HND 2026, ISABEE, EGCIM, IUT Douala L3.
- Pour m19 (examen national de médecine 2026), m25/m26 (SUP'PTIC) et m24 (ENSAI) : les 2 premières pages ne
  donnent pas la grille des épreuves. Pour ENSAI CGQ 2026, l'admission se fait **sur étude de dossier seulement**.

### 15 — minfopra.gov.cm
- **Accès** : libre (portail).
- **Contenu** : rubriques « ouverture des concours », listes, résultats (ENAM 2026-2027) et lien concoursonline.
- Aucun PDF d'épreuve ni de grille n'a été trouvé à 2 niveaux de liens. Les concours administratifs (ENAM, police)
  y sont seulement annoncés.

### 27/39 — cameroondesks.com
- **Accès** : libre.
- **Page FASA 2026** : 3 communiqués Google Drive (niveau IV, niveau II, 1re année ingénieur pour titulaires du Bac).
  2 ont été lus par OCR.
- **Page d'accueil** : renvoie vers Cameroon Desk Academy (source 13).

### 38 — t.me/s/espaceacademique
- **Accès** : aperçu public seulement.
- **Contenu** : messages n° 5008 à 5029. Ce sont des publicités (WaSender) et une vidéo, sans aucun PDF d'épreuve.
- **Statut** : à considérer comme sans contenu utile.

## Tableau de couverture

Sources : D = DAUQ, M = minesup 2024-2026, C = CDA, W = WinPlus, K = Cameroon Desks.

| code examen | matière | années | nb PDF lus | source(s) | structure | notions évaluées |
|---|---|---|---|---|---|---|
| ENSP | Mathématiques (1re année, Yaoundé) | 2018, 2019, 2026 | 3 | D, M | 2 épreuves de maths de 3 h, d'égale importance avec la physique ; pas d'oral ; ≤ 25 ans ; Tle C/D/E/F/TI ou Upper Sixth | programme 1re-Tle scientifique : problèmes longs d'analyse, d'algèbre et de géométrie |
| ENSP | Physique (1re année, Yaoundé) | 2018, 2019, 2026 | 3 | D, M | 2 épreuves de 3 h, coefficients égaux | mécanique, électricité, ondes, programme de Tle C/D |
| ENSP | Maths, physique, informatique (3e année Yaoundé, niveau 3 ENSPD) | 2019, 2022-2025 | 1 + 4 fiches | D, W | 3 épreuves de 4 h chacune (ENSPY) ; à l'ENSPD, 1 épreuve de spécialité de 3 h en 4 exercices | génie civil : logique, géotechnique, RDM, béton, portiques ; génie informatique et télécoms : réseaux Ethernet/TCP, pipeline de processeur, SQL |
| ENSP | Arts et humanités numériques (Yaoundé) | 2019, 2026 | 2 | D, M | 2026, cycle ingénieur : maths + informatique + culture générale du numérique (arts ou sciences sociales), 2 h chacune, d'égale importance ; licence : maths + culture générale du numérique, 2 h | maths de Tle, informatique de base, culture du numérique |
| ENSP | Maroua (1re année) | 2019, 2026 | 2 | D, M | écrits = 70 % de la note, dossier 30 % ; 3 épreuves : maths, culture générale et bilinguisme, physique-chimie ou SVT selon la filière ; architectes : maths, culture générale, physique | Tle C/D, bilinguisme |
| ENSP | Bamenda (NAHPI, 1re année) | 2019, 2026 | 2 | D, M | 2026 : épreuve 1 de 1 h 30 et épreuve 2 de 1 h 30, programme A/L ; couples par filière (maths + biologie et chimie ; maths + chimie et physique ; maths + mécanique appliquée…) ; 2019 : 3 épreuves (1 h 30, 1 h 30, 1 h), dont la culture générale | A/L Maths, Physics, Chemistry, Biology |
| ENS_SCIENCES | Spécialité (maths-informatique, physique-chimie, biologie-chimie-géologie) | 2019, 2022, 2026 | 4 | D, M | Yaoundé et Maroua 2026 : épreuve 1 de spécialité 3 h coef 4 + épreuve 2 de culture générale 2 h coef 2 ; notée sur 20 ; < 5/20 éliminatoire ; plus les notes de Probatoire et de Bac | programme du Bac ou du GCE A/L de la spécialité |
| ENS_LETTRES | Langue française ou anglaise + langue étrangère, philosophie, histoire-géographie-TIC | 2019, 2026 | 3 | D, M | même grille : 3 h coef 4 + culture générale 2 h coef 2 ; Bambili 2019 : sections QCM (40, 20 et 20 QCM) et 1 essai structuré | langue et littérature, philosophie, histoire-géographie, éducation à la citoyenneté, TIC |
| ENS_SCIENCES / ENS_LETTRES | Culture générale (guide) | 2026 | 1 | C | format variable selon l'année (QCM, questions ouvertes ou dissertation) | actualité nationale et internationale, institutions, sciences et société |
| ENSET | 1er cycle, filières industrielles (Douala) | 2019, 2026 | 2 + 4 fiches | D, M, W | 1re épreuve de maths 3 h coef 4, programme Tle C ou F ; 2e épreuve de spécialité (mécanique F1, génie civil F4, froid F5, bois, textile, chimie, informatique…) | algèbre, analyse, géométrie de Tle ; physique industrielle ; construction de bâtiments, métré, matériaux |
| ENSET | 1er cycle, filières tertiaires (Douala) | 2019, 2026 | 1 | M | étude de cas selon la série (G1/G2/G3/B/ESF) + langue (anglais ou français) + maths financières | comptabilité, secrétariat, commerce, économie sociale et familiale |
| ENSET | 2nd cycle (Douala) | 2026 | 1 + 2 fiches | M, W | 2 épreuves de 3 h coef 4 par spécialité, programme BTS/HND/licence | maths industrielles (analyse numérique, Laplace, statistiques), mécanique appliquée et RDM, texte d'économie |
| ENSET | Kumba, Bambili | 2019, 2026 | 3 | D, M | écrit 70 % + dossier 30 % ; une épreuve majeure (spécialité) + une mineure (maths ou culture générale) par département | spécialité du Bac ou du GCE A/L |
| FMSB | Biologie (examen national de médecine) | 2013-2021 | 4 + 9 fiches | C, W | QCM bilingue ; questions 1-50 environ ; 1 h ; 5 options, parfois plusieurs bonnes réponses ; « meilleure réponse » depuis 2020 | cellule, membrane, enzymes, ADN/ARN, cycle cellulaire, génétique et pedigrees, reproduction, physiologie (sang, cœur, rein, digestion, respiration, hormones, neurone, muscle), immunité, métabolisme (ATP, Krebs) |
| FMSB | Chimie | 2013-2021 | 4 + 9 fiches | C, W | QCM questions 51-75 ; 1 h ; 25 questions | atomistique, classification, liaisons, acides-bases et pH, tampons, dosages, oxydoréduction, équilibres, cinétique, organique (isomérie, estérification, Friedel-Crafts), stœchiométrie |
| FMSB | Physique | 2013-2021 | 4 + 11 fiches | C, W | QCM questions 76-100 ; 1 h | électricité, magnétisme et induction, mécanique, pendule, oscillations, ondes, optique et œil, photon et effet photoélectrique, radioactivité, rayons X, thermodynamique, fluides |
| FMSB | Culture générale / épreuve mineure | 2016-2022 | 5 fiches | W | QCM de 47 à 50 questions, 1 h | instruction civique et institutions du Cameroun, histoire-géographie, connaissances scientifiques et santé, informatique, anglais (temps, conditionnels, verbes à particule) |
| FMSB | Règlement de l'examen national | 2018, 2019, 2026 | 3 | D, M | dossier coef 1 ; écrit bio + chimie + physique de 3 h au total, coef 4, chaque matière sur 100, < 20 éliminatoire ; culture générale coef 1 ; médecine : bio 2 / phys 1 / chim 1 ; pharmacie : bio 1 / phys 1 / chim 2 | — |
| FMSB | FMSP Dschang | 2019 | 1 | D | QCM 3 h : bio /50, chimie /25, physique /25 ; dossier /20 | programme de Tle D |
| IUT | Culture générale (Douala) | 2020, 2022, 2023 | 3 fiches | W | 2 h ; QCM vrai/faux bilingue ; 5 exercices, 40 questions, +0,5 / −0,5 | TIC, histoire-géographie et citoyenneté, actualité, sport-santé-environnement, langue française |
| IUT | Mathématiques (Douala) | 2016-2024 | 8 fiches + 1 | W, D | 3 h, coef 3 (arrêté 2019 : 2 h) ; QCM ; 4 exercices | programme de Tle C/D/E/F/TI : fonctions, suites, intégrales, complexes, probabilités |
| IUT | Spécialité (Douala) | 2019, 2022 | 5 fiches | W | 2 h ; QCM bilingue ; +1 / −0,5 / 0 | GC : mécanique appliquée, procédés de construction, dessin ; MTI : électricité, électronique, mécanique, énergétique, test psychotechnique ; GI/GRT : informatique, réseaux, bases de données, algorithmique |
| IUT | Ngaoundéré | 2019, 2026 | 2 | D, M | 2026 : maths coef 2 3 h, grammaire et langue coef 2 3 h, spécialité coef 3 3 h (physique ou dessin technique, maths, physique-chimie-biologie selon la filière), tests psychotechniques coef 3 3 h | Tle C/D/E/F/BT |
| IUT | Mbalmayo (bois) | 2019, 2026 | 2 | D, M | 2026 : culture générale commune 3 h coef 4 + physique-chimie (filière EDD) ou maths-physique (autres filières), 3 h coef 4 | Tle scientifique |
| IUT | Douala (arrêté) | 2019 | 1 | D | culture générale coef 2 2 h, maths coef 3 2 h, spécialité coef 3 2 h | — |
| FASA | Sciences naturelles | 2019-2021 | 1 + 2 fiches | D, W | QCM de 20 questions, 1 h, sur 20 | biologie de Tle D appliquée à la production végétale et animale |
| FASA | Chimie | 2020, 2021, 2024 | 3 fiches | W | QCM, 1 h (arrêtés) ; fiches : 2-3 h | chimie générale, organique, chimie agricole |
| FASA | Mathématiques | 2024, 2026 | 2 + 2 fiches | M, K, W | 2026 : maths remplacent la physique de 2019 ; 1 h ; QCM et exercices courts | Tle C/D et A/L : suites, fonctions, limites, dérivées, intégrales, complexes, barycentres, probabilités, statistiques, applications agricoles |
| FASA | Culture générale | 2015-2024 | 4 fiches | W | QCM de 20 questions, 1 h (2 h en 2019) | actualité agricole du Cameroun et de l'Afrique, développement rural, environnement, sécurité alimentaire, institutions |
| FASA | Physique | 2019 | 1 | D | 1 h (disparue en 2026) | programme de Tle D |
| FASA | Concours niveau IV (spécial) | 2026 | 1 | K | biologie + culture générale + statistique + spécialité | programme du cycle supérieur |
| ESSEC | Mathématiques générales et spécialisées (ESC Douala) | 2019, 2026 | 2 | D, M | 3 épreuves d'égale importance, 2 h chacune en 2026 (3 h en 2019) : maths générales de Tle ; maths spécialisées (probabilités + maths financières, Tle générale ou commerciale) ; dissertation économique | probabilités, maths financières, analyse de Tle |
| ESSEC | Dissertation économique (ESC et EPA) | 2019, 2026 | 2 | D, M | 2 h en 2026 (3 h en 2019) ; EPA : dissertation + épreuve de spécialité, d'égale importance | actualité économique des entreprises, économie nationale et internationale, histoire économique récente |
| ESSEC | Garoua | 2026 | 1 | M | 2 épreuves de 2 h : épreuve 1 coef 3 (maths ou commentaire de documents selon la filière) + culture générale coef 2 ; écrits 70 % + scolarité | maths, commentaire de documents, culture générale |
| ESSTIC | Culture générale + synthèse de dossier + oral | 2017, 2018, 2025, 2026 | 3 | D, M, C | culture générale 3 h coef 6 ; synthèse d'un dossier d'environ 10 pages 3 h coef 4 ; oral coef 4 ; moyenne ≥ 10 | culture générale, synthèse et rédaction |
| IRIC | Relations internationales, droit, langue | 2019 | 2 | D | masters : relations internationales + droit international (ou commerce international) 3 h ; langue 2 h ; oral | relations internationales, droit international, commerce international |
| ENSTP | Épreuve unique (ingénieurs) | 2014, 2019, 2024 | 4 | C, D, M | une seule épreuve de 4 h d'environ 100 QCM : maths Q1-40, physique Q41-76, chimie Q77-90, culture générale Q91-94, français Q95-97, anglais Q98-100 ; techniciens à Buea : 3 h | logarithmes, exponentielles, trigonométrie, géométrie, inéquations, logique, pourcentages ; mécanique, ondes, électrostatique, magnétisme, gaz ; nucléaire, organique, stœchiométrie, molarité |
| ENSAI | Ngaoundéré (IAA, MIP, CGQ) | 2019, 2026 | 3 | D, M | 2019 : épreuves écrites par filière ; 2026 (CGQ) : étude de dossier seulement | — |
| COLTECH | Bambili | 2019, 2026 | 2 | D, M | paper majeur (selon la filière : maths, chimie, physique, informatique, économie, géographie) + paper mineur | A/L de la filière |
| EMIA | Tronc A (maths) | guides CDA | 2 | C | 3-4 h, sur 20 ; 4 exercices + problème ; niveau Bac+1 | complexes 30 %, analyse 30 %, intégrales 20 %, géométrie et algèbre linéaire 20 % |
| EMIA | Tronc B (culture militaire) | guides CDA | 1 | C | QCM ; puis visite médicale et épreuves sportives | histoire des forces armées, MINDEF, organisation militaire |
| POLICE | Gardiens de la paix | programmes CDA (FR/EN) | 2 | C | rédaction + connaissances générales | niveau CM1-CM2 |
| POLICE | Inspecteurs | programmes CDA | 2 | C | composition française niveau 3e + connaissances générales | institutions, fléaux sociaux, maths de 3e, histoire, géographie, éducation civique |
| POLICE | Officiers et commissaires | programmes CDA | 3 | C | culture générale + droit | thèmes depuis le XXe siècle ; droit constitutionnel, pénal, procédure pénale, droit privé ou public |
| POLICE | Guides (EIP, droit) | CDA | 2 | C | EIP : connaissances générales et français ; dissertation en droit ; manuels en anglais | — |
| GENDARMERIE (hors catalogue) | Culture générale, anglais, dictée | 2003, 2005 | 4 | C | culture générale 2 h (questions ouvertes) ; anglais 3 h (grammaire, vocabulaire, compréhension) ; dictée | — |
| DOUANES (hors catalogue) | Brigadiers | 2013 | 1 | C | dictée + compréhension de texte, 2 h | — |
| IBAF (hors catalogue) | Physique, dessin | 2013-2017 | 5 fiches | W | QCM de 2 h sur 20, programme du Bac C/D/E/F | mécanique, électricité, optique |
| Autres écoles (hors catalogue) | FGI Douala, Mines Maroua, ISTL Bamenda, EGCIM, EGEM | 2019 | 5 | D | FGI : physique + maths 3 h ; Mines Maroua : une épreuve de 5 h sur 100 ; ISTL : majeure 3 h coef 4 + mineure 2 h coef 2, < 5 éliminatoire | — |
| BTS | Toutes spécialités (circulaire) | 2017, 2019, 2026 | 6 | D | ex. Action commerciale (total 22) : épreuve professionnelle de synthèse 6 h coef 5, expression française 3 h coef 3, anglais 3 h coef 3, économie générale 2 h coef 2, économie et organisation de l'entreprise 2 h coef 2, droit 2 h coef 2, outils de gestion 4 h coef 3, informatique 2 h coef 1, rapport de stage coef 1 ; Assurances : total 31 ; programme en 4 semestres et 120 crédits | par spécialité (la circulaire donne la grille de chaque BTS) |
| HND | Ouverture | 2019, 2026 | 1 | D | communiqué d'ouverture seulement ; grille non lue (m30 non OCR) | — |

**Non couverts par ce scan** (aucune épreuve ni arrêté trouvés dans ces sources) : ISSEA, IFORD, UCAC_ICAM, EAMAU,
EAMAC, IIA. Pour ceux-là, seul `concours.md` existant fait foi.

**Contenu présent mais non lu** :
- ENAM et INJS : PDF CDA protégés (payants).
- ENSPT / SUP'PTIC 2026 : la grille n'est pas sur les 2 premières pages de m25/m26.

**Écarts avec `concours.md`** :
- ENS 2026 : épreuve 2 = **culture générale 2 h** coef 2 (et non 3 h).
- FASA 2026 : **maths** au lieu de physique.
- IUT Douala (arrêté 2019) : épreuves de 2 h (fiches WinPlus : maths 3 h).
- ESSEC 2026 : épreuves de 2 h (3 h en 2019).

## Liens des PDF lus

Les listes ci-dessous sont générées depuis les fichiers de travail.

### MINESUP DAUQ (52, base https://minesup.gov.cm/DAUQ/)

- https://minesup.gov.cm/DAUQ/ENSP%202019_1ere%20annee%20cycle%20Ingenieur%20de%20conception.pdf
- https://minesup.gov.cm/DAUQ/ENSP%202019_3emme%20annee%20cycle%20Ingenieur%20de%20conception.pdf
- https://minesup.gov.cm/DAUQ/ENSP%202018_1ere%20annee%20cycle%20ingenieur%20de%20conception_new_fr.pdf
- https://minesup.gov.cm/DAUQ/ENSP%202019_1ere%20annee%20de%20la%20filiere%20Arts%20et%20Humanites%20Numeriques.pdf
- https://minesup.gov.cm/DAUQ/UMa%20ENSP%202019_1ere%20annee%20cycle%20ing%20de%20conception%20et%20architecte_fr.pdf
- https://minesup.gov.cm/DAUQ/UBa%20ENSP%202019_1ere%20annee_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%20UY1%202019_1er%20cycle%20New_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%20UY1%202019_2nd%20cycle%20New_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%20UMa%202019_1er%20cycle%20New_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%20UBa%202019_1ere%20cycle%20New_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%20Bertoua%202019_1er%20cycle%20new_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%202019_Filieres%20scientifiques.pdf
- https://minesup.gov.cm/DAUQ/ENSET%20UDla%202019_1er%20cycle%20et%20du%202nd%20cycle%20New_fr.pdf
- https://minesup.gov.cm/DAUQ/ENSET%20UY1%202019_1er%20cycle%20new_%20fr.pdf
- https://minesup.gov.cm/DAUQ/ENSET%20Kumba%202019_1ere%20annee%201er%20cycle%20new_fr.pdf
- https://minesup.gov.cm/DAUQ/ENSET%20Bambili%202019_1er%20cycle%20new_fr.pdf
- https://minesup.gov.cm/DAUQ/ENSET%20Ebolowa%202019_1ere%20annee%20du%201er%20cycle.pdf
- https://minesup.gov.cm/DAUQ/Concours%20ENSTP%202019_1ere%20annee%20cycle%20Ingenieur_fr.pdf
- https://minesup.gov.cm/DAUQ/Concours%20ENSTP%202019_1ere%20annee%20cycle%20architecte_fr.pdf
- https://minesup.gov.cm/DAUQ/Concours%20ENSTP%202019_1ere%20annee%20cycle%20technicien%20superieur%20annexe%20de%20Buea_fr.pdf
- https://minesup.gov.cm/DAUQ/UDla%20ESSEC%202019_1ere%20annee%20Etude%20Sup%20de%20Commerce_fr.pdf
- https://minesup.gov.cm/DAUQ/UDla%20ESSEC%202019_1ere%20annee%20Etude%20Pro%20Approfondies_fr.pdf
- https://minesup.gov.cm/DAUQ/IUT%20Dla%202019_1ere%20annee%20division%20de%20la%20formation%20initiale_fr.pdf
- https://minesup.gov.cm/DAUQ/IUT%20Douala%202019_Cycle%20BTS.pdf
- https://minesup.gov.cm/DAUQ/IUT%20Fotso%20Victor%202019_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/IUT%20UN%202019_1ere%20annee%20division%20de%20la%20formation%20initaile_fr.pdf
- https://minesup.gov.cm/DAUQ/IUT-Bois%20Mbyo%202019_UYI_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/FASA%20Dschang%202019_1ere%20annee%20ingenieur%20agronome%20et%20forestier_fr.pdf
- https://minesup.gov.cm/DAUQ/FASA%20Ebolowa%202019_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/Concours%20Formation%20M%C3%A9dicale%202019_fr.pdf
- https://minesup.gov.cm/DAUQ/Epreuve%20ecrite%20de%20Examen%20national%20aptitude%20formation%20medicale%2Cpharmaceutique%20et%20odontostomatologique_fr.pdf
- https://minesup.gov.cm/DAUQ/Concours%202018_Examen%20National%20d%27Aptitude%20%C3%A0%20la%20Formation%20M%C3%A9dicale.pdf
- https://minesup.gov.cm/DAUQ/FMSP%20Uds%202019_1ere%20annee%20filiere%20sciences%20biomedicales_fr.pdf
- https://minesup.gov.cm/DAUQ/COLTECH%202019_UBa_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/IRIC%202019_Contentieux%20International_fr.pdf
- https://minesup.gov.cm/DAUQ/IRIC%202019_Marketing%20International_fr.pdf
- https://minesup.gov.cm/DAUQ/ESSTIC%20yd%C3%A92%202017-2018.pdf
- https://minesup.gov.cm/DAUQ/ENSAI%202019_IAA_UN_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/ENSAI%202019_MIP_UN_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/EGEM%202019_Ing%20conception_UN_1ere%20annee.pdf
- https://minesup.gov.cm/DAUQ/UDla%202019_1ere%20annee%20FGI%20formation%20initiale%201_fr.pdf
- https://minesup.gov.cm/DAUQ/Fiche%20concours%20premi%C3%A8re%20ann%C3%A9e%20EGCIM_2019.pdf
- https://minesup.gov.cm/DAUQ/UMa%202019_1ere%20annee%20cycle%20ing%20de%20conception%20de%20la%20Faculte%20des%20mines%20et%20des%20industries%20petrolieres_fr.pdf
- https://minesup.gov.cm/DAUQ/Modalites%20epreuves%20BTS_2017.pdf
- https://minesup.gov.cm/DAUQ/Epreuves%20ecrites%20BTS_2017.pdf
- https://minesup.gov.cm/DAUQ/ouverture%20BTS%202019.pdf
- https://minesup.gov.cm/DAUQ/ouverture%20HND%202019.pdf
- https://minesup.gov.cm/DAUQ/ARRETE%20MINSUP%20PROGRAMME%20BTS%202017.pdf
- https://minesup.gov.cm/DAUQ/Communique%20phase%20ecrite%20BTS%202019_fr.pdf
- https://minesup.gov.cm/DAUQ/Communique%20planing%20concours%20ENSTP%202019.pdf
- https://minesup.gov.cm/DAUQ/UBa%202019_1ere%20annee%20Institut%20Superieur%20de%20Transport%20et%20Logistique_fr.pdf
- https://minesup.gov.cm/DAUQ/ENS%20Maroua%202019_1ere%20annee%20du%201er%20cycle_fr.pdf

### minesup.gov.cm 2024-2026 (lus : m01-m15, m18, m19, m22-m27 ; téléchargés non lus : le reste)

- m01 https://www.minesup.gov.cm/wp-content/uploads/2026/05/ENSPY_L1_SceTech_Yaounde.pdf
- m02 https://www.minesup.gov.cm/wp-content/uploads/2026/05/ENSPY_L1_SceIng_Yaounde.pdf
- m03 https://www.minesup.gov.cm/wp-content/uploads/2026/05/ENSPY_L1_ArtNum_Yaounde.pdf
- m04 https://www.minesup.gov.cm/wp-content/uploads/2026/08/ENSPD_1ere_Annee_Ingenieur-1.pdf
- m05 https://www.minesup.gov.cm/wp-content/uploads/2026/08/ENSP-de-Maroua-2026-2027-1ere-annee-du-cursus-de-formation-dIngenieur-.pdf
- m06 https://www.minesup.gov.cm/wp-content/uploads/2026/06/ENSPB-BAMENDA-premiere-annee.pdf
- m07 https://www.minesup.gov.cm/wp-content/uploads/2026/01/Concours-ENS-Yaounde-1-2026_1er-cycle.pdf
- m08 https://www.minesup.gov.cm/wp-content/uploads/2026/01/Concours-ENS-Maroua-2026_1er-cycle.pdf
- m09 https://www.minesup.gov.cm/wp-content/uploads/2026/01/Concours-ENSET-Douala-2026_1er-et-2nd-cycle.pdf
- m10 https://www.minesup.gov.cm/wp-content/uploads/2026/01/Concours-ENSET-Kumba-2026_1er-cycle.pdf
- m11 https://www.minesup.gov.cm/wp-content/uploads/2026/06/ESC_L1_ESSEC_Douala.pdf
- m12 https://www.minesup.gov.cm/wp-content/uploads/2026/06/EPA_L1_ESSEC_Douala.pdf
- m13 https://www.minesup.gov.cm/wp-content/uploads/2026/06/ESSEC-UNIVERSITE-DE-GAROUA-premiere-annee.pdf
- m14 https://www.minesup.gov.cm/wp-content/uploads/2026/06/IUT-L1-yde-1-Mbalmayo.pdf
- m15 https://www.minesup.gov.cm/wp-content/uploads/2026/06/IUT-NGAOUNDERE-premiere-annee.pdf
- m16 https://www.minesup.gov.cm/wp-content/uploads/2026/04/IUT_UIT_L1_EDEA.pdf
- m17 https://www.minesup.gov.cm/wp-content/uploads/2026/05/IUT-FV_Dschang_Bandjoun.pdf
- m18 https://www.minesup.gov.cm/wp-content/uploads/2026/06/FASA_L1_Dschang_Bafia.pdf
- m19 https://www.minesup.gov.cm/wp-content/uploads/2026/07/Examen_Nationale_Aptitude_Formation_Medicale_Pharmaceutique_Odontostomatologique_Cameroun.pdf
- m20 https://www.minesup.gov.cm/wp-content/uploads/2026/07/FMSP-UDs-2026-2027_1ere-annee-Filiere-Sciences-Biomedicales-.pdf
- m21 https://www.minesup.gov.cm/wp-content/uploads/2026/07/Universite_Garoua_FMSB_L1.pdf
- m22 https://www.minesup.gov.cm/wp-content/uploads/2026/04/esstic.pdf
- m23 https://www.minesup.gov.cm/wp-content/uploads/2026/07/COLTECH-UBa-2026-2027-premiere-annee-.pdf
- m24 https://www.minesup.gov.cm/wp-content/uploads/2026/05/CGQ_ENSAI.pdf
- m25 https://www.minesup.gov.cm/wp-content/uploads/2026/05/SUPPTIC_L1_L2_Yaounde_Buea.pdf
- m26 https://www.minesup.gov.cm/wp-content/uploads/2026/07/CONCOURS-SUPPTIC-IPT_ITT-ALT-FR-2026.pdf
- m27 http://www.minesup.gov.cm/wp-content/uploads/2024/05/Concours-ENSTP_2024_1ere-annee_MEng_Genie-Civil_Genie-Environnement_Topographie-Cadastre_Genie-Rural_fr.pdf
- m28 http://www.minesup.gov.cm/wp-content/uploads/2024/05/Concours-ENSTP_2024_1ere-annee_Techniciens-Superieurs_fr.pdf
- m29 https://www.minesup.gov.cm/wp-content/uploads/2025/12/Communique-ouverture-examen-National-de-BTS-2026.pdf
- m30 https://www.minesup.gov.cm/wp-content/uploads/2025/12/Press-release-launching-HND-exam-2026.pdf
- m31 https://www.minesup.gov.cm/wp-content/uploads/2026/06/ISABEE_L1_Bertoua.pdf
- m32 https://www.minesup.gov.cm/wp-content/uploads/2026/05/EGCIM_L1_NDERE.pdf
- m33 https://www.minesup.gov.cm/wp-content/uploads/2026/04/IUT_L3_DOUALA.pdf

### Cameroon Desk Academy — Google Drive (34 lus ; « protégé » = payant, non ouvert)

- enam_1 https://drive.google.com/file/d/11VGzIai1obQtG3CpS5J6ae_duICyq6Dg (protégé)
- enam_2 https://drive.google.com/file/d/1NIMt551wuHi71W6MVwT5BygbfSWbAQ3m (protégé)
- enam_3 https://drive.google.com/file/d/1GlcUnvW0KiPCk9C6YdGyGKPbcwmrBxzL (protégé)
- enam_4 https://drive.google.com/file/d/1pQAdZILFmTnNv5sbmdeG2DQluzXHTsuL (protégé)
- enam_5 https://drive.google.com/file/d/1dIcrUSTsBLtR832ErDUTK_vqDCxin8VJ (protégé)
- enam_6 https://drive.google.com/file/d/1y5kfqkNpw3rVLrqfZC10nakVb3M9T1si (protégé)
- enam_7 https://drive.google.com/file/d/1LV8hJzy5UHBMc3KhvviBE37yBnHNOG-e (protégé)
- enam_8 https://drive.google.com/file/d/1Isp3AGnMyyRkKQdW4YPhannXD3ryaM2G (protégé)
- injs_1 https://drive.google.com/file/d/1N_-9DFcjmD191c2ejYLttQWcgnTJxHtL (protégé)
- ens_1 https://drive.google.com/file/d/1kcfqRJFLBd1WGzgMOp9ZBX4pJM5_CfGA
- ens_2 https://drive.google.com/file/d/1qPTZ18AAv9ZSuDbnLqk_dGQLWXhsoY4n (protégé)
- ens_3 https://drive.google.com/file/d/1a-E7alaczUo7qDDDudoeprk8WiyEbZdy (protégé)
- ens_4 https://drive.google.com/file/d/1Xp68IYX_i4bixZU3aayeoapTUsYPQo2D (protégé)
- ens_5 https://drive.google.com/file/d/1B-wfOOEQ_6CYkhJEWsxfDNZgauWh9CtF (protégé)
- ens_6 https://drive.google.com/file/d/103ZvefYwFwUVzNVkVOWabWFEjwQX6Pyk (protégé)
- ens_7 https://drive.google.com/file/d/1sR1jyJ4ffx27hIVNpGNiLPyA0EGrfmdY (protégé)
- ens_8 https://drive.google.com/file/d/1eKMkkP7fgp6h47NcpjWmdieefTQ4saqd (protégé)
- ens_9 https://drive.google.com/file/d/1G_Tj33QeIgqeyC7YnNsul6crmDZ3Nfmz (protégé)
- ens_10 https://drive.google.com/file/d/1hS_rUwe_61s4E3UkBKrpELkPvZ-t3DbT (protégé)
- ens_11 https://drive.google.com/file/d/1zu27O3CnVTU7RoEtOQoBE3JU6GdcJBEj (protégé)
- ens_12 https://drive.google.com/file/d/11RCsff0ifjtsOvwijJ1_30jhKnh6T3x7 (protégé)
- ens_13 https://drive.google.com/file/d/14_lnwN4bZ6wgpVw0nTVDnQ6ao4shKgLY (protégé)
- ens_14 https://drive.google.com/file/d/1WW_9xB-6oUbuRPY9uvwFBPUUNZ4m2Sag (protégé)
- ens_15 https://drive.google.com/file/d/1E3DdMSt4xsoi0AlPicbArr1UxLcdSluG (protégé)
- ens_16 https://drive.google.com/file/d/1RiTntzZ-nJNELHZUnmpVTUiZv1bdaYIa (protégé)
- ens_17 https://drive.google.com/file/d/1qvrSUXeGGEoi3f0hKqVffPkjufq4OSd0 (protégé)
- ens_18 https://drive.google.com/file/d/1tXwOdtgPxE09zTkK5iVnFU9zJAQzblfM (protégé)
- ens_19 https://drive.google.com/file/d/1eYtAPFzEfAzzwMk8CwdXO8alNNA_pm5K (protégé)
- ens_20 https://drive.google.com/file/d/1GmKlAiavT1mo29hdWznWGmXbDTt_DKyF (protégé)
- ens_21 https://drive.google.com/file/d/1wBUFNuBAf8EV1ban_KUf0EF9shynwDyX (protégé)
- ens_22 https://drive.google.com/file/d/15XCSAtgOKup_zq4gMhdR9PtvGmQg1SVy (protégé)
- gendarm_prepa_1 https://drive.google.com/file/d/1dZFqAtTvLYItPo5fJnIB7RTQbBch1x-a (protégé)
- gendarm_prepa_2 https://drive.google.com/file/d/1inXS-AmO-Esvw3a49YFYCFikGPJEoYVl (protégé)
- gendarm_prepa_3 https://drive.google.com/file/d/1M-Ozr0eXlMrnn6sAOoOXP67OCYFK5vBC (protégé)
- emia_1 https://drive.google.com/file/d/1RPndF31p3Fvb8lwbjLqpj2JxjxAuXRrG
- emia_2 https://drive.google.com/file/d/1n_F5CkbIwjFbmwSCScj9aWpe9-Y3L3Pw (protégé)
- emia_3 https://drive.google.com/file/d/1AJ3kNYfZq0aKfhJ3GJ0iqXwfay_sjNqL (protégé)
- emia_4 https://drive.google.com/file/d/1FitbIQSL1jwM3h5MLoIhApLS2Hd9V6HG (protégé)
- emia_5 https://drive.google.com/file/d/1SDToM7qC7GcM51JofpTRtxsYkMkrnp3b
- emia_6 https://drive.google.com/file/d/15vBw3zIFqbzz41R-eLjc5K_95VvKQn9p (protégé)
- emia_7 https://drive.google.com/file/d/1OHm57oaCz6BR5daCk9nLCv-hXqn6cZnd
- emia_8 https://drive.google.com/file/d/1cQmO2zTVFrGUum-FxrBx6a1n9e0YYSGa (protégé)
- gendarm_1 https://drive.google.com/file/d/1tlu3me2RavORPIaPGKk6ZOa2Hk5N-92n
- gendarm_2 https://drive.google.com/file/d/1O1duHBQTGzd_io__31rImJcsJTwENTUy
- gendarm_3 https://drive.google.com/file/d/1pZ3W2et72aHjswM10pAPRYGnH5gN_p--
- gendarm_4 https://drive.google.com/file/d/1j_siig7T9k8gU3-CcD7t5PZzM3HaqfzB
- med_1 https://drive.google.com/file/d/10cWH7EVxQNPHB6_KaboIgRy_LTKReeoh
- med_2 https://drive.google.com/file/d/1X2n9ocszIsUUNEljUw-Etd1gxGMDQS2f
- med_3 https://drive.google.com/file/d/1LcUtcvxVFuCYKp9ZePAgNLxYEFKFK1iX
- med_4 https://drive.google.com/file/d/1s8b5s_r4kTKYr3oAIcQIXsByTKdDA4VF
- enstp_1 https://drive.google.com/file/d/1Z1d_r3GjnCCVtlHyaDqboylixk0_6IjN
- enstp_2 https://drive.google.com/file/d/1BoI54_wz1nDHZ4TPR7k8QI1wpPOZyz9i
- enstp_3 https://drive.google.com/file/d/1PrO_3vsx6wrDNX9BHeVehtB1T3XsFGWc
- esstic_1 https://drive.google.com/file/d/1Mn1HlbftjzAFp9vG1gTdZCVLzyLbG8e0
- policeHB1_1 https://drive.google.com/file/d/1TkeESGySIvcriC2KHEGXNYH4H109YAAH
- policeHB2_1 https://drive.google.com/file/d/1i8KzuCli7RqszykagQHST96vlp04m5zo
- policeHB3_1 https://drive.google.com/file/d/1hQ_WStyMmdB-bgG13qs61Hri1AOupLXI
- medEN_1 https://drive.google.com/file/d/1yZj1Xao_7UFPNpb24xFXxoTFv4LDWhTE
- medEN_2 https://drive.google.com/file/d/1LDrqIbswGewg_2eF5ZJf9IApkXT7jC2K
- medEN_3 https://drive.google.com/file/d/1oc2DjjT4t_HMq7Yohq89y-4HJhVcHzqx
- medEN_4 https://drive.google.com/file/d/1-OM9Qi0B46-AfYx4M0xtcjpBmpMoYJXl
- douanes_1 https://drive.google.com/file/d/1lt-wdvNf4u40rKIbzy-TRQ7aC42m6TpG
- policeEIP_1 https://drive.google.com/file/d/1LUqty4eWrSMQ6GmRDSNdKEmx-lkdwrFe
- policeDroit_1 https://drive.google.com/file/d/1YuLya5i6KYkeT15B-kLgbYwnFI_SuWNd
- policeEN_1 https://drive.google.com/file/d/1LCP7o5yH20TtLnqYbNs7UznlCAxhhKZ0
- policeEN_2 https://drive.google.com/file/d/1sLtVT-bpTED0QQ8pEh-cPNCBkwx0fBza
- policeEN_3 https://drive.google.com/file/d/14GTsKGjn8NqTCwJHFcKMeKL-oueK4X5C
- policeEN_4 https://drive.google.com/file/d/1TSzkr9onvJIXmOXpgeEJvoye-SvslPZw
- police_1 https://drive.google.com/file/d/1sUJnHZeiIAy3Svu7mPW8mR4Q6uJTRdv-
- police_2 https://drive.google.com/file/d/12f14mxqj-ufMUUfZpVeqrXNZbTEOGnFm
- police_3 https://drive.google.com/file/d/1_owlimT5zQCS8Srx6vYxNKmA_qFcJdA0
- police_4 https://drive.google.com/file/d/1_3tdd9LDv5nKJtQ1SkevllD_nYmKMs75

### Cameroon Desks — communiqués FASA 2026 (Google Drive)

- https://drive.google.com/file/d/1OixfGf20ACDHd5e-JCbbooKDFoTETJac
- https://drive.google.com/file/d/17m9GhzgPZbBw_ly-LVmCjI2IA_MEw3K1
- https://drive.google.com/file/d/1ey3N0MB0PAiHJq7lRc4R6mNUeqs4W8xs

### WinPlus — fiches publiques (pas de PDF ; 105 pages sujet lues depuis https://winplus.cm/sitemap.xml)

