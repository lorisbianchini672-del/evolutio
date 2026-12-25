import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function EssaiLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Essai gratuit Evolutio">{children}</SiteShell>;
}
