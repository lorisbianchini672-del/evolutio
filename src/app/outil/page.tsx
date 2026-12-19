import type { Metadata } from "next";
import Link from "next/link";
import { TourSteps, WhatsappMock } from "@/components/outil/tool-tour";

export const metadata: Metadata = {
  title: "L'outil · Evolutio",
  description: "Comment fonctionne Evolutio : vos avis Google reçoivent une réponse dans votre ton, que vous validez sur WhatsApp en un geste, et vous suivez vos progrès dans votre espace.",
  alternates: { canonical: "/outil" },
};

export default function OutilPage() {
  return (
    <div className="tt">
      <p className="ev-kicker">L&apos;outil</p>
      <h1>Vos avis Google, répondus depuis WhatsApp.</h1>
      <p className="legal-date">Pas d&apos;application à installer, pas de logiciel à apprendre. Tout tient dans deux choses : WhatsApp et votre espace de suivi.</p>
      <div className="tt-grid">
        <TourSteps />
        <WhatsappMock />
      </div>
      <div className="tt-cta">
        <Link className="btn btn-light" href="/espace/demo">Voir un espace de démonstration</Link>
        <Link className="btn" href="/commencer">Commencer</Link>
      </div>
    </div>
  );
}
