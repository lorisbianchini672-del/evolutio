"use client";

import { useEffect, useRef, useState } from "react";

const SECTOR_CHOICES = [
  ["commerce", "Commerce", "Shop"],
  ["restaurant", "Restaurant", "Restaurant"],
  ["boulangerie", "Boulangerie", "Bakery"],
  ["coiffure", "Coiffure", "Hair salon"],
  ["garage", "Garage, location", "Garage, rental"],
  ["artisan", "Artisan", "Tradesperson"],
  ["beaute", "Institut de beauté", "Beauty salon"],
  ["immobilier", "Immobilier", "Real estate"],
] as const;

const T = {
  fr: {
    kicker: "En direct",
    title: "Collez un vrai avis. Voyez la réponse.",
    sub: "Un avis de votre fiche Google, ou d'un concurrent. Rien n'est enregistré.",
    placeholder: "Exemple : Accueil sympathique, mais 30 minutes d'attente et personne pour s'excuser…",
    text: "Texte de l'avis",
    rating: "Note de l'avis",
    star: (n: number) => `${n} étoile${n > 1 ? "s" : ""}`,
    trade: "Votre métier",
    busy: "Rédaction…",
    go: "Voir la réponse",
    k: "Réponse proposée",
    ai: "Rédigée à l'instant par l'IA d'Evolutio.",
    noAi: "Rédigée par le moteur intégré d'Evolutio (l'IA Claude n'est pas encore branchée sur ce serveur).",
    retry: "Réessayez dans un instant.",
  },
  en: {
    kicker: "Live",
    title: "Paste a real review. See the reply.",
    sub: "A review from your Google profile, or a competitor's. Nothing is stored.",
    placeholder: "Example: Friendly staff, but a 30-minute wait and nobody apologised…",
    text: "Review text",
    rating: "Review rating",
    star: (n: number) => `${n} star${n > 1 ? "s" : ""}`,
    trade: "Your business",
    busy: "Writing…",
    go: "See the reply",
    k: "Suggested reply",
    ai: "Written just now by Evolutio's AI.",
    noAi: "Written by Evolutio's built-in engine (Claude AI is not connected on this server yet).",
    retry: "Please try again in a moment.",
  },
};

/** Démo en direct : le visiteur colle un vrai avis, l'IA propose la réponse, mot à mot. */
export function LiveDemo({ defaultSector = "commerce", lang = "fr" }: { defaultSector?: string; lang?: "fr" | "en" }) {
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

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState("busy");
    setError("");
    setReply("");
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
      window.setTimeout(() => out.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 50);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.retry);
      setState("idle");
    }
  }

  return (
    <div className="live">
      <div className="live-head">
        <p className="eyebrow">{t.kicker}</p>
        <h3 className="h-md">{t.title}</h3>
        <p className="live-sub">{t.sub}</p>
      </div>
      <form className="live-form" onSubmit={submit}>
        <textarea
          className="live-input"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          maxLength={800}
          rows={4}
          required
          placeholder={t.placeholder}
          aria-label={t.text}
        />
        <div className="live-row">
          <div className="live-stars" role="radiogroup" aria-label={t.rating}>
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
          </div>
          <select className="live-select" value={sector} onChange={(e) => setSector(e.target.value)} aria-label={t.trade}>
            {SECTOR_CHOICES.map(([id, fr, en]) => (
              <option key={id} value={id}>
                {lang === "en" ? en : fr}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-light live-go" disabled={state === "busy" || review.trim().length < 3}>
            {state === "busy" ? t.busy : t.go}
          </button>
        </div>
        {error && (
          <p className="live-error" role="alert">
            {error}
          </p>
        )}
      </form>
      <div ref={out} className={`live-out${reply ? " is-on" : ""}`} aria-live="polite">
        {reply && (
          <>
            <p className="live-k">{t.k}</p>
            <p className="live-reply">
              {shown}
              {shown.length < reply.length && <span className="caret" />}
            </p>
            <p className="live-note">{note}</p>
          </>
        )}
      </div>
    </div>
  );
}
