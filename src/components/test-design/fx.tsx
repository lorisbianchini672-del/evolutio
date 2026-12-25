"use client";

import { createElement, useEffect, useRef, useState, type ReactNode } from "react";

/** Déclenche une fois quand l'élément entre dans l'écran. */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

/** Titre qui apparaît en montant doucement, sans flou. */
export function Echo({ as = "h2", text, className = "" }: { as?: "h1" | "h2" | "h3" | "p"; text: string; className?: string }) {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  return createElement(as, { ref, className: `sx-echo ${inView ? "in" : ""} ${className}` }, text);
}


/** Étiquette en police machine. */
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  return <span className={className}>{text}</span>;
}

/** Nombre qui compte jusqu'à sa valeur quand il apparaît. */
export function Count({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.4);
  // La valeur finale est écrite dans la page (Google et les aperçus la lisent), l'animation part de 0 seulement à l'écran.
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView) return;
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 1400;
    let raf = 0;
    const t0 = performance.now();
    const from = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      setV(from + (to - from) * e);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** Apparition au défilement (montée + flou qui se dissipe). */
export function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.15);
  return (
    <div ref={ref} className={`sx-rise ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

/** Bouton magnétique : il suit légèrement le pointeur. */
export function useMagnet() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      document.querySelectorAll<HTMLElement>(".sx [data-mag]").forEach((b) => {
        const r = b.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const near = Math.hypot(dx, dy) < Math.max(r.width, 120);
        b.style.transform = near ? `translate(${dx * 0.18}px, ${dy * 0.25}px)` : "";
      });
      const root = document.querySelector<HTMLElement>(".sx");
      if (root) {
        root.style.setProperty("--cx", `${e.clientX}px`);
        root.style.setProperty("--cy", `${e.clientY}px`);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}
