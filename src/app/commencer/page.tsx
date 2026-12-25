import type { Metadata } from "next";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Inscription · Evolutio",
  description: "Inscrivez votre commerce à Evolutio en deux minutes : vos avis Google reçoivent une réponse dans votre ton, validée sur WhatsApp. 10 premiers avis offerts.",
  alternates: { canonical: "/commencer" },
};

export default function CommencerPage() {
  return (
    <div>
      <p className="ev-kicker">Inscription</p>
      <h1>Deux minutes, et on s&apos;occupe de vos avis.</h1>
      <p className="legal-date">
        Dites-nous qui vous êtes et comment vous parlez à vos clients. Ensuite, vous nous ajoutez comme gestionnaire de votre fiche Google, et tout se passe sur WhatsApp.
      </p>
      <ol className="ev-steps">
        <li>
          <b>Vous remplissez ce formulaire.</b> Rien à installer, aucun mot de passe.
        </li>
        <li>
          <b>Vous nous ajoutez comme gestionnaire</b> de votre fiche Google, depuis votre téléphone. Vous pouvez retirer l&apos;accès quand vous voulez.
        </li>
        <li>
          <b>Vous validez sur WhatsApp</b> chaque réponse proposée : Autoriser, Modifier le message ou Refuser.
        </li>
      </ol>
      <SignupForm />
    </div>
  );
}
