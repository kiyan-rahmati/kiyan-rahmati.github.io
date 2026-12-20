# kiyan.dev — Kiyan Rahmati Portfolio (v2)

A complete, multi-page, bilingual (English / فارسی) portfolio for **Kiyan Rahmati** — Software Developer, founder of ARTAX DEV and Computer Engineering student at the University of Guilan.

Built with plain **HTML, CSS and vanilla JavaScript** — no framework, no build step, no server. Ready to publish on GitHub Pages at `https://kiyan-rahmati.github.io/`.

---

## Highlights

- **11 pages** — Home, About, Projects index, Project case study, Skills, Journey, Notes index, Note detail, Contact, Design Studio and a custom 404.
- **Bilingual EN / FA** with full RTL layout, Persian typography (Vazirmatn) and Persian (Jalali) dates. Your choice is remembered.
- **7 colour themes** — 4 light (`porcelain`, `cream`, `mint`, `lavender`) and 3 dark (`midnight`, `obsidian`, `abyss`).
- **4 design personalities** — `aurora` (Aurora Glass), `editorial` (Editorial Ink), `bento` (Bento Pop) and `terminal` (Terminal Mode). Each changes layout structure, typography, radii, borders and shadow style — not just colour.
- **Cursor-reactive shadows** — the ambient spotlight, floating orbs, cursor halo, click ripples and tilting cards all follow the pointer.
  - Dark themes → every shadow & glow uses a **dark purple** channel (`--shadow-rgb`, `--glow-rgb`).
  - Light themes → every shadow & glow uses a **blue** channel.
- **28 combinations** (7 themes × 4 designs) selectable from the **Design Studio** drawer in the header or the dedicated `pages/designs/` page (with a full clickable matrix and live preview). Saved in `localStorage` and applied before first paint by `js/boot.js`.
- **18 projects** — every public repository on GitHub with an overview, the idea, features, architecture notes, stack and an honest "what is real / what is simulated" note.
- **Live GitHub enrichment** — stars, forks, last push dates, repo count and total stars are fetched from the public GitHub API (10-minute `sessionStorage` cache) and gracefully fall back to curated data offline.
- **7 notes** in both languages with reading time, takeaways and related notes.
- **Search** (`Ctrl/⌘ + K` or `/`) across pages, projects, notes and skills with keyboard navigation.
- **Static-safe contact form** — validates the fields, then opens a pre-filled email draft (`mailto:`) and/or copies the message; no server or third-party service involved.
- **Accessible & responsive** — semantic landmarks, skip link, focus styles, reduced-motion support, mobile menu, layouts down to 360px, and `<noscript>` fallbacks.

---

## Preview locally

No build step is required. From this folder run:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

Any static server works (`npx serve`, VS Code Live Server, etc.).

## Deploy to GitHub Pages

This folder is the repository root of `kiyan-rahmati.github.io`.

```bash
git add -A
git commit -m "Portfolio v2: bilingual, 7 themes × 4 designs, cursor-reactive shadows"
git push origin main
```

In the repository settings, make sure **Pages → Source** is set to **Deploy from a branch → `main` / root**. The `.nojekyll` file is already included so files are served as-is. `404.html` is picked up automatically by GitHub Pages.

---

## Project structure

```
kiyan-rahmati.github.io/
├── index.html                  # Home (data-page="home")
├── 404.html                    # Custom not-found page
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── pages/
│   ├── about/index.html
│   ├── projects/index.html     # filterable + sortable project index
│   ├── project/index.html      # case study  (?slug=<project-slug>)
│   ├── skills/index.html
│   ├── journey/index.html
│   ├── articles/index.html
│   ├── article/index.html      # note detail (?slug=<note-slug>)
│   ├── contact/index.html
│   └── designs/index.html      # Design Studio showcase + 28-look matrix
├── css/
│   ├── tokens.css              # theme + design tokens, fonts, radii
│   ├── base.css                # reset, background scene, typography, motion
│   ├── layout.css              # header, buttons, cards, heroes, home sections, modals, footer
│   ├── pages.css               # inner-page components
│   ├── designs.css             # per-design overrides (aurora / editorial / bento / terminal)
│   └── responsive.css          # breakpoints from 1180px down to 400px
├── js/
│   ├── boot.js                 # pre-paint restore of theme, design and language
│   ├── data-core.js            # profile, UI strings, themes, designs, home/about/contact copy
│   ├── data-projects.js        # 18 projects, categories, lookups
│   ├── data-content.js         # skills, journey, notes
│   ├── github.js               # live GitHub API enrichment (KiyanGithub)
│   ├── core.js                 # state, chrome, overlays, search, cursor FX (Kiyan)
│   ├── pages.js                # router + home/about/contact/404 renderers (KiyanPages)
│   └── pages-more.js           # projects, case study, skills, journey, notes, note, designs
└── assets/
    └── images/profile/profile.jpg
```

