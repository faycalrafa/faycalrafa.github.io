# Verification — CV, navigation, sound and gaps

Run slug: `cv-nav-sound` · Plan: `icm/specs/02-plan/output/master-plan.md` · 2026-12-25

Browser: own headless Chrome over CDP against `http://localhost:4329`, serving a fresh build. Screens:
1440×900, 375×812 and 360×740 with touch emulation. No source was changed in this stage.

## Commands run

| Command | Result |
|---|---|
| `npm run build` | pass: 0 errors, 0 warnings, 43 pages |
| `npm test` | pass: 29 pass, 0 fail |
| `npm run cv:pdf` | not re-run, to keep the committed files; pages printed to a temporary folder give the same text as the three committed PDFs, 1 page each |
| `python3 -I icm/_tools/links.py` | pass: 0 broken |
| `python3 -I icm/_tools/check_caps.py` | pass: 0 violations |
| `python3 -I icm/_tools/check_icm.py --require-clean-specs` | not run: the run is not archived because verification failed |

## Requirements

| # | Result | Evidence |
|---|---|---|
| R1 | pass | Test compares the English text with the source; order, dots and languages line seen on all three pages |
| R2 | pass | Two-colour name, teardrop photo, icons and fonts seen on screen and paper, next to the original. Arabic has no letter spacing |
| R3 | **fail** | One A4 page each, but French runs to the paper edge: see failure 2 |
| R4 | pass | Footer shows only GitHub and LinkedIn |
| R5 | pass | From home, CV and projects, in three languages: heading stops at 112 px, header ends at 57 px. Works as a plain link without JavaScript |
| R6 | pass | At y 10 to 46 px at 1440, 375 and 360 px, also after scrolling; header row has no overflow |
| R7 | pass | Left in en and fr, right in ar, burger on the same side. Button, Escape, backdrop and link close it. 14 Tab presses never reach the page behind; focus returns to the burger after Escape |
| R8 | pass | Button gone; a stored `ghost=off` is cleared and the ghost shows |
| R9 | **fail** | Rests on project links on phones: see failure 1. Bubble over the headline: 0 of 189 samples |
| R10 | pass | Only sample data; the codes and names are constants in GhostDesk's `tr_panel_nearby.c` and the capture script |
| R11 | pass | Rain −26.8 dBFS RMS, peak −13.5; no audio file |
| R12 | pass | Panner created in the same frame as the ghost's event; a bolt at x 1296 of 1440 is panned 0.48 right |
| R13 | pass | Mutes, unmutes, choice survives a reload |
| R14 | pass | Above the headline, 96 px and 72 px from a 360 px file, mirrored in Arabic, `fetchpriority=high`; ghost or bubble on the photo: 0 samples |

Edge cases: silent before input, after mouse move and after scroll; starts on click, tap and key;
hidden tab suspends and returns; page and language changes keep the same audio context with no gap; the
reading demo drops rain to −44 dBFS and makes no thunder; reduced motion starts only from the speaker;
no Web Audio gives no button and no error. No sideways scrolling at 360, 375, 768 or 1440 px.
Console: 45 addresses visited, 0 errors or warnings.

## Failures

1. **R9, ghost on phones.** The project list on the home page is made of full-width links, so no spot
   along either edge is free, and `settle()` in `src/components/ghost/brain.ts` keeps the current one.
   Parked at the list for 15 s: 50 of 50 samples overlap a link, in each language. A tap there reaches
   the ghost, not the project. Scrolling for 32 s (resting samples only):

   | Page | Resting on a link or button | Longest |
   |---|---|---|
   | Home en | 15 of 107 (14%) | 1.6 s |
   | Home fr | 37 of 129 (29%) | 4.2 s |
   | Home ar | 6 of 96 (6%) | under 0.2 s |
   | CV en | 0 of 134 | — |
   | GhostDesk en | 3 of 80 (4%) | under 0.2 s |
   | GhostDesk ar | 2 of 106 (2%) | under 0.2 s |

   All of these cover more than 100 px². The headline and the photo were never covered.
2. **R3, French PDF.** The last line's text box ends at 838.0 pt on an 841.9 pt page, and about 2.3 mm of
   white is left below the letters (English 14.8 mm, Arabic 42.2 mm). Nothing is cut in the file, but
   most printers will cut it. The plan allows a smaller French print size (`src/styles/cv.css`).

## Doubtful, not failed

