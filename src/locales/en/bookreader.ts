export const bookreader = {
  metaTitle: 'BookReader, an Android app that reads books aloud',
  metaDescription: 'Open your own books or read from the web, and listen with the screen off. Free for Android, in English and Arabic.',
  title: 'Close your eyes and keep reading.',
  lead: 'BookReader is an Android app that reads novels and books aloud. Open your own files or a web page, press play and put the phone in your pocket.',
  download: 'Download the APK',
  requires: 'Android 8 or newer, 64-bit. Free.',
  shotReader: 'The reader, with the spoken paragraph highlighted and rain behind the text',
  demo: {
    title: 'This is what it feels like',
    lead: 'Press play. Your browser’s own voice does the reading here. The app’s voices sound better.',
    play: 'Play', pause: 'Pause', next: 'Next paragraph', previous: 'Previous paragraph', speed: 'Speed', chapter: 'Paragraph',
    silent: 'Your browser has no voice for this language, so the text moves on silently.',
    textLanguage: 'Language of the text',
  },
  opens: {
    title: 'It opens what you already have',
    items: [
      { name: 'A book', body: 'PDF, EPUB, MOBI, AZW3, FB2, Word, OpenDocument, RTF, plain text, Markdown or HTML.' },
      { name: 'An archive', body: 'A ZIP or GZ full of books or chapter files. Each one becomes a novel in your library.' },
      { name: 'A folder', body: 'Point it at a folder and every subfolder turns into a novel.' },
      { name: 'A web page', body: 'The built-in browser finds the text, reads it, moves to the next chapter, and saves chapters for later.' },
    ],
  },
  listen: {
    title: 'Listening is the main thing',
    items: [
      { img: 'en-studio', name: 'Natural voices, without internet', body: 'Phonon Voices is a companion app with voices that run on the phone. Its studio turns any text into a WAV or MP3 file.' },
      { img: 'ar-voices', name: 'A voice for each language', body: 'Choose who reads English, who reads Arabic and who reads French. Any speech engine on your phone works.' },
      { img: 'en-add', name: 'It carries on without you', body: 'Speech continues with the screen off. Control it from the lock screen, a headset or the car, and set a sleep timer.' },
    ],
  },
  arabic: {
    title: 'Arabic, done properly',
    body: 'The whole app is available in Arabic and laid out from right to left. Arabic books read right to left whatever language the app is in, and old Arabic text files open without turning into symbols.',
  },
  limits: {
    title: 'Before you install',
    items: [
      'Scanned pages without text, and copy-protected books, cannot be read.',
      'The app comes from GitHub, not the Play Store, so Android will ask you to allow the installation.',
      'The Phonon voices are for non-commercial use.',
    ],
  },
  built: { title: 'How it’s built', body: 'Kotlin and Jetpack Compose, with Media3 for playback and Room for the library. The rain on this website is the app’s reading background, moved from Kotlin to TypeScript.' },
};
