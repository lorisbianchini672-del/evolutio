import Link from "next/link";
import { Notice } from "@/components/notice";
import { CopyButton } from "@/components/copy-button";
import { PushSetup } from "@/components/push-setup";
import { ShareLink } from "@/components/share-link";
import { ensureReferralCode, REFERRAL_REWARD_MONTHS } from "@/lib/referral";
import { SubmitButton } from "@/components/submit-button";
import { SECTORS, siteUrl, TONES } from "@/lib/config";
import { googleConfigured } from "@/lib/google";
import { requireAccount } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { smsConfigured, whatsappConfigured } from "@/lib/alerts";
import { pushConfigured, vapidPublicKey } from "@/lib/push";
import {
  clearDemoAction,
  deleteAccountAction,
  disconnectGoogleAction,
  saveSettingsAction,
  testPhoneAlertAction,
  updatePasswordAction,
} from "../actions";

export const metadata = { title: "Réglages" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const { supabase, user, account } = await requireAccount();
  const [{ data: connection }, { count: demoCount }] = await Promise.all([
    createAdminClient()
      .from("google_connections")
      .select("google_email, connected_at")
      .eq("user_id", user.id)
      .maybeSingle<{ google_email: string | null; connected_at: string }>(),
    supabase.from("locations").select("id", { count: "exact", head: true }).eq("is_demo", true),
  ]);

  const phoneReady = smsConfigured() || whatsappConfigured();
  const referralCode = await ensureReferralCode(account.id, account.referral_code ?? null).catch(() => null);
  const referralUrl = referralCode ? `${siteUrl()}/inscription?parrain=${referralCode}` : `${siteUrl()}/inscription`;
  const { count: referrals } = await createAdminClient()
    .from("accounts")
    .select("id", { count: "exact", head: true })
    .eq("referred_by", account.id);

  return (
    <div className="space-y-6">
      <h1 className="page-title">Réglages</h1>
      <Link href="/app/abonnement" className="card settings-link">
        <span>
          <strong>Abonnement et facturation</strong>
          <span className="hint">Formule, moyen de paiement, factures, résiliation en un clic.</span>
        </span>
        <span aria-hidden="true">›</span>
      </Link>
      <Notice params={params} />

      <form action={saveSettingsAction} className="card space-y-5">
        <h2 className="font-semibold">Votre établissement et le ton des réponses</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="business_name">
              Nom de l&apos;établissement
            </label>
            <input className="input" id="business_name" name="business_name" defaultValue={account.business_name} maxLength={120} />
          </div>
          <div>
            <label className="label" htmlFor="sector">
              Secteur
            </label>
            <select className="input" id="sector" name="sector" defaultValue={account.sector}>
              {Object.entries(SECTORS).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="tone">
              Ton
            </label>
            <select className="input" id="tone" name="tone" defaultValue={account.tone}>
              {Object.entries(TONES).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="signature">
              Signature
            </label>
            <input className="input" id="signature" name="signature" defaultValue={account.signature} maxLength={120} placeholder="L'équipe de la Boulangerie Martin" />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="private_contact">
            Contact proposé en cas d&apos;avis négatif
          </label>
          <input className="input" id="private_contact" name="private_contact" defaultValue={account.private_contact} maxLength={160} placeholder="contact@monetablissement.fr ou 04 00 00 00 00" />
          <p className="hint">La réponse invite le client mécontent à poursuivre en privé par ce moyen.</p>
        </div>
        <div>
          <label className="label" htmlFor="extra_instructions">
            Consignes particulières
          </label>
          <textarea className="input" id="extra_instructions" name="extra_instructions" rows={3} maxLength={600} defaultValue={account.extra_instructions} placeholder="Exemple : toujours vouvoyer, ne jamais parler des prix." />
        </div>
        <div>
          <label className="label" htmlFor="staff_names">
            Prénoms de votre équipe
          </label>
          <input className="input" id="staff_names" name="staff_names" defaultValue={account.staff_names ?? ""} maxLength={600} placeholder="Julie, Marc, Sofia" />
          <p className="hint">Séparés par des virgules. Sert au classement de l&apos;équipe la plus citée dans vos avis (page Analyse).</p>
        </div>

        <div className="grid gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="auto_publish">
              Publication automatique
            </label>
            <select className="input" id="auto_publish" name="auto_publish" defaultValue={account.auto_publish_min_rating?.toString() ?? ""}>
              <option value="">Jamais : je valide chaque réponse</option>
              <option value="5">Avis 5 étoiles uniquement</option>
              <option value="4">Avis 4 et 5 étoiles</option>
            </select>
            <p className="hint">Les avis de 3 étoiles et moins attendent toujours votre validation.</p>
          </div>
          <label className="flex items-start gap-2 self-center text-sm text-stone-700">
            <input type="checkbox" name="alert_email" defaultChecked={account.alert_email} className="mt-1" />
            <span>M&apos;alerter par e-mail quand un avis attend ma validation</span>
          </label>
        </div>

        <div className="grid gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="alert_channel">
              Valider vos réponses depuis le téléphone
            </label>
            <select className="input" id="alert_channel" name="alert_channel" defaultValue={account.alert_channel ?? "none"}>
              <option value="none">Pas d&apos;alerte sur le téléphone</option>
              <option value="sms">Par SMS</option>
              <option value="whatsapp">Par WhatsApp</option>
            </select>
            {!phoneReady && (
              <p className="hint">Les SMS et WhatsApp partent dès que les clés Twilio sont ajoutées dans l&apos;installation.</p>
            )}
          </div>
          <div>
            <label className="label" htmlFor="alert_phone">
              Numéro de téléphone
            </label>
            <input
              className="input"
              id="alert_phone"
              name="alert_phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              defaultValue={account.alert_phone ?? ""}
              maxLength={30}
              placeholder="06 12 34 56 78"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="phone_scope">
              Avis envoyés sur le téléphone
            </label>
            <select className="input" id="phone_scope" name="phone_scope" defaultValue={account.phone_scope ?? "low"}>
              <option value="low">Seulement les avis de 1 à 3 étoiles</option>
              <option value="all">Tous les avis qui attendent ma validation</option>
            </select>
            <p className="hint">
              Vous recevez l&apos;avis et la réponse proposée. Répondez OUI pour la publier, NON pour la laisser de côté, ou
              écrivez une consigne (« plus court », « ajoute qu&apos;on ouvre le dimanche ») pour la faire réécrire.
            </p>
          </div>
          <label className="flex items-start gap-2 text-sm text-stone-700 sm:col-span-2">
            <input type="checkbox" name="report_email" defaultChecked={account.report_email ?? true} className="mt-1" />
            <span>Recevoir le rapport du mois par e-mail, le 1er de chaque mois</span>
          </label>
          <label className="flex items-start gap-2 text-sm text-stone-700 sm:col-span-2">
            <input type="checkbox" name="report_phone" defaultChecked={account.report_phone ?? true} className="mt-1" />
            <span>Recevoir aussi le bilan du mois par WhatsApp ou SMS (si un canal est choisi ci-dessus)</span>
          </label>
        </div>
        <SubmitButton>Enregistrer</SubmitButton>
      </form>

      <section className="card report space-y-3" aria-labelledby="t-parrain">
        <p className="reply-k">Parrainage</p>
        <h2 id="t-parrain" className="text-lg font-semibold">
          Recommandez Evolutio à un commerçant
        </h2>
        <p className="text-sm text-stone-600">
          Dès son premier paiement, vous recevez chacun {REFERRAL_REWARD_MONTHS} mois offert sur votre formule.
          {referrals ? ` Déjà ${referrals} commerçant${referrals > 1 ? "s" : ""} inscrit${referrals > 1 ? "s" : ""} grâce à vous.` : ""}
        </p>
        <p className="break-all text-sm">
          <span className="link">{referralUrl}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <ShareLink
            url={referralUrl}
            text="J'utilise Evolutio pour répondre à mes avis Google en un geste. Avec ce lien, on a chacun un mois offert :"
          />
          <CopyButton text={referralUrl} label="Copier" />
        </div>
      </section>

      <section className="card space-y-3">
        <h2 className="font-semibold">Notifications sur ce téléphone</h2>
        <p className="text-sm text-stone-600">
          Une notification à chaque nouvel avis : vous l&apos;ouvrez, la réponse est prête, vous publiez en un geste.
        </p>
        {pushConfigured() ? (
          <PushSetup publicKey={vapidPublicKey()} />
        ) : (
          <p className="hint">Les clés de notification (VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY) ne sont pas renseignées sur ce serveur.</p>
        )}
        {account.alert_channel !== "none" && account.alert_phone && (
          <form action={testPhoneAlertAction}>
            <SubmitButton className="btn btn-secondary">
              Tester l&apos;alerte {account.alert_channel === "whatsapp" ? "WhatsApp" : "SMS"}
            </SubmitButton>
          </form>
        )}
      </section>

      <section className="card space-y-3">
        <h2 className="font-semibold">Fiche Google</h2>
        {connection ? (
          <>
            <p className="text-sm text-stone-700">
              Connectée{connection.google_email ? ` avec ${connection.google_email}` : ""}.
            </p>
            <form action={disconnectGoogleAction}>
              <SubmitButton
                className="btn btn-secondary"
                confirmMessage="Déconnecter Google ? Les avis importés seront supprimés de l'application (ils restent sur Google)."
              >
                Déconnecter
              </SubmitButton>
            </form>
          </>
        ) : googleConfigured() ? (
          <a href="/api/google/connect" className="btn btn-primary">
            Connecter ma fiche Google
          </a>
        ) : (
          <p className="text-sm text-stone-600">La connexion Google n&apos;est pas encore configurée sur ce serveur.</p>
        )}
      </section>

      {(demoCount ?? 0) > 0 && (
        <section className="card space-y-3">
          <h2 className="font-semibold">Données de démonstration</h2>
          <form action={clearDemoAction}>
            <SubmitButton className="btn btn-secondary" confirmMessage="Supprimer les avis de démonstration ?">
              Supprimer les avis d&apos;exemple
            </SubmitButton>
          </form>
        </section>
      )}

      <form action={updatePasswordAction} className="card space-y-4">
        <h2 className="font-semibold">Mot de passe</h2>
        <div className="max-w-sm">
          <label className="label" htmlFor="password">
            Nouveau mot de passe
          </label>
          <input className="input" id="password" name="password" type="password" autoComplete="new-password" minLength={8} required />
        </div>
        <SubmitButton className="btn btn-secondary">Changer le mot de passe</SubmitButton>
      </form>

      <section className="card space-y-4" aria-labelledby="t-donnees">
        <h2 id="t-donnees" className="font-semibold">
          Vos données
        </h2>
        <p className="text-sm text-stone-600">
          Téléchargez tous vos avis et réponses au format tableur, à tout moment.{" "}
          <a className="link" href="/api/export/avis">
            Exporter mes avis (CSV)
          </a>
        </p>
        <details className="danger-zone">
          <summary>Supprimer mon compte</summary>
          <form action={deleteAccountAction} className="space-y-3 pt-3">
            <p className="text-sm text-stone-600">
              Tout est effacé définitivement : établissements, avis importés, réponses, demandes d&apos;avis, réglages.
              L&apos;abonnement est arrêté immédiatement et l&apos;accès à votre fiche Google est retiré. Vos avis et réponses
              déjà publiés restent sur Google.
            </p>
            <label className="label" htmlFor="confirmation">
              Tapez SUPPRIMER pour confirmer
            </label>
            <input className="input max-w-xs" id="confirmation" name="confirmation" autoComplete="off" required />
            <SubmitButton className="btn btn-danger" confirmMessage="Supprimer définitivement votre compte Evolutio ?">
              Supprimer définitivement
            </SubmitButton>
          </form>
        </details>
      </section>
    </div>
  );
}
