import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { PrintButton } from "@/components/copy-button";
import { APP_NAME, siteUrl } from "@/lib/config";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Affiche QR code", robots: { index: false } };

type Format = "affiche" | "chevalet";

function Face({ title, qr, compact = false }: { title: string; qr: string; compact?: boolean }) {
  return (
    <article className={compact ? "poster poster-face" : "poster"}>
      <p className="poster-stars" aria-hidden="true">
        ★★★★★
      </p>
      <h1 className="poster-title">Votre avis compte</h1>
      <p className="poster-sub">Une minute pour nous dire ce que vous avez pensé de votre visite.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qr} alt="QR code vers la page d'avis" className="poster-qr" />
      {!compact && (
        <ol className="poster-steps">
          <li>Ouvrez l&apos;appareil photo de votre téléphone</li>
          <li>Visez le QR code</li>
          <li>Laissez votre avis sur Google</li>
        </ol>
      )}
      <p className="poster-name">{title}</p>
      <p className="poster-brand">{APP_NAME.toLowerCase()}</p>
    </article>
  );
}

// Affiche (A5 ou A4) ou chevalet de comptoir (A4 plié en deux) à poser en caisse.
// Elle ne contient que des informations déjà publiques, et le même lien pour tous les clients.
export default async function PosterPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const format: Format = query.format === "chevalet" ? "chevalet" : "affiche";
  const { data: location } = await createAdminClient()
    .from("locations")
    .select("title")
    .eq("slug", slug)
    .maybeSingle<{ title: string }>();
  if (!location) notFound();
  const qr = await QRCode.toDataURL(`${siteUrl()}/r/${slug}`, { width: 720, margin: 1 });

  return (
    <main className={`poster-page poster-${format}`}>
      <div className="poster-tools">
        <div className="poster-switch" role="tablist" aria-label="Format">
          <Link href={`/r/${slug}/affiche`} className={format === "affiche" ? "on" : ""} aria-current={format === "affiche"}>
            Affiche
          </Link>
          <Link href={`/r/${slug}/affiche?format=chevalet`} className={format === "chevalet" ? "on" : ""} aria-current={format === "chevalet"}>
            Chevalet de comptoir
          </Link>
        </div>
        <PrintButton label={format === "chevalet" ? "Imprimer le chevalet" : "Imprimer l'affiche"} />
        <p className="hint">
          {format === "chevalet"
            ? "Imprimez sur une feuille A4 (idéalement un papier épais), pliez en deux sur le pointillé : il tient debout sur le comptoir, lisible des deux côtés."
            : "Dans la fenêtre d'impression, choisissez A5 ou A4 et décochez les en-têtes et pieds de page."}
        </p>
      </div>
      {format === "chevalet" ? (
        <div className="tent">
          <div className="tent-half tent-back">
            <Face title={location.title} qr={qr} compact />
          </div>
          <div className="tent-fold" aria-hidden="true" />
          <div className="tent-half">
            <Face title={location.title} qr={qr} compact />
          </div>
        </div>
      ) : (
        <Face title={location.title} qr={qr} />
      )}
    </main>
  );
}
