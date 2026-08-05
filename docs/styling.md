# ReCreation Studio — Styling Philosophy

This documents the design system as it's actually implemented in `src/`, not an aspirational guideline. Every value below is a real token or rule already in use. If you're adding a component and something here doesn't cover your case, extend the pattern — don't invent a parallel one.

## Design tokens

All color, font, and radius values are CSS custom properties defined once in `src/styles/tokens.css` and used everywhere else via `var(--token)`. Never hardcode a hex value that already has a token.

```css
--black / --bg: #0d0d0d      /* page background */
--bg2: #141414                /* raised surface — alternating section background, cards */
--bg3: #1e1e1e                /* input fields, chips, nested cards */
--bg4: #2a2a2a                /* hover state on bg3 surfaces */
--mid: #5e5e5e
--light: #e5e5e5
--white: #ffffff

--orange: #ff8a00              /* primary accent — CTAs, eyebrows, hover states, active nav underline */
--pink:   #ff26b8              /* secondary accent — gradients, testimonial avatars */
--purple: #7a3cff              /* tertiary accent — gradients, glows */
--blue:   #2e7bff              /* used sparingly — one project's brand color, glow accents */
--yellow: #ffc107               /* star ratings only */

--font-head: 'Poppins', sans-serif   /* all headings, display numbers, nav logo */
--font-body: 'Inter', sans-serif     /* all body copy, labels, buttons, form fields */

--radius: 12px       /* standard card/button radius */
--radius-lg: 20px    /* section-level containers — grids, modals, image wraps */
```

`--orange` is the site's signature accent — it marks every "eyebrow" label, every active/hover state, and the loader/hero glow. Don't introduce a new accent color for a new section; reach for the existing palette first.

## Typography

- **Poppins** (weights 300–900) is exclusively for anything that needs to command attention: page headlines (`clamp(32px, 4vw, 52px)` for section titles, up to `clamp(42px, 5.5vw, 72px)` for the hero), stat numbers, card titles, nav logo.
- **Inter** (weights 300–600) is for everything else: paragraphs, labels, nav links, buttons, form inputs, tags.
- Fluid type uses `clamp(min, preferred-vw, max)` rather than fixed breakpoint overrides — see any `.section-title`/heading style in `src/components/SectionHeading.module.css` or `src/sections/Hero.module.css`.
- Body copy is never pure white — it's `rgba(255,255,255,.4)` to `.75` depending on hierarchy (secondary text closer to `.35`–`.45`, primary body copy `.5`–`.75`). This is what gives the dark theme its depth instead of flat contrast.

## Layout

- `.container` (in `tokens.css`) caps content at `1200px`, centered — used inside every `<section>`.
- `section` padding is `100px 60px` on desktop, dropping to `70px 28px` under `1024px` — set once globally in `tokens.css`, not per-component.
- Grid patterns, reused across the site:
  - **3-up** — services grid, testimonials grid.
  - **4-up** — process steps.
  - **12-column bento** — the works grid (`WorksGrid.module.css`), where simple projects take 6 columns (half) and full case studies take all 12 (wide).
  - Grid gaps of `2px` (services/process — deliberately looks like a hairline-divided panel via the shared border) vs `16px` (works, testimonials — a normal card gap). Pick based on whether the section should read as one bordered panel or a set of distinct cards.

## Components

- **`Button`** (`src/components/Button.tsx`) has exactly two variants — `primary` (solid white, flips to orange on hover) and `outline` (transparent, white border). Every CTA in the app is one of these two. Don't add a third variant without a real reason.
- **`SectionHeading`** (`src/components/SectionHeading.tsx`) is the eyebrow + title + optional sub pattern used at the top of every content section. The eyebrow is always `var(--orange)`, uppercase, `11px`, `letter-spacing: .2em`, with a short horizontal rule before it.
- **`Reveal`** (`src/components/Reveal.tsx`) is the fade-up-on-scroll wrapper — every section and card on the site is wrapped in one. It exposes a `delay` prop (`1`–`4`) for staggering siblings; use the `cycleDelay(index, period)` helper (`src/lib/cycleDelay.ts`) to stagger a list instead of hand-writing delay indices — `period` is 3 or 4 depending on how many distinct delay steps that grid uses before repeating.
- Cards (service cards, work cards, testimonial cards, process steps) share a consistent hover language: a `translateY(-2px to -4px)` lift, plus either a border-color brightening or a background step up one `--bg` level. Never introduce a new hover effect (scale, rotate, color shift) without checking whether lift + border/background already covers the intent.

## Motion

- **Scroll reveal** — the one motion pattern used everywhere. `opacity: 0` + `translateY(32px)` → `opacity: 1` + `translateY(0)` over `.7s ease`, triggered by `useScrollReveal`'s `IntersectionObserver` (fires once, threshold `0.12`). Stagger siblings with `Reveal`'s `delay` prop rather than inventing new timing.
- **Hover transforms** are always fast — `.15s`–`.2s` — while the reveal-in animation is deliberately slower (`.7s`) so the two never get confused.
- **Cursor** (`CustomCursor.tsx`) — every interactive element carries a `data-cursor="click" | "explore" | "view"` attribute. This is what drives the custom cursor's hover label and enlarge state; it's not decorative, `cursor: none` is set globally on `body` in `tokens.css`, so without a `data-cursor`, an element gets no visible pointer feedback at all. Any new clickable element needs one.

## Case-study sub-system

The 5 full portfolio case studies (`src/case-study/`) are a self-contained light-theme sub-system, deliberately distinct from the rest of the (dark) site — they're meant to read as an inserted external document, matching how they behave in the product (a full-screen overlay over the dark Works page). Rules:

- Background `#fff`, text `#111`, `font-family: 'Inter'` — no dark-theme tokens leak in here.
- Every case study gets one **accent color** (`CaseStudyProject.accent`, e.g. `#7C5CF5` purple, `#D4AF37` gold) applied via a single CSS custom property (`--accent`) on the root wrapper in `CaseStudyPage.tsx`. Every accent-colored element in `CaseStudy.module.css` (eyebrows, dots, bullets, chips, result numbers) reads from `var(--accent)` — never hardcode a project's color a second time.
- Section types are fixed and reusable: `divider`, `about`, `role`, `research`, `deliverables`, `darkScreens`, `bento`, `results`, `thankYou` (see `src/types/project.ts`'s `CaseStudySection` union). Adding a 6th case study means writing a new `CaseStudyProject` data file using these existing section types — not inventing a new section component, unless the content genuinely doesn't fit any of the nine.

## Responsive breakpoints

Three breakpoints, used consistently across every module — don't introduce a fourth without a real layout reason:

- **1024px** — grids drop from 3/4-up to 2-up, hero/about/contact grids stack to a single column, section padding tightens.
- **768px** — nav links hide behind the mobile toggle, remaining 2-up grids collapse to 1-up.
- **900px** (case-study sub-system only) — the case study's own grids (hero, about, role, bento, results) collapse, since it has a slightly different layout scale than the main site.
