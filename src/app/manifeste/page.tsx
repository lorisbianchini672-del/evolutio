import type { Metadata } from "next";
import Link from "next/link";
import { SxFooter, SxNav } from "@/components/sx/chrome";
import "../landing.css";

export const metadata: Metadata = {
  title: "Manifeste · Evolutio",
  description: "Vous faites votre métier, on s'occupe de ce qu'on dit de vous. Pourquoi Evolutio existe et ce en quoi nous croyons.",
  alternates: { canonical: "/manifeste" },
};

const BELIEFS = [
  { k: "NOTRE CAMP", t: "Les indépendants", d: "Commerces, artisans, cabinets, agences, services : toutes les entreprises qui vivent de leur réputation locale sans avoir de service communication." },
  { k: "NOTRE ENNEMI", t: "L'avis sans réponse", d: "Un avis sans réponse, c'est un client qui parle seul. Et tous les suivants le lisent avant de pousser la porte." },
  { k: "NOTRE PRINCIPE", t: "Le patron reste le patron", d: "L'IA écrit, l'humain décide. Rien n'est publié sans votre accord, et chaque réponse garde votre ton." },
  { k: "NOTRE EXIGENCE", t: "Pour tout le monde", d: "Une seule entreprise ou un réseau, petite ou grande : chaque avis mérite une réponse soignée, sans y passer vos journées." },
];

export default function ManifestePage() {
  return (
    <div className="sx lp lx sx-inner">
      <SxNav solid />
      <main>
        <section className="sx-sec sx-manif" style={{ paddingTop: 160 }}>
          <div className="sx-w">
            <span className="sx-tag">MANIFESTE</span>
            <h1 className="sx-manif-q">
              Vous faites votre métier.
              <br />
              <span>On s&apos;occupe de ce qu&apos;on dit de vous.</span>
            </h1>
            <p className="sx-p">
              Quel que soit votre métier, vos journées se passent avec vos clients, pas devant Google. Vous faites bien votre travail, et pourtant, sur Google, ce sont souvent les enseignes avec un service communication qui paraissent les plus attentives.
            </p>
            <p className="sx-p">
              Nous croyons qu&apos;une réputation ne devrait pas dépendre du temps passé derrière un écran. Alors nous écrivons la réponse à chaque avis, dans votre ton, et nous vous l&apos;envoyons là où vous êtes déjà : sur WhatsApp. Un geste, et c&apos;est publié.
            </p>
          </div>
        </section>
        <section className="sx-sec" style={{ paddingTop: 0 }}>
          <div className="sx-w">
            <div className="sx-fd-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
              {BELIEFS.map((b) => (
                <div key={b.k} className="sx-fd">
                  <span className="sx-mono blue">{b.k}</span>
                  <h2 style={{ margin: 0, color: "#fff", fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em" }}>{b.t}</h2>
                  <p>{b.d}</p>
                </div>
              ))}
            </div>
            <div className="sx-fd-cta">
              <Link href="/commencer" className="sx-btn blue">
                TRAITER MES 10 AVIS
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SxFooter compact />
    </div>
  );
}
