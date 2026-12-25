"use client";

import { useActionState } from "react";
import { submitSignup, type SignupState } from "./actions";

const TYPES = ["Restaurant", "Boulangerie", "Café, bar", "Coiffeur, barbier", "Institut de beauté", "Garage", "Artisan", "Commerce", "Autre"];

function Field({ name, label, hint, error, children }: { name: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className={`ev-field${error ? " has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {error ? <p className="ev-error" id={`${name}-error`}>{error}</p> : hint ? <p className="ev-hint">{hint}</p> : null}
    </div>
  );
}

export function SignupForm() {
  const [state, action, pending] = useActionState<SignupState, FormData>(submitSignup, {});
  const v = state.values ?? {};
  const f = state.fields ?? {};

  return (
    <form action={action} className="ev-form" noValidate>
      <fieldset>
        <legend>Votre établissement</legend>
        <Field name="businessName" label="Nom de l'établissement" error={f.businessName}>
          <input id="businessName" name="businessName" required autoComplete="organization" defaultValue={v.businessName} placeholder="Boulangerie des Halles" />
        </Field>
        <div className="ev-row">
          <Field name="businessType" label="Activité">
            <select id="businessType" name="businessType" defaultValue={v.businessType ?? ""}>
              <option value="">Choisir</option>
              {TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field name="city" label="Ville">
            <input id="city" name="city" autoComplete="address-level2" defaultValue={v.city} placeholder="Villeurbanne" />
          </Field>
        </div>
        <Field name="mapsUrl" label="Lien de votre fiche Google (facultatif)" hint="Sur Google Maps, ouvrez votre fiche, touchez « Partager » et collez le lien ici." error={f.mapsUrl}>
          <input id="mapsUrl" name="mapsUrl" inputMode="url" defaultValue={v.mapsUrl} placeholder="https://maps.app.goo.gl/…" />
        </Field>
      </fieldset>

      <fieldset>
        <legend>Vous</legend>
        <Field name="ownerName" label="Prénom et nom" error={f.ownerName}>
          <input id="ownerName" name="ownerName" required autoComplete="name" defaultValue={v.ownerName} />
        </Field>
        <div className="ev-row">
          <Field name="ownerPhone" label="Numéro WhatsApp" hint="C'est là que vous recevrez chaque avis et sa réponse." error={f.ownerPhone}>
            <input id="ownerPhone" name="ownerPhone" required type="tel" autoComplete="tel" defaultValue={v.ownerPhone} placeholder="06 12 34 56 78" />
          </Field>
          <Field name="email" label="E-mail (facultatif)" error={f.email}>
            <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} />
          </Field>
        </div>
      </fieldset>

      <fieldset>
        <legend>Votre façon de répondre</legend>
        <div className="ev-field">
          <span className="ev-label">Avec vos clients, vous…</span>
          <div className="ev-choice">
            <label>
              <input type="radio" name="addressForm" value="vous" defaultChecked={v.addressForm !== "tu"} /> les vouvoyez
            </label>
            <label>
              <input type="radio" name="addressForm" value="tu" defaultChecked={v.addressForm === "tu"} /> les tutoyez
            </label>
          </div>
        </div>
        <div className="ev-row">
          <Field name="signature" label="Signature des réponses" hint="Par exemple « Sophie » ou « L'équipe des Halles ».">
            <input id="signature" name="signature" defaultValue={v.signature} />
          </Field>
          <Field name="negativeContact" label="Contact après un avis négatif" hint="Téléphone ou e-mail à proposer au client déçu.">
            <input id="negativeContact" name="negativeContact" defaultValue={v.negativeContact} />
          </Field>
        </div>
        <Field name="notes" label="Autre chose à savoir ? (facultatif)">
          <textarea id="notes" name="notes" rows={3} defaultValue={v.notes} placeholder="Horaires, plats à mettre en avant, sujets à éviter…" />
        </Field>
      </fieldset>

      <div className="ev-trap" aria-hidden="true">
        <label htmlFor="site">Ne pas remplir</label>
        <input id="site" name="site" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={`ev-field${f.consent ? " has-error" : ""}`}>
        <label className="ev-consent">
          <input type="checkbox" name="consent" /> J&apos;accepte qu&apos;Evolutio me contacte sur WhatsApp au sujet de mes avis Google. Rien n&apos;est publié sans mon accord. J&apos;ai lu les <a href="/cgv" target="_blank">conditions générales</a> et la <a href="/confidentialite" target="_blank">politique de confidentialité</a>.
        </label>
        {f.consent ? <p className="ev-error">{f.consent}</p> : null}
      </div>

      {state.error ? (
        <div className="ev-alert" role="alert">
          <p>{state.error}</p>
          {state.fallbackUrl ? (
            <a className="btn btn-light" href={state.fallbackUrl} target="_blank" rel="noreferrer">
              Envoyer ma demande
            </a>
          ) : null}
        </div>
      ) : null}

      <button type="submit" className="btn btn-light btn-lg" disabled={pending}>
        {pending ? "Envoi…" : "Envoyer mon inscription"}
      </button>
      <p className="ev-hint">Vos 10 premiers avis sans réponse sont offerts, sans carte bancaire et sans engagement. Aucun mot de passe à créer.</p>
    </form>
  );
}
