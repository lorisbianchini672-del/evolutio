// Moteur de réponse sans IA : lit vraiment l'avis (thèmes, ton, langue, cas bizarres) et compose
// une réponse adaptée, différente d'un avis à l'autre. Sert quand aucune clé d'IA n'est branchée,
// ou quand l'IA ne répond pas. Il n'invente rien : il ne reprend que ce que l'avis dit.
// Fonctions pures, testées dans tests/reply-engine.test.ts.

import type { Sector } from "./config";

export type EngineReview = { reviewer_name: string | null; rating: number; comment: string | null };
export type EngineSettings = { signature: string; private_contact: string; tone: "chaleureux" | "professionnel" | "decontracte" };

type Lang = "fr" | "en";
type Polarity = "pos" | "neg";
type Kind = "empty" | "emoji" | "gibberish" | "spam" | "insult" | "text";
type ThemeId = "attente" | "prix" | "accueil" | "qualite" | "proprete" | "ambiance" | "conseil" | "rapidite" | "contact";

export type Analysis = {
  lang: Lang;
  kind: Kind;
  /** Ressenti global du texte (indépendamment de la note). */
  mood: Polarity | "mixed" | "neutral";
  /** La note et le texte disent l'inverse l'un de l'autre. */
  mismatch: "stars-high-text-bad" | "stars-low-text-good" | null;
  themes: { id: ThemeId; polarity: Polarity }[];
  question: boolean;
  staff: string | null;
  loyal: boolean;
  recommends: boolean;
};

// ---- Lecture de l'avis ------------------------------------------------------------------------

