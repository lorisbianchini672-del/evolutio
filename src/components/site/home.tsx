import Link from "next/link";
import { SxFooter, SxNav } from "@/components/sx/chrome";
import { TryDemo } from "@/components/sx/try-demo";
import { PUBLIC_PLAN } from "@/lib/config";
import { FAQ_EN, FAQ_FR } from "@/lib/home-seo";
import { METIERS } from "@/lib/metiers";
import { Chat } from "./chat";

type Lang = "fr" | "en";

/* Tout le texte de l'accueil est ici, dans les deux langues. */
const T = {
  fr: {
    h1: "Répondez à vos avis Google depuis WhatsApp",
    lead: "Evolutio écrit la réponse à chaque avis, dans votre ton. Vous la recevez sur WhatsApp et vous validez d'un geste.",
    cta: "Traiter mes 10 premiers avis",
    ctaNote: "Offerts, sans carte bancaire",
    see: "Voir comment ça marche",
    say: "Un avis sans réponse, c'est un client qui parle seul.",
    say2: "Et tous les suivants le lisent avant de pousser la porte.",
    manifesto: "Lire notre manifeste",
    howT: "Trois gestes, et votre fiche répond.",
    how: [
      { t: "Vous nous ajoutez", d: "Evolutio devient gestionnaire de votre fiche Google. Deux minutes depuis votre téléphone, aucun mot de passe à donner." },
      { t: "Vous recevez la réponse", d: "À chaque nouvel avis, une réponse prête arrive sur WhatsApp : votre tutoiement ou vouvoiement, vos formules, votre signature." },
      { t: "Vous validez", d: "Autoriser, Modifier ou Refuser. Si vous voulez changer un mot, dites-le : une nouvelle version arrive." },
    ],
    demoT: "Essayez avec un vrai avis.",
    demoP: "Collez un avis de votre fiche. La réponse arrive ici comme elle arriverait sur votre téléphone. Rien n'est publié.",
    trades: "Des exemples pour votre métier :",
    ruleT: "Vous restez le patron.",
    ruleP: "Evolutio écrit. Vous décidez de ce qui part.",
    rules: [
      { t: "Rien ne part sans votre accord", d: "Une réponse n'est publiée sur Google qu'après votre « Autoriser »." },
      { t: "Dix réponses par jour, pas plus", d: "Vos anciens avis sont rattrapés petit à petit, sans encombrer votre téléphone." },
      { t: "Votre ton, toujours", d: "Vous le réglez à l'inscription et vous le changez quand vous voulez." },
      { t: "Un accès que vous pouvez retirer", d: "Vous nous enlevez de votre fiche en un instant, depuis Google." },
    ],
    spaceT: "Vos avis, votre note, au même endroit.",
    spaceP: "Un espace simple pour voir ce qui est répondu, ce qui attend et comment votre note évolue. Avec un QR code à poser au comptoir pour recevoir plus d'avis.",
    spaceL: "Ouvrir l'espace de démonstration",
    spaceCap: "Établissement et avis fictifs.",
    kpi: ["Note Google", "Avis répondus", "À valider"],
    rows: [
      { s: 3, n: "Julie M.", q: "Coupe réussie, mais 25 minutes d'attente.", st: "À valider", w: true },
      { s: 5, n: "Thomas R.", q: "Toujours aussi bien, merci Karim !", st: "Publiée" },
      { s: 4, n: "Nadia B.", q: "Très bon accueil, un peu cher.", st: "Publiée" },
    ],
    priceT: "Un prix. Tout est dedans.",
    per: "HT par mois et par établissement",
    priceP: "Vos 10 premiers avis sans réponse sont offerts, sans carte bancaire. Vous continuez seulement si ça vous plaît.",
    incl: ["Réponses illimitées, dans votre ton", "Validation sur WhatsApp", "Rattrapage de vos anciens avis", "QR code et page pour recevoir des avis", "Espace de suivi", "Sans engagement, un message suffit pour arrêter"],
    start: "Commencer",
    faqT: "Vos questions",
    endT: "Commencez par vos 10 premiers avis.",
    endB: "C'est parti",
    endL: "Essayer la démo d'abord",
  },
  en: {
    h1: "Reply to your Google reviews from WhatsApp",
    lead: "Evolutio writes a reply to every review, in your tone. You get it on WhatsApp and approve it with one tap.",
    cta: "Handle my first 10 reviews",
    ctaNote: "Free, no credit card",
    see: "See how it works",
    say: "A review without a reply is a customer talking to an empty room.",
    say2: "And every future customer reads it before walking in.",
    manifesto: "",
    howT: "Three steps, and your profile replies.",
    how: [
      { t: "You add us", d: "Evolutio becomes a manager of your Google profile. Two minutes from your phone, no password to share." },
      { t: "You get the reply", d: "For every new review, a ready reply lands on WhatsApp: your level of formality, your phrases, your signature." },
      { t: "You approve", d: "Approve, Edit or Decline. If you want to change a word, just say so and a new version arrives." },
    ],
    demoT: "Try it with a real review.",
    demoP: "Paste a review from your profile. The reply shows up here just as it would on your phone. Nothing is published.",
    trades: "Examples for your trade (in French):",
    ruleT: "You stay the boss.",
    ruleP: "Evolutio writes. You decide what goes out.",
    rules: [
      { t: "Nothing goes out without you", d: "A reply is only published on Google after you tap Approve." },
      { t: "Ten replies a day, at most", d: "Your older reviews are caught up bit by bit, without flooding your phone." },
      { t: "Always your tone", d: "You set it when you sign up and change it whenever you like." },
      { t: "Access you can take back", d: "Remove us from your profile at any time, straight from Google." },
    ],
    spaceT: "Your reviews and rating, in one place.",
    spaceP: "A simple space to see what's answered, what's waiting and how your rating is doing. With a QR code for the counter to get more reviews.",
    spaceL: "Open the demo space",
    spaceCap: "Fictional business and reviews.",
    kpi: ["Google rating", "Reviews answered", "To approve"],
    rows: [
      { s: 3, n: "Julie M.", q: "Great haircut, but a 25-minute wait.", st: "To approve", w: true },
      { s: 5, n: "Thomas R.", q: "As good as ever, thanks Karim!", st: "Published" },
      { s: 4, n: "Nadia B.", q: "Very friendly, a bit pricey.", st: "Published" },
    ],
    priceT: "One price. Everything's in it.",
    per: "excl. VAT per month, per location",
    priceP: "Your first 10 unanswered reviews are free, no credit card needed. You only carry on if you like it.",
    incl: ["Unlimited replies, in your tone", "Approval on WhatsApp", "Catch-up on your older reviews", "QR code and page to collect reviews", "Tracking space", "No commitment, one message is enough to stop"],
    start: "Get started",
    faqT: "Your questions",
    endT: "Start with your first 10 reviews.",
    endB: "Let's go",
    endL: "Try the demo first",
  },
};

