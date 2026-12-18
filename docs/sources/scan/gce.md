# Scan des sources — groupe « gce » (GCE O/A Level, TVEE)

- **Sources couvertes** : 11 GCE Answers, 12 Cameroon GCE Revision (site), 17 Cameroon GCE Board (camgceb.org), 21 Cameroon Past Questions, 40 chaîne YouTube Cameroon GCE Revision, 41 appli Kawlo (Google Play).
- **Date du scan** : 2026-12-06.
- **Pages visitées** : environ 160 (accueils, rubriques, sitemaps WordPress, 115 articles cameroongcerevision, 11 pages GCE Board, 8 pages gceanswers, 4 pages cameroonpastquestions, 3 pages YouTube, 1 fiche Play Store).
- **PDF lus** : 119 au total.
  - 102 épreuves GCE / TVEE téléchargées sur cameroongcerevision.com. Ce sont des scans : lecture par OCR des 6 premières pages.
  - 12 documents officiels du GCE Board : 3 rapports de correction (« subject reports »), 4 syllabus, 3 épreuves modèles, 2 calendriers.
  - 5 syllabus d'enseignement (Forms 3 à 5 et A Level) hébergés sur cameroongcerevision.
- **Méthode** : curl, API WordPress (`/wp-json/wp/v2/media`) et sitemaps, `pdftotext`, OCR Tesseract (eng). Aucun compte créé, rien payé. Aucun énoncé recopié : structure et notions reformulées.

> Point clé : les **rapports de correction 2023 et 2024 du GCE Board** (O Level 2023, A Level 2023 et 2024) donnent, matière par matière, le nombre de papers, de questions, les choix, les pondérations et souvent les topics par question. C'est la source la plus fiable pour la structure. Le **calendrier officiel de juin 2026** donne la durée de chaque paper.

---

## 1. Les sources une par une

### 17. Cameroon GCE Board — https://camgceb.org/ — **libre, officiel**
- **Liste officielle des matières.**
  - **O Level (21)** : 0505 Accounting, 0510 Biology, 0515 Chemistry, 0520 Commerce, 0525 Economics, 0530 English Language, 0535 Literature in English, 0540 Food and Nutrition, 0545 French, 0546 Special Bilingual Education (SBE) French, 0550 Geography, 0555 Geology, 0560 History, 0562 Citizenship Education, 0565 Human Biology, 0570 Mathematics, 0575 Additional Mathematics, 0580 Physics, 0585 Religious Studies, 0590 Logic, 0595 Computer Science.
  - **A Level (20, plus une nouvelle matière)** : 0705 Accounting, 0710 Biology, 0715 Chemistry, 0725 Economics, 0730 English Language, 0735 Literature in English, 0740 Food Science and Nutrition, 0745 French, 0746 SBE French, 0750 Geography, 0755 Geology, 0760 History, 0765 Pure Mathematics with Mechanics, 0770 Pure Mathematics with Statistics, 0775 Further Mathematics, 0780 Physics, 0785 Religious Studies, 0790 Philosophy, 0795 Computer Science, 0796 ICT. La nouvelle matière est **0736 Cinematic Art** (syllabus et épreuves modèles publiés en octobre 2025, inscrite au calendrier 2026).
  - Il n'y a **pas d'ICT à l'O Level** dans la liste officielle. L'ICT d'O Level apparaît pourtant chez cameroongcerevision : une épreuve pratique « ICT 3 », liée à l'option du 0595. Il n'y a pas non plus de Commerce, de Food & Nutrition ni de Human Biology à l'A Level : on y trouve 0740 Food Science and Nutrition.
- **Règles générales.**
  - **O Level** : tous les Paper 1 sont des QCM de **50 questions à traiter toutes, en 1 h 30**. 18 matières ont 2 papers. Food & Nutrition, SBE French et Computer Science en ont 3 (pratique). Le candidat présente 6 matières au minimum, dont English, French et Mathematics obligatoires, et 11 au maximum (la 11ᵉ doit être Religious Studies).
  - **A Level** : 5 matières au maximum. Le schéma courant est P1 QCM 50 questions en 1 h 30, P2 rédactionnel ou problèmes en 3 h, P3 pratique ou deuxième écrit en 2 h à 3 h.
- **TVEE.**
  - Pages « TVE Intermediate Level » et « TVE Advanced Level » : chaque matière compte de 2 à 3 papers. P1 = QCM (1 h 30). P2 = problèmes ou essai (3 h au plus). P3 = pratique (3 h au plus en IL, 4 h au plus en AL). Le stage fait partie du P3 d'une matière professionnelle.
  - **Intermediate Level (IL)** : de 8 à 11 matières. Les matières professionnelles et apparentées sont obligatoires, ainsi que English, French et Mathematics. Le Mathematics P1 est le même qu'au GCE O Level, le P2 a des sections industrielle et commerciale.
  - **Advanced Level (AL)** : de 6 à 8 matières.
  - Les pages donnent la liste complète des spécialités et de leurs codes de matières (voir § 3).
