import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { contactLine, LegalPage, type LegalDoc } from "@/components/legal-page";

export const metadata: Metadata = { title: "Politique de confidentialité — Prépa CM" };

// Reflète ce que fait réellement l'application (schéma Prisma, fournisseurs). À relire par un juriste avant lancement commercial.
const doc = (locale: string): LegalDoc =>
  locale === "en"
    ? {
        title: "Privacy policy",
        updated: "Last updated: 6 December 2026",
        intro: "Prépa CM helps students prepare for Cameroonian exams and entrance competitions. This page explains which personal data we collect, why, how long we keep it and what rights you have, under Cameroon's personal data protection law and, for users in the European Union, the GDPR.",
        sections: [
          { title: "Data we collect", paragraphs: [
            "Account: email address, name, password (stored only as a bcrypt hash), language, role (student, parent, administrator), date of consent. If you sign in with Google: your email address, name and profile picture provided by Google.",
            "Student profile: targeted exam, class, city, exam date, a random pseudonym used in the anonymous ranking, and a code that lets a parent follow you.",
            "Learning activity: answers, results, time spent, mastery per topic, study plan, mock exam scores.",
            "Phone number (optional): only if you enable reminders; stored encrypted (AES-256-GCM) and verified by a one-time code.",
            "Payments: plan, amount, mobile money network, payment status and references returned by the payment provider. We never see or store your Mobile Money PIN.",
            "Audience statistics: to understand who uses Prépa CM and improve it, at most once a day we record non-identifying technical data: device type (phone, tablet, computer), deduced brand, operating system, browser, screen size, language, time zone, network type (2G/3G/4G) and the approximate city deduced from your connection. This is used only for overall statistics; it is never sold or shared, and nothing is read from other sites, your files or your browsing history. The precise phone model and a position rounded to about 1 km are recorded only if you tick the matching consent box (unticked by default at sign-up, withdrawable at any time in « My account », which deletes those readings).",
            "Mock exam supervision: during a mock exam, the microphone is recorded for the whole exam (you are told on screen when the exam starts) and sent to the administrator to check that the work is your own; tab exits, paste attempts and « Print screen » are also noted. Recordings are deleted by the administrator or automatically after 30 days. Refusing the microphone is noted on the paper. Outside mock exams, the microphone is never used.",
          ] },
          { title: "Why we use it", paragraphs: [
            "To provide the service (diagnostic, study plan, corrections, mock exams), to show a weekly report to linked parents, to process subscriptions, to send the reminders you asked for, and to keep the service secure (rate limits, audit logs). Legal basis: your explicit consent given at sign-up, and the performance of your subscription.",
            "No advertising, no sale of data, no profiling for third parties. The public ranking only shows pseudonyms.",
          ] },
          { title: "Who processes it", paragraphs: [
            "Hosting: Vercel (application) and Supabase (database, Paris region). Payments: SasPay (Mobile Money). Reminders: WhatsApp (Meta) or an SMS provider, only if you enabled them. Sign-in: Google, only if you choose « Continue with Google ». Each provider only receives the data needed for its task.",
          ] },
          { title: "How long we keep it", paragraphs: [
            "Your data is kept while your account is active. When you delete your account, your personal data is erased immediately; payment records are kept anonymised for accounting obligations. Technical logs are purged after 30 to 90 days.",
          ] },
          { title: "Your rights", paragraphs: [
            "You can export all your data (JSON file) and delete your account at any time from « My account ». You can also withdraw reminder consent there, and ask us to correct your data.",
            "Minors: students under 18 should use the platform with the agreement of a parent or guardian; parents can link their account with the code shown to the student.",
          ] },
          { title: "Security", paragraphs: [
            "Encrypted connections (HTTPS), hashed passwords, encrypted phone numbers, rate limiting on sign-in, codes and payments, and secrets kept outside the code.",
          ] },
          { title: "Contact", paragraphs: [contactLine("en")] },
        ],
      }
    : {
        title: "Politique de confidentialité",
        updated: "Dernière mise à jour : 6 décembre 2026",
        intro: "Prépa CM aide les élèves à préparer les examens et concours du Cameroun. Cette page explique quelles données personnelles nous collectons, pourquoi, combien de temps nous les gardons et quels sont vos droits, selon la loi camerounaise sur la protection des données personnelles et, pour les utilisateurs de l'Union européenne, le RGPD.",
        sections: [
          { title: "Données collectées", paragraphs: [
            "Compte : adresse e-mail, nom, mot de passe (conservé uniquement sous forme de hachage bcrypt), langue, rôle (élève, parent, administrateur), date du consentement. Connexion avec Google : l'adresse e-mail, le nom et la photo de profil transmis par Google.",
            "Profil élève : examen visé, classe, ville, date d'examen, un pseudonyme aléatoire utilisé dans le classement anonyme, et un code permettant à un parent de vous suivre.",
            "Activité d'apprentissage : réponses, résultats, temps passé, maîtrise par notion, plan de révision, notes aux épreuves blanches.",
            "Numéro de téléphone (facultatif) : seulement si vous activez les rappels ; conservé chiffré (AES-256-GCM) et vérifié par un code à usage unique.",
            "Paiements : formule, montant, réseau Mobile Money, statut et références renvoyés par le prestataire de paiement. Nous ne voyons ni ne conservons jamais votre code secret Mobile Money.",
            "Statistiques d'audience : pour connaître le public de Prépa CM et l'améliorer, nous enregistrons au plus une fois par jour des informations techniques non nominatives : type d'appareil (téléphone, tablette, ordinateur), marque déduite, système, navigateur, taille d'écran, langue, fuseau horaire, type de réseau (2G/3G/4G) et ville approximative déduite de votre connexion. Cela sert uniquement à des statistiques globales ; jamais vendu ni partagé, et rien n'est lu des autres sites, de vos fichiers ni de votre historique. Le modèle précis du téléphone et une position arrondie à environ 1 km ne sont enregistrés que si vous cochez l'accord correspondant (case non cochée par défaut à l'inscription, retirable à tout moment dans « Mon compte », ce qui efface ces relevés).",
            "Surveillance des épreuves blanches : pendant une épreuve blanche, le micro est enregistré du début à la fin (vous êtes prévenu à l'écran au début de l'épreuve) et envoyé à l'administrateur pour vérifier que la copie est bien la vôtre ; les sorties de l'onglet, tentatives de collage et « Impr. écran » sont aussi notées. Les enregistrements sont supprimés par l'administrateur ou automatiquement après 30 jours. Un refus du micro est noté sur la copie. En dehors des épreuves blanches, le micro n'est jamais utilisé.",
          ] },
          { title: "Pourquoi nous les utilisons", paragraphs: [
            "Pour fournir le service (diagnostic, plan de révision, corrections, épreuves blanches), afficher le rapport hebdomadaire aux parents liés, gérer les abonnements, envoyer les rappels que vous avez demandés et sécuriser le service (limites de tentatives, journal d'audit). Base légale : votre consentement explicite donné à l'inscription, et l'exécution de votre abonnement.",
            "Aucune publicité, aucune vente de données, aucun profilage pour des tiers. Le classement public n'affiche que des pseudonymes.",
          ] },
          { title: "Qui les traite", paragraphs: [
            "Hébergement : Vercel (application) et Supabase (base de données, région Paris). Paiements : SasPay (Mobile Money). Rappels : WhatsApp (Meta) ou un prestataire SMS, seulement si vous les avez activés. Connexion : Google, seulement si vous choisissez « Continuer avec Google ». Chaque prestataire ne reçoit que les données nécessaires à sa tâche.",
          ] },
          { title: "Durée de conservation", paragraphs: [
            "Vos données sont conservées tant que votre compte est actif. À la suppression du compte, vos données personnelles sont effacées immédiatement ; les traces de paiement sont gardées sous forme anonymisée pour les obligations comptables. Les journaux techniques sont purgés après 30 à 90 jours.",
          ] },
          { title: "Vos droits", paragraphs: [
            "Vous pouvez exporter toutes vos données (fichier JSON) et supprimer votre compte à tout moment depuis « Mon compte ». Vous pouvez aussi y retirer votre accord pour les rappels, et nous demander de corriger vos données.",
            "Mineurs : les élèves de moins de 18 ans utilisent la plateforme avec l'accord d'un parent ou tuteur ; les parents peuvent lier leur compte grâce au code affiché chez l'élève.",
          ] },
          { title: "Sécurité", paragraphs: [
            "Connexions chiffrées (HTTPS), mots de passe hachés, numéros de téléphone chiffrés, limites de tentatives sur la connexion, les codes et les paiements, secrets conservés hors du code.",
          ] },
          { title: "Contact", paragraphs: [contactLine("fr")] },
        ],
      };

export default async function PrivacyPage() {
  const locale = await getLocale();
  return <LegalPage doc={doc(locale)} homeLabel={locale === "en" ? "← Home" : "← Accueil"} />;
}