function fold(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

const EN_WORDS = /\b(the|and|was|were|very|great|good|bad|food|staff|service|place|would|recommend|nice|friendly|but|with|this|they|we|i)\b/g;
const FR_WORDS = /\b(le|la|les|et|tres|bon|bonne|mais|avec|est|etait|nous|je|un|une|des|pas|tres|accueil|merci)\b/g;

/** Mots courants (sans accents) : un texte qui n'en contient aucun est suspect. */
const COMMON = new Set(
  (
    "le la les et tres bon bonne mais avec est etait nous je un une des pas accueil merci de du en a au aux on il elle tout tous vous votre vos " +
    "ce cette ces qui que pour sur dans plus moins bien mal tres trop rien jamais encore deja fait faire vraiment super top cool " +
    "the and was were very great good bad food staff service place would recommend nice friendly but with this they we it is are of to in for"
  ).split(" "),
);

function detectLang(text: string): Lang {
  const f = fold(text);
  const en = (f.match(EN_WORDS) ?? []).length;
  const fr = (f.match(FR_WORDS) ?? []).length;
  return en > fr && en >= 2 ? "en" : "fr";
}

const POS = [
  "super", "top", "parfait", "excellent", "genial", "bravo", "merci", "delicieu", "bon ", "bonne", "tres bien", "adore", "ravi", "sympa",
  "agreable", "aimable", "souriant", "chaleureu", "professionnel", "efficace", "rapide", "recommande", "impeccable", "magnifique", "incroyable",
  "au top", "nickel", "qualite", "frais", "copieu", "genereu", "a l'ecoute", "conseil", "propre", "calme", "beau", "belle", "meilleur",
  "great", "excellent", "amazing", "perfect", "friendly", "delicious", "lovely", "awesome", "fantastic", "recommend", "clean", "helpful",
  "best", "nice", "good", "kind", "quick", "fast", "fresh",
  "adorable", "formidable", "exceptionnel", "sublime", "fantastique", "chouette", "plaisir", "regal", "miam", "succulent", "parfaite",
  "love", "loved", "wonderful", "superb",
];
const NEG = [
  "nul", "decu", "decevant", "deception", "horrible", "catastroph", "inadmissible", "lamentable", "mauvais", "pas bon", "pas terrible",
  "attente", "attendu", "long", "lent", "retard", "cher", "trop cher", "hors de prix", "froid", "sale", "desagreable", "impoli", "aggressi",
  "agressi", "mal ", "rate", "oubli", "jamais", "plus jamais", "arnaque", "honte", "erreur", "probleme", "dommage", "bof", "moyen", "pas aimable",
  "personne pour", "sans excuse", "injoignable", "ferme", "annule", "brule", "sec", "fade",
  "bad", "terrible", "awful", "rude", "slow", "dirty", "expensive", "overpriced", "cold", "disappoint", "never", "worst", "wait", "waited",
  "late", "poor", "mediocre", "horrible", "unfriendly",
];

// Chaque mot est cherché en début de mot (« bon » trouve « bonne », pas « bonjour » grâce aux mots composés traités à part).
const toRe = (w: string) => new RegExp(`(^|[^a-z])${w.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`);
const POS_RE = POS.map(toRe);
const NEG_RE = NEG.map(toRe);

function score(sentence: string): number {
  const f = ` ${fold(sentence).replace(/bonjour|bonsoir|bonne journee|bonne soiree/g, " ")} `;
  let s = 0;
  for (const re of POS_RE) if (re.test(f)) s += 1;
  for (const re of NEG_RE) if (re.test(f)) s -= 1.2;
  // « pas bon », « pas terrible », « pas aimable » : la négation annule le mot positif qu'elle porte
  if (/\bpas (tres )?(bon|bonne|terrible|aimable|agreable|propre|frais)/.test(f)) s -= 1;
  // « pas de souci », « rien à redire » : négations qui veulent dire du bien
  if (/(pas de souci|rien a redire|aucun probleme|jamais decu|no problem|never disappoint)/.test(f)) s += 2.5;
  return s;
}

const THEMES: { id: ThemeId; re: RegExp }[] = [
  { id: "attente", re: /(attente|attendu|attendre|patienter|long|lent|retard|delai|minutes|queue|wait|slow|late)/ },
  { id: "prix", re: /(prix|cher|tarif|addition|facture|rapport qualite|abordable|euros?|€|price|expensive|cheap|value|overpriced|bill)/ },
  { id: "accueil", re: /(accueil|accueillant|souriant|aimable|sympa|personnel|equipe|serveu|vendeu|patron|gerant|desagreable|impoli|staff|friendly|rude|welcom|team|owner|waiter|waitress)/ },
  { id: "qualite", re: /(delicieu|qualite|frais|gout|saveur|plat|pain|baguette|viennoiserie|patisserie|croissant|coupe|couleur|travail|finition|resultat|reparation|produit|cuisine|food|tasty|delicious|quality|fresh|dish|meal|bread|haircut|work)/ },
  { id: "proprete", re: /(propre|proprete|sale|hygiene|clean|dirty)/ },
  { id: "ambiance", re: /(ambiance|cadre|deco|musique|calme|bruyant|cosy|chaleureux|atmosphere|cozy|noisy|vibe)/ },
  { id: "conseil", re: /(conseil|explique|explication|a l'ecoute|pedagog|advice|explained|helpful|listened)/ },
  { id: "rapidite", re: /(rapide|rapidement|efficace|vite|reactif|quick|fast|efficient|prompt)/ },
  { id: "contact", re: /(telephone|injoignable|repond pas|mail|reservation|rendez-vous|rdv|phone|booking|appointment|email)/ },
];

// Un thème se cherche en début de mot : sinon « excellent » contient « lent » et « chocolate » contient « late ».
const themeHit = (re: RegExp, text: string) => new RegExp(`(^|[^a-z])(?:${re.source})`).test(text);

const INSULTS = /\b(connard|connasse|cons?\b|connes?\b|encul|salop|putes?\b|merd|abruti|idiot|debile|cretin|batard|nique|fuck|shit|bitch|asshole|stupid|crap)/;
const SPAM = /(https?:\/\/|www\.|\.com\b|\.fr\b|whatsapp|telegram|promo code|code promo|visit my|check my|follow me|crypto|bitcoin|gagnez|cliquez)/;
const STAFF = /(?:merci|bravo|grace|thanks?|thank you|shout ?out)\s+(?:a|à|to)\s+([A-ZÉÈ][a-zéèêëïîôç]{2,})/;
const STAFF_SKIP = new Set(["Toute", "Tous", "Toute", "Vous", "Lui", "Elle", "Equipe", "Équipe", "The", "All", "Everyone", "Madame", "Monsieur"]);

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?…])\s+|\n+|,\s+|;\s+|(?:\s+(?:mais|cependant|par contre|en revanche|sauf|but|however|except)\s+)/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

function isGibberish(text: string): boolean {
  const letters = fold(text).replace(/[^a-z]/g, "");
  if (letters.length < 4) return false;
  const words = fold(text).split(/[^a-z']+/).filter((w) => w.length > 1);
  const known = words.filter(
    (w) => COMMON.has(w) || POS.some((p) => p.trim().length > 2 && w.startsWith(p.trim())) || NEG.some((n) => n.trim().length > 2 && w.startsWith(n.trim())),
  );
  const vowels = (letters.match(/[aeiouy]/g) ?? []).length / letters.length;
  const runs = /(.)\1{3,}/.test(letters);
  const consonantRun = /[^aeiouy]{5,}/.test(letters);
  return (known.length === 0 && (vowels < 0.25 || consonantRun || runs)) || (known.length === 0 && words.length <= 4 && letters.length >= 6 && vowels < 0.34);
}

export function analyzeReview(r: EngineReview): Analysis {
  const text = (r.comment ?? "").trim();
  const base: Analysis = {
    lang: "fr",
    kind: "text",
    mood: "neutral",
    mismatch: null,
    themes: [],
    question: false,
    staff: null,
    loyal: false,
    recommends: false,
  };
  if (!text) return { ...base, kind: "empty" };
  const lang = detectLang(text);
  const f = fold(text);
  if (!/[\p{L}\p{N}]/u.test(text)) return { ...base, lang, kind: "emoji" };
  if (SPAM.test(f)) return { ...base, lang, kind: "spam" };
  if (INSULTS.test(f)) return { ...base, lang, kind: "insult", mood: "neg" };
  if (isGibberish(text)) return { ...base, lang, kind: "gibberish" };

  const sentences = splitSentences(text);
  const scores = sentences.map(score);
  const pos = scores.filter((s) => s > 0).length;
  const neg = scores.filter((s) => s < 0).length;
  const total = scores.reduce((a, b) => a + b, 0);
  let mood: Analysis["mood"] = pos && neg ? "mixed" : total > 0 ? "pos" : total < 0 ? "neg" : "neutral";
  // Ironie : note basse, compliments appuyés et points de suspension (« Super, 1 h d'attente, génial… »).
  const sarcastic =
    r.rating <= 2 &&
    neg > 0 &&
    /\b(super|genial|bravo|top|parfait|felicitations|great|perfect|wonderful)\b/.test(f) &&
    /(\.\.\.|…|!!|vraiment|bien joue|quel plaisir|thanks a lot|well done)/.test(f);
  if (sarcastic) mood = "neg";

  const themes: Analysis["themes"] = [];
  sentences.forEach((sentence, i) => {
    const fs = fold(sentence);
    for (const t of THEMES) {
      if (!themeHit(t.re, fs) || themes.some((x) => x.id === t.id)) continue;
      // « En retard au rendez-vous » parle d'attente, pas d'une difficulté à nous joindre.
      if (t.id === "contact" && themes.some((x) => x.id === "attente")) continue;
      const polarity: Polarity = sarcastic ? "neg" : scores[i] > 0 ? "pos" : scores[i] < 0 ? "neg" : r.rating >= 4 ? "pos" : "neg";
      themes.push({ id: t.id, polarity });
    }
  });

  const staffMatch = text.match(STAFF);
  const staff = staffMatch && !STAFF_SKIP.has(staffMatch[1]) ? staffMatch[1] : null;
  let mismatch: Analysis["mismatch"] = null;
  // Seulement quand le texte est franchement à l'opposé de la note (aucune phrase dans l'autre sens).
  if (r.rating >= 4 && mood === "neg" && pos === 0) mismatch = "stars-high-text-bad";
  if (r.rating <= 2 && mood === "pos" && neg === 0) mismatch = "stars-low-text-good";

  return {
    lang,
    kind: "text",
    mood,
    mismatch,
    themes: themes.slice(0, 3),
    question: /\?/.test(text) && !/\?\s*!/.test(text),
    staff,
    loyal: /(habitue|fidele|depuis des annees|depuis \d+ ans|chaque semaine|toujours un plaisir|regular|for years|every week|always)/.test(f),
    recommends: /(recommande|je conseille|allez-y|foncez|recommend|go there)/.test(f),
  };
}

// ---- Écriture de la réponse -------------------------------------------------------------------

/** Petit hachage stable : le même avis donne toujours la même réponse, deux avis différents rarement. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickFrom<T>(list: T[], seed: number, salt: number): T {
  return list[(seed + salt * 7919) % list.length];
}

const T = {
  fr: {
    hello: (n: string | null) => (n ? [`Bonjour ${n},`, `Merci ${n} !`, `${n}, merci !`, `Bonjour ${n} !`] : ["Bonjour,", "Merci !", "Bonjour et merci,"]),
    thanksGood: [
      "merci pour ce très bel avis.",
      "un grand merci pour ce retour qui fait plaisir à toute l'équipe.",
      "merci d'avoir pris le temps de partager votre expérience.",
      "votre message nous a fait très plaisir.",
    ],
    thanksBad: [
      "merci d'avoir pris le temps de nous écrire.",
      "merci pour ce retour, même s'il n'est pas agréable à lire.",
      "nous avons bien lu votre message, merci de nous l'avoir fait.",
      "merci de nous avoir fait part de votre expérience.",
    ],
    thanksNeutral: ["merci pour votre message.", "merci de nous avoir écrit.", "merci pour votre avis."],
    thanksMixed: [
      "merci pour ce retour détaillé, qui nous aide vraiment.",
      "merci d'avoir pris le temps de nous dire ce qui vous a plu et ce qui vous a moins plu.",
      "merci pour cet avis nuancé.",
    ],
    theme: {
      attente: {
        pos: ["Ravis que tout soit allé vite pour vous.", "Content que vous n'ayez pas eu à attendre."],
        neg: ["Nous sommes désolés pour l'attente, nous savons combien c'est pénible.", "L'attente que vous décrivez n'est pas ce que nous voulons pour nos clients.", "Nous regrettons ce délai et en parlons avec l'équipe."],
      },
      prix: {
        pos: ["Content que vous ayez trouvé le rapport qualité-prix juste.", "Ravis que nos prix vous aient paru raisonnables."],
        neg: ["Nous entendons votre remarque sur les prix.", "Votre remarque sur les tarifs est bien notée."],
      },
      accueil: {
        pos: ["L'équipe sera ravie de lire vos mots sur l'accueil.", "Un accueil chaleureux, c'est ce qui compte le plus pour nous : merci de l'avoir remarqué."],
        neg: ["Ce que vous décrivez de l'accueil ne nous ressemble pas, et nous allons en parler en équipe.", "Nous sommes désolés que l'accueil n'ait pas été à la hauteur."],
      },
      qualite: {
        pos: ["Ravis que cela vous ait plu.", "Content que la qualité ait été au rendez-vous.", "C'est le plus beau compliment pour notre travail."],
        neg: ["Nous sommes désolés que le résultat ne vous ait pas convaincu.", "Ce n'est pas le niveau de qualité que nous visons, et nous allons regarder ce qui s'est passé."],
      },
      proprete: {
        pos: ["Merci d'avoir remarqué la propreté des lieux."],
        neg: ["Votre remarque sur la propreté est prise très au sérieux."],
      },
      ambiance: {
        pos: ["Content que l'ambiance vous ait plu.", "Ravis que vous vous soyez senti bien chez nous."],
        neg: ["Nous prenons note de votre remarque sur l'ambiance."],
      },
      conseil: {
        pos: ["Prendre le temps de bien conseiller, c'est essentiel pour nous.", "Ravis que nos conseils vous aient été utiles."],
        neg: ["Nous regrettons que vous ne vous soyez pas senti bien conseillé."],
      },
      rapidite: {
        pos: ["Ravis que tout ait été rapide et efficace.", "Content que tout se soit fait rapidement."],
        neg: ["Nous sommes désolés pour la lenteur."],
      },
      contact: {
        pos: ["Merci d'avoir souligné notre réactivité."],
        neg: ["Nous sommes désolés pour la difficulté à nous joindre."],
      },
    } as Record<ThemeId, Record<Polarity, string[]>>,
    staff: (n: string) => [`Nous transmettons vos compliments à ${n}.`, `Vos mots iront droit à ${n}, merci pour elle ou pour lui !`.replace(", merci pour elle ou pour lui !", ".")],
    loyal: ["Merci pour votre fidélité.", "Toujours un plaisir de vous revoir."],
    recommends: ["Et merci pour la recommandation !", "Merci de nous recommander autour de vous."],
    question: (c: string) => [`Pour votre question, le plus simple est de nous écrire ${c} : nous vous répondrons avec plaisir.`, `Nous répondons volontiers à votre question ${c}.`],
    contactBad: (c: string) => [`Nous aimerions en parler avec vous : écrivez-nous ${c}.`, `N'hésitez pas à nous contacter ${c}, nous souhaitons comprendre ce qui s'est passé.`, `Pouvez-vous nous écrire ${c} ? Nous voulons en discuter avec vous.`],
    closeGood: ["Au plaisir de vous revoir très vite.", "À très bientôt !", "Nous espérons vous revoir bientôt.", "On vous attend pour la prochaine fois !"],
    closeMixed: ["Nous espérons vous montrer la prochaine fois que nous avons retenu la leçon.", "Nous espérons vous revoir pour une expérience sans fausse note."],
    empty: {
      good: ["Merci pour ces étoiles !", "Merci beaucoup pour votre note.", "Merci pour votre confiance, au plaisir de vous revoir."],
      bad: (c: string) => [`Nous aurions aimé comprendre ce qui ne vous a pas plu : n'hésitez pas à nous écrire ${c}.`, `Votre note nous interpelle : dites-nous ce qui s'est passé ${c}, nous voulons faire mieux.`],
    },
    emoji: ["Merci pour ces étoiles, et pour les emojis !", "Merci beaucoup, ça fait plaisir !"],
    gibberish: [
      "Votre message semble être arrivé incomplet : n'hésitez pas à nous en dire plus, nous le lirons avec attention.",
      "Une partie de votre message semble s'être perdue en route : si vous voulez nous en dire plus, nous sommes à l'écoute.",
    ],
    spam: ["Merci pour votre passage."],
    insult: (c: string) => [
      `Nous regrettons le ton de ce message. Si quelque chose s'est mal passé lors de votre visite, nous sommes prêts à en parler calmement ${c}.`,
      `Nous préférons ne pas répondre sur ce ton, mais si un point précis vous a déçu, nous sommes prêts à l'entendre ${c}.`,
    ],
    mismatchHigh: ["Merci pour la note, et merci aussi d'avoir pointé ce qui n'allait pas : c'est précieux."],
    mismatchLow: (c: string) => [`Merci pour vos mots ! Votre note ne semble pas tout à fait correspondre à votre message : si quelque chose vous a déplu, dites-le-nous ${c}.`],
    via: (c: string) => (c ? `via ${c}` : "directement"),
  },
  en: {
    hello: (n: string | null) => (n ? [`Hi ${n},`, `Thank you ${n}!`, `Hello ${n},`] : ["Hello,", "Thank you!", "Hi there,"]),
    thanksGood: ["thank you so much for this lovely review.", "thanks for taking the time to share your experience.", "your message made our day."],
    thanksBad: ["thank you for taking the time to write to us.", "thank you for your feedback, even if it's not easy to read.", "we have read your message carefully."],
    thanksNeutral: ["thank you for your message.", "thanks for writing to us."],
    thanksMixed: ["thanks for this detailed feedback, it really helps us.", "thank you for telling us what you liked and what you didn't."],
    theme: {
      attente: { pos: ["Glad everything went quickly for you."], neg: ["We're sorry about the wait, we know how frustrating it is.", "The wait you describe is not what we want for our guests."] },
      prix: { pos: ["Glad you found it good value."], neg: ["We hear your point about prices."] },
      accueil: { pos: ["The team will be delighted to read your kind words.", "A warm welcome matters most to us, thanks for noticing."], neg: ["We're sorry the welcome wasn't what it should have been."] },
      qualite: { pos: ["So glad you enjoyed it.", "That's the best compliment for our work."], neg: ["We're sorry it didn't live up to your expectations."] },
      proprete: { pos: ["Thanks for noticing how clean the place is."], neg: ["We take your remark on cleanliness very seriously."] },
      ambiance: { pos: ["Glad you liked the atmosphere."], neg: ["We've noted your remark about the atmosphere."] },
      conseil: { pos: ["Glad our advice was helpful."], neg: ["We're sorry you didn't feel properly advised."] },
      rapidite: { pos: ["Glad everything was quick and smooth."], neg: ["We're sorry it was slow."] },
      contact: { pos: ["Thanks for pointing out how responsive we are."], neg: ["We're sorry you had trouble reaching us."] },
    } as Record<ThemeId, Record<Polarity, string[]>>,
    staff: (n: string) => [`We'll pass your compliments on to ${n}.`, `${n} will be delighted to read this.`],
    loyal: ["Thank you for your loyalty.", "Always a pleasure to see you."],
    recommends: ["And thanks for recommending us!"],
    question: (c: string) => [`For your question, the easiest is to write to us ${c}: we'll be happy to help.`],
    contactBad: (c: string) => [`We'd like to talk about it: please reach out ${c}.`, `Please get in touch ${c}, we want to understand what happened.`],
    closeGood: ["Hope to see you again soon!", "See you next time!", "Looking forward to your next visit."],
    closeMixed: ["We hope to show you next time that we've taken it on board."],
    empty: {
      good: ["Thank you for the stars!", "Thanks a lot for your rating."],
      bad: (c: string) => [`We'd love to understand what went wrong: feel free to write to us ${c}.`],
    },
    emoji: ["Thanks for the stars and the emojis!"],
    gibberish: ["Your message seems to have arrived incomplete: feel free to tell us more, we'll read it carefully."],
    spam: ["Thank you for stopping by."],
    insult: (c: string) => [`We regret the tone of this message. If something went wrong during your visit, we're happy to talk about it calmly ${c}.`],
    mismatchHigh: ["Thanks for the rating, and for pointing out what wasn't right: it really helps."],
    mismatchLow: (c: string) => [`Thank you for your kind words! Your rating doesn't quite seem to match your message: if something bothered you, let us know ${c}.`],
    via: (c: string) => (c ? `at ${c}` : "directly"),
  },
};

function cap(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function firstNameOf(full: string | null): string | null {
  if (!full) return null;
  const first = full.trim().split(/\s+/)[0];
  return first && /^[\p{L}'-]{2,}$/u.test(first) ? first : null;
}

/** Compose une réponse à partir de l'analyse de l'avis. */
export function engineReply(r: EngineReview, s: EngineSettings): string {
  const a = analyzeReview(r);
  const t = T[a.lang];
  const seed = hash(`${r.comment ?? ""}|${r.reviewer_name ?? ""}|${r.rating}`);
  const name = firstNameOf(r.reviewer_name);
  const via = t.via(s.private_contact.trim());
  const sign = s.signature.trim() ? `\n${s.signature.trim()}` : "";
  const good = r.rating >= 4;
  const parts: string[] = [];

  // Après « Bonjour Inès, » la phrase continue en minuscule ; après « Merci Inès ! » elle repart en majuscule.
  // On ne touche pas aux mots qui doivent rester en capitale (prénoms, « Evolutio »…).
  const lowerFirst = (x: string) => (/^(Merci|Nous|Votre|Vos|Un|Une|Ce|Content|Ravis|Pour|Thank|Thanks|We|Your|So|Glad|For)\b/.test(x) ? x[0].toLowerCase() + x.slice(1) : x);
  const thanksWord = /^(merci|thank|un grand merci)/i;
  // La salutation dépend de la première phrase : jamais « Merci X ! Merci pour… », et pas de « Merci ! » devant un reproche.
  const greet = (first: string) => {
    const all = t.hello(name);
    const plain = all.filter((h) => !/merci|thank/i.test(h) && h.endsWith(","));
    const pool = thanksWord.test(first) || !good ? plain : all.filter((h) => !/^bonjour et merci/i.test(h));
    return pickFrom(pool.length ? pool : all, seed, 1);
  };
  let hello = "";
  const join = (sentence: string) => {
    hello = greet(sentence);
    return hello.endsWith("!") ? `${hello} ${cap(sentence)}` : `${hello} ${lowerFirst(sentence)}`;
  };

  switch (a.kind) {
    case "empty":
      return `${join(good ? pickFrom(t.empty.good, seed, 2) : pickFrom(t.empty.bad(via), seed, 2))}${sign}`;
    case "emoji":
      return `${join(pickFrom(t.emoji, seed, 2))}${sign}`;
    case "gibberish":
      return `${join(pickFrom(t.thanksNeutral, seed, 2))} ${pickFrom(t.gibberish, seed, 3)}${sign}`;
    case "spam":
      return `${join(pickFrom(t.spam, seed, 2))}${sign}`;
    case "insult":
      return `${join(pickFrom(t.insult(via), seed, 2))}${sign}`;
    default:
      break;
  }

  if (a.mismatch === "stars-low-text-good") {
    parts.push(join(pickFrom(t.mismatchLow(via), seed, 2)));
  } else if (a.mismatch === "stars-high-text-bad") {
    parts.push(join(pickFrom(t.mismatchHigh, seed, 2)));
  } else {
    const list =
      a.mood === "mixed" ? t.thanksMixed : a.mood === "neutral" && !a.themes.length ? (good ? t.thanksGood : t.thanksNeutral) : a.mood === "neutral" ? t.thanksNeutral : good && a.mood !== "neg" ? t.thanksGood : t.thanksBad;
    parts.push(join(pickFrom(a.question && a.mood !== "neg" ? t.thanksNeutral : list, seed, 2)));
  }

  // Un à deux thèmes repris de l'avis, les points négatifs d'abord quand la note est basse.
  const themes = [...a.themes].sort((x, y) => (good || a.mood === "mixed" ? (x.polarity === "pos" ? -1 : 1) - (y.polarity === "pos" ? -1 : 1) : (x.polarity === "neg" ? -1 : 1) - (y.polarity === "neg" ? -1 : 1)));
  themes.slice(0, 2).forEach((th, i) => parts.push(pickFrom(t.theme[th.id][th.polarity], seed, 4 + i)));

  if (a.staff && (a.mood === "pos" || a.mood === "mixed")) parts.push(pickFrom(t.staff(a.staff), seed, 6));
  if (a.loyal && good) parts.push(pickFrom(t.loyal, seed, 7));
  if (a.recommends && good) parts.push(pickFrom(t.recommends, seed, 8));

  const negative = !good || a.mood === "neg" || a.mismatch === "stars-high-text-bad";
  if (a.question) parts.push(pickFrom(t.question(via), seed, 9));
  else if (negative && a.mismatch !== "stars-low-text-good") parts.push(pickFrom(t.contactBad(via), seed, 10));

  if (!negative) parts.push(pickFrom(a.mood === "mixed" ? t.closeMixed : t.closeGood, seed, 11));
  else if (a.mood === "mixed") parts.push(pickFrom(t.closeMixed, seed, 11));

  // Pas plus de 5 phrases : on garde le début (remerciement, thèmes) et la fin (contact ou au revoir).
  const body = parts.length > 5 ? [...parts.slice(0, 3), ...parts.slice(-2)] : parts;
  // Si la salutation est restée seule (« Merci Inès ! »), la phrase suivante démarre en majuscule ; après une virgule, en minuscule.
  let text = body.join(" ");
  if (s.tone === "professionnel") text = text.replace(/ !/g, ".").replace(/!/g, ".");
  return `${text}${sign}`;
}

/**
 * Réponse sans IA (aucune clé configurée, ou IA indisponible).
 * Santé et juridique : formule minimale, secret professionnel oblige. Partout ailleurs : le moteur ci-dessus.
 */
export function fallbackReply(
  r: EngineReview,
  s: EngineSettings & { sector: Sector },
): string {
  if (s.sector === "sante" || s.sector === "juridique") {
    const name = firstNameOf(r.reviewer_name);
    const hello = name ? `Bonjour ${name},` : "Bonjour,";
    const sign = s.signature.trim() ? `\n${s.signature.trim()}` : "";
    // Secret professionnel : aucune formule qui confirmerait une prise en charge ou un dossier.
    return r.rating >= 4
      ? `${hello} merci pour votre message.${sign}`
      : `${hello} nous avons bien pris connaissance de votre message. Nous vous invitons à contacter directement le cabinet pour en parler.${sign}`;
  }
  return engineReply(r, s);
}
