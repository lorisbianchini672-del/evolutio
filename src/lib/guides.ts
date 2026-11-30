// Guides publics (référencement) : conseils concrets, sans chiffres inventés.

export type Guide = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  sections: { h: string; p: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "repondre-avis-negatif-google",
    title: "Comment répondre à un avis négatif sur Google",
    description:
      "La méthode en cinq étapes pour répondre à un avis négatif sans aggraver la situation, avec ce qu'il ne faut jamais écrire.",
    updated: "30 novembre 2026",
    sections: [
      {
        h: "Pourquoi répondre, même quand l'avis est injuste",
        p: [
          "Votre réponse ne s'adresse pas seulement au client mécontent. Elle est lue par tous ceux qui hésitent à venir chez vous. Un avis négatif sans réponse laisse penser que personne n'écoute ; un avis négatif suivi d'une réponse calme montre un établissement sérieux.",
          "Répondre ne fait pas disparaître l'avis, et ce n'est pas le but : le but est que le prochain lecteur vous fasse confiance.",
        ],
      },
      {
        h: "Les cinq étapes d'une bonne réponse",
        p: [
          "1. Attendez d'être calme. Une réponse écrite à chaud se relit mal, et elle reste en ligne.",
          "2. Remerciez la personne d'avoir pris le temps d'écrire, en l'appelant par son prénom si elle l'affiche.",
          "3. Reprenez le problème précis qu'elle décrit (l'attente, le prix, l'accueil) : cela montre que vous avez lu, et pas copié une réponse type.",
          "4. Expliquez sans vous justifier longuement. Une phrase sur ce qui s'est passé ou sur ce que vous changez suffit.",
          "5. Proposez de continuer en privé, avec une adresse e-mail ou un moyen de contact, pour régler la situation hors de la vue de tous.",
        ],
      },
      {
        h: "Ce qu'il ne faut jamais écrire",
        p: [
          "N'accusez pas le client de mentir, même si vous en êtes sûr. Si l'avis vous semble faux, signalez-le à Google, mais répondez avec la même courtoisie.",
          "Ne donnez aucune information personnelle sur le client (date de passage, achat, dossier). Pour les professions soumises au secret (santé, droit, comptabilité), ne confirmez même pas qu'il s'agit d'un client.",
          "Ne proposez jamais de geste commercial en échange de la modification ou de la suppression de l'avis : c'est contraire aux règles de Google.",
        ],
      },
      {
        h: "Exemple",
        p: [
          "« Bonjour Thomas, merci d'avoir pris le temps de nous écrire, et désolés pour cette attente samedi : ce n'est pas l'accueil que nous voulons vous offrir. Écrivez-nous à contact@exemple.fr, nous aimerions en parler avec vous. L'équipe. »",
        ],
      },
    ],
  },
  {
    slug: "obtenir-plus-avis-google",
    title: "Obtenir plus d'avis Google sans enfreindre les règles",
    description:
      "Les méthodes autorisées pour récolter des avis Google régulièrement, et les pratiques qui peuvent faire retirer vos avis.",
    updated: "30 novembre 2026",
    sections: [
      {
        h: "La règle d'or : demander à tout le monde, de la même façon",
        p: [
          "Google interdit de ne solliciter que les clients satisfaits, ou de décourager les avis négatifs. Concrètement : pas de question « Êtes-vous satisfait ? » qui envoie les contents vers Google et les autres vers un formulaire privé. Chaque client doit recevoir le même lien.",
          "Google interdit aussi d'offrir une contrepartie (remise, cadeau, participation à un tirage) en échange d'un avis.",
        ],
      },
      {
        h: "Les méthodes qui marchent",
        p: [
          "Demander au bon moment : juste après le service, quand le client est encore là ou vient de payer. Une phrase simple suffit : « Si vous avez deux minutes, votre avis sur Google nous aide beaucoup. »",
          "Rendre l'avis facile : un QR code au comptoir ou sur la table, un lien court dans vos e-mails, vos factures et vos tickets de caisse.",
          "Relancer par e-mail ou SMS vos propres clients, une seule fois, avec le lien direct vers la page d'avis.",
          "Impliquer l'équipe : quand les clients citent un prénom dans leurs avis, l'équipe voit l'effet de son accueil et pense d'elle-même à demander.",
        ],
      },
      {
        h: "La régularité compte plus que le volume",
        p: [
          "Mieux vaut quelques avis chaque semaine qu'une vague soudaine suivie de plusieurs mois de silence : des avis récents rassurent les clients, et une vague brutale peut paraître suspecte.",
        ],
      },
    ],
  },
  {
    slug: "faux-avis-google-que-faire",
    title: "Faux avis Google : que faire ?",
    description:
      "Comment reconnaître un avis qui enfreint les règles, le signaler à Google, et quoi faire en cas d'attaque ou de chantage.",
    updated: "30 novembre 2026",
    sections: [
      {
        h: "Négatif ne veut pas dire faux",
        p: [
          "Google ne retire pas un avis parce qu'il est négatif ou injuste. Il retire un avis qui enfreint son règlement : faux client, propos injurieux ou discriminatoires, conflit d'intérêts (un concurrent, un ancien salarié), contenu hors sujet, coordonnées ou liens, avis publiés en masse.",
        ],
      },
      {
        h: "Comment signaler un avis",
        p: [
          "Depuis votre fiche d'établissement Google, ouvrez l'avis, puis choisissez « Signaler l'avis » et le motif le plus précis possible. Google propose aussi un outil de gestion des avis qui permet de suivre l'état de vos signalements.",
          "Gardez une trace : capture de l'avis, date, et la raison pour laquelle vous pensez qu'il enfreint les règles (par exemple, aucune vente ou réservation à ce nom ce jour-là).",
          "En attendant, répondez calmement et brièvement : les lecteurs voient votre réponse, pas votre signalement.",
        ],
      },
      {
        h: "Vague d'avis ou chantage",
        p: [
          "Si vous recevez d'un coup de nombreux avis à 1 étoile, souvent après un événement médiatisé, ne répondez pas à chacun : une seule réponse identique et calme suffit. Signalez les avis concernés.",
          "Si quelqu'un vous demande de l'argent pour retirer des avis ou pour arrêter d'en publier, c'est de l'extorsion. Ne payez pas, conservez les messages, signalez-le à Google et, si besoin, déposez plainte.",
        ],
      },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
