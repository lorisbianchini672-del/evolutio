"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PLANS, PUBLIC_PLAN_IDS, supportWhatsappUrl } from "@/lib/config";

/*
  Parcours d'essai gratuit, interface seule (pas encore relié au bot) :
  numéro → accès à la fiche → 10 avis offerts sur WhatsApp sous 10 minutes → abonnement.
  L'avancement est gardé dans le navigateur. ?etape=offre affiche directement l'abonnement (présentations).
*/

type Step = "numero" | "acces" | "attente" | "offre";
type State = { step: Step; business: string; phone: string; accessAt: number | null };

const KEY = "evolutio-essai";
const FREE = 10;
const DELAY_MS = 10 * 60 * 1000;
const EMPTY: State = { step: "numero", business: "", phone: "", accessAt: null };

const PLAN_POINTS: Record<string, string[]> = {
  essentiel: ["1 établissement", "Tous vos avis sans réponse, puis chaque nouvel avis", "Validation sur WhatsApp", "QR code de comptoir et page Mon espace"],
  pro: ["Tout Essentiel", `${PLANS.pro.emailRequestsPerMonth} demandes d'avis par e-mail par mois`],
  multi: ["Tout Pro", `Jusqu'à ${PLANS.multi.maxLocations} établissements`, `${PLANS.multi.emailRequestsPerMonth.toLocaleString("fr-FR")} demandes d'avis par e-mail par mois`],
};

function load(): State {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...(JSON.parse(raw) as Partial<State>) } : EMPTY;
  } catch {
    return EMPTY;
  }
}
function save(state: State) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* navigation privée */
  }
}

const formatPhone = (phone: string) => phone.replace(/\D/g, "").replace(/^33/, "0").replace(/(\d{2})(?=\d)/g, "$1 ");

