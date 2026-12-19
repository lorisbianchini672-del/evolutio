"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PLANS } from "@/lib/config";
import { Chev, SxFooter, SxNav } from "@/components/sx/chrome";
import { METIERS } from "@/lib/metiers";
import { Count, Echo, Rise, Scramble, useInView } from "./fx";
import { PointsScene } from "./gl";
import { TryDemo } from "@/components/sx/try-demo";

const TRADE_EN: Record<string, string> = { restaurants: "Restaurants", boulangeries: "Bakeries", garages: "Garages", coiffeurs: "Hairdressers", "instituts-de-beaute": "Beauty salons", artisans: "Craftsmen" };

/* English version of the homepage (same design as the French one). */

const STEPS_LIVE = [
  { t: "Review received", d: "★★☆☆☆ · Julie M. · Hairdresser" },
  { t: "Reply drafted", d: "Tone: formal · signed Karim" },
  { t: "Sent on WhatsApp", d: "06 •• •• 45 50" },
  { t: "Approved and published", d: "Google profile up to date" },
];


const PILLARS = [
  { k: "DRAFT", d: "Every review gets a reply written the way you talk, with your signature." },
  { k: "APPROVE", d: "On WhatsApp: Approve, Edit or Decline. Nothing goes out without you." },
  { k: "PUBLISH", d: "The reply goes live on your Google profile and your rating is tracked in your space." },
];

const RANGES = { Week: 7, Month: 30, Year: 12 } as const;
type Range = keyof typeof RANGES;

function series(n: number, seed: number, base: number, amp: number) {
  return Array.from({ length: n }, (_, i) => {
    const v = base + amp * (0.5 + 0.5 * Math.sin(i * 0.9 + seed)) * (0.6 + 0.4 * Math.sin(i * 2.3 + seed * 3));
    return Math.max(1, Math.round(v));
  });
}

const FEATURES = [
  { k: "01 · REPLIES IN YOUR TONE", t: "A voice that sounds like you", d: "Formal or casual, phrasing, signature: your style sheet is filled in at sign-up." },
  { k: "02 · WHATSAPP APPROVAL", t: "One tap, not software", d: "Three buttons under every reply. One instruction is enough to rewrite it." },
  { k: "03 · BACKLOG", t: "Your history, handled gently", d: "Old unanswered reviews are picked up, 10 a day at most." },
  { k: "04 · COLLECTION", t: "More reviews, no tricks", d: "A QR code at the counter takes every customer to your profile, unfiltered." },
];


const INTEG = [
  { n: "Google", d: "Manager access to the profile: reads reviews and publishes replies.", on: true },
  { n: "WhatsApp", d: "Every reply arrives with Approve, Edit and Decline.", on: true },
  { n: "Claude", d: "Writes replies in the business's style, from its style sheet.", on: true },
  { n: "Stripe", d: "Subscription paid by card, or bank transfer on request.", on: true },
  { n: "Maps", d: "The Google Maps link given at sign-up is used to find the profile.", on: true },
  { n: "QR", d: "Review page and printable QR code for the counter.", on: true },
  { n: "Gmail", d: "Support and contact when WhatsApp is not available.", on: true },
  { n: "Vercel", d: "Hosts the website and the client space.", on: true },
];

const RULES = [
  { t: "The owner approves every reply", d: "Nothing goes to Google without an \"Approve\" on WhatsApp.", line: 2 },
  { t: "10 replies a day at most", d: "The backlog is cleared without flooding your phone.", line: 5 },
  { t: "Always the business's tone", d: "Formality, signature and phrasing come from the style sheet.", line: 8 },
  { t: "Google access can be removed anytime", d: "The manager role can be revoked by the business owner.", line: 11 },
];

const CONFIG = `# what Evolutio does alone, and what waits for the owner
publishing:
  mode: whatsapp_approval
  buttons: [approve, edit, decline]
backlog:
  history: true
  max_per_day: 10
tone:
  casual: false
  signature: "Karim"
google_access:
  role: manager   # revocable
  password: never`;

