# Master plan: portfolio rewrite

Run in one session by the owner's request to plan and then build. Rollback for every slice: the
work is on branch `redesign-2026`; `main` is untouched.

## Decisions

- **One address per language** (`/`, `/fr/`, `/ar/`) instead of swapping text in the browser. No
  flash of the wrong language, and search engines see all three.
- **Three React islands do the moving parts** (rain, ghost, navigation). Everything else is React
  rendered to plain HTML, so pages stay light.
- **The CV is the source of truth.** Uptime, latency and user numbers that it does not contain are
  removed.
- **The ghost is the only colour.** Its reading marker is the bar BookReader puts beside the
  paragraph it is speaking.

## Slice checklist

- [x] Slice 1 — ICM workspace and Astro/React setup
- [x] Slice 2 — tokens, layout, navigation, translations
- [x] Slice 3 — rain and ghost
- [x] Slice 4 — home, projects, project pages
- [x] Slice 5 — GhostDesk and BookReader landing pages
- [x] Slice 6 — CV page and PDFs
- [x] Slice 7 — tests, README, GitHub profile draft, docs

## Slices

| Slice | Files | Verification |
|---|---|---|
| 1 | `icm/`, `AGENTS.md`, `package.json`, `astro.config.mjs`, `tsconfig.json` | `npm install`, `check_icm.py` |
| 2 | `src/styles/`, `src/layouts/`, `src/locales/`, `src/lib/`, `src/components/site/` | `npm run check` |
| 3 | `src/components/rain/`, `src/components/ghost/` | seen in the browser, reduced motion included |
| 4 | `src/views/`, `src/pages/`, `src/data/projects.ts` | `npm run build` |
| 5 | `src/views/GhostDesk.tsx`, `src/views/BookReader.tsx`, `public/images/` | seen at 1440 and 390 px |
| 6 | `src/views/Cv.tsx`, `scripts/cv-pdf.mjs`, `public/*.pdf` | each PDF is one A4 page |
| 7 | `tests/site.test.mjs`, `README.md`, `icm/docs/` | `npm test`, ICM checks |

## Final gated step (irreversible, fresh explicit approval required)

- [ ] Merge to `main` and push (publishes the site), update the GitHub profile README and
  repository descriptions.

## Risks

- The path `/ghostdesk/` is served by another repository, so the landing page is `/projects/ghostdesk/`.
- The old end-to-end tests check the old markup word by word and are replaced with it.
