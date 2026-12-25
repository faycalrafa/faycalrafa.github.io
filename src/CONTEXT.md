# src — context

One job: the pages, components, translations and content of the site.

## Public interfaces

- Routes in `src/pages/[...lang]/`: `/`, `/projects/`, `/projects/{id}/`, `/projects/ghostdesk/`,
  `/projects/bookreader/`, `/cv/`, each also under `/fr/` and `/ar/`. Old addresses redirect from
  `astro.config.mjs`.
- `data-read` marks text the ghost may read. `data-say="{key}"` on a section picks its remark from
  `ghost.says` in the locale files. `data-wet` (and `.card`) lets rain splash on an element.
- Window events: `ghost:thunder` (lightning at `detail.x`), `sound:switch`, `sound:playing`,
  `sound:duck`.
- `data-clear` marks things the ghost keeps off.

## Data and state

- `src/data/` holds facts without words; `src/locales/{en,fr,ar}/` holds the words. English defines
  the type, so a missing translation fails the type check.
- `localStorage`: `sound` (`off` when muted) and `ghost-met` (has visited before). Nothing else is
  kept.

## Invariants and gotchas

- Interactive components import `src/lib/lang.ts`, never the value exports of `src/lib/i18n.ts`,
  which would ship all three languages to the browser.
- The rain and the ghost use `transition:persist`, so they outlive page changes. They re-read the
  page on `astro:page-load`.
- `src/data/releases.ts` is the fallback when GitHub cannot be reached. Update it on a release.
- The CV page and the PDFs come from the same component. Run `npm run cv:pdf` after changing it, and
  check that each PDF is still one page.
- An effect must not return the result of a DOM call: `scrollIntoView` returns a promise in new
  Chrome versions, and React takes it for a cleanup function.

- `RainSound` starts only after a click or key press, because browsers require it.
- The English CV must equal `tests/fixtures/cv-source.json`.

## Applies

- `icm/_rules/10-i18n-and-accessibility.md` — three languages, RTL, reduced motion
- `icm/_rules/07-file-size-and-boundaries.md` — 500 lines per file
- `icm/_rules/11-stack-adapters.md` — commands, layers and publishing