const CASES = [
  { n: "Restaurant", m: 4, u: "min", l: "between the review and the suggested reply", q: "Excellent food but a 40-minute wait.", r: "Thanks for the feedback! Sorry about the wait, we're adding staff on Saturdays. Hope to see you again." },
  { n: "Hairdresser", m: 3, u: "min", l: "between the review and the suggested reply", q: "Great cut, but my appointment ran late.", r: "Thanks for coming in! Sorry for the delay, we're reworking our time slots. See you soon at the salon, Karim." },
  { n: "Garage", m: 6, u: "min", l: "between the review and the suggested reply", q: "Quick repair, quote respected.", r: "Thank you for your trust, that's exactly what we aim for. Always at your service." },
  { n: "Bakery", m: 2, u: "min", l: "between the review and the suggested reply", q: "Great croissants, staff a bit rushed.", r: "Thank you so much! We'll pass on your compliments and take note about the welcome." },
  { n: "Beauty salon", m: 5, u: "min", l: "between the review and the suggested reply", q: "Very pleasant treatment, I'll be back.", r: "Thank you, that means a lot! We look forward to your next visit." },
  { n: "Craftsman", m: 5, u: "min", l: "between the review and the suggested reply", q: "Clean worksite and on schedule.", r: "Thanks for the feedback, a clean worksite matters a lot to us. See you soon." },
];

const FAQ = [
  { c: "Product", q: "What does Evolutio do on its own?", a: "It reads your new reviews and drafts a reply in your tone. Publishing always waits for your approval on WhatsApp." },
  { c: "Product", q: "Can I edit a reply?", a: "Yes. Tap \"Edit\" and write what you want to change: a new suggestion arrives." },
  { c: "Getting started", q: "Do I need to install anything?", a: "No. You add us as a manager of your Google profile and give us a WhatsApp number." },
  { c: "Security", q: "Do you get my Google password?", a: "No. The manager role gives no access to your account and can be removed whenever you want." },
  { c: "Pricing", q: "Is the trial free?", a: "Yes: your first 10 unanswered reviews are handled for free, no credit card needed." },
  { c: "Pricing", q: "Can I stop whenever I want?", a: "Yes, no commitment: one WhatsApp message or email is enough." },
];

const PLAN_LINES: Record<string, string[]> = {
  essentiel: ["1 location", "Replies in your tone", "WhatsApp approval", "Review QR code", "Tracking space"],
  pro: ["Everything in Essential", "Backlog catch-up", "Monthly review goal", "Priority support"],
  multi: ["Everything in Pro", "Up to 5 locations", "One WhatsApp number per team", "Grouped tracking"],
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
        <b>Live approval</b>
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
            <em>{i < step ? "ok" : i === step ? "in progress" : ""}</em>
          </li>
        ))}
      </ol>
    </div>
  );
}

