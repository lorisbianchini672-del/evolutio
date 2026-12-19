"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export type SceneKind = "mountain" | "globe" | "dome";

const VERT = `
attribute float aB;
attribute float aSeed;
uniform float uTime;
uniform float uSize;
uniform float uPix;
uniform float uWave;
varying float vB;
varying float vTw;
void main(){
  vec3 p = position;
  p.y += sin(p.x*2.2 + uTime*0.9 + aSeed*6.0) * 0.012 * uWave;
  p.y += sin(p.z*3.1 - uTime*0.7) * 0.01 * uWave;
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.65 + 0.35*sin(uTime*2.0 + aSeed*40.0);
  vTw = tw;
  vB = aB;
  gl_PointSize = uSize * uPix * (0.55 + aB*1.6) * (0.85 + 0.3*tw) / -mv.z;
}`;

const FRAG = `
precision highp float;
uniform vec3 uLow;
uniform vec3 uHigh;
uniform float uAlpha;
varying float vB;
varying float vTw;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if(d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  vec3 col = mix(uLow, uHigh, clamp(vB,0.0,1.0));
  gl_FragColor = vec4(col * (0.35 + vB*1.4) * vTw, a * uAlpha * (0.25 + vB));
}`;

function mountainHeight(x: number, z: number) {
  const r = Math.sqrt(x * x + z * z);
  const ang = Math.atan2(z, x);
  const cone = Math.exp(-r * r * 1.15) * 1.55;
  const crater = Math.exp(-Math.pow((r - 0.34 - 0.07 * Math.sin(ang * 3)) / 0.12, 2)) * 0.28;
  const pit = Math.exp(-r * r * 22) * 0.45;
  const ridges = 0.06 * Math.sin(ang * 7 + r * 6) * Math.exp(-r * 1.2);
  const noise = 0.035 * Math.sin(x * 9.1 + z * 3.3) * Math.cos(z * 8.7 - x * 2.1);
  return cone + crater - pit + ridges + noise;
}

function build(kind: SceneKind) {
  const pos: number[] = [];
  const b: number[] = [];
  const seed: number[] = [];
  if (kind === "mountain") {
    const N = 260;
    const S = 3.4;
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const x = (i / (N - 1) - 0.5) * S + (Math.random() - 0.5) * 0.012;
        const z = (j / (N - 1) - 0.5) * S + (Math.random() - 0.5) * 0.012;
        const y = mountainHeight(x, z);
        const e = 0.01;
        const g = Math.hypot(mountainHeight(x + e, z) - y, mountainHeight(x, z + e) - y) / e;
        const crest = Math.exp(-Math.pow((y - 1.56) / 0.1, 2));
        const bright = Math.min(1, Math.max(0, (y - 0.3) * 0.4 + Math.max(0, g - 1.1) * 0.25 + crest * 0.9));
        if (y < 0.03 && Math.random() < 0.55) continue;
        pos.push(x, y, z);
        b.push(bright * (0.7 + Math.random() * 0.3));
        seed.push(Math.random());
      }
    }
  } else if (kind === "globe") {
    const N = 9000;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.399963;
      pos.push(Math.cos(th) * r, y, Math.sin(th) * r);
      const land = Math.sin(th * 3.0 + y * 4.0) * Math.cos(y * 5.0 - th) > 0.15 ? 1 : 0;
      b.push(land ? 0.55 + Math.random() * 0.45 : 0.12 + Math.random() * 0.12);
      seed.push(Math.random());
    }
  } else {
    const N = 16000;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1));
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.399963;
      pos.push(Math.cos(th) * r, y, Math.sin(th) * r);
      const speck = Math.random() < 0.06 ? 0.85 + Math.random() * 0.15 : 0.12 + Math.random() * 0.18;
      b.push(speck);
      seed.push(Math.random());
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aB", new THREE.Float32BufferAttribute(b, 1));
  geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
  return geo;
}

/**
 * Scène WebGL de points lumineux (three.js) : montagne du héros, globe ou dôme du bas de page.
 * Réagit à la souris et au défilement. Rendu seulement quand la scène est visible.
 */
export function PointsScene({ kind, className }: { kind: SceneKind; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pix = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pix);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(kind === "dome" ? 38 : 42, 1, 0.05, 50);
    const geo = build(kind);
    const colors = {
      mountain: [new THREE.Color("#1a46ff"), new THREE.Color("#8fc0ff")],
      globe: [new THREE.Color("#4a3b7a"), new THREE.Color("#ffd9ee")],
      dome: [new THREE.Color("#1b3fd6"), new THREE.Color("#cfe6ff")],
    }[kind];
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: kind === "mountain" ? 9 : kind === "globe" ? 7 : 16 },
        uPix: { value: pix },
        uWave: { value: kind === "mountain" ? 1 : 0.3 },
        uLow: { value: colors[0] },
        uHigh: { value: colors[1] },
        uAlpha: { value: 1 },
      },
    });
    const pts = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(pts);
    scene.add(group);

    if (kind === "dome") {
      pts.scale.setScalar(3.2);
      camera.position.set(0, 2.1, 7.2);
      camera.lookAt(0, 1.9, 0);
    } else if (kind === "globe") {
      camera.position.set(0, 0, 3.4);
    }

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    let raf = 0;
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = (performance.now() - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      mat.uniforms.uTime.value = t;
      const r = el.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      if (kind === "mountain") {
        group.rotation.y = t * 0.06 + mouse.x * 0.25 + prog * 0.8;
        const dist = 3.3 - prog * 0.9;
        camera.position.set(0.9 + mouse.x * 0.15, 1.05 + prog * 0.8 - mouse.y * 0.12, dist);
        camera.lookAt(0.15, 0.95 + prog * 0.3, 0);
        group.position.x = 0.95;
      } else if (kind === "globe") {
        group.rotation.y = t * 0.15 + mouse.x * 0.4;
        group.rotation.x = 0.25 + mouse.y * 0.2;
      } else {
        group.rotation.y = t * 0.035 + mouse.x * 0.12;
        camera.position.y = 2.1 - mouse.y * 0.1;
      }
      renderer.render(scene, camera);
    };
    if (reduce) {
      mat.uniforms.uTime.value = 0;
      if (kind === "mountain") {
        group.position.x = 0.95;
        camera.position.set(0.9, 1.05, 3.3);
        camera.lookAt(0.15, 0.95, 0);
      }
      renderer.render(scene, camera);
    } else frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [kind]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
