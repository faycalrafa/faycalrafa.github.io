import type { Dict } from '../en';

export const cv: Dict['cv'] = {
  metaTitle: 'CV de Faycal Rafa',
  firstName: 'Faycal',
  lastName: 'Rafa',
  role: 'Chef de projet IT et responsable technique',
  location: 'Alger, Algérie',
  download: 'Télécharger le PDF',
  outOf: 'sur 5',
  summaryTitle: 'Profil',
  summary: 'Chef de projet technique et ingénieur logiciel, avec plus de 7 ans d’expérience dans le développement de logiciels, la gestion d’infrastructures informatiques et la mise à jour de systèmes anciens pour des entreprises de la finance et de l’automobile à Alger. Je travaille en étroite collaboration avec la direction et les équipes techniques pour planifier les versions, assurer le bon fonctionnement des systèmes et livrer les projets à temps. Je parle couramment l’arabe, l’anglais et le français.',
  experienceTitle: 'Expérience professionnelle',
  skillsTitle: 'Compétences',
  skills: [
    'Go (Golang), TypeScript et Node.js', 'Mobile (Flutter, Kotlin et Android)', 'Linux, Bash et administration de serveurs', 'Docker, CI/CD et DevOps', 'Gestion de projets et d’équipes IT',
    'Bases SQL (PostgreSQL et MySQL)', 'NoSQL et cache (MongoDB et Redis)', 'Microservices, REST et WebSockets', 'PHP / Laravel et Python', 'Svelte, React et Next.js',
  ],
  languagesLabel: 'Langues :',
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant, professionnel' },
    { name: 'Français', level: 'Courant, professionnel' },
  ],
  jobs: {
    'sabil-pm': {
      role: 'Chef de projet', company: 'SABIL Company', place: 'Alger',
      points: [
        'De retour pour piloter la livraison des projets, la planification des versions et la mise à jour de l’infrastructure de la plateforme financière de SABIL.',
        'Principal interlocuteur technique de la direction, je coordonne les maintenances planifiées, les prestataires externes et les problèmes d’exploitation du quotidien.',
        'Je travaille en étroite collaboration avec les développeurs, la QA et les opérations pour garder la plateforme fiable, conforme et dans les délais.',
      ],
    },
    autoqual: {
      role: 'Responsable technique et ingénieur logiciel senior', company: 'AUTOQUAL', place: 'Alger',
      points: [
        'Direction des opérations techniques et mise en place des logiciels de diagnostic automobile, de suivi des services et de stock de pièces sur plusieurs sites.',
        'Organisation des bases PostgreSQL, création d’API claires et mise en place de déploiements automatisés, pour des mises à jour sans accroc dans tous les centres de service régionaux.',
      ],
    },
    sabil: {
      role: 'Ingénieur logiciel senior', company: 'SABIL Company', place: 'Bab Ezzouar, Alger',
      points: [
        'Création de services backend fiables en Go, avec MongoDB et Docker, pour traiter les transactions financières en sécurité et garder des journaux d’audit clairs et traçables.',
        'Développement des fonctions principales de l’application mobile Flutter et intégration de pages web Svelte rapides et légères, pour mettre à jour chaque service immédiatement sans attendre une nouvelle version sur les stores.',
      ],
    },
    finnetude: {
      role: 'Responsable technique', company: 'Finnetude', place: 'Hydra, Alger',
      points: [
        'Direction d’une équipe de 6 développeurs sur des plateformes financières réglementées par la COSOB (InvestMarket, ALFA+), avec des WebSockets pour afficher les prix du marché et les mises à jour en direct, sans recharger la page.',
        'Découpage d’anciennes applications monolithiques en petits services indépendants, ce qui a rendu le système bien plus stable et plus facile à réparer en cas de problème.',
      ],
    },
    consultant: {
      role: 'Consultant full-stack et mobile', company: 'InstaClean et Kabri Auto', place: 'Alger',
      points: [
        'Création de l’application mobile Flutter d’InstaClean pour les clients, qui permet de réserver et de commander facilement un lavage auto depuis son téléphone.',
        'Création d’un système de synchronisation de stock sous Docker entre plusieurs entrepôts et d’un index de recherche rapide pour plus de 10\u00a0000 pièces auto, pour aider le personnel et les acheteurs aux Émirats à trouver vite la pièce d’origine exacte et à vérifier le stock en direct (Kabri Auto).',
      ],
    },
    piassa: {
      role: 'Développeur full-stack', company: 'PIASSA DZ', place: 'Oued Romane, Alger',
      points: [
        'Création d’API reliées directement aux logiciels de caisse et d’accueil des distributeurs, pour amener en temps réel leurs prix et disponibilités de pièces dans notre catalogue central.',
        'Automatisation des devis fournisseurs, des bons de commande et des alertes de stock bas, avec 65 % de temps de traitement manuel en moins.',
      ],
    },
    bfln: {
      role: 'Développeur full-stack', company: 'SARL BFLN Technologies', place: 'Oued Fayet, Alger',
      points: [
        'Déploiement et gestion de serveurs Linux pour un système de suivi de commandes et de téléphonie de centre d’appels, qui dirige chaque appel vers le bon agent avec l’historique des commandes du client.',
        'Création de tableaux de bord en direct pour les opérateurs du centre d’appels et automatisation des tâches d’expédition, avec une forte baisse du temps de traitement manuel.',
      ],
    },
  },
};
