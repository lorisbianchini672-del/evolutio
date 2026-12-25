import type { Metadata } from "next";
import Link from "next/link";
import { SxFooter, SxNav } from "@/components/sx/chrome";

export const metadata: Metadata = {
  title: "Manifeste · Evolutio",
  description: "Vous faites votre métier, on s'occupe de ce qu'on dit de vous. Pourquoi Evolutio existe et ce en quoi nous croyons.",
  alternates: { canonical: "/manifeste" },
};

const BELIEFS = [
  { t: "Notre camp : les indépendants", d: "Commerces, artisans, cabinets, agences, services : toutes les entreprises qui vivent de leur réputation locale sans avoir de service communication." },
  { t: "Notre ennemi : l'avis sans réponse", d: "Un avis sans réponse, c'est un client qui parle seul. Et tous les suivants le lisent avant de pousser la porte." },
  { t: "Notre principe : le patron reste le patron", d: "L'IA écrit, l'humain décide. Rien n'est publié sans votre accord, et chaque réponse garde votre ton." },
  { t: "Notre exigence : la même pour tous", d: "Une seule entreprise ou un réseau, petite ou grande : chaque avis mérite une réponse soignée, sans y passer vos journées." },
];

export default function ManifestePage() {
  return (
    <div className="ev ev-in">
      <SxNav />
      <main>
        <section className="st-page">
          <div className="st-w">
            <h1>Vous faites votre métier. On s&apos;occupe de ce qu&apos;on dit de vous.</h1>
          </div>
        </section>
        <section>
          <div className="st-w">
            <div className="st-man">
              <p>
                Quel que soit votre métier, vos journées se passent avec vos clients, pas devant Google. Vous faites bien votre travail, et pourtant, sur Google, ce sont souvent les enseignes avec un service communication qui paraissent les plus attentives.
              </p>
              <p>
                Nous croyons qu&apos;une réputation ne devrait pas dépendre du temps passé derrière un écran. Alors nous écrivons la réponse à chaque avis, dans votre ton, et nous vous l&apos;envoyons là où vous êtes déjà : sur WhatsApp. Un geste, et c&apos;est publié.
              </p>
            </div>
          </div>
        </section>
        <section className="st-sec">
          <div className="st-w st-list">
            {BELIEFS.map((b) => (
              <div key={b.t}>
                <h2>{b.t}</h2>
                <p>{b.d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <section className="st-end">
        <div className="st-w">
          <h2>Commencez par vos 10 premiers avis.</h2>
          <Link href="/commencer" className="st-btn">
            C&apos;est parti
          </Link>
        </div>
      </section>
      <SxFooter />
    </div>
  );
}
