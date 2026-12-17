import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Connexion · Mon espace Evolutio",
  description: "Accédez à votre espace Evolutio : vos avis Google, vos réponses et votre progression.",
  alternates: { canonical: "/mon-espace" },
  robots: { index: false, follow: true },
};

export default function MonEspacePage() {
  return (
    <div className="ml">
      <p className="ev-kicker">Connexion</p>
      <h1>Retrouvez vos avis et votre progression.</h1>
      <p className="legal-date">Pas de mot de passe : votre lien personnel suffit. Une fois connecté, vous le restez sur ce téléphone ou cet ordinateur.</p>
      <LoginForm />
    </div>
  );
}
