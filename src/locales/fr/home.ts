import type { Dict } from '../en';

export const home: Dict['home'] = {
  status: 'Chef de projet chez SABIL, Alger',
  title: 'Je planifie la mise en production, et je sais aussi la réparer.',
  lead: 'Je suis Faycal, chef de projet et ingénieur logiciel. Depuis plus de sept ans, je construis et je fais tourner des logiciels pour la finance et l’automobile à Alger. Le soir, je travaille sur GhostDesk et BookReader.',
  ctaTalk: 'Me contacter',
  ctaCv: 'Lire mon CV',
  own: {
    title: 'Ce que je construis le soir',
    lead: 'Les deux sont gratuits, et le code est sur GitHub.',
    ghostdesk: 'Utilisez votre ordinateur Linux ou Windows depuis un navigateur ou un téléphone Android. L’image passe directement d’un appareil à l’autre, sans serveur au milieu.',
    bookreader: 'Une application Android qui lit romans et livres à voix haute, avec ou sans internet. Elle ouvre vos fichiers, lit les pages web, et parle anglais et arabe.',
    see: 'Voir',
    download: 'Télécharger',
  },
  work: { title: 'Autres projets', lead: 'Des projets d’entreprise, et une autre application à moi.' },
  experience: {
    title: 'Mon parcours',
    lead: 'J’ai commencé en 2019 avec des serveurs de centre d’appels. Ensuite sont venus les pièces auto, la bourse et les paiements. Aujourd’hui, je pilote les projets d’une plateforme financière.',
    full: 'Le parcours complet dans mon CV',
  },
  skills: {
    title: 'Mes outils',
    rows: [
      { name: 'Backend', body: 'Go, TypeScript et Node.js, PHP avec Laravel, Python. REST et WebSockets, et le découpage de vieilles applications en services.' },
      { name: 'Mobile et web', body: 'Kotlin et Flutter pour les téléphones. Svelte, React et Next.js pour le web.' },
      { name: 'Données', body: 'PostgreSQL et MySQL, MongoDB et Redis.' },
      { name: 'Serveurs', body: 'Linux, Bash, Docker, et des déploiements automatiques sans drame.' },
      { name: 'Équipes', body: 'Planification des versions, prestataires, maintenances, et l’art d’expliquer la technique à ceux qui ont une entreprise à faire tourner.' },
    ],
  },
  contact: {
    title: 'Écrivez-moi',
    lead: 'Un poste, un projet, ou un bug trouvé dans une de mes applications. En arabe, en anglais ou en français.',
    label: 'Votre message',
    placeholder: 'Bonjour Faycal, je vous écris au sujet de…',
    whatsapp: 'Envoyer sur WhatsApp',
    email: 'Envoyer par e-mail',
    note: 'WhatsApp ou votre messagerie s’ouvre avec le texte déjà écrit. Ce site n’enregistre rien.',
    subject: 'Bonjour depuis votre site',
  },
};
