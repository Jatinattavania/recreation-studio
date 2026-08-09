# ReCreation Studio — Agent Instructions

ReCreation Studio's marketing site: a Vite + React + TypeScript SPA (`src/`), served in production by a thin Express static server (`server.js`). There is no backend API — the AI chat feature that used to live here was deliberately removed, and Express's only job is serving the built `dist/` bundle with a client-side-routing fallback. Don't add API routes to `server.js` without discussing it first; that's an explicit boundary, not an oversight.

## Commands

- `npm run dev` — Vite dev server (port 5173).
- `npm run build` — type-checks (`tsc`) then builds to `dist/`.
- `npm start` — runs `server.js`, which serves `dist/` (build first).

## Architecture

```
src/
  main.tsx, App.tsx     — router mount (react-router-dom), route table
  layout/                — chrome present on every page: Layout, CustomCursor, Loader, Nav, Footer
  components/             — shared primitives: Container, SectionHeading, Button, Reveal
  pages/                  — one component per route: Home, Services, Works, Process, About, Contact
  sections/               — one component per page section (Hero, ServicesGrid, ProcessSteps, ContactForm, ...)
  works/                  — WorksGrid, WorkCard, ProjectModal, and the inline-SVG thumbnails (thumbnails.tsx)
  hooks/                  — useCursor-style logic: useScrollReveal, useNavScroll, useHeroCanvas
  data/                   — typed content: nav.ts, services.ts, process.ts, testimonials.ts, tech.ts, industries.ts, about.ts, projects/*
  types/                  — the Project type
  styles/tokens.css       — the only global stylesheet: CSS custom properties + resets
```

Every other component ships its own `Component.module.css`. There is no global component CSS outside `styles/tokens.css` — if you're tempted to add a rule there, it almost certainly belongs in a `.module.css` next to the component instead.

## Content is data, not markup

Adding or editing a testimonial, service, process step, industry, tech-stack chip, or project does **not** involve touching a component. Edit the corresponding file in `src/data/`. Components in `src/sections/` and `src/works/` map over these arrays — they have no hardcoded content of their own. If you find yourself hardcoding a string that looks like real site copy inside a component, stop and move it to `data/` instead.

## Portfolio projects (`src/works/`)

`Project` is a union of two kinds (`src/types/project.ts`), both rendered as cards by `WorksGrid`/`WorkCard`:

- **`SimpleProject`** (`src/data/projects/simple.tsx`) — clicking the card opens `ProjectModal`. Carries tags, challenge/solution copy, and three result stats.
- **`CaseStudyProject`** (`src/data/projects/showcase.tsx`) — clicking the card opens the full case study at `/works/:slug`. All five real client projects are this kind, and each `slug` must match a key in `src/data/case-studies`.

Both share the card fields (`cat`, `title`, `sub`, `bg`, `thumb`, `span`) and take their artwork from `src/works/thumbnails.tsx`. A card's `bg` gradient is pulled from that client's own palette, so the card and the case study it opens read as the same brand — keep that true when editing either.

An earlier case-study sub-system was deleted (commit `963080b`) because the rendered result wasn't good enough. What's in `src/case-study/` now is a **fresh design**, not a restore — don't merge the two.

## Case studies (`src/case-study/`)

A case study is a **light-theme** document that opens as a window over the Works grid. `/works/:slug` renders the `Works` page itself (see `App.tsx`); `Works` reads the slug and mounts `CaseStudyOverlay` on top, so the URL stays shareable while the grid never unmounts and closing returns you to your exact scroll position. It follows `ProjectModal`'s conventions — body scroll lock, Escape to close, backdrop click to close, plus an explicit ✕.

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

## Styling

CSS Modules (`Component.module.css` + `import styles from './Component.module.css'`) everywhere, using the design tokens in `src/styles/tokens.css` (`var(--orange)`, `var(--bg2)`, `var(--font-head)`, etc. — never a hardcoded hex that already has a token). Read `docs/styling.md` before adding a new component's styles — it documents the actual color/type/spacing/motion system, and it's kept accurate to what's actually in the codebase.

Every clickable element needs a `data-cursor="click" | "explore" | "view"` attribute — the site has no native cursor (`cursor: none` is global) and relies entirely on `CustomCursor.tsx` reading this attribute for hover feedback. An interactive element without it is invisible to the pointer.

Wrap new sections/cards in the `Reveal` component (`src/components/Reveal.tsx`) rather than writing a new scroll-triggered animation — it's the one fade-up pattern used across the entire site. Stagger siblings with the `cycleDelay(index, period)` helper (`src/lib/cycleDelay.ts`), not hand-written delay indices.
