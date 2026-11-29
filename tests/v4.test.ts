import assert from "node:assert/strict";
import { test } from "node:test";
import {
  detectCrisis,
  easter,
  frenchHolidays,
  mysteryFallback,
  parseStaffNames,
  projectRating,
  reportDossier,
  staffMentions,
  suggestStaffNames,
  suspicionSignals,
  topWords,
  upcomingHoliday,
  yearRecap,
  type GrowthReview,
} from "../src/lib/growth.ts";
import { parseInsights } from "../src/lib/prompt.ts";

const NOW = new Date("2026-11-29T12:00:00Z");
const daysAgo = (d: number) => new Date(NOW.getTime() - d * 86_400_000).toISOString();
const r = (rating: number, comment: string | null, d: number, extra: Partial<GrowthReview> = {}): GrowthReview => ({
  rating,
  comment,
  review_created_at: daysAgo(d),
  ...extra,
});

test("équipe : liste des prénoms et mentions, accents et casse ignorés", () => {
  assert.deepEqual(parseStaffNames("Julie, marc ; Julie\nSofia, X"), ["Julie", "marc", "Sofia"]);
  const reviews = [r(5, "Merci à JULIE !", 1), r(4, "Marc était top, julie aussi", 2), r(5, "Juliette adorable", 3)];
  const scores = staffMentions(reviews, ["Julie", "Marc", "Sofia"]);
  assert.deepEqual(
    scores.map((s) => [s.name, s.count]),
    [
      ["Julie", 2],
      ["Marc", 1],
    ],
  );
});

test("équipe : suggestion de prénoms cités au moins deux fois", () => {
  const reviews = [r(5, "Merci à Inès pour son accueil", 1), r(5, "Un grand bravo à Inès", 2), r(5, "Merci Google", 3), r(5, "Merci à Google", 4)];
  assert.deepEqual(suggestStaffNames(reviews), ["Inès"]);
  assert.deepEqual(suggestStaffNames(reviews, ["ines"]), []);
});

test("bilan : chiffres de l'année, meilleur mois et mots fréquents", () => {
  const reviews: GrowthReview[] = [
    { rating: 5, comment: "Les croissants sont incroyables", review_created_at: "2026-07-02T10:00:00Z", status: "published" },
    { rating: 4, comment: "Bons croissants, attente longue", review_created_at: "2026-07-20T10:00:00Z", status: "published" },
    { rating: 3, comment: "Attente trop longue le samedi", review_created_at: "2026-03-01T10:00:00Z", status: "new" },
    { rating: 5, comment: "Ancien avis", review_created_at: "2025-05-01T10:00:00Z" },
  ];
  const recap = yearRecap(reviews, 2026);
  assert.equal(recap.count, 3);
  assert.equal(recap.average, 4);
  assert.equal(recap.fiveStars, 1);
  assert.equal(recap.responseRate, 67);
  assert.deepEqual(recap.bestMonth, { label: "juillet", count: 2 });
  assert.equal(recap.growth, 200);
  assert.deepEqual(
    recap.topWords.map((w) => w.word),
    ["croissants"],
  );
  assert.deepEqual(topWords(["Boulangerie Dupont top", "boulangerie dupont"], 5, ["Boulangerie Dupont"]), []);
});

test("simulateur : rythme, projection et plan d'action", () => {
  // 20 anciens avis à 5, puis 13 avis récents à 3 (≈ 1 par semaine) : la note baisse.
  const reviews = [...Array.from({ length: 20 }, (_, i) => r(5, null, 200 + i)), ...Array.from({ length: 13 }, (_, i) => r(3, null, 1 + i * 6))];
  const p = projectRating(reviews, { now: NOW, weeks: 12, extraPerWeek: 5 });
  assert.equal(p.count, 33);
  assert.equal(p.current, 4.2);
  assert.equal(p.perWeek, 1);
  assert.equal(p.recentAverage, 3);
  assert.ok((p.projected ?? 5) < (p.current ?? 0));
  assert.ok((p.withPlan ?? 0) > (p.projected ?? 5));
  assert.equal(p.dropWarning?.threshold, 4.0);
  const empty = projectRating([], { now: NOW });
  assert.equal(empty.current, null);
  assert.equal(empty.projected, null);
});

