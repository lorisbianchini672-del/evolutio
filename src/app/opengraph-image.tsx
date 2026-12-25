import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// Vignette affichée quand on partage le lien du site (WhatsApp, LinkedIn, iMessage…).
export const alt = "Evolutio : répondez à vos avis Google depuis WhatsApp.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = (w: number) => readFile(path.join(process.cwd(), "public", "fonts", `host-grotesk-${w}.woff`));
  const [regular, bold] = await Promise.all([font(400), font(600)]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1d4dff", color: "#fff", padding: "64px 72px", fontFamily: "Host" }}>
        <div style={{ display: "flex", fontSize: 46, fontWeight: 600, letterSpacing: -2.4 }}>evolutio.</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 102, lineHeight: 0.98, fontWeight: 600, letterSpacing: -4.6, maxWidth: 1040 }}>Répondez à vos avis Google depuis WhatsApp</div>
          <div style={{ display: "flex", marginTop: 36, fontSize: 31, color: "#dbe6ff" }}>Vos 10 premiers avis sont offerts, sans carte bancaire.</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Host", data: regular, weight: 400, style: "normal" },
        { name: "Host", data: bold, weight: 600, style: "normal" },
      ],
    },
  );
}
