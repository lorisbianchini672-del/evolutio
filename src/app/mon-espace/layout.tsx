import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function MonEspaceLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Connexion à Mon espace">{children}</SiteShell>;
}
