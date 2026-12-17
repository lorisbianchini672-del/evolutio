"use client";

import { useEffect, useRef, useState } from "react";

const SECTOR_CHOICES = [
  ["restaurant", "Restaurant", "Restaurant"],
  ["boulangerie", "Boulangerie", "Bakery"],
  ["coiffure", "Coiffure", "Hair salon"],
  ["garage", "Garage", "Garage"],
  ["beaute", "Institut", "Beauty"],
  ["artisan", "Artisan", "Trades"],
  ["commerce", "Commerce", "Shop"],
] as const;

type Sample = { label: string; rating: number; sector: string; text: string };

const T = {
  fr: {
    kicker: "Essayez sur un vrai avis",
    title: "Voyez la réponse avant même de vous inscrire.",
    sub: "Collez un avis de votre fiche Google, ou partez d'un exemple. La réponse s'écrit sous vos yeux, dans le ton de votre métier.",
    privacy: "Rien n'est enregistré ni publié.",
    samplesLabel: "Exemples",
    samples: [
      { label: "Client déçu", rating: 2, sector: "restaurant", text: "Plats bons mais 40 minutes d'attente pour être servis, et personne n'est venu s'excuser. Dommage." },
      { label: "Client ravi", rating: 5, sector: "boulangerie", text: "Le meilleur pain du quartier et toujours un sourire. Les croissants du dimanche valent le détour !" },
      { label: "Avis ironique", rating: 1, sector: "garage", text: "Super, ma voiture est ressortie avec un bruit en plus. Merci pour la surprise." },
      { label: "Avis mitigé", rating: 3, sector: "coiffure", text: "Coupe réussie, mais le prix annoncé au téléphone n'était pas celui payé en caisse." },
    ] as Sample[],
    reviewer: "Un client",
    justNow: "à l'instant",
    placeholder: "Collez ici le texte d'un avis…",
    text: "Texte de l'avis",
    rating: "Note de l'avis",
    star: (n: number) => `${n} étoile${n > 1 ? "s" : ""}`,
    trade: "Votre métier",
    busy: "Rédaction en cours…",
    go: "Rédiger la réponse",
    k: "Réponse proposée",
    waiting: "La réponse apparaîtra ici.",
    waitingSub: "Vous la recevrez sur WhatsApp, avec trois boutons.",
    approve: "Autoriser",
    edit: "Modifier le message",
    refuse: "Refuser",
    ai: "Rédigée à l'instant par l'IA d'Evolutio.",
    noAi: "Rédigée par le moteur de démonstration d'Evolutio.",
    retry: "Réessayez dans un instant.",
    win: "Avis Google",
    winOut: "WhatsApp · Evolutio",
  },
  en: {
    kicker: "Try it on a real review",
    title: "See the reply before you even sign up.",
    sub: "Paste a review from your Google profile, or start from an example. The reply is written before your eyes, in the tone of your trade.",
    privacy: "Nothing is stored or published.",
    samplesLabel: "Examples",
    samples: [
      { label: "Disappointed", rating: 2, sector: "restaurant", text: "Good food but a 40-minute wait to be served, and nobody came to apologise. Shame." },
      { label: "Delighted", rating: 5, sector: "boulangerie", text: "Best bread in the area and always a smile. The Sunday croissants are worth the trip!" },
      { label: "Ironic", rating: 1, sector: "garage", text: "Great, my car came back with one more noise. Thanks for the surprise." },
      { label: "Mixed", rating: 3, sector: "coiffure", text: "Nice haircut, but the price quoted on the phone wasn't the one I paid." },
    ] as Sample[],
    reviewer: "A customer",
    justNow: "just now",
    placeholder: "Paste the text of a review here…",
    text: "Review text",
    rating: "Review rating",
    star: (n: number) => `${n} star${n > 1 ? "s" : ""}`,
    trade: "Your business",
    busy: "Writing…",
    go: "Write the reply",
    k: "Suggested reply",
    waiting: "The reply will appear here.",
    waitingSub: "You get it on WhatsApp, with three buttons.",
    approve: "Approve",
    edit: "Edit message",
    refuse: "Decline",
    ai: "Written just now by Evolutio's AI.",
    noAi: "Written by Evolutio's demo engine.",
    retry: "Please try again in a moment.",
    win: "Google review",
    winOut: "WhatsApp · Evolutio",
  },
};

