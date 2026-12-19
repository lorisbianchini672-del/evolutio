import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function OutilLayout({ children }: { children: ReactNode }) {
  return <SiteShell full label="L'outil Evolutio">{children}</SiteShell>;
}
