import type { Metadata } from "next";
import Link from "next/link";
import { supportWhatsappUrl } from "@/lib/config";

export const metadata: Metadata = {
  title: "Inscription reçue · Evolutio",
  robots: { index: false, follow: false },
};

const MANAGER_EMAIL = process.env.NEXT_PUBLIC_GBP_MANAGER_EMAIL ?? "";

export default async function MerciPage({ searchParams }: { searchParams: Promise<{ n?: string }> }) {
  const { n } = await searchParams;
  const name = (n ?? "").slice(0, 120);
  const wa = supportWhatsappUrl(`Bonjour, je viens de m'inscrire à Evolutio${name ? ` pour ${name}` : ""}.`);

  return (
    <div>
      <p className="ev-kicker">Inscription reçue</p>
      <h1>Merci{name ? `, ${name} est inscrit` : ""}.</h1>
      <p className="legal-date">Il reste une étape, et elle prend deux minutes depuis votre téléphone.</p>

      <h2>Ajoutez Evolutio comme gestionnaire de votre fiche Google</h2>
      <ol className="ev-steps">
        <li>Ouvrez votre fiche dans Google Maps ou sur google.com (le compte Google qui gère la fiche).</li>
        <li>Touchez le menu de la fiche, puis <b>Paramètres de la fiche</b>, puis <b>Personnes et accès</b>.</li>
        <li>
          Touchez <b>Ajouter</b> et saisissez{" "}
          {MANAGER_EMAIL ? (
            <>
              l&apos;adresse <b className="ev-copy">{MANAGER_EMAIL}</b>
            </>
          ) : (
            "l'adresse que nous vous envoyons sur WhatsApp"
          )}
          , avec le rôle <b>Gestionnaire</b>.
        </li>
      </ol>
      <p>Vous ne nous donnez aucun mot de passe, et vous pouvez retirer cet accès à tout moment, dans le même menu.</p>

      <h2>Ensuite</h2>
      <p>
        Nous vous écrivons sur WhatsApp pour confirmer, puis nous traitons vos anciens avis sans réponse, dix par jour au maximum. Vous recevez aussi le lien
        de votre espace, où vous retrouvez tous vos avis, vos réponses et votre progression.
      </p>
      <div className="ev-actions">
        {wa ? (
          <a className="btn btn-light btn-lg" href={wa} target="_blank" rel="noreferrer">
            Nous écrire sur WhatsApp
          </a>
        ) : null}
        <Link className="btn btn-ghost-dark btn-lg" href="/espace/demo">
          Voir un exemple d&apos;espace
        </Link>
      </div>
    </div>
  );
}
