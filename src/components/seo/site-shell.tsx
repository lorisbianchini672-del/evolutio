import Link from "next/link";
import type { ReactNode } from "react";
import { AmbientField } from "@/components/landing/ambient";
import { LogoMark } from "@/components/logo-mark";
import { APP_NAME } from "@/lib/config";
import { METIERS } from "@/lib/metiers";

/** Coque des pages de contenu publiques (guides, pages métier) : même nav, même fond, pied de page avec le maillage interne. */
export function SiteShell({ children, label, full = false }: { children: ReactNode; label: string; full?: boolean }) {
  return (
    <div className="lp lx legal-page">
      <AmbientField />
      <header className="lp-nav">
        <div className="wrap row">
          <Link href="/" className="logo" aria-label={`${APP_NAME}, accueil`}>
            <LogoMark />
          </Link>
          <nav className="links" aria-label={label}>
            <Link href="/pour">Pour qui</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/audit">Audit gratuit</Link>
          </nav>
          <Link href="/mon-espace" className="nav-login">
            Connexion
          </Link>
          <Link href="/commencer" className="cta">
            Essai gratuit
          </Link>
        </div>
      </header>
      {full ? <main className="ot-main">{children}</main> : <main className="wrap legal">{children}</main>}
      <footer className="wrap seo-foot">
        <nav aria-label="Evolutio par métier">
          <p>Par métier</p>
          {METIERS.map((m) => (
            <Link key={m.slug} href={`/pour/${m.slug}`}>
              {m.name}
            </Link>
          ))}
        </nav>
        <nav aria-label="Ressources">
          <p>Ressources</p>
          <Link href="/guides">Guides</Link>
          <Link href="/audit">Audit gratuit de votre fiche</Link>
          <Link href="/">Accueil</Link>
          <Link href="/outil">L&apos;outil</Link>
          <Link href="/mon-espace">Mon espace client</Link>
          <Link href="/mentions-legales">Mentions légales</Link>
          <Link href="/cgv">CGV</Link>
          <Link href="/confidentialite">Confidentialité</Link>
        </nav>
      </footer>
    </div>
  );
}
