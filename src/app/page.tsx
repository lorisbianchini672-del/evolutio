import Link from "next/link";
import { HeroFeed } from "@/components/landing/hero-feed";
import { Lacquer } from "@/components/landing/lacquer";
import { LandingMotion } from "@/components/landing/motion";
import { LiveDemo } from "@/components/landing/live-demo";
import { Story } from "@/components/landing/story";
import { LogoMark } from "@/components/logo-mark";
import {
  APP_NAME,
  PLAN_IDS,
  PLANS,
  supportWhatsappUrl,
  TRIAL_DAYS,
} from "@/lib/config";
import { TESTIMONIALS } from "@/lib/testimonials";
import "./landing.css";

const HEADLINE = ["Chaque", "avis", "mérite", "une"];

const FEATURES = [
  {
    t: "Des réponses dans votre ton",
    d: "Chaleureux, professionnel ou décontracté. Evolutio apprend de vos anciennes réponses et ne répète jamais la même phrase.",
  },
  {
    t: "Alerte immédiate",
    d: "Notification, SMS ou WhatsApp dès qu'un client est déçu, avec la réponse prête à valider.",
  },
  {
    t: "Plus d'avis, sans tricher",
    d: "QR code, affiche, lien à partager, demandes par e-mail. Le même lien pour tous vos clients.",
  },
  {
    t: "Mode crise",
    d: "Une vague d'avis négatifs en une nuit ? Les envois automatiques s'arrêtent et la marche à suivre s'affiche.",
  },
  {
    t: "Faux avis",
    d: "Les motifs de signalement repérés, et le texte prêt à envoyer à Google.",
  },
  {
    t: "Votre fiche face aux concurrents",
    d: "Audit sur 100, concurrents suivis chaque semaine, et un client mystère qui dit franchement ce qui coince.",
  },
  {
    t: "Votre note dans trois mois",
    d: "Où mène votre rythme actuel, et ce que changent quelques demandes d'avis par semaine.",
  },
  {
    t: "Vos avis deviennent du contenu",
    d: "Stories, posts, bilan de l'année et bloc d'avis pour votre site, prêts à publier.",
  },
];

const RULES = [
  {
    t: "Le même lien pour tous",
    d: "Aucun tri des clients satisfaits. C'est interdit par Google, et c'est ce qui protège votre fiche.",
  },
  {
    t: "Aucune récompense",
    d: "Pas de remise contre un avis. Evolutio vous aide à demander, simplement, au bon moment.",
  },
  {
    t: "Aucun faux avis",
    d: "Jamais. Evolutio répond aux vrais avis de vos vrais clients.",
  },
  {
    t: "Secret professionnel",
    d: "Santé, droit, comptabilité : des réponses qui ne confirment rien, jamais publiées sans vous.",
  },
];

const FAQ = [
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
    a: "Evolutio n'accède qu'à votre fiche d'établissement, pour lire les avis et publier vos réponses. Vous pouvez couper l'accès à tout moment et exporter tous vos avis.",
  },
];

