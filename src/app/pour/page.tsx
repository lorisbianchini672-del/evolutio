import type { Metadata } from "next";
import Link from "next/link";
import { METIERS } from "@/lib/metiers";

export const metadata: Metadata = {
  title: "Evolutio par métier : restaurants, garages, coiffeurs…",
  description:
    "Comment Evolutio répond aux avis Google et aide à en récolter plus, métier par métier : restaurants, boulangeries, garages, coiffeurs, instituts, artisans.",
  alternates: { canonical: "/pour" },
};

export default function PourPage() {
  return (
    <div>
      <h1>Evolutio, métier par métier</h1>
      <p className="legal-date">Les avis qu&apos;on reçoit ne sont pas les mêmes au garage et au salon de coiffure. Voici comment Evolutio s&apos;adapte au vôtre.</p>
      <ul className="guide-list">
        {METIERS.map((m) => (
          <li key={m.slug}>
            <Link href={`/pour/${m.slug}`}>
              <strong>{m.name}</strong>
              <span>{m.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
