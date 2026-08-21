# ReCreation Studio — Agent Instructions

ReCreation Studio's marketing site: a Vite + React + TypeScript SPA (`src/`), deployed to GitHub Pages and also servable by a thin Express static server (`server.js`). There is no backend API — the AI chat feature that used to live here was deliberately removed, and Express's only job is serving the built `dist/` bundle with a client-side-routing fallback. Don't add API routes to `server.js` without discussing it first; that's an explicit boundary, not an oversight.

## Commands

- `npm run dev` — Vite dev server (port 5173, at `/`).
- `npm run build` — type-checks (`tsc`), builds to `dist/`, then `postbuild` copies `index.html` to `404.html`.
- `npm start` — runs `server.js`, which serves `dist/` at `/recreation-studio/` (build first).
- `npm run deploy` — builds and publishes `dist/` to the `gh-pages` branch.

## Deployment

The site is a **project page**, so it lives under `/recreation-studio/` rather than a domain root. Three places encode that prefix and must move together:

1. `vite.config.ts` — `base` is `/recreation-studio/` for `command === 'build'` and `/` in dev, so `npm run dev` stays at `http://localhost:5173/`.
2. `src/main.tsx` — `BrowserRouter` takes `basename={import.meta.env.BASE_URL}`, which tracks whichever `base` the current mode produced. Don't hardcode it.
3. `server.js` — mounts `dist` at the same prefix, because the built `index.html` requests its assets there.

GitHub Pages has no server-side rewrite, so a direct hit on `/projects/asas-capital` would 404. The `postbuild` copy of `index.html` to `404.html` is the fallback: Pages serves it, the SPA boots, and the router resolves the route. It does return an HTTP 404 status on those routes — fine for humans, worth knowing if crawlers ever matter.

## Architecture

```
src/
  main.tsx, App.tsx     — router mount (react-router-dom), route table
  layout/                — chrome present on every page: Layout, CustomCursor, Loader, Nav, Footer
  components/             — shared primitives: Container, SectionHeading, Button, Reveal
  pages/                  — one component per route: Home, Services, Works, Process, About, Contact
  sections/               — one component per page section (Hero, ServicesGrid, ProcessSteps, ContactForm, ...)
  works/                  — WorksGrid, WorkCard, and the inline-SVG thumbnails (thumbnails.tsx)
  hooks/                  — useCursor-style logic: useScrollReveal, useNavScroll, useHeroCanvas
  data/                   — typed content: nav.ts, services.ts, process.ts, testimonials.ts, tech.ts, industries.ts, about.ts, projects/*
  types/                  — the Project type
  styles/tokens.css       — the only global stylesheet: CSS custom properties + resets
```

Every other component ships its own `Component.module.css`. There is no global component CSS outside `styles/tokens.css` — if you're tempted to add a rule there, it almost certainly belongs in a `.module.css` next to the component instead.

## Content is data, not markup

Adding or editing a testimonial, service, process step, industry, tech-stack chip, or project does **not** involve touching a component. Edit the corresponding file in `src/data/`. Components in `src/sections/` and `src/works/` map over these arrays — they have no hardcoded content of their own. If you find yourself hardcoding a string that looks like real site copy inside a component, stop and move it to `data/` instead.

### Testimonials are built but unmounted

`src/sections/Testimonials.tsx` and `src/data/testimonials.ts` are complete and deliberately **not** rendered — `Home` doesn't import them. The quotes in the data file are placeholders, and the client asked for the section to come down until real reviews are collected. This is a pause, not a deletion: putting it back is re-importing it in `src/pages/Home.tsx` between `Industries` and `Tech`. Don't "fix" the missing section, and don't delete the component for being unused.

## Portfolio projects (`src/works/`)

Every project on the site is a **real client project** with a full case study behind it — `Project` is `CaseStudyProject` (`src/types/project.ts`), defined in `src/data/projects/showcase.tsx` and rendered as a card by `WorksGrid`/`WorkCard`. Clicking a card opens the case study at `/projects/:slug`, so each `slug` must match a key in `src/data/case-studies`.

An earlier `SimpleProject` kind existed for four invented placeholder projects (Apex Ventures, NovaTech, Velvet Fashion, GreenPath) whose cards opened a `ProjectModal` instead. Those were removed at the client's request along with the modal and their thumbnails — **don't reintroduce fictional projects**; this grid shows shipped work only.

