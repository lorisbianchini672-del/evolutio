import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides : avis Google",
  description: "Répondre aux avis négatifs, obtenir plus d'avis sans enfreindre les règles, réagir aux faux avis : nos guides pratiques.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <div>
      <h1>Guides</h1>
      <p className="legal-date">Des conseils concrets pour gérer vos avis Google.</p>
      <ul className="guide-list">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`}>
              <strong>{g.title}</strong>
              <span>{g.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
