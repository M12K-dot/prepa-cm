# Logo — 3 directions (nom provisoire « Prépa CM »)

> **Décision (5 décembre 2026) : direction A · Marches retenue.** Les directions B et C restent ici pour mémoire.

Le nom n'est pas arrêté. Chaque direction repose donc sur deux pièces séparées :

- un **symbole autonome**, sans lettre ni mot, qui fonctionne seul (favicon, icône d'application, avatar de réseau social) ;
- un **logotype** : le nom écrit en police système à côté du symbole. On change le nom sans toucher au symbole.

Ouvrez `apercu.html` dans un navigateur pour voir les 3 directions aux tailles 16, 32, 64 et 256 px, en clair et en sombre, dans un en-tête mobile de 380 px et sur un écran d'accueil. Le champ « Nom à tester » remplace le nom dans les maquettes.

## Fichiers

Pour chaque direction `<d>` (`marches`, `copie`, `anneau`) :

| Fichier | Usage |
|---|---|
| `logo-<d>-symbole.svg` | Symbole couleur, carré 64×64. Favicon, icône d'application, avatar. |
| `logo-<d>-horizontal.svg` | Symbole + nom, pour fond clair (232×64). |
| `logo-<d>-sombre.svg` | Symbole + nom sur fond sombre `#0B1220` (fond inclus). |
| `logo-<d>-mono.svg` | Version une couleur (`#0F172A`), symbole + nom. |
| `logo-<d>-mono-symbole.svg` | Symbole seul en une couleur. Tampons, impression noir et blanc, gravure. |

Tous les SVG sont écrits à la main. Ils n'ont aucune image matricielle ni police externe. La version monochrome découpe le motif avec un `<mask>`. Le motif est donc transparent et laisse voir le support.

## Règles communes

- **Zone de protection** : laissez autour du symbole une marge vide d'au moins 1/4 de son côté (16 px pour un symbole de 64 px).
- **Taille minimale** : 16 px pour le symbole seul, 24 px de haut pour le logo horizontal. Sous 24 px, utilisez le symbole seul.
- **Coins** : le carré a un rayon de 14/64 (22 %). Sur iOS et Android, donnez à l'OS le carré **sans** arrondi s'il applique son propre masque. Retirez alors `rx="14"` dans une copie d'export.
- **Interdits** : déformer, faire pivoter, changer les couleurs hors palette, ajouter une ombre ou un contour, placer le logo couleur sur une photo chargée (prenez la version mono ou sombre).
- **Contraste** : tout texte du logotype atteint au moins AA (4,5:1). Les ratios sont calculés ci-dessous.
- **Juridique** : aucun drapeau, aucune armoirie, aucun emblème officiel, aucune lettre. Avant le dépôt du nom, faites une recherche d'antériorité à l'OAPI sur le symbole retenu.

## Typographie du logotype

Police système en gras (700), sans téléchargement : `Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif`.
Windows affiche Segoe UI, Android Roboto, et Apple Helvetica Neue. Le rendu varie donc un peu selon l'appareil, mais la page reste légère et rien ne casse hors ligne.
Pour un rendu identique partout, une fois le nom choisi, vectorisez le texte dans un éditeur (Inkscape : *Chemin › Objet en chemin*) et gardez une copie avec `<text>` pour les prochaines modifications.

Le nom a deux couleurs : le premier mot est en encre, le second dans la couleur de la marque. Avec un nom d'un seul mot, gardez un seul `tspan` dans la couleur d'encre.

## Changer le nom dans le logotype

Dans `logo-<d>-horizontal.svg`, `-sombre.svg` et `-mono.svg`, modifiez la ligne `<text>` :

```xml
<text x="78" y="43" ... ><tspan>Prépa</tspan><tspan fill="#047857"> CM</tspan></text>
```

1. Remplacez `Prépa` et ` CM` par le nouveau nom. Gardez l'espace au début du second `tspan`.
2. Si le nom est plus long, élargissez `viewBox` et `width` de la balise `<svg>` (environ 17 px par caractère à 31 px de corps). Pour `-sombre.svg`, élargissez aussi le `<rect>` de fond.
3. Mettez à jour `<title>` et `aria-label`.

Le symbole ne change pas.

---

## A · Marches

**Idée.** Trois marches montent vers un point d'or. Elles disent la progression pas à pas du plan J-90, et le point représente l'objectif atteint, le jour J. L'image est universelle : elle ne dépend d'aucune langue et parle autant à l'élève (« je monte ») qu'au parent (« il avance »). Les marches anguleuses donnent de la rigueur, le point d'or de la chaleur.

**Palette.**

| Rôle | Hex | Note |
|---|---|---|
| Émeraude (marque) | `#047857` | = Tailwind `emerald-700`, couleur actuelle de l'interface |
| Or soleil (accent) | `#FBBF24` | = `amber-400`, point d'objectif |
| Encre (texte) | `#0F172A` | = `slate-900` |
| Émeraude clair (sombre) | `#34D399` | = `emerald-400`, « CM » sur fond sombre |
| Fond sombre | `#0B1220` | |

**Contrastes.** Encre sur blanc 17,9:1. Émeraude sur blanc 5,5:1 (AA). Blanc sur émeraude 5,5:1. `#F8FAFC` sur sombre 17,9:1. Émeraude clair sur sombre 9,7:1. Point d'or sur émeraude 3,3:1 : il passe le seuil graphique de 3:1.

**Usage.** C'est la direction compatible sans changement avec l'interface actuelle : les boutons `emerald-700` restent tels quels. Le point d'or peut servir d'accent pour les succès (série tenue, objectif atteint), mais jamais pour du texte sur blanc.

## B · Copie

**Idée.** Une copie d'examen cornée, validée par un trait d'or qui dépasse de la feuille. Elle dit « travail corrigé », et le trait qui déborde dit « réussir au-delà de l'attendu ». C'est la direction la plus rassurante pour les parents : bleu nuit et or évoquent le sérieux des institutions sans en copier aucune. Elle reprend une icône courante (feuille + coche), mais le trait qui sort du cadre la rend propre à la marque.

**Palette.**

| Rôle | Hex | Note |
|---|---|---|
| Bleu nuit (marque, texte) | `#1E2B5C` | |
| Or (accent) | `#F5B700` | trait de validation, « CM » sur sombre |
| Lavande (coin corné) | `#C7D2FE` | = `indigo-200` |
| Ambre texte | `#B45309` | = `amber-700`, « CM » sur clair |

**Contrastes.** Bleu nuit sur blanc 13,5:1. Ambre sur blanc 5,0:1 (AA). Or sur sombre 10,4:1. L'or sur la feuille blanche ne fait que 1,8:1, d'où le **liseré bleu nuit** sous le trait. Gardez ce liseré dans tout export.

**Usage.** Elle demande de changer la couleur de l'interface (émeraude → bleu nuit). N'écrivez jamais de texte en or sur fond blanc. C'est le symbole le plus chargé (4 formes) : il reste lisible à 16 px, mais c'est le moins net des trois.

## C · Anneau

**Idée.** Un anneau de progression rempli aux trois quarts entoure un chevron montant. L'anneau est le motif des applications d'apprentissage (maîtrise d'un chapitre, compte à rebours J-90) et le chevron dit « on monte ». La latérite et la crème donnent une identité chaude, ancrée dans les couleurs de la terre et du marché, sans aucun symbole national.

**Palette.**

| Rôle | Hex | Note |
|---|---|---|
| Latérite (marque) | `#C2410C` | = `orange-700` |
| Crème (anneau) | `#FFF4E6` | |
| Latérite claire (piste) | `#E07A4F` | partie non remplie de l'anneau |
| Encre (chevron, texte) | `#1C1917` | = `stone-900` |
| Orangé clair (sombre) | `#FB923C` | = `orange-400`, « CM » sur fond sombre |

**Contrastes.** Encre sur blanc 17,5:1. Latérite sur blanc 5,2:1 (AA). Crème sur sombre 17,2:1. Orangé clair sur sombre 8,3:1. Chevron encre sur latérite 3,4:1 (graphique ≥ 3:1).

**Usage.** C'est la direction la plus chaleureuse et la plus « app ». Elle ne doit jamais avoir de point plein au centre : un anneau avec un point central sur fond rouge-orangé rappelle trop une cible, logo d'une grande marque. Sur l'interface, l'orange pour les boutons rend les erreurs (rouge) moins distinctes. Il faudrait alors revoir les couleurs d'état.

---

## Recommandation : A · Marches

1. **Zéro migration.** La couleur de marque est déjà `emerald-700` dans l'interface en ligne. On peut adopter le symbole demain (favicon, icône PWA, en-tête) sans toucher aux couleurs de `src/`.
2. **Le meilleur à 16 px.** Les trois formes (marches + point) restent distinctes en favicon et sur un écran d'entrée de gamme peu dense. C'est la silhouette la plus simple des trois.
3. **Le bon message pour les deux publics.** L'élève y voit une progression pas à pas vers un but proche, ce qui le motive. Le parent qui paie y voit une méthode et un chemin, ce qui le rassure. Elle reste sérieuse sans tomber dans le diplôme ou le livre.
4. **Indépendante du nom et de la langue.** Les marches et le soleil se lisent en français comme en anglais (GCE), au collège comme en prépa de concours.
5. **Vert = réussite.** Le vert porte déjà le sens « correct / validé » dans l'interface. Il renforce la promesse au lieu de la concurrencer.

**Second choix : B · Copie**, si l'équipe veut un positionnement plus institutionnel, axé « parents », et accepte de passer l'interface au bleu nuit.

**Prochaines étapes, une fois la direction validée :**

- exporter `favicon.ico` (16/32/48), `apple-touch-icon.png` (180) et les icônes PWA (192/512, maskable sans coins arrondis) depuis `logo-marches-symbole.svg` ;
- vectoriser le nom définitif ;
- faire la recherche d'antériorité (OAPI) avant tout dépôt.