Card fields are `discipline`, `cat`, `title`, `sub`, `bg`, `thumb`, `span`, `ratio`, and the artwork comes from `src/works/thumbnails.tsx` (one thumbnail per client, nothing else). A card's `bg` gradient is pulled from that client's own palette, so the card and the case study it opens read as the same brand — keep that true when editing either.

### Disciplines, spans and ratios

The grid is built to hold graphic-design and video work alongside the websites, so two fields are kept deliberately separate:

- **`discipline`** (`'web' | 'graphic' | 'video'`) — drives the filter bar and the card's accent colour.
- **`kind`** — drives what opens. Today only `'case-study'` exists. Don't weld the two together; a video project may one day earn a full case study.

**Card shape follows the medium, not the project's importance** — a poster cropped into a 21:8 letterbox stops being a poster. `span` picks the column count and `ratio` the shape: websites `wide`/`21:8`, landscape video and identity systems `half`/`16:9`, print and posters `third`/`4:5`, vertical reels `quarter`/`9:16`.

One accent per discipline, from tokens that already exist — `--orange` web, `--pink` graphic, `--blue` video. They're used on the card eyebrow (`WorksGrid.module.css`) and the filter dot (`WorkFilters.module.css`) and nowhere else, so the grid is scannable by medium without an extra label.

`WorkFilters` renders a pill per discipline **that actually has work** — an empty "Video 0" advertises the gap rather than the portfolio, so pills appear on their own as projects land in `src/data/projects`. The grid is keyed on the active filter so switching replays the `Reveal` stagger.

### The three overlays

Every project opens at `/projects/:slug` over the grid; `Works.tsx` picks the window from the project's `kind`:

| `kind` | Opens | Why |
|---|---|---|
| `case-study` | `src/case-study/CaseStudyOverlay` | the process is the deliverable, so it earns 18 slides |
| `gallery` | `src/works/GalleryOverlay` | the artefact *is* the deliverable — full-bleed artwork, ← → keys, thumbnail strip, four-line brief. **No personas or user flows**: there was no research phase on a logo and inventing one reads as padding |
| `reel` | `src/works/PlayerOverlay` | time-based work has to move, so it opens playing |

Shared behaviour (scroll lock, Escape, document title) lives in **`useOverlay`** — put anything the three must agree on there rather than copying an effect. The gallery and player share a shell in `Overlay.module.css` that deliberately matches the case study's inset, radius and z-index. The gallery and player are **dark**; only the case study is a light document.

Two layout traps, both the same root cause — an indefinite height silently makes a percentage cap resolve to `none`:

- `Overlay.module.css` uses `grid-template-rows: minmax(0, 1fr) auto`, never a bare `1fr`. A bare `1fr` means `minmax(auto, 1fr)`, so a tall image grows the stage until it covers the footer *and swallows its clicks*.
- `GalleryOverlay` sizes its image with `object-fit: contain` on an explicit `minmax(0, 1fr)` track, not `max-height: 100%`. Against a centre-aligned grid area that cap does nothing.

**Assets.** Gallery images and video posters live in `public/work/<slug>/` and are stored **without a leading slash**, resolved through `assetUrl` — a hardcoded `/work/...` would 404 on GitHub Pages, which serves from `/recreation-studio/`. Video is embedded (YouTube/Vimeo), never committed: Pages caps a file at 100 MB and the repo at ~1 GB. The only video in the repo is the optional 3–6 s muted hover loop, which should stay under 2 MB and is `preload="none"` so it costs nothing until hovered.

An earlier case-study sub-system was deleted (commit `963080b`) because the rendered result wasn't good enough. What's in `src/case-study/` now is a **fresh design**, not a restore — don't merge the two.

## Case studies (`src/case-study/`)

A case study is a **light-theme** document that opens as a window over the Works grid. `/projects/:slug` renders the `Works` page itself (see `App.tsx`); `Works` reads the slug and mounts `CaseStudyOverlay` on top, so the URL stays shareable while the grid never unmounts and closing returns you to your exact scroll position. It behaves like a modal — body scroll lock, Escape to close, backdrop click to close, plus an explicit ✕.

Because the window is the scroll container rather than the viewport, two things must not drift back to viewport-relative: the progress bar is `position: sticky` (not `fixed`), and `useScrollProgress` is passed the window's ref. Slide height comes from `--slide-h`, which the window overrides to account for its own inset.

