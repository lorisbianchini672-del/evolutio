"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { extractToken, forgetToken, readSavedToken, saveToken } from "@/lib/espace-device";

export function LoginForm() {
  const router = useRouter();
  const [saved, setSaved] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // Lecture du stockage local après le rendu, pour rester identique au rendu serveur.
    const token = readSavedToken();
    if (token) queueMicrotask(() => setSaved(token));
  }, []);

  function open(token: string) {
    setBusy(true);
    router.push(`/espace/${token}`);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const token = extractToken(value);
    if (!token) {
      setError("Ce code ne semble pas valide. Collez le lien complet reçu sur WhatsApp, ou le code qui suit /espace/.");
      return;
    }
    setError("");
    if (remember) saveToken(token);
    else forgetToken();
    open(token);
  }

  if (saved) {
    return (
      <div className="ev-form">
        <div className="ml-saved">
          <p className="ml-saved-k">Vous êtes connecté sur cet appareil.</p>
          <button type="button" className="btn btn-light btn-lg" onClick={() => open(saved)} disabled={busy}>
            {busy ? "Ouverture…" : "Ouvrir mon espace"}
          </button>
          <button
            type="button"
            className="ml-link"
            onClick={() => {
              forgetToken();
              setSaved(null);
            }}
          >
            Se déconnecter de cet appareil
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="ev-form" onSubmit={submit} noValidate>
      <div className={`ev-field${error ? " has-error" : ""}`}>
        <label htmlFor="code">Votre lien ou votre code d&apos;accès</label>
        <input
          id="code"
          name="code"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="https://…/espace/…  ou le code seul"
        />
        {error ? <p className="ev-error">{error}</p> : <p className="ev-hint">Vous l&apos;avez reçu sur WhatsApp au moment de votre mise en route.</p>}
      </div>
      <label className="ev-consent">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Rester connecté sur cet appareil
      </label>
      <button type="submit" className="btn btn-light btn-lg" disabled={busy || value.trim().length < 4}>
        {busy ? "Ouverture…" : "Accéder à mon espace"}
      </button>
      <p className="ev-hint">
        Pas encore client ? <Link href="/commencer">Inscrivez votre commerce</Link> ou <Link href="/espace/demo">voyez un exemple d&apos;espace</Link>.
      </p>
    </form>
  );
}
