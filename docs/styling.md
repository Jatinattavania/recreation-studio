# ReCreation Studio — Styling Philosophy

This documents the design system as it's actually implemented in `src/`, not an aspirational guideline. Every value below is a real token or rule already in use. If you're adding a component and something here doesn't cover your case, extend the pattern — don't invent a parallel one.

## Design tokens

All color, font, and radius values are CSS custom properties defined once in `src/styles/tokens.css` and used everywhere else via `var(--token)`. Never hardcode a hex value that already has a token.

```css
--bg:     #0d0d0d              /* page ground, under the body gradient */
--bg3:    #1e1e1e              /* input fields, chips, nested cards */
--bg4:    #2a2a2a              /* hover state on bg3 surfaces */
--mid:    #5e5e5e              /* the works filter bar's active pill */
--white:  #ffffff

--orange:   #f68a1e              /* primary accent — CTAs, eyebrows, hover states, active nav underline */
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

- **Poppins** is exclusively for anything that needs to command attention: page headlines, stat numbers, card titles, nav logo.

**Weight falls as size rises.** This is the one rule that keeps the type system coherent, and it is enforced across every `.module.css` outside the case study:

| Size | Weight | Tracking | Example |
| --- | --- | --- | --- |
| ≥40px | **200** | `-0.035em` to `-0.045em` | hero, `SectionHeading` title, stat values, 404 |
| 24–40px | **300** | `-0.03em` | Industries spotlight, Process step titles, contact `h3` |
| 17–24px | **400** | `-0.02em` | work card titles |
| 13–17px | **500** | normal | value names, overlay titles, nav logo |
| ≤12px uppercase | **600** | `+0.14em` to `+0.24em` | eyebrows, labels, form legends |

The two directions are deliberate: display type is light and tightly tracked, small type is heavier and loosely tracked. Thin strokes disappear below about 12px, which is why labels stay at 600 — that is not an inconsistency.

There is **no weight above 600 anywhere on the dark site**. If you find yourself reaching for 700+, the type is probably too small for the job it's doing.
- **Inter** (weights 300–600) is for everything else: paragraphs, labels, nav links, buttons, form inputs, tags.
- Fluid type uses `clamp(min, preferred-vw, max)` rather than fixed breakpoint overrides — see any `.section-title`/heading style in `src/components/SectionHeading.module.css` or `src/sections/Hero.module.css`.
- Body copy is never pure white — it's `rgba(255,255,255,.4)` to `.75` depending on hierarchy (secondary text closer to `.35`–`.45`, primary body copy `.5`–`.75`). This is what gives the dark theme its depth instead of flat contrast.

## Layout

- `.container` (in `tokens.css`) caps content at `1200px`, centered — used inside every `<section>`.
- `section` padding is `100px 60px` on desktop, dropping to `70px 28px` under `1024px` — set once globally in `tokens.css`, not per-component.
- Grid patterns, reused across the site:
  - **12-column bento** — the services grid. Each card declares a `span` (7/6/5) in `src/data/services.ts` and CSS matches on `[data-span="…"]`; rows must total 12 (today 7+5, 5+7, 6+6). The evenness is the thing being avoided — six identical boxes is what this section used to be.
  - **Spotlight + index** — industries. A sticky detail panel beside a hairline-ruled list; scroll walks the spotlight down the list and hover overrides it.
  - **Timeline** — process steps. A single left spine whose fill tracks scroll, with each stage lighting as the fill reaches it.
  - **3-up** — testimonials grid.
  - **Ambient discipline light** — the works section carries three blurred radial fields (`.aura*` in `WorksGrid.module.css`), one per discipline in `--orange`/`--pink`/`--blue`, and the second line of its heading runs the same three hues as a gradient (`.spectrum`). It's the one place on the site that uses colour to say "multi-discipline"; don't copy it into other sections or it stops meaning anything.
  - **12-column bento** — the works grid (`WorksGrid.module.css`). `span` maps to columns: `wide` 12, `half` 6, `third` 4, `quarter` 3; a separate `ratio` sets the card's shape (`21:8`, `16:9`, `4:5`, `9:16`). Both follow the project's medium — see the discipline section in `CLAUDE.md`. Below 1024px the grid halves to 6 columns and posters/reels stay 2-up rather than stretching; below 640px a `21:8` card relaxes to `16:9`, since a 21:8 band is only ~150px tall on a phone.
  - Grid gaps of `16px` throughout — works, services, testimonials. The old `2px` hairline-divided panel (services/process) is gone: it's what made those two sections read as one flat grey slab.

## Components

- **`Button`** (`src/components/Button.tsx`) has exactly two variants — `primary` (solid white, flips to orange on hover) and `outline` (transparent, white border). Every CTA in the app is one of these two. Don't add a third variant without a real reason.
- **`SectionHeading`** (`src/components/SectionHeading.tsx`) is the eyebrow + title + optional sub pattern used at the top of every content section. The eyebrow is always `var(--orange)`, uppercase, `11px`, `letter-spacing: .2em`, with a short horizontal rule before it.
- **`Reveal`** (`src/components/Reveal.tsx`) is the fade-up-on-scroll wrapper — every section and card on the site is wrapped in one. It exposes a `delay` prop (`1`–`4`) for staggering siblings; use the `cycleDelay(index, period)` helper (`src/lib/cycleDelay.ts`) to stagger a list instead of hand-writing delay indices — `period` is 3 or 4 depending on how many distinct delay steps that grid uses before repeating.
- Cards (service cards, work cards, testimonial cards, process steps) share a consistent hover language: a `translateY(-2px to -4px)` lift, plus either a border-color brightening or a background step up one `--bg` level. Never introduce a new hover effect (scale, rotate, color shift) without checking whether lift + border/background already covers the intent.

## Motion

- **Scroll reveal** — the arrival pattern, used everywhere. `opacity: 0` + `translateY(32px)` → `opacity: 1` + `translateY(0)` over `.7s ease`, triggered by `useScrollReveal`'s `IntersectionObserver` (fires once, threshold `0.12`). Stagger siblings with `Reveal`'s `delay` prop rather than inventing new timing.
- **Scroll linkage** — `useSectionProgress` (`src/hooks/useSectionProgress.ts`) is the counterpart for anything that has to keep responding rather than fire once: the industries spotlight, the tech rails' drift, the process spine's fill, the about parallax. It reports `0 → 1` as a block crosses the viewport (0 at 85% down, 1 once its bottom passes 15%), only runs its rAF while the block is on screen, and pins to `1` under `prefers-reduced-motion` so nothing moves with scroll. `progressIndex(progress, count)` turns that into "which item are we on". Feed it into a CSS custom property and let CSS do the animating — don't re-render per frame.
- **Pointer glow** — `pointerGlow` (`src/lib/pointerGlow.ts`) writes `--mx`/`--my` onto the hovered element so a card's radial light tracks the cursor. Used by service cards, about values, process stages and the contact channels. It deliberately sets custom properties instead of React state; a re-render per pointer move would cost far more. The glow layer is an absolutely-positioned child at `z-index: -1` inside a parent with `isolation: isolate`, which paints it above the card's own background but below its text.
- **Hover transforms** are always fast — `.15s`–`.2s` — while the reveal-in animation is deliberately slower (`.7s`) so the two never get confused.
- **Cursor** (`CustomCursor.tsx`) — every interactive element carries a `data-cursor="click" | "explore" | "view"` attribute. This is what drives the custom cursor's hover label and enlarge state; it's not decorative, `cursor: none` is set globally on `body` in `tokens.css`, so without a `data-cursor`, an element gets no visible pointer feedback at all. Any new clickable element needs one.

## Responsive breakpoints

**Four, and only these four.** Anything else is a bug — the site briefly carried
eight, including a 760px and a 768px rule eight pixels apart, which is exactly
the kind of pair that produces a layout nobody can reproduce.

- **1024px** — grids drop from 3/4-up to 2-up, hero/about/contact grids stack to a single column, section padding tightens.
- **900px** — the 3-D breakpoint, and only that: the home stage re-centres, the per-page accents hide (there's no gutter left to hold them), and the hero stops reserving its left column. Separate from 1024 because it tracks where the *artwork* runs out of room, not where the *grid* does.
- **768px** — nav links hide behind the mobile toggle, remaining 2-up grids collapse to 1-up, overlay insets tighten, a 21:8 card relaxes to 16:9.
- **480px** — small phone: the nav capsule squares off into a full-width bar and the footer columns become one.

Before adding a fifth, check whether one of these already covers it. `760`,
`700`, `640`, `560` and `420` were all folded into the four above.

## Focus

`body` sets `cursor: none` and `CustomCursor` draws the pointer, so a keyboard
user has no positional feedback except the focus ring — it is not optional
polish here, it is the only cursor they get.

One zero-specificity rule in `tokens.css` covers every interactive element:

```css
:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--orange);
  outline-offset: 3px;
  border-radius: inherit;
}
```

`:where()` means any component can restyle its own focus without `!important`,
and `:focus-visible` keeps the ring off mouse clicks. Don't remove an outline
without putting an equally visible replacement in its place.

## The case-study sub-system (`src/case-study/`)

Everything above describes the dark marketing site. Case studies — the window that opens over the Works grid at `/projects/:slug` — are the one deliberate exception: a self-contained **light theme**, because a portfolio document should read like print, not like site chrome.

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
