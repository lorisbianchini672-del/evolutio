import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";
import "./landing.css";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};

export default function Home() {
  return <LandingPage lang="fr" />;
}
