import type { Metadata, Viewport } from "next";
import { homeJsonLd } from "@/lib/home-seo";
import { HomePage } from "@/components/site/home";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1d4dff" };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd("fr") }} />
      <HomePage />
    </>
  );
}
