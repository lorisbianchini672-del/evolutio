import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { ShareLink } from "@/components/share-link";
import type { GuaranteeProgress } from "@/lib/launch";

function formatDay(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long" }).format(new Date(iso));
}

/**
 * Jauge de l'objectif de départ (par défaut 10 nouveaux avis en 60 jours), sur la page Avis.
 * Une fois l'objectif atteint, elle devient l'invitation au parrainage.
 */
export function GuaranteeCard({ progress, referralUrl }: { progress: GuaranteeProgress; referralUrl: string | null }) {
  const { count, target, days, day, daysLeft, done, expired, onTrack } = progress;
  const state = done ? "done" : expired ? "late" : onTrack ? "ok" : "slow";

  return (
    <section className={`card guarantee guarantee-${state}`} aria-labelledby="t-guarantee">
      <div className="guarantee-head">
        <div>
          <p className="reply-k">Votre objectif de départ</p>
          <h2 id="t-guarantee" className="text-lg font-semibold">
            {done
              ? `Objectif atteint : ${count} nouveaux avis`
              : `${target} nouveaux avis en ${days} jours`}
          </h2>
        </div>
        <p className="guarantee-count" aria-hidden="true">
          <strong>{Math.min(count, target)}</strong>/{target}
        </p>
      </div>

      <div
        className="guarantee-bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={target}
        aria-valuenow={Math.min(count, target)}
        aria-label={`${count} avis sur ${target}`}
      >
        <span style={{ width: `${Math.max(3, Math.round(progress.ratio * 100))}%` }} />
      </div>

      {state === "done" && (
        <div className="space-y-3">
          <p className="text-sm text-stone-600">
            Bravo. Vous connaissez un commerçant à côté de chez vous qui a besoin du même coup de pouce ? Avec votre lien, vous
            avez chacun un mois offert.
          </p>
          {referralUrl && (
            <div className="flex flex-wrap gap-2">
              <ShareLink
                url={referralUrl}
                text="J'utilise Evolutio pour mes avis Google : réponses prêtes et plus d'avis sans y penser. Avec ce lien, on a chacun un mois offert :"
              />
              <CopyButton text={referralUrl} label="Copier mon lien" />
            </div>
          )}
        </div>
      )}
      {state === "ok" && (
        <p className="text-sm text-stone-600">
          Jour {day} sur {days} · il reste {daysLeft} jour{daysLeft > 1 ? "s" : ""}, jusqu&apos;au {formatDay(progress.endsAt)}. Vous êtes
          dans les temps.
        </p>
      )}
      {state === "slow" && (
        <p className="text-sm text-stone-600">
          Jour {day} sur {days} · il reste {daysLeft} jour{daysLeft > 1 ? "s" : ""}. Pour accélérer : posez le chevalet sur le comptoir et
          envoyez le lien à vos derniers clients.{" "}
          <Link href="/app/collecte" className="link">
            Mes outils de collecte
          </Link>
        </p>
      )}
      {state === "late" && (
        <p className="text-sm text-stone-600">
          La période est terminée avec {count} avis sur {target}. Écrivez-nous : on regarde ensemble ce qui bloque et ce qu&apos;on peut
          faire pour vous.
        </p>
      )}
    </section>
  );
}
