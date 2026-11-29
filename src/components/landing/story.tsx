"use client";

import { useEffect, useRef, useState } from "react";

// « Comment ça marche » : trois étapes qui défilent, et un écran de l'application qui suit l'étape lue.
// L'écran reste collé pendant le défilement ; chaque étape change son état (avis reçu, réponse prête, publiée).

const STEPS = [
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
];

const REPLY =
  "Bonjour Thomas, merci d'avoir pris le temps de nous écrire, et désolés pour cette attente samedi : ce n'est pas l'accueil que nous voulons vous offrir. Écrivez-nous à contact@halles.fr, nous aimerions en parler avec vous.";

export function Story() {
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
            <span>Avis · Boulangerie des Halles</span>
          </div>

          <div className="ls-toast">
            <span className="ls-toast-dot" />
            Nouvel avis 2 étoiles · à l&apos;instant
          </div>

          <div className="ls-review">
            <div className="ls-who">
              <span className="ls-av">T</span>
              <span>
                <b>Thomas B.</b>
                <small>Avis Google</small>
              </span>
              <span className="ls-stars">
                ★★<em>★★★</em>
              </span>
            </div>
            <p>Plus de quarante minutes d&apos;attente samedi et personne pour s&apos;excuser. Dommage, le pain est bon.</p>
          </div>

          <div className="ls-reply">
            <p className="ls-k">Réponse proposée · ton chaleureux</p>
            <p className="ls-line">{REPLY}</p>
            <span className="ls-sign">L&apos;équipe des Halles</span>
          </div>

          <div className="ls-actions">
            <span className="ls-btn">
              <span className="ls-btn-a">Publier sur Google</span>
              <span className="ls-btn-b">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                Publiée sur Google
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