The whole document is a stack of full-viewport slides. `Slide.tsx` is the frame every one of them shares: the label rail (studio mark top-left, hairline, project label top-right; role and domain along the bottom) plus the big display title. **Titles hang off the bottom edge of the slide they belong to** — that alternating bottom-left / bottom-centre / bottom-right placement is the format's signature, so `titlePos: 'tl'` and `'center'` are the deliberate exceptions, not the default.

- `src/types/caseStudy.ts` — the `CaseStudy` type and the discriminated union of slide kinds.
- `src/data/case-studies/*.tsx` — one file per case study; all copy lives here, same rule as `src/data/`. `index.ts` keys them by slug.
- `src/case-study/SlideBody.tsx` — maps each slide `kind` to its body.
- `src/case-study/art/primitives.tsx` — **the shared drawing kit.** Reach for this before writing raw SVG.
- `src/case-study/art/<project>.tsx` — one file per client: its `Palette`, its screens, and thin wrappers over the generic diagrams. Plus the device frames in `frames.tsx`.

### The art kit

Every screen is inline SVG built from `primitives.tsx`. A project supplies one `Palette` (`ink`, `body`, `accent`, `accentDeep`, `ground`, `paper`, `line`, `night`, plus its `display`/`ui` faces); `Screen` publishes it through context, and `T`, `Box`, `Pill`, `Bar`, `Check`, `SiteNav`, `MobileChrome` and `Node` all read it. **A screen should never hardcode a colour that belongs in the palette.**

The diagrams are generic and data-driven — `ArchitectureDiagram`, `FlowDiagram` and `WireframeScatter` take content plus a palette, so a new case study writes its IA as data rather than drawing another tree. Same for `ResearchBackdrop`, `AudienceBackdrop` and `DeviceStage`.

One trap: those diagrams render on the case study's **white** slides. A client whose own site is dark (Not Gone Yet) therefore needs two palettes — a dark one for its screens and backdrops, and a light one for its diagrams. See `notGoneYet.tsx`.

The theme is self-contained: `CaseStudy.module.css` defines its own `--ink`/`--paper`/`--line` on `.root` and reads only the theme-neutral tokens (`--font-head`, `--font-body`). Per-project colour arrives as inline `--accent` and `--accent-ink`; never hardcode a client's colour in the CSS.

**The palette is the client's, not invented.** Every one of these was lifted from the live site's own stylesheet — Unicorn's pink/cream, ASAS's navy/tan, Krypton's navy/gold, Not Gone Yet's near-black/yellow, NiHTEK's navy/gold/teal — along with real typefaces, real navigation labels and real service names. Playfair Display and Montserrat are loaded in `index.html` **only** for this artwork; they are not site fonts. If you add or edit a case study, go and read the live site rather than picking something that merely looks nice: the whole point of the screens is that they depict a real product.

One layout trap worth knowing: a percentage `max-height` on a diagram SVG resolves to `none` against a flex-sized parent, so tall diagrams silently blow past the 100vh slide. `.art svg` caps height in viewport units instead — keep it that way.

**Hard rule established by the React migration:** no `dangerouslySetInnerHTML`, no HTML-string content anywhere in this codebase. The pre-migration site rendered its case studies by injecting ~400KB of hand-written HTML/CSS strings via `innerHTML`; that pattern is exactly what the migration replaced with typed components + data, and it must not come back. If a change would require building an HTML string and injecting it, the content belongs in a typed component + data instead.

**Hard rule on assets:** don't duplicate a static asset (image, SVG) across files. The site's logo used to be a 237KB base64 JPEG pasted into 5 different EJS templates; it's now one file (`src/assets/logo.jpg`) imported wherever it's needed. Follow that pattern for any new shared asset.

## Ambient 3-D backgrounds (`src/lib/ambient/`)

Small 3-D systems projected to 2-D, in the spirit of the hero's particle field. **There are two arrangements, and they are not interchangeable.**

### Home — one continuous world (`homeWorld.ts`)

The home page renders a **single fixed canvas** (`<HomeAmbient />`) holding one 3-D world that the whole page scrolls through. A canvas per section was tried first and rejected: each had its own camera, so the sections read as separate boxes.

