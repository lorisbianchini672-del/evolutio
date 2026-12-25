import type { ReactNode } from "react";
import { SxFooter, SxNav } from "@/components/sx/chrome";
import { legalComplete } from "@/lib/legal";

// Lu à chaque visite : les informations légales viennent de .env.local et peuvent changer sans reconstruire le site.
export const dynamic = "force-dynamic";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="ev ev-in">
      <SxNav />
      <main className="legal">
        {!legalComplete() && (
          <p className="legal-warn" role="note">
            Modèle en cours : les champs « [à compléter] » attendent les informations de l&apos;éditeur. Faites relire ces textes
            par un professionnel du droit avant d&apos;ouvrir les ventes.
          </p>
        )}
        {children}
      </main>
      <SxFooter />
    </div>
  );
}
