"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { PLANS } from "@/lib/config";
import { METIERS } from "@/lib/metiers";
import { Dots } from "./dots";

/* ---------- Contenus (modulaires : tout le texte produit est ici) ---------- */

const PILLARS = [
  { k: "01 · RÉDIGER", t: "Dans votre ton", d: "Chaque avis reçoit une réponse écrite comme vous parlez : tu ou vous, votre signature, vos mots." },
  { k: "02 · VALIDER", t: "Sur WhatsApp", d: "Autoriser, Modifier le message ou Refuser. Rien n'est publié sans votre accord." },
  { k: "03 · SUIVRE", t: "Votre espace", d: "Note Google, avis répondus, objectif du mois et QR code de collecte." },
];

const FEED = [
  { s: "5★", who: "Thomas · Restaurant", ev: "Réponse publiée", tone: "ok" },
  { s: "2★", who: "Julie · Coiffeur", ev: "Modification demandée", tone: "warn" },
  { s: "4★", who: "Marc · Garage", ev: "Réponse rédigée", tone: "info" },
  { s: "5★", who: "Inès · Boulangerie", ev: "Réponse publiée", tone: "ok" },
  { s: "1★", who: "Paul · Artisan", ev: "Envoyé au patron", tone: "bad" },
  { s: "5★", who: "Léa · Institut", ev: "Réponse publiée", tone: "ok" },
];

const RANGES = {
  Semaine: { labels: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"], got: [6, 4, 7, 5, 9, 14, 11], done: [6, 4, 7, 5, 9, 13, 11] },
  Mois: { labels: ["S1", "S2", "S3", "S4"], got: [31, 42, 38, 47], done: [30, 42, 37, 47] },
  Année: { labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], got: [80, 92, 110, 120, 140, 160, 175, 150, 165, 180, 170, 190], done: [70, 88, 108, 119, 139, 158, 175, 149, 165, 180, 170, 190] },
} as const;
type Range = keyof typeof RANGES;

const MODULES = [
  { k: "MODULE · WHATSAPP", t: "La validation en un geste", d: "Les 3 boutons, la boucle de modification par consigne, 10 réponses par jour maximum pour rattraper l'historique." },
  { k: "MODULE · ESPACE CLIENT", t: "Le suivi, sans mot de passe", d: "Connexion par code ou lien, note, répartition des étoiles, avis du mois, objectif." },
  { k: "MODULE · QR CODE", t: "La collecte au comptoir", d: "Un QR code qui mène directement à la fiche Google, sans filtrer les clients." },
  { k: "MODULE · AUDIT", t: "L'audit gratuit de fiche", d: "Note, volume, taux de réponse et retard sur les concurrents, en quelques secondes." },
];

const INTEGRATIONS = [
  { n: "Google", d: "Accès gestionnaire à la fiche d'établissement : lecture des avis et publication des réponses." },
  { n: "WhatsApp", d: "Envoi de chaque réponse proposée avec les boutons Autoriser, Modifier, Refuser." },
  { n: "Claude", d: "Rédaction des réponses dans le style du commerce, à partir de sa fiche de style." },
  { n: "Stripe", d: "Paiement de l'abonnement par carte, ou virement sur demande." },
  { n: "Vercel", d: "Hébergement du site et de l'espace client." },
  { n: "QR", d: "Page de collecte d'avis et QR code à imprimer." },
  { n: "Maps", d: "Lien Google Maps fourni à l'inscription pour retrouver la fiche." },
  { n: "E-mail", d: "Contact et support si WhatsApp n'est pas disponible." },
];

const RULES = [
  { t: "Rien n'est publié sans le patron", d: "Chaque réponse attend un « Autoriser » sur WhatsApp.", line: 3 },
  { t: "10 réponses par jour au maximum", d: "L'historique est rattrapé doucement, sans saturer le téléphone.", line: 5 },
  { t: "Le ton du commerce, pas le nôtre", d: "Tu ou vous, signature et formules sont fixés à l'inscription.", line: 7 },
  { t: "Les avis négatifs ont un contact", d: "Un numéro ou un e-mail est proposé au client mécontent.", line: 10 },
  { t: "L'accès se retire à tout moment", d: "Le commerçant peut nous retirer de sa fiche Google quand il veut.", line: 12 },
];

