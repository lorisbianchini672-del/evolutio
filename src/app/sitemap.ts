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
    ["/blog", 0.8],
    ["/avis-google-whatsapp", 0.9],
    ["/manifeste", 0.6],
    ["/partenaires", 0.5],
    ["/mentions-legales", 0.2],
    ["/cgv", 0.2],
    ["/confidentialite", 0.2],
  ];
  return [
    ...pages.map(([p, priority]) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority })),
    ...METIERS.map((m) => ({ url: `${base}/pour/${m.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...GUIDES.map((g) => ({ url: `${base}/blog/${g.slug}`, lastModified: g.modified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
