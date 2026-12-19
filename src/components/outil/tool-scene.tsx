"use client";

import { useRef } from "react";
import { WhatsappMock } from "./tool-tour";

/** Scène 3D de la page L'outil : le téléphone WhatsApp et l'espace de suivi flottent et suivent le pointeur. */
export function ToolScene() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="ot-scene" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} aria-hidden="true">
      <div className="ot-rig">
        <div className="ot-dash">
          <p className="ot-dash-k">Mon espace · Salon Karim</p>
          <div className="ot-kpis">
            <div><span>Note Google</span><b>4,6</b></div>
            <div><span>Avis répondus</span><b>100 %</b></div>
            <div><span>Ce mois</span><b>+18</b></div>
          </div>
          <div className="ot-bars">
            {[38, 52, 46, 64, 71, 88].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="ot-dash-l">★★★★★ Thomas · répondu</p>
          <p className="ot-dash-l">★★☆☆☆ Julie · répondu</p>
        </div>
        <div className="ot-phone">
          <div className="ot-notch" />
          <WhatsappMock />
        </div>
        <div className="ot-qr">
          <div className="ot-qr-code" />
          <span>Laissez-nous un avis</span>
        </div>
      </div>
    </div>
  );
}
