import assert from "node:assert/strict";
import { test } from "node:test";
import { extractReply } from "../src/lib/prompt.ts";
import { analyzeReview, engineReply, fallbackReply } from "../src/lib/reply-engine.ts";

const S = { signature: "", private_contact: "contact@halles.fr", tone: "chaleureux" as const };
const reply = (rating: number, comment: string | null, name: string | null = null) => engineReply({ reviewer_name: name, rating, comment }, S);

test("moteur : des avis différents donnent des réponses différentes", () => {
  const reviews: [number, string][] = [
    [5, "Accueil adorable et pain encore tiède à 7 h."],
    [2, "Plus de quarante minutes d'attente samedi. Dommage, le pain est bon."],
    [4, "Très bonnes viennoiseries, un peu d'attente le dimanche."],
    [5, "Client depuis des années, toujours un plaisir. Je recommande !"],
    [1, "Trop cher pour ce que c'est."],
    [3, "Correct sans plus, la vendeuse n'était pas très aimable."],
    [5, "Le meilleur croissant du quartier, bravo."],
    [4, "C'était bien."],
    [2, "Commande oubliée, personne au téléphone."],
    [5, "Super ambiance et conseils au top."],
  ];
  const out = reviews.map(([r, c]) => reply(r, c));
  assert.ok(new Set(out).size >= 9, out.join("\n"));
  // Même avis, même réponse (stable)
  assert.equal(reply(5, "Accueil adorable et pain encore tiède à 7 h."), out[0]);
});

test("moteur : reprend ce que dit l'avis, sans rien promettre", () => {
  const wait = reply(2, "Plus de quarante minutes d'attente samedi. Dommage, le pain est bon.", "Thomas B.");
  assert.match(wait, /attente|délai/);
  assert.match(wait, /contact@halles\.fr/);
  assert.match(wait, /Thomas/);
  assert.doesNotMatch(wait, /Thomas B/);
  assert.doesNotMatch(wait, /rembours|offert|gratuit|geste commercial/i);
  const price = reply(1, "Trop cher pour ce que c'est.");
  assert.match(price, /prix|tarif/);
});

test("moteur : cas bizarres (charabia, insultes, pub, émojis, vide)", () => {
  const gib = reply(5, "asdkj qwe zzz lol");
  assert.equal(analyzeReview({ reviewer_name: null, rating: 5, comment: "asdkj qwe zzz lol" }).kind, "gibberish");
  assert.match(gib, /incomplet|perdue/);
  const insult = reply(1, "Bande de connards, plus jamais", "Paul");
  assert.match(insult, /ton de ce message|sur ce ton/);
  assert.doesNotMatch(insult, /connard/i);
  const spam = reply(5, "Gagnez de l'argent facile sur www.crypto-gain.com");
  assert.doesNotMatch(spam, /crypto|www/);
  assert.match(reply(5, "🔥🔥👍"), /emoji/);
  assert.match(reply(2, null), /contact@halles\.fr/);
  assert.match(reply(5, null, "Nadia"), /Nadia/);
});

test("moteur : note et texte qui se contredisent, question, prénom d'employé", () => {
  assert.match(reply(1, "Super accueil, tout était parfait, merci à Julie !"), /ne semble pas tout à fait correspondre/);
  assert.match(reply(1, "Super accueil, tout était parfait, merci à Julie !"), /Julie/);
  assert.match(reply(5, "Trop cher et service très lent."), /pointé ce qui n'allait pas/);
  assert.match(reply(3, "Vous êtes ouverts le dimanche ?"), /question/);
});

test("moteur : comprend l'ironie", () => {
  const a = analyzeReview({ reviewer_name: null, rating: 1, comment: "Super, 1 heure d'attente, vraiment génial..." });
  assert.equal(a.mood, "neg");
  const r = reply(1, "Super, 1 heure d'attente, vraiment génial...");
  assert.match(r, /attente|délai/);
  assert.doesNotMatch(r, /Ravis|plu|plaisir/);
});

test("moteur : répond en anglais à un avis en anglais", () => {
  const en = reply(5, "Great food and very friendly staff, would recommend!", "John Smith");
  assert.match(en, /^Hi John|^Hello John|^Thank you John/);
  assert.doesNotMatch(en, /Bonjour|merci/);
});

test("moteur : ton professionnel sans point d'exclamation, signature ajoutée", () => {
  const pro = engineReply({ reviewer_name: "Léa", rating: 5, comment: "Excellent, je recommande !" }, { ...S, tone: "professionnel", signature: "L'équipe" });
  assert.doesNotMatch(pro.split("\n")[0], /!/);
  assert.match(pro, /\nL'équipe$/);
});

test("secours santé : rien sur le patient", () => {
  const h = fallbackReply({ reviewer_name: null, rating: 1, comment: "Attente énorme" }, { ...S, sector: "sante" });
  assert.match(h, /contacter directement le cabinet/);
  assert.doesNotMatch(h, /attente/);
});

test("extractReply : garde la réponse, jette l'analyse", () => {
  assert.equal(extractReply("<analyse>Cas : mitigé.</analyse>\n<reponse>Bonjour Thomas, merci.</reponse>"), "Bonjour Thomas, merci.");
  assert.equal(extractReply("<analyse>x</analyse>Bonjour, merci."), "Bonjour, merci.");
  assert.equal(extractReply("« Bonjour, merci. »"), "Bonjour, merci.");
  assert.equal(extractReply("<reponse>Bonjour, réponse coupée"), "Bonjour, réponse coupée");
});
