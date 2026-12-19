import type { Metadata } from "next";
import { APP_NAME } from "@/lib/config";
import { legalInfo } from "@/lib/legal";

export const metadata: Metadata = { title: "Politique de confidentialité" };

const PROVIDERS = [
  { name: "Vercel", role: "hébergement du site" },
  { name: "Hébergeur du service de traitement des avis [à compléter]", role: "stockage des avis, des réponses et des réglages" },
  { name: "Anthropic", role: "rédaction des réponses par intelligence artificielle" },
  { name: "Meta (WhatsApp Business)", role: "envoi des avis et des réponses à valider sur WhatsApp" },
  { name: "Google", role: "lecture des avis et publication des réponses sur la fiche d'établissement" },
  { name: "Stripe", role: "paiement des abonnements" },
];

export default function PrivacyPage() {
  const l = legalInfo();
  return (
    <article>
      <h1>Politique de confidentialité</h1>
      <p className="legal-date">Dernière mise à jour : {l.updated}</p>

      <h2>Responsable du traitement</h2>
      <p>
        {l.name}, {l.address}. Contact pour toute question sur vos données : {l.email}.
      </p>

      <h2>Données traitées et pourquoi</h2>
      <ul>
        <li>
          <strong>Votre inscription</strong> (nom de l&apos;établissement, vos nom et prénom, numéro WhatsApp, e-mail facultatif,
          façon de répondre à vos clients) : pour fournir le service et vous envoyer les réponses à valider. Base légale :
          exécution du contrat.
        </li>
        <li>
          <strong>Votre fiche Google</strong> (avis reçus, prénom et nom affichés par leurs auteurs, réponses) : pour proposer
          et publier vos réponses, et produire vos analyses. Base légale : exécution du contrat. Ces avis sont déjà publics sur
          Google.
        </li>
        <li>
          <strong>Facturation</strong> (identifiant client Stripe, formule, statut) : pour gérer l&apos;abonnement et respecter
          nos obligations comptables. Les numéros de carte sont traités par Stripe et ne nous sont jamais transmis.
        </li>
      </ul>

      <h2>Les données de vos clients</h2>
      <p>
        Pour les avis laissés par vos clients sur votre fiche, et pour toute donnée de vos clients que vous nous confiez, vous
        êtes responsable du traitement et {APP_NAME} agit comme sous-traitant : nous les utilisons uniquement pour vous rendre
        le service, et jamais à d&apos;autres fins. Le QR code de comptoir renvoie directement vers Google : nous ne collectons
        pas les coordonnées des clients qui le scannent.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Les données sont conservées pendant toute la durée de l&apos;abonnement, puis effacées dans les 30 jours qui suivent la
        résiliation, à l&apos;exception des pièces de facturation, que la loi impose de conserver dix ans.
      </p>

      <h2>Prestataires</h2>
      <p>Nous faisons appel aux prestataires suivants, qui n&apos;utilisent vos données que pour nous rendre ce service :</p>
      <ul>
        {PROVIDERS.map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong> : {p.role}
          </li>
        ))}
      </ul>
      <p>
        Certains de ces prestataires sont situés hors de l&apos;Union européenne, notamment aux États-Unis. Ces transferts sont
        encadrés par les garanties prévues par le RGPD (décision d&apos;adéquation ou clauses contractuelles types de la
        Commission européenne).
      </p>

      <h2>Cookies</h2>
      <p>
        Le site n&apos;utilise que ce qui est nécessaire à son fonctionnement, notamment un stockage dans votre navigateur pour
        vous garder connecté à votre espace. Aucun cookie publicitaire ni de mesure d&apos;audience n&apos;est déposé.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez accéder à vos données, les corriger, les exporter, vous opposer à un traitement ou demander leur
        effacement, par e-mail à {l.email} ou par message WhatsApp. Nous répondons sous un mois. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL
        (cnil.fr).
      </p>

      <h2>Sécurité</h2>
      <p>
        Les échanges sont chiffrés (HTTPS). L&apos;accès à votre fiche Google est conservé chiffré et peut être retiré à tout
        moment depuis votre compte Google. Votre page de suivi n&apos;est accessible que par votre lien personnel, que nous ne
        transmettons qu&apos;à vous.
      </p>
    </article>
  );
}
