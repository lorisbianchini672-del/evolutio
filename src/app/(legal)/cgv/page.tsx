import type { Metadata } from "next";
import { APP_NAME, PLANS, PUBLIC_PLAN_IDS } from "@/lib/config";
import { legalInfo } from "@/lib/legal";

export const metadata: Metadata = { title: "Conditions générales de vente" };

export default function TermsPage() {
  const l = legalInfo();
  return (
    <article>
      <h1>Conditions générales de vente</h1>
      <p className="legal-date">Dernière mise à jour : {l.updated}</p>

      <h2>1. Objet</h2>
      <p>
        Les présentes conditions encadrent l&apos;abonnement au service en ligne {APP_NAME}, édité par {l.name} (« l&apos;éditeur
        »). Le service s&apos;adresse exclusivement aux professionnels : commerçants, artisans, professions libérales et
        entreprises (« le client »). S&apos;inscrire au service, par le formulaire, l&apos;essai gratuit ou une souscription, vaut acceptation de ces conditions.
      </p>

      <h2>2. Le service</h2>
      <p>
        {APP_NAME} aide le client à gérer les avis Google de ses établissements. Le client ajoute {APP_NAME} comme
        gestionnaire de sa fiche Google, sans communiquer de mot de passe, et peut retirer cet accès à tout moment. À chaque
        avis, une réponse est rédigée automatiquement et envoyée au client sur WhatsApp, qui choisit de l&apos;autoriser, de la
        faire modifier ou de la refuser. Le service comprend aussi le traitement progressif des anciens avis sans réponse, des
        outils de collecte d&apos;avis (QR code) et une page de suivi privée. Le contenu de chaque fonction dépend de la
        formule choisie.
      </p>

      <h2>3. Essai gratuit</h2>
      <p>
        Chaque nouvel établissement bénéficie du traitement gratuit de 10 avis restés sans réponse, sans carte bancaire et
        sans engagement. Pour la suite, le client choisit une formule payante. Aucun paiement n&apos;a lieu sans cette
        démarche.
      </p>

      <h2>4. Prix et paiement</h2>
      <ul>
        {PUBLIC_PLAN_IDS.map((id) => (
          <li key={id}>
            {PLANS[id].name} : {PLANS[id].priceEur} € HT par mois
          </li>
        ))}
      </ul>
      <p>
        Les prix s&apos;entendent hors taxes ; la TVA applicable s&apos;ajoute le cas échéant ({l.vat}). L&apos;abonnement est
        payable chaque mois, d&apos;avance, par carte bancaire via le prestataire de paiement Stripe, ou par virement. L&apos;éditeur ne voit ni
        ne conserve les numéros de carte. Une facture est disponible pour chaque paiement. L&apos;éditeur peut faire évoluer
        ses prix ; le client en est informé au moins 30 jours avant leur application, et peut résilier avant cette date.
      </p>

      <h2>5. Durée et résiliation</h2>
      <p>
        L&apos;abonnement est mensuel, sans engagement de durée, et se renouvelle chaque mois. Le client peut le résilier à
        tout moment, par simple message WhatsApp ou par e-mail ; la résiliation prend effet à la fin de la période déjà payée,
        sans remboursement au prorata. Le client peut aussi retirer à tout moment l&apos;accès de {APP_NAME} à sa fiche Google
        depuis son compte Google.
      </p>

      <h2>6. Engagements du client</h2>
      <ul>
        <li>Fournir des informations exactes et ne pas partager le lien privé de sa page de suivi.</li>
        <li>
          Respecter les règles de Google relatives aux avis : pas de faux avis, pas de récompense contre un avis, pas de tri
          des clients selon leur satisfaction.
        </li>
        <li>
          Relire les réponses avant publication lorsqu&apos;il n&apos;a pas activé la publication automatique, et rester seul
          responsable des réponses publiées sous le nom de son établissement.
        </li>
        <li>
          N&apos;envoyer des demandes d&apos;avis qu&apos;à ses propres clients, dans le respect des règles applicables à la
          prospection et aux données personnelles.
        </li>
        <li>
          Pour les professions soumises au secret (santé, droit, comptabilité…), ne jamais publier d&apos;information couverte
          par ce secret.
        </li>
      </ul>

      <h2>7. Rôle de l&apos;intelligence artificielle</h2>
      <p>
        Les réponses proposées sont rédigées par un modèle d&apos;intelligence artificielle et contrôlées par des règles
        automatiques. Elles peuvent néanmoins comporter des erreurs. Elles sont une proposition : le client décide de leur
        publication, sauf lorsqu&apos;il active lui-même la publication automatique, qui ne s&apos;applique qu&apos;aux avis de 4
        et 5 étoiles et s&apos;interrompt en cas de vague anormale d&apos;avis négatifs.
      </p>

      <h2>8. Disponibilité et responsabilité</h2>
      <p>
        L&apos;éditeur met en œuvre des moyens raisonnables pour assurer l&apos;accès au service, sans garantir une
        disponibilité permanente. Le service dépend de services tiers, notamment Google ; une modification ou une
        interruption de ces services peut limiter certaines fonctions. L&apos;éditeur ne garantit aucun résultat en matière de
        note, de nombre d&apos;avis ou de classement. Sa responsabilité, si elle est engagée, est limitée au montant payé par le
        client au cours des trois derniers mois.
      </p>

      <h2>9. Données</h2>
      <p>
        Le client reste propriétaire de ses données. Il peut demander leur export ou leur suppression à tout moment. Pour les
        données des clients du commerçant (adresses e-mail, numéros), l&apos;éditeur agit comme sous-traitant au sens du RGPD.
        Le détail figure dans la <a href="/confidentialite">politique de confidentialité</a>.
      </p>

      <h2>10. Suspension</h2>
      <p>
        L&apos;éditeur peut suspendre un compte en cas de manquement grave à ces conditions, notamment de manipulation
        d&apos;avis, après avoir prévenu le client lorsque c&apos;est possible.
      </p>

      <h2>11. Droit applicable</h2>
      <p>
        Ces conditions sont soumises au droit français. En cas de litige, les parties cherchent d&apos;abord une solution
        amiable. À défaut, le tribunal compétent est celui de {l.court}.
      </p>

      <h2>Contact</h2>
      <p>{l.email}</p>
    </article>
  );
}
