# Feature catalog

Canonical inventory of every user-facing feature of the portfolio and its purpose.
Governed by [`icm/_rules/12-feature-catalog.md`](../_rules/12-feature-catalog.md).

## Summary table

| Feature | Area / Module | Purpose | Entry points | Status |
|---|---|---|---|---|
| Three languages | `src/locales/`, `src/lib/` | English, French and Arabic at their own addresses | Header | `active` |
| Rain | `src/components/rain/` | BookReader's rain and lightning behind every page | All pages | `active` |
| Ghost companion | `src/components/ghost/` | Follows the visitor, reads text, reacts, suggests contact | All pages | `active` |
| Rain sound | `src/components/rain/sound.ts` | Calm rain, with thunder timed to the lightning | All pages, header speaker button | `active` |
| Sidebar | `src/components/site/Sidebar.tsx` | Move between pages and sections | Header menu button | `active` |
| WhatsApp button | `src/components/site/Header.tsx` | Contact Faycal on WhatsApp from any page | Header | `active` |
| Home photo | `src/components/ui/Portrait.tsx` | Show who the site belongs to | Home | `active` |
| Search box | `src/components/site/Palette.tsx` | Jump to any page or project | Header, Ctrl+K | `active` |
| Contact composer | `src/components/site/Contact.tsx` | Hand a message to WhatsApp or the mail app | Home, `#contact` | `active` |
| Project list and pages | `src/views/Project.tsx`, `src/data/projects.ts` | Show each project, filter own and company work | `/projects/` | `active` |
| GhostDesk landing page | `src/views/GhostDesk.tsx` | Explain, install and download GhostDesk | `/projects/ghostdesk/` | `active` |
| Session demo | `src/components/ghostdesk/Modes.tsx` | Show what the desk and the phone display in each mode | GhostDesk page | `active` |
| BookReader landing page | `src/views/BookReader.tsx` | Explain and download BookReader | `/projects/bookreader/` | `active` |
| Reading demo | `src/components/bookreader/Demo.tsx` | Read a sample aloud with the browser's voice | BookReader page | `active` |
| Live versions | `src/lib/release.ts` | Point downloads at the latest GitHub release | Both landing pages | `active` |
| CV and PDFs | `src/views/Cv.tsx`, `scripts/cv-pdf.mjs` | The CV on screen, on paper and as PDF | `/cv/` | `active` |

## Feature details

### Ghost companion

- **Hover:** laughs, blushes and waves. **Clicks, in turn:** shouts boo with lightning, opens an
  umbrella, vanishes in a puff and comes back elsewhere.
- **Speech:** a greeting, one remark per section, and at most three contact suggestions per visit,
  the first after about a minute.
- **Limits:** on small screens it moves along the free edges and beside the text, and waits
  behind the screen edge, letting taps through, when links fill the screen. With reduced motion it
  does not move.
