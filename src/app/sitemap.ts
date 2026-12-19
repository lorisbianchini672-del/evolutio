import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/config";
import { GUIDES } from "@/lib/guides";
import { METIERS } from "@/lib/metiers";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages: [string, number][] = [
    ["/", 1],
    ["/en", 0.8],
    ["/pour", 0.8],
    ["/commencer", 0.9],
    ["/outil", 0.8],
    ["/audit", 0.8],
    ["/guides", 0.7],
    ["/partenaires", 0.5],
    ["/mentions-legales", 0.2],
    ["/cgv", 0.2],
    ["/confidentialite", 0.2],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority })),
    ...METIERS.map((m) => ({ url: `${base}/pour/${m.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...GUIDES.map((g) => ({ url: `${base}/guides/${g.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
