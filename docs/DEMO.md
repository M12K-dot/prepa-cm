# Script de démo — Prépa CM (10 minutes)

Public : parent, chef d'établissement, investisseur. Fil rouge : **Awa, Tle C à Douala, vise l'ENSP.**

## Avant la démo (2 minutes)

```powershell
npm run demo:reset
```

```powershell
npm run dev
```

- Ouvrir http://localhost:3000 dans un navigateur, fenêtre étroite (≈ 400 px) pour montrer le rendu téléphone.
- Comptes (valeurs de test locales, créées par le seed) :
  - élève : `eleve.demo@prepa.test` / `Demo-Prepa-2027`
  - parent : `parent.demo@prepa.test` / `Demo-Prepa-2027`
  - admin : `admin@prepa.test` / `Admin-Prepa-2027`

## 1. Le problème (30 s)

« Awa a 7 mois avant le concours de l'ENSP. Elle ne sait pas par où commencer, et ses parents ne savent pas si elle avance. »

## 2. Diagnostic (2 min) — compte élève

1. Se connecter : on arrive directement sur le **diagnostic de 10 questions**, une par notion.
2. Répondre vite (se tromper exprès sur 3 ou 4 questions).
3. Montrer la **correction pas à pas** : chaque étape, et pourquoi la réponse donnée est fausse.

Message : « En 10 minutes, on sait où sont ses lacunes. »

## 3. Lacunes et plan J-90 (2 min)

1. « Mes notions » : lacunes en rouge, notions fragiles, acquis.
2. « Générer mon plan J-90 » : compte à rebours jusqu'à l'examen, **3 exercices ce soir**, les 7 jours suivants.
3. Faire un exercice du soir : verdict, correction, la maîtrise de la notion bouge.

Message : « Le plan s'adapte tous les soirs : plus de travail sur les lacunes, révisions espacées sur les acquis. »

## 4. Épreuve blanche et classement (1 min 30)

1. « Épreuves blanches » → ENSP n°1 → répondre → note sur 20.
2. Classement : rang et percentile parmi les candidats, **pseudonymes uniquement** (aucun nom affiché).

## 5. Monétisation (1 min 30)

1. Relancer l'épreuve blanche : la formule gratuite (3 exercices par jour, 1 épreuve blanche par mois) bloque et propose les formules.
2. `/pricing` : Découverte (gratuit), Essentiel 3 000 FCFA, Premium 8 000 FCFA par mois.
3. Montrer le paiement Orange Money / MTN MoMo **sans le valider** (SasPay n'a pas de bac à sable : tout paiement est réel).

## 6. Le parent (1 min) — compte parent

1. Se déconnecter, se connecter en parent : rapport de la semaine d'Awa (exercices, réussite, jours actifs, temps).
2. Le détail par notion est réservé au Premium : argument de vente pour les parents.
3. Côté élève, « Mon compte » : l'élève voit qui la suit et peut retirer un parent.

## 7. L'administration (1 min) — compte admin

1. `/admin` : revenus du mois, évolution sur 6 mois, répartition par formule.
2. Prix modifiables (tracés), section « À revoir » (paiements incomplets, envois en échec).

## Questions fréquentes

- **Connexion faible ?** Pages légères (< 125 Ko de JS), et en Essentiel/Premium les exercices du soir marchent hors ligne puis se synchronisent.
- **Rappels ?** Chaque soir à 17 h par WhatsApp, SMS si WhatsApp échoue, seulement avec consentement et numéro vérifié par code.
- **Données ?** Numéro chiffré, export et suppression du compte en un clic, conformes à la loi camerounaise et au RGPD.

## Après la démo

```powershell
npm run demo:reset
```
