import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { APP_NAME, siteUrl } from "@/lib/config";
import { ensureLocalEnv } from "@/lib/local-env";
import "./globals.css";
import "./sx.css";
import "./site.css";

const host = localFont({ src: "./fonts/host-grotesk.woff2", variable: "--font-host", weight: "300 800", display: "swap" });

export const metadata: Metadata = {
  title: `Logiciel de réponse aux avis Google par IA et WhatsApp · ${APP_NAME}`,
  description:
    "Répondez à vos avis Google sans y passer de temps : l'IA rédige chaque réponse dans votre ton, vous la validez sur WhatsApp. 10 avis offerts.",
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "default" },
  metadataBase: new URL(siteUrl()),
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    locale: "fr_FR",
    title: "Répondez à vos avis Google depuis WhatsApp",
    description: "Evolutio rédige la réponse à chaque avis Google dans votre ton et vous l'envoie sur WhatsApp. 10 avis offerts, sans carte bancaire.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#060a1b",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  ensureLocalEnv();
  return (
    <html lang="fr" className={`h-full ${host.variable}`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
