"use client";

import { useEffect, useRef, useState } from "react";

// « Comment ça marche » : trois étapes qui défilent, et un écran de l'application qui suit l'étape lue.
// L'écran reste collé pendant le défilement ; chaque étape change son état (avis reçu, réponse prête, publiée).

const COPY = {
  fr: {
    steps: [
      {
        k: "01",
        t: "Un avis arrive.",
        d: "Evolutio le voit en quelques minutes et vous prévient sur votre téléphone. Les avis de 1 à 3 étoiles passent devant.",
      },
      {
        k: "02",
        t: "La réponse est déjà écrite.",
        d: "Dans votre ton, avec votre signature, en reprenant ce que le client a dit. Avant chaque envoi, une relecture vérifie qu'elle respecte les règles.",
      },
      {
        k: "03",
        t: "Vous publiez d'un geste.",
        d: "Relisez, ajustez un mot, publiez. Ou laissez partir seules les réponses aux avis 4 et 5 étoiles, et gardez la main sur le reste.",
      },
    ],
    bar: "Avis · Boulangerie des Halles",
    toast: "Nouvel avis 2 étoiles · à l'instant",
    name: "Thomas B.",
    source: "Avis Google",
    review: "Plus de quarante minutes d'attente samedi et personne pour s'excuser. Dommage, le pain est bon.",
    k: "Réponse proposée · ton chaleureux",
    reply:
      "Bonjour Thomas, merci d'avoir pris le temps de nous écrire, et désolés pour cette attente samedi : ce n'est pas l'accueil que nous voulons vous offrir. Écrivez-nous à contact@halles.fr, nous aimerions en parler avec vous.",
    sign: "L'équipe des Halles",
    publish: "Publier sur Google",
    published: "Publiée sur Google",
  },
  en: {
    steps: [
      { k: "01", t: "A review comes in.", d: "Evolutio spots it within minutes and alerts you on your phone. One to three-star reviews jump the queue." },
      {
        k: "02",
        t: "The reply is already written.",
        d: "In your tone, with your sign-off, picking up on what the customer said. Before anything is sent, a check makes sure it follows the rules.",
      },
      {
        k: "03",
        t: "You publish in one tap.",
        d: "Read it, tweak a word, publish. Or let replies to four and five-star reviews go out on their own, and keep control of the rest.",
      },
    ],
    bar: "Reviews · The Corner Bakery",
    toast: "New 2-star review · just now",
    name: "Tom B.",
    source: "Google review",
    review: "Over forty minutes of waiting on Saturday and nobody apologised. Shame, the bread is good.",
    k: "Suggested reply · warm tone",
    reply:
      "Hi Tom, thank you for taking the time to write, and we are sorry about the wait on Saturday: that is not the welcome we want to give you. Please email us at hello@cornerbakery.co, we would love to talk it over.",
    sign: "The Corner Bakery team",
    publish: "Publish on Google",
    published: "Published on Google",
  },
};

export function Story({ lang = "fr" }: { lang?: "fr" | "en" }) {
  const c = COPY[lang];
  const STEPS = c.steps;
  const [step, setStep] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setStep(Number((entry.target as HTMLElement).dataset.i));
        }
      },
      // Sur téléphone l'écran occupe le haut : on lit l'étape qui passe juste en dessous.
      { rootMargin: window.innerWidth < 900 ? "-62% 0px -30% 0px" : "-45% 0px -45% 0px", threshold: 0 },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="ls" data-step={step}>
      <div className="ls-sticky">
        <div className="ls-device" aria-hidden="true">
          <div className="ls-bar">
            <span className="ls-dots">
              <i />
              <i />
              <i />
            </span>
            <span>{c.bar}</span>
          </div>

          <div className="ls-toast">
            <span className="ls-toast-dot" />
            {c.toast}
          </div>

          <div className="ls-review">
            <div className="ls-who">
              <span className="ls-av">{c.name.charAt(0)}</span>
              <span>
                <b>{c.name}</b>
                <small>{c.source}</small>
              </span>
              <span className="ls-stars">
                ★★<em>★★★</em>
              </span>
            </div>
            <p>{c.review}</p>
          </div>

          <div className="ls-reply">
            <p className="ls-k">{c.k}</p>
            <p className="ls-line">{c.reply}</p>
            <span className="ls-sign">{c.sign}</span>
          </div>

          <div className="ls-actions">
            <span className="ls-btn">
              <span className="ls-btn-a">{c.publish}</span>
              <span className="ls-btn-b">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {c.published}
              </span>
            </span>
          </div>
        </div>
        <div className="ls-progress" aria-hidden="true">
          {STEPS.map((s, i) => (
            <i key={s.k} className={i <= step ? "on" : undefined} />
          ))}
        </div>
      </div>

      <ol className="ls-steps">
        {STEPS.map((s, i) => (
          <li
            key={s.k}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={i === step ? "on" : undefined}
          >
            <span className="ls-n">{s.k}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