export default function LandingPage() {
  return (
    <div className="lp lx">
      <LandingMotion />

      <header className="lp-nav">
        <div className="wrap row">
          <Link href="/" className="logo" aria-label={`${APP_NAME}, accueil`}>
            <LogoMark />
          </Link>
          <nav className="links" aria-label="Navigation principale">
            <a href="#fonctionnement">Fonctionnement</a>
            <a href="#fonctions">Fonctions</a>
            <a href="#tarifs">Tarifs</a>
            <a href="#questions">Questions</a>
          </nav>
          <Link href="/connexion">Connexion</Link>
          <Link href="/inscription" className="cta">
            Essai gratuit
          </Link>
        </div>
      </header>

      <main>
        <section className="hero sec-dark" aria-labelledby="titre">
          <Lacquer className="lacquer" />
          <div className="hero-veil" aria-hidden="true" />
          <div className="wrap stack">
            <p className="eyebrow rise" style={{ animationDelay: "0s" }}>
              Réponses et collecte d&apos;avis Google
            </p>
            <h1 id="titre" className="h-xl">
              {HEADLINE.map((word, i) => (
                <span key={word}>
                  <span
                    className="word"
                    style={{ animationDelay: `${0.08 + i * 0.11}s` }}
                  >
                    {word}
                  </span>{" "}
                </span>
              ))}
              <span className="word" style={{ animationDelay: "0.55s" }}>
                réponse.
              </span>
            </h1>
            <p
              className="lead rise"
              style={{ animationDelay: "0.8s", maxWidth: 640 }}
            >
              {APP_NAME} rédige vos réponses aux avis, dans votre ton.
            </p>
            <div className="cta-row rise" style={{ animationDelay: "0.95s" }}>
              <Link href="/inscription" className="btn btn-light btn-lg">
                Essayer {TRIAL_DAYS} jours gratuitement
              </Link>
              <a href="#fonctionnement" className="btn btn-ghost-dark btn-lg">
                Voir comment ça marche
              </a>
            </div>
            <p className="fine rise" style={{ animationDelay: "1.05s" }}>
              Sans carte bancaire. Sans engagement.{" "}
              <Link href="/audit" className="hero-audit">
                Ou testez votre fiche gratuitement →
              </Link>
            </p>
          </div>
          <div className="stage rise" style={{ animationDelay: "1.2s" }}>
            <HeroFeed />
          </div>
        </section>

        <section id="fonctionnement" className="lx-sec" aria-labelledby="t-how">
          <div className="wrap">
            <header className="lx-head" data-rv>
              <p className="lx-kicker">Fonctionnement</p>
              <h2 id="t-how" className="lx-h2">
                Trois secondes de votre temps par avis.
              </h2>
            </header>
            <Story />
          </div>
        </section>

        <section
          id="fonctions"
          className="lx-sec"
          aria-labelledby="t-fonctions"
        >
          <div className="wrap">
            <header className="lx-head lx-head-split" data-rv>
              <div>
                <p className="lx-kicker">Fonctions</p>
                <h2 id="t-fonctions" className="lx-h2">
                  Tout ce qu&apos;il faut autour de vos avis. Rien de plus.
                </h2>
              </div>
              <p className="lx-sub">
                Un seul outil, pensé pour le téléphone, qui travaille pendant
                que vous tenez votre commerce.
              </p>
            </header>
            <ol className="lx-features">
              {FEATURES.map((f, i) => (
                <li
                  key={f.t}
                  data-rv
                  style={{ "--d": `${(i % 2) * 0.06}s` } as React.CSSProperties}
                >
                  <span className="lx-idx">
                    {String(i + 1).padStart(2, "0")}
                  </span>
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
          <section id="demo" className="lx-sec" aria-labelledby="t-demo">
            <div className="wrap" data-rv>
              <LiveDemo />
            </div>
          </section>

          <section className="lx-sec" aria-labelledby="t-regles">
            <div className="wrap">
              <header className="lx-head" data-rv>
                <p className="lx-kicker">Conformité</p>
                <h2 id="t-regles" className="lx-h2">
                  Les règles de Google, respectées par construction.
                </h2>
              </header>
              <ul className="lx-rules">
                {RULES.map((r, i) => (
                  <li
                    key={r.t}
                    data-rv
                    style={{ "--d": `${i * 0.06}s` } as React.CSSProperties}
                  >
                    <h3>{r.t}</h3>
                    <p>{r.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {TESTIMONIALS.length > 0 && (
          <section className="lx-sec" aria-labelledby="t-avis-clients">
            <div className="wrap">
              <h2 id="t-avis-clients" className="lx-h2" data-rv>
                Ils répondent à chaque avis.
              </h2>
              <div className="lx-quotes">
                {TESTIMONIALS.map((t) => (
                  <figure key={t.name + t.business} data-rv>
                    <blockquote>« {t.quote} »</blockquote>
                    <figcaption>
                      <strong>{t.name}</strong> · {t.business}
                      {t.before !== undefined && t.after !== undefined && (
                        <span>
                          {" "}
                          · {t.before.toFixed(1).replace(".", ",")} →{" "}
                          {t.after.toFixed(1).replace(".", ",")} ★
                        </span>
                      )}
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
                <p className="lx-kicker">Tarifs</p>
                <h2 id="t-tarifs" className="lx-h2">
                  Un prix affiché. Sans engagement.
                </h2>
              </div>
              <p className="lx-sub">
                Essai de {TRIAL_DAYS} jours sans carte bancaire. Résiliable en
                un clic depuis votre espace.
              </p>
            </header>
            <div className="lx-plans">
              {PLAN_IDS.map((id, i) => {
                const plan = PLANS[id];
                const hot = id === "pro";
                return (
                  <article
                    key={id}
                    className={hot ? "lx-plan hot" : "lx-plan"}
                    data-rv
                    style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                  >
                    <header>
                      <h3>{plan.name}</h3>
                      {hot && <span className="lx-badge">Le plus choisi</span>}
                    </header>
                    <p className="lx-price">
                      {plan.priceEur} €<span> HT / mois</span>
                    </p>
                    <ul>
                      {plan.features.slice(0, 4).map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <Link
                      href="/inscription"
                      className={hot ? "btn btn-light" : "btn btn-ghost-dark"}
                    >
                      Commencer l&apos;essai
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="questions"
          className="lx-sec"
          aria-labelledby="t-questions"
        >
          <div className="wrap lx-faq">
            <h2 id="t-questions" className="lx-h2" data-rv>
              Questions fréquentes.
            </h2>
            <div data-rv>
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>
                    {item.q}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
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
              Plus aucun avis sans réponse.
            </h2>
            <div className="cta-row">
              <Link href="/inscription" className="btn btn-light btn-lg">
                Essayer {TRIAL_DAYS} jours gratuitement
              </Link>
              <Link href="/audit" className="btn btn-ghost-dark btn-lg">
                Auditer ma fiche
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="lx-foot">
        <div className="wrap">
          <div className="lx-foot-top">
            <Link href="/" className="logo" aria-label={`${APP_NAME}, accueil`}>
              <LogoMark />
            </Link>
            <nav aria-label="Liens">
              <a href="#fonctionnement">Fonctionnement</a>
              <a href="#tarifs">Tarifs</a>
              <Link href="/audit">Audit gratuit</Link>
              <Link href="/partenaires">Agences et partenaires</Link>
              <Link href="/connexion">Connexion</Link>
              {supportWhatsappUrl() && (
                <a
                  href={supportWhatsappUrl() as string}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              )}
            </nav>
          </div>
          <div className="lx-foot-bottom">
            <span>
              © {new Date().getFullYear()} {APP_NAME}
            </span>
            <span>Service indépendant, sans lien avec Google.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
