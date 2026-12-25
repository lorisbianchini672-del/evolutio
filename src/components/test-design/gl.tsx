"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { LAND_BITS, LAND_H, LAND_W } from "./land-mask";

export type SceneKind = "mountain" | "globe" | "dome";

const VERT = `
attribute float aB;
attribute float aSeed;
uniform float uTime;
uniform float uSize;
uniform float uPix;
uniform float uWave;
uniform float uSphere;
varying float vB;
varying float vTw;
void main(){
  vec3 p = position;
  p.y += sin(p.x*2.2 + uTime*0.9 + aSeed*6.0) * 0.012 * uWave;
  p.y += sin(p.z*3.1 - uTime*0.7) * 0.01 * uWave;
  vec4 mv = modelViewMatrix * vec4(p,1.0);
  gl_Position = projectionMatrix * mv;
  vTw = 0.9 + 0.1*sin(uTime*1.5 + aSeed*40.0);
  vB = aB;
  // Sur les sphères, les points s'éteignent en approchant du bord au lieu de s'y entasser.
  if (uSphere > 0.5) vB *= smoothstep(0.02, 0.42, dot(normalize(normalMatrix * position), normalize(-mv.xyz)));
  gl_PointSize = max(1.0, uSize * uPix * (0.6 + aB*0.9) / -mv.z);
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
  float a = 1.0 - smoothstep(0.32, 0.5, d);
  vec3 col = mix(uLow, uHigh, clamp(vB,0.0,1.0));
  gl_FragColor = vec4(col * (0.55 + vB*0.9) * vTw, a * uAlpha * (0.18 + vB*0.9));
}`;

function mountainHeight(x: number, z: number) {
  const r = Math.sqrt(x * x + z * z);
  const ang = Math.atan2(z, x);
  const cone = Math.exp(-r * r * 1.15) * 1.55;
  const crater =
    Math.exp(-Math.pow((r - 0.34 - 0.07 * Math.sin(ang * 3)) / 0.12, 2)) * 0.28;
  const pit = Math.exp(-r * r * 22) * 0.45;
  const ridges = 0.06 * Math.sin(ang * 7 + r * 6) * Math.exp(-r * 1.2);
  const noise =
    0.035 * Math.sin(x * 9.1 + z * 3.3) * Math.cos(z * 8.7 - x * 2.1);
  return cone + crater - pit + ridges + noise;
}

let MASK: Uint8Array | null = null;
function isLand(x: number, y: number, z: number) {
  if (!MASK) {
    const bin = atob(LAND_BITS);
    MASK = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) MASK[k] = bin.charCodeAt(k);
  }
  const lat = Math.asin(Math.max(-1, Math.min(1, y)));
  const lon = Math.atan2(-z, x);
  const px = Math.min(
    LAND_W - 1,
    Math.floor(((lon + Math.PI) / (2 * Math.PI)) * LAND_W),
  );
  const py = Math.min(
    LAND_H - 1,
    Math.floor(((Math.PI / 2 - lat) / Math.PI) * LAND_H),
  );
  const idx = py * LAND_W + px;
  return (MASK[idx >> 3] >> (idx & 7)) & 1;
}

