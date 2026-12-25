# Verification

| Check | Result |
|---|---|
| `npm run build` | pass, 0 errors |
| `npm test` | pass, 12 of 12 |
| ICM links, caps, integrity | pass |
| CV PDFs | one A4 page each, in three languages |
| Width 360 px, 15 pages | no sideways scrolling |
| Rain at 1920×1080 | about 52 frames per second, 57 to 58 without it, with and without GPU |
| Ghost: read, hover, three clicks, switch, language change, reduced motion | seen working |
| Reading demo with a voice | logic checked with a simulated voice; not heard in a real one |

## Known and accepted

- `npm audit` reports 6 issues in packages used only while building. The site ships static files.
- Slices ran in one session instead of one session each, because the owner asked for plan and build together.