- **Downloads et uploads** (listés par l'API media, 387 PDF).
  - Un peu plus de 300 PDF sont des listes de résultats, des centres ou des décisions administratives.
  - Les PDF utiles sont les syllabus 0550 Geography (revu 2022), 0730 English Language (revu), 0590 Logic (revu) et 0736 Cinematic Art. S'y ajoutent les **Subject Reports** OL 2023, AL 2023 et AL 2024 (133, 269 et 334 pages), les épreuves modèles 0736 P1/P2 et **0580 Physics P2 nouveau format (mars 2026)**, ainsi que les calendriers 2024 et 2026 (GCE, TVEE, pratiques).
- **Page « Past Questions and Others » : vide.** Le Board ne publie pas d'annales, sauf les épreuves modèles.

### 12. Cameroon GCE Revision — https://cameroongcerevision.com/ — **libre** (PDF visibles, intégrés via Google Docs viewer ; un lien « login » existe mais n'est pas requis)
- Site WordPress : **5 529 articles** (sitemaps) et 3 554 pièces jointes.
  - Environ 680 articles portent sur la Zambie, l'Ouganda et la Tanzanie (ECZ, UNEB, NECTA) : hors périmètre.
  - Environ 960 articles sont des **mocks** régionaux (North West, South West, Littoral, West, BAEBOC, Bamenda Archdiocese…) de 2022 à 2026, avec des guides de correction.
  - On y trouve aussi des notes de cours par Form (Form 1 à 5 : chemistry, history, citizenship…), des progression sheets et des syllabus.
  - Quelques « probatoire / bac blanc régional » sont présents : à signaler au groupe concerné.
- **Annales officielles GCE (session de juin)**, par niveau, matière et années repérées :
  - O Level :
    - Mathematics 2004 à 2026 ; Physics 2000 à 2026 ; French 2006 à 2026 ; Geography 2007 à 2026.
    - English Language 2008 à 2026 ; Chemistry 2009 et 2017 à 2026 ; Economics 2007 à 2026 (avec des trous).
    - Additional Maths 2015 à 2026 ; Human Biology 2015 à 2026 ; Biology 2015 à 2026.
    - Computer Science 2012 à 2026 ; Citizenship 2017 à 2026 ; Literature 2017 à 2026 ; History 2018 à 2026.
    - Commerce 2019 à 2026 ; Food & Nutrition 2020 à 2026 ; Religious Studies 2014 à 2026 ; Logic 2017 à 2024 ; Geology 2023 à 2026.
    - Accounting : mocks seulement.
    - Beaucoup d'articles anciens n'indiquent pas le niveau : Biology, Chemistry et Economics 2000 à 2019, Physics 2000 à 2019.
  - A Level :
    - Further Maths 2000 à 2026 ; Physics 2001 à 2026 ; Chemistry 2006 à 2026 ; Computer Science 2010 à 2026 ; ICT 2010 à 2026.
    - Pure Maths Mechanics/Statistics 2015 à 2026 ; Food Science 2015 à 2026 ; Philosophy 2015 à 2026 ; Geography 2018 à 2026.
    - Biology 2014 et 2019 à 2026 ; Economics 2020 à 2026 ; History 2014 et 2020 à 2026 ; Literature 2019 à 2026 ; French 2019 à 2026.
    - English Language 2017 à 2026 ; Geology 2017 à 2026 ; Religious Studies 2018 à 2025.
    - Accounting : surtout des épreuves TVEE (Financial / Cost & Management / Corporate Accounting).
  - **TVEE** : **533 articles « Intermediate Level »** (2020 à 2026, en hausse chaque année : 34 en 2021, 88 en 2026).
    - Spécialités commerciales : OHADA Financial Accounting, Office Practice, Digital Marketing, Food Nutrition & Health, Family Life Education…
    - Spécialités industrielles : Electrical Machines, Electronic Circuits, Engineering Science, Engineering Drawing, Building Construction, Refrigeration, Carpentry, Plumbing…
    - Matières communes : Mathematics, Business Mathematics, Entrepreneurship, Law and Government…
    - Environ 250 articles TVEE Advanced Level : Building Construction, Chassis Systems, Automatic Control, Commerce & Finance, Business Management, Information Processing, Corporate Accounting, etc.
  - **Syllabus** : A Level Maths 765/770, Additional Maths Forms 4 à 5, Biology Forms 3 à 5, Geography Forms 3 à 5, Economics second cycle, Commerce Forms 3/4/5, Chemistry LSS/USS, Computer Science, ICT, Food Science, Physics 580, French 545. Ce sont les **seules sources pour FORM_3 à LOWER_6**.
- **Défauts constatés.**
  - « A Level June 2025 English Language 1 » contient en réalité **0735 Literature in English 1** (même fichier).
  - « A Level June 2024 Geography 1 » contient en réalité **0755 Geology 1**.
  - « O Level 2025 Literature in Logic » est un intitulé fautif.
  - L'article « O Level 2025 History 2 » ne contient pas de PDF.
  - Deux articles « practicals » sont des décisions de centres et non des épreuves.

### 11. GCE Answers — https://gceanswers.com/library/past-questions — **catalogue vide (factice)**
- Le site est une application Next.js (forum, « Gaexa App »). La bibliothèque propose des grilles O-Level (21 matières, même liste que le Board), A-Level et TVEE IL/AL (spécialités avec codes), puis une page par année.
- Chaque fiche année ne contient que des entrées « **Demo Past Questions — … Sample 1/2** ». Les 2 PDF testés (O Level Accounting 2025) sont **hors sujet** : un livret de phonétique anglaise et un module « Number Bases » de Primary 5.
- Rien d'exploitable pour l'instant. À revérifier plus tard.

### 21. Cameroon Past Questions — https://cameroonpastquestions.com/ — **payant** (500 XAF une fois, paiement Mobile Money via Fapshi, compte requis)
- En accès libre : des guides par examen (GCE O Level, GCE A Level, GCE Technical TVEE, BAC, BEPC, concours, Université de Buea et de Bamenda), avec historique, structure générale, notation et calendrier. Ces guides n'apportent rien de plus que le site du Board.
- Les annales sont derrière le paiement : non consultées.

### 40. Chaîne YouTube Cameroon GCE Revision — https://www.youtube.com/@cameroongcerevision — **handle introuvable (404)**
- La chaîne réelle est `@cameroongcerevision9220` (« GCE REVISION (KAWLO) », environ 2 000 abonnés, **34 vidéos**).
- Sujets visibles :
  - corrections de Maths GCE (2007, 2008, 2016) ; « curve sketching using table of variation » ;
  - corrections d'ICT A Level 2016 et 2021 Paper 3 (tâches jour 1 et 2, HTML, tableur, base de données) ;
  - O Level 2021 Computer Science Paper 3 (tâches 1 à 3) ;
  - tutoriels d'usage de l'appli Kawlo (téléchargement d'annales hors ligne, forum).

### 41. Kawlo — https://play.google.com/store/apps/details?id=com.kawlo — **appli (non installée)**
- Description : partenaire de révision pour GCE (O et A Level), ECZ, UNEB et NECTA.
- Contenu annoncé : « 300+ past questions », guides de réponses vérifiés, quiz avec correction immédiate, assistant IA (« Kawlo Bot »), forum, notes, mode hors ligne, défi hebdomadaire.
- Achats intégrés ; publicité pour obtenir des questions supplémentaires au bot.
- Même éditeur que cameroongcerevision.com.

---

## 2. Structures officielles par matière (Board + épreuves lues)

Légende : QCM = 50 questions à 4 options (A–D) toutes obligatoires, lecture optique. Durées tirées du calendrier officiel de juin 2026, confirmées par les épreuves 2025.

### GCE O Level (GCE_O, classe FORM_5)

| Matière (code) | P1 | P2 | P3 | Pondération |
|---|---|---|---|---|
| Accounting 0505 | QCM 1 h 30 | 3 h : section A OHADA (3 questions sur 5), section B IAS/IFRS (2 sur 3), 20 pts chacune | — | 40/60 |
| Biology 0510 | QCM en 6 blocs : 7 simples, 13 sur schémas, 5 à réponses multiples, 5 assertion-raison, 10 de vocabulaire, 10 sur expériences | 2 h 30 : 7 questions rédactionnelles ; section A = 3 obligatoires, section B = 2 au choix sur 4 | — | 40/60 |
| Chemistry 0515 | QCM (30 % connaissance, 40 % compréhension, 19 % application, 11 % analyse) | 2 h 30 : 10 questions en 3 sections ; A = structurées obligatoires, B = 2 « alternative to practical » obligatoires, C = au choix | — | 40/60 |
| Commerce 0520 | QCM | 2 h 30 : 4 questions sur 6, sur 20 pts | — | 40/60 |
| Economics 0525 | QCM | 2 h 30 : 5 questions sur 8, sur 20 pts (« seules les 5 premières sont corrigées ») | — | 40/60 |
| English Language 0530 | QCM : listening, reading comprehension, grammar, vocabulary | 2 h : section A directed writing (tâche imposée : discours, lettre, article), section B composition (1 sujet sur 8 : narration, description, débat, proverbe) | — | — |
| Literature in English 0535 | QCM en 4 sections : drama (Macbeth), littérature africaine, poésie, prose | 2 h 30 : 4 questions, une par section A/B/C/D | — | — |
| Food & Nutrition 0540 | QCM | 2 h 30 : 4 questions sur 6 | pratique : 2 tâches obligatoires (cuisine, test d'aliments) | — |
| French 0545 | QCM : grammaire, vocabulaire, compréhension | 2 h : Q1 traduction anglais → français, Q2 rédaction (1 sujet sur 3 : lettre, narration) | — | 40/60 |
| SBE French 0546 | QCM | écrit | oral / pratique | — |
| Geography 0550 | QCM : 5 map skills, 23 physique, 22 humaine ; jamais d'étude de cas sauf Cameroun | 2 h 30 : 7 questions, en traiter 4 (une par section) ; lecture de carte obligatoire (25 %) | — | 35/65 |
| Geology 0555 | QCM | 2 h 30 : 7 questions, 5 à traiter (2 en section A, 2 en section B, Q7 obligatoire = évaluation en établissement) | — | — |
| History 0560 | QCM | 2 h 30 : environ 11 questions ; Q1 de type stimulus/document (2 variantes) | — | — |
| Citizenship 0562 | QCM, 12 topics | 2 h 30 : partie 1 obligatoire puis 1 question dans chacune des sections A (citoyen, groupe, communauté), B (vie politique et économique au Cameroun) et C (valeurs universelles) | — | — |
| Human Biology 0565 | QCM | 2 h 30 : 9 questions ; 3 sur 5 en section A (anatomie, physiologie), 2 sur 4 en section B | — | 40/60 |
| Mathematics 0570 | QCM | 2 h 30 : section A = 10 questions structurées obligatoires (40 pts), section B = 4 problèmes obligatoires (60 pts) | — | 40/60 |
| Additional Maths 0575 | QCM de pure maths | 2 h 30 : section A pure maths, 8 questions obligatoires, puis section B (Mechanics) OU section C (Statistics & Probability), 2 questions sur 3 | — | 40/60 |
| Physics 0580 | QCM | 2 h 30 : section I = 6 à 7 questions courtes obligatoires (environ 1 h 30) ; section II = 3 questions à alternative (« EITHER a,b,c OR d,e,f ») dont une description d'expérience notée 8 pts. Nouveau format, modèle publié en mars 2026 | — | 40/60 |
| Religious Studies 0585 | QCM (éthique, sexualité, amitié, mariage ; Bible ; Islam) | 2 h : 4 questions, 2 dans chacune de 2 sections choisies (Ancien Testament, Nouveau Testament, Islam, Religion traditionnelle africaine) | — | — |
| Logic 0590 | QCM : 40 % connaissance, 30 % compréhension, 20 % application, 10 % niveau supérieur | 2 h 30 : section A structurée (3 obligatoires) + section B résolution de problèmes (2 sur 3), sur 20 pts | — | 40/60 |
| Computer Science 0595 | QCM | 2 h : 5 questions sur 6 à 8 | 2 h 30 : pratique (traitement de texte, tableur, programme C ou Pascal) | — |

### GCE A Level (GCE_A, classe LOWER_6 et Upper Sixth)

| Matière (code) | P1 (1 h 30) | P2 | P3 | Pondération |
|---|---|---|---|---|
| Accounting 0705 | QCM : 25 Financial, 10 Cost & Management, 15 Company Accounting & Taxation | 3 h : Cost (2 sur 3) + Management Accounting (3 obligatoires), 20 pts chacune | 3 h : Financial (3 sur 4) + Company Accounting & Taxation (2 sur 3) | 30/30/40 |
| Biology 0710 | QCM | 3 h : 5 questions sur 8, sur 20 pts | pratique | — |
| Chemistry 0715 | QCM : 36 à réponse unique, 9 à sélection multiple, 5 assertion-raison ; 44 % physique et générale, 28 % inorganique, 28 % organique | 3 h : 6 questions obligatoires sur 20 pts (sections physique/générale, inorganique, organique) | pratique | 30/—/— |
| Economics 0725 | QCM : 30 questions 1 étoile, 15 à 2 étoiles, 5 à 3 étoiles | 3 h : 8 essais, en traiter 5 (au moins 2 en micro et 2 en macro) | 1 h 45 : 3 questions sur 5, à partir de données (extraits, tableaux) | 30/40/30 |
| English Language 0730 (syllabus revu) | QCM : reading 10 questions (35 min), speech work 10 (15 min), grammar 20 (25 min), vocabulary 10 (15 min) | 2 h 15 : composition + textes prescrits + écriture créative (1 sujet par section) | 2 h 15 : summary writing, text reconstruction, editing, tout obligatoire ; P3 obligatoire depuis 2025 | — |
| Literature 0735 | QCM : 10 questions de notions littéraires + 4 par œuvre | 3 h : 4 essais, un en drama, un en prose, un en poésie, plus un 4ᵉ sur une autre œuvre ; 2 sujets par œuvre | 3 h : 2 questions de contexte (drama) + appréciation de prose ou de poésie, tout obligatoire | — |
| Food Science 0740 | QCM (35 %) | 3 h, rédactionnel : 4 questions, une par section (40 %) | pratique : test d'aliments + cuisine | 35/40/25 |
| French 0745 | QCM : littérature, stylistique, grammaire | 3 h, littérature : 3 questions, une par section (poésie, théâtre, roman) sur des œuvres au programme | 3 h : 1 dissertation + traduction obligatoire | — |
| SBE French 0746 | QCM | littérature / EPS / éducation civique et morale | oral | — |
| Geography 0750 | QCM | 3 h : 7 questions, 4 à traiter (au moins une par section) ; chaque question finit par une partie sur le Cameroun | 3 h 15 : 3 questions obligatoires (carte topographique au 1/50 000, données statistiques, travail de terrain) | — |
| Geology 0755 | QCM (30 %) | 3 h : 4 essais sur 6, sur 25 pts (35 %) | 3 h : 5 questions pratiques obligatoires (25 %) + terrain et évaluation en établissement (10 %) | 30/35/25/10 |
| History 0760 | QCM : histoire du Cameroun | 3 h, Cameroun : 4 questions, au moins une par période (1800–1922, 1922–1961, 1961 à nos jours) | 3 h : 4 questions, une par section (Afrique 1800–1945, Afrique depuis 1945, révolutions et diplomatie mondiales 1700–1919, monde depuis 1919) | — |
| Pure Maths with Mechanics 0765 | QCM : 35 pure maths + 15 mécanique et probabilités | 3 h : 10 questions de pure maths obligatoires (commun avec 0770) | 3 h : 8 questions de mécanique et probabilités obligatoires | 20/40/40 |
| Pure Maths with Statistics 0770 | QCM : 35 pure maths + 15 statistiques | 3 h : identique au 0765 | 3 h : 8 questions de statistiques obligatoires | 20/40/40 |
| Further Maths 0775 | QCM ; formulaire du Board autorisé | 3 h : 10 questions obligatoires | 2 h 30 : questions obligatoires (équations différentielles, mécanique) | — |
| Physics 0780 | QCM : section I (35 questions) + section II | 3 h : questions obligatoires + options (2 sur 4, sujets appliqués : énergie, semi-conducteurs, physique médicale) | 2 h 30 : pratique + évaluation en établissement | — |
| Religious Studies 0785 | QCM (50 questions ; Ancien Testament, judaïsme, religions du monde, Islam) | 3 h : 18 questions en 3 sections (Ancien Testament, Islam, Religion traditionnelle africaine) ; en traiter 4 dans une seule section, sur 25 pts | 3 h : 3 sections (Luc, Jean, Actes et 1 Corinthiens) ; 4 questions dans une seule section, sur 25 pts | — |
| Philosophy 0790 | QCM : logique, histoire de la philosophie, philosophie africaine | 3 h : 4 essais (au moins un par section) | 3 h : 4 questions (2 en logique, 2 en philosophie systématique) ; textes et logique formelle | — |
| Computer Science 0795 | QCM | 2 h 30 : 6 questions sur 8 | 2 h, pratique : section A base de données (entité-association, SQL), section B développement de programme (Pascal ou C) | — |
| ICT 0796 | QCM (30 %) | 2 h 30 : 6 questions sur 8 (40 %) | 2 h, pratique (30 %) : base de données, tableur, HTML | 30/40/30 |
| Cinematic Art 0736 (nouveau) | QCM sur 5 modules (20 %) | 2 h : section A = question de contexte obligatoire, section B = 1 essai sur 3 | pratique : stage ou sortie, court-métrage de 3 à 5 min, manipulation caméra et montage | — |

### TVEE (GCE_TVEE)
- **Schéma officiel** : P1 QCM 1 h 30, P2 problèmes ou essai de 3 h au plus, P3 pratique (3 h au plus en IL, 4 h au plus en AL).
- **Épreuves IL 2024 lues** :
  - Mathematics P2 : 2 h 30 ; section A = 15 questions structurées obligatoires, section B = 4 sur 6, avec des contextes métier.
  - OHADA Financial Accounting P2 : 5 questions sur 8.
  - Electrical Machines P2 : 3 sections (magnétisme et électromagnétisme 2 sur 3 à 10 pts, machines statiques 2 sur 3 à 10 pts, machines tournantes 2 sur 3 à 30 pts).
  - Engineering Science P2 : 2 h 30, 6 questions au choix.
  - Food Nutrition & Health P2 : 3 h ; section A = 3 questions au choix, section B = 1 étude de cas.
  - Office Practice P1 : QCM de 50 questions, 1 h 30.
- **Épreuves AL lues** :
  - Business Mathematics P2 (2025) : 3 h, 5 questions sur 8.
  - Commerce & Finance P2 (2025) : 3 h, 5 sur 6.
  - Information Processing P2 (2025) : 3 h, 4 sur 5.
  - Cost & Management Accounting P2 (2024) : 5 questions sur 20 pts.
  - Financial Accounting P1 (2024) : QCM de 50 questions, 1 h 30 ; sections OHADA, IFRS et comptabilité assistée par ordinateur (tableur).

---

## 3. Tableau de couverture

Les années indiquées sont celles des PDF lus ; les plages entre parenthèses sont celles du catalogue disponible chez cameroongcerevision (CGR).

| code examen | matière | années | nb PDF lus | source(s) | structure | notions évaluées |
|---|---|---|---|---|---|---|
| GCE_O | Mathematics 0570 | 2025 (2004–2026) | 2 + rapport | CGR, Board | P1 QCM 50 en 1 h 30 ; P2 2 h 30, A 10 courtes + B 4 longues, tout obligatoire | ensembles, applications et fonctions, nombres (LCM, racines, forme standard), pourcentages et intérêts, matrices, vecteurs et bearings, Pythagore, quadrilatère inscrit et angles, suites géométriques, probabilités simples, graphes et réseaux, problèmes de coût et de mélange |
| GCE_O | Additional Maths 0575 | 2025 (2015–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 A pure (8 obligatoires) + B mécanique ou C stats (2 sur 3) | polynômes (factor/remainder), équations du second degré (somme et produit des racines), inégalités, trigonométrie (valeurs exactes, identités), droites et distance point-droite, combinatoire, lois de composition modulo n, programmation linéaire, vecteurs (droites), dérivation et taux de variation liés, cinématique de deux particules, statistiques |
| GCE_O | Physics 0580 | 2025 (2000–2026) + modèle 2026 | 3 + rapport | CGR, Board | P1 QCM ; P2 2 h 30, I courtes obligatoires, II alternatives EITHER/OR avec description d'expérience | mesures et instruments, transfert de chaleur, propriété thermométrique, semi-conducteurs (dopage), radioactivité et demi-vie, magnétisme et transformateurs, moments et équilibre, électrostatique, charge et courant, énergie et rendement (hydroélectricité), réfraction et réflexion totale, ondes et résonance, mouvement (accélération, g), quantité de mouvement, lois de Newton, Hooke, réseaux de résistances, électroaimant |
| GCE_O | Chemistry 0515 | 2025 (2009, 2017–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 10 questions, A, B (alternative to practical), C | isotopes et masse atomique, halogènes (préparation du chlore, déplacement), oxydoréduction et nombres d'oxydation, chimie organique (isomérie, tests), sols et engrais azotés (pH, NPK), analyse de sels (tests de flamme, ions), énergétique (exothermique), conductivité, acides et pH |
| GCE_O | Biology 0510 | 2025 (2015–2026) | 2 + rapport | CGR, Board | P1 QCM en 6 blocs ; P2 3 obligatoires + 2 sur 4 | reproduction (pollinisation, dispersion, protection de l'embryon), pollution de l'eau et de l'air, feux de brousse, transpiration et potomètre, œil et vision, digestion des protéines et iléon, surfaces respiratoires, respiration (expérience), rein et néphron, chaîne alimentaire (transfert de 10 %), adaptations du poisson et de l'oiseau |
| GCE_O | Human Biology 0565 | 2025 (2015–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 3 sur 5 (anatomie-physiologie) + 2 sur 4 | squelette, moelle épinière (schéma), nutrition, circulation (schéma, cœur, veines), appareil reproducteur féminin, placenta et contraception, hormones, alvéoles, respiration aérobie et anaérobie, maladies |
| GCE_O | Computer Science 0595 | 2025 (2012–2026) | 3 | CGR | P1 QCM ; P2 2 h, 5 sur 6 à 8 ; P3 2 h 30 pratique | santé et ergonomie, matériel réseau, système d'exploitation, cloud computing, algorithmes (pseudo-code, conditions), types d'erreurs, mémoire RAM/ROM, organisation des fichiers, modem et conversion du signal, sécurité ; P3 : traitement de texte, tableur, petit programme C ou Pascal |
| GCE_O | ICT (pratique) | 2025 | 1 | CGR | « ICT 3 », 1 h 30, tâches obligatoires | tableur (formules, recopie, format monétaire, ligne répétée à l'impression, renvoi à la ligne), en-tête et bannière de document |
| GCE_O | English Language 0530 | 2025 (2008–2026) | 2 + rapport | CGR, Board | P1 QCM (listening, reading, grammar, vocabulary) ; P2 2 h, directed writing + composition | compréhension orale et écrite, accords et prépositions, vocabulaire en contexte ; écriture dirigée (discours, lettre) ; composition (description d'événement culturel, récit, proverbe, débat : internat ou externat, employés de maison) |
| GCE_O | Literature in English 0535 | 2025 (2017–2026) | 2 + rapport | CGR, Board | P1 QCM en 4 sections ; P2 4 questions, une par section | Macbeth (personnages, citations, apartés), roman africain, poésie, prose (traits de caractère et rôle d'un personnage), procédés dramatiques |
| GCE_O | French 0545 | 2025 (2006–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 2 h, traduction + rédaction | lexique de la famille, prépositions, accords et adjectifs, pronoms (en, y, le), interrogatifs ; rédaction (lettre à un ami, récit : arrestation d'un voleur, dépendance au téléphone) |
| GCE_O | Economics 0525 | 2025 (2007–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 5 sur 8 | demande et offre, élasticité-prix et ses usages, équilibre et prix plancher, coûts fixes et variables, économies d'échelle, intégration horizontale, restrictions commerciales, BEAC et banques, multiplicateur de crédit, impôt et revenu, population (mortalité infantile), économie de marché, sociétés et capital |
| GCE_O | Commerce 0520 | 2025 (2019–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 2 h 30, 4 sur 6 | importations visibles et invisibles, assurance et réassurance, entrepôts (localisation), formes d'entreprise et financement, factures et notes de crédit, chaînes de distribution, publicité collective, transport maritime, rotation des stocks, banque (comptes rémunérés), protection du consommateur |
| GCE_O | Accounting 0505 | mocks seulement (rapport 2023) | rapport | Board | P1 QCM ; P2 3 h, OHADA 3 sur 5 + IAS 2 sur 3 | amortissements, méthodes d'évaluation des stocks, rapprochement bancaire, paie, achats et ventes, états financiers de l'entrepreneur individuel, associations à but non lucratif, comptes de contrôle |
| GCE_O | Geography 0550 | 2025 (2007–2026) | 2 + syllabus + rapport | CGR, Board | P1 QCM (5 cartes, 23 physique, 22 humaine) ; P2 4 questions, une par section, carte obligatoire | forme de la Terre (preuves), courants océaniques, forêts, roches, réseaux hydrographiques, développement durable, sous-développement (indicateurs), carte muette du Cameroun, lecture de carte topographique (symboles), climat |
| GCE_O | Geology 0555 | 2025 (2023–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 2 de A + 2 de B + Q7 obligatoire | système solaire, structure de la Terre et ondes sismiques, rivières (érosion, transport), failles et plis, magma et formes intrusives et extrusives, altération physique et chimique, classification des roches ignées, géologie structurale, stratification |
| GCE_O | History 0560 | 2025 (2018–2026) | 1 + rapport | CGR, Board | P1 QCM ; P2 environ 11 questions, Q1 sur documents | colonisation allemande, mandat et tutelle, plébiscite de 1961, autonomie du Southern Cameroons, UPC et élections de 1956, réunification, institutions du West Cameroon, projets économiques d'Ahidjo (HEVECAM), référendum de 1972 |
| GCE_O | Citizenship 0562 | 2025 (2017–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 partie obligatoire + 1 question par section A, B, C | organisation administrative (régions, départements), Constitution de 1996, Parlement et Président, symboles nationaux (hymne, armoiries), corruption et fraude aux examens, drogue, délinquance, nationalité, sécurité routière, environnement naturel, fléaux sociaux, droits de l'homme, économie régionale (cacao) |
| GCE_O | Food & Nutrition 0540 | 2025 (2020–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 4 sur 6 ; P3 pratique | nutriments (calcium, phosphore, vitamine K et coagulation), malnutrition protéino-énergétique, acides gras saturés, hygiène personnelle, conservation des aliments, transformation primaire, économie d'énergie à la cuisine, gestion du temps, poissons |
| GCE_O | Religious Studies 0585 | 2025 (2014–2026) | 2 | CGR | P1 QCM ; P2 2 h, 2 questions dans chacune de 2 sections | conscience morale, amitié, sexualité et déviances, mariage, naissance de Samuel, entrée de Jésus au Temple, Écritures en Islam, vie de Muhammad |
| GCE_O | Logic 0590 | 2024 (2017–2024) | 2 + syllabus + rapport | CGR, Board | P1 QCM ; P2 3 structurées + 2 sur 3 | termes (contradictoires, relatifs), division logique, propositions catégoriques (A, E, I, O, voyelles), oppositions (contrariété, subcontrariété), inférences immédiates (conversion, inversion), syllogisme (moyen terme, mineur), diagrammes de Venn, langage figuré |
| GCE_O | SBE French 0546 | catalogue (2024) | 0 | Board, CGR | 3 papers (QCM, écrit, oral) | non lu |
| GCE_A | Pure Maths with Mechanics 0765 | 2023, 2024, 2025 | 5 + syllabus + rapport | CGR, Board | P1 35 + 15 QCM ; P2 10 obligatoires ; P3 8 obligatoires | relations d'équivalence, polynômes, logarithmes, complexes (module, argument), trigonométrie, dérivation, intégration (substitution, parties), équations différentielles, suites arithmétiques, fonctions périodiques, logique (propositions), matrices et transformations, droites et plans dans l'espace, analyse numérique (racine dans un intervalle) ; P3 : vecteur-position, plan incliné et frottement, chocs, projectiles, échelle en équilibre, puissance, probabilités |
| GCE_A | Pure Maths with Statistics 0770 | 2025 | 3 + rapport | CGR, Board | P1 35 + 15 QCM ; P2 identique au 0765 ; P3 8 obligatoires | P3 : événements et probabilités, données groupées (moyenne, écart-type), variable aléatoire discrète, densité de probabilité, binomiale, tests d'hypothèse, régression et corrélation |
| GCE_A | Further Maths 0775 | 2025 (2000–2026) | 3 + rapport | CGR, Board | P1 QCM (formulaire autorisé) ; P2 3 h, 10 obligatoires ; P3 2 h 30 | complexes (conjugué, équations), facteur intégrant, valeur efficace, coordonnées polaires, coniques (parabole), asymptotes, déterminants, séries de Taylor, structures (groupes de matrices), suites définies par récurrence, courbes paramétrées ; P3 : mouvement harmonique simple, puissance et résistance, chocs, mouvement sur une courbe polaire, pendule composé |
| GCE_A | Physics 0780 | 2024, 2025 (2001–2026) | 3 + rapport | CGR, Board | P1 QCM (section I de 35 questions) ; P2 3 h, obligatoires + options ; P3 pratique 2 h 30 | unités et dimensions, thermométrie, circuits et f.é.m., effet photoélectrique, circuit RLC, loi de Coulomb, charge spécifique d'un ion, calorimétrie (vapeur et glace), lois de Kirchhoff, gaz parfaits et théorie cinétique, atmosphère (pression et altitude) ; options : crise énergétique, semi-conducteurs, physique médicale (cœur, radiations) ; P3 : tracé de graphe, pente et signification, schéma du montage |
| GCE_A | Chemistry 0715 | 2025 (2006–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 3 h, 6 obligatoires sur 20 pts | oxydoréduction et dosage au KMnO₄, énergies de liaison, état solide et cristaux, Le Chatelier, expérience de Rutherford, demi-vie, théorie des collisions, forme des molécules (VSEPR), pression de vapeur (Raoult), solutions tampon (Ka), période 3, métaux de transition et complexes, cinétique (ordre, unités de k), nomenclature IUPAC, isomérie |
| GCE_A | Biology 0710 | 2025 (2014–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 3 h, 5 sur 8 ; P3 pratique | ADN (Watson-Crick) et chromatine, glucides de réserve, feuille de maïs (plante en C4) et photosynthèse, pigments, transport des gaz respiratoires, cycle cardiaque et hormones, influx nerveux et synapse, homéostasie et hormones, diurèse, génétique (crossing-over, gènes liés), écologie (pression touristique sur la côte), thermorégulation, Hardy-Weinberg |
| GCE_A | Computer Science 0795 | 2025 (2010–2026) | 3 + rapport | CGR, Board | P1 QCM ; P2 2 h 30, 6 sur 8 ; P3 2 h, base de données + programme | ordonnancement (préemptif, round robin), compilateurs et traduction, sémantique, normalisation (3NF), relations, cycle de développement des systèmes, tables de hachage (sondage linéaire), crime informatique ; P3 : diagramme entité-association, requêtes SQL, SGBD, programme Pascal ou C (tableaux 2D, sous-programmes, générateur pseudo-aléatoire) |
| GCE_A | ICT 0796 | 2025 (2010–2026) | 3 + rapport | CGR, Board, YouTube | P1 QCM ; P2 2 h 30, 6 sur 8 ; P3 2 h, tâches | stockage, extensions de fichiers, transmission série, carte mère et bus, réseaux (concentrateur, topologies), paradigmes de programmation, basculement vers un nouveau système, gestion de projet (prédécesseurs, durée), validation et vérification, malware, e-commerce, cybersécurité, bases de données ; P3 : tables, tableur (fonctions MIN…), HTML |
| GCE_A | Economics 0725 | 2025 (2020–2026) | 3 + rapport | CGR, Board | P1 QCM ; P2 3 h, 5 sur 8 ; P3 1 h 45, 3 sur 5 sur données | rareté, systèmes économiques, élasticités, biens Giffen, coûts, prix prédateurs, cartels, intégration horizontale, émission d'actions, concurrence monopolistique, politique monétaire expansionniste, dette publique, économie positive et normative, marché du riz, comptabilité nationale |
| GCE_A | English Language 0730 | 2025 (2017–2026) | 2 + syllabus + rapport | CGR, Board | P1 QCM (4 blocs) ; P2 composition + textes prescrits ; P3 résumé, reconstruction, correction | figures de style (répétition), discours rapporté, pronoms démonstratifs ; composition (lettre, récit) ; textes prescrits (décadence morale, héroïsme, notes brèves) ; résumé (thème : vaccination), reconstruction de texte, correction d'erreurs |
| GCE_A | Literature in English 0735 | 2025 (2019–2026) | 3 + rapport | CGR, Board | P1 QCM ; P2 3 h, 4 essais ; P3 3 h, contexte + appréciation | Coriolanus, A Dance of the Forests (Soyinka), And Palm-Wine Will Flow (Butake : symbolisme), Nineteen Eighty-Four, The Lady with a Beard (Alobwed'Epie), Chaucer (satire), Keats (romantisme, paysage), poésie africaine et oralité ; appréciation de prose |
| GCE_A | French 0745 | 2025 (2019–2026) | 3 + rapport | CGR, Board | P1 QCM ; P2 3 h, littérature, une question par section ; P3 3 h, dissertation + traduction | figures de style, procédés (atténuation), sens et versification, grammaire (accords, temps) ; œuvres : Baudelaire, Marivaux, Césaire, Hugo, Nkoa Atenga, Francis Bebey ; dissertation de société (violences conjugales) |
| GCE_A | Food Science 0740 | 2025 (2015–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 3 h, 4 questions, une par section ; P3 pratique | cellule, panification, brasserie et maltage, HACCP et contrôle qualité, raffinage des huiles, traitement de l'eau, tests d'aliments, apports recommandés (RDA), glucides, maladies d'origine alimentaire, céréales et légumineuses, malnutrition protéino-énergétique |
| GCE_A | Geography 0750 | 2025 (2018–2026) | 2 + rapport | CGR, Board | P1 QCM ; P2 3 h, 4 sur 7 ; P3 3 h 15, 3 obligatoires | orages et foudre, localisation sur carte du monde, facteurs de formation des sols, croissance démographique, intensification agricole, habitat rural dispersé, navettes urbaines (Yaoundé, Douala) ; P3 : carte au 1/50 000, tableau de répartition de l'habitat, rapport de terrain |
| GCE_A | Geology 0755 | 2024, 2025 (2017–2026) | 3 + rapport | CGR, Board | P1 QCM ; P2 3 h, 4 sur 6 à 25 pts ; P3 pratique | origine de l'univers et galaxies, structure interne et ondes sismiques, minéralogie (faciès, indices de Miller, série de Bowen), plis et failles, pendage, fossiles (graptolites, fossiles stratigraphiques), datation radioactive, courbes granulométriques, cartes géologiques |
| GCE_A | History 0760 | 2025 (2014, 2020–2026) | 3 + rapport | CGR, Board | P1 QCM (Cameroun) ; P2 3 h, Cameroun 1800 à aujourd'hui ; P3 3 h, Afrique et monde | migrations et Islam au Nord, intérêts européens sur la côte, résistances anti-allemandes, tutelle française, UPC, conférence de Foumban, KNDP et élections de 1959, CUC (1965), Révolution verte d'Ahidjo, gouvernement Jua ; P3 : administration indirecte et assimilation, nationalisme africain, réfugiés, révolution de 1688, révolution américaine, causes de 1914, sécurité collective, Commonwealth |
| GCE_A | Philosophy 0790 | 2025 (2015–2026) | 3 + rapport | CGR, Board | P1 QCM ; P2 3 h, 4 essais ; P3 3 h, 2 de logique + 2 de philosophie systématique | logique propositionnelle et des prédicats (validité, schémas), présocratiques (Anaximène), Aristote (éthique téléologique), philosophie africaine (Ubuntu, Nkrumah), épistémologie socratique et africaine, démocratie traditionnelle ; P3 : texte, règles d'inférence, syllogisme aristotélicien |
| GCE_A | Religious Studies 0785 | 2025 (2018–2025) | 3 + rapport | CGR, Board | P1 QCM ; P2 et P3 3 h, 4 questions sur 25 pts dans une seule section | patriarches (Abraham, Jacob et Ésaü, Joseph), Samuel, Saül, David, sectes juives et Sanhédrin, bouddhisme, hindouisme ; Islam (Coran, Hajj, piliers, Jugement) ; Religion traditionnelle africaine (mariage, divinités, vie communautaire) ; Luc, Jean (Cana, résurrection), Actes (Pentecôte, Étienne, Paul), 1 Corinthiens 13 |
| GCE_A | Accounting 0705 | rapports 2023 et 2024 (annales GCE rares chez CGR) | rapports | Board | P1 QCM ; P2 3 h, coûts et gestion ; P3 3 h, comptabilité financière, sociétés et fiscalité | répartition 25/10/15 du QCM ; calcul des coûts, comptabilité de gestion, comptes de sociétés, fiscalité |
| GCE_A | Cinematic Art 0736 | modèles 2025 | 3 (syllabus + P1 + P2) | Board | P1 QCM 1 h 30 ; P2 2 h, contexte + 1 essai sur 3 ; pratique (court-métrage) | 5 modules : histoire du cinéma, langage filmique, scénario, caméra, montage |
| GCE_A | SBE French 0746 | rapports | rapports | Board | P1 QCM ; P2 littérature, EPS, éducation civique ; P3 oral | non lu en détail |
| GCE_TVEE (IL) | Mathematics | 2024 (2021–2026) | 1 | CGR, Board | P2 2 h 30 : A 15 obligatoires + B 4 sur 6 | fractions, forme standard, échelle de carte, partage proportionnel, composition de fonctions, trigonométrie, théorème du reste, ensembles (effectifs par filière), suites géométriques, statistiques |
| GCE_TVEE (IL) | OHADA Financial Accounting | 2024 | 1 | CGR | P2 5 sur 8 | journal d'un commerçant, emballages consignés, système centralisé, fiches de stock, immobilisations financières, charges de personnel, effets de commerce |
| GCE_TVEE (IL) | Electrical Machines (spécialité EPS) | 2024 | 1 | CGR | P2 en 3 sections : 2 sur 3 à 10 pts, 2 sur 3 à 10 pts, 2 sur 3 à 30 pts | grandeurs magnétiques et unités, lignes de flux, essais et rapport de transformateur monophasé, transformateur parfait, alternateurs (rotors), machines tournantes |
| GCE_TVEE (IL) | Engineering Science | 2024 | 1 | CGR | P2 2 h 30, 6 questions au choix | courant électrique, métaux ferreux et non ferreux, changements physiques et chimiques, champ magnétique et boussole, portes logiques, transformateurs |
| GCE_TVEE (IL) | Food Nutrition and Health (spécialité Home Economics) | 2024 | 1 | CGR | P2 3 h : A 3 au choix + B étude de cas | santé, nutrition, problèmes de société |
| GCE_TVEE (IL) | Office Practice (spécialité SAC) | 2024 | 1 | CGR | P1 QCM 50, 1 h 30 | correspondance commerciale, rapports, demandes d'emploi, documents commerciaux (facture pro forma, remises), courrier administratif |
| GCE_TVEE (AL) | Financial Accounting / CAA 7005 | 2024 | 1 | CGR | P1 QCM 50, 1 h 30 : OHADA, IFRS, informatique | heures supplémentaires et paie, amortissements, régularisations, écarts de caisse, dépréciations, sociétés de personnes, tableau des flux de trésorerie, tableur (fonctions, références absolues, protection) |
| GCE_TVEE (AL) | Cost & Management Accounting 7010 | 2024 | 1 | CGR | P2 questions sur 20 pts | coût de main-d'œuvre, répartition des charges indirectes, comptabilité par commandes, coûts de processus, contrats de long terme |
| GCE_TVEE (AL) | Business Mathematics | 2025 | 1 | CGR | P2 3 h, 5 sur 8 | choix d'investissement (flux de trésorerie), programmation linéaire (production chaises/tables), obligations et emprunts |
| GCE_TVEE (AL) | Commerce & Finance 7030 | 2025 | 1 | CGR | P2 3 h, 5 sur 6 | personnalité morale des sociétés, transport par conteneur, souscripteurs en assurance, marchés monétaire et financier |
| GCE_TVEE (AL) | Information Processing 7100 | 2025 | 1 | CGR | P2 3 h, 4 sur 5 | reprographie et offset, scanners, matériel de courrier (arrivée, départ), monnaie électronique, porte-monnaie mobile, cartes à puce, télétravail |
| FORM_3 à FORM_5 | Biology, Geography, Economics, Add. Maths (syllabus) | syllabus | 4 | CGR | — (pas d'examen national) | Biology F3–5 : 3 modules (monde vivant, éducation à la santé, environnement et développement durable), avec heures par Form ; Geography F3–5 : modules (relations astronomiques, processus naturels et risques, climat, écosystèmes, population, pauvreté et sous-développement, ressources) ; Add. Maths F4–5 : nombres et ensembles, algèbre, géométrie plane, statistiques et probabilités (F5) ; Economics 2nd cycle : 9 modules (marché, concurrence, revenu national, finances publiques, monnaie, commerce international…) |
| LOWER_6 | Maths 765/770 (syllabus) | syllabus | 1 | CGR | cours de base de pure maths commun aux P1 et P2 | voir GCE_A 0765/0770 |

**Non couverts ou absents** : épreuves GCE pour FORM_3, FORM_4 et LOWER_6 (pas d'examen national : seuls les mocks de Form 5 et Upper Sixth et des notes par Form existent chez CGR), O Level Accounting (mocks seulement), A Level Biology, Chemistry et Food P3 (non téléchargés), O Level History P2 2025 (article sans PDF).

---

## 4. Liens des PDF lus

**GCE Board** (préfixe `https://camgceb.org/wp-content/uploads/`) :
2023/11/2023-OL-Subject-Report.pdf · 2023/11/2023-AL-subject-Report.pdf · 2024/10/2024-Subject-Report-ALG.pdf · 2023/11/0550-GEOGRAPHY-SYLLABUS-REVIEW-2022.pdf · 2023/11/COMMUNIQUE-ACCOMPANYING-REVISED-SYLLABUS-FOR-O55O-GEOGRAPHY-ORDINARY-LEVEL.pdf · 2023/11/0730-ENGLISH-LANGUAGE-REVIEWED-SYLLABUS.pdf · 2024/03/0590-LOGIC-Syllabus-Review.pdf · 2025/10/0736-CINEMATIC-ART-SYLLABUS.pdf · 2025/10/2025-0736-P1-FINAL-SAMPLE-QUESTION.pdf · 2025/10/2025-0736-2-FINAL-SAMPLE-QUESTION.pdf · 2026/03/Ordinary-Level-Physics-0580-Sample-Question.pdf · 2026/06/2026-GCE-Written-Phase-Timetable.pdf · 2026/05/2026-GCE-Practical-Timetable.pdf

**Cameroon GCE Revision : épreuves** (préfixe `https://cameroongcerevision.com/wp-content/uploads/`) :
2025/06/AL-2025-BIOLOGY-1.pdf · 2025/06/AL-2025-BIOLOGY-2.pdf · 2025/06/AL-2025-CHEMISTRY-1.pdf · 2025/06/AL-2025-CHEMISTRY-2.pdf · 2025/06/A-LEVEL-2025-Computer-science-1.pdf · 2025/06/A-LEVEL-2025-Computer-science-2.pdf · 2025/05/AL-2025-COMPUTER-SCIENCE-3-Copy.pdf · 2025/06/AL-2025-ECONOMICS-1.pdf · 2025/06/A-LEVEL-2025-ECONOMICS-2.pdf · 2025/06/A-LEVEL-2025-ECONOMICS-3.pdf · 2025/06/A-LEVEL-2025-English-Language-2.pdf · 2025/06/AL-2025-ENGLISH-3-new-syllables.pdf · 2025/06/AL-2025-FOOD-SCIENCE-1.pdf · 2025/06/A-LEVEL-2025-FOOD-SCIENCE-2.pdf · 2025/06/A-LEVEL-2025-FRENCH-1.pdf · 2025/06/A-LEVEL-2025-FRENCH-2.pdf · 2025/06/A-LEVEL-2025-FRENCH-3.pdf · 2025/06/A-LEVEL-2025-Further-mathematics-1.pdf · 2025/06/A-LEVEL-2025-Further-mathematics-2.pdf · 2025/06/A-LEVEL-2025-Further-mathematics-3.pdf · 2024/06/AL-2024-GEOLOGY-1-Copy.pdf · 2025/06/AL-2025-GEOGRAPHY-2.pdf · 2025/06/AL-2025-GEOGRAPHY-3.pdf · 2025/06/A-LEVEL-2025-GEOLOGY-1.pdf · 2025/06/A-LEVEL-2025-GEOLOGY-2.pdf · 2025/06/AL-2025-HISTORY-1.pdf · 2025/06/AL-2025-HISTORY-2.pdf · 2025/06/AL-2025-HISTORY-3.pdf · 2025/06/A-LEVEL-2025-ICT-1.pdf · 2025/06/A-LEVEL-2025-ICT-2.pdf · 2025/05/A-LEVEL-2025-ICT-3-Copy.pdf · 2025/06/A-LEVEL-2025-literature-in-English-1.pdf · 2025/06/A-LEVEL-2025-Literature-in-English-2.pdf · 2025/06/A-LEVEL-2025-Literature-in-English-3.pdf · 2025/06/A-LEVEL-2025-Pure-mathematics-with-mechanics-2.pdf · 2025/06/A-LEVEL-2025-Pure-mathematics-with-mechanics-3.pdf · 2024/06/AL-2024-PURE-MATHEMATICS-WITH-MECHANICS-1-Copy.pdf · 2023/06/AL-2023-PURE-MATHS-WITH-MECHANICS-1-Copy.pdf · 2023/06/AL-2023-PURE-MATHS-WITH-MECHANICS-2-Copy.pdf · 2025/06/A-LEVEL-2025-Pure-mathematics-with-statistics-1.pdf · 2025/06/A-LEVEL-2025-Pure-mathematics-with-statistics-2.pdf · 2025/06/A-LEVEL-2025-Pure-mathematics-with-statistics-3.pdf · 2025/06/A-LEVEL-2025-Philosophy-1.pdf · 2025/06/A-LEVEL-2025-Philosophy-2.pdf · 2025/06/A-LEVEL-2025-Philosophy-3.pdf · 2025/06/AL-2025-PHYSICS-1.pdf · 2025/06/AL-2025-PHYSICS-2.pdf · 2024/06/AL-PHY-2024-P3-G1-G2_041422-Copy.pdf · 2025/07/DocScanner-Jun-19-2025-5-22-PM.pdf, …5-26-PM.pdf, …5-28-PM.pdf (AL Religious Studies 1, 2 et 3, 2025) · 2025/06/O-LEVEL-2025-ADDITIONAL-MATHEMATICS-1.pdf · 2025/06/O-LEVEL-2025-ADDITIONAL-MATHEMATICS-2.pdf · 2025/06/OL-2025-BIOLOGY-1.pdf · 2025/06/OL-2025-BIOLOGY-2.pdf · 2025/06/O-LEVEL-2025-CHEMISTRY-1.pdf · 2025/06/O-LEVEL-2025-CHEMISTRY-2.pdf · 2025/06/O-LEVEL-2025-CITIZENSHIP-1.pdf · 2025/06/O-LEVEL-2025-CITIZENSHIP-2.pdf · 2025/06/O-LEVEL-2025-COMMERCE-1.pdf · 2025/06/O-LEVEL-2025-COMMERCE-2.pdf · 2025/06/O-LEVEL-2025-COMPUTER-SCIENCE-1.pdf · 2025/06/O-LEVEL-2025-COMPUTER-SCIENCE-2.pdf · 2025/05/O-LEVEL-2025-COMPUTER-SCIENCE-3-Copy.pdf · 2025/06/O-LEVEL-2025-ECONOMICS-1.pdf · 2025/06/O-LEVEL-2025-ECONOMICS-2.pdf · 2025/06/OL-2025-ENGLISH-LANGUE-1.pdf · 2025/06/OL-2025-ENGLISH-LANGUE-2.pdf · 2025/06/O-LEVEL-2025-FOOD-AND-NUTRITION-1.pdf · 2025/06/O-LEVEL-2025-FOOD-AND-NUTRITION-2.pdf · 2025/06/O-LEVEL-2025-FRENCH-1.pdf · 2025/06/O-LEVEL-2025-FRENCH-2.pdf · 2025/06/OL-2025-GEOGRAPHY-1.pdf · 2025/06/OL-2025-GEOGRAPHY-2.pdf · 2025/06/O-LEVEL-2025-GEOLOGY-1.pdf · 2025/06/O-LEVEL-2025-GEOLOGY-2.pdf · 2025/06/OL-2025-HISTORY-1.pdf · 2025/06/O-LEVEL-2025-HUMAN-BIOLOGY-1.pdf · 2025/06/O-LEVEL-2025-HUMAN-BIOLOGY-2.pdf · 2025/05/O-LEVEL-2025-ICT-3-Copy.pdf · 2025/06/O-LEVEL-2025-LITERATURE-IN-ENGLISH-1.pdf · 2025/06/O-LEVEL-2025-LITERATURE-IN-ENGLISH-2.pdf · 2024/06/OL-2024-LOGIC-1-Copy.pdf · 2024/06/OL-2024-LOGIC-2-Copy.pdf · 2025/06/O-LEVEL-2025-MATHEMATICS-1.pdf · 2025/06/O-LEVEL-2025-MATHEMATICS-2.pdf · 2025/06/OL-2025-PHYSICS-1.pdf · 2025/06/OL-2025-PHYSICS-2.pdf · 2025/06/O-LEVEL-2025-RELIGIOUS-STUDIES-1.pdf · 2025/06/O-LEVEL-2025-RELIGIOUS-STUDIES-2.pdf · 2024/08/AL-2024-Financial-accounting-1-Copy.pdf · 2024/08/AL-2024-cost-and-management-accounting-2-Copy.pdf · 2024/08/INTERMEDIATE-LEVEL-2024-mathematics-2-Copy.pdf · 2024/08/INTERMEDIATE-LEVEL-2024-ohada-financial-accounting-2-Copy.pdf · 2024/08/INTERMEDIATE-LEVEL-2024-electrical-machines-2-Copy.pdf · 2024/08/INTERMEDIATE-LEVEL-2024-engineering-science-2-Copy.pdf · 2024/08/INTERMEDIATE-LEVEL-2024-food-nutrition-and-health-2-Copy.pdf · 2024/08/INTERMEDIATE-LEVEL-2024-office-practice-1-Copy.pdf · 2025/08/AL-2025-INFORMATION-PROCESSING-2.pdf · 2025/08/AL-2025-COMMERCE-AND-FINANCE-2.pdf · 2025/08/AL-2025-BUSINESS-MATHEMATICS-2.pdf

**Cameroon GCE Revision : syllabus** (même préfixe) :
2026/08/ALMATHEMATICSSYLLABUSES765and770V4fromGCEBoard.pdf · 2026/08/Addmathematicssyllabusnew.pdf · 2023/09/BIOLOGY-3-4-5.pdf · 2021/09/Geo-F3-5-Sylabus-Recent.pdf · 2020/10/Syllabus-Economics-Second-Cycle.pdf

**Téléchargés mais écartés** : 2 décisions de centres de pratiques 2024 (0540, 0546) ; 2 PDF « demo » de gceanswers, hors sujet (api.gceanswers.com/api/storage/media/forum-media/resource/…/1782474595571401.pdf et …1782476270429903.pdf).
