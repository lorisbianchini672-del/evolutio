import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function CommencerLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Inscription Evolutio">{children}</SiteShell>;
}
