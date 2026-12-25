// Pages « Evolutio pour… » (référencement par métier). Chaque page a son propre texte :
// les avis qu'on reçoit vraiment dans ce métier, ce qu'Evolutio change, et une FAQ.
// Les avis et réponses sont des exemples, présentés comme tels. Aucun chiffre inventé.

export type Metier = {
  slug: string;
  /** Nom court pour les liens (« Restaurants »). */
  name: string;
  /** Balise <title> : moins de 60 caractères. */
  title: string;
  /** Meta description : environ 150 caractères. */
  description: string;
  h1: string;
  lead: string;
  pains: string[];
  examples: { stars: number; review: string; reply: string }[];
  helps: { h: string; p: string }[];
  faq: { q: string; a: string }[];
};

export const METIERS: Metier[] = [
  {
    slug: "restaurants",
    name: "Restaurants",
    title: "Répondre aux avis Google de votre restaurant",
    description:
      "Evolutio rédige la réponse à chaque avis Google de votre restaurant, dans votre ton, et vous aide à récolter plus d'avis après chaque service.",
    h1: "Les avis de votre restaurant, traités entre deux services.",
    lead: "Un client hésite entre deux adresses : il lit les avis, puis vos réponses. Evolutio vous propose une réponse pour chaque avis, vous la validez d'un geste sur WhatsApp.",
    pains: [
      "Les avis tombent le soir et le week-end, pendant le coup de feu.",
      "Les reproches reviennent souvent sur les mêmes points : attente, addition, réservation.",
      "Répondre à 30 avis à la suite, on finit par écrire la même phrase partout.",
    ],
    examples: [
      {
        stars: 2,
        review: "Plats bons mais 45 minutes d'attente entre l'entrée et le plat, sans un mot du serveur.",
        reply:
          "Bonjour, merci pour votre retour sur les plats. Pour l'attente, vous avez raison : 45 minutes sans explication, ce n'est pas acceptable, nous en avons parlé en équipe. Écrivez-nous si vous voulez en discuter.",
      },
      {
        stars: 5,
        review: "Le meilleur tiramisu de Lyon, et un accueil adorable. On reviendra !",
        reply: "Merci beaucoup ! Le tiramisu est fait maison chaque matin, ça fait plaisir qu'il vous ait marqué. À très vite.",
      },
    ],
    helps: [
      { h: "Une réponse par avis, dans votre ton", p: "Tutoiement ou vouvoiement, chaleureux ou sobre : la réponse ressemble à ce que vous auriez écrit, en reprenant ce que dit l'avis (le plat, le serveur, l'attente)." },
      { h: "Validée en un mot", p: "Vous recevez l'avis et la réponse proposée sur WhatsApp. Un bouton la publie, une consigne la fait réécrire." },
      { h: "Plus d'avis après le service", p: "Un QR code sur la table ou l'addition, un chevalet de comptoir : le client laisse son avis en une minute, avec le même lien pour tous." },
    ],
    faq: [
      { q: "Peut-on répondre en anglais aux touristes ?", a: "Oui. La réponse est rédigée dans la langue de l'avis." },
      { q: "Les réponses mentionnent-elles mes plats ?", a: "Seulement ce que l'avis cite. Evolutio n'invente ni plat, ni promotion, ni geste commercial." },
      { q: "Et si un client se trompe d'établissement ?", a: "La réponse le signale poliment, sans entrer dans un débat public." },
    ],
  },
  {
    slug: "boulangeries",
    name: "Boulangeries",
    title: "Avis Google pour boulangerie : répondre et en récolter plus",
    description:
      "Des réponses rédigées pour chaque avis Google de votre boulangerie et un QR code en caisse pour récolter des avis toute la journée. Essai gratuit.",
    h1: "Votre boulangerie mérite autant d'avis que de clients fidèles.",
    lead: "Vos clients passent tous les jours, mais très peu pensent à laisser un avis. Evolutio les y invite au bon moment et répond à chacun pour vous.",
    pains: [
      "Beaucoup d'habitués, peu d'avis : la fiche ne reflète pas la réalité du comptoir.",
      "Les réponses passent après la fournée, et l'avis reste des semaines sans réponse.",
      "Un seul avis sur une baguette ratée pèse lourd quand on en a vingt.",
    ],
    examples: [
      {
        stars: 5,
        review: "Croissants encore tièdes à 7 h et vendeuse toujours souriante.",
        reply: "Merci beaucoup ! Nos croissants sortent du four à 6 h 30 : on est ravis qu'ils vous attendent encore tièdes. À demain peut-être.",
      },
      {
        stars: 2,
        review: "Baguette pas assez cuite deux fois cette semaine.",
        reply:
          "Bonjour, merci de nous le dire. Une baguette pas assez cuite, ce n'est pas ce que nous voulons vous vendre : nous avons vérifié la cuisson avec l'équipe. Dites-nous la prochaine fois au comptoir, on vous la change.",
      },
    ],
    helps: [
      { h: "Un QR code en caisse", p: "Un chevalet de comptoir à imprimer, avec votre QR code : le client scanne en attendant sa monnaie." },
      { h: "Des réponses qui ressemblent au comptoir", p: "Simples et chaleureuses, comme vous parlez à vos habitués, et jamais deux fois la même." },
      { h: "Un objectif visible", p: "Une jauge suit les nouveaux avis reçus depuis votre inscription, pour voir l'effet du chevalet semaine après semaine." },
    ],
    faq: [
      { q: "Puis-je offrir une viennoiserie contre un avis ?", a: "Non : Google interdit toute récompense contre un avis, et une fiche qui le fait peut perdre ses avis. Evolutio ne le propose jamais." },
      { q: "Faut-il un ordinateur ?", a: "Non. Tout se fait depuis votre téléphone, y compris la validation des réponses sur WhatsApp." },
      { q: "Et si je n'ai qu'un avis par semaine ?", a: "C'est justement le cas où le QR code en caisse change le plus les choses." },
    ],
  },
  {
    slug: "garages",
    name: "Garages",
    title: "Avis Google pour garage : des réponses claires et rassurantes",
    description:
      "Evolutio aide les garages à répondre à chaque avis Google avec des réponses claires, sans débat public, et à récolter des avis après chaque réparation.",
    h1: "Au garage, la confiance se lit dans les avis.",
    lead: "Avant de confier sa voiture, on lit les avis. Des réponses calmes et précises rassurent plus qu'une note parfaite. Evolutio les rédige pour vous.",
    pains: [
      "Les désaccords sur un devis ou une facture finissent parfois en avis à une étoile.",
      "On n'a pas le temps de répondre entre deux voitures sur le pont.",
      "Les clients satisfaits repartent sans laisser d'avis.",
    ],
    examples: [
      {
        stars: 1,
        review: "Facture plus élevée que le devis, personne ne m'a appelé avant.",
        reply:
          "Bonjour, merci pour votre message. Un écart avec le devis doit toujours être annoncé avant les travaux, et nous voulons comprendre ce qui s'est passé. Pouvez-vous nous appeler au garage ? Nous reprendrons la facture ensemble.",
      },
      {
        stars: 5,
        review: "Diagnostic rapide et honnête, ils n'ont changé que ce qui était nécessaire.",
        reply: "Merci pour votre confiance. Ne changer que ce qui doit l'être, c'est notre façon de travailler. Bonne route !",
      },
    ],
    helps: [
      { h: "Pas de débat en public", p: "Sur un litige, la réponse reconnaît le problème, ne donne aucun détail sur la facture ou le véhicule, et propose d'en parler directement." },
      { h: "Une demande d'avis à la remise des clés", p: "Un QR code sur le comptoir ou sur la facture, et le client donne son avis pendant que tout est encore frais." },
      { h: "Une alerte quand un client est déçu", p: "Un avis de 1 à 3 étoiles vous est envoyé tout de suite, pour réagir avant qu'il ne s'installe." },
    ],
    faq: [
      { q: "La réponse cite-t-elle le montant de la facture ?", a: "Non. Aucune donnée sur le client, le véhicule ou la facture n'apparaît dans une réponse publique." },
      { q: "Fonctionne-t-il pour la carrosserie ou la location ?", a: "Oui, pour tout établissement qui a une fiche Google." },
      { q: "Puis-je relire avant publication ?", a: "Oui, c'est le réglage par défaut." },
    ],
  },
  {
    slug: "coiffeurs",
    name: "Coiffeurs",
    title: "Avis Google pour salon de coiffure : répondre en un mot",
    description:
      "Evolutio répond aux avis Google de votre salon de coiffure dans votre ton, transmet les compliments à vos coiffeurs et vous aide à récolter plus d'avis.",
    h1: "Les compliments de vos clientes, transmis à toute l'équipe.",
    lead: "Dans un salon, les avis citent souvent un prénom : celui qui a fait la coupe. Evolutio répond à chaque avis et montre qui est le plus cité dans l'équipe.",
    pains: [
      "Les avis citent vos coiffeurs par leur prénom, mais personne n'a le temps de répondre.",
      "Une couleur ratée se raconte vite en ligne.",
      "Entre deux rendez-vous, impossible d'ouvrir Google.",
    ],
    examples: [
      {
        stars: 5,
        review: "Merci à Sofia pour cette couleur, exactement ce que je voulais.",
        reply: "Merci beaucoup ! Nous transmettons vos compliments à Sofia, elle va être ravie. À bientôt au salon.",
      },
      {
        stars: 2,
        review: "Couleur trop foncée par rapport à ce qui était prévu.",
        reply:
          "Bonjour, merci de nous l'avoir dit. Une couleur qui ne correspond pas à ce qui était prévu, nous voulons la reprendre avec vous : appelez le salon pour fixer un moment.",
      },
    ],
    helps: [
      { h: "Les prénoms de votre équipe", p: "Evolutio reconnaît les coiffeurs cités dans les avis, transmet les compliments et vous montre le classement des plus cités." },
      { h: "Rien de public sur une cliente", p: "Les réponses ne donnent jamais de détail sur une prestation ou un rendez-vous." },
      { h: "Des avis après la coupe", p: "Un QR code au comptoir ou un lien envoyé après le rendez-vous." },
    ],
    faq: [
      { q: "Le prénom d'un coiffeur critiqué apparaît-il dans la réponse ?", a: "Non. Un prénom n'est repris que pour transmettre un compliment." },
      { q: "Et pour un institut de beauté ou un barbier ?", a: "Même fonctionnement : Evolutio s'adapte au ton de votre établissement." },
      { q: "Combien de temps pour démarrer ?", a: "Quelques minutes : vous connectez votre fiche Google, vous choisissez votre ton, c'est prêt." },
    ],
  },
  {
    slug: "instituts-de-beaute",
    name: "Instituts de beauté",
    title: "Avis Google pour institut de beauté et spa",
    description:
      "Des réponses délicates et discrètes à chaque avis Google de votre institut ou spa, rédigées dans votre ton, et plus d'avis après chaque soin.",
    h1: "Des réponses aussi soignées que vos soins.",
    lead: "Dans un institut, la discrétion compte autant que le résultat. Evolutio répond à chaque avis avec douceur, sans jamais rien révéler d'une cliente.",
    pains: [
      "Les clientes parlent de soins personnels : chaque mot de la réponse compte.",
      "Un retard de rendez-vous ou une réaction de peau peuvent vite devenir un avis négatif.",
      "Les clientes ravies ne pensent pas à laisser d'avis en repartant détendues.",
    ],
    examples: [
      {
        stars: 5,
        review: "Un moment de calme absolu, massage parfait.",
        reply: "Merci pour ce joli message. Offrir un vrai moment de calme, c'est tout ce que nous cherchons. Au plaisir de vous accueillir à nouveau.",
      },
      {
        stars: 3,
        review: "Soin agréable mais 20 minutes de retard sur mon rendez-vous.",
        reply:
          "Bonjour, merci pour votre retour sur le soin. Vingt minutes de retard, ce n'est pas le respect de votre temps que nous voulons : nous revoyons notre planning. Au plaisir de vous revoir.",
      },
    ],
    helps: [
      { h: "Discrétion par défaut", p: "Aucune réponse ne confirme un soin précis ni ne donne de détail personnel sur une cliente." },
      { h: "Un ton doux, jamais froid", p: "Vous choisissez le ton une fois, chaque réponse le respecte." },
      { h: "Des avis au bon moment", p: "Un QR code à l'accueil, ou un lien envoyé après le soin." },
    ],
    faq: [
      { q: "Et si une cliente parle d'une réaction allergique ?", a: "La réponse ne commente rien en public : elle invite la cliente à contacter directement l'institut." },
      { q: "Puis-je tout valider moi-même ?", a: "Oui. Rien n'est publié sans votre accord, sauf si vous activez la publication automatique des avis 4 et 5 étoiles." },
      { q: "Faut-il un engagement ?", a: "Non, l'abonnement est mensuel et sans engagement." },
    ],
  },
  {
    slug: "artisans",
    name: "Artisans",
    title: "Avis Google pour artisans : plombier, électricien, menuisier…",
    description:
      "Evolutio aide les artisans à répondre à leurs avis Google depuis le chantier et à obtenir un avis après chaque intervention, sans y passer leurs soirées.",
    h1: "Vos chantiers parlent pour vous. Vos avis aussi.",
    lead: "Pour un artisan, chaque avis Google est une recommandation de bouche-à-oreille. Evolutio répond pour vous et vous aide à en obtenir un après chaque intervention.",
    pains: [
      "On est sur le chantier toute la journée, les avis attendent le soir.",
      "Les clients contents disent « je vous recommanderai » mais ne laissent pas d'avis.",
      "Un litige sur un délai peut faire fuir de futurs clients s'il reste sans réponse.",
    ],
    examples: [
      {
        stars: 5,
        review: "Intervention rapide pour une fuite un dimanche, travail propre.",
        reply: "Merci pour votre message. Une fuite le dimanche, ça n'attend pas : content d'avoir pu intervenir vite. N'hésitez pas si besoin.",
      },
      {
        stars: 2,
        review: "Chantier terminé avec une semaine de retard.",
        reply:
          "Bonjour, merci de votre retour. Une semaine de retard, c'est trop, et nous aurions dû vous prévenir plus tôt. Appelez-nous si vous voulez en parler.",
      },
    ],
    helps: [
      { h: "Tout depuis le téléphone", p: "L'avis et la réponse arrivent sur WhatsApp, vous validez d'un geste, même depuis le chantier." },
      { h: "Un lien après l'intervention", p: "Un lien ou un QR code sur la facture : le client donne son avis tant que le travail est frais dans sa tête." },
      { h: "Des réponses sobres", p: "Professionnelles et courtes, sans promesse ni détail sur le chantier ou le prix." },
    ],
    faq: [
      { q: "Je n'ai pas de local, ça marche quand même ?", a: "Oui, dès que vous avez une fiche Google, même sans adresse affichée." },
      { q: "Et pour plusieurs métiers sur la même fiche ?", a: "Une fiche, un réglage : la réponse s'adapte à ce que dit chaque avis." },
      { q: "Combien ça coûte ?", a: "12 € HT par mois, tout compris, et vos 10 premiers avis sans réponse sont offerts." },
    ],
  },
];

export function metierBySlug(slug: string): Metier | undefined {
  return METIERS.find((m) => m.slug === slug);
}
