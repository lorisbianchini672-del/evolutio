import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactElement } from "react";
import type { YearRecap } from "./growth";

// Visuels à partager (rendus en PNG par next/og, mise en page en flexbox).
// Parti pris éditorial : papier crème, encre presque noire, une serif pour la voix du client,
// une sans-serif sobre pour les informations. Pas de dégradé, pas d'effet, pas de gros guillemets décoratifs.

export type VisualFormat = "story" | "carre";
export type VisualTheme = "clair" | "sombre";

export const SIZES: Record<VisualFormat, { width: number; height: number }> = {
  story: { width: 1080, height: 1920 },
  carre: { width: 1080, height: 1080 },
};

const THEMES = {
  clair: { bg: "#F3EFE6", ink: "#1A1814", muted: "#7A746A", rule: "#D6CFC1", accent: "#B7752A", faint: "#B3AC9F" },
  sombre: { bg: "#0E0D0C", ink: "#F1ECE2", muted: "#8C867B", rule: "#2A2724", accent: "#E3A964", faint: "#4A4640" },
} as const;

type Palette = (typeof THEMES)[VisualTheme];
type Font = { name: string; data: ArrayBuffer; weight: 400 | 500 | 600; style: "normal" | "italic" };
let fontsCache: Font[] | null = null;

/** Polices embarquées (public/fonts) : Inter pour le texte, Instrument Serif pour la voix du client. */
export async function visualFonts(): Promise<Font[]> {
  if (fontsCache) return fontsCache;
  const dir = path.join(process.cwd(), "public", "fonts");
  const load = async (file: string) => {
    const buf = await readFile(path.join(dir, file));
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  };
  fontsCache = [
    { name: "Inter", data: await load("inter-latin-400-normal.woff"), weight: 400, style: "normal" },
    { name: "Inter", data: await load("inter-latin-500-normal.woff"), weight: 500, style: "normal" },
    { name: "Inter", data: await load("inter-latin-600-normal.woff"), weight: 600, style: "normal" },
    { name: "Serif", data: await load("instrument-serif-latin-400-normal.woff"), weight: 400, style: "normal" },
    { name: "Serif", data: await load("instrument-serif-latin-400-italic.woff"), weight: 400, style: "italic" },
  ];
  return fontsCache;
}

/** Texte propre pour l'image : sans emoji (absents des polices), espaces normalisés, coupé proprement. */
export function cleanForVisual(text: string, max: number): string {
  const t = text
    .replace(/\p{Extended_Pictographic}|️|‍/gu, "")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/[\s,;:.!?]+\S*$/, "")}…` : t;
}

function shortName(name: string | null): string {
  if (!name) return "Un client";
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1].charAt(0).toUpperCase()}.` : parts[0];
}