function build(kind: SceneKind, small: boolean) {
  const pos: number[] = [];
  const b: number[] = [];
  const seed: number[] = [];
  if (kind === "mountain") {
    const N = small ? 340 : 560;
    const S = 3.4;
    const step = S / (N - 1);
    // Hauteurs calculées une seule fois sur la grille ; la pente vient des voisins (3 fois moins de calcul).
    const H = new Float32Array(N * N);
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++)
        H[i * N + j] = mountainHeight(
          (i / (N - 1) - 0.5) * S,
          (j / (N - 1) - 0.5) * S,
        );
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const y = H[i * N + j];
        if (y < 0.05 && Math.random() < 0.55) continue;
        const x = (i / (N - 1) - 0.5) * S + (Math.random() - 0.5) * 0.008;
        const z = (j / (N - 1) - 0.5) * S + (Math.random() - 0.5) * 0.008;
        const gx = (H[Math.min(N - 1, i + 1) * N + j] - y) / step;
        const gz = (H[i * N + Math.min(N - 1, j + 1)] - y) / step;
        const g = Math.hypot(gx, gz);
        const crest = Math.exp(-Math.pow((y - 1.56) / 0.1, 2));
        // Lumière rasante venue de la gauche : une face s'éclaire, l'autre reste dans l'ombre.
        const lit = Math.max(0, (gx * 0.62 + 0.72 - gz * 0.34) / Math.sqrt(1 + g * g));
        const fade = Math.exp(-Math.pow(Math.hypot(x, z) / 1.55, 4));
        const bright = Math.min(1, Math.max(0, (0.1 + lit * (0.2 + y * 0.46) + crest * 0.55) * fade));
        pos.push(x, y, z);
        b.push(bright * (0.7 + Math.random() * 0.3));
        seed.push(Math.random());
      }
    }
  } else {
    const N = kind === "globe" ? 62000 : 120000;
    const top = kind === "dome";
    for (let i = 0; i < N; i++) {
      const y = top ? 1 - i / (N - 1) : 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = i * 2.399963;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      const onLand = isLand(x, y, z) === 1;
      if (!onLand && i % 5 !== 0) continue;
      pos.push(x, y, z);
      b.push(onLand ? 0.75 + Math.random() * 0.25 : 0.06);
      seed.push(Math.random());
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("aB", new THREE.Float32BufferAttribute(b, 1));
  geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
  return geo;
}

const BODY_VERT = `
varying vec3 vN; varying vec3 vV;
void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
/** Corps du globe : opaque (il cache les points de derrière), avec un bord lumineux côté lumière. */
const BODY_FRAG = `
precision highp float; uniform vec3 uCore; uniform vec3 uRim; varying vec3 vN; varying vec3 vV;
void main(){ float f = pow(1.0 - max(0.0, dot(vN, vV)), 2.6); float l = 0.35 + 0.65 * smoothstep(-0.7, 0.9, dot(vN, normalize(vec3(-0.5, 0.75, 0.4)))); gl_FragColor = vec4(uCore + uRim * f * l, 1.0); }`;
/** Halo d'atmosphère, dessiné autour du globe. */
const HALO_FRAG = `
precision highp float; uniform vec3 uRim; uniform float uHalo; varying vec3 vN; varying vec3 vV;
void main(){ float d = abs(dot(vN, vV)); float l = 0.25 + 0.75 * smoothstep(-0.8, 0.9, dot(-vN, normalize(vec3(0.5, -0.75, 0.0)))); gl_FragColor = vec4(uRim, pow(smoothstep(0.0, 0.55, d), 2.6) * uHalo * l); }`;

/** Villes où un signal s'allume (latitude, longitude). */
const CITIES = [[45.76, 4.84], [48.86, 2.35], [51.5, -0.12], [40.4, -3.7], [41.9, 12.5], [52.5, 13.4], [40.7, -74], [45.5, -73.6], [19.4, -99.1], [-23.5, -46.6], [33.6, -7.6], [14.7, -17.4], [30, 31.2], [25.2, 55.3], [19, 72.8], [1.35, 103.8], [35.7, 139.7], [-33.9, 151.2]];

function makeStart(kind: SceneKind) {
  return (el: HTMLDivElement): (() => void) => {
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return () => {};
    }
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // Rendu très net : au moins 2 pixels par pixel d'écran (jusqu'à 3 sur les écrans Retina), plafonné vers la 4K.
    const dpr = window.devicePixelRatio || 1;
    const area = Math.max(1, el.clientWidth * el.clientHeight);
    const pix = Math.max(
      1,
      Math.min(Math.max(dpr, 2), 3, Math.sqrt(8_300_000 / area)),
    );
    renderer.setPixelRatio(pix);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      kind === "dome" ? 38 : 42,
      1,
      0.05,
      50,
    );
    const small = window.innerWidth < 760;
    const geo = build(kind, small);
    const colors = {
      mountain: [new THREE.Color("#2050ff"), new THREE.Color("#a9d0ff")],
      globe: [new THREE.Color("#3a5bd0"), new THREE.Color("#dbe9ff")],
      dome: [new THREE.Color("#5c86ff"), new THREE.Color("#ffffff")],
    }[kind];
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: {
          value:
            kind === "mountain"
              ? small
                ? 5
                : 4.2
              : kind === "globe"
                ? 4.5
                : 9,
        },
        uPix: { value: pix },
        uWave: { value: kind === "mountain" ? 0.6 : 0 },
        uLow: { value: colors[0] },
        uHigh: { value: colors[1] },
        uAlpha: { value: 1 },
        uSphere: { value: kind === "mountain" ? 0 : 1 },
      },
    });
    const pts = new THREE.Points(geo, mat);
    const group = new THREE.Group();
    group.add(pts);
    scene.add(group);

    // Globe et dôme : sphère pleine, halo et signaux.
    const extra: { dispose(): void }[] = [];
    const pings: { m: THREE.Mesh; k: number }[] = [];
    if (kind !== "mountain") {
      const R = kind === "dome" ? 3.2 : 1;
      const sphere = new THREE.SphereGeometry(R * 0.992, 96, 64);
      const body = new THREE.ShaderMaterial({
        vertexShader: BODY_VERT,
        fragmentShader: BODY_FRAG,
        uniforms: {
          uCore: { value: new THREE.Color(kind === "dome" ? "#0a1a66" : "#050a20").convertLinearToSRGB() },
          uRim: { value: new THREE.Color(kind === "dome" ? "#7fa6ff" : "#2f63ff").convertLinearToSRGB() },
        },
      });
      const core = new THREE.Mesh(sphere, body);
      core.renderOrder = -1;
      scene.add(core);
      const haloGeo = new THREE.SphereGeometry(R * 1.17, 96, 64);
      const halo = new THREE.ShaderMaterial({
        vertexShader: BODY_VERT,
        fragmentShader: HALO_FRAG,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uHalo: { value: kind === "dome" ? 0.4 : 0.6 }, uRim: { value: new THREE.Color(kind === "dome" ? "#9db9ff" : "#3a6bff").convertLinearToSRGB() } },
      });
      const haloMesh = new THREE.Mesh(haloGeo, halo);
      haloMesh.renderOrder = -2;
      scene.add(haloMesh);
      extra.push(sphere, body, haloGeo, halo);
      const ring = new THREE.RingGeometry(0.72, 1, 40);
      const dot = new THREE.CircleGeometry(0.0085 * R, 20);
      const dotMat = new THREE.MeshBasicMaterial({ color: "#ffffff" });
      extra.push(ring, dot, dotMat);
      CITIES.forEach(([la, lo], k) => {
        const a = (la * Math.PI) / 180;
        const o = (lo * Math.PI) / 180;
        const dir = new THREE.Vector3(Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o));
        const rm = new THREE.MeshBasicMaterial({ color: "#8fb2ff", transparent: true, opacity: 0, depthWrite: false });
        const m = new THREE.Mesh(ring, rm);
        const d = new THREE.Mesh(dot, dotMat);
        for (const x of [m, d]) {
          x.position.copy(dir).multiplyScalar(R * 1.006);
          x.lookAt(dir.clone().multiplyScalar(R * 2));
          group.add(x);
        }
        extra.push(rm);
        pings.push({ m, k });
      });
    }

    if (kind === "dome") {
      pts.scale.setScalar(3.2);
      camera.position.set(0, 2.1, 7.2);
      camera.lookAt(0, 1.9, 0);
    } else if (kind === "globe") {
      camera.position.set(0, 0, 3.4);
    }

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

    // Pas d'interaction : la scène tourne seule, en continu, à vitesse constante.
    if (kind === "mountain") {
      group.position.x = small ? 0.25 : 1.0;
      camera.position.set(0.9, 1.05, small ? 4.1 : 3.15);
      camera.lookAt(0.15, small ? 0.75 : 0.98, 0);
    }
    const clock = new THREE.Clock();
    // Qualité adaptative : si l'ordinateur n'arrive pas à suivre 60 images/s, la finesse baisse un peu
    // (jamais sous 1 pixel par pixel d'écran) ; elle remonte quand il y a de la marge.
    let cur = pix;
    let last = 0;
    let sum = 0;
    let n = 0;
    let good = 0;
    const setPix = (v: number) => {
      cur = v;
      renderer.setPixelRatio(cur);
      mat.uniforms.uPix.value = cur;
      resize();
    };
    const frame = (now: number) => {
      if (!visible) {
        last = 0;
        return;
      }
      if (last) {
        sum += Math.min(100, now - last);
        n++;
      }
      last = now;
      if (n >= 40) {
        const avg = sum / n;
        sum = n = 0;
        if (avg > 19 && cur > 1) {
          good = 0;
          setPix(Math.max(1, cur * 0.82));
        } else if (avg < 15.5 && cur < pix) {
          if (++good >= 3) {
            good = 0;
            setPix(Math.min(pix, cur * 1.1));
          }
        } else good = 0;
      }
      const t = clock.getElapsedTime();
      mat.uniforms.uTime.value = t;
      for (const { m, k } of pings) {
        const u = (t * 0.34 + k * 0.37) % 1;
        m.scale.setScalar((kind === "dome" ? 3.2 : 1) * (0.012 + u * 0.075));
        (m.material as THREE.MeshBasicMaterial).opacity = (1 - u) * (1 - u) * 0.95;
      }
      if (kind === "mountain") {
        group.rotation.y = 0.5 + t * 0.09;
        // La caméra prend de la hauteur quand on descend dans la page : le relief se découvre.
        const k = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
        camera.position.y += (1.05 + k * 1.25 - camera.position.y) * 0.08;
        camera.lookAt(0.15, small ? 0.75 : 0.98 - k * 0.25, 0);
      }
      else if (kind === "globe") {
        group.rotation.y = -1.45 + t * 0.07;
        group.rotation.x = 0.35;
      } else group.rotation.y = -1.75 + t * 0.03;
      renderer.render(scene, camera);
    };
    if (reduce) {
      frame(0);
      ro.disconnect();
    }
    else renderer.setAnimationLoop(frame);

    return () => {
      renderer.setAnimationLoop(null);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mat.dispose();
      extra.forEach((x) => x.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  };
}

/**
 * Scène WebGL de points lumineux (three.js) : montagne du héros, globe ou dôme du bas de page.
 * Tourne seule, sans interaction. Rendu seulement quand la scène est visible.
 */
export function PointsScene({
  kind,
  className,
}: {
  kind: SceneKind;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const start = makeStart(kind);
    let stop: (() => void) | null = null;
    // La scène n'est construite qu'à l'approche de l'écran : rien ne bloque le chargement de la page.
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || stop) return;
        near.disconnect();
        const go = () => {
          if (!stop) stop = start(el);
        };
        if ("requestIdleCallback" in window)
          window.requestIdleCallback(go, { timeout: 300 });
        else setTimeout(go, 0);
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(el);
    return () => {
      near.disconnect();
      stop?.();
      stop = () => {};
    };
  }, [kind]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
