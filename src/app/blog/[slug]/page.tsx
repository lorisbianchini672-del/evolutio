import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { APP_NAME, siteUrl } from "@/lib/config";
import { AUTHOR, GUIDES, PILLARS, guideBySlug } from "@/lib/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const guide = guideBySlug((await params).slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/blog/${guide.slug}` },
    authors: [{ name: AUTHOR.name }],
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.modified,
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const guide = guideBySlug((await params).slug);
  if (!guide) notFound();
  const base = siteUrl();
  const url = `${base}/blog/${guide.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      inLanguage: "fr",
      datePublished: guide.published,
      dateModified: guide.modified,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: AUTHOR.name, jobTitle: AUTHOR.role },
      publisher: { "@type": "Organization", name: APP_NAME, url: base, logo: `${base}/icons/icon-512.png` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: base },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${base}/blog` },
        { "@type": "ListItem", position: 3, name: guide.title, item: url },
      ],
    },
  ];
  const near = GUIDES.filter((g) => g.slug !== guide.slug && g.pillar === guide.pillar);
  const others = GUIDES.filter((g) => g.slug !== guide.slug && g.pillar !== guide.pillar);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="legal-date">
        <Link href="/blog">Blog</Link> · {PILLARS[guide.pillar].name} · mis à jour le {guide.updated} · par {AUTHOR.name},{" "}
        {AUTHOR.role}
      </p>
      <h1>{guide.title}</h1>
      <p className="guide-lead">{guide.description}</p>
      {guide.sections.map((s, i) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
          {i === 1 ? (
            <aside className="guide-cta">
              <p>
                <strong>Testez sur un de vos avis.</strong> Collez un avis dans la démo : la réponse arrive comme sur WhatsApp, à
                valider d&apos;un geste.
              </p>
              <Link href="/#demo" className="btn btn-light">
                Essayer la démo
              </Link>
            </aside>
          ) : null}
        </section>
      ))}
      <aside className="guide-cta">
        <p>
          <strong>{APP_NAME} s&apos;en charge pour vous.</strong> Une réponse rédigée pour chaque avis Google, dans votre ton, envoyée
          sur WhatsApp : vous validez, modifiez ou refusez. Vos 10 premiers avis sans réponse sont offerts.
        </p>
        <Link href="/commencer" className="btn btn-light">
          Traiter mes 10 avis gratuitement
        </Link>
      </aside>
      {near.length ? (
        <>
          <h2>Dans le même thème</h2>
          <ul>
            {near.map((g) => (
              <li key={g.slug}>
                <Link href={`/blog/${g.slug}`}>{g.title}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <h2>À lire aussi</h2>
      <ul>
        {others.map((g) => (
          <li key={g.slug}>
            <Link href={`/blog/${g.slug}`}>{g.title}</Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
