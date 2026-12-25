/** Conversation WhatsApp telle que le patron la reçoit. Contenu fictif, utilisé partout où l'on montre le produit. */
const T = {
  fr: {
    label: "Exemple de conversation WhatsApp avec Evolutio",
    online: "en ligne",
    review: "Nouvel avis de Julie M.",
    quote: "Coupe réussie, mais 25 minutes d'attente malgré le rendez-vous.",
    reply: "Réponse proposée",
    text: "Bonjour Julie, ravi que la coupe vous plaise. Pour l'attente, vous avez raison : on espace mieux nos rendez-vous du samedi. À bientôt au salon, Karim",
    btns: ["Autoriser", "Modifier", "Refuser"],
    me: "Autoriser",
    done: "C'est publié sur votre fiche Google.",
  },
  en: {
    label: "Example WhatsApp conversation with Evolutio",
    online: "online",
    review: "New review from Julie M.",
    quote: "Great haircut, but a 25-minute wait even with an appointment.",
    reply: "Suggested reply",
    text: "Hi Julie, so glad you like the cut. You're right about the wait: we now leave more time between Saturday appointments. See you soon, Karim",
    btns: ["Approve", "Edit", "Decline"],
    me: "Approve",
    done: "It's live on your Google profile.",
  },
};

export function Chat({ lang = "fr", animated = false }: { lang?: "fr" | "en"; animated?: boolean }) {
  const t = T[lang];
  return (
    <div className={`st-phone ${animated ? "play" : ""}`} role="img" aria-label={t.label}>
      <div className="st-screen">
        <div className="st-chat-top">
          <span className="av">e</span>
          <div>
            <b>Evolutio</b>
            <span>{t.online}</span>
          </div>
        </div>
        <div className="st-chat">
          <div className="b in m1">
            <b>{t.review}</b>
            <span className="s">
              ★★★<i>★★</i>
            </span>
            <p>{t.quote}</p>
          </div>
          <div className="b in m2">
            <b>{t.reply}</b>
            <p>{t.text}</p>
            <time>14:32</time>
          </div>
          <div className="k m3">
            {t.btns.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
          <div className="b out m4">
            {t.me}
            <time>14:33</time>
          </div>
          <div className="b in m5">
            {t.done}
            <time>14:33</time>
          </div>
        </div>
      </div>
    </div>
  );
}