test("crise : vague d'avis négatifs en 24 h", () => {
  const calm = [r(1, "Bof", 0.2), r(5, "Top", 0.3), r(2, null, 10)];
  assert.equal(detectCrisis(calm, NOW).active, false);
  const wave = [r(1, null, 0.1), r(1, null, 0.2), r(1, "Nul", 0.4), r(2, null, 0.9), r(1, null, 30)];
  const c = detectCrisis(wave, NOW);
  assert.equal(c.active, true);
  assert.equal(c.low24h, 4);
});

test("avis suspects : motifs objectifs, jamais sur un avis positif", () => {
  assert.deepEqual(suspicionSignals(r(5, null, 1)), []);
  const signals = suspicionSignals(r(1, "Escrocs ! Allez plutôt chez Boulangerie Martin www.martin.fr", 1), {
    crisis: true,
    competitorNames: ["Boulangerie Martin"],
  });
  assert.equal(signals.length, 4);
  assert.match(signals.join(" "), /concurrent/);
  const empty = suspicionSignals(r(1, null, 1));
  assert.equal(empty.length, 1);
  const dossier = reportDossier(r(1, null, 1, { reviewer_name: "Paul" }), empty, { name: "Atelier Sève" });
  assert.match(dossier, /Atelier Sève/);
  assert.match(dossier, /Paul/);
  assert.match(dossier, /- Note sans aucun texte/);
});

test("jours fériés : Pâques, Ascension et prochain férié", () => {
  assert.equal(easter(2026).toISOString().slice(0, 10), "2026-04-05");
  assert.equal(easter(2027).toISOString().slice(0, 10), "2027-03-28");
  const h2026 = frenchHolidays(2026);
  assert.equal(h2026.length, 11);
  assert.ok(h2026.some((h) => h.name === "Ascension" && h.date === "2026-05-14"));
  assert.deepEqual(upcomingHoliday(new Date("2026-12-20T09:00:00Z"), 10), { date: "2026-12-25", name: "Noël", inDays: 5 });
  assert.equal(upcomingHoliday(new Date("2026-12-26T09:00:00Z"), 3), null);
  assert.equal(upcomingHoliday(new Date("2026-12-29T09:00:00Z"), 5)?.name, "Jour de l'an");
});

test("client mystère : comparaison franche avec le meilleur concurrent", () => {
  const lines = mysteryFallback({
    businessName: "Atelier Sève",
    rating: 4.3,
    reviewCount: 40,
    auditMissing: [{ label: "Photos récentes", advice: "ajoutez des photos de moins de 3 mois." }],
    rivals: [
      { name: "Salon B", rating: 4.8, reviewCount: 210 },
      { name: "Salon C", rating: 4.1, reviewCount: 30 },
    ],
    irritants: ["l'attente"],
    responseRate: 40,
  });
  assert.match(lines[0], /Salon B/);
  assert.ok(lines.some((l) => l.includes("40 %")));
  assert.ok(lines.some((l) => l.includes("Photos récentes")));
});

test("synthèse : les souhaits des clients sont lus quand ils existent", () => {
  const text = JSON.stringify({
    forces: [{ theme: "Accueil", detail: "Souvent cité." }],
    irritants: [],
    action: "Ouvrir le dimanche matin.",
    wishes: [{ theme: "Ouverture dimanche", detail: "4 avis regrettent la fermeture du dimanche." }],
  });
  assert.equal(parseInsights(text)?.wishes?.[0].theme, "Ouverture dimanche");
  assert.equal(parseInsights(text.replace(/"wishes".*\]/, '"wishes":[]'))?.wishes, undefined);
});
