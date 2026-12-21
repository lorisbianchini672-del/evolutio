import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";
import "../landing.css";

export default function WhatsappLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Avis Google sur WhatsApp">{children}</SiteShell>;
}
