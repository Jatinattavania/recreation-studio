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
  - **12-column bento** — the works grid (`WorksGrid.module.css`), where simple projects take 6 columns (half) and client case studies take all 12 (wide).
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

## Responsive breakpoints

Two breakpoints, used consistently across every module — don't introduce a third without a real layout reason:

- **1024px** — grids drop from 3/4-up to 2-up, hero/about/contact grids stack to a single column, section padding tightens.
- **768px** — nav links hide behind the mobile toggle, remaining 2-up grids collapse to 1-up.

## The case-study sub-system (`src/case-study/`)

Everything above describes the dark marketing site. Case studies — the window that opens over the Works grid at `/works/:slug` — are the one deliberate exception: a self-contained **light theme**, because a portfolio document should read like print, not like site chrome.

It is genuinely self-contained. `CaseStudy.module.css` declares its own palette on `.root` and consumes only the theme-neutral tokens from `tokens.css`:

```css
--ink:    #1a1a1a    /* display text */
--ink2:   #505050    /* body copy */
--ink3:   #8a8a8a    /* labels, captions, rail text */
--line:   #ececec    /* hairlines, card borders */
--paper:  #ffffff    /* the slide itself */
--paper2: #fafafa    /* raised panels inside a slide */
--cream:  #f5f1e8    /* warm ground */
--shell:  #ececec    /* the page behind the slides */
--night:  #120a0e    /* dark slides — .slideDark re-points ink/paper */
```

No dark-theme token (`--bg`, `--white`, `--light`, `--orange`) appears anywhere in it, and none should. Only `--font-head`, `--font-body` and the radii are shared.

These particular values are Unicorn's, taken from the client's live stylesheet. That's the rule, not a coincidence: **a case study's palette is the palette of the site it documents.**

**Per-project color is two variables.** `CaseStudyOverlay` sets `--accent` and `--accent-ink` inline from the case study's data. `--accent` is the brand color as the client uses it — periods, rules, chart fills, hover borders. `--accent-ink` is that color deepened for anything small or text-like: 9px eyebrows, links, stat values, inline highlights. Unicorn's brand pink `#EA8BBA` sits at roughly 2.2:1 on white, so using it for a 9px label would be unreadable; `#B4557F` carries the same identity and passes. Every case study needs both:

| Case study | `--accent` | `--accent-ink` |
| --- | --- | --- |
| Unicorn Medi Spa | `#EA8BBA` | `#B4557F` |
| ASAS Capital | `#D6B896` | `#A07A45` |
| Krypton Global RE | `#C5A647` | `#8A6F22` |
| Not Gone Yet | `#FBD457` | `#8A6A00` |
| NiHTEK® | `#E0B054` | `#A97C1E` |

CTAs deliberately do **not** take the accent — the live sites' buttons are near-black, so `.linkPrimary` uses `--ink` and only reaches for `--accent-ink` on hover.

The artwork inside each case study carries a second, separate palette (`src/case-study/art/primitives.tsx`), because the screens are drawing the *client's* interface rather than the document around it. That one is passed as a prop, not a CSS variable, and it is where a client's own greys, grounds and secondary colours live.

Type follows the same Poppins/Inter split as the rest of the site, but at a much tighter body scale (`11–12.5px`) — a slide packs a page's worth of content into one viewport. Display titles are `clamp(30px, 4.2vw, 58px)`; the hero goes to `clamp(44px, 7vw, 104px)`.

Playfair Display and Montserrat are loaded in `index.html` but are **not** site fonts — they are client headline faces (Unicorn, ASAS and Krypton use a display serif; NiHTEK uses Montserrat), used only inside the case-study artwork and its type specimen so the recreated screens match the real sites. Don't reach for either in site components.

Motion is unchanged: slides reuse `Reveal`, with the title given `delay={2}` so it lands just after the body it captions.

The pre-migration attempt at this (commit `963080b`) was removed for being poor. The current system was designed fresh and shares no code with it.