### How it works

1. `boot.js` runs in `<head>` and applies the saved theme, design and language to `<html>` before CSS paints, so there is no flash.
2. `core.js` renders the shared header, footer, search overlay, Design Studio drawer, toast and scroll progress, then asks `KiyanPages.render()` to render the page named by `<main data-page="…">`.
3. Each page is rendered from the bilingual data files into `<main>`; `pages.js` / `pages-more.js` hold the renderers and small binders (project filters, contact form, Design Studio matrix).
4. Changing language re-renders chrome + current page; changing theme or design only flips `data-theme` / `data-design` on `<html>` and dispatches `kiyan:look-changed`.

### Storage keys

| Key | Values |
| --- | --- |
| `kiyan-theme-v2` | `midnight` · `obsidian` · `abyss` · `porcelain` · `cream` · `mint` · `lavender` |
| `kiyan-design-v2` | `aurora` · `editorial` · `bento` · `terminal` |
| `kiyan-lang-v2` | `en` · `fa` |
| `kiyan-gh-v1` (session) | GitHub repos cache, 10 minutes |

First visit without saved values: language follows the browser (`fa*` → Persian, otherwise English); theme follows `prefers-color-scheme` (light → Porcelain, dark → Midnight); design defaults to Aurora Glass.

### Adding a project or note

- **Project**: append an entry to `D.projects` in `js/data-projects.js` (`slug`, `repo`, `name`, `tagline`, `category`, `featured`, `order`, `year`, `date`, `accent`, `status`, `live`, `tech[]`, `overview`, `idea`, `role`, `features[]`, `architecture[]`, `note` — bilingual `{ en, fa }` where text). It automatically appears in the Projects grid, search index, home featured picks and prev/next navigation.
- **Note**: prepend an entry to `D.articles` in `js/data-content.js` (`slug`, `date`, `reading`, `tag`, `accent`, `title`, `excerpt`, `body[]`, `takeaways[]`).

---

## Cursor & shadow system

- `core.js` runs a `requestAnimationFrame` lerp over pointer coordinates and writes `--mx`, `--my` (pixels) and `--mx-n`, `--my-n` (−1…1) on `<html>`.
- `.bg-spotlight` paints a large radial glow at `--mx/--my`; the three orbs translate by `--mx-n/--my-n`.
- Hovered `.tilt-card` elements receive `--tx/--ty` and `.is-tilting`, which shifts their shadow in `designs.css`.
- All shadows/glows are written as `rgb(var(--shadow-rgb) / alpha)` / `rgb(var(--glow-rgb) / alpha)`. Each theme defines those channels: dark themes use purple-family values, light themes use blue-family values.
- Effects are disabled for coarse pointers and `prefers-reduced-motion: reduce`.

---

## Content sources & honest caveats

- **GitHub** — `github.com/kiyan-rahmati` (18 public repositories, READMEs, stars/last-push via the GitHub API). Primary source for projects, skills and the timeline.
- **Original site** — the earlier `kiyan-rahmati.github.io` project: profile, education (University of Guilan), ARTAX DEV role, location and bilingual structure were kept and rewritten.
- **LinkedIn, Himalayas, AI Lounge** — these profiles could not be read automatically (login wall / bot check), so they are linked as profiles with generic, accurate descriptions. No details from them were invented.
- **Contact form** — static site: it validates input and opens your own mail app with a pre-filled draft to `kiyan.rahmati.ss@gmail.com`; it also offers "copy message". Nothing is sent to a server.
- **Demo links** — a "Live" badge only appears where a public URL exists on GitHub Pages. Case studies end with an "honest note" describing what is simulated or local-only.
- Fonts are loaded from Google Fonts with system fallbacks; the site remains fully usable offline.

## License / credits

Personal portfolio of Kiyan Rahmati. Content and code may be referenced for learning; please do not republish the profile content as your own.
