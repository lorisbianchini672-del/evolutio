import type { Metadata } from "next";
import Link from "next/link";

const FAQ = [
  {
    q: "Faut-il WhatsApp Business ?",
    a: "Non. Le WhatsApp classique de votre téléphone suffit : c'est là que vous recevez les réponses proposées.",
  },
  {
    q: "Evolutio publie-t-il sans mon accord ?",
    a: "Non. Rien ne part sur Google tant que vous n'avez pas touché « Autoriser » sous la réponse.",
  },
  {
    q: "Avez-vous accès à mon compte Google ?",
    a: "Non. Vous ajoutez Evolutio comme gestionnaire de votre fiche, sans donner de mot de passe, et vous pouvez retirer cet accès à tout moment.",
  },
  {
    q: "Combien de messages vais-je recevoir ?",
    a: "Un message par nouvel avis. Pour les anciens avis sans réponse, 10 par jour au maximum, pour ne pas encombrer votre téléphone.",
  },
  {
    q: "Et si je veux changer la réponse ?",
    a: "Touchez « Modifier le message » et dites ce que vous voulez changer : une nouvelle proposition arrive. Vous pouvez aussi refuser et répondre vous-même.",
  },
];

export const metadata: Metadata = {
  title: "Avis Google sur WhatsApp : recevez et validez vos réponses",
  description:
    "Recevez une réponse prête pour chaque avis Google directement sur WhatsApp, et validez-la d'un geste : Autoriser, Modifier ou Refuser. Rien à installer.",
  alternates: { canonical: "/avis-google-whatsapp" },
};

export default function AvisGoogleWhatsapp() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "fr",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="legal-date">
        <Link href="/outil">L&apos;outil</Link> · Avis Google sur WhatsApp
      </p>
      <h1>Recevez et validez vos réponses aux avis Google sur WhatsApp</h1>
      <p className="guide-lead">
        Pour chaque nouvel avis Google, Evolutio rédige une réponse dans votre ton et vous l&apos;envoie sur WhatsApp. Vous la validez
        d&apos;un geste, entre deux clients. Pas de tableau de bord à ouvrir, pas d&apos;application à installer.
      </p>

      <h2>Pourquoi WhatsApp plutôt qu&apos;un logiciel de plus</h2>
      <p>
        La plupart des outils de gestion d&apos;avis vous demandent d&apos;ouvrir un tableau de bord sur ordinateur, ou de lire un e-mail
        de plus. Un commerçant, lui, a son téléphone dans la poche toute la journée et ouvre WhatsApp des dizaines de fois. C&apos;est donc
        là que la réponse doit arriver : au moment où vous avez trente secondes, pas le soir quand vous êtes fatigué.
      </p>
      <p>
        Résultat : les avis ne s&apos;accumulent plus sans réponse, et vous gardez le contrôle de ce qui est publié en votre nom.
      </p>

      <h2>Comment ça marche, en trois messages</h2>
      <ol>
        <li>
          <strong>Un client laisse un avis</strong> sur votre fiche Google, positif ou négatif.
        </li>
        <li>
          <strong>Vous recevez un message WhatsApp</strong> avec l&apos;avis et une réponse déjà rédigée : votre tutoiement ou vouvoiement,
          vos formules, votre signature.
        </li>
        <li>
          <strong>Vous touchez un bouton</strong> : « Autoriser » publie la réponse sur Google, « Modifier le message » en propose une
          autre selon votre consigne, « Refuser » la met de côté.
        </li>
      </ol>

      <h2>Ce dont vous avez besoin</h2>
      <ul>
        <li>Une fiche Google Business (Google Maps) à votre nom.</li>
        <li>Un numéro WhatsApp, le vôtre ou celui de la personne qui s&apos;occupe des avis.</li>
        <li>Deux minutes pour ajouter Evolutio comme gestionnaire de votre fiche. Aucun mot de passe n&apos;est partagé.</li>
      </ul>

      <h2>Vos anciens avis aussi</h2>
      <p>
        Si votre fiche compte des avis restés sans réponse, Evolutio les reprend aussi, 10 par jour au maximum. Vos 10 premiers avis sans
        réponse sont traités gratuitement : vous voyez le résultat sur votre propre fiche avant de payer quoi que ce soit.
      </p>

      <aside className="guide-cta">
        <p>
          <strong>Essayez sur un vrai avis.</strong> La démo vous montre la réponse telle qu&apos;elle arriverait sur WhatsApp, avec les
          trois boutons.
        </p>
        <Link href="/#demo" className="btn btn-light">
          Essayer la démo
        </Link>
      </aside>

      <h2>Questions fréquentes</h2>
      {FAQ.map((f) => (
        <section key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </section>
      ))}

      <aside className="guide-cta">
        <p>
          <strong>Vos 10 premiers avis sans réponse sont offerts.</strong> Sans carte bancaire, sans engagement.
        </p>
        <Link href="/commencer" className="btn btn-light">
          Traiter mes 10 avis
        </Link>
      </aside>

      <h2>À lire sur le blog</h2>
      <ul>
        <li>
          <Link href="/blog/repondre-avis-negatif-google">Comment répondre à un avis négatif sur Google</Link>
        </li>
        <li>
          <Link href="/blog/modele-reponse-avis-google">Modèles de réponse aux avis Google</Link>
        </li>
        <li>
          <Link href="/blog/obtenir-plus-avis-google">Obtenir plus d&apos;avis Google sans enfreindre les règles</Link>
        </li>
      </ul>
    </article>
  );
}
