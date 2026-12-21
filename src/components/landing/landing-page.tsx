import Link from "next/link";
import { AmbientField } from "@/components/landing/ambient";
import { HeroFeed } from "@/components/landing/hero-feed";
import { HeroReel } from "@/components/landing/hero-reel";
import { Lacquer } from "@/components/landing/lacquer";
import { LandingMotion } from "@/components/landing/motion";
import { LiveDemo } from "@/components/landing/live-demo";
import { Story } from "@/components/landing/story";
import { LogoMark } from "@/components/logo-mark";
import { APP_NAME, PLANS, PUBLIC_PLAN_IDS, siteUrl, supportWhatsappUrl, TRIAL_DAYS, type PlanId } from "@/lib/config";
import { TESTIMONIALS } from "@/lib/testimonials";

export type Lang = "fr" | "en";

const COPY = {
  fr: {
    nav: { how: "Fonctionnement", features: "Fonctions", pricing: "Tarifs", faq: "Questions", login: "Connexion", trial: "Essai gratuit" },
    eyebrow: "Réponses et collecte d'avis Google",
    headline: ["Chaque", "avis", "mérite", "une", "réponse."],
    lead: `${APP_NAME} rédige vos réponses aux avis, dans votre ton. Vous les validez d'un geste sur WhatsApp.`,
    ctaTrial: `Essayer ${TRIAL_DAYS} jours gratuitement`,
    ctaHow: "Voir comment ça marche",
    fine: "Sans carte bancaire. Sans engagement.",
    audit: "Ou testez votre fiche gratuitement →",
    howKicker: "Fonctionnement",
    howTitle: "Trois secondes de votre temps par avis.",
    diffKicker: "La différence",
    diffTitle: "Pas un logiciel de plus. Quelqu'un qui s'occupe de vos avis.",
    diffSub: "Ce qu'Evolutio fait que la plupart des outils d'avis ne font pas.",
    diffs: [
      { t: "Tout sur WhatsApp", d: "Pas d'application à installer, pas de mot de passe à retenir. Vous recevez l'avis et la réponse avec trois boutons : Autoriser, Modifier le message ou Refuser. Une consigne comme « plus court » suffit pour la faire réécrire." },
      { t: "Rien à installer", d: "Vous nous ajoutez comme gestionnaire de votre fiche Google, en deux minutes depuis votre téléphone, sans donner aucun mot de passe. On s'occupe du reste à distance, anciens avis compris, et vous pouvez retirer l'accès quand vous voulez." },
      { t: "Un objectif, suivi", d: "Dix nouveaux avis en soixante jours. Une jauge vous montre où vous en êtes et quoi faire si vous prenez du retard." },
      { t: "Le voisin à rattraper", d: "Votre note face au concurrent le mieux noté autour de vous, et le nombre d'avis qu'il vous faut pour passer devant." },
      { t: "Jamais deux fois la même réponse", d: "Chaque réponse reprend ce que dit l'avis, même l'ironie ou le charabia. Google peut retenir les réponses répétitives : les vôtres ne le seront pas." },
      { t: "Votre bilan sur WhatsApp", d: "Le premier du mois : vos nouveaux avis, votre note et votre taux de réponse, en quatre lignes." },
    ],
    featKicker: "Fonctions",
    featTitle: "Tout ce qu'il faut autour de vos avis. Rien de plus.",
    featSub: "Un seul outil, pensé pour le téléphone, qui travaille pendant que vous tenez votre commerce.",
    features: [
      { t: "Des réponses dans votre ton", d: "Chaleureux, professionnel ou décontracté. Evolutio apprend de vos anciennes réponses et ne répète jamais la même phrase." },
      { t: "Alerte immédiate", d: "Notification, SMS ou WhatsApp dès qu'un client est déçu, avec la réponse prête à valider." },
      { t: "Plus d'avis, sans tricher", d: "QR code, affiche, lien à partager, demandes par e-mail. Le même lien pour tous vos clients." },
      { t: "Mode crise", d: "Une vague d'avis négatifs en une nuit ? Les envois automatiques s'arrêtent et la marche à suivre s'affiche." },
      { t: "Faux avis", d: "Les motifs de signalement repérés, et le texte prêt à envoyer à Google." },
      { t: "Votre fiche face aux concurrents", d: "Audit sur 100, concurrents suivis chaque semaine, et un client mystère qui dit franchement ce qui coince." },
      { t: "Votre note dans trois mois", d: "Où mène votre rythme actuel, et ce que changent quelques demandes d'avis par semaine." },
      { t: "Vos avis deviennent du contenu", d: "Stories, posts, bilan de l'année et bloc d'avis pour votre site, prêts à publier." },
    ],
    rulesKicker: "Conformité",
    rulesTitle: "Les règles de Google, respectées par construction.",
    rules: [
      { t: "Le même lien pour tous", d: "Aucun tri des clients satisfaits. C'est interdit par Google, et c'est ce qui protège votre fiche." },
      { t: "Aucune récompense", d: "Pas de remise contre un avis. Evolutio vous aide à demander, simplement, au bon moment." },
      { t: "Aucun faux avis", d: "Jamais. Evolutio répond aux vrais avis de vos vrais clients." },
      { t: "Secret professionnel", d: "Santé, droit, comptabilité : des réponses qui ne confirment rien, jamais publiées sans vous." },
    ],
    quotesTitle: "Ils répondent à chaque avis.",
    priceKicker: "Tarifs",
    priceTitle: "Un prix affiché. Sans engagement.",
    priceSub: `Essai de ${TRIAL_DAYS} jours sans carte bancaire. Résiliable en un clic depuis votre espace.`,
    recommended: "Recommandé",
    perMonth: " HT / mois",
    price: (eur: number) => `${eur} €`,
    planCta: "Commencer l'essai",
    planFeatures: null as Record<PlanId, string[]> | null,
    faqTitle: "Questions fréquentes.",
    faq: [
      {
        q: "Triez-vous les clients pour n'envoyer que les satisfaits vers Google ?",
        a: "Non. Google interdit de ne solliciter que les clients contents ou de décourager les avis négatifs, et une fiche qui le fait risque le retrait de ses avis. Chaque client reçoit le même lien, avec la possibilité de vous écrire en privé.",
      },
      {
        q: "Puis-je relire avant publication ?",
        a: "Oui, c'est le réglage par défaut. La publication automatique est une option, réservée aux avis 4 et 5 étoiles, et elle s'arrête d'elle-même en cas de vague d'avis négatifs.",
      },
      {
        q: "Faut-il être à l'aise avec l'informatique ?",
        a: "Non. Vous connectez votre fiche Google en deux clics, vous choisissez votre ton, et tout se fait ensuite depuis votre téléphone.",
      },
      {
        q: "Que se passe-t-il à la fin de l'essai ?",
        a: `L'essai dure ${TRIAL_DAYS} jours, sans carte bancaire. Ensuite, vous choisissez une formule, ou vous arrêtez simplement : rien n'est prélevé.`,
      },
      {
        q: "Que devient mon compte Google ?",
        a: "Evolutio n'accède qu'à votre fiche d'établissement, pour lire les avis et publier vos réponses. Vous pouvez couper l'accès à tout moment, exporter tous vos avis et supprimer votre compte.",
      },
    ],
    finalTitle: "Plus aucun avis sans réponse.",
    finalAudit: "Auditer ma fiche",
    foot: {
      audit: "Audit gratuit",
      partners: "Agences et partenaires",
      legal: "Mentions légales",
      terms: "CGV",
      privacy: "Confidentialité",
      indep: "Service indépendant, sans lien avec Google.",
      other: { href: "/en", label: "English" },
    },
  },
  en: {
    nav: { how: "How it works", features: "Features", pricing: "Pricing", faq: "FAQ", login: "Log in", trial: "Free trial" },
    eyebrow: "Google review replies and collection",
    headline: ["Every", "review", "deserves", "a", "reply."],
    lead: `${APP_NAME} writes your review replies, in your own tone. You approve them with one tap on WhatsApp.`,
    ctaTrial: `Try it free for ${TRIAL_DAYS} days`,
    ctaHow: "See how it works",
    fine: "No credit card. No commitment.",
    audit: "Or audit your profile for free →",
    howKicker: "How it works",
    howTitle: "Three seconds of your time per review.",
    diffKicker: "The difference",
    diffTitle: "Not one more app. Someone who takes care of your reviews.",
    diffSub: "What Evolutio does that most review tools don't.",
    diffs: [
      { t: "Everything on WhatsApp", d: "No app to install, no password to remember. You get the review and the reply with three buttons: Approve, Edit or Decline. A note like \"shorter\" is enough to have it rewritten." },
      { t: "Nothing to install", d: "You add us as a manager of your Google profile, in two minutes from your phone, without sharing any password. We handle the rest remotely, old reviews included, and you can remove access any time." },
      { t: "A goal you can track", d: "Ten new reviews in sixty days. A gauge shows where you stand and what to do if you fall behind." },
      { t: "The neighbour to beat", d: "Your rating next to the best-rated competitor around you, and how many reviews you need to pass them." },
      { t: "Never the same reply twice", d: "Every reply picks up what the review says, irony and gibberish included. Google may hold back repetitive replies: yours won't be." },
      { t: "Your report on WhatsApp", d: "On the first of the month: your new reviews, your rating and your reply rate, in four lines." },
    ],
    featKicker: "Features",
    featTitle: "Everything around your reviews. Nothing more.",
    featSub: "One tool, built for your phone, that works while you run your business.",
    features: [
      { t: "Replies in your tone", d: "Warm, professional or casual. Evolutio learns from your past replies and never repeats the same sentence." },
      { t: "Instant alerts", d: "Notification, text or WhatsApp as soon as a customer is unhappy, with the reply ready to approve." },
      { t: "More reviews, no tricks", d: "QR code, poster, shareable link, email requests. The same link for every customer." },
      { t: "Crisis mode", d: "A wave of negative reviews overnight? Automatic replies stop and the steps to take appear." },
      { t: "Fake reviews", d: "Valid reasons for reporting spotted for you, with the text ready to send to Google." },
      { t: "Your profile against competitors", d: "A score out of 100, competitors tracked every week, and a mystery shopper who tells you frankly what is wrong." },
      { t: "Your rating in three months", d: "Where your current pace leads, and what a few review requests a week would change." },
      { t: "Reviews become content", d: "Stories, posts, a year in review and a reviews widget for your website, ready to publish." },
    ],
    rulesKicker: "Compliance",
    rulesTitle: "Google's rules, followed by design.",
    rules: [
      { t: "One link for everyone", d: "No filtering of happy customers. Google forbids it, and that is what keeps your profile safe." },
      { t: "No incentives", d: "No discount in exchange for a review. Evolutio helps you ask, simply, at the right moment." },
      { t: "No fake reviews", d: "Never. Evolutio replies to real reviews from your real customers." },
      { t: "Professional secrecy", d: "Health, law, accounting: replies that confirm nothing, never published without you." },
    ],
    quotesTitle: "They reply to every review.",
    priceKicker: "Pricing",
    priceTitle: "A clear price. No commitment.",
    priceSub: `${TRIAL_DAYS}-day trial, no credit card. Cancel in one click from your account.`,
    recommended: "Recommended",
    perMonth: " excl. VAT / month",
    price: (eur: number) => `€${eur}`,
    planCta: "Start the trial",
    planFeatures: {
      essentiel: ["1 location", "AI-written replies, published in one tap", "Automatic publishing for 4 and 5-star reviews (optional)", "QR code and review collection page"],
      pro: ["Everything in Essentiel", "300 email review requests per month"],
      multi: ["Everything in Pro", "Up to 5 locations", "1,000 email review requests per month"],
    } as Record<PlanId, string[]> | null,
    faqTitle: "Frequently asked questions.",
    faq: [
      {
        q: "Do you filter customers so only happy ones go to Google?",
        a: "No. Google forbids asking only satisfied customers or discouraging negative reviews, and a profile that does it risks losing its reviews. Every customer gets the same link, with the option to write to you privately.",
      },
      {
        q: "Can I check replies before they are published?",
        a: "Yes, that is the default. Automatic publishing is optional, limited to 4 and 5-star reviews, and it stops by itself during a wave of negative reviews.",
      },
      {
        q: "Do I need to be good with computers?",
        a: "No. You connect your Google profile in two clicks, choose your tone, and everything else happens from your phone.",
      },
      {
        q: "What happens at the end of the trial?",
        a: `The trial lasts ${TRIAL_DAYS} days, with no credit card. Then you choose a plan, or simply stop: nothing is charged.`,
      },
      {
        q: "What happens to my Google account?",
        a: "Evolutio only accesses your business profile, to read reviews and publish your replies. You can revoke access at any time, export all your reviews and delete your account.",
      },
    ],
    finalTitle: "Never leave a review unanswered.",
    finalAudit: "Audit my profile",
    foot: {
      audit: "Free audit",
      partners: "Agencies and partners",
      legal: "Legal notice",
      terms: "Terms",
      privacy: "Privacy",
      indep: "Independent service, not affiliated with Google.",
      other: { href: "/", label: "Français" },
    },
  },
};

