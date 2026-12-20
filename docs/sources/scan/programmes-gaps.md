# Trous du contenu par rapport aux programmes officiels

Scan du 6 déc. 2026. Référence : `docs/sources/programmes.md` (statuts et sources S1 à S11). Contenu : les 676
notions de `TOPICS` (`prisma/seed/content.mts`), filtrées par `examCodes`.

> **Rafraîchi le 20 déc. 2026 (niveau 1ère uniquement).** Les 9 trous de 1ère du scan du 6 déc. ont tous été
> comblés (voir § « 1ère » ci-dessous). Les autres niveaux n'ont **pas** été re-mesurés à cette date : leurs
> chiffres restent ceux du 6 déc. Il n'existe pas de script de génération ; ce document est tenu à la main.

## Méthode

1. Un script node importe `prisma/seed/content.mts` et liste les notions de chaque examen par matière (`nameFr`).
2. Chaque chapitre du programme est comparé aux titres. En cas de doute, un second script cherche des mots-clés dans
   tout le texte des notions de l'examen (énoncés et corrigés FR et EN, JSON complet). Exemple : « Archimède » ou
   « boussole » donnent 0 occurrence dans `CL_4E`.
3. Un chapitre est un **trou** s'il n'a aucune notion dédiée et aucune occurrence de ses mots-clés. Il est
   **partiel** si une notion voisine en parle sans le traiter.
4. Seuls les chapitres de statut [vérifié] ou [partiel] sont comparés. Les matières [non vérifié] restent hors
   mesure (SVTEEHB 4e à 1ère, français, anglais, géographie, ECM, informatique francophone), sauf les sciences et les
   maths GCE : leurs chapitres classiques sont comparés et la ligne porte la mention « référence [non vérifié] »
   quand la source est faible.

Limite : la recherche par mots-clés peut manquer un chapitre traité sous un autre nom. Relire la notion voisine
avant d'écrire une nouvelle notion.

### Priorité selon le poids à l'examen

Coefficients : `scan/officiel.md` (OBC 2026). Matières obligatoires du GCE : `scan/gce.md`.

- **P1** : la matière pèse lourd (coefficient ≥ 4 au Bac ou au Probatoire, ou matière obligatoire du GCE comme
  Mathematics), ou le chapitre est un classique des épreuves.
- **P2** : coefficient 2 ou 3, ou chapitre secondaire d'une matière lourde.
- **P3** : classe sans examen (4e, 2nde, Forms 3-4) ou chapitre rarement évalué (projet, dessin technique).

## Résumé

| Niveau | Chapitres comparés | Trous | P1 | P2 | P3 |
|---|---|---|---|---|---|
| 4e (`CL_4E`) | ≈ 35 | 10 | 0 | 4 | 6 |
| 3e (`CL_3E`, `BEPC`) | ≈ 39 | 8 | 1 | 5 | 2 |
| 2nde (`CL_2NDE`) | ≈ 34 | 12 | 0 | 8 | 4 |
| 1ère (`CL_1ERE`, `PROBATOIRE_*`) | ≈ 42 | 0 | 0 | 0 | 0 | (comblés le 20 déc. 2026) |
| Tle (`CL_TLE`, `BAC_*`) | ≈ 89 | 18 | 6 | 9 | 3 |
| Forms 3-4 (`FORM_3`, `FORM_4`) | ≈ 44 | 13 | 0 | 3 | 10 |
| Form 5 et O Level (`FORM_5`, `GCE_O`) | ≈ 36 | 13 | 8 | 5 | 0 |
| Lower Sixth et A Level (`LOWER_6`, `GCE_A`) | ≈ 42 | 11 | 5 | 6 | 0 |
| **Total** | **≈ 361** | **85** | **20** | **40** | **25** |

(Total rafraîchi : les 9 trous de 1ère retirés du décompte du 6 déc. Les autres niveaux ne sont pas re-mesurés.)

## Les 10 trous prioritaires

1. **SVT Tle D, évolution et spéciation** (`BAC_D`, coef 4 + 2) : aucune notion sur l'origine de la Terre, la
   spéciation ni l'évolution humaine (« évolution » : 0 occurrence).
2. **SVT Tle D, méiose et brassages génétiques** (`BAC_D`) : la génétique existe, mais pas de notion sur la
   gamétogenèse ni sur les brassages inter- et intrachromosomique (« brassage » : 0 occurrence). C'est le cœur de
   l'épreuve.
3. **SVT Tle D, secourisme et paramètres physiologiques** (`BAC_D`) : pression artérielle, arrêt cardiaque, infarctus,
   hémorragies. Aucune notion.
