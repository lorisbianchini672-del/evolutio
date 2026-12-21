import { APP_NAME, PLANS, PUBLIC_PLAN_IDS, siteUrl } from "@/lib/config";

// FAQ de l'accueil (affichée sur la page et reprise dans les données structurées pour Google).
export const FAQ_FR = [
  { c: "Produit", q: "Que fait Evolutio tout seul ?", a: "Il lit vos nouveaux avis et rédige une réponse dans votre ton. La publication attend toujours votre accord sur WhatsApp." },
  { c: "Produit", q: "Puis-je modifier une réponse ?", a: "Oui. Touchez « Modifier le message » et écrivez ce que vous voulez changer : une nouvelle proposition arrive." },
  { c: "Mise en route", q: "Faut-il installer quelque chose ?", a: "Non. Vous nous ajoutez comme gestionnaire de votre fiche Google et vous donnez un numéro WhatsApp." },
  { c: "Sécurité", q: "Avez-vous mon mot de passe Google ?", a: "Non. Le rôle de gestionnaire ne donne pas accès à votre compte et se retire quand vous voulez." },
  { c: "Tarifs", q: "L'essai est-il gratuit ?", a: "Oui : vos 10 premiers avis sans réponse sont traités gratuitement, sans carte bancaire." },
  { c: "Tarifs", q: "Puis-je arrêter quand je veux ?", a: "Oui, sans engagement : un message WhatsApp ou un e-mail suffit." },
];

export const FAQ_EN = [
  { c: "Product", q: "What does Evolutio do on its own?", a: "It reads your new reviews and drafts a reply in your tone. Publishing always waits for your approval on WhatsApp." },
  { c: "Product", q: "Can I edit a reply?", a: "Yes. Tap \"Edit\" and write what you want to change: a new suggestion arrives." },
  { c: "Getting started", q: "Do I need to install anything?", a: "No. You add us as a manager of your Google profile and give us a WhatsApp number." },
  { c: "Security", q: "Do you get my Google password?", a: "No. The manager role gives no access to your account and can be removed whenever you want." },
  { c: "Pricing", q: "Is the trial free?", a: "Yes: your first 10 unanswered reviews are handled for free, no credit card needed." },
  { c: "Pricing", q: "Can I stop whenever I want?", a: "Yes, no commitment: one WhatsApp message or email is enough." },
];

/** Données structurées de l'accueil : entreprise, logiciel avec ses prix, FAQ. */
export function homeJsonLd(lang: "fr" | "en"): string {
  const base = siteUrl();
  const faq = lang === "en" ? FAQ_EN : FAQ_FR;
  const data = [
    { "@context": "https://schema.org", "@type": "Organization", name: APP_NAME, url: base, logo: `${base}/icons/icon-512.png` },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: APP_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: lang,
      url: lang === "en" ? `${base}/en` : base,
      offers: PUBLIC_PLAN_IDS.map((id) => ({ "@type": "Offer", name: PLANS[id].name, price: String(PLANS[id].priceEur), priceCurrency: "EUR" })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: lang,
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
