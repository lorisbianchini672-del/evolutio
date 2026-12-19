"use client";

import { useState } from "react";

type Lang = "fr" | "en";
type Phase = "edit" | "loading" | "reply" | "editing" | "published" | "declined";

const T = {
  fr: {
    tag: "ESSAYEZ",
    title: "Testez l'outil avec un vrai avis.",
    sub: "Choisissez une note, écrivez ou prenez un exemple d'avis : la réponse arrive comme sur WhatsApp. Rien n'est publié, c'est une démo.",
    sector: "Métier",
    sectors: { restaurant: "Restaurant", coiffure: "Coiffeur", garage: "Garage", boulangerie: "Boulangerie", beaute: "Institut", artisan: "Artisan" },
    stars: "Note",
    name: "Prénom du client",
    namePh: "Julie",
    review: "Avis",
    reviewPh: "Collez ou écrivez un avis…",
    samples: ["Plat excellent mais 40 minutes d'attente.", "Coupe top, mais retard au rendez-vous.", "Réparation rapide, devis respecté. Merci !"],
    sample: "Exemple",
    go: "RECEVOIR LA RÉPONSE",
    wa: "Evolutio",
    online: "en ligne",
    newReview: "Nouvel avis",
    proposed: "Réponse proposée",
    approve: "Autoriser",
    modify: "Modifier le message",
    decline: "Refuser",
    loading: "Evolutio rédige la réponse…",
    editHint: "Modifiez le texte, puis publiez.",
    publishEdited: "Publier cette version",
    published: "Réponse publiée sur votre fiche Google ✓",
    declined: "Réponse refusée : rien n'est publié.",
    again: "Essayer un autre avis",
    empty: "Écrivez un avis ou prenez un exemple.",
    demoNote: "Démo : aucune réponse n'est vraiment publiée.",
    err: "La démo n'a pas répondu. Réessayez dans un instant.",
    you: "Vous",
  },
  en: {
    tag: "TRY IT",
    title: "Test the tool with a real review.",
    sub: "Pick a rating, write a review or use an example: the reply arrives just like on WhatsApp. Nothing is published, it's a demo.",
    sector: "Trade",
    sectors: { restaurant: "Restaurant", coiffure: "Hairdresser", garage: "Garage", boulangerie: "Bakery", beaute: "Beauty salon", artisan: "Craftsman" },
    stars: "Rating",
    name: "Customer's first name",
    namePh: "Julie",
    review: "Review",
    reviewPh: "Paste or write a review…",
    samples: ["Excellent food but a 40-minute wait.", "Great cut, but my appointment ran late.", "Quick repair, quote respected. Thanks!"],
    sample: "Example",
    go: "GET THE REPLY",
    wa: "Evolutio",
    online: "online",
    newReview: "New review",
    proposed: "Suggested reply",
    approve: "Approve",
    modify: "Edit message",
    decline: "Decline",
    loading: "Evolutio is writing the reply…",
    editHint: "Edit the text, then publish.",
    publishEdited: "Publish this version",
    published: "Reply published on your Google profile ✓",
    declined: "Reply declined: nothing is published.",
    again: "Try another review",
    empty: "Write a review or use an example.",
    demoNote: "Demo: no reply is actually published.",
    err: "The demo didn't respond. Try again in a moment.",
    you: "You",
  },
};