export function HomePage({ lang = "fr" }: { lang?: Lang }) {
  const t = T[lang];
  const faq = lang === "en" ? FAQ_EN : FAQ_FR;
  return (
    <div className="ev" lang={lang}>
      <SxNav home lang={lang} />

      <section className="st-hero">
        <div className="st-w">
          <div className="copy">
            <h1>{t.h1}</h1>
            <p>{t.lead}</p>
            <div className="act">
              <Link href="/commencer" className="st-btn on-blue">
                {t.cta}
              </Link>
              <a href="#comment" className="st-a">
                {t.see}
              </a>
            </div>
            <small>{t.ctaNote}</small>
          </div>
          <Chat lang={lang} animated />
        </div>
      </section>

      <main>
        <section className="st-say">
          <div className="st-w">
            <p>
              {t.say} <span>{t.say2}</span>
            </p>
            {t.manifesto ? (
              <Link href="/manifeste" className="st-a">
                {t.manifesto}
              </Link>
            ) : null}
          </div>
        </section>

        <section className="st-sec st-how" id="comment">
          <div className="st-w">
            <h2>{t.howT}</h2>
            <ol>
              {t.how.map((s, i) => (
                <li key={s.t}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="st-sec st-demo" id="demo">
          <div className="st-w">
            <div className="st-head">
              <h2>{t.demoT}</h2>
              <p>{t.demoP}</p>
            </div>
            <TryDemo lang={lang} />
            <p className="st-trades">
              {t.trades}{" "}
              {METIERS.map((m, i) => (
                <span key={m.slug}>
                  <Link href={`/pour/${m.slug}`}>{m.name.toLowerCase()}</Link>
                  {i < METIERS.length - 1 ? ", " : "."}
                </span>
              ))}
            </p>
          </div>
        </section>

        <section className="st-sec st-rules">
          <div className="st-w">
            <div>
              <h2>{t.ruleT}</h2>
              <p>{t.ruleP}</p>
            </div>
            <dl>
              {t.rules.map((r) => (
                <div key={r.t}>
                  <dt>{r.t}</dt>
                  <dd>{r.d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="st-space">
          <div className="st-w">
            <div className="txt">
              <h2>{t.spaceT}</h2>
              <p>{t.spaceP}</p>
              <Link href="/espace/demo" className="st-a">
                {t.spaceL}
              </Link>
            </div>
            <figure>
              <div className="win">
                <header>
                  <b>Salon Karim</b>
                  <span>Villeurbanne</span>
                </header>
                <div className="nums">
                  {[lang === "en" ? "4.6" : "4,6", "52", "1"].map((v, i) => (
                    <div key={t.kpi[i]}>
                      <strong>{v}</strong>
                      <span>{t.kpi[i]}</span>
                    </div>
                  ))}
                </div>
                <ul>
                  {t.rows.map((r) => (
                    <li key={r.n}>
                      <span className="s" aria-label={`${r.s}/5`}>
                        {"★".repeat(r.s)}
                        <i>{"★".repeat(5 - r.s)}</i>
                      </span>
                      <div>
                        <b>{r.n}</b>
                        <p>{r.q}</p>
                      </div>
                      <em className={"w" in r && r.w ? "w" : ""}>{r.st}</em>
                    </li>
                  ))}
                </ul>
              </div>
              <figcaption>{t.spaceCap}</figcaption>
            </figure>
          </div>
        </section>

        <section className="st-sec st-price" id="tarifs">
          <div className="st-w">
            <div>
              <h2>{t.priceT}</h2>
              <p className="big">
                {lang === "en" ? <>€{PUBLIC_PLAN.priceEur}</> : <>{PUBLIC_PLAN.priceEur}&nbsp;€</>}
              </p>
              <p className="per">{t.per}</p>
            </div>
            <div>
              <ul>
                {t.incl.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p>{t.priceP}</p>
              <Link href="/commencer" className="st-btn">
                {t.start}
              </Link>
            </div>
          </div>
        </section>

        <section className="st-sec st-faq">
          <div className="st-w">
            <h2>{t.faqT}</h2>
            <div>
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <section className="st-end">
        <div className="st-w">
          <h2>{t.endT}</h2>
          <div className="act">
            <Link href="/commencer" className="st-btn">
              {t.endB}
            </Link>
            <a href="#demo" className="st-a">
              {t.endL}
            </a>
          </div>
        </div>
      </section>
      <SxFooter home lang={lang} />
    </div>
  );
}