function DotChart() {
  const [range, setRange] = useState<Range>("Month");
  const [hover, setHover] = useState<number | null>(null);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const n = RANGES[range];
  const cols = range === "Month" ? 15 : range === "Year" ? 12 : 7;
  const done = useMemo(() => series(cols, n, 3, 6), [cols, n]);
  const wait = useMemo(() => series(cols, n + 2, 0, 2), [cols, n]);
  const ROWS = 10;
  const total = done.reduce((a, b) => a + b, 0) * (range === "Year" ? 40 : range === "Month" ? 3 : 1);
  return (
    <div ref={ref} className={`sx-card sx-dotchart ${inView ? "in" : ""}`}>
      <div className="sx-ch">
        <b>Review activity</b>
      </div>
      <div className="sx-row-b">
        <div>
          <span className="sx-sub">Replies published</span>
          <strong key={range}>
            <Count to={total} />
          </strong>
        </div>
        <div className="sx-seg" role="tablist" aria-label="Period">
          {(Object.keys(RANGES) as Range[]).map((r) => (
            <button key={r} role="tab" aria-selected={range === r} className={range === r ? "on" : ""} onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="sx-legend">
        <span>
          <i className="g" /> Pending
        </span>
        <span>
          <i className="b" /> Published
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
                  {range === "Week" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][c % 7] : range === "Month" ? `Dec ${c * 2 + 1}` : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][c]}
                </b>
                <span>
                  <i className="b" /> Published {h}
                </span>
                <span>
                  <i className="g" /> Pending {wait[c]}
                </span>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <p className="sx-cap">Each square = one reply. Demo example.</p>
    </div>
  );
}

function AppFrame() {
  const [side, setSide] = useState(0);
  const items = ["Overview", "Reviews", "WhatsApp", "QR code"];
  const reviews = [
    { s: 2, n: "Julie M.", t: "Decent cut, but the wait was too long.", st: "To approve", tone: "warn" },
    { s: 5, n: "Thomas", t: "Great as always, thanks Karim!", st: "Published", tone: "ok" },
    { s: 4, n: "Nadia", t: "Very friendly welcome, a bit pricey.", st: "Published", tone: "ok" },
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
        <h4>Your Google profile</h4>
        <div className="kpi3">
          {[
            { k: "Google rating", v: 4.6, d: 1, p: 92, tone: "b" },
            { k: "Reviews answered", v: 100, suf: " %", p: 100, tone: "b" },
            { k: "To approve on WhatsApp", v: 1, p: 10, tone: "r" },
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
            <span>Latest reviews</span>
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
        <b>{cur.n}</b> · <span className="ok">Connected</span> · {cur.d}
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
          <span className="sx-mono">style-sheet.yml</span>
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
            {copied ? "Copied ✓" : "Copy"}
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
      <div className="sel" role="tablist" aria-label="Trade">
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
          <span className="sx-sub">target {c.l}</span>
        </div>
        <blockquote>
          <span className="sx-mono">CUSTOMER REVIEW</span>
          <p className="q">&ldquo;{c.q}&rdquo;</p>
          <span className="sx-mono">SUGGESTED REPLY ON WHATSAPP</span>
          <p className="r">{c.r}</p>
        </blockquote>
      </div>
      <p className="sx-cap">Illustrative examples by trade, not customer testimonials.</p>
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
  const cats = ["All", "Product", "Getting started", "Security", "Pricing"];
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const list = FAQ.filter((f) => (cat === "All" || f.c === cat) && (f.q + f.a).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="sx-faq">
      <div className="l">
        <Tag text="FAQ" />
        <Echo text="Your questions, answered." />
        <p className="sx-p">Search or browse by topic. If the answer isn&apos;t here, we&apos;ll reply on WhatsApp.</p>
        <label className="sx-search">
          <span aria-hidden="true">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a question" aria-label="Search a question" />
        </label>
        <span className="sx-mono">
          {list.length} question{list.length > 1 ? "s" : ""}
        </span>
      </div>
      <div className="r">
        <div className="tabs" role="tablist" aria-label="Topic">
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
        {list.length === 0 ? <p className="sx-p">No question matches.</p> : null}
      </div>
    </div>
  );
}

/* =================== Page =================== */

export function SwPageEn() {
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

      <SxNav home lang="en" />

      {/* 1 · Héros */}
      <section className="sx-hero">
        <PointsScene kind="mountain" className="sx-gl" />
        <div className="sx-w hero-in">
          <div className="sx-new">
            <span>NEW</span>
            <b>10 free reviews to get started</b>
          </div>
          <h1 className="sx-h1">
            <span className="ln">
              <span>Replies to your reviews</span>
            </span>
            <span className="ln">
              <span>For every business</span>
            </span>
          </h1>
          <p className="sx-hl">
            Evolutio drafts a reply to every Google review in your tone and sends it to you on WhatsApp. One tap to approve, nothing to install.
          </p>
          <div className="ctas">
            <Link href="/commencer" className="sx-btn blue" data-mag>
              HANDLE MY 10 REVIEWS <Chev />
            </Link>
            <Link href="/outil" className="sx-btn white" data-mag>
              SEE THE TOOL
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
              <Tag text="ABOUT · EVOLUTIO" />
              <Echo text="A reply to every review, before customers start to doubt" />
              <Rise>
                <p className="sx-p">
                  Customers read reviews, and above all how the business replies. An unanswered review makes it look like nobody is listening.
                </p>
                <p className="sx-p">
                  Evolutio handles the writing. The owner keeps the final say, from WhatsApp, between two customers.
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
                <Tag text="PLATFORM" />
                <Echo text="One tool, from the first review to the published reply" />
                <Rise>
                  <p className="sx-p">Drafting, approval and publishing work together: a review handled once is handled everywhere, with no retyping.</p>
                  <div className="sx-metiers">
                    {METIERS.map((m) => (
                      <Link key={m.slug} href={`/pour/${m.slug}`}>
                        {TRADE_EN[m.slug] ?? m.name}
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
              <Tag text="CLIENT SPACE" />
              <Echo text="Your whole profile, sorted by priority" />
              <Rise>
                <p className="sx-p c">Every review, every reply and every approval in one place, with what to do first at the top.</p>
              </Rise>
            </div>
            <Rise className="sx-app-wrap">
              <AppFrame />
            </Rise>
            <div className="sx-ctabar">
              <span>See your own profile sorted from the very first week.</span>
              <Link href="/espace/demo" className="sx-btn blue" data-mag>
                OPEN THE DEMO <Chev />
              </Link>
            </div>
          </div>
        </section>

        <Hatch />

        {/* Démo utilisable */}
        <section className="sx-sec sx-trysec" id="demo">
          <div className="sx-w">
            <div className="head">
              <Tag text="TRY IT" />
              <Echo text="Test the tool with a real review." />
              <Rise>
                <p className="sx-p c">Pick a rating, write a review or use an example: the reply arrives just like on WhatsApp. Nothing is published, it&apos;s a demo.</p>
              </Rise>
            </div>
            <TryDemo lang="en" />
          </div>
        </section>

        <Hatch />

        {/* 5 · Intégrations */}
        <section className="sx-sec sx-integ">
          <div className="sx-w c">
            <Tag text="INTEGRATIONS" />
            <Echo text="Plugged into what you already use." />
            <Rise>
              <p className="sx-p c">Evolutio reads your Google reviews and talks to you on WhatsApp, within the limits you set. Hover over a block to see what it does with it.</p>
            </Rise>
            <Integrations />
            <Link href="/commencer" className="sx-btn blue" data-mag>
              CONNECT MY PROFILE <Chev />
            </Link>
          </div>
        </section>

        <Hatch />

        {/* 6 · Garde-fous */}
        <section className="sx-sec sx-rules">
          <div className="sx-w">
            <div className="head">
              <Tag text="GUARDRAILS" />
              <Echo text="You decide what Evolutio does on its own" />
              <Rise>
                <p className="sx-p c">A style sheet sets what goes out alone, what waits for your approval and what is never touched. You can review and change it whenever you want.</p>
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
              <Tag text="EXAMPLES" />
              <Echo text="Six trades, and the reply each one gets" />
              <Rise>
                <p className="sx-p c">Pick a trade to see a typical review and the suggested reply.</p>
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
                <Tag text="PRICING" />
                <Echo text="Pay for replies, not promises." />
              </div>
              <Rise>
                <p className="sx-p">One subscription per location, no commitment. Your first 10 unanswered reviews are free, no credit card needed.</p>
              </Rise>
            </div>
            <PriceRamp />
            <div className="plans">
              {plans.map((p, i) => (
                <Rise key={p.id} delay={i * 0.1} className={`pl ${p.id === "pro" ? "hot" : ""}`}>
                  <div className="pt">
                    <h3>{p.id === "essentiel" ? "Essential" : p.name}</h3>
                    {p.id === "pro" ? <span className="sx-mono badge">RECOMMENDED</span> : null}
                  </div>
                  <span className="sx-sub">{p.maxLocations > 1 ? `Up to ${p.maxLocations} locations` : "For one location"}</span>
                  <strong className="pr">
                    €<Count to={p.priceEur} /><small> excl. VAT / month</small>
                  </strong>
                  <Link href="/commencer" className={`sx-btn ${p.id === "pro" ? "blue" : "white"}`} data-mag>
                    GET STARTED <Chev />
                  </Link>
                  <ul>
                    {(PLAN_LINES[p.id] ?? []).map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Rise>
              ))}
            </div>
            <p className="sx-foot-line sx-mono">ALL PLANS · 10 FREE REVIEWS · WHATSAPP APPROVAL · CANCEL BY MESSAGE</p>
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
          <Tag text="GET STARTED" />
          <Echo text="Put Evolutio on your Google reviews." />
          <div className="ctas">
            <Link href="/commencer" className="sx-btn blue" data-mag>
              HANDLE MY 10 REVIEWS <Chev />
            </Link>
            <Link href="/audit" className="sx-btn white" data-mag>
              AUDIT MY PROFILE
            </Link>
          </div>
        </div>
        <PointsScene kind="dome" className="sx-dome" />
      </section>
      <SxFooter home lang="en" />
    </div>
  );
}