export function Trial() {
  const [state, setState] = useState<State>(EMPTY);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [error, setError] = useState("");

  useEffect(() => {
    const initial = load();
    const params = new URLSearchParams(window.location.search);
    const jump = params.get("etape");
    queueMicrotask(() => {
      setState(jump === "offre" ? { ...initial, step: "offre" } : initial);
      setReady(true);
    });
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  function go(next: Partial<State>) {
    const merged = { ...state, ...next };
    setState(merged);
    save(merged);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submitNumber(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const business = String(form.get("business") ?? "").trim();
    const phone = String(form.get("phone") ?? "").replace(/[^\d+]/g, "");
    const digits = phone.replace(/\D/g, "");
    if (business.length < 2) return setError("Indiquez le nom de votre établissement.");
    if (digits.length < 9 || digits.length > 15) return setError("Indiquez le numéro WhatsApp sur lequel vous recevrez vos avis.");
    if (form.get("consent") !== "on") return setError("Cochez la case pour que nous puissions vous écrire sur WhatsApp.");
    setError("");
    go({ step: "acces", business, phone: digits });
  }

  const steps: { id: Step; label: string }[] = [
    { id: "numero", label: "Votre numéro" },
    { id: "acces", label: "Accès à la fiche" },
    { id: "attente", label: `${FREE} avis offerts` },
    { id: "offre", label: "La suite" },
  ];
  const current = steps.findIndex((s) => s.id === state.step);
  const remaining = state.accessAt ? Math.max(0, state.accessAt + DELAY_MS - now) : DELAY_MS;
  const arrived = state.accessAt != null && remaining === 0;
  const mm = String(Math.floor(remaining / 60000)).padStart(2, "0");
  const ss = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");

  return (
    <div className={`tr${ready ? " is-ready" : ""}`}>
      <ol className="tr-steps" aria-label="Étapes">
        {steps.map((s, i) => (
          <li key={s.id} className={i < current ? "done" : i === current ? "now" : ""} aria-current={i === current ? "step" : undefined}>
            <span>{i < current ? "✓" : i + 1}</span>
            {s.label}
          </li>
        ))}
      </ol>

      {state.step === "numero" && (
        <section>
          <p className="ev-kicker">Essai gratuit</p>
          <h1>Vos 10 premiers avis sans réponse, offerts.</h1>
          <p className="legal-date">
            Donnez-nous votre numéro WhatsApp. Nous choisissons 10 avis Google restés sans réponse et vous envoyons, pour chacun, une réponse prête à publier. Vous ne payez rien, et vous décidez ensuite si vous voulez la suite.
          </p>
          <form className="ev-form tr-form" onSubmit={submitNumber} noValidate>
            <div className="ev-field">
              <label htmlFor="business">Nom de l&apos;établissement</label>
              <input id="business" name="business" defaultValue={state.business} autoComplete="organization" placeholder="Boulangerie des Halles" />
            </div>
            <div className="ev-field">
              <label htmlFor="phone">Numéro WhatsApp</label>
              <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" defaultValue={state.phone ? formatPhone(state.phone) : ""} placeholder="06 12 34 56 78" />
              <p className="ev-hint">C&apos;est là que vous recevrez vos avis et leurs réponses.</p>
            </div>
            <label className="ev-consent">
              <input type="checkbox" name="consent" defaultChecked /> J&apos;accepte qu&apos;Evolutio m&apos;écrive sur WhatsApp au sujet de mes avis Google, et j&apos;ai lu les <a href="/cgv" target="_blank">conditions générales</a>.
            </label>
            {error ? (
              <p className="ev-error" role="alert">
                {error}
              </p>
            ) : null}
            <button type="submit" className="btn btn-light btn-lg">
              Recevoir mes 10 réponses offertes
            </button>
            <p className="ev-hint">Sans carte bancaire. Sans engagement. Rien n&apos;est publié sans votre accord.</p>
          </form>
        </section>
      )}

      {state.step === "acces" && (
        <section>
          <p className="ev-kicker">Étape 2 sur 3 · 2 minutes</p>
          <h1>Donnez-nous accès à votre fiche Google.</h1>
          <p className="legal-date">C&apos;est ce qui nous permet de lire vos avis et d&apos;y répondre. Vous ne nous donnez aucun mot de passe, et vous pouvez retirer cet accès quand vous voulez.</p>
          <ol className="ev-steps">
            <li>Ouvrez votre fiche dans Google Maps, avec le compte qui la gère.</li>
            <li>
              Touchez le menu, puis <b>Paramètres de la fiche</b>, puis <b>Personnes et accès</b>.
            </li>
            <li>
              Touchez <b>Ajouter</b>, saisissez l&apos;adresse que nous vous envoyons sur WhatsApp au <b>{formatPhone(state.phone)}</b>, avec le rôle <b>Gestionnaire</b>.
            </li>
          </ol>
          <div className="ev-actions">
            <button type="button" className="btn btn-light btn-lg" onClick={() => go({ step: "attente", accessAt: Date.now() })}>
              C&apos;est fait
            </button>
            <button type="button" className="tr-link" onClick={() => go({ step: "numero" })}>
              Modifier mon numéro
            </button>
          </div>
        </section>
      )}

      {state.step === "attente" && (
        <section>
          <p className="ev-kicker">Rien à payer pour l&apos;instant</p>
          <h1>{arrived ? "Vos 10 réponses sont arrivées sur WhatsApp." : "Vos 10 réponses arrivent sur WhatsApp."}</h1>
          <div className="tr-timer" aria-live="polite">
            {arrived ? (
              <p>
                Ouvrez WhatsApp : <b>{FREE} avis</b> de <b>{state.business}</b> vous attendent, chacun avec sa réponse.
              </p>
            ) : (
              <>
                <strong>
                  {mm}:{ss}
                </strong>
                <p>
                  Notre IA sélectionne {FREE} avis sans réponse de <b>{state.business}</b>, en commençant par les plus importants, et rédige une réponse pour chacun.
                </p>
              </>
            )}
          </div>

          <div className="tr-grid">
            <div className="tr-card">
              <h2>Ce que vous allez recevoir</h2>
              <ul className="tr-list">
                <li>
                  <b>{FREE} messages WhatsApp</b>, un par avis : l&apos;avis du client et la réponse proposée.
                </li>
                <li>
                  <b>Répondez à chacun</b> avec les trois boutons. Sans votre réponse, rien n&apos;est publié.
                </li>
                <li>
                  <b>Les réponses validées</b> sont publiées sur Google au fil de la journée, pour rester naturelles.
                </li>
              </ul>
            </div>
            <div className="tr-card tr-wa" aria-label="Exemple de message">
              <p className="tr-wa-bubble">
                Avis de <b>Julie M.</b>, 2 étoiles
                <br />
                <i>« Bon accueil mais 20 minutes d&apos;attente… »</i>
                <br />
                <br />
                Réponse proposée : « Bonjour Julie, merci pour votre retour. Nous sommes désolés pour cette attente… »
              </p>
              <div className="tr-wa-btns">
                <span className="go">Autoriser</span>
                <span>Modifier le message</span>
                <span>Refuser</span>
              </div>
              <p className="cap">Exemple de message.</p>
            </div>
          </div>

          <div className="tr-dots" aria-label={`${FREE} avis offerts`}>
            {Array.from({ length: FREE }, (_, i) => (
              <i key={i} className={arrived ? "sent" : ""} />
            ))}
            <span>{arrived ? `${FREE} avis envoyés sur WhatsApp` : "Préparation en cours"}</span>
          </div>

          <div className="ev-actions">
            <button type="button" className="btn btn-light btn-lg" onClick={() => go({ step: "offre" })} disabled={!arrived}>
              J&apos;ai traité mes {FREE} avis
            </button>
          </div>
        </section>
      )}

      {state.step === "offre" && (
        <section>
          <p className="ev-kicker">Vos {FREE} avis offerts sont traités</p>
          <h1>Et maintenant, tous vos autres avis.</h1>
          <p className="legal-date">
            Pour la suite de vos avis sans réponse et pour chaque nouvel avis qui arrive sur votre fiche Google, choisissez votre abonnement. Sans engagement, résiliable à tout moment.
          </p>
          <div className="tr-plans">
            {PUBLIC_PLAN_IDS.map((id) => {
              const plan = PLANS[id];
              const wa = supportWhatsappUrl(`Bonjour, je souhaite souscrire à l'offre ${plan.name} d'Evolutio${state.business ? ` pour ${state.business}` : ""}.`);
              return (
                <div key={id} className={`tr-plan${id === "essentiel" ? " hot" : ""}`}>
                  {id === "essentiel" ? <span className="tr-badge">Le plus choisi</span> : null}
                  <h2>{plan.name}</h2>
                  <p className="tr-price">
                    <strong>{plan.priceEur} €</strong> par mois
                  </p>
                  <ul>
                    {PLAN_POINTS[id].map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  {wa ? (
                    <a className={`btn ${id === "essentiel" ? "btn-light" : "btn-ghost-dark"}`} href={wa} target="_blank" rel="noreferrer">
                      Souscrire
                    </a>
                  ) : (
                    <Link className={`btn ${id === "essentiel" ? "btn-light" : "btn-ghost-dark"}`} href="/commencer">
                      Souscrire
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
          <p className="ev-hint tr-foot">
            Une question avant de vous décider ? Répondez simplement à notre message sur WhatsApp.{" "}
            <button type="button" className="tr-link" onClick={() => go({ ...EMPTY })}>
              Recommencer l&apos;essai
            </button>
          </p>
        </section>
      )}
    </div>
  );
}
