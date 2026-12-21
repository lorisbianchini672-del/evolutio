import type { Metadata } from "next";
import Link from "next/link";
import { LandingMotion } from "@/components/landing/motion";
import { ToolScene } from "@/components/outil/tool-scene";
import { TOUR_STEPS } from "@/components/outil/tool-tour";
import { PointsScene } from "@/components/test-design/gl";

export const metadata: Metadata = {
  title: "Réponse automatique aux avis Google, validée sur WhatsApp · Evolutio",
  description: "Comment fonctionne Evolutio : vos avis Google reçoivent une réponse dans votre ton, que vous validez sur WhatsApp en un geste, et vous suivez vos progrès dans votre espace.",
  alternates: { canonical: "/outil" },
};

export default function OutilPage() {
  return (
    <>
      <LandingMotion />
      <section className="ot-hero">
        <PointsScene kind="mountain" className="sx-gl" />
        <div className="wrap ot-hero-in">
          <div className="ot-copy">
            <p className="eyebrow rise">L&apos;outil Evolutio</p>
            <h1 className="h-xl rise" style={{ animationDelay: ".1s" }}>Vos avis Google, répondus depuis WhatsApp.</h1>
            <p className="lead rise" style={{ animationDelay: ".3s" }}>
              Pas d&apos;application, pas de logiciel à apprendre. Une réponse prête à chaque avis, un geste pour la valider, et un espace pour suivre vos progrès.
            </p>
            <div className="cta-row rise" style={{ animationDelay: ".45s" }}>
              <Link href="/espace/demo" className="btn btn-light btn-lg">Ouvrir l&apos;espace de démo</Link>
              <a href="#etapes" className="btn btn-ghost-dark btn-lg">Comment ça marche</a>
            </div>
          </div>
          <div className="rise" style={{ animationDelay: ".55s" }}>
            <ToolScene />
          </div>
        </div>
      </section>

      <section id="etapes" className="wrap ot-steps">
        <p className="eyebrow" data-rv>En 4 étapes</p>
        <h2 className="ot-h2" data-rv>Tout tient dans WhatsApp et votre espace.</h2>
        <div className="ot-grid">
          {TOUR_STEPS.map((s) => (
            <article key={s.n} className="ot-card tile" data-rv>
              <span className="ot-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap ot-end" data-rv>
        <h2 className="ot-h2">Voyez votre futur espace.</h2>
        <p>Note, avis répondus, objectif, QR code : tout ce que vous verrez une fois inscrit.</p>
        <div className="cta-row">
          <Link href="/espace/demo" className="btn btn-light btn-lg">Voir la démo</Link>
          <Link href="/mon-espace" className="btn btn-ghost-dark btn-lg">J&apos;ai déjà un espace</Link>
        </div>
      </section>
    </>
  );
}
