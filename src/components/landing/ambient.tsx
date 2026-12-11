"use client";

import { useEffect, useRef } from "react";

/**
 * Lumières de fond de la page d'accueil.
 * Des halos colorés (ambre, cuivre, violet, bleu nuit) flottent derrière tout le site :
 * ils montent à des vitesses différentes quand on fait défiler (effet de profondeur),
 * se décalent doucement vers le pointeur, et une lueur suit la souris.
 * Seules des transformations sont animées, rien n'est redessiné : c'est léger, même sur mobile.
 */

type Orb = {
  x: number; // position horizontale de départ, en % de la largeur
  y: number; // position verticale de départ, en % de la hauteur d'écran
  size: number; // diamètre en vmax
  color: string; // "r, g, b"
  alpha: number;
  speed: number; // vitesse de défilement relative (profondeur)
  depth: number; // force du décalage vers le pointeur
  drift: number; // phase de la respiration lente
};

const ORBS: Orb[] = [
  { x: 80, y: 8, size: 64, color: "232, 164, 86", alpha: 0.36, speed: 0.22, depth: 34, drift: 0 },
  { x: 10, y: 34, size: 62, color: "98, 112, 255", alpha: 0.32, speed: 0.34, depth: 48, drift: 1.3 },
  { x: 60, y: 66, size: 72, color: "214, 118, 82", alpha: 0.28, speed: 0.16, depth: 26, drift: 2.1 },
  { x: 28, y: 100, size: 60, color: "170, 104, 232", alpha: 0.3, speed: 0.4, depth: 56, drift: 3.4 },
  { x: 90, y: 128, size: 62, color: "80, 136, 240", alpha: 0.28, speed: 0.28, depth: 40, drift: 4.2 },
  { x: 48, y: 160, size: 68, color: "240, 176, 84", alpha: 0.28, speed: 0.2, depth: 30, drift: 5.6 },
  { x: 6, y: 190, size: 58, color: "224, 112, 140", alpha: 0.24, speed: 0.36, depth: 50, drift: 0.7 },
  { x: 72, y: 222, size: 60, color: "126, 96, 236", alpha: 0.26, speed: 0.3, depth: 44, drift: 2.8 },
];

// Hauteur (en écrans) sur laquelle les halos tournent en boucle : assez grande pour
// qu'un halo réapparaisse toujours hors de l'écran, jamais sous les yeux.
const LOOP = 2.6;

export function AmbientField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const orbs = Array.from(root.querySelectorAll<HTMLElement>("[data-orb]"));
    const glow = root.querySelector<HTMLElement>("[data-glow]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4, seen: false };
    let raf = 0;
    let running = true;
    const start = performance.now();

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth;
      pointer.ty = e.clientY / window.innerHeight;
      if (!pointer.seen && e.pointerType === "mouse") {
        pointer.seen = true;
        root.classList.add("has-pointer");
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      const t = (now - start) / 1000;
      const vh = window.innerHeight;
      const scroll = window.scrollY;
      // Le pointeur est suivi avec un léger retard, pour un mouvement souple.
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      const px = pointer.x - 0.5;
      const py = pointer.y - 0.5;

      orbs.forEach((el, i) => {
        const o = ORBS[i];
        const loop = LOOP * vh;
        // Montée avec le défilement, en boucle, à la vitesse propre de chaque halo.
        let y = (o.y / 100) * vh - scroll * o.speed;
        y = ((((y + 0.8 * vh) % loop) + loop) % loop) - 0.8 * vh;
        const breathe = reduce ? 0 : Math.sin(t * 0.18 + o.drift);
        const dx = px * o.depth * 2.2 + breathe * 18;
        const dy = py * o.depth * 1.4 + Math.cos(t * 0.14 + o.drift) * (reduce ? 0 : 14);
        const s = 1 + breathe * 0.06;
        el.style.transform = `translate3d(calc(${o.x}vw - 50% + ${dx.toFixed(1)}px), ${(y + dy).toFixed(1)}px, 0) translateY(-50%) scale(${s.toFixed(3)})`;
      });

      if (glow) {
        glow.style.transform = `translate3d(${(pointer.x * window.innerWidth).toFixed(1)}px, ${(pointer.y * vh).toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    raf = requestAnimationFrame(frame);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={ref} className="lx-ambient" aria-hidden="true">
      {ORBS.map((o, i) => (
        <span
          key={i}
          data-orb
          className="lx-orb"
          style={{
            width: `${o.size}vmax`,
            height: `${o.size}vmax`,
            transform: `translate3d(calc(${o.x}vw - 50%), ${o.y}vh, 0) translateY(-50%)`,
            background: `radial-gradient(closest-side, rgba(${o.color}, ${o.alpha}) 0%, rgba(${o.color}, ${(o.alpha * 0.62).toFixed(3)}) 32%, rgba(${o.color}, ${(o.alpha * 0.26).toFixed(3)}) 62%, rgba(${o.color}, ${(o.alpha * 0.07).toFixed(3)}) 84%, rgba(${o.color}, 0) 100%)`,
          }}
        />
      ))}
      <span data-glow className="lx-glow" />
      <span className="lx-grain" />
    </div>
  );
}

export default AmbientField;
