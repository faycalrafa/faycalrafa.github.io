# Specification: portfolio rewrite

## Goal

A calm, dark, monochrome site that shows who Faycal is, what he does now, and the two products he is
proudest of, with one piece of personality: a small ghost that lives in the rain.

## Requirements

1. Astro renders static pages from React and TypeScript components.
2. Design tokens follow the brief: canvas `#111113`, chrome `#171719`, cards `#1B1B1E`, active
   `#262629`, hairline borders, off-white primary buttons, `#8FB2F2` only for chips.
3. Rain on every page, ported from BookReader's `RainThunderScene.kt`.
4. The ghost uses the shape and colours of `web/icon.svg` from GhostDesk. It moves with the visitor,
   reads paragraphs, reacts to hover and click, says things that fit the section, and offers
   contact now and then. It can be sent away, and the choice is remembered.
5. Landing pages for GhostDesk and BookReader with real screenshots and current downloads.
6. Work history matches the new CV: Project Manager at SABIL since November 2026.
7. CV page and PDF rebuilt from the same data as the site.
8. English, French and Arabic at their own addresses. Old addresses keep working.
9. New README and a drafted GitHub profile README.

## Edge cases

- Reduced motion: still rain, still ghost. Hidden tab: no drawing.
- Touch screens: the ghost is smaller, stays near the edge, and never blocks a tap outside its body.
- GitHub API unavailable: download links still work from the version stored in `src/data`.

## Out of scope

- Changes to the GhostDesk and BookReader repositories.
- Publishing, which the owner confirms separately.

## Acceptance

- Type check, build, tests and ICM checks pass. Pages are viewed at desktop and phone width in all
  three languages.
