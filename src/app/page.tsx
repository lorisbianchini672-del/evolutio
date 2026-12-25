import type { Metadata } from "next";
import { homeJsonLd } from "@/lib/home-seo";
import { SwPage } from "@/components/test-design/sw-page";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd("fr") }} />
      <SwPage />
    </>
  );
}
