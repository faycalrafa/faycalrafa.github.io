export const ghostdesk = {
  metaTitle: 'GhostDesk, remote desktop for Linux and Windows',
  metaDescription: 'Use your Linux or Windows desktop from a browser or an Android phone, directly between your devices. Free and open source.',
  title: 'Leave the computer. Keep the desktop.',
  lead: 'GhostDesk shows your Linux or Windows desktop in any browser, or in its Android app. It connects your devices directly, over your own network or Tailscale. There is no account and no server in between.',
  install: { title: 'Install on Ubuntu, Debian or KDE neon', full: 'Desktop', headless: 'Server, no window', label: 'Install command', more: 'Other downloads' },
  shotDesktop: 'A desktop open in the browser, with frame rate and delay at the top',
  shotNote: 'Screenshots of the real viewer. The desktop and the numbers in them are samples.',
  modes: {
    title: 'Three ways to open a session',
    lead: 'On KDE Plasma 6 you choose what happens to the screen on your desk while you’re away. Try them.',
    desk: 'On your desk',
    viewer: 'On your phone',
    off: 'Screen off',
    options: [
      { name: 'Open', body: 'You see the desktop you left, exactly as it is. Anyone standing next to the computer sees it too.' },
      { name: 'Screen off', body: 'You work on a virtual display while the monitor on your desk stays dark. Nobody passing by can watch.' },
      { name: 'New session', body: 'A fresh desktop, separate from the one on your desk. It closes cleanly when you finish.' },
    ],
  },
  phone: {
    title: 'Made to be used from a phone',
    lead: 'A desktop on a small screen is awkward. These are the parts that make it bearable, and sometimes fun.',
    items: [
      { img: 'connect', name: 'Choose before you connect', body: 'Pick the session and the picture quality while GhostDesk connects, from 360p up to your full resolution.' },
      { img: 'control', name: 'One place for every setting', body: 'Session, picture, input and host settings share one page. Trackpad, mouse buttons or direct touch, as you like.' },
    ],
    gamepadName: 'Play from the sofa',
    gamepadBody: 'On-screen Xbox and PlayStation controls in the Android app, or a Bluetooth controller paired with your phone. You can move, resize or hide every button.',
  },
  daily: {
    title: 'The small things you use every day',
    items: [
      { name: 'Clipboard', body: 'Copy on one side, paste on the other, images included. Entries from password managers are skipped.' },
      { name: 'Files', body: 'Drop a file into the browser, or share it from any Android app.' },
      { name: 'Nearby devices', body: 'Send files to a computer or phone on the same network without pairing. The receiver accepts or refuses. In beta, on Linux and Android.' },
      { name: 'Remote unlock', body: 'Unlock a locked Linux session from where you are. Attempts are limited.' },
      { name: 'Pairing by QR code', body: 'The terminal prints a code and your phone scans it. It works over SSH as well.' },
      { name: 'Real delay', body: 'The number on screen is the delay of the picture and sound, not a flattering network ping.' },
    ],
  },
  limits: {
    title: 'Before you install',
    items: [
      'Both devices need to be on the same network, or on the same Tailscale network.',
      'The screen-off and separate sessions are for Linux with KDE Plasma 6.',
      'Steady 30 and 60 frames per second are held exactly by the Linux host. On Windows they are a maximum.',
      'Xbox and PlayStation controllers need a Linux host. On Windows the controller sends keyboard and mouse input.',
    ],
  },
  downloads: {
    title: 'Download',
    version: 'Latest version',
    items: {
      linux: { name: 'Linux', body: 'Desktop package, amd64 .deb' },
      headless: { name: 'Linux server', body: 'Command line only, amd64 .deb' },
      windows: { name: 'Windows', body: '64-bit, .zip' },
      android: { name: 'Android', body: 'Viewer app, .apk' },
    },
    rest: 'ARM packages, checksums and release notes',
  },
  built: { title: 'How it’s built', body: 'The host is written in C, with its own WebRTC, HTTP and audio code instead of a browser engine. The viewer is plain JavaScript with no framework, and the Android app is Kotlin. The license is AGPL-3.0.' },
};
