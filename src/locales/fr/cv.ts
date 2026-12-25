import type { Dict } from '../en';

export const cv: Dict['cv'] = {
  metaTitle: 'CV de Faycal Rafa',
  role: 'Chef de projet IT et responsable technique',
  location: 'Alger, Algérie',
  download: 'Télécharger le PDF',
  summaryTitle: 'Profil',
  summary: 'Chef de projet technique et ingénieur logiciel, avec plus de 7 ans d’expérience dans le développement, la gestion d’infrastructures et la modernisation de systèmes pour des entreprises de la finance et de l’automobile à Alger. Je travaille avec la direction et les équipes techniques pour planifier les versions, garder les systèmes en bon état et livrer à temps.',
  experienceTitle: 'Expérience professionnelle',
  skillsTitle: 'Compétences',
  skills: [
    'Go, TypeScript et Node.js', 'Mobile : Flutter, Kotlin, Android', 'Linux, Bash et administration de serveurs', 'Docker, CI/CD et DevOps', 'Gestion de projets et d’équipes IT',
    'PostgreSQL et MySQL', 'MongoDB et Redis', 'Microservices, REST et WebSockets', 'PHP / Laravel et Python', 'Svelte, React et Next.js',
  ],
  languagesTitle: 'Langues',
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Anglais', level: 'Courant, professionnel' },
    { name: 'Français', level: 'Courant, professionnel' },
  ],
  projectsTitle: 'Projets personnels',
  ownProjects: [
    { name: 'GhostDesk', body: 'Bureau à distance pour Linux et Windows, dans un navigateur ou sur Android. Écrit en C.' },
    { name: 'BookReader', body: 'Application Android qui lit livres et pages web à voix haute. Écrite en Kotlin.' },
  ],
  jobs: {
    'sabil-pm': {
      role: 'Chef de projet', company: 'SABIL Company', place: 'Alger',
      points: [
        'De retour pour piloter les projets, la planification des versions et l’évolution de l’infrastructure de la plateforme financière de SABIL.',
        'Principal interlocuteur technique de la direction : maintenances planifiées, prestataires externes et incidents du quotidien.',
        'Travail avec les développeurs, la QA et les opérations pour garder la plateforme fiable, conforme et dans les délais.',
      ],
    },
    autoqual: {
      role: 'Responsable technique et ingénieur logiciel senior', company: 'AUTOQUAL', place: 'Alger',
      points: [
        'Direction technique et mise en place des logiciels de diagnostic automobile, de suivi des services et de stock de pièces sur plusieurs sites.',
        'Organisation des bases PostgreSQL, API claires et déploiement automatisé vers tous les centres de service régionaux.',
      ],
    },
    sabil: {
      role: 'Ingénieur logiciel senior', company: 'SABIL Company', place: 'Bab Ezzouar, Alger',
      points: [
        'Services backend en Go avec MongoDB et Docker pour traiter les transactions financières en sécurité, avec des journaux d’audit clairs.',
        'Fonctions principales de l’application Flutter et pages Svelte légères intégrées, pour mettre à jour un service sans nouvelle version sur les stores.',
      ],
    },
    finnetude: {
      role: 'Responsable technique', company: 'Finnetude', place: 'Hydra, Alger',
      points: [
        'Direction d’une équipe de 6 développeurs sur des plateformes financières réglementées par la COSOB (InvestMarket, ALFA+), avec des prix en direct par WebSockets.',
        'Découpage d’anciennes applications monolithiques en services indépendants, plus stables et plus faciles à réparer.',
      ],
    },
    consultant: {
      role: 'Consultant full-stack et mobile', company: 'InstaClean et Kabri Auto', place: 'Alger',
      points: [
        'Application client Flutter d’InstaClean, pour réserver et commander un lavage auto.',
        'Synchronisation de stock entre plusieurs entrepôts sous Docker et recherche rapide parmi plus de 10 000 pièces auto, pour trouver la pièce d’origine exacte et vérifier le stock aux Émirats (Kabri Auto).',
      ],
    },
    piassa: {
      role: 'Développeur full-stack', company: 'PIASSA DZ', place: 'Oued Romane, Alger',
      points: [
        'API reliées aux logiciels de caisse des distributeurs, pour réunir prix et disponibilités en direct dans un catalogue central.',
        'Automatisation des devis, bons de commande et alertes de stock, soit 65 % de temps de traitement manuel en moins.',
      ],
    },
    bfln: {
      role: 'Développeur full-stack', company: 'SARL BFLN Technologies', place: 'Oued Fayet, Alger',
      points: [
        'Déploiement et gestion des serveurs Linux d’un système de suivi de commandes et de centre d’appels, qui dirige chaque appel vers le bon agent avec l’historique du client.',
        'Tableaux de bord en direct pour les opérateurs et automatisation de l’expédition, avec beaucoup moins de travail manuel.',
      ],
    },
  },
};
