import type { Metadata } from "next";
import { APP_NAME } from "@/lib/config";
import { legalInfo } from "@/lib/legal";

export const metadata: Metadata = { title: "Politique de confidentialité" };

const PROVIDERS = [
  { name: "Supabase", role: "base de données et comptes utilisateurs" },
  { name: "Stripe", role: "paiement des abonnements" },
  { name: "Anthropic", role: "rédaction des réponses par intelligence artificielle" },
  { name: "Resend", role: "envoi des e-mails (alertes, rapports, demandes d'avis)" },
  { name: "Twilio", role: "envoi des SMS et messages WhatsApp, si l'option est activée" },
  { name: "Google", role: "lecture des avis et publication des réponses sur la fiche d'établissement" },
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
          <strong>Votre compte</strong> (adresse e-mail, nom de l&apos;établissement, réglages) : pour fournir le service.
          Base légale : exécution du contrat.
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
        <li>
          <strong>Numéro de téléphone</strong>, si vous activez les alertes par SMS ou WhatsApp : pour vous prévenir des
          nouveaux avis.
        </li>
      </ul>

      <h2>Les données de vos clients</h2>
      <p>
        Quand vous envoyez une demande d&apos;avis, vous nous confiez l&apos;adresse e-mail ou le numéro de votre client. Pour
        ces données, vous êtes responsable du traitement et {APP_NAME} agit comme sous-traitant : nous les utilisons uniquement
        pour envoyer votre demande, et jamais à d&apos;autres fins.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Les données du compte sont conservées tant que le compte existe. Quand vous supprimez votre compte depuis vos
        réglages, elles sont effacées sans délai, à l&apos;exception des pièces de facturation, que la loi impose de conserver
        dix ans.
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
        Le site n&apos;utilise que les cookies nécessaires à son fonctionnement, notamment pour garder votre session ouverte.
        Aucun cookie publicitaire ni de mesure d&apos;audience n&apos;est déposé.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez accéder à vos données, les corriger, les exporter, vous opposer à un traitement ou demander leur
        effacement. L&apos;export de vos avis et la suppression du compte sont disponibles directement dans vos réglages. Pour
        toute autre demande : {l.email}. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL
        (cnil.fr).
      </p>

      <h2>Sécurité</h2>
      <p>
        Les échanges sont chiffrés (HTTPS). L&apos;accès à votre fiche Google est conservé chiffré et peut être retiré à tout
        moment depuis vos réglages ou depuis votre compte Google.
      </p>
    </article>
  );
}
