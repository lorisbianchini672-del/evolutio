// Outils de lancement : garantie de résultat, concurrent à battre, échanges WhatsApp, bilan du mois.
// Fonctions pures, testées dans tests/launch.test.ts.

const DAY = 24 * 60 * 60 * 1000;

// ---- Garantie : un nombre de nouveaux avis en un nombre de jours -------------------------------

/** Objectif garanti, réglable sans toucher au code (variables d'environnement). */
export function guaranteeTerms(env: Record<string, string | undefined> = process.env): { reviews: number; days: number } {
  const reviews = Number.parseInt(env.GUARANTEE_REVIEWS ?? "", 10);
  const days = Number.parseInt(env.GUARANTEE_DAYS ?? "", 10);
  return {
    reviews: Number.isFinite(reviews) && reviews > 0 ? reviews : 10,
    days: Number.isFinite(days) && days > 0 ? days : 60,
  };
}

export type GuaranteeProgress = {
  target: number;
  count: number;
  days: number;
  /** Jour en cours, de 1 à `days`. */
  day: number;
  daysLeft: number;
  /** 0 à 1, pour la jauge. */
  ratio: number;
  done: boolean;
  expired: boolean;
  /** Au rythme actuel, l'objectif sera atteint à temps. */
  onTrack: boolean;
  /** Date de fin de la période (ISO). */
  endsAt: string;
};

/**
 * Avancement de la garantie. Ne compte que les vrais avis reçus depuis le début de la période
 * (avis importés de Google, pas les avis d'exemple ni ceux d'avant la connexion).
 */
export function guaranteeProgress(input: {
  start: string;
  reviewDates: string[];
  target: number;
  days: number;
  now?: Date;
}): GuaranteeProgress {
  const now = input.now ?? new Date();
  const start = new Date(input.start).getTime();
  const end = start + input.days * DAY;
  const count = input.reviewDates.filter((d) => {
    const t = new Date(d).getTime();
    return t >= start && t < end;
  }).length;
  const elapsed = Math.max(0, now.getTime() - start);
  const day = Math.min(input.days, Math.floor(elapsed / DAY) + 1);
  const daysLeft = Math.max(0, Math.ceil((end - now.getTime()) / DAY));
  const done = count >= input.target;
  const expired = !done && now.getTime() >= end;
  const pace = elapsed > 0 ? count / (elapsed / DAY) : 0;
  const onTrack = done || (!expired && count + pace * daysLeft >= input.target);
  return {
    target: input.target,
    count,
    days: input.days,
    day,
    daysLeft,
    ratio: Math.min(1, count / input.target),
    done,
    expired,
    onTrack,
    endsAt: new Date(end).toISOString(),
  };
}

/** La jauge reste affichée jusqu'à 30 jours après la fin d'une période manquée, puis disparaît. */
export function guaranteeVisible(progress: GuaranteeProgress, now = new Date()): boolean {
  if (progress.done || !progress.expired) return true;
  return now.getTime() - new Date(progress.endsAt).getTime() <= 30 * DAY;
}

// ---- Audit : le voisin à rattraper ------------------------------------------------------------

export type Place = {
  id: string;
  name: string;
  rating: number | null;
  reviewCount: number;
  location: { latitude: number; longitude: number } | null;
};

/** Distance en mètres entre deux points (formule de haversine). */
export function distanceMeters(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }): number {
  const R = 6371000;
  const rad = (x: number) => (x * Math.PI) / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}

/**
 * Nombre d'avis 5 étoiles qu'il faudrait recevoir pour atteindre une note cible.
 * Null si la cible est déjà atteinte ou impossible (5,0 ne se rattrape pas avec une note plus basse).
 */
export function fiveStarsToReach(rating: number, count: number, target: number): number | null {
  if (rating >= target) return null;
  if (target >= 5) return null;
  const n = Math.ceil((count * (target - rating)) / (5 - target) - 1e-9);
  return Math.max(1, n);
}

export type RivalGap = {
  rival: Place;
  distance: number | null;
  /** Avis 5 étoiles nécessaires pour égaler sa note (null si la note est déjà égale ou meilleure). */
  fiveStars: number | null;
  /** Avis de plus qu'il a (0 si vous en avez autant ou plus). */
  moreReviews: number;
};

/**
 * Le concurrent à montrer au commerçant : le plus proche parmi ceux qui font mieux que lui
 * (meilleure note, ou même note avec plus d'avis). Null s'il est déjà devant tout le monde.
 */
