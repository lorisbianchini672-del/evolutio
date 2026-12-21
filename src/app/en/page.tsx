import type { Metadata } from "next";
import { homeJsonLd } from "@/lib/home-seo";
import { SwPageEn } from "@/components/test-design/sw-page-en";

export const metadata: Metadata = {
  title: "Evolutio · Replies to your Google reviews",
  description: "Evolutio drafts a reply to every Google review in your tone and sends it to you on WhatsApp. One tap to approve, 10 free reviews to start.",
  alternates: { canonical: "/en", languages: { fr: "/", en: "/en" } },
  openGraph: {
    locale: "en_GB",
    title: "Replies to your reviews, for every business.",
    description: "Evolutio drafts a reply to every Google review, in your tone. 10 free reviews, no credit card.",
  },
};

export default function HomeEn() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd("en") }} />
      <SwPageEn />
    </>
  );
}