- The bubble often covers controls on phones: 34 of 39 samples on the English home page, mostly
  "Get in touch" and "Read my CV", and the Copy button on the GhostDesk page. The spec protects only the headline.
- On phones the ghost can cover the end of a line of text (Arabic CV summary).
- French PDF breaks "10 000" over two lines: the space should be a no-break space.
- Arabic CV shows `ALFA+` with the plus on the wrong side (text direction).
- `terminal.webp` is empty in its lower half.

## Sound levels (48 kHz, rendered offline from `sound.ts`)

| Signal | Peak dBFS | RMS dBFS |
|---|---|---|
| Rain, 3 renders | −13.5 to −14.2 | −26.8 |
| Thunder alone, 16 renders | −8.3 to −15.2 | −32.7 to −33.7 over 5.5 s, about −25 in the loudest 0.4 s |
| Rain with thunder, 6 renders | −6.5 to −9.6 | −25.8 to −25.9 |
| Rain during the reading demo | −31.2 | −44.3 |

No clipping. Rain is 0.8 dB under the −26 dBFS limit. Faycal still has to listen to it.

## Context Sync

- [x] `src/CONTEXT.md`, `icm/_rules/10`, `icm/_rules/11`, `icm/docs/features.md`, `icm/docs/history.md`,
  `README.md` updated in Slice 6; `AGENTS.md` needs no change
- [ ] `features.md` says the ghost moves along free edges; true only once failure 1 is fixed
- [ ] Run archived: not done, verification failed

## Repository status and audit

- **Repo status:** branch `polish-cv-nav-sound`, nothing committed, 39 tracked files changed
  (+491, −223) plus the new files named in `changes.md`. No build output, logs, secrets or debug code tracked.
- **Performance:** 60 fps at both sizes with a GPU; script 0.9 to 1.1 ms per frame.
  - Low: `src/components/ghost/brain.ts` `placeBubble` queries the page on every frame while a bubble shows.
  - Low: `src/components/rain/sound.ts` builds its noise on the main thread at the first click (7 ms sampled in `build`, more in what it calls).
  - Low: `src/components/ghost/Ghost.tsx` keeps finished timer ids for the whole visit.
- **Code architecture:** layers respected, largest changed file 333 lines.
  - Medium: `brain.ts` `settle()` has no answer when no spot is free (failure 1), and no test covers it.
  - Low: tests check geometry and sound with fakes; sidebar behaviour has only markup tests.
- **Security:** no secrets, no HTML injection, new-tab links use `noreferrer`.
  - Low: `npm audit` lists 6 advisories (2 high, 4 moderate), all through `astro` → `svgo`, used at build
    time on our own files. The offered fix is a downgrade to Astro 5, so wait for an update.

## Decisions and deviations

- Auto-proceed: spec and plan were auto-approved; the sidebar opens from the right in Arabic; the CV accent is a named colour exception.
- Small fix after Slice 2, agreed by Faycal: the mention of the deleted `ghost:presence` event left `src/CONTEXT.md` early, and Slice 6 step 3 was reworded.
- Slice 6 deviation: Astro refused a second preview on port 4331, so the share images were taken from the running one on 4329, which was left running.
- This stage: a first round of timing checks was discarded because leftover test tabs slowed Chrome to 3 fps. The figures above are from the repeat at 60 fps.

## Verdict

fail: R9 and R3 — recorded in `check.md`.

## Second verification, after the agreed small fixes

| Check | Result |
|---|---|
| `npm run build`, `npm test` | pass, 0 errors, 32 of 32 tests |
| French PDF | one page, 23.6 mm free at the bottom (English 15.0, Arabic 42.2) |
| Ghost parked at the project list, 375 px, en and ar | waits behind the edge; a real tap on it opened the project underneath in both languages |
| Ghost while scrolling 30 s, home en, fr, ar and GhostDesk en | 387 resting samples, 0 that cover a control and block the tap, 0 on the headline or photo |
| Ghost parked, blocking a tap | 1 of 35 samples, the moment before the next look (0.25 s) |
| Bubble | 179 samples, 0 on the headline, 3 on a control and none blocked a tap |
| Reduced motion | corner blocked by links: behind the edge, taps go through |
| Console | 0 errors |

The medium architecture finding (no fallback when no spot is free) and the per-frame query finding
are closed. Sound was not changed and was not measured again. Still open, low: noise is built on the
main thread at the first click; finished timer ids are kept in `Ghost.tsx`; the sidebar has only
markup tests in the suite.

Verdict: pass. Faycal still has to judge the sound by ear.