/** Données structurées de l'accueil : l'éditeur, le logiciel et son prix, la FAQ (pour les résultats enrichis de Google). */
function homeJsonLd(lang: Lang, faq: { q: string; a: string }[]): string {
  const base = siteUrl();
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: APP_NAME,
      url: base,
      logo: `${base}/icons/icon-512.png`,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: APP_NAME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      inLanguage: lang,
      url: lang === "en" ? `${base}/en` : base,
      offers: PUBLIC_PLAN_IDS.map((id) => ({
        "@type": "Offer",
        name: PLANS[id].name,
        price: String(PLANS[id].priceEur),
        priceCurrency: "EUR",
      })),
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

export function LandingPage({ lang = "fr" }: { lang?: Lang }) {
  const c = COPY[lang];
  const last = c.headline.length - 1;
  return (
    <div className="lp lx" lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeJsonLd(lang, c.faq) }} />
      <AmbientField />
      <LandingMotion />

      <header className="lp-nav">
        <div className="wrap row">
          <Link href={lang === "en" ? "/en" : "/"} className="logo" aria-label={`${APP_NAME}`}>
            <LogoMark />
          </Link>
          <nav className="links" aria-label="Navigation">
            <a href="#fonctionnement">{c.nav.how}</a>
            <a href="#fonctions">{c.nav.features}</a>
            <a href="#tarifs">{c.nav.pricing}</a>
            <a href="#questions">{c.nav.faq}</a>
          </nav>
          <div className="lang-switch" role="group" aria-label={lang === "en" ? "Language" : "Langue"}>
            <Link href="/" hrefLang="fr" lang="fr" aria-current={lang === "fr" ? "true" : undefined}>
              FR
            </Link>
            <Link href="/en" hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined}>
              EN
            </Link>
          </div>
          <Link href="/mon-espace" className="nav-login">
            {c.nav.login}
          </Link>
          <Link href="/commencer" className="cta">
            {c.nav.trial}
          </Link>
        </div>
      </header>

      <main>
        <section className="hero sec-dark" aria-labelledby="titre">
          <Lacquer className="lacquer" />
          <div className="hero-veil" aria-hidden="true" />
          <div className="wrap stack">
            <p className="eyebrow rise" style={{ animationDelay: "0s" }}>
              {c.eyebrow}
            </p>
            <h1 id="titre" className="h-xl">
              {c.headline.map((word, i) => (
                <span key={`${word}-${i}`}>
                  <span className="word" style={{ animationDelay: `${0.08 + i * 0.11}s` }}>
                    {word}
                  </span>
                  {i < last ? " " : null}
                </span>
              ))}
            </h1>
            <p className="lead rise" style={{ animationDelay: "0.8s", maxWidth: 640 }}>
              {c.lead}
            </p>
            <div className="cta-row rise" style={{ animationDelay: "0.95s" }}>
              <Link href="/commencer" className="btn btn-light btn-lg">
                {c.ctaTrial}
              </Link>
              <a href="#fonctionnement" className="btn btn-ghost-dark btn-lg">
                {c.ctaHow}
              </a>
            </div>
            <p className="fine rise" style={{ animationDelay: "1.05s" }}>
              {c.fine}{" "}
              <Link href="/audit" className="hero-audit">
                {c.audit}
              </Link>
            </p>
          </div>
          <div className="rise lx-reel" style={{ animationDelay: "1.1s" }}>
            <HeroReel />
          </div>
          <div className="stage rise" style={{ animationDelay: "1.3s" }}>
            <HeroFeed lang={lang} />
          </div>
        </section>

        <section id="fonctionnement" className="lx-sec" aria-labelledby="t-how">
          <div className="wrap">
            <header className="lx-head" data-rv>
              <p className="lx-kicker">{c.howKicker}</p>
              <h2 id="t-how" className="lx-h2">
                {c.howTitle}
              </h2>
            </header>
            <Story lang={lang} />
          </div>
        </section>

        <section id="difference" className="lx-sec" aria-labelledby="t-difference">
          <div className="wrap">
            <header className="lx-head lx-head-split" data-rv>
              <div>
                <p className="lx-kicker">{c.diffKicker}</p>
                <h2 id="t-difference" className="lx-h2">
                  {c.diffTitle}
                </h2>
              </div>
              <p className="lx-sub">{c.diffSub}</p>
            </header>
            <ul className="lx-diffs">
              {c.diffs.map((f, i) => (
                <li key={f.t} data-rv style={{ "--d": `${(i % 3) * 0.06}s` } as React.CSSProperties}>
                  <span className="lx-diff-dot" aria-hidden="true" />
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="fonctions" className="lx-sec" aria-labelledby="t-fonctions">
          <div className="wrap">
            <header className="lx-head lx-head-split" data-rv>
              <div>
                <p className="lx-kicker">{c.featKicker}</p>
                <h2 id="t-fonctions" className="lx-h2">
                  {c.featTitle}
                </h2>
              </div>
              <p className="lx-sub">{c.featSub}</p>
            </header>
            <ol className="lx-features">
              {c.features.map((f, i) => (
                <li key={f.t} data-rv style={{ "--d": `${(i % 2) * 0.06}s` } as React.CSSProperties}>
                  <span className="lx-idx">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{f.t}</h3>
                    <p>{f.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="lx-band">
          <Lacquer className="lacquer" />
          <div className="lx-band-veil" aria-hidden="true" />
          <section id="demo" className="lx-sec" aria-label="Démo">
            <div className="wrap" data-rv>
              <LiveDemo lang={lang} />
            </div>
          </section>

          <section className="lx-sec" aria-labelledby="t-regles">
            <div className="wrap">
              <header className="lx-head" data-rv>
                <p className="lx-kicker">{c.rulesKicker}</p>
                <h2 id="t-regles" className="lx-h2">
                  {c.rulesTitle}
                </h2>
              </header>
              <ul className="lx-rules">
                {c.rules.map((r, i) => (
                  <li key={r.t} data-rv style={{ "--d": `${i * 0.06}s` } as React.CSSProperties}>
                    <h3>{r.t}</h3>
                    <p>{r.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {lang === "fr" && TESTIMONIALS.length > 0 && (
          <section className="lx-sec" aria-labelledby="t-avis-clients">
            <div className="wrap">
              <h2 id="t-avis-clients" className="lx-h2" data-rv>
                {c.quotesTitle}
              </h2>
              <div className="lx-quotes">
                {TESTIMONIALS.map((t) => (
                  <figure key={t.name + t.business} data-rv>
                    <blockquote>« {t.quote} »</blockquote>
                    <figcaption>
                      <strong>{t.name}</strong> · {t.business}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="tarifs" className="lx-sec" aria-labelledby="t-tarifs">
          <div className="wrap">
            <header className="lx-head lx-head-split" data-rv>
              <div>
                <p className="lx-kicker">{c.priceKicker}</p>
                <h2 id="t-tarifs" className="lx-h2">
                  {c.priceTitle}
                </h2>
              </div>
              <p className="lx-sub">{c.priceSub}</p>
            </header>
            <div className="lx-plans">
              {PUBLIC_PLAN_IDS.map((id, i) => {
                const plan = PLANS[id];
                const hot = id === "pro";
                const features = (c.planFeatures?.[id] ?? plan.features).slice(0, 4);
                return (
                  <article key={id} className={hot ? "lx-plan hot" : "lx-plan"} data-rv style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}>
                    <header>
                      <h3>{plan.name}</h3>
                      {hot && <span className="lx-badge">{c.recommended}</span>}
                    </header>
                    <p className="lx-price">
                      {c.price(plan.priceEur)}
                      <span>{c.perMonth}</span>
                    </p>
                    <ul>
                      {features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <Link href="/commencer" className={hot ? "btn btn-light" : "btn btn-ghost-dark"}>
                      {c.planCta}
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="questions" className="lx-sec" aria-labelledby="t-questions">
          <div className="wrap lx-faq">
            <h2 id="t-questions" className="lx-h2" data-rv>
              {c.faqTitle}
            </h2>
            <div data-rv>
              {c.faq.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lx-final sec-dark" aria-labelledby="t-final">
          <Lacquer className="lacquer" />
          <div className="hero-veil" aria-hidden="true" />
          <div className="wrap" data-rv>
            <h2 id="t-final" className="h-xl">
              {c.finalTitle}
            </h2>
            <div className="cta-row">
              <Link href="/commencer" className="btn btn-light btn-lg">
                {c.ctaTrial}
              </Link>
              <Link href="/audit" className="btn btn-ghost-dark btn-lg">
                {c.finalAudit}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="lx-foot">
        <div className="wrap">
          <div className="lx-foot-top">
            <Link href={lang === "en" ? "/en" : "/"} className="logo" aria-label={APP_NAME}>
              <LogoMark />
            </Link>
            <nav aria-label="Liens">
              <a href="#fonctionnement">{c.nav.how}</a>
              <a href="#tarifs">{c.nav.pricing}</a>
              <Link href="/audit">{c.foot.audit}</Link>
              <Link href="/blog">Blog</Link>
              {lang === "fr" && <Link href="/pour">Par métier</Link>}
              <Link href="/outil">{lang === "en" ? "The tool" : "L'outil"}</Link>
              <Link href="/mon-espace">{lang === "en" ? "Client area" : "Mon espace client"}</Link>
              <Link href="/partenaires">{c.foot.partners}</Link>
              {supportWhatsappUrl() && (
                <a href={supportWhatsappUrl() as string} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              )}
              <Link href={c.foot.other.href} hrefLang={c.foot.other.href === "/en" ? "en" : "fr"}>
                {c.foot.other.label}
              </Link>
            </nav>
          </div>
          <div className="lx-foot-bottom">
            <span>
              © {new Date().getFullYear()} {APP_NAME}
            </span>
            <nav className="lx-legal" aria-label="Legal">
              <Link href="/mentions-legales">{c.foot.legal}</Link>
              <Link href="/cgv">{c.foot.terms}</Link>
              <Link href="/confidentialite">{c.foot.privacy}</Link>
            </nav>
            <span>{c.foot.indep}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