/** Démo utilisable : le visiteur donne un avis, reçoit la réponse comme sur WhatsApp et peut Autoriser, Modifier ou Refuser. */
export function TryDemo({ lang = "fr" }: { lang?: Lang }) {
  const t = T[lang];
  const [sector, setSector] = useState<keyof typeof t.sectors>("restaurant");
  const [rating, setRating] = useState(3);
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [phase, setPhase] = useState<Phase>("edit");
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState<{ rating: number; name: string; review: string } | null>(null);

  async function go() {
    if (review.trim().length < 3) {
      setError(t.empty);
      return;
    }
    setError("");
    const snap = { rating, name: name.trim() || t.namePh, review: review.trim() };
    setSent(snap);
    setPhase("loading");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review: snap.review, name: snap.name, rating: snap.rating, sector, tone: "chaleureux" }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) throw new Error(data.error || t.err);
      setReply(data.reply);
      setPhase("reply");
    } catch (e) {
      setError(e instanceof Error ? e.message : t.err);
      setPhase("edit");
      setSent(null);
    }
  }

  function reset() {
    setPhase("edit");
    setReply("");
    setSent(null);
    setReview("");
  }

  return (
    <div className="sx-try">
      <div className="form">
        <label>
          <span className="sx-mono">{t.sector}</span>
          <div className="chips">
            {(Object.keys(t.sectors) as (keyof typeof t.sectors)[]).map((k) => (
              <button key={k} type="button" className={sector === k ? "on" : ""} onClick={() => setSector(k)}>
                {t.sectors[k]}
              </button>
            ))}
          </div>
        </label>
        <div className="row2">
          <label>
            <span className="sx-mono">{t.stars}</span>
            <div className="stars" role="radiogroup" aria-label={t.stars}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n}`} className={n <= rating ? "on" : ""} onClick={() => setRating(n)}>
                  ★
                </button>
              ))}
            </div>
          </label>
          <label>
            <span className="sx-mono">{t.name}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} maxLength={40} />
          </label>
        </div>
        <label>
          <span className="sx-mono">{t.review}</span>
          <textarea
            value={review}
            onChange={(e) => {
              setReview(e.target.value);
              if (error) setError("");
            }}
            placeholder={t.reviewPh}
            rows={3}
            maxLength={800}
          />
        </label>
        <div className="samples">
          {t.samples.map((s, i) => (
            <button key={s} type="button" onClick={() => (setReview(s), setRating(i === 2 ? 5 : 3), setError(""))}>
              {t.sample} {i + 1}
            </button>
          ))}
        </div>
        {error ? <p className="err">{error}</p> : null}
        <button type="button" className="sx-btn blue" onClick={go} disabled={phase === "loading"}>
          {t.go} <span className="sx-chev" aria-hidden="true"><i>›</i><i>›</i><i>›</i></span>
        </button>
      </div>

      <div className="wa" aria-live="polite">
        <div className="wa-top">
          <span className="av">e</span>
          <div>
            <b>{t.wa}</b>
            <span>{t.online}</span>
          </div>
        </div>
        <div className="wa-body">
          {!sent ? <p className="wa-empty">{t.demoNote}</p> : null}
          {sent ? (
            <div className="msg in">
              <span className="lab">
                {t.newReview} {"★".repeat(sent.rating)}
                <i>{"★".repeat(5 - sent.rating)}</i> · {sent.name}
              </span>
              <p className="q">« {sent.review} »</p>
              {phase === "loading" ? <p className="typing">{t.loading}</p> : null}
              {phase !== "loading" && reply ? (
                <>
                  <span className="lab">{t.proposed}</span>
                  {phase === "editing" ? (
                    <>
                      <textarea className="edit" value={reply} onChange={(e) => setReply(e.target.value)} rows={5} />
                      <span className="hint">{t.editHint}</span>
                    </>
                  ) : (
                    <p className="r">{reply}</p>
                  )}
                </>
              ) : null}
            </div>
          ) : null}
          {phase === "reply" ? (
            <div className="acts">
              <button type="button" onClick={() => setPhase("published")}>{t.approve}</button>
              <button type="button" onClick={() => setPhase("editing")}>{t.modify}</button>
              <button type="button" onClick={() => setPhase("declined")}>{t.decline}</button>
            </div>
          ) : null}
          {phase === "editing" ? (
            <div className="acts">
              <button type="button" onClick={() => setPhase("published")}>{t.publishEdited}</button>
            </div>
          ) : null}
          {phase === "published" || phase === "declined" ? (
            <>
              <div className="msg out">{phase === "published" ? t.approve : t.decline}</div>
              <div className={`msg sys ${phase === "published" ? "ok" : ""}`}>{phase === "published" ? t.published : t.declined}</div>
              <button type="button" className="again" onClick={reset}>
                {t.again}
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
