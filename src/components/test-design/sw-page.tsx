"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PLANS } from "@/lib/config";
import { Chev, SxFooter, SxNav } from "@/components/sx/chrome";
import { METIERS } from "@/lib/metiers";
import { Count, Echo, Rise, Scramble, useInView } from "./fx";
import { PointsScene } from "./gl";
import { FAQ_FR } from "@/lib/home-seo";
import { TryDemo } from "@/components/sx/try-demo";

/* =================== Contenus (tout le texte produit est ici) =================== */

const STEPS_LIVE = [
  { t: "Avis reçu", d: "★★☆☆☆ · Julie M. · Coiffeur" },
  { t: "Réponse rédigée", d: "Ton : vous · signature Karim" },
  { t: "Envoyée sur WhatsApp", d: "06 •• •• 45 50" },
  { t: "Autorisée et publiée", d: "Fiche Google à jour" },
];


const PILLARS = [
  { k: "RÉDIGER", d: "Chaque avis reçoit une réponse écrite comme vous parlez, avec votre signature." },
  { k: "VALIDER", d: "Sur WhatsApp : Autoriser, Modifier le message ou Refuser. Rien ne part sans vous." },
  { k: "PUBLIER", d: "La réponse part sur votre fiche Google et votre note est suivie dans votre espace." },
];

const RANGES = { Semaine: 7, Mois: 30, Année: 12 } as const;
type Range = keyof typeof RANGES;

function series(n: number, seed: number, base: number, amp: number) {
  return Array.from({ length: n }, (_, i) => {
    const v = base + amp * (0.5 + 0.5 * Math.sin(i * 0.9 + seed)) * (0.6 + 0.4 * Math.sin(i * 2.3 + seed * 3));
    return Math.max(1, Math.round(v));
  });
}

const FEATURES = [
  { k: "01 · RÉPONSES DANS VOTRE TON", t: "Une voix qui vous ressemble", d: "Tu ou vous, formules, signature : la fiche de style est remplie à l'inscription." },
  { k: "02 · VALIDATION WHATSAPP", t: "Un geste, pas un logiciel", d: "Trois boutons sous chaque réponse. Une consigne suffit pour la réécrire." },
  { k: "03 · RATTRAPAGE", t: "L'historique traité en douceur", d: "Les anciens avis sans réponse sont repris, 10 par jour au maximum." },
  { k: "04 · COLLECTE", t: "Plus d'avis, sans tricher", d: "Un QR code au comptoir mène tout client vers votre fiche, sans filtre." },
];


const INTEG = [
  { n: "Google", d: "Accès gestionnaire à la fiche : lecture des avis et publication des réponses.", on: true },
  { n: "WhatsApp", d: "Chaque réponse arrive avec Autoriser, Modifier le message et Refuser.", on: true },
  { n: "Claude", d: "Rédige les réponses dans le style du commerce à partir de sa fiche de style.", on: true },
  { n: "Stripe", d: "Paiement de l'abonnement par carte, ou virement sur demande.", on: true },
  { n: "Maps", d: "Le lien Google Maps donné à l'inscription sert à retrouver la fiche.", on: true },
  { n: "QR", d: "Page de collecte et QR code à imprimer pour le comptoir.", on: true },
  { n: "Gmail", d: "Support et contact quand WhatsApp n'est pas disponible.", on: true },
  { n: "Vercel", d: "Héberge le site et l'espace client.", on: true },
];

const RULES = [
  { t: "Le patron valide chaque réponse", d: "Rien ne part sur Google sans un « Autoriser » sur WhatsApp.", line: 2 },
  { t: "10 réponses par jour au maximum", d: "L'historique est rattrapé sans inonder le téléphone.", line: 5 },
  { t: "Le ton du commerce, toujours", d: "Tutoiement, signature et formules viennent de la fiche de style.", line: 8 },
  { t: "L'accès Google se retire à tout moment", d: "Le rôle de gestionnaire est révocable par le commerçant.", line: 11 },
];

const CONFIG = `# ce qu'Evolutio fait seul, et ce qui attend le patron
publication:
  mode: validation_whatsapp
  boutons: [autoriser, modifier, refuser]
rattrapage:
  historique: true
  max_par_jour: 10
ton:
  tutoiement: false
  signature: "Karim"
acces_google:
  role: gestionnaire   # révocable
  mot_de_passe: jamais`;