4. **Biology O Level, génétique, variation et division cellulaire** (`GCE_O`, `FORM_5`) : aucune notion de
   génétique (« genetic », « heredity », « mitosis » : 0 occurrence). Le chapitre est au syllabus F5 (S5).
5. **Mathematics O Level 0570, mesures** (`GCE_O`, matière obligatoire) : aires, volumes, longueurs d'arc. Aucune
   notion dédiée.
6. **Mathematics O Level 0570, notions taguées `FORM_5` mais pas `GCE_O`** : « Fonctions, composition et
   réciproque », « Fractions, forme standard et pourcentages », « Rapports, partage proportionnel et échelles »,
   « Suites géométriques et statistiques ». C'est un oubli de tag (correction d'une ligne), pas un contenu à écrire.
   À vérifier dans le fichier source.
7. ~~**Physique 1ère C, optique géométrique**~~ ✅ **Résolu (20 déc. 2026)** : couvert par `PF.PHY.INSTRUMENTS`
   (œil, loupe, microscope, lunette) taguée Probatoire C/E, avec leçon dédiée.
8. ~~**Maths 1ère C/E, limites et continuité**~~ ✅ **Résolu** : `PF.MATH.LIMITES_1` taguée Probatoire C/E (et D
   ajouté le 20 déc.), avec leçon.
9. **Physics O Level 0580, pression, son, lentilles** (`GCE_O`) : 0 occurrence de « pressure », « lens », « echo ».
10. **Pure Maths A Level 0765/0770, dérivation et fonctions circulaires** (`GCE_A`, P2 et P1 de 3 h) : pas de
    notion sur la dérivation, l'étude de courbes ni la trigonométrie, alors qu'elles sont au cœur du P2 commun.

## Détail par classe et matière

### 4e — `CL_4E` (classe, sans examen)

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| Maths | Nombres relatifs et rationnels (opérations) | P2 | prérequis du BEPC |
| Maths | Translations et vecteurs (somme) | P2 | prérequis des vecteurs de 3e |
| Maths | Repérage, distances et cercle | P3 | |
| Maths | Droites et plans de l'espace | P3 | |
| Maths | Troncature et arrondi | P3 | |
| PCT | Aimants, champ magnétique terrestre, boussole, électroaimants | P2 | 0 occurrence |
| PCT | Poussée d'Archimède | P2 | 0 occurrence |
| PCT | Principe des actions réciproques | P3 | |
| PCT | Engrais (chimie et environnement) | P3 | |
| PCT | Dessin technique (perspective, projection, cotation) | P3 | |

Partiel : élément chimique et tableau périodique (« Atomes et molécules »). Histoire : les 4 modules de S8 sont
couverts.

### 3e — `CL_3E`, `BEPC`

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| PCT | Production d'énergie électrique, courant et tension alternatifs | P1 | l'électricité domine l'épreuve de PCT au BEPC ; « alternati » : 0 occurrence |
| PCT | Pétrole brut, raffinage, gaz naturel et pollution | P2 | 0 occurrence |
| PCT | Matières plastiques | P2 | 0 occurrence |
| PCT | Machines simples (levier, palan) | P2 | la poulie apparaît dans la notion de transmissions |
| PCT | Moteur électrique et installation électrique domestique | P2 | |
| Histoire | Crise de 1929 et totalitarismes | P2 | module « crises et guerres du XXe siècle » |
| PCT | Dessin technique (lecture, coupe simple) | P3 | |
| Maths | Intervalles et encadrements | P3 | |

Hors programme selon S1 : les notions « Optique : réflexion, réfraction, lentilles » et « Mouvement, vitesse, poids et
masse » sont taguées 3e, mais S1 ne les place pas en 3e. Garder le tag `CL_3E`, mais ne pas les présenter comme
centrales pour le BEPC tant que le programme n'est pas lu.

### 2nde — `CL_2NDE` (classe, sans examen)

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| Maths | Statistiques (2nde C et A) | P2 | la notion existe, mais pas taguée 2nde |
| Maths | Dénombrement | P2 | n'existe qu'en 1ère |
| Physique | Mesure et incertitude, exploitation d'un graphique | P2 | 0 occurrence |
| Physique | Quantité de mouvement et interactions | P2 | |
| Physique | Moment d'une force, équilibre autour d'un axe fixe | P2 | « moment » : 0 occurrence |
| Chimie | Structure de Lewis | P2 | |
| Chimie | Volume molaire, loi d'Avogadro-Ampère, gaz parfaits | P2 | |
| Chimie | Tests d'identification des ions | P2 | |
| Maths | Rotation | P3 | n'existe qu'en 1ère |
| Physique | Transistors et montages simples | P3 | |
| Physique | Portes logiques | P3 | |
| Chimie | Introduction à la chimie organique, analyse élémentaire | P3 | |

