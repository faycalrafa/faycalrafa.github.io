# Specification: CV, navigation, sound and gaps from the first request

Status: auto-approved 2026-12-25 (auto-proceed)

## Goal

Bring back the CV as Faycal wrote and designed it, simplify the navigation and footer, give the rain
a sound, and close the gaps left from the first request.

## Gaps found in the first request

| Asked | What shipped | Handled by |
|---|---|---|
| Use the ICM template properly | The template was installed, but nobody approved the spec or plan, all slices ran in one context, and no audit report was delivered | This run |
| The new CV, redesigned to match | The text was reworded, sections were reordered, the skill dots and the line on languages were dropped, and a personal projects section was added | R1, R2 |
| The ghost follows the visitor everywhere | On phones it only sits in the corner | R9 |
| GhostDesk with screen captures and everything | Four captures, all of the viewer. Nothing shows the control panel on the computer | R10 |
| A polished GitHub | Done, except the TextMorph README, which still has unproven figures ("saving up to 70%") | Separate run, other repository |

## Requirements

### CV

1. **Content.** The English CV carries the text of `faycal-rafa-cv.html` word for word, in its order:
   summary, skills, languages, work experience. The skill dots return with their original ratings.
   The added personal projects section and the extra website and GitHub links go. French and Arabic
   are faithful translations of that text, with the same items and ratings.
2. **Look.** The name uses Plus Jakarta Sans, first name in the text color and family name in the
   accent color. The photo has the original teardrop shape. Uppercase role and headings, the contact
   bar with icons, and Source Sans 3 for the text return. On screen the page stays dark and the
   accent is `#8FB2F2`. The PDF uses the original white page and blues (`#1B4F9C`, `#0F2D52`).
   Arabic keeps Cairo and has no uppercase or letter spacing.
3. **PDFs.** Three files at the same addresses, one A4 page each.

### Navigation and footer

4. **Footer.** The rain and ghost line and "Source of this site" go. GitHub and LinkedIn stay.
5. **Links.** "What I build" replaces GhostDesk and BookReader. It scrolls to that section on the
   home page, and from any other page it opens the home page there. Projects and CV stay.
6. **WhatsApp.** A WhatsApp button is always visible in the bar, on phones too.
7. **Sidebar.** On small screens the burger opens a sidebar that slides in from the left over a
   dimmed page. The burger moves to the left end of the bar, next to where the sidebar appears. It
   closes with its button, Escape, a tap outside, or by choosing a link. Focus stays inside it.
8. **Ghost switch.** The button goes. Visitors who had hidden the ghost see it again.

### Ghost, captures and sound

9. **Ghost on phones.** It moves along the free edges of the screen and comes beside the text it
   reads. It keeps off buttons and
   links. When links fill the screen it waits half behind the edge and taps go through to the link
   (agreed by Faycal after verification, 2026-12-25). Its bubble does not cover the headline.
10. **GhostDesk captures.** Add captures of the control panel and the terminal, made from the real
    program with sample names and codes. No real address, code or desktop appears in them. If one
    cannot be made that way, it is left out and reported.
11. **Rain sound.** Calm rain plays quietly. The browser generates it, so there is nothing to
    download and no license to respect.
12. **Thunder.** Each lightning flash, including the ghost's "BOO!", starts a soft, low rumble at
    the same moment, from the side of the screen where the bolt falls.
13. **Sound button.** A speaker button in the bar turns sound off and on. The choice is remembered.

### Home page

14. **Photo.** Faycal's photo opens the home page, above the headline, in the same teardrop shape as
    on the CV. His name and current job stand beside it, replacing the lone status line. It is about
    96 px wide on large screens and 72 px on phones, so the 360 px original stays sharp. It loads
    with the page, not after it, and mirrors to the right in Arabic. The ghost does not rest on it.

## Edge cases

- **Browsers block sound until the visitor clicks, taps or presses a key.** Sound therefore starts
  at the first such action, with a slow fade in. This cannot be avoided.
- Hidden tab: sound stops, and returns with the tab. Page or language change: no gap, no restart.
- The BookReader demo is reading: rain drops to a whisper and thunder is silent.
- Reduced motion: the picture stands still, so there is no thunder, and rain starts only from the
  speaker button.
- Web Audio missing: no sound, no speaker button, no error.
- JavaScript still loading: "What I build" works as a plain link.

## Conflicts with rules, and the proposed answer

- **Sidebar side.** The request says left. `icm/_rules/10-i18n-and-accessibility.md` §2 asks for
  drawers to be mirrored on purpose in Arabic. Proposed: left in English and French, right in Arabic.
- **Color.** `icm/_rules/11-stack-adapters.md` calls the ghost the only blue thing on a page.
  Proposed: add the CV accent as a named exception.
- **Sound control.** Sound that starts by itself needs a way to stop it (accessibility baseline).
  This is why R13 adds a button that was not requested.

## Affected layers

Frontend, translations, CV assets, tests, README and docs. Version goes from 2.0.0 to 2.1.0.

## Out of scope

- The TextMorph, GhostDesk and BookReader repositories.
- The home page text, apart from the anchor for "What I build" and the name beside the photo.
- Publishing, which is a separate approval after verification.

## Acceptance

- `npm run build`, `npm test` and the three ICM checks pass.
- Tests cover: English CV text equal to the source text, equal item counts and ratings in all three
  languages, removed footer lines and ghost button, WhatsApp link on every page, "What I build"
  target, sidebar, sound button states, thunder starting with the flash, and the photo with its
  alternative text on the home page in three languages.
- Pages are viewed at 1440 and 375 px in three languages. Each PDF is one page.
- Faycal listens to the rain and thunder, since sound quality cannot be judged by a test.
- A performance, architecture and security report is delivered (`icm/_rules/04` §6).
