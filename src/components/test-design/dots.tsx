"use client";

import { useEffect, useRef } from "react";

type Mode = "terrain" | "dome";

/**
 * Nappe de points lumineux en 3D, dessinée en temps réel dans un canvas.
 * "terrain" : une crête montagneuse qui dérive et se déforme au défilement.
 * "dome" : un grand arc de points qui sort du bas de l'écran.
 * Avec les animations réduites, une seule image fixe est dessinée.
 */
export function Dots({ mode, className }: { mode: Mode; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);

    const COLS = mode === "terrain" ? 150 : 110;
    const ROWS = mode === "terrain" ? 70 : 46;

    const height = (x: number, z: number, t: number, s: number) => {
      const dx = x - 0.12 * Math.sin(t * 0.07);
      const dz = z - 0.55;
      const peak = Math.exp(-(dx * dx * 5.5 + dz * dz * 9)) * (1.15 + 0.25 * s);
      const ridge = Math.exp(-Math.pow(dx * 2.4 - Math.sin(z * 4 + t * 0.1) * 0.35, 2) * 3) * 0.35;
      const ripple = 0.05 * Math.sin(x * 9 + t * 0.4) * Math.cos(z * 7 - t * 0.3);
      return peak + ridge + ripple;
    };

    const draw = (time: number) => {
      const t = time / 1000;
      const scroll = Math.min(1, window.scrollY / Math.max(1, h));
      ctx.clearRect(0, 0, w, h);
      const fov = Math.min(w, h * 1.6) * 0.9;

      if (mode === "terrain") {
        const yaw = 0.35 + Math.sin(t * 0.05) * 0.18;
        const cy = Math.cos(yaw);
        const sy = Math.sin(yaw);
        const camH = 0.95 - scroll * 0.25;
        for (let j = 0; j < ROWS; j++) {
          const zN = j / (ROWS - 1);
          for (let i = 0; i < COLS; i++) {
            const xN = i / (COLS - 1) - 0.5;
            const y = height(xN, zN, t, scroll);
            const wx = xN * 3.2;
            const wz = zN * 2.4 - 1.2;
            const rx = wx * cy - wz * sy;
            const rz = wx * sy + wz * cy + 2.8;
            if (rz <= 0.2) continue;
            const px = w * 0.62 + (rx / rz) * fov;
            const py = h * 0.72 - ((y * 1.1 - camH + 0.95) / rz) * fov * 0.75;
            if (px < -4 || px > w + 4 || py < -4 || py > h + 4) continue;
            const near = 1 - Math.min(1, (rz - 1.2) / 3.2);
            const glow = Math.min(1, 0.25 + y * 0.75);
            const a = (0.18 + near * 0.6) * glow;
            const size = 0.6 + near * 1.5 + y * 0.6;
            ctx.fillStyle = y > 0.6 ? `rgba(225,240,255,${a})` : `rgba(120,175,255,${a})`;
            ctx.fillRect(px, py, size, size);
          }
        }
      } else {
        const R = Math.max(w, h * 1.4) * 0.62;
        const cx = w / 2;
        const cyy = h + R * 0.55;
        const rot = t * 0.04;
        for (let j = 0; j < ROWS; j++) {
          const phi = (j / (ROWS - 1)) * Math.PI * 0.5;
          const ring = Math.cos(phi);
          const n = Math.max(8, Math.round(COLS * ring));
          for (let i = 0; i < n; i++) {
            const th = (i / n) * Math.PI * 2 + rot;
            const x = Math.cos(th) * ring;
            const z = Math.sin(th) * ring;
            if (z < -0.05) continue;
            const y = Math.sin(phi);
            const px = cx + x * R;
            const py = cyy - y * R * 0.9 - z * R * 0.12;
            if (py > h + 2 || py < -2) continue;
            const a = 0.15 + z * 0.65;
            ctx.fillStyle = `rgba(170,205,255,${a})`;
            const s = 0.8 + z * 1.4;
            ctx.fillRect(px, py, s, s);
          }
        }
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [mode]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
