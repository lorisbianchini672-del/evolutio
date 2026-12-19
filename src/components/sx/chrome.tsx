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
export function SxNav({ solid = false, home = false }: { solid?: boolean; home?: boolean }) {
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
        <Link href="/" className="sx-logo">
          evolutio
        </Link>
        <nav aria-label="Navigation principale">
          <Link href="/outil">L&apos;outil</Link>
          <Link href="/pour">Pour qui</Link>
          <Link href={home ? "#tarifs" : "/#tarifs"}>Tarifs</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/audit">Audit gratuit</Link>
        </nav>
        <Link href="/mon-espace" className="sx-login">
          Connexion
        </Link>
        <Link href="/commencer" className="sx-btn blue sm">
          ESSAI GRATUIT <Chev />
        </Link>
      </div>
    </header>
  );
}

/** Pied de page commun. `compact` : sans le dégradé bleu d'entrée (pages intérieures). */
export function SxFooter({ compact = false, home = false }: { compact?: boolean; home?: boolean }) {
  return (
    <footer className={`sx-footer ${compact ? "compact" : ""}`}>
      <div className="sx-w">
        <div className="cols">
          <span className="plus" aria-hidden="true">
            +
          </span>
          <nav aria-label="Produit">
            <b>Produit</b>
            <Link href="/outil">L&apos;outil</Link>
            <Link href="/espace/demo">Espace de démo</Link>
            <Link href="/essai-gratuit">Essai gratuit</Link>
            <Link href="/commencer">Inscription</Link>
            <Link href={home ? "#tarifs" : "/#tarifs"}>Tarifs</Link>
          </nav>
          <nav aria-label="Par métier">
            <b>Par métier</b>
            {METIERS.map((m) => (
              <Link key={m.slug} href={`/pour/${m.slug}`}>
                {m.name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Ressources">
            <b>Ressources</b>
            <Link href="/guides">Guides</Link>
            <Link href="/audit">Audit gratuit</Link>
            <Link href="/partenaires">Agences et partenaires</Link>
            <Link href="/en">English</Link>
          </nav>
          <nav aria-label="Compte et légal">
            <b>Compte</b>
            <Link href="/mon-espace">Mon espace client</Link>
            <b className="mt">Légal</b>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/cgv">CGV</Link>
            <Link href="/confidentialite">Confidentialité</Link>
          </nav>
        </div>
        <div className="fbar">
          <span>© 2026 Evolutio · Service indépendant, sans lien avec Google.</span>
          <span className="status">
            <i /> Tous les services fonctionnent
          </span>
          <a href="#" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))}>
            RETOUR EN HAUT ↑
          </a>
        </div>
      </div>
      <p className="sx-word" aria-hidden="true">
        evolutio
      </p>
    </footer>
  );
}
