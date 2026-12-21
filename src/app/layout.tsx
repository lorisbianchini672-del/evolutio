import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { APP_NAME, siteUrl } from "@/lib/config";
import { ensureLocalEnv } from "@/lib/local-env";
import "./globals.css";
import "./sx.css";

export const metadata: Metadata = {
  title: `Logiciel de réponse aux avis Google par IA et WhatsApp · ${APP_NAME}`,
  description:
    "Répondez à vos avis Google sans y passer de temps : l'IA rédige chaque réponse dans votre ton, vous la validez sur WhatsApp. 10 avis offerts.",
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "black-translucent" },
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
  themeColor: "#0b0f20",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  ensureLocalEnv();
  return (
    <html lang="fr" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..700&family=Geist+Mono:wght@400;500&display=swap" />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
