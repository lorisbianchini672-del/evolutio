import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";
import "../landing.css";

export const metadata: Metadata = {
  title: "Evolutio · Google review replies and collection",
  description:
    "Evolutio writes a reply to every Google review in your tone, alerts you when a customer is unhappy and helps you collect new reviews.",
  alternates: { canonical: "/en", languages: { fr: "/", en: "/en" } },
  openGraph: {
    locale: "en_GB",
    title: "Every review deserves a reply.",
    description: "Evolutio writes a reply to every Google review, in your tone. 14-day free trial, no credit card.",
  },
};

export default function HomeEn() {
  return <LandingPage lang="en" />;
}
