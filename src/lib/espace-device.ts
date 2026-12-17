// Mémorise le code d'accès « Mon espace » sur l'appareil (aucun serveur de comptes).
// Le code est le lien privé envoyé au commerçant sur WhatsApp.

const KEY = "evolutio-espace";

export const TOKEN_RE = /^[A-Za-z0-9_-]{20,64}$/;

/** Accepte un code seul ou un lien complet « …/espace/<code> ». */
export function extractToken(input: string): string | null {
  const raw = input.trim();
  const fromUrl = raw.match(/\/espace\/([A-Za-z0-9_-]+)/);
  const token = fromUrl ? fromUrl[1] : raw.replace(/\s+/g, "");
  if (token.toLowerCase() === "demo") return "demo";
  return TOKEN_RE.test(token) ? token : null;
}

export function readSavedToken(): string | null {
  try {
    const value = window.localStorage.getItem(KEY);
    return value && (value === "demo" || TOKEN_RE.test(value)) ? value : null;
  } catch {
    return null;
  }
}

export function saveToken(token: string) {
  try {
    window.localStorage.setItem(KEY, token);
  } catch {
    /* navigation privée : on n'enregistre rien */
  }
}

export function forgetToken() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* rien à faire */
  }
}
