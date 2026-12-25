import type { ReactNode } from "react";
import { SxFooter, SxNav } from "@/components/sx/chrome";
import { legalComplete } from "@/lib/legal";
import "../landing.css";

// Lu à chaque visite : les informations légales viennent de .env.local et peuvent changer sans reconstruire le site.
export const dynamic = "force-dynamic";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sx lp lx legal-page sx-inner">
      <SxNav solid />
      <main className="wrap legal">
        {!legalComplete() && (
          <p className="legal-warn" role="note">
            Modèle en cours : les champs « [à compléter] » attendent les informations de l&apos;éditeur. Faites relire ces textes
            par un professionnel du droit avant d&apos;ouvrir les ventes.
          </p>
        )}
        {children}
      </main>
      <SxFooter compact />
    </div>
  );
}
