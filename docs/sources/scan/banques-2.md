# Scan des banques d'épreuves — groupe « banques-2 »

- **Sources** : Kamerpower (rubriques concours CM, FASA, IFORD, IIA, ENAM, GCE, catégorie « épreuves » WordPress),
  OrniTraining, AlloSujets (Cameroun), SujetExam (sujetexam.com) et complément de sujetexa.com.
- **Date** : 6 décembre 2026.
- **Volume** : environ 760 pages visitées (dont ~465 fiches AlloSujets, 119 rubriques et ~30 fiches OrniTraining,
  ~50 articles Kamerpower, sitemaps et API WordPress) ; **75 PDF lus** (texte ou OCR des 2 à 5 premières pages :
5 Kamerpower, 25 OrniTraining, 24 SujetExam, 16 sujetexa, 5 AlloSujets — 37 autres PDF AlloSujets refusés,
le serveur répond « Unavailable » après quelques téléchargements)
  + ~30 épreuves Kamerpower lues directement en HTML (le site recopie le sujet dans l'article).
- Règle suivie : seule la structure et les notions sont notées, avec nos mots. Aucun énoncé recopié.
- « nv » = non vérifié ; « blanc » = examen blanc d'établissement ou harmonisé régional, pas l'officiel.

## 1. Kamerpower — accès libre mais limité

**Accès.** Deux parties :
- `kamerpower.com/epreuves/` (Joomla/Remository) : listes libres ; téléchargement en 2 clics, **plafonné à 6 fichiers
  par 24 h** (compteur affiché). Plafond atteint pendant le scan : 6 PDF pris (5 lisibles, 1 page HTML d'erreur).
  Les PDF FASA ont une table interne cassée : pdftotext échoue, rendu PyMuPDF + OCR nécessaire.
- `kamerpower.com/fr/` (WordPress) : ~230 articles « épreuves ». Beaucoup **recopient le sujet en HTML** (lisible
  sans PDF). D'autres (EAMAU, EAMAC, ENSP, EIED, IFORD, UCAC) renvoient vers l'**appli payante/inscription
  « Kamerpower Epreuves »** : seul le catalogue est visible.

**Disponible (catalogue relevé).**
- FASA Dschang (Remository) : maths, physique-chimie, biologie/sciences naturelles, culture générale, 2004 à 2014.
- IFORD : maths, probabilités-statistiques, culture générale, concours types A et B, 2015 et 2018.
- IIA Yaoundé : niveaux DT-A, DAT-A, DESS-A ; maths, droit, économie, assurance, comptabilité, rédaction/dictée,
  français-culture générale ; 2009, 2011, 2013, 2015, 2016.
- ENAM (Remository vide ; WordPress) : culture générale (cycles A et B, magistrature, DARF), droit public,
  droit administratif (sujets corrigés numérotés 02 à 32), droit civil, droit des affaires, procédure pénale,
  économie, langue, statistiques, finances publiques ; 2004-2014.
- GCE A Level (Remository, 1re page) : History P1/P3, Commerce & Finance P2, Geography P1-P3, Business Management,
  Chemistry P1, Economics P2/P3, Food Science P3, ICT P1/P2, Geology P2/P3, Law P2, Philosophy P1/P2, Physics P2,
  Marketing P1 ; 2013-2015. GCE O Level et « Office du Bac CM » : rubriques **vides**.
- WordPress : ENS Yaoundé (maths 2012), ENSP (maths 1996, chimie-physique 2012-2015), ISSEA/ISE 2014 (maths,
  ordre général, économie), IUT Douala (maths PFTI-GI 2006-2011, culture générale 2007-2014), ENIEG 2013
  (maths BEPC et BAC, dictée, culture générale), Douanes 2013 (maths, rédaction, dictée), Eaux et forêts
  2006-2011, INJS 1997-2013 (culture générale), ESSTIC 2007-2013 (culture générale, synthèse), IRIC 2002-2013,
  ENSET Douala 2014 et Bambili 2011-2012, EAMAC 2011-2012 (catalogue), BTS 1999-2013 (droit, économie,
  informatique), UCAC 2013 (compréhension), **Probatoire C/D chimie 2003** (seul examen national en clair).
- ENS Maroua : page de présentation seulement (filières, conditions), le lien « liste » ne mène à rien.
- UCAC-ICAM : catalogue 1er cycle 2011-2015 (compréhension, dissertation, logique, maths, physique, français),
  liens de téléchargement non servis hors appli.
- EAMAU : renvoi vers l'appli, aucun sujet visible.
- Hors catalogue vus : Douanes, Eaux et forêts (MINFOF), ENIEG, INJS, EIED-CEMAC (douane), Prépa Vogt, BTS.

## 2. OrniTraining — accès libre (sujets) / payant (corrigés, librairie)

**Accès.** WordPress + WP Download Manager. **806 fiches** de téléchargement gratuites (lien direct `wpdmdl`),
classées dans 119 rubriques. Les corrigés et la « librairie concours » sont vendus (ex. 100 FCFA la rubrique).
Fichiers parfois en .docx (philosophie).

**Disponible.** BEPC (maths, PCT, SVT, ECM, histoire, géographie, anglais, allemand, espagnol, dictée,
étude de texte, expression écrite, informatique, EPS) ; Probatoire (maths C/D, physique C/D, chimie C-D,
SVT C/D, ECM, histoire, géographie, informatique, littérature, langue française, philosophie, 78 fichiers « A »)
; BAC (maths A/C, chimie C-D, SVT A/C/D, physique C, langue française, littérature, philosophie, ECM, histoire,
géographie, informatique, anglais/allemand/espagnol) ; années 2000-2025 ; nombreuses **épreuves zéro** ;
séquentiels et examens blancs (Collège Vogt surtout).
Concours : ENAM (~130 sujets : culture générale, droit public, droit administratif, droit du travail, droit
pénal, droit judiciaire, économie, DARF), ISSEA (ISE maths/économie/AS, ITS A, ITS B, avec corrigés payants),
facultés de médecine (examen national 2016-2023), FMSB, IDE/TMS/sages-femmes, aides-soignants, FASA (biologie,
physique-chimie), IUT Douala GLT/GAPMO (maths, spécialité), Trésor (niveaux CEP, BEPC, adjoint admin.),
ENIEG (maths, rédaction), TSS statistique.

## 3. AlloSujets — accès libre

**Accès.** Site Next.js ; sitemap complet (**855 sujets Cameroun**). PDF servi en clair par `/pdf/<id>`
(images scannées : OCR obligatoire). Corrigés réservés à l'appli. Chaque fiche indique : officiel / blanc / zéro,
série, session. ~20 fiches ont un résumé détaillé (durée, coef, parties, notions) ; les autres non.

**Disponible.** BEPC (toutes matières, 2014-2026), Probatoire et BAC toutes séries générales (A, A4, ABI, C, D,
E, TI) et technique (F1-F8, MA, CG/ACC/ACA/FIG, IH), BT 2016, CEP (hors périmètre). Comptage par couple :
voir l'annexe A. Très riche pour 2021-2026 (sessions officielles et harmonisées régionales).

## 4. SujetExam (sujetexam.com) — accès libre

**Accès.** PHP maison ; sitemap de **4 375 fiches**. Lien `download.php?wp_id=N` qui redirige vers le PDF hébergé
sur `savaneinspire.com`. Ne pas confondre avec sujetexa.com (site frère WordPress, voir §5).

**Disponible.** Surtout des **séquentielles** de lycées (≈2 100), des examens blancs (≈450), BEPC (≈380),
probatoire (≈250), bac (≈300). Point fort : **technique** (CAP IND 2025, BT IND/IH 2025, probatoire F1/F2/F3/F4/
F6-F7/IH/STT 2020-2025, épreuves zéro de machines électriques, circuits électroniques, mécanique appliquée,
dessin technologique, comptabilité STT) et anglophone (Form 1-4, Lower Sixth, GCE A Computer Science).
Quelques sujets de Côte d'Ivoire mélangés (hors périmètre). Les fiches « concours » sont des annonces.

## 5. sujetexa.com (complément) — accès libre

**Accès.** WordPress, API ouverte : **21 550 articles** (surtout séquentielles 2020-2026). PDF dans
`wp-content/uploads`. Complété par recherche API : GCE (O et A Level officiels juin 2020-2022 + mocks GBHS),
BT 2018-2023 (maths IS/IND/IH, maintenance mécanique MA, sciences physiques, économie d'entreprise, français ESF,
mécanique appliquée, dessin, installation sanitaire…), épreuves zéro 2020-2023. Pas de concours d'école.

## 6. Tableau de couverture

Légende : A = évaluation des ressources, B = évaluation des compétences / agir compétent.

| code examen | matière | années | nb PDF lus | source(s) | structure | notions évaluées |
|---|---|---|---|---|---|---|
| CL_4E | Maths | 2025 (séq. 4) | 1 | SujetExam | 2 h, coef 4 ; A 15 (3 exercices 6/6/3) + B 5 (situation terrain/prix) | expressions littérales, triangle équilatéral (médiatrices, cercle circonscrit, aire), milieux, équations et inéquations du 1er degré |
| CL_4E | SVTEEHB | 2025 (séq. 4) | 1 | SujetExam | 2 h, coef 2 ; A 10 (savoirs 4 : QRO + exploitation de document ; savoir-faire 6) + B 10 (situation-problème, consignes) | digestion (dents, digestion chimique, absorption intestinale, villosité), hygiène digestive |
| CL_4E | PCT | 2025 (séq. 4) | 1 | SujetExam | A 14 (savoirs : vrai/faux, lois) + B (compétences) ; parties énergie électrique / projection orthogonale | circuits série et dérivation, loi d'additivité des intensités, unicité des tensions, lampes, projection orthogonale |
| CL_4E | ECM | 2025 (séq. 4) | 1 | SujetExam | 2 h ; ressources 9 (questions de cours, appariement sigles, texte à trous) + compétences 9 (situation-problème, documents, consignes) | bonne gouvernance, institutions de contrôle (CONSUPE, CONAC, ANIF), procédure judiciaire, parlement bicaméral, impôt citoyen |
| CL_2NDE | Maths (2nde C) | 2025 (séq. 4) | 1 | SujetExam | A 15 + B 5 | fonctions (ensemble de définition, images, antécédents, variations), cercle trigonométrique, triangle inscrit |
| CL_2NDE | Géographie (2nde A4) | 2025 (séq. 4) | 1 | SujetExam | ressources 9 (production 10-15 lignes, schéma) + agir compétent 9 (documents) | érosion fluviale, atmosphère, formations sédimentaires et volcaniques du Cameroun |
| FORM_3 | Maths | 2025 (seq. 4) | 1 | SujetExam | « answer all », questions courtes | vecteurs dans le plan (composantes i-j, représentation) |
| FORM_4 | Computer Science | 2025 (seq. 4) | 1 | SujetExam | coef 2 ; Section A 10 MCQ + parties suivantes | hiérarchie mémoire, registres, supports magnétiques/optiques, systèmes de numération |
| BEPC | Maths | 2025, 2026 | 2 (+fiches) | AlloSujets, Kamerpower (ENIEG BEPC) | 2 h, coef 4 (2 en blanc régional) ; A 12,5 à 15 (activités numériques + géométriques) + B 5 à 7,5 (situation, volumes) | racines carrées, intervalles, encadrement, factorisation, fraction rationnelle, statistiques (moyenne), Thalès, pyramide et tronc, équations de droites, volumes cylindre/cône/sphère |
| BEPC | PCT | 2026 | 1 fiche (+PDF §A) | AlloSujets | 2 h, coef 3 ; A 12 (savoirs + applications) + B 8 | coupe simple, produits pétroliers, poulies-courroie, tournevis testeur, production d'électricité, solution NaCl, électrolyse de l'eau, engrenage, moteur 4 temps |
| BEPC | SVTEEHB | 2026 | 1 fiche (+PDF §A) | AlloSujets | 2 h, coef 2 ; A 10 (QCM, courbe, caryotypes) + B 10 | biodiversité forestière, circulation sanguine, VIH (T4, charge virale), caryotypes et anomalies |
| BEPC | ECM | 2026 | 1 fiche + 1 PDF 2011 | AlloSujets, OrniTraining | 2 h, coef 2 ; vérification des ressources 9 + compétences 9 (+2 présentation) | vote et dépouillement, scrutin proportionnel (calcul de sièges), démocratie, multipartisme, symboles nationaux, organes de l'État, tribunaux |
| BEPC | Histoire | 2025 | 1 fiche (+PDF §A) | AlloSujets, OrniTraining | 2 h, coef 2 ; savoirs (définitions, questions) + savoir-faire (frise, texte à trous) + compétences | génocide, indigénat, impérialisme, crise de 1929, décolonisation, résistances à la pénétration allemande, traité germano-douala |
| BEPC | Expression écrite | 2026 | 1 fiche | AlloSujets | 2 h, coef 2 ; 2 sujets au choix, argumentatifs guidés par paragraphes | sensibilisation santé (mesures barrières), argumentation |
| BEPC | Informatique | 2024 | 1 | OrniTraining | 1 h, coef 1 ; partie I connaissance logiciels/matériel/réseaux sur une mise en situation, + algorithmique (nv) | équipements d'un cybercafé, périphériques, connexion Internet, logiciels |
| BEPC | Allemand | 2024 | 1 | OrniTraining | 2 h, coef 2 ; texte + questions de compréhension, exercices de langue, production | vie quotidienne / projets d'études (dialogue) |
| PROBATOIRE_D | SVTEEHB | 2026 | 1 | AlloSujets | 4 h, coef 6 (sic, nv) ; A ressources 20 (savoirs 8 : QCM 4 + mécanismes 4 ; savoir-faire 12) + B compétences | cycle cellulaire, principes de stratigraphie, symbiose Rhizobium, VIH (transcriptase inverse), brises de mer/terre |
| BAC_D | SVTEEHB | 2026 (blanc) | 1 | AlloSujets | 4 h, coef 4 ; A ressources 20 (savoirs 8 : QCM 4 + mécanismes 4) + B | reproduction des spermaphytes, lignée humaine, régulation de la glycémie, dihybridisme et gènes liés, cycle ovarien |
| BAC_C | Langue française (C-D) | 2026 (blanc) | 1 | AlloSujets | 2 h, coef 1 ; texte théâtral + communication 5, morphosyntaxe 5, … | énonciation (locuteur, destinataires), référent et substituts, implicite, valeurs d'emploi |
| PROBATOIRE_C | Physique (C et E) | 2024 | 1 | OrniTraining | 3 h, coef 4 (C) / 3 (E) ; A 24 (savoirs 8, application 8, …) + B 16 | point de fonctionnement, générateur/récepteur, télescope de Newton, conditions de Gauss, optique |
| PROBATOIRE_C | SVT | 2004 | 1 | OrniTraining | 2 h, coef 2 ; restitution 8 (QCM 4 « trouver la fausse ») + exploitation de documents | fermentations, tectonique des plaques |
| PROBATOIRE_C | Chimie (C-D) | 2003 | HTML | Kamerpower | 2 h, coef 2 (C) / 1,5 (D) ; 4 exercices 6+6+6+4 | formule brute par composition centésimale, isomères, alcanes/alcènes/alcynes (nomenclature), indice d'octane, synthèse du TNT, oxydoréduction (n.o., classement de couples) |
| PROBATOIRE_C | Informatique (C-D) | 2014 | 1 | OrniTraining | 2 h, coef 2 (nv) ; questions de cours | algorithme et types de variables, HTML (balises, structure minimale), infographie, numérisation |
| PROBATOIRE_C | Philosophie (C-D-E-TI) | 2024, 2025 | 1 + 2 fiches | SujetExam, AlloSujets | 2 h, coef 1 ; A 9 (texte : concepts, thème, problème, thèse, structure logique) + B 9 (agir compétent) + 2 | doute et méthode critique, valeur de la philosophie (Russell), science et philosophie (Towa) |
| PROBATOIRE_C | ECM (A-C-D-E-TI) | 2020 | 1 | OrniTraining | ressources (production 10-15 lignes) + document + attitudes citoyennes | droits de l'Homme, institutions internationales, participation aux affaires publiques |
| PROBATOIRE_C | Géographie (C-D) | 2018 | 1 | OrniTraining | 2 h, coef 1 ; un sujet au choix sur trois (dissertation guidée, cartographie, documents) | agriculture/café en Afrique, planisphère, changements climatiques |
| PROBATOIRE_TECH | Maths F1/GT/OMA/MEM/MISE/MHB | 2025 | 1 | SujetExam | 3 h, coef 3 ; 2 exercices + 1 problème | nombres complexes (formes algébrique/trigonométrique), lieux de points (cercle), statistiques appliquées |
| PROBATOIRE_TECH | Maths IH | 2025 | 1 | SujetExam | 2 h, coef 3 ; 2 exercices + 1 problème | série statistique groupée (ECC, amplitude, moyenne, histogramme), fonctions |
| PROBATOIRE_TECH | Machines électriques F2 | 2023 (zéro) | 1 | SujetExam | 3 h, coef 3 ; 2 parties | machine à courant continu (vue éclatée, pôles de compensation), plaque signalétique moteur asynchrone, transformateur |
| PROBATOIRE_TECH | Circuits électroniques F3 | 2023 (zéro) | 1 | SujetExam | 4 h, coef 4 ; technologie 8 pts + suite | MOSFET de puissance, phototransistor, code couleur des résistances, pont redresseur, transformateur |
| PROBATOIRE_TECH | Dessin technologique / installations F3 | 2024 (blanc) | 1 | SujetExam | 3 h ; ex. 1 cours 5 pts, ex. 2 éclairage 5 pts, … | protection contre surintensités, contacteur, prise de terre, pouvoir de coupure, secours électrique, éclairage |
| PROBATOIRE_TECH | Mécanique appliquée F4 | 2022 (zéro) | 1 | SujetExam | 3 h, coef 3 ; 1 partie, cas concret (treuil et poteau) ; statique 7,5 pts + suite | statique (équilibre, frottement, angle et coefficient), cinématique/RDM (nv) |
| PROBATOIRE_TECH | Comptabilité STT ACA | 2023 | 1 | SujetExam | 4 h, coef 4 ; 3 dossiers indépendants (plan OHADA) | facturation et règlements, opérations avec l'administration fiscale (TVA), opérations courantes |
| PROBATOIRE_TECH | ECM ACC-ACA-CG-FIG | 2023 | 1 | SujetExam | 1 h, coef 1 ; A 9 (production 5-10 lignes + document) + B | droit international humanitaire, violences conjugales, attitudes citoyennes |
| PROBATOIRE_TECH | Géographie AF/F/PB-BT | 2020 | 1 | SujetExam | 1 h, coef 1 ; un sujet au choix sur deux (dissertation / questions) | sous-développement, fonctions des villes, dette extérieure, NPI d'Asie |
| BAC_C | Physique | 2025 | 1 fiche (+PDF §A) | AlloSujets | 4 h, coef 3 ; A 24 + B 16 | capteurs, irradiation/contamination, gravitation, force de Lorentz, analyse dimensionnelle, pendule simple, ondes, fentes de Young, force de Laplace |
| BAC_C | SVT (C-TI) | 2025 | 1 fiche | AlloSujets | 2 h, coef 2 ; A 10 (QCM, schémas) + B 10 | transport membranaire, gonadostimulines, transformation agroalimentaire, cellules immunitaires, fécondation |
| BAC_C | Chimie (C-D) | 2004 | 1 | OrniTraining | exercices dont chimie organique 5 pts | aldéhydes/cétones (DNPH, Schiff), oxydation, estérification |
| BAC_C | Philosophie (C-D-E-TI) | 2014, 2025 | 1 docx + 1 fiche | OrniTraining, AlloSujets | ancien : 1 sujet sur 3 (2 dissertations + commentaire) ; 2025 : 2 h, coef 2, A 9 (texte) + B 9 | philosophie et politique, travail et aliénation, liberté et responsabilité (existentialisme) |
| BAC_C | Littérature / culture générale (C-E) | 2000 | 1 | OrniTraining | 1 sujet sur 3 (contraction + discussion, commentaire, dissertation) | littérature et nouveaux médias |
| BAC_C | Langue française (C-D) | 2024 | 1 | OrniTraining | 2 h, coef 2 ; texte + questions (compréhension, langue), production | texte argumentatif (sagesse du caméléon), vocabulaire, grammaire |
| BAC_A | Maths (A-ABI) | 2025 | 1 fiche | AlloSujets | 2 h, coef 2 ; A 15 (3 exercices) + B 5 | système 3×3 par pivot de Gauss, polynôme de degré 3, équations ln/exp, statistiques prix-demande |
| BAC_A | Philosophie (A4-ABI) | 2025 | 2 fiches | AlloSujets | 4 h, coef 4 ; A 9 (étude ordonnée d'un texte de Njoh-Mouelle) + B 9 | technique et bien-être, religion/magie/technique |
| BAC_A | Littérature (A4, blanc) | 2025 | 1 fiche | AlloSujets | 4 h, coef 3 ; 1 sujet sur 3 (contraction-discussion, commentaire composé, dissertation) | scolarisation des filles et développement |
| BAC_A | Arabe LV2 | 2025 | 1 fiche | AlloSujets | 3 h, coef 3 ; texte + questions, expression écrite 12, langue 10 | remise en ordre de phrases, rédaction ≥ 50 mots |
| BAC_TI | Réseaux, Internet et sécurité (blanc) | 2021 | 1 | SujetExam | coef 2 ; 1re partie réseaux 12 pts + suite | type et topologie de réseau, équipements, câblage, partage d'imprimante |
| BAC_TECH | Maths CG-ACC | 2025 | 1 | SujetExam | 2 h, coef 2 ; 3 exercices | statistiques à deux variables (nuage, points moyens, droite de Mayer, prévision), contexte commercial |
| BT | Maths IND spécialité IH | 2025 | 1 | SujetExam | 4 h, coef 4 ; 2 exercices + 1 problème | polynômes (factorisation), statistique à 2 variables (Mayer), fonction (ax+b)e^x − x |
| BT | Maths IND (IS / IND) | 2018, 2022 | 2 | sujetexa | 2 exercices + 1 problème | coniques (foyers, excentricité, directrices), équation du 2nd degré à paramètre trigonométrique, complexes et hyperbole x² − y² = 4 |
| BT | Maths BIJO-CM-MA-MEB-MEM-MF… | 2016 | 1 fiche | AlloSujets | 3 h, coef 3 ; ex. 4,5 + 4,5 + problème | coniques via valeur absolue, tangentes |
| BT | Maintenance mécanique MA | 2018 | 1 | sujetexa | 2 h ; 2 parties indépendantes, réponses dans les espaces réservés | liaisons mécaniques et hydrauliques |
| BT | Sciences physiques (MEM, GT, MISE, AMEB…) | 2023 | 1 | sujetexa | 2 h, coef 2 ; parties A, B, C (hydrocarbures et composés oxygénés 3,5) | engrais, aluminothermie (équation-bilan), estérification |
| BT | Économie d'entreprise IH | 2021 | 1 | sujetexa | 2 parties obligatoires (9,5 + 10,5) | étude de marché, limites de la croissance de l'entreprise, multinationales |
| BT | Français ESF | 2021 | 1 | sujetexa | 1 sujet sur 2 (résumé de texte et langue / autre type) | mobile money et bancarisation en Afrique |
| CAP | Maths IND | 2025 | 1 | SujetExam | 2 h, coef 2 ; exercices numériques + géométriques | fractions, développement, équation produit, système 2×2 (problème de recette), losange (diagonales), repère et hauteur d'un triangle |
| GCE_O | Mathematics P1 / P2 | 2020 | 2 | sujetexa | P1 : 1 h 30, 50 MCQ ; P2 : 2 h 30, Section A (questions courtes) + B (questions longues égales) | programme O Level complet (calcul, fonctions, géométrie) |
| GCE_O | English Language P2 | 2021 | 1 | sujetexa | Section A Directed Writing + Section B (composition) | écriture dirigée, rédaction |
| GCE_O | Citizenship Education P2 | 2021 | 1 | sujetexa | 4 questions : Q1 obligatoire (extrait) + 3 au choix par section | questions sociales, institutions |
| GCE_O | Geography P2 | 2021 | 1 | sujetexa | 4 questions, 1 par section ; Q1 = 30 marks, autres 20 | carte/graphique, géographie physique et humaine |
| GCE_O | History P2 | 2021 | 1 | sujetexa | Modern World History since 1870 ; 4 questions (2 de A dont 1 « starred », 1 de B, 1 de C) | histoire mondiale depuis 1870 |
| GCE_O | Food and Nutrition P2 | 2020 | 1 | sujetexa | 4 questions au choix, tableaux et schémas | nutrition, alimentation |
| GCE_O | Computer Science P3 | 2022 | 1 | sujetexa | pratique, Group One | tâches pratiques sur machine |
| GCE_A | Physics P2 | 2015 | 1 | Kamerpower | Section I (1 h, questions courtes obligatoires) + questions au choix « EITHER/OR » | homogénéité dimensionnelle, mouvement circulaire, calorimétrie (vapeur/glace), champ électrique (pendule chargé), pont de résistances, cohérence et fentes de Young, effet Doppler, lentilles |
| GCE_A | ICT P1 | 2021 | 1 | sujetexa | MCQ (crayon HB) | TIC générales |
| GCE_A | Computer Science P3 | 2012 (classé 2022) | 1 | SujetExam | pratique ; toutes les tâches ; Pascal ou C | algorithmique, programmation, sorties imprimées |
| GCE_A | Pure Maths with Mechanics P1 (mock) | 2021 | 1 | sujetexa | MCQ | analyse, mécanique |
| FASA | Maths | 2014 | 1 | Kamerpower | 4 h ; section A (FR) ou B (EN) au choix de langue ; 4 exercices 4+6+4+6 | modèle de croissance (ln), système par changement de variables ln, équation complexe, suite géométrique via ln, décomposition en éléments simples, primitive, intégration par parties, étude de ln(eˣ+…) |
| FASA | Physique-chimie | 2013, 2021 | 2 | Kamerpower, OrniTraining | 3 h ; physique 10 (4 exercices) + chimie 10 (QCM 1 pt/question, une ou plusieurs bonnes réponses) ; bilingue | radioactivité (période), chute avec frottement fluide, champ électrique nul, électrolyseur (puissances, rendement) ; électrons accélérés, série de Lyman, hybridation, liaison hydrogène |
| FASA | Biologie / sciences naturelles | 2012 | 1 | Kamerpower | 3 h ; bilingue ; questions de cours + QCM + génétique | transports membranaires (diffusion, osmose, transport actif, phagocytose), reproduction sexuée/végétative, système nerveux et synapse, arc réflexe, croisements chez la souris |
| FASA | Culture générale | 2014 | HTML | Kamerpower | 2 h ; 1 sujet sur 2, en FR ou EN | travail manuel et travail intellectuel (dissertation) |
| IFORD | Maths (type A) | 2018 | 1 | Kamerpower | 4 h, calculatrice permise ; 8 exercices (1 à 6 pts, total 20) | sommes (récurrence), suites, systèmes à paramètre, factorisation de polynômes, matrices M3(R), probabilités (nv) |
| ISSEA | Maths ISE (1re composition) | 2014, 2021 | 2 (1 HTML) | Kamerpower, OrniTraining | 4 h ; un problème en 4 parties liées (2014) | étude complète de fonction (h, h', h''), développements limités, ln |
| ISSEA | Ordre général ISE | 2014 | HTML | Kamerpower | 4 h ; 1 sujet sur 3 (dissertation) | justice pénale internationale, aide au développement, droits des femmes |
| ISSEA | Maths ITS / TSS | 2014, 2018 | 2 | OrniTraining | 4 h ; ITS : ex. 1 obligatoire et éliminatoire (< 6) ; TSS : 3 exercices + 1 problème | dérivées, limites, lecture graphique d'une fonction bénéfice |
| ENS_SCIENCES | Maths (ENS Yaoundé, 1er cycle) | 2012 | HTML ×2 | Kamerpower | 3 h ; 2 épreuves : géométrie (7+7+6) et analyse-algèbre-probabilités | isométries, rotations, antidéplacements, affixes, parabole (foyer, directrice), application affine ; analyse et probabilités |
| ENSP | Maths | 1996 | HTML | Kamerpower | 4 h ; 3 exercices | probabilités (tirages, équation du 2nd degré), intégration par parties et volume de révolution, tangentes communes à ln et exp |
| ENSP | Chimie et physique | 2014 | HTML | Kamerpower | problèmes indépendants (sujet + corrigé) | champ électrique de charges ponctuelles, fusée et satellite (gravitation, période) |
| IUT | Maths (Douala PFTI-GI / GLT-GAPMO) | 2006, 2011, 2022 | 1 + 2 HTML | Kamerpower, OrniTraining | 3 h ; 2006-2011 : exercices rédigés (6 + 4 + …) ; 2022 : QCM | exp et ln (étude, limites), polynômes complexes, équation de degré 3 (Cardan), probabilités (vaccination), suites arithmétiques/géométriques |
| IUT | Spécialité GLT-GAPMO | 2022 | 1 | OrniTraining | 2 h ; QCM sur images | modes de transport, logistique |
| IUT | Culture générale (Douala) | 2014 | HTML | Kamerpower | 3 h ; texte + questions succinctes | être et avoir, développement |
| ENSET | Maths (Bambili, 1re année) | 2012 | HTML | Kamerpower | 3 h ; 4 questions | complexes (forme trigonométrique, puissances), équation différentielle du 2nd ordre, système ln |
| ENSET | Culture générale (Douala) | 2014 | HTML | Kamerpower | dissertation | (titre seul lu) |
| ESSTIC | Culture générale | 2013 | HTML | Kamerpower | 1 question au choix (FR/EN) | citation de Mandela, engagement |
| ENAM | Culture générale (cycle A magistrature) | 2014 | HTML | Kamerpower | 4 h, coef 3 ; un sujet de dissertation | primauté du droit (nv) |
| ENAM | Économie / droit administratif | 2012-2014 | HTML ×2 | Kamerpower | dissertation juridique (plan I/II, A/B) | police administrative et ses limites (légalité, proportionnalité) |
| IRIC | Relations internationales (CAPI) | 2013 | HTML | Kamerpower | 3 h ; épreuve de spécialité master | communication internationale |
| UCAC_ICAM | Compréhension de texte | 2013 | HTML | Kamerpower | texte + questions | société politique et universalité |
| FMSB | Biologie-chimie-physique (examen national médecine/pharmacie/odonto) | 2023 | 1 | OrniTraining | 3 h ; **100 QCM** (cahier de questions), bilingue | génétique moléculaire (introns), neurobiologie (mémoire), chimie, physique |
| INJS | Culture générale | 2013 | HTML | Kamerpower | 4 h ; dissertation (sujet FR / sujet EN) | fracture scientifique en Afrique |
| hors catalogue | ENIEG maths (BEPC / BAC) | 2013, 2015 | 1 + 2 HTML | Kamerpower, OrniTraining | 3 h, coef 4 ; A 10 (QCM ou vrai/faux) + B ; 2015 : 3 parties A/B/C | équations, systèmes (problème d'achats), radicaux, valeur absolue, ln, statistiques |
| hors catalogue | ENIEG dictée et questions (BEPC) | 2013 | HTML | Kamerpower | compréhension 6 + vocabulaire 5 + langue 9 | fonctions grammaticales, conditionnel, plus-que-parfait, discours direct |
| hors catalogue | Douanes (contrôleurs adjoints C) maths / dictée | 2013 | HTML ×2 | Kamerpower | maths 3 h, coef 4, sans calculatrice (travaux numériques 7,5 …) ; dictée + compréhension 2 h, coef 5 | fractions, radicaux, factorisation, équations ; texte niveau BEPC |
| hors catalogue | Trésor (contrôleur adjoint, niveau BEPC) maths | 2021 | 1 | OrniTraining | 2 h, coef 2 ; QCM (une seule bonne réponse) | géométrie (triangles), repère et milieu, calcul |
| hors catalogue | IDE / sages-femmes / TMS ; aides-soignants | 2023 ; 2021 | 2 | OrniTraining | 4 h ; QCM (une seule réponse exacte), bilingue | biologie humaine (métabolisme, myasthénie), écologie, ensembles, culture scientifique |
| hors catalogue | Eaux et forêts (agents techniques) | 2011 | HTML | Kamerpower | 4 h ; exercices de 3 pts | exploitation forestière, sylviculture, législation forestière |
| hors catalogue | BTS (informatique, économie, restauration) | 2006, 2007, 2013 | HTML ×3 | Kamerpower | questions de cours / étude de document / 3 parties 7+10+3 | matériel et logiciel, Internet ; mutations technologiques ; alimentation, hygiène, ingénierie hôtelière |

## 7. Liens PDF lus

Kamerpower (Remository, téléchargement via `func-startdown/<id>` puis `func-download/<id>/chk,…`) :
- https://kamerpower.com/epreuves/concours/cm/fasa/FASA-Dschang-Cameroun-epreuves-mathematiques-Anciennes-sujets-annee-2014/ (id 194)
- https://kamerpower.com/epreuves/concours/cm/fasa/FASA-Dschang-Anciennes-epreuves-chimie-physique-concours-sujets-annee-2013/ (id 192)
- https://kamerpower.com/epreuves/concours/cm/fasa/FASA-Dschang-Anciennes-epreuves-de-Biologie-concours-Dschang-annee-2012/ (id 187)
- https://kamerpower.com/epreuves/concours/cm/iford-cm/Ancienne-sujet-de-mathematique-IFORD-concours-cm-Type-A-annee-2018/ (id 128)
- https://kamerpower.com/epreuves/cameroon-gce-board-past-questions/gce-a/GCE-Advanced-level-Physics-past-question-paper-2-Cameroon-Year-2015/ (id 150)
- (IIA maths DT-A 2013, id 64 : refusé, plafond atteint)

Kamerpower WordPress (sujet en HTML) : https://kamerpower.com/fr/ + `epreuve-de-chimie-probatoire-c-et-d-2003-obc`,
`epreuve-concours-ens-yaounde-niveau-bac-geometrie-2012`, `…-analyse-algebre-probabilites-2012-mathematiques`,
`epreuve-de-mathematiques-ensp-1996-…`, `sujet-corrige-concours-ensp-yaounde-2014-chimie-et-physique`,
`epreuve-de-1ere-composition-de-mathematiques-issea-yaounde-2014-ensea-abidjan-2014`,
`epreuve-ordre-general-issea-yaounde-2014-ensea-abidjan-2014-concours`,
`epreuves-concours-iut-douala-mathematiques-2011-pftin-gi-filiere-1ere-annee`, `…-mathematiques-2006-pfti-gi-…`,
`epreuves-concours-iut-de-douala-culture-general-2014-session-juillet`,
`epreuve-concours-enieg-cameroun-2013-mathematiques-niveau-bepc`, `…-niveau-bac`,
`epreuve-enieg-cameroun-2013-dictee-et-questions-niveau-bepc`,
`epreuve-de-mathematiques-douanes-2013-…`, `epreuve-de-dictee-et-comprehension-de-texte-douanes-2013-…`,
`epreuve-concours-enset-de-bambili-2012-mathematiques-1er-annee`, `epreuves-bts-cameroun-sujets-informatique-2006`,
`epreuves-bts-cameroun-economie-2007-industrielle-et-technologique`, `epreuve-bts-2013-examen-blanc-…`,
`epreuves-concours-ucac-2013-comprehension-de-texte-…`, `epreuve-concours-fasa-2014-niveau-i-culture-generale-…`,
`epreuve-technique-concours-eaux-et-forets-2011-cameroun-minfof`, `epreuves-concours-enam-cameroun-2014-cycle-a-culture-generale`,
`sujets-corriges-emia-iric-enam-cameroun-droit-administratif-26`, `epreuve-injs-yaounde-2013-cpja-peps-culture-generale-…`,
`epreuve-concours-esstic-yaounde-2013-niveau-1-culture-generale-…`, `epreuve-concours-iric-2013-communication-et-action-publique-…`.

OrniTraining (fiche `https://www.ornitraining.com/download/<slug>/`, fichier via `?wpdmdl=`) :
sujet-concours-dentree-dans-les-facultes-de-medecine-2023, sujet-concours-des-ide-2023,
sujet-concours-des-aides-soignants-2021, sujets-concours-tresor-niveau-bepc-mathematique-2021,
sujet-concours-fasa-niveau-baccalaureat-physique-chimie-2021-2, sujet-de-mathematiques-au-tss-2014,
sujets-de-litsa-2018, sujets-de-lise-option-mathematiques-2021, sujets-concours-enierg-niveau-mathematique-2015,
sujets-concours-iut-de-douala-option-glt-gapmo-mathematique-2022, sujets-concours-iut-de-douala-option-glt-gapmo-specialite-2022,
sujets-de-physique-au-probatoire-c-2024, sujets-dinformatique-au-bepc-2024, sujets-dallemand-au-bepc-2024,
sujets-de-langue-francaise-au-baccalaureat-c-et-d-2024, sujets-decm-au-probatoire-a-c-et-d-2020,
sujets-de-geographie-au-probatoire-c-et-d-2018, sujets-de-informatique-au-probatoire-c-et-d-2014,
sujets-de-svt-au-probatoire-c-2004, sujets-de-chimie-au-baccalaureat-c-et-d-2004, sujets-decm-au-bepc-2011,
sujets-probatoire-a-2002 (espagnol), sujets-de-litterature-au-baccalaureat-c-et-e-2000,
sujet-de-philosophie-au-baccalaureat-c-d-2003 et -2014 (.docx).
(Échecs : FMSB 2007/2010 et étude de texte BEPC 2024 — lien sans nom de fichier.)

SujetExam (`https://sujetexam.com/download.php?wp_id=<id>` → savaneinspire.com/wp-content/uploads/…) :
21383 CAP IND maths 2025 ; 21380 BT IND IH maths 2025 ; 22776 machines électriques F2 2023 ; 22734 mécanique
appliquée F4 2022 ; 22773 circuits électroniques F3 2023 ; 21367 maths bac CG-ACC 2025 ; 21335 maths probatoire IH
2025 ; 21347 maths probatoire F1… 2025 ; 22815 dessin technologique F3 2024 ; 4296 GCE A Computer Science P3 ;
15590 Form 3 maths ; 15550 Form 4 computer science ; 13859 / 13868 / 13865 / 13886 4e maths, SVT, PCT, ECM ;
13540 2nde C maths ; 13182 2nde A4 géographie ; 4888 ECM probatoire STT 2023 ; 4890 comptabilité probatoire ACA
2023 ; 12780 philosophie probatoire C-D-E-TI ; 22728 géographie probatoire AF/F/BT 2020 ; 13034 informatique TI
réseaux (blanc 2021) ; 45401 HG bac 2025 (Côte d'Ivoire, hors périmètre).

sujetexa.com (`https://sujetexa.com/wp-content/uploads/…`) :
2022/09/GCE-O-Level-Maths-paper-1-2020.pdf ; 2022/09/GCE-O-Level-Maths-paper-2-2020_1.pdf ;
2021/07/02.pdf (Citizenship P2 2021) ; 2021/07/07.pdf (English P2 2021) ; 2021/07/03.pdf (Geography P2 2021) ;
2021/07/04.pdf (History P2 2021) ; 2022/09/GCE-FOOD-AND-NUTRITION-PAPER-2-2020.pdf ;
2024/09/no1_01_sept_2024_sujetexa.com_.pdf (Computer Science O P3 2022) ; 2024/09/no12_08_sept_2024_sujetexa.com_.pdf
(ICT A P1 2021) ; 2022/09/no2_30_sept_2022_sujetexa.com_.pdf (Pure Maths Mechanics mock 2021) ;
2023/01/document2.pdf (BT IS maths 2018) ; 2021/05/CORRIGE-BT-MA-2018.pdf ; 2023/05/4_6021431556424339184.pdf
(BT sciences physiques 2023) ; 2021/07/4_5985613964422154957.pdf (BT économie IH 2021) ;
2021/11/4_5992425735308970290.pdf (BT français ESF 2021) ; 2022/06/MATHS-BT-IND-2022.pdf.

AlloSujets : voir annexe A.

AlloSujets (`https://allosujets.com/pdf/<id>`, id = UUID de la fiche `/sujet/<id>/<slug>`) : PDF lus =
mathematiques-bepc-2025 (blanc Vogt : activités numériques 5 + géométriques 5 + situation), philosophie-probatoire-c-d-e-ti-2025,
svt-probatoire-d-2026, svt-bac-d-2026, langue-francaise-bac-c-d-2026. Les 37 autres de la sélection
(`dlpick.txt`) ont renvoyé « Unavailable » (limitation côté serveur) : seules leurs fiches ont été lues.

## Annexe A — catalogue AlloSujets Cameroun (855 sujets)

Répartition par année : 2014 : 18 · 2015 : 20 · 2016 : 13 · 2017 : 25 · 2018 : 41 · 2019 : 41 · 2020 : 55 ·
2021 : 102 · 2022 : 82 · 2023 : 87 · 2024 : 146 · 2025 : 173 · 2026 : 52.

Nombre de sujets par couple (séries regroupées) :
- **BEPC** : maths 11, SVT 14, PCT 10, ECM 10, étude de texte 14, expression écrite 12, anglais 8, espagnol 8,
  allemand 7, informatique 7, géographie 7, histoire 5 (+1 HG), dictée 5, orthographe 5, composition française 3,
  dessin 4, cultures nationales 2, italien 1, EPS 1, sciences 1.
- **PROBATOIRE_C / _E** : maths C 10, maths C-E 12, physique C-E 11 (+1 C-D-E), chimie C-D(-E) 18, SVT C-TI 12,
  informatique C-D-E ≈15, philosophie C-D-E-TI ≈8, langue française C-D-E-TI ≈8, littérature C-D(-E-TI) ≈8,
  histoire ≈6, géographie ≈3, ECM ≈10, anglais ≈7, EPS ≈6, dessin 1, sciences C-D-E 1.
- **PROBATOIRE_D / _TI** : maths D 10, D-TI 6, TI 2 ; physique D 8, D-TI 9 ; chimie D 4, TI 1 ; SVT D 15 ;
  informatique D-E-TI 1.
- **PROBATOIRE_A** (A, A4, ABI, A1-A5) : maths ≈18, sciences ≈8, SVT ≈7, chimie/physique-chimie A ≈6, philosophie ≈9,
  langue française ≈10, littérature ≈9, histoire ≈7, géographie ≈7, allemand ≈11, espagnol ≈13, anglais A4 1,
  informatique ≈12, langues/cultures nationales ≈4, chinois 1, italien 1, dessin 1.
- **BAC_C / _E** : maths C 6, C-E 9 ; physique C 7 (+1 PC) ; chimie C-D(-E) 15 ; SVT C/C-TI 11 ; informatique C/C-D-E 9 ;
  philosophie C-D/C-E ≈10 ; langue française ≈12 ; littérature ≈9 ; anglais ≈9 ; géographie ≈8 ; ECM ≈5 ; EPS 4.
- **BAC_D / _TI** : maths D 6, D-TI 13, TI 2 ; physique D 8, D-TI 7, TI 1 ; SVT D 15 ; chimie D/TI 2 ;
  philosophie D-TI 4 ; informatique TI 2 ; musique TI 1.
- **BAC_A** (A, A4, ABI, A1-A5) : maths ≈19, sciences ≈6, SVT ≈2, philosophie ≈15, littérature ≈18, langue française ≈12,
  histoire ≈7, géographie ≈7, anglais ≈16, allemand ≈8, espagnol ≈8, arabe 2, chinois 2, italien 1, informatique ≈8,
  langues/cultures nationales ≈5, dessin 2.
- **PROBATOIRE_TECH / BAC_TECH** : maths F (F1-F8, MEM, MISE, MEB, MA) ≈13 au probatoire, maths F 4 + série F CI 1 au bac
  (hors périmètre pour CI), maths ACC/CG/FIG/ACA ≈7, économie ACA-ACC-CG-FIG 3, sciences économiques et juridiques 2,
  comptabilité de gestion CG 1, physique BIJO/F1/F4/MEB/MEM/MISE 1, physique-chimie F8 1, chimie F2-F3-F5 1,
  dessin F3 1, technologie MA 1, ECM/littérature/géographie séries tertiaires ≈6.
- **BT** : maths BIJO-CM-JB-LE-MA-MEB-MEM-MF-MIB-MISE 2016 (1).
- Hors périmètre : CEP (présent), sujets « série F CI » (Côte d'Ivoire).