- A **spine** — a helical thread of nodes — runs the entire depth of the world, so the background is never empty and the eye is carried across every section boundary.
- The old per-section scenes are now **landmarks** placed at intervals along that spine (cloud → strata → globe → rings → mesh → tunnel), in the order the sections appear.
- Scroll maps to camera Z over `WORLD_DEPTH`. The camera is **eased** toward the target rather than pinned to it — that lag is the whole feel; pinning it makes the background look glued to the page. Scroll speed is passed through as `vel`, and the pointer drives a small parallax.

This only works because the home sections are **transparent**. An opaque `--bg`/`--bg2` on any of them hides the field and the boxes come straight back — that's the trap if you ever restyle them.

### Standalone pages — one scene each (`scenes.ts`)

Services, Process, About, Contact and Works are single-section pages, so they each mount `<Ambient scene="…" />`: `solids`, `corridor`, `dust`, `helix`, `plates`. **Each is used exactly once** — adding a page means writing a new scene, not reusing one. Match geometry to copy: the receding corridor under Process, planes hanging in space under Works.

`Ambient` needs its host `position: relative`; content rides above because `.container` carries `position: relative; z-index: 1` in `tokens.css`. A section that doesn't use `Container` needs its own stacking — see `StatsBar.module.css`.

### Rules both share

**One palette.** `AMBIENT_COLORS` in `palette.ts` is the five brand tokens and `FOV` is shared so depth reads identically. **Nothing here may introduce a colour of its own** — that's why a dozen different backgrounds still look like one site.

**`pick()` wraps in both directions.** The double modulo is load-bearing: scenes index colour by world Z, which goes negative behind the camera, and a bare `i % n` returns `undefined` there and takes the whole frame down.

**Scale to the host.** Section heights range from a ~180px stats bar to a full-height CTA; geometry tuned for one viewport silently lands outside a short section and reads as blank. Every scene multiplies world units by `scaleOf(w, h)`.

**Cost.** `useAmbientCanvas` only runs its rAF while the section is on screen (IntersectionObserver); both runtimes cap DPR at 1.5 and paint a single static frame under `prefers-reduced-motion`.

### Hero — the vector-construction scene (`heroScene.ts`)

`Hero` keeps its own canvas on top of the world, running `createHeroScene()`: bezier paths that draw themselves with visible anchor squares, control handles and a tip cursor, across wireframe artboards in the studio's deliverable ratios (16:9 film, 4:5 print, 9:16 reel, browser).

It's the pen-tool language on purpose — it answers the headline ("built from scratch. No templates.") and echoes the pen nib in the studio's own logo render. The particle constellation it replaced said nothing about the work and collided with the world passing behind it; the world's `cloud` landmark was deleted at the same time for the same reason.

**The left third is masked out** with a `destination-out` gradient so nothing crosses the display type — curves running through a headline is the fastest way to make a hero look cluttered. The mask is desktop-only (`w >= 900`); below that the hero stacks and centres, so there is no left column to protect.

## Styling

CSS Modules (`Component.module.css` + `import styles from './Component.module.css'`) everywhere, using the design tokens in `src/styles/tokens.css` (`var(--orange)`, `var(--bg2)`, `var(--font-head)`, etc. — never a hardcoded hex that already has a token). Read `docs/styling.md` before adding a new component's styles — it documents the actual color/type/spacing/motion system, and it's kept accurate to what's actually in the codebase.

Every clickable element needs a `data-cursor="click" | "explore" | "view"` attribute — the site has no native cursor (`cursor: none` is global) and relies entirely on `CustomCursor.tsx` reading this attribute for hover feedback. An interactive element without it is invisible to the pointer.

Wrap new sections/cards in the `Reveal` component (`src/components/Reveal.tsx`) rather than writing a new scroll-triggered animation — it's the one fade-up pattern used across the entire site. Stagger siblings with the `cycleDelay(index, period)` helper (`src/lib/cycleDelay.ts`), not hand-written delay indices.

### The route is `/projects`, the directory is `src/works/`

The grid lives at **`/projects`** and each project at `/projects/:slug`. The
directory, the components and the page are still named `Works` — that's the
grid, not the URL, and renaming twenty files' imports would buy nothing. Don't
"fix" the mismatch.

`App.tsx` keeps a `LegacyWorksRedirect` on `/works/*` so any link shared before
the rename still lands, slug, query and hash intact. Leave it there.
