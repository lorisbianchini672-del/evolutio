"use client";

import { useState, useSyncExternalStore } from "react";
import { TourSteps, WhatsappMock } from "@/components/outil/tool-tour";

const KEY = "evolutio-espace-intro";

/** Présentation de l'outil à la première visite de l'espace, puis lien pour la revoir. */
export function EspaceIntro() {
  const firstVisit = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return !localStorage.getItem(KEY);
      } catch {
        return true;
      }
    },
    () => false,
  );
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? firstVisit;
  const setOpen = (v: boolean) => setChoice(v);
  const close = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
    setOpen(false);
  };
  if (!open) {
    return (
      <button type="button" className="tt-again" onClick={() => setOpen(true)}>
        Comment ça marche ?
      </button>
    );
  }
  return (
    <section className="tt tt-intro esp-card">
      <p className="ev-kicker">Bienvenue</p>
      <h2>Voici comment fonctionne Evolutio</h2>
      <div className="tt-grid">
        <TourSteps />
        <WhatsappMock />
      </div>
      <button type="button" className="btn btn-light" onClick={close}>
        J&apos;ai compris, voir mes chiffres
      </button>
    </section>
  );
}
