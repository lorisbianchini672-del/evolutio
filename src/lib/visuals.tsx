import type { ReactElement } from "react";
import type { YearRecap } from "./growth";

// Visuels à partager (rendus en PNG par next/og). Mise en page en flexbox uniquement.

export type VisualFormat = "story" | "carre";

export const SIZES: Record<VisualFormat, { width: number; height: number }> = {
  story: { width: 1080, height: 1920 },
  carre: { width: 1080, height: 1080 },
};

const BG = "#0b0b0d";
const INK = "#f4f1ea";
const MUTED = "#a8a398";
const AMBER = "#e3a964";

function shortName(name: string | null): string {
  if (!name) return "Un client";
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1].charAt(0)}.` : parts[0];
}

function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max - 1).replace(/\s+\S*$/, "")}…` : t;
}

/** Étoile dessinée (la police par défaut des images n'a pas le caractère ★). */
function Star({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill={color} d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>
  );
}

export function reviewVisual(input: {
  format: VisualFormat;
  rating: number;
  comment: string;
  reviewer: string | null;
  business: string;
}): ReactElement {
  const story = input.format === "story";
  const text = clip(input.comment, story ? 420 : 260);
  const size = text.length < 90 ? 72 : text.length < 180 ? 58 : text.length < 300 ? 48 : 42;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: BG,
        color: INK,
        padding: story ? "160px 96px" : "88px 88px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div style={{ display: "flex", fontSize: 34, color: MUTED }}>Avis Google</div>
        <div style={{ display: "flex", gap: 14 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} size={story ? 76 : 64} color={i <= input.rating ? AMBER : "#3a3833"} />
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        <div style={{ display: "flex", fontSize: size, lineHeight: 1.25, fontWeight: 500 }}>« {text} »</div>
        <div style={{ display: "flex", fontSize: 38, color: MUTED }}>{shortName(input.reviewer)}</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "2px solid #26252a", paddingTop: 36 }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 600, maxWidth: 760 }}>{clip(input.business, 40)}</div>
        <div style={{ display: "flex", fontSize: 26, color: "#6d6a63" }}>evolutio</div>
      </div>
    </div>
  );
}

function Figure({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "50%", padding: "28px 0" }}>
      <div style={{ display: "flex", fontSize: 96, fontWeight: 600, color: INK }}>{value}</div>
      <div style={{ display: "flex", fontSize: 32, color: MUTED }}>{label}</div>
    </div>
  );
}

export function recapVisual(recap: YearRecap, business: string): ReactElement {
  const avg = recap.average === null ? "–" : recap.average.toFixed(1).replace(".", ",");
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: BG,
        color: INK,
        padding: "150px 96px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: 36, color: AMBER }}>Notre année {recap.year}</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 600, lineHeight: 1.05 }}>{clip(business, 36)}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <Figure value={String(recap.count)} label="avis reçus" />
        <Figure value={avg} label="note moyenne" />
        <Figure value={String(recap.fiveStars)} label="avis 5 étoiles" />
        <Figure value={recap.responseRate === null ? "–" : `${recap.responseRate} %`} label="avis répondus" />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, fontSize: 40 }}>
        {recap.bestMonth && (
          <div style={{ display: "flex" }}>
            <span style={{ color: MUTED }}>Mois record :&nbsp;</span>
            <span>
              {recap.bestMonth.label} ({recap.bestMonth.count} avis)
            </span>
          </div>
        )}
        {recap.topWords[0] && (
          <div style={{ display: "flex" }}>
            <span style={{ color: MUTED }}>Le mot le plus cité :&nbsp;</span>
            <span style={{ color: AMBER }}>{recap.topWords[0].word}</span>
          </div>
        )}
        {recap.staff[0] && (
          <div style={{ display: "flex" }}>
            <span style={{ color: MUTED }}>Le prénom le plus cité :&nbsp;</span>
            <span>{recap.staff[0].name}</span>
          </div>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #26252a", paddingTop: 36, fontSize: 32 }}>
        <span style={{ color: MUTED }}>Merci à tous nos clients</span>
        <span style={{ color: "#6d6a63", fontSize: 26 }}>evolutio</span>
      </div>
    </div>
  );
}
