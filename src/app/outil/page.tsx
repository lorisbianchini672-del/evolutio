import type { Metadata } from "next";
import Link from "next/link";
import { TOUR_STEPS } from "@/components/outil/tool-tour";
import { Chat } from "@/components/site/chat";

export const metadata: Metadata = {
  title: "Réponse automatique aux avis Google, validée sur WhatsApp · Evolutio",
  description: "Comment fonctionne Evolutio : vos avis Google reçoivent une réponse dans votre ton, que vous validez sur WhatsApp en un geste, et vous suivez vos progrès dans votre espace.",
  alternates: { canonical: "/outil" },
};

export default function OutilPage() {
  return (
    <>
      <section className="st-tool">
        <div className="st-w">
          <div className="copy">
            <h1>Vos avis Google, répondus depuis WhatsApp</h1>
            <p>Pas d&apos;application, pas de logiciel à apprendre. Une réponse prête à chaque avis, un geste pour la valider, et un espace pour suivre vos progrès.</p>
            <div className="act">
              <Link href="/espace/demo" className="st-btn">
                Ouvrir l&apos;espace de démo
              </Link>
              <Link href="/#demo" className="st-a">
                Essayer avec un avis
              </Link>
            </div>
          </div>
          <Chat />
        </div>
      </section>

      <section id="etapes" className="st-sec">
        <div className="st-w">
          <h2>Comment ça marche</h2>
          <ol className="st-steps">
            {TOUR_STEPS.map((s) => (
              <li key={s.n}>
                <span aria-hidden="true">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="st-end">
        <div className="st-w">
          <h2>Voyez votre futur espace.</h2>
          <div className="act">
            <Link href="/espace/demo" className="st-btn">
              Voir la démo
            </Link>
            <Link href="/mon-espace" className="st-a">
              J&apos;ai déjà un espace
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
