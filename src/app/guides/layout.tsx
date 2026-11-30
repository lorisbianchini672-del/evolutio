import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/components/logo-mark";
import { APP_NAME } from "@/lib/config";
import "../landing.css";

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="lp lx legal-page">
      <header className="lp-nav">
        <div className="wrap row">
          <Link href="/" className="logo" aria-label={`${APP_NAME}, accueil`}>
            <LogoMark />
          </Link>
          <nav className="links" aria-label="Guides">
            <Link href="/guides">Guides</Link>
            <Link href="/audit">Audit gratuit</Link>
          </nav>
          <Link href="/connexion">Connexion</Link>
          <Link href="/inscription" className="cta">
            Essai gratuit
          </Link>
        </div>
      </header>
      <main className="wrap legal">{children}</main>
    </div>
  );
}
