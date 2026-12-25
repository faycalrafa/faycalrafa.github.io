import type { Dict } from '../en';

export const bookreader: Dict['bookreader'] = {
  metaTitle: 'BookReader, l’application Android qui lit les livres à voix haute',
  metaDescription: 'Ouvrez vos livres ou lisez sur le web, et écoutez écran éteint. Gratuit pour Android, en anglais et en arabe.',
  title: 'Fermez les yeux et continuez à lire.',
  lead: 'BookReader est une application Android qui lit romans et livres à voix haute. Ouvrez un fichier ou une page web, lancez la lecture et rangez le téléphone dans votre poche.',
  download: 'Télécharger l’APK',
  requires: 'Android 8 ou plus récent, 64 bits. Gratuit.',
  shotReader: 'Le lecteur, avec le paragraphe lu en surbrillance et la pluie derrière le texte',
  demo: {
    title: 'Voilà ce que ça donne',
    lead: 'Lancez la lecture. Ici, c’est la voix de votre navigateur. Celles de l’application sont plus belles.',
    play: 'Lire', pause: 'Pause', next: 'Paragraphe suivant', previous: 'Paragraphe précédent', speed: 'Vitesse', chapter: 'Paragraphe',
    silent: 'Votre navigateur n’a pas de voix pour cette langue, le texte avance donc en silence.',
    textLanguage: 'Langue du texte',
  },
  opens: {
    title: 'Elle ouvre ce que vous avez déjà',
    items: [
      { name: 'Un livre', body: 'PDF, EPUB, MOBI, AZW3, FB2, Word, OpenDocument, RTF, texte brut, Markdown ou HTML.' },
      { name: 'Une archive', body: 'Un ZIP ou un GZ plein de livres ou de chapitres. Chacun devient un roman dans votre bibliothèque.' },
      { name: 'Un dossier', body: 'Choisissez un dossier, chaque sous-dossier devient un roman.' },
      { name: 'Une page web', body: 'Le navigateur intégré trouve le texte, le lit, passe au chapitre suivant et garde des chapitres pour plus tard.' },
    ],
  },
  listen: {
    title: 'L’écoute d’abord',
    items: [
      { img: 'en-studio', name: 'Des voix naturelles, sans internet', body: 'Phonon Voices est une application compagnon dont les voix tournent sur le téléphone. Son studio transforme un texte en fichier WAV ou MP3.' },
      { img: 'ar-voices', name: 'Une voix pour chaque langue', body: 'Choisissez qui lit l’anglais, qui lit l’arabe et qui lit le français. Tous les moteurs vocaux du téléphone conviennent.' },
      { img: 'en-add', name: 'Elle continue sans vous', body: 'La lecture se poursuit écran éteint. Commandez-la depuis l’écran verrouillé, un casque ou la voiture, et réglez une minuterie de sommeil.' },
    ],
  },
  arabic: {
    title: 'L’arabe, comme il faut',
    body: 'Toute l’application existe en arabe, de droite à gauche. Les livres arabes se lisent de droite à gauche quelle que soit la langue choisie, et les anciens fichiers texte s’ouvrent sans se changer en symboles.',
  },
  limits: {
    title: 'Avant d’installer',
    items: [
      'Les pages scannées sans texte et les livres protégés contre la copie ne peuvent pas être lus.',
      'L’application vient de GitHub et non du Play Store : Android vous demandera d’autoriser l’installation.',
      'Les voix Phonon sont réservées à un usage non commercial.',
    ],
  },
  built: { title: 'Comment c’est fait', body: 'Kotlin et Jetpack Compose, avec Media3 pour la lecture et Room pour la bibliothèque. La pluie de ce site est le fond de lecture de l’application, passé de Kotlin à TypeScript.' },
};