const CASES = [
  { n: "Restaurant", m: 4, u: "min", l: "entre l'avis et la réponse proposée", q: "Plat excellent mais 40 minutes d'attente.", r: "Merci pour ce retour ! Désolés pour l'attente, on renforce l'équipe le samedi. Au plaisir de vous revoir." },
  { n: "Coiffeur", m: 3, u: "min", l: "entre l'avis et la réponse proposée", q: "Coupe top, mais retard au rendez-vous.", r: "Merci pour la coupe ! Désolé pour le retard, on revoit nos créneaux. À bientôt au salon, Karim." },
  { n: "Garage", m: 6, u: "min", l: "entre l'avis et la réponse proposée", q: "Réparation rapide, devis respecté.", r: "Merci pour votre confiance, c'est exactement ce qu'on cherche à faire. À votre service." },
  { n: "Boulangerie", m: 2, u: "min", l: "entre l'avis et la réponse proposée", q: "Super croissants, vendeuse un peu pressée.", r: "Merci beaucoup ! On transmet vos compliments et on prend note pour l'accueil." },
  { n: "Institut", m: 5, u: "min", l: "entre l'avis et la réponse proposée", q: "Soin très agréable, je reviendrai.", r: "Merci, ça nous fait très plaisir ! On vous attend pour le prochain soin." },
  { n: "Artisan", m: 5, u: "min", l: "entre l'avis et la réponse proposée", q: "Chantier propre et dans les temps.", r: "Merci pour ce retour, la propreté du chantier compte beaucoup pour nous. À bientôt." },
];

const FAQ = FAQ_FR;

const PLAN_LINES: Record<string, string[]> = {
  essentiel: ["1 établissement", "Réponses dans votre ton", "Validation sur WhatsApp", "QR code de collecte", "Espace de suivi"],
  pro: ["Tout Essentiel", "Rattrapage de l'historique", "Objectif mensuel d'avis", "Support prioritaire"],
  multi: ["Tout Pro", "Jusqu'à 5 établissements", "Un numéro WhatsApp par équipe", "Suivi groupé"],
};

/* =================== Petits éléments =================== */

function Tag({ text }: { text: string }) {
  return <Scramble text={text} className="sx-tag" />;
}


function Hatch() {
  return <div className="sx-hatch" aria-hidden="true" />;
}

/* =================== Blocs animés =================== */

function LiveCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  // L'animation ne tourne que tant que la carte est à l'écran.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % (STEPS_LIVE.length + 1)), 1300);
    return () => clearInterval(id);
  }, [inView]);
  return (
    <div ref={ref} className="sx-glass sx-live">
      <div className="sx-ch">
        <b>Validation en direct</b>
        <span className="sx-mono">JULIE-M · 15:37</span>
      </div>
      <ol>
        {STEPS_LIVE.map((s, i) => (
          <li key={s.t} className={i < step ? "done" : i === step ? "now" : ""}>
            <i />
            <div>
              <b>{s.t}</b>
              <span>{s.d}</span>
            </div>
            <em>{i < step ? "ok" : i === step ? "en cours" : ""}</em>
          </li>
        ))}
      </ol>
    </div>
  );
}