export function rivalToBeat(own: Place, rivals: Place[]): RivalGap | null {
  const ownRating = own.rating ?? 0;
  const ahead = rivals.filter(
    (r) => r.id !== own.id && r.rating !== null && (r.rating > ownRating || (r.rating === ownRating && r.reviewCount > own.reviewCount)),
  );
  if (!ahead.length) return null;
  const withDistance = ahead.map((r) => ({
    rival: r,
    distance: own.location && r.location ? distanceMeters(own.location, r.location) : null,
  }));
  withDistance.sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity) || (b.rival.rating ?? 0) - (a.rival.rating ?? 0));
  const best = withDistance[0];
  return {
    rival: best.rival,
    distance: best.distance,
    fiveStars: fiveStarsToReach(ownRating, own.reviewCount, best.rival.rating ?? 0),
    moreReviews: Math.max(0, best.rival.reviewCount - own.reviewCount),
  };
}

// ---- WhatsApp / SMS : ce que le commerçant répond ---------------------------------------------

export type MerchantReply =
  | { kind: "publish" }
  | { kind: "skip" }
  | { kind: "help" }
  | { kind: "rewrite"; instruction: string };

/**
 * Interprète la réponse du commerçant à une alerte.
 * « OUI » publie, « NON » laisse l'avis dans l'app, « AIDE » rappelle les commandes.
 * Tout autre texte est une consigne pour réécrire la réponse (« plus court », « ajoute qu'on ouvre dimanche »).
 */
export function parseMerchantReply(raw: string): MerchantReply {
  const body = raw.replace(/\s+/g, " ").trim();
  const head = body
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[!.?,;:]+$/g, "")
    .trim();
  if (!head || /^(aide|help|\?|menu|commandes?)$/.test(head)) return { kind: "help" };
  if (/^(oui|ok|okay|yes|si|1|publier|publie|valider|valide|go|parfait|c'?est bon|top|👍)$/.test(head)) return { kind: "publish" };
  if (/^(non|no|stop|passer|passe|plus tard|ignorer|ignore|laisse|annuler|0)$/.test(head)) return { kind: "skip" };
  return { kind: "rewrite", instruction: body.slice(0, 400) };
}

export function helpText(appUrl: string): string {
  return [
    "Evolutio, comment ça marche :",
    "• OUI : publie la réponse proposée sur Google",
    "• NON : la laisse de côté, elle reste dans votre espace",
    "• Écrivez une consigne (« plus court », « ajoute qu'on ouvre dimanche ») : je réécris la réponse",
    `Votre espace : ${appUrl}`,
  ].join("\n");
}

export function rewrittenText(draft: string): string {
  const clean = draft.replace(/\s+/g, " ").trim();
  return `Nouvelle version : « ${clean.slice(0, 600)}${clean.length > 600 ? "…" : ""} »\n\nRépondez OUI pour la publier, ou écrivez une autre consigne.`;
}

// ---- Bilan du mois par WhatsApp ou SMS ---------------------------------------------------------

function fr(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

/** Bilan court du mois, pour WhatsApp ou SMS. Avec le lien de parrainage pour faire connaître l'outil. */
export function monthlyPhoneText(input: {
  business: string;
  label: string;
  received: number;
  average: number | null;
  previousAverage: number | null;
  overallAverage: number | null;
  /** En pourcentage (0 à 100), comme dans le rapport mensuel. */
  responseRate: number | null;
  appUrl: string;
  referralUrl?: string | null;
}): string {
  const lines = [`Evolutio · votre bilan de ${input.label}${input.business ? ` pour ${input.business}` : ""}`, ""];
  lines.push(`• ${input.received} ${input.received > 1 ? "nouveaux" : "nouvel"} avis`);
  if (input.average !== null) {
    const trend =
      input.previousAverage === null
        ? ""
        : input.average > input.previousAverage + 0.05
          ? ` (en hausse, ${fr(input.previousAverage)} le mois d'avant)`
          : input.average < input.previousAverage - 0.05
            ? ` (en baisse, ${fr(input.previousAverage)} le mois d'avant)`
            : " (stable)";
    lines.push(`• Note du mois : ${fr(input.average)}/5${trend}`);
  }
  if (input.overallAverage !== null) lines.push(`• Note globale : ${fr(input.overallAverage)}/5`);
  if (input.responseRate !== null) lines.push(`• ${Math.round(input.responseRate)} % des avis du mois ont une réponse`);
  lines.push("", `Le détail : ${input.appUrl}`);
  if (input.referralUrl) {
    lines.push("", `Un commerçant autour de vous perd des clients à cause de ses avis ? Envoyez-lui ce lien, vous gagnez chacun un mois offert : ${input.referralUrl}`);
  }
  return lines.join("\n");
}
