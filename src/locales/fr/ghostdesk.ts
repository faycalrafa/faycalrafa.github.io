import type { Dict } from '../en';

export const ghostdesk: Dict['ghostdesk'] = {
  metaTitle: 'GhostDesk, bureau à distance pour Linux et Windows',
  metaDescription: 'Utilisez votre bureau Linux ou Windows depuis un navigateur ou un téléphone Android, directement entre vos appareils. Gratuit et open source.',
  title: 'Quittez l’ordinateur. Gardez le bureau.',
  lead: 'GhostDesk affiche votre bureau Linux ou Windows dans n’importe quel navigateur, ou dans son application Android. Vos appareils se parlent directement, par votre réseau ou par Tailscale. Pas de compte, pas de serveur entre les deux.',
  install: { title: 'Installer sur Ubuntu, Debian ou KDE neon', full: 'Bureau', headless: 'Serveur, sans fenêtre', label: 'Commande d’installation', more: 'Autres téléchargements' },
  shotDesktop: 'Un bureau ouvert dans le navigateur, avec les images par seconde et le délai en haut',
  shotNote: 'Captures du vrai client. Le bureau et les chiffres affichés sont des exemples.',
  modes: {
    title: 'Trois façons d’ouvrir une session',
    lead: 'Sous KDE Plasma 6, vous décidez de ce que montre l’écran de votre bureau en votre absence. Essayez.',
    desk: 'Sur votre bureau',
    viewer: 'Sur votre téléphone',
    off: 'Écran éteint',
    options: [
      { name: 'Ouvrir', body: 'Vous retrouvez le bureau tel que vous l’avez laissé. Une personne à côté de l’ordinateur le voit aussi.' },
      { name: 'Écran éteint', body: 'Vous travaillez sur un écran virtuel pendant que le moniteur reste noir. Personne ne peut regarder en passant.' },
      { name: 'Nouvelle session', body: 'Un bureau tout neuf, séparé de celui de votre ordinateur. Il se ferme proprement à la fin.' },
    ],
  },
  host: {
    title: 'Sur l’ordinateur que vous quittez',
    lead: 'Un petit panneau s’occupe du partage. Si vous préférez la ligne de commande, tout marche aussi de là.',
    panel: { name: 'Le panneau', body: 'Voyez qui est connecté, copiez le lien, faites scanner le code par un téléphone et acceptez les fichiers des appareils proches.' },
    terminal: { name: 'Le terminal', body: 'Une commande affiche le code à scanner. Elle marche par SSH, donc même un serveur sans écran peut le faire.' },
    note: 'Images produites par le vrai programme, avec des appareils, adresses et codes d’exemple.',
  },
  phone: {
    title: 'Pensé pour le téléphone',
    lead: 'Un bureau sur un petit écran, ce n’est pas évident. Voici ce qui le rend supportable, et parfois amusant.',
    items: [
      { img: 'connect', name: 'Choisir avant de se connecter', body: 'Choisissez la session et la qualité pendant la connexion, de 360p à la résolution complète.' },
      { img: 'control', name: 'Tous les réglages au même endroit', body: 'Session, image, commandes et ordinateur sur une seule page. Pavé tactile, boutons de souris ou toucher direct, au choix.' },
    ],
    gamepadName: 'Jouer depuis le canapé',
    gamepadBody: 'Des commandes Xbox et PlayStation à l’écran dans l’application Android, ou une manette Bluetooth reliée au téléphone. Chaque bouton peut être déplacé, agrandi ou masqué.',
  },
  daily: {
    title: 'Les petites choses de tous les jours',
    items: [
      { name: 'Presse-papiers', body: 'Copiez d’un côté, collez de l’autre, images comprises. Les gestionnaires de mots de passe sont ignorés.' },
      { name: 'Fichiers', body: 'Déposez un fichier dans le navigateur, ou partagez-le depuis une application Android.' },
      { name: 'Appareils proches', body: 'Envoyez des fichiers à un appareil du même réseau, sans appairage. Le destinataire accepte ou refuse. En bêta, sur Linux et Android.' },
      { name: 'Déverrouillage à distance', body: 'Déverrouillez une session Linux de là où vous êtes. Le nombre d’essais est limité.' },
      { name: 'Connexion par QR code', body: 'Le terminal affiche un code, le téléphone le scanne. Cela marche aussi par SSH.' },
      { name: 'Le vrai délai', body: 'Le chiffre à l’écran est le délai de l’image et du son, pas un ping flatteur.' },
    ],
  },
  limits: {
    title: 'Avant d’installer',
    items: [
      'Les deux appareils doivent être sur le même réseau, ou sur le même réseau Tailscale.',
      'Les sessions écran éteint et séparées sont réservées à Linux avec KDE Plasma 6.',
      'L’hôte Linux tient exactement 30 et 60 images par seconde. Sous Windows, ce sont des maximums.',
      'Les manettes Xbox et PlayStation demandent un hôte Linux. Sous Windows, la manette envoie des touches de clavier et de souris.',
    ],
  },
  downloads: {
    title: 'Télécharger',
    version: 'Dernière version',
    items: {
      linux: { name: 'Linux', body: 'Paquet bureau, .deb amd64' },
      headless: { name: 'Serveur Linux', body: 'Ligne de commande seule, .deb amd64' },
      windows: { name: 'Windows', body: '64 bits, .zip' },
      android: { name: 'Android', body: 'Application client, .apk' },
    },
    rest: 'Paquets ARM, sommes de contrôle et notes de version',
  },
  built: { title: 'Comment c’est fait', body: 'L’hôte est écrit en C, avec son propre code WebRTC, HTTP et audio au lieu d’un moteur de navigateur. Le client est en JavaScript pur, sans framework, et l’application Android en Kotlin. Licence AGPL-3.0.' },
};
