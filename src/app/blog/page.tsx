import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES, PILLARS } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Blog : répondre aux avis Google et gérer sa réputation",
  description:
    "Répondre aux avis négatifs et positifs, obtenir plus d'avis Google, réagir aux faux avis : les articles pratiques d'Evolutio pour les commerçants.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <div>
      <h1>Blog : vos avis Google, sans prise de tête</h1>
      <p className="legal-date">Des conseils concrets pour répondre à vos avis, en récolter plus et protéger votre note.</p>
      {([1, 2, 3] as const).map((n) => (
        <section key={n}>
          <h2>{PILLARS[n].name}</h2>
          <p>{PILLARS[n].lead}</p>
          <ul className="guide-list">
            {GUIDES.filter((g) => g.pillar === n).map((g) => (
              <li key={g.slug}>
                <Link href={`/blog/${g.slug}`}>
                  <strong>{g.title}</strong>
                  <span>{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        <Link href="/avis-google-whatsapp">Recevoir et valider vos réponses d&apos;avis sur WhatsApp</Link> ·{" "}
        <Link href="/#demo">Tester la démo sur un de vos avis</Link>
      </p>
    </div>
  );
}
