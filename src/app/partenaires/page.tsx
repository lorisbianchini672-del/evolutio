import type { Metadata } from "next";
import Link from "next/link";
import { APP_NAME, CONTACT_EMAIL, PLANS, supportWhatsappUrl } from "@/lib/config";
import { placesConfigured } from "@/lib/places";
import { SxFooter, SxNav } from "@/components/sx/chrome";
import "../landing.css";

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
    <div className="sx lp lx sx-inner">
      <SxNav solid />
      <main>
        <section className="hero sec-dark" aria-labelledby="titre" style={{ paddingBottom: 48 }}>
          <div className="wrap stack">
            <p className="eyebrow">Agences, consultants, réseaux de commerçants</p>
            <h1 id="titre" className="h-xl">
              Vos clients, <br />
              <span className="serif shine">plus aucun avis sans réponse.</span>
            </h1>
            <p className="lead" style={{ maxWidth: 600 }}>
              Vous gérez la présence en ligne de commerces, de cabinets ou d&apos;une enseigne ? Proposez-leur {APP_NAME} :
              ils gagnent du temps, vous gagnez un service récurrent à valoriser.
            </p>
          </div>
        </section>
        <section className="sec-dark" style={{ paddingTop: 0 }} aria-label="Ce que nous proposons">
          <div className="wrap">
            <div className="rules">
              <div>
                <b>Plusieurs établissements, un seul compte</b>
                <p>
                  Chaque établissement a son abonnement à {PLANS.essentiel.priceEur} € HT par mois, et toutes les fiches se suivent
                  depuis le même compte.
                </p>
              </div>
              <div>
                <b>Un lien partenaire</b>
                <p>Chaque commerçant inscrit avec votre lien vous est rattaché. Les conditions se définissent avec vous.</p>
              </div>
              {placesConfigured() ? (
              <div>
                <b>Audit gratuit pour prospecter</b>
                <p>
                  Notre{" "}
                  <Link href="/audit" className="gold">
                    audit de fiche
                  </Link>{" "}
                  note n&apos;importe quel établissement sur 100 : un premier rendez-vous tout trouvé.
                </p>
              </div>
              ) : null}
              <div>
                <b>Export et rapports</b>
                <p>Export CSV des avis et rapport mensuel par e-mail : de quoi rendre compte à vos clients chaque mois.</p>
              </div>
            </div>
            <div className="cta-row" style={{ marginTop: 40 }}>
              {contact ? (
                <a className="btn btn-light btn-lg" href={contact}>
                  Devenir partenaire
                </a>
              ) : (
                <Link className="btn btn-light btn-lg" href="/commencer">
                  Créer un compte
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>
      <SxFooter compact />
    </div>
  );
}
