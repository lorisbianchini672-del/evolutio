import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/logo-mark";
import { APP_NAME } from "@/lib/config";
import { legalComplete } from "@/lib/legal";
import "../landing.css";

// Lu à chaque visite : les informations légales viennent de .env.local et peuvent changer sans reconstruire le site.
export const dynamic = "force-dynamic";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lp lx legal-page">
      <header className="lp-nav">
        <div className="wrap row">
          <Link href="/" className="logo" aria-label={`${APP_NAME}, accueil`}>
            <LogoMark />
          </Link>
          <nav className="links" aria-label="Documents légaux">
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/cgv">CGV</Link>
            <Link href="/confidentialite">Confidentialité</Link>
          </nav>
          <Link href="/inscription" className="cta">
            Essai gratuit
          </Link>
        </div>
      </header>
      <main className="wrap legal">
        {!legalComplete() && (
          <p className="legal-warn" role="note">
            Modèle en cours : les champs « [à compléter] » attendent les informations de l&apos;éditeur. Faites relire ces textes
            par un professionnel du droit avant d&apos;ouvrir les ventes.
          </p>
        )}
        {children}
      </main>
    </div>
  );
}
