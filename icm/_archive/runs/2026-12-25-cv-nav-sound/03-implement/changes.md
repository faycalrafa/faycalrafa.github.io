## Slice 1 — CV text, look and PDFs

- Files: `package.json`, `package-lock.json`, `src/data/skills.ts`, `src/locales/{en,fr,ar}/cv.ts`,
  `src/components/ui/Portrait.tsx`, `src/views/Cv.tsx`, `src/styles/cv.css`, `src/styles/global.css`,
  `src/pages/[...lang]/cv.astro`, `tests/fixtures/cv-source.json`, `tests/site.test.mjs`, the three CV PDFs
- Tests added: `the English CV is the text Faycal wrote`, `skill ratings are equal in every language`
- Deviations: the new test helper also strips HTML comments, which the build emits between React text nodes.

## Slice 2 — Navbar, sidebar, WhatsApp, footer

- Files changed: `src/components/site/{Header,Sidebar (new),Footer}.tsx`, `src/layouts/Base.astro` (one line),
  `src/components/ghost/{Ghost.tsx,presence.ts (deleted)}`, `src/views/Home.tsx`,
  `src/locales/{en,fr,ar}/common.ts`, `src/styles/global.css`, `tests/site.test.mjs`
- Tests added: footer has no project trivia; WhatsApp on every page; navigation leads to what I build
- Deviation: the verification grep also matches `src/CONTEXT.md:12` (`ghost:presence`), a file this
  slice does not list. It was not edited, so the box stays unticked.

### Small fix after Slice 2 (agreed by Faycal, 2026-12-25)

- `src/CONTEXT.md` line 12: removed the mention of the deleted `ghost:presence` event. The plan had left this file to Slice 6 while Slice 2 checked it.
- `master-plan.md` Slice 6 step 3: reworded to match, since that mention is already gone.

## Slice 3 — Home photo and free-roaming ghost

- Files: `src/views/Home.tsx`, `src/components/ghost/{space.ts (new),brain.ts}`, `tests/{load.mjs,ghost.test.mjs}` (new), `tests/site.test.mjs`
- Tests added: four geometry tests in `ghost.test.mjs`; `the home page opens with the photo`
- Deviations: none. The phone reading-place code sits in a new private `findSpot`, called from `open()`.

## Slice 4 — Rain and thunder sound

- Files: `src/components/rain/{sound.ts (new),soundSwitch.ts (new),scene.ts,Rain.tsx}`, `src/components/site/{SoundButton.tsx (new),Header.tsx}`, `src/components/bookreader/Demo.tsx`, `src/locales/{en,fr,ar}/common.ts`, `tests/sound.test.mjs` (new)
- Tests added: six in `sound.test.mjs`
- Deviations: none.

## Slice 5 — GhostDesk panel and terminal captures

- Files: `scripts/ghostdesk-captures.sh` (new), `public/img/ghostdesk/panel.webp`, `public/img/ghostdesk/terminal.webp` (new), `src/locales/{en,fr,ar}/ghostdesk.ts`, `src/views/GhostDesk.tsx`
- Tests added: `GhostDesk shows the panel and the terminal` in `tests/site.test.mjs`
- Deviations: none. The light span also covers the blank space-only quiet-zone lines of the QR (10+ characters), so the code keeps its margin.

## Slice 6 — Docs, version and share images

- Files: `package.json`, `package-lock.json`, `README.md`, `src/CONTEXT.md`, `icm/_rules/11-stack-adapters.md`,
  `icm/_rules/10-i18n-and-accessibility.md`, `icm/docs/features.md`, `icm/docs/history.md`,
  `public/img/og/{home,ghostdesk,bookreader}.png`
- Tests added: none (docs and images).
- Deviation: Astro refused a second preview on port 4331 because one for this repository was already
  running on 4329. The captures used that one, and it was left running.

### Small fixes after 04-verify (agreed by Faycal, 2026-12-25)

- Ghost: `src/components/ghost/brain.ts` tucks the ghost behind the edge and lets taps through when a phone has no free spot; its bubble keeps off controls when it can. The page is measured four times a second instead of on every frame. New `tests/ghost-brain.test.mjs`.
- CV: smaller French print size in `src/styles/cv.css`, a non-breaking `10 000`, and the plus of `ALFA+` on the right side in Arabic. PDFs printed again.
- Terminal image: `scripts/ghostdesk-captures.sh` uses a window that fits, and `src/views/GhostDesk.tsx` has the new size.
