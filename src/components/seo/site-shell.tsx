import type { ReactNode } from "react";
import { SxFooter, SxNav } from "@/components/sx/chrome";

/** Coque des pages publiques (guides, métiers, inscription, outil…) : même barre et même pied de page que l'accueil. */
export function SiteShell({ children, full = false }: { children: ReactNode; label?: string; full?: boolean }) {
  return (
    <div className="sx lp lx legal-page sx-inner">
      <SxNav solid={!full} />
      {full ? <main className="ot-main">{children}</main> : <main className="wrap legal">{children}</main>}
      <SxFooter compact />
    </div>
  );
}
