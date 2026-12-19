// Informations légales de l'éditeur, lues dans les variables d'environnement (.env.local).
// Tant qu'une valeur manque, la page affiche « [à compléter] » pour qu'aucun champ ne soit oublié.

const MISSING = "[à compléter]";

function env(name: string): string {
  return (process.env[name] ?? "").trim() || MISSING;
}

export function legalInfo() {
  return {
    /** Nom de la société ou nom et prénom de l'entrepreneur individuel. */
    name: env("LEGAL_NAME"),
    /** Forme juridique et capital, ex. « SAS au capital de 1 000 € » ou « Entrepreneur individuel ». */
    form: env("LEGAL_FORM"),
    address: env("LEGAL_ADDRESS"),
    /** SIREN ou SIRET, et RCS si inscrit. */
    registration: env("LEGAL_REGISTRATION"),
    /** Numéro de TVA intracommunautaire, ou « TVA non applicable, art. 293 B du CGI ». */
    vat: env("LEGAL_VAT"),
    director: env("LEGAL_DIRECTOR"),
    email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() || env("LEGAL_EMAIL"),
    phone: env("LEGAL_PHONE"),
    /** Hébergeur du site : nom, adresse, téléphone. */
    host: (process.env.LEGAL_HOST ?? "").trim() || "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)",
    /** Ville du tribunal compétent (souvent celle du siège). */
    court: env("LEGAL_COURT"),
    updated: (process.env.LEGAL_UPDATED ?? "").trim() || "19 décembre 2026",
  };
}

export function legalComplete(): boolean {
  return Object.values(legalInfo()).every((v) => v !== MISSING);
}
