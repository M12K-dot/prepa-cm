# Prépa CM — plateforme adaptative BEPC / BAC / Concours (Cameroun)

LMS adaptatif : diagnostic initial, plan J-90, annales corrigées pas à pas, examens blancs, classement anonyme.
Stack : Next.js 15 (App Router) + TypeScript strict + Tailwind, PostgreSQL + Prisma, Auth.js v5, zod, next-intl (fr/en).

> État : **6 phases livrées** : scénario élève, monétisation SasPay, suivi parent, administration, rappels WhatsApp/SMS,
> données personnelles, hors ligne, robustesse (file de tâches, quotas atomiques, journal, santé), tests et démo.

## Installation (machine neuve)

Prérequis : **Node.js 22 ou plus** et npm. Ni Docker ni Postgres à installer.

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000. Au premier `npm run dev`, le script `scripts/bootstrap.mjs` :

1. crée `.env` depuis `.env.example` avec des secrets locaux aléatoires (un `.env` existant n'est jamais modifié) ;
2. démarre le Postgres local (`prisma dev`, sans Docker) s'il est éteint ;
3. applique les migrations versionnées (`prisma/migrations`) ;
4. charge les données de démo si la base est vide.

Les lancements suivants ne font que vérifier (quelques secondes). Pour passer cette étape : `SKIP_BOOTSTRAP=1`.
Si `prisma dev` choisit un autre port que 51214, reporter l'URL affichée par `npm run db:dev` dans `DATABASE_URL`
(en gardant `&pgbouncer=true&connection_limit=1` : le Postgres local n'accepte qu'une connexion) et `DIRECT_URL`.

## Scripts

| Script | Rôle |
|---|---|
| `npm run dev` | serveur de développement |
| `npm run db:dev` | Postgres local sans Docker, en arrière-plan (`npx prisma dev stop` pour l'arrêter) |
| `npm run db:migrate` | applique les migrations (`prisma migrate deploy`) |
| `npm run db:new -- --name x` | crée une nouvelle migration après modification du schéma |
| `npm run db:seed` | données de démo, relançable sans doublons (`-- --content-only` : contenus et formules seulement, pour la production) |
| `npm run demo:reset` | remet l'élève de démo à zéro (diagnostic à repasser) pour rejouer la démo |
| `npm test` | tests unitaires (Vitest) |
| `npm run test:all` | tests unitaires + intégration base (lit `.env`) |
| `npm run typecheck` | vérification TypeScript |
| `npm run build` | build de production |

## Démo du scénario

Script de présentation en 10 minutes (élève, parent, admin) : [docs/DEMO.md](docs/DEMO.md).

Compte de démo créé par le seed (valeurs de test locales, jamais en production) :
`eleve.demo@prepa.test` / `Demo-Prepa-2027` (modifiable avec la variable `DEMO_PASSWORD` avant le seed).
Profil : Tle C, Douala, vise l'ENSP.

1. Se connecter, puis « Diagnostic » : choisir une matière (10 questions au plus, une par notion), autant de matières que voulu.
2. Valider : correction pas à pas de chaque question, avec l'explication de l'erreur.
3. « Mes notions » : lacunes, notions fragiles, acquis ; bouton « Générer mon plan J-90 ».
4. « Mon plan » : J-x avant l'examen, 3 exercices ce soir, les 7 jours suivants.
5. Un exercice : réponse, verdict, correction pas à pas ; la maîtrise de la notion est mise à jour.
6. « Épreuves blanches » → épreuve ENSP → note sur 20 → classement anonyme (pseudonymes seulement).
7. « Épreuve de démonstration ENSP (tous types de questions) » : la copie interactive (voir ci-dessous).

## Catalogue et copie interactive

- **Catalogue** : 55 examens visibles à l'inscription, groupés par type : classes (4e → Tle, Form 3 → Lower Sixth),
  BEPC, Probatoire et BAC A/C/D/E/TI, GCE O/A Level, enseignement technique (CAP, Probatoire et BAC techniques, BT,
  GCE TVEE, BTS, HND), 26 concours. Un examen sans contenu est marqué « (bientôt) ».
  Les notions sont rattachées aux examens (`Topic.examCodes`), plus aux filières.
- **8 types de questions** (`src/lib/grading.ts`, réponse toujours stockée en texte) : QCM, numérique, vrai/faux,
  choix multiples (bonne case +1, mauvaise −1, jamais négatif), texte à trous `[1] [2]…`, appariement,
  remise en ordre (un élément déplacé ne coûte qu'un élément), rédaction.
- **Barème** : chaque question a ses points (`Exercise.points`) ; points partiels ; note sur 20.
- **Figures** : SVG stocké en base, affiché dans une balise `<img>` (data URI) : aucun script de la figure ne s'exécute.
- **Copie interactive** (`/mock/[id]`) : sujet complet, chrono recalé sur l'heure du serveur, « à revoir »,
  grille de navigation, sauvegarde automatique (serveur toutes les 1,5 s + appareil en cas de coupure),
  envoi automatique à 0. Une copie rendue en retard est corrigée sur la dernière sauvegarde faite à temps.
- **Rédaction** : notée 0 à l'envoi, puis l'élève lit le corrigé type et coche la grille (une seule fois) ;
  la note est recalculée. Les rédactions ne modifient pas la maîtrise des notions.
- **Sources** : répertoire de 42 sites et archives d'épreuves (`docs/sources/repertoire-epreuves.json`), visible
  dans l'onglet admin « Sources ». Repère de format seulement : aucun sujet n'est recopié sans droit de diffusion.
- **Contenus (phase 8)** : 676 notions, 3 484 exercices corrigés pas à pas, bilingues, rédigés pour Prépa CM
  (aucun sujet recopié). 23 matières, toutes les classes de la 4e à la Tle et de la Form 3 à la Lower 6th, BEPC,
  Probatoire et BAC toutes séries, GCE O/A et TVEE, technique (CAP, BT, BTS, HND) et tous les concours du catalogue,
  dont ENIEG, Trésor, IDE et Eaux et forêts. Fichiers `prisma/seed/content-*.mts`, raccourcis dans `kit.mts`.
  Contrôle : `node prisma/seed/validate.mts <fichier>` (1 diagnostic QCM/numérique par notion, bilingue, réponses
  valides, grille pour les rédactions), repris par `tests/content.test.ts`. Les choix des QCM tournent selon l'id de
  l'exercice (`displayOrder`) : la bonne réponse n'est plus toujours en tête.
- **Diagnostic par matière** : la page Diagnostic liste les matières de l'examen visé (à faire, en cours, score) ;
  chaque session porte `examCode` et `subjectCode`. Changer d'examen abandonne les diagnostics en cours.
- **Épreuves blanches par matière** : jusqu'à 3 par examen × matière (`mock-<examen>-<matière>[-n]`), notions
  entrelacées ; la page les range par matière.
- **Relevé des sources** : `docs/sources/scan/*.md` (5 relevés, ~415 PDF lus). MINESEC injoignable ; certificats
  expirés (Orniformation, CollectionBrain) non contournés ; Kamerpower limité à 6 téléchargements par 24 h.
- **Références** : `docs/sources/programmes.md` (chapitres par niveau), `examens.md` (structure des épreuves
  relevée sur ~45 sujets), `concours.md` (26 concours). Programmes francophones non vérifiés sur texte officiel.
- Épreuves de démonstration multi-types : `mock-demo-ensp` (ENSP) et `mock-demo-bacc` (BAC C), test `tests/mock-copy.test.ts`.

Le même parcours tourne en test automatisé : `tests/scenario.test.ts` (`npm run test:all`, base migrée et seedée).

## Formules et paiement (SasPay)

Formules en base (table `Plan`, seed) : Découverte 0 FCFA (3 exercices/jour, 1 épreuve blanche/mois),
Essentiel 3 000 FCFA (15/jour, 4/mois), Premium 8 000 FCFA (illimité). Un paiement = 30 jours ;
la même formule repayée se prolonge à la suite, une autre formule démarre tout de suite.

Parcours : `/pricing` → `/checkout/<FORMULE>` (réseau, numéro, consentement au débit) → `/billing/<id>`.

1. `POST /payments/softpay/` avec `amount` en chaîne (`"3000.00"`), devise XAF, pays CM, notre référence `PCM-<uuid>` en clé d'idempotence.
2. Le paiement reste **PENDING** tant que `GET /payments/{id}/verify/` n'a pas répondu SUCCESS ou FAILED.
   OTP demandé par le réseau → `POST /payments/{id}/confirm-otp/`.
3. Succès : on enregistre le montant **renvoyé par l'API**. S'il est inférieur au prix, pas d'abonnement et une ligne
   `payment_underpaid` dans `AuditLog` pour revue.
4. Webhook `POST /api/webhooks/saspay` : signature HMAC-SHA256 sur `{timestamp}.{corps}` (`X-Webhook-Signature`,
   `X-Webhook-Timestamp`), tolérance 5 min, dédoublonné par `WebhookEvent`. Il déclenche seulement une vérification.
5. Rapprochement quotidien `GET /api/cron/reconcile` (Vercel Cron, `vercel.json`, en-tête `Authorization: Bearer $CRON_SECRET`) :
   revérifie les paiements en attente, classe en échec ceux de plus de 48 h.

Limites de débit : 5 paiements/heure par élève, 5 OTP/15 min par paiement, 20 vérifications/10 min, 120 webhooks/min par IP.

**Avant la production :**
- confirmer les codes réseau Cameroun (`orange_cm`, `mtn_cm` supposés) dans le tableau de bord SasPay (`src/server/payment.ts`) ;
- déclarer l'URL du webhook et copier son secret dans `SASPAY_WEBHOOK_SECRET` ;
- **SasPay n'a pas de bac à sable** : une clé `sk_test_` débite réellement. Tester avec un petit montant (formule de test à 100 FCFA par exemple) sur un numéro qu'on contrôle.

Les tests (`tests/saspay.test.ts`, `tests/payment.test.ts`) simulent SasPay : aucun appel réseau, aucun débit.

## Comptes de démo (seed)

Valeurs de test locales, à ne jamais réutiliser en production :

| Rôle | E-mail | Mot de passe |
|------|--------|--------------|
| Élève | `eleve.demo@prepa.test` | `Demo-Prepa-2027` (`DEMO_PASSWORD`) |
| Parent (lié à l'élève) | `parent.demo@prepa.test` | `Demo-Prepa-2027` (`DEMO_PASSWORD`) |
| Admin | `admin@prepa.test` | `Admin-Prepa-2027` (`ADMIN_PASSWORD`) |

Le seed crée aussi 14 paiements fictifs réussis (un tous les 12 jours) pour alimenter le tableau des revenus.

## Suivi parent

L'élève trouve son **code parent** dans « Mon compte ». Le parent le saisit dans `/parent` (10 essais/heure).
Toujours visible : exercices et réussite des 7 derniers jours, jours travaillés, avancement du plan, J-x avant l'examen.
Avec la formule **Premium** de l'élève : niveau par notion et notes des épreuves blanches. Un parent ne voit que ses enfants liés.

## Administration (`/admin`, rôle ADMIN)

Revenus du mois (montants **encaissés**, heure de Douala) et du mois précédent, barres sur 6 mois, détail par formule
(revenu, paiements, abonnés actifs), paiements en attente et échoués, nombre d'élèves et de parents, 20 derniers paiements.
Les prix des formules payantes se changent ici (100 à 1 000 000 FCFA) ; chaque changement est tracé dans `AuditLog`.
Un compte admin se crée par le seed ou en base (`User.role = 'ADMIN'`) : pas d'inscription admin en ligne.

## Notifications WhatsApp / SMS

L'élève saisit son numéro dans « Mon compte » et coche le consentement aux rappels. Le numéro n'est enregistré
(chiffré AES-256-GCM) qu'après saisie du **code à 6 chiffres** reçu par SMS (WhatsApp en repli) : code haché HMAC,
valable 10 min, 5 essais, 3 envois par heure par compte et par numéro. En développement sans fournisseur, le code
s'affiche dans le terminal (`dev_phone_code`) ; en production, l'élève voit « impossible d'envoyer le code ».
- Rappel du soir : `GET /api/cron/notify` (Vercel Cron, 16 h 07 UTC = 17 h 07 à Douala), un seul par jour, seulement s'il reste des exercices.
- Confirmation de paiement : envoyée dès l'activation de l'abonnement.

Envoi par **WhatsApp Cloud API** (modèles `prepa_daily_reminder`, `prepa_payment_success` et `prepa_phone_otp`, langue `fr`/`en`, à créer et faire
approuver dans Meta Business Manager), puis **SMS en repli** si WhatsApp échoue. La passerelle SMS attendue reçoit
`POST SMS_API_URL` avec `{ "to": "+2376…", "message": "…" }` et la clé en `Bearer` : adapter `sendSms` (`src/server/notify.ts`)
au fournisseur choisi. Chaque envoi est tracé dans `Notification` (canal réellement utilisé, échec éventuel) et passe
par la file de tâches (voir « Robustesse ») : 3 essais espacés avant l'échec définitif.

## Données personnelles

« Mon compte » : téléchargement de toutes les données en JSON (`/api/account/export`, 5/heure) et suppression du compte
(ressaisie de l'e-mail et du mot de passe s'il existe). L'élève voit aussi les parents qui le suivent, peut en retirer
un et changer son code parent (l'ancien cesse de marcher). Sans paiement, tout est effacé. Avec paiements, les reçus restent pour la comptabilité, rattachés
à un compte anonymisé ; profil, réponses, plans, notifications, numéro et réponse brute de SasPay sont effacés.
Une session encore ouverte ailleurs est refusée dès la page suivante (`deletedAt`).

## Mode hors ligne

- Service worker `public/sw.js` (actif en production) : fichiers statiques en cache, pages déjà ouvertes disponibles sans réseau, page `/offline` sinon.
  Les pages en cache sont effacées à la connexion et sur l'accueil (téléphone partagé).
- Formules **Essentiel et Premium** : les exercices du soir sont préchargés à l'ouverture du plan. Sans réseau, la réponse
  est gardée sur le téléphone (une file par compte) puis envoyée à `POST /api/sync` au retour du réseau. Le `clientId`
  rend l'envoi rejouable sans doublon ; l'heure du téléphone est bornée (pas dans le futur, 7 jours au plus).

## Robustesse

- **File de tâches en base** (table `Job`, `src/server/jobs.ts`) plutôt que pg-boss : Vercel n'a pas de processus
  permanent pour écouter une file, et la base locale `prisma dev` n'accepte qu'une connexion. Chaque tâche est réservée
  par `FOR UPDATE SKIP LOCKED` avec un bail de 5 min (un exécutant mort libère sa tâche), relancée après 1, 2, 4 min…
  puis classée `DEAD` après 3 essais (visible dans `/admin`, section « À revoir »). Exécution : juste après la réponse
  HTTP (`after()` de Next) et en rattrapage par les deux crons quotidiens. Gestionnaires : `src/server/worker.ts`.
- **Quotas atomiques** : la vérification et l'écriture d'une réponse ou d'un examen blanc se font dans une transaction
  protégée par un verrou consultatif Postgres par élève (`pg_advisory_xact_lock`) : une rafale de requêtes ne dépasse pas le plafond.
- **Synchro hors ligne** : chaque réponse du lot est validée à part ; une réponse abîmée est rejetée seule. Lots de 50 au plus.
- **Journal** : une ligne JSON par événement (`src/lib/log.ts`) sur stdout/stderr, lue par les journaux Vercel.
  Clés sensibles retirées (téléphone, e-mail, mot de passe, jeton, OTP…), numéros et e-mails masqués dans les textes.
- **Ménage quotidien** (cron `reconcile`) : limites de débit expirées, tâches terminées (30 j) ou mortes (90 j), codes OTP périmés.
- **Supervision** : `GET /api/health` répond 200 si la base répond, 503 sinon. À brancher sur UptimeRobot ou Better Stack (gratuits).
- **En-têtes** : HSTS 2 ans, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`. Pages d'erreur et 404 traduites.
- **Sauvegardes** : Supabase gratuit ne fournit pas de sauvegarde téléchargeable. Copie hebdomadaire sur le PC de
  l'administrateur, sans `pg_dump` (`scripts/backup.mjs` : chaque table en JSON compressé, 8 copies gardées dans
  `~/.prepa-cm/backups`). L'URL de la base (même valeur que `DIRECT_URL` en production) va dans
  `~/.prepa-cm/backup.env`, hors du dépôt, sous la forme `BACKUP_DATABASE_URL="postgresql://…?schema=prepa"`.

  ```powershell
  npm run db:backup
  ```

  Tâche planifiée Windows « Prépa CM — sauvegarde » chaque dimanche à 3 h 15 (journal : `~/.prepa-cm/backups/backup.log`).
  Production : rôle `prepa_backup` en **lecture seule** sur le schéma `prepa` (créé avec une empreinte SCRAM, le mot de
  passe n'existe que dans `backup.env`), pooler port 5432, `&connect_timeout=60` (résolution DNS parfois lente).
  Restauration dans une base **vide** déjà migrée (`npx prisma migrate deploy`) ; le script refuse une base non vide.
  Il faut alors une URL avec droits d'écriture (rôle `prepa_app` ou `postgres`) dans `BACKUP_DATABASE_URL`, pas `prepa_backup` :

  ```powershell
  npm run db:restore -- C:\Users\<vous>\.prepa-cm\backups\prepa-2027-01-03T02-15-00-000Z.json.gz
  ```

  Les copies contiennent des données personnelles (numéros chiffrés, e-mails) : ne pas les mettre dans un dossier synchronisé public.

## Déploiement (Vercel + Neon)

1. **Base** : Neon (région Frankfurt) ou Supabase. Déploiement actuel : projet Supabase « prepa-cm » (Paris,
   `eu-west-3`), rôle dédié `prepa_app` propriétaire du schéma `prepa` (le rôle `postgres` n'est pas utilisé par l'app).
   `DATABASE_URL` = URL poolée (`prepa_app.<ref>@aws-0-eu-west-3.pooler.supabase.com:6543`,
   `?pgbouncer=true&connection_limit=1&schema=prepa`), `DIRECT_URL` = URL de session (même hôte, port 5432, `?schema=prepa`).
   Production : https://prepa-cm.vercel.app
2. **Vercel** : importer le dépôt Git ou `vercel deploy --prod`. Le script `vercel-build` applique les migrations, charge
   les contenus et formules (`--content-only`, sans écraser les prix modifiés par l'admin), puis construit l'application.
   Les fonctions tournent à Paris (`regions: ["cdg1"]` dans `vercel.json`), à côté de la base. `.vercelignore` exclut `.env*`.
3. Variables d'environnement (Production) : `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`, `AUTH_URL` (URL publique),
   `ENCRYPTION_KEY`, `CRON_SECRET`, `SASPAY_API_KEY`, `SASPAY_WEBHOOK_SECRET`, puis selon les services :
   `AUTH_GOOGLE_ID/SECRET`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `SMS_API_URL`, `SMS_API_KEY`, `OTP_SECRET`.
   Générer de **nouveaux** secrets pour la production ; ne jamais réutiliser ceux du `.env` local.
4. Compte administrateur : s'inscrire normalement sur le site, puis dans la console SQL (Neon ou Supabase) :
   `UPDATE prepa."User" SET role = 'ADMIN' WHERE email = 'vous@exemple.cm';` (sans `prepa.` sur Neon)
5. SasPay : déclarer le webhook `https://<domaine>/api/webhooks/saspay`, confirmer les codes réseau, faire un vrai paiement
   de petit montant (il n'y a pas de bac à sable).
6. Supervision : sonde UptimeRobot (gratuite) sur `https://<domaine>/api/health` ; `pg_dump` hebdomadaire (voir « Robustesse »).

Les deux crons de `vercel.json` sont quotidiens, compatibles avec tous les plans Vercel.

## Coût mensuel estimé

Ordre de grandeur en décembre 2026, **à vérifier sur les pages de prix avant de s'engager**. Hypothèse : 1 000 inscrits,
300 abonnés payants (200 Essentiel, 100 Premium), soit environ **1 400 000 FCFA de recettes par mois**. 1 USD ≈ 600 FCFA.

| Poste | Coût mensuel | Remarque |
|---|---|---|
| Vercel Pro | ≈ 12 000 FCFA (20 $) | le plan gratuit Hobby interdit l'usage commercial |
| Neon (Postgres) | 0 à 12 000 FCFA (0 à 20 $) | gratuit au lancement (0,5 Go), puis facturation à l'usage |
| Nom de domaine | ≈ 1 000 FCFA | 10 à 20 $ par an |
| WhatsApp (rappels, confirmations) | ≈ 15 000 à 30 000 FCFA | ≈ 6 600 messages « utilitaires » par mois, tarif Meta par pays |
| SMS (codes OTP, repli) | ≈ 10 000 à 25 000 FCFA | 15 à 25 FCFA le SMS selon la passerelle, ≈ 1 000 SMS |
| Commission SasPay | ≈ 2 à 4 % des recettes, soit 28 000 à 56 000 FCFA | taux à confirmer dans le contrat SasPay |
| Supervision, sauvegardes | 0 FCFA | UptimeRobot gratuit, `pg_dump` local |
| **Total** | **≈ 66 000 à 136 000 FCFA** | soit 5 à 10 % des recettes de l'hypothèse |

Au lancement (moins de 50 abonnés), l'essentiel du coût fixe est Vercel Pro et le domaine, soit environ 13 000 FCFA par mois.

## Variables d'environnement

Voir `.env.example` (chaque variable y est commentée). Les secrets ne vont que dans `.env` / `.env.local` (ignorés par git)
ou dans les variables d'environnement de l'hébergeur.

## Choix techniques

- **Auth** : e-mail + mot de passe (bcrypt, coût 12) et Google (activé seulement si `AUTH_GOOGLE_ID`/`SECRET` sont fournis). Sessions JWT.
  La connexion par lien magique n'est pas retenue : elle impose un fournisseur SMTP dès le premier lancement.
- **Limite de débit** : stockée dans Postgres (table `RateLimit`), donc compatible Vercel sans Redis.
- **Données personnelles** : consentement explicite horodaté (`User.consentAt`), téléphone chiffré AES-256-GCM (`User.phoneEnc`).
- **Langue** : cookie `locale` (fr par défaut), fichiers `messages/fr.json` et `messages/en.json`.
- **Adaptation** : maîtrise par notion (moyenne mobile + répétition espacée type SM-2) ; plan réparti par pas
  proportionnel à poids × lacune ; l'exercice du soir est choisi à l'ouverture selon la maîtrise du moment.
- **Réponses idempotentes** : chaque réponse porte un `clientId` unique, une réponse rejouée (hors ligne) ne compte qu'une fois.
- **Poids des pages** : pas de police web, rendu serveur, pas de bibliothèque d'interface.