function DotChart() {
  const [range, setRange] = useState<Range>("Mois");
  const [hover, setHover] = useState<number | null>(null);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const n = RANGES[range];
  const cols = range === "Mois" ? 15 : range === "Année" ? 12 : 7;
  const done = useMemo(() => series(cols, n, 3, 6), [cols, n]);
  const wait = useMemo(() => series(cols, n + 2, 0, 2), [cols, n]);
  const ROWS = 10;
  const total = done.reduce((a, b) => a + b, 0) * (range === "Année" ? 40 : range === "Mois" ? 3 : 1);
  return (
    <div ref={ref} className={`sx-card sx-dotchart ${inView ? "in" : ""}`}>
      <div className="sx-ch">
        <b>Activité des avis</b>
      </div>
      <div className="sx-row-b">
        <div>
          <span className="sx-sub">Réponses publiées</span>
          <strong key={range}>
            <Count to={total} />
          </strong>
        </div>
        <div className="sx-seg" role="tablist" aria-label="Période">
          {(Object.keys(RANGES) as Range[]).map((r) => (
            <button key={r} role="tab" aria-selected={range === r} className={range === r ? "on" : ""} onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="sx-legend">
        <span>
          <i className="g" /> En attente
        </span>
        <span>
          <i className="b" /> Publiées
        </span>
      </div>
      <div className="sx-matrix" onMouseLeave={() => setHover(null)} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {done.map((h, c) => (
          <div key={`${range}-${c}`} className={`col ${hover === c ? "hv" : ""}`} onMouseEnter={() => setHover(c)}>
            {Array.from({ length: ROWS }, (_, r) => {
              const fromBottom = ROWS - 1 - r;
              const cls = fromBottom < h ? "b" : fromBottom < h + wait[c] ? "g" : "";
              return <i key={r} className={cls} style={{ transitionDelay: `${(c * 18 + fromBottom * 22) / 1000}s` }} />;
            })}
            {hover === c ? (
              <div className="tip">
                <b>
                  {range === "Semaine" ? ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"][c % 7] : range === "Mois" ? `${c * 2 + 1} déc.` : ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."][c]}
                </b>
                <span>
                  <i className="b" /> Publiées {h}
                </span>
                <span>
                  <i className="g" /> En attente {wait[c]}
                </span>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <p className="sx-cap">Chaque carré = une réponse. Exemple de démonstration.</p>
    </div>
  );
}

function AppFrame() {
  const [side, setSide] = useState(0);
  const items = ["Vue d'ensemble", "Avis", "WhatsApp", "QR code"];
  const reviews = [
    { s: 2, n: "Julie M.", t: "Coupe correcte, mais attente trop longue.", st: "À valider", tone: "warn" },
    { s: 5, n: "Thomas", t: "Toujours aussi bien, merci Karim !", st: "Publiée", tone: "ok" },
    { s: 4, n: "Nadia", t: "Très bon accueil, un peu cher.", st: "Publiée", tone: "ok" },
  ];
  return (
    <div className="sx-app">
      <aside>
        <div className="brand">
          <span className="lg">e</span>
          <div>
            <b>Salon Karim</b>
            <span>Villeurbanne</span>
          </div>
        </div>
        {items.map((s, i) => (
          <button key={s} className={side === i ? "on" : ""} onClick={() => setSide(i)}>
            <i />
            {s}
            {i === 2 ? <em>1</em> : null}
          </button>
        ))}
      </aside>
      <div className="main">
        <h4>Votre fiche Google</h4>
        <div className="kpi3">
          {[
            { k: "Note Google", v: 4.6, d: 1, p: 92, tone: "b" },
            { k: "Avis répondus", v: 100, suf: " %", p: 100, tone: "b" },
            { k: "À valider sur WhatsApp", v: 1, p: 10, tone: "r" },
          ].map((k) => (
            <div key={k.k}>
              <span className="sx-sub">{k.k}</span>
              <strong>
                <Count to={k.v} decimals={k.d ?? 0} suffix={k.suf ?? ""} />
              </strong>
              <div className={`kbar ${k.tone}`}>
                <i style={{ width: `${k.p}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="panel">
          <div className="ph">
            <span>Derniers avis</span>
          </div>
          <ul className="rv">
            {reviews.map((r) => (
              <li key={r.n}>
                <span className="stars">{"★".repeat(r.s)}<span>{"★".repeat(5 - r.s)}</span></span>
                <div>
                  <b>{r.n}</b>
                  <span>{r.t}</span>
                </div>
                <em className={r.tone}>{r.st}</em>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Integrations() {
  const [focus, setFocus] = useState(1);
  const cur = INTEG[focus];
  return (
    <div className="sx-int-wrap">
      <div className="sx-int" style={{ gridTemplateColumns: `repeat(${INTEG.length}, 1fr)` }} onMouseLeave={() => undefined}>
        {INTEG.map((c, i) => (
          <button key={c.n} className={`ic ${i === focus ? "center" : ""}`} onMouseEnter={() => setFocus(i)} onFocus={() => setFocus(i)} onClick={() => setFocus(i)} aria-pressed={i === focus}>
            <span>{c.n}</span>
            <b className="st" />
          </button>
        ))}
      </div>
      <p className="sx-int-cap" aria-live="polite">
        <b>{cur.n}</b> · <span className="ok">Connecté</span> · {cur.d}
      </p>
    </div>
  );
}

function Guardrails() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const shown = CONFIG.split("\n");
  return (
    <div className="sx-guard">
      <ol>
        {RULES.map((r, i) => (
          <li key={r.t}>
            <button
              className={active === i ? "on" : ""}
              onClick={() => setActive(i)}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <b>{r.t}</b>
                <span>{r.d}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="sx-code sx-glass">
        <div className="sx-ch">
          <span className="sx-mono">fiche-de-style.yml</span>
          <button
            className="cp"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(CONFIG);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              } catch {}
            }}
          >
            {copied ? "Copié ✓" : "Copier"}
          </button>
        </div>
        <pre>
          {shown.map((l, i) => (
            <span key={i} className={i === RULES[active].line || i === RULES[active].line + 1 ? "hl" : ""}>
              <em>{i + 1}</em>
              {l}
              {"\n"}
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}

function Cases() {
  const [i, setI] = useState(0);
  const c = CASES[i];
  return (
    <div className="sx-cases">
      <div className="sel" role="tablist" aria-label="Métier">
        {CASES.map((x, k) => (
          <button
            key={x.n}
            role="tab"
            aria-selected={k === i}
            className={k === i ? "on" : ""}
            onClick={() => setI(k)}
          >
            <span className="lg">{x.n.slice(0, 1)}</span>
            {x.n}
          </button>
        ))}
      </div>
      <div className="body" key={i}>
        <div className="metric">
          <span className="sx-mono">
            {String(i + 1).padStart(2, "0")} / {String(CASES.length).padStart(2, "0")}
          </span>
          <strong>
            <Count to={c.m} />
            <small>{c.u}</small>
          </strong>
          <span className="sx-sub">objectif {c.l}</span>
        </div>
        <blockquote>
          <span className="sx-mono">AVIS CLIENT</span>
          <p className="q">« {c.q} »</p>
          <span className="sx-mono">RÉPONSE PROPOSÉE SUR WHATSAPP</span>
          <p className="r">{c.r}</p>
        </blockquote>
      </div>
      <p className="sx-cap">Exemples illustratifs par métier, pas des témoignages clients.</p>
    </div>
  );
}

function PriceRamp() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [wrap, inView] = useInView<HTMLDivElement>(0.3);
  useEffect(() => {
    const c = ref.current;
    if (!c || !inView) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = c.clientWidth;
    const h = c.clientHeight;
    c.width = w * dpr;
    c.height = h * dpr;
    ctx.scale(dpr, dpr);
    const S = 5;
    let raf = 0;
    const t0 = performance.now();
    const draw = (t: number) => {
      const k = Math.min(1, (t - t0) / 1600);
      ctx.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x += S) {
        const u = x / w;
        const curve = 0.12 + Math.pow(u, 2.1) * 0.88;
        const top = h - curve * h * Math.min(1, k * 1.3 - u * 0.3 + 0.3);
        for (let y = h - S; y >= Math.max(0, top); y -= S) {
          const third = u < 1 / 3 ? 0 : u < 2 / 3 ? 1 : 2;
          const a = 0.35 + 0.65 * ((h - y) / h);
          ctx.fillStyle = third === 0 ? `rgba(150,160,190,${a * 0.55})` : third === 1 ? `rgba(40,100,255,${a})` : `rgba(235,240,255,${a})`;
          ctx.fillRect(x, y, S - 1.6, S - 1.6);
        }
      }
      if (k < 1) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  return (
    <div ref={wrap} className="sx-ramp">
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}

function Faq() {
  const cats = ["Tout", "Produit", "Mise en route", "Sécurité", "Tarifs"];
  const [cat, setCat] = useState("Tout");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const list = FAQ.filter((f) => (cat === "Tout" || f.c === cat) && (f.q + f.a).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="sx-faq">
      <div className="l">
        <Tag text="FAQ" />
        <Echo text="Vos questions, répondues." />
        <p className="sx-p">Cherchez ou parcourez par thème. Si la réponse n&apos;y est pas, on vous répond sur WhatsApp.</p>
        <label className="sx-search">
          <span aria-hidden="true">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une question" aria-label="Rechercher une question" />
        </label>
        <span className="sx-mono">
          {list.length} question{list.length > 1 ? "s" : ""}
        </span>
      </div>
      <div className="r">
        <div className="tabs" role="tablist" aria-label="Thème">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "on" : ""} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        {list.map((f, i) => (
          <div key={f.q} className={`it ${open === i ? "open" : ""}`}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
              {f.q}
              <span className="pl" aria-hidden="true" />
            </button>
            <div className="ans">
              <p>{f.a}</p>
            </div>
          </div>
        ))}
        {list.length === 0 ? <p className="sx-p">Aucune question ne correspond.</p> : null}
      </div>
    </div>
  );
}

/* =================== Page =================== */

export function SwPage() {
  // Barre de progression mise à jour directement (sans faire recalculer toute la page à chaque défilement).
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ticking = false;
    const draw = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const on = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(draw);
      }
    };
    draw();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const plans = Object.values(PLANS);

  return (
    <div className="sx">
      <div ref={bar} className="sx-progress" style={{ transform: "scaleX(0)" }} aria-hidden="true" />

      <SxNav home />

      {/* 1 · Héros */}
      <section className="sx-hero">
        <PointsScene kind="mountain" className="sx-gl" />
        <div className="sx-w hero-in">
          <div className="sx-new">
            <span>PROGRAMME FONDATEURS</span>
            <b>20 commerces par ville, pas plus</b>
          </div>
          <h1 className="sx-h1">
            <span className="ln">
              <span>Répondez à vos avis Google</span>
            </span>
            <span className="ln">
              <span>Depuis WhatsApp</span>
            </span>
          </h1>
          <p className="sx-hl">
            Evolutio rédige la réponse à chaque avis Google dans votre ton et vous l&apos;envoie sur WhatsApp. Un geste pour valider, rien à installer.
          </p>
          <div className="ctas">
            <Link href="/commencer" className="sx-btn blue" data-mag>
              DEMANDER MON ACCÈS <Chev />
            </Link>
            <Link href="/outil" className="sx-btn white" data-mag>
              VOIR L&apos;OUTIL
            </Link>
          </div>
        </div>
        <div className="sx-scrollhint" aria-hidden="true">
          <i />
        </div>
      </section>

      <main className="sx-frame">
        {/* Manifeste */}
        <section className="sx-sec sx-manif">
          <div className="sx-w">
            <Tag text="MANIFESTE" />
            <Rise>
              <p className="sx-manif-q">
                Vous faites votre métier.
                <br />
                <span>On s&apos;occupe de ce qu&apos;on dit de vous.</span>
              </p>
              <p className="sx-p">
                Le boulanger se lève à 4 h, la coiffeuse enchaîne quinze clientes, le garagiste a les mains dans le moteur. Une réputation ne devrait pas dépendre du temps passé derrière un écran. Le patron reste le patron : rien ne part sans son accord.
              </p>
              <Link href="/manifeste" className="sx-link-arrow">
                Lire le manifeste <Chev />
              </Link>
            </Rise>
          </div>
        </section>

        <Hatch />

        {/* 2 · Mission + télémétrie */}
        <section className="sx-sec sx-about">
          <div className="sx-w two">
            <div>
              <Tag text="À PROPOS · EVOLUTIO" />
              <Echo text="Une réponse à chaque avis, avant que le client doute" />
              <Rise>
                <p className="sx-p">
                  Les clients lisent les avis, et surtout la façon dont le commerçant y répond. Un avis laissé sans réponse donne l&apos;impression que personne n&apos;écoute.
                </p>
                <p className="sx-p">
                  Evolutio s&apos;occupe de l&apos;écriture. Le patron garde le dernier mot, depuis WhatsApp, entre deux clients.
                </p>
              </Rise>
              <Rise delay={0.15} className="sx-pillars">
                {PILLARS.map((p) => (
                  <div key={p.k}>
                    <Scramble text={p.k} className="sx-mono w" />
                    <p>{p.d}</p>
                  </div>
                ))}
              </Rise>
            </div>
            <div className="viz">
              <PointsScene kind="globe" className="sx-globe" />
              <Rise delay={0.1} className="float a">
                <LiveCard />
              </Rise>
            </div>
          </div>
        </section>

        <Hatch />

        {/* 3 · Plateforme */}
        <section className="sx-sec sx-plat">
          <div className="sx-w">
            <div className="grid-a">
              <div className="cell big">
                <Tag text="PLATEFORME" />
                <Echo text="Un seul outil, du premier avis à la réponse publiée" />
                <Rise>
                  <p className="sx-p">Rédaction, validation et publication travaillent ensemble : un avis traité une fois est traité partout, sans ressaisie.</p>
                  <div className="sx-metiers">
                    {METIERS.map((m) => (
                      <Link key={m.slug} href={`/pour/${m.slug}`}>
                        {m.name}
                      </Link>
                    ))}
                  </div>
                </Rise>
              </div>
              <div className="cell chart">
                <DotChart />
              </div>
            </div>
            <div className="grid-b">
              {FEATURES.map((f, i) => (
                <Rise key={f.k} delay={i * 0.06} className="f">
                  <span className="sx-mono blue">{f.k}</span>
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                </Rise>
              ))}
            </div>
          </div>
        </section>

        <Hatch />

        {/* 4 · Espace client */}
        <section className="sx-sec sx-dash">
          <div className="sx-w">
            <div className="head">
              <Tag text="ESPACE CLIENT" />
              <Echo text="Toute votre fiche, classée par priorité" />
              <Rise>
                <p className="sx-p c">Chaque avis, chaque réponse et chaque validation au même endroit, avec ce qu&apos;il reste à faire en premier.</p>
              </Rise>
            </div>
            <Rise className="sx-app-wrap">
              <AppFrame />
            </Rise>
            <div className="sx-ctabar">
              <span>Voyez votre propre fiche classée dès la première semaine.</span>
              <Link href="/espace/demo" className="sx-btn blue" data-mag>
                OUVRIR LA DÉMO <Chev />
              </Link>
            </div>
          </div>
        </section>

        <Hatch />

        {/* Démo utilisable */}
        <section className="sx-sec sx-trysec" id="demo">
          <div className="sx-w">
            <div className="head">
              <Tag text="ESSAYEZ" />
              <Echo text="Testez l'outil avec un vrai avis." />
              <Rise>
                <p className="sx-p c">Choisissez une note, écrivez ou prenez un exemple d&apos;avis : la réponse arrive comme sur WhatsApp. Rien n&apos;est publié, c&apos;est une démo.</p>
              </Rise>
            </div>
            <TryDemo lang="fr" />
          </div>
        </section>

        <Hatch />

        {/* 5 · Intégrations */}
        <section className="sx-sec sx-integ">
          <div className="sx-w c">
            <Tag text="INTÉGRATIONS" />
            <Echo text="Branché sur ce que vous utilisez déjà." />
            <Rise>
              <p className="sx-p c">Evolutio lit vos avis Google et vous parle sur WhatsApp, dans les limites que vous fixez. Survolez une brique pour voir ce qu&apos;il en fait.</p>
            </Rise>
            <Integrations />
            <Link href="/commencer" className="sx-btn blue" data-mag>
              CONNECTER MA FICHE <Chev />
            </Link>
          </div>
        </section>

        <Hatch />

        {/* 6 · Garde-fous */}
        <section className="sx-sec sx-rules">
          <div className="sx-w">
            <div className="head">
              <Tag text="GARDE-FOUS" />
              <Echo text="Vous décidez de ce qu'Evolutio fait seul" />
              <Rise>
                <p className="sx-p c">Une fiche de style fixe ce qui part seul, ce qui attend votre accord et ce qui n&apos;est jamais touché. Vous la relisez et la modifiez quand vous voulez.</p>
              </Rise>
            </div>
            <Guardrails />
          </div>
        </section>

        <Hatch />

        {/* 7 · Exemples */}
        <section className="sx-sec sx-proof">
          <div className="sx-w">
            <div className="head">
              <Tag text="EXEMPLES" />
              <Echo text="Six métiers, et la réponse que chacun reçoit" />
              <Rise>
                <p className="sx-p c">Choisissez un métier pour voir un avis type et la réponse proposée.</p>
              </Rise>
            </div>
            <Cases />
          </div>
        </section>

        <Hatch />

        {/* Programme fondateurs */}
        <section className="sx-sec sx-founders" id="fondateurs">
          <div className="sx-w">
            <div className="head">
              <Tag text="PROGRAMME FONDATEURS" />
              <Echo text="Vingt commerces par ville. Pas un de plus." />
              <Rise>
                <p className="sx-p c">
                  Evolutio ouvre ville par ville. Nous limitons chaque ville à 20 commerces pour suivre chacun de près et écrire des réponses dignes de votre maison.
                </p>
              </Rise>
            </div>
            <div className="sx-fd-grid">
              <Rise className="sx-fd">
                <span className="sx-mono blue">01 · SUR DOSSIER</span>
                <h3>Une demande, pas une inscription</h3>
                <p>Vous nous dites qui vous êtes et où vous en êtes sur Google. Nous revenons vers vous sous 48 h.</p>
              </Rise>
              <Rise delay={0.08} className="sx-fd">
                <span className="sx-mono blue">02 · EN DIRECT</span>
                <h3>Suivi par les fondateurs</h3>
                <p>Pas de standard : Loris et Arthur règlent votre ton et vos premières réponses avec vous, sur WhatsApp.</p>
              </Rise>
              <Rise delay={0.16} className="sx-fd">
                <span className="sx-mono blue">03 · CO-CONSTRUIT</span>
                <h3>Votre avis façonne l&apos;outil</h3>
                <p>Les premiers commerces orientent les prochaines fonctions. Vous êtes là depuis le début, et ça compte.</p>
              </Rise>
            </div>
            <Rise className="sx-fd-story">
              <div>
                <span className="sx-mono">FONDÉ À LYON</span>
                <p>
                  Deux étudiants lyonnais, Loris et Arthur, qui ont vu les commerces de leur quartier se faire noter sur Google sans jamais avoir le temps de répondre. Evolutio est né de là.
                </p>
              </div>
              <Link href="/commencer" className="sx-btn blue" data-mag>
                DEMANDER MON ACCÈS <Chev />
              </Link>
            </Rise>
          </div>
        </section>

        <Hatch />

        {/* 8 · Tarifs */}
        <section className="sx-sec sx-price" id="tarifs">
          <div className="sx-w">
            <div className="ph">
              <div>
                <Tag text="TARIFS" />
                <Echo text="Payez des réponses, pas des promesses." />
              </div>
              <Rise>
                <p className="sx-p">Un abonnement par établissement, sans engagement. Vos 10 premiers avis sans réponse sont offerts, sans carte bancaire.</p>
              </Rise>
            </div>
            <PriceRamp />
            <div className="plans">
              {plans.map((p, i) => (
                <Rise key={p.id} delay={i * 0.1} className={`pl ${p.id === "pro" ? "hot" : ""}`}>
                  <div className="pt">
                    <h3>{p.name}</h3>
                    {p.id === "pro" ? <span className="sx-mono badge">RECOMMANDÉ</span> : null}
                  </div>
                  <span className="sx-sub">{p.maxLocations > 1 ? `Jusqu'à ${p.maxLocations} établissements` : "Pour un établissement"}</span>
                  <strong className="pr">
                    <Count to={p.priceEur} /> €<small> HT / mois</small>
                  </strong>
                  <Link href="/commencer" className={`sx-btn ${p.id === "pro" ? "blue" : "white"}`} data-mag>
                    COMMENCER <Chev />
                  </Link>
                  <ul>
                    {(PLAN_LINES[p.id] ?? []).map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Rise>
              ))}
            </div>
            <p className="sx-foot-line sx-mono">TOUTES LES FORMULES · 10 AVIS OFFERTS · VALIDATION WHATSAPP · RÉSILIABLE PAR MESSAGE</p>
          </div>
        </section>

        <Hatch />

        {/* 9 · FAQ */}
        <section className="sx-sec">
          <div className="sx-w">
            <Faq />
          </div>
        </section>
      </main>

      {/* 10 · Bandeau final + pied de page */}
      <section className="sx-final">
        <div className="sx-w c">
          <Tag text="COMMENCER" />
          <Echo text="Mettez Evolutio sur vos avis Google." />
          <div className="ctas">
            <Link href="/commencer" className="sx-btn blue" data-mag>
              DEMANDER MON ACCÈS <Chev />
            </Link>
            <Link href="/audit" className="sx-btn white" data-mag>
              AUDITER MA FICHE
            </Link>
          </div>
        </div>
        <PointsScene kind="dome" className="sx-dome" />
      </section>
      <SxFooter home />
    </div>
  );
}
