// Articles du blog (référencement) : conseils concrets, sans chiffres inventés.

export const AUTHOR = { name: "Loris Bianchini", role: "cofondateur d'Evolutio" };

export const PILLARS = {
  1: { name: "Répondre aux avis Google", lead: "Que dire, à qui, et comment le faire vite, avis par avis." },
  2: { name: "Obtenir plus d'avis", lead: "Récolter plus d'avis, sans enfreindre les règles de Google." },
  3: { name: "Protéger sa note", lead: "Faux avis, suppression, diffamation : ce qui est possible et ce qui ne l'est pas." },
} as const;

export type Guide = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  /** Dates ISO pour Google (données structurées). */
  published: string;
  modified: string;
  /** Pilier du blog : 1 répondre aux avis, 2 obtenir plus d'avis, 3 protéger sa note. */
  pillar: 1 | 2 | 3;
  sections: { h: string; p: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "repondre-avis-negatif-google",
    title: "Comment répondre à un avis négatif sur Google",
    description:
      "Comment répondre à un avis négatif sur Google : la méthode en cinq étapes, quatre exemples de réponses selon la situation et les erreurs à éviter.",
    updated: "21 décembre 2026",
    published: "2026-11-30",
    modified: "2026-12-21",
    pillar: 1,
    sections: [
      {
        h: "La réponse courte",
        p: [
          "Répondez dans les 48 heures, calmement, en reprenant le problème précis que décrit le client, sans vous justifier longuement et en proposant de continuer en privé. Votre réponse ne sert pas à gagner la discussion : elle sert à rassurer les prochains clients qui la liront.",
        ],
      },
      {
        h: "Pourquoi répondre, même quand l'avis est injuste",
        p: [
          "Un avis négatif est lu par bien plus de monde que son auteur. Toute personne qui hésite à venir chez vous regarde votre note, puis lit les avis les plus durs pour voir comment vous réagissez. Un avis négatif sans réponse laisse penser que personne n'écoute. Le même avis suivi d'une réponse posée montre un établissement sérieux, qui assume et corrige.",
          "Répondre ne fait pas disparaître l'avis, et ce n'est pas le but. Le but est que le prochain lecteur se dise : « ils ont eu un problème ce jour-là, mais ils s'en occupent ». C'est souvent ce qui fait la différence entre deux établissements qui ont la même note.",
          "Google le dit lui-même dans son aide : répondre aux avis montre que vous accordez de l'importance à vos clients. Une fiche active, où les avis reçoivent une réponse, envoie aussi un bon signal pour votre visibilité locale.",
        ],
      },
      {
        h: "Les cinq étapes d'une bonne réponse",
        p: [
          "1. Attendez d'être calme. Une réponse écrite à chaud se relit mal, et elle reste en ligne des années. Laissez passer quelques heures, mais ne dépassez pas deux jours : au-delà, le client a l'impression d'être ignoré.",
          "2. Remerciez la personne d'avoir pris le temps d'écrire, en l'appelant par son prénom si elle l'affiche. Ce n'est pas de la politesse creuse : vous montrez que vous lisez chaque avis, y compris ceux qui font mal.",
          "3. Reprenez le problème précis qu'elle décrit : l'attente, le prix, l'accueil, une erreur de commande. C'est ce qui distingue une vraie réponse d'un message copié-collé, et c'est ce que les lecteurs remarquent en premier.",
          "4. Expliquez sans vous justifier longuement. Une phrase sur ce qui s'est passé ou sur ce que vous changez suffit. Plus la réponse est longue, plus elle ressemble à une défense.",
          "5. Proposez de continuer en privé, avec une adresse e-mail ou un numéro, pour régler la situation loin des regards. Signez avec un prénom : un humain qui répond désamorce beaucoup plus qu'une « Direction ».",
        ],
      },
      {
        h: "Quatre exemples de réponses selon la situation",
        p: [
          "Le client a raison (attente trop longue) : « Bonjour Thomas, merci pour votre retour, et désolés pour ces 40 minutes d'attente samedi : ce n'est pas ce que nous voulons vous offrir. Nous renforçons l'équipe en cuisine le week-end. Si vous nous laissez une seconde chance, écrivez-nous à contact@exemple.fr, nous vous accueillerons nous-mêmes. Karim »",
          "Le client a en partie raison (prix jugé trop élevé) : « Bonjour Julie, merci d'avoir pris le temps d'écrire. Nos prix suivent le coût de produits frais et locaux, mais nous comprenons que l'addition vous ait surprise. Notre menu du midi à 16 € est peut-être plus adapté : au plaisir de vous revoir. Sophie »",
          "L'avis est vague (une étoile sans commentaire) : « Bonjour, merci pour votre note. Nous aimerions comprendre ce qui ne vous a pas plu pour nous améliorer : n'hésitez pas à nous écrire à contact@exemple.fr. L'équipe du salon »",
          "L'avis vous semble faux (personne inconnue, faits impossibles) : « Bonjour, nous ne retrouvons aucune trace de votre passage à la date indiquée. Si vous êtes bien venu chez nous, contactez-nous à contact@exemple.fr pour que nous en parlions. » Répondez avec la même courtoisie, puis signalez l'avis à Google depuis votre fiche.",
        ],
      },
      {
        h: "Ce qu'il ne faut jamais écrire",
        p: [
          "N'accusez pas le client de mentir, même si vous en êtes sûr. Les lecteurs ne connaissent pas l'histoire : ils voient seulement un commerçant agressif.",
          "Ne donnez aucune information personnelle sur le client : date de passage, achat, dossier. Pour les professions soumises au secret (santé, droit, comptabilité), ne confirmez même pas qu'il s'agit d'un client.",
          "Ne proposez jamais de geste commercial en échange de la modification ou de la suppression de l'avis : c'est contraire aux règles de Google, et cela peut faire supprimer vos autres avis.",
          "Évitez les réponses identiques sous chaque avis. Un même paragraphe répété dix fois se repère immédiatement et donne l'impression que personne ne lit.",
          "Ne faites pas de publicité dans la réponse. Google rappelle que la réponse est une conversation avec un client, pas un espace pour vos promotions.",
        ],
      },
      {
        h: "Et après la réponse ?",
        p: [
          "Le client reçoit une notification quand vous répondez, et il peut modifier son avis. Une réponse sincère suivie d'un vrai geste en privé (un échange, une correction, une invitation à revenir) amène parfois le client à ajouter un mot ou à relever sa note. Ne le demandez pas : laissez-le faire.",
          "Notez aussi ce que disent les avis négatifs sur plusieurs semaines. Si trois clients parlent de l'attente, le problème n'est pas l'avis, c'est l'attente. Les avis sont la seule étude de satisfaction gratuite que vous recevez chaque semaine.",
        ],
      },
      {
        h: "Gagner du temps sans bâcler",
        p: [
          "Répondre bien prend 5 à 10 minutes par avis, et c'est souvent ce qui manque. Vous pouvez vous préparer quelques trames (merci, reprise du problème, solution, contact) et les adapter à chaque avis, sans jamais copier-coller tel quel.",
          "C'est exactement ce que fait Evolutio : pour chaque nouvel avis, une réponse est rédigée dans votre ton et vous arrive sur WhatsApp. Vous touchez « Autoriser », « Modifier le message » ou « Refuser » : rien n'est publié sans votre accord.",
        ],
      },
      {
        h: "Questions fréquentes",
        p: [
          "Faut-il répondre à tous les avis négatifs ? Oui, à tous ceux qui ont un texte. Pour une étoile sans commentaire, une réponse courte qui invite à préciser suffit.",
          "Peut-on supprimer un avis négatif ? Seulement s'il enfreint les règles de Google (faux avis, insultes, conflit d'intérêts). Un avis désagréable mais sincère reste en ligne : la réponse est votre seul levier.",
          "Combien de temps pour répondre ? Idéalement sous 48 heures. Google examine ensuite la réponse avant de la publier, ce qui prend en général quelques minutes.",
          "Peut-on répondre avec l'intelligence artificielle ? Oui, à condition de relire et de valider chaque réponse : une réponse générée sans contrôle peut se tromper de ton ou inventer un détail.",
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
    published: "2026-11-30",
    modified: "2026-11-30",
    pillar: 2,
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
    published: "2026-11-30",
    modified: "2026-11-30",
    pillar: 3,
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
  {
    slug: "modele-reponse-avis-google",
    title: "Modèles de réponse aux avis Google (positifs et négatifs)",
    description:
      "Des modèles de réponse à adapter pour les avis positifs, mitigés, négatifs et sans commentaire, avec la règle pour qu'ils ne sonnent jamais copiés-collés.",
    updated: "16 décembre 2026",
    published: "2026-12-16",
    modified: "2026-12-16",
    pillar: 1,
    sections: [
      {
        h: "La règle d'or : un modèle est un point de départ",
        p: [
          "Une réponse copiée-collée se repère tout de suite, surtout quand on lit dix réponses d'affilée sur une fiche. Gardez la structure des modèles ci-dessous, mais reprenez à chaque fois un détail de l'avis : le plat, le prénom du vendeur, le délai, la raison de la visite.",
          "Google peut aussi retenir avant publication des réponses jugées répétitives ou génériques : varier ses réponses n'est pas un détail.",
        ],
      },
      {
        h: "Avis positif (4 ou 5 étoiles)",
        p: [
          "« Bonjour [prénom], merci pour ce message ! Ravis que [détail cité dans l'avis] vous ait plu. Au plaisir de vous revoir. »",
          "Variante courte pour un avis sans détail : « Merci beaucoup [prénom], ça fait plaisir. À bientôt ! »",
        ],
      },
      {
        h: "Avis mitigé (du bon et du moins bon)",
        p: [
          "« Bonjour [prénom], merci pour ce retour nuancé. Content que [point positif] vous ait plu. Pour [point négatif], vous avez raison, et nous en avons parlé en équipe. J'espère vous revoir pour une visite sans fausse note. »",
          "Commencez par le positif, mais ne noyez pas la critique : c'est elle que les autres lecteurs regardent.",
        ],
      },
      {
        h: "Avis négatif (1 à 3 étoiles)",
        p: [
          "« Bonjour [prénom], merci d'avoir pris le temps de nous écrire. [Le problème précis] n'est pas ce que nous voulons pour nos clients. Nous aimerions en parler avec vous : écrivez-nous à [contact]. »",
          "Pas de justification longue, pas d'accusation, pas de geste commercial promis en public.",
        ],
      },
      {
        h: "Note sans commentaire",
        p: [
          "5 étoiles : « Merci beaucoup pour votre note, au plaisir de vous revoir. »",
          "1 ou 2 étoiles : « Bonjour, nous aimerions comprendre ce qui ne vous a pas plu. N'hésitez pas à nous écrire à [contact]. »",
        ],
      },
    ],
  },
  {
    slug: "supprimer-avis-google",
    title: "Peut-on supprimer un avis Google ?",
    description:
      "Ce que vous pouvez faire (et ne pas faire) face à un avis Google qui vous semble injuste : signalement, réponse, et les cas où un avis peut être retiré.",
    updated: "16 décembre 2026",
    published: "2026-12-16",
    modified: "2026-12-16",
    pillar: 3,
    sections: [
      {
        h: "Non, vous ne pouvez pas supprimer un avis vous-même",
        p: [
          "Un avis appartient à la personne qui l'a écrit. Le propriétaire de la fiche ne peut pas l'effacer, même s'il le trouve injuste. Seuls son auteur, ou Google s'il enfreint ses règles, peuvent le retirer.",
        ],
      },
      {
        h: "Les avis que Google peut retirer",
        p: [
          "Google retire les avis qui ne respectent pas ses règles : faux avis ou avis d'une personne qui n'est jamais venue, contenu insultant ou discriminatoire, conflit d'intérêts (un concurrent, un ancien salarié), publicité, informations personnelles, contenu hors sujet.",
          "Un avis simplement négatif, même sévère, n'entre pas dans ces cas s'il décrit une vraie expérience.",
        ],
      },
      {
        h: "Comment signaler un avis",
        p: [
          "Depuis votre fiche d'établissement Google, ouvrez l'avis, puis choisissez l'option pour le signaler et indiquez la raison. Restez factuel : expliquez pourquoi l'avis enfreint une règle précise.",
          "Le traitement peut prendre plusieurs jours, et Google n'est pas obligé de vous donner raison. En attendant, répondez quand même, calmement : les autres lecteurs verront surtout votre réponse.",
        ],
      },
      {
        h: "Ce qu'il ne faut jamais faire",
        p: [
          "Ne proposez pas de cadeau ou de réduction pour faire retirer un avis, ne publiez pas de faux avis positifs pour le noyer, et ne menacez pas l'auteur en public. Chacune de ces pratiques peut vous coûter bien plus que l'avis lui-même.",
          "Pour un contenu diffamatoire grave, il existe des recours juridiques : parlez-en à un avocat plutôt que de répondre à chaud.",
        ],
      },
    ],
  },
  {
    slug: "repondre-avis-positif-google",
    title: "Faut-il répondre aux avis positifs sur Google ?",
    description:
      "Oui, et voici pourquoi : ce que votre réponse apporte au client, aux futurs clients et à votre fiche, avec des exemples qui ne sonnent pas copiés-collés.",
    updated: "16 décembre 2026",
    published: "2026-12-16",
    modified: "2026-12-16",
    pillar: 1,
    sections: [
      {
        h: "Pourquoi répondre à un client déjà content",
        p: [
          "Un client qui a pris le temps d'écrire un avis attend rarement une réponse, et c'est justement pour ça qu'elle marque. Elle transforme un client satisfait en habitué.",
          "Pour ceux qui lisent votre fiche, une page où chaque avis a sa réponse montre un établissement présent et attentif. Et Google recommande lui-même aux établissements de répondre à leurs avis.",
        ],
      },
      {
        h: "Comment éviter la réponse type",
        p: [
          "Reprenez un détail de l'avis : le plat cité, le prénom du vendeur, la raison de la visite. Variez l'ouverture (« Merci Inès ! », « Bonjour Inès, ») et la fin.",
          "Restez court : deux ou trois phrases suffisent pour un avis positif.",
        ],
      },
      {
        h: "Exemples",
        p: [
          "« Merci Camille ! Le pain encore tiède à 7 h, c'est notre fierté : ravis qu'il fasse partie de vos matins. »",
          "« Bonjour Marc, merci pour votre confiance. Ne changer que ce qui doit l'être, c'est notre façon de travailler. Bonne route ! »",
        ],
      },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
