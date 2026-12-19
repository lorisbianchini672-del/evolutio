"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PLANS } from "@/lib/config";
import { METIERS } from "@/lib/metiers";
import { Count, Echo, Rise, Scramble, useInView, useMagnet } from "./fx";
import { PointsScene } from "./gl";

/* =================== Contenus (tout le texte produit est ici) =================== */

const STEPS_LIVE = [
  { t: "Avis reçu", d: "★★☆☆☆ · Julie M. · Coiffeur" },
  { t: "Réponse rédigée", d: "Ton : vous · signature Karim" },
  { t: "Envoyée sur WhatsApp", d: "06 •• •• 45 50" },
  { t: "Autorisée et publiée", d: "Fiche Google à jour" },
];

const LOG_POOL = [
  "avis 5★ reçu · Le Comptoir · restaurant",
  "réponse rédigée · ton tu · 212 caractères",
  "whatsapp envoyé · 3 boutons",
  "patron : « ajoute qu'on offre le café »",
  "nouvelle proposition envoyée",
  "autorisé · réponse publiée sur Google",
  "avis 2★ reçu · Garage Martin",
  "contact proposé au client mécontent",
  "rattrapage historique · 7/10 aujourd'hui",
  "QR code scanné · nouvel avis 5★",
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

const SIDEBAR = ["Vue d'ensemble", "Avis", "File WhatsApp", "Réponses publiées", "QR code", "Fiche de style", "Réglages"];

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
  { t: "Les avis négatifs ont une porte de sortie", d: "Un contact est proposé au client mécontent.", line: 10 },
  { t: "L'accès Google se retire à tout moment", d: "Le rôle de gestionnaire est révocable par le commerçant.", line: 13 },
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
avis_negatifs:
  proposer_contact: "06 •• •• •• ••"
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

const FAQ = [
  { c: "Produit", q: "Que fait Evolutio tout seul ?", a: "Il lit vos nouveaux avis et rédige une réponse dans votre ton. La publication attend toujours votre accord sur WhatsApp." },
  { c: "Produit", q: "Puis-je modifier une réponse ?", a: "Oui. Touchez « Modifier le message » et écrivez ce que vous voulez changer : une nouvelle proposition arrive." },
  { c: "Mise en route", q: "Faut-il installer quelque chose ?", a: "Non. Vous nous ajoutez comme gestionnaire de votre fiche Google et vous donnez un numéro WhatsApp." },
  { c: "Mise en route", q: "Combien de temps pour démarrer ?", a: "Deux minutes pour l'inscription, puis l'ajout du gestionnaire depuis votre téléphone." },
  { c: "Sécurité", q: "Avez-vous mon mot de passe Google ?", a: "Non. Le rôle de gestionnaire ne donne pas accès à votre compte et se retire quand vous voulez." },
  { c: "Sécurité", q: "Triez-vous les clients ?", a: "Non. Google l'interdit : chaque client reçoit le même lien vers votre fiche." },
  { c: "Tarifs", q: "L'essai est-il gratuit ?", a: "Oui : vos 10 premiers avis sans réponse sont traités gratuitement, sans carte bancaire." },
  { c: "Tarifs", q: "Puis-je arrêter quand je veux ?", a: "Oui, sans engagement : un message WhatsApp ou un e-mail suffit." },
];

const PLAN_LINES: Record<string, string[]> = {
  essentiel: ["1 établissement", "Réponses dans votre ton", "Validation sur WhatsApp", "QR code de collecte", "Espace de suivi"],
  pro: ["Tout Essentiel", "Rattrapage de l'historique", "Objectif mensuel d'avis", "Support prioritaire"],
  multi: ["Tout Pro", "Jusqu'à 5 établissements", "Un numéro WhatsApp par équipe", "Suivi groupé"],
};

/* =================== Petits éléments =================== */

function Tag({ text }: { text: string }) {
  return <Scramble text={text} className="sx-tag" />;
}

function Chev() {
  return (
    <span className="sx-chev" aria-hidden="true">
      <i>›</i>
      <i>›</i>
      <i>›</i>
    </span>
  );
}

function Hatch() {
  return <div className="sx-hatch" aria-hidden="true" />;
}

/* =================== Blocs animés =================== */

function LiveCard() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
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

function LogCard() {
  const [lines, setLines] = useState<{ t: string; m: string; k: number }[]>([]);
  useEffect(() => {
    let k = 0;
    const push = () => {
      const d = new Date();
      const t = d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      setLines((l) => [{ t, m: LOG_POOL[k % LOG_POOL.length], k: k++ }, ...l].slice(0, 5));
    };
    push();
    const id = setInterval(push, 1700);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="sx-glass sx-log">
      <div className="sx-ch">
        <b>Flux d&apos;événements</b>
        <span className="sx-mono">TOUS LES COMMERCES</span>
      </div>
      <ul>
        {lines.map((l) => (
          <li key={l.k}>
            <span>{l.t}</span>
            {l.m}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DotChart() {
  const [range, setRange] = useState<Range>("Mois");
  const [hover, setHover] = useState<number | null>(null);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const n = RANGES[range];
  const cols = range === "Mois" ? 30 : range === "Année" ? 24 : 14;
  const done = useMemo(() => series(cols, n, 4, 11), [cols, n]);
  const wait = useMemo(() => series(cols, n + 2, 0, 3), [cols, n]);
  const ROWS = 16;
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
                  {range === "Semaine" ? ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"][c % 7] : range === "Mois" ? `${c + 1} déc.` : `Période ${c + 1}`}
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
      <p className="sx-cap">Chaque carré correspond à une réponse. Bleu : publiée, gris : en attente de validation. Données de démonstration.</p>
    </div>
  );
}

function ValidChart() {
  const [range, setRange] = useState<"Semaine" | "Mois" | "Année">("Semaine");
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const n = range === "Semaine" ? 28 : range === "Mois" ? 30 : 36;
  const a = useMemo(() => series(n, n * 0.3, 4, 14), [n]);
  const m = useMemo(() => series(n, n * 0.7 + 1, 1, 6), [n]);
  const mx = Math.max(...a.map((v, i) => v + m[i]));
  return (
    <div ref={ref} className={`sx-card sx-valid ${inView ? "in" : ""}`}>
      <div className="sx-ch">
        <b>Validations</b>
      </div>
      <div className="sx-seg wide" role="tablist" aria-label="Période">
        {(["Semaine", "Mois", "Année"] as const).map((r) => (
          <button key={r} role="tab" aria-selected={range === r} className={range === r ? "on" : ""} onClick={() => setRange(r)}>
            {r}
          </button>
        ))}
      </div>
      <div className="sx-two">
        <div>
          <span className="sx-sub">
            <i className="b" /> Autorisées
          </span>
          <strong>
            <Count key={`a${range}`} to={a.reduce((x, y) => x + y, 0)} />
          </strong>
        </div>
        <div>
          <span className="sx-sub">
            <i className="r" /> Modifiées
          </span>
          <strong>
            <Count key={`m${range}`} to={m.reduce((x, y) => x + y, 0)} />
          </strong>
        </div>
      </div>
      <div className="sx-stack">
        {a.map((v, i) => (
          <div key={`${range}-${i}`} className="c" style={{ transitionDelay: `${i * 0.02}s` }}>
            <i className="r" style={{ height: `${(m[i] / mx) * 100}%` }} />
            <i className="b" style={{ height: `${(v / mx) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="sx-insight">
        <b>À retenir</b>
        <span>Les modifications demandées baissent quand la fiche de style s&apos;affine.</span>
      </div>
    </div>
  );
}

function Barcode() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const bars = useMemo(
    () =>
      Array.from({ length: 150 }, (_, i) => {
        const h = 30 + 60 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11)) + (i % 17 === 0 ? 30 : 0);
        const tone = i > 62 && i < 104 ? "r" : "b";
        return { h: Math.min(100, h), tone };
      }),
    [],
  );
  return (
    <div ref={ref} className={`sx-barcode ${inView ? "in" : ""}`}>
      {bars.map((b, i) => (
        <i key={i} className={b.tone} style={{ height: `${b.h}%`, transitionDelay: `${i * 0.006}s` }} />
      ))}
      <span className="mk" style={{ left: "41%" }}>
        À traiter
      </span>
    </div>
  );
}

function Gauge({ value, max }: { value: number; max: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const L = Math.PI * 70;
  return (
    <div ref={ref} className="sx-gauge">
      <svg viewBox="0 0 180 100" aria-hidden="true">
        <path d="M20 90 A70 70 0 0 1 160 90" className="bg" />
        <path d="M20 90 A70 70 0 0 1 160 90" className="fg" style={{ strokeDasharray: L, strokeDashoffset: inView ? L * (1 - value / max) : L }} />
      </svg>
      <b>
        {value}/{max}
      </b>
    </div>
  );
}

function Graph() {
  const nodes = [
    { x: 20, y: 30, t: "Avis 1★" },
    { x: 150, y: 30, t: "Brouillon" },
    { x: 280, y: 30, t: "WhatsApp" },
    { x: 20, y: 100, t: "Avis 4★" },
    { x: 150, y: 100, t: "Brouillon" },
    { x: 280, y: 100, t: "Modifier" },
    { x: 410, y: 65, t: "Publié" },
    { x: 20, y: 170, t: "QR code" },
    { x: 150, y: 170, t: "Avis 5★" },
    { x: 280, y: 170, t: "Autoriser" },
  ];
  const links = [
    [0, 1],
    [1, 2],
    [2, 6],
    [3, 4],
    [4, 5],
    [5, 4],
    [5, 6],
    [7, 8],
    [8, 9],
    [9, 6],
  ];
  return (
    <svg className="sx-graph" viewBox="0 0 520 210" aria-label="Chemin des avis jusqu'à la publication">
      {links.map(([a, b], i) => {
        const A = nodes[a];
        const B = nodes[b];
        const x1 = A.x + 90;
        const y1 = A.y + 13;
        const x2 = B.x;
        const y2 = B.y + 13;
        const mx = (x1 + x2) / 2;
        const d = a === 5 && b === 4 ? `M${A.x} ${A.y + 26} C ${A.x - 20} ${A.y + 50}, ${B.x + 110} ${B.y + 50}, ${B.x + 90} ${B.y + 26}` : `M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
        return (
          <g key={i}>
            <path d={d} className="ln" />
            <path d={d} className="fl" style={{ animationDelay: `${i * 0.35}s` }} />
          </g>
        );
      })}
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x} ${n.y})`} className={n.t === "Publié" ? "nd end" : "nd"}>
          <rect width="90" height="26" rx="6" />
          <circle cx="12" cy="13" r="3" />
          <text x="22" y="17">
            {n.t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function AppFrame() {
  const [side, setSide] = useState(0);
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
        {SIDEBAR.map((s, i) => (
          <button key={s} className={side === i ? "on" : ""} onClick={() => setSide(i)}>
            <i />
            {s}
            {i === 2 ? <em>2</em> : null}
          </button>
        ))}
        <div className="agents">
          <span className="sx-mono">ÉTAT</span>
          <p>
            <i className="ok" /> Google connecté
          </p>
          <p>
            <i className="ok" /> WhatsApp actif
          </p>
          <p>
            <i className="warn" /> 2 réponses en attente
          </p>
        </div>
      </aside>
      <div className="main">
        <div className="top">
          <span>Mon espace · {SIDEBAR[side]}</span>
          <div className="search">Rechercher un avis…</div>
        </div>
        <h4>Votre fiche</h4>
        <div className="kpi3">
          {[
            { k: "Avis répondus", v: 184, p: 100, tone: "b" },
            { k: "Note Google", v: 4.6, p: 92, tone: "b", d: 1 },
            { k: "À valider", v: 2, p: 18, tone: "r" },
          ].map((k) => (
            <div key={k.k}>
              <span className="sx-sub">{k.k}</span>
              <strong>
                <Count to={k.v} decimals={k.d ?? 0} />
              </strong>
              <div className={`kbar ${k.tone}`}>
                <i style={{ width: `${k.p}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="panel">
          <div className="ph">
            <span>Avis des 150 derniers jours</span>
            <span className="sx-mono">BLEU · RÉPONDU   ROUGE · À TRAITER</span>
          </div>
          <Barcode />
        </div>
        <div className="row2">
          <div className="panel">
            <div className="ph">
              <span>Mise en route</span>
            </div>
            <Gauge value={3} max={5} />
            <ul className="todo">
              <li className="ok">Inscription</li>
              <li className="ok">Accès gestionnaire</li>
              <li className="ok">WhatsApp vérifié</li>
              <li>Fiche de style relue</li>
              <li>QR code imprimé</li>
            </ul>
          </div>
          <div className="panel">
            <div className="ph">
              <span>Chemin des avis</span>
              <span className="sx-mono">EN DIRECT</span>
            </div>
            <Graph />
          </div>
        </div>
      </div>
    </div>
  );
}

function Integrations() {
  const COLS = 11;
  const ROWS = 3;
  const cells = useMemo(() => {
    const out: { n: string; d: string; on: boolean }[] = [];
    const total = COLS * ROWS;
    const start = COLS + Math.floor((COLS - INTEG.length) / 2);
    for (let i = 0; i < total; i++) {
      const k = i - start;
      out.push(k >= 0 && k < INTEG.length ? INTEG[k] : { n: "", d: "", on: false });
    }
    return out;
  }, []);
  const first = COLS + Math.floor((COLS - INTEG.length) / 2);
  const [focus, setFocus] = useState(first + 1);
  const gridRef = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const g = gridRef.current;
    if (!g) return;
    const r = g.getBoundingClientRect();
    const col = Math.min(COLS - 2, Math.max(1, Math.floor(((e.clientX - r.left) / r.width) * COLS)));
    const row = Math.min(ROWS - 1, Math.max(0, Math.floor(((e.clientY - r.top) / r.height) * ROWS)));
    setFocus(row * COLS + col);
  };
  const fRow = Math.floor(focus / COLS);
  const fCol = focus % COLS;
  const cur = cells[focus];
  return (
    <div className="sx-int-wrap">
      <span className="sx-pillb">
        <i /> {INTEG.length} briques connectées
      </span>
      <div className="sx-int" ref={gridRef} onPointerMove={onMove} style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
        {cells.map((c, i) => {
          const r = Math.floor(i / COLS);
          const inLens = r === fRow && Math.abs((i % COLS) - fCol) <= 1;
          return (
            <button
              key={i}
              className={`ic ${c.n ? "real" : ""} ${inLens ? "lens" : ""} ${i === focus ? "center" : ""}`}
              onFocus={() => setFocus(Math.min(Math.max(i, r * COLS + 1), r * COLS + COLS - 2))}
              aria-label={c.n || "Bientôt"}
              tabIndex={c.n ? 0 : -1}
            >
              <span>{c.n ? c.n.slice(0, 2) : "·"}</span>
              {c.n && inLens ? <em>{c.n}</em> : null}
              {c.on ? <b className="st" /> : null}
            </button>
          );
        })}
        <div className="glass" style={{ left: `${((fCol - 1) / COLS) * 100}%`, top: `${(fRow / ROWS) * 100}%`, width: `${(3 / COLS) * 100}%`, height: `${100 / ROWS}%` }} />
      </div>
      <p className="sx-int-cap" aria-live="polite">
        {cur.n ? (
          <>
            <b>{cur.n}</b> · <span className="ok">Connecté</span> · {cur.d}
          </>
        ) : (
          <>Survolez une brique pour voir ce qu&apos;Evolutio en fait.</>
        )}
      </p>
    </div>
  );
}

function Guardrails() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(0);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [copied, setCopied] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setTyped((t) => (t >= CONFIG.length ? t : t + 7)), 16);
    return () => clearInterval(id);
  }, [inView]);
  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % RULES.length), 3600);
    return () => clearInterval(id);
  }, [inView, paused]);
  const shown = CONFIG.slice(0, typed).split("\n");
  return (
    <div ref={ref} className="sx-guard">
      <ol>
        {RULES.map((r, i) => (
          <li key={r.t}>
            <button
              className={active === i ? "on" : ""}
              onClick={() => {
                setActive(i);
                setPaused(true);
              }}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <b>{r.t}</b>
                <span>{r.d}</span>
              </span>
              {active === i && !paused ? <i className="prog" /> : null}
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
              {i === shown.length - 1 && typed < CONFIG.length ? <u /> : null}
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
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const [stop, setStop] = useState(false);
  useEffect(() => {
    if (!inView || stop) return;
    const id = setInterval(() => setI((x) => (x + 1) % CASES.length), 5000);
    return () => clearInterval(id);
  }, [inView, stop]);
  const c = CASES[i];
  return (
    <div ref={ref} className="sx-cases">
      <div className="sel" role="tablist" aria-label="Métier">
        {CASES.map((x, k) => (
          <button
            key={x.n}
            role="tab"
            aria-selected={k === i}
            className={k === i ? "on" : ""}
            onClick={() => {
              setI(k);
              setStop(true);
            }}
          >
            <span className="lg">{x.n.slice(0, 1)}</span>
            {x.n}
            {k === i && !stop && inView ? <i className="prog" key={i} /> : null}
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
          <Echo as="p" text={c.r} className="r" />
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
  useMagnet();
  const [scrolled, setScrolled] = useState(false);
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 30);
      const max = document.documentElement.scrollHeight - innerHeight;
      setProg(max > 0 ? window.scrollY / max : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const plans = Object.values(PLANS);

  return (
    <div className="sx">
      <div className="sx-progress" style={{ transform: `scaleX(${prog})` }} aria-hidden="true" />
      <div className="sx-spot" aria-hidden="true" />

      <header className={`sx-nav ${scrolled ? "solid" : ""}`}>
        <div className="sx-w row">
          <Link href="/" className="sx-logo">
            evolutio
          </Link>
          <nav aria-label="Navigation principale">
            <Link href="/outil">L&apos;outil</Link>
            <Link href="/pour">Pour qui</Link>
            <a href="#tarifs">Tarifs</a>
            <Link href="/guides">Guides</Link>
            <Link href="/audit">Audit gratuit</Link>
          </nav>
          <Link href="/mon-espace" className="sx-login">
            Connexion
          </Link>
          <Link href="/commencer" className="sx-btn blue sm" data-mag>
            ESSAI GRATUIT <Chev />
          </Link>
        </div>
      </header>

      {/* 1 · Héros */}
      <section className="sx-hero">
        <PointsScene kind="mountain" className="sx-gl" />
        <div className="sx-w hero-in">
          <div className="sx-new">
            <span>NOUVEAU</span>
            <b>10 avis offerts pour démarrer</b>
          </div>
          <h1 className="sx-h1">
            <span className="ln">
              <span>Des réponses à vos avis</span>
            </span>
            <span className="ln">
              <span>Pour chaque commerce</span>
            </span>
          </h1>
          <p className="sx-hl">
            Evolutio rédige la réponse à chaque avis Google dans votre ton et vous l&apos;envoie sur WhatsApp. Un geste pour valider, rien à installer.
          </p>
          <div className="ctas">
            <Link href="/commencer" className="sx-btn blue" data-mag>
              TRAITER MES 10 AVIS <Chev />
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
              <Rise delay={0.3} className="float b">
                <LogCard />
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
                <span className="sx-node">Rédiger</span>
                <i className="sx-wire" />
                <DotChart />
              </div>
            </div>
            <div className="grid-b">
              <div className="cell">
                <span className="sx-node">Valider</span>
                <i className="sx-wire" />
                <ValidChart />
              </div>
              <div className="cell glow">
                <div className="aurora" aria-hidden="true" />
              </div>
              <div className="feat">
                {FEATURES.map((f, i) => (
                  <Rise key={f.k} delay={i * 0.08} className="f">
                    <Scramble text={f.k} className="sx-mono blue" />
                    <Echo as="h3" text={f.t} />
                    <p>{f.d}</p>
                  </Rise>
                ))}
              </div>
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
              TRAITER MES 10 AVIS <Chev />
            </Link>
            <Link href="/audit" className="sx-btn white" data-mag>
              AUDITER MA FICHE
            </Link>
          </div>
        </div>
        <PointsScene kind="dome" className="sx-dome" />
      </section>
      <footer className="sx-footer">
        <div className="sx-w">
          <div className="cols">
            <span className="plus" aria-hidden="true">
              +
            </span>
            <nav aria-label="Produit">
              <b>Produit</b>
              <Link href="/outil">L&apos;outil</Link>
              <Link href="/espace/demo">Espace de démo</Link>
              <Link href="/essai-gratuit">Essai gratuit</Link>
              <Link href="/commencer">Inscription</Link>
              <a href="#tarifs">Tarifs</a>
            </nav>
            <nav aria-label="Par métier">
              <b>Par métier</b>
              {METIERS.map((m) => (
                <Link key={m.slug} href={`/pour/${m.slug}`}>
                  {m.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Ressources">
              <b>Ressources</b>
              <Link href="/guides">Guides</Link>
              <Link href="/audit">Audit gratuit</Link>
              <Link href="/partenaires">Agences et partenaires</Link>
              <Link href="/en">English</Link>
            </nav>
            <nav aria-label="Compte et légal">
              <b>Compte</b>
              <Link href="/mon-espace">Mon espace client</Link>
              <b className="mt">Légal</b>
              <Link href="/mentions-legales">Mentions légales</Link>
              <Link href="/cgv">CGV</Link>
              <Link href="/confidentialite">Confidentialité</Link>
            </nav>
          </div>
          <div className="fbar">
            <span>© 2026 Evolutio · Service indépendant, sans lien avec Google.</span>
            <span className="status">
              <i /> Tous les services fonctionnent
            </span>
            <a href="#" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: "smooth" }))}>
              RETOUR EN HAUT ↑
            </a>
          </div>
        </div>
        <p className="sx-word" aria-hidden="true">
          evolutio
        </p>
      </footer>
    </div>
  );
}
