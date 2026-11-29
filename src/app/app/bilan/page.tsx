import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { parseStaffNames, staffMentions, yearRecap, type GrowthReview } from "@/lib/growth";
import { formatRating } from "@/lib/report";
import { requireSubscriber } from "@/lib/session";

export const metadata = { title: "Bilan de l'année" };

export default async function RecapPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const { supabase, account } = await requireSubscriber();
  const { data } = await supabase.from("reviews").select("rating, comment, review_created_at, status, is_demo").limit(10000);
  const all = (data ?? []) as (GrowthReview & { is_demo: boolean })[];
  const real = all.filter((r) => !r.is_demo);
  const reviews = real.length ? real : all;
  const years = [...new Set(reviews.map((r) => new Date(r.review_created_at).getUTCFullYear()))].sort((a, b) => b - a);
  const asked = Number(params.annee);
  const year = years.includes(asked) ? asked : (years[0] ?? new Date().getFullYear());
  const staffNames = parseStaffNames(account.staff_names ?? "");
  const recap = yearRecap(reviews, year, { staffNames, businessName: account.business_name });
  const team = staffMentions(
    reviews.filter((r) => new Date(r.review_created_at).getUTCFullYear() === year),
    staffNames,
  );
  const name = account.business_name || "notre établissement";
  const caption = [
    `Notre année ${year} en avis Google : ${recap.count} avis, ${formatRating(recap.average)} de moyenne et ${recap.fiveStars} avis 5 étoiles.`,
    "Merci à chacun d'entre vous d'avoir pris le temps d'écrire.",
    `L'équipe ${name}`,
  ].join("\n");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="page-title">Bilan {year}</h1>
        <p className="text-sm text-stone-600">Votre année en avis, prête à partager avec vos clients.</p>
      </div>

      {years.length > 1 && (
        <nav className="seg" aria-label="Année">
          {years.map((y) => (
            <Link key={y} href={`/app/bilan?annee=${y}`} aria-current={y === year ? "page" : undefined}>
              {y}
            </Link>
          ))}
        </nav>
      )}

      {recap.count === 0 ? (
        <p className="card text-sm text-stone-600">Aucun avis sur cette année pour l&apos;instant.</p>
      ) : (
        <div className="recap-grid">
          <section className="card space-y-4" aria-labelledby="t-recap">
            <h2 id="t-recap" className="font-semibold">
              Vos chiffres
            </h2>
            <div className="report-grid">
              <div>
                <p className="report-n">{recap.count}</p>
                <p className="report-l">
                  avis reçus
                  {recap.growth !== null && ` (${recap.growth > 0 ? "+" : ""}${recap.growth} % sur un an)`}
                </p>
              </div>
              <div>
                <p className="report-n">{formatRating(recap.average)}</p>
                <p className="report-l">note moyenne</p>
              </div>
              <div>
                <p className="report-n">{recap.fiveStars}</p>
                <p className="report-l">avis 5 étoiles</p>
              </div>
              <div>
                <p className="report-n">{recap.responseRate === null ? "–" : `${recap.responseRate} %`}</p>
                <p className="report-l">avis répondus</p>
              </div>
            </div>
            <dl className="recap-list">
              {recap.bestMonth && (
                <div>
                  <dt>Mois record</dt>
                  <dd>
                    {recap.bestMonth.label}, {recap.bestMonth.count} avis
                  </dd>
                </div>
              )}
              {recap.topWords.length > 0 && (
                <div>
                  <dt>Les mots de vos clients</dt>
                  <dd>{recap.topWords.map((w) => `${w.word} (${w.count})`).join(" · ")}</dd>
                </div>
              )}
            </dl>

            <div className="space-y-2 border-t border-stone-200 pt-4">
              <h3 className="font-semibold">L&apos;équipe la plus citée</h3>
              {team.length ? (
                <ol className="podium">
                  {team.slice(0, 5).map((s, i) => (
                    <li key={s.name}>
                      <span className="podium-rank">{i + 1}</span>
                      <span className="podium-name">{s.name}</span>
                      <span className="podium-n">
                        {s.count} avis · {formatRating(s.average)}★
                      </span>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="hint">
                  {staffNames.length
                    ? "Aucun prénom de l'équipe cité cette année."
                    : "Ajoutez les prénoms de votre équipe dans les réglages pour voir qui vos clients citent le plus."}{" "}
                  <Link className="link" href="/app/reglages">
                    Réglages
                  </Link>
                </p>
              )}
            </div>
          </section>

          <section className="card space-y-4" aria-labelledby="t-share">
            <h2 id="t-share" className="font-semibold">
              À partager
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="recap-img" src={`/api/bilan?annee=${year}`} alt={`Bilan ${year} de ${name}`} width={1080} height={1920} />
            <div className="actions">
              <a className="btn btn-primary" href={`/api/bilan?annee=${year}`} download={`bilan-${year}.png`}>
                Télécharger l&apos;image
              </a>
              <a className="btn btn-secondary" href={`/api/bilan?annee=${year}&theme=sombre`} download={`bilan-${year}-sombre.png`}>
                Version sombre
              </a>
              <CopyButton text={caption} label="Copier le texte du post" />
            </div>
            <p className="hint">Format story (1080 × 1920). Aucun nom de client n&apos;apparaît, seulement vos chiffres.</p>
          </section>
        </div>
      )}
    </div>
  );
}