### 1ère — `CL_1ERE`, `PROBATOIRE_C/D/E/TI/A`

**Tous les trous du 6 déc. sont comblés (rafraîchi le 20 déc. 2026).** Rappel du statut :

| Matière | Chapitre (ex-trou) | Statut | Notion de couverture |
|---|---|---|---|
| Maths C/E | Limites et continuité | ✅ comblé | `PF.MATH.LIMITES_1` (+ D ajouté le 20 déc.) |
| Physique C | Lentilles, œil, microscope, lunette | ✅ comblé | `PF.PHY.INSTRUMENTS` |
| Physique C | Générateurs, dipôles, point de fonctionnement | ✅ comblé | `PF.PHY.GENERATEURS` |
| Physique C | Chocs et quantité de mouvement | ✅ comblé | `FS.PHY.*` / notion quantité de mouvement |
| Physique C | Spectres lumineux et énergie du photon | ✅ comblé | `PF.PHY.SPECTRES` |
| Maths C | Géométrie analytique de l'espace et sphères | ✅ comblé | `PF.MATH.ESPACE_SPHERE` |
| Chimie | Composés aromatiques (benzène) | ✅ comblé | `PF.CHI.AROMATIQUES` |
| Maths C | Arcs capables | ✅ comblé (20 déc.) | rattaché à `FM.LIGNES_NIVEAU` (leçon + exercices) |
| Physique C | Transistor | ✅ comblé | couvert avec les générateurs/dipôles |

Ajouts du 20 déc. 2026 (trous de couverture par matière détectés hors scan du 6 déc.) :

| Matière | Chapitre | Statut | Notion |
|---|---|---|---|
| Géographie | Géo 1ère (cartographie, population, mondialisation) | ✅ taguée Probatoire C/D | `FH.GEO.*` (était Probatoire A seul) |
| Maths C/D | Statistiques (séries, moyenne, variance, écart-type) | ✅ créé | `MATH.STATS1` + leçon |
| SVT D | Reproduction sexuée des plantes à fleurs | ✅ créé | `SVT.REPRO_PLANTES` + leçon |

Philosophie 1ère : programme APC non lu, non mesuré.

### Terminale — `CL_TLE`, `BAC_C/D/E/TI/A`

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| SVT D | Évolution : naissance de la Terre, spéciation, évolution humaine | P1 | Bac D coef 4 + 2 |
| SVT D | Méiose, gamétogenèse, fécondation, brassages génétiques | P1 | |
| SVT D | Secourisme et paramètres physiologiques | P1 | |
| Philosophie A | Religion, justice, passions, espace et temps, art, technique | P1 | Bac A4 coef 4 ; « religion », « justice » : 0 occurrence |
| Philosophie (toutes séries) | Question africaine : panafricanisme, État de droit et démocratie | P1 | « panafrican », « démocratie » : 0 occurrence dans les notions de philo |
| Physique C/E | Réactions nucléaires provoquées (fission, fusion) | P1 | « fission » : 0 occurrence ; la notion « Radioactivité » ne les traite pas |
| Physique C/D/E | Incertitudes et analyse dimensionnelle | P2 | |
| Physique C/E | Effet Doppler | P2 | |
| Physique C/E | Effet Compton | P2 | |
| Physique C/E | Dipôles commandés et capteurs | P2 | |
| Chimie C/D/E | Solutions tampons | P2 | « tampon » : 0 occurrence |
| Chimie C/D/E | Dérivés d'acides (chlorures d'acyle, anhydrides) | P2 | |
| SVT D | Catastrophes naturelles, énergies renouvelables | P2 | |
| SVT D | Biotechnologies alimentaires, lutte biologique, valorisation des déchets | P2 | |
| Maths C/E | Isométries et déplacements (en Tle) | P2 | la notion existe en 1ère, pas taguée Tle |
| Physique C | Chaînes électroniques | P3 | |
| Physique C | Radioprotection | P3 | |
| SVT D | Échanges cellulaires (révision en Tle) | P3 | la notion existe en 2nde et en 1ère |

Philosophie C/D/E : les notions de logique et mathématiques et de connaissance du vivant ont 0 occurrence. Elles sont
regroupées sous la ligne « Philosophie A » ci-dessus, et à traiter avec elle.

