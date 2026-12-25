import { AppFonts } from "@/components/site/app-fonts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteUrl } from "@/lib/config";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Avis clients", robots: { index: false } };
export const revalidate = 3600;

function shortName(name: string | null): string {
  if (!name) return "Client";
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1].charAt(0)}.` : parts[0];
}

// Bloc d'avis à intégrer sur le site du commerçant (iframe). Seulement des avis 4 et 5 étoiles avec texte,
// prénom et initiale, et un lien vers la fiche Google pour lire tous les avis, bons comme mauvais.
export default async function WidgetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = createAdminClient();
  const { data: location } = await db
    .from("locations")
    .select("id, title, place_id, is_demo")
    .eq("slug", slug)
    .maybeSingle<{ id: string; title: string; place_id: string | null; is_demo: boolean }>();
  if (!location) notFound();
  const [{ data: reviews }, { data: all }] = await Promise.all([
    db
      .from("reviews")
      .select("id, reviewer_name, rating, comment, review_created_at")
      .eq("location_id", location.id)
      .gte("rating", 4)
      .not("comment", "is", null)
      .order("review_created_at", { ascending: false })
      .limit(20),
    db.from("reviews").select("rating").eq("location_id", location.id).limit(5000),
  ]);
  const count = all?.length ?? 0;
  const avg = count ? (all ?? []).reduce((s, r) => s + (r.rating as number), 0) / count : null;
  const googleUrl = location.place_id ? `https://www.google.com/maps/place/?q=place_id:${location.place_id}` : null;

  return (
    <main className="widget">
      <AppFonts />
      <header className="widget-head">
        <p className="widget-title">Ce que disent nos clients</p>
        {avg !== null && (
          <p className="widget-score">
            <strong>{avg.toFixed(1).replace(".", ",")}</strong>
            <span aria-hidden="true">★</span> sur {count} avis Google
          </p>
        )}
      </header>
      <ul className="widget-list">
        {(reviews ?? [])
          .filter((r) => (r.rating as number) >= 4 && typeof r.comment === "string" && r.comment.trim())
          .slice(0, 6)
          .map((r) => (
          <li key={r.id as string}>
            <p className="widget-stars" aria-label={`${r.rating} sur 5`}>
              {"★".repeat(r.rating as number)}
            </p>
            <p className="widget-text">{String(r.comment).slice(0, 320)}</p>
            <p className="widget-who">{shortName(r.reviewer_name as string | null)}</p>
          </li>
        ))}
      </ul>
      <footer className="widget-foot">
        {googleUrl ? (
          <a href={googleUrl} target="_blank" rel="noopener">
            Lire tous les avis sur Google
          </a>
        ) : (
          <span>{location.title}</span>
        )}
        <a href={siteUrl()} target="_blank" rel="noopener" className="widget-by">
          avec Evolutio
        </a>
      </footer>
    </main>
  );
}
