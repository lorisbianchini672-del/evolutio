import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APP_NAME, siteUrl, TRIAL_DAYS } from "@/lib/config";
import { GUIDES, guideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = guideBySlug((await params).slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { type: "article", title: guide.title, description: guide.description },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: "fr",
    publisher: { "@type": "Organization", name: APP_NAME, url: siteUrl() },
  };
  const others = GUIDES.filter((g) => g.slug !== guide.slug);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="legal-date">
        <Link href="/guides">Guides</Link> · mis à jour le {guide.updated}
      </p>
      <h1>{guide.title}</h1>
      <p className="guide-lead">{guide.description}</p>
      {guide.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </section>
      ))}
      <aside className="guide-cta">
        <p>
          <strong>{APP_NAME} s&apos;en charge pour vous.</strong> Une réponse rédigée pour chaque avis, dans votre ton, et des
          demandes d&apos;avis conformes aux règles de Google.
        </p>
        <Link href="/inscription" className="btn btn-light">
          Essayer {TRIAL_DAYS} jours gratuitement
        </Link>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
        {others.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>{g.title}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
