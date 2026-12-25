import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function PourLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Evolutio par métier">{children}</SiteShell>;
}
