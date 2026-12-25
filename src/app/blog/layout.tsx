import type { ReactNode } from "react";
import { SiteShell } from "@/components/seo/site-shell";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <SiteShell label="Blog">{children}</SiteShell>;
}