const CONFIG = `# fiche de style · salon-karim.yml
etablissement: "Salon Karim"
publication: validation_whatsapp   # jamais automatique
boutons: [autoriser, modifier, refuser]
rattrapage:
  max_par_jour: 10
ton:
  tutoiement: false
  signature: "Karim"
avis_negatifs:
  contact: "06 xx xx xx xx"
acces_google:
  role: gestionnaire          # révocable
langue: fr`;

const CASES = METIERS.slice(0, 5).map((m, i) => ({
  name: m.name,
  metric: ["4 min", "2 min", "6 min", "3 min", "5 min"][i],
  label: "délai moyen entre l'avis et la réponse proposée (objectif)",
  review: [
    "Plat excellent mais 40 minutes d'attente.",
    "Super croissants, vendeuse un peu pressée.",
    "Réparation rapide, devis respecté.",
    "Coupe top, mais retard au rendez-vous.",
    "Soin très agréable, je reviendrai.",
  ][i],
  reply: [
    "Merci pour ce retour ! Désolés pour l'attente, on renforce l'équipe le samedi. Au plaisir de vous revoir.",
    "Merci beaucoup ! On transmet vos compliments, et on prend note pour l'accueil. À demain peut-être.",
    "Merci pour votre confiance, c'est exactement ce qu'on cherche à faire. À votre service.",
    "Merci pour la coupe ! Désolé pour le retard, on revoit nos créneaux. À bientôt au salon.",
    "Merci, ça nous fait très plaisir ! On vous attend pour le prochain soin.",
  ][i],
}));

const FAQ = [
  { c: "Fonctionnement", q: "Faut-il installer quelque chose ?", a: "Non. Vous nous ajoutez comme gestionnaire de votre fiche Google et tout se passe sur WhatsApp." },
  { c: "Fonctionnement", q: "Puis-je modifier une réponse ?", a: "Oui. Touchez « Modifier le message » et écrivez ce que vous voulez changer : une nouvelle proposition arrive." },
  { c: "Fonctionnement", q: "Que se passe-t-il avec mes anciens avis ?", a: "Ils sont rattrapés au rythme de 10 réponses par jour au maximum." },
  { c: "Tarifs", q: "L'essai est-il vraiment gratuit ?", a: "Oui : vos 10 premiers avis sans réponse sont traités gratuitement, sans carte bancaire." },
  { c: "Tarifs", q: "Puis-je arrêter quand je veux ?", a: "Oui, sans engagement : un message WhatsApp ou un e-mail suffit." },
  { c: "Sécurité", q: "Avez-vous mon mot de passe Google ?", a: "Non. Le rôle de gestionnaire ne donne jamais accès à votre compte, et vous pouvez le retirer quand vous voulez." },
  { c: "Sécurité", q: "Triez-vous les clients ?", a: "Non. Google l'interdit : chaque client reçoit le même lien vers votre fiche." },
];

const PLAN_LINES: Record<string, string[]> = {
  essentiel: ["1 établissement", "Réponses dans votre ton", "Validation sur WhatsApp", "QR code de collecte", "Espace de suivi"],
  pro: ["Tout Essentiel", "Rattrapage de l'historique", "Objectif mensuel d'avis", "Support prioritaire"],
  multi: ["Tout Pro", "Jusqu'à 5 établissements", "Un numéro WhatsApp par équipe", "Suivi groupé"],
};

/* ---------- Petits composants ---------- */

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="sw-tag">{children}</span>;
}

function H2({ children, center }: { children: string; center?: boolean }) {
  return (
    <h2 className={`sw-h2${center ? " c" : ""}`} data-echo={children}>
      {children}
    </h2>
  );
}

function Chevrons() {
  return (
    <span className="sw-chev" aria-hidden="true">
      &gt;&gt;&gt;
    </span>
  );
}

function useReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("sw-motion");
    const els = document.querySelectorAll(".sw [data-rv]");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ---------- Page ---------- */

