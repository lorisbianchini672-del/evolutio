import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Modèle de rendu classique : les pages connectées lisent les cookies à chaque requête.
  cacheComponents: false,
  // Produit aussi un serveur autonome (.next/standalone) qui se lance sans npm install.
  output: "standalone",
  // Anciennes adresses : /guides devient /blog, l'adresse vercel.app renvoie vers le vrai domaine.
  async headers() {
    const fresh = [{ key: "Cache-Control", value: "no-cache, must-revalidate" }];
    return ["/favicon.ico", "/icon.png", "/apple-icon.png", "/icons/:file*"].map((source) => ({ source, headers: fresh }));
  },
  async redirects() {
    return [
      { source: "/guides", destination: "/blog", permanent: true },
      { source: "/guides/:slug", destination: "/blog/:slug", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "evolutio-tan.vercel.app" }],
        destination: "https://www.evolutio.site/:path*",
        permanent: true,
      },
    ];
  },
  outputFileTracingIncludes: {
    "/installation": ["./supabase/schema.sql"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