/** Démo en direct : le visiteur colle un vrai avis (ou choisit un exemple), la réponse s'écrit mot à mot. */
export function LiveDemo({ defaultSector = "restaurant", lang = "fr" }: { defaultSector?: string; lang?: "fr" | "en" }) {
  const t = T[lang];
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(2);
  const [sector, setSector] = useState(defaultSector);
  const [reply, setReply] = useState("");
  const [shown, setShown] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const out = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearInterval(timer.current);
    },
    [],
  );

  function reveal(text: string) {
    if (timer.current) window.clearInterval(timer.current);
    setReply(text);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let i = 0;
    setShown("");
    timer.current = window.setInterval(() => {
      i = Math.min(text.length, i + 3);
      setShown(text.slice(0, i));
      if (i >= text.length && timer.current) window.clearInterval(timer.current);
    }, 16);
  }

  function pick(s: Sample) {
    setReview(s.text);
    setRating(s.rating);
    setSector(s.sector);
    setReply("");
    setShown("");
    setError("");
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("busy");
    setError("");
    setReply("");
    setShown("");
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ review, rating, sector }),
      });
      const data = (await res.json()) as { reply?: string; ai?: boolean; error?: string };
      if (!res.ok || !data.reply) throw new Error(data.error ?? t.retry);
      setNote(data.ai ? t.ai : t.noAi);
      reveal(data.reply);
      setState("done");
      if (window.innerWidth < 960) window.setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.retry);
      setState("idle");
    }
  }

  const typing = reply && shown.length < reply.length;

  return (
    <div className="ld">
      <header className="ld-head">
        <p className="lx-kicker">{t.kicker}</p>
        <h2 className="lx-h2">{t.title}</h2>
        <p className="ld-sub">{t.sub}</p>
      </header>

      <div className="ld-samples" role="group" aria-label={t.samplesLabel}>
        <span>{t.samplesLabel}</span>
        {t.samples.map((s) => (
          <button key={s.label} type="button" onClick={() => pick(s)} className={review === s.text ? "on" : ""}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="ld-stage">
        <form className="ld-win ld-in" onSubmit={submit}>
          <div className="ld-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{t.win}</span>
          </div>
          <div className="ld-body">
            <div className="ld-who">
              <span className="ld-avatar" aria-hidden="true">
                {t.reviewer.slice(0, 1)}
              </span>
              <div>
                <b>{t.reviewer}</b>
                <div className="ld-stars" role="radiogroup" aria-label={t.rating}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={t.star(n)}
                      className={n <= rating ? "on" : ""}
                      onClick={() => setRating(n)}
                    >
                      ★
                    </button>
                  ))}
                  <small>{t.justNow}</small>
                </div>
              </div>
            </div>
            <textarea
              className="ld-text"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              maxLength={800}
              rows={5}
              required
              placeholder={t.placeholder}
              aria-label={t.text}
            />
            <div className="ld-sectors" role="radiogroup" aria-label={t.trade}>
              {SECTOR_CHOICES.map(([id, fr, en]) => (
                <button key={id} type="button" role="radio" aria-checked={sector === id} className={sector === id ? "on" : ""} onClick={() => setSector(id)}>
                  {lang === "en" ? en : fr}
                </button>
              ))}
            </div>
            <div className="ld-actions">
              <button type="submit" className="btn btn-light ld-go" disabled={state === "busy" || review.trim().length < 3}>
                {state === "busy" ? t.busy : t.go}
              </button>
              <small>{t.privacy}</small>
            </div>
            {error && (
              <p className="ld-error" role="alert">
                {error}
              </p>
            )}
          </div>
        </form>

        <div ref={out} className={`ld-win ld-out${reply ? " is-on" : ""}${state === "busy" ? " is-busy" : ""}`} aria-live="polite">
          <div className="ld-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{t.winOut}</span>
          </div>
          <div className="ld-body">
            <p className="ld-k">{t.k}</p>
            {reply ? (
              <p className="ld-reply">
                {shown}
                {typing && <span className="caret" />}
              </p>
            ) : (
              <div className="ld-empty">
                <span className="ld-line" style={{ width: "92%" }} />
                <span className="ld-line" style={{ width: "78%" }} />
                <span className="ld-line" style={{ width: "86%" }} />
                <span className="ld-line" style={{ width: "54%" }} />
                <p>{t.waiting}</p>
                <small>{t.waitingSub}</small>
              </div>
            )}
            <div className={`ld-btns${reply && !typing ? " is-on" : ""}`} aria-hidden={!reply || typing ? true : undefined}>
              <span className="go">{t.approve}</span>
              <span>{t.edit}</span>
              <span>{t.refuse}</span>
            </div>
            {reply && !typing ? <p className="ld-note">{note}</p> : null}
          </div>
        </div>
      </div>
    </div>
  );
}
