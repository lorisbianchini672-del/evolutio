// Liaison avec le bot WhatsApp (dépôt d'Arthur) : il garde les données, le site les affiche.
// Réglages Vercel : BOT_API_URL (adresse publique du bot) et BOT_API_SECRET (= EVOLUTIO_API_SECRET côté bot).

export type SignupInput = {
  businessName: string;
  businessType: string;
  city: string;
  ownerName: string;
  ownerPhone: string;
  email: string;
  mapsUrl: string;
  addressForm: "tu" | "vous";
  signature: string;
  negativeContact: string;
  notes: string;
};

export type ClientReport = {
  establishment: { name: string; city: string; type: string; since: string };
  stats: { total: number; average: number | null; responseRate: number | null; answered: number; waiting: number; queued: number; thisMonth: number };
  goal: { target: number; days: number; current: number; daysLeft: number; reached: boolean };
  months: { month: string; count: number; average: number | null }[];
  distribution: { stars: number; count: number }[];
  reviews: { author: string; stars: number; text: string; date: string | null; status: string; statusLabel: string; reply: string | null; repliedAt: string | null }[];
};

function botConfig(): { url: string; secret: string } | null {
  const url = (process.env.BOT_API_URL ?? "").replace(/\/$/, "");
  const secret = process.env.BOT_API_SECRET ?? "";
  return url && secret ? { url, secret } : null;
}

export function botConfigured(): boolean {
  return botConfig() !== null;
}

export async function sendSignup(input: SignupInput): Promise<{ ok: true; id: number } | { ok: false; reason: "off" | "invalid" | "down"; fields?: string[] }> {
  const cfg = botConfig();
  if (!cfg) return { ok: false, reason: "off" };
  try {
    const res = await fetch(`${cfg.url}/api/signups`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-evolutio-secret": cfg.secret },
      body: JSON.stringify(input),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (res.status === 400) {
      const body = (await res.json().catch(() => ({}))) as { errors?: string[] };
      return { ok: false, reason: "invalid", fields: body.errors };
    }
    if (!res.ok) return { ok: false, reason: "down" };
    const body = (await res.json()) as { id: number };
    return { ok: true, id: body.id };
  } catch {
    return { ok: false, reason: "down" };
  }
}

export async function fetchClientReport(token: string): Promise<ClientReport | "not-found" | "unavailable"> {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return "not-found";
  const cfg = botConfig();
  if (!cfg) return "unavailable";
  try {
    const res = await fetch(`${cfg.url}/api/client/${token}`, {
      headers: { "x-evolutio-secret": cfg.secret },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (res.status === 404) return "not-found";
    if (!res.ok) return "unavailable";
    return (await res.json()) as ClientReport;
  } catch {
    return "unavailable";
  }
}
