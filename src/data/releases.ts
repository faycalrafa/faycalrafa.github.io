/** Shown until the browser has asked GitHub for the latest release, and when it cannot. */
const gd = 'https://github.com/faycalrafa/ghostdesk';
export const GHOSTDESK = {
  api: 'https://api.github.com/repos/faycalrafa/ghostdesk/releases/latest',
  repo: gd,
  releases: `${gd}/releases/latest`,
  version: 'v1.7.1',
  assets: {
    linux: { match: /^ghostdesk_.*_amd64\.deb$/, url: `${gd}/releases/download/v1.7.1/ghostdesk_1.7.1_amd64.deb` },
    headless: { match: /^ghostdesk-headless_.*_amd64\.deb$/, url: `${gd}/releases/download/v1.7.1/ghostdesk-headless_1.7.1_amd64.deb` },
    windows: { match: /windows-x64\.zip$/, url: `${gd}/releases/download/v1.7.1/ghostdesk_1.7.1_windows-x64.zip` },
    android: { match: /\.apk$/, url: `${gd}/releases/download/v1.7.1/GhostDesk-1.7.1-android.apk` },
  },
  install: `curl -fsSL ${gd}/releases/latest/download/install.sh | bash`,
};

const br = 'https://github.com/faycalrafa/free-novel-reader-tts-android';
export const BOOKREADER = {
  api: 'https://api.github.com/repos/faycalrafa/free-novel-reader-tts-android/releases/latest',
  repo: br,
  releases: `${br}/releases/latest`,
  version: 'v5.3.0',
  apk: `${br}/releases/latest/download/app-release.apk`,
};
