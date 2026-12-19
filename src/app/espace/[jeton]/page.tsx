import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AmbientField } from "@/components/landing/ambient";
import { LogoMark } from "@/components/logo-mark";
import { fetchClientReport, type ClientReport } from "@/lib/bot";
import { supportWhatsappUrl } from "@/lib/config";
import { demoReport } from "@/lib/demo-report";
import { EspaceIntro } from "./intro";
import { LogoutButton, RememberDevice } from "./remember-device";
import "../../landing.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Mon espace · Evolutio",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const fmtMonth = (key: string) => MONTHS[Number(key.slice(5, 7)) - 1] ?? key;
const fmtDate = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" }) : "");
const num = (n: number | null, digits = 1) => (n == null ? "–" : n.toLocaleString("fr-FR", { minimumFractionDigits: digits, maximumFractionDigits: digits }));

function Stars({ value }: { value: number }) {
  return (
    <span className="esp-stars" aria-label={`${value} étoile${value > 1 ? "s" : ""} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <i key={i} className={i <= value ? "on" : ""} aria-hidden="true">
          ★
        </i>
      ))}
    </span>
  );
}

function MonthsChart({ months }: { months: ClientReport["months"] }) {
  const max = Math.max(1, ...months.map((m) => m.count));
  const W = 560;
  const H = 180;
  const gap = 18;
  const bw = (W - gap * (months.length - 1)) / months.length;
  return (
    <svg className="esp-chart" viewBox={`0 0 ${W} ${H + 46}`} role="img" aria-label="Nombre d'avis reçus par mois">
      <line x1="0" x2={W} y1={H} y2={H} className="base" />
      {months.map((m, i) => {
        const h = Math.max(2, (m.count / max) * (H - 24));
        const x = i * (bw + gap);
        const last = i === months.length - 1;
        return (
          <g key={m.month}>
            <title>{`${fmtMonth(m.month)} : ${m.count} avis${m.average != null ? `, note moyenne ${num(m.average)}` : ""}`}</title>
            <rect x={x} y={H - h} width={bw} height={h} rx="4" className={last ? "esp-bar now" : "esp-bar"} />
            <text x={x + bw / 2} y={H - h - 8} textAnchor="middle" className="val">
              {m.count}
            </text>
            <text x={x + bw / 2} y={H + 20} textAnchor="middle" className="lab">
              {fmtMonth(m.month)}
            </text>
            {m.average != null ? (
              <text x={x + bw / 2} y={H + 38} textAnchor="middle" className="sub">
                {num(m.average)} ★
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

export default async function EspacePage({ params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params;
  const demo = jeton === "demo";
  const report = demo ? demoReport() : await fetchClientReport(jeton);
  if (report === "not-found") notFound();

  const wa = supportWhatsappUrl("Bonjour, j'ai une question sur mon espace Evolutio.");

  return (
    <div className="lp lx legal-page esp">
      <AmbientField />
      <header className="lp-nav">
        <div className="wrap row">
          <Link href="/" className="logo" aria-label="Evolutio, accueil">
            <LogoMark />
          </Link>
          <span className="esp-tag">Mon espace</span>
          {!demo && report !== "unavailable" ? <LogoutButton /> : null}
        </div>
      </header>
      <main className="wrap esp-main">
        {report === "unavailable" ? (
          <section className="esp-empty">
            <h1>Votre espace revient dans un instant.</h1>
            <p>Nous n&apos;arrivons pas à charger vos chiffres pour le moment. Réessayez dans quelques minutes.</p>
            {wa ? (
              <a className="btn btn-light" href={wa} target="_blank" rel="noreferrer">
                Nous écrire sur WhatsApp
              </a>
            ) : null}
          </section>
        ) : (
          <>
            {!demo ? <RememberDevice token={jeton} /> : null}
            {demo ? <p className="esp-demo">Exemple de démonstration : établissement et avis fictifs.</p> : null}
            <EspaceIntro />
            <section className="esp-head">
              <p className="ev-kicker">Suivi depuis le {fmtDate(report.establishment.since)}</p>
              <h1>{report.establishment.name}</h1>
              {report.establishment.city ? <p className="esp-city">{report.establishment.city}</p> : null}
            </section>

            <section className="esp-kpis" aria-label="Chiffres clés">
              <div>
                <span>Note moyenne</span>
                <strong>{num(report.stats.average)}</strong>
                <small>sur 5</small>
              </div>
              <div>
                <span>Avis reçus</span>
                <strong>{report.stats.total}</strong>
                <small>dont {report.stats.thisMonth} ce mois-ci</small>
              </div>
              <div>
                <span>Taux de réponse</span>
                <strong>{report.stats.responseRate == null ? "–" : `${report.stats.responseRate} %`}</strong>
                <small>{report.stats.answered} avis répondus</small>
              </div>
              <div className={report.stats.waiting ? "hot" : ""}>
                <span>À valider</span>
                <strong>{report.stats.waiting}</strong>
                <small>{report.stats.waiting ? "sur WhatsApp" : "rien en attente"}</small>
              </div>
            </section>

            <section className="esp-grid">
              <div className="esp-card">
                <h2>Objectif : {report.goal.target} nouveaux avis en {report.goal.days} jours</h2>
                <div className="esp-gauge" role="progressbar" aria-valuemin={0} aria-valuemax={report.goal.target} aria-valuenow={Math.min(report.goal.current, report.goal.target)}>
                  <i style={{ width: `${Math.min(100, (report.goal.current / report.goal.target) * 100)}%` }} className={report.goal.reached ? "done" : ""} />
                </div>
                <p className="esp-gauge-txt">
                  <b>
                    {report.goal.current} / {report.goal.target} avis
                  </b>
                  {report.goal.reached ? <span className="esp-ok">Objectif atteint</span> : <span>{report.goal.daysLeft} jours restants</span>}
                </p>
                <p className="esp-note">
                  {report.goal.reached
                    ? "Bravo. Gardez le QR code bien visible sur le comptoir pour continuer sur cette lancée."
                    : "Pensez à montrer le QR code du comptoir à vos clients contents : c'est ce qui fait la différence."}
                </p>
              </div>
              <div className="esp-card">
                <h2>Répartition des notes</h2>
                <ul className="esp-dist">
                  {report.distribution.map((d) => {
                    const max = Math.max(1, ...report.distribution.map((x) => x.count));
                    return (
                      <li key={d.stars}>
                        <span>{d.stars} ★</span>
                        <i>
                          <b style={{ width: `${(d.count / max) * 100}%` }} />
                        </i>
                        <em>{d.count}</em>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>

            <section className="esp-card">
              <h2>Avis reçus par mois</h2>
              <MonthsChart months={report.months} />
            </section>

            <section className="esp-card">
              <h2>Derniers avis</h2>
              {report.reviews.length ? (
                <ul className="esp-reviews">
                  {report.reviews.map((r, i) => (
                    <li key={i}>
                      <div className="esp-rev-top">
                        <b>{r.author}</b>
                        <Stars value={r.stars} />
                        <time>{fmtDate(r.date)}</time>
                        <span className={`esp-badge s-${r.status}`}>{r.statusLabel}</span>
                      </div>
                      {r.text ? <p className="esp-rev-text">{r.text}</p> : <p className="esp-rev-text muted">Note sans commentaire.</p>}
                      {r.reply ? (
                        <div className="esp-reply">
                          <span>Votre réponse{r.repliedAt ? `, publiée le ${fmtDate(r.repliedAt)}` : ""}</span>
                          <p>{r.reply}</p>
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="esp-note">Aucun avis pour l&apos;instant. Ils apparaîtront ici dès leur arrivée.</p>
              )}
            </section>

            <footer className="esp-foot">
              <p>Cette page est privée : ne partagez pas son lien.</p>
              {wa ? (
                <a href={wa} target="_blank" rel="noreferrer">
                  Une question ? Écrivez-nous sur WhatsApp
                </a>
              ) : null}
            </footer>
          </>
        )}
      </main>
    </div>
  );
}