function firstName(name: string | null): string | null {
  const first = name?.trim().split(/\s+/)[0] ?? "";
  return /^[\p{L}'-]{2,}$/u.test(first) ? first.charAt(0).toUpperCase() + first.slice(1) : null;
}

function longDate(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
}

function Star({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill={color} d="M12 2.4l2.95 6.2 6.75.82-4.98 4.62 1.3 6.72L12 17.4l-6.02 3.36 1.3-6.72L2.3 9.42l6.75-.82z" />
    </svg>
  );
}

function Rule({ color, top = 0, bottom = 0 }: { color: string; top?: number; bottom?: number }) {
  return <div style={{ display: "flex", height: 2, background: color, marginTop: top, marginBottom: bottom }} />;
}

/** Taille du texte selon sa longueur : un avis court se lit comme un titre, un long comme une page. */
function quoteSize(length: number, format: VisualFormat): number {
  const scale = format === "story" ? [104, 88, 72, 60] : [76, 64, 54, 46];
  return length < 80 ? scale[0] : length < 160 ? scale[1] : length < 260 ? scale[2] : scale[3];
}

export function reviewVisual(input: {
  format: VisualFormat;
  theme?: VisualTheme;
  rating: number;
  comment: string;
  reviewer: string | null;
  date: string;
  business: string;
}): ReactElement {
  const story = input.format === "story";
  const t: Palette = THEMES[input.theme ?? "clair"];
  const text = cleanForVisual(input.comment, story ? 420 : 260);
  const size = quoteSize(text.length, input.format);
  const thanks = firstName(input.reviewer);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: t.bg,
        color: t.ink,
        fontFamily: "Inter",
        padding: story ? "240px 112px 230px" : "88px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: story ? 30 : 26 }}>
        <span style={{ fontWeight: 600, letterSpacing: -0.3 }}>{cleanForVisual(input.business, 34)}</span>
        <span style={{ color: t.muted }}>Avis Google</span>
      </div>
      <Rule color={t.rule} top={story ? 36 : 28} />

      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 8 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} size={story ? 40 : 32} color={i <= input.rating ? t.accent : t.rule} />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: story ? 56 : 36,
            fontFamily: "Serif",
            fontSize: size,
            lineHeight: 1.06,
            letterSpacing: -size * 0.012,
          }}
        >
          {`« ${text} »`}
        </div>
        <div style={{ display: "flex", marginTop: story ? 56 : 36, fontSize: story ? 32 : 26, color: t.muted }}>
          <span style={{ color: t.ink, fontWeight: 500 }}>{shortName(input.reviewer)}</span>
          <span>{` · ${longDate(input.date)}`}</span>
        </div>
      </div>

      <Rule color={t.rule} bottom={story ? 36 : 28} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: story ? 46 : 38 }}>
          {thanks ? `Merci, ${thanks}.` : "Merci pour ce mot."}
        </span>
        <span style={{ fontSize: 22, color: t.faint, letterSpacing: 0.4 }}>evolutio</span>
      </div>
    </div>
  );
}

function Row({ label, value, t, last }: { label: string; value: string; t: Palette; last?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "26px 0",
        borderBottom: last ? "none" : `2px solid ${t.rule}`,
      }}
    >
      <span style={{ fontSize: 34, color: t.muted }}>{label}</span>
      <span style={{ fontSize: 40, fontWeight: 500, letterSpacing: -0.4 }}>{value}</span>
    </div>
  );
}

export function recapVisual(recap: YearRecap, business: string, theme: VisualTheme = "clair"): ReactElement {
  const t: Palette = THEMES[theme];
  const avg = recap.average === null ? "–" : `${recap.average.toFixed(1).replace(".", ",")} / 5`;
  const rows: { label: string; value: string }[] = [
    { label: "Avis reçus", value: String(recap.count) },
    { label: "Note moyenne", value: avg },
    { label: "Avis 5 étoiles", value: String(recap.fiveStars) },
    { label: "Avis qui ont eu une réponse", value: recap.responseRate === null ? "–" : `${recap.responseRate} %` },
  ];
  if (recap.bestMonth)
    rows.push({ label: "Mois record", value: recap.bestMonth.label.charAt(0).toUpperCase() + recap.bestMonth.label.slice(1) });
  if (recap.topWords[0]) rows.push({ label: "Le mot qui revient", value: `« ${recap.topWords[0].word} »` });
  if (recap.staff[0]) rows.push({ label: "Le prénom le plus cité", value: recap.staff[0].name });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: t.bg,
        color: t.ink,
        fontFamily: "Inter",
        padding: "240px 112px 230px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 30 }}>
        <span style={{ fontWeight: 600, letterSpacing: -0.3 }}>{cleanForVisual(business, 34)}</span>
        <span style={{ color: t.muted }}>Bilan annuel</span>
      </div>
      <Rule color={t.rule} top={36} />

      <div style={{ display: "flex", flexDirection: "column", marginTop: 56 }}>
        <span style={{ fontFamily: "Serif", fontSize: 300, lineHeight: 0.86, letterSpacing: -12 }}>{String(recap.year)}</span>
        <span style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 58, color: t.muted, marginTop: 24 }}>
          Une année racontée par nos clients.
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
        <Rule color={t.ink} />
        {rows.map((r, i) => (
          <Row key={r.label} label={r.label} value={r.value} t={t} last={i === rows.length - 1} />
        ))}
        <Rule color={t.ink} />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: "Serif", fontStyle: "italic", fontSize: 50 }}>Merci à vous tous.</span>
        <span style={{ fontSize: 22, color: t.faint, letterSpacing: 0.4 }}>evolutio</span>
      </div>
    </div>
  );
}
