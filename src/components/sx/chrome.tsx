"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { METIERS } from "@/lib/metiers";

/** Le mot « evolutio » et son point. */
export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="st-logo" aria-label="Evolutio">
      evolutio<i>.</i>
    </Link>
  );
}

/** Barre du haut, la même sur tout le site public. Sur l'accueil elle est posée sur le bleu, puis devient blanche au défilement. */
export function SxNav({ home = false, lang = "fr" }: { solid?: boolean; home?: boolean; lang?: "fr" | "en" }) {
  const en = lang === "en";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  const links = [
    { href: "/outil", label: en ? "The tool" : "L\u2019outil" },
    { href: home ? "#demo" : "/#demo", label: en ? "Demo" : "Démo" },
    { href: home ? "#tarifs" : "/#tarifs", label: en ? "Pricing" : "Tarifs" },
    { href: "/blog", label: "Blog" },
  ];
  return (
    <header className={`st-nav ${home && !scrolled && !open ? "over" : ""} ${open ? "open" : ""}`}>
      <div className="st-w row">
        <Wordmark href={en ? "/en" : "/"} />
        <nav aria-label={en ? "Main navigation" : "Navigation principale"}>
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/mon-espace" className="login">
          {en ? "Log in" : "Connexion"}
        </Link>
        <Link href="/commencer" className="st-btn sm">
          {en ? "Try for free" : "Essayer"}
        </Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
          {open ? (en ? "Close" : "Fermer") : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="menu" className="sheet" aria-label={en ? "Menu" : "Menu"} onClick={() => setOpen(false)}>
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/mon-espace">{en ? "Log in" : "Connexion"}</Link>
          <Link href={en ? "/" : "/en"}>{en ? "Français" : "English"}</Link>
        </nav>
      ) : null}
    </header>
  );
}

/** Pied de page commun. */
export function SxFooter({ home = false, lang = "fr" }: { compact?: boolean; home?: boolean; lang?: "fr" | "en" }) {
  const en = lang === "en";
  const TR: Record<string, string> = { restaurants: "Restaurants", boulangeries: "Bakeries", garages: "Garages", coiffeurs: "Hairdressers", "instituts-de-beaute": "Beauty salons", artisans: "Craftsmen" };
  return (
    <footer className="st-foot">
      <div className="st-w">
        <div className="cols">
          <Wordmark href={en ? "/en" : "/"} />
          <nav aria-label={en ? "Product" : "Produit"}>
            <b>{en ? "Product" : "Produit"}</b>
            <Link href="/outil">{en ? "The tool" : "L\u2019outil"}</Link>
            <Link href="/avis-google-whatsapp">{en ? "Google reviews on WhatsApp" : "Avis Google sur WhatsApp"}</Link>
            <Link href="/espace/demo">{en ? "Demo space" : "Espace de démo"}</Link>
            <Link href={home ? "#tarifs" : "/#tarifs"}>{en ? "Pricing" : "Tarifs"}</Link>
            <Link href="/commencer">{en ? "Sign up" : "Inscription"}</Link>
          </nav>
          <nav aria-label={en ? "By trade" : "Par métier"}>
            <b>{en ? "By trade" : "Par métier"}</b>
            {METIERS.map((m) => (
              <Link key={m.slug} href={`/pour/${m.slug}`}>
                {en ? (TR[m.slug] ?? m.name) : m.name}
              </Link>
            ))}
          </nav>
          <nav aria-label={en ? "Resources" : "Ressources"}>
            <b>{en ? "Resources" : "Ressources"}</b>
            <Link href="/blog">Blog</Link>
            {en ? null : <Link href="/manifeste">Manifeste</Link>}
            <Link href="/partenaires">{en ? "Partners" : "Partenaires"}</Link>
            <Link href={en ? "/" : "/en"}>{en ? "Français" : "English"}</Link>
          </nav>
          <nav aria-label={en ? "Legal" : "Légal"}>
            <b>{en ? "Legal" : "Légal"}</b>
            <Link href="/mentions-legales">{en ? "Legal notice" : "Mentions légales"}</Link>
            <Link href="/cgv">{en ? "Terms of sale" : "CGV"}</Link>
            <Link href="/confidentialite">{en ? "Privacy" : "Confidentialité"}</Link>
            <Link href="/mon-espace">{en ? "My space" : "Mon espace"}</Link>
          </nav>
        </div>
        <p className="end">{en ? "© 2026 Evolutio. Independent service, not affiliated with Google." : "© 2026 Evolutio. Service indépendant, sans lien avec Google."}</p>
      </div>
    </footer>
  );
}
