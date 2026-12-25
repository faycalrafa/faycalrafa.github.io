# faycalrafa.github.io

My personal site: **[faycalrafa.github.io](https://faycalrafa.github.io)**

[![The home page: rain behind the headline, and a small blue ghost](public/img/og/home.png)](https://faycalrafa.github.io)

I'm Faycal Rafa, a project manager and software engineer in Algiers. The site has my work, my CV, and pages for the two apps I build after hours. It is available in English, French and Arabic.

## My apps

| | |
|---|---|
| **[GhostDesk](https://faycalrafa.github.io/projects/ghostdesk/)** | Your Linux or Windows desktop, in a browser or on an Android phone. Written in C. [Source](https://github.com/faycalrafa/ghostdesk) |
| **[BookReader](https://faycalrafa.github.io/projects/bookreader/)** | An Android app that reads books and web pages aloud. Written in Kotlin. [Source](https://github.com/faycalrafa/free-novel-reader-tts-android) |

## The rain and the ghost

The rain comes from BookReader, where it falls behind the text while you read. I moved it from Kotlin to TypeScript, and here it also splashes on the edges of cards. The code is in [`src/components/rain`](src/components/rain).

Click anywhere and you hear it too. The rain and thunder are made from noise in the browser, and each rumble starts with its flash. The speaker button turns the sound off.

The ghost is the GhostDesk icon, brought to life. It floats along with you, puts on glasses to read paragraphs, and has opinions. Hover over it, or click it a few times. It lives in [`src/components/ghost`](src/components/ghost).

If your system asks for reduced motion, the rain stands still and the ghost stays in its corner.

## Run it

You need Node 24.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm test` | Checks the built site: links, translations, images, facts |
| `npm run cv:pdf` | Prints the CV pages to PDF. Needs a build and Chrome |
| `scripts/ghostdesk-captures.sh` | Redraws the GhostDesk panel and terminal images. Needs GhostDesk, its source, gcc, ffmpeg and Chrome |

Astro builds every page to plain HTML from React components written in TypeScript. Only the parts that move or respond run in the browser. Styling is Tailwind CSS.

## Where things are

| Path | Contents |
|---|---|
| `src/locales/` | All text, one folder per language |
| `src/data/` | Jobs, projects, contact details, download links |
| `src/views/` | One component per page |
| `src/components/` | Shared and interactive parts |
| `icm/` | Working notes and rules for changes. Start at [`AGENTS.md`](AGENTS.md) |

After changing the CV text, run `npm run build && npm run cv:pdf` so the PDFs match the page.

## Contact

[rafafaycal@gmail.com](mailto:rafafaycal@gmail.com) · [LinkedIn](https://www.linkedin.com/in/faycal-rafa-89a366249) · [WhatsApp](https://wa.me/213540980238)
