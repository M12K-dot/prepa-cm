import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { contactLine, LegalPage, type LegalDoc } from "@/components/legal-page";

export const metadata: Metadata = { title: "Conditions d'utilisation — Prépa CM" };

// Conditions générales minimales, alignées sur le fonctionnement réel (formules d'un mois payées par Mobile Money, sans renouvellement automatique).
// À relire par un juriste avant lancement commercial.
const doc = (locale: string): LegalDoc =>
  locale === "en"
    ? {
        title: "Terms of use",
        updated: "Last updated: 5 December 2026",
        intro: "These terms govern the use of Prépa CM, an online platform for preparing Cameroonian exams and entrance competitions. Creating an account means you accept them.",
        sections: [
          { title: "The service", paragraphs: [
            "Prépa CM offers a diagnostic, a personalised study plan, corrected exercises, mock exams with an anonymous ranking, and a report for parents. Content is written to match the official curricula but does not replace teachers or official documents, and does not guarantee success at any exam.",
          ] },
          { title: "Account", paragraphs: [
            "You must give accurate information and keep your password secret. One account per person. Students under 18 use the service with the agreement of a parent or guardian.",
          ] },
          { title: "Plans and payment", paragraphs: [
            "The free plan is limited (number of exercises per day and mock exams per month). Paid plans are valid for 1 month from payment confirmation and are paid by Mobile Money through our payment provider. There is no automatic renewal: you choose to pay again at the end of the period. Prices are shown in FCFA on the pricing page before any payment.",
            "If a payment is debited but the plan is not activated, or is debited twice, contact us: we check with the payment provider and activate the plan or refund the duplicate.",
          ] },
          { title: "Acceptable use", paragraphs: [
            "It is forbidden to share your account, copy or resell the content, disrupt the service, or use automated tools to extract exercises. We may suspend an account that breaks these rules.",
          ] },
          { title: "Content", paragraphs: [
            "Exercises, corrections and texts belong to Prépa CM or their authors. You may use them for your own preparation only.",
          ] },
          { title: "Availability and liability", paragraphs: [
            "We do our best to keep the service available and correct, but interruptions or errors can happen. Report any mistake in an exercise: we correct it quickly.",
          ] },
          { title: "Personal data", paragraphs: ["See the privacy policy (/confidentialite). You can export or delete your account at any time from « My account »."] },
          { title: "Changes and contact", paragraphs: ["We may update these terms; the date above shows the latest version.", contactLine("en")] },
        ],
      }
    : {
        title: "Conditions d'utilisation",
        updated: "Dernière mise à jour : 5 décembre 2026",
        intro: "Ces conditions encadrent l'utilisation de Prépa CM, plateforme en ligne de préparation aux examens et concours du Cameroun. Créer un compte vaut acceptation de ces conditions.",
        sections: [
          { title: "Le service", paragraphs: [
            "Prépa CM propose un diagnostic, un plan de révision personnalisé, des exercices corrigés, des épreuves blanches avec classement anonyme et un rapport pour les parents. Les contenus suivent les programmes officiels mais ne remplacent ni les enseignants ni les documents officiels, et ne garantissent la réussite à aucun examen.",
          ] },
          { title: "Compte", paragraphs: [
            "Vous devez fournir des informations exactes et garder votre mot de passe secret. Un compte par personne. Les élèves de moins de 18 ans utilisent le service avec l'accord d'un parent ou tuteur.",
          ] },
          { title: "Formules et paiement", paragraphs: [
            "La formule gratuite est limitée (nombre d'exercices par jour et d'épreuves blanches par mois). Les formules payantes sont valables 1 mois à partir de la confirmation du paiement et se paient par Mobile Money via notre prestataire de paiement. Il n'y a pas de renouvellement automatique : vous choisissez de payer à nouveau en fin de période. Les prix sont affichés en FCFA sur la page des formules avant tout paiement.",
            "Si un paiement est débité sans que la formule soit activée, ou débité deux fois, contactez-nous : nous vérifions auprès du prestataire et activons la formule ou remboursons le doublon.",
          ] },
          { title: "Utilisation autorisée", paragraphs: [
            "Il est interdit de partager son compte, de copier ou revendre les contenus, de perturber le service ou d'utiliser des outils automatiques pour extraire les exercices. Nous pouvons suspendre un compte qui enfreint ces règles.",
          ] },
          { title: "Contenus", paragraphs: [
            "Les exercices, corrigés et textes appartiennent à Prépa CM ou à leurs auteurs. Vous pouvez les utiliser pour votre propre préparation uniquement.",
          ] },
          { title: "Disponibilité et responsabilité", paragraphs: [
            "Nous faisons de notre mieux pour que le service soit disponible et juste, mais des interruptions ou des erreurs peuvent survenir. Signalez toute erreur dans un exercice : nous la corrigeons rapidement.",
          ] },
          { title: "Données personnelles", paragraphs: ["Voir la politique de confidentialité (/confidentialite). Vous pouvez exporter ou supprimer votre compte à tout moment depuis « Mon compte »."] },
          { title: "Modifications et contact", paragraphs: ["Ces conditions peuvent évoluer ; la date ci-dessus indique la dernière version.", contactLine("fr")] },
        ],
      };

export default async function TermsPage() {
  const locale = await getLocale();
  return <LegalPage doc={doc(locale)} homeLabel={locale === "en" ? "← Home" : "← Accueil"} />;
}
