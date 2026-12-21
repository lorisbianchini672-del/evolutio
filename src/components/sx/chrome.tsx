"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { METIERS } from "@/lib/metiers";

/** Les trois chevrons des boutons. */
export function Chev() {
  return (
    <span className="sx-chev" aria-hidden="true">
      <i>›</i>
      <i>›</i>
      <i>›</i>
    </span>
  );
}

/** Barre du haut, la même sur tout le site public. `solid` : fond plein dès le départ (pages sans héros). */
export function SxNav({ solid = false, home = false, lang = "fr" }: { solid?: boolean; home?: boolean; lang?: "fr" | "en" }) {
  const en = lang === "en";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`sx-nav ${solid || scrolled ? "solid" : ""}`}>
      <div className="sx-w row">
        <Link href={en ? "/en" : "/"} className="sx-logo">
          evolutio
        </Link>
        <nav aria-label={en ? "Main navigation" : "Navigation principale"}>
          <Link href="/outil">{en ? "The tool" : "L\u2019outil"}</Link>
          <Link href={home ? "#demo" : "/#demo"}>{en ? "Demo" : "Démo"}</Link>
          <Link href={home ? "#tarifs" : "/#tarifs"}>{en ? "Pricing" : "Tarifs"}</Link>
          <Link href="/blog">Blog</Link>
          <Link href={en ? "/" : "/en"}>{en ? "Français" : "English"}</Link>
        </nav>
        <Link href="/mon-espace" className="sx-login">
          {en ? "Log in" : "Connexion"}
        </Link>
        <Link href="/commencer" className="sx-btn blue sm">
          {en ? "FREE TRIAL" : "ESSAI GRATUIT"} <Chev />
        </Link>
      </div>
    </header>
  );
}

/** Pied de page commun. `compact` : sans le dégradé bleu d'entrée (pages intérieures). */
export function SxFooter({ compact = false, home = false, lang = "fr" }: { compact?: boolean; home?: boolean; lang?: "fr" | "en" }) {
  const en = lang === "en";
  const TR: Record<string, string> = { restaurants: "Restaurants", boulangeries: "Bakeries", garages: "Garages", coiffeurs: "Hairdressers", "instituts-de-beaute": "Beauty salons", artisans: "Craftsmen" };
  return (
    <footer className={`sx-footer ${compact ? "compact" : ""}`}>
      <div className="sx-w">
        <div className="cols">
          <span className="plus" aria-hidden="true">
            +
          </span>
          <nav aria-label="Produit">
            <b>{en ? "Product" : "Produit"}</b>
            <Link href="/outil">{en ? "The tool" : "L\u2019outil"}</Link>
            <Link href="/avis-google-whatsapp">{en ? "Google reviews on WhatsApp" : "Avis Google sur WhatsApp"}</Link>
            <Link href="/espace/demo">{en ? "Demo space" : "Espace de démo"}</Link>
            <Link href="/essai-gratuit">{en ? "Free trial" : "Essai gratuit"}</Link>
            <Link href="/commencer">{en ? "Sign up" : "Inscription"}</Link>
            <Link href={home ? "#tarifs" : "/#tarifs"}>{en ? "Pricing" : "Tarifs"}</Link>
          </nav>
          <nav aria-label="Par métier">
            <b>{en ? "By trade" : "Par métier"}</b>
            {METIERS.map((m) => (
              <Link key={m.slug} href={`/pour/${m.slug}`}>
                {en ? (TR[m.slug] ?? m.name) : m.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Ressources">
            <b>{en ? "Resources" : "Ressources"}</b>
            <Link href="/blog">Blog</Link>
            {en ? null : <Link href="/manifeste">Manifeste</Link>}
            <Link href="/audit">{en ? "Free audit" : "Audit gratuit"}</Link>
            <Link href="/partenaires">{en ? "Agencies and partners" : "Agences et partenaires"}</Link>
            <Link href={en ? "/" : "/en"}>{en ? "Français" : "English"}</Link>
          </nav>
          <nav aria-label="Compte et légal">
            <b>{en ? "Account" : "Compte"}</b>
            <Link href="/mon-espace">{en ? "My client space" : "Mon espace client"}</Link>
            <b className="mt">{en ? "Legal" : "Légal"}</b>
            <Link href="/mentions-legales">{en ? "Legal notice" : "Mentions légales"}</Link>
            <Link href="/cgv">{en ? "Terms of sale" : "CGV"}</Link>
            <Link href="/confidentialite">{en ? "Privacy" : "Confidentialité"}</Link>
          </nav>
        </div>
        <div className="fbar">
          <span>{en ? "© 2026 Evolutio · Independent service, not affiliated with Google." : "© 2026 Evolutio · Service indépendant, sans lien avec Google."}</span>
          <span className="status">
            <i /> {en ? "All systems operational" : "Tous les services fonctionnent"}
          </span>
          <a href="#" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))}>
            {en ? "BACK TO TOP ↑" : "RETOUR EN HAUT ↑"}
          </a>
        </div>
      </div>
      <p className="sx-word" aria-hidden="true">
        evolutio
      </p>
    </footer>
  );
}
