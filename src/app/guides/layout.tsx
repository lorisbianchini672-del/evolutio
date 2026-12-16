import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Guides">{children}</SiteShell>;
}
