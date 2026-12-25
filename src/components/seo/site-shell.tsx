import type { ReactNode } from "react";
import { SxFooter, SxNav } from "@/components/sx/chrome";

/** Coque des pages publiques (guides, métiers, inscription, outil…) : même barre et même pied de page que l'accueil. */
export function SiteShell({ children, full = false }: { children: ReactNode; label?: string; full?: boolean }) {
  return (
    <div className="ev ev-in">
      <SxNav />
      {full ? <main>{children}</main> : <main className="legal">{children}</main>}
      <SxFooter />
    </div>
  );
}
