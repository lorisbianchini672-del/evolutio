import { ImageResponse } from "next/og";
import { visualFonts } from "@/lib/visuals";

// Vignette affichée quand on partage le lien du site (WhatsApp, LinkedIn, iMessage…).
export const alt = "Evolutio : chaque avis mérite une réponse.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Streak({ left, width, color, opacity }: { left: number; width: number; color: string; opacity: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: -300,
        left,
        width,
        height: 1300,
        transform: "rotate(32deg)",
        opacity,
        backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0) 0%, ${color} 35%, rgba(244,241,234,0.55) 50%, ${color} 65%, rgba(0,0,0,0) 100%)`,
      }}
    />
  );
}

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0b0b0d", fontFamily: "Inter", overflow: "hidden" }}>
        <Streak left={600} width={260} color="#b9784a" opacity={0.55} />
        <Streak left={830} width={200} color="#7a7fd8" opacity={0.5} />
        <Streak left={1020} width={280} color="#c98a52" opacity={0.45} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, #0b0b0d 0%, rgba(11,11,13,0.92) 42%, rgba(11,11,13,0.2) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#f4f1ea", letterSpacing: -0.5 }}>evolutio</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: 26, color: "#e3a964", fontWeight: 500 }}>Réponses et collecte d&apos;avis Google</div>
            <div style={{ display: "flex", fontSize: 78, lineHeight: 1.02, fontWeight: 600, color: "#f4f1ea", letterSpacing: -3, maxWidth: 760 }}>
              Chaque avis mérite une réponse.
            </div>
            <div style={{ display: "flex", fontSize: 26, color: "#a39d92" }}>Essai de 14 jours, sans carte bancaire.</div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await visualFonts() },
  );
}
