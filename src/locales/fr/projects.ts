import type { Dict } from '../en';

export const projects: Dict['projects'] = {
  title: 'Projets',
  lead: 'Mes applications, et des produits que j’ai aidé à construire au travail.',
  filters: { all: 'Tous', own: 'Personnels', work: 'En entreprise' },
  filterLabel: 'Filtrer les projets',
  what: 'Ce que j’ai fait',
  features: 'Ce qu’elle fait',
  builtWith: 'Construit avec',
  ghostdeskLine: 'Votre ordinateur, depuis un navigateur ou un téléphone Android.',
  bookreaderLine: 'Romans et livres, lus à voix haute sur Android.',
  privateCode: 'Projet d’entreprise, le code est donc privé.',
  items: {
    textmorph: {
      line: 'Un assistant IA pour Android qui tourne sur le téléphone lui-même.',
      body: [
        'TextMorph se pose par-dessus les autres applications Android. Sélectionnez un texte : il le réécrit, le traduit ou l’explique, avec un modèle de langage qui tourne sur le téléphone.',
        'Il sait aussi agir : demandez-lui d’ouvrir une application et d’y chercher quelque chose, il touche l’écran étape par étape. Les modèles comme Gemma se chargent depuis le dossier Téléchargements.',
      ],
      did: ['Un bouton flottant qui marche sur toutes les applications', 'Modes discussion et agent avec des modèles locaux, via LiteRT-LM et llama.cpp', 'Vos propres prompts et commandes, dans n’importe quel champ de texte', 'Mot d’activation hors ligne, et un serveur local que d’autres applications peuvent appeler'],
    },
    storesdz: {
      line: 'Des boutiques en ligne pour les commerçants algériens.',
      body: [
        'StoresDZ permet à un commerçant d’ouvrir sa boutique en ligne, de choisir un thème et de recevoir des commandes, avec le paiement à la livraison, comme on paie le plus souvent en Algérie.',
        'J’ai travaillé des deux côtés : les boutiques que voient les clients, et les services derrière.',
      ],
      did: ['Relié les boutiques aux services communs', 'Créé des thèmes réutilisables, de la mode aux pièces d’ordinateur', 'Suivi des commandes et frais de livraison pour l’Algérie'],
    },
    sabil: {
      line: 'Une application algérienne pour payer, régler ses factures et recharger.',
      body: [
        'SABIL réunit les paiements du quotidien dans une application : envoyer de l’argent, payer une facture, recharger un téléphone ou un abonnement de jeu.',
        'J’y ai été ingénieur senior d’avril 2025 à février 2026, et j’y suis revenu en novembre 2026 comme chef de projet.',
      ],
      did: ['Aujourd’hui : pilotage des projets, planification des versions et évolution de l’infrastructure', 'Avant : services Go avec MongoDB et Docker pour les transactions financières, avec une trace claire de chaque opération', 'Fonctions de l’application Flutter, et pages Svelte intégrées qui se mettent à jour sans passer par les stores'],
    },
    investmarket: {
      line: 'Plateforme de bourse et de portefeuille pour le marché algérien.',
      body: [
        'InvestMarket permet de suivre la bourse d’Alger, de passer des ordres et de voir comment va son portefeuille. La plateforme suit les règles de la COSOB, le régulateur du marché algérien.',
        'J’ai dirigé chez Finnetude l’équipe de six développeurs qui l’a construite, avec ALFA+.',
      ],
      did: ['Prix en direct par WebSockets, sans recharger la page', 'Découpage d’une ancienne application en services plus petits, plus stables et plus faciles à réparer', 'Direction d’une équipe de six personnes'],
    },
    alfa: {
      line: 'Un simulateur de trading pour apprendre les marchés.',
      body: ['ALFA+ permet aux étudiants et aux professionnels de s’exercer au trading sans risquer d’argent. On suit les prix, on passe des ordres, et on apprend du résultat.', 'Il a été construit chez Finnetude par la même équipe qu’InvestMarket.'],
      did: ['Responsable technique de l’équipe', 'Écrans de marché en direct par WebSockets'],
    },
    'kabri-auto': {
      line: 'Catalogue et stock de pièces auto pour des acheteurs aux Émirats.',
      body: ['Kabri Auto vend des pièces auto depuis plusieurs entrepôts. Trouver la pièce exacte du constructeur et savoir si elle est en stock, c’est l’essentiel du métier.'],
      did: ['Synchronisation des stocks de plusieurs entrepôts, sous Docker', 'Recherche rapide parmi plus de 10\u00a0000 pièces'],
    },
    instaclean: {
      line: 'Réserver un lavage auto depuis son téléphone.',
      body: ['InstaClean fait venir le lavage auto chez le client. J’ai construit l’application Flutter où l’on choisit un service, un lieu et une heure.'],
      did: ['Toute l’application client, en Flutter'],
    },
    piassa: {
      line: 'Place de marché de pièces auto reliée aux logiciels des distributeurs.',
      body: ['PIASSA réunit le stock de nombreux distributeurs de pièces auto dans un seul catalogue. La difficulté : chacun avait déjà son propre logiciel.'],
      did: ['API qui lisent prix et stocks directement dans les logiciels de caisse des distributeurs', 'Devis, bons de commande et alertes de stock automatisés, soit 65 % de temps de traitement manuel en moins'],
    },
    tassouik: {
      line: 'Centre d’appels et suivi de commandes, mon premier grand système.',
      body: ['Tassouik est le back-office sur lequel j’ai travaillé chez BFLN Technologies : commandes, livraisons, et un centre d’appels qui montre à l’agent l’historique du client quand il décroche.'],
      did: ['Installation et entretien des serveurs Linux', 'Routage des appels lié à l’historique des commandes', 'Tableaux de bord en direct pour les opérateurs'],
    },
  },
};
