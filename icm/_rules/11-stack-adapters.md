# Stack adapters

Canonical source for every project-specific fact. Other rules and `CONTEXT.md` files link here
instead of copying versions or commands. On conflict, this file wins.

## Identity

| Item | Value |
|---|---|
| Project | Faycal Rafa portfolio |
| Purpose | Present Faycal's work, products and CV, and make it easy to contact him |
| Artifact that leaves the workspace | Static site in `dist/` |
| Owner | Faycal Rafa |
| Repository | `https://github.com/faycalrafa/faycalrafa.github.io` |

## Source roots and layers

| Item | Value |
|---|---|
| Source roots | `src/`, `scripts/`, `tests/` |
| Runtime | Node 24 |
| Stack | Astro 7, React 19, TypeScript 6, Tailwind CSS 4 (exact versions in `package.json`) |
| Package manager and lockfile | npm, `package-lock.json` |
| Layers (inner to outer) | `data`, `locales` → `lib` → `components` → `views` → `pages` |
| Forbidden dependencies | `data`, `locales` and `lib` never import components. Pages hold no copy and no logic |

## Commands

| Check | Exact command |
|---|---|
| Type check | `npm run check` |
| Build | `npm run build` |
| Test (needs a build) | `npm test` |
| Rebuild the CV PDFs (needs a build and Chrome) | `npm run cv:pdf` |
| Redraw the GhostDesk images (needs GhostDesk, its source, gcc, ffmpeg and Chrome) | `scripts/ghostdesk-captures.sh` |
| Link / doc check | `python3 -I icm/_tools/links.py` |
| Size caps | `python3 -I icm/_tools/check_caps.py` |
| ICM integrity check | `python3 -I icm/_tools/check_icm.py --require-clean-specs` |

## Limits

| Item | Value |
|---|---|
| File extensions covered by the size cap | Defaults of `icm/_tools/check_caps.py`, plus `.astro` |
| Max source lines | `500` |
| Generated files (never hand-edit) | `public/Faycal_Rafa_CV_2026*.pdf`, `package-lock.json` |
| Forbidden UI patterns | Glowing shadows, neon gradients, coloured chrome. The ghost is the only blue thing on a page. Exception: the family name, headings and dots of the CV use its accent |

## Experience

| Item | Value |
|---|---|
| Locales | `en` (root), `fr` (`/fr/`), `ar` (`/ar/`) |
| Direction | LTR, and RTL for `ar` |
| Locale files | `src/locales/{en,fr,ar}/`, typed against `en` so a missing key fails the type check |
| Arabic name | Always `فيصل رافة` |
| Accessibility baseline | Keyboard, visible focus, labels, AA contrast, `prefers-reduced-motion` |

## Delivery

| Item | Value |
|---|---|
| Deployment target | GitHub Pages, by `.github/workflows/deploy.yml` on push to `main` |
| Hostname | `https://faycalrafa.github.io` (the path `/ghostdesk/` belongs to the GhostDesk repository) |
| Default branch | `main` |
| Before starting | `git pull --rebase origin main` |
| Push policy | Push to `main` when the work is done and every check passes. A push publishes the site, so the owner confirms it first |
| Rollback | `git revert` the commit and push |
| Browser automation allowed by default | Yes, against the local server |
| Crash / error alert bot | Skipped, see `AGENTS.md` |
