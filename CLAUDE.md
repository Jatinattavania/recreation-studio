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
  works/                  — WorksGrid, WorkCard, ProjectModal, and the 9 inline-SVG thumbnails (thumbnails.tsx)
  case-study/             — the full-case-study sub-system (see below)
  hooks/                  — useCursor-style logic: useScrollReveal, useNavScroll, useHeroCanvas
  data/                   — typed content: nav.ts, services.ts, process.ts, testimonials.ts, tech.ts, industries.ts, about.ts, projects/*
  types/                  — Project / CaseStudySection discriminated unions
  styles/tokens.css       — the only global stylesheet: CSS custom properties + resets
```

Every other component ships its own `Component.module.css`. There is no global component CSS outside `styles/tokens.css` — if you're tempted to add a rule there, it almost certainly belongs in a `.module.css` next to the component instead.

## Content is data, not markup

Adding or editing a testimonial, service, process step, industry, tech-stack chip, or project does **not** involve touching a component. Edit the corresponding file in `src/data/`. Components in `src/sections/` and `src/works/` map over these arrays — they have no hardcoded content of their own. If you find yourself hardcoding a string that looks like real site copy inside a component, stop and move it to `data/` instead.

## The case-study sub-system (`src/case-study/`)

The 5 full portfolio case studies (Unicorn Medi Spa, ASAS Capital, Krypton Global RE, Not Gone Yet, NiHTEK) are the one part of this codebase with real structural complexity. Each is a `CaseStudyProject` (see `src/types/project.ts`) — a typed object with a `sections: CaseStudySection[]` array, where `CaseStudySection` is a discriminated union of exactly nine kinds: `divider`, `about`, `role`, `research`, `deliverables`, `darkScreens`, `bento`, `results`, `thankYou`. `CaseStudyPage.tsx` is the renderer — it switches on `section.kind` and hands each entry to its matching component (`About.tsx`, `Role.tsx`, etc.).

**To add a 6th case study:** write a new data file in `src/data/projects/`, using the existing nine section kinds. Don't add a tenth section kind unless the new project's content genuinely can't be expressed with the existing ones — check `docs/styling.md`'s case-study section before concluding that.

**Hard rule established by the React migration:** no `dangerouslySetInnerHTML`, no HTML-string content anywhere in this codebase. The pre-migration site rendered these same 5 case studies by injecting ~400KB of hand-written HTML/CSS strings via `innerHTML`; that pattern is exactly what the migration replaced with typed components + data, and it must not come back. If a change would require building an HTML string and injecting it, that's a sign the section belongs in the typed `CaseStudySection` system instead.

**Hard rule on assets:** don't duplicate a static asset (image, SVG) across files. The site's logo used to be a 237KB base64 JPEG pasted into 5 different EJS templates; it's now one file (`src/assets/logo.jpg`) imported wherever it's needed. Follow that pattern for any new shared asset.

## Styling

CSS Modules (`Component.module.css` + `import styles from './Component.module.css'`) everywhere, using the design tokens in `src/styles/tokens.css` (`var(--orange)`, `var(--bg2)`, `var(--font-head)`, etc. — never a hardcoded hex that already has a token). Read `docs/styling.md` before adding a new component's styles — it documents the actual color/type/spacing/motion system, including the case-study sub-system's separate light-theme tokens, and it's kept accurate to what's actually in the codebase.

Every clickable element needs a `data-cursor="click" | "explore" | "view"` attribute — the site has no native cursor (`cursor: none` is global) and relies entirely on `CustomCursor.tsx` reading this attribute for hover feedback. An interactive element without it is invisible to the pointer.

Wrap new sections/cards in the `Reveal` component (`src/components/Reveal.tsx`) rather than writing a new scroll-triggered animation — it's the one fade-up pattern used across the entire site. Stagger siblings with the `cycleDelay(index, period)` helper (`src/lib/cycleDelay.ts`), not hand-written delay indices.