export function SwPage() {
  useReveal();
  const [range, setRange] = useState<Range>("Semaine");
  const [sector, setSector] = useState(0);
  const [focus, setFocus] = useState(0);
  const [rule, setRule] = useState(0);
  const [copied, setCopied] = useState(false);
  const [caseIdx, setCaseIdx] = useState(0);
  const [faqCat, setFaqCat] = useState("Tout");
  const [query, setQuery] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 2600);
    return () => clearInterval(id);
  }, []);

  const data = RANGES[range];
  const max = Math.max(...data.got);
  const totalGot = data.got.reduce((a, b) => a + b, 0);
  const totalDone = data.done.reduce((a, b) => a + b, 0);
  const feed = useMemo(() => Array.from({ length: 4 }, (_, i) => FEED[(tick + i) % FEED.length]), [tick]);
  const faq = FAQ.filter((f) => (faqCat === "Tout" || f.c === faqCat) && (f.q + f.a).toLowerCase().includes(query.toLowerCase()));
  const plans = Object.values(PLANS);
  const cs = CASES[caseIdx];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="sw">
      <p className="sw-testbar">Page test du nouveau design · rien n&apos;est changé sur le reste du site</p>

      {/* 1. Barre du haut + héros */}
      <header className="sw-nav">
        <div className="sw-wrap sw-row">
          <Link href="/" className="sw-logo">
            evolutio<span>.</span>
          </Link>
          <nav aria-label="Navigation principale" className="sw-links">
            <Link href="/outil">L&apos;outil</Link>
            <Link href="/pour">Pour qui</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/audit">Audit gratuit</Link>
          </nav>
          <Link href="/mon-espace" className="sw-login">
            Connexion
          </Link>
          <Link href="/commencer" className="sw-btn sw-btn-w sm">
            Essai gratuit <Chevrons />
          </Link>
        </div>
      </header>

      <section className="sw-hero">
        <Dots mode="terrain" className="sw-canvas" />
        <div className="sw-wrap sw-hero-in">
          <Tag>AVIS GOOGLE · WHATSAPP · IA</Tag>
          <h1 className="sw-h1">
            Plus aucun avis
            <br />
            sans réponse.
          </h1>
          <p className="sw-lead">
            Evolutio rédige la réponse à chaque avis Google dans votre ton. Vous la validez sur WhatsApp en un geste. Rien à installer.
          </p>
          <div className="sw-ctas">
            <Link href="/commencer" className="sw-btn sw-btn-w">
              Traiter mes 10 premiers avis <Chevrons />
            </Link>
            <Link href="/outil" className="sw-btn sw-btn-g">
              Voir l&apos;outil
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Mission + télémétrie */}
      <section className="sw-sec sw-grid-bg">
        <div className="sw-wrap sw-split">
          <div data-rv>
            <Tag>MISSION</Tag>
            <H2>Un avis sans réponse, c&apos;est un client qui doute.</H2>
            <p className="sw-p">
              Avant de choisir, les clients lisent les avis et la façon dont le commerçant y répond. Les patrons de PME n&apos;ont pas le temps d&apos;y répondre : Evolutio le fait pour eux, sans leur
              retirer le dernier mot.
            </p>
            <div className="sw-strip">
              {PILLARS.map((p) => (
                <div key={p.k}>
                  <p className="sw-mono">{p.k}</p>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="sw-stack" data-rv>
            <div className="sw-card">
              <div className="sw-card-h">
                <span className="sw-mono">FLUX EN DIRECT</span>
                <span className="sw-live">
                  <i /> DÉMO
                </span>
              </div>
              <ul className="sw-feed" aria-live="polite">
                {feed.map((f, i) => (
                  <li key={`${tick}-${i}`} className={i === 0 ? "new" : ""}>
                    <span className={`sw-dot ${f.tone}`} />
                    <b>{f.s}</b>
                    <span className="who">{f.who}</span>
                    <span className="ev">{f.ev}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sw-card sw-counters">
              <div>
                <span className="sw-mono">EN ATTENTE</span>
                <b>{2 + (tick % 3)}</b>
              </div>
              <div>
                <span className="sw-mono">PUBLIÉES AUJ.</span>
                <b>{14 + tick}</b>
              </div>
              <div>
                <span className="sw-mono">MAX / JOUR</span>
                <b>10</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vue plateforme + graphique */}
      <section className="sw-sec">
        <div className="sw-wrap">
          <div className="sw-split sw-plat" data-rv>
            <div>
              <Tag>PLATEFORME</Tag>
              <H2>Une seule boucle, du premier avis à la réponse publiée.</H2>
              <div className="sw-pills" role="tablist" aria-label="Secteur">
                {METIERS.map((m, i) => (
                  <button key={m.slug} role="tab" aria-selected={sector === i} className={sector === i ? "on" : ""} onClick={() => setSector(i)}>
                    {m.name}
                  </button>
                ))}
              </div>
              <p className="sw-p">
                Exemple pour <b>{METIERS[sector].name.toLowerCase()}</b> : les avis arrivent, la réponse est rédigée, le patron valide, la fiche est à jour.{" "}
                <Link className="sw-a" href={`/pour/${METIERS[sector].slug}`}>
                  Voir la page métier
                </Link>
              </p>
            </div>
            <div className="sw-card sw-chart">
              <div className="sw-card-h">
                <span className="sw-mono">AVIS REÇUS / RÉPONDUS</span>
                <div className="sw-toggle" role="tablist" aria-label="Période">
                  {(Object.keys(RANGES) as Range[]).map((r) => (
                    <button key={r} role="tab" aria-selected={range === r} className={range === r ? "on" : ""} onClick={() => setRange(r)}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sw-nums">
                <div>
                  <span className="sw-mono">
                    <i className="sw-dot info" /> REÇUS
                  </span>
                  <b>{totalGot}</b>
                </div>
                <div>
                  <span className="sw-mono">
                    <i className="sw-dot ok" /> RÉPONDUS
                  </span>
                  <b>{totalDone}</b>
                </div>
              </div>
              <div className="sw-bars" role="img" aria-label={`${totalGot} avis reçus, ${totalDone} répondus sur la période ${range}`}>
                {data.labels.map((l, i) => (
                  <div key={l + i} className="col">
                    <div className="pair">
                      <i className="got" style={{ height: `${(data.got[i] / max) * 100}%` }} />
                      <i className="done" style={{ height: `${(data.done[i] / max) * 100}%` }} />
                    </div>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
              <p className="sw-fine">Données de démonstration.</p>
            </div>
          </div>
          <div className="sw-bento" data-rv>
            {MODULES.map((m) => (
              <article key={m.k} className="cell">
                <p className="sw-mono">{m.k}</p>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Aperçu de l'application */}
      <section className="sw-sec sw-grid-bg">
        <div className="sw-wrap">
          <div className="sw-center" data-rv>
            <Tag>ESPACE CLIENT</Tag>
            <H2 center>Votre fiche, vue d&apos;en haut.</H2>
          </div>
          <div className="sw-app" data-rv>
            <div className="sw-app-bar">
              <i />
              <i />
              <i />
              <span>evolutio.fr/espace/salon-karim</span>
            </div>
            <div className="sw-app-body">
              <aside>
                <p className="sw-mono">SALON KARIM</p>
                <a className="on">Vue d&apos;ensemble</a>
                <a>Avis</a>
                <a>WhatsApp</a>
                <a>QR code</a>
                <a>Réglages du ton</a>
              </aside>
              <div className="main">
                <div className="kpis">
                  {[
                    ["NOTE GOOGLE", "4,6"],
                    ["AVIS RÉPONDUS", "100 %"],
                    ["CE MOIS", "+18"],
                    ["OBJECTIF", "82/100"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <span className="sw-mono">{k}</span>
                      <b>{v}</b>
                    </div>
                  ))}
                </div>
                <div className="two">
                  <div className="sw-card inner">
                    <p className="sw-mono">FILE D&apos;ATTENTE WHATSAPP</p>
                    <table>
                      <tbody>
                        {[
                          ["★★☆☆☆", "Julie M.", "En attente", "warn"],
                          ["★★★★★", "Thomas", "Publiée", "ok"],
                          ["★★★★☆", "Nadia", "Publiée", "ok"],
                          ["★☆☆☆☆", "Anonyme", "Refusée", "bad"],
                        ].map(([s, n, st, tone]) => (
                          <tr key={n}>
                            <td>{s}</td>
                            <td>{n}</td>
                            <td>
                              <span className={`sw-pill ${tone}`}>{st}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="sw-card inner">
                    <p className="sw-mono">RÉPARTITION DES ÉTOILES</p>
                    {[
                      [5, 72],
                      [4, 16],
                      [3, 6],
                      [2, 4],
                      [1, 2],
                    ].map(([s, p]) => (
                      <div key={s} className="sw-meter">
                        <span>{s}★</span>
                        <div>
                          <i style={{ width: `${p}%` }} />
                        </div>
                        <span>{p} %</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="sw-flow" aria-label="Parcours d'un avis">
                  {["Avis Google", "Réponse rédigée", "WhatsApp", "Autorisé", "Publié"].map((n, i, a) => (
                    <span key={n} className="node">
                      <b className={i === a.length - 1 ? "end" : ""}>{n}</b>
                      {i < a.length - 1 ? <i /> : null}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="sw-center">
            <Link href="/espace/demo" className="sw-btn sw-btn-w">
              Ouvrir l&apos;espace de démo <Chevrons />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Intégrations */}
      <section className="sw-sec">
        <div className="sw-wrap sw-center" data-rv>
          <Tag>ÉCOSYSTÈME</Tag>
          <H2 center>Branché sur ce que vous utilisez déjà.</H2>
          <div className="sw-counts">
            <span className="sw-pill info">{INTEGRATIONS.length} briques connectées</span>
            <span className="sw-pill">0 logiciel à installer</span>
          </div>
          <div className="sw-int">
            {INTEGRATIONS.map((it, i) => (
              <button key={it.n} className={focus === i ? "on" : ""} onMouseEnter={() => setFocus(i)} onFocus={() => setFocus(i)} onClick={() => setFocus(i)}>
                {it.n}
              </button>
            ))}
          </div>
          <div className="sw-lens" aria-live="polite">
            <span className="sw-mono">{INTEGRATIONS[focus].n.toUpperCase()}</span>
            <p>{INTEGRATIONS[focus].d}</p>
          </div>
        </div>
      </section>

      {/* 6. Règles + configuration */}
      <section className="sw-sec sw-grid-bg">
        <div className="sw-wrap">
          <div className="sw-center" data-rv>
            <Tag>GARDE-FOUS</Tag>
            <H2 center>Vous décidez de ce que fait Evolutio.</H2>
            <p className="sw-p c">Une fiche de style par commerce fixe ce qui se fait seul, ce qui attend votre accord et ce qui n&apos;est jamais touché.</p>
          </div>
          <div className="sw-split sw-rules" data-rv>
            <ol>
              {RULES.map((r, i) => (
                <li key={r.t}>
                  <button className={rule === i ? "on" : ""} onClick={() => setRule(i)}>
                    <span className="sw-mono">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <b>{r.t}</b>
                      <span>{r.d}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            <div className="sw-code">
              <div className="sw-card-h">
                <span className="sw-mono">SALON-KARIM.YML</span>
                <button className="sw-copy" onClick={copy}>
                  {copied ? "Copié" : "Copier"}
                </button>
              </div>
              <pre>
                {CONFIG.split("\n").map((l, i) => (
                  <span key={i} className={i === RULES[rule].line ? "hl" : ""}>
                    <em>{String(i + 1).padStart(2, " ")}</em>
                    {l}
                    {"\n"}
                  </span>
                ))}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Exemples par métier */}
      <section className="sw-sec">
        <div className="sw-wrap" data-rv>
          <Tag>EXEMPLES</Tag>
          <H2>Une réponse juste, quel que soit le métier.</H2>
          <div className="sw-sel" role="tablist" aria-label="Métier">
            {CASES.map((c, i) => (
              <button key={c.name} role="tab" aria-selected={caseIdx === i} className={caseIdx === i ? "on" : ""} onClick={() => setCaseIdx(i)}>
                {c.name}
              </button>
            ))}
          </div>
          <div className="sw-case">
            <div>
              <b className="big">{cs.metric}</b>
              <p className="sw-mono">{cs.label}</p>
            </div>
            <blockquote>
              <p className="sw-mono">AVIS</p>
              <p className="rv">« {cs.review} »</p>
              <p className="sw-mono">RÉPONSE PROPOSÉE</p>
              <p>{cs.reply}</p>
            </blockquote>
          </div>
          <p className="sw-fine">Exemples illustratifs, pas des témoignages clients.</p>
        </div>
      </section>

      {/* 8. Tarifs */}
      <section className="sw-sec sw-grid-bg" id="tarifs">
        <div className="sw-wrap" data-rv>
          <div className="sw-center">
            <Tag>TARIFS</Tag>
            <H2 center>Un prix affiché. Sans engagement.</H2>
            <p className="sw-p c">Vos 10 premiers avis sans réponse sont offerts, sans carte bancaire.</p>
          </div>
          <div className="sw-steps" aria-hidden="true">
            {plans.map((p, i) => (
              <i key={p.id} style={{ height: `${30 + i * 30}px` }} />
            ))}
          </div>
          <div className="sw-plans">
            {plans.map((p) => (
              <article key={p.id} className={p.id === "pro" ? "hot" : ""}>
                <p className="sw-mono">{p.id === "pro" ? "RECOMMANDÉ" : `JUSQU'À ${p.maxLocations} ÉTABL.`}</p>
                <h3>{p.name}</h3>
                <b className="price">
                  {p.priceEur} €<span> HT / mois</span>
                </b>
                <Link href="/commencer" className={`sw-btn ${p.id === "pro" ? "sw-btn-w" : "sw-btn-g"}`}>
                  Commencer <Chevrons />
                </Link>
                <ul>
                  {(PLAN_LINES[p.id] ?? []).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="sw-sec">
        <div className="sw-wrap sw-split sw-faq" data-rv>
          <div>
            <Tag>QUESTIONS</Tag>
            <H2>Tout ce qu&apos;on nous demande.</H2>
            <label className="sw-search">
              <span className="sw-mono">RECHERCHER</span>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ex. essai, Google, WhatsApp" />
            </label>
            <div className="sw-toggle" role="tablist" aria-label="Catégorie">
              {["Tout", "Fonctionnement", "Tarifs", "Sécurité"].map((c) => (
                <button key={c} role="tab" aria-selected={faqCat === c} className={faqCat === c ? "on" : ""} onClick={() => setFaqCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="sw-acc">
            {faq.length === 0 ? <p className="sw-p">Aucune question ne correspond.</p> : null}
            {faq.map((f) => (
              <details key={f.q}>
                <summary>
                  <span className="sw-mono">{f.c.toUpperCase()}</span>
                  {f.q}
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Bandeau final + pied de page */}
      <section className="sw-final">
        <Dots mode="dome" className="sw-canvas" />
        <div className="sw-wrap sw-center">
          <Tag>PRÊT ?</Tag>
          <h2 className="sw-h1 sm">Vos 10 premiers avis, répondus cette semaine.</h2>
          <div className="sw-ctas c">
            <Link href="/commencer" className="sw-btn sw-btn-w">
              Commencer <Chevrons />
            </Link>
            <Link href="/audit" className="sw-btn sw-btn-g">
              Auditer ma fiche
            </Link>
          </div>
        </div>
      </section>
      <footer className="sw-foot">
        <div className="sw-wrap">
          <div className="cols">
            <nav aria-label="Produit">
              <p className="sw-mono">PRODUIT</p>
              <Link href="/outil">L&apos;outil</Link>
              <Link href="/espace/demo">Espace de démo</Link>
              <Link href="/essai-gratuit">Essai gratuit</Link>
              <Link href="/commencer">Inscription</Link>
              <Link href="/mon-espace">Mon espace client</Link>
            </nav>
            <nav aria-label="Par métier">
              <p className="sw-mono">PAR MÉTIER</p>
              {METIERS.map((m) => (
                <Link key={m.slug} href={`/pour/${m.slug}`}>
                  {m.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Ressources">
              <p className="sw-mono">RESSOURCES</p>
              <Link href="/guides">Guides</Link>
              <Link href="/audit">Audit gratuit</Link>
              <Link href="/partenaires">Agences et partenaires</Link>
              <Link href="/en">English</Link>
            </nav>
            <nav aria-label="Légal">
              <p className="sw-mono">LÉGAL</p>
              <Link href="/mentions-legales">Mentions légales</Link>
              <Link href="/cgv">CGV</Link>
              <Link href="/confidentialite">Confidentialité</Link>
            </nav>
          </div>
          <div className="sw-status">
            <span>
              <i className="sw-dot ok" /> Tous les services fonctionnent
            </span>
            <span>Service indépendant, sans lien avec Google.</span>
          </div>
        </div>
        <p className="sw-word" aria-hidden="true">
          EVOLUTIO
        </p>
      </footer>
    </div>
  );
}
