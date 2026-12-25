import { Chat } from "@/components/site/chat";

export const TOUR_STEPS = [
  {
    n: "1",
    title: "Vous nous donnez accès à votre fiche",
    text: "Vous ajoutez Evolutio comme gestionnaire de votre fiche Google, depuis votre téléphone. Rien à installer, aucun mot de passe. Vous pouvez retirer l'accès quand vous voulez.",
  },
  {
    n: "2",
    title: "Un avis arrive, la réponse est prête",
    text: "Dès qu'un client laisse un avis, une réponse est rédigée dans votre ton (tu ou vous, votre signature) et vous est envoyée sur WhatsApp.",
  },
  {
    n: "3",
    title: "Vous décidez en un geste",
    text: "Autoriser, Modifier le message ou Refuser. Pour modifier, écrivez simplement ce que vous voulez changer : une nouvelle proposition arrive. Rien n'est publié sans votre accord.",
  },
  {
    n: "4",
    title: "Vous suivez vos progrès",
    text: "Votre espace montre votre note, vos avis répondus et votre objectif. Un QR code à poser au comptoir aide vos clients contents à laisser un avis.",
  },
];

export function WhatsappMock() {
  return <Chat />;
}

export function TourSteps() {
  return (
    <ol className="tt-steps">
      {TOUR_STEPS.map((s) => (
        <li key={s.n}>
          <span className="tt-n">{s.n}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
