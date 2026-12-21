import type { Metadata } from "next";
import { Trial } from "./trial";

export const metadata: Metadata = {
  title: "Essai gratuit : 10 avis offerts · Evolutio",
  description: "Donnez votre numéro WhatsApp : Evolutio répond gratuitement à 10 de vos avis Google restés sans réponse. Vous ne payez que si vous voulez la suite.",
  alternates: { canonical: "/essai-gratuit" },
  robots: { index: false, follow: true },
};

export default function EssaiPage() {
  return <Trial />;
}