### Forms 3 et 4 — `FORM_3`, `FORM_4` (classes, sans examen)

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| Biology F3 | Classification des êtres vivants | P2 | aussi absente en O Level |
| Biology F3 | VIH et paludisme | P2 | absents de `FORM_3` |
| Biology F4 | Micro-organismes, immunité et vaccins | P2 | |
| Biology F3 | Cycles de l'eau, du carbone et de l'azote | P3 | |
| Biology F3 | Agriculture et élevage | P3 | |
| Biology F4 | Sols | P3 | |
| Computer Science F3 | Saisie de données (data capture) | P3 | |
| Computer Science F3 | Multimédia et animation | P3 | |
| Computer Science F3 | Automatisation, IA et robots | P3 | |
| Computer Science F3 | Algorithmes, organigrammes, langages, HTML et CSS (déjà en F4, à taguer F3) | P3 | correction de tag |
| Computer Science F3 | Citoyenneté numérique, licences, informatique verte | P3 | |
| Computer Science F4 | Informatique embarquée et cloud ; organismes de régulation des TIC | P3 | |
| Computer Science F4 | Portes logiques (déjà en F5, à taguer F4) | P3 | correction de tag |

### Form 5 et O Level — `FORM_5`, `GCE_O`

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| Biology 0510 | Génétique, hérédité et variation | P1 | 0 occurrence |
| Biology 0510 | Division cellulaire (mitose, méiose) | P1 | |
| Biology 0510 | Classification | P1 | QCM 0510 : 10 questions de vocabulaire et de classification |
| Mathematics 0570 | Mesures : aires, volumes, longueurs d'arc | P1 | matière obligatoire |
| Mathematics 0570 | Logarithmes | P1 | |
| Mathematics 0570 | Notions `FORM_5` non taguées `GCE_O` (fonctions composées, fractions, rapports, suites géométriques) | P1 | correction de tag |
| Physics 0580 | Pression (solides, liquides, gaz) et lois des gaz | P1 | |
| Physics 0580 | Son et lentilles | P1 | |
| Biology 0510 | Biotechnologie | P2 | |
| Mathematics 0570 | Bases de numération | P2 | |
| Mathematics 0570 | Variation directe et inverse | P2 | |
| Chemistry 0515 | Métaux : série de réactivité, extraction, rouille | P2 | référence [non vérifié], mais 0 occurrence |
| Chemistry 0515 | Périodicité (groupes, tendances) | P2 | idem |

### Lower Sixth et A Level — `LOWER_6`, `GCE_A`

| Matière | Chapitre manquant | Priorité | Note |
|---|---|---|---|
| Pure Maths 0765/0770 | Dérivation et étude de courbes | P1 | partie pure commune, P2 de 3 h |
| Pure Maths 0765/0770 | Fonctions circulaires et trigonométrie | P1 | « trigonometric » : 0 occurrence |
| Pure Maths 0770 | Échantillonnage, tests d'hypothèse, loi de Poisson | P1 | « poisson », « hypothesis » : 0 occurrence |
| Physics 0780 | Mécanique : mouvement circulaire et gravitation | P1 | référence [non vérifié] ; la mécanique de base est absente |
| Physics 0780 | Ondes : interférences et diffraction | P1 | idem |
| Pure Maths 0765/0770 | Logique, ensembles et relations binaires | P2 | |
| Pure Maths 0765 | Moments, centres de masse, mouvement circulaire | P2 | |
| Physics 0780 | Induction, condensateurs, physique nucléaire | P2 | |
| Chemistry 0715 | Électrochimie, halogènes, polymères, spectroscopie | P2 | référence [non vérifié] |
| Chemistry 0715 | Fonctions organiques (carbonyles, amines) | P2 | |
| Biology 0710 | Immunité, évolution, classification, maladies tropicales | P2 | référence [non vérifié] |

## Non mesuré, faute de programme fiable

- Francophone : SVTEEHB de la 4e à la 1ère, français, littérature, anglais, géographie, ECM, informatique, histoire
  du 2nd cycle, philosophie de 1ère.
- Anglophone : English Language O Level, French, History, Geography (syllabus 0550 lu mais non relevé ici),
  Citizenship, Economics, Commerce, Accounting.
- À faire : réessayer `files.minesec.gov.cm` depuis un réseau camerounais pour les programmes APC du 1er cycle (maths,
  PCT, SVTEEHB, français). Chercher aussi chez sujetexa d'autres « fiches de progression harmonisées », comme S1 pour
  la PCT : SVTEEHB, maths, histoire-géographie.
