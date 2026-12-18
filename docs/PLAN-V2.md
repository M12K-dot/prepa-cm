# Plan v2 — tous les examens, toutes les matières, épreuves interactives

Demande (2026-12-05) : classes intermédiaires, BEPC, Probatoire et BAC toutes séries, concours (sciences,
lettres, gestion), sous-système anglophone (GCE O/A Level), toutes les matières ; épreuves où l'élève répond
directement sur le sujet, au format réel (chrono, barème, note sur 20), avec figures et rédactions corrigées.

## Pourquoi seuls le BAC C et l'ENSP apparaissaient

L'inscription ne propose que les examens dont au moins une notion a une question de diagnostic. Les 10 notions
existantes sont rattachées aux filières BAC et CONCOURS seulement : BEPC et Probatoire restaient cachés.

## Sources de contenu

- **Exercices originaux** écrits pour la plateforme, conformes aux programmes MINESEC / GCE Board, au format et au
  barème des examens réels (durée, nombre de parties, types de questions). Ils ne copient pas de sujet existant.
- **Sujets de l'administrateur** (PDF, photos) importés en brouillon, relus puis publiés (phase 12). L'administrateur
  doit détenir les droits de diffusion des sujets et corrigés qu'il importe : les sites d'annales listés dans le
  répertoire fourni (`docs/sources/repertoire-epreuves.json`, onglet admin « Sources ») servent de repère de format, leurs textes et corrigés ne sont pas recopiés.
- Tout contenu passe par une relecture enseignant avant le lancement commercial.

## Phases

| Phase | Contenu | Livrable vérifiable |
|---|---|---|
| 7 ✅ (déc. 2026) | Socle : catalogue complet (classes 4e→Tle et Form 3→Lower Sixth, BEPC, Probatoire et BAC A/C/D/E/TI, GCE O/A, 11 concours), notions rattachées aux examens (et non plus aux filières), 6 nouveaux types de questions (vrai/faux, choix multiples, texte à trous, appariement, remise en ordre, rédaction), figures SVG, **copie interactive** (sujet complet, réponse sur la copie, chrono, « à revoir », navigation, sauvegarde automatique, envoi automatique à 0), barème par question avec points partiels, rédaction auto-évaluée avec grille | Tous les examens visibles à l'inscription ; épreuve de démonstration multi-types jouable de bout en bout |
| 8 🟡 (déc. 2026, local) | Toutes matières, classes et examens dont les épreuves sont disponibles. Fait : relevé des 42 sources (docs/sources/scan/), 676 notions et 3 484 exercices, 59 examens couverts, diagnostic par matière, jusqu'à 3 épreuves blanches par examen × matière, validateur de contenu, choix de QCM tournés. Reste : déploiement, relecture enseignant, partie B des épreuves blanches, Kamerpower/AlloSujets à finir | ≥ 1 diagnostic par examen, 1 épreuve blanche par examen et par matière principale |
| 9 | Lettres et sciences humaines : français, anglais, histoire-géographie, ECM, philosophie ; rédactions (dissertation, commentaire, résumé) | Épreuves de rédaction avec corrigé type et grille |
| 10 | Concours : ENSP, ENS (sciences et lettres), FMSB, IUT, ENSPT, FASA, ESSEC, ESSTIC, ENAM, IRIC | 1 épreuve blanche par concours, classement par concours |
| 11 | Anglophone : GCE O Level et A Level (contenus rédigés en anglais d'abord), Form 3 → Upper Sixth | Parcours complet en anglais |
| 12 | Import des sujets de l'administrateur : PDF/photo → brouillon structuré → relecture → publication | Un sujet importé jouable en copie interactive |

Chaque phase se termine par les tests, une vérification navigateur, un déploiement et la mise à jour du README.
