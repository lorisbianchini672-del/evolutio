import assert from "node:assert/strict";
import { test } from "node:test";
import {
  distanceMeters,
  fiveStarsToReach,
  guaranteeProgress,
  guaranteeTerms,
  monthlyPhoneText,
  parseMerchantReply,
  rivalToBeat,
  type Place,
} from "../src/lib/launch.ts";

const DAY = 86400000;

test("garantie : termes par défaut et réglables", () => {
  assert.deepEqual(guaranteeTerms({}), { reviews: 10, days: 60 });
  assert.deepEqual(guaranteeTerms({ GUARANTEE_REVIEWS: "15", GUARANTEE_DAYS: "90" }), { reviews: 15, days: 90 });
  assert.deepEqual(guaranteeTerms({ GUARANTEE_REVIEWS: "abc", GUARANTEE_DAYS: "-3" }), { reviews: 10, days: 60 });
});

test("garantie : compte seulement les avis de la période", () => {
  const start = new Date("2026-01-01T00:00:00Z");
  const now = new Date(start.getTime() + 20 * DAY);
  const dates = [
    new Date(start.getTime() - DAY).toISOString(), // avant : ignoré
    ...[1, 3, 5, 8, 12, 19].map((d) => new Date(start.getTime() + d * DAY).toISOString()),
  ];
  const p = guaranteeProgress({ start: start.toISOString(), reviewDates: dates, target: 10, days: 60, now });
  assert.equal(p.count, 6);
  assert.equal(p.day, 21);
  assert.equal(p.daysLeft, 40);
  assert.equal(p.done, false);
  assert.equal(p.expired, false);
  assert.equal(p.onTrack, true);
  assert.ok(Math.abs(p.ratio - 0.6) < 1e-9);
});

test("garantie : atteinte, puis expirée sans être atteinte", () => {
  const start = "2026-01-01T00:00:00Z";
  const s = new Date(start).getTime();
  const ten = Array.from({ length: 10 }, (_, i) => new Date(s + (i + 1) * DAY).toISOString());
  const done = guaranteeProgress({ start, reviewDates: ten, target: 10, days: 60, now: new Date(s + 15 * DAY) });
  assert.equal(done.done, true);
  assert.equal(done.ratio, 1);
  const late = guaranteeProgress({ start, reviewDates: ten.slice(0, 3), target: 10, days: 60, now: new Date(s + 61 * DAY) });
  assert.equal(late.expired, true);
  assert.equal(late.onTrack, false);
  assert.equal(late.daysLeft, 0);
});

test("fiveStarsToReach : calcul et cas limites", () => {
  // 4,2 sur 37 avis → 4,7 : n = 37 × 0,5 / 0,3 = 61,7 → 62
  assert.equal(fiveStarsToReach(4.2, 37, 4.7), 62);
  const n = fiveStarsToReach(4.2, 37, 4.7) as number;
  assert.ok((4.2 * 37 + 5 * n) / (37 + n) >= 4.7);
  assert.ok((4.2 * 37 + 5 * (n - 1)) / (37 + n - 1) < 4.7);
  assert.equal(fiveStarsToReach(4.8, 10, 4.5), null);
  assert.equal(fiveStarsToReach(4.0, 10, 5), null);
});

test("distanceMeters : Bellecour → Terreaux environ 1,3 km", () => {
  const d = distanceMeters({ latitude: 45.7578, longitude: 4.832 }, { latitude: 45.7675, longitude: 4.8336 });
  assert.ok(d > 1000 && d < 1200, String(d));
});

test("rivalToBeat : le plus proche parmi ceux qui font mieux", () => {
  const own: Place = { id: "a", name: "Moi", rating: 4.2, reviewCount: 37, location: { latitude: 45.76, longitude: 4.83 } };
  const rivals: Place[] = [
    { id: "b", name: "Loin et meilleur", rating: 4.8, reviewCount: 300, location: { latitude: 45.77, longitude: 4.83 } },
    { id: "c", name: "Proche et meilleur", rating: 4.6, reviewCount: 120, location: { latitude: 45.761, longitude: 4.83 } },
    { id: "d", name: "Proche mais moins bon", rating: 3.9, reviewCount: 80, location: { latitude: 45.7601, longitude: 4.83 } },
  ];
  const gap = rivalToBeat(own, rivals);
  assert.equal(gap?.rival.id, "c");
  assert.equal(gap?.moreReviews, 83);
  assert.ok((gap?.fiveStars ?? 0) > 0);
  assert.ok((gap?.distance ?? 0) > 100 && (gap?.distance ?? 0) < 130);
  assert.equal(rivalToBeat({ ...own, rating: 4.9 }, rivals), null);
});

test("parseMerchantReply : oui, non, aide, consigne", () => {
  assert.deepEqual(parseMerchantReply("OUI"), { kind: "publish" });
  assert.deepEqual(parseMerchantReply(" ok ! "), { kind: "publish" });
  assert.deepEqual(parseMerchantReply("Valide"), { kind: "publish" });
  assert.deepEqual(parseMerchantReply("non"), { kind: "skip" });
  assert.deepEqual(parseMerchantReply("Plus tard"), { kind: "skip" });
  assert.deepEqual(parseMerchantReply("aide"), { kind: "help" });
  assert.deepEqual(parseMerchantReply(""), { kind: "help" });
  assert.deepEqual(parseMerchantReply("Plus court et sans emoji"), { kind: "rewrite", instruction: "Plus court et sans emoji" });
  // « oui mais… » n'est pas un oui : c'est une consigne
  assert.equal(parseMerchantReply("oui mais enlève la dernière phrase").kind, "rewrite");
});

test("monthlyPhoneText : chiffres, tendance et parrainage", () => {
  const text = monthlyPhoneText({
    business: "Boulangerie des Halles",
    label: "novembre 2026",
    received: 8,
    average: 4.7,
    previousAverage: 4.5,
    overallAverage: 4.6,
    responseRate: 100,
    appUrl: "https://exemple.fr/app",
    referralUrl: "https://exemple.fr/inscription?parrain=ABC",
  });
  assert.match(text, /8 nouveaux avis/);
  assert.match(text, /4,7\/5 \(en hausse, 4,5/);
  assert.match(text, /100 % des avis du mois/);
  assert.match(text, /parrain=ABC/);
  const single = monthlyPhoneText({
    business: "",
    label: "mai 2026",
    received: 1,
    average: null,
    previousAverage: null,
    overallAverage: null,
    responseRate: null,
    appUrl: "x",
  });
  assert.match(single, /1 nouvel avis/);
  assert.doesNotMatch(single, /parrain/);
});

test("guaranteeVisible : masquée 30 jours après une période manquée", async () => {
  const { guaranteeVisible } = await import("../src/lib/launch.ts");
  const start = "2026-01-01T00:00:00Z";
  const s = new Date(start).getTime();
  const p = guaranteeProgress({ start, reviewDates: [], target: 10, days: 60, now: new Date(s + 61 * DAY) });
  assert.equal(guaranteeVisible(p, new Date(s + 70 * DAY)), true);
  assert.equal(guaranteeVisible(p, new Date(s + 95 * DAY)), false);
});
