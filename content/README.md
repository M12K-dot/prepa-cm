# Cours préparés — consignes de rédaction

Tout le contenu pédagogique de Prépa CM est **écrit, sourcé et vérifié en amont**. Aucune IA ne génère de contenu en production. Le format exact est défini par `src/lib/lesson-content.ts` (schémas zod) et contrôlé par :

```
npx tsx scripts/check-content.mts <lot>
```

Exemple complet à imiter : `content/_modele/derivation-nombre-derive.json`.
Référentiel existant (examens et notions avec codes) : `content/_referentiel.json`.

## Fichiers d'un lot `<lot>` (ne jamais toucher aux fichiers d'un autre lot)

| Fichier | Contenu |
|---|---|
| `content/sources/<lot>.json` | tableau de sources (`sourceSchema`) ; ids préfixés `<lot>-` |
| `content/syllabus/<lot>-<suffixe>.json` | un programme officiel par fichier (`syllabusSchema`) ; id préfixé `<lot>-`, codes d'éléments préfixés `<LOT>.` en majuscules |
| `content/topics-new/<lot>.json` | tableau de notions nouvelles (`newTopicSchema`), seulement si le référentiel n'en a pas d'équivalent |
| `content/lessons/<lot>/<slug>.json` | une leçon par fichier (`lessonSchema`) ; slug préfixé `<lot>-` |

## Méthode de travail (sous-agents)

- Recherche bornée : au plus 8 consultations web au total. Si une page ne répond pas, passe à la suivante sans réessayer.
- Écris `content/sources/<lot>.json` dans les 10 premières minutes, puis le programme, puis **une leçon par écriture de fichier**, aussitôt rédigée.
- Leçon compacte : 12 à 20 Ko, pas plus. Mieux vaut plus de leçons justes que de longues leçons.
- Lance le validateur après chaque leçon et corrige tout de suite.
- Outils : PowerShell (Bash ne marche pas). Ne touche ni à la base, ni à prisma, ni au serveur.

## Règles non négociables

1. **Sources** : programmes officiels MINESEC / MINEDUB d'abord (minesec.gov.cm, minedub.gov.cm, OBC, GCE Board, IPN/inspection générale), puis manuels au programme et ressources institutionnelles. Pour chaque source : titre, auteur ou organisme, URL réellement consultée, matière, niveau, chapitre, type, date de consultation, fiabilité, conditions d'utilisation. **Ne jamais inventer** une référence, une URL ou un programme. Une source non retrouvée en ligne n'est pas citée.
2. **Programme** : les éléments du programme (`syllabus`) reprennent le découpage officiel en chapitres et savoirs. Si le texte officiel est introuvable, reconstitue-le à partir de sources fiables, mets `"official": false` et cite ces sources.
3. **Trois choses séparées** : le programme officiel (`syllabus`), les références consultées (`sources`) et le contenu original (`lessons`).
4. **Contenu 100 % original** : pas de copie de manuel, d'annale ou de site, pas de lien externe dans les leçons, pas de PDF, pas de téléchargement. Reformule, crée tes propres exemples, contextualisés au Cameroun (villes, prix en FCFA, réalités locales).
5. **Exactitude** : chaque calcul, date, définition et correction est vérifié. Une réponse attendue fausse est la pire erreur possible.
6. **Langue** : leçons francophones en français (`"locale": "fr"`), anglophones (GCE) en anglais (`"locale": "en"`), selon le programme du sous-système.
7. Statut des leçons écrites : `"TO_CHECK"` (à vérifier par un enseignant).

## Structure d'une leçon complète

Ordre conseillé des blocs (adapter à la matière : en histoire, `timeline` plutôt que `proof` ; en langues, `rule` de grammaire et activités de texte) :
`intro` → `explain` (≥2, avec `simpler` et `more` si utile) → `definition` → `rule` → `formula` → `proof` → `method` → `example` (≥2, un `extra: true` possible) → `figure` / `timeline` → `activity` (check ≥2, apply/practice ≥3, difficultés croissantes) → `mistake` (≥1) → `summary` → `flashcards` → `quiz` (≥5 activités, **dernier bloc**).

Chaque leçon : objectifs (≥2), compétences, prérequis (codes de notions), `syllabusRefs` (codes des éléments du programme couverts), `sources` (ids).

## Format des réponses (corrigées par `src/lib/grading.ts`, sans IA)

| kind | `answer` | autres champs |
|---|---|---|
| MCQ | id du bon choix, ex. `"b"` | `choices` (ids `a`…`f`, `whyWrong` sur les distracteurs) |
| TRUE_FALSE | `"v"` ou `"f"` | `choices: [{id:"v",label:"Vrai"},{id:"f",label:"Faux"}]` (`True`/`False` en anglais) |
| MULTI | ids séparés par virgules, ex. `"a,c"` | `choices` |
| NUMERIC | nombre avec point décimal, ex. `"-0.5"` | `tolerance` relative facultative |
| CLOZE | tableau JSON en chaîne, ex. `"[\"12\",\"cosinus\"]"` | `data.blanks` (un par trou `[1]`, `[2]`… dans le `prompt`) ; casse et accents ignorés |
| MATCH | objet JSON en chaîne, ex. `"{\"1\":\"b\",\"2\":\"a\"}"` | `data.left`, `data.right` |
| ORDER | ids dans le bon ordre, ex. `"f,d,s,r"` | `data.items` (présentés mélangés) |

Chaque activité a un `hint` (indice) et des `steps` (correction détaillée pas à pas).
Le Markdown permis : paragraphes, `**gras**`, `*italique*`, listes `- ` et `1. `. Formules en texte Unicode (x², √, ≤, π, →), pas de LaTeX.
