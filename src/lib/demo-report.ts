import type { ClientReport } from "./bot";

/** Données d'exemple pour /espace/demo (présentation commerciale). Clairement signalées comme fictives sur la page. */
export function demoReport(now = new Date()): ClientReport {
  const month = (offset: number) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - offset, 1));
    return d.toISOString().slice(0, 7);
  };
  const day = (daysAgo: number) => new Date(now.getTime() - daysAgo * 86400000).toISOString();
  return {
    establishment: { name: "Boulangerie des Halles", city: "Villeurbanne", type: "boulangerie", since: day(41) },
    stats: { total: 52, average: 4.6, responseRate: 96, answered: 50, waiting: 1, queued: 1, thisMonth: 9 },
    goal: { target: 10, days: 60, current: 14, daysLeft: 19, reached: true },
    months: [
      { month: month(5), count: 3, average: 4.3 },
      { month: month(4), count: 2, average: 4.0 },
      { month: month(3), count: 4, average: 4.5 },
      { month: month(2), count: 3, average: 4.3 },
      { month: month(1), count: 8, average: 4.6 },
      { month: month(0), count: 9, average: 4.8 },
    ],
    distribution: [
      { stars: 5, count: 38 },
      { stars: 4, count: 9 },
      { stars: 3, count: 3 },
      { stars: 2, count: 1 },
      { stars: 1, count: 1 },
    ],
    reviews: [
      { author: "Julie M.", stars: 5, text: "Accueil adorable et pain encore chaud à 18 h. Les croissants du dimanche valent le détour.", date: day(1), status: "sent_to_owner", statusLabel: "En attente de votre accord", reply: null, repliedAt: null },
      { author: "Karim B.", stars: 5, text: "Meilleure baguette du quartier, et toujours un mot gentil.", date: day(3), status: "published", statusLabel: "Répondu", reply: "Merci Karim ! Ça nous fait chaud au cœur. À très vite pour la prochaine baguette. Sophie", repliedAt: day(3) },
      { author: "Élise", stars: 3, text: "Bons produits mais l'attente est longue le samedi matin.", date: day(6), status: "published", statusLabel: "Répondu", reply: "Bonjour Élise, merci pour votre retour. Le samedi matin est notre moment le plus chargé : nous ajoutons une deuxième caisse dès ce week-end. Au plaisir de vous revoir. Sophie", repliedAt: day(6) },
      { author: "Marc D.", stars: 4, text: "Très bonne tarte aux pralines.", date: day(9), status: "published", statusLabel: "Répondu", reply: "Merci Marc ! La tarte aux pralines est la fierté de notre pâtissier, il sera ravi. Sophie", repliedAt: day(9) },
      { author: "Nadia", stars: 5, text: "", date: day(12), status: "published", statusLabel: "Répondu", reply: "Merci beaucoup Nadia pour ces cinq étoiles ! À bientôt à la boutique. Sophie", repliedAt: day(12) },
    ],
  };
}
