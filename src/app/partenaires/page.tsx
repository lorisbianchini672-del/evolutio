import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, CONTACT_EMAIL, PLANS, supportWhatsappUrl } from "@/lib/config";
import { placesConfigured } from "@/lib/places";
import { SxFooter, SxNav } from "@/components/sx/chrome";

export const metadata: Metadata = {
  title: `Agences et partenaires · ${APP_NAME}`,
  description: "Agences web, consultants, réseaux de commerçants : proposez Evolutio à vos clients.",
  alternates: { canonical: "/partenaires" },
};

export default function PartnersPage() {
  const contact = CONTACT_EMAIL
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Partenariat Evolutio")}`
    : supportWhatsappUrl("Bonjour, je souhaite devenir partenaire d'Evolutio.");
  return (
    <div className="ev ev-in">
      <SxNav />
      <main>
        <section className="st-page">
          <div className="st-w">
            <h1>Vos clients, plus aucun avis sans réponse.</h1>
            <p className="lead">
              Vous gérez la présence en ligne de commerces, de cabinets ou d&apos;une enseigne ? Proposez-leur {APP_NAME} :
              ils gagnent du temps, vous gagnez un service récurrent à valoriser.
            </p>
            {contact ? (
              <a className="st-btn" href={contact}>
                Devenir partenaire
              </a>
            ) : (
              <Link className="st-btn" href="/commencer">
                Créer un compte
              </Link>
            )}
          </div>
        </section>
        <section className="st-sec" style={{ paddingTop: 40 }}>
          <div className="st-w st-list">
            <div>
              <h2>Plusieurs établissements, un seul compte</h2>
              <p>
                Chaque établissement a son abonnement à {PLANS.essentiel.priceEur} € HT par mois, et toutes les fiches se suivent
                depuis le même compte.
              </p>
            </div>
            <div>
              <h2>Un lien partenaire</h2>
              <p>Chaque commerçant inscrit avec votre lien vous est rattaché. Les conditions se définissent avec vous.</p>
            </div>
            {placesConfigured() ? (<div>
              <h2>Un audit gratuit pour prospecter</h2>
              <p>
                Notre <Link href="/audit">audit de fiche</Link> note n&apos;importe quel établissement sur 100 : un premier
                rendez-vous tout trouvé.
              </p>
            </div>) : null}
            <div>
              <h2>Export et rapports</h2>
              <p>Export CSV des avis et rapport mensuel par e-mail : de quoi rendre compte à vos clients chaque mois.</p>
            </div>
          </div>
        </section>
      </main>
      <SxFooter />
    </div>
  );
}
