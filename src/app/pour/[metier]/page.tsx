import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APP_NAME, PLANS, siteUrl, TRIAL_DAYS } from "@/lib/config";
import { GUIDES } from "@/lib/guides";
import { METIERS, metierBySlug } from "@/lib/metiers";

export function generateStaticParams() {
  return METIERS.map((m) => ({ metier: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ metier: string }> }): Promise<Metadata> {
  const m = metierBySlug((await params).metier);
  if (!m) return {};
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: `/pour/${m.slug}` },
    openGraph: { type: "website", title: m.title, description: m.description },
  };
}

function Stars({ n }: { n: number }) {
  return (
    <span className="mt-stars" aria-label={`${n} étoile${n > 1 ? "s" : ""} sur 5`}>
      {"★".repeat(n)}
      <span aria-hidden="true">{"★".repeat(5 - n)}</span>
    </span>
  );
}

export default async function MetierPage({ params }: { params: Promise<{ metier: string }> }) {
  const m = metierBySlug((await params).metier);
  if (!m) notFound();
  const base = siteUrl();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: m.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: APP_NAME, item: `${base}/` },
        { "@type": "ListItem", position: 2, name: "Par métier", item: `${base}/pour` },
        { "@type": "ListItem", position: 3, name: m.name, item: `${base}/pour/${m.slug}` },
      ],
    },
  ];
  const others = METIERS.filter((x) => x.slug !== m.slug);
  return (
    <article className="metier">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="legal-date">
        <Link href="/pour">Par métier</Link> · {m.name}
      </p>
      <h1>{m.h1}</h1>
      <p className="guide-lead">{m.lead}</p>
      <p>
        <Link href="/inscription" className="btn btn-light">
          Essayer {TRIAL_DAYS} jours gratuitement
        </Link>
      </p>

      <section>
        <h2>Ce que vivent les {m.name.toLowerCase()} avec leurs avis</h2>
        <ul>
          {m.pains.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Deux avis, deux réponses</h2>
        <p className="mt-note">Exemples d&apos;avis et de réponses proposées par {APP_NAME}.</p>
        <div className="mt-examples">
          {m.examples.map((e) => (
            <figure key={e.review} className="mt-example">
              <blockquote>
                <Stars n={e.stars} />
                <p>« {e.review} »</p>
              </blockquote>
              <figcaption>
                <span>Réponse proposée</span>
                <p>{e.reply}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <h2>Ce qu&apos;{APP_NAME} fait pour vous</h2>
        {m.helps.map((h) => (
          <div key={h.h} className="mt-help">
            <h3>{h.h}</h3>
            <p>{h.p}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Questions fréquentes</h2>
        {m.faq.map((f) => (
          <div key={f.q} className="mt-help">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <aside className="guide-cta">
        <p>
          <strong>À partir de {PLANS.essentiel.priceEur} € HT par mois.</strong> {TRIAL_DAYS} jours d&apos;essai sans carte bancaire, sans
          engagement.
        </p>
        <Link href="/inscription" className="btn btn-light">
          Commencer l&apos;essai
        </Link>
      </aside>

      <h2>Pour d&apos;autres métiers</h2>
      <ul>
        {others.map((x) => (
          <li key={x.slug}>
            <Link href={`/pour/${x.slug}`}>{x.name}</Link>
          </li>
        ))}
      </ul>
      <h2>Nos guides</h2>
      <ul>
        {GUIDES.slice(0, 4).map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>{g.title}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
